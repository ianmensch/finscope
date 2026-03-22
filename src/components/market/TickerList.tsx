'use client';

import { useMemo } from 'react';
import { useMarketStore } from '@/store/marketStore';
import { useChartStore } from '@/store/chartStore';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { formatCurrency, formatCompact } from '@/lib/utils/format';
import { toBinancePair } from '@/lib/api/coingecko';

export function TickerList() {
  const { coins, searchQuery, setSearchQuery } = useMarketStore();
  const { setSymbol } = useChartStore();

  const filtered = useMemo(() => {
    if (!searchQuery) return coins.slice(0, 50);
    const q = searchQuery.toLowerCase();
    return coins.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.symbol.toLowerCase().includes(q)
    );
  }, [coins, searchQuery]);

  return (
    <Card className="h-full flex flex-col overflow-hidden">
      <CardHeader className="py-3 px-4 space-y-2">
        <CardTitle className="text-sm font-medium">Markets</CardTitle>
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            placeholder="Search..."
            className="pl-8 h-8 text-xs"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-0 min-h-0">
        <ScrollArea className="h-full">
          {/* Header */}
          <div className="sticky top-0 bg-card/95 backdrop-blur-sm px-4 py-1.5 grid grid-cols-[1fr_auto_auto] gap-2 text-[10px] text-muted-foreground uppercase tracking-wider border-b border-border">
            <span>Name</span>
            <span className="text-right w-20">Price</span>
            <span className="text-right w-16">24h</span>
          </div>

          {/* Rows */}
          <div className="px-2">
            {filtered.map((coin) => (
              <button
                key={coin.id}
                className="w-full grid grid-cols-[1fr_auto_auto] gap-2 items-center px-2 py-2 hover:bg-accent/50 rounded transition-colors text-left"
                onClick={() => setSymbol(toBinancePair(coin.symbol))}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <img
                    src={coin.image}
                    alt=""
                    className="w-5 h-5 rounded-full shrink-0"
                    loading="lazy"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-medium truncate">{coin.symbol.toUpperCase()}</div>
                    <div className="text-[10px] text-muted-foreground truncate">{coin.name}</div>
                  </div>
                </div>
                <span className="text-xs font-mono text-right w-20">
                  {formatCurrency(coin.current_price)}
                </span>
                <span
                  className={`text-xs font-mono text-right w-16 ${
                    coin.price_change_percentage_24h >= 0
                      ? 'text-emerald-500'
                      : 'text-red-500'
                  }`}
                >
                  {coin.price_change_percentage_24h >= 0 ? '+' : ''}
                  {coin.price_change_percentage_24h?.toFixed(1)}%
                </span>
              </button>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
