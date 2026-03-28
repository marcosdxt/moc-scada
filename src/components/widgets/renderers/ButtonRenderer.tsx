import { Group, Rect, Text } from 'react-konva';
import type { WidgetRendererProps } from '../../../types';

export function ButtonRenderer({ instance, isPreview, onAction, nodeRef }: WidgetRendererProps) {
  const text = (instance.properties.text as string) ?? 'Botão';
  const bgColor = (instance.properties.backgroundColor as string) ?? '#475569';
  const textColor = (instance.properties.textColor as string) ?? '#ffffff';
  const hoverColor = (instance.properties.hoverColor as string) ?? '#64748b';
  const actionType = (instance.properties.actionType as string) ?? 'toggle';
  const targetBinding = (instance.properties.targetBinding as string) ?? '';
  const borderRadius = (instance.properties.borderRadius as number) ?? 6;

  const handleClick = () => {
    if (isPreview && onAction) {
      onAction(actionType, { target: targetBinding });
    }
  };

  return (
    <Group ref={nodeRef} onClick={handleClick} onTap={handleClick}>
      <Rect
        width={instance.width}
        height={instance.height}
        fill={bgColor}
        cornerRadius={borderRadius}
        shadowColor="#000000"
        shadowBlur={3}
        shadowOffset={{ x: 0, y: 1 }}
        shadowOpacity={0.25}
        onMouseEnter={(e) => {
          if (isPreview) {
            e.target.fill(hoverColor);
            e.target.getStage()!.container().style.cursor = 'pointer';
          }
        }}
        onMouseLeave={(e) => {
          if (isPreview) {
            e.target.fill(bgColor);
            e.target.getStage()!.container().style.cursor = 'default';
          }
        }}
      />
      <Text
        text={text}
        width={instance.width}
        height={instance.height}
        fontSize={Math.max(11, Math.min(16, instance.height * 0.35))}
        fill={textColor}
        align="center"
        verticalAlign="middle"
        fontStyle="bold"
        listening={false}
      />
    </Group>
  );
}
