// GET /api/file?path=... — devuelve un archivo curado (para el comando `cat`)
import repos from '../../lib/repoContext.json';

export default function handler(req, res) {
  const q = String(req.query.path || '').toLowerCase();
  for (const repo of ['backend', 'frontend']) {
    const hit = repos[repo].files.find(
      (f) => f.path.toLowerCase() === q || f.path.toLowerCase().endsWith(q)
    );
    if (hit) return res.status(200).json({ repo, path: hit.path, content: hit.content });
  }
  res.status(404).json({ error: 'archivo no encontrado en el contexto curado' });
}
