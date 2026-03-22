import type { Workspace } from '@/types/workspace';

export const PRESETS: Workspace[] = [
  {
    id: 'trading',
    name: 'Trading',
    widgets: [
      { id: 'w1', type: 'candlestick-chart', x: 0, y: 0, w: 22, h: 20, minW: 8, minH: 8 },
      { id: 'w2', type: 'ticker-list', x: 22, y: 0, w: 10, h: 14, minW: 6, minH: 6 },
      { id: 'w3', type: 'market-stats', x: 22, y: 14, w: 10, h: 6, minW: 6, minH: 4 },
      { id: 'w4', type: 'news-feed', x: 0, y: 20, w: 16, h: 12, minW: 6, minH: 6 },
      { id: 'w5', type: 'market-treemap', x: 16, y: 20, w: 16, h: 12, minW: 8, minH: 6 },
    ],
  },
  {
    id: 'overview',
    name: 'Overview',
    widgets: [
      { id: 'w1', type: 'market-overview', x: 0, y: 0, w: 32, h: 5, minW: 16, minH: 4 },
      { id: 'w2', type: 'market-treemap', x: 0, y: 5, w: 16, h: 14, minW: 8, minH: 6 },
      { id: 'w3', type: 'candlestick-chart', x: 16, y: 5, w: 16, h: 14, minW: 8, minH: 8 },
      { id: 'w4', type: 'news-feed', x: 0, y: 19, w: 16, h: 10, minW: 6, minH: 6 },
      { id: 'w5', type: 'ticker-list', x: 16, y: 19, w: 16, h: 10, minW: 6, minH: 6 },
    ],
  },
  {
    id: 'analysis',
    name: 'Analysis',
    widgets: [
      { id: 'w1', type: 'candlestick-chart', x: 0, y: 0, w: 16, h: 16, minW: 8, minH: 8 },
      { id: 'w2', type: 'market-treemap', x: 16, y: 0, w: 16, h: 16, minW: 8, minH: 6 },
      { id: 'w3', type: 'market-stats', x: 0, y: 16, w: 10, h: 8, minW: 6, minH: 4 },
      { id: 'w4', type: 'news-feed', x: 10, y: 16, w: 12, h: 8, minW: 6, minH: 6 },
      { id: 'w5', type: 'ticker-list', x: 22, y: 16, w: 10, h: 8, minW: 6, minH: 6 },
    ],
  },
];
