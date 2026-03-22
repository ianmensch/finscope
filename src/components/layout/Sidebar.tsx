'use client';

import { useState } from 'react';
import {
  BarChart3,
  Newspaper,
  LayoutGrid,
  LineChart,
  ChevronLeft,
  ChevronRight,
  Blocks,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

type View = 'dashboard' | 'chart' | 'treemap' | 'news' | 'workspace';

interface SidebarProps {
  activeView: View;
  onViewChange: (view: View) => void;
}

const NAV_ITEMS: { id: View; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutGrid className="h-5 w-5" /> },
  { id: 'chart', label: 'Chart', icon: <LineChart className="h-5 w-5" /> },
  { id: 'treemap', label: 'Treemap', icon: <BarChart3 className="h-5 w-5" /> },
  { id: 'news', label: 'News', icon: <Newspaper className="h-5 w-5" /> },
  { id: 'workspace', label: 'Workspace', icon: <Blocks className="h-5 w-5" /> },
];

export function Sidebar({ activeView, onViewChange }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(true);

  return (
    <aside
      className={cn(
        'border-r border-border bg-card flex flex-col shrink-0 transition-all duration-200',
        collapsed ? 'w-14' : 'w-48'
      )}
    >
      <nav className="flex-1 py-2">
        {NAV_ITEMS.map((item) =>
          collapsed ? (
            <Tooltip key={item.id}>
              <TooltipTrigger
                className={cn(
                  'w-full flex items-center justify-center gap-3 px-4 py-2.5 text-sm transition-colors cursor-pointer',
                  activeView === item.id
                    ? 'bg-accent text-accent-foreground'
                    : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground'
                )}
                onClick={() => onViewChange(item.id)}
              >
                {item.icon}
              </TooltipTrigger>
              <TooltipContent side="right">
                <p>{item.label}</p>
              </TooltipContent>
            </Tooltip>
          ) : (
            <button
              key={item.id}
              className={cn(
                'w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors',
                activeView === item.id
                  ? 'bg-accent text-accent-foreground'
                  : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground'
              )}
              onClick={() => onViewChange(item.id)}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          )
        )}
      </nav>

      <div className="p-2 border-t border-border">
        <Button
          variant="ghost"
          size="icon"
          className="w-full h-8"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>
    </aside>
  );
}

export type { View };
