import { Link } from 'react-router-dom';
import { personalInfo, socialLinks } from '../data/portfolioData';
import { EMAIL } from '../lib/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span className="footer-name">{personalInfo.name}</span>
        <span className="mono dim">
          <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          {' · '}
          <a href={socialLinks.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          {' · '}
          <a href={`mailto:${EMAIL}`}>Email</a>
        </span>
        <span className="mono dim">© {new Date().getFullYear()} · Designed &amp; engineered with care</span>
        <Link to="/" className="mono to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top ↑</Link>
      </div>
    </footer>
  );
}
