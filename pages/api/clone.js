// GET /api/clone?url=https://github.com/owner/repo
// Demo secundaria: descarga hasta 10 archivos fuente pequeños de un repo público.
// Si el repo es grande o falla, devuelve un error elegante (el fallback lo maneja la UI).

const EXT = ['.js', '.jsx', '.ts', '.tsx', '.py', '.go', '.rb', '.java', '.cs', '.php', '.md'];
const MAX_FILES = 10;
const MAX_FILE_BYTES = 8000;
const MAX_TOTAL = 50000;

export default async function handler(req, res) {
  const url = String(req.query.url || '');
  const m = url.match(/github\.com\/([\w.-]+)\/([\w.-]+)/);
  if (!m) return res.status(400).json({ error: 'URL de GitHub inválida (github.com/usuario/repo)' });
  const [, owner, repo] = m;
  const gh = (u) =>
    fetch(u, { headers: { 'User-Agent': 'nexaworks-demo', Accept: 'application/vnd.github+json' } });
  try {
    const info = await gh(`https://api.github.com/repos/${owner}/${repo}`);
    if (!info.ok) throw new Error(`repositorio no accesible (${info.status})`);
    const meta = await info.json();
    const branch = meta.default_branch || 'main';
    const treeRes = await gh(
      `https://api.github.com/repos/${owner}/${repo}/git/trees/${branch}?recursive=1`
    );
    if (!treeRes.ok) throw new Error(`no se pudo listar el árbol (${treeRes.status})`);
    const tree = await treeRes.json();
    const candidates = (tree.tree || [])
      .filter(
        (n) =>
          n.type === 'blob' &&
          n.size > 100 &&
          n.size < MAX_FILE_BYTES &&
          EXT.some((e) => n.path.endsWith(e)) &&
          !/test|spec|\.min\.|dist\/|node_modules|vendor\//i.test(n.path)
      )
      .sort((a, b) => b.size - a.size)
      .slice(0, MAX_FILES);
    if (!candidates.length) throw new Error('no se encontraron archivos fuente analizables');
    const files = [];
    let total = 0;
    for (const c of candidates) {
      const raw = await fetch(
        `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${c.path}`
      );
      if (!raw.ok) continue;
      const content = await raw.text();
      total += content.length;
      if (total > MAX_TOTAL) break;
      files.push({ path: c.path, content });
    }
    if (!files.length) throw new Error('no se pudieron descargar archivos');
    res.status(200).json({ name: `${owner}/${repo} (rama ${branch})`, files });
  } catch (e) {
    res.status(502).json({
      error:
        `${e.message}. En NexaWorks, un repositorio así pasaría primero por el proceso de ` +
        `curaduría de contexto del Plan 3 antes del análisis.`,
    });
  }
}
