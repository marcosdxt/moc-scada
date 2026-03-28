import { Group, Rect, Text, Circle } from 'react-konva';
import type { WidgetRendererProps } from '../../../types';

/**
 * Scale widget: mostra diferentes visuais baseado no valor da variável.
 * Como não temos imagens carregadas nesta POC, usamos representações
 * visuais com cores/formas para cada estado.
 */
export function ScaleImageRenderer({ instance, resolvedBindings, nodeRef }: WidgetRendererProps) {
  const value = resolvedBindings.value ?? instance.properties.value ?? 0;
  const label = (instance.properties.label as string) ?? '';
  const bgColor = (instance.properties.backgroundColor as string) ?? '#16213e';
  const borderColor = (instance.properties.borderColor as string) ?? '#334155';

  // Estados definidos como thresholds
  const states = [
    { max: 20, color: '#3b82f6', label: 'Baixo', icon: '▽' },
    { max: 40, color: '#22c55e', label: 'Normal', icon: '◇' },
    { max: 60, color: '#eab308', label: 'Médio', icon: '◈' },
    { max: 80, color: '#f97316', label: 'Alto', icon: '△' },
    { max: Infinity, color: '#ef4444', label: 'Crítico', icon: '⬆' },
  ];

  const numValue = typeof value === 'number' ? value : typeof value === 'string' ? parseFloat(value) || 0 : value ? 1 : 0;
  const currentState = states.find((s) => (numValue as number) <= s.max) ?? states[states.length - 1];

  const cx = instance.width / 2;
  const cy = instance.height / 2;
  const indicatorSize = Math.min(instance.width, instance.height) * 0.3;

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
      {/* Status indicator circle */}
      <Circle
        x={cx}
        y={cy - 5}
        radius={indicatorSize}
        fill={currentState.color}
        opacity={0.2}
      />
      <Circle
        x={cx}
        y={cy - 5}
        radius={indicatorSize}
        stroke={currentState.color}
        strokeWidth={2.5}
      />
      {/* State icon */}
      <Text
        text={currentState.icon}
        x={0}
        y={cy - indicatorSize * 0.5}
        width={instance.width}
        fontSize={indicatorSize * 0.8}
        fill={currentState.color}
        align="center"
      />
      {/* State label */}
      <Text
        text={currentState.label}
        x={0}
        y={cy + indicatorSize + 4}
        width={instance.width}
        fontSize={Math.max(10, Math.min(14, instance.width * 0.09))}
        fill={currentState.color}
        align="center"
        fontStyle="bold"
      />
      {/* Label */}
      {label && (
        <Text
          text={label}
          x={0}
          y={6}
          width={instance.width}
          fontSize={Math.max(9, Math.min(12, instance.width * 0.07))}
          fill="#8892b0"
          align="center"
          fontStyle="bold"
        />
      )}
    </Group>
  );
}
