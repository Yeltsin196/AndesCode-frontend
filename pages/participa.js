import { useState } from 'react';
import Head from 'next/head';
import { POLLS } from '../lib/plan';

export default function Participa() {
  return (
    <>
      <Head>
        <title>Participa · NexaWorks</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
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
    </>
  );
}

function Poll({ poll }) {
  const key = `voted-poll-${poll.id}`;
  const [voted, setVoted] = useState(
    typeof window !== 'undefined' && localStorage.getItem(key)
  );
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState('');

  async function send(i) {
    setSending(true);
    setErr('');
    try {
      const res = await fetch('/api/vote', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ poll: poll.id, option: i }),
      });
      if (!res.ok) throw new Error('no se pudo registrar');
      localStorage.setItem(key, String(i));
      setVoted(String(i));
    } catch (e) {
      setErr('Error al enviar el voto. Intenta de nuevo.');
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
