import { useState } from 'react';
import { POLLS, type Poll as PollType } from './lib/plan';
import { callApi, ApiError } from './lib/apiClient';

const VOTER_TOKEN_KEY = 'nexaworks-voter-token';

// Genera (o reutiliza) un identificador de votante por navegador, persistido
// en localStorage, para que el backend pueda deduplicar el voto por
// voterToken (además del bloqueo local por poll que ya existía).
function getVoterToken(): string {
  let token = localStorage.getItem(VOTER_TOKEN_KEY);
  if (!token) {
    token = crypto.randomUUID();
    localStorage.setItem(VOTER_TOKEN_KEY, token);
  }
  return token;
}

export default function ParticipaApp() {
  return (
    <div className="mobile">
      <header className="mhead">
        <div className="mlogo">NEXAWORKS</div>
        <div className="msub">Plan Estratégico 2026–2027 · Tu voto cuenta</div>
      </header>
      <Poll poll={POLLS['1']} />
      <Poll poll={POLLS['2']} />
      <footer className="mfoot">
        UNET · Maestría en Informática — la IA asiste, las personas deciden.
      </footer>
    </div>
  );
}

function Poll({ poll }: { poll: PollType }) {
  const key = `voted-poll-${poll.id}`;
  const [voted, setVoted] = useState<string | null>(
    typeof window !== 'undefined' ? localStorage.getItem(key) : null
  );
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState('');

  async function send(i: number) {
    setSending(true);
    setErr('');
    try {
      await callApi('/api/vote', { poll: poll.id, option: i, voterToken: getVoterToken() });
      localStorage.setItem(key, String(i));
      setVoted(String(i));
    } catch (e) {
      if (e instanceof ApiError && e.status === 409) {
        // Ya había votado (dedupe server-side por voterToken): no es un error real,
        // es el mismo estado final que el bloqueo local por localStorage.
        localStorage.setItem(key, String(i));
        setVoted(String(i));
      } else {
        setErr('Error al enviar el voto. Intenta de nuevo.');
      }
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="mpoll">
      <h2>Pregunta {poll.id}</h2>
      <p className="mq">{poll.pregunta}</p>
      {voted ? (
        <div className="mok">
          ✓ Voto registrado: <b>{poll.opciones[parseInt(voted, 10)]}</b>
        </div>
      ) : (
        <div className="mopts">
          {poll.opciones.map((o, i) => (
            <button key={i} disabled={sending} onClick={() => send(i)}>
              {o}
            </button>
          ))}
        </div>
      )}
      {err && <div className="merr">{err}</div>}
    </section>
  );
}
