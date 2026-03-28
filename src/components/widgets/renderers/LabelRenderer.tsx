import { Group, Rect, Text } from 'react-konva';
import type { WidgetRendererProps } from '../../../types';

export function LabelRenderer({ instance, resolvedBindings, nodeRef }: WidgetRendererProps) {
  const text = (resolvedBindings.text ?? instance.properties.text ?? 'Label') as string;
  const fontSize = (instance.properties.fontSize as number) ?? 16;
  const fontColor = (instance.properties.fontColor as string) ?? '#ffffff';
  const bgColor = (instance.properties.backgroundColor as string) ?? 'transparent';
  const fontStyle = (instance.properties.bold ? 'bold' : '') + (instance.properties.italic ? ' italic' : '');
  const align = (instance.properties.align as string) ?? 'center';

  return (
    <Group ref={nodeRef}>
      {bgColor !== 'transparent' && (
        <Rect
          width={instance.width}
          height={instance.height}
          fill={bgColor}
          cornerRadius={2}
        />
      )}
      <Text
        text={text}
        width={instance.width}
        height={instance.height}
        fontSize={fontSize}
        fill={fontColor}
        fontStyle={fontStyle.trim() || 'normal'}
        align={align}
        verticalAlign="middle"
        padding={4}
        wrap="word"
        ellipsis
      />
    </Group>
  );
}
