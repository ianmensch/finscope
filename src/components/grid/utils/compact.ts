import type { GridLayoutItem } from '../types';
import { getCollisions } from './collision';

/**
 * Compact layout vertically — move items up as far as possible
 * without colliding with other items.
 */
export function compactVertical(
  layout: GridLayoutItem[],
  cols: number
): GridLayoutItem[] {
  const sorted = [...layout].sort((a, b) => a.y - b.y || a.x - b.x);
  const compacted: GridLayoutItem[] = [];

  for (const item of sorted) {
    if (item.static) {
      compacted.push({ ...item });
      continue;
    }

    const candidate = { ...item };

    // Try to move item as high as possible
    candidate.y = 0;
    while (candidate.y < item.y) {
      const collisions = getCollisions(candidate, compacted);
      if (collisions.length === 0) break;
      // Move below the highest colliding item
      const maxBottom = Math.max(...collisions.map((c) => c.y + c.h));
      candidate.y = maxBottom;
    }

    compacted.push(candidate);
  }

  return compacted;
}

/**
 * Get the bottom-most row occupied by any item in the layout.
 */
export function getLayoutBottom(layout: GridLayoutItem[]): number {
  if (layout.length === 0) return 0;
  return Math.max(...layout.map((item) => item.y + item.h));
}

/**
 * Find the first available position for a new item of given size.
 */
export function findFirstAvailable(
  layout: GridLayoutItem[],
  w: number,
  h: number,
  cols: number
): { x: number; y: number } {
  for (let row = 0; row < 100; row++) {
    for (let col = 0; col <= cols - w; col++) {
      const candidate: GridLayoutItem = { id: '__test__', x: col, y: row, w, h };
      if (getCollisions(candidate, layout).length === 0) {
        return { x: col, y: row };
      }
    }
  }
  // Fallback: place below everything
  return { x: 0, y: getLayoutBottom(layout) };
}
