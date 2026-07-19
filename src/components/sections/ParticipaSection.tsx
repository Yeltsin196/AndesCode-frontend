import { Vote, QrCode, BarChart3, RefreshCw } from 'lucide-react';
import Card from '../ui/Card';
import Gauge from '../ui/Gauge';
import SectionHeader from '../ui/SectionHeader';
import { POLLS } from '../../lib/plan';
import styles from './ParticipaSection.module.css';

export interface PollResult {
  pregunta: string;
  opciones: string[];
  counts: number[];
  manual?: boolean;
}

interface ParticipaSectionProps {
  qr: boolean;
  results: Record<string, PollResult | null>;
  busy: boolean;
  onShowQr: () => void;
  onLoadResults: (id: string) => void;
  onReset: (id: string) => void;
}

export default function ParticipaSection({ qr, results, busy, onShowQr, onLoadResults, onReset }: ParticipaSectionProps) {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';

  return (
    <section>
      <SectionHeader
        icon={Vote}
        title="Participación de la audiencia"
        subtitle="La audiencia vota desde su celular; los resultados se actualizan en vivo."
      />

      <div className={styles.grid}>
        <Card icon={QrCode} title="Escanear para votar" accent="var(--green)" className={styles.qrCard}>
          {qr ? (
            <>
              <div className={styles.qrBox}>
                <img
                  alt="QR participa"
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=260x260&data=${encodeURIComponent(`${origin}/participa.html`)}`}
                />
              </div>
              <div className={styles.qrInfo}>
                <span className={styles.qrLink}>{origin}/participa.html</span>
                <span className={styles.qrHint}>
                  La audiencia escanea el código o entra al link para votar desde su teléfono.
                </span>
              </div>
            </>
          ) : (
            <button type="button" className={styles.btn} onClick={onShowQr}>
              <QrCode size={14} strokeWidth={2} /> Mostrar QR
            </button>
          )}
        </Card>

        {Object.values(POLLS).map((p) => {
          const r = results?.[p.id];
          const total = r ? r.counts.reduce((a, b) => a + b, 0) : 0;
          return (
            <Card key={p.id} icon={BarChart3} title={`Pregunta ${p.id}`} accent="var(--cyan)">
              <p className={styles.pregunta}>{p.pregunta}</p>
              {r ? (
                <>
                  <div className={styles.results}>
                    {r.opciones.map((o, i) => (
                      <Gauge
                        key={o}
                        label={o}
                        value={r.counts[i]}
                        max={Math.max(1, ...r.counts)}
                        sublabel={String(r.counts[i])}
                        tone="var(--cyan)"
                      />
                    ))}
                  </div>
                  <p className={styles.total}>
                    Total de votos: {total}
                    {r.manual && <span className={styles.manualTag}> · modo manual</span>}
                  </p>
                </>
              ) : null}
              <div className={styles.actions}>
                <button
                  type="button"
                  className={styles.btn}
                  disabled={busy}
                  onClick={() => onLoadResults(p.id)}
                >
                  <BarChart3 size={13} strokeWidth={2} /> Ver resultados
                </button>
                {r && (
                  <button
                    type="button"
                    className={styles.btn}
                    disabled={busy}
                    onClick={() => onReset(p.id)}
                  >
                    <RefreshCw size={13} strokeWidth={2} /> Reiniciar
                  </button>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
