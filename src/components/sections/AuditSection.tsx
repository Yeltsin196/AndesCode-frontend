import { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';
import { api } from '../../lib/api/client';
import { unwrap, ApiError } from '../../lib/apiClient';
import { FALLBACKS } from '../../lib/plan';

const REPOS = [
  'https://github.com/Yeltsin196/next-teslo-shop',
  'https://github.com/Yeltsin196/teslo-shop-nest',
];

const AUTH_STORAGE_KEY = 'audit-auth';

interface AuditAuth {
  email: string;
  password: string;
}

function loadStoredAuth(): AuditAuth | null {
  try {
    const raw = sessionStorage.getItem(AUTH_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

interface Hallazgo {
  severidad: string;
  texto: string;
}

interface ParsedReport {
  titulo: string;
  resumen: string;
  hallazgos: Hallazgo[];
  deudaNivel: string;
  deudaJustificacion: string;
  recomendacion: string;
}

const SEVERITY_TONE: Record<string, string> = {
  ALTA: 'var(--color-red)',
  MEDIA: 'var(--color-amber)',
  BAJA: 'var(--color-green)',
};
const DEUDA_TONE: Record<string, string> = {
  alta: 'var(--color-red)',
  media: 'var(--color-amber)',
  baja: 'var(--color-green)',
};

// Parsea el formato fijo que exige el system prompt de POST /api/audit (ver
// backend/src/audit/audit.controller.ts). Si Claude no lo respeta al pie de
// la letra, devuelve null y el caller cae al texto plano sin romper la UI.
function parseReport(text: string): ParsedReport | null {
  const titleM = text.match(/INFORME DE AUDITORÍA TÉCNICA\s*—\s*(.+)/);
  const resumenM = text.match(/RESUMEN:\s*([\s\S]*?)(?=\n *HALLAZGOS|\n[A-ZÁÉÍÓÚ ]+:|$)/);
  const deudaM = text.match(/DEUDA TÉCNICA ESTIMADA:\s*(baja|media|alta)\s*—\s*([\s\S]*?)(?=\n *RECOMENDACIÓN|$)/i);
  const recoM = text.match(/RECOMENDACIÓN AL COMITÉ:\s*([\s\S]*)/);
  const hallazgoLines = [...text.matchAll(/\[(ALTA|MEDIA|BAJA)\]\s*(.+)/g)];

  if (!titleM || !resumenM || hallazgoLines.length === 0) return null;

  return {
    titulo: titleM[1].trim(),
    resumen: resumenM[1].trim(),
    hallazgos: hallazgoLines.map((m) => ({ severidad: m[1], texto: m[2].trim() })),
    deudaNivel: deudaM?.[1]?.trim() ?? '—',
    deudaJustificacion: deudaM?.[2]?.trim() ?? '',
    recomendacion: recoM?.[1]?.trim() ?? '',
  };
}

type Phase = 'idle' | 'cloning' | 'auditing' | 'done' | 'error';

export default function AuditSection() {
  const [url, setUrl] = useState(REPOS[0]);
  const [phase, setPhase] = useState<Phase>('idle');
  const [report, setReport] = useState<ParsedReport | null>(null);
  const [rawText, setRawText] = useState('');

  const [loginRequired, setLoginRequired] = useState<boolean | null>(null);
  const [auth, setAuth] = useState<AuditAuth | null>(loadStoredAuth);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    unwrap(api.GET('/api/audit/login-required'))
      .then((r) => setLoginRequired(r.required))
      .catch(() => setLoginRequired(true));
  }, []);

  async function submitLogin() {
    setLoginError('');
    setLoginBusy(true);
    try {
      await unwrap(api.POST('/api/audit/login', { body: { email: loginEmail, password: loginPassword } }));
      const creds = { email: loginEmail, password: loginPassword };
      sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(creds));
      setAuth(creds);
    } catch (e) {
      setLoginError((e as Error).message || 'No se pudo iniciar sesión.');
    } finally {
      setLoginBusy(false);
    }
  }

  async function runAudit() {
    const target = url;
    setReport(null);
    setPhase('cloning');
    try {
      const cloned = await unwrap(api.GET('/api/clone', { params: { query: { url: target } } }));
      setPhase('auditing');
      const audit = await unwrap(
        api.POST('/api/audit', {
          body: { target: 'clone', repoOverride: cloned },
          params: {
            header: auth ? { 'X-Audit-Email': auth.email, 'X-Audit-Password': auth.password } : undefined,
          },
        })
      );
      setRawText(audit.text);
      setReport(parseReport(audit.text));
      setPhase('done');
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) {
        sessionStorage.removeItem(AUTH_STORAGE_KEY);
        setAuth(null);
      }
      setRawText(FALLBACKS.audit + `\n\n(detalle: ${(e as Error).message})`);
      setReport(null);
      setPhase('error');
    }
  }

  const busy = phase === 'cloning' || phase === 'auditing';
  const buttonLabel = phase === 'cloning' ? 'Clonando...' : phase === 'auditing' ? 'Auditando...' : 'Auditar';

  if (loginRequired === null) {
    return (
      <section>
        <SectionHeader
          icon={ShieldCheck}
          title="Auditoría de repositorio"
          subtitle="Plan 4: Claude Code analiza en vivo el código real de uno de los repos de la demo."
        />
        <Card stagger={0}>
          <p className="font-mono text-[11px] tracking-[1.5px] uppercase text-text-dim mb-1.5">Cargando…</p>
        </Card>
      </section>
    );
  }

  if (loginRequired && !auth) {
    return (
      <section>
        <SectionHeader
          icon={ShieldCheck}
          title="Auditoría de repositorio"
          subtitle="Acceso restringido: solo el operador puede correr auditorías en vivo."
        />
        <Card className="mb-[22px]" stagger={0}>
          <p className="font-mono text-[11px] tracking-[1.5px] uppercase text-text-dim mb-1.5">Iniciar sesión</p>
          <div className="flex flex-col gap-2.5 max-w-[320px] mt-1">
            <input
              className="px-3.5 py-2.5 font-mono text-[13.5px] text-text bg-glass-soft border border-glass-border rounded-sm focus:outline-none focus:border-[rgba(57,255,126,0.5)] disabled:opacity-50"
              type="email"
              placeholder="Email"
              autoComplete="username"
              value={loginEmail}
              disabled={loginBusy}
              onChange={(e) => setLoginEmail(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && submitLogin()}
            />
            <input
              className="px-3.5 py-2.5 font-mono text-[13.5px] text-text bg-glass-soft border border-glass-border rounded-sm focus:outline-none focus:border-[rgba(57,255,126,0.5)] disabled:opacity-50"
              type="password"
              placeholder="Contraseña"
              autoComplete="current-password"
              value={loginPassword}
              disabled={loginBusy}
              onChange={(e) => setLoginPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && submitLogin()}
            />
            <Button icon={ShieldCheck} disabled={loginBusy} onClick={submitLogin}>
              {loginBusy ? 'Ingresando...' : 'Ingresar'}
            </Button>
          </div>
          {loginError && <p className="text-red text-[13px] mt-2.5">{loginError}</p>}
        </Card>
      </section>
    );
  }

  return (
    <section>
      <SectionHeader
        icon={ShieldCheck}
        title="Auditoría de repositorio"
        subtitle="Plan 4: Claude Code analiza en vivo el código real de uno de los repos de la demo."
      />

      <Card className="mb-[22px]" stagger={0}>
        <p className="font-mono text-[11px] tracking-[1.5px] uppercase text-text-dim mb-1.5">Repositorio</p>
        <div className="flex items-center gap-2 flex-wrap">
          {REPOS.map((r) => (
            <button
              key={r}
              type="button"
              className={`px-3 py-[5px] rounded-full border border-glass-border bg-glass-soft text-text-dim font-mono text-xs cursor-pointer transition-[color,border-color] duration-150 hover:text-text hover:border-[rgba(108,229,255,0.5)] disabled:opacity-50 disabled:cursor-default ${url === r ? 'text-green! border-[rgba(57,255,126,0.6)]! bg-[rgba(57,255,126,0.08)]!' : ''}`}
              disabled={busy}
              onClick={() => setUrl(r)}
            >
              {r.replace('https://github.com/', '')}
            </button>
          ))}
        </div>

        <div className="flex gap-2.5 flex-wrap mt-3.5">
          <Button icon={ShieldCheck} disabled={busy} onClick={runAudit}>
            {buttonLabel}
          </Button>
        </div>
      </Card>

      {phase === 'done' && report && (
        <Card icon={ShieldCheck} title={report.titulo} accent="var(--color-green)" stagger={1}>
          <p className="font-mono text-[11px] tracking-[1.5px] uppercase text-text-dim mb-1.5">Resumen</p>
          <p className="text-sm text-text leading-[1.55] mb-[18px]">{report.resumen}</p>

          <p className="font-mono text-[11px] tracking-[1.5px] uppercase text-text-dim mb-1.5">Hallazgos</p>
          <div className="flex flex-col gap-2.5 mb-[18px]">
            {report.hallazgos.map((h, i) => (
              <div key={i} className="flex gap-3 items-start px-3 py-2.5 rounded-sm border border-glass-border bg-glass-soft">
                <Badge tone={SEVERITY_TONE[h.severidad] ?? 'var(--color-text-dim)'}>{h.severidad}</Badge>
                <span className="text-[13.5px] text-text leading-[1.5]">{h.texto}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2.5 flex-wrap mb-[18px]">
            <span className="font-mono text-[11px] tracking-[1.5px] uppercase text-text-dim mb-1.5">Deuda técnica estimada:</span>
            <Badge tone={DEUDA_TONE[report.deudaNivel.toLowerCase()] ?? 'var(--color-text-dim)'}>
              {report.deudaNivel}
            </Badge>
            <span className="text-[13px] text-text-dim">{report.deudaJustificacion}</span>
          </div>

          <div className="py-3.5 px-4 border-l-[3px] border-green bg-[rgba(57,255,126,0.05)] rounded-r-sm">
            <p className="font-mono text-[11px] tracking-[1.5px] uppercase text-text-dim mb-1.5">Recomendación al comité</p>
            <p className="text-sm text-text leading-[1.55] font-semibold">{report.recomendacion}</p>
          </div>
        </Card>
      )}

      {phase === 'done' && !report && (
        <Card icon={ShieldCheck} title="Informe" accent="var(--color-green)" stagger={1}>
          <pre className="font-mono text-[13px] text-text whitespace-pre-wrap leading-[1.5]">{rawText}</pre>
        </Card>
      )}

      {phase === 'error' && (
        <Card icon={ShieldCheck} title="No se pudo completar la auditoría" accent="var(--color-red)" stagger={1}>
          <pre className="font-mono text-[13px] text-text whitespace-pre-wrap leading-[1.5]">{rawText}</pre>
        </Card>
      )}
    </section>
  );
}
