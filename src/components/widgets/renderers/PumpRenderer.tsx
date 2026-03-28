import { Group, Rect, Circle, Line, Text } from 'react-konva';
import type { WidgetRendererProps } from '../../../types';

export function PumpRenderer({ instance, resolvedBindings, nodeRef }: WidgetRendererProps) {
  const running = resolvedBindings.value ?? instance.properties.value ?? false;
  const label = (instance.properties.label as string) ?? 'Bomba';
  const bgColor = (instance.properties.backgroundColor as string) ?? '#16213e';
  const borderColor = (instance.properties.borderColor as string) ?? '#334155';
  const onColor = (instance.properties.onColor as string) ?? '#22c55e';
  const offColor = (instance.properties.offColor as string) ?? '#64748b';

  const isRunning = running === true || running === 1 || running === 'true' || running === 'on';
  const stateColor = isRunning ? onColor : offColor;

  const w = instance.width;
  const h = instance.height;
  const cx = w / 2;
  const cy = h * 0.45;
  const radius = Math.min(w, h) * 0.26;

  return (
    <Group ref={nodeRef}>
      <Rect width={w} height={h} fill={bgColor} stroke={borderColor} strokeWidth={1.5} cornerRadius={6} />

      {/* Label */}
      <Text text={label} x={0} y={5} width={w} fontSize={11} fill="#8892b0" align="center" fontStyle="bold" />

      {/* Pump circle */}
      {isRunning && (
        <Circle x={cx} y={cy} radius={radius * 1.3} fill={stateColor} opacity={0.1} />
      )}
      <Circle x={cx} y={cy} radius={radius} fill="#0f172a" stroke={stateColor} strokeWidth={2.5} />

      {/* Impeller (triangle inside) */}
      <Line
        points={[
          cx, cy - radius * 0.55,
          cx + radius * 0.5, cy + radius * 0.35,
          cx - radius * 0.5, cy + radius * 0.35,
        ]}
        fill={stateColor}
        opacity={0.6}
        closed
      />

      {/* Discharge pipe */}
      <Line points={[cx + radius, cy, cx + radius + 10, cy]} stroke={stateColor} strokeWidth={3} lineCap="round" />

      {/* Suction pipe */}
      <Line points={[cx, cy + radius, cx, cy + radius + 8]} stroke={stateColor} strokeWidth={3} lineCap="round" />

      {/* Status */}
      <Text
        text={isRunning ? 'LIGADA' : 'DESLIGADA'}
        x={0} y={h - 20}
        width={w}
        fontSize={Math.max(9, Math.min(11, w * 0.09))}
        fill={stateColor}
        align="center"
        fontStyle="bold"
      />
    </Group>
  );
}
