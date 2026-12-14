import Nav from './Nav';
import Footer from './Footer';
import ScrollToHash from './ScrollToHash';
import CaseDialog from './CaseDialog';
import Curtain from './Curtain';
import useReveal from '../hooks/useReveal';

export default function Layout({ children }) {
  useReveal();
  return (
    <>
      <ScrollToHash />
      <Nav />
      <main id="main-content">{children}</main>
      <Footer />
      <CaseDialog />
      <Curtain />
    </>
  );
}
