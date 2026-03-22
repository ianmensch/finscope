import type { GridLayoutItem } from '../types';

/**
 * Check if two grid items overlap (AABB collision).
 */
export function collides(a: GridLayoutItem, b: GridLayoutItem): boolean {
  if (a.id === b.id) return false;
  return !(
    a.x + a.w <= b.x ||
    b.x + b.w <= a.x ||
    a.y + a.h <= b.y ||
    b.y + b.h <= a.y
  );
}

/**
 * Get all items that collide with the given item.
 */
export function getCollisions(
  item: GridLayoutItem,
  layout: GridLayoutItem[]
): GridLayoutItem[] {
  return layout.filter((other) => collides(item, other));
}

/**
 * Resolve collisions by pushing colliding items downward.
 */
export function resolveCollisions(
  layout: GridLayoutItem[],
  movingItem: GridLayoutItem
): GridLayoutItem[] {
  const result: GridLayoutItem[] = [];
  const sorted = [...layout].sort((a, b) => a.y - b.y || a.x - b.x);

  for (const item of sorted) {
    if (item.id === movingItem.id) {
      result.push({ ...movingItem });
      continue;
    }

    let current = { ...item };

    // Check collision with moving item
    if (collides(movingItem, current)) {
      current = { ...current, y: movingItem.y + movingItem.h };
    }

    // Check collision with already-placed items
    for (const placed of result) {
      if (collides(current, placed)) {
        current = { ...current, y: Math.max(current.y, placed.y + placed.h) };
      }
    }

    result.push(current);
  }

  return result;
}
