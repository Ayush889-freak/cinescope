export const year = (d) => (d ? d.slice(0, 4) : '—');
export const rating = (n) => (n ? n.toFixed(1) : 'NR');
// Minimal shape we persist for a title.
export const toItem = (d, type) => ({
  id: d.id, type: d.media_type || type, title: d.title || d.name,
  poster: d.poster_path, date: d.release_date || d.first_air_date || '',
});
