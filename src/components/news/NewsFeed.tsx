"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { useNewsFeed, type NewsFilter } from "@/hooks/useNewsFeed";
import { NewsCard } from "./NewsCard";

const FILTERS: NewsFilter[] = ["hot", "rising", "bullish", "bearish"];

export function NewsFeed() {
  const { news, loading, filter, setFilter, refresh } = useNewsFeed();

  return (
    <Card className="h-full flex flex-col overflow-hidden">
      <CardHeader className="py-3 px-4 flex-row items-center justify-between space-y-0">
        <CardTitle className="text-sm font-medium">News Feed</CardTitle>
        <div className="flex items-center gap-1.5">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`px-2 py-0.5 text-xs rounded transition-colors ${
                filter === f
                  ? "bg-primary/20 text-primary"
                  : "text-muted-foreground hover:text-foreground"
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
            onClick={refresh}
            disabled={loading}
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
            />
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
