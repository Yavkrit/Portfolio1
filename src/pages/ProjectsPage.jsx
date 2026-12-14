import PageHero from '../components/PageHero';
import SectionHead from '../components/SectionHead';
import { Cases, Capstones } from '../components/WorkList';
import { featuredProjects, capstoneProjects } from '../lib/site';

export default function ProjectsPage() {
  return (
    <>
      <PageHero title="Selected" accent="work." lede="Each project is a full case study — problem, approach, outcome. Open any one to read it end to end." />
      <section className="section section-tight">
        <div className="wrap"><Cases items={featuredProjects} /></div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHead num="+" title="Capstones" sub="Data-science work from the IIT Madras programme." />
          <Capstones items={capstoneProjects} />
        </div>
      </section>
    </>
  );
}
