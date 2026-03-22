import type { OHLCV, Timeframe } from '@/types/chart';
import { getBinanceKlineEndpoint, getHistoryLimit } from '@/lib/utils/timeframe';

/**
 * Fetch historical kline data from Binance REST API.
 */
export async function fetchHistoricalCandles(
  symbol: string,
  timeframe: Timeframe,
  limit?: number,
  endTime?: number
): Promise<OHLCV[]> {
  const actualLimit = limit || getHistoryLimit(timeframe);
  let url = getBinanceKlineEndpoint(symbol.toUpperCase(), timeframe, actualLimit);

  if (endTime) {
    url += `&endTime=${endTime}`;
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch klines: ${response.status}`);
  }

  const data = await response.json();

  return data.map((k: (string | number)[]) => ({
    time: Math.floor(Number(k[0]) / 1000), // ms → seconds
    open: parseFloat(k[1] as string),
    high: parseFloat(k[2] as string),
    low: parseFloat(k[3] as string),
    close: parseFloat(k[4] as string),
    volume: parseFloat(k[5] as string),
  }));
}

/**
 * Fetch more historical candles (for lazy loading when user scrolls left).
 */
export async function fetchOlderCandles(
  symbol: string,
  timeframe: Timeframe,
  oldestTimestamp: number,
  limit: number = 200
): Promise<OHLCV[]> {
  // oldestTimestamp is in seconds, Binance API expects ms
  const endTime = oldestTimestamp * 1000 - 1;
  return fetchHistoricalCandles(symbol, timeframe, limit, endTime);
}
