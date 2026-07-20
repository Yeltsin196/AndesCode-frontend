import { useState } from 'react';
import { type Poll as PollType } from '../../lib/plan';
import { api } from '../../lib/api/client';
import { unwrap, ApiError } from '../../lib/apiClient';
import { getVoterToken } from '../../lib/voterToken';

export default function Poll({ poll }: { poll: PollType }) {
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
      await unwrap(api.POST('/api/vote', { body: { poll: poll.id, option: i, voterToken: getVoterToken() } }));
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
    <section className="bg-glass-soft backdrop-blur-glass border border-glass-border rounded-lg px-4 py-[18px] mb-[18px]">
      <h2 className="text-[13px] text-[#7fdc9f] uppercase tracking-[2px]">Pregunta {poll.id}</h2>
      <p className="mt-[10px] mb-[14px] text-[16px] leading-[1.45]">{poll.pregunta}</p>
      {voted ? (
        <div className="bg-[#10391f] border border-[#2f8f52] text-[#b6ffd0] rounded-sm p-3 text-[15px] mt-[10px]">
          ✓ Voto registrado: <b>{poll.opciones[parseInt(voted, 10)]}</b>
        </div>
      ) : (
        <div className="grid gap-[10px]">
          {poll.opciones.map((o, i) => (
            <button
              key={i}
              disabled={sending}
              onClick={() => send(i)}
              className="w-full p-[14px] text-[15px] rounded-sm border border-[#2a6c46] bg-[#123024] text-[#eafff2] cursor-pointer transition-[background,transform] duration-150 active:bg-[#1d4f38] active:scale-[0.98]"
            >
              {o}
            </button>
          ))}
        </div>
      )}
      {err && <div className="text-[#ff9c9c] mt-2 text-sm">{err}</div>}
    </section>
  );
}
