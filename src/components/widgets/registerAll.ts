import { widgetRegistry } from '../../registry/widgetRegistry';
import { widgetDefinitions } from './definitions';

export function registerAllWidgets() {
  widgetDefinitions.forEach((def) => {
    widgetRegistry.register(def);
  });
}
