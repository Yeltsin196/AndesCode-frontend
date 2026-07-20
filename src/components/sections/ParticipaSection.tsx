import { useState } from 'react';
import { Vote, QrCode, BarChart3, RefreshCw, Star, Maximize2, Copy, Check } from 'lucide-react';
import Card from '../ui/Card';
import Gauge from '../ui/Gauge';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import { POLLS } from '../../lib/plan';
import type { components } from '../../lib/api/schema';

// `manual` es un flag solo del cliente (carga manual de resultados vía
// terminal, ver App.tsx `manualResults`) — el backend no lo devuelve, por
// eso se extiende el tipo generado en vez de usarlo tal cual.
export type PollResult = components['schemas']['PollResultsDto'] & { manual?: boolean };
export type RatingResult = components['schemas']['RatingResultsDto'];

function stars(n: number): string {
  const r = Math.round(n);
  return '★'.repeat(r) + '☆'.repeat(5 - r);
}

interface ParticipaSectionProps {
  qr: boolean;
  results: Record<string, PollResult | null>;
  ratings: RatingResult | null;
  busy: boolean;
  ratingBusy: boolean;
  onShowQr: () => void;
  onLoadResults: (id: string) => void;
  onReset: (id: string) => void;
  onLoadRatings: () => void;
  onResetRatings: () => void;
}

export default function ParticipaSection({
  qr,
  results,
  ratings,
  busy,
  ratingBusy,
  onShowQr,
  onLoadResults,
  onReset,
  onLoadRatings,
  onResetRatings,
}: ParticipaSectionProps) {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const link = `${origin}/participa`;
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      const el = document.createElement('textarea');
      el.value = link;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <section>
      <SectionHeader
        icon={Vote}
        title="Participación de la audiencia"
        subtitle="La audiencia vota desde su celular; los resultados se actualizan en vivo."
      />

      <div className="grid [grid-template-columns:repeat(auto-fit,minmax(320px,1fr))] gap-[18px]">
        <Card
          icon={QrCode}
          title="Escanear para votar"
          accent="var(--color-green)"
          className="col-span-full flex-row! flex-wrap gap-[22px] items-center"
          stagger={0}
        >
          {qr ? (
            <>
              <button
                type="button"
                className="relative p-3 bg-white rounded-sm shadow-glow-green flex-none border-0 cursor-pointer transition-transform duration-150 hover:scale-[1.03]"
                onClick={() => setExpanded(true)}
                aria-label="Ampliar código QR"
              >
                <img
                  className="block w-[150px] h-[150px]"
                  alt="QR participa"
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=260x260&data=${encodeURIComponent(link)}`}
                />
                <span className="absolute bottom-1.5 right-1.5 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[rgba(5,7,10,0.72)] text-green">
                  <Maximize2 size={14} strokeWidth={2} />
                </span>
              </button>
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[13px] text-cyan break-all">{link}</span>
                <span className="text-[13px] text-text-dim">
                  La audiencia escanea el código o entra al link para votar desde su teléfono.
                </span>
                <div className="flex gap-[10px] flex-wrap">
                  <Button icon={Maximize2} onClick={() => setExpanded(true)}>
                    Ampliar QR
                  </Button>
                  <Button icon={copied ? Check : Copy} onClick={copyLink}>
                    {copied ? 'Copiado' : 'Copiar link'}
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <Button icon={QrCode} onClick={onShowQr}>
              Mostrar QR
            </Button>
          )}
        </Card>

        {Object.values(POLLS).map((p, i) => {
          const r = results?.[p.id];
          const total = r ? r.counts.reduce((a, b) => a + b, 0) : 0;
          return (
            <Card key={p.id} icon={BarChart3} title={`Pregunta ${p.id}`} accent="var(--color-cyan)" interactive stagger={i + 1}>
              <p className="text-sm text-text mt-1 mb-[14px] leading-[1.5]">{p.pregunta}</p>
              {r ? (
                <>
                  <div className="flex flex-col gap-3 mb-[14px]">
                    {r.opciones.map((o, i) => (
                      <Gauge
                        key={o}
                        label={o}
                        value={r.counts[i]}
                        max={Math.max(1, ...r.counts)}
                        sublabel={String(r.counts[i])}
                        tone="var(--color-cyan)"
                      />
                    ))}
                  </div>
                  <p className="text-xs text-text-dim font-mono m-0">
                    Total de votos: {total}
                    {r.manual && <span className="text-amber"> · modo manual</span>}
                  </p>
                </>
              ) : null}
              <div className="flex gap-[10px] flex-wrap mt-auto pt-4">
                <Button icon={BarChart3} disabled={busy} onClick={() => onLoadResults(p.id)}>
                  Ver resultados
                </Button>
                {r && (
                  <Button icon={RefreshCw} disabled={busy} onClick={() => onReset(p.id)}>
                    Reiniciar
                  </Button>
                )}
              </div>
            </Card>
          );
        })}

        <Card
          icon={Star}
          title="Valoración del público"
          accent="var(--color-amber)"
          className="col-span-full"
          interactive
          stagger={Object.keys(POLLS).length + 1}
        >
          {ratings && (
            <div className="flex items-baseline gap-3 mb-4 flex-wrap">
              <span className="font-display text-[28px] font-bold text-amber">{ratings.average.toFixed(1)}</span>
              <span className="text-lg text-amber tracking-[2px]">{stars(ratings.average)}</span>
              <span className="text-xs text-text-dim font-mono">{ratings.count} valoraciones</span>
            </div>
          )}
          {ratings && ratings.items.length > 0 && (
            <div className="flex flex-col gap-[10px] max-h-[260px] overflow-y-auto mb-[14px] pr-1">
              {ratings.items.map((it, i) => (
                <div key={i} className="px-3 py-[10px] rounded-sm border border-glass-border bg-glass-soft">
                  <div className="flex items-center gap-[10px] mb-1">
                    <span className="text-amber text-[13px] tracking-[1px]">{stars(it.stars)}</span>
                    <span className="text-[12.5px] text-text-dim font-mono">{it.name}</span>
                  </div>
                  <p className="text-[13.5px] text-text leading-[1.5]">{it.comment}</p>
                </div>
              ))}
            </div>
          )}
          <div className="flex gap-[10px] flex-wrap mt-auto pt-4">
            <Button icon={Star} disabled={ratingBusy} onClick={onLoadRatings}>
              Ver valoraciones
            </Button>
            {ratings && (
              <Button icon={RefreshCw} disabled={ratingBusy} onClick={onResetRatings}>
                Reiniciar
              </Button>
            )}
          </div>
        </Card>
      </div>

      <Modal open={expanded} onClose={() => setExpanded(false)} title="Escanear para votar">
        <div className="p-4 bg-white rounded-md shadow-glow-green">
          <img
            className="block w-[min(70vw,300px)] h-[min(70vw,300px)]"
            alt="QR participa"
            src={`https://api.qrserver.com/v1/create-qr-code/?size=340x340&data=${encodeURIComponent(link)}`}
          />
        </div>
        <div className="flex flex-col items-center gap-[10px] w-full">
          <span className="font-mono text-[13px] text-cyan text-center break-all">{link}</span>
          <Button icon={copied ? Check : Copy} onClick={copyLink}>
            {copied ? 'Copiado' : 'Copiar link'}
          </Button>
        </div>
      </Modal>
    </section>
  );
}
