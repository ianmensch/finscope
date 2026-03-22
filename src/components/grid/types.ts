export interface GridLayoutItem {
  id: string;
  x: number;       // column start (0-based, 0..cols-1)
  y: number;       // row start (0-based)
  w: number;       // width in columns
  h: number;       // height in rows
  minW?: number;
  minH?: number;
  maxW?: number;
  maxH?: number;
  static?: boolean; // cannot be moved/resized
}

export interface GridConfig {
  cols: number;
  rowHeight: number;       // pixels per row unit
  gap: number;             // gap between items in px
  maxRows: number;
  compactType: 'vertical' | 'none';
  containerPadding: number;
}

export interface GridLayoutProps {
  items: GridLayoutItem[];
  config?: Partial<GridConfig>;
  onLayoutChange: (items: GridLayoutItem[]) => void;
  renderItem: (item: GridLayoutItem) => React.ReactNode;
  isEditing?: boolean;
  showGridLines?: boolean;
}

export interface DragState {
  itemId: string;
  startPointerX: number;
  startPointerY: number;
  startItemX: number;
  startItemY: number;
  currentX: number;
  currentY: number;
}

export interface ResizeState {
  itemId: string;
  handle: ResizeHandle;
  startPointerX: number;
  startPointerY: number;
  startW: number;
  startH: number;
  startX: number;
  startY: number;
  currentW: number;
  currentH: number;
  currentX: number;
  currentY: number;
}

export type ResizeHandle = 'se' | 'sw' | 'ne' | 'nw' | 'e' | 'w' | 'n' | 's';
