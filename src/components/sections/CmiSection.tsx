import { Target, Coins, Users, Cog, GraduationCap, Gauge as GaugeIcon, type LucideIcon } from 'lucide-react';
import Card from '../ui/Card';
import MetricBar from '../ui/MetricBar';
import SectionHeader from '../ui/SectionHeader';
import { CMI } from '../../lib/plan';

const ICONS: Record<string, LucideIcon> = { financiera: Coins, cliente: Users, procesos: Cog, aprendizaje: GraduationCap };
const TONES: Record<string, string> = {
  financiera: 'var(--color-amber)',
  cliente: 'var(--color-cyan)',
  procesos: 'var(--color-green)',
  aprendizaje: 'var(--color-green-dim)',
};

export default function CmiSection() {
  return (
    <section>
      <SectionHeader
        icon={Target}
        title="Cuadro de Mando Integral"
        subtitle="Prioridades estratégicas por perspectiva y sus indicadores objetivo."
      />

      <div className="grid [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))] gap-[18px] mb-[22px]">
        {CMI.perspectivas.map((p, i) => {
          const Icon = ICONS[p.id];
          const tone = TONES[p.id];
          return (
            <Card key={p.id} icon={Icon} title={p.titulo} accent={tone} interactive stagger={i}>
              <div className="flex flex-col gap-[9px]" style={{ '--tone': tone } as React.CSSProperties}>
                {p.items.map((it) => (
                  <div key={it} className="flex gap-2 items-start text-[13.5px] leading-[1.5] text-text">
                    <span className="w-[6px] h-[6px] rounded-full mt-1.5 flex-none [background:var(--tone,var(--color-green))] shadow-[0_0_6px_var(--tone,var(--color-green))]" />
                    <span>{it}</span>
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>

      <Card icon={GaugeIcon} title="Indicadores destacados" accent="var(--color-amber)" stagger={CMI.perspectivas.length}>
        <p className="text-xs text-text-dim mb-4 italic">
          Metas del plan (el período de ejecución aún no comienza) — barras ilustrativas del umbral, no resultados medidos.
        </p>
        <div className="flex flex-col gap-5">
          {CMI.indicadores.map((i, idx) => (
            <MetricBar key={i.nombre} nombre={i.nombre} meta={i.meta} metaValor={i.metaValor} index={idx} />
          ))}
        </div>
      </Card>
    </section>
  );
}
