import { Link } from 'react-router-dom';
import { img } from '../services/tmdb.js';
import { year, toItem } from '../utils/format.js';

export default function PosterCard({ item, type }) {
  const t = toItem(item, type);
  const src = img(t.poster, 'w342');
  return (
    <Link to={`/${t.type}/${t.id}`} className="card">
      {src ? <img src={src} alt="" loading="lazy" /> : <div className="noposter">No poster</div>}
      <span className="ct">{t.title}</span>
      <span className="cm">{year(t.date)} · {t.type === 'tv' ? 'TV' : 'Movie'}</span>
    </Link>
  );
}
