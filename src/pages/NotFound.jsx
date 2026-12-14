import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="page-hero nf">
      <div className="wrap">
        <span className="mono dim">Error 404 · no signal</span>
        <h1 className="page-title">Lost the <span className="serif">carrier.</span></h1>
        <p className="page-lede">That page doesn’t exist, or it moved during the redesign.</p>
        <div className="hero-cta"><Link to="/" className="btn btn-accent">Back home <span aria-hidden="true">→</span></Link><Link to="/journey" className="btn btn-ghost">Take the journey</Link></div>
      </div>
    </section>
  );
}
