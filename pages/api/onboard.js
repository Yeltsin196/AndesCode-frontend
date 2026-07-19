// POST /api/onboard — la escena estrella: onboarding de un integrante nuevo.
// body: { question, context: 'con' | 'sin', repoOverride?: {name, files[]} }
import { askClaude } from '../../lib/server';
import repos from '../../lib/repoContext.json';

function buildContext(repoOverride) {
  if (repoOverride && Array.isArray(repoOverride.files)) {
    const files = repoOverride.files
      .slice(0, 12)
      .map((f) => `--- ${f.path} ---\n${String(f.content).slice(0, 6000)}`)
      .join('\n\n');
    return `Repositorio: ${repoOverride.name}\n\n${files}`;
  }
  const dump = (r) =>
    r.files.map((f) => `--- ${f.path} ---\n${f.content}`).join('\n\n');
  return `PROYECTO "TesloShop" (cliente del portafolio NexaWorks). Dos repositorios:

[REPO BACKEND] ${repos.backend.name}
${dump(repos.backend)}

[REPO FRONTEND] ${repos.frontend.name}
${dump(repos.frontend)}`;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST' });
  const { question, context, repoOverride } = req.body || {};
  const q = String(question || '').slice(0, 400);
  try {
    let system, user;
    if (context === 'sin') {
      system = `Eres un asistente de programación. Respondes en español, texto plano, máximo
~90 palabras. NO tienes acceso a ningún repositorio ni documentación del proyecto del usuario:
responde solo de forma genérica y ADVIERTE claramente que sin el contexto del proyecto no puedes
señalar archivos, funciones ni líneas concretas, y que cualquier detalle sería una suposición.`;
      user = `Soy un desarrollador que acaba de rotar al proyecto "TesloShop". ${q}`;
    } else {
      system = `Eres Claude Code asistiendo el ONBOARDING de un desarrollador que acaba de rotar
al proyecto. Respondes en español, texto plano (sin markdown), conciso (máximo ~140 palabras).
Reglas estrictas:
1) Responde ÚNICAMENTE con base en los archivos provistos.
2) Cita SIEMPRE las rutas de archivo exactas (y funciones/clases) donde está la respuesta.
3) Si algo NO está en los archivos provistos, dilo explícitamente ("ese módulo no existe en
   este repositorio") — jamás lo inventes.
Contexto del proyecto:\n${buildContext(repoOverride)}`;
      user = q;
    }
    const text = await askClaude({ system, user });
    res.status(200).json({ text });
  } catch (e) {
    res.status(502).json({ error: e.message });
  }
}
