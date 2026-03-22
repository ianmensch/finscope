'use client';

import type { WidgetType } from '@/types/workspace';
import { CandlestickChart } from '@/components/chart/CandlestickChart';
import { MarketTreemap } from '@/components/treemap/MarketTreemap';
import { NewsFeed } from '@/components/news/NewsFeed';
import { TickerList } from '@/components/market/TickerList';
import { MarketStats } from '@/components/market/MarketStats';
import { MarketOverview } from '@/components/market/MarketOverview';

const WIDGET_MAP: Record<WidgetType, React.ComponentType> = {
  'candlestick-chart': CandlestickChart,
  'market-treemap': MarketTreemap,
  'news-feed': NewsFeed,
  'ticker-list': TickerList,
  'market-stats': MarketStats,
  'market-overview': MarketOverviewWrapper,
};

function MarketOverviewWrapper() {
  return (
    <div className="h-full overflow-auto p-2">
      <MarketOverview />
    </div>
  );
}

interface WidgetRendererProps {
  type: WidgetType;
}

export function WidgetRenderer({ type }: WidgetRendererProps) {
  const Component = WIDGET_MAP[type];
  if (!Component) return <div className="p-4 text-muted-foreground">Unknown widget: {type}</div>;

  return (
    <div className="w-full h-full overflow-auto bg-card rounded-lg">
      <Component />
    </div>
  );
}
