import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

import { Home } from './pages/Home';
import { About } from './pages/About';
import { Majors } from './pages/Majors';
import { MajorDetail } from './pages/MajorDetail';
import { Admissions } from './pages/Admissions';
import { Register } from './pages/Register';
import { News } from './pages/News';
import { PostDetail } from './pages/PostDetail';
import { Faculties } from './pages/Faculties';
import { FacultyDetail } from './pages/FacultyDetail';
import { Research } from './pages/Research';
import { Partners } from './pages/Partners';
import { StudentLife } from './pages/StudentLife';
import { Ecosystem } from './pages/Ecosystem';
import { Contact } from './pages/Contact';
import { AdminDashboard } from './pages/AdminDashboard';
import { SalekitHub } from './pages/SalekitHub';
import { SalekitFlipbook } from './pages/SalekitFlipbook';
import { AcademyPortal } from './pages/AcademyPortal';
import { PortalDashboard } from './pages/PortalDashboard';
import { ModeProvider } from './context/ModeContext';

// Scroll to top helper
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

const AppLayout: React.FC = () => {
  const { pathname } = useLocation();
  const isPortalShell =
    pathname === '/' ||
    pathname.startsWith('/dao-tao') ||
    pathname.startsWith('/salekit/flipbook');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {!isPortalShell && <Navbar />}

      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<PortalDashboard />} />
          <Route path="/trang-chu" element={<Home />} />
          <Route path="/salekit" element={<SalekitHub />} />
          <Route path="/salekit/flipbook" element={<SalekitFlipbook />} />
          <Route path="/dao-tao" element={<AcademyPortal />} />
          <Route path="/gioi-thieu" element={<About />} />
          <Route path="/nganh-dao-tao" element={<Majors />} />
          <Route path="/nganh-dao-tao/:slug" element={<MajorDetail />} />
          <Route path="/tuyen-sinh" element={<Admissions />} />
          <Route path="/dang-ky" element={<Register />} />
          <Route path="/tin-tuc" element={<News />} />
          <Route path="/tin-tuc/:slug" element={<PostDetail />} />
          <Route path="/khoa-vien" element={<Faculties />} />
          <Route path="/khoa-vien/:slug" element={<FacultyDetail />} />
          <Route path="/nghien-cuu" element={<Research />} />
          <Route path="/hop-tac" element={<Partners />} />
          <Route path="/doi-song-sinh-vien" element={<StudentLife />} />
          <Route path="/he-sinh-thai" element={<Ecosystem />} />
          <Route path="/lien-he" element={<Contact />} />
          <Route path="/admin" element={<AdminDashboard />} />
          {/* Catch-all redirect to Portal Dashboard */}
          <Route path="*" element={<PortalDashboard />} />
        </Routes>
      </main>

      {!isPortalShell && <Footer />}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ModeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppLayout />
      </BrowserRouter>
    </ModeProvider>
  );
};

export default App;
