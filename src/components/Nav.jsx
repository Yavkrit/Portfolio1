import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTheme } from '../context/useTheme';
import { personalInfo } from '../data/portfolioData';
import { EMAIL } from '../lib/site';

const LINKS = [
  { to: '/journey', label: 'Journey' },
  { to: '/projects', label: 'Work' },
  { to: '/research', label: 'Research' },
  { to: '/skills', label: 'Skills' },
  { to: '/certifications', label: 'Certificates' },
  { to: '/contact', label: 'Contact' },
];

function Clock() {
  const fmt = () => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }).format(new Date());
  const [t, setT] = useState(fmt);
  useEffect(() => { const id = setInterval(() => setT(fmt()), 1000); return () => clearInterval(id); }, []);
  return <span className="hud-clock mono" title="Local time in Chandigarh">IST {t}</span>;
}

export default function Nav() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const barRef = useRef(null);
  const { pathname } = useLocation();

  // close the mobile menu on route change (state adjusted during render)
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) { setMenuPath(pathname); setOpen(false); }

  useEffect(() => {
    let ticking = false;
    const run = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      setScrolled(y > 30);
      ticking = false;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    run();
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <a className="skip" href="#main-content">Skip to content</a>
      <div className="progress" aria-hidden="true"><span ref={barRef} /></div>
      <header className={`hud-nav${scrolled ? ' is-scrolled' : ''}`}>
        <Link to="/" className="brand glass" aria-label={`${personalInfo.name}, home`}>
          <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
            <rect x="1" y="1" width="30" height="30" rx="8" fill="none" stroke="currentColor" strokeOpacity=".25" />
            <path d="M6 18 Q 9 18 10.5 13 T 15 13 T 19.5 18 T 26 14" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="brand-name">Yavkrit</span>
        </Link>

        <nav className="hud-links glass" aria-label="Primary">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => (isActive || (l.to === '/journey' && pathname === '/experience') ? 'is-active' : undefined)}>{l.label}</NavLink>
          ))}
        </nav>

        <div className="hud-right glass">
          <Clock />
          <button className="icon-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7z" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" /></svg>
            )}
          </button>
          <Link to="/resume" className="btn btn-sm btn-accent hud-cv">Résumé</Link>
          <button className="menu-btn" onClick={() => setOpen((o) => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="menu">
            <span /><span />
          </button>
        </div>
      </header>

      <div className="menu" id="menu" aria-hidden={!open} inert={!open}>
        <nav aria-label="Mobile">
          <Link to="/"><i>00</i>Home</Link>
          {[...LINKS, { to: '/resume', label: 'Résumé' }].map((l, i) => <Link key={l.to} to={l.to}><i>{String(i + 1).padStart(2, '0')}</i>{l.label}</Link>)}
        </nav>
        <div className="menu-foot">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <Clock />
        </div>
      </div>
    </>
  );
}
