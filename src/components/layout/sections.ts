import { Users, Building2, LayoutGrid, Target, Map, Route, Vote, ShieldCheck, type LucideIcon } from 'lucide-react';

export interface SectionDef {
  id: string;
  label: string;
  icon: LucideIcon;
  accent: string;
}

export const SECTIONS: SectionDef[] = [
  { id: 'integrantes', label: 'Integrantes', icon: Users, accent: 'var(--color-text)' },
  { id: 'empresa', label: 'Empresa', icon: Building2, accent: 'var(--color-green)' },
  { id: 'dofa', label: 'DOFA', icon: LayoutGrid, accent: 'var(--color-cyan)' },
  { id: 'cmi', label: 'CMI', icon: Target, accent: 'var(--color-amber)' },
  { id: 'mapa', label: 'Mapa estratégico', icon: Map, accent: 'var(--color-green)' },
  { id: 'planes', label: 'Planes de acción', icon: Route, accent: 'var(--color-cyan)' },
  { id: 'auditoria', label: 'Auditoría de repo', icon: ShieldCheck, accent: 'var(--color-red)' },
  { id: 'participa', label: 'Participación', icon: Vote, accent: 'var(--color-amber)' },
];
