import type { CSSProperties } from 'react';

interface GaugeProps {
  label: string;
  value: number;
  max: number;
  sublabel?: string;
  tone?: string;
}

// Barra animada para datos MEDIDOS de verdad (p. ej. conteo de votos).
// No usar para metas/objetivos sin resultado real — para eso está MetricBar.
export default function Gauge({ label, value, max, sublabel, tone }: GaugeProps) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;
  return (
    <div className="flex flex-col gap-[6px]" style={tone ? ({ '--tone': tone } as CSSProperties) : undefined}>
      <div className="flex justify-between items-baseline gap-3 text-sm">
        <span className="text-text">{label}</span>
        <span className="font-mono text-[color:var(--tone,var(--color-green))] font-bold">
          {sublabel ?? `${value}`}
        </span>
      </div>
      <div className="h-3 rounded-full bg-[rgba(255,255,255,0.06)] overflow-hidden">
        <div
          className="h-full rounded-full [background:linear-gradient(90deg,var(--tone,var(--color-green)),var(--color-cyan))] shadow-[0_0_12px_var(--tone,var(--color-green))] transition-[width] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
