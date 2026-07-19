const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

// Error enriquecido con el status HTTP: permite a callers como ParticipaApp
// distinguir un 409 (voto duplicado, no es un fallo real) de un error genérico,
// sin romper a quienes solo leen `.message` (comportamiento previo intacto).
export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function callApi<T = any>(path: string, body?: unknown): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: body ? 'POST' : 'GET',
    headers: body ? { 'content-type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new ApiError(data.error || res.statusText, res.status);
  return data;
}
