import { Group, Rect, Line, Circle, Text } from 'react-konva';
import type { WidgetRendererProps } from '../../../types';

export function ValveRenderer({ instance, resolvedBindings, nodeRef }: WidgetRendererProps) {
  const value = resolvedBindings.value ?? instance.properties.value ?? 'open';
  const label = (instance.properties.label as string) ?? '';
  const bgColor = (instance.properties.backgroundColor as string) ?? '#16213e';
  const borderColor = (instance.properties.borderColor as string) ?? '#334155';
  const openColor = (instance.properties.openColor as string) ?? '#22c55e';
  const closedColor = (instance.properties.closedColor as string) ?? '#ef4444';

  const isOpen = value === 'open' || value === true || value === 1 || value === 'true';
  const stateColor = isOpen ? openColor : closedColor;

  const w = instance.width;
  const h = instance.height;
  const cx = w / 2;
  const cy = h * 0.48;
  const size = Math.min(w, h) * 0.32;

  return (
    <Group ref={nodeRef}>
      <Rect width={w} height={h} fill={bgColor} stroke={borderColor} strokeWidth={1.5} cornerRadius={6} />

      {/* Valve body - bowtie shape */}
      <Line
        points={[
          cx - size, cy - size * 0.6,
          cx, cy,
          cx - size, cy + size * 0.6,
        ]}
        fill={stateColor}
        opacity={0.3}
        closed
        stroke={stateColor}
        strokeWidth={2}
      />
      <Line
        points={[
          cx + size, cy - size * 0.6,
          cx, cy,
          cx + size, cy + size * 0.6,
        ]}
        fill={stateColor}
        opacity={0.3}
        closed
        stroke={stateColor}
        strokeWidth={2}
      />

      {/* Center */}
      <Circle x={cx} y={cy} radius={4} fill={stateColor} />

      {/* Stem */}
      <Line points={[cx, cy - 4, cx, cy - size * 0.9]} stroke={stateColor} strokeWidth={2.5} />
      <Line points={[cx - size * 0.4, cy - size * 0.9, cx + size * 0.4, cy - size * 0.9]} stroke={stateColor} strokeWidth={3} lineCap="round" />

      {/* State label */}
      <Text
        text={isOpen ? 'ABERTA' : 'FECHADA'}
        x={0} y={cy + size * 0.7 + 4}
        width={w}
        fontSize={Math.max(9, Math.min(12, w * 0.1))}
        fill={stateColor}
        align="center"
        fontStyle="bold"
      />

      {/* Label */}
      {label && (
        <Text text={label} x={0} y={4} width={w} fontSize={11} fill="#8892b0" align="center" fontStyle="bold" />
      )}
    </Group>
  );
}
