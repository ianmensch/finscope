'use client';

import { CandlestickChart } from '@/components/chart/CandlestickChart';
import { MarketOverview } from '@/components/market/MarketOverview';
import { MarketTreemap } from '@/components/treemap/MarketTreemap';
import { NewsFeed } from '@/components/news/NewsFeed';
import { TickerList } from '@/components/market/TickerList';
import { MarketStats } from '@/components/market/MarketStats';

export function DashboardView() {
  return (
    <div className="h-full flex flex-col p-3 gap-3 overflow-auto">
      {/* Top stats */}
      <div className="shrink-0">
        <MarketOverview />
      </div>

      {/* Main content - responsive */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-3">
        {/* Left column */}
        <div className="flex flex-col gap-3 min-h-0">
          {/* Chart */}
          <div className="min-h-[350px] lg:min-h-[300px] lg:flex-[3]">
            <CandlestickChart />
          </div>

          {/* Bottom row */}
          <div className="min-h-[250px] lg:min-h-[200px] lg:flex-[2] grid grid-cols-1 md:grid-cols-2 gap-3">
            <MarketTreemap />
            <NewsFeed />
          </div>
        </div>

        {/* Right sidebar - hidden on mobile */}
        <div className="hidden lg:flex flex-col gap-3 min-h-0">
          <div className="flex-1 min-h-0">
            <TickerList />
          </div>
          <div className="shrink-0">
            <MarketStats />
          </div>
        </div>
      </div>
    </div>
  );
}
