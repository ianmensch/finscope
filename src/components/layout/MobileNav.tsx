'use client';

import {
  BarChart3,
  Newspaper,
  LayoutGrid,
  LineChart,
  Blocks,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { View } from './Sidebar';

interface MobileNavProps {
  activeView: View;
  onViewChange: (view: View) => void;
}

const NAV_ITEMS: { id: View; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Home', icon: <LayoutGrid className="h-5 w-5" /> },
  { id: 'chart', label: 'Chart', icon: <LineChart className="h-5 w-5" /> },
  { id: 'treemap', label: 'Map', icon: <BarChart3 className="h-5 w-5" /> },
  { id: 'news', label: 'News', icon: <Newspaper className="h-5 w-5" /> },
  { id: 'workspace', label: 'Space', icon: <Blocks className="h-5 w-5" /> },
];

export function MobileNav({ activeView, onViewChange }: MobileNavProps) {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border h-14 flex items-center justify-around px-2">
      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          className={cn(
            'flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-colors',
            activeView === item.id
              ? 'text-primary'
              : 'text-muted-foreground'
          )}
          onClick={() => onViewChange(item.id)}
        >
          {item.icon}
          <span className="text-[10px] font-medium">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
