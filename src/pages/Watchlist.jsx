import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dices, Check, Trash2 } from 'lucide-react';
import { useLibrary, keyOf } from '../context/LibraryContext.jsx';
import PosterCard from '../components/PosterCard.jsx';
import { Empty } from '../components/Status.jsx';

export default function Watchlist() {
  const { lib, toggle, toggleWatched } = useLibrary();
  const nav = useNavigate();
  const [tab, setTab] = useState('movie');
  const list = lib.watchlist.filter((i) => i.type === tab);
  // Movie Night Picker: random unwatched title from the saved list.
  const pick = () => {
    const pool = lib.watchlist.filter((i) => !lib.watched[keyOf(i)]);
    if (pool.length) { const p = pool[Math.floor(Math.random() * pool.length)]; nav(`/${p.type}/${p.id}`); }
  };
  const watchedCount = lib.watchlist.filter((i) => lib.watched[keyOf(i)]).length;

  if (!lib.watchlist.length) return <section className="page"><h1>Watchlist</h1>
    <Empty title="Your watchlist is empty" text="Save films and shows you want to see and they’ll wait here." to="/movies" cta="Find something to watch" /></section>;
  return (
    <section className="page">
      <h1>Watchlist</h1>
      <p className="muted">{lib.watchlist.length} saved · {watchedCount} watched</p>
      <div className="filters">
        <button className={`btn ${tab === 'movie' ? 'gold' : ''}`} onClick={() => setTab('movie')}>Movies</button>
        <button className={`btn ${tab === 'tv' ? 'gold' : ''}`} onClick={() => setTab('tv')}>TV Shows</button>
        <button className="btn" onClick={pick}><Dices size={16} /> Movie night picker</button>
      </div>
      {list.length === 0 && <Empty title={`No ${tab === 'movie' ? 'movies' : 'shows'} saved`} text="Switch tabs or browse for more." />}
      <div className="grid">{list.map((i) => (
        <div key={keyOf(i)} className="wl">
          <PosterCard item={{ ...i, poster_path: i.poster, release_date: i.date, media_type: i.type }} />
          <div className="wl-actions">
            <button className={`btn small ${lib.watched[keyOf(i)] ? 'gold' : ''}`} onClick={() => toggleWatched(i)}><Check size={14} /> {lib.watched[keyOf(i)] ? 'Watched' : 'Mark watched'}</button>
            <button className="icon-btn" aria-label={`Remove ${i.title}`} onClick={() => toggle('watchlist', i)}><Trash2 size={16} /></button>
          </div>
        </div>))}</div>
    </section>
  );
}
