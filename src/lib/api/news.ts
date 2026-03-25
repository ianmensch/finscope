export interface NewsItem {
  id: string;
  title: string;
  url: string;
  source: string;
  publishedAt: string;
  currencies?: { code: string; title: string }[];
  kind: "news" | "media";
  domain: string;
}

interface CryptoPanicResponse {
  count: number;
  results: {
    id: number;
    title: string;
    url: string;
    source: { title: string; domain: string };
    published_at: string;
    currencies?: { code: string; title: string }[];
    kind: string;
  }[];
}

const CRYPTOPANIC_BASE = process.env.NEXT_PUBLIC_CRYPTOPANIC_BASE_URL;

/**
 * Fetch latest crypto news from CryptoPanic (free API).
 * Note: Free tier has limited requests. Falls back to mock data if unavailable.
 */
export async function fetchCryptoNews(
  filter:
    | "rising"
    | "hot"
    | "bullish"
    | "bearish"
    | "important"
    | "lol" = "hot",
  currencies?: string,
): Promise<NewsItem[]> {
  try {
    let url = `${CRYPTOPANIC_BASE}/posts/?auth_token=free&filter=${filter}&public=true`;
    if (currencies) {
      url += `&currencies=${currencies}`;
    }

    const response = await fetch(url);

    if (!response.ok) {
      return getMockNews();
    }

    const data: CryptoPanicResponse = await response.json();

    return data.results.map((item) => ({
      id: String(item.id),
      title: item.title,
      url: item.url,
      source: item.source.title,
      publishedAt: item.published_at,
      currencies: item.currencies,
      kind: item.kind as "news" | "media",
      domain: item.source.domain,
    }));
  } catch {
    return getMockNews();
  }
}

function getMockNews(): NewsItem[] {
  const now = Date.now();
  return [
    {
      id: "1",
      title:
        "Bitcoin Surges Past Key Resistance Level as Institutional Interest Grows",
      url: "#",
      source: "CoinDesk",
      publishedAt: new Date(now - 3600000).toISOString(),
      currencies: [{ code: "BTC", title: "Bitcoin" }],
      kind: "news",
      domain: "coindesk.com",
    },
    {
      id: "2",
      title: "Ethereum Layer 2 Solutions See Record Transaction Volume",
      url: "#",
      source: "The Block",
      publishedAt: new Date(now - 7200000).toISOString(),
      currencies: [{ code: "ETH", title: "Ethereum" }],
      kind: "news",
      domain: "theblock.co",
    },
    {
      id: "3",
      title: "DeFi Total Value Locked Reaches New All-Time High",
      url: "#",
      source: "DeFi Pulse",
      publishedAt: new Date(now - 10800000).toISOString(),
      kind: "news",
      domain: "defipulse.com",
    },
    {
      id: "4",
      title: "Major Exchange Announces Support for New Token Standards",
      url: "#",
      source: "CryptoSlate",
      publishedAt: new Date(now - 14400000).toISOString(),
      kind: "news",
      domain: "cryptoslate.com",
    },
    {
      id: "5",
      title: "Regulatory Framework for Digital Assets Takes Shape in Asia",
      url: "#",
      source: "Bloomberg",
      publishedAt: new Date(now - 18000000).toISOString(),
      kind: "news",
      domain: "bloomberg.com",
    },
    {
      id: "6",
      title: "NFT Market Shows Signs of Recovery with Rising Floor Prices",
      url: "#",
      source: "NFT Now",
      publishedAt: new Date(now - 21600000).toISOString(),
      kind: "news",
      domain: "nftnow.com",
    },
    {
      id: "7",
      title: "Solana Ecosystem Attracts New Wave of Developer Activity",
      url: "#",
      source: "Decrypt",
      publishedAt: new Date(now - 25200000).toISOString(),
      currencies: [{ code: "SOL", title: "Solana" }],
      kind: "news",
      domain: "decrypt.co",
    },
    {
      id: "8",
      title: "Central Bank Digital Currency Pilots Expand Across Europe",
      url: "#",
      source: "Reuters",
      publishedAt: new Date(now - 28800000).toISOString(),
      kind: "news",
      domain: "reuters.com",
    },
  ];
}
