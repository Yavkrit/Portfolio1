import PageHero from '../components/PageHero';
import SectionHead from '../components/SectionHead';
import { researchContent, projects } from '../data/portfolioData';

const thz = projects.find((p) => p.id === 'thz-imaging');

export default function ResearchPage() {
  return (
    <>
      <PageHero title="Research" lede={researchContent.description} />
      <section className="section section-tight">
        <div className="wrap">
          <div className="research">
            <div data-reveal>
              <h3>{thz.title}</h3>
              <div className="meta"><span className="tag tag-accent">Active · Doctoral</span><span className="tag">AcSIR / CSIR-CSIO</span></div>
              <p>{thz.problem}</p>
              <p>{thz.solution}</p>
              <ul>{thz.results.map((r, i) => <li key={r}><span>{String(i + 1).padStart(2, '0')}</span>{r}</li>)}</ul>
              <div className="case-actions">
                <button className="btn btn-accent" data-case="thz-imaging">Full research overview <span aria-hidden="true">→</span></button>
              </div>
            </div>
            <figure className="research-vis" data-reveal style={{ '--d': '.1s' }} aria-label="Sub-THz scan visual">
              <div className="grid" />
              <img src="/images/v2/thz-scan.webp" alt="" loading="lazy" decoding="async" />
              <div className="sweep" />
              <figcaption className="rd mono"><span>CW FPA · 50–700 GHz</span><span>Age group analysis</span></figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHead num="01" title="Areas" sub="Where hardware meets intelligence." />
          <div className="areas">
            {researchContent.categories.map((c, i) => (
              <div className="area" data-reveal style={{ '--d': `${i * 0.08}s` }} key={c.title}>
                <span className="tag tag-accent">{c.stats}</span>
                <h4>{c.title}</h4>
                <p>{c.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
