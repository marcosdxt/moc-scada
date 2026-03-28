import { Group, Arc, Circle, Line, Text, Rect } from 'react-konva';
import type { WidgetRendererProps } from '../../../types';

export function GaugeScaleRenderer({ instance, resolvedBindings, nodeRef }: WidgetRendererProps) {
  const value = (resolvedBindings.value ?? instance.properties.value ?? 0) as number;
  const min = (instance.properties.min as number) ?? 0;
  const max = (instance.properties.max as number) ?? 100;
  const unit = (instance.properties.unit as string) ?? '';
  const label = (instance.properties.label as string) ?? '';
  const bgColor = (instance.properties.backgroundColor as string) ?? '#16213e';
  const borderColor = (instance.properties.borderColor as string) ?? '#334155';
  const gaugeColor = (instance.properties.gaugeColor as string) ?? '#00ff88';
  const dangerColor = (instance.properties.dangerColor as string) ?? '#ff4757';
  const dangerThreshold = (instance.properties.dangerThreshold as number) ?? 80;

  const size = Math.min(instance.width, instance.height);
  const cx = instance.width / 2;
  const cy = instance.height * 0.55;
  const radius = size * 0.38;
  const needleLength = radius * 0.85;

  // Ângulo: -135° a +135° (270° de arco)
  const startAngle = -225;
  const endAngle = 45;
  const range = endAngle - startAngle;
  const normalized = Math.max(0, Math.min(1, (value - min) / (max - min)));
  const needleAngle = startAngle + normalized * range;
  const needleRad = (needleAngle * Math.PI) / 180;

  const isDanger = value >= dangerThreshold;
  const activeColor = isDanger ? dangerColor : gaugeColor;

  // Ticks
  const ticks = [];
  const tickCount = 10;
  for (let i = 0; i <= tickCount; i++) {
    const t = i / tickCount;
    const angle = startAngle + t * range;
    const rad = (angle * Math.PI) / 180;
    const innerR = radius * 0.82;
    const outerR = radius * 0.98;
    const x1 = cx + innerR * Math.cos(rad);
    const y1 = cy + innerR * Math.sin(rad);
    const x2 = cx + outerR * Math.cos(rad);
    const y2 = cy + outerR * Math.sin(rad);
    const tickValue = min + t * (max - min);
    const labelR = radius * 0.68;
    const lx = cx + labelR * Math.cos(rad);
    const ly = cy + labelR * Math.sin(rad);
    ticks.push({ x1, y1, x2, y2, value: tickValue, lx, ly, major: i % 2 === 0 });
  }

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
      {/* Background arc */}
      <Arc
        x={cx}
        y={cy}
        innerRadius={radius * 0.75}
        outerRadius={radius}
        angle={270}
        rotation={-225}
        fill="#1e293b"
      />
      {/* Value arc */}
      <Arc
        x={cx}
        y={cy}
        innerRadius={radius * 0.75}
        outerRadius={radius}
        angle={normalized * 270}
        rotation={-225}
        fill={activeColor}
        opacity={0.3}
      />
      {/* Ticks */}
      {ticks.map((tick, i) => (
        <Group key={i}>
          <Line
            points={[tick.x1, tick.y1, tick.x2, tick.y2]}
            stroke={tick.major ? '#94a3b8' : '#475569'}
            strokeWidth={tick.major ? 2 : 1}
          />
          {tick.major && (
            <Text
              x={tick.lx - 15}
              y={tick.ly - 6}
              width={30}
              text={Math.round(tick.value).toString()}
              fontSize={Math.max(8, size * 0.06)}
              fill="#94a3b8"
              align="center"
            />
          )}
        </Group>
      ))}
      {/* Needle */}
      <Line
        points={[
          cx - 4 * Math.cos(needleRad + Math.PI / 2),
          cy - 4 * Math.sin(needleRad + Math.PI / 2),
          cx + needleLength * Math.cos(needleRad),
          cy + needleLength * Math.sin(needleRad),
          cx + 4 * Math.cos(needleRad + Math.PI / 2),
          cy + 4 * Math.sin(needleRad + Math.PI / 2),
        ]}
        fill={activeColor}
        closed
      />
      <Circle x={cx} y={cy} radius={6} fill={activeColor} />
      {/* Value text */}
      <Text
        text={`${value.toFixed(1)}${unit ? ' ' + unit : ''}`}
        x={0}
        y={cy + radius * 0.35}
        width={instance.width}
        fontSize={Math.max(12, size * 0.1)}
        fill={activeColor}
        align="center"
        fontStyle="bold"
        fontFamily="monospace"
      />
      {/* Label */}
      {label && (
        <Text
          text={label}
          x={0}
          y={instance.height * 0.06}
          width={instance.width}
          fontSize={Math.max(10, size * 0.07)}
          fill="#8892b0"
          align="center"
          fontStyle="bold"
        />
      )}
    </Group>
  );
}
