// GET /api/list — índice de archivos del contexto curado (para `ls`)
import repos from '../../lib/repoContext.json';

export default function handler(req, res) {
  res.status(200).json({
    backend: { name: repos.backend.name, paths: repos.backend.files.map((f) => f.path) },
    frontend: { name: repos.frontend.name, paths: repos.frontend.files.map((f) => f.path) },
  });
}
