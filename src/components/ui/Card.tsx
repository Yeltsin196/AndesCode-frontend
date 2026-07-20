import type { ReactNode, CSSProperties, ComponentType } from 'react';

interface IconProps {
  size?: number | string;
  strokeWidth?: number | string;
}

interface CardProps {
  icon?: ComponentType<IconProps>;
  title?: ReactNode;
  accent?: string;
  interactive?: boolean;
  className?: string;
  stagger?: number;
  children?: ReactNode;
}

const CARD_CLASS =
  'relative flex flex-col h-full box-border rounded-lg border border-glass-border ' +
  'glass-card transition-[border-color,transform,box-shadow] duration-[250ms] ' +
  'animate-card-enter [animation-delay:calc(var(--stagger,0)*70ms)] p-[20px_22px]';

export default function Card({ icon: Icon, title, accent, interactive, className = '', stagger, children }: CardProps) {
  const style: CSSProperties = {};
  if (accent) style['--accent' as keyof CSSProperties] = accent as never;
  if (stagger !== undefined) style['--stagger' as keyof CSSProperties] = stagger as never;

  return (
    <div
      className={`${CARD_CLASS} ${interactive ? 'glass-card-interactive hover:-translate-y-[5px]' : ''} ${className}`}
      style={style}
    >
      {(Icon || title) && (
        <div className="flex items-center gap-[10px] mb-3">
          {Icon && (
            <span className="inline-flex items-center justify-center w-[34px] h-[34px] rounded-sm bg-[rgba(57,255,126,0.1)] text-[color:var(--accent,var(--color-green))] shrink-0">
              <Icon size={18} strokeWidth={2} />
            </span>
          )}
          {title && (
            <h3 className="font-display font-bold text-[15px] tracking-[0.3px] text-[#eafff2]">{title}</h3>
          )}
        </div>
      )}
      {children}
    </div>
  );
}
