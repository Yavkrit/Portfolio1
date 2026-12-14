import PageHero from '../components/PageHero';
import { personalInfo } from '../data/portfolioData';

export default function ResumePage() {
  return (
    <>
      <PageHero title="Résumé" lede={personalInfo.title}>
        <div className="page-meta">
          <a href={personalInfo.resumeUrl} download className="btn btn-accent">Download PDF <span aria-hidden="true">↓</span></a>
          <a href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Open in new tab <span aria-hidden="true">↗</span></a>
        </div>
      </PageHero>
      <section className="section section-tight">
        <div className="wrap">
          <div className="resume-frame" data-reveal>
            <iframe src={personalInfo.resumeUrl} title={`${personalInfo.name} — résumé`} loading="lazy" />
          </div>
        </div>
      </section>
    </>
  );
}
