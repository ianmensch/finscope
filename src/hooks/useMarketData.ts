'use client';

import { useEffect, useCallback, useRef } from 'react';
import { useMarketStore } from '@/store/marketStore';
import { getMarketData, getGlobalData } from '@/lib/api/coingecko';

export function useMarketData(autoRefreshMs: number = 60_000) {
  const { setCoins, setGlobalData, setLoading, setError } = useMarketStore();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const [coins, global] = await Promise.all([
        getMarketData(1, 100),
        getGlobalData(),
      ]);

      setCoins(coins);
      setGlobalData(global);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch market data');
    } finally {
      setLoading(false);
    }
  }, [setCoins, setGlobalData, setLoading, setError]);

  useEffect(() => {
    fetchData();

    intervalRef.current = setInterval(fetchData, autoRefreshMs);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [fetchData, autoRefreshMs]);

  return { refresh: fetchData };
}
