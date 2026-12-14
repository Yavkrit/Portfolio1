import { useEffect, useRef, useState } from 'react';
import PageHero from '../components/PageHero';
import SectionHead from '../components/SectionHead';
import { researchContent, projects } from '../data/portfolioData';

const thz = projects.find((p) => p.id === 'thz-imaging');

const STEPS = [
  { k: 'Acquire', t: 'Video of the sole', d: 'A compact real-time terahertz camera with a small field of view records the foot as a video of overlapping strips. No contact, non-ionising.' },
  { k: 'Screen', t: 'AI scan-quality check', d: 'Every scan in the 55-volunteer repository is verified and screened automatically by an AI quality check before it is used.' },
  { k: 'Reconstruct', t: 'Forward-model fusion', d: 'A forward-model reconstruction combines all overlapping video frames into one complete plantar image.' },
  { k: 'Segment', t: 'AI foot outline', d: 'AI-based segmentation finds the foot region; manual and automatic outlines can be compared side by side.' },
  { k: 'Map', t: 'Relative hydration', d: 'A 106-foot reference map and a physics-based model turn the image into a map of relative skin hydration.' },
  { k: 'Benchmark', t: 'Corneometer agreement', d: 'A benchmark study tests agreement with the corneometer and differences across age groups and genders.' },
];

// one evolving visual: a 16×16 field that changes character per step
function Stage({ step }) {
  const cells = [];
  for (let r = 0; r < 16; r += 1) {
    for (let c = 0; c < 16; c += 1) {
      const fx = (c - 7.5) / 3.4; const fy = (r - 8.5) / 6.2;
      const foot = Math.min(1, Math.exp(-(fx * fx + fy * fy * 0.55)) + 0.55 * Math.exp(-(((c - 5) / 2.2) ** 2 + ((r - 2.5) / 1.8) ** 2)));
      const tile = (Math.floor(c / 8) + Math.floor(r / 8)) % 2;
      const noise = ((c * 7 + r * 13) % 11) / 11;
      let v;
      if (step === 0) v = foot * (0.55 + noise * 0.45) * (tile ? 0.75 : 1);
      else if (step === 1) v = foot * (0.6 + noise * 0.3);
      else if (step >= 2) v = foot;
      cells.push({ r, c, v, hot: step >= 3 });
    }
  }
  return (
    <svg viewBox="0 0 220 220" className={`stage stage-${step}`} aria-hidden="true">
      <g transform="translate(14 14)">
        {cells.map(({ r, c, v, hot }) => (
          <rect key={`${r}-${c}`} x={c * 12} y={r * 12} width={step >= 2 ? 12 : 10.5} height={step >= 2 ? 12 : 10.5} rx={step >= 2 ? 0 : 1.5}
            style={{ '--v': v.toFixed(2) }} className={hot ? 'st-hot' : 'st-cell'} />
        ))}
        {step === 1 && <><line x1="96" y1="0" x2="96" y2="192" className="st-seam" /><line x1="0" y1="96" x2="192" y2="96" className="st-seam" /></>}
        {step === 4 && [[40, 30, 'A'], [110, 80, 'B'], [70, 140, 'C']].map(([x, y, l]) => (
          <g key={l}><rect x={x} y={y} width="44" height="36" className="st-box" /><text x={x + 4} y={y + 12} className="st-tag">{l}</text></g>
        ))}
        {step === 5 && <path d="M10 170 L60 130 L100 140 L150 70 L185 50" className="st-fit" />}
      </g>
    </svg>
  );
}

function Pipeline() {
  const [step, setStep] = useState(0);
  const refs = useRef([]);
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setStep(Number(e.target.dataset.i)); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div className="pipe">
      <div className="pipe-sticky">
        <div className="glass pipe-vis">
          <div className="pipe-vis-top mono"><span>Stage {String(step + 1).padStart(2, '0')}</span><span className="accent-text">{STEPS[step].k}</span></div>
          <Stage step={step} />
          <div className="pipe-rail" aria-hidden="true">{STEPS.map((s, i) => <i key={s.k} className={i <= step ? 'on' : ''} />)}</div>
        </div>
      </div>
      <ol className="pipe-steps">
        {STEPS.map((s, i) => (
          <li key={s.k} ref={(el) => { refs.current[i] = el; }} data-i={i} className={i === step ? 'is-on' : ''}>
            <span className="pipe-n">{String(i + 1).padStart(2, '0')}</span>
            <span className="mono dim">{s.k}</span>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function ResearchPage() {
  return (
    <>
      <PageHero title="Research" accent="at the edge." lede={researchContent.description} />

      <section className="section section-tight">
        <div className="wrap">
          <div className="research">
            <div data-reveal>
              <h3>{thz.title}</h3>
              <div className="meta"><span className="tag tag-accent">● Ph.D. · in progress</span><span className="tag tag-ok">✓ M.Tech completed</span><span className="tag">AcSIR / CSIR-CSIO</span></div>
              <p>{thz.problem}</p>
              <p>{thz.solution}</p>
              <ul>{thz.results.map((r, i) => <li key={r}><span>{String(i + 1).padStart(2, '0')}</span>{r}</li>)}</ul>
              <div className="case-actions">
                <button className="btn btn-accent" data-case="thz-imaging">Full research overview <span aria-hidden="true">→</span></button>
              </div>
            </div>
            <figure className="research-vis" data-reveal style={{ '--d': '.1s' }} aria-label="Sub-THz scan visual">
              <div className="grid" />
              <img src="/images/v2/thz-scan.webp" alt="" loading="lazy" decoding="async" />
              <div className="sweep" />
              <figcaption className="rd mono"><span>55 volunteers</span><span>Compre cleared</span></figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section section-ink">
        <div className="wrap">
          <SectionHead num="01" title="The pipeline" sub="Six stages, from a terahertz video of the sole to a relative hydration map. Scroll through it." />
          <Pipeline />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead num="02" title="Areas" sub="Where hardware meets intelligence." />
          <div className="areas">
            {researchContent.categories.map((c, i) => (
              <div className="area" data-reveal style={{ '--d': `${i * 0.08}s` }} key={c.title}>
                <span className="tag tag-accent">{c.stats}</span>
                <h4>{c.title}</h4>
                <p>{c.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
