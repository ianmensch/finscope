import type { OHLCV } from '@/types/chart';
import type { MovingAverageResult } from '@/types/indicator';

/**
 * Simple Moving Average (SMA)
 * SMA = (P1 + P2 + ... + Pn) / n
 */
export function calculateSMA(candles: OHLCV[], period: number): MovingAverageResult[] {
  if (candles.length < period) return [];

  const results: MovingAverageResult[] = [];

  for (let i = period - 1; i < candles.length; i++) {
    let sum = 0;
    for (let j = i - period + 1; j <= i; j++) {
      sum += candles[j].close;
    }
    results.push({
      time: candles[i].time,
      value: sum / period,
    });
  }

  return results;
}
