import { type Timeframe, TIMEFRAME_MS } from "@/types/chart";

export function timeframeToMs(tf: Timeframe): number {
  return TIMEFRAME_MS[tf];
}

export function alignTimestamp(
  timestamp: number,
  timeframe: Timeframe,
): number {
  const ms = timeframeToMs(timeframe);
  return Math.floor(timestamp / ms) * ms;
}

export function timeframeLabel(tf: Timeframe): string {
  const labels: Record<Timeframe, string> = {
    "1m": "1분",
    "5m": "5분",
    "15m": "15분",
    "1h": "1시간",
    "4h": "4시간",
    "1d": "1일",
  };
  return labels[tf];
}

export function getHistoryLimit(tf: Timeframe): number {
  switch (tf) {
    case "1m":
      return 500;
    case "5m":
      return 500;
    case "15m":
      return 500;
    case "1h":
      return 500;
    case "4h":
      return 500;
    case "1d":
      return 365;
  }
}

export function getBinanceKlineEndpoint(
  symbol: string,
  interval: string,
  limit: number,
): string {
  const baseUrl = process.env.NEXT_PUBLIC_BINANCE_REST_BASE_URL;
  return `${baseUrl}/klines?symbol=${symbol.toUpperCase()}&interval=${interval}&limit=${limit}`;
}
