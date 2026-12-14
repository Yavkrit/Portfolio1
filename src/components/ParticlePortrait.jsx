import { useEffect, useRef } from 'react';

/*
  Particle portrait — ~11k points sampled offline from the hero photo
  (public/particles/portrait.bin: header W,H as uint16 LE, then per point
  x,y uint16 LE + luminance byte + warmth byte).
  Points assemble out of a band of "signal noise", breathe gently, part around
  the cursor, and drift upward as the hero scrolls away. Pauses off-screen.
*/

const BUCKETS = 10; // colour buckets: one fillStyle per bucket per tier per frame

function palette(theme) {
  const out = [];
  for (let i = 0; i < BUCKETS; i += 1) {
    const w = i / (BUCKETS - 1); // 0 = cool rim light, 1 = ember key light
    if (theme === 'light') {
      out.push(`rgb(${Math.round(35 + 175 * w)},${Math.round(45 + 35 * w)},${Math.round(110 - 85 * w)})`);
    } else {
      const mid = 1 - Math.abs(w - 0.5) * 2;
      out.push(`rgb(${Math.round(110 + 145 * w)},${Math.round(160 - 45 * w + 40 * mid)},${Math.round(255 - 210 * w)})`);
    }
  }
  return out;
}

export default function ParticlePortrait({ className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const host = canvas.parentElement;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.matchMedia('(max-width: 760px)').matches;

    let alive = true; let raf = 0; let visible = true;
    let N = 0; let srcW = 1; let srcH = 1;
    let tx; let ty; let sx; let sy; let px; let py; let vx; let vy; let bright; let seed; let delay;
    const start = new Int32Array(BUCKETS * 2 + 1); // offsets per (bucket, tier)
    let w = 0; let h = 0; let scale = 1; let ox = 0; let oy = 0;
    const mouse = { x: 0, y: 0, active: false };
    let scrollK = 0; let t0 = 0;
    let theme = document.documentElement.getAttribute('data-theme') || 'dark';
    let colors = palette(theme);

    const layout = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scale = Math.min(w / srcW, h / srcH);
      ox = (w - srcW * scale) / 2;
      oy = h - srcH * scale;
    };

    let energy = 0; let assembling = true; let lastScrollK = -1;
    const draw = (now) => {
      const t = (now - t0) / 1000;
      ctx.clearRect(0, 0, w, h);
      energy = 0; assembling = !reduce && t < 3.2;
      const size = Math.max(1.3, scale * 0.92);
      const R = Math.max(70, scale * 34); const R2 = R * R;
      for (let g = 0; g < BUCKETS * 2; g += 1) {
        const tier = g % 2;
        ctx.fillStyle = colors[g >> 1];
        ctx.globalAlpha = theme === 'light' ? (tier ? 0.9 : 0.45) : (tier ? 1 : 0.55);
        for (let i = start[g]; i < start[g + 1]; i += 1) {
          const s = seed[i];
          let gx = ox + tx[i] * scale;
          let gy = oy + ty[i] * scale;
          if (scrollK > 0) { gx += (s - 0.5) * scrollK * w * 0.8; gy -= scrollK * (90 + s * 240); }
          let k = reduce ? 1 : (t - delay[i]) / 1.7;
          if (k < 1) {
            k = k <= 0 ? 0 : 1 - (1 - k) ** 3;
            px[i] = sx[i] + (gx - sx[i]) * k;
            py[i] = sy[i] + (gy - sy[i]) * k;
          } else {
            if (mouse.active) {
              const dx = px[i] - mouse.x; const dy = py[i] - mouse.y; const d2 = dx * dx + dy * dy;
              if (d2 < R2) {
                const d = Math.sqrt(d2) || 1; const f = (1 - d2 / R2) * 6;
                vx[i] += (dx / d) * f; vy[i] += (dy / d) * f;
              }
            }
            vx[i] = (vx[i] + (gx - px[i]) * 0.08) * 0.8;
            vy[i] = (vy[i] + (gy - py[i]) * 0.08) * 0.8;
            px[i] += vx[i]; py[i] += vy[i];
            energy += Math.abs(vx[i]) + Math.abs(vy[i]);
          }
          ctx.fillRect(px[i], py[i], size, size);
        }
      }
      ctx.globalAlpha = 1;
    };

    // Render on demand: keep animating only while assembling, while the cursor
    // is in the portrait, or until the springs settle. Idle cost is zero.
    const loop = (now) => {
      draw(now);
      lastScrollK = scrollK;
      const busy = assembling || mouse.active || energy > N * 0.02;
      raf = busy && alive && visible && !document.hidden ? requestAnimationFrame(loop) : 0;
    };
    const run = () => { if (!raf && alive && N) raf = requestAnimationFrame(loop); };

    fetch('/particles/portrait.bin')
      .then((r) => r.arrayBuffer())
      .then((buf) => {
        if (!alive) return;
        const u8 = new Uint8Array(buf);
        srcW = u8[0] | (u8[1] << 8); srcH = u8[2] | (u8[3] << 8);
        const total = Math.floor((u8.length - 4) / 6);
        const n = Math.min(total, small ? 5000 : 8000);
        // read, then sort by (colour bucket, brightness tier) so each group is contiguous
        const raw = [];
        const stride = total / n;
        for (let k = 0; k < n; k += 1) {
          const o = 4 + Math.floor(k * stride) * 6;
          const b = Math.min(BUCKETS - 1, Math.floor((u8[o + 5] / 256) * BUCKETS));
          const tier = u8[o + 4] > 140 ? 1 : 0;
          raw.push({ x: u8[o] | (u8[o + 1] << 8), y: u8[o + 2] | (u8[o + 3] << 8), g: b * 2 + tier });
        }
        raw.sort((a, b) => a.g - b.g);
        N = raw.length;
        tx = new Float32Array(N); ty = new Float32Array(N); sx = new Float32Array(N); sy = new Float32Array(N);
        px = new Float32Array(N); py = new Float32Array(N); vx = new Float32Array(N); vy = new Float32Array(N);
        bright = new Uint8Array(N); seed = new Float32Array(N); delay = new Float32Array(N);
        layout();
        start.fill(N);
        for (let i = N - 1; i >= 0; i -= 1) start[raw[i].g] = i;
        for (let g = BUCKETS * 2 - 1; g >= 0; g -= 1) if (start[g] > start[g + 1]) start[g] = start[g + 1];
        raw.forEach((p, i) => {
          tx[i] = p.x; ty[i] = p.y; seed[i] = Math.random(); bright[i] = p.g & 1;
          sx[i] = Math.random() * w;
          sy[i] = h * 0.62 + Math.sin(sx[i] / 37) * 28 + (Math.random() - 0.5) * h * 0.18;
          px[i] = sx[i]; py[i] = sy[i];
          delay[i] = 0.1 + (p.y / srcH) * 0.6 + Math.random() * 0.45;
        });
        t0 = performance.now();
        if (reduce) draw(t0 + 5000); else run();
      })
      .catch(() => {});

    const onMove = (e) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.active = true; run(); };
    const onLeave = () => { mouse.active = false; run(); };
    const onScroll = () => {
      if (reduce) return;
      const r = host.getBoundingClientRect();
      scrollK = Math.max(0, Math.min(1, -r.top / (r.height * 0.85)));
      if (scrollK !== lastScrollK) run();
    };
    const onResize = () => {
      if (!N) return;
      const o = { ox, oy, scale };
      layout();
      for (let i = 0; i < N; i += 1) {
        px[i] = ox + ((px[i] - o.ox) / o.scale) * scale; py[i] = oy + ((py[i] - o.oy) / o.scale) * scale;
        sx[i] = Math.random() * w;
      }
      if (reduce) draw(t0 + 5000); else run();
    };
    const onVis = () => { if (!document.hidden) run(); };
    const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; if (visible) run(); });
    io.observe(canvas);
    const mo = new MutationObserver(() => {
      theme = document.documentElement.getAttribute('data-theme') || 'dark';
      colors = palette(theme);
      if (!raf && N) draw(reduce ? t0 + 5000 : performance.now());
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVis);

    return () => {
      alive = false; cancelAnimationFrame(raf); io.disconnect(); mo.disconnect();
      host.removeEventListener('pointermove', onMove); host.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={ref} className={`particles ${className}`} aria-hidden="true" />;
}
