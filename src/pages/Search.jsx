import { useEffect, useState } from 'react';
import useDebounce from '../hooks/useDebounce.js';
import { api, img } from '../services/tmdb.js';
import { useLibrary } from '../context/LibraryContext.jsx';
import PosterCard from '../components/PosterCard.jsx';
import { ErrorBox, Empty } from '../components/Status.jsx';

export default function Search() {
  const { lib, addSearch, clearSearches } = useLibrary();
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('all');
  const [state, setState] = useState({ results: [], loading: false, error: null });
  const dq = useDebounce(q.trim(), 450); // wait until typing pauses before calling TMDB

  useEffect(() => {
    if (dq.length < 2) { setState({ results: [], loading: false, error: null }); return; }
    let live = true;
    setState((s) => ({ ...s, loading: true, error: null }));
    api.search(dq).then((r) => { if (live) { setState({ results: r.results, loading: false, error: null }); addSearch(dq); } })
      .catch((e) => live && setState({ results: [], loading: false, error: e.message }));
    return () => { live = false; };
  }, [dq]); // eslint-disable-line

  const shown = state.results.filter((r) => filter === 'all' || r.media_type === filter);
  return (
    <section className="page">
      <h1>Search</h1>
      <input className="search" autoFocus type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Movies, TV shows, people" aria-label="Search" />
      <div className="filters">{['all', 'movie', 'tv', 'person'].map((f) => (
        <button key={f} className={`btn ${filter === f ? 'gold' : ''}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f === 'all' ? 'All' : f === 'tv' ? 'TV' : f[0].toUpperCase() + f.slice(1)}</button>))}</div>
      {!q && lib.searches.length > 0 && (<div><p className="muted">Recent searches <button className="link" onClick={clearSearches}>Clear</button></p>
        {lib.searches.map((s) => <button key={s} className="chip" onClick={() => setQ(s)}>{s}</button>)}</div>)}
      {state.error && <ErrorBox message={state.error} />}
      {state.loading && <p className="muted" role="status">Searching…</p>}
      {dq.length >= 2 && !state.loading && !state.error && shown.length === 0 && <Empty title="No results" text={`Nothing found for “${dq}”.`} />}
      <div className="grid">{shown.map((r) => r.media_type === 'person'
        ? <div className="card person" key={r.id}>{r.profile_path ? <img src={img(r.profile_path, 'w185')} alt="" loading="lazy" /> : <div className="noposter">No photo</div>}<span className="ct">{r.name}</span><span className="cm">Person · {r.known_for_department}</span></div>
        : <PosterCard key={`${r.media_type}${r.id}`} item={r} />)}</div>
    </section>
  );
}
