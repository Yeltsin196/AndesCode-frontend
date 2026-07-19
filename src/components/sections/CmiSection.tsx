import { Target, Coins, Users, Cog, GraduationCap, Gauge as GaugeIcon, type LucideIcon } from 'lucide-react';
import Card from '../ui/Card';
import StatBar from '../ui/StatBar';
import SectionHeader from '../ui/SectionHeader';
import { CMI } from '../../lib/plan';
import styles from './CmiSection.module.css';

const ICONS: Record<string, LucideIcon> = { financiera: Coins, cliente: Users, procesos: Cog, aprendizaje: GraduationCap };
const TONES: Record<string, string> = {
  financiera: 'var(--amber)',
  cliente: 'var(--cyan)',
  procesos: 'var(--green)',
  aprendizaje: 'var(--green-dim)',
};

export default function CmiSection() {
  return (
    <section>
      <SectionHeader
        icon={Target}
        title="Cuadro de Mando Integral"
        subtitle="Prioridades estratégicas por perspectiva y sus indicadores objetivo."
      />

      <div className={styles.grid}>
        {CMI.perspectivas.map((p) => {
          const Icon = ICONS[p.id];
          const tone = TONES[p.id];
          return (
            <Card key={p.id} icon={Icon} title={p.titulo} accent={tone}>
              <div className={styles.items} style={{ '--tone': tone } as React.CSSProperties}>
                {p.items.map((it) => (
                  <div key={it} className={styles.item}>
                    <span className={styles.itemDot} />
                    <span>{it}</span>
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>

      <Card icon={GaugeIcon} title="Indicadores destacados" accent="var(--amber)">
        <p className={styles.hint}>
          Metas del plan (el período de ejecución aún no comienza) — no son resultados medidos.
        </p>
        {CMI.indicadores.map((i) => (
          <StatBar key={i.nombre} {...i} />
        ))}
      </Card>
    </section>
  );
}
