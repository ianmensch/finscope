'use client';

import { useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { CandlestickChart } from '@/components/chart/CandlestickChart';
import { TickerList } from '@/components/market/TickerList';
import { useChartStore } from '@/store/chartStore';
import { useMarketData } from '@/hooks/useMarketData';

export default function ChartPage() {
  const params = useParams();
  const symbol = (params.symbol as string)?.toUpperCase() || 'BTCUSDT';
  const { setSymbol } = useChartStore();

  useMarketData(60_000);

  useEffect(() => {
    setSymbol(symbol);
  }, [symbol, setSymbol]);

  return (
    <div className="h-full flex flex-col">
      <Header />
      <div className="flex-1 flex gap-3 p-3 min-h-0">
        <div className="flex-1 min-w-0">
          <CandlestickChart />
        </div>
        <div className="w-72 hidden lg:block">
          <TickerList />
        </div>
      </div>
    </div>
  );
}
