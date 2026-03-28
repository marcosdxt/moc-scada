import { Group, Rect, Circle, Text } from 'react-konva';
import type { WidgetRendererProps } from '../../../types';

export function ToggleSwitchRenderer({ instance, resolvedBindings, isPreview, onAction, nodeRef }: WidgetRendererProps) {
  const value = resolvedBindings.value ?? instance.properties.value ?? false;
  const label = (instance.properties.label as string) ?? '';
  const onLabel = (instance.properties.onLabel as string) ?? 'ON';
  const offLabel = (instance.properties.offLabel as string) ?? 'OFF';
  const bgColor = (instance.properties.backgroundColor as string) ?? '#16213e';
  const borderColor = (instance.properties.borderColor as string) ?? '#334155';
  const onColor = (instance.properties.onColor as string) ?? '#22c55e';
  const offColor = (instance.properties.offColor as string) ?? '#475569';

  const isOn = value === true || value === 1 || value === 'true' || value === 'on';
  const switchColor = isOn ? onColor : offColor;

  const w = instance.width;
  const h = instance.height;
  const switchW = Math.min(w * 0.5, 52);
  const switchH = switchW * 0.5;
  const switchX = (w - switchW) / 2;
  const switchY = h * 0.35;
  const thumbRadius = switchH * 0.38;
  const thumbX = isOn ? switchX + switchW - thumbRadius - 4 : switchX + thumbRadius + 4;

  const handleClick = () => {
    if (isPreview && onAction) {
      onAction('toggle', { value: !isOn });
    }
  };

  return (
    <Group ref={nodeRef} onClick={handleClick} onTap={handleClick}>
      <Rect width={w} height={h} fill={bgColor} stroke={borderColor} strokeWidth={1.5} cornerRadius={6} />

      {/* Label */}
      {label && (
        <Text text={label} x={0} y={6} width={w} fontSize={12} fill="#8892b0" align="center" fontStyle="bold" />
      )}

      {/* Switch track */}
      <Rect
        x={switchX} y={switchY}
        width={switchW} height={switchH}
        fill={switchColor}
        opacity={0.3}
        cornerRadius={switchH / 2}
      />
      <Rect
        x={switchX} y={switchY}
        width={switchW} height={switchH}
        stroke={switchColor}
        strokeWidth={2}
        cornerRadius={switchH / 2}
      />

      {/* Thumb */}
      <Circle
        x={thumbX} y={switchY + switchH / 2}
        radius={thumbRadius}
        fill={switchColor}
        shadowColor="#000"
        shadowBlur={3}
        shadowOpacity={0.3}
      />

      {/* State label */}
      <Text
        text={isOn ? onLabel : offLabel}
        x={0} y={switchY + switchH + 8}
        width={w}
        fontSize={12}
        fill={switchColor}
        align="center"
        fontStyle="bold"
      />

      {/* Cursor pointer on hover in preview */}
      {isPreview && (
        <Rect
          width={w} height={h}
          fill="transparent"
          onMouseEnter={(e) => { e.target.getStage()!.container().style.cursor = 'pointer'; }}
          onMouseLeave={(e) => { e.target.getStage()!.container().style.cursor = 'default'; }}
        />
      )}
    </Group>
  );
}
