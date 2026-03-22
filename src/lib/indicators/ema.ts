import type { OHLCV } from '@/types/chart';
import type { MovingAverageResult } from '@/types/indicator';

/**
 * Exponential Moving Average (EMA)
 * Multiplier = 2 / (period + 1)
 * EMA = (Close - EMA_prev) * multiplier + EMA_prev
 * First EMA value is the SMA of the first `period` candles.
 */
export function calculateEMA(candles: OHLCV[], period: number): MovingAverageResult[] {
  if (candles.length < period) return [];

  const results: MovingAverageResult[] = [];
  const multiplier = 2 / (period + 1);

  // Start with SMA for the first value
  let sum = 0;
  for (let i = 0; i < period; i++) {
    sum += candles[i].close;
  }
  let ema = sum / period;

  results.push({ time: candles[period - 1].time, value: ema });

  // Calculate EMA for remaining candles
  for (let i = period; i < candles.length; i++) {
    ema = (candles[i].close - ema) * multiplier + ema;
    results.push({ time: candles[i].time, value: ema });
  }

  return results;
}

/**
 * Calculate EMA from raw close prices (used internally by MACD).
 */
export function calculateEMAFromValues(values: number[], period: number): number[] {
  if (values.length < period) return [];

  const results: number[] = [];
  const multiplier = 2 / (period + 1);

  let sum = 0;
  for (let i = 0; i < period; i++) {
    sum += values[i];
  }
  let ema = sum / period;
  results.push(ema);

  for (let i = period; i < values.length; i++) {
    ema = (values[i] - ema) * multiplier + ema;
    results.push(ema);
  }

  return results;
}
