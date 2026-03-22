'use client';

import { useState, useCallback, useRef } from 'react';
import type { ResizeState, ResizeHandle, GridConfig, GridLayoutItem } from '../types';
import { pxDeltaToGrid, calcColWidth } from '../utils/geometry';
import { DEFAULT_MIN_W, DEFAULT_MIN_H } from '../constants';

interface UseGridResizeOptions {
  config: GridConfig;
  containerWidth: number;
  onResizeEnd: (itemId: string, x: number, y: number, w: number, h: number) => void;
}

export function useGridResize({ config, containerWidth, onResizeEnd }: UseGridResizeOptions) {
  const [resizeState, setResizeState] = useState<ResizeState | null>(null);
  const rafRef = useRef<number | null>(null);

  const colWidth = calcColWidth(containerWidth, config.cols, config.gap, config.containerPadding);

  const handleResizeStart = useCallback(
    (e: React.PointerEvent, item: GridLayoutItem, handle: ResizeHandle) => {
      if (item.static) return;
      e.preventDefault();
      e.stopPropagation();

      const target = e.currentTarget as HTMLElement;
      target.setPointerCapture(e.pointerId);

      setResizeState({
        itemId: item.id,
        handle,
        startPointerX: e.clientX,
        startPointerY: e.clientY,
        startW: item.w,
        startH: item.h,
        startX: item.x,
        startY: item.y,
        currentW: item.w,
        currentH: item.h,
        currentX: item.x,
        currentY: item.y,
      });
    },
    []
  );

  const handleResizeMove = useCallback(
    (e: React.PointerEvent) => {
      if (!resizeState) return;

      if (rafRef.current) cancelAnimationFrame(rafRef.current);

      rafRef.current = requestAnimationFrame(() => {
        const deltaX = e.clientX - resizeState.startPointerX;
        const deltaY = e.clientY - resizeState.startPointerY;

        const gridDX = pxDeltaToGrid(deltaX, colWidth, config.gap);
        const gridDY = pxDeltaToGrid(deltaY, config.rowHeight, config.gap);

        let newW = resizeState.startW;
        let newH = resizeState.startH;
        let newX = resizeState.startX;
        let newY = resizeState.startY;
        const { handle } = resizeState;

        // Apply delta based on handle direction
        if (handle.includes('e')) newW = resizeState.startW + gridDX;
        if (handle.includes('w')) {
          newW = resizeState.startW - gridDX;
          newX = resizeState.startX + gridDX;
        }
        if (handle.includes('s')) newH = resizeState.startH + gridDY;
        if (handle.includes('n')) {
          newH = resizeState.startH - gridDY;
          newY = resizeState.startY + gridDY;
        }

        // Apply constraints
        const minW = DEFAULT_MIN_W;
        const minH = DEFAULT_MIN_H;
        const maxW = config.cols;

        newW = Math.max(minW, Math.min(newW, maxW));
        newH = Math.max(minH, newH);
        newX = Math.max(0, Math.min(newX, config.cols - newW));
        newY = Math.max(0, newY);

        setResizeState((prev) =>
          prev
            ? { ...prev, currentW: newW, currentH: newH, currentX: newX, currentY: newY }
            : null
        );
      });
    },
    [resizeState, colWidth, config.gap, config.rowHeight, config.cols]
  );

  const handleResizeEnd = useCallback(
    (e: React.PointerEvent) => {
      if (!resizeState) return;

      const target = e.currentTarget as HTMLElement;
      target.releasePointerCapture(e.pointerId);

      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }

      onResizeEnd(
        resizeState.itemId,
        resizeState.currentX,
        resizeState.currentY,
        resizeState.currentW,
        resizeState.currentH
      );
      setResizeState(null);
    },
    [resizeState, onResizeEnd]
  );

  return {
    resizeState,
    handleResizeStart,
    handleResizeMove,
    handleResizeEnd,
  };
}
