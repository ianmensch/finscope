'use client';

import { useCallback } from 'react';
import { GridLayout } from '@/components/grid/GridLayout';
import { WidgetPicker } from '@/components/grid/WidgetPicker';
import { WidgetRenderer } from '@/components/workspace/WidgetRenderer';
import { useWorkspaceStore } from '@/store/workspaceStore';
import { PRESETS } from '@/components/workspace/presets';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Pencil, Grid3x3, X } from 'lucide-react';
import type { GridLayoutItem } from '@/components/grid/types';
import type { WorkspaceWidget } from '@/types/workspace';
import { cn } from '@/lib/utils';

export function WorkspaceView() {
  const {
    widgets,
    isEditing,
    showGridLines,
    activePresetId,
    setWidgets,
    addWidget,
    removeWidget,
    toggleEditing,
    toggleGridLines,
    loadPreset,
  } = useWorkspaceStore();

  const handleLayoutChange = useCallback(
    (items: GridLayoutItem[]) => {
      const updated = items.map((item) => {
        const existing = widgets.find((w) => w.id === item.id);
        if (existing) {
          return { ...existing, x: item.x, y: item.y, w: item.w, h: item.h };
        }
        return item as WorkspaceWidget;
      });
      setWidgets(updated);
    },
    [widgets, setWidgets]
  );

  const renderItem = useCallback(
    (item: GridLayoutItem) => {
      const widget = widgets.find((w) => w.id === item.id);
      if (!widget) return null;

      return (
        <div className="relative w-full h-full group">
          <WidgetRenderer type={widget.type} />
          {isEditing && (
            <button
              className="absolute top-1 right-1 z-30 p-1 rounded bg-destructive/80 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive"
              onClick={() => removeWidget(widget.id)}
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      );
    },
    [widgets, isEditing, removeWidget]
  );

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Toolbar */}
      <div className="shrink-0 h-10 px-3 flex items-center justify-between border-b border-border bg-card/50">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-muted-foreground">Workspace</span>
          {/* Preset selector */}
          <div className="flex items-center border border-border rounded-md overflow-hidden">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                className={cn(
                  'px-2.5 py-1 text-xs font-medium transition-colors',
                  activePresetId === p.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                )}
                onClick={() => loadPreset(p.id)}
              >
                {p.name}
              </button>
            ))}
          </div>
          {isEditing && (
            <Badge variant="secondary" className="text-[10px]">
              Editing
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {isEditing && (
            <>
              <WidgetPicker onAdd={addWidget} />
              <Button
                variant={showGridLines ? 'secondary' : 'ghost'}
                size="icon"
                className="h-7 w-7"
                onClick={toggleGridLines}
                title="Toggle grid lines"
              >
                <Grid3x3 className="h-3.5 w-3.5" />
              </Button>
            </>
          )}
          <Button
            variant={isEditing ? 'default' : 'ghost'}
            size="sm"
            className="h-7 gap-1 text-xs"
            onClick={toggleEditing}
          >
            <Pencil className="h-3 w-3" />
            {isEditing ? 'Done' : 'Edit'}
          </Button>
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-auto min-h-0">
        <GridLayout
          items={widgets}
          onLayoutChange={handleLayoutChange}
          renderItem={renderItem}
          isEditing={isEditing}
          showGridLines={showGridLines}
        />
      </div>
    </div>
  );
}
