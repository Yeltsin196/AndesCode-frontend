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

// El cliente real es `api` (openapi-fetch, ver ./api/client.ts), generado a
// partir de backend/openapi.json vía `npm run api:gen`. openapi-fetch
// devuelve {data, error, response} en vez de lanzar — unwrap() lo convierte
// de vuelta al patrón "devuelve o lanza ApiError" que ya usan los callers.
export async function unwrap<T>(
  promise: Promise<{ data?: T; error?: unknown; response: Response }>
): Promise<T> {
  const { data, error, response } = await promise;
  if (error) {
    const message = (error as { error?: string })?.error ?? response.statusText;
    throw new ApiError(message, response.status);
  }
  return data as T;
}
