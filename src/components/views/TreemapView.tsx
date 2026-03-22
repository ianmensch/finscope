'use client';

import { MarketTreemap } from '@/components/treemap/MarketTreemap';
import { MarketOverview } from '@/components/market/MarketOverview';

export function TreemapView() {
  return (
    <div className="h-full flex flex-col gap-3 p-3">
      <MarketOverview />
      <div className="flex-1 min-h-0">
        <MarketTreemap />
      </div>
    </div>
  );
}
