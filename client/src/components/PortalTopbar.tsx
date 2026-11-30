import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpenCheck, BookOpen } from 'lucide-react';

export const PortalTopbar: React.FC = () => {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const isLearning = pathname.startsWith('/dao-tao');
  const isSales = pathname.startsWith('/salekit/flipbook');

  return (
    <header className="ct-topbar">
      <Link className="ct-brand" to="/" aria-label="CTECH, về tổng quan">
        <img
          src="/brochure/ctech_logo_white.png"
          alt="CTECH"
          className="ct-brand-logo"
        />
      </Link>
      <nav className="ct-nav" aria-label="Điều hướng chính">
        <Link to="/" data-page="home" aria-current={isHome ? 'page' : undefined}>
          <Home size={15} className="ct-navicon" />
          <span>Tổng quan</span>
        </Link>
        <Link to="/dao-tao" data-page="learning" aria-current={isLearning ? 'page' : undefined}>
          <BookOpenCheck size={15} className="ct-navicon" />
          <span>Học tập</span>
        </Link>
        <Link to="/salekit/flipbook" data-page="sales" aria-current={isSales ? 'page' : undefined}>
          <BookOpen size={15} className="ct-navicon" />
          <span>Cẩm nang</span>
        </Link>
      </nav>
    </header>
  );
};
