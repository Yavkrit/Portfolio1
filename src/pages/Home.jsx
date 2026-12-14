import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import SectionHead from '../components/SectionHead';
import Contact from '../components/Contact';
import introVideo from '../assets/hero video/yavkrit-hero.mp4';
import {
  skillsContent, technicalSkills, experienceList, projects, certificates, researchContent,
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
          <video ref={v} playsInline preload="metadata" src={`${introVideo}#t=0.6`} aria-label="Video introduction by Yavkrit"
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
  { to: '/experience', t: 'Experience', d: `${experienceList.length} roles — research, firmware, manufacturing` },
  { to: '/projects', t: 'Work', d: `${projects.length} case studies — THz, Li-Fi, cameras, data science` },
  { to: '/research', t: 'Research', d: `${researchContent.categories.length} areas at the hardware–AI frontier` },
  { to: '/certifications', t: 'Certifications', d: `${certCount} certificates, viewable in full` },
  { to: '/resume', t: 'Résumé', d: 'One page, downloadable PDF' },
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
            <span className="serif">sub-terahertz imaging</span> — building AI-assisted, non-contact diagnostics that work across every skin tone.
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
                <div className="stat"><b data-count="8.69" data-decimals="2">8.69</b><span>B.Tech CGPA</span></div>
                <div className="stat"><b data-count="4">4</b><span>ONVIF profiles implemented</span></div>
                <div className="stat"><b>DAC‑1</b><span>PhD milestone cleared</span></div>
              </div>
              <div className="prose" data-reveal>
                <p>At <strong>eInfochips (an Arrow Electronics company)</strong> I implemented ONVIF Profiles S, G, T and M and SUNAPI-compliant stacks for PTZ and multi-sensor cameras in C++ on Linux, wrote STM32 peripheral drivers inside Yocto-built BSPs, and integrated REST APIs with video-management systems.</p>
                <p>Today I’m pursuing an <strong>Integrated M.Tech + Ph.D. at AcSIR, CSIR-CSIO</strong> — designing a compact sub-THz imaging pipeline with deep-learning enhancement for biomedical skin analysis.</p>
              </div>
              <div className="case-actions" data-reveal>
                <Link to="/experience" className="btn btn-ghost">Full experience <span aria-hidden="true">→</span></Link>
                <Link to="/resume" className="btn btn-ghost">Résumé <span aria-hidden="true">→</span></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Film />

      <section className="section" id="approach">
        <div className="wrap">
          <SectionHead num="02" title="Approach" sub={skillsContent.description} />
          <div className="steps">
            {skillsContent.cards.map((c, i) => (
              <div className="step" data-reveal style={{ '--d': `${i * 0.08}s` }} key={c.title}>
                <b>{c.number}</b>
                <h4>{c.title}</h4>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-ink" id="explore">
        <div className="wrap">
          <SectionHead num="03" title="Explore" sub="Every part of the portfolio, one click away." />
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

      <section className="section" id="skills">
        <div className="wrap">
          <SectionHead num="04" title="Toolkit" sub="Comfortable from the register map up to the model weights." />
          <div className="skills skills-3">
            {technicalSkills.categories.map((g, gi) => (
              <div className="skill-col" data-reveal style={{ '--d': `${(gi % 3) * 0.07}s` }} key={g.title}>
                <h4>{g.title}</h4>
                {g.skills.map((s) => {
                  const on = Math.round(s.level / 10);
                  return (
                    <div className="skill" key={s.name}>
                      <div className="skill-top"><span>{s.name}</span><span>{s.level}</span></div>
                      <div className="meter" role="img" aria-label={`${s.name} proficiency ${s.level} out of 100`}>
                        {Array.from({ length: 10 }, (_, k) => <i key={k} className={k < on ? 'on' : ''} style={{ animationDelay: `${k * 0.04}s` }} />)}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </>
  );
}
