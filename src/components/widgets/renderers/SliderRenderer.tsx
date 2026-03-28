import { Group, Rect, Circle, Text } from 'react-konva';
import type { WidgetRendererProps } from '../../../types';

export function SliderRenderer({ instance, resolvedBindings, isPreview, onPropertyChange, nodeRef }: WidgetRendererProps) {
  const value = (resolvedBindings.value ?? instance.properties.value ?? 50) as number;
  const min = (instance.properties.min as number) ?? 0;
  const max = (instance.properties.max as number) ?? 100;
  const label = (instance.properties.label as string) ?? '';
  const unit = (instance.properties.unit as string) ?? '';
  const bgColor = (instance.properties.backgroundColor as string) ?? '#16213e';
  const borderColor = (instance.properties.borderColor as string) ?? '#334155';
  const trackColor = (instance.properties.trackColor as string) ?? '#334155';
  const fillColor = (instance.properties.fillColor as string) ?? '#3b82f6';
  const thumbColor = (instance.properties.thumbColor as string) ?? '#e2e8f0';

  const w = instance.width;
  const h = instance.height;
  const normalized = Math.max(0, Math.min(1, (value - min) / (max - min)));

  const trackY = h * 0.55;
  const trackPadding = 16;
  const trackW = w - trackPadding * 2;
  const thumbX = trackPadding + normalized * trackW;

  return (
    <Group ref={nodeRef}>
      <Rect width={w} height={h} fill={bgColor} stroke={borderColor} strokeWidth={1.5} cornerRadius={6} />

      {/* Label */}
      {label && (
        <Text text={label} x={0} y={8} width={w} fontSize={12} fill="#8892b0" align="center" fontStyle="bold" />
      )}

      {/* Value */}
      <Text
        text={`${value.toFixed(1)}${unit ? ' ' + unit : ''}`}
        x={0} y={h * 0.22}
        width={w}
        fontSize={14}
        fill={fillColor}
        align="center"
        fontStyle="bold"
        fontFamily="monospace"
      />

      {/* Track bg */}
      <Rect x={trackPadding} y={trackY - 3} width={trackW} height={6} fill={trackColor} cornerRadius={3} />

      {/* Track fill */}
      <Rect x={trackPadding} y={trackY - 3} width={normalized * trackW} height={6} fill={fillColor} cornerRadius={3} />

      {/* Thumb */}
      <Circle
        x={thumbX} y={trackY}
        radius={8}
        fill={thumbColor}
        stroke={fillColor}
        strokeWidth={2}
        shadowColor="#000"
        shadowBlur={4}
        shadowOpacity={0.3}
        draggable={isPreview}
        dragBoundFunc={(pos) => {
          const stage = pos.x;
          const minX = trackPadding;
          const maxX = trackPadding + trackW;
          return { x: Math.max(minX, Math.min(maxX, stage)), y: trackY };
        }}
        onDragMove={(e) => {
          if (!isPreview || !onPropertyChange) return;
          const x = e.target.x();
          const newNorm = (x - trackPadding) / trackW;
          const newVal = min + newNorm * (max - min);
          onPropertyChange('value', Math.round(newVal * 10) / 10);
        }}
      />

      {/* Min/Max labels */}
      <Text text={String(min)} x={trackPadding} y={trackY + 14} fontSize={9} fill="#64748b" />
      <Text text={String(max)} x={w - trackPadding - 20} y={trackY + 14} fontSize={9} fill="#64748b" width={20} align="right" />
    </Group>
  );
}
