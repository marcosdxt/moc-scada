import { Group, Rect, Line, Text, Ellipse } from 'react-konva';
import type { WidgetRendererProps } from '../../../types';

export function TankRenderer({ instance, resolvedBindings, nodeRef }: WidgetRendererProps) {
  const level = (resolvedBindings.value ?? instance.properties.value ?? 50) as number;
  const min = (instance.properties.min as number) ?? 0;
  const max = (instance.properties.max as number) ?? 100;
  const label = (instance.properties.label as string) ?? 'Tanque';
  const unit = (instance.properties.unit as string) ?? '%';
  const bgColor = (instance.properties.backgroundColor as string) ?? '#16213e';
  const borderColor = (instance.properties.borderColor as string) ?? '#334155';
  const tankColor = (instance.properties.tankColor as string) ?? '#475569';
  const liquidColor = (instance.properties.liquidColor as string) ?? '#3b82f6';
  const dangerColor = (instance.properties.dangerColor as string) ?? '#ef4444';
  const dangerThreshold = (instance.properties.dangerThreshold as number) ?? 90;

  const w = instance.width;
  const h = instance.height;
  const normalized = Math.max(0, Math.min(1, (level - min) / (max - min)));
  const isDanger = level >= dangerThreshold;
  const fillColor = isDanger ? dangerColor : liquidColor;

  const padding = 10;
  const labelH = 24;
  const valueH = 20;
  const tankX = padding;
  const tankY = labelH;
  const tankW = w - padding * 2;
  const tankH = h - labelH - valueH - 4;
  const liquidH = tankH * normalized;

  return (
    <Group ref={nodeRef}>
      <Rect width={w} height={h} fill={bgColor} stroke={borderColor} strokeWidth={1.5} cornerRadius={6} />

      {/* Label */}
      <Text text={label} x={0} y={5} width={w} fontSize={12} fill="#8892b0" align="center" fontStyle="bold" />

      {/* Tank body */}
      <Rect x={tankX} y={tankY} width={tankW} height={tankH} fill="#0f172a" stroke={tankColor} strokeWidth={2} cornerRadius={4} />

      {/* Liquid fill */}
      <Rect
        x={tankX + 2}
        y={tankY + tankH - liquidH + 2}
        width={tankW - 4}
        height={Math.max(0, liquidH - 4)}
        fill={fillColor}
        opacity={0.5}
        cornerRadius={2}
      />

      {/* Level lines */}
      {[0.25, 0.5, 0.75].map((t) => (
        <Line
          key={t}
          points={[tankX, tankY + tankH * (1 - t), tankX + 6, tankY + tankH * (1 - t)]}
          stroke="#64748b"
          strokeWidth={1}
          listening={false}
        />
      ))}

      {/* Value */}
      <Text
        text={`${level.toFixed(1)} ${unit}`}
        x={0} y={h - valueH}
        width={w}
        fontSize={13}
        fill={fillColor}
        align="center"
        fontStyle="bold"
        fontFamily="monospace"
      />
    </Group>
  );
}
