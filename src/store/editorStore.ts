import { create } from 'zustand';
import type { Page, WidgetInstance, AssetValue, ScadaProject } from '../types';

export type EditorMode = 'edit' | 'preview';
export type EditorTool = 'select' | 'pan';

interface HistoryEntry {
  pages: Page[];
  activePageId: string;
}

interface EditorState {
  // Projeto
  project: ScadaProject;

  // Editor state
  mode: EditorMode;
  tool: EditorTool;
  selectedWidgetIds: string[];
  clipboard: WidgetInstance[];
  zoom: number;
  panOffset: { x: number; y: number };

  // History (undo/redo)
  history: HistoryEntry[];
  historyIndex: number;

  // Ações do projeto
  setMode: (mode: EditorMode) => void;
  setTool: (tool: EditorTool) => void;
  setZoom: (zoom: number) => void;
  setPanOffset: (offset: { x: number; y: number }) => void;

  // Seleção
  selectWidget: (id: string, multi?: boolean) => void;
  selectWidgets: (ids: string[]) => void;
  clearSelection: () => void;

  // Páginas
  addPage: (page: Page) => void;
  removePage: (pageId: string) => void;
  setActivePage: (pageId: string) => void;
  updatePage: (pageId: string, updates: Partial<Page>) => void;

  // Widgets
  addWidget: (widget: WidgetInstance) => void;
  removeWidgets: (ids: string[]) => void;
  updateWidget: (id: string, updates: Partial<WidgetInstance>) => void;
  updateWidgetProperty: (id: string, key: string, value: AssetValue) => void;
  updateWidgetBinding: (id: string, propertyKey: string, bindingPath: string) => void;
  removeWidgetBinding: (id: string, propertyKey: string) => void;
  moveWidget: (id: string, x: number, y: number) => void;
  resizeWidget: (id: string, width: number, height: number, x?: number, y?: number) => void;
  bringToFront: (id: string) => void;
  sendToBack: (id: string) => void;

  // Clipboard
  copySelected: () => void;
  pasteClipboard: () => void;
  deleteSelected: () => void;

  // History
  pushHistory: () => void;
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;

  // Helpers
  getActivePage: () => Page;
  getWidget: (id: string) => WidgetInstance | undefined;
}

const defaultPage: Page = {
  id: 'page-1',
  name: 'Página 1',
  width: 1920,
  height: 1080,
  backgroundColor: '#1a1a2e',
  gridSize: 20,
  showGrid: true,
  widgets: [],
};

const defaultProject: ScadaProject = {
  id: 'project-1',
  name: 'Novo Projeto SCADA',
  version: '1.0.0',
  pages: [defaultPage],
  activePageId: 'page-1',
};

export const useEditorStore = create<EditorState>((set, get) => ({
  project: defaultProject,
  mode: 'edit',
  tool: 'select',
  selectedWidgetIds: [],
  clipboard: [],
  zoom: 1,
  panOffset: { x: 0, y: 0 },
  history: [{ pages: defaultProject.pages, activePageId: defaultProject.activePageId }],
  historyIndex: 0,

  setMode: (mode) => set({ mode }),
  setTool: (tool) => set({ tool }),
  setZoom: (zoom) => set({ zoom: Math.max(0.1, Math.min(5, zoom)) }),
  setPanOffset: (offset) => set({ panOffset: offset }),

  // Seleção
  selectWidget: (id, multi = false) =>
    set((state) => {
      if (multi) {
        const ids = state.selectedWidgetIds.includes(id)
          ? state.selectedWidgetIds.filter((wid) => wid !== id)
          : [...state.selectedWidgetIds, id];
        return { selectedWidgetIds: ids };
      }
      return { selectedWidgetIds: [id] };
    }),

  selectWidgets: (ids) => set({ selectedWidgetIds: ids }),
  clearSelection: () => set({ selectedWidgetIds: [] }),

  // Páginas
  addPage: (page) =>
    set((state) => {
      const newProject = {
        ...state.project,
        pages: [...state.project.pages, page],
      };
      return { project: newProject };
    }),

  removePage: (pageId) =>
    set((state) => {
      if (state.project.pages.length <= 1) return state;
      const pages = state.project.pages.filter((p) => p.id !== pageId);
      const activePageId =
        state.project.activePageId === pageId ? pages[0].id : state.project.activePageId;
      return {
        project: { ...state.project, pages, activePageId },
      };
    }),

  setActivePage: (pageId) =>
    set((state) => ({
      project: { ...state.project, activePageId: pageId },
      selectedWidgetIds: [],
    })),

  updatePage: (pageId, updates) =>
    set((state) => ({
      project: {
        ...state.project,
        pages: state.project.pages.map((p) => (p.id === pageId ? { ...p, ...updates } : p)),
      },
    })),

  // Widgets
  addWidget: (widget) => {
    const state = get();
    state.pushHistory();
    set((s) => ({
      project: {
        ...s.project,
        pages: s.project.pages.map((p) =>
          p.id === s.project.activePageId
            ? { ...p, widgets: [...p.widgets, widget] }
            : p
        ),
      },
      selectedWidgetIds: [widget.id],
    }));
  },

  removeWidgets: (ids) => {
    const state = get();
    state.pushHistory();
    set((s) => ({
      project: {
        ...s.project,
        pages: s.project.pages.map((p) =>
          p.id === s.project.activePageId
            ? { ...p, widgets: p.widgets.filter((w) => !ids.includes(w.id)) }
            : p
        ),
      },
      selectedWidgetIds: s.selectedWidgetIds.filter((id) => !ids.includes(id)),
    }));
  },

  updateWidget: (id, updates) =>
    set((state) => ({
      project: {
        ...state.project,
        pages: state.project.pages.map((p) =>
          p.id === state.project.activePageId
            ? {
                ...p,
                widgets: p.widgets.map((w) => (w.id === id ? { ...w, ...updates } : w)),
              }
            : p
        ),
      },
    })),

  updateWidgetProperty: (id, key, value) =>
    set((state) => ({
      project: {
        ...state.project,
        pages: state.project.pages.map((p) =>
          p.id === state.project.activePageId
            ? {
                ...p,
                widgets: p.widgets.map((w) =>
                  w.id === id ? { ...w, properties: { ...w.properties, [key]: value } } : w
                ),
              }
            : p
        ),
      },
    })),

  updateWidgetBinding: (id, propertyKey, bindingPath) =>
    set((state) => ({
      project: {
        ...state.project,
        pages: state.project.pages.map((p) =>
          p.id === state.project.activePageId
            ? {
                ...p,
                widgets: p.widgets.map((w) =>
                  w.id === id
                    ? { ...w, bindings: { ...w.bindings, [propertyKey]: bindingPath } }
                    : w
                ),
              }
            : p
        ),
      },
    })),

  removeWidgetBinding: (id, propertyKey) =>
    set((state) => ({
      project: {
        ...state.project,
        pages: state.project.pages.map((p) =>
          p.id === state.project.activePageId
            ? {
                ...p,
                widgets: p.widgets.map((w) => {
                  if (w.id !== id) return w;
                  const bindings = { ...w.bindings };
                  delete bindings[propertyKey];
                  return { ...w, bindings };
                }),
              }
            : p
        ),
      },
    })),

  moveWidget: (id, x, y) => {
    const state = get();
    state.updateWidget(id, { x, y });
  },

  resizeWidget: (id, width, height, x, y) => {
    const state = get();
    const updates: Partial<WidgetInstance> = { width, height };
    if (x !== undefined) updates.x = x;
    if (y !== undefined) updates.y = y;
    state.updateWidget(id, updates);
  },

  bringToFront: (id) =>
    set((state) => {
      const page = state.project.pages.find((p) => p.id === state.project.activePageId);
      if (!page) return state;
      const maxZ = Math.max(...page.widgets.map((w) => w.zIndex), 0);
      return {
        project: {
          ...state.project,
          pages: state.project.pages.map((p) =>
            p.id === state.project.activePageId
              ? {
                  ...p,
                  widgets: p.widgets.map((w) =>
                    w.id === id ? { ...w, zIndex: maxZ + 1 } : w
                  ),
                }
              : p
          ),
        },
      };
    }),

  sendToBack: (id) =>
    set((state) => {
      const page = state.project.pages.find((p) => p.id === state.project.activePageId);
      if (!page) return state;
      const minZ = Math.min(...page.widgets.map((w) => w.zIndex), 0);
      return {
        project: {
          ...state.project,
          pages: state.project.pages.map((p) =>
            p.id === state.project.activePageId
              ? {
                  ...p,
                  widgets: p.widgets.map((w) =>
                    w.id === id ? { ...w, zIndex: minZ - 1 } : w
                  ),
                }
              : p
          ),
        },
      };
    }),

  // Clipboard
  copySelected: () =>
    set((state) => {
      const page = state.project.pages.find((p) => p.id === state.project.activePageId);
      if (!page) return state;
      const selected = page.widgets.filter((w) => state.selectedWidgetIds.includes(w.id));
      return { clipboard: structuredClone(selected) };
    }),

  pasteClipboard: () => {
    const state = get();
    if (state.clipboard.length === 0) return;
    state.pushHistory();
    const newWidgets = state.clipboard.map((w) => ({
      ...structuredClone(w),
      id: crypto.randomUUID(),
      x: w.x + 20,
      y: w.y + 20,
    }));
    set((s) => ({
      project: {
        ...s.project,
        pages: s.project.pages.map((p) =>
          p.id === s.project.activePageId
            ? { ...p, widgets: [...p.widgets, ...newWidgets] }
            : p
        ),
      },
      selectedWidgetIds: newWidgets.map((w) => w.id),
    }));
  },

  deleteSelected: () => {
    const state = get();
    if (state.selectedWidgetIds.length === 0) return;
    state.removeWidgets(state.selectedWidgetIds);
  },

  // History
  pushHistory: () =>
    set((state) => {
      const entry: HistoryEntry = {
        pages: structuredClone(state.project.pages),
        activePageId: state.project.activePageId,
      };
      const history = state.history.slice(0, state.historyIndex + 1);
      history.push(entry);
      // Limitar histórico
      if (history.length > 50) history.shift();
      return { history, historyIndex: history.length - 1 };
    }),

  undo: () =>
    set((state) => {
      if (state.historyIndex <= 0) return state;
      const newIndex = state.historyIndex - 1;
      const entry = state.history[newIndex];
      return {
        historyIndex: newIndex,
        project: {
          ...state.project,
          pages: structuredClone(entry.pages),
          activePageId: entry.activePageId,
        },
        selectedWidgetIds: [],
      };
    }),

  redo: () =>
    set((state) => {
      if (state.historyIndex >= state.history.length - 1) return state;
      const newIndex = state.historyIndex + 1;
      const entry = state.history[newIndex];
      return {
        historyIndex: newIndex,
        project: {
          ...state.project,
          pages: structuredClone(entry.pages),
          activePageId: entry.activePageId,
        },
        selectedWidgetIds: [],
      };
    }),

  canUndo: () => get().historyIndex > 0,
  canRedo: () => get().historyIndex < get().history.length - 1,

  // Helpers
  getActivePage: () => {
    const state = get();
    return state.project.pages.find((p) => p.id === state.project.activePageId) ?? state.project.pages[0];
  },

  getWidget: (id) => {
    const page = get().getActivePage();
    return page.widgets.find((w) => w.id === id);
  },
}));
