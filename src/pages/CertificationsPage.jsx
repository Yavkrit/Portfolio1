import PageHero from '../components/PageHero';
import { certificates } from '../data/portfolioData';

export default function CertificationsPage() {
  return (
    <>
      <PageHero title="Certifications" lede="Credentials earned alongside the work — each one viewable in full." />
      <section className="section section-tight">
        <div className="wrap">
          <div className="cert-grid">
            {certificates.featured.map((c, i) => {
              const docs = c.pdfs ? c.pdfs : [{ label: 'View certificate', pdfPath: c.pdfPath }];
              return (
                <article className="cert-card" data-reveal style={{ '--d': `${(i % 3) * 0.08}s` }} key={c.name}>
                  <a className="cert-thumb" href={docs[0].pdfPath} target="_blank" rel="noopener noreferrer" aria-label={`Open ${c.name}`}>
                    <img src={c.thumb} alt="" loading="lazy" decoding="async" />
                  </a>
                  <div className="cert-info">
                    <h4>{c.name}</h4>
                    <span className="iss">{c.issuer}</span>
                    <div className="docs">
                      {docs.map((d) => (
                        <a key={d.pdfPath} href={d.pdfPath} target="_blank" rel="noopener noreferrer" title={d.label}>
                          {c.pdfs ? d.label.split('—')[0].trim() : d.label} ↗
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
