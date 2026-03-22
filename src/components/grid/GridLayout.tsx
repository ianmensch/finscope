'use client';

import { useRef, useState, useEffect, useCallback, useMemo } from 'react';
import type { GridLayoutItem, GridLayoutProps, GridConfig, ResizeHandle } from './types';
import { DEFAULT_CONFIG, DEFAULT_MIN_W, DEFAULT_MIN_H } from './constants';
import { gridToPx, gridSizeToPx, calcColWidth, clampToGrid } from './utils/geometry';
import { resolveCollisions } from './utils/collision';
import { compactVertical, getLayoutBottom } from './utils/compact';
import { GridItem } from './GridItem';
import { GridOverlay } from './GridOverlay';
import { useGridDrag } from './hooks/useGridDrag';
import { useGridResize } from './hooks/useGridResize';

export function GridLayout({
  items,
  config: configOverrides,
  onLayoutChange,
  renderItem,
  isEditing = false,
  showGridLines = false,
}: GridLayoutProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  const config: GridConfig = useMemo(
    () => ({ ...DEFAULT_CONFIG, ...configOverrides }),
    [configOverrides]
  );

  // Measure container width
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });

    observer.observe(el);
    setContainerWidth(el.clientWidth);

    return () => observer.disconnect();
  }, []);

  const colWidth = calcColWidth(containerWidth, config.cols, config.gap, config.containerPadding);
  const padding = config.containerPadding;

  // Handle drag end
  const handleDragEnd = useCallback(
    (itemId: string, x: number, y: number) => {
      const item = items.find((i) => i.id === itemId);
      if (!item) return;

      const clamped = clampToGrid(x, y, item.w, item.h, config.cols, config.maxRows);
      const movedItem = { ...item, x: clamped.x, y: clamped.y };

      let newLayout = resolveCollisions(items, movedItem);
      if (config.compactType === 'vertical') {
        newLayout = compactVertical(newLayout, config.cols);
      }
      onLayoutChange(newLayout);
    },
    [items, config, onLayoutChange]
  );

  // Handle resize end
  const handleResizeEnd = useCallback(
    (itemId: string, x: number, y: number, w: number, h: number) => {
      const item = items.find((i) => i.id === itemId);
      if (!item) return;

      const minW = item.minW ?? DEFAULT_MIN_W;
      const minH = item.minH ?? DEFAULT_MIN_H;
      const clampedW = Math.max(minW, Math.min(w, item.maxW ?? config.cols));
      const clampedH = Math.max(minH, h);
      const clamped = clampToGrid(x, y, clampedW, clampedH, config.cols, config.maxRows);

      const resizedItem = { ...item, x: clamped.x, y: clamped.y, w: clampedW, h: clampedH };

      let newLayout = resolveCollisions(items, resizedItem);
      if (config.compactType === 'vertical') {
        newLayout = compactVertical(newLayout, config.cols);
      }
      onLayoutChange(newLayout);
    },
    [items, config, onLayoutChange]
  );

  const { dragState, handleDragStart, handleDragMove, handleDragEnd: onDragPointerEnd } =
    useGridDrag({ config, containerWidth, onDragEnd: handleDragEnd });

  const { resizeState, handleResizeStart, handleResizeMove, handleResizeEnd: onResizePointerEnd } =
    useGridResize({ config, containerWidth, onResizeEnd: handleResizeEnd });

  // Compute container height from layout
  // Add extra space at bottom when editing so users can resize items downward
  const layoutBottom = getLayoutBottom(items);
  const extraRows = isEditing ? 16 : 0;
  const containerHeight = Math.max(
    (layoutBottom + extraRows) * (config.rowHeight + config.gap) + padding * 2,
    400
  );

  // Get the dragging item's w/h for overlay
  const draggingItem = dragState ? items.find((i) => i.id === dragState.itemId) : null;

  if (containerWidth === 0) {
    return <div ref={containerRef} className="w-full h-full" />;
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-auto"
      style={{ minHeight: containerHeight }}
      onPointerMove={(e) => {
        handleDragMove(e);
        handleResizeMove(e);
      }}
      onPointerUp={(e) => {
        onDragPointerEnd(e);
        onResizePointerEnd(e);
      }}
    >
      {/* Grid overlay (grid lines + drop preview) */}
      <GridOverlay
        config={config}
        containerWidth={containerWidth}
        containerHeight={containerHeight}
        dragState={dragState}
        resizeState={resizeState}
        showGridLines={showGridLines && isEditing}
        itemWidth={draggingItem?.w}
        itemHeight={draggingItem?.h}
      />

      {/* Grid items */}
      {items.map((item) => {
        const isDragging = dragState?.itemId === item.id;
        const isResizing = resizeState?.itemId === item.id;

        // Use drag/resize state for active item, otherwise use layout position
        let displayX = item.x;
        let displayY = item.y;
        let displayW = item.w;
        let displayH = item.h;

        if (isDragging && dragState) {
          displayX = dragState.currentX;
          displayY = dragState.currentY;
        }

        if (isResizing && resizeState) {
          displayX = resizeState.currentX;
          displayY = resizeState.currentY;
          displayW = resizeState.currentW;
          displayH = resizeState.currentH;
        }

        const pos = gridToPx(displayX, displayY, colWidth, config.rowHeight, config.gap);
        const size = gridSizeToPx(displayW, displayH, colWidth, config.rowHeight, config.gap);

        const style: React.CSSProperties = {
          transform: `translate3d(${padding + pos.x}px, ${padding + pos.y}px, 0)`,
          width: size.width,
          height: size.height,
        };

        return (
          <GridItem
            key={item.id}
            item={item}
            style={style}
            isEditing={isEditing}
            isDragging={isDragging}
            isResizing={isResizing}
            onDragStart={handleDragStart}
            onResizeStart={handleResizeStart}
          >
            {renderItem(item)}
          </GridItem>
        );
      })}
    </div>
  );
}
