import type { OHLCV, Timeframe, BINANCE_INTERVALS } from "@/types/chart";

type CandleHandler = (candle: OHLCV) => void;

interface Subscription {
  symbol: string;
  timeframe: Timeframe;
  handler: CandleHandler;
}

const BINANCE_WS_BASE = process.env.NEXT_PUBLIC_BINANCE_WS_BASE_URL;

export class BinanceSocket {
  private ws: WebSocket | null = null;
  private subscriptions: Map<string, Subscription> = new Map();
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 10;
  private onConnectionChange?: (connected: boolean) => void;

  constructor(onConnectionChange?: (connected: boolean) => void) {
    this.onConnectionChange = onConnectionChange;
  }

  private getStreamName(symbol: string, timeframe: Timeframe): string {
    return `${symbol.toLowerCase()}@kline_${timeframe}`;
  }

  private getSubKey(symbol: string, timeframe: Timeframe): string {
    return `${symbol}_${timeframe}`;
  }

  subscribe(
    symbol: string,
    timeframe: Timeframe,
    handler: CandleHandler,
  ): () => void {
    const key = this.getSubKey(symbol, timeframe);
    this.subscriptions.set(key, { symbol, timeframe, handler });
    this.reconnect();

    return () => {
      this.subscriptions.delete(key);
      if (this.subscriptions.size === 0) {
        this.disconnect();
      } else {
        this.reconnect();
      }
    };
  }

  private buildUrl(): string {
    const streams = Array.from(this.subscriptions.values()).map((sub) =>
      this.getStreamName(sub.symbol, sub.timeframe),
    );
    if (streams.length === 0) return "";
    if (streams.length === 1) return `${BINANCE_WS_BASE}/${streams[0]}`;
    const wsBase = BINANCE_WS_BASE.replace(/\/ws$/, "");
    return `${wsBase}/stream?streams=${streams.join("/")}`;
  }

  private connect() {
    const url = this.buildUrl();
    if (!url) return;

    this.disconnect(false);
    this.ws = new WebSocket(url);

    this.ws.onopen = () => {
      this.reconnectAttempts = 0;
      this.onConnectionChange?.(true);
    };

    this.ws.onmessage = (event) => {
      try {
        const raw = JSON.parse(event.data);
        // Combined stream format: { stream: "...", data: {...} }
        // Single stream format: { e: "kline", ... }
        const data = raw.data || raw;

        if (data.e === "kline") {
          const k = data.k;
          const symbol = data.s;
          const interval = k.i as Timeframe;
          const key = this.getSubKey(symbol, interval);
          const sub = this.subscriptions.get(key);

          if (sub) {
            const candle: OHLCV = {
              time: Math.floor(k.t / 1000), // Convert ms to seconds
              open: parseFloat(k.o),
              high: parseFloat(k.h),
              low: parseFloat(k.l),
              close: parseFloat(k.c),
              volume: parseFloat(k.v),
            };
            sub.handler(candle);
          }
        }
      } catch {
        // Ignore parse errors
      }
    };

    this.ws.onclose = () => {
      this.onConnectionChange?.(false);
      this.scheduleReconnect();
    };

    this.ws.onerror = () => {
      this.onConnectionChange?.(false);
    };
  }

  private reconnect() {
    this.connect();
  }

  private scheduleReconnect() {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) return;
    if (this.subscriptions.size === 0) return;

    const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 30000);
    this.reconnectAttempts++;

    this.reconnectTimer = setTimeout(() => {
      this.connect();
    }, delay);
  }

  disconnect(clearSubs = true) {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.ws) {
      this.ws.onclose = null;
      this.ws.onerror = null;
      this.ws.close();
      this.ws = null;
    }
    if (clearSubs) {
      this.subscriptions.clear();
    }
    this.onConnectionChange?.(false);
  }
}

// Singleton instance
let instance: BinanceSocket | null = null;

export function getBinanceSocket(
  onConnectionChange?: (connected: boolean) => void,
): BinanceSocket {
  if (!instance) {
    instance = new BinanceSocket(onConnectionChange);
  }
  return instance;
}
