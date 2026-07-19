// POST /api/audit — auditoría técnica automatizada (Plan 4).
// body: { target: 'backend' | 'frontend', repoOverride?: {name, files[]} }
import { askClaude } from '../../lib/server';
import repos from '../../lib/repoContext.json';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST' });
  const { target, repoOverride } = req.body || {};
  try {
    let name, files;
    if (repoOverride && Array.isArray(repoOverride.files)) {
      name = repoOverride.name;
      files = repoOverride.files.slice(0, 12).map((f) => ({
        path: f.path,
        content: String(f.content).slice(0, 6000),
      }));
    } else {
      const repo = repos[target === 'frontend' ? 'frontend' : 'backend'];
      name = repo.name;
      files = repo.files;
    }
    const ctx = files.map((f) => `--- ${f.path} ---\n${f.content}`).join('\n\n');
    const system = `Eres el módulo de AUDITORÍA TÉCNICA de NexaWorks INC (filtro previo de
inversión del Plan 4). Analizas el código provisto y produces un informe en español, texto
plano (sin markdown), con EXACTAMENTE este formato:

INFORME DE AUDITORÍA TÉCNICA — <nombre del repo>
RESUMEN: <2 líneas>
HALLAZGOS (máximo 5, ordenados por severidad):
  [ALTA|MEDIA|BAJA] <hallazgo> — <archivo:referencia>
DEUDA TÉCNICA ESTIMADA: <baja|media|alta> — <justificación de 1 línea>
RECOMENDACIÓN AL COMITÉ: <1-2 líneas. Recuerda: la IA asiste, el comité decide.>

Reglas: solo hallazgos verificables en el código provisto, citando archivos reales.
Si el contexto es parcial, indícalo en el resumen.`;
    const user = `Repositorio: ${name}\n\nCódigo:\n${ctx}\n\nGenera el informe.`;
    const text = await askClaude({ system, user, maxTokens: 900 });
    res.status(200).json({ text });
  } catch (e) {
    res.status(502).json({ error: e.message });
  }
}
