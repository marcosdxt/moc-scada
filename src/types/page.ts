import type { WidgetInstance } from './widget';

/** Definição de uma página/tela do supervisório */
export interface Page {
  id: string;
  name: string;
  width: number;
  height: number;
  backgroundColor: string;
  gridSize: number;
  showGrid: boolean;
  widgets: WidgetInstance[];
}

/** Projeto SCADA completo */
export interface ScadaProject {
  id: string;
  name: string;
  version: string;
  pages: Page[];
  activePageId: string;
}
