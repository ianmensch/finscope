import type { OHLCV } from './chart';

// SMA / EMA
export interface MovingAverageResult {
  time: number;
  value: number;
}

// RSI
export interface RSIResult {
  time: number;
  value: number;
}

// MACD
export interface MACDResult {
  time: number;
  macd: number;
  signal: number;
  histogram: number;
}

// Bollinger Bands
export interface BollingerResult {
  time: number;
  upper: number;
  middle: number;
  lower: number;
}

// Signal
export type SignalAction = 'buy' | 'sell' | 'neutral';

export interface TradeSignal {
  time: number;
  action: SignalAction;
  indicator: string;
  price: number;
  strength: number; // 0-1
  reason: string;
}

// Indicator computation input
export interface IndicatorInput {
  candles: OHLCV[];
  period?: number;
  // MACD specific
  fastPeriod?: number;
  slowPeriod?: number;
  signalPeriod?: number;
  // Bollinger specific
  stdDev?: number;
}

export interface IndicatorSeries {
  id: string;
  label: string;
  data: { time: number; value: number }[];
  color: string;
  pane?: 'main' | 'separate'; // main = overlay on price, separate = new pane
  lineWidth?: number;
}
