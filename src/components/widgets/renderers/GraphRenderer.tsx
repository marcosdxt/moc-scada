import { useRef, useEffect } from 'react';
import { Group, Rect, Line, Text } from 'react-konva';
import type { WidgetRendererProps } from '../../../types';

const MAX_POINTS = 60;

export function GraphRenderer({ instance, resolvedBindings, nodeRef }: WidgetRendererProps) {
  const value = (resolvedBindings.value ?? instance.properties.value ?? 0) as number;
  const label = (instance.properties.label as string) ?? 'Trend';
  const lineColor = (instance.properties.lineColor as string) ?? '#00ff88';
  const bgColor = (instance.properties.backgroundColor as string) ?? '#16213e';
  const borderColor = (instance.properties.borderColor as string) ?? '#334155';
  const gridColor = (instance.properties.gridColor as string) ?? '#1e293b';
  const min = (instance.properties.min as number) ?? 0;
  const max = (instance.properties.max as number) ?? 100;

  const dataRef = useRef<number[]>([]);

  useEffect(() => {
    dataRef.current.push(value);
    if (dataRef.current.length > MAX_POINTS) {
      dataRef.current.shift();
    }
  }, [value]);

  const data = dataRef.current;
  const padding = { top: 28, right: 12, bottom: 20, left: 45 };
  const chartW = instance.width - padding.left - padding.right;
  const chartH = instance.height - padding.top - padding.bottom;

  // Gerar pontos do gráfico
  const points: number[] = [];
  data.forEach((v, i) => {
    const x = padding.left + (i / (MAX_POINTS - 1)) * chartW;
    const normalized = Math.max(0, Math.min(1, (v - min) / (max - min)));
    const y = padding.top + chartH - normalized * chartH;
    points.push(x, y);
  });

  // Grid lines
  const gridLines = [];
  const gridCount = 5;
  for (let i = 0; i <= gridCount; i++) {
    const y = padding.top + (i / gridCount) * chartH;
    gridLines.push(y);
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
      {/* Label */}
      <Text
        text={label}
        x={padding.left}
        y={6}
        fontSize={12}
        fill="#8892b0"
        fontStyle="bold"
      />
      {/* Grid */}
      {gridLines.map((y, i) => (
        <Group key={i}>
          <Line
            points={[padding.left, y, instance.width - padding.right, y]}
            stroke={gridColor}
            strokeWidth={1}
          />
          <Text
            text={(max - (i / gridCount) * (max - min)).toFixed(0)}
            x={2}
            y={y - 6}
            fontSize={9}
            fill="#64748b"
            width={padding.left - 4}
            align="right"
          />
        </Group>
      ))}
      {/* Chart area border */}
      <Rect
        x={padding.left}
        y={padding.top}
        width={chartW}
        height={chartH}
        stroke={borderColor}
        strokeWidth={0.5}
      />
      {/* Line */}
      {points.length >= 4 && (
        <Line
          points={points}
          stroke={lineColor}
          strokeWidth={2}
          tension={0.3}
          lineCap="round"
          lineJoin="round"
        />
      )}
      {/* Current value */}
      <Text
        text={value.toFixed(1)}
        x={instance.width - 70}
        y={6}
        fontSize={12}
        fill={lineColor}
        fontStyle="bold"
        fontFamily="monospace"
      />
    </Group>
  );
}
