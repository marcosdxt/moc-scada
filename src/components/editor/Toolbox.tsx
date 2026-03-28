import { useState, useRef, useMemo } from 'react';
import {
  ChevronDown, ChevronRight, Search, LayoutGrid, List, X,
} from 'lucide-react';
import { widgetDefinitions } from '../widgets/definitions';
import { WidgetThumbnail } from './WidgetThumbnail';
import type { WidgetDefinition } from '../../types';

const categoryLabels: Record<string, string> = {
  indicator: 'Indicadores',
  control: 'Controles',
  display: 'Display',
  navigation: 'Navegação',
  scripting: 'Scripting',
  shape: 'Formas',
};

const categoryIcons: Record<string, string> = {
  indicator: '📊',
  control: '🎛️',
  display: '📺',
  navigation: '🧭',
  scripting: '⚡',
  shape: '⬜',
};

const widgetTooltips: Record<string, string> = {
  'gauge-text': 'Exibe valor numérico com rótulo e unidade.\nIdeal para temperatura, pressão, vazão.',
  'gauge-scale': 'Medidor analógico com ponteiro e escala.\nSuporta faixas de perigo configuráveis.',
  'level-bar': 'Barra de nível vertical ou horizontal.\nCom indicação de limiar de perigo.',
  'led-indicator': 'Indicador visual on/off com efeito de glow.\nVinculável a atributo boolean.',
  'scale-image': 'Muda visual conforme faixas de valor.\nExibe ícone e cor por estado.',
  'traffic-light': 'Semáforo com 3 estados.\n0=off, 1=verde, 2=amarelo, 3=vermelho.',
  'label': 'Texto estático ou dinâmico.\nCom formatação, cor e alinhamento.',
  'graph': 'Gráfico de tendência em tempo real.\nHistórico de até 60 pontos.',
  'numeric-input': 'Display numérico com campo de valor.\nIdeal para setpoints e leituras.',
  'video-player': 'Player de vídeo para streams ou\narquivos de bucket S3/MinIO.',
  'button': 'Botão de ação: toggle, set value\nou execução de script Lua.',
  'slider': 'Controle deslizante para ajustar\nsetpoints no modo preview.',
  'toggle-switch': 'Interruptor liga/desliga com\nestados visuais customizáveis.',
  'tank': 'Tanque com indicação de nível.\nCom limiar de perigo e cor do líquido.',
  'valve': 'Válvula com estados aberta/fechada.\nRepresentação bowtie industrial.',
  'pump': 'Bomba centrífuga com indicação\nde estado ligada/desligada.',
  'pipe': 'Tubulação horizontal/vertical\ncom animação de setas de fluxo.',
  'nav-button': 'Botão para navegar entre\npáginas do supervisório.',
  'timer-script': 'Timer que executa scripts Lua\nem intervalo configurável.',
};

const categoryOrder = ['indicator', 'display', 'control', 'navigation', 'scripting', 'shape'];

interface TooltipState {
  visible: boolean;
  text: string;
  title: string;
  x: number;
  y: number;
}

type ViewMode = 'grid' | 'list';

export function Toolbox() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    indicator: true, display: true, control: true,
    navigation: true, scripting: true, shape: true,
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [tooltip, setTooltip] = useState<TooltipState>({ visible: false, text: '', title: '', x: 0, y: 0 });
  const tooltipTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Filter by search
  const filteredDefs = useMemo(() => {
    if (!searchQuery.trim()) return widgetDefinitions;
    const q = searchQuery.toLowerCase();
    return widgetDefinitions.filter(
      (def) =>
        def.label.toLowerCase().includes(q) ||
        def.type.toLowerCase().includes(q) ||
        (categoryLabels[def.category] ?? '').toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Group by category
  const grouped = useMemo(() => {
    const map = new Map<string, WidgetDefinition[]>();
    filteredDefs.forEach((def) => {
      const list = map.get(def.category) ?? [];
      list.push(def);
      map.set(def.category, list);
    });
    return map;
  }, [filteredDefs]);

  const toggleCategory = (cat: string) => {
    setExpanded((prev) => ({ ...prev, [cat]: !prev[cat] }));
  };

  const handleDragStart = (e: React.DragEvent, def: WidgetDefinition) => {
    e.dataTransfer.setData('widget-type', def.type);
    e.dataTransfer.effectAllowed = 'copy';
    hideTooltip();
  };

  const showTooltip = (def: WidgetDefinition, e: React.MouseEvent) => {
    if (tooltipTimeout.current) clearTimeout(tooltipTimeout.current);
    tooltipTimeout.current = setTimeout(() => {
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      setTooltip({
        visible: true,
        title: def.label,
        text: widgetTooltips[def.type] ?? def.label,
        x: rect.right + 12,
        y: rect.top + rect.height / 2,
      });
    }, 350);
  };

  const hideTooltip = () => {
    if (tooltipTimeout.current) clearTimeout(tooltipTimeout.current);
    setTooltip((prev) => ({ ...prev, visible: false }));
  };

  const totalCount = filteredDefs.length;

  return (
    <div className="toolbox">
      {/* Header */}
      <div className="toolbox-header">
        <span className="toolbox-header-title">Componentes</span>
        <span className="toolbox-header-count">{totalCount}</span>
      </div>

      {/* Search bar */}
      <div className="toolbox-search">
        <Search size={18} className="toolbox-search-icon" />
        <input
          className="toolbox-search-input"
          type="text"
          placeholder="Buscar componente..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button className="toolbox-search-clear" onClick={() => setSearchQuery('')}>
            <X size={16} />
          </button>
        )}
      </div>

      {/* View mode toggle */}
      <div className="toolbox-view-toggle">
        <button
          className={`toolbox-view-btn ${viewMode === 'grid' ? 'active' : ''}`}
          onClick={() => setViewMode('grid')}
          title="Grade"
        >
          <LayoutGrid size={18} />
        </button>
        <button
          className={`toolbox-view-btn ${viewMode === 'list' ? 'active' : ''}`}
          onClick={() => setViewMode('list')}
          title="Lista"
        >
          <List size={18} />
        </button>
      </div>

      {/* Content */}
      <div className="toolbox-content">
        {filteredDefs.length === 0 && (
          <div className="toolbox-empty">
            Nenhum componente encontrado para "{searchQuery}"
          </div>
        )}

        {categoryOrder.map((cat) => {
          const defs = grouped.get(cat);
          if (!defs || defs.length === 0) return null;
          const isExpanded = expanded[cat] ?? true;

          return (
            <div key={cat} className="toolbox-category">
              <button
                className="toolbox-category-header"
                onClick={() => toggleCategory(cat)}
              >
                <span className="toolbox-category-chevron">
                  {isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                </span>
                <span className="toolbox-category-icon">{categoryIcons[cat]}</span>
                <span className="toolbox-category-label">{categoryLabels[cat] ?? cat}</span>
                <span className="toolbox-category-count">{defs.length}</span>
              </button>

              {isExpanded && (
                <div className={`toolbox-items ${viewMode === 'grid' ? 'toolbox-items-grid' : 'toolbox-items-list'}`}>
                  {defs.map((def) => (
                    <div
                      key={def.type}
                      className={`toolbox-item ${viewMode === 'grid' ? 'toolbox-item-grid' : 'toolbox-item-list'}`}
                      draggable
                      onDragStart={(e) => handleDragStart(e, def)}
                      onMouseEnter={(e) => showTooltip(def, e)}
                      onMouseLeave={hideTooltip}
                    >
                      <div className="toolbox-item-thumb">
                        <WidgetThumbnail type={def.type} size={viewMode === 'grid' ? 80 : 52} />
                      </div>
                      <span className="toolbox-item-label">{def.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Rich tooltip */}
      {tooltip.visible && (
        <div
          className="toolbox-tooltip"
          style={{
            position: 'fixed',
            left: tooltip.x,
            top: tooltip.y,
            transform: 'translateY(-50%)',
          }}
        >
          <div className="toolbox-tooltip-title">{tooltip.title}</div>
          <div className="toolbox-tooltip-text">{tooltip.text}</div>
        </div>
      )}
    </div>
  );
}
