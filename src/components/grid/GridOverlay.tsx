'use client';

import { useEffect, useRef } from 'react';
import type { GridConfig, DragState, ResizeState } from './types';
import { gridToPx, gridSizeToPx, calcColWidth } from './utils/geometry';

interface GridOverlayProps {
  config: GridConfig;
  containerWidth: number;
  containerHeight: number;
  dragState: DragState | null;
  resizeState: ResizeState | null;
  showGridLines: boolean;
  itemWidth?: number;  // width of dragging item in grid units
  itemHeight?: number; // height of dragging item in grid units
}

export function GridOverlay({
  config,
  containerWidth,
  containerHeight,
  dragState,
  resizeState,
  showGridLines,
  itemWidth = 8,
  itemHeight = 8,
}: GridOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const colWidth = calcColWidth(containerWidth, config.cols, config.gap, config.containerPadding);
  const padding = config.containerPadding;

  // Draw grid lines
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !showGridLines) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = containerWidth * dpr;
    canvas.height = containerHeight * dpr;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, containerWidth, containerHeight);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;

    // Vertical lines (columns)
    for (let i = 0; i <= config.cols; i++) {
      const x = padding + i * (colWidth + config.gap) - config.gap / 2;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, containerHeight);
      ctx.stroke();
    }

    // Horizontal lines (rows)
    const rows = Math.ceil(containerHeight / (config.rowHeight + config.gap));
    for (let i = 0; i <= rows; i++) {
      const y = padding + i * (config.rowHeight + config.gap) - config.gap / 2;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(containerWidth, y);
      ctx.stroke();
    }
  }, [containerWidth, containerHeight, config, colWidth, padding, showGridLines]);

  // Compute drop preview position
  let previewStyle: React.CSSProperties | null = null;

  if (dragState) {
    const pos = gridToPx(dragState.currentX, dragState.currentY, colWidth, config.rowHeight, config.gap);
    const size = gridSizeToPx(itemWidth, itemHeight, colWidth, config.rowHeight, config.gap);
    previewStyle = {
      transform: `translate3d(${padding + pos.x}px, ${padding + pos.y}px, 0)`,
      width: size.width,
      height: size.height,
    };
  }

  if (resizeState) {
    const pos = gridToPx(resizeState.currentX, resizeState.currentY, colWidth, config.rowHeight, config.gap);
    const size = gridSizeToPx(resizeState.currentW, resizeState.currentH, colWidth, config.rowHeight, config.gap);
    previewStyle = {
      transform: `translate3d(${padding + pos.x}px, ${padding + pos.y}px, 0)`,
      width: size.width,
      height: size.height,
    };
  }

  return (
    <>
      {showGridLines && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 pointer-events-none z-0"
          style={{ width: containerWidth, height: containerHeight }}
        />
      )}
      {previewStyle && (
        <div
          className="absolute rounded-lg border-2 border-dashed border-primary/40 bg-primary/5 pointer-events-none z-40 transition-transform duration-75"
          style={previewStyle}
        />
      )}
    </>
  );
}
