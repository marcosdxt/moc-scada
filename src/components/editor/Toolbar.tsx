import {
  MousePointer2, Hand, ZoomIn, ZoomOut, Maximize,
  Undo2, Redo2, Eye, Edit3, Trash2, Copy, Clipboard,
  ArrowUpToLine, ArrowDownToLine, Plus,
} from 'lucide-react';
import { useEditorStore } from '../../store/editorStore';
import type { Page } from '../../types';

export function Toolbar() {
  const {
    mode, setMode,
    tool, setTool,
    zoom, setZoom, setPanOffset,
    selectedWidgetIds,
    deleteSelected, copySelected, pasteClipboard,
    canUndo, canRedo, undo, redo,
    bringToFront, sendToBack,
    project, setActivePage, addPage, getActivePage,
  } = useEditorStore();

  const page = getActivePage();

  const handleAddPage = () => {
    const newPage: Page = {
      id: crypto.randomUUID(),
      name: `Página ${project.pages.length + 1}`,
      width: 1920,
      height: 1080,
      backgroundColor: '#1a1a2e',
      gridSize: 20,
      showGrid: true,
      widgets: [],
    };
    addPage(newPage);
    setActivePage(newPage.id);
  };

  const handleFitView = () => {
    const container = document.querySelector('.editor-canvas-container');
    if (!container) return;
    const cw = container.clientWidth;
    const ch = container.clientHeight;
    const scaleX = (cw - 40) / page.width;
    const scaleY = (ch - 40) / page.height;
    const newZoom = Math.min(scaleX, scaleY, 1);
    setZoom(newZoom);
    setPanOffset({
      x: (cw - page.width * newZoom) / 2,
      y: (ch - page.height * newZoom) / 2,
    });
  };

  return (
    <div className="toolbar">
      <div className="toolbar-group">
        {/* Mode toggle */}
        <button
          className={`toolbar-btn ${mode === 'edit' ? 'active' : ''}`}
          onClick={() => setMode('edit')}
          title="Modo Edição"
        >
          <Edit3 size={16} />
        </button>
        <button
          className={`toolbar-btn ${mode === 'preview' ? 'active' : ''}`}
          onClick={() => setMode('preview')}
          title="Modo Preview"
        >
          <Eye size={16} />
        </button>
      </div>

      <div className="toolbar-separator" />

      {mode === 'edit' && (
        <>
          <div className="toolbar-group">
            <button
              className={`toolbar-btn ${tool === 'select' ? 'active' : ''}`}
              onClick={() => setTool('select')}
              title="Selecionar (V)"
            >
              <MousePointer2 size={16} />
            </button>
            <button
              className={`toolbar-btn ${tool === 'pan' ? 'active' : ''}`}
              onClick={() => setTool('pan')}
              title="Pan (H)"
            >
              <Hand size={16} />
            </button>
          </div>

          <div className="toolbar-separator" />

          <div className="toolbar-group">
            <button className="toolbar-btn" onClick={undo} disabled={!canUndo()} title="Desfazer (Ctrl+Z)">
              <Undo2 size={16} />
            </button>
            <button className="toolbar-btn" onClick={redo} disabled={!canRedo()} title="Refazer (Ctrl+Y)">
              <Redo2 size={16} />
            </button>
          </div>

          <div className="toolbar-separator" />

          <div className="toolbar-group">
            <button className="toolbar-btn" onClick={copySelected} disabled={selectedWidgetIds.length === 0} title="Copiar (Ctrl+C)">
              <Copy size={16} />
            </button>
            <button className="toolbar-btn" onClick={pasteClipboard} title="Colar (Ctrl+V)">
              <Clipboard size={16} />
            </button>
            <button className="toolbar-btn danger" onClick={deleteSelected} disabled={selectedWidgetIds.length === 0} title="Deletar (Del)">
              <Trash2 size={16} />
            </button>
          </div>

          <div className="toolbar-separator" />

          <div className="toolbar-group">
            <button
              className="toolbar-btn"
              onClick={() => selectedWidgetIds.forEach((id) => bringToFront(id))}
              disabled={selectedWidgetIds.length === 0}
              title="Trazer para Frente"
            >
              <ArrowUpToLine size={16} />
            </button>
            <button
              className="toolbar-btn"
              onClick={() => selectedWidgetIds.forEach((id) => sendToBack(id))}
              disabled={selectedWidgetIds.length === 0}
              title="Enviar para Trás"
            >
              <ArrowDownToLine size={16} />
            </button>
          </div>

          <div className="toolbar-separator" />
        </>
      )}

      <div className="toolbar-group">
        <button className="toolbar-btn" onClick={() => setZoom(zoom * 1.2)} title="Zoom In">
          <ZoomIn size={16} />
        </button>
        <span className="toolbar-zoom-label">{Math.round(zoom * 100)}%</span>
        <button className="toolbar-btn" onClick={() => setZoom(zoom / 1.2)} title="Zoom Out">
          <ZoomOut size={16} />
        </button>
        <button className="toolbar-btn" onClick={handleFitView} title="Ajustar à Tela">
          <Maximize size={16} />
        </button>
      </div>

      <div className="toolbar-spacer" />

      {/* Page tabs */}
      <div className="toolbar-group page-tabs">
        {project.pages.map((p) => (
          <button
            key={p.id}
            className={`toolbar-btn page-tab ${p.id === project.activePageId ? 'active' : ''}`}
            onClick={() => setActivePage(p.id)}
          >
            {p.name}
          </button>
        ))}
        <button className="toolbar-btn" onClick={handleAddPage} title="Nova Página">
          <Plus size={14} />
        </button>
      </div>
    </div>
  );
}
