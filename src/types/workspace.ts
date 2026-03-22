import type { GridLayoutItem } from '@/components/grid/types';

export type WidgetType =
  | 'candlestick-chart'
  | 'market-treemap'
  | 'news-feed'
  | 'ticker-list'
  | 'market-stats'
  | 'market-overview';

export interface WorkspaceWidget extends GridLayoutItem {
  type: WidgetType;
  props?: Record<string, unknown>;
}

export interface Workspace {
  id: string;
  name: string;
  widgets: WorkspaceWidget[];
}

export const WIDGET_INFO: Record<WidgetType, { label: string; icon: string; defaultW: number; defaultH: number; minW: number; minH: number }> = {
  'candlestick-chart': { label: 'Candlestick Chart', icon: '📈', defaultW: 16, defaultH: 16, minW: 8, minH: 8 },
  'market-treemap': { label: 'Market Treemap', icon: '🗺️', defaultW: 16, defaultH: 12, minW: 8, minH: 6 },
  'news-feed': { label: 'News Feed', icon: '📰', defaultW: 10, defaultH: 12, minW: 6, minH: 6 },
  'ticker-list': { label: 'Ticker List', icon: '📊', defaultW: 8, defaultH: 14, minW: 6, minH: 6 },
  'market-stats': { label: 'Market Stats', icon: '📉', defaultW: 8, defaultH: 8, minW: 6, minH: 4 },
  'market-overview': { label: 'Market Overview', icon: '💰', defaultW: 32, defaultH: 5, minW: 16, minH: 4 },
};
