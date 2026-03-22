import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { WorkspaceWidget, WidgetType } from '@/types/workspace';
import { WIDGET_INFO } from '@/types/workspace';
import { PRESETS } from '@/components/workspace/presets';
import { findFirstAvailable } from '@/components/grid/utils/compact';
import { DEFAULT_COLS } from '@/components/grid/constants';

interface WorkspaceState {
  activePresetId: string;
  widgets: WorkspaceWidget[];
  isEditing: boolean;
  showGridLines: boolean;

  setWidgets: (widgets: WorkspaceWidget[]) => void;
  addWidget: (type: WidgetType) => void;
  removeWidget: (id: string) => void;
  toggleEditing: () => void;
  toggleGridLines: () => void;
  loadPreset: (presetId: string) => void;
}

let widgetCounter = 100;

export const useWorkspaceStore = create<WorkspaceState>()(
  persist(
    (set, get) => ({
      activePresetId: 'trading',
      widgets: PRESETS[0].widgets,
      isEditing: false,
      showGridLines: false,

      setWidgets: (widgets) => set({ widgets }),

      addWidget: (type) => {
        const info = WIDGET_INFO[type];
        const { widgets } = get();
        const pos = findFirstAvailable(widgets, info.defaultW, info.defaultH, DEFAULT_COLS);

        const newWidget: WorkspaceWidget = {
          id: `w${++widgetCounter}`,
          type,
          x: pos.x,
          y: pos.y,
          w: info.defaultW,
          h: info.defaultH,
          minW: info.minW,
          minH: info.minH,
        };

        set({ widgets: [...widgets, newWidget] });
      },

      removeWidget: (id) => {
        set((state) => ({
          widgets: state.widgets.filter((w) => w.id !== id),
        }));
      },

      toggleEditing: () => set((state) => ({ isEditing: !state.isEditing })),
      toggleGridLines: () => set((state) => ({ showGridLines: !state.showGridLines })),

      loadPreset: (presetId) => {
        const preset = PRESETS.find((p) => p.id === presetId);
        if (preset) {
          set({ activePresetId: presetId, widgets: [...preset.widgets] });
        }
      },
    }),
    {
      name: 'finscope-workspace',
      partialize: (state) => ({
        activePresetId: state.activePresetId,
        widgets: state.widgets,
      }),
    }
  )
);
