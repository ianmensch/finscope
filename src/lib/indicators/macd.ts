import type { OHLCV } from '@/types/chart';
import type { MACDResult } from '@/types/indicator';
import { calculateEMAFromValues } from './ema';

/**
 * MACD (Moving Average Convergence Divergence)
 *
 * MACD Line = EMA(fast) - EMA(slow)
 * Signal Line = EMA(MACD Line, signal period)
 * Histogram = MACD Line - Signal Line
 *
 * Default: fast=12, slow=26, signal=9
 */
export function calculateMACD(
  candles: OHLCV[],
  fastPeriod: number = 12,
  slowPeriod: number = 26,
  signalPeriod: number = 9
): MACDResult[] {
  if (candles.length < slowPeriod + signalPeriod) return [];

  const closes = candles.map((c) => c.close);

  // Calculate fast and slow EMAs
  const fastEMA = calculateEMAFromValues(closes, fastPeriod);
  const slowEMA = calculateEMAFromValues(closes, slowPeriod);

  // Align: fastEMA starts at index (fastPeriod-1), slowEMA at (slowPeriod-1)
  // MACD line starts when both EMAs are available
  const offset = slowPeriod - fastPeriod;
  const macdLine: number[] = [];

  for (let i = 0; i < slowEMA.length; i++) {
    macdLine.push(fastEMA[i + offset] - slowEMA[i]);
  }

  // Signal line is EMA of MACD line
  const signalLine = calculateEMAFromValues(macdLine, signalPeriod);

  // Build results - align with candle timestamps
  const results: MACDResult[] = [];
  const signalOffset = signalPeriod - 1;

  for (let i = 0; i < signalLine.length; i++) {
    const macdIdx = i + signalOffset;
    const candleIdx = slowPeriod - 1 + macdIdx;

    if (candleIdx < candles.length) {
      const macdValue = macdLine[macdIdx];
      const signalValue = signalLine[i];

      results.push({
        time: candles[candleIdx].time,
        macd: macdValue,
        signal: signalValue,
        histogram: macdValue - signalValue,
      });
    }
  }

  return results;
}
