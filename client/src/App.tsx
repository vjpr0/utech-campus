import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { previewKey, previews, previewTags } from './data/flipbookPreview';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ModeProvider } from './context/ModeContext';

const Home = lazy(() => import('./pages/Home').then(m => ({ default: m.Home })));
const About = lazy(() => import('./pages/About').then(m => ({ default: m.About })));
const Majors = lazy(() => import('./pages/Majors').then(m => ({ default: m.Majors })));
const MajorDetail = lazy(() => import('./pages/MajorDetail').then(m => ({ default: m.MajorDetail })));
const Admissions = lazy(() => import('./pages/Admissions').then(m => ({ default: m.Admissions })));
const Register = lazy(() => import('./pages/Register').then(m => ({ default: m.Register })));
const News = lazy(() => import('./pages/News').then(m => ({ default: m.News })));
const PostDetail = lazy(() => import('./pages/PostDetail').then(m => ({ default: m.PostDetail })));
const Faculties = lazy(() => import('./pages/Faculties').then(m => ({ default: m.Faculties })));
const FacultyDetail = lazy(() => import('./pages/FacultyDetail').then(m => ({ default: m.FacultyDetail })));
const Research = lazy(() => import('./pages/Research').then(m => ({ default: m.Research })));
const Partners = lazy(() => import('./pages/Partners').then(m => ({ default: m.Partners })));
const StudentLife = lazy(() => import('./pages/StudentLife').then(m => ({ default: m.StudentLife })));
const Ecosystem = lazy(() => import('./pages/Ecosystem').then(m => ({ default: m.Ecosystem })));
const Contact = lazy(() => import('./pages/Contact').then(m => ({ default: m.Contact })));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard').then(m => ({ default: m.AdminDashboard })));
const SalekitHub = lazy(() => import('./pages/SalekitHub').then(m => ({ default: m.SalekitHub })));
// Isolated multi-school flipbook gateway & UTECH standalone handbook (keeps SalekitFlipbook.tsx untouched)
const FlipbookEntry = lazy(() => import('./pages/FlipbookEntry').then(m => ({ default: m.FlipbookEntry })));
const SalekitThptFlipbook = lazy(() => import('./pages/SalekitThptFlipbook').then(m => ({ default: m.SalekitThptFlipbook })));
const UtechFlipbook = lazy(() => import('./pages/UtechFlipbook').then(m => ({ default: m.UtechFlipbook })));
const AcademyPortal = lazy(() => import('./pages/AcademyPortal').then(m => ({ default: m.AcademyPortal })));
const PortalDashboard = lazy(() => import('./pages/PortalDashboard').then(m => ({ default: m.PortalDashboard })));

// Scroll to top helper
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

const AppLayout: React.FC = () => {
  const { pathname, search } = useLocation();
  const key = previewKey(pathname, search);
  useEffect(() => {
    if (!key) return;
    document.title = previews[key].title;
    for (const [name, content] of Object.entries(previewTags(key))) {
      const attr = name.startsWith('og:') ? 'property' : 'name';
      const meta = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`) ?? document.createElement('meta');
      meta.setAttribute(attr, name);
      meta.content = content;
      if (!meta.isConnected) document.head.appendChild(meta);
    }
    return () => {
      document.title = previews.utech.title;
      for (const name of Object.keys(previewTags(key))) {
        const meta = document.head.querySelector<HTMLMetaElement>(`meta[property="${name}"],meta[name="${name}"]`);
        if (name === 'description' && meta) meta.content = 'UTECH Future Campus - Trường Đại học Kỹ thuật – Công nghệ Bách Khoa. Tiên phong đào tạo kỹ sư công nghệ, trí tuệ nhân tạo, vi mạch và tự động hóa.';
        else meta?.remove();
      }
    };
  }, [key]);
  const isPortalShell =
    pathname === '/' ||
    pathname.startsWith('/dao-tao') ||
    pathname.startsWith('/salekit/flipbook') ||
    pathname.startsWith('/salekit/thpt') ||
    pathname.startsWith('/utech/flipbook');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {!isPortalShell && <Navbar />}

      <main style={{ flex: 1 }}>
        <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
          <Routes>
            <Route path="/" element={<PortalDashboard />} />
            <Route path="/trang-chu" element={<Home />} />
            <Route path="/salekit" element={<SalekitHub />} />
            <Route path="/salekit/flipbook" element={<FlipbookEntry />} />
            <Route path="/salekit/thpt" element={<SalekitThptFlipbook />} />
            <Route path="/utech/flipbook" element={<UtechFlipbook />} />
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
        </Suspense>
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
