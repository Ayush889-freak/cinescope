import { NavLink, Link } from 'react-router-dom';
import { Search } from 'lucide-react';

export function Logo() {
  // Original mark: a film-gate aperture with a gold lens-dot.
  return (
    <Link to="/" className="logo" aria-label="CineScope home">
      <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
        <rect x="1.5" y="3.5" width="23" height="19" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M6 3.5v19M20 3.5v19" stroke="currentColor" strokeWidth="1.6"/>
        <circle cx="13" cy="13" r="3.2" fill="#d9a441"/>
      </svg>
      <span>Cine<b>Scope</b></span>
    </Link>
  );
}

export default function Navbar() {
  return (
    <header className="nav">
      <Logo />
      <nav aria-label="Main">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/movies">Movies</NavLink>
        <NavLink to="/tv">TV Shows</NavLink>
        <NavLink to="/watchlist">Watchlist</NavLink>
      </nav>
      <NavLink to="/search" className="icon-btn" aria-label="Search"><Search size={20} /></NavLink>
    </header>
  );
}
