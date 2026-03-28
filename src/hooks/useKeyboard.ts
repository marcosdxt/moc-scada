import { useEffect } from 'react';
import { useEditorStore } from '../store/editorStore';

export function useKeyboard() {
  const {
    deleteSelected,
    copySelected,
    pasteClipboard,
    undo,
    redo,
    selectedWidgetIds,
    mode,
    selectWidgets,
    getActivePage,
  } = useEditorStore();

  useEffect(() => {
    if (mode !== 'edit') return;

    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      // Ignorar se está em input/textarea
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
        return;
      }

      // Delete / Backspace
      if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        deleteSelected();
      }

      // Ctrl+C
      if ((e.ctrlKey || e.metaKey) && e.key === 'c') {
        e.preventDefault();
        copySelected();
      }

      // Ctrl+V
      if ((e.ctrlKey || e.metaKey) && e.key === 'v') {
        e.preventDefault();
        pasteClipboard();
      }

      // Ctrl+Z
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
      }

      // Ctrl+Shift+Z or Ctrl+Y
      if (
        ((e.ctrlKey || e.metaKey) && e.key === 'z' && e.shiftKey) ||
        ((e.ctrlKey || e.metaKey) && e.key === 'y')
      ) {
        e.preventDefault();
        redo();
      }

      // Ctrl+A (select all)
      if ((e.ctrlKey || e.metaKey) && e.key === 'a') {
        e.preventDefault();
        const page = getActivePage();
        selectWidgets(page.widgets.map((w) => w.id));
      }

      // Escape (deselect)
      if (e.key === 'Escape') {
        useEditorStore.getState().clearSelection();
      }

      // Arrow keys (move selected)
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        if (selectedWidgetIds.length === 0) return;
        e.preventDefault();
        const step = e.shiftKey ? 10 : 1;
        const dx = e.key === 'ArrowLeft' ? -step : e.key === 'ArrowRight' ? step : 0;
        const dy = e.key === 'ArrowUp' ? -step : e.key === 'ArrowDown' ? step : 0;
        const store = useEditorStore.getState();
        selectedWidgetIds.forEach((id) => {
          const w = store.getWidget(id);
          if (w) store.moveWidget(id, w.x + dx, w.y + dy);
        });
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [mode, selectedWidgetIds, deleteSelected, copySelected, pasteClipboard, undo, redo, selectWidgets, getActivePage]);
}
