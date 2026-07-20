import type { ComponentType, MouseEventHandler, ReactNode } from 'react';

interface IconProps {
  size?: number | string;
  strokeWidth?: number | string;
}

interface ButtonProps {
  icon?: ComponentType<IconProps>;
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  children?: ReactNode;
}

const BTN_CLASS =
  'inline-flex items-center gap-[7px] px-[14px] py-2 rounded-sm border border-glass-border ' +
  'bg-[rgba(57,255,126,0.08)] text-text font-mono text-[12.5px] cursor-pointer ' +
  'transition-[background,border-color] duration-150 ' +
  'hover:bg-[rgba(57,255,126,0.16)] hover:border-[rgba(57,255,126,0.4)] ' +
  'disabled:opacity-50 disabled:cursor-default';

export default function Button({ icon: Icon, disabled, onClick, children }: ButtonProps) {
  return (
    <button type="button" className={BTN_CLASS} disabled={disabled} onClick={onClick}>
      {Icon && <Icon size={13} strokeWidth={2} />}
      {children}
    </button>
  );
}
