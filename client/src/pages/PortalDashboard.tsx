import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpenCheck,
  BookOpen,
  Sparkles,
  Check,
  Home,
  ArrowUpRight,
  LayoutGrid,
  Compass,
} from 'lucide-react';
import { PortalTopbar } from '../components/PortalTopbar';

export const PortalDashboard: React.FC = () => {
  return (
    <div className="ct-portal-shell">
      <PortalTopbar />

      <main className="ct-portal-main">
        <section className="ct-home">
          <div className="ct-hero">
            <div>
              <h1>
                CTECH EDUCATION
                <br />
                ECOSYSTEM
              </h1>
              <div className="ct-hero-actions">
                <Link className="ct-primary" to="/dao-tao">
                  Bắt đầu học <span aria-hidden="true">→</span>
                </Link>
                <Link className="ct-secondary" to="/salekit/flipbook">
                  Mở cẩm nang
                </Link>
              </div>
            </div>

            <div className="ct-hero-art" aria-label="Nền tảng học tập và tư vấn tuyển sinh CTECH">
              <span className="ct-art-tag">MỘT NỀN TẢNG · HAI CHỨC NĂNG</span>
              <div className="ct-art-title">Thực học · Thực hành · Thực nghiệp</div>
              <div className="ct-art-orbit" aria-hidden="true">
                <span><LayoutGrid size={18} /></span>
                <span><Sparkles size={18} /></span>
                <span><BookOpen size={18} /></span>
                <span><Check size={18} /></span>
                <span><Home size={18} /></span>
                <span><ArrowUpRight size={18} /></span>
              </div>
            </div>
          </div>

          <div className="ct-section-head">
            <div>
              <h2>Chọn chức năng</h2>
              <p>Mở đúng không gian theo nhu cầu của bạn.</p>
            </div>
          </div>

          <div className="ct-module-grid">
            <Link className="ct-module-card learning" to="/dao-tao">
              <span className="ct-module-top">
                <span className="ct-module-icon">
                  <BookOpenCheck size={22} />
                </span>
                <span className="ct-module-meta">DÀNH CHO NHÂN SỰ</span>
              </span>
              <h3>Học tập &amp; thực hành</h3>
              <p>
                Học chuyên đề về thương hiệu, sản phẩm và chính sách; ôn thẻ ghi nhớ, xử lý tình huống và kiểm tra kiến thức tư vấn.
              </p>
              <span className="ct-module-points">
                <span>5 chuyên đề</span>
                <span>Thẻ ghi nhớ</span>
                <span>Tình huống</span>
                <span>Kiểm tra</span>
              </span>
              <span className="ct-module-link">
                Vào trung tâm học tập <b>→</b>
              </span>
            </Link>

            <Link className="ct-module-card sales" to="/salekit/flipbook">
              <span className="ct-module-top">
                <span className="ct-module-icon">
                  <Compass size={22} />
                </span>
                <span className="ct-module-meta">DÀNH CHO PHỤ HUYNH &amp; HỌC SINH</span>
              </span>
              <h3>Cẩm nang CTECH</h3>
              <p>
                Giới thiệu hệ sinh thái giáo dục, môi trường học tập 22.000m², danh mục 7 Khoa – 34 Chuyên ngành và trải nghiệm VR Tour 360°.
              </p>
              <span className="ct-module-points">
                <span>56 trang</span>
                <span>Lật trang 3D</span>
                <span>7 Khoa · 34 Ngành</span>
                <span>VR Tour 360°</span>
              </span>
              <span className="ct-module-link">
                Mở cẩm nang <b>→</b>
              </span>
            </Link>
          </div>

          <p className="ct-footnote">
            Nội dung kế hoạch tuyển sinh, học phí, học bổng và các số liệu trong tài liệu là thông tin tham khảo cho đến khi được đơn vị phụ trách xác nhận và cập nhật.
          </p>
        </section>
      </main>
    </div>
  );
};
