import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';
import Home from './pages/Home';

const ExperiencePage = lazy(() => import('./pages/ExperiencePage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ResearchPage = lazy(() => import('./pages/ResearchPage'));
const CertificationsPage = lazy(() => import('./pages/CertificationsPage'));
const ResumePage = lazy(() => import('./pages/ResumePage'));

const Fallback = () => <div style={{ minHeight: '100vh' }} />;

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <div className="page-enter" key={location.pathname}>
      <Suspense fallback={<Fallback />}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/research" element={<ResearchPage />} />
          <Route path="/certifications" element={<CertificationsPage />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Suspense>
    </div>
  );
};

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
