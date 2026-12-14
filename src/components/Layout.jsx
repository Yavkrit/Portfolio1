import Nav from './Nav';
import Footer from './Footer';
import ScrollToHash from './ScrollToHash';
import CaseDialog from './CaseDialog';
import Curtain from './Curtain';
import SmoothScroll from './SmoothScroll';
import useReveal from '../hooks/useReveal';

export default function Layout({ children }) {
  useReveal();
  return (
    <>
      <SmoothScroll />
      <ScrollToHash />
      <Nav />
      <main id="main-content">{children}</main>
      <Footer />
      <CaseDialog />
      <Curtain />
      <div className="grain" aria-hidden="true" />
    </>
  );
}
