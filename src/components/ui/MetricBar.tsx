import type { CSSProperties } from 'react';

interface MetricBarProps {
  nombre: string;
  meta: string;
  metaValor?: number;
  index?: number;
}

function pctFromMeta(meta: string, metaValor?: number): number {
  if (typeof metaValor === 'number') return Math.min(Math.max(metaValor, 8), 100);
  const m = meta.match(/([<>]=?)?\s*(\d+)/);
  if (!m) return 70;
  const isPercent = meta.includes('%');
  const dir = m[1] ? m[1][0] : '>';
  const num = parseInt(m[2], 10);
  const pct = isPercent
    ? dir === '>' ? num : 100 - num
    : dir === '<' ? 100 - num * 4 : num * 3;
  return Math.min(Math.max(pct, 8), 100);
}

// Barra "ilustrativa del umbral" para metas del plan sin resultado medido
// todavía (el plan aún no se ejecuta) — el relleno representa la meta, nunca
// un avance real. Para datos MEDIDOS de verdad usar Gauge en vez de esto.
export default function MetricBar({ nombre, meta, metaValor, index }: MetricBarProps) {
  const pct = pctFromMeta(meta, metaValor);
  return (
    <div
      className="animate-chip-in [animation-delay:calc(var(--i,0)*90ms)]"
      style={{ '--i': index ?? 0 } as CSSProperties}
    >
      <div className="flex justify-between items-baseline mb-[7px] gap-[10px]">
        <span className="text-[13px] text-text">{nombre}</span>
        <span className="font-mono text-xs text-amber whitespace-nowrap">{meta}</span>
      </div>
      <div className="relative h-[10px] rounded-[6px] bg-[rgba(255,255,255,0.06)] border border-glass-border overflow-hidden after:content-[''] after:absolute after:inset-0 after:[background:linear-gradient(100deg,transparent_20%,rgba(255,255,255,0.16)_50%,transparent_80%)] after:-translate-x-full after:animate-metric-shimmer">
        <div
          className="relative h-full rounded-[6px] [background:linear-gradient(90deg,var(--color-green-dim),var(--color-green))] transition-[width] duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] animate-metric-breathe"
          style={{ width: `${pct}%` }}
        >
          <span className="absolute -top-[3px] -bottom-[3px] -right-[3px] w-[14px] rounded-full [background:radial-gradient(circle,rgba(255,255,255,0.95),transparent_70%)] animate-metric-pulse" />
        </div>
      </div>
    </div>
  );
}
