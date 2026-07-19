import { LayoutGrid, ThumbsUp, ThumbsDown, Sparkles, ShieldAlert, Zap, type LucideIcon } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import SectionHeader from '../ui/SectionHeader';
import { DOFA } from '../../lib/plan';
import styles from './DofaSection.module.css';

interface Quad {
  key: 'fortalezas' | 'debilidades' | 'oportunidades' | 'amenazas';
  label: string;
  icon: LucideIcon;
  tone: string;
}

const QUADS: Quad[] = [
  { key: 'fortalezas', label: 'Fortalezas', icon: ThumbsUp, tone: 'var(--green)' },
  { key: 'debilidades', label: 'Debilidades', icon: ThumbsDown, tone: 'var(--red)' },
  { key: 'oportunidades', label: 'Oportunidades', icon: Sparkles, tone: 'var(--cyan)' },
  { key: 'amenazas', label: 'Amenazas', icon: ShieldAlert, tone: 'var(--amber)' },
];

export default function DofaSection() {
  return (
    <section>
      <SectionHeader
        icon={LayoutGrid}
        title="Análisis del entorno · Matriz DOFA"
        subtitle="Fortalezas, debilidades, oportunidades y amenazas frente a la adopción de IA."
      />

      <div className={styles.matrix}>
        {QUADS.map((q) => {
          const Icon = q.icon;
          return (
            <Card key={q.key} icon={Icon} title={q.label} accent={q.tone}>
              <div className={styles.quad}>
                {DOFA[q.key].map((it) => (
                  <div key={it.id} className={styles.itemRow}>
                    <Badge tone={q.tone}>{it.id}</Badge>
                    <span className={styles.itemText}>{it.texto}</span>
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>

      <Card icon={Zap} title="Estrategias clave" accent="var(--green)">
        <div className={styles.estrategias}>
          {DOFA.estrategias.map((e) => (
            <div key={e.cruce} className={styles.estRow}>
              <Badge tone="var(--green)">{e.cruce}</Badge>
              <span className={styles.estText}>{e.texto}</span>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}
