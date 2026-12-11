import { useEffect, useState } from 'react';
import useFetch from '../hooks/useFetch.js';
import { api } from '../services/tmdb.js';
import PosterCard from '../components/PosterCard.jsx';
import { SkeletonRow, ErrorBox, Empty } from '../components/Status.jsx';

const SORTS = { movie: { 'popularity.desc': 'Popularity', 'vote_average.desc': 'Rating', 'primary_release_date.desc': 'Release date' },
                tv: { 'popularity.desc': 'Popularity', 'vote_average.desc': 'Rating', 'first_air_date.desc': 'First air date' } };

// Discovery page for movies or TV: genre, year, sort and "load more".
export default function Browse({ type }) {
  const [genre, setGenre] = useState('');
  const [yr, setYr] = useState('');
  const [sort, setSort] = useState('popularity.desc');
  const [page, setPage] = useState(1);
  const [items, setItems] = useState([]);
  const genres = useFetch(() => api.genres(type), [type]);

  // Reset when the page type or filters change.
  useEffect(() => { setPage(1); setItems([]); setGenre(''); setYr(''); setSort('popularity.desc'); }, [type]);
  useEffect(() => { setPage(1); setItems([]); }, [genre, yr, sort]);

  const res = useFetch(() => api.discover(type, {
    page, with_genres: genre, sort_by: sort, 'vote_count.gte': sort.startsWith('vote') ? 200 : '',
    [type === 'movie' ? 'primary_release_year' : 'first_air_date_year']: yr,
  }), [type, page, genre, yr, sort]);

  useEffect(() => { if (res.data) setItems((prev) => (page === 1 ? res.data.results : [...prev, ...res.data.results])); }, [res.data]);

  const years = Array.from({ length: 40 }, (_, i) => new Date().getFullYear() + 1 - i);
  return (
    <section className="page">
      <h1>{type === 'movie' ? 'Movies' : 'TV Shows'}</h1>
      <div className="filters">
        <label>Genre <select value={genre} onChange={(e) => setGenre(e.target.value)}><option value="">All</option>
          {genres.data?.genres.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}</select></label>
        <label>Year <select value={yr} onChange={(e) => setYr(e.target.value)}><option value="">Any</option>
          {years.map((y) => <option key={y}>{y}</option>)}</select></label>
        <label>Sort <select value={sort} onChange={(e) => setSort(e.target.value)}>
          {Object.entries(SORTS[type]).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
      </div>
      {res.error && <ErrorBox message={res.error} />}
      {!res.loading && !res.error && items.length === 0 && <Empty title="Nothing matches" text="Try a different genre or year." />}
      <div className="grid">{items.map((i) => <PosterCard key={i.id} item={i} type={type} />)}</div>
      {res.loading && <SkeletonRow />}
      {!res.loading && res.data && page < res.data.total_pages && page < 500 &&
        <button className="btn center" onClick={() => setPage(page + 1)}>Load more</button>}
    </section>
  );
}
