import { Group, Rect, Circle, Text } from 'react-konva';
import type { WidgetRendererProps } from '../../../types';

export function TrafficLightRenderer({ instance, resolvedBindings, nodeRef }: WidgetRendererProps) {
  const value = (resolvedBindings.value ?? instance.properties.value ?? 0) as number;
  const label = (instance.properties.label as string) ?? '';
  const bgColor = (instance.properties.backgroundColor as string) ?? '#16213e';
  const borderColor = (instance.properties.borderColor as string) ?? '#334155';
  const redColor = (instance.properties.redColor as string) ?? '#ef4444';
  const yellowColor = (instance.properties.yellowColor as string) ?? '#eab308';
  const greenColor = (instance.properties.greenColor as string) ?? '#22c55e';

  // 0=off, 1=green, 2=yellow, 3=red
  const state = typeof value === 'number' ? value : value === 'red' ? 3 : value === 'yellow' ? 2 : value === 'green' ? 1 : 0;

  const w = instance.width;
  const h = instance.height;
  const lightR = Math.min(w * 0.28, (h - 30) / 6 - 2);
  const cx = w / 2;
  const spacing = (h - 24) / 3;

  const lights = [
    { y: 18 + spacing * 0.5, color: redColor, on: state >= 3 },
    { y: 18 + spacing * 1.5, color: yellowColor, on: state === 2 },
    { y: 18 + spacing * 2.5, color: greenColor, on: state === 1 },
  ];

  return (
    <Group ref={nodeRef}>
      <Rect width={w} height={h} fill={bgColor} stroke={borderColor} strokeWidth={1.5} cornerRadius={6} />

      {/* Housing */}
      <Rect
        x={cx - lightR - 8} y={14}
        width={lightR * 2 + 16} height={h - 20}
        fill="#0f172a"
        stroke="#334155"
        strokeWidth={1}
        cornerRadius={lightR + 8}
      />

      {lights.map((light, i) => (
        <Group key={i}>
          {light.on && (
            <Circle x={cx} y={light.y} radius={lightR * 1.5} fill={light.color} opacity={0.15} />
          )}
          <Circle
            x={cx} y={light.y}
            radius={lightR}
            fill={light.on ? light.color : '#1e293b'}
            stroke={light.on ? light.color : '#334155'}
            strokeWidth={1.5}
            shadowColor={light.on ? light.color : 'transparent'}
            shadowBlur={light.on ? 10 : 0}
            shadowOpacity={0.5}
          />
        </Group>
      ))}

      {/* Label */}
      {label && (
        <Text text={label} x={0} y={3} width={w} fontSize={10} fill="#8892b0" align="center" fontStyle="bold" />
      )}
    </Group>
  );
}
