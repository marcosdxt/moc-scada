import type { AssetValue } from './widget';

/** Definição de um atributo dentro de um asset */
export interface AssetAttribute {
  name: string;
  type: 'string' | 'number' | 'boolean';
  value: AssetValue;
  unit?: string;
  min?: number;
  max?: number;
}

/** Um item do plant asset */
export interface AssetItem {
  id: string;
  name: string;
  description?: string;
  attributes: Record<string, AssetAttribute>;
}

/** Estrutura completa do Plant Asset (map de items) */
export type PlantAsset = Record<string, AssetItem>;
