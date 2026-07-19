import { useEffect, useRef, useState, useCallback, type KeyboardEvent } from 'react';
import { FALLBACKS } from '../../lib/plan';
import { callApi } from '../../lib/apiClient';
import Line from './Line';
import styles from './TerminalPanel.module.css';

const BANNER = `
  ███╗   ██╗███████╗██╗  ██╗ █████╗ ██╗    ██╗ ██████╗ ██████╗ ██╗  ██╗███████╗
  ████╗  ██║██╔════╝╚██╗██╔╝██╔══██╗██║    ██║██╔═══██╗██╔══██╗██║ ██╔╝██╔════╝
  ██╔██╗ ██║█████╗   ╚███╔╝ ███████║██║ █╗ ██║██║   ██║██████╔╝█████╔╝ ███████╗
  ██║╚██╗██║██╔══╝   ██╔██╗ ██╔══██║██║███╗██║██║   ██║██╔══██╗██╔═██╗ ╚════██║
  ██║ ╚████║███████╗██╔╝ ██╗██║  ██║╚███╔███╔╝╚██████╔╝██║  ██║██║  ██╗███████║
  ╚═╝  ╚═══╝╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝ ╚══╝╚══╝  ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝

  PLAN ESTRATÉGICO 2026–2027 · Automatización inteligente con Claude (Anthropic)
  UNET · Maestría en Informática · Procesos Estratégicos y de Información
  Daniel Cárdenas · Franklyn Barrera · Yeltsin Ramírez

  Escribe  help  para ver los comandos. El resto del plan vive en el
  dashboard — usa la barra lateral o los comandos de navegación de abajo.`;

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

DEMOSTRACIONES EN VIVO (API real de Claude)
  claude onboard "pregunta"     Onboarding sobre el proyecto TesloShop
  claude onboard --sin-contexto "pregunta"   La misma pregunta SIN contexto
  ls backend | ls frontend      Archivos del contexto curado
  cat <ruta>                    Abre un archivo para VERIFICAR la respuesta
  claude audit backend|frontend Auditoría técnica automatizada (Plan 4)
  claude clone <url github>     Carga un repo público pequeño en vivo
  claude audit clone            Audita el repo clonado
  claude ask "pregunta"         Pregunta al Plan Estratégico (memoria org.)

CIERRE
  nota "texto"                  Registra lo que va pasando en la sesión
  claude minuta                 Genera el acta de ESTA presentación
  clear                         Limpia la pantalla`;

let idc = 0;
const uid = () => ++idc;

interface TerminalLine {
  id: number;
  text: string;
  cls: string;
  instant: boolean;
}

interface ClonedRepo {
  name: string;
  files: { path: string; content: string }[];
}

interface TerminalPanelProps {
  open: boolean;
  onGoSection: (id: string) => void;
  onSelectPlan: (id: string) => void;
  onShowQr: () => void;
  onLoadResults: (id: string) => Promise<void>;
  onResetPoll: (id: string) => Promise<void>;
  onManualResults: (id: string, countsStr: string) => void;
}

export default function TerminalPanel({
  open,
  onGoSection,
  onSelectPlan,
  onShowQr,
  onLoadResults,
  onResetPoll,
  onManualResults,
}: TerminalPanelProps) {
  const [lines, setLines] = useState<TerminalLine[]>([
    { id: uid(), text: BANNER, cls: 'banner', instant: true },
  ]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const [notas, setNotas] = useState<string[]>([]);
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
    print(`nexaworks@unet:~$ ${cmd}`, 'cmd', true);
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

      if (low.startsWith('ls')) {
        setBusy(true);
        const which = low.includes('front') ? ['frontend'] : low.includes('back') ? ['backend'] : ['backend', 'frontend'];
        const data = await callApi<Record<string, { name: string; paths: string[] }>>('/api/list');
        const out = which
          .map((r) => `\n[${data[r].name}]\n` + data[r].paths.map((p) => '  ' + p).join('\n'))
          .join('\n');
        return print(out, 'out', true);
      }

      if (low.startsWith('cat ')) {
        setBusy(true);
        const p = cmd.slice(4).trim();
        const data = await callApi<{ repo: string; path: string; content: string }>(
          `/api/file?path=${encodeURIComponent(p)}`
        );
        return print(`\n─── ${data.repo}/${data.path} ───\n${data.content}`, 'code', true);
      }

      if (low.includes('onboard')) {
        if (!quoted) return print('  Uso: claude onboard "tu pregunta sobre el proyecto"', 'err', true);
        setBusy(true);
        const sin = low.includes('--sin-contexto');
        print(sin ? '  [consultando SIN contexto del proyecto...]' : `  [Claude Code leyendo el proyecto TesloShop${cloned && low.includes('--repo clone') ? ' (repo clonado)' : ''}...]`, 'dim', true);
        try {
          const data = await callApi<{ text: string }>('/api/onboard', {
            question: quoted,
            context: sin ? 'sin' : 'con',
            repoOverride: low.includes('--repo clone') ? cloned : undefined,
          });
          return print('\n' + data.text, 'ai');
        } catch (e) {
          return print('\n' + FALLBACKS.onboard + `\n  (detalle: ${(e as Error).message})`, 'ai');
        }
      }

      if (low.includes('audit')) {
        setBusy(true);
        const target = low.includes('clone') ? 'clone' : low.includes('front') ? 'frontend' : 'backend';
        if (target === 'clone' && !cloned) return print('  Primero clona un repo: claude clone <url>', 'err', true);
        print('  [analizando el repositorio... deuda técnica, calidad, seguridad]', 'dim', true);
        try {
          const data = await callApi<{ text: string }>('/api/audit', {
            target,
            repoOverride: target === 'clone' ? cloned : undefined,
          });
          return print('\n' + data.text, 'ai');
        } catch (e) {
          return print('\n' + FALLBACKS.audit + `\n  (detalle: ${(e as Error).message})`, 'ai');
        }
      }

      if (low.includes('clone')) {
        const url = cmd.split(/\s+/).find((w) => w.includes('github.com'));
        if (!url) return print('  Uso: claude clone https://github.com/usuario/repo', 'err', true);
        setBusy(true);
        print('  [descargando y curando el repositorio...]', 'dim', true);
        try {
          const data = await callApi<ClonedRepo>(`/api/clone?url=${encodeURIComponent(url)}`);
          setCloned(data);
          return print(
            `\n  Repo cargado: ${data.name} (${data.files.length} archivos curados)\n  Ahora puedes: claude audit clone   |   claude onboard --repo clone "pregunta"`,
            'info', true
          );
        } catch (e) {
          return print(`\n  No se pudo clonar: ${(e as Error).message}`, 'err', true);
        }
      }

      if (low.startsWith('nota')) {
        const n = quoted || cmd.replace(/^nota\s*/i, '');
        if (!n) return print('  Uso: nota "lo que acaba de pasar en la sesión"', 'err', true);
        setNotas((ns) => [...ns, n]);
        return print(`  ✓ nota #${notas.length + 1} registrada`, 'info', true);
      }

      if (low.includes('minuta')) {
        setBusy(true);
        print(`  [generando el acta de esta sesión a partir de ${notas.length} notas...]`, 'dim', true);
        try {
          const data = await callApi<{ text: string }>('/api/ask/minuta', { notas });
          return print('\n' + data.text, 'ai');
        } catch (e) {
          return print(`\n  (sin conexión con la API: ${(e as Error).message})\n  NOTAS DE LA SESIÓN:\n` + notas.map((n, i) => `  ${i + 1}. ${n}`).join('\n'), 'ai');
        }
      }

      if (low.includes('ask')) {
        if (!quoted) return print('  Uso: claude ask "tu pregunta sobre el Plan Estratégico"', 'err', true);
        setBusy(true);
        print('  [consultando la memoria organizacional...]', 'dim', true);
        try {
          const data = await callApi<{ text: string }>('/api/ask', { question: quoted });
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
    <div className={`${styles.dock} ${open ? styles.open : ''}`} aria-hidden={!open}>
      <div className={styles.titlebar}>
        <span className={`${styles.dot} ${styles.dotR}`} />
        <span className={`${styles.dot} ${styles.dotY}`} />
        <span className={`${styles.dot} ${styles.dotG}`} />
        <span className={styles.tbtitle}>nexaworks — plan estratégico 2026–2027 — claude</span>
      </div>
      <div className={styles.screen}>
        {lines.map((l) => (
          <Line key={l.id} {...l} />
        ))}
        <div className={styles.prompt}>
          <span className={styles.ps1}>nexaworks@unet:~$ </span>
          <input
            ref={inputRef}
            value={input}
            disabled={busy}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKey}
            tabIndex={open ? 0 : -1}
            spellCheck={false}
            autoComplete="off"
          />
          <span className={`${styles.cursor} ${busy ? styles.busy : ''}`} />
        </div>
        <div ref={endRef} />
      </div>
    </div>
  );
}
