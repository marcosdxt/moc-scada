/**
 * SVG thumbnails visuais para cada tipo de widget.
 * Mostra uma mini-preview representativa como nos editores SCADA profissionais.
 */

interface Props {
  type: string;
  size?: number;
}

export function WidgetThumbnail({ type, size = 80 }: Props) {
  const s = size;
  const cx = s / 2;
  const cy = s / 2;

  const common = {
    width: s,
    height: s,
    viewBox: `0 0 ${s} ${s}`,
    xmlns: 'http://www.w3.org/2000/svg',
  };

  switch (type) {
    case 'gauge-text':
      return (
        <svg {...common}>
          <rect x={4} y={8} width={s - 8} height={s - 16} rx={6} fill="#16213e" stroke="#334155" strokeWidth={1.2} />
          <text x={cx} y={cy - 6} textAnchor="middle" fill="#8892b0" fontSize={9} fontWeight="600">TEMP</text>
          <text x={cx} y={cy + 12} textAnchor="middle" fill="#00ff88" fontSize={16} fontWeight="bold" fontFamily="monospace">185.5</text>
          <text x={cx} y={cy + 24} textAnchor="middle" fill="#64748b" fontSize={8}>°C</text>
        </svg>
      );

    case 'gauge-scale':
      return (
        <svg {...common}>
          <rect x={4} y={4} width={s - 8} height={s - 8} rx={6} fill="#16213e" stroke="#334155" strokeWidth={1.2} />
          <path d={`M ${cx - 26} ${cy + 12} A 28 28 0 1 1 ${cx + 26} ${cy + 12}`} fill="none" stroke="#1e293b" strokeWidth={6} strokeLinecap="round" />
          <path d={`M ${cx - 26} ${cy + 12} A 28 28 0 0 1 ${cx + 10} ${cy - 24}`} fill="none" stroke="#00ff88" strokeWidth={6} strokeLinecap="round" opacity={0.5} />
          <line x1={cx} y1={cy + 2} x2={cx + 8} y2={cy - 20} stroke="#00ff88" strokeWidth={2} strokeLinecap="round" />
          <circle cx={cx} cy={cy + 2} r={3} fill="#00ff88" />
          <text x={cx} y={cy + 26} textAnchor="middle" fill="#00ff88" fontSize={10} fontWeight="bold" fontFamily="monospace">72.5</text>
        </svg>
      );

    case 'level-bar':
      return (
        <svg {...common}>
          <rect x={4} y={4} width={s - 8} height={s - 8} rx={6} fill="#16213e" stroke="#334155" strokeWidth={1.2} />
          <rect x={cx - 10} y={14} width={20} height={s - 32} rx={3} fill="#0f172a" />
          <rect x={cx - 10} y={14 + (s - 32) * 0.35} width={20} height={(s - 32) * 0.65} rx={3} fill="#3b82f6" opacity={0.7} />
          <text x={cx} y={s - 8} textAnchor="middle" fill="#3b82f6" fontSize={9} fontWeight="bold" fontFamily="monospace">65%</text>
        </svg>
      );

    case 'led-indicator':
      return (
        <svg {...common}>
          <rect x={4} y={4} width={s - 8} height={s - 8} rx={6} fill="#16213e" stroke="#334155" strokeWidth={1.2} />
          <circle cx={cx} cy={cy - 4} r={16} fill="#22c55e" opacity={0.15} />
          <circle cx={cx} cy={cy - 4} r={12} fill="#22c55e" />
          <text x={cx} y={cy + 22} textAnchor="middle" fill="#8892b0" fontSize={9} fontWeight="600">STATUS</text>
        </svg>
      );

    case 'scale-image':
      return (
        <svg {...common}>
          <rect x={4} y={4} width={s - 8} height={s - 8} rx={6} fill="#16213e" stroke="#334155" strokeWidth={1.2} />
          <circle cx={cx} cy={cy - 4} r={16} fill="none" stroke="#eab308" strokeWidth={2} />
          <text x={cx} y={cy} textAnchor="middle" fill="#eab308" fontSize={16}>◈</text>
          <text x={cx} y={cy + 22} textAnchor="middle" fill="#eab308" fontSize={8} fontWeight="bold">MÉDIO</text>
        </svg>
      );

    case 'traffic-light':
      return (
        <svg {...common}>
          <rect x={4} y={4} width={s - 8} height={s - 8} rx={6} fill="#16213e" stroke="#334155" strokeWidth={1.2} />
          <rect x={cx - 10} y={12} width={20} height={s - 24} rx={10} fill="#0f172a" stroke="#334155" strokeWidth={1} />
          <circle cx={cx} cy={22} r={6} fill="#1e293b" stroke="#ef4444" strokeWidth={1} />
          <circle cx={cx} cy={cy} r={6} fill="#1e293b" stroke="#eab308" strokeWidth={1} />
          <circle cx={cx} cy={s - 22} r={6} fill="#22c55e" />
        </svg>
      );

    case 'label':
      return (
        <svg {...common}>
          <rect x={4} y={18} width={s - 8} height={s - 36} rx={4} fill="none" stroke="#334155" strokeWidth={1} strokeDasharray="3 2" />
          <text x={cx} y={cy + 5} textAnchor="middle" fill="#e2e8f0" fontSize={14} fontWeight="bold">Label</text>
        </svg>
      );

    case 'graph':
      return (
        <svg {...common}>
          <rect x={4} y={4} width={s - 8} height={s - 8} rx={6} fill="#16213e" stroke="#334155" strokeWidth={1.2} />
          <line x1={16} y1={s - 16} x2={s - 10} y2={s - 16} stroke="#1e293b" strokeWidth={1} />
          <line x1={16} y1={16} x2={16} y2={s - 16} stroke="#1e293b" strokeWidth={1} />
          <polyline points={`18,${s - 26} 28,${s - 34} 38,${s - 28} 48,${s - 42} 58,${s - 36} 68,${s - 48} 74,${s - 40}`} fill="none" stroke="#00ff88" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
          <text x={18} y={14} fill="#8892b0" fontSize={8} fontWeight="600">TREND</text>
        </svg>
      );

    case 'numeric-input':
      return (
        <svg {...common}>
          <rect x={4} y={12} width={s - 8} height={s - 24} rx={6} fill="#16213e" stroke="#334155" strokeWidth={1.2} />
          <rect x={10} y={22} width={s - 20} height={s - 44} rx={4} fill="#0f172a" stroke="#475569" strokeWidth={1} />
          <text x={16} y={cy + 6} fill="#e2e8f0" fontSize={16} fontWeight="bold" fontFamily="monospace">42.8</text>
          <text x={12} y={18} fill="#8892b0" fontSize={8} fontWeight="600">VALOR</text>
        </svg>
      );

    case 'video-player':
      return (
        <svg {...common}>
          <rect x={4} y={4} width={s - 8} height={s - 18} rx={6} fill="#0f172a" stroke="#334155" strokeWidth={1.2} />
          <rect x={4} y={s - 14} width={s - 8} height={10} rx={0} fill="#1e293b" stroke="#334155" strokeWidth={1} />
          <polygon points={`${cx - 8},${cy - 12} ${cx - 8},${cy + 6} ${cx + 8},${cy - 3}`} fill="#3b82f6" />
          <circle cx={cx} cy={cy - 3} r={18} fill="none" stroke="#3b82f6" strokeWidth={1.5} opacity={0.4} />
          <rect x={10} y={s - 12} width={30} height={3} rx={1.5} fill="#3b82f6" />
          <rect x={10} y={s - 12} width={s - 20} height={3} rx={1.5} fill="#334155" />
          <rect x={10} y={s - 12} width={22} height={3} rx={1.5} fill="#3b82f6" />
        </svg>
      );

    case 'button':
      return (
        <svg {...common}>
          <rect x={8} y={cx - 14} width={s - 16} height={28} rx={6} fill="#475569" />
          <rect x={8} y={cx - 14} width={s - 16} height={28} rx={6} fill="none" stroke="#64748b" strokeWidth={1} />
          <text x={cx} y={cx + 5} textAnchor="middle" fill="#ffffff" fontSize={12} fontWeight="bold">Botão</text>
        </svg>
      );

    case 'slider':
      return (
        <svg {...common}>
          <rect x={4} y={4} width={s - 8} height={s - 8} rx={6} fill="#16213e" stroke="#334155" strokeWidth={1.2} />
          <text x={cx} y={24} textAnchor="middle" fill="#3b82f6" fontSize={14} fontWeight="bold" fontFamily="monospace">67</text>
          <rect x={14} y={cy + 6} width={s - 28} height={4} rx={2} fill="#334155" />
          <rect x={14} y={cy + 6} width={(s - 28) * 0.67} height={4} rx={2} fill="#3b82f6" />
          <circle cx={14 + (s - 28) * 0.67} cy={cy + 8} r={6} fill="#e2e8f0" stroke="#3b82f6" strokeWidth={2} />
        </svg>
      );

    case 'toggle-switch':
      return (
        <svg {...common}>
          <rect x={4} y={4} width={s - 8} height={s - 8} rx={6} fill="#16213e" stroke="#334155" strokeWidth={1.2} />
          <rect x={cx - 16} y={cy - 8} width={32} height={16} rx={8} fill="none" stroke="#22c55e" strokeWidth={2} />
          <rect x={cx - 16} y={cy - 8} width={32} height={16} rx={8} fill="#22c55e" opacity={0.2} />
          <circle cx={cx + 8} cy={cy} r={6} fill="#22c55e" />
          <text x={cx} y={cy + 24} textAnchor="middle" fill="#22c55e" fontSize={10} fontWeight="bold">ON</text>
        </svg>
      );

    case 'tank':
      return (
        <svg {...common}>
          <rect x={4} y={4} width={s - 8} height={s - 8} rx={6} fill="#16213e" stroke="#334155" strokeWidth={1.2} />
          <rect x={cx - 16} y={14} width={32} height={s - 34} rx={3} fill="#0f172a" stroke="#475569" strokeWidth={1.5} />
          <rect x={cx - 14} y={14 + (s - 34) * 0.4} width={28} height={(s - 34) * 0.58} rx={2} fill="#3b82f6" opacity={0.5} />
          <text x={cx} y={s - 8} textAnchor="middle" fill="#3b82f6" fontSize={8} fontWeight="bold" fontFamily="monospace">58%</text>
        </svg>
      );

    case 'valve':
      return (
        <svg {...common}>
          <rect x={4} y={4} width={s - 8} height={s - 8} rx={6} fill="#16213e" stroke="#334155" strokeWidth={1.2} />
          <polygon points={`${cx - 18},${cy - 12} ${cx},${cy} ${cx - 18},${cy + 12}`} fill="#22c55e" opacity={0.3} stroke="#22c55e" strokeWidth={1.5} />
          <polygon points={`${cx + 18},${cy - 12} ${cx},${cy} ${cx + 18},${cy + 12}`} fill="#22c55e" opacity={0.3} stroke="#22c55e" strokeWidth={1.5} />
          <circle cx={cx} cy={cy} r={3} fill="#22c55e" />
          <line x1={cx} y1={cy - 3} x2={cx} y2={cy - 16} stroke="#22c55e" strokeWidth={2} />
          <line x1={cx - 8} y1={cy - 16} x2={cx + 8} y2={cy - 16} stroke="#22c55e" strokeWidth={2.5} strokeLinecap="round" />
          <text x={cx} y={s - 10} textAnchor="middle" fill="#22c55e" fontSize={8} fontWeight="bold">ABERTA</text>
        </svg>
      );

    case 'pump':
      return (
        <svg {...common}>
          <rect x={4} y={4} width={s - 8} height={s - 8} rx={6} fill="#16213e" stroke="#334155" strokeWidth={1.2} />
          <circle cx={cx} cy={cy - 2} r={18} fill="#0f172a" stroke="#22c55e" strokeWidth={2} />
          <polygon points={`${cx},${cy - 14} ${cx + 10},${cy + 6} ${cx - 10},${cy + 6}`} fill="#22c55e" opacity={0.6} />
          <line x1={cx + 18} y1={cy - 2} x2={cx + 28} y2={cy - 2} stroke="#22c55e" strokeWidth={2.5} strokeLinecap="round" />
          <text x={cx} y={s - 8} textAnchor="middle" fill="#22c55e" fontSize={8} fontWeight="bold">LIGADA</text>
        </svg>
      );

    case 'pipe':
      return (
        <svg {...common}>
          <rect x={4} y={cy - 8} width={s - 8} height={16} rx={2} fill="#475569" />
          <rect x={4} y={cy - 5} width={s - 8} height={10} rx={1} fill="#3b82f6" opacity={0.3} />
          {[0, 1, 2, 3].map((i) => (
            <polygon key={i} points={`${14 + i * 18},${cy - 3} ${20 + i * 18},${cy} ${14 + i * 18},${cy + 3}`} fill="#3b82f6" opacity={0.6} />
          ))}
        </svg>
      );

    case 'nav-button':
      return (
        <svg {...common}>
          <rect x={6} y={cx - 14} width={s - 12} height={28} rx={8} fill="#3b82f6" />
          <text x={cx - 6} y={cx + 5} textAnchor="middle" fill="#ffffff" fontSize={11} fontWeight="bold">IR →</text>
        </svg>
      );

    case 'timer-script':
      return (
        <svg {...common}>
          <rect x={4} y={4} width={s - 8} height={s - 8} rx={6} fill="#16213e" stroke="#334155" strokeWidth={1.2} strokeDasharray="4 3" />
          <circle cx={cx + 18} cy={16} r={4} fill="#8b5cf6" />
          <text x={cx} y={cy + 2} textAnchor="middle" fill="#c4b5fd" fontSize={22}>⏱</text>
          <text x={cx} y={s - 12} textAnchor="middle" fill="#64748b" fontSize={8} fontFamily="monospace">1000ms</text>
        </svg>
      );

    default:
      return (
        <svg {...common}>
          <rect x={4} y={4} width={s - 8} height={s - 8} rx={6} fill="#16213e" stroke="#334155" strokeWidth={1.2} />
          <text x={cx} y={cy + 4} textAnchor="middle" fill="#64748b" fontSize={12}>?</text>
        </svg>
      );
  }
}
