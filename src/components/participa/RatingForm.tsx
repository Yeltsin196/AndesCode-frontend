import { useState } from 'react';
import { api } from '../../lib/api/client';
import { unwrap, ApiError } from '../../lib/apiClient';
import { getVoterToken } from '../../lib/voterToken';

const RATED_KEY = 'rated-audience';

export default function RatingForm() {
  const [rated, setRated] = useState(
    typeof window !== 'undefined' ? localStorage.getItem(RATED_KEY) === '1' : false
  );
  const [stars, setStars] = useState(0);
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState('');

  async function send() {
    if (!stars || !name.trim() || !comment.trim()) {
      setErr('Completa estrellas, nombre y comentario.');
      return;
    }
    setSending(true);
    setErr('');
    try {
      await unwrap(
        api.POST('/api/rating', {
          body: { stars, name: name.trim(), comment: comment.trim(), voterToken: getVoterToken() },
        })
      );
      localStorage.setItem(RATED_KEY, '1');
      setRated(true);
    } catch (e) {
      if (e instanceof ApiError && e.status === 409) {
        // Ya había valorado (dedupe server-side por voterToken): mismo estado final.
        localStorage.setItem(RATED_KEY, '1');
        setRated(true);
      } else {
        setErr('Error al enviar la valoración. Intenta de nuevo.');
      }
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="bg-glass-soft backdrop-blur-glass border border-glass-border rounded-lg px-4 py-[18px] mb-[18px]">
      <h2 className="text-[13px] text-[#7fdc9f] uppercase tracking-[2px]">Valora la presentación</h2>
      {rated ? (
        <div className="bg-[#10391f] border border-[#2f8f52] text-[#b6ffd0] rounded-sm p-3 text-[15px] mt-[10px]">
          ✓ ¡Gracias por tu valoración!
        </div>
      ) : (
        <>
          <p className="mt-[10px] mb-[14px] text-[16px] leading-[1.45]">¿Qué te pareció la exposición?</p>
          <div className="flex gap-[6px] mb-[14px]">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                className={`flex-1 py-[10px] text-[26px] leading-none rounded-sm border cursor-pointer transition-[background,transform] duration-150 active:scale-[0.94] text-amber ${
                  n <= stars ? 'bg-[#1d4f38] border-[rgba(255,209,102,0.55)]' : 'bg-[#123024] border-[#2a6c46]'
                }`}
                disabled={sending}
                onClick={() => setStars(n)}
                aria-label={`${n} estrellas`}
              >
                {n <= stars ? '★' : '☆'}
              </button>
            ))}
          </div>
          <input
            className="w-full p-3 mb-[10px] text-[15px] font-sans rounded-sm border border-[#2a6c46] bg-[#0e1b16] text-[#eafff2] focus:outline-none focus:border-[rgba(57,255,126,0.5)]"
            type="text"
            placeholder="Tu nombre"
            value={name}
            disabled={sending}
            maxLength={80}
            onChange={(e) => setName(e.target.value)}
          />
          <textarea
            className="w-full p-3 mb-[10px] text-[15px] font-sans rounded-sm border border-[#2a6c46] bg-[#0e1b16] text-[#eafff2] min-h-[90px] resize-y focus:outline-none focus:border-[rgba(57,255,126,0.5)]"
            placeholder="Tu comentario"
            value={comment}
            disabled={sending}
            maxLength={500}
            onChange={(e) => setComment(e.target.value)}
          />
          <div className="grid gap-[10px]">
            <button
              type="button"
              disabled={sending}
              onClick={send}
              className="w-full p-[14px] text-[15px] rounded-sm border border-[#2a6c46] bg-[#123024] text-[#eafff2] cursor-pointer transition-[background,transform] duration-150 active:bg-[#1d4f38] active:scale-[0.98]"
            >
              Enviar valoración
            </button>
          </div>
        </>
      )}
      {err && <div className="text-[#ff9c9c] mt-2 text-sm">{err}</div>}
    </section>
  );
}
