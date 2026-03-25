"use client";

import { useMemo } from "react";
import type { OHLCV } from "@/types/chart";

export interface PriceDisplay {
  lastCandle: OHLCV | null;
  priceChange: number;
  priceChangePercent: number;
}

/**
 * Pure function — unit-testable without React.
 */
export function computePriceDisplay(candles: OHLCV[]): PriceDisplay {
  const lastCandle = candles[candles.length - 1] ?? null;
  const prevCandle = candles.length > 1 ? candles[candles.length - 2] : null;

  if (!lastCandle || !prevCandle) {
    return { lastCandle, priceChange: 0, priceChangePercent: 0 };
  }

  const priceChange = lastCandle.close - prevCandle.close;
  const priceChangePercent = (priceChange / prevCandle.close) * 100;

  return { lastCandle, priceChange, priceChangePercent };
}

/**
 * Hook — memoized wrapper around computePriceDisplay.
 */
export function usePriceDisplay(candles: OHLCV[]): PriceDisplay {
  return useMemo(() => computePriceDisplay(candles), [candles]);
}
