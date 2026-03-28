import { useRef, useEffect, useCallback, useState } from 'react';
import { Stage, Layer, Rect, Line, Transformer } from 'react-konva';
import type Konva from 'konva';
import { useEditorStore } from '../../store/editorStore';
import { widgetRegistry } from '../../registry/widgetRegistry';
import { WidgetRenderer } from './WidgetRenderer';

export function EditorCanvas() {
  const stageRef = useRef<Konva.Stage>(null);
  const transformerRef = useRef<Konva.Transformer>(null);
  const [stageSize, setStageSize] = useState({ width: 800, height: 600 });
  const containerRef = useRef<HTMLDivElement>(null);

  const {
    mode,
    tool,
    zoom,
    panOffset,
    selectedWidgetIds,
    clearSelection,
    setZoom,
    setPanOffset,
    updateWidget,
    pushHistory,
    getActivePage,
  } = useEditorStore();

  const page = getActivePage();
  const isPreview = mode === 'preview';

  // Resize observer
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        setStageSize({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // Update Transformer nodes
  useEffect(() => {
    const tr = transformerRef.current;
    const stage = stageRef.current;
    if (!tr || !stage || isPreview) return;

    const nodes = selectedWidgetIds
      .map((id) => stage.findOne(`#${id}`))
      .filter((n): n is Konva.Node => n !== null && n !== undefined);
    tr.nodes(nodes);
    tr.getLayer()?.batchDraw();
  }, [selectedWidgetIds, isPreview]);

  // Zoom with mouse wheel
  const handleWheel = useCallback(
    (e: Konva.KonvaEventObject<WheelEvent>) => {
      e.evt.preventDefault();
      const stage = stageRef.current;
      if (!stage) return;

      const oldScale = zoom;
      const pointer = stage.getPointerPosition();
      if (!pointer) return;

      const scaleBy = 1.08;
      const direction = e.evt.deltaY > 0 ? -1 : 1;
      const newScale = direction > 0 ? oldScale * scaleBy : oldScale / scaleBy;

      const mousePointTo = {
        x: (pointer.x - panOffset.x) / oldScale,
        y: (pointer.y - panOffset.y) / oldScale,
      };

      setZoom(newScale);
      setPanOffset({
        x: pointer.x - mousePointTo.x * newScale,
        y: pointer.y - mousePointTo.y * newScale,
      });
    },
    [zoom, panOffset, setZoom, setPanOffset]
  );

  // Click on empty stage area
  const handleStageClick = useCallback(
    (e: Konva.KonvaEventObject<MouseEvent>) => {
      if (isPreview) return;
      if (e.target === e.target.getStage() || e.target.name() === 'page-background') {
        clearSelection();
      }
    },
    [clearSelection, isPreview]
  );

  // Drag stage for pan
  const handleStageDragEnd = useCallback(
    (e: Konva.KonvaEventObject<DragEvent>) => {
      if (e.target !== e.target.getStage()) return;
      const stage = e.target.getStage();
      if (!stage) return;
      setPanOffset({ x: stage.x(), y: stage.y() });
    },
    [setPanOffset]
  );

  // Transformer transform end
  const handleTransformEnd = useCallback(
    (e: Konva.KonvaEventObject<Event>) => {
      const node = e.target;
      const id = node.id();
      if (!id) return;

      const scaleX = node.scaleX();
      const scaleY = node.scaleY();
      const gridSize = page.gridSize;

      // Reset scale and apply to width/height
      node.scaleX(1);
      node.scaleY(1);

      const x = Math.round(node.x() / gridSize) * gridSize;
      const y = Math.round(node.y() / gridSize) * gridSize;
      const width = Math.max(20, Math.round((node.width() * scaleX) / gridSize) * gridSize);
      const height = Math.max(20, Math.round((node.height() * scaleY) / gridSize) * gridSize);

      updateWidget(id, {
        x,
        y,
        width,
        height,
        rotation: node.rotation(),
      });
    },
    [page.gridSize, updateWidget]
  );

  const handleTransformStart = useCallback(() => {
    pushHistory();
  }, [pushHistory]);

  // Drop handler for toolbox drag-and-drop
  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const widgetType = e.dataTransfer.getData('widget-type');
      if (!widgetType) return;

      const stage = stageRef.current;
      if (!stage) return;

      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;

      const gridSize = page.gridSize;
      const x = Math.round(((e.clientX - rect.left - panOffset.x) / zoom) / gridSize) * gridSize;
      const y = Math.round(((e.clientY - rect.top - panOffset.y) / zoom) / gridSize) * gridSize;

      const def = widgetRegistry.get(widgetType);
      if (!def) return;

      const defaults: Record<string, unknown> = {};
      def.propertyDefs.forEach((p: { key: string; defaultValue: unknown }) => {
        defaults[p.key] = p.defaultValue;
      });

      const newWidget = {
        id: crypto.randomUUID(),
        type: widgetType,
        x,
        y,
        width: def.defaultWidth,
        height: def.defaultHeight,
        rotation: 0,
        locked: false,
        visible: true,
        zIndex: page.widgets.length,
        properties: defaults as Record<string, string | number | boolean>,
        bindings: {},
      };

      useEditorStore.getState().addWidget(newWidget);
    },
    [page, panOffset, zoom]
  );

  // Render grid
  const gridLines = [];
  if (page.showGrid && !isPreview) {
    const gridSize = page.gridSize;
    for (let i = 0; i <= page.width / gridSize; i++) {
      gridLines.push(
        <Line
          key={`v-${i}`}
          points={[i * gridSize, 0, i * gridSize, page.height]}
          stroke="#ffffff"
          strokeWidth={0.3}
          opacity={0.08}
          listening={false}
        />
      );
    }
    for (let i = 0; i <= page.height / gridSize; i++) {
      gridLines.push(
        <Line
          key={`h-${i}`}
          points={[0, i * gridSize, page.width, i * gridSize]}
          stroke="#ffffff"
          strokeWidth={0.3}
          opacity={0.08}
          listening={false}
        />
      );
    }
  }

  // Sort widgets by zIndex
  const sortedWidgets = [...page.widgets].sort((a, b) => a.zIndex - b.zIndex);

  const isPanMode = tool === 'pan';

  return (
    <div
      ref={containerRef}
      className="editor-canvas-container"
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      <Stage
        ref={stageRef}
        width={stageSize.width}
        height={stageSize.height}
        scaleX={zoom}
        scaleY={zoom}
        x={panOffset.x}
        y={panOffset.y}
        draggable={isPanMode}
        onWheel={handleWheel}
        onClick={handleStageClick}
        onTap={handleStageClick}
        onDragEnd={handleStageDragEnd}
        style={{ cursor: isPanMode ? 'grab' : 'default' }}
      >
        {/* Grid layer */}
        <Layer listening={false}>
          {/* Page background */}
          <Rect
            name="page-background"
            x={0}
            y={0}
            width={page.width}
            height={page.height}
            fill={page.backgroundColor}
            shadowColor="#000"
            shadowBlur={20}
            shadowOpacity={0.5}
            listening={true}
          />
          {gridLines}
        </Layer>

        {/* Widgets layer */}
        <Layer>
          {sortedWidgets.map((widget) => (
            <WidgetRenderer
              key={widget.id}
              widget={widget}
              isPreview={isPreview}
            />
          ))}
          {/* Transformer */}
          {!isPreview && (
            <Transformer
              ref={transformerRef}
              boundBoxFunc={(oldBox, newBox) => {
                if (newBox.width < 20 || newBox.height < 20) return oldBox;
                return newBox;
              }}
              rotateEnabled={true}
              enabledAnchors={[
                'top-left', 'top-center', 'top-right',
                'middle-left', 'middle-right',
                'bottom-left', 'bottom-center', 'bottom-right',
              ]}
              borderStroke="#3b82f6"
              borderStrokeWidth={1.5}
              anchorFill="#3b82f6"
              anchorStroke="#1e40af"
              anchorSize={8}
              anchorCornerRadius={2}
              rotateAnchorOffset={25}
              onTransformStart={handleTransformStart}
              onTransformEnd={handleTransformEnd}
            />
          )}
        </Layer>
      </Stage>
    </div>
  );
}
