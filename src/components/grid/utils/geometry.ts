/**
 * Convert pixel coordinates to grid coordinates (snapped).
 */
export function pxToGrid(
  pxX: number,
  pxY: number,
  colWidth: number,
  rowHeight: number,
  gap: number
): { col: number; row: number } {
  const col = Math.round(pxX / (colWidth + gap));
  const row = Math.round(pxY / (rowHeight + gap));
  return { col: Math.max(0, col), row: Math.max(0, row) };
}

/**
 * Convert grid coordinates to pixel position.
 */
export function gridToPx(
  col: number,
  row: number,
  colWidth: number,
  rowHeight: number,
  gap: number
): { x: number; y: number } {
  return {
    x: col * (colWidth + gap),
    y: row * (rowHeight + gap),
  };
}

/**
 * Calculate the pixel dimensions of a grid item.
 */
export function gridSizeToPx(
  w: number,
  h: number,
  colWidth: number,
  rowHeight: number,
  gap: number
): { width: number; height: number } {
  return {
    width: w * colWidth + (w - 1) * gap,
    height: h * rowHeight + (h - 1) * gap,
  };
}

/**
 * Calculate column width from container width.
 */
export function calcColWidth(
  containerWidth: number,
  cols: number,
  gap: number,
  padding: number
): number {
  const totalGap = (cols - 1) * gap;
  const totalPadding = padding * 2;
  return (containerWidth - totalGap - totalPadding) / cols;
}

/**
 * Clamp item position within grid bounds.
 */
export function clampToGrid(
  x: number,
  y: number,
  w: number,
  h: number,
  cols: number,
  maxRows: number
): { x: number; y: number } {
  return {
    x: Math.max(0, Math.min(x, cols - w)),
    y: Math.max(0, Math.min(y, maxRows - h)),
  };
}

/**
 * Convert pointer delta in px to grid delta.
 */
export function pxDeltaToGrid(
  deltaPx: number,
  unitSize: number,
  gap: number
): number {
  return Math.round(deltaPx / (unitSize + gap));
}
