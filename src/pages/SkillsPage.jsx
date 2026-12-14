import { useState } from 'react';
import PageHero from '../components/PageHero';
import SectionHead from '../components/SectionHead';
import { technicalSkills, skillsContent, softSkillsList } from '../data/portfolioData';

const cats = technicalSkills.categories;
const avg = (g) => Math.round(g.skills.reduce((n, s) => n + s.level, 0) / g.skills.length);

function Radar({ active, onPick }) {
  const R = 150; const C = 200; const n = cats.length;
  const pt = (i, r) => { const a = -Math.PI / 2 + (i / n) * Math.PI * 2; return [C + Math.cos(a) * r, C + Math.sin(a) * r]; };
  const poly = cats.map((g, i) => pt(i, (avg(g) / 100) * R).map((v) => v.toFixed(1)).join(',')).join(' ');
  return (
    <svg viewBox="0 0 400 400" className="radar" role="img" aria-label={`Skill profile: ${cats.map((g) => `${g.title} ${avg(g)}`).join(', ')}`}>
      {[0.25, 0.5, 0.75, 1].map((k) => (
        <polygon key={k} points={cats.map((_, i) => pt(i, R * k).join(',')).join(' ')} className="radar-ring" />
      ))}
      {cats.map((_, i) => { const [x, y] = pt(i, R); return <line key={i} x1={C} y1={C} x2={x} y2={y} className="radar-spoke" />; })}
      <polygon points={poly} className="radar-shape" />
      {cats.map((g, i) => {
        const [x, y] = pt(i, (avg(g) / 100) * R);
        const [lx, ly] = pt(i, R + 30);
        return (
          <g key={g.title} className={`radar-pt${i === active ? ' is-on' : ''}`} onClick={() => onPick(i)} onMouseEnter={() => onPick(i)}>
            <circle cx={x} cy={y} r={i === active ? 7 : 4.5} />
            <text x={lx} y={ly} textAnchor={lx < C - 10 ? 'end' : lx > C + 10 ? 'start' : 'middle'} dominantBaseline="middle">{g.title.split(/[&/]/)[0].trim()}</text>
          </g>
        );
      })}
    </svg>
  );
}

export default function SkillsPage() {
  const [active, setActive] = useState(0);
  const g = cats[active];
  return (
    <>
      <PageHero title="Skills" accent="& craft." lede="Comfortable from the register map up to the model weights. Hover the radar to explore each discipline." />

      <section className="section section-tight">
        <div className="wrap skills-x">
          <div className="skills-x-radar" data-reveal><Radar active={active} onPick={setActive} /></div>
          <div className="glass skills-x-panel" data-reveal style={{ '--d': '.1s' }} key={g.title}>
            <div className="skills-x-head">
              <span className="mono dim">{String(active + 1).padStart(2, '0')} / {String(cats.length).padStart(2, '0')}</span>
              <b className="skills-x-avg">{avg(g)}</b>
            </div>
            <h3>{g.title}</h3>
            {g.skills.map((s, k) => (
              <div className="skill" key={s.name}>
                <div className="skill-top"><span>{s.name}</span><span>{s.level}</span></div>
                <div className="bar" role="img" aria-label={`${s.name} ${s.level} out of 100`}><i style={{ '--w': `${s.level}%`, animationDelay: `${k * 0.06}s` }} /></div>
              </div>
            ))}
            <div className="skills-x-tabs" role="tablist" aria-label="Disciplines">
              {cats.map((c, i) => <button key={c.title} role="tab" aria-selected={i === active} className={i === active ? 'on' : ''} onClick={() => setActive(i)}>{c.title}</button>)}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-ink">
        <div className="wrap">
          <SectionHead num="01" title="Approach" sub={skillsContent.description} />
          <div className="steps">
            {skillsContent.cards.map((c, i) => (
              <div className="step" data-reveal style={{ '--d': `${i * 0.08}s` }} key={c.title}>
                <b>{c.number}</b>
                <h4>{c.title}</h4>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead num="02" title="How I work" sub="The habits behind the code." />
          <div className="soft">
            {softSkillsList.map((s, i) => (
              <div className="soft-item" data-reveal style={{ '--d': `${(i % 4) * 0.06}s` }} key={s.name}>
                <span className="mono dim">{String(i + 1).padStart(2, '0')}</span>
                <h4>{s.name}</h4>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
