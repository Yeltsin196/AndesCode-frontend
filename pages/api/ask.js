// POST /api/ask — preguntas sobre el Plan Estratégico (memoria organizacional)
// y generación del acta (minuta) de la sesión.
import { askClaude } from '../../lib/server';
import planDoc from '../../lib/planContext';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST' });
  const { question, mode, notas } = req.body || {};
  try {
    let system, user;
    if (mode === 'minuta') {
      system = `Eres el asistente de documentación de NexaWorks INC. Generas actas de reunión
concisas y profesionales en español, en texto plano (sin markdown), con secciones:
SESIÓN, ASISTENTES, TEMAS TRATADOS, PARTICIPACIÓN DE LA AUDIENCIA, ACUERDOS Y PRÓXIMOS PASOS.
Basa el acta ÚNICAMENTE en las notas provistas; si falta un dato, omítelo sin inventarlo.`;
      user = `Notas tomadas en vivo durante la defensa del Plan Estratégico NexaWorks (UNET, Maestría en Informática):\n${(notas || []).map((n, i) => `${i + 1}. ${n}`).join('\n') || '(sin notas registradas)'}\n\nGenera el acta de la sesión.`;
    } else {
      system = `Eres la memoria organizacional de NexaWorks INC. Respondes en español, en texto
plano (sin markdown), de forma concisa (máximo ~150 palabras). Respondes ÚNICAMENTE con base en
el Plan Estratégico provisto; si algo no está en el documento, dilo explícitamente.
Documento:\n${planDoc}`;
      user = String(question || '').slice(0, 500);
    }
    const text = await askClaude({ system, user });
    res.status(200).json({ text });
  } catch (e) {
    res.status(502).json({ error: e.message });
  }
}
