"use client";

import { useMemo } from "react";
import type { CoinMarketData } from "@/types/market";

const DEFAULT_LIMIT = 50;

/**
 * Pure function — unit-testable without React.
 */
export function filterCoins(
  coins: CoinMarketData[],
  searchQuery: string,
  limit = DEFAULT_LIMIT,
): CoinMarketData[] {
  if (!searchQuery) return coins.slice(0, limit);
  const q = searchQuery.toLowerCase();
  return coins.filter(
    (c) =>
      c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q),
  );
}

/**
 * Hook — memoized wrapper around filterCoins.
 */
export function useTickerFilter(
  coins: CoinMarketData[],
  searchQuery: string,
): CoinMarketData[] {
  return useMemo(() => filterCoins(coins, searchQuery), [coins, searchQuery]);
}
