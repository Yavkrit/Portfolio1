import PageHero from '../components/PageHero';
import Contact from '../components/Contact';

export default function ContactPage() {
  return (
    <>
      <PageHero title="Let’s" accent="talk." lede="Research collaborations, embedded roles, or a question about THz imaging — my inbox is open." />
      <Contact />
    </>
  );
}
