export interface OHLCV {
  time: number; // Unix timestamp in seconds
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface Tick {
  time: number;
  price: number;
  volume: number;
  symbol: string;
}

export type Timeframe = '1m' | '5m' | '15m' | '1h' | '4h' | '1d';

export interface ChartConfig {
  symbol: string;
  timeframe: Timeframe;
  indicators: IndicatorType[];
}

export type IndicatorType = 'sma' | 'ema' | 'rsi' | 'macd' | 'bollinger';

export interface IndicatorConfig {
  type: IndicatorType;
  params: Record<string, number>;
  color?: string;
  visible: boolean;
}

export interface SignalMarkerData {
  time: number;
  position: 'aboveBar' | 'belowBar';
  color: string;
  shape: 'arrowUp' | 'arrowDown' | 'circle';
  text: string;
}

export interface CandleSubscription {
  symbol: string;
  timeframe: Timeframe;
  onCandle: (candle: OHLCV) => void;
  onTick?: (tick: Tick) => void;
}

export const TIMEFRAME_MS: Record<Timeframe, number> = {
  '1m': 60_000,
  '5m': 300_000,
  '15m': 900_000,
  '1h': 3_600_000,
  '4h': 14_400_000,
  '1d': 86_400_000,
};

export const BINANCE_INTERVALS: Record<Timeframe, string> = {
  '1m': '1m',
  '5m': '5m',
  '15m': '15m',
  '1h': '1h',
  '4h': '4h',
  '1d': '1d',
};
