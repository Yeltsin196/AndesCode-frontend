import { useEffect, useRef, useState, useCallback, type KeyboardEvent } from 'react';
import Line from './Line';

const BANNER = `
   █████╗ ███╗   ██╗██████╗ ███████╗███████╗ ██████╗ ██████╗ ██████╗ ███████╗
  ██╔══██╗████╗  ██║██╔══██╗██╔════╝██╔════╝██╔════╝██╔═══██╗██╔══██╗██╔════╝
  ███████║██╔██╗ ██║██║  ██║█████╗  ███████╗██║     ██║   ██║██║  ██║█████╗
  ██╔══██║██║╚██╗██║██║  ██║██╔══╝  ╚════██║██║     ██║   ██║██║  ██║██╔══╝
  ██║  ██║██║ ╚████║██████╔╝███████╗███████║╚██████╗╚██████╔╝██████╔╝███████╗
  ╚═╝  ╚═╝╚═╝  ╚═══╝╚═════╝ ╚══════╝╚══════╝ ╚═════╝ ╚═════╝ ╚═════╝ ╚══════╝

  PLAN ESTRATÉGICO 2027 · Automatización inteligente con Claude (Anthropic)
  UNET · Maestría en Informática · Procesos Estratégicos y de Información
  Daniel Cárdenas · Franklyn Barrera · Yeltsin Ramírez

  Escribe  help  para ver los comandos. El resto del plan vive en el
  dashboard — usa la barra lateral o los comandos de navegación de abajo.`;

// El banner ASCII de arriba no cabe en pantallas angostas (se rompe en
// bloques ilegibles con word-break). En mobile se muestra este resumen
// compacto en su lugar — ver el toggle max-[600px]: más abajo, en el JSX
// del banner.
const BANNER_HELP = 'Escribe help para ver los comandos. El resto del plan vive en el dashboard — usa la barra de secciones o los comandos de navegación de abajo.';

const HELP = `
NAVEGACIÓN (abre el panel correspondiente del dashboard)
  claude explain --empresa        Identificación, misión, visión, organigrama
  claude analyze --dofa           Matriz DOFA y estrategias
  claude show --cmi               Prioridades por perspectiva + indicadores
  claude show --mapa              Mapa estratégico (causa → efecto)
  claude run plan-1 .. plan-4     Planes de actuación

  clear                           Limpia la pantalla
  retirada                        Cierra la presentación`;

let idc = 0;
const uid = () => ++idc;

interface TerminalLine {
  id: number;
  text: string;
  cls: string;
  instant: boolean;
}

interface TerminalPanelProps {
  open: boolean;
  onClose: () => void;
  onGoSection: (id: string) => void;
  onSelectPlan: (id: string) => void;
  onRetirada: () => void;
}

export default function TerminalPanel({
  open,
  onClose,
  onGoSection,
  onSelectPlan,
  onRetirada,
}: TerminalPanelProps) {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ block: 'end' });
  }, [lines, open]);
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const print = useCallback((text: string, cls = '', instant = false) => {
    setLines((l) => [...l, { id: uid(), text, cls, instant }]);
  }, []);

  function run(raw: string) {
    const cmd = raw.trim();
    if (!cmd) return;
    print(`andescode@unet:~$ ${cmd}`, 'cmd', true);
    setHistory((h) => [cmd, ...h]);
    setHIdx(-1);

    const low = cmd.toLowerCase();

    if (low === 'help' || low === 'ayuda' || low === '?') return print(HELP, 'info', true);
    if (low === 'clear' || low === 'cls') { setLines([]); return; }
    if (low === 'retirada') { onClose(); onRetirada(); return; }

    if (low.includes('explain') && low.includes('empresa')) {
      onGoSection('empresa');
      return print('  → panel Empresa abierto en el dashboard.', 'info', true);
    }
    if (low.includes('analyze') && low.includes('dofa')) {
      onGoSection('dofa');
      return print('  → panel DOFA abierto en el dashboard.', 'info', true);
    }
    if (low.includes('show') && low.includes('cmi')) {
      onGoSection('cmi');
      return print('  → panel CMI abierto en el dashboard.', 'info', true);
    }
    if (low.includes('show') && low.includes('mapa')) {
      onGoSection('mapa');
      return print('  → mapa estratégico abierto en el dashboard.', 'info', true);
    }
    const plan = low.match(/run\s+plan-?([1-4])/);
    if (plan) {
      onSelectPlan(plan[1]);
      return print(`  → Plan ${plan[1]} abierto en el dashboard.`, 'info', true);
    }

    print(`  comando no reconocido: ${cmd}   (escribe help)`, 'err', true);
  }

  function onKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      const v = input;
      setInput('');
      run(v);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const i = Math.min(hIdx + 1, history.length - 1);
      if (history[i]) { setHIdx(i); setInput(history[i]); }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const i = hIdx - 1;
      setHIdx(i);
      setInput(i >= 0 ? history[i] : '');
    }
  }

  return (
    <div
      className={`fixed left-0 right-0 bottom-0 h-[min(50vh,560px)] z-40 flex flex-col max-[760px]:hidden [background:radial-gradient(ellipse_at_center,#0a1410_0%,#05080a_85%)] border-t border-[#133525] shadow-[0_-20px_60px_rgba(0,0,0,0.5)] transition-transform duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] after:content-[''] after:absolute after:inset-0 after:pointer-events-none after:[background:repeating-linear-gradient(0deg,rgba(0,0,0,0.16)_0_1px,transparent_1px_3px)] after:[mix-blend-mode:multiply] ${
        open ? 'translate-y-0' : 'translate-y-full'
      }`}
      aria-hidden={!open}
    >
      <div className="flex items-center gap-2 px-[14px] py-[9px] bg-[#0d1614] border-b border-[#133525] flex-none">
        <button
          type="button"
          className="inline-block w-[11px] h-[11px] rounded-full border-0 p-0 bg-[#ff5f57] cursor-pointer transition-[filter,box-shadow] duration-150 hover:brightness-125 hover:shadow-[0_0_8px_rgba(255,95,87,0.65)]"
          onClick={onClose}
          aria-label="Cerrar terminal"
        />
        <span className="inline-block w-[11px] h-[11px] rounded-full border-0 p-0 bg-[#febc2e]" />
        <span className="inline-block w-[11px] h-[11px] rounded-full border-0 p-0 bg-[#28c840]" />
        <span className="ml-[10px] text-[#6fae8c] text-[12.5px] tracking-[0.5px]">
          andescode — plan estratégico 2027 — claude
        </span>
      </div>
      <div
        className="flex-1 overflow-y-auto px-[22px] pt-[14px] pb-[18px] text-[clamp(12.5px,1.1vw,15px)] leading-[1.42] [text-shadow:0_0_6px_rgba(57,255,126,0.25)] cursor-text"
        onClick={() => {
          if (window.getSelection()?.toString()) return;
          inputRef.current?.focus();
        }}
      >
        <pre className="whitespace-pre-wrap break-words text-green text-[0.78em] block max-[600px]:hidden">
          {BANNER}
        </pre>
        <div className="hidden max-[600px]:flex max-[600px]:flex-col max-[600px]:gap-[6px] max-[600px]:pb-3 max-[600px]:mb-3 max-[600px]:border-b max-[600px]:border-dashed max-[600px]:border-[#1c4632]">
          <div className="font-display font-bold text-[1.5em] tracking-[3px] text-[#f2fff7] [text-shadow:0_0_14px_rgba(57,255,126,0.35)]">
            ANDESCODE
          </div>
          <div className="text-green">
            Plan Estratégico 2027 · Automatización inteligente con Claude (Anthropic)
          </div>
          <div className="text-green-dim text-[0.9em]">
            UNET · Maestría en Informática · Procesos Estratégicos y de Información
          </div>
          <div className="text-green-dim text-[0.9em]">Daniel Cárdenas · Franklyn Barrera · Yeltsin Ramírez</div>
          <div className="text-text-dim text-[0.9em] mt-1 leading-[1.45]">{BANNER_HELP}</div>
        </div>
        {lines.map((l) => (
          <Line key={l.id} {...l} />
        ))}
        <div className="flex items-center mt-[10px]">
          <span className="text-green whitespace-pre">andescode@unet:~$ </span>
          <input
            ref={inputRef}
            className="w-auto min-w-0 bg-transparent border-0 outline-none text-white font-[inherit] [caret-color:transparent] [text-shadow:inherit]"
            size={input.length || 1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKey}
            tabIndex={open ? 0 : -1}
            spellCheck={false}
            autoComplete="off"
          />
          <span className="w-[0.62em] h-[1.15em] -ml-[0.55em] bg-green animate-cursor-blink" />
        </div>
        <div ref={endRef} />
      </div>
    </div>
  );
}
