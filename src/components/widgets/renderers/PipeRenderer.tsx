import { Group, Rect, Line, Text } from 'react-konva';
import type { WidgetRendererProps } from '../../../types';

export function PipeRenderer({ instance, resolvedBindings, nodeRef }: WidgetRendererProps) {
  const flowActive = (resolvedBindings.value ?? instance.properties.value ?? true) as boolean;
  const orientation = (instance.properties.orientation as string) ?? 'horizontal';
  const pipeColor = (instance.properties.pipeColor as string) ?? '#475569';
  const flowColor = (instance.properties.flowColor as string) ?? '#3b82f6';
  const label = (instance.properties.label as string) ?? '';
  const pipeWidth = (instance.properties.pipeWidth as number) ?? 12;

  const w = instance.width;
  const h = instance.height;
  const isHoriz = orientation === 'horizontal';

  return (
    <Group ref={nodeRef}>
      {/* Pipe body */}
      {isHoriz ? (
        <>
          <Rect x={0} y={(h - pipeWidth) / 2} width={w} height={pipeWidth} fill={pipeColor} cornerRadius={2} />
          <Rect x={0} y={(h - pipeWidth) / 2 + 2} width={w} height={pipeWidth - 4} fill={flowActive ? flowColor : '#1e293b'} opacity={flowActive ? 0.4 : 0.2} cornerRadius={1} />
          {/* Flow arrows */}
          {flowActive && Array.from({ length: Math.floor(w / 30) }, (_, i) => (
            <Line
              key={i}
              points={[
                i * 30 + 10, h / 2 - 3,
                i * 30 + 18, h / 2,
                i * 30 + 10, h / 2 + 3,
              ]}
              stroke={flowColor}
              strokeWidth={1.5}
              opacity={0.6}
              listening={false}
            />
          ))}
        </>
      ) : (
        <>
          <Rect x={(w - pipeWidth) / 2} y={0} width={pipeWidth} height={h} fill={pipeColor} cornerRadius={2} />
          <Rect x={(w - pipeWidth) / 2 + 2} y={0} width={pipeWidth - 4} height={h} fill={flowActive ? flowColor : '#1e293b'} opacity={flowActive ? 0.4 : 0.2} cornerRadius={1} />
          {flowActive && Array.from({ length: Math.floor(h / 30) }, (_, i) => (
            <Line
              key={i}
              points={[
                w / 2 - 3, i * 30 + 10,
                w / 2, i * 30 + 18,
                w / 2 + 3, i * 30 + 10,
              ]}
              stroke={flowColor}
              strokeWidth={1.5}
              opacity={0.6}
              listening={false}
            />
          ))}
        </>
      )}

      {/* Label */}
      {label && (
        <Text text={label} x={0} y={isHoriz ? 2 : h - 16} width={w} fontSize={9} fill="#64748b" align="center" />
      )}
    </Group>
  );
}
