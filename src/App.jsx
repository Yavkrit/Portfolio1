import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';
import Home from './pages/Home';

const JourneyPage = lazy(() => import('./pages/JourneyPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ResearchPage = lazy(() => import('./pages/ResearchPage'));
const SkillsPage = lazy(() => import('./pages/SkillsPage'));
const CertificationsPage = lazy(() => import('./pages/CertificationsPage'));
const ResumePage = lazy(() => import('./pages/ResumePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFound = lazy(() => import('./pages/NotFound'));

const Fallback = () => <div style={{ minHeight: '100vh' }} />;

const AnimatedRoutes = () => {
  const location = useLocation();
  const key = location.pathname === '/experience' ? '/journey' : location.pathname;
  return (
    <div className="page-enter" key={key}>
      <Suspense fallback={<Fallback />}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/journey" element={<JourneyPage />} />
          <Route path="/experience" element={<JourneyPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/research" element={<ResearchPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/certifications" element={<CertificationsPage />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Layout>
          <AnimatedRoutes />
        </Layout>
      </BrowserRouter>
    </ThemeProvider>
  );
}
