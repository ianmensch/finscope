'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { WIDGET_INFO, type WidgetType } from '@/types/workspace';

interface WidgetPickerProps {
  onAdd: (type: WidgetType) => void;
}

export function WidgetPicker({ onAdd }: WidgetPickerProps) {
  const [open, setOpen] = useState(false);
  const widgets = Object.entries(WIDGET_INFO) as [WidgetType, (typeof WIDGET_INFO)[WidgetType]][];

  const handleAdd = (type: WidgetType) => {
    onAdd(type);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        className="inline-flex items-center justify-center gap-1.5 rounded-md border border-border bg-transparent px-3 py-1 text-xs font-medium text-foreground hover:bg-accent transition-colors cursor-pointer h-7"
      >
        <Plus className="h-3.5 w-3.5" />
        Add Widget
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Widget</DialogTitle>
        </DialogHeader>
        <div className="mt-2 space-y-2">
          {widgets.map(([type, info]) => (
            <button
              key={type}
              className="w-full flex items-center gap-3 px-3 py-3 rounded-lg border border-border hover:bg-accent transition-colors text-left"
              onClick={() => handleAdd(type)}
            >
              <span className="text-xl">{info.icon}</span>
              <div>
                <div className="text-sm font-medium">{info.label}</div>
                <div className="text-xs text-muted-foreground">
                  {info.defaultW}x{info.defaultH} grid units
                </div>
              </div>
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
