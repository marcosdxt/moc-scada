import { useEffect, useRef } from 'react';
import { Group, Rect, Text, Circle } from 'react-konva';
import type { WidgetRendererProps } from '../../../types';

export function TimerScriptRenderer({ instance, isPreview, nodeRef }: WidgetRendererProps) {
  const interval = (instance.properties.interval as number) ?? 1000;
  const script = (instance.properties.script as string) ?? '';
  const label = (instance.properties.label as string) ?? 'Timer';
  const bgColor = (instance.properties.backgroundColor as string) ?? '#16213e';
  const borderColor = (instance.properties.borderColor as string) ?? '#334155';
  const activeColor = (instance.properties.activeColor as string) ?? '#8b5cf6';
  const enabled = (instance.properties.enabled as boolean) ?? true;

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!isPreview || !enabled || !script) return;

    timerRef.current = setInterval(() => {
      // Lua execution seria integrada aqui via Fengari
      console.log(`[Timer ${instance.id}] tick (${interval}ms) - script: ${script.substring(0, 50)}...`);
    }, interval);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPreview, enabled, interval, script, instance.id]);

  const isActive = isPreview && enabled;
  const indicatorColor = isActive ? activeColor : '#475569';

  return (
    <Group ref={nodeRef}>
      <Rect
        width={instance.width}
        height={instance.height}
        fill={bgColor}
        stroke={borderColor}
        strokeWidth={1.5}
        cornerRadius={6}
        dash={[4, 4]}
      />
      {/* Status indicator */}
      <Circle
        x={instance.width - 14}
        y={14}
        radius={5}
        fill={indicatorColor}
      />
      {/* Icon */}
      <Text
        text="⏱"
        x={0}
        y={instance.height * 0.15}
        width={instance.width}
        fontSize={Math.min(instance.width, instance.height) * 0.3}
        align="center"
      />
      {/* Label */}
      <Text
        text={label}
        x={0}
        y={instance.height * 0.6}
        width={instance.width}
        fontSize={Math.max(9, Math.min(12, instance.width * 0.1))}
        fill="#8892b0"
        align="center"
        fontStyle="bold"
      />
      {/* Interval */}
      <Text
        text={`${interval}ms`}
        x={0}
        y={instance.height * 0.78}
        width={instance.width}
        fontSize={Math.max(8, Math.min(10, instance.width * 0.08))}
        fill="#64748b"
        align="center"
        fontFamily="monospace"
      />
    </Group>
  );
}
