import { Link, useNavigate } from 'react-router-dom';
import { Shuffle, Star } from 'lucide-react';
import useFetch from '../hooks/useFetch.js';
import { api, img } from '../services/tmdb.js';
import { useLibrary } from '../context/LibraryContext.jsx';
import Row from '../components/Row.jsx';
import PosterCard from '../components/PosterCard.jsx';
import { ErrorBox } from '../components/Status.jsx';
import { year, rating } from '../utils/format.js';

export default function Home() {
  const nav = useNavigate();
  const { lib } = useLibrary();
  const trending = useFetch(() => api.trending('movie'), []);
  const popular = useFetch(() => api.list('movie', 'popular'), []);
  const top = useFetch(() => api.list('movie', 'top_rated'), []);
  const upcoming = useFetch(() => api.list('movie', 'upcoming'), []);
  const tv = useFetch(() => api.list('tv', 'popular'), []);

  const hero = trending.data?.results?.[0];
  // Surprise me: pick a random title from what's already loaded (live data).
  const surprise = () => {
    const pool = [...(trending.data?.results || []), ...(popular.data?.results || [])];
    if (pool.length) { const p = pool[Math.floor(Math.random() * pool.length)]; nav(`/movie/${p.id}`); }
  };

  return (
    <>
      {trending.error ? <ErrorBox message={trending.error} /> : (
        <section className="hero" style={hero ? { backgroundImage: `url(${img(hero.backdrop_path, 'w1280')})` } : undefined}>
          <div className="hero-shade">
            {hero ? (<>
              <p className="kicker">Trending this week</p>
              <h1>{hero.title}</h1>
              <p className="meta"><Star size={14} fill="#d9a441" stroke="none" /> {rating(hero.vote_average)} · {year(hero.release_date)}</p>
              <p className="overview">{hero.overview}</p>
              <div className="actions">
                <Link className="btn gold" to={`/movie/${hero.id}`}>View details</Link>
                <button className="btn" onClick={surprise}><Shuffle size={16} /> Surprise me</button>
              </div>
            </>) : <div className="skel" style={{ height: 200, width: '60%' }} />}
          </div>
        </section>
      )}
      <Row title="Trending movies" state={trending} type="movie" />
      {lib.recent.length > 0 && (
        <section className="row"><div className="row-head"><h2>Continue exploring</h2></div>
          <div className="row-scroll">{lib.recent.map((i) => <PosterCard key={`${i.type}${i.id}`} item={{ ...i, poster_path: i.poster, release_date: i.date, media_type: i.type }} />)}</div>
        </section>
      )}
      <Row title="Popular movies" state={popular} type="movie" />
      <Row title="Top rated" state={top} type="movie" />
      <Row title="Upcoming" state={upcoming} type="movie" />
      <Row title="Popular TV shows" state={tv} type="tv" />
    </>
  );
}
