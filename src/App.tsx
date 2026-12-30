import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ChurchProvider } from './context/ChurchContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SermonModal } from './components/SermonModal';
import { EventModal } from './components/EventModal';
import { VisitModal } from './components/VisitModal';
import { AdminDrawer } from './components/AdminDrawer';
import { ToastContainer } from './components/ToastContainer';
import { HomePage } from './pages/HomePage';
import { SermonsPage } from './pages/SermonsPage';
import { EventsPage } from './pages/EventsPage';
import { MediaPage } from './pages/MediaPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { GivePage } from './pages/GivePage';

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
};

export function App() {
  return (
    <ThemeProvider>
      <ChurchProvider>
        <BrowserRouter>
          <ScrollManager />
          <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-[#0F172A] transition-colors duration-200 dark:bg-[#0B1120] dark:text-slate-100">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/sermons" element={<SermonsPage />} />
                <Route path="/events" element={<EventsPage />} />
                <Route path="/media" element={<MediaPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/give" element={<GivePage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
          </div>

          {/* Global interactive modals, admin drawer & toasts */}
          <SermonModal />
          <EventModal />
          <VisitModal />
          <AdminDrawer />
          <ToastContainer />
        </BrowserRouter>
      </ChurchProvider>
    </ThemeProvider>
  );
}

export default App;
