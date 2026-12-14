import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { STOPS } from '../lib/journey';

/*
  Career fly-through on a code-drawn circuit board. Each stop is a component
  on the board; "Fly to next stop" moves a camera (CSS transform) between
  pins while a signal pulse travels the trace. Keyboard: ← → and Esc.
*/


const W = 1600; const H = 1000;

// right-angle trace between consecutive stops
const trace = (a, b) => { const mx = (a.x + b.x) / 2; return `M${a.x} ${a.y} H${mx} V${b.y} H${b.x}`; };

function Part({ s }) {
  const { x, y } = s;
  switch (s.part) {
    case 'rom':
      return (
        <g transform={`translate(${x - 70} ${y - 120})`} className="pcb-part">
          <rect width="140" height="80" rx="6" className="pcb-chip" />
          {Array.from({ length: 8 }, (_, i) => <rect key={i} x={10 + i * 16} y="-8" width="6" height="8" className="pcb-leg" />)}
          {Array.from({ length: 8 }, (_, i) => <rect key={`b${i}`} x={10 + i * 16} y="80" width="6" height="8" className="pcb-leg" />)}
          <text x="70" y="36" className="pcb-silk" textAnchor="middle">U1 · BOOT</text>
          <text x="70" y="56" className="pcb-silk pcb-dim" textAnchor="middle">ECE · 2019</text>
        </g>
      );
    case 'smt':
      return (
        <g transform={`translate(${x - 120} ${y - 130})`} className="pcb-part">
          {Array.from({ length: 24 }, (_, i) => <rect key={i} x={(i % 8) * 30} y={Math.floor(i / 8) * 26} width="18" height="10" rx="2" className="pcb-smd" style={{ animationDelay: `${i * 0.08}s` }} />)}
          <text x="0" y="96" className="pcb-silk">SMT LINE · CCD AOI</text>
        </g>
      );
    case 'laser':
      return (
        <g transform={`translate(${x - 150} ${y - 110})`} className="pcb-part">
          <rect width="46" height="46" rx="8" className="pcb-chip" />
          <rect x="254" width="46" height="46" rx="8" className="pcb-chip" />
          <line x1="46" y1="16" x2="254" y2="16" className="pcb-beam" />
          <line x1="254" y1="30" x2="46" y2="30" className="pcb-beam pcb-beam-rev" />
          <text x="150" y="72" className="pcb-silk" textAnchor="middle">LD ⇄ PV · OOK</text>
        </g>
      );
    case 'mcu':
      return (
        <g transform={`translate(${x - 80} ${y - 190})`} className="pcb-part">
          <rect width="120" height="120" rx="8" className="pcb-chip" />
          {Array.from({ length: 10 }, (_, i) => (
            <g key={i}>
              <rect x={8 + i * 11} y="-9" width="5" height="9" className="pcb-leg" />
              <rect x={8 + i * 11} y="120" width="5" height="9" className="pcb-leg" />
              <rect x="-9" y={8 + i * 11} width="9" height="5" className="pcb-leg" />
              <rect x="120" y={8 + i * 11} width="9" height="5" className="pcb-leg" />
            </g>
          ))}
          <text x="60" y="56" className="pcb-silk" textAnchor="middle">STM32</text>
          <text x="60" y="76" className="pcb-silk pcb-dim" textAnchor="middle">ONVIF · RTOS</text>
          <circle cx="190" cy="60" r="38" className="pcb-lens" />
          <circle cx="190" cy="60" r="20" className="pcb-lens-in" />
        </g>
      );
    case 'thz':
      return (
        <g transform={`translate(${x - 90} ${y - 140})`} className="pcb-part">
          <rect width="180" height="90" rx="8" className="pcb-chip" />
          <path d="M14 46 q 12 -26 24 0 t 24 0 t 24 0 t 24 0 t 24 0 t 24 0" className="pcb-wave" />
          <text x="90" y="80" className="pcb-silk" textAnchor="middle">M.TECH · INSTR.</text>
        </g>
      );
    case 'fpa':
    default:
      return (
        <g transform={`translate(${x - 80} ${y + 40})`} className="pcb-part">
          <rect width="160" height="160" rx="8" className="pcb-chip" />
          {Array.from({ length: 64 }, (_, i) => (
            <rect key={i} x={12 + (i % 8) * 17.5} y={12 + Math.floor(i / 8) * 17.5} width="13" height="13" rx="2" className="pcb-px" style={{ animationDelay: `${((i % 8) + Math.floor(i / 8)) * 0.09}s` }} />
          ))}
        </g>
      );
  }
}

export default function PcbJourney() {
  const stage = useRef(null);
  const [idx, setIdx] = useState(-1); // -1 = overview
  const [size, setSize] = useState({ w: 1200, h: 700 });

  useLayoutEffect(() => {
    const el = stage.current;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // camera: fit the board in overview, zoom on a pin otherwise
  const fit = Math.max(size.w / W, size.h / H);
  const narrow = size.w < 760;
  let z; let fx; let fy;
  if (idx < 0) {
    // overview: leave the left ~third free for the intro text on wide screens
    z = narrow ? fit : fit * 0.8; fx = narrow ? W / 2 : W / 2 - (size.w * 0.17) / z; fy = H / 2;
  } else {
    const s = STOPS[idx];
    z = fit * (narrow ? 2.4 : 1.9);
    fx = s.x + (narrow ? 0 : 170 / (z / fit)); fy = s.y + (narrow ? 120 : 0);
  }
  const tx = size.w / 2 - fx * z; const ty = size.h / 2 - fy * z;

  const go = useCallback((i) => setIdx(Math.max(-1, Math.min(STOPS.length - 1, i))), []);
  useEffect(() => {
    const el = stage.current;
    const onKey = (e) => {
      if (!el.contains(document.activeElement) && document.activeElement !== document.body) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); go(idx + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx - 1); }
      if (e.key === 'Escape') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [idx, go]);

  const cur = idx >= 0 ? STOPS[idx] : null;
  const next = idx < STOPS.length - 1 ? STOPS[idx + 1] : null;

  return (
    <section className={`pcb${idx >= 0 ? ' is-zoomed' : ''}`} ref={stage} aria-label="Career journey on a circuit board">
      <div className="pcb-cam" style={{ transform: `translate(${tx}px, ${ty}px) scale(${z})`, "--z": z }}>
        <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="pcb-board" aria-hidden="true">
          <defs>
            <pattern id="pcb-dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" className="pcb-gridpt" /></pattern>
          </defs>
          <rect width={W} height={H} className="pcb-bg" />
          <rect width={W} height={H} fill="url(#pcb-dots)" />
          {/* decorative bus traces */}
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M0 ${120 + i * 95} H${180 + (i % 3) * 60} l40 40 H${W}`} className="pcb-bus" />)}
          {STOPS.slice(1).map((b, i) => {
            const a = STOPS[i];
            const active = idx > i;
            return (
              <g key={b.n}>
                <path d={trace(a, b)} className={`pcb-trace${active ? ' is-live' : ''}`} />
                {idx === i + 1 && <path d={trace(a, b)} className="pcb-pulse" pathLength="1" />}
              </g>
            );
          })}
          {STOPS.map((s) => <Part key={s.n} s={s} />)}
        </svg>
        {STOPS.map((s, i) => (
          <button key={s.n} className={`pcb-pin${i === idx ? ' is-current' : ''}${i < idx ? ' is-done' : ''}`}
            style={{ left: s.x, top: s.y }} onClick={() => go(i)} aria-label={`Stop ${s.n}: ${s.title}`}>
            <span>{s.n}</span>
            <em className="pcb-pin-label">{s.org.split('·')[0].trim()}</em>
          </button>
        ))}
      </div>

      <div className="pcb-vignette" aria-hidden="true" />

      {idx < 0 ? (
        <div className="pcb-intro">
          <span className="mono">Journey · {STOPS.length} stops</span>
          <h1 className="pcb-title">From the SMT line<br />to <span className="serif">terahertz.</span></h1>
          <p className="muted">Every stop on this board is a chapter. Pick a pin, or start at the beginning.</p>
          <button className="btn btn-accent" onClick={() => go(0)}>Begin the journey <span aria-hidden="true">→</span></button>
        </div>
      ) : (
        <article className="glass pcb-card" key={cur.n} aria-live="polite">
          <div className="pcb-card-top">
            <span className="pcb-num">{cur.n}</span>
            <div>
              <span className="mono dim">{cur.period}</span>
              <h2>{cur.title}</h2>
              <p className="mono pcb-org">{cur.org}</p>
            </div>
          </div>
          <p className="pcb-body">{cur.body}</p>
          <div className="pcb-stat"><b>{cur.k}</b><span>{cur.kl}</span></div>
          <div className="pcb-actions">
            <button className="icon-btn" onClick={() => go(idx - 1)} aria-label="Previous stop">←</button>
            {next ? (
              <button className="btn btn-accent pcb-next" onClick={() => go(idx + 1)}>Fly to {next.n} <span aria-hidden="true">→</span></button>
            ) : (
              <button className="btn btn-accent pcb-next" onClick={() => go(-1)}>Back to overview <span aria-hidden="true">↺</span></button>
            )}
          </div>
          <div className="pcb-dots" role="tablist" aria-label="Stops">
            {STOPS.map((s, i) => <button key={s.n} role="tab" aria-selected={i === idx} aria-label={`Stop ${s.n}`} className={i === idx ? 'on' : ''} onClick={() => go(i)} />)}
          </div>
        </article>
      )}
      <p className="pcb-hint mono" aria-hidden="true">← → to travel · Esc for overview</p>
    </section>
  );
}
