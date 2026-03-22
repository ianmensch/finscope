'use client';

import { memo } from 'react';
import type { GridLayoutItem, ResizeHandle } from './types';
import { cn } from '@/lib/utils';

interface GridItemProps {
  item: GridLayoutItem;
  style: React.CSSProperties;
  isEditing: boolean;
  isDragging: boolean;
  isResizing: boolean;
  onDragStart: (e: React.PointerEvent, item: GridLayoutItem) => void;
  onResizeStart: (e: React.PointerEvent, item: GridLayoutItem, handle: ResizeHandle) => void;
  children: React.ReactNode;
}

const RESIZE_HANDLES: { handle: ResizeHandle; className: string; cursor: string }[] = [
  { handle: 'se', className: 'bottom-0 right-0 w-4 h-4 cursor-se-resize', cursor: 'se-resize' },
  { handle: 'sw', className: 'bottom-0 left-0 w-4 h-4 cursor-sw-resize', cursor: 'sw-resize' },
  { handle: 'ne', className: 'top-0 right-0 w-4 h-4 cursor-ne-resize', cursor: 'ne-resize' },
  { handle: 'nw', className: 'top-0 left-0 w-4 h-4 cursor-nw-resize', cursor: 'nw-resize' },
  { handle: 'e', className: 'top-1/2 -translate-y-1/2 right-0 w-2 h-8 cursor-e-resize', cursor: 'e-resize' },
  { handle: 'w', className: 'top-1/2 -translate-y-1/2 left-0 w-2 h-8 cursor-w-resize', cursor: 'w-resize' },
  { handle: 's', className: 'left-1/2 -translate-x-1/2 bottom-0 h-2 w-8 cursor-s-resize', cursor: 's-resize' },
  { handle: 'n', className: 'left-1/2 -translate-x-1/2 top-0 h-2 w-8 cursor-n-resize', cursor: 'n-resize' },
];

export const GridItem = memo(function GridItem({
  item,
  style,
  isEditing,
  isDragging,
  isResizing,
  onDragStart,
  onResizeStart,
  children,
}: GridItemProps) {
  return (
    <div
      className={cn(
        'absolute rounded-lg overflow-hidden transition-shadow',
        isDragging && 'z-50 opacity-80 shadow-2xl shadow-primary/20',
        isResizing && 'z-50 shadow-lg',
        isEditing && !isDragging && !isResizing && 'ring-1 ring-border hover:ring-primary/50',
      )}
      style={{
        ...style,
        transition: isDragging || isResizing ? 'none' : 'transform 200ms ease, width 200ms ease, height 200ms ease',
      }}
    >
      {/* Drag handle - top bar */}
      {isEditing && !item.static && (
        <div
          className="absolute top-0 left-0 right-0 h-7 z-10 flex items-center justify-center cursor-grab active:cursor-grabbing bg-gradient-to-b from-black/40 to-transparent opacity-0 hover:opacity-100 transition-opacity"
          onPointerDown={(e) => onDragStart(e, item)}
        >
          <div className="flex gap-0.5">
            <div className="w-1 h-1 rounded-full bg-white/60" />
            <div className="w-1 h-1 rounded-full bg-white/60" />
            <div className="w-1 h-1 rounded-full bg-white/60" />
            <div className="w-1 h-1 rounded-full bg-white/60" />
            <div className="w-1 h-1 rounded-full bg-white/60" />
            <div className="w-1 h-1 rounded-full bg-white/60" />
          </div>
        </div>
      )}

      {/* Content - overflow auto so internal scrolling works */}
      <div className="w-full h-full overflow-auto">{children}</div>

      {/* Resize handles */}
      {isEditing && !item.static &&
        RESIZE_HANDLES.map(({ handle, className }) => (
          <div
            key={handle}
            className={cn('absolute z-20 opacity-0 hover:opacity-100', className)}
            onPointerDown={(e) => onResizeStart(e, item, handle)}
          >
            {handle === 'se' && (
              <div className="absolute bottom-0.5 right-0.5 w-2.5 h-2.5 border-b-2 border-r-2 border-primary/60 rounded-br-sm" />
            )}
          </div>
        ))}
    </div>
  );
});
