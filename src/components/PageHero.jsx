import { Link } from 'react-router-dom';

export default function PageHero({ title, accent, lede, children }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <Link to="/" className="back">← Home</Link>
        <h1 className="page-title">{title}{accent && <> <span className="serif">{accent}</span></>}</h1>
        {lede && <p className="page-lede">{lede}</p>}
        {children}
      </div>
    </section>
  );
}
