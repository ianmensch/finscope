import type { OHLCV } from '@/types/chart';
import type { TradeSignal } from '@/types/indicator';
import { calculateRSI } from './rsi';
import { calculateMACD } from './macd';
import { calculateEMA } from './ema';

/**
 * Trade Signal Engine
 * Evaluates multiple indicator conditions and generates buy/sell signals.
 */
export function evaluateSignals(candles: OHLCV[]): TradeSignal[] {
  if (candles.length < 50) return [];

  const signals: TradeSignal[] = [];

  // RSI signals
  const rsiResults = calculateRSI(candles, 14);
  for (let i = 1; i < rsiResults.length; i++) {
    const prev = rsiResults[i - 1];
    const curr = rsiResults[i];

    // RSI oversold bounce (below 30 then crosses above)
    if (prev.value < 30 && curr.value >= 30) {
      const candle = candles.find((c) => c.time === curr.time);
      if (candle) {
        signals.push({
          time: curr.time,
          action: 'buy',
          indicator: 'RSI',
          price: candle.close,
          strength: Math.min((30 - prev.value) / 30, 1),
          reason: `RSI bounced from ${prev.value.toFixed(1)} oversold`,
        });
      }
    }

    // RSI overbought reversal (above 70 then crosses below)
    if (prev.value > 70 && curr.value <= 70) {
      const candle = candles.find((c) => c.time === curr.time);
      if (candle) {
        signals.push({
          time: curr.time,
          action: 'sell',
          indicator: 'RSI',
          price: candle.close,
          strength: Math.min((prev.value - 70) / 30, 1),
          reason: `RSI dropped from ${prev.value.toFixed(1)} overbought`,
        });
      }
    }
  }

  // MACD signals (crossover)
  const macdResults = calculateMACD(candles);
  for (let i = 1; i < macdResults.length; i++) {
    const prev = macdResults[i - 1];
    const curr = macdResults[i];

    // MACD bullish crossover (MACD crosses above signal)
    if (prev.histogram <= 0 && curr.histogram > 0) {
      const candle = candles.find((c) => c.time === curr.time);
      if (candle) {
        signals.push({
          time: curr.time,
          action: 'buy',
          indicator: 'MACD',
          price: candle.close,
          strength: Math.min(Math.abs(curr.histogram) * 10, 1),
          reason: 'MACD bullish crossover',
        });
      }
    }

    // MACD bearish crossover (MACD crosses below signal)
    if (prev.histogram >= 0 && curr.histogram < 0) {
      const candle = candles.find((c) => c.time === curr.time);
      if (candle) {
        signals.push({
          time: curr.time,
          action: 'sell',
          indicator: 'MACD',
          price: candle.close,
          strength: Math.min(Math.abs(curr.histogram) * 10, 1),
          reason: 'MACD bearish crossover',
        });
      }
    }
  }

  // EMA crossover signals (EMA12 x EMA26)
  const ema12 = calculateEMA(candles, 12);
  const ema26 = calculateEMA(candles, 26);

  // Align EMAs by time
  const ema12Map = new Map(ema12.map((e) => [e.time, e.value]));

  for (let i = 1; i < ema26.length; i++) {
    const currTime = ema26[i].time;
    const prevTime = ema26[i - 1].time;

    const currFast = ema12Map.get(currTime);
    const prevFast = ema12Map.get(prevTime);

    if (currFast === undefined || prevFast === undefined) continue;

    const currSlow = ema26[i].value;
    const prevSlow = ema26[i - 1].value;

    // Golden cross
    if (prevFast <= prevSlow && currFast > currSlow) {
      const candle = candles.find((c) => c.time === currTime);
      if (candle) {
        signals.push({
          time: currTime,
          action: 'buy',
          indicator: 'EMA Cross',
          price: candle.close,
          strength: 0.7,
          reason: 'EMA12/26 golden cross',
        });
      }
    }

    // Death cross
    if (prevFast >= prevSlow && currFast < currSlow) {
      const candle = candles.find((c) => c.time === currTime);
      if (candle) {
        signals.push({
          time: currTime,
          action: 'sell',
          indicator: 'EMA Cross',
          price: candle.close,
          strength: 0.7,
          reason: 'EMA12/26 death cross',
        });
      }
    }
  }

  // Sort by time and deduplicate (keep strongest signal per timestamp)
  const deduped = new Map<number, TradeSignal>();
  for (const signal of signals) {
    const existing = deduped.get(signal.time);
    if (!existing || signal.strength > existing.strength) {
      deduped.set(signal.time, signal);
    }
  }

  return Array.from(deduped.values()).sort((a, b) => a.time - b.time);
}
