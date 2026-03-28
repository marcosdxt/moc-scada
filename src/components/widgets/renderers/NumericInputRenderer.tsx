import { Group, Rect, Text } from 'react-konva';
import type { WidgetRendererProps } from '../../../types';

export function NumericInputRenderer({ instance, resolvedBindings, nodeRef }: WidgetRendererProps) {
  const value = (resolvedBindings.value ?? instance.properties.value ?? 0) as number;
  const label = (instance.properties.label as string) ?? '';
  const unit = (instance.properties.unit as string) ?? '';
  const decimals = (instance.properties.decimals as number) ?? 1;
  const bgColor = (instance.properties.backgroundColor as string) ?? '#16213e';
  const borderColor = (instance.properties.borderColor as string) ?? '#334155';
  const valueColor = (instance.properties.valueColor as string) ?? '#e2e8f0';
  const inputBg = (instance.properties.inputBgColor as string) ?? '#0f172a';

  const w = instance.width;
  const h = instance.height;

  return (
    <Group ref={nodeRef}>
      <Rect width={w} height={h} fill={bgColor} stroke={borderColor} strokeWidth={1.5} cornerRadius={6} />

      {/* Label */}
      {label && (
        <Text text={label} x={8} y={6} fontSize={12} fill="#8892b0" fontStyle="bold" />
      )}

      {/* Input field */}
      <Rect
        x={8} y={label ? 24 : 8}
        width={w - 16} height={h - (label ? 32 : 16)}
        fill={inputBg}
        stroke="#475569"
        strokeWidth={1}
        cornerRadius={4}
      />

      {/* Value */}
      <Text
        text={`${value.toFixed(decimals)}${unit ? ' ' + unit : ''}`}
        x={14} y={label ? 28 : 12}
        width={w - 28}
        height={h - (label ? 36 : 20)}
        fontSize={Math.max(14, Math.min(20, h * 0.35))}
        fill={valueColor}
        fontFamily="monospace"
        verticalAlign="middle"
      />
    </Group>
  );
}
