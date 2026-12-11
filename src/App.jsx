import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Browse from './pages/Browse.jsx';
import Details from './pages/Details.jsx';
import Search from './pages/Search.jsx';
import Watchlist from './pages/Watchlist.jsx';

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
  window.scrollTo(0, 0);
}, [pathname]);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Browse type="movie" />} />
          <Route path="/tv" element={<Browse type="tv" />} />
          <Route path="/search" element={<Search />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="/:type/:id" element={<Details />} />
          <Route path="*" element={<p className="state">Page not found.</p>} />
        </Routes>
      </main>
      <footer>
        <p>CineScope is an independent project and is not affiliated with IMDb. This product uses the TMDB API but is not endorsed or certified by TMDB. Data and images © TMDB.</p>
      </footer>
    </>
  );
}
