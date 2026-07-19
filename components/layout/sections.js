import { Building2, LayoutGrid, Target, Map, Route, Vote } from 'lucide-react';

export const SECTIONS = [
  { id: 'empresa', label: 'Empresa', icon: Building2, accent: 'var(--green)' },
  { id: 'dofa', label: 'DOFA', icon: LayoutGrid, accent: 'var(--cyan)' },
  { id: 'cmi', label: 'CMI', icon: Target, accent: 'var(--amber)' },
  { id: 'mapa', label: 'Mapa estratégico', icon: Map, accent: 'var(--green)' },
  { id: 'planes', label: 'Planes de acción', icon: Route, accent: 'var(--cyan)' },
  { id: 'participa', label: 'Participación', icon: Vote, accent: 'var(--amber)' },
];
