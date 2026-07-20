import { SquareTerminal, ChevronDown, ChevronUp } from 'lucide-react';

interface HeaderProps {
  termOpen: boolean;
  onToggleTerm: () => void;
}

export default function Header({ termOpen, onToggleTerm }: HeaderProps) {
  return (
    <header className="flex items-center justify-between gap-4 px-[22px] py-[14px] border-b border-glass-border bg-glass-soft flex-none max-[760px]:px-[14px] max-[760px]:py-[10px] max-[760px]:gap-[10px]">
      <div className="flex items-center gap-[10px] max-[760px]:min-w-0">
        <img className="h-6 w-auto flex-none" src="/andescode-isotipo.png" alt="" />
        <span className="font-display font-bold text-[18px] tracking-[3px] text-[#f2fff7] [text-shadow:0_0_18px_rgba(57,255,126,0.3)] max-[760px]:text-[15px] max-[760px]:tracking-[2px]">
          ANDESCODE
        </span>
        <span className="font-mono text-xs text-text-dim max-[760px]:hidden">Plan Estratégico 2026–2027</span>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          className={`inline-flex items-center gap-2 px-[14px] py-2 rounded-sm border border-glass-border bg-[rgba(57,255,126,0.07)] text-text font-mono text-[12.5px] cursor-pointer transition-[background,border-color] duration-150 hover:bg-[rgba(57,255,126,0.14)] hover:border-[rgba(57,255,126,0.45)] max-[760px]:px-[11px] max-[760px]:py-[7px] max-[760px]:text-xs max-[760px]:flex-none ${
            termOpen ? 'text-green border-[rgba(57,255,126,0.45)]' : ''
          }`}
          onClick={onToggleTerm}
          aria-label="Terminal de demos en vivo"
        >
          <SquareTerminal size={15} strokeWidth={2} />
          <span>
            Terminal<span className="max-[760px]:hidden"> · demos en vivo</span>
          </span>
          {termOpen ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
        </button>
      </div>
    </header>
  );
}
