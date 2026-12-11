import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import PosterCard from './PosterCard.jsx';
import { SkeletonRow, ErrorBox } from './Status.jsx';

// Horizontal carousel with keyboard-focusable arrow buttons.
export default function Row({ title, state, type }) {
  const ref = useRef();
  const scroll = (dir) => ref.current.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: 'smooth' });
  return (
    <section className="row">
      <div className="row-head">
        <h2>{title}</h2>
        <div>
          <button className="icon-btn" aria-label={`Scroll ${title} left`} onClick={() => scroll(-1)}><ChevronLeft /></button>
          <button className="icon-btn" aria-label={`Scroll ${title} right`} onClick={() => scroll(1)}><ChevronRight /></button>
        </div>
      </div>
      {state.loading ? <SkeletonRow /> : state.error ? <ErrorBox message={state.error} /> : (
        <div className="row-scroll" ref={ref}>
          {state.data.results.map((r) => <PosterCard key={r.id} item={r} type={type} />)}
        </div>
      )}
    </section>
  );
}
