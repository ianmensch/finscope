'use client';

import { useEffect, useState, useCallback } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';
import { fetchCryptoNews, type NewsItem } from '@/lib/api/news';
import { NewsCard } from './NewsCard';

export function NewsFeed() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'hot' | 'rising' | 'bullish' | 'bearish'>('hot');

  const loadNews = useCallback(async () => {
    setLoading(true);
    try {
      const items = await fetchCryptoNews(filter);
      setNews(items);
    } catch {
      // Keep existing news on error
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    loadNews();
    const interval = setInterval(loadNews, 120_000); // Refresh every 2 min
    return () => clearInterval(interval);
  }, [loadNews]);

  return (
    <Card className="h-full flex flex-col overflow-hidden">
      <CardHeader className="py-3 px-4 flex-row items-center justify-between space-y-0">
        <CardTitle className="text-sm font-medium">News Feed</CardTitle>
        <div className="flex items-center gap-1.5">
          {(['hot', 'rising', 'bullish', 'bearish'] as const).map((f) => (
            <button
              key={f}
              className={`px-2 py-0.5 text-xs rounded transition-colors ${
                filter === f
                  ? 'bg-primary/20 text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            onClick={loadNews}
            disabled={loading}
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-0 min-h-0">
        <ScrollArea className="h-full">
          <div className="px-4 pb-4 space-y-2">
            {loading && news.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground text-sm">
                Loading news...
              </div>
            ) : (
              news.map((item) => <NewsCard key={item.id} item={item} />)
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
