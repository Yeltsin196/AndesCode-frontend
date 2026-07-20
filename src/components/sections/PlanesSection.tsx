import { useState, type CSSProperties } from 'react';
import {
  Route, Sparkles, Target, Quote, Cog, GraduationCap, Users, Coins,
  Crown, Code2, ShieldCheck, Server, TrendingUp, ClipboardList, Headset,
  Key, Clock, FileText, Award, Presentation, Bot, User,
  type LucideIcon,
} from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import SectionHeader from '../ui/SectionHeader';
import MetricBar from '../ui/MetricBar';
import { PLANES } from '../../lib/plan';

type SubTab = 'resumen' | 'ejecucion' | 'equipo' | 'indicadores';

const SUBTABS: { id: SubTab; label: string }[] = [
  { id: 'resumen', label: 'Resumen' },
  { id: 'ejecucion', label: 'Ejecución' },
  { id: 'equipo', label: 'Equipo y recursos' },
  { id: 'indicadores', label: 'Indicadores' },
];

// Mismo ícono/tono que ya usa CmiSection para cada perspectiva — consistencia visual entre secciones.
const PLAN_VISUAL: Record<string, { icon: LucideIcon; tone: string }> = {
  '1': { icon: Cog, tone: 'var(--color-green)' },
  '2': { icon: GraduationCap, tone: 'var(--color-green-dim)' },
  '3': { icon: Users, tone: 'var(--color-cyan)' },
  '4': { icon: Coins, tone: 'var(--color-amber)' },
};

const ROLE_ICONS: [RegExp, LucideIcon][] = [
  [/CTO|CEO|Executive|Chief/i, Crown],
  [/QA|Desarrollo|Frontend|Backend|Android|iOS|XR/i, Code2],
  [/Security/i, ShieldCheck],
  [/Infraestructura/i, Server],
  [/Sales|Commercial/i, TrendingUp],
  [/Personal Development|Recruitment/i, GraduationCap],
  [/Project Manager|Business Analyst|Operation/i, ClipboardList],
  [/Service Desk/i, Headset],
  [/personal/i, Users],
];
function roleIcon(role: string): LucideIcon {
  const hit = ROLE_ICONS.find(([re]) => re.test(role));
  return hit ? hit[1] : User;
}

const RESOURCE_ICONS: [RegExp, LucideIcon][] = [
  [/Licencia/i, Key],
  [/Hora/i, Clock],
  [/Documentaci|due diligence/i, FileText],
  [/Certificado|encuesta/i, Award],
  [/Plataforma|sala|multimedia|videoconferencia|Expositor/i, Presentation],
  [/Project(s)? de claude/i, Bot],
  [/cómputo|repositorio|infraestructura/i, Server],
];
function resourceIcon(text: string): LucideIcon {
  const hit = RESOURCE_ICONS.find(([re]) => re.test(text));
  return hit ? hit[1] : FileText;
}

interface PlanesSectionProps {
  planId: string;
  onSelectPlan: (id: string) => void;
}

export default function PlanesSection({ planId, onSelectPlan }: PlanesSectionProps) {
  const plan = PLANES[planId];
  const [subTab, setSubTab] = useState<SubTab>('resumen');
  const visual = PLAN_VISUAL[plan.id];

  return (
    <section>
      <SectionHeader
        icon={Route}
        title="Planes de actuación"
        subtitle="Cuatro planes, uno por perspectiva del CMI, con pasos concretos e indicadores."
      />

      <div className="flex gap-2 mb-5 flex-wrap">
        {Object.values(PLANES).map((p) => (
          <button
            key={p.id}
            type="button"
            className={`px-4 py-2 rounded-full border font-mono text-[12.5px] cursor-pointer transition-[background,color,border-color] duration-150 ${
              p.id === planId
                ? 'bg-[rgba(57,255,126,0.14)] border-[rgba(57,255,126,0.45)] text-green'
                : 'border-glass-border bg-glass-soft text-text-dim hover:text-text'
            }`}
            onClick={() => onSelectPlan(p.id)}
          >
            Plan {p.id} · {p.titulo}
          </button>
        ))}
      </div>

      <Card stagger={0}>
        <p className="font-mono text-xs text-text-dim mb-4">
          Línea Estratégica: {plan.lineaEstrategica} · {plan.periodo}
        </p>

        <div className="flex gap-1 mb-5 border-b border-glass-border flex-wrap">
          {SUBTABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`px-3.5 py-[9px] bg-transparent border-0 border-b-2 -mb-px font-mono text-[12.5px] cursor-pointer transition-[color,border-color] duration-150 ${
                subTab === t.id
                  ? 'text-green border-green'
                  : 'border-transparent text-text-dim hover:text-text'
              }`}
              onClick={() => setSubTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div key={`${planId}-${subTab}`} className="animate-subtab-fade">
          {subTab === 'resumen' && (
            <>
              <div className="flex items-start gap-[14px] mb-[18px]">
                <span
                  className="flex items-center justify-center w-11 h-11 rounded-md bg-[color-mix(in_srgb,var(--accent,var(--color-green))_14%,transparent)] border border-[color-mix(in_srgb,var(--accent,var(--color-green))_45%,transparent)] text-[color:var(--accent,var(--color-green))] flex-none"
                  style={{ '--accent': visual.tone } as CSSProperties}
                >
                  <visual.icon size={20} strokeWidth={2} />
                </span>
                <div>
                  <Badge tone={visual.tone}>{plan.lineaEstrategica}</Badge>
                  <p className="mt-2 text-[12.5px] text-text-dim font-mono">
                    Fecha de actuación: desde enero 2027 hasta diciembre 2027.
                  </p>
                </div>
              </div>

              <div className="relative flex gap-[10px] items-start pt-4 pr-[18px] pb-4 pl-5 mb-[18px] border-l-[3px] border-green bg-[rgba(57,255,126,0.05)] rounded-tr-sm rounded-br-sm">
                <Quote size={16} strokeWidth={2} className="flex-none text-green opacity-70 mt-0.5" />
                <p className="text-[15px] font-semibold text-text leading-[1.55]">{plan.enunciado}</p>
              </div>

              <div className="flex gap-3 items-start py-[14px] px-4 rounded-sm border border-glass-border bg-glass-soft">
                <span className="flex items-center justify-center w-[30px] h-[30px] rounded-full bg-[rgba(108,229,255,0.14)] text-cyan flex-none">
                  <Target size={15} strokeWidth={2} />
                </span>
                <div>
                  <p className="font-mono text-[11px] tracking-[1.5px] uppercase text-text-dim mb-1">Objetivo del plan</p>
                  <p className="text-sm text-text-dim leading-[1.55]">{plan.objetivo}</p>
                </div>
              </div>
            </>
          )}

          {subTab === 'ejecucion' && (
            <div className="relative flex flex-col gap-3.5 before:content-[''] before:absolute before:left-[26px] before:top-3 before:bottom-3 before:w-[2px] before:[background:linear-gradient(180deg,rgba(57,255,126,0.55),rgba(57,255,126,0.05))]">
              {plan.pasos.map((paso, i) => (
                <div
                  key={i}
                  className={`relative flex gap-3 py-3 px-3.5 rounded-sm border animate-step-in [animation-delay:calc(var(--i,0)*80ms)] ${
                    paso.destacado
                      ? 'border-[rgba(255,209,102,0.55)] bg-[rgba(255,209,102,0.08)]'
                      : 'border-glass-border bg-glass-soft'
                  }`}
                  style={{ '--i': i } as CSSProperties}
                >
                  <span
                    className={`relative z-[1] flex-none w-6 h-6 rounded-full flex items-center justify-center font-mono text-xs font-bold ${
                      paso.destacado
                        ? 'bg-[rgba(255,209,102,0.2)] text-amber animate-step-pulse'
                        : 'bg-[rgba(57,255,126,0.12)] text-green'
                    }`}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <div className="text-[13.5px] text-text leading-[1.5]">{paso.texto}</div>
                    {(paso.nota || paso.detalle) && (
                      <div className="flex items-center gap-1.5 mt-1.5 text-xs text-amber italic">
                        <Sparkles size={12} strokeWidth={2} />
                        {paso.nota || paso.detalle}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {subTab === 'equipo' && (
            <div className="grid grid-cols-2 gap-[22px] max-[700px]:grid-cols-1">
              <div>
                <p className="font-mono text-[11px] tracking-[1.5px] uppercase text-text-dim mb-1">Equipo responsable</p>
                <div className="flex flex-wrap gap-[10px]">
                  {plan.equipoResponsable.map((rol, i) => {
                    const Icon = roleIcon(rol);
                    return (
                      <div
                        key={rol}
                        className="flex items-center gap-2 pt-1.5 pr-3 pb-1.5 pl-1.5 rounded-full border border-glass-border bg-glass-soft text-[12.5px] text-text animate-chip-in [animation-delay:calc(var(--i,0)*60ms)] transition-[border-color,transform] duration-150 hover:border-[rgba(108,229,255,0.5)] hover:-translate-y-0.5"
                        style={{ '--i': i } as CSSProperties}
                      >
                        <span className="flex items-center justify-center w-[26px] h-[26px] rounded-full bg-[rgba(108,229,255,0.14)] text-cyan flex-none">
                          <Icon size={13} strokeWidth={2} />
                        </span>
                        {rol}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-[1.5px] uppercase text-text-dim mb-1">Recursos necesarios</p>
                <div className="flex flex-col gap-[10px]">
                  {plan.recursos.map((r, i) => {
                    const Icon = resourceIcon(r);
                    return (
                      <div
                        key={r}
                        className="flex items-start gap-3 py-2.5 px-3 rounded-sm border border-glass-border bg-glass-soft animate-chip-in [animation-delay:calc(var(--i,0)*60ms)]"
                        style={{ '--i': i } as CSSProperties}
                      >
                        <span className="flex items-center justify-center w-[30px] h-[30px] rounded-sm bg-[rgba(255,209,102,0.12)] text-amber flex-none mt-px">
                          <Icon size={14} strokeWidth={2} />
                        </span>
                        <span className="text-[13.5px] leading-[1.5] text-text">{r}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {subTab === 'indicadores' && (
            <>
              <p className="text-xs text-text-dim mb-4 italic">
                Metas del plan (el período de ejecución aún no comienza) — barras ilustrativas del umbral, no resultados medidos.
              </p>
              <div className="flex flex-col gap-5">
                {plan.indicadores.map((ind, i) => (
                  <MetricBar key={ind.nombre} nombre={ind.nombre} meta={ind.meta} index={i} />
                ))}
              </div>
            </>
          )}
        </div>
      </Card>
    </section>
  );
}
