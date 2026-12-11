# CineScope

A movie and TV discovery app built with React, Vite and the TMDB API. Not affiliated with IMDb.

## 1. Get TMDB access
1. Create a free account at https://www.themoviedb.org/signup.
2. Go to Settings → API and request a developer key (personal/non-commercial use).
3. Copy the **API Read Access Token** (the long "v4" token).

## 2. Run locally
```bash
npm install
cp .env.example .env     # then paste your token after VITE_TMDB_TOKEN=
npm run dev
```
`.env` is git-ignored. Never commit it.

## 3. How it works
- **API layer:** `src/services/tmdb.js` is the only file that calls TMDB. It adds the auth header, builds image URLs from TMDB's official CDN path, and turns 401, 429, network and bad-JSON failures into readable errors.
- **Data hook:** `useFetch` runs a request when its inputs change and ignores out-of-date responses. Pages show skeletons while loading and error boxes on failure.
- **LocalStorage:** `LibraryContext` keeps the watchlist, favourites, watched dates, ratings/reviews, recently viewed and recent searches in one key, `cinescope:v1`. State is read on startup and written on every change.
- **Search:** input is debounced 450 ms (`useDebounce`), then sent to TMDB `/search/multi`. Movie/TV/person filters apply to those results.

## 4. Security
Vite exposes `VITE_*` variables in the built JavaScript, so anyone can read the token in the browser. That is fine for learning. For production, put the token in a small serverless function (Netlify/Vercel/Cloudflare) that forwards requests to TMDB, and point `BASE` in `tmdb.js` at that function.

## 5. Deploy
`npm run build` outputs `dist/`. On Vercel or Netlify, import the repo, set the build command `npm run build`, output `dist`, add the env var, and add a rewrite of all paths to `/index.html` so React Router deep links work.

## 6. Attribution
"This product uses the TMDB API but is not endorsed or certified by TMDB." This notice is in the site footer. Keep it, and add the TMDB logo if you publish.

## Not yet built
My Ratings page, diary, profile/avatar, Wrapped, mood finder, hidden gems, franchise/actor/director pages, comparison, runtime filter, spoiler-free mode and theme switch. Ratings, watched dates and favourites are already saved, so those pages only need UI.
