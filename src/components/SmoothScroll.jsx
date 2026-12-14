import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';

import { getLenis, setLenis } from '../lib/lenis';

// Lenis inertial scrolling on fine pointers; native scrolling elsewhere.
export default function SmoothScroll() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return undefined;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true, wheelMultiplier: 0.95, prevent: (n) => n.closest?.('dialog, .menu') });
    setLenis(lenis);
    document.documentElement.classList.add('lenis');
    let raf = requestAnimationFrame(function loop(t) { lenis.raf(t); raf = requestAnimationFrame(loop); });
    // pause while a modal surface (case sheet, mobile menu) is open
    const mo = new MutationObserver(() => {
      const lock = document.body.classList.contains('sheet-open') || document.body.classList.contains('menu-open');
      if (lock) lenis.stop(); else lenis.start();
    });
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    return () => { mo.disconnect(); cancelAnimationFrame(raf); lenis.destroy(); setLenis(null); document.documentElement.classList.remove('lenis'); };
  }, []);
  useEffect(() => { const l = getLenis(); if (l && !window.location.hash) l.scrollTo(0, { immediate: true }); }, [pathname]);
  return null;
}
