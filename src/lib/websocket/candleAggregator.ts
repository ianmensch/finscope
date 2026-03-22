import type { OHLCV, Timeframe } from '@/types/chart';
import { alignTimestamp, timeframeToMs } from '@/lib/utils/timeframe';

/**
 * Resample candles from a smaller timeframe to a larger one.
 * E.g., 1m candles → 5m candles
 */
export function resampleCandles(candles: OHLCV[], targetTimeframe: Timeframe): OHLCV[] {
  if (candles.length === 0) return [];

  const tfMs = timeframeToMs(targetTimeframe);
  const grouped = new Map<number, OHLCV[]>();

  for (const candle of candles) {
    const alignedTime = Math.floor((candle.time * 1000) / tfMs) * tfMs / 1000;
    const group = grouped.get(alignedTime) || [];
    group.push(candle);
    grouped.set(alignedTime, group);
  }

  const result: OHLCV[] = [];

  for (const [time, group] of grouped) {
    result.push({
      time,
      open: group[0].open,
      high: Math.max(...group.map((c) => c.high)),
      low: Math.min(...group.map((c) => c.low)),
      close: group[group.length - 1].close,
      volume: group.reduce((sum, c) => sum + c.volume, 0),
    });
  }

  return result.sort((a, b) => a.time - b.time);
}

/**
 * Merge a new candle into existing sorted candles array.
 * If the candle's time matches the last candle, update it.
 * Otherwise, append it.
 */
export function mergeCandle(candles: OHLCV[], newCandle: OHLCV): OHLCV[] {
  if (candles.length === 0) return [newCandle];

  const last = candles[candles.length - 1];
  if (last.time === newCandle.time) {
    // Update existing candle
    const updated = [...candles];
    updated[updated.length - 1] = {
      ...newCandle,
      open: last.open, // Keep original open
      high: Math.max(last.high, newCandle.high),
      low: Math.min(last.low, newCandle.low),
    };
    return updated;
  }

  if (newCandle.time > last.time) {
    return [...candles, newCandle];
  }

  // Insert in correct position (shouldn't normally happen)
  return [...candles, newCandle].sort((a, b) => a.time - b.time);
}

/**
 * Remove duplicate candles and ensure sorted order.
 */
export function deduplicateCandles(candles: OHLCV[]): OHLCV[] {
  const seen = new Map<number, OHLCV>();
  for (const c of candles) {
    seen.set(c.time, c);
  }
  return Array.from(seen.values()).sort((a, b) => a.time - b.time);
}
