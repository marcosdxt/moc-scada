import { create } from 'zustand';
import type { PlantAsset, AssetItem, AssetAttribute, AssetValue } from '../types';

interface PlantAssetState {
  assets: PlantAsset;

  // CRUD de assets
  setAssets: (assets: PlantAsset) => void;
  addAsset: (item: AssetItem) => void;
  removeAsset: (id: string) => void;
  updateAsset: (id: string, updates: Partial<AssetItem>) => void;

  // Manipulação de atributos
  setAttribute: (assetId: string, attrName: string, value: AssetValue) => void;
  addAttribute: (assetId: string, attr: AssetAttribute) => void;
  removeAttribute: (assetId: string, attrName: string) => void;

  // Resolução de binding path ("assetId.attributeName" -> valor)
  resolveBinding: (bindingPath: string) => AssetValue | undefined;

  // Resolver múltiplos bindings de uma vez
  resolveBindings: (bindings: Record<string, string>) => Record<string, AssetValue>;
}

// Dados de demonstração
const demoAssets: PlantAsset = {
  'boiler-1': {
    id: 'boiler-1',
    name: 'Caldeira Principal',
    description: 'Caldeira de vapor do setor A',
    attributes: {
      temperature: { name: 'temperature', type: 'number', value: 185.5, unit: '°C', min: 0, max: 300 },
      pressure: { name: 'pressure', type: 'number', value: 12.3, unit: 'bar', min: 0, max: 25 },
      status: { name: 'status', type: 'boolean', value: true },
      mode: { name: 'mode', type: 'string', value: 'auto' },
      level: { name: 'level', type: 'number', value: 72, unit: '%', min: 0, max: 100 },
      flowRate: { name: 'flowRate', type: 'number', value: 450, unit: 'L/min', min: 0, max: 1000 },
    },
  },
  'pump-1': {
    id: 'pump-1',
    name: 'Bomba de Alimentação',
    description: 'Bomba centrífuga setor A',
    attributes: {
      rpm: { name: 'rpm', type: 'number', value: 1750, unit: 'RPM', min: 0, max: 3600 },
      running: { name: 'running', type: 'boolean', value: true },
      current: { name: 'current', type: 'number', value: 15.2, unit: 'A', min: 0, max: 30 },
      efficiency: { name: 'efficiency', type: 'number', value: 87, unit: '%', min: 0, max: 100 },
    },
  },
  'tank-1': {
    id: 'tank-1',
    name: 'Tanque de Armazenamento',
    description: 'Tanque principal de água',
    attributes: {
      level: { name: 'level', type: 'number', value: 65, unit: '%', min: 0, max: 100 },
      volume: { name: 'volume', type: 'number', value: 6500, unit: 'L', min: 0, max: 10000 },
      temperature: { name: 'temperature', type: 'number', value: 42.8, unit: '°C', min: 0, max: 100 },
      overflow: { name: 'overflow', type: 'boolean', value: false },
    },
  },
  'valve-1': {
    id: 'valve-1',
    name: 'Válvula de Controle',
    description: 'Válvula proporcional de vapor',
    attributes: {
      opening: { name: 'opening', type: 'number', value: 45, unit: '%', min: 0, max: 100 },
      state: { name: 'state', type: 'string', value: 'open' },
      manual: { name: 'manual', type: 'boolean', value: false },
    },
  },
};

export const usePlantAssetStore = create<PlantAssetState>((set, get) => ({
  assets: demoAssets,

  setAssets: (assets) => set({ assets }),

  addAsset: (item) =>
    set((state) => ({
      assets: { ...state.assets, [item.id]: item },
    })),

  removeAsset: (id) =>
    set((state) => {
      const assets = { ...state.assets };
      delete assets[id];
      return { assets };
    }),

  updateAsset: (id, updates) =>
    set((state) => ({
      assets: {
        ...state.assets,
        [id]: { ...state.assets[id], ...updates },
      },
    })),

  setAttribute: (assetId, attrName, value) =>
    set((state) => {
      const asset = state.assets[assetId];
      if (!asset) return state;
      const attr = asset.attributes[attrName];
      if (!attr) return state;
      return {
        assets: {
          ...state.assets,
          [assetId]: {
            ...asset,
            attributes: {
              ...asset.attributes,
              [attrName]: { ...attr, value },
            },
          },
        },
      };
    }),

  addAttribute: (assetId, attr) =>
    set((state) => {
      const asset = state.assets[assetId];
      if (!asset) return state;
      return {
        assets: {
          ...state.assets,
          [assetId]: {
            ...asset,
            attributes: { ...asset.attributes, [attr.name]: attr },
          },
        },
      };
    }),

  removeAttribute: (assetId, attrName) =>
    set((state) => {
      const asset = state.assets[assetId];
      if (!asset) return state;
      const attributes = { ...asset.attributes };
      delete attributes[attrName];
      return {
        assets: {
          ...state.assets,
          [assetId]: { ...asset, attributes },
        },
      };
    }),

  resolveBinding: (bindingPath) => {
    const [assetId, attrName] = bindingPath.split('.');
    const asset = get().assets[assetId];
    if (!asset) return undefined;
    const attr = asset.attributes[attrName];
    return attr?.value;
  },

  resolveBindings: (bindings) => {
    const result: Record<string, AssetValue> = {};
    const state = get();
    for (const [key, path] of Object.entries(bindings)) {
      const value = state.resolveBinding(path);
      if (value !== undefined) {
        result[key] = value;
      }
    }
    return result;
  },
}));
