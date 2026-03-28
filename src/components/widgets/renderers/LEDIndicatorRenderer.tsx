import { Group, Rect, Circle, Text } from 'react-konva';
import type { WidgetRendererProps } from '../../../types';

export function LEDIndicatorRenderer({ instance, resolvedBindings, nodeRef }: WidgetRendererProps) {
  const value = resolvedBindings.value ?? instance.properties.value ?? false;
  const label = (instance.properties.label as string) ?? '';
  const onColor = (instance.properties.onColor as string) ?? '#22c55e';
  const offColor = (instance.properties.offColor as string) ?? '#64748b';
  const bgColor = (instance.properties.backgroundColor as string) ?? '#16213e';
  const borderColor = (instance.properties.borderColor as string) ?? '#334155';

  const isOn = value === true || value === 1 || value === 'true' || value === 'on';
  const ledColor = isOn ? onColor : offColor;
  const size = Math.min(instance.width, instance.height);
  const ledRadius = size * 0.22;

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
      {/* LED glow */}
      {isOn && (
        <Circle
          x={instance.width / 2}
          y={instance.height * 0.42}
          radius={ledRadius * 1.6}
          fill={ledColor}
          opacity={0.15}
        />
      )}
      {/* LED */}
      <Circle
        x={instance.width / 2}
        y={instance.height * 0.42}
        radius={ledRadius}
        fill={ledColor}
        stroke={isOn ? ledColor : '#334155'}
        strokeWidth={2}
        shadowColor={isOn ? ledColor : 'transparent'}
        shadowBlur={isOn ? 12 : 0}
        shadowOpacity={0.6}
      />
      {/* Label */}
      {label && (
        <Text
          text={label}
          x={0}
          y={instance.height * 0.72}
          width={instance.width}
          fontSize={Math.max(9, Math.min(12, size * 0.13))}
          fill="#8892b0"
          align="center"
          fontStyle="bold"
        />
      )}
    </Group>
  );
}
