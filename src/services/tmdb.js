// All network access lives here. Components never call fetch directly.
const BASE = 'https://api.themoviedb.org/3';
const TOKEN = import.meta.env.VITE_TMDB_TOKEN;

// Official image CDN base + size names (from TMDB /configuration).
export const img = (path, size = 'w342') => (path ? `https://image.tmdb.org/t/p/${size}${path}` : null);

export async function tmdb(path, params = {}) {
  if (!TOKEN) throw new Error('Missing VITE_TMDB_TOKEN. Add your TMDB token to .env (see README).');
  const url = new URL(BASE + path);
  Object.entries(params).forEach(([k, v]) => v !== '' && v != null && url.searchParams.set(k, v));
  let res;
  try { res = await fetch(url, { headers: { Authorization: `Bearer ${TOKEN}` } }); }
  catch { throw new Error('Network error. Check your connection and try again.'); }
  if (res.status === 429) throw new Error('TMDB rate limit reached. Wait a moment and retry.');
  if (res.status === 401) throw new Error('TMDB rejected the token. Check VITE_TMDB_TOKEN.');
  if (!res.ok) throw new Error(`TMDB error ${res.status}`);
  try { return await res.json(); } catch { throw new Error('TMDB returned an invalid response.'); }
}

export const api = {
  trending: (type = 'movie') => tmdb(`/trending/${type}/week`),
  list: (type, kind, page = 1) => tmdb(`/${type}/${kind}`, { page }),
  discover: (type, params) => tmdb(`/discover/${type}`, params),
  genres: (type) => tmdb(`/genre/${type}/list`),
  search: (query, page = 1) => tmdb('/search/multi', { query, page }),
  details: (type, id) => tmdb(`/${type}/${id}`, { append_to_response: 'credits,videos,recommendations' }),
};
