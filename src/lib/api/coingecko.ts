import type {
  CoinMarketData,
  MarketGlobalData,
  MarketCategory,
} from "@/types/market";

const BASE_URL = process.env.NEXT_PUBLIC_COINGECKO_BASE_URL;

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    headers: { accept: "application/json" },
  });

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error("CoinGecko rate limit exceeded. Please wait a moment.");
    }
    throw new Error(`CoinGecko API error: ${response.status}`);
  }

  return response.json();
}

export async function getMarketData(
  page: number = 1,
  perPage: number = 100,
  currency: string = "usd",
): Promise<CoinMarketData[]> {
  const url = `${BASE_URL}/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=${perPage}&page=${page}&sparkline=true&price_change_percentage=7d`;
  return fetchJson<CoinMarketData[]>(url);
}

export async function getGlobalData(): Promise<MarketGlobalData> {
  const data = await fetchJson<{ data: MarketGlobalData }>(
    `${BASE_URL}/global`,
  );
  return data.data;
}

export async function searchCoins(
  query: string,
): Promise<{ id: string; name: string; symbol: string; thumb: string }[]> {
  const data = await fetchJson<{
    coins: { id: string; name: string; symbol: string; thumb: string }[];
  }>(`${BASE_URL}/search?query=${encodeURIComponent(query)}`);
  return data.coins.slice(0, 20);
}

export async function getCoinPrice(
  ids: string[],
  currency: string = "usd",
): Promise<Record<string, { usd: number; usd_24h_change: number }>> {
  const url = `${BASE_URL}/simple/price?ids=${ids.join(",")}&vs_currencies=${currency}&include_24hr_change=true`;
  return fetchJson(url);
}

export async function getCategories(): Promise<MarketCategory[]> {
  return fetchJson<MarketCategory[]>(`${BASE_URL}/coins/categories`);
}

// Map CoinGecko symbol to Binance pair
export function toBinancePair(symbol: string): string {
  return `${symbol.toUpperCase()}USDT`;
}

// Map Binance pair to CoinGecko id (common mappings)
const BINANCE_TO_COINGECKO: Record<string, string> = {
  BTC: "bitcoin",
  ETH: "ethereum",
  BNB: "binancecoin",
  SOL: "solana",
  XRP: "ripple",
  DOGE: "dogecoin",
  ADA: "cardano",
  AVAX: "avalanche-2",
  DOT: "polkadot",
  MATIC: "matic-network",
  LINK: "chainlink",
  UNI: "uniswap",
  ATOM: "cosmos",
  LTC: "litecoin",
  FIL: "filecoin",
  APT: "aptos",
  ARB: "arbitrum",
  OP: "optimism",
  SUI: "sui",
  NEAR: "near",
};

export function binanceSymbolToCoingeckoId(symbol: string): string | undefined {
  const base = symbol.replace("USDT", "").replace("BUSD", "");
  return BINANCE_TO_COINGECKO[base];
}
