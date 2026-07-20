import type { CSSProperties } from 'react';
import { SECTIONS } from './sections';

const SIDEBAR_CLASS =
  'flex flex-col gap-1 py-[18px] px-3 w-[232px] flex-none border-r border-glass-border bg-glass-soft ' +
  'max-[760px]:w-full max-[760px]:flex-row max-[760px]:gap-[6px] max-[760px]:overflow-x-auto ' +
  'max-[760px]:[overscroll-behavior-x:contain] max-[760px]:[scroll-snap-type:x_proximity] ' +
  'max-[760px]:[scrollbar-width:none] max-[760px]:border-r-0 max-[760px]:border-b max-[760px]:border-glass-border ' +
  'max-[760px]:py-2 max-[760px]:px-[14px] ' +
  'max-[760px]:[mask-image:linear-gradient(90deg,transparent,#000_14px,#000_calc(100%-14px),transparent)] ' +
  'max-[760px]:[-webkit-mask-image:linear-gradient(90deg,transparent,#000_14px,#000_calc(100%-14px),transparent)] ' +
  'max-[760px]:[&::-webkit-scrollbar]:hidden';

interface SidebarProps {
  active: string;
  onSelect: (id: string) => void;
}

export default function Sidebar({ active, onSelect }: SidebarProps) {
  return (
    <nav className={SIDEBAR_CLASS}>
      {SECTIONS.map((s) => {
        const Icon = s.icon;
        const isActive = s.id === active;
        return (
          <button
            key={s.id}
            type="button"
            className={`flex items-center gap-3 px-3 py-[11px] rounded-sm border border-transparent bg-transparent text-text-dim font-mono text-[13.5px] cursor-pointer text-left transition-[background,color,border-color] duration-150 hover:bg-[rgba(255,255,255,0.04)] hover:text-text max-[760px]:flex-none max-[760px]:[scroll-snap-align:start] max-[760px]:px-3 max-[760px]:py-2 max-[760px]:gap-2 max-[760px]:text-[13px] ${
              isActive
                ? 'bg-[rgba(57,255,126,0.1)] border-glass-border text-[#eafff2] max-[760px]:border-[color-mix(in_srgb,var(--accent,var(--color-green))_55%,transparent)]'
                : ''
            }`}
            style={{ '--accent': s.accent } as CSSProperties}
            onClick={() => onSelect(s.id)}
            aria-current={isActive}
          >
            <Icon size={17} strokeWidth={2} />
            <span>{s.label}</span>
            <span
              className={`w-[7px] h-[7px] rounded-full ml-auto shadow-[0_0_8px_var(--accent,var(--color-green))] transition-opacity duration-200 ease-in-out [background:var(--accent,var(--color-green))] max-[760px]:hidden ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
