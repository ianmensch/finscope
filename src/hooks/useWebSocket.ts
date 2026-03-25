"use client";

import { useEffect, useRef, useCallback } from "react";
import {
  getBinanceSocket,
  type BinanceSocket,
} from "@/lib/websocket/BinanceSocket";
import { useChartStore } from "@/store/chartStore";
import type { OHLCV, Timeframe } from "@/types/chart";

export type SocketFactory = (
  onConnectionChange: (connected: boolean) => void,
) => BinanceSocket;

interface UseWebSocketParams {
  symbol: string;
  timeframe: Timeframe;
  onCandle: (candle: OHLCV) => void;
  onConnectionChange: (connected: boolean) => void;
  socketFactory?: SocketFactory;
}

/**
 * Core hook — no store coupling, all deps injected.
 * Directly testable: pass mock socketFactory, spy on onCandle/onConnectionChange.
 */
export function useWebSocketCore({
  symbol,
  timeframe,
  onCandle,
  onConnectionChange,
  socketFactory = getBinanceSocket,
}: UseWebSocketParams): void {
  const socketRef = useRef<BinanceSocket | null>(null);
  const unsubRef = useRef<(() => void) | null>(null);

  const handleCandle = useCallback(
    (candle: OHLCV) => onCandle(candle),
    [onCandle],
  );

  useEffect(() => {
    socketRef.current = socketFactory(onConnectionChange);
    return () => {
      unsubRef.current?.();
      socketRef.current?.disconnect();
    };
  }, [socketFactory, onConnectionChange]);

  useEffect(() => {
    const socket = socketRef.current;
    if (!socket) return;

    unsubRef.current?.();
    unsubRef.current = socket.subscribe(symbol, timeframe, handleCandle);

    return () => {
      unsubRef.current?.();
    };
  }, [symbol, timeframe, handleCandle]);
}

/**
 * Store-connected wrapper — what components actually call.
 * Reads symbol/timeframe/callbacks from chartStore so components stay simple.
 */
export function useWebSocket(socketFactory?: SocketFactory): void {
  const { symbol, timeframe, setConnected, updateLastCandle } = useChartStore();

  useWebSocketCore({
    symbol,
    timeframe,
    onCandle: updateLastCandle,
    onConnectionChange: setConnected,
    socketFactory,
  });
}
