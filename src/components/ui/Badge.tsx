import type { ReactNode, CSSProperties } from 'react';

interface BadgeProps {
  tone?: string;
  children?: ReactNode;
}

const BADGE_CLASS =
  'inline-flex items-center gap-[6px] px-[9px] py-[3px] rounded-full text-[11.5px] font-bold ' +
  'tracking-[0.4px] font-mono ' +
  'bg-[color-mix(in_srgb,var(--tone,var(--color-green))_16%,transparent)] ' +
  'border border-[color-mix(in_srgb,var(--tone,var(--color-green))_45%,transparent)] ' +
  'text-[color:var(--tone,var(--color-green))]';

export default function Badge({ tone, children }: BadgeProps) {
  return (
    <span className={BADGE_CLASS} style={tone ? ({ '--tone': tone } as CSSProperties) : undefined}>
      {children}
    </span>
  );
}
