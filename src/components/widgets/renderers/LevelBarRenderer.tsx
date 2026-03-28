import { Group, Rect, Text } from 'react-konva';
import type { WidgetRendererProps } from '../../../types';

export function LevelBarRenderer({ instance, resolvedBindings, nodeRef }: WidgetRendererProps) {
  const value = (resolvedBindings.value ?? instance.properties.value ?? 0) as number;
  const min = (instance.properties.min as number) ?? 0;
  const max = (instance.properties.max as number) ?? 100;
  const label = (instance.properties.label as string) ?? '';
  const unit = (instance.properties.unit as string) ?? '%';
  const bgColor = (instance.properties.backgroundColor as string) ?? '#16213e';
  const borderColor = (instance.properties.borderColor as string) ?? '#334155';
  const barColor = (instance.properties.barColor as string) ?? '#3b82f6';
  const dangerColor = (instance.properties.dangerColor as string) ?? '#ef4444';
  const dangerThreshold = (instance.properties.dangerThreshold as number) ?? 90;
  const orientation = (instance.properties.orientation as string) ?? 'vertical';

  const normalized = Math.max(0, Math.min(1, (value - min) / (max - min)));
  const isDanger = value >= dangerThreshold;
  const fillColor = isDanger ? dangerColor : barColor;

  const isVertical = orientation === 'vertical';
  const barPadding = 8;
  const labelHeight = 20;
  const valueHeight = 18;

  return (
    <Group ref={nodeRef}>
      <Rect
        width={instance.width}
        height={instance.height}
        fill={bgColor}
        stroke={borderColor}
        strokeWidth={1.5}
        cornerRadius={6}
      />
      {/* Label */}
      {label && (
        <Text
          text={label}
          x={0}
          y={4}
          width={instance.width}
          fontSize={10}
          fill="#8892b0"
          align="center"
          fontStyle="bold"
        />
      )}
      {/* Bar container */}
      {isVertical ? (
        <>
          <Rect
            x={barPadding}
            y={labelHeight + 2}
            width={instance.width - barPadding * 2}
            height={instance.height - labelHeight - valueHeight - 6}
            fill="#0f172a"
            cornerRadius={3}
          />
          {/* Fill */}
          <Rect
            x={barPadding}
            y={
              labelHeight + 2 +
              (instance.height - labelHeight - valueHeight - 6) * (1 - normalized)
            }
            width={instance.width - barPadding * 2}
            height={(instance.height - labelHeight - valueHeight - 6) * normalized}
            fill={fillColor}
            cornerRadius={3}
            opacity={0.8}
          />
        </>
      ) : (
        <>
          <Rect
            x={barPadding}
            y={labelHeight + 2}
            width={instance.width - barPadding * 2}
            height={instance.height - labelHeight - valueHeight - 6}
            fill="#0f172a"
            cornerRadius={3}
          />
          <Rect
            x={barPadding}
            y={labelHeight + 2}
            width={(instance.width - barPadding * 2) * normalized}
            height={instance.height - labelHeight - valueHeight - 6}
            fill={fillColor}
            cornerRadius={3}
            opacity={0.8}
          />
        </>
      )}
      {/* Value text */}
      <Text
        text={`${value.toFixed(1)} ${unit}`}
        x={0}
        y={instance.height - valueHeight}
        width={instance.width}
        fontSize={11}
        fill={fillColor}
        align="center"
        fontStyle="bold"
        fontFamily="monospace"
      />
    </Group>
  );
}
