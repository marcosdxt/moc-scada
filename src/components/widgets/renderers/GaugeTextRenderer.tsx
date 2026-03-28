import { Group, Rect, Text } from 'react-konva';
import type { WidgetRendererProps } from '../../../types';

export function GaugeTextRenderer({ instance, resolvedBindings, nodeRef }: WidgetRendererProps) {
  const value = resolvedBindings.value ?? instance.properties.value ?? 0;
  const label = (instance.properties.label as string) ?? 'Valor';
  const unit = (instance.properties.unit as string) ?? '';
  const decimals = (instance.properties.decimals as number) ?? 1;
  const bgColor = (instance.properties.backgroundColor as string) ?? '#16213e';
  const valueColor = (instance.properties.valueColor as string) ?? '#00ff88';
  const labelColor = (instance.properties.labelColor as string) ?? '#8892b0';
  const borderColor = (instance.properties.borderColor as string) ?? '#334155';

  const numValue = typeof value === 'number' ? value.toFixed(decimals) : String(value);
  const fontSize = Math.min(instance.height * 0.35, instance.width * 0.2);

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
      <Text
        text={label}
        width={instance.width}
        y={instance.height * 0.08}
        fontSize={Math.max(10, fontSize * 0.5)}
        fill={labelColor}
        align="center"
        fontStyle="bold"
      />
      {/* Valor */}
      <Text
        text={`${numValue}${unit ? ' ' + unit : ''}`}
        width={instance.width}
        y={instance.height * 0.33}
        fontSize={fontSize}
        fill={valueColor}
        align="center"
        fontStyle="bold"
        fontFamily="monospace"
      />
    </Group>
  );
}
