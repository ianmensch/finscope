"use client";

import { useEffect, useState, useCallback } from "react";
import { fetchCryptoNews, type NewsItem } from "@/lib/api/news";

export type NewsFilter = "hot" | "rising" | "bullish" | "bearish";

export type NewsFetcher = (filter: NewsFilter) => Promise<NewsItem[]>;

/**
 * Hook — fetcher is injectable for testing.
 * Pass a mock fetcher to test filter changes, loading states, error handling.
 */
export function useNewsFeed(fetcher: NewsFetcher = fetchCryptoNews) {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<NewsFilter>("hot");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const items = await fetcher(filter);
      setNews(items);
    } catch {
      // Keep existing news on error
    } finally {
      setLoading(false);
    }
  }, [filter, fetcher]);

  useEffect(() => {
    load();
    const interval = setInterval(load, 120_000);
    return () => clearInterval(interval);
  }, [load]);

  return { news, loading, filter, setFilter, refresh: load };
}
