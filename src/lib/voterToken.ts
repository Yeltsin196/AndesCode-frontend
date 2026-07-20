const VOTER_TOKEN_KEY = 'andescode-voter-token';

// Genera (o reutiliza) un identificador de votante por navegador, persistido
// en localStorage, para que el backend pueda deduplicar por voterToken
// (votos y valoraciones) además del bloqueo local por localStorage.
export function getVoterToken(): string {
  let token = localStorage.getItem(VOTER_TOKEN_KEY);
  if (!token) {
    token = crypto.randomUUID();
    localStorage.setItem(VOTER_TOKEN_KEY, token);
  }
  return token;
}
