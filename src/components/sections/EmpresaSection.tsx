import { Building2, Compass, Eye, Network, User } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import SectionHeader from '../ui/SectionHeader';
import { EMPRESA, type OrganigramaNodo } from '../../lib/plan';
import styles from './EmpresaSection.module.css';

interface TreeNodeProps {
  node: OrganigramaNodo;
  byParent: Record<string, OrganigramaNodo[]>;
}

function TreeNode({ node, byParent }: TreeNodeProps) {
  const children = byParent[node.id] || [];
  return (
    <div className={styles.node}>
      <span className={styles.nodeTitle}>
        <User size={13} strokeWidth={2} />
        {node.title}
      </span>
      {node.note && <span className={styles.nodeNote}>{node.note}</span>}
      {node.roles && (
        <span className={styles.roles}>
          {node.roles.map((r) => (
            <Badge key={r} tone="var(--cyan)">
              {r}
            </Badge>
          ))}
        </span>
      )}
      {children.length > 0 && (
        <ul className={styles.list}>
          {children.map((c) => (
            <li key={c.id} className={styles.item}>
              <TreeNode node={c} byParent={byParent} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function EmpresaSection() {
  const byParent: Record<string, OrganigramaNodo[]> = {};
  EMPRESA.organigrama.forEach((n) => {
    if (n.parentId) (byParent[n.parentId] ??= []).push(n);
  });
  const root = EMPRESA.organigrama.find((n) => n.parentId === null)!;

  return (
    <section>
      <SectionHeader
        icon={Building2}
        title="Identificación de la empresa"
        subtitle="Misión, visión, políticas y estructura organizacional de NexaWorks INC."
      />

      <Card className={styles.identCard}>
        <div className={styles.identRow}>
          <span className={styles.identName}>{EMPRESA.nombre}</span>
          <span className={styles.identMeta}>
            Fundada en {EMPRESA.fundacion.anio} · {EMPRESA.fundacion.sede}
          </span>
          <Badge tone="var(--green)">{EMPRESA.concepto}</Badge>
        </div>
        <p className={styles.desc}>{EMPRESA.descripcion}</p>
      </Card>

      <div className={styles.grid}>
        <Card icon={Compass} title="Misión" accent="var(--green)">
          <p className={styles.body}>{EMPRESA.mision}</p>
        </Card>
        <Card icon={Eye} title="Visión" accent="var(--cyan)">
          <p className={styles.body}>{EMPRESA.vision}</p>
        </Card>
        <Card title="Políticas">
          <span className={styles.label}>7 pilares</span>
          <div className={styles.badgeRow}>
            {EMPRESA.politicas.map((p) => (
              <Badge key={p} tone="var(--amber)">
                {p}
              </Badge>
            ))}
          </div>
        </Card>
      </div>

      <Card icon={Network} title="Organigrama (simplificado)" className={styles.treeCard}>
        <div className={styles.tree}>
          <div className={styles.rootNode}>
            <TreeNode node={root} byParent={byParent} />
          </div>
        </div>
      </Card>
    </section>
  );
}
