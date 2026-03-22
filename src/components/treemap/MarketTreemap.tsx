'use client';

import { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { useMarketStore } from '@/store/marketStore';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import type { CoinMarketData } from '@/types/market';

// Crypto category mapping
const CATEGORY_MAP: Record<string, string> = {
  bitcoin: 'Store of Value',
  ethereum: 'Smart Contracts',
  binancecoin: 'Exchange',
  solana: 'Layer 1',
  ripple: 'Payments',
  dogecoin: 'Meme',
  cardano: 'Layer 1',
  'avalanche-2': 'Layer 1',
  polkadot: 'Layer 0',
  'matic-network': 'Layer 2',
  chainlink: 'Oracle',
  uniswap: 'DeFi',
  cosmos: 'Layer 0',
  litecoin: 'Payments',
  filecoin: 'Storage',
  aptos: 'Layer 1',
  arbitrum: 'Layer 2',
  optimism: 'Layer 2',
  sui: 'Layer 1',
  near: 'Layer 1',
  'shiba-inu': 'Meme',
  tron: 'Layer 1',
  'wrapped-bitcoin': 'Wrapped',
  'internet-computer': 'Layer 1',
  stellar: 'Payments',
};

function getCategory(coin: CoinMarketData): string {
  return CATEGORY_MAP[coin.id] || 'Other';
}

function getColor(change: number): string {
  if (change > 10) return '#15803d';
  if (change > 5) return '#16a34a';
  if (change > 2) return '#22c55e';
  if (change > 0) return '#4ade80';
  if (change === 0) return '#6b7280';
  if (change > -2) return '#f87171';
  if (change > -5) return '#ef4444';
  if (change > -10) return '#dc2626';
  return '#b91c1c';
}

interface TreeNode {
  name: string;
  value: number;
  change?: number;
  symbol?: string;
  itemStyle?: { color: string };
  children?: TreeNode[];
}

export function MarketTreemap() {
  const { coins } = useMarketStore();

  const option = useMemo(() => {
    if (coins.length === 0) return null;

    // Group by category
    const categoryMap = new Map<string, TreeNode[]>();

    for (const coin of coins.slice(0, 50)) {
      const category = getCategory(coin);
      if (!categoryMap.has(category)) {
        categoryMap.set(category, []);
      }
      const change = coin.price_change_percentage_24h || 0;
      categoryMap.get(category)!.push({
        name: coin.symbol.toUpperCase(),
        value: coin.market_cap,
        change,
        symbol: coin.symbol,
        itemStyle: { color: getColor(change) },
      });
    }

    const treeData: TreeNode[] = Array.from(categoryMap.entries())
      .map(([category, children]) => ({
        name: category,
        value: children.reduce((sum, c) => sum + c.value, 0),
        children: children.sort((a, b) => b.value - a.value),
      }))
      .sort((a, b) => b.value - a.value);

    return {
      tooltip: {
        formatter: (info: { data: TreeNode }) => {
          const { data } = info;
          if (!data.symbol) return `<strong>${data.name}</strong>`;
          const change = (data.change ?? 0).toFixed(2);
          const color = (data.change ?? 0) >= 0 ? '#22c55e' : '#ef4444';
          const sign = (data.change ?? 0) >= 0 ? '+' : '';
          const mcap =
            data.value >= 1e9
              ? `$${(data.value / 1e9).toFixed(2)}B`
              : `$${(data.value / 1e6).toFixed(2)}M`;
          return `
            <div style="font-size:13px">
              <strong>${data.name}</strong><br/>
              Market Cap: ${mcap}<br/>
              24h: <span style="color:${color}">${sign}${change}%</span>
            </div>
          `;
        },
      },
      series: [
        {
          type: 'treemap',
          data: treeData,
          width: '100%',
          height: '100%',
          roam: false,
          nodeClick: false,
          breadcrumb: {
            show: true,
            top: 4,
            left: 8,
            itemStyle: { color: '#1f2937', borderColor: '#374151' },
            textStyle: { color: '#9ca3af', fontSize: 11 },
          },
          label: {
            show: true,
            formatter: (params: { data: TreeNode }) => {
              const { name, change } = params.data;
              if (change === undefined) return name;
              const sign = change >= 0 ? '+' : '';
              return `{name|${name}}\n{change|${sign}${change.toFixed(1)}%}`;
            },
            rich: {
              name: {
                fontSize: 13,
                fontWeight: 'bold',
                color: '#fff',
              },
              change: {
                fontSize: 11,
                color: '#e5e7eb',
              },
            },
          },
          upperLabel: {
            show: true,
            height: 22,
            fontSize: 11,
            fontWeight: 'bold',
            color: '#e5e7eb',
            backgroundColor: 'rgba(0,0,0,0.4)',
            padding: [3, 8],
            borderRadius: 2,
          },
          itemStyle: {
            borderColor: '#111827',
            borderWidth: 1,
            gapWidth: 2,
          },
          levels: [
            {
              itemStyle: {
                borderColor: '#374151',
                borderWidth: 3,
                gapWidth: 3,
              },
              upperLabel: {
                show: true,
              },
            },
            {
              itemStyle: {
                borderColor: '#1f2937',
                borderWidth: 1,
                gapWidth: 2,
              },
            },
          ],
        },
      ],
    };
  }, [coins]);

  if (!option) {
    return (
      <Card className="h-full flex items-center justify-center">
        <div className="text-muted-foreground text-sm">Loading treemap...</div>
      </Card>
    );
  }

  return (
    <Card className="h-full flex flex-col overflow-hidden">
      <CardHeader className="py-3 px-4">
        <CardTitle className="text-sm font-medium">Market Treemap</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 p-0 min-h-0 relative">
        <div className="absolute inset-0">
          <ReactECharts
            option={option}
            style={{ width: '100%', height: '100%' }}
            opts={{ renderer: 'canvas' }}
            notMerge
            theme="dark"
          />
        </div>
      </CardContent>
    </Card>
  );
}
