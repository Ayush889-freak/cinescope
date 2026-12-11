import { Link } from 'react-router-dom';
export const SkeletonRow = ({ n = 7 }) => (
  <div className="row-scroll" aria-busy="true">{Array.from({ length: n }, (_, i) => <div key={i} className="skel card" />)}</div>
);
export const ErrorBox = ({ message }) => <div className="state error" role="alert"><strong>Couldn’t load data.</strong><p>{message}</p></div>;
export const Empty = ({ title, text, to, cta }) => (
  <div className="state"><h3>{title}</h3><p>{text}</p>{to && <Link className="btn gold" to={to}>{cta}</Link>}</div>
);
