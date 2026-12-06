import { useCallback, useEffect, useState } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { CarbonEstimatorModal } from './components/CarbonEstimatorModal';
import { Footer } from './components/Footer';
import { Header, PageRoute } from './components/Header';
import { InquiryModal } from './components/InquiryModal';
import { SpecDetail, SpecModal } from './components/SpecModal';
import { HomePage } from './pages/HomePage';
import { SustainabilityPage } from './pages/SustainabilityPage';

function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();

  const currentPage: PageRoute = location.pathname === '/sustainability' ? 'sustainability' : 'home';

  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryVertical, setInquiryVertical] = useState<string | undefined>(undefined);
  const [activeSpec, setActiveSpec] = useState<SpecDetail | null>(null);
  const [estimatorOpen, setEstimatorOpen] = useState(false);

  useEffect(() => {
    document.title =
      currentPage === 'sustainability'
        ? 'Sustainability — NexLean Infrastructure Private Limited'
        : 'NexLean Infrastructure Private Limited — Design Digitally | Build Additively | Deliver Leaner';
  }, [currentPage]);

  const handleNavigate = useCallback(
    (targetPage: PageRoute, sectionId?: string) => {
      const targetPath = targetPage === 'sustainability' ? '/sustainability' : '/';
      const pageChanged = location.pathname !== targetPath;

      if (pageChanged) {
        navigate(targetPath);
      }

      const scrollTarget = () => {
        if (!sectionId || sectionId === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };

      if (pageChanged) {
        window.requestAnimationFrame(() => {
          window.setTimeout(scrollTarget, 40);
        });
      } else {
        scrollTarget();
      }
    },
    [location.pathname, navigate]
  );

  const handleOpenInquiry = useCallback((defaultVertical?: string) => {
    setInquiryVertical(defaultVertical);
    setInquiryOpen(true);
  }, []);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header currentPage={currentPage} onNavigate={handleNavigate} onOpenInquiry={handleOpenInquiry} />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onNavigate={handleNavigate}
                onOpenInquiry={handleOpenInquiry}
                onOpenSpec={setActiveSpec}
              />
            }
          />
          <Route
            path="/sustainability"
            element={
              <SustainabilityPage
                onNavigate={handleNavigate}
                onOpenInquiry={handleOpenInquiry}
                onOpenSpec={setActiveSpec}
                onOpenEstimator={() => setEstimatorOpen(true)}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer currentPage={currentPage} onNavigate={handleNavigate} onOpenInquiry={handleOpenInquiry} />

      <InquiryModal
        isOpen={inquiryOpen}
        defaultVertical={inquiryVertical}
        onClose={() => setInquiryOpen(false)}
      />

      <SpecModal detail={activeSpec} onClose={() => setActiveSpec(null)} />

      <CarbonEstimatorModal
        isOpen={estimatorOpen}
        onClose={() => setEstimatorOpen(false)}
        onRequestMixSheet={() => handleOpenInquiry('Low-Carbon Materials & LCA')}
      />
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <AppShell />
    </HashRouter>
  );
}
