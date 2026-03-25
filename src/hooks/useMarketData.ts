"use client";

import { useEffect, useCallback, useRef } from "react";
import { useMarketStore } from "@/store/marketStore";
import { getMarketData, getGlobalData } from "@/lib/api/coingecko";
import type { CoinMarketData, MarketGlobalData } from "@/types/market";

export interface MarketDataFetchers {
  fetchMarketData: (page: number, perPage: number) => Promise<CoinMarketData[]>;
  fetchGlobalData: () => Promise<MarketGlobalData>;
}

const defaultFetchers: MarketDataFetchers = {
  fetchMarketData: (page, perPage) => getMarketData(page, perPage),
  fetchGlobalData: getGlobalData,
};

/**
 * Hook — fetchers are injectable for testing.
 * Pass mock implementations to avoid real network calls in tests.
 */
export function useMarketData(
  autoRefreshMs: number = 60_000,
  fetchers: MarketDataFetchers = defaultFetchers,
) {
  const { setCoins, setGlobalData, setLoading, setError } = useMarketStore();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const [coins, global] = await Promise.all([
        fetchers.fetchMarketData(1, 100),
        fetchers.fetchGlobalData(),
      ]);

      setCoins(coins);
      setGlobalData(global);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch market data",
      );
    } finally {
      setLoading(false);
    }
  }, [fetchers, setCoins, setGlobalData, setLoading, setError]);

  useEffect(() => {
    fetchData();
    intervalRef.current = setInterval(fetchData, autoRefreshMs);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [fetchData, autoRefreshMs]);

  return { refresh: fetchData };
}
