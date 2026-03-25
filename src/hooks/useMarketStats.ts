"use client";

import { useMemo } from "react";
import type { CoinMarketData } from "@/types/market";

const TOP_N = 3;

export interface MarketStats {
  gainers: CoinMarketData[];
  losers: CoinMarketData[];
}

/**
 * Pure function — unit-testable without React.
 */
export function computeMarketStats(
  coins: CoinMarketData[],
  topN = TOP_N,
): MarketStats {
  const gainers = [...coins]
    .filter((c) => c.price_change_percentage_24h > 0)
    .sort(
      (a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h,
    )
    .slice(0, topN);

  const losers = [...coins]
    .filter((c) => c.price_change_percentage_24h < 0)
    .sort(
      (a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h,
    )
    .slice(0, topN);

  return { gainers, losers };
}

/**
 * Hook — memoized wrapper around computeMarketStats.
 */
export function useMarketStats(coins: CoinMarketData[]): MarketStats {
  return useMemo(() => computeMarketStats(coins), [coins]);
}
