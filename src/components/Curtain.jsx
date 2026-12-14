import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const NAMES = {
  '/': 'Home', '/journey': 'Journey', '/experience': 'Journey', '/projects': 'Work', '/research': 'Research',
  '/skills': 'Skills', '/certifications': 'Certifications', '/resume': 'Résumé', '/contact': 'Contact',
};

// A short ember wipe with the destination's name whenever the route changes.
export default function Curtain() {
  const { pathname } = useLocation();
  const ref = useRef(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.querySelector('b').textContent = NAMES[pathname] || '';
    el.classList.remove('is-run');
    void el.offsetWidth; // restart the animation
    el.classList.add('is-run');
  }, [pathname]);
  return (
    <div className="curtain" ref={ref} aria-hidden="true">
      <span className="curtain-panel" />
      <span className="curtain-label"><i className="mono">Loading</i><b /></span>
    </div>
  );
}
