import { useMemo } from 'react';
import { Map } from 'lucide-react';
import Card from '../ui/Card';
import SectionHeader from '../ui/SectionHeader';
import { MAPA } from '../../lib/plan';

const EDGE_CLASS =
  'fill-none stroke-[1.6] [stroke-dasharray:6_9] opacity-75 animate-flow-dash motion-reduce:animate-none';
const NODE_CLASS =
  'w-full h-full box-border flex items-center justify-center text-center py-1.5 px-2.5 rounded-sm ' +
  'bg-glass backdrop-blur-glass border border-[color:color-mix(in_srgb,var(--tone,var(--color-green))_55%,transparent)] ' +
  'shadow-[0_0_16px_color-mix(in_srgb,var(--tone,var(--color-green))_28%,transparent)] ' +
  'text-[#f2fff7] text-[12.5px] leading-[1.25] font-semibold';
const NODE_ROOT_CLASS = 'font-display text-sm text-[color:var(--tone)]';

const ROW_H = 140;
const PAD_TOP = 30;
const AREA_X0 = 20;
const AREA_X1 = 820;
const NODE_H = 56;
const NODE_W_MAX = 230;
const VB_W = AREA_X1 + AREA_X0;

const LAYER_TONE: Record<string, string> = {
  accionista: '#eafff2',
  financiera: 'var(--color-amber)',
  cliente: 'var(--color-cyan)',
  procesos: 'var(--color-green)',
  aprendizaje: 'var(--color-green-dim)',
};

interface LaidOutNode {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
}

interface LaidOutRow {
  id: string;
  titulo: string;
  y: number;
  nodes: LaidOutNode[];
}

function useLayout() {
  return useMemo(() => {
    const positions: Record<string, { x: number; y: number }> = {};
    const rows: LaidOutRow[] = MAPA.layers.map((layer, i) => {
      const y = PAD_TOP + i * ROW_H + ROW_H / 2;
      const slotW = (AREA_X1 - AREA_X0) / layer.nodos.length;
      const nodeW = Math.min(NODE_W_MAX, slotW - 16);
      const nodes = layer.nodos.map((n, j) => {
        const x = AREA_X0 + (j + 0.5) * slotW;
        positions[n.id] = { x, y };
        return { ...n, x, y, w: nodeW };
      });
      return { ...layer, y, nodes };
    });
    const height = PAD_TOP * 2 + MAPA.layers.length * ROW_H;
    return { rows, positions, height };
  }, []);
}

export default function MapaSection() {
  const { rows, positions, height } = useLayout();

  return (
    <section>
      <SectionHeader
        icon={Map}
        title="Mapa estratégico"
        subtitle="Cadena causa → efecto: cómo el aprendizaje y los procesos internos generan valor para el accionista."
      />
      <Card>
        <p className="hidden max-[760px]:block font-mono text-[11px] tracking-[0.5px] text-text-dim mb-2">
          Desliza el mapa hacia los lados para ver todas las capas →
        </p>
        <div className="flex items-stretch gap-2">
          <div className="shrink-0 flex flex-col" style={{ width: 96, height }}>
            <div style={{ height: PAD_TOP }} />
            {rows.map((row) => (
              <div
                key={row.id}
                style={{ height: ROW_H }}
                className="flex items-center font-mono text-[11px] tracking-[1.5px] text-text-dim uppercase leading-tight"
              >
                {row.titulo}
              </div>
            ))}
          </div>

          <div
            className="min-w-0 flex-1 overflow-x-auto [-webkit-overflow-scrolling:touch] [overscroll-behavior-x:contain]"
          >
            <svg width={VB_W} height={height} className="block">
              <defs>
                <linearGradient id="edgeGrad" gradientUnits="userSpaceOnUse" x1="0" y1={height} x2="0" y2="0">
                  <stop offset="0%" stopColor="var(--color-green)" />
                  <stop offset="100%" stopColor="var(--color-cyan)" />
                </linearGradient>
                <marker id="edgeArrow" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
                  <path d="M0,0 L7,3.5 L0,7 Z" fill="var(--color-cyan)" />
                </marker>
              </defs>

              {MAPA.conexiones.map((c) => {
                const a = positions[c.from];
                const b = positions[c.to];
                if (!a || !b) return null;
                const y1 = a.y - NODE_H / 2;
                const y2 = b.y + NODE_H / 2;
                const my = (y1 + y2) / 2;
                return (
                  <path
                    key={`${c.from}-${c.to}`}
                    d={`M${a.x},${y1} C${a.x},${my} ${b.x},${my} ${b.x},${y2}`}
                    className={EDGE_CLASS}
                    stroke="url(#edgeGrad)"
                    markerEnd="url(#edgeArrow)"
                  />
                );
              })}

              {rows.map((row) =>
                row.nodes.map((n) => (
                  <foreignObject key={n.id} x={n.x - n.w / 2} y={n.y - NODE_H / 2} width={n.w} height={NODE_H}>
                    <div
                      {...({ xmlns: 'http://www.w3.org/1999/xhtml' } as Record<string, string>)}
                      className={`${NODE_CLASS} ${row.id === 'accionista' ? NODE_ROOT_CLASS : ''}`}
                      style={{ '--tone': LAYER_TONE[row.id] } as React.CSSProperties}
                    >
                      {n.label}
                    </div>
                  </foreignObject>
                ))
              )}
            </svg>
          </div>
        </div>
      </Card>
    </section>
  );
}
