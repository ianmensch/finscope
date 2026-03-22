'use client';

import { useEffect, useRef, useCallback } from 'react';
import { getBinanceSocket, BinanceSocket } from '@/lib/websocket/BinanceSocket';
import { useChartStore } from '@/store/chartStore';
import type { OHLCV } from '@/types/chart';

export function useWebSocket() {
  const { symbol, timeframe, setConnected, updateLastCandle } = useChartStore();
  const socketRef = useRef<BinanceSocket | null>(null);
  const unsubRef = useRef<(() => void) | null>(null);

  const handleCandle = useCallback(
    (candle: OHLCV) => {
      updateLastCandle(candle);
    },
    [updateLastCandle]
  );

  useEffect(() => {
    // Initialize socket
    socketRef.current = getBinanceSocket(setConnected);

    return () => {
      unsubRef.current?.();
      socketRef.current?.disconnect();
    };
  }, [setConnected]);

  useEffect(() => {
    const socket = socketRef.current;
    if (!socket) return;

    // Unsubscribe previous
    unsubRef.current?.();

    // Subscribe to new symbol/timeframe
    unsubRef.current = socket.subscribe(symbol, timeframe, handleCandle);

    return () => {
      unsubRef.current?.();
    };
  }, [symbol, timeframe, handleCandle]);
}
