import type Konva from 'konva';

/** Valor primitivo suportado pelo plant asset */
export type AssetValue = string | number | boolean;

/** Definição de uma propriedade de widget */
export interface WidgetPropertyDef {
  key: string;
  label: string;
  type: 'string' | 'number' | 'boolean' | 'color' | 'select' | 'image' | 'binding' | 'action';
  defaultValue: AssetValue;
  options?: { label: string; value: AssetValue }[];
  min?: number;
  max?: number;
  step?: number;
  group?: string;
}

/** Instância de um widget na página */
export interface WidgetInstance {
  id: string;
  type: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  locked: boolean;
  visible: boolean;
  zIndex: number;
  properties: Record<string, AssetValue>;
  /** Bindings: propertyKey -> "assetId.attributeName" */
  bindings: Record<string, string>;
}

/** Metadados de um tipo de widget registrado */
export interface WidgetDefinition {
  type: string;
  label: string;
  icon: string;
  category: 'indicator' | 'control' | 'display' | 'navigation' | 'scripting' | 'shape';
  defaultWidth: number;
  defaultHeight: number;
  propertyDefs: WidgetPropertyDef[];
  /** Componente React (Konva) para renderizar no canvas */
  renderer: React.ComponentType<WidgetRendererProps>;
  /** Componente React (Konva) para renderizar no modo viewer/run */
  viewerRenderer?: React.ComponentType<WidgetRendererProps>;
}

/** Props passadas para o renderer de cada widget */
export interface WidgetRendererProps {
  instance: WidgetInstance;
  isSelected: boolean;
  isPreview: boolean;
  /** Valores resolvidos dos bindings (binding key -> valor atual) */
  resolvedBindings: Record<string, AssetValue>;
  /** Callback para atualizar propriedade do widget */
  onPropertyChange?: (key: string, value: AssetValue) => void;
  /** Callback para ação (ex: click de botão) */
  onAction?: (actionType: string, payload?: unknown) => void;
  /** Ref para acesso ao nó Konva */
  nodeRef?: React.RefObject<Konva.Group | null>;
}
