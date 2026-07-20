import { LayoutGrid, ThumbsUp, ThumbsDown, Sparkles, ShieldAlert, Zap, type LucideIcon } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import SectionHeader from '../ui/SectionHeader';
import { DOFA } from '../../lib/plan';

interface Quad {
  key: 'fortalezas' | 'debilidades' | 'oportunidades' | 'amenazas';
  label: string;
  icon: LucideIcon;
  tone: string;
}

const QUADS: Quad[] = [
  { key: 'fortalezas', label: 'Fortalezas', icon: ThumbsUp, tone: 'var(--color-green)' },
  { key: 'debilidades', label: 'Debilidades', icon: ThumbsDown, tone: 'var(--color-red)' },
  { key: 'oportunidades', label: 'Oportunidades', icon: Sparkles, tone: 'var(--color-cyan)' },
  { key: 'amenazas', label: 'Amenazas', icon: ShieldAlert, tone: 'var(--color-amber)' },
];

export default function DofaSection() {
  return (
    <section>
      <SectionHeader
        icon={LayoutGrid}
        title="Análisis del entorno · Matriz DOFA"
        subtitle="Fortalezas, debilidades, oportunidades y amenazas frente a la adopción de IA."
      />

      <div className="grid grid-cols-2 gap-[18px] mb-[22px] max-[700px]:grid-cols-1">
        {QUADS.map((q, i) => {
          const Icon = q.icon;
          return (
            <Card key={q.key} icon={Icon} title={q.label} accent={q.tone} interactive stagger={i}>
              <div className="flex flex-col gap-[10px]">
                {DOFA[q.key].map((it) => (
                  <div key={it.id} className="flex gap-[10px] items-start text-[13.5px] leading-[1.5]">
                    <Badge tone={q.tone}>{it.id}</Badge>
                    <span className="text-text">{it.texto}</span>
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>

      <Card icon={Zap} title="Estrategias clave" accent="var(--color-green)" stagger={QUADS.length}>
        <div className="flex flex-col gap-[10px] mt-1">
          {DOFA.estrategias.map((e) => (
            <div
              key={e.cruce}
              className="flex gap-3 items-baseline px-[10px] py-2 rounded-sm bg-[rgba(57,255,126,0.05)] border border-glass-border"
            >
              <Badge tone="var(--color-green)">{e.cruce}</Badge>
              <span className="text-text text-[13.5px]">{e.texto}</span>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}
