import { Group, Rect, Text, Line, Circle } from 'react-konva';
import type { WidgetRendererProps } from '../../../types';

export function VideoPlayerRenderer({ instance, isPreview, nodeRef }: WidgetRendererProps) {
  const videoUrl = (instance.properties.videoUrl as string) ?? '';
  const label = (instance.properties.label as string) ?? 'Video Player';
  const bgColor = (instance.properties.backgroundColor as string) ?? '#0f172a';
  const borderColor = (instance.properties.borderColor as string) ?? '#334155';
  const accentColor = (instance.properties.accentColor as string) ?? '#3b82f6';
  const autoplay = (instance.properties.autoplay as boolean) ?? false;
  const loop = (instance.properties.loop as boolean) ?? false;
  const bucketPath = (instance.properties.bucketPath as string) ?? '';

  const w = instance.width;
  const h = instance.height;
  const controlsH = 36;
  const videoH = h - controlsH;

  // Play triangle
  const playSize = Math.min(w, videoH) * 0.2;
  const cx = w / 2;
  const cy = videoH / 2;

  return (
    <Group ref={nodeRef}>
      {/* Video area */}
      <Rect
        width={w}
        height={videoH}
        fill={bgColor}
        stroke={borderColor}
        strokeWidth={1.5}
        cornerRadius={[6, 6, 0, 0]}
      />

      {/* Grid pattern for video area (placeholder) */}
      {Array.from({ length: Math.floor(w / 40) }, (_, i) => (
        <Line
          key={`vg-${i}`}
          points={[(i + 1) * 40, 0, (i + 1) * 40, videoH]}
          stroke="#1e293b"
          strokeWidth={0.5}
          listening={false}
        />
      ))}
      {Array.from({ length: Math.floor(videoH / 40) }, (_, i) => (
        <Line
          key={`hg-${i}`}
          points={[0, (i + 1) * 40, w, (i + 1) * 40]}
          stroke="#1e293b"
          strokeWidth={0.5}
          listening={false}
        />
      ))}

      {/* Play button circle */}
      <Circle
        x={cx}
        y={cy}
        radius={playSize * 0.9}
        fill="rgba(0,0,0,0.5)"
        stroke={accentColor}
        strokeWidth={2}
      />

      {/* Play triangle */}
      <Line
        points={[
          cx - playSize * 0.3, cy - playSize * 0.45,
          cx - playSize * 0.3, cy + playSize * 0.45,
          cx + playSize * 0.5, cy,
        ]}
        fill={accentColor}
        closed
      />

      {/* Label */}
      <Text
        text={label}
        x={8}
        y={8}
        fontSize={13}
        fill="#8892b0"
        fontStyle="bold"
      />

      {/* Source info */}
      {(videoUrl || bucketPath) && (
        <Text
          text={videoUrl || bucketPath}
          x={8}
          y={videoH - 22}
          width={w - 16}
          fontSize={10}
          fill="#475569"
          fontFamily="monospace"
          ellipsis
          wrap="none"
        />
      )}

      {/* Controls bar */}
      <Rect
        x={0}
        y={videoH}
        width={w}
        height={controlsH}
        fill="#1e293b"
        stroke={borderColor}
        strokeWidth={1}
        cornerRadius={[0, 0, 6, 6]}
      />

      {/* Progress bar bg */}
      <Rect
        x={10}
        y={videoH + 8}
        width={w - 20}
        height={4}
        fill="#334155"
        cornerRadius={2}
      />

      {/* Progress bar fill */}
      <Rect
        x={10}
        y={videoH + 8}
        width={(w - 20) * 0.35}
        height={4}
        fill={accentColor}
        cornerRadius={2}
      />

      {/* Time label */}
      <Text
        text="00:00 / 00:00"
        x={10}
        y={videoH + 18}
        fontSize={10}
        fill="#64748b"
        fontFamily="monospace"
      />

      {/* Control buttons placeholder */}
      {/* Play small */}
      <Line
        points={[w - 50, videoH + 18, w - 50, videoH + 30, w - 40, videoH + 24]}
        fill="#94a3b8"
        closed
      />
      {/* Fullscreen icon */}
      <Rect
        x={w - 30}
        y={videoH + 18}
        width={12}
        height={10}
        stroke="#94a3b8"
        strokeWidth={1.5}
        cornerRadius={1}
      />
    </Group>
  );
}
