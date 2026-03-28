import type { WidgetDefinition } from '../types';

class WidgetRegistry {
  private widgets = new Map<string, WidgetDefinition>();

  register(definition: WidgetDefinition): void {
    this.widgets.set(definition.type, definition);
  }

  get(type: string): WidgetDefinition | undefined {
    return this.widgets.get(type);
  }

  getAll(): WidgetDefinition[] {
    return Array.from(this.widgets.values());
  }

  getByCategory(category: WidgetDefinition['category']): WidgetDefinition[] {
    return this.getAll().filter((w) => w.category === category);
  }

  getCategories(): WidgetDefinition['category'][] {
    const categories = new Set(this.getAll().map((w) => w.category));
    return Array.from(categories);
  }

  has(type: string): boolean {
    return this.widgets.has(type);
  }
}

export const widgetRegistry = new WidgetRegistry();
