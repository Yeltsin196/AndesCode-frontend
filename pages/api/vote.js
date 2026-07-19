import { vote } from '../../lib/server';
import { POLLS } from '../../lib/plan';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST' });
  const { poll, option } = req.body || {};
  const p = POLLS[String(poll)];
  const idx = parseInt(option, 10);
  if (!p || isNaN(idx) || idx < 0 || idx >= p.opciones.length)
    return res.status(400).json({ error: 'voto inválido' });
  try {
    await vote(p.id, idx);
    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(502).json({ error: e.message });
  }
}
