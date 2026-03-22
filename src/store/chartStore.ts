import { create } from 'zustand';
import type { Timeframe, IndicatorType, OHLCV, IndicatorConfig } from '@/types/chart';

interface ChartState {
  symbol: string;
  timeframe: Timeframe;
  candles: OHLCV[];
  isLoading: boolean;
  isConnected: boolean;
  indicators: IndicatorConfig[];

  setSymbol: (symbol: string) => void;
  setTimeframe: (tf: Timeframe) => void;
  setCandles: (candles: OHLCV[]) => void;
  appendCandle: (candle: OHLCV) => void;
  updateLastCandle: (candle: OHLCV) => void;
  prependCandles: (candles: OHLCV[]) => void;
  setLoading: (loading: boolean) => void;
  setConnected: (connected: boolean) => void;
  toggleIndicator: (type: IndicatorType) => void;
  setIndicatorParam: (type: IndicatorType, key: string, value: number) => void;
}

const DEFAULT_INDICATORS: IndicatorConfig[] = [
  { type: 'sma', params: { period: 20 }, color: '#2196F3', visible: false },
  { type: 'ema', params: { period: 12 }, color: '#FF9800', visible: false },
  { type: 'rsi', params: { period: 14 }, color: '#9C27B0', visible: false },
  { type: 'macd', params: { fastPeriod: 12, slowPeriod: 26, signalPeriod: 9 }, color: '#4CAF50', visible: false },
  { type: 'bollinger', params: { period: 20, stdDev: 2 }, color: '#00BCD4', visible: false },
];

export const useChartStore = create<ChartState>((set) => ({
  symbol: 'BTCUSDT',
  timeframe: '1h',
  candles: [],
  isLoading: false,
  isConnected: false,
  indicators: DEFAULT_INDICATORS,

  setSymbol: (symbol) => set({ symbol, candles: [] }),
  setTimeframe: (timeframe) => set({ timeframe, candles: [] }),
  setCandles: (candles) => set({ candles }),

  appendCandle: (candle) =>
    set((state) => ({
      candles: [...state.candles, candle],
    })),

  updateLastCandle: (candle) =>
    set((state) => {
      const updated = [...state.candles];
      if (updated.length > 0 && updated[updated.length - 1].time === candle.time) {
        updated[updated.length - 1] = candle;
      } else {
        updated.push(candle);
      }
      return { candles: updated };
    }),

  prependCandles: (candles) =>
    set((state) => ({
      candles: [...candles, ...state.candles],
    })),

  setLoading: (isLoading) => set({ isLoading }),
  setConnected: (isConnected) => set({ isConnected }),

  toggleIndicator: (type) =>
    set((state) => ({
      indicators: state.indicators.map((ind) =>
        ind.type === type ? { ...ind, visible: !ind.visible } : ind
      ),
    })),

  setIndicatorParam: (type, key, value) =>
    set((state) => ({
      indicators: state.indicators.map((ind) =>
        ind.type === type ? { ...ind, params: { ...ind.params, [key]: value } } : ind
      ),
    })),
}));
