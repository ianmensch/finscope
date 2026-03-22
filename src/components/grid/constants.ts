import type { GridConfig } from './types';

export const DEFAULT_COLS = 32;
export const DEFAULT_ROW_HEIGHT = 30;
export const DEFAULT_GAP = 4;
export const DEFAULT_MAX_ROWS = 64;
export const DEFAULT_CONTAINER_PADDING = 8;

export const DEFAULT_CONFIG: GridConfig = {
  cols: DEFAULT_COLS,
  rowHeight: DEFAULT_ROW_HEIGHT,
  gap: DEFAULT_GAP,
  maxRows: DEFAULT_MAX_ROWS,
  compactType: 'vertical',
  containerPadding: DEFAULT_CONTAINER_PADDING,
};

export const DEFAULT_MIN_W = 4;
export const DEFAULT_MIN_H = 4;
