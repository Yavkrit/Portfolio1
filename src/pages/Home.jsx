import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import SectionHead from '../components/SectionHead';
import Magnetic from '../components/Magnetic';
import { Cases } from '../components/WorkList';
import { STOPS } from '../lib/journey';
import { featuredProjects } from '../lib/site';
import introVideo from '../assets/hero video/yavkrit-hero.mp4';
import {
  technicalSkills, projects, certificates, researchContent,
} from '../data/portfolioData';

const ORGS = ['eInfochips', 'Arrow Electronics', 'CSIR-CSIO', 'AcSIR New Delhi', 'Hanwha Vision', 'Honeywell', 'vivo / DBG', 'CHARUSAT'];

function Marquee() {
  const row = (hidden) => ORGS.map((o) => (
    <span key={o + hidden} style={{ display: 'contents' }}>
      <span aria-hidden={hidden || undefined}>{o}</span><i aria-hidden="true">✦</i>
    </span>
  ));
  return (
    <div className="marquee" aria-label="Organisations I have worked with">
      <div className="marquee-track">{row(false)}{row(true)}</div>
    </div>
  );
}

function Film() {
  const v = useRef(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const el = v.current;
    if (!el) return undefined;
    const io = new IntersectionObserver((e) => { if (!e[0].isIntersecting && !el.paused) el.pause(); });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const toggle = () => {
    const el = v.current;
    if (el.paused) { if (el.currentTime < 0.7) el.currentTime = 0; el.play().catch(() => {}); } else el.pause();
  };
  return (
    <section className="section section-tight" id="intro">
      <div className="wrap">
        <div className={`film${playing ? ' is-playing' : ''}`} data-reveal>
          <video ref={v} playsInline preload="metadata" src={introVideo} poster="/images/v2/film-poster.webp" aria-label="Video introduction by Yavkrit"
            onClick={toggle} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} />
          <div className="film-veil" />
          <button className="film-play" onClick={toggle} aria-label={playing ? 'Pause introduction video' : 'Play introduction video'}>
            <span className="film-play-ring" />
            <svg className="i-play" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg>
            <svg className="i-pause" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
          </button>
          <div className="film-label">
            <span className="mono">Intro video</span>
            <span className="film-title">In my own <span className="serif">words.</span></span>
          </div>
        </div>
      </div>
    </section>
  );
}

const certCount = certificates.featured.reduce((n, c) => n + (c.pdfs ? c.pdfs.length : 1), 0);
const INDEX = [
  { to: '/journey', t: 'Journey', d: `${STOPS.length} stops on a circuit board — fly through the career` },
  { to: '/projects', t: 'Work', d: `${projects.length} case studies — THz, Li-Fi, cameras, data science` },
  { to: '/research', t: 'Research', d: `The six-stage THz pipeline and ${researchContent.categories.length} research areas` },
  { to: '/skills', t: 'Skills', d: `${technicalSkills.categories.length} disciplines, mapped on a radar` },
  { to: '/certifications', t: 'Certifications', d: `${certCount} certificates, viewable in full` },
  { to: '/resume', t: 'Résumé', d: 'One page, downloadable PDF' },
  { to: '/contact', t: 'Contact', d: 'Collaborations, roles, questions' },
];

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />

      <section className="section" id="about">
        <div className="wrap">
          <SectionHead num="01" title="About" />
          <p className="statement" data-reveal>
            I spent two years writing production firmware for professional IP cameras used by{' '}
            <span className="hl">tier&#8209;1 security brands</span>. Now I’m applying that same engineering discipline to{' '}
            <span className="serif">terahertz imaging</span> — building AI-assisted, contact-free maps of skin hydration across the whole foot.
          </p>
          <div className="about-grid">
            <figure className="about-photo" data-reveal>
              <img src="/images/v2/portrait-about-1000.webp"
                srcSet="/images/v2/portrait-about-600.webp 600w, /images/v2/portrait-about-1000.webp 1000w"
                sizes="(max-width: 900px) 90vw, 34vw" width="1000" height="1502" alt="Yavkrit Vashishtha, portrait" loading="lazy" decoding="async" />
              <figcaption className="mono"><span>Research Engineer</span><span>Chandigarh, IN</span></figcaption>
            </figure>
            <div className="about-body">
              <div className="stats" data-reveal>
                <div className="stat"><b data-count="2" data-suffix="+">2+</b><span>Years in industry</span></div>
                <div className="stat"><b>M.Tech</b><span>Advanced Instrumentation · completed</span></div>
                <div className="stat"><b data-count="4">4</b><span>ONVIF profiles implemented</span></div>
                <div className="stat"><b>Ph.D.</b><span>In progress · Compre cleared</span></div>
              </div>
              <div className="prose" data-reveal>
                <p>At <strong>eInfochips (an Arrow Electronics company)</strong> I implemented ONVIF Profiles S, G, T and M and SUNAPI-compliant stacks for PTZ and multi-sensor cameras in C++ on Linux, wrote STM32 peripheral drivers inside Yocto-built BSPs, and integrated REST APIs with video-management systems.</p>
                <p>I’ve completed my <strong>M.Tech in Advanced Instrumentation</strong> and am now pursuing a <strong>Ph.D. (IDDP) at AcSIR, CSIR-CSIO</strong> — developing AI-assisted computational terahertz imaging for plantar skin hydration mapping, and the TeraPlantar research software behind it.</p>
              </div>
              <div className="case-actions" data-reveal>
                <Link to="/journey" className="btn btn-ghost">The full journey <span aria-hidden="true">→</span></Link>
                <Link to="/resume" className="btn btn-ghost">Résumé <span aria-hidden="true">→</span></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Film />

      <section className="section section-ink" id="journey-teaser">
        <div className="wrap">
          <SectionHead num="02" title="Journey" sub="Six stops, one board. From the SMT line to terahertz." />
          <ol className="stops" data-reveal>
            {STOPS.map((x, i) => (
              <li key={x.n} style={{ '--d': `${i * 0.08}s` }}>
                <Link to="/journey" className="glass stop">
                  <span className="stop-n">{x.n}</span>
                  <span className="mono dim">{x.period}</span>
                  <b>{x.title}</b>
                  <span className="stop-org">{x.org.split('·')[0].trim()}</span>
                </Link>
              </li>
            ))}
          </ol>
          <div className="case-actions" data-reveal>
            <Magnetic><Link to="/journey" className="btn btn-accent">Fly through the board <span aria-hidden="true">→</span></Link></Magnetic>
          </div>
        </div>
      </section>

      <section className="section" id="work">
        <div className="wrap">
          <SectionHead num="03" title="Selected work" sub="Each one is a full case study. Open any to read it end to end." />
          <Cases items={featuredProjects} />
          <div className="case-actions center" data-reveal>
            <Link to="/projects" className="btn btn-ghost">All projects &amp; capstones <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="section section-ink" id="explore">
        <div className="wrap">
          <SectionHead num="04" title="Explore" sub="Every part of the portfolio, one click away." />
          <nav className="index" aria-label="Portfolio sections">
            {INDEX.map((x, i) => (
              <Link to={x.to} key={x.to} data-reveal style={{ '--d': `${i * 0.05}s` }}>
                <span className="ix-n">{String(i + 1).padStart(2, '0')}</span>
                <span className="ix-t">{x.t}</span>
                <span className="ix-d">{x.d}</span>
                <span className="ix-a" aria-hidden="true">→</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="section cta-band">
        <div className="wrap">
          <p className="mono dim" data-reveal>Open to research collaborations &amp; embedded roles</p>
          <h2 className="cta-title" data-reveal>Let’s build something<br /><span className="serif">that sees further.</span></h2>
          <div className="hero-cta" data-reveal>
            <Magnetic><Link to="/contact" className="btn btn-accent">Start a conversation <span aria-hidden="true">→</span></Link></Magnetic>
            <Magnetic><Link to="/resume" className="btn btn-ghost">Résumé</Link></Magnetic>
          </div>
        </div>
      </section>
    </>
  );
}
