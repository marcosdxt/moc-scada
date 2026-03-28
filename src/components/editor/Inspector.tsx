import { useEditorStore } from '../../store/editorStore';
import { usePlantAssetStore } from '../../store/plantAssetStore';
import { widgetRegistry } from '../../registry/widgetRegistry';
import type { WidgetPropertyDef, AssetValue } from '../../types';

export function Inspector() {
  const {
    selectedWidgetIds,
    getWidget,
    updateWidget,
    updateWidgetProperty,
    updateWidgetBinding,
    removeWidgetBinding,
    pushHistory,
    getActivePage,
    updatePage,
  } = useEditorStore();
  const assets = usePlantAssetStore((s) => s.assets);

  const page = getActivePage();

  // Sem seleção: mostrar propriedades da página
  if (selectedWidgetIds.length === 0) {
    return (
      <div className="inspector">
        <div className="inspector-header">Propriedades da Página</div>
        <div className="inspector-content">
          <div className="inspector-group">
            <label className="inspector-label">Nome</label>
            <input
              className="inspector-input"
              value={page.name}
              onChange={(e) => updatePage(page.id, { name: e.target.value })}
            />
          </div>
          <div className="inspector-row">
            <div className="inspector-group">
              <label className="inspector-label">Largura</label>
              <input
                className="inspector-input"
                type="number"
                value={page.width}
                onChange={(e) => updatePage(page.id, { width: parseInt(e.target.value) || 1920 })}
              />
            </div>
            <div className="inspector-group">
              <label className="inspector-label">Altura</label>
              <input
                className="inspector-input"
                type="number"
                value={page.height}
                onChange={(e) => updatePage(page.id, { height: parseInt(e.target.value) || 1080 })}
              />
            </div>
          </div>
          <div className="inspector-group">
            <label className="inspector-label">Cor de Fundo</label>
            <div className="inspector-color-row">
              <input
                type="color"
                value={page.backgroundColor}
                onChange={(e) => updatePage(page.id, { backgroundColor: e.target.value })}
                className="inspector-color"
              />
              <input
                className="inspector-input"
                value={page.backgroundColor}
                onChange={(e) => updatePage(page.id, { backgroundColor: e.target.value })}
              />
            </div>
          </div>
          <div className="inspector-row">
            <div className="inspector-group">
              <label className="inspector-label">Grid</label>
              <input
                className="inspector-input"
                type="number"
                value={page.gridSize}
                min={5}
                max={100}
                onChange={(e) => updatePage(page.id, { gridSize: parseInt(e.target.value) || 20 })}
              />
            </div>
            <div className="inspector-group">
              <label className="inspector-label">Mostrar Grid</label>
              <input
                type="checkbox"
                checked={page.showGrid}
                onChange={(e) => updatePage(page.id, { showGrid: e.target.checked })}
                className="inspector-checkbox"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Seleção múltipla
  if (selectedWidgetIds.length > 1) {
    return (
      <div className="inspector">
        <div className="inspector-header">
          {selectedWidgetIds.length} componentes selecionados
        </div>
        <div className="inspector-content">
          <p className="inspector-hint">Selecione um único componente para editar propriedades.</p>
        </div>
      </div>
    );
  }

  // Seleção única
  const widget = getWidget(selectedWidgetIds[0]);
  if (!widget) return null;

  const definition = widgetRegistry.get(widget.type);
  if (!definition) return null;

  // Group properties by group
  const groups = new Map<string, WidgetPropertyDef[]>();
  definition.propertyDefs.forEach((prop) => {
    const group = prop.group ?? 'Geral';
    const list = groups.get(group) ?? [];
    list.push(prop);
    groups.set(group, list);
  });

  const handlePositionChange = (key: string, value: number) => {
    pushHistory();
    updateWidget(widget.id, { [key]: value });
  };

  // Build asset options for binding
  const bindingOptions: { label: string; value: string }[] = [];
  Object.values(assets).forEach((asset) => {
    Object.values(asset.attributes).forEach((attr) => {
      bindingOptions.push({
        label: `${asset.name} > ${attr.name}`,
        value: `${asset.id}.${attr.name}`,
      });
    });
  });

  return (
    <div className="inspector">
      <div className="inspector-header">
        {definition.label}
        <span className="inspector-id">#{widget.id.substring(0, 8)}</span>
      </div>
      <div className="inspector-content">
        {/* Transform section */}
        <div className="inspector-section">
          <div className="inspector-section-title">Transformação</div>
          <div className="inspector-row">
            <div className="inspector-group">
              <label className="inspector-label">X</label>
              <input
                className="inspector-input"
                type="number"
                value={Math.round(widget.x)}
                onChange={(e) => handlePositionChange('x', parseFloat(e.target.value) || 0)}
              />
            </div>
            <div className="inspector-group">
              <label className="inspector-label">Y</label>
              <input
                className="inspector-input"
                type="number"
                value={Math.round(widget.y)}
                onChange={(e) => handlePositionChange('y', parseFloat(e.target.value) || 0)}
              />
            </div>
          </div>
          <div className="inspector-row">
            <div className="inspector-group">
              <label className="inspector-label">Largura</label>
              <input
                className="inspector-input"
                type="number"
                value={Math.round(widget.width)}
                min={20}
                onChange={(e) => handlePositionChange('width', parseFloat(e.target.value) || 20)}
              />
            </div>
            <div className="inspector-group">
              <label className="inspector-label">Altura</label>
              <input
                className="inspector-input"
                type="number"
                value={Math.round(widget.height)}
                min={20}
                onChange={(e) => handlePositionChange('height', parseFloat(e.target.value) || 20)}
              />
            </div>
          </div>
          <div className="inspector-row">
            <div className="inspector-group">
              <label className="inspector-label">Rotação</label>
              <input
                className="inspector-input"
                type="number"
                value={Math.round(widget.rotation)}
                onChange={(e) => handlePositionChange('rotation', parseFloat(e.target.value) || 0)}
              />
            </div>
            <div className="inspector-group">
              <label className="inspector-label">Travado</label>
              <input
                type="checkbox"
                checked={widget.locked}
                onChange={(e) => updateWidget(widget.id, { locked: e.target.checked })}
                className="inspector-checkbox"
              />
            </div>
          </div>
        </div>

        {/* Widget properties */}
        {Array.from(groups.entries()).map(([groupName, props]) => (
          <div key={groupName} className="inspector-section">
            <div className="inspector-section-title">{groupName}</div>
            {props.map((prop) => (
              <div key={prop.key} className="inspector-group">
                <label className="inspector-label">{prop.label}</label>
                <PropertyInput
                  prop={prop}
                  value={widget.properties[prop.key] ?? prop.defaultValue}
                  onChange={(val) => {
                    pushHistory();
                    updateWidgetProperty(widget.id, prop.key, val);
                  }}
                />
                {/* Binding selector */}
                {(prop.type === 'number' || prop.type === 'boolean' || prop.type === 'string') && (
                  <div className="inspector-binding">
                    <select
                      className="inspector-select inspector-binding-select"
                      value={widget.bindings[prop.key] ?? ''}
                      onChange={(e) => {
                        if (e.target.value) {
                          updateWidgetBinding(widget.id, prop.key, e.target.value);
                        } else {
                          removeWidgetBinding(widget.id, prop.key);
                        }
                      }}
                    >
                      <option value="">Sem binding</option>
                      {bindingOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function PropertyInput({
  prop,
  value,
  onChange,
}: {
  prop: WidgetPropertyDef;
  value: AssetValue;
  onChange: (val: AssetValue) => void;
}) {
  switch (prop.type) {
    case 'string':
      return (
        <input
          className="inspector-input"
          value={String(value)}
          onChange={(e) => onChange(e.target.value)}
        />
      );
    case 'number':
      return (
        <input
          className="inspector-input"
          type="number"
          value={Number(value)}
          min={prop.min}
          max={prop.max}
          step={prop.step ?? 1}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        />
      );
    case 'boolean':
      return (
        <input
          type="checkbox"
          checked={Boolean(value)}
          onChange={(e) => onChange(e.target.checked)}
          className="inspector-checkbox"
        />
      );
    case 'color':
      return (
        <div className="inspector-color-row">
          <input
            type="color"
            value={String(value)}
            onChange={(e) => onChange(e.target.value)}
            className="inspector-color"
          />
          <input
            className="inspector-input"
            value={String(value)}
            onChange={(e) => onChange(e.target.value)}
          />
        </div>
      );
    case 'select':
      return (
        <select
          className="inspector-select"
          value={String(value)}
          onChange={(e) => onChange(e.target.value)}
        >
          {prop.options?.map((opt) => (
            <option key={String(opt.value)} value={String(opt.value)}>
              {opt.label}
            </option>
          ))}
        </select>
      );
    default:
      return (
        <input
          className="inspector-input"
          value={String(value)}
          onChange={(e) => onChange(e.target.value)}
        />
      );
  }
}
