import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ParticlePortrait from './ParticlePortrait';
import Magnetic from './Magnetic';
import { personalInfo } from '../data/portfolioData';

const ROLES = [
  'sub-THz imaging pipelines', 'firmware for IP cameras', 'biomedical AI models',
  'Linux & RTOS systems', 'ONVIF / SUNAPI stacks', 'embedded sensor networks',
];
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function useRoleCycle() {
  const [text, setText] = useState(ROLES[0]);
  useEffect(() => {
    if (reduced()) return undefined;
    let i = 0; let timer; let alive = true;
    const wait = (ms) => new Promise((r) => { timer = setTimeout(r, ms); });
    (async () => {
      while (alive) {
        await wait(2600);
        if (document.hidden) continue;
        let cur = ROLES[i];
        while (alive && cur.length) { cur = cur.slice(0, -1); setText(cur); await wait(16); }
        i = (i + 1) % ROLES.length;
        const next = ROLES[i];
        for (let n = 1; alive && n <= next.length; n += 1) { setText(next.slice(0, n)); await wait(34); }
      }
    })();
    return () => { alive = false; clearTimeout(timer); };
  }, []);
  return text;
}

// tiny live oscilloscope for the "signal" HUD card
function Scope() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current; const ctx = c.getContext('2d');
    let raf = 0; let t = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = 150; const H = 38;
    c.width = W * dpr; c.height = H * dpr; ctx.scale(dpr, dpr);
    let accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.beginPath(); ctx.strokeStyle = accent; ctx.lineWidth = 1.4;
      for (let x = 0; x <= W; x += 2) {
        const y = H / 2 + Math.sin(x * 0.14 + t * 3) * 9 * Math.sin(x * 0.02 + t * 0.6) + Math.sin(x * 0.5 - t * 5) * 1.5;
        if (x) ctx.lineTo(x, y); else ctx.moveTo(x, y);
      }
      ctx.stroke();
    };
    let on = true;
    const loop = () => { t += 0.016; draw(); raf = on && !document.hidden ? requestAnimationFrame(loop) : 0; };
    const start = () => { if (!raf && on && !reduced()) raf = requestAnimationFrame(loop); };
    const io = new IntersectionObserver((e) => { on = e[0].isIntersecting; start(); });
    io.observe(c);
    const mo = new MutationObserver(() => { accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim(); draw(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const onVis = () => start();
    document.addEventListener('visibilitychange', onVis);
    draw(); start();
    return () => { cancelAnimationFrame(raf); io.disconnect(); mo.disconnect(); document.removeEventListener('visibilitychange', onVis); };
  }, []);
  return <canvas ref={ref} style={{ width: 150, height: 38 }} aria-hidden="true" />;
}

export default function Hero() {
  const role = useRoleCycle();
  const [loaded, setLoaded] = useState(false);
  const stage = useRef(null);

  useEffect(() => {
    const ready = document.fonts?.ready ?? Promise.resolve();
    let done = false;
    const go = () => { if (!done) { done = true; requestAnimationFrame(() => setLoaded(true)); } };
    Promise.race([ready, new Promise((r) => setTimeout(r, 900))]).then(go);
  }, []);

  // gentle parallax on the HUD cards
  useEffect(() => {
    const el = stage.current;
    if (!el || reduced() || window.matchMedia('(pointer: coarse)').matches) return undefined;
    let raf = 0; let mx = 0; let my = 0;
    const onMove = (e) => {
      mx = e.clientX / window.innerWidth - 0.5; my = e.clientY / window.innerHeight - 0.5;
      if (!raf) raf = requestAnimationFrame(() => { el.style.setProperty('--mx', mx.toFixed(3)); el.style.setProperty('--my', my.toFixed(3)); raf = 0; });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => { window.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className={`hero-x${loaded ? ' is-loaded' : ''}`} id="top" ref={stage}>
      <div className="hero-x-glow" aria-hidden="true" />
      <div className="hero-x-grid" aria-hidden="true" />

      <div className="hero-x-portrait">
        <ParticlePortrait />
        <img className="hero-x-fallback" src="/images/v2/portrait-hero-600.webp" alt="" aria-hidden="true" />
      </div>

      <div className="hero-x-inner wrap">
        <div className="hero-x-copy">
          <p className="hero-x-kicker mono"><span className="pulse" />Embedded engineer · Doctoral researcher</p>
          <h1 className="hero-x-title" aria-label={personalInfo.name}>
            <span className="line"><span>Yavkrit</span></span>
            <span className="line"><span>Vashishtha<em className="accent-dot">.</em></span></span>
          </h1>
          <p className="hero-x-lede">
            I build <span className="serif">firmware that ships</span> and <span className="serif">imaging systems that see</span> what light can’t.
          </p>
          <p className="hero-roles mono" aria-live="off">
            <span className="dim">Now engineering&nbsp;</span><span className="role">{role}</span><span className="caret" />
          </p>
          <div className="hero-cta">
            <Magnetic><Link to="/journey" className="btn btn-accent">Take the journey <span aria-hidden="true">→</span></Link></Magnetic>
            <Magnetic><Link to="/projects" className="btn btn-ghost">Selected work</Link></Magnetic>
          </div>
        </div>
      </div>

      <div className="hud-layer" aria-hidden="true">
        <div className="glass hud-card hud-a">
          <span className="mono dim">Now</span>
          <b>Ph.D. · AI × sub-THz imaging</b>
          <span className="mono">AcSIR / CSIR-CSIO</span>
        </div>
        <div className="glass hud-card hud-b">
          <span className="hud-check">✓</span>
          <div><b>M.Tech completed</b><span className="mono dim">Advanced Instrumentation</span></div>
        </div>
        <div className="glass hud-card hud-c">
          <span className="mono dim">Signal · 100 GHz</span>
          <Scope />
        </div>
        <div className="glass hud-card hud-d">
          <b className="hud-big">2+</b><span className="mono dim">years of production<br />firmware</span>
        </div>
      </div>

      <div className="hero-x-foot wrap" aria-hidden="true">
        <span className="mono dim">Chandigarh · IN</span>
        <span className="mono dim hero-x-scroll"><i />Scroll to explore</span>
        <span className="mono dim">Move your cursor through the portrait</span>
      </div>
    </section>
  );
}
