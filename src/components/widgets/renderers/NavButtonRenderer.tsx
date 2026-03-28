import { Group, Rect, Text } from 'react-konva';
import type { WidgetRendererProps } from '../../../types';

export function NavButtonRenderer({ instance, isPreview, onAction, nodeRef }: WidgetRendererProps) {
  const text = (instance.properties.text as string) ?? 'Navegar';
  const bgColor = (instance.properties.backgroundColor as string) ?? '#3b82f6';
  const textColor = (instance.properties.textColor as string) ?? '#ffffff';
  const hoverColor = (instance.properties.hoverColor as string) ?? '#2563eb';
  const targetPage = (instance.properties.targetPage as string) ?? '';
  const borderRadius = (instance.properties.borderRadius as number) ?? 8;

  const handleClick = () => {
    if (isPreview && onAction && targetPage) {
      onAction('navigate', { pageId: targetPage });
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
        shadowBlur={4}
        shadowOffset={{ x: 0, y: 2 }}
        shadowOpacity={0.3}
        onMouseEnter={(e) => {
          if (isPreview) {
            const node = e.target;
            node.fill(hoverColor);
            node.getStage()!.container().style.cursor = 'pointer';
          }
        }}
        onMouseLeave={(e) => {
          if (isPreview) {
            const node = e.target;
            node.fill(bgColor);
            node.getStage()!.container().style.cursor = 'default';
          }
        }}
      />
      <Text
        text={text}
        width={instance.width}
        height={instance.height}
        fontSize={Math.max(12, Math.min(18, instance.height * 0.35))}
        fill={textColor}
        align="center"
        verticalAlign="middle"
        fontStyle="bold"
        listening={false}
      />
    </Group>
  );
}
