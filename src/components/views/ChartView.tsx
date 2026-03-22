'use client';

import { CandlestickChart } from '@/components/chart/CandlestickChart';
import { TickerList } from '@/components/market/TickerList';

export function ChartView() {
  return (
    <div className="h-full flex gap-3 p-3">
      <div className="flex-1 min-w-0">
        <CandlestickChart />
      </div>
      <div className="w-72 hidden lg:block">
        <TickerList />
      </div>
    </div>
  );
}
