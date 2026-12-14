import Infographic from './Infographic';
import { pad } from '../lib/site';

export function Cases({ items }) {
  return (
    <div className="work">
      {items.map((p, i) => (
          <article className="case" data-reveal key={p.id}>
            <button className="case-media case-ig glass" data-case={p.id} aria-label={`Read case study: ${p.title}`}>
              <span className="case-ig-n" aria-hidden="true">{pad(i + 1)}</span>
              <Infographic id={p.id} />
            </button>
            <div className="case-text">
              <div className="case-idx"><span>{pad(i + 1)}</span><span className="dim">{p.badge}</span></div>
              <h3>{p.title}</h3>
              <p className="case-overview">{p.description}</p>
              <div className="chips">
                {p.isFlagship && <span className="tag tag-accent">Flagship · in progress</span>}
                {p.techTags.slice(0, 6).map((t) => <span className="chip" key={t}>{t}</span>)}
              </div>
              <div className="case-actions">
                <button className="link-arrow" data-case={p.id}>Read the case study <span aria-hidden="true">→</span></button>
              </div>
            </div>
          </article>
      ))}
    </div>
  );
}

export function Capstones({ items }) {
  return (
    <div className="caps">
      {items.map((p, i) => (
        <button className="cap" data-case={p.id} data-reveal style={{ '--d': `${i * 0.08}s` }} key={p.id}>
          <span className="cap-ig"><Infographic id={p.id} /></span>
          <h4>{p.title}</h4>
          <p>{p.problem}</p>
          <span className="cap-foot"><span>{p.badge}</span><span className="arr">→</span></span>
        </button>
      ))}
    </div>
  );
}
