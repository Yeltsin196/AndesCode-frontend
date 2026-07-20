import { useEffect, useRef, useState, useCallback, type KeyboardEvent } from 'react';
import { FALLBACKS } from '../../lib/plan';
import { api } from '../../lib/api/client';
import { unwrap } from '../../lib/apiClient';
import type { components } from '../../lib/api/schema';
import Line from './Line';

const BANNER = `
   █████╗ ███╗   ██╗██████╗ ███████╗███████╗ ██████╗ ██████╗ ██████╗ ███████╗
  ██╔══██╗████╗  ██║██╔══██╗██╔════╝██╔════╝██╔════╝██╔═══██╗██╔══██╗██╔════╝
  ███████║██╔██╗ ██║██║  ██║█████╗  ███████╗██║     ██║   ██║██║  ██║█████╗
  ██╔══██║██║╚██╗██║██║  ██║██╔══╝  ╚════██║██║     ██║   ██║██║  ██║██╔══╝
  ██║  ██║██║ ╚████║██████╔╝███████╗███████║╚██████╗╚██████╔╝██████╔╝███████╗
  ╚═╝  ╚═╝╚═╝  ╚═══╝╚═════╝ ╚══════╝╚══════╝ ╚═════╝ ╚═════╝ ╚═════╝ ╚══════╝

  PLAN ESTRATÉGICO 2026–2027 · Automatización inteligente con Claude (Anthropic)
  UNET · Maestría en Informática · Procesos Estratégicos y de Información
  Daniel Cárdenas · Franklyn Barrera · Yeltsin Ramírez

  Escribe  help  para ver los comandos. El resto del plan vive en el
  dashboard — usa la barra lateral o los comandos de navegación de abajo.`;

// El banner ASCII de arriba no cabe en pantallas angostas (se rompe en
// bloques ilegibles con word-break). En mobile se muestra este resumen en
// su lugar — ver el toggle max-[600px]: más abajo, en el JSX del banner.
const BANNER_HELP = 'Escribe help para ver los comandos. El resto del plan vive en el dashboard — usa la barra de secciones o los comandos de navegación de abajo.';

const HELP = `
NAVEGACIÓN (abre el panel correspondiente del dashboard)
  claude explain --empresa        Identificación, misión, visión, organigrama
  claude analyze --dofa           Matriz DOFA y estrategias
  claude show --cmi               Prioridades por perspectiva + indicadores
  claude show --mapa              Mapa estratégico (causa → efecto)
  claude run plan-1 .. plan-4     Planes de actuación
  claude poll --qr                Proyecta el QR para votar desde el celular
  claude poll --results 1|2       Resultados en vivo de la votación
  claude poll --reset 1|2         Reinicia una votación
  claude poll --manual 1 n,n,n,n  Respaldo: carga los votos a mano
  claude reviews                  Valoraciones del público (estrellas + comentario)
  claude reviews --reset          Reinicia las valoraciones

DEMOSTRACIONES EN VIVO (API real de Claude)
  claude onboard "pregunta"     Onboarding sobre el proyecto TesloShop
  claude onboard --sin-contexto "pregunta"   La misma pregunta SIN contexto
  ls backend | ls frontend      Archivos del contexto curado
  cat <ruta>                    Abre un archivo para VERIFICAR la respuesta
  claude clone <url github>     Carga un repo público pequeño en vivo
  claude onboard --repo clone "pregunta"      Onboarding sobre el repo clonado
  claude ask "pregunta"         Pregunta al Plan Estratégico (memoria org.)

  clear                         Limpia la pantalla`;

let idc = 0;
const uid = () => ++idc;

interface TerminalLine {
  id: number;
  text: string;
  cls: string;
  instant: boolean;
}

type ClonedRepo = components['schemas']['CloneResultDto'];

interface TerminalPanelProps {
  open: boolean;
  onClose: () => void;
  onGoSection: (id: string) => void;
  onSelectPlan: (id: string) => void;
  onShowQr: () => void;
  onLoadResults: (id: string) => Promise<void>;
  onResetPoll: (id: string) => Promise<void>;
  onManualResults: (id: string, countsStr: string) => void;
  onLoadRatings: () => Promise<void>;
  onResetRatings: () => Promise<void>;
}

export default function TerminalPanel({
  open,
  onClose,
  onGoSection,
  onSelectPlan,
  onShowQr,
  onLoadResults,
  onResetPoll,
  onManualResults,
  onLoadRatings,
  onResetRatings,
}: TerminalPanelProps) {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const [cloned, setCloned] = useState<ClonedRepo | null>(null);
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

  async function run(raw: string) {
    const cmd = raw.trim();
    if (!cmd) return;
    print(`andescode@unet:~$ ${cmd}`, 'cmd', true);
    setHistory((h) => [cmd, ...h]);
    setHIdx(-1);

    const quoted = (cmd.match(/"([^"]*)"/) || [])[1] || '';
    const low = cmd.toLowerCase();

    try {
      if (low === 'help' || low === 'ayuda' || low === '?') return print(HELP, 'info', true);
      if (low === 'clear' || low === 'cls') { setLines([]); return; }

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

      if (low.includes('poll') && low.includes('--qr')) {
        onShowQr();
        return print('  → QR proyectado en el panel Participación.', 'info', true);
      }
      const manual = cmd.match(/poll\s+--manual\s+([12])\s+([\d,\s]+)/i);
      if (manual) {
        onManualResults(manual[1], manual[2]);
        return print(`  → resultados manuales de la pregunta ${manual[1]} cargados.`, 'info', true);
      }
      const pres = low.match(/poll\s+--results\s+([12])/);
      if (pres) {
        setBusy(true);
        await onLoadResults(pres[1]);
        return print(`  → resultados de la pregunta ${pres[1]} en el panel Participación.`, 'info', true);
      }
      const preset = low.match(/poll\s+--reset\s+([12])/);
      if (preset) {
        setBusy(true);
        await onResetPoll(preset[1]);
        return print('  Votación reiniciada.', 'info', true);
      }

      if (low.includes('reviews') && low.includes('reset')) {
        setBusy(true);
        await onResetRatings();
        return print('  Valoraciones reiniciadas.', 'info', true);
      }
      if (low.includes('reviews')) {
        setBusy(true);
        await onLoadRatings();
        return print('  → valoraciones del público en el panel Participación.', 'info', true);
      }

      if (low.startsWith('ls')) {
        setBusy(true);
        const which = (low.includes('front') ? ['frontend'] : low.includes('back') ? ['backend'] : ['backend', 'frontend']) as ('backend' | 'frontend')[];
        const data = await unwrap(api.GET('/api/list'));
        const out = which
          .map((r) => `\n[${data[r].name}]\n` + data[r].paths.map((p) => '  ' + p).join('\n'))
          .join('\n');
        return print(out, 'out', true);
      }

      if (low.startsWith('cat ')) {
        setBusy(true);
        const p = cmd.slice(4).trim();
        const data = await unwrap(api.GET('/api/file', { params: { query: { path: p } } }));
        return print(`\n─── ${data.repo}/${data.path} ───\n${data.content}`, 'code', true);
      }

      if (low.includes('onboard')) {
        if (!quoted) return print('  Uso: claude onboard "tu pregunta sobre el proyecto"', 'err', true);
        setBusy(true);
        const sin = low.includes('--sin-contexto');
        print(sin ? '  [consultando SIN contexto del proyecto...]' : `  [Claude Code leyendo el proyecto TesloShop${cloned && low.includes('--repo clone') ? ' (repo clonado)' : ''}...]`, 'dim', true);
        try {
          const data = await unwrap(
            api.POST('/api/onboard', {
              body: {
                question: quoted,
                context: sin ? 'sin' : 'con',
                repoOverride: low.includes('--repo clone') ? (cloned ?? undefined) : undefined,
              },
            })
          );
          return print('\n' + data.text, 'ai');
        } catch (e) {
          return print('\n' + FALLBACKS.onboard + `\n  (detalle: ${(e as Error).message})`, 'ai');
        }
      }

      if (low.includes('clone')) {
        const url = cmd.split(/\s+/).find((w) => w.includes('github.com'));
        if (!url) return print('  Uso: claude clone https://github.com/usuario/repo', 'err', true);
        setBusy(true);
        print('  [descargando y curando el repositorio...]', 'dim', true);
        try {
          const data = await unwrap(api.GET('/api/clone', { params: { query: { url } } }));
          setCloned(data);
          return print(
            `\n  Repo cargado: ${data.name} (${data.files.length} archivos curados)\n  Ahora puedes: claude onboard --repo clone "pregunta"`,
            'info', true
          );
        } catch (e) {
          return print(`\n  No se pudo clonar: ${(e as Error).message}`, 'err', true);
        }
      }

      if (low.includes('ask')) {
        if (!quoted) return print('  Uso: claude ask "tu pregunta sobre el Plan Estratégico"', 'err', true);
        setBusy(true);
        print('  [consultando la memoria organizacional...]', 'dim', true);
        try {
          const data = await unwrap(api.POST('/api/ask', { body: { question: quoted } }));
          return print('\n' + data.text, 'ai');
        } catch (e) {
          return print('\n' + FALLBACKS.ask + `\n  (detalle: ${(e as Error).message})`, 'ai');
        }
      }

      print(`  comando no reconocido: ${cmd}   (escribe help)`, 'err', true);
    } finally {
      setBusy(false);
    }
  }

  function onKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && !busy) {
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
      className={`fixed left-0 right-0 bottom-0 h-[min(50vh,560px)] z-40 flex flex-col [background:radial-gradient(ellipse_at_center,#0a1410_0%,#05080a_85%)] border-t border-[#133525] shadow-[0_-20px_60px_rgba(0,0,0,0.5)] transition-transform duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] after:content-[''] after:absolute after:inset-0 after:pointer-events-none after:[background:repeating-linear-gradient(0deg,rgba(0,0,0,0.16)_0_1px,transparent_1px_3px)] after:[mix-blend-mode:multiply] ${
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
          andescode — plan estratégico 2026–2027 — claude
        </span>
      </div>
      <div className="flex-1 overflow-y-auto px-[22px] pt-[14px] pb-[18px] text-[clamp(12.5px,1.1vw,15px)] leading-[1.42] [text-shadow:0_0_6px_rgba(57,255,126,0.25)]">
        <pre className="whitespace-pre-wrap break-words text-green text-[0.78em] block max-[600px]:hidden">
          {BANNER}
        </pre>
        <div className="hidden max-[600px]:flex max-[600px]:flex-col max-[600px]:gap-[6px] max-[600px]:pb-3 max-[600px]:mb-3 max-[600px]:border-b max-[600px]:border-dashed max-[600px]:border-[#1c4632]">
          <div className="font-display font-bold text-[1.5em] tracking-[3px] text-[#f2fff7] [text-shadow:0_0_14px_rgba(57,255,126,0.35)]">
            ANDESCODE
          </div>
          <div className="text-green">
            Plan Estratégico 2026–2027 · Automatización inteligente con Claude (Anthropic)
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
            className="flex-1 bg-transparent border-0 outline-none text-white font-[inherit] [caret-color:transparent] [text-shadow:inherit]"
            value={input}
            disabled={busy}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKey}
            tabIndex={open ? 0 : -1}
            spellCheck={false}
            autoComplete="off"
          />
          <span
            className={`w-[0.62em] h-[1.15em] -ml-[0.55em] ${
              busy ? 'bg-amber animate-cursor-blink-busy' : 'bg-green animate-cursor-blink'
            }`}
          />
        </div>
        <div ref={endRef} />
      </div>
    </div>
  );
}
