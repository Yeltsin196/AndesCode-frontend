import { results, resetPoll } from '../../lib/server';
import { POLLS } from '../../lib/plan';

export default async function handler(req, res) {
  const { poll, reset } = req.query;
  const p = POLLS[String(poll)];
  if (!p) return res.status(400).json({ error: 'poll inválido' });
  try {
    if (reset === '1') {
      await resetPoll(p.id, p.opciones.length);
      return res.status(200).json({ ok: true });
    }
    const counts = await results(p.id, p.opciones.length);
    res.status(200).json({ pregunta: p.pregunta, opciones: p.opciones, counts });
  } catch (e) {
    res.status(502).json({ error: e.message });
  }
}
