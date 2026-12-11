import { useEffect, useState } from 'react';
// Runs an async function whenever deps change; ignores stale responses.
export default function useFetch(fn, deps) {
  const [s, set] = useState({ data: null, loading: true, error: null });
  useEffect(() => {
    let live = true;
    set((x) => ({ ...x, loading: true, error: null }));
    fn().then((data) => live && set({ data, loading: false, error: null }))
        .catch((e) => live && set({ data: null, loading: false, error: e.message }));
    return () => { live = false; };
    // eslint-disable-next-line
  }, deps);
  return s;
}
