import { useCallback, useEffect, useRef, useState } from 'react';
import { projects } from '../data/portfolioData';
import { projectMedia } from '../lib/site';

const byId = Object.fromEntries(projects.map((p) => [p.id, p]));

// Opened from anywhere via a click on an element with data-case="<project id>".
export default function CaseDialog() {
  const ref = useRef(null);
  const lastFocus = useRef(null);
  const [p, setP] = useState(null);

  const finish = useCallback(() => {
    const d = ref.current;
    if (!d) return;
    d.classList.remove('is-closing');
    if (d.open) d.close();
    document.body.classList.remove('sheet-open');
    lastFocus.current?.focus?.();
  }, []);

  const close = useCallback(() => {
    const d = ref.current;
    if (!d?.open) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return finish();
    d.classList.add('is-closing');
    setTimeout(finish, 380);
  }, [finish]);

  useEffect(() => {
    const onClick = (e) => {
      const t = e.target.closest?.('[data-case]');
      if (!t) return;
      const proj = byId[t.getAttribute('data-case')];
      if (!proj) return;
      e.preventDefault();
      lastFocus.current = t;
      setP(proj);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useEffect(() => {
    const d = ref.current;
    if (!p || !d || d.open) return;
    document.body.classList.add('sheet-open');
    d.showModal();
    d.querySelector('.sheet-inner').scrollTop = 0;
    d.querySelector('.sheet-close').focus();
  }, [p]);

  const media = p && projectMedia[p.id];
  const links = [];
  if (p?.links?.paper) links.push(<a key="paper" className="btn btn-accent" href={p.links.paper} target="_blank" rel="noopener noreferrer">Download the paper <span aria-hidden="true">↗</span></a>);
  if (p?.links?.github) links.push(<a key="gh" className="btn btn-ghost" href={p.links.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>);
  if (p?.links?.demo) links.push(<a key="demo" className="btn btn-ghost" href={p.links.demo} target="_blank" rel="noopener noreferrer">Live demo <span aria-hidden="true">↗</span></a>);

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="sheet-title"
      onCancel={(e) => { e.preventDefault(); close(); }}
      onClick={(e) => { if (e.target === ref.current) close(); }}
    >
      <div className="sheet-inner">
        <button className="sheet-close icon-btn" onClick={close} aria-label="Close case study">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        {p && (
          <div>
            <div className="kicker"><span>{p.badge}</span><span className="dim">Case {p.number}</span></div>
            <h2 id="sheet-title">{p.title}</h2>
            {media && (
              <figure className={`sheet-hero${media.fit === 'contain' ? ' fit-contain' : ''}`} style={media.dark ? { background: '#050608' } : undefined}>
                <img src={media.src} alt={p.title} style={media.dark ? { background: '#050608' } : undefined} />
              </figure>
            )}
            <section className="sheet-sec"><h3>Overview</h3><div><p>{p.description}</p></div></section>
            {p.problem && <section className="sheet-sec"><h3>Problem</h3><div><p>{p.problem}</p></div></section>}
            {p.solution && <section className="sheet-sec"><h3>Approach</h3><div><p>{p.solution}</p></div></section>}
            {p.results?.length > 0 && (
              <section className="sheet-sec"><h3>Outcomes</h3><div><ul>{p.results.map((r) => <li key={r}>{r}</li>)}</ul></div></section>
            )}
            <section className="sheet-sec"><h3>Stack</h3><div><div className="chips">{p.techTags.map((t) => <span className="chip" key={t}>{t}</span>)}</div></div></section>
            {p.confidentialNote && <section className="sheet-sec"><h3>Note</h3><div><p className="sheet-note">{p.confidentialNote}</p></div></section>}
            {links.length > 0 && <div className="sheet-actions">{links}</div>}
          </div>
        )}
      </div>
    </dialog>
  );
}
