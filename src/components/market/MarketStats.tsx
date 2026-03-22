'use client';

import { useMarketStore } from '@/store/marketStore';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { formatPercent } from '@/lib/math/precision';

export function MarketStats() {
  const { globalData } = useMarketStore();

  if (!globalData) {
    return (
      <Card>
        <CardContent className="p-4 text-sm text-muted-foreground">
          Loading market stats...
        </CardContent>
      </Card>
    );
  }

  const dominance = Object.entries(globalData.market_cap_percentage)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 8);

  return (
    <Card className="h-full flex flex-col overflow-hidden">
      <CardHeader className="py-3 px-4 shrink-0">
        <CardTitle className="text-sm font-medium">Market Dominance</CardTitle>
      </CardHeader>
      <CardContent className="px-4 pb-4 space-y-2 overflow-auto flex-1">
        {dominance.map(([coin, pct]) => (
          <div key={coin} className="flex items-center gap-2">
            <span className="text-xs font-medium uppercase w-10">{coin}</span>
            <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary/60 rounded-full transition-all"
                style={{ width: `${Math.min(pct, 100)}%` }}
              />
            </div>
            <span className="text-xs text-muted-foreground w-12 text-right">
              {pct.toFixed(1)}%
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
