import type { OHLCV } from '@/types/chart';
import type { BollingerResult } from '@/types/indicator';

/**
 * Bollinger Bands
 *
 * Middle Band = SMA(period)
 * Upper Band = Middle Band + (stdDev * standard deviation)
 * Lower Band = Middle Band - (stdDev * standard deviation)
 *
 * Default: period=20, stdDev=2
 */
export function calculateBollinger(
  candles: OHLCV[],
  period: number = 20,
  stdDevMultiplier: number = 2
): BollingerResult[] {
  if (candles.length < period) return [];

  const results: BollingerResult[] = [];

  for (let i = period - 1; i < candles.length; i++) {
    // Calculate SMA
    let sum = 0;
    const window: number[] = [];

    for (let j = i - period + 1; j <= i; j++) {
      sum += candles[j].close;
      window.push(candles[j].close);
    }

    const sma = sum / period;

    // Calculate standard deviation
    let varianceSum = 0;
    for (const price of window) {
      const diff = price - sma;
      varianceSum += diff * diff;
    }
    const stdDev = Math.sqrt(varianceSum / period);

    results.push({
      time: candles[i].time,
      upper: sma + stdDevMultiplier * stdDev,
      middle: sma,
      lower: sma - stdDevMultiplier * stdDev,
    });
  }

  return results;
}
