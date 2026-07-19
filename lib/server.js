// lib/server.js — SOLO se importa desde pages/api/* (nunca llega al navegador).

const MODEL = 'claude-sonnet-4-6';

export async function askClaude({ system, user, maxTokens = 1200 }) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) throw new Error('ANTHROPIC_API_KEY no configurada');
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: maxTokens,
      system,
      messages: [{ role: 'user', content: user }],
    }),
  });
  if (!res.ok) {
    const t = await res.text();
    throw new Error(`API ${res.status}: ${t.slice(0, 200)}`);
  }
  const data = await res.json();
  return (data.content || [])
    .filter((b) => b.type === 'text')
    .map((b) => b.text)
    .join('\n');
}

// ---- Votación: Upstash Redis (REST) con respaldo en memoria ----
const mem = globalThis.__pollMem || (globalThis.__pollMem = {});

function kvEnv() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url, token } : null;
}

async function redis(cmd) {
  const env = kvEnv();
  const res = await fetch(`${env.url}/${cmd.map(encodeURIComponent).join('/')}`, {
    headers: { Authorization: `Bearer ${env.token}` },
  });
  const data = await res.json();
  return data.result;
}

export async function vote(poll, option) {
  const key = `poll:${poll}:${option}`;
  if (kvEnv()) return redis(['INCR', key]);
  mem[key] = (mem[key] || 0) + 1;
  return mem[key];
}

export async function results(poll, nOptions) {
  const counts = [];
  for (let i = 0; i < nOptions; i++) {
    const key = `poll:${poll}:${i}`;
    let v;
    if (kvEnv()) v = await redis(['GET', key]);
    else v = mem[key];
    counts.push(parseInt(v || 0, 10));
  }
  return counts;
}

export async function resetPoll(poll, nOptions) {
  for (let i = 0; i < nOptions; i++) {
    const key = `poll:${poll}:${i}`;
    if (kvEnv()) await redis(['DEL', key]);
    else delete mem[key];
  }
}
