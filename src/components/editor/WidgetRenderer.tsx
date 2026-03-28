import { useRef, useCallback } from 'react';
import { Group } from 'react-konva';
import type Konva from 'konva';
import { widgetRegistry } from '../../registry/widgetRegistry';
import { useEditorStore } from '../../store/editorStore';
import { usePlantAssetStore } from '../../store/plantAssetStore';
import type { WidgetInstance, AssetValue } from '../../types';

interface Props {
  widget: WidgetInstance;
  isPreview: boolean;
}

export function WidgetRenderer({ widget, isPreview }: Props) {
  const nodeRef = useRef<Konva.Group>(null);
  const { selectedWidgetIds, selectWidget, updateWidget, updateWidgetProperty, mode, tool } =
    useEditorStore();
  const resolveBindings = usePlantAssetStore((s) => s.resolveBindings);

  const definition = widgetRegistry.get(widget.type);
  if (!definition) return null;

  const isSelected = selectedWidgetIds.includes(widget.id);
  const resolvedBindings = resolveBindings(widget.bindings);

  const Renderer = isPreview && definition.viewerRenderer
    ? definition.viewerRenderer
    : definition.renderer;

  const handlePropertyChange = useCallback(
    (key: string, value: AssetValue) => {
      updateWidgetProperty(widget.id, key, value);
    },
    [widget.id, updateWidgetProperty]
  );

  const handleDragStart = useCallback(() => {
    if (isPreview || widget.locked) return;
    const store = useEditorStore.getState();
    store.pushHistory();
  }, [isPreview, widget.locked]);

  const handleDragEnd = useCallback(
    (e: Konva.KonvaEventObject<DragEvent>) => {
      if (isPreview || widget.locked) return;
      const node = e.target;
      const page = useEditorStore.getState().getActivePage();
      const gridSize = page.gridSize;

      // Snap to grid
      const x = Math.round(node.x() / gridSize) * gridSize;
      const y = Math.round(node.y() / gridSize) * gridSize;
      updateWidget(widget.id, { x, y });
      node.position({ x, y });
    },
    [widget.id, widget.locked, isPreview, updateWidget]
  );

  const handleClick = useCallback(
    (e: Konva.KonvaEventObject<MouseEvent>) => {
      if (isPreview) return;
      e.cancelBubble = true;
      selectWidget(widget.id, e.evt.shiftKey);
    },
    [widget.id, isPreview, selectWidget]
  );

  const isDraggable = !isPreview && !widget.locked && mode === 'edit' && tool === 'select';

  return (
    <Group
      id={widget.id}
      x={widget.x}
      y={widget.y}
      width={widget.width}
      height={widget.height}
      rotation={widget.rotation}
      draggable={isDraggable}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={handleClick}
      onTap={handleClick}
    >
      <Renderer
        instance={widget}
        isSelected={isSelected}
        isPreview={isPreview}
        resolvedBindings={resolvedBindings}
        onPropertyChange={handlePropertyChange}
        nodeRef={nodeRef}
      />
    </Group>
  );
}
