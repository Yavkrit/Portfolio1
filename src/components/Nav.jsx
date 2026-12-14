import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTheme } from '../context/useTheme';
import { personalInfo } from '../data/portfolioData';
import { EMAIL } from '../lib/site';

const LINKS = [
  { to: '/experience', label: 'Experience' },
  { to: '/projects', label: 'Work' },
  { to: '/research', label: 'Research' },
  { to: '/certifications', label: 'Certifications' },
  { to: '/resume', label: 'Résumé' },
];

export default function Nav() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const barRef = useRef(null);
  const { pathname } = useLocation();

  // Close the mobile menu whenever the route changes (adjusting state during
  // render, as React recommends, instead of in an effect).
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const run = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      setScrolled(y > 20);
      setHidden(y > last && y > 400);
      last = y;
      ticking = false;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    run();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <a className="skip" href="#main-content">Skip to content</a>
      <div className="progress" aria-hidden="true"><span ref={barRef} /></div>
      <header className={`nav${scrolled ? ' is-scrolled' : ''}${hidden && !open ? ' is-hidden' : ''}`}>
        <Link to="/" className="brand" aria-label={`${personalInfo.name} — home`}>
          <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
            <rect x="1" y="1" width="30" height="30" rx="8" fill="none" stroke="currentColor" strokeOpacity=".25" />
            <path d="M6 18 Q 9 18 10.5 13 T 15 13 T 19.5 18 T 26 14" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="brand-name">Yavkrit<span className="brand-dim"> Vashishtha</span></span>
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {LINKS.slice(0, 4).map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => (isActive ? 'is-active' : undefined)}>{l.label}</NavLink>
          ))}
          <Link to="/#contact">Contact</Link>
        </nav>

        <div className="nav-actions">
          <button className="icon-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7z" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" /></svg>
            )}
          </button>
          <Link to="/resume" className="btn btn-sm">Résumé</Link>
          <button className="menu-btn" onClick={() => setOpen((o) => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="menu">
            <span /><span />
          </button>
        </div>
      </header>

      <div className="menu" id="menu" aria-hidden={!open}>
        <nav aria-label="Mobile">
          <Link to="/"><i>00</i>Home</Link>
          {LINKS.map((l, i) => <Link key={l.to} to={l.to}><i>{String(i + 1).padStart(2, '0')}</i>{l.label}</Link>)}
        </nav>
        <div className="menu-foot">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <Link to="/#contact">Get in touch →</Link>
        </div>
      </div>
    </>
  );
}
