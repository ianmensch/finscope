"use client";

import { useEffect, useRef, useCallback } from "react";
import { useChartStore } from "@/store/chartStore";
import {
  fetchHistoricalCandles,
  fetchOlderCandles,
} from "@/lib/websocket/dataFeeder";
import type { OHLCV, Timeframe } from "@/types/chart";

export type HistoricalFetcher = (
  symbol: string,
  timeframe: Timeframe,
) => Promise<OHLCV[]>;
export type OlderCandleFetcher = (
  symbol: string,
  timeframe: Timeframe,
  oldestTimestamp: number,
  limit: number,
) => Promise<OHLCV[]>;

interface UseCandleLoaderParams {
  symbol: string;
  timeframe: Timeframe;
  fetchHistorical?: HistoricalFetcher;
  fetchOlder?: OlderCandleFetcher;
}

interface UseCandleLoaderResult {
  loadOlderCandles: () => Promise<void>;
}

/**
 * Manages candle loading lifecycle:
 * - Fetches initial historical candles on symbol/timeframe change
 * - Exposes loadOlderCandles for lazy-loading when user scrolls left
 *
 * Fetchers are injectable for testing — pass mocks to avoid real network calls.
 */
export function useCandleLoader({
  symbol,
  timeframe,
  fetchHistorical = fetchHistoricalCandles,
  fetchOlder = fetchOlderCandles,
}: UseCandleLoaderParams): UseCandleLoaderResult {
  // Selector per action — actions are stable refs in Zustand, but using full store
  // subscription (no selector) would re-render this hook on every candles update.
  const setCandles = useChartStore((s) => s.setCandles);
  const prependCandles = useChartStore((s) => s.prependCandles);
  const setLoading = useChartStore((s) => s.setLoading);
  const isLoadingMoreRef = useRef(false);

  // Load initial candles whenever symbol/timeframe changes
  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      try {
        const data = await fetchHistorical(symbol, timeframe);
        if (!cancelled) setCandles(data);
      } catch (err) {
        console.error("Failed to load candles:", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [symbol, timeframe, fetchHistorical, setCandles, setLoading]);

  const loadOlderCandles = useCallback(async () => {
    if (isLoadingMoreRef.current) return;

    const currentCandles = useChartStore.getState().candles;
    if (currentCandles.length === 0) return;

    isLoadingMoreRef.current = true;
    try {
      const { symbol: sym, timeframe: tf } = useChartStore.getState();
      const oldest = currentCandles[0].time;
      const olderCandles = await fetchOlder(sym, tf, oldest, 200);
      if (olderCandles.length > 0) prependCandles(olderCandles);
    } catch (err) {
      console.error("Failed to load older candles:", err);
    } finally {
      isLoadingMoreRef.current = false;
    }
  }, [fetchOlder, prependCandles]);

  return { loadOlderCandles };
}
