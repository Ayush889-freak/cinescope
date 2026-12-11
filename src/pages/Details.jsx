import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Bookmark, Heart, Check, Share2, Star } from 'lucide-react';
import useFetch from '../hooks/useFetch.js';
import { api, img } from '../services/tmdb.js';
import { useLibrary, keyOf } from '../context/LibraryContext.jsx';
import { toItem, year, rating } from '../utils/format.js';
import { SkeletonRow, ErrorBox } from '../components/Status.jsx';
import PosterCard from '../components/PosterCard.jsx';

export default function Details() {
  const { type, id } = useParams();
  const { lib, has, toggle, toggleWatched, rate, view } = useLibrary();
  const { data: d, loading, error } = useFetch(() => api.details(type, id), [type, id]);
  const [copied, setCopied] = useState(false);
  const [stars, setStars] = useState(0);
  const [review, setReview] = useState('');

  const item = d && toItem(d, type);
  useEffect(() => { if (d) { view(toItem(d, type)); const r = lib.ratings[keyOf({ type, id: d.id })]; setStars(r?.stars || 0); setReview(r?.review || ''); } }, [d?.id]); // eslint-disable-line

  if (loading) return <div className="page"><SkeletonRow /></div>;
  if (error) return <div className="page"><ErrorBox message={error} /></div>;
  if (type !== 'movie' && type !== 'tv') return <div className="page"><ErrorBox message="Unknown media type." /></div>;

  const crew = d.credits?.crew || [];
  const directors = crew.filter((c) => c.job === 'Director').map((c) => c.name);
  const writers = [...new Set(crew.filter((c) => ['Writer', 'Screenplay'].includes(c.job)).map((c) => c.name))];
  const trailer = d.videos?.results?.find((v) => v.site === 'YouTube' && v.type === 'Trailer');
  const runtime = d.runtime || d.episode_run_time?.[0];
  const share = async () => { try { await navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { window.prompt('Copy this link:', window.location.href); } };

  return (
    <article>
      <div className="backdrop" style={d.backdrop_path ? { backgroundImage: `url(${img(d.backdrop_path, 'w1280')})` } : undefined} />
      <div className="page detail">
        <div className="poster-col">{d.poster_path ? <img src={img(d.poster_path, 'w500')} alt={`${item.title} poster`} /> : <div className="noposter big">No poster</div>}</div>
        <div>
          <h1>{item.title} <small>{year(item.date)}</small></h1>
          {d.original_title && d.original_title !== d.title && <p className="muted">Original title: {d.original_title}</p>}
          <p className="meta"><Star size={14} fill="#d9a441" stroke="none" /> {rating(d.vote_average)} ({d.vote_count?.toLocaleString() || 0} votes)
            {runtime ? ` · ${runtime} min` : ''} · {d.original_language?.toUpperCase()}</p>
          <p>{d.genres?.map((g) => <span className="chip" key={g.id}>{g.name}</span>)}</p>
          <p className="overview">{d.overview || 'No overview available.'}</p>
          {directors.length > 0 && <p><b>Director:</b> {directors.join(', ')}</p>}
          {writers.length > 0 && <p><b>Writers:</b> {writers.slice(0, 3).join(', ')}</p>}
          <div className="actions">
            <button className={`btn ${has('watchlist', item) ? 'gold' : ''}`} aria-pressed={has('watchlist', item)} onClick={() => toggle('watchlist', item)}><Bookmark size={16} /> {has('watchlist', item) ? 'In watchlist' : 'Add to watchlist'}</button>
            <button className={`btn ${has('favs', item) ? 'gold' : ''}`} aria-pressed={has('favs', item)} onClick={() => toggle('favs', item)}><Heart size={16} /> Favourite</button>
            <button className={`btn ${lib.watched[keyOf(item)] ? 'gold' : ''}`} aria-pressed={!!lib.watched[keyOf(item)]} onClick={() => toggleWatched(item)}><Check size={16} /> Watched</button>
            <button className="btn" onClick={share}><Share2 size={16} /> {copied ? 'Link copied' : 'Share'}</button>
          </div>
          <form className="review" onSubmit={(e) => { e.preventDefault(); rate(item, stars, review); }}>
            <h3>Your rating</h3>
            <div role="radiogroup" aria-label="Your rating">{[1, 2, 3, 4, 5].map((n) => (
              <button type="button" key={n} role="radio" aria-checked={stars === n} aria-label={`${n} stars`} className="star" onClick={() => setStars(n)}>
                <Star fill={n <= stars ? '#d9a441' : 'none'} stroke="#d9a441" /></button>))}</div>
            <textarea value={review} onChange={(e) => setReview(e.target.value)} placeholder="A short review, just for you" maxLength={500} aria-label="Review" />
            <button className="btn" disabled={!stars}>Save rating</button>
          </form>
        </div>
      </div>
      <div className="page">
        <h2>Cast</h2>
        <div className="row-scroll">{(d.credits?.cast || []).slice(0, 12).map((c) => (
          <div className="card person" key={c.id}>{c.profile_path ? <img src={img(c.profile_path, 'w185')} alt="" loading="lazy" /> : <div className="noposter">No photo</div>}
            <span className="ct">{c.name}</span><span className="cm">{c.character}</span></div>))}</div>
        <h2>Trailer</h2>
        {trailer ? <div className="video"><iframe title="Trailer" loading="lazy" src={`https://www.youtube-nocookie.com/embed/${trailer.key}`} allowFullScreen /></div>
          : <p className="muted">No trailer available from TMDB.</p>}
        {d.recommendations?.results?.length > 0 && <><h2>Recommended</h2>
          <div className="row-scroll">{d.recommendations.results.map((r) => <PosterCard key={r.id} item={r} type={type} />)}</div></>}
      </div>
    </article>
  );
}
