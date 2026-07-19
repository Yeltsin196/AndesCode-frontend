import { Route, Sparkles, ListChecks } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import SectionHeader from '../ui/SectionHeader';
import { PLANES } from '../../lib/plan';
import styles from './PlanesSection.module.css';

interface PlanesSectionProps {
  planId: string;
  onSelectPlan: (id: string) => void;
}

export default function PlanesSection({ planId, onSelectPlan }: PlanesSectionProps) {
  const plan = PLANES[planId];

  return (
    <section>
      <SectionHeader
        icon={Route}
        title="Planes de actuación"
        subtitle="Cuatro planes, uno por perspectiva del CMI, con pasos concretos e indicadores."
      />

      <div className={styles.tabs}>
        {Object.values(PLANES).map((p) => (
          <button
            key={p.id}
            type="button"
            className={`${styles.tab} ${p.id === planId ? styles.active : ''}`}
            onClick={() => onSelectPlan(p.id)}
          >
            Plan {p.id} · {p.titulo}
          </button>
        ))}
      </div>

      <Card>
        <p className={styles.periodo}>{plan.periodo}</p>
        <p className={styles.objetivo}>{plan.objetivo}</p>

        <div className={styles.steps}>
          {plan.pasos.map((paso, i) => (
            <div key={i} className={`${styles.step} ${paso.destacado ? styles.destacado : ''}`}>
              <span className={styles.stepNum}>{i + 1}</span>
              <div>
                <div className={styles.stepText}>{paso.texto}</div>
                {(paso.nota || paso.detalle) && (
                  <div className={styles.stepNote}>
                    <Sparkles size={12} strokeWidth={2} />
                    {paso.nota || paso.detalle}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card icon={ListChecks} title="Indicadores" accent="var(--amber)">
        <div className={styles.indRow}>
          {plan.indicadores.map((i) => (
            <Badge key={i.nombre} tone="var(--amber)">
              {i.nombre}: {i.meta}
            </Badge>
          ))}
        </div>
      </Card>
    </section>
  );
}
