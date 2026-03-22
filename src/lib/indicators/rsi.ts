import type { OHLCV } from '@/types/chart';
import type { RSIResult } from '@/types/indicator';

/**
 * Relative Strength Index (RSI)
 *
 * Step 1: Calculate price changes
 * Step 2: Separate gains and losses
 * Step 3: Calculate average gain and loss using Wilder's smoothing
 * Step 4: RS = avgGain / avgLoss
 * Step 5: RSI = 100 - (100 / (1 + RS))
 */
export function calculateRSI(candles: OHLCV[], period: number = 14): RSIResult[] {
  if (candles.length < period + 1) return [];

  const results: RSIResult[] = [];
  const changes: number[] = [];

  // Calculate price changes
  for (let i = 1; i < candles.length; i++) {
    changes.push(candles[i].close - candles[i - 1].close);
  }

  // Calculate first average gain/loss (simple average)
  let avgGain = 0;
  let avgLoss = 0;

  for (let i = 0; i < period; i++) {
    if (changes[i] > 0) {
      avgGain += changes[i];
    } else {
      avgLoss += Math.abs(changes[i]);
    }
  }

  avgGain /= period;
  avgLoss /= period;

  // First RSI value
  const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
  const rsi = avgLoss === 0 ? 100 : 100 - 100 / (1 + rs);

  results.push({
    time: candles[period].time,
    value: rsi,
  });

  // Calculate subsequent RSI values using Wilder's smoothing
  for (let i = period; i < changes.length; i++) {
    const gain = changes[i] > 0 ? changes[i] : 0;
    const loss = changes[i] < 0 ? Math.abs(changes[i]) : 0;

    avgGain = (avgGain * (period - 1) + gain) / period;
    avgLoss = (avgLoss * (period - 1) + loss) / period;

    const currentRs = avgLoss === 0 ? 100 : avgGain / avgLoss;
    const currentRsi = avgLoss === 0 ? 100 : 100 - 100 / (1 + currentRs);

    results.push({
      time: candles[i + 1].time,
      value: currentRsi,
    });
  }

  return results;
}
