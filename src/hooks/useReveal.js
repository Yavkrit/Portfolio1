import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function countUp(el) {
  const end = parseFloat(el.dataset.count);
  const dec = parseInt(el.dataset.decimals || '0', 10);
  const suf = el.dataset.suffix || '';
  if (Number.isNaN(end) || reduce()) return;
  const t0 = performance.now();
  const dur = 1400;
  const f = (now) => {
    const k = Math.min(1, (now - t0) / dur);
    const e = 1 - Math.pow(1 - k, 4);
    el.textContent = (end * e).toFixed(dec) + suf;
    if (k < 1) requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
}

// Watches every [data-reveal] element (including ones mounted later by lazy
// routes) and adds .is-in once it scrolls into view.
export default function useReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!('IntersectionObserver' in window) || reduce()) {
      const show = () => document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'));
      show();
      const mo = new MutationObserver(show);
      mo.observe(document.body, { childList: true, subtree: true });
      return () => mo.disconnect();
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        e.target.querySelectorAll('[data-count]').forEach(countUp);
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    const seen = new WeakSet();
    const scan = () => document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => {
      if (!seen.has(el)) { seen.add(el); io.observe(el); }
    });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [pathname]);
}
