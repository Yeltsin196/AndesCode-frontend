import { useGLTF } from '@react-three/drei';

export interface AvatarTheme {
  cardBg: string;
  cardBorder: string;
  cardShadow: string;
  xBg: string;
  xText: string;
  arrow: string;
}

export interface AvatarConfig {
  name: string;
  model: string;
  theme: AvatarTheme;
}

const danielTheme: AvatarTheme = {
  cardBg:     'bg-cyan/20',
  cardBorder: 'border-cyan/30',
  cardShadow: 'shadow-[0_8px_32px_rgba(108,229,255,0.28)]',
  xBg:        'bg-cyan',
  xText:      'text-bg',
  arrow:      'text-cyan',
};

const franklynTheme: AvatarTheme = {
  cardBg:     'bg-red/20',
  cardBorder: 'border-red/30',
  cardShadow: 'shadow-[0_8px_32px_rgba(255,107,107,0.28)]',
  xBg:        'bg-red',
  xText:      'text-white',
  arrow:      'text-red',
};

const yeltsinTheme: AvatarTheme = {
  cardBg:     'bg-amber/20',
  cardBorder: 'border-amber/30',
  cardShadow: 'shadow-[0_8px_32px_rgba(255,209,102,0.28)]',
  xBg:        'bg-amber',
  xText:      'text-bg',
  arrow:      'text-amber',
};

export const SECTION_AVATARS: Record<string, AvatarConfig | null> = {
  integrantes: null,
  empresa:   { name: 'Daniel',   model: '/models/daniel/daniel-expo.glb',     theme: danielTheme },
  dofa:      { name: 'Daniel',   model: '/models/daniel/daniel-expo.glb',     theme: danielTheme },
  cmi:       { name: 'Franklyn', model: '/models/franklyn/franklyn-expo.glb', theme: franklynTheme },
  mapa:      { name: 'Franklyn', model: '/models/franklyn/franklyn-expo.glb', theme: franklynTheme },
  planes:    { name: 'Yeltsin',  model: '/models/yeltsin/yeltsin-expo.glb',   theme: yeltsinTheme },
  participa: { name: 'Yeltsin',  model: '/models/yeltsin/yeltsin-expo.glb',   theme: yeltsinTheme },
  auditoria: { name: 'Yeltsin',  model: '/models/yeltsin/yeltsin-expo.glb',   theme: yeltsinTheme },
};

useGLTF.preload('/models/daniel/daniel-expo.glb');
useGLTF.preload('/models/franklyn/franklyn-expo.glb');
useGLTF.preload('/models/yeltsin/yeltsin-expo.glb');
