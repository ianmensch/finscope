'use client';

import { useMarketStore } from '@/store/marketStore';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { TrendingUp, TrendingDown, DollarSign, BarChart3 } from 'lucide-react';
import { formatCompact } from '@/lib/utils/format';
import { formatPercent } from '@/lib/math/precision';

export function MarketOverview() {
  const { globalData, coins, isLoading } = useMarketStore();

  const gainers = [...coins]
    .filter((c) => c.price_change_percentage_24h > 0)
    .sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h)
    .slice(0, 3);

  const losers = [...coins]
    .filter((c) => c.price_change_percentage_24h < 0)
    .sort((a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h)
    .slice(0, 3);

  if (isLoading && !globalData) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[...Array(4)].map((_, i) => (
          <Card key={i}>
            <CardContent className="p-4 space-y-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-7 w-32" />
              <Skeleton className="h-3 w-16" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-2 text-muted-foreground mb-1">
            <DollarSign className="h-4 w-4" />
            <span className="text-xs">Total Market Cap</span>
          </div>
          <div className="text-lg font-bold">
            {globalData ? formatCompact(globalData.total_market_cap.usd) : '--'}
          </div>
          {globalData && (
            <span
              className={`text-xs ${
                globalData.market_cap_change_percentage_24h_usd >= 0
                  ? 'text-emerald-500'
                  : 'text-red-500'
              }`}
            >
              {formatPercent(globalData.market_cap_change_percentage_24h_usd)}
            </span>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-2 text-muted-foreground mb-1">
            <BarChart3 className="h-4 w-4" />
            <span className="text-xs">24h Volume</span>
          </div>
          <div className="text-lg font-bold">
            {globalData ? formatCompact(globalData.total_volume.usd) : '--'}
          </div>
          <span className="text-xs text-muted-foreground">
            {globalData ? `${globalData.active_cryptocurrencies.toLocaleString()} coins` : ''}
          </span>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-2 text-emerald-500 mb-1">
            <TrendingUp className="h-4 w-4" />
            <span className="text-xs">Top Gainers</span>
          </div>
          <div className="space-y-1">
            {gainers.map((c) => (
              <div key={c.id} className="flex items-center justify-between text-xs">
                <span className="font-medium">{c.symbol.toUpperCase()}</span>
                <span className="text-emerald-500 font-mono">
                  +{c.price_change_percentage_24h.toFixed(1)}%
                </span>
              </div>
            ))}
            {gainers.length === 0 && (
              <span className="text-xs text-muted-foreground">Loading...</span>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-2 text-red-500 mb-1">
            <TrendingDown className="h-4 w-4" />
            <span className="text-xs">Top Losers</span>
          </div>
          <div className="space-y-1">
            {losers.map((c) => (
              <div key={c.id} className="flex items-center justify-between text-xs">
                <span className="font-medium">{c.symbol.toUpperCase()}</span>
                <span className="text-red-500 font-mono">
                  {c.price_change_percentage_24h.toFixed(1)}%
                </span>
              </div>
            ))}
            {losers.length === 0 && (
              <span className="text-xs text-muted-foreground">Loading...</span>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
