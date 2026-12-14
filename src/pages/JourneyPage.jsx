import { useState } from 'react';
import PcbJourney from '../components/PcbJourney';
import SectionHead from '../components/SectionHead';
import { experienceList, education, leadershipList } from '../data/portfolioData';

const typeOf = (x) => (/research|acsir/i.test(x.organization) ? 'Research' : /vivo|dbg/i.test(x.organization) ? 'Internship' : 'Industry');

function Item({ x, i }) {
  const [open, setOpen] = useState(i === 0);
  const id = `xp-${i}`;
  const type = typeOf(x);
  return (
    <article className={`xp-item${open ? ' is-open' : ''}`} data-reveal style={{ '--d': `${i * 0.06}s` }}>
      <button className="xp-head" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        <span className="xp-period">{x.duration}</span>
        <span className="xp-role">{x.role}<span className="xp-co">{x.organization}</span></span>
        <span className={`tag${type === 'Research' ? ' tag-accent' : ''}`}>{type}</span>
        <span className="xp-toggle" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
        </span>
      </button>
      <div className="xp-panel" id={id} role="region">
        <div>
          <div className="xp-body">
            <div>
              {x.supervisor && <p className="xp-desc"><span className="mono dim">Supervisor&nbsp;&nbsp;</span>{x.supervisor}</p>}
              {x.clients && <p className="xp-desc"><span className="mono dim">Clients&nbsp;&nbsp;</span>{x.clients.join(' · ')}</p>}
              <ul className="xp-points">{x.skills.map((s) => <li key={s}>{s}</li>)}</ul>
              <div className="chips">{x.tech.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
              {x.note && <p className="xp-note">{x.note}</p>}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function JourneyPage() {
  return (
    <>
      <PcbJourney />
      <section className="section" id="experience">
        <div className="wrap">
          <SectionHead num="01" title="In detail" sub="Every role, unpacked — what I built, with what, and for whom." />
          <div className="xp">{experienceList.map((x, i) => <Item x={x} i={i} key={x.organization} />)}</div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHead num="02" title="Education" sub="M.Tech complete; the Ph.D. continues." />
          <div className="edu">
            {education.map((e, i) => (
              <div className="edu-card" data-reveal style={{ '--d': `${i * 0.08}s` }} key={e.degree}>
                <div className="edu-top">
                  <span className="mono">{e.duration}</span>
                  {e.status && <span className={`tag${e.status === 'Completed' ? ' tag-ok' : ' tag-accent'}`}>{e.status === 'Completed' ? '✓ ' : '● '}{e.status}</span>}
                </div>
                <h4>{e.degree}</h4>
                <p>{e.institution}</p>
                <p>{e.affiliation} · {e.grade}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-ink">
        <div className="wrap">
          <SectionHead num="03" title="Initiative" sub="Beyond the job description." />
          <div className="areas">
            {leadershipList.map((l, i) => (
              <div className="area" data-reveal style={{ '--d': `${i * 0.08}s` }} key={l.title}>
                <span className="tag tag-accent">{l.badge}</span>
                <h4>{l.title}</h4>
                <p>{l.description}</p>
                <span className="mono dim">{l.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
