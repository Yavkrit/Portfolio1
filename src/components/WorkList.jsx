import { projectMedia, pad } from '../lib/site';

const ICONS = {
  'bar-chart': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18" /><path d="M7 15l4-4 3 3 5-6" /></svg>,
  network: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><circle cx="5" cy="6" r="2" /><circle cx="5" cy="18" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="6" r="2" /><circle cx="19" cy="18" r="2" /><path d="M7 7l3.5 3.5M7 17l3.5-3.5M13.5 10.5L17 7M13.5 13.5L17 17" /></svg>,
  activity: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M2 12h3l2-6 4 12 3-9 2 3h6" /></svg>,
};

export function Cases({ items }) {
  return (
    <div className="work">
      {items.map((p, i) => {
        const m = projectMedia[p.id];
        return (
          <article className="case" data-reveal key={p.id}>
            <button className={`case-media${m?.fit === 'contain' ? ' fit-contain' : ''}`} data-case={p.id} aria-label={`Read case study: ${p.title}`}
              style={m?.dark ? { background: '#050608' } : undefined}>
              {m ? <img src={m.src} alt={p.title} loading="lazy" decoding="async" style={m.dark ? { background: '#050608' } : undefined} />
                : <div className="viz">{ICONS.activity}</div>}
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
        );
      })}
    </div>
  );
}

export function Capstones({ items }) {
  return (
    <div className="caps">
      {items.map((p, i) => (
        <button className="cap" data-case={p.id} data-reveal style={{ '--d': `${i * 0.08}s` }} key={p.id}>
          <span className="cap-ico">{ICONS[p.icon] || ICONS['bar-chart']}</span>
          <h4>{p.title}</h4>
          <p>{p.problem}</p>
          <span className="cap-foot"><span>{p.badge}</span><span className="arr">→</span></span>
        </button>
      ))}
    </div>
  );
}
