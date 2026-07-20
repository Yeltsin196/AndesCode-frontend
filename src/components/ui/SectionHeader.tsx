import type { CSSProperties, ComponentType } from 'react';

interface IconProps {
  size?: number | string;
  strokeWidth?: number | string;
}

interface SectionHeaderProps {
  icon?: ComponentType<IconProps>;
  title: string;
  subtitle?: string;
  accent?: string;
}

export default function SectionHeader({ icon: Icon, title, subtitle, accent }: SectionHeaderProps) {
  return (
    <div className="flex items-start gap-[14px] mb-[26px]" style={accent ? ({ '--accent': accent } as CSSProperties) : undefined}>
      {Icon && (
        <span className="icon-ring relative inline-flex items-center justify-center w-[46px] h-[46px] rounded-md bg-[rgba(57,255,126,0.1)] border border-glass-border text-[color:var(--accent,var(--color-green))] shrink-0">
          <Icon size={22} strokeWidth={2} />
        </span>
      )}
      <div>
        <h2 className="font-display font-bold text-[clamp(22px,2.4vw,30px)] text-[#f2fff7] tracking-[0.2px]">
          {title}
        </h2>
        <div className="w-[46px] h-[3px] rounded-[3px] mt-1.5 mb-2 [background:linear-gradient(90deg,var(--accent,var(--color-green)),transparent)] origin-left animate-underline-grow" />
        {subtitle && <p className="text-text-dim text-sm max-w-[60ch]">{subtitle}</p>}
      </div>
    </div>
  );
}
