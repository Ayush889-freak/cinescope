import { createContext, useContext, useEffect, useState } from 'react';

// Everything personal lives in one LocalStorage key.
const KEY = 'cinescope:v1';
const blank = { watchlist: [], favs: [], watched: {}, ratings: {}, recent: [], searches: [] };
const load = () => { try { return { ...blank, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return blank; } };
export const keyOf = (i) => `${i.type}-${i.id}`;

const Ctx = createContext();
export const useLibrary = () => useContext(Ctx);

export function LibraryProvider({ children }) {
  const [lib, setLib] = useState(load);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(lib)); } catch { /* storage full/blocked */ } }, [lib]);

  const has = (list, item) => lib[list].some((x) => keyOf(x) === keyOf(item));
  const toggle = (list, item) => setLib((l) => ({
    ...l, [list]: has(list, item) ? l[list].filter((x) => keyOf(x) !== keyOf(item)) : [item, ...l[list]],
  }));
  const toggleWatched = (item) => setLib((l) => {
    const w = { ...l.watched };
    if (w[keyOf(item)]) delete w[keyOf(item)]; else w[keyOf(item)] = new Date().toISOString();
    return { ...l, watched: w };
  });
  const rate = (item, stars, review) => setLib((l) => ({ ...l, ratings: { ...l.ratings, [keyOf(item)]: { stars, review, item } } }));
  const view = (item) => setLib((l) => ({ ...l, recent: [item, ...l.recent.filter((x) => keyOf(x) !== keyOf(item))].slice(0, 20) }));
  const addSearch = (q) => setLib((l) => ({ ...l, searches: [q, ...l.searches.filter((s) => s !== q)].slice(0, 8) }));
  const clearSearches = () => setLib((l) => ({ ...l, searches: [] }));

  return <Ctx.Provider value={{ lib, has, toggle, toggleWatched, rate, view, addSearch, clearSearches }}>{children}</Ctx.Provider>;
}
