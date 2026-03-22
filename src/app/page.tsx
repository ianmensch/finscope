'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Sidebar, type View } from '@/components/layout/Sidebar';
import { MobileNav } from '@/components/layout/MobileNav';
import { DashboardView } from '@/components/views/DashboardView';
import { ChartView } from '@/components/views/ChartView';
import { TreemapView } from '@/components/views/TreemapView';
import { NewsView } from '@/components/views/NewsView';
import { WorkspaceView } from '@/components/views/WorkspaceView';
import { useMarketData } from '@/hooks/useMarketData';

export default function Home() {
  const [activeView, setActiveView] = useState<View>('dashboard');

  // Auto-fetch market data
  useMarketData(60_000);

  return (
    <div className="h-full flex flex-col">
      <Header />
      <div className="flex-1 flex min-h-0">
        {/* Desktop sidebar */}
        <div className="hidden md:block">
          <Sidebar activeView={activeView} onViewChange={setActiveView} />
        </div>

        <main className="flex-1 min-w-0 overflow-hidden pb-14 md:pb-0">
          {activeView === 'dashboard' && <DashboardView />}
          {activeView === 'chart' && <ChartView />}
          {activeView === 'treemap' && <TreemapView />}
          {activeView === 'news' && <NewsView />}
          {activeView === 'workspace' && <WorkspaceView />}
        </main>
      </div>

      {/* Mobile bottom nav */}
      <MobileNav activeView={activeView} onViewChange={setActiveView} />
    </div>
  );
}
