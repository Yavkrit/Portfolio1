import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { personalInfo } from '../data/portfolioData';

const ROLES = [
  'firmware systems', 'THz imaging pipelines', 'embedded camera platforms',
  'biomedical AI models', 'Linux-based systems', 'real-time RTOS applications',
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
        await wait(2400);
        if (document.hidden) continue;
        let cur = ROLES[i];
        while (alive && cur.length) { cur = cur.slice(0, -1); setText(cur); await wait(18); }
        i = (i + 1) % ROLES.length;
        const next = ROLES[i];
        for (let n = 1; alive && n <= next.length; n += 1) { setText(next.slice(0, n)); await wait(38); }
      }
    })();
    return () => { alive = false; clearTimeout(timer); };
  }, []);
  return text;
}

function useWave(ref) {
  useEffect(() => {
    const c = ref.current;
    if (!c?.getContext) return undefined;
    const ctx = c.getContext('2d');
    const root = document.documentElement;
    let w = 0; let h = 0; let t = 0; let raf = 0; let visible = true;
    const reduce = reduced();
    const colors = () => {
      const cs = getComputedStyle(root);
      return { fg: cs.getPropertyValue('--fg').trim(), accent: cs.getPropertyValue('--accent').trim() };
    };
    let col = colors();
    const line = (baseY, amp, freq, speed, phase, color, alpha, width) => {
      ctx.beginPath(); ctx.strokeStyle = color; ctx.globalAlpha = alpha; ctx.lineWidth = width;
      const step = Math.max(4, w / 260);
      for (let x = -10; x <= w + 10; x += step) {
        const nx = x / w;
        const env = Math.exp(-(((nx - 0.55) / 0.34) ** 2));
        const y = baseY + Math.sin(nx * freq + t * speed + phase) * amp * env
          + Math.sin(nx * freq * 2.3 - t * speed * 0.7 + phase) * amp * 0.25 * env;
        if (x <= -10) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const base = h * 0.72;
      for (let k = 0; k < 5; k += 1) line(base + k * 7, 26 + k * 4, 9 + k * 0.6, 0.6 + k * 0.05, k * 0.7, col.fg, 0.05 + (4 - k) * 0.012, 1);
      line(base, 34, 10, 0.8, 0.3, col.accent, 0.55, 1.4);
      ctx.globalAlpha = 1;
    };
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = c.clientWidth; h = c.clientHeight;
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };
    const loop = () => { t += 0.016; draw(); raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0; };
    const start = () => { if (!raf && !reduce) raf = requestAnimationFrame(loop); };
    size(); start();
    const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; if (visible) start(); });
    io.observe(c);
    const mo = new MutationObserver(() => { col = colors(); draw(); });
    mo.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    const onVis = () => { if (!document.hidden) start(); };
    window.addEventListener('resize', size, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); mo.disconnect();
      window.removeEventListener('resize', size); document.removeEventListener('visibilitychange', onVis);
    };
  }, [ref]);
}

function useScan(figRef, outRef) {
  useEffect(() => {
    const fig = figRef.current;
    if (!fig) return undefined;
    let cur = 0; let target = 0; let raf = 0; let leaveT; let sweepRaf;
    const paint = (p) => {
      fig.style.setProperty('--x', `${p.toFixed(2)}%`);
      if (outRef.current) outRef.current.textContent = `${(0.05 + (p / 100) * 0.65).toFixed(3)} THz`;
    };
    const tick = () => {
      cur += (target - cur) * 0.14;
      if (Math.abs(target - cur) < 0.05) cur = target;
      paint(cur);
      raf = cur !== target ? requestAnimationFrame(tick) : 0;
    };
    const to = (p) => { target = Math.max(0, Math.min(100, p)); if (!raf) raf = requestAnimationFrame(tick); };
    const enter = () => { clearTimeout(auto); fig.classList.add('is-scanning'); };
    const move = (e) => { const r = fig.getBoundingClientRect(); to(((e.clientX - r.left) / r.width) * 100); };
    const leave = () => { to(0); leaveT = setTimeout(() => { if (target === 0) fig.classList.remove('is-scanning'); }, 500); };
    fig.addEventListener('pointerenter', enter);
    fig.addEventListener('pointermove', move);
    fig.addEventListener('pointerleave', leave);
    paint(0);
    const auto = reduced() ? 0 : setTimeout(() => {
      fig.classList.add('is-scanning');
      const t0 = performance.now(); const dur = 2600;
      const sweep = (now) => {
        const k = Math.min(1, (now - t0) / dur);
        const e = k < 0.5 ? 4 * k * k * k : 1 - ((-2 * k + 2) ** 3) / 2;
        const p = Math.sin(e * Math.PI) * 100;
        cur = p; target = p; paint(p);
        if (k < 1) sweepRaf = requestAnimationFrame(sweep); else fig.classList.remove('is-scanning');
      };
      sweepRaf = requestAnimationFrame(sweep);
    }, 1500);
    return () => {
      clearTimeout(auto); clearTimeout(leaveT); cancelAnimationFrame(raf); cancelAnimationFrame(sweepRaf);
      fig.removeEventListener('pointerenter', enter); fig.removeEventListener('pointermove', move); fig.removeEventListener('pointerleave', leave);
    };
  }, [figRef, outRef]);
}

export default function Hero() {
  const canvas = useRef(null);
  const fig = useRef(null);
  const out = useRef(null);
  const role = useRoleCycle();
  const [loaded, setLoaded] = useState(false);
  useWave(canvas);
  useScan(fig, out);
  useEffect(() => {
    const ready = document.fonts?.ready ?? Promise.resolve();
    let done = false;
    const go = () => { if (!done) { done = true; requestAnimationFrame(() => setLoaded(true)); } };
    Promise.race([ready, new Promise((r) => setTimeout(r, 900))]).then(go);
  }, []);

  return (
    <section className={`hero${loaded ? ' is-loaded' : ''}`} id="top">
      <canvas className="hero-wave" ref={canvas} aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-main">
          <div className="hero-meta">
            <span className="status"><span className="pulse" />Open to research collaborations</span>
            <span className="mono dim">CSIR-CSIO · {personalInfo.location}</span>
          </div>
          <h1 className="hero-title" aria-label={personalInfo.name}>
            <span className="line"><span>Yavkrit</span></span>
            <span className="line"><span>Vashishtha<em className="accent-dot">.</em></span></span>
          </h1>
          <div className="hero-copy">
            <p className="hero-lede">
              Embedded engineer turned doctoral researcher. I build <span className="serif">firmware that ships</span> and{' '}
              <span className="serif">imaging systems that see</span> what light can’t.
            </p>
            <p className="hero-roles mono" aria-live="off">
              <span className="dim">Currently engineering&nbsp;</span><span className="role">{role}</span><span className="caret" />
            </p>
            <div className="hero-cta">
              <Link to="/projects" className="btn btn-accent">View selected work <span aria-hidden="true">→</span></Link>
              <Link to="/#contact" className="btn btn-ghost">Get in touch</Link>
            </div>
          </div>
        </div>
        <figure className="scan" ref={fig} aria-label={`Portrait of ${personalInfo.name}`}>
          <img className="scan-base" src="/images/v2/portrait-hero-1000.webp"
            srcSet="/images/v2/portrait-hero-600.webp 600w, /images/v2/portrait-hero-1000.webp 1000w"
            sizes="(max-width: 900px) 80vw, 30vw" width="1000" height="1502" alt={personalInfo.name} fetchPriority="high" />
          <img className="scan-alt" src="/images/v2/portrait-tech-1000.webp"
            srcSet="/images/v2/portrait-tech-600.webp 600w, /images/v2/portrait-tech-1000.webp 1000w"
            sizes="(max-width: 900px) 80vw, 30vw" width="1000" height="1502" alt="" aria-hidden="true" loading="lazy" decoding="async" />
          <span className="scan-line" aria-hidden="true" />
          <span className="scan-corners" aria-hidden="true" />
          <figcaption className="scan-readout mono" aria-hidden="true"><span>SUB-THz SCAN</span><span ref={out}>0.050 THz</span></figcaption>
        </figure>
      </div>
      <a href="#about" className="scroll-cue mono" aria-label="Scroll to About"><span>Scroll</span><span className="scroll-cue-line" /></a>
    </section>
  );
}
