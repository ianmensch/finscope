'use client';

import { useState, useCallback, useRef } from 'react';
import type { DragState, GridConfig, GridLayoutItem } from '../types';
import { pxDeltaToGrid, clampToGrid, calcColWidth } from '../utils/geometry';

interface UseGridDragOptions {
  config: GridConfig;
  containerWidth: number;
  onDragEnd: (itemId: string, x: number, y: number) => void;
}

export function useGridDrag({ config, containerWidth, onDragEnd }: UseGridDragOptions) {
  const [dragState, setDragState] = useState<DragState | null>(null);
  const rafRef = useRef<number | null>(null);

  const colWidth = calcColWidth(containerWidth, config.cols, config.gap, config.containerPadding);

  const handleDragStart = useCallback(
    (e: React.PointerEvent, item: GridLayoutItem) => {
      if (item.static) return;
      e.preventDefault();
      e.stopPropagation();

      const target = e.currentTarget as HTMLElement;
      target.setPointerCapture(e.pointerId);

      setDragState({
        itemId: item.id,
        startPointerX: e.clientX,
        startPointerY: e.clientY,
        startItemX: item.x,
        startItemY: item.y,
        currentX: item.x,
        currentY: item.y,
      });
    },
    []
  );

  const handleDragMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragState) return;

      if (rafRef.current) cancelAnimationFrame(rafRef.current);

      rafRef.current = requestAnimationFrame(() => {
        const deltaX = e.clientX - dragState.startPointerX;
        const deltaY = e.clientY - dragState.startPointerY;

        const gridDeltaX = pxDeltaToGrid(deltaX, colWidth, config.gap);
        const gridDeltaY = pxDeltaToGrid(deltaY, config.rowHeight, config.gap);

        // Find the item's dimensions from the layout
        const newX = dragState.startItemX + gridDeltaX;
        const newY = dragState.startItemY + gridDeltaY;

        // We need item w/h for clamping — but we only track position in drag state
        // Clamping will be done at layout level; here we just compute position
        const clamped = {
          x: Math.max(0, newX),
          y: Math.max(0, newY),
        };

        setDragState((prev) =>
          prev
            ? { ...prev, currentX: clamped.x, currentY: clamped.y }
            : null
        );
      });
    },
    [dragState, colWidth, config.gap, config.rowHeight]
  );

  const handleDragEnd = useCallback(
    (e: React.PointerEvent) => {
      if (!dragState) return;

      const target = e.currentTarget as HTMLElement;
      target.releasePointerCapture(e.pointerId);

      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }

      onDragEnd(dragState.itemId, dragState.currentX, dragState.currentY);
      setDragState(null);
    },
    [dragState, onDragEnd]
  );

  return {
    dragState,
    handleDragStart,
    handleDragMove,
    handleDragEnd,
  };
}
