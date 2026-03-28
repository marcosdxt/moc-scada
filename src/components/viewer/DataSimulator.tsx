import { useEffect, useRef } from 'react';
import { usePlantAssetStore } from '../../store/plantAssetStore';
import { useEditorStore } from '../../store/editorStore';

/**
 * Componente invisível que simula variação de dados do plant asset
 * para demonstrar o sistema de bindings em tempo real.
 * Ativo apenas no modo preview.
 */
export function DataSimulator() {
  const mode = useEditorStore((s) => s.mode);
  const setAttribute = usePlantAssetStore((s) => s.setAttribute);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (mode !== 'preview') {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = setInterval(() => {
      // Simular variações nos dados
      const now = Date.now();
      const sin = Math.sin(now / 2000);
      const cos = Math.cos(now / 3000);

      // Caldeira
      setAttribute('boiler-1', 'temperature', 185 + sin * 15 + Math.random() * 2);
      setAttribute('boiler-1', 'pressure', 12 + cos * 3 + Math.random() * 0.5);
      setAttribute('boiler-1', 'level', 72 + sin * 10 + Math.random() * 3);
      setAttribute('boiler-1', 'flowRate', 450 + cos * 50 + Math.random() * 10);

      // Bomba
      setAttribute('pump-1', 'rpm', 1750 + sin * 100 + Math.random() * 20);
      setAttribute('pump-1', 'current', 15 + cos * 3 + Math.random() * 0.5);
      setAttribute('pump-1', 'efficiency', 87 + sin * 5 + Math.random() * 1);

      // Tanque
      setAttribute('tank-1', 'level', Math.max(0, Math.min(100, 65 + sin * 20 + Math.random() * 2)));
      setAttribute('tank-1', 'volume', Math.max(0, 6500 + sin * 2000 + Math.random() * 100));
      setAttribute('tank-1', 'temperature', 42 + cos * 5 + Math.random() * 0.5);

      // Válvula
      setAttribute('valve-1', 'opening', Math.max(0, Math.min(100, 45 + cos * 30 + Math.random() * 5)));
    }, 500);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [mode, setAttribute]);

  return null;
}
