import { Building2, Compass, Eye, Network, User } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import SectionHeader from '../ui/SectionHeader';
import { EMPRESA, type OrganigramaNodo } from '../../lib/plan';

interface TreeNodeProps {
  node: OrganigramaNodo;
  byParent: Record<string, OrganigramaNodo[]>;
}

function TreeNode({ node, byParent }: TreeNodeProps) {
  const children = byParent[node.id] || [];
  return (
    <div className="inline-flex flex-col gap-[5px] px-3 py-2 rounded-sm bg-[rgba(57,255,126,0.06)] border border-glass-border">
      <span className="flex items-center gap-[7px] text-[13px] font-bold text-[#eafff2]">
        <User size={13} strokeWidth={2} />
        {node.title}
      </span>
      {node.note && <span className="text-[11.5px] text-text-dim">{node.note}</span>}
      {node.roles && (
        <span className="flex flex-wrap gap-[5px] mt-0.5">
          {node.roles.map((r) => (
            <Badge key={r} tone="var(--color-cyan)">
              {r}
            </Badge>
          ))}
        </span>
      )}
      {children.length > 0 && (
        <ul className="list-none ml-[22px] pt-[10px] pl-[22px] border-l border-dashed border-glass-border">
          {children.map((c) => (
            <li key={c.id} className="relative py-[7px] before:content-[''] before:absolute before:-left-[22px] before:top-[22px] before:w-[22px] before:h-0 before:border-t before:border-dashed before:border-glass-border">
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
        subtitle="Misión, visión, políticas y estructura organizacional de AndesCode INC."
      />

      <Card className="mb-[22px]" stagger={0}>
        <div className="flex flex-wrap gap-x-6 gap-y-[10px] items-center mb-[10px]">
          <span className="font-display font-bold text-[22px] text-[#f2fff7]">{EMPRESA.nombre}</span>
          <span className="text-[12.5px] text-text-dim font-mono">
            Fundada en {EMPRESA.fundacion.anio} · {EMPRESA.fundacion.sede}
          </span>
          <Badge tone="var(--color-green)">{EMPRESA.concepto}</Badge>
        </div>
        <p className="text-text text-sm leading-[1.55]">{EMPRESA.descripcion}</p>
      </Card>

      <div className="grid [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))] gap-[18px] mb-[22px]">
        <Card icon={Compass} title="Misión" accent="var(--color-green)" interactive stagger={1}>
          <p className="text-text text-sm leading-[1.6]">{EMPRESA.mision}</p>
        </Card>
        <Card icon={Eye} title="Visión" accent="var(--color-cyan)" interactive stagger={2}>
          <p className="text-text text-sm leading-[1.6]">{EMPRESA.vision}</p>
        </Card>
        <Card title="Políticas" interactive stagger={3}>
          <span className="block font-mono text-[11px] tracking-[1.5px] text-amber uppercase mb-[6px]">
            7 pilares
          </span>
          <div className="flex flex-wrap gap-2">
            {EMPRESA.politicas.map((p) => (
              <Badge key={p} tone="var(--color-amber)">
                {p}
              </Badge>
            ))}
          </div>
        </Card>
      </div>

      <Card icon={Network} title="Organigrama (simplificado)" className="mt-1.5" stagger={4}>
        <div className="px-1 pt-2 pb-1 overflow-x-auto">
          <div className="flex justify-center mb-1">
            <TreeNode node={root} byParent={byParent} />
          </div>
        </div>
      </Card>
    </section>
  );
}
