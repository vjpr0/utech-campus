import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpenCheck,
  Compass,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Layers,
  Brain,
  MessagesSquare,
  ClipboardCheck,
  BookOpen,
  Box,
  GraduationCap,
  Globe2,
  Building2,
  Briefcase,
  Users,
} from 'lucide-react';
import { PortalTopbar } from '../components/PortalTopbar';
import '../styles/portal-home.css';

const STATS = [
  { value: '7', label: 'Khoa đào tạo', icon: Layers },
  { value: '34', label: 'Chuyên ngành', icon: GraduationCap },
  { value: '22.000m²', label: 'Khuôn viên', icon: Building2 },
  { value: '500+', label: 'Doanh nghiệp đối tác', icon: Briefcase },
  { value: '100%', label: 'Sinh viên có việc làm', icon: Users },
];

export const PortalDashboard: React.FC = () => {
  return (
    <div className="ct-portal-shell ph-shell">
      <PortalTopbar />

      <main className="ph-main">
        {/* HERO */}
        <section className="ph-hero">
          <div className="ph-hero-bg" aria-hidden="true">
            <span className="ph-glow g1" />
            <span className="ph-glow g2" />
            <span className="ph-grid" />
          </div>

          <div className="ph-hero-inner">
            <div className="ph-hero-copy">
              <span className="ph-eyebrow">
                <Sparkles size={13} />
                TRƯỜNG CAO ĐẲNG KỸ THUẬT – CÔNG NGHỆ BÁCH KHOA
              </span>
              <h1>
                CTECH EDUCATION
                <span className="ph-gold">ECOSYSTEM</span>
              </h1>
              <p className="ph-motto">
                <span>Thực học</span>
                <i aria-hidden="true" />
                <span>Thực hành</span>
                <i aria-hidden="true" />
                <span>Thực nghiệp</span>
              </p>
              <div className="ph-actions">
                <Link className="ph-btn primary" to="/dao-tao">
                  Bắt đầu học <ArrowRight size={17} />
                </Link>
                <Link className="ph-btn ghost" to="/salekit/flipbook">
                  <BookOpen size={17} /> Mở cẩm nang
                </Link>
              </div>
            </div>

            <div className="ph-hero-visual" aria-label="Khuôn viên Trường CTECH">
              <div className="ph-photo-frame">
                <img src="/brochure/ctech_official/p01_01.jpg" alt="Tòa nhà Trường Cao đẳng Kỹ thuật – Công nghệ Bách Khoa" />
                <span className="ph-photo-shade" />
                <span className="ph-photo-caption">
                  <b>Since 2008</b>
                  Campus Thường Tín · Hà Nội
                </span>
              </div>
              <div className="ph-float f1">
                <span className="ph-float-ico"><Layers size={16} /></span>
                <span>
                  <b>7 Khoa · 34 Ngành</b>
                  <small>Đào tạo thực chiến</small>
                </span>
              </div>
              <div className="ph-float f2">
                <span className="ph-float-ico gold"><Box size={16} /></span>
                <span>
                  <b>VR Tour 360°</b>
                  <small>Tham quan campus</small>
                </span>
              </div>
              <div className="ph-float f3">
                <span className="ph-float-ico"><Globe2 size={16} /></span>
                <span>
                  <b>Nhật · Hàn · Đức</b>
                  <small>Cơ hội quốc tế</small>
                </span>
              </div>
            </div>
          </div>

          <div className="ph-stats">
            {STATS.map(({ value, label, icon: Icon }) => (
              <div className="ph-stat" key={label}>
                <span className="ph-stat-ico"><Icon size={17} /></span>
                <span className="ph-stat-txt">
                  <strong>{value}</strong>
                  <small>{label}</small>
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* MODULES */}
        <section className="ph-modules">
          <div className="ph-section-head">
            <span className="ph-kicker">MỘT NỀN TẢNG · HAI CHỨC NĂNG</span>
            <h2>Chọn chức năng</h2>
            <p>Mở đúng không gian theo nhu cầu của bạn.</p>
          </div>

          <div className="ph-module-grid">
            <Link className="ph-card learning" to="/dao-tao">
              <span className="ph-card-media">
                <span className="ph-card-photo"><img src="/brochure/ctech_official/p03_02.jpg" alt="" /></span>
                <span className="ph-card-badge">DÀNH CHO NHÂN SỰ</span>
                <span className="ph-card-icon"><BookOpenCheck size={22} /></span>
              </span>
              <span className="ph-card-body">
                <h3>Học tập &amp; thực hành</h3>
                <p>
                  Học chuyên đề về thương hiệu, sản phẩm và chính sách; ôn thẻ ghi nhớ, xử lý tình huống và kiểm tra kiến thức tư vấn.
                </p>
                <span className="ph-chips">
                  <span><Layers size={12} /> 5 chuyên đề</span>
                  <span><Brain size={12} /> Thẻ ghi nhớ</span>
                  <span><MessagesSquare size={12} /> Tình huống</span>
                  <span><ClipboardCheck size={12} /> Kiểm tra</span>
                </span>
                <span className="ph-card-link">
                  Vào trung tâm học tập
                  <span className="ph-arrow"><ArrowUpRight size={17} /></span>
                </span>
              </span>
            </Link>

            <Link className="ph-card sales" to="/salekit/flipbook">
              <span className="ph-card-media">
                <span className="ph-card-photo"><img src="/brochure/scholarship_ceremony.jpg" alt="" /></span>
                <span className="ph-card-badge">DÀNH CHO PHỤ HUYNH &amp; HỌC SINH</span>
                <span className="ph-card-icon"><Compass size={22} /></span>
              </span>
              <span className="ph-card-body">
                <h3>Cẩm nang CTECH</h3>
                <p>
                  Giới thiệu hệ sinh thái giáo dục, môi trường học tập 22.000m², danh mục 7 Khoa – 34 Chuyên ngành và trải nghiệm VR Tour 360°.
                </p>
                <span className="ph-chips">
                  <span><BookOpen size={12} /> 64 trang</span>
                  <span><Sparkles size={12} /> Lật trang 3D</span>
                  <span><GraduationCap size={12} /> 7 Khoa · 34 Ngành</span>
                  <span><Box size={12} /> VR Tour 360°</span>
                </span>
                <span className="ph-card-link">
                  Mở cẩm nang
                  <span className="ph-arrow"><ArrowUpRight size={17} /></span>
                </span>
              </span>
            </Link>

            <Link className="ph-card sales thpt" to="/salekit/thpt">
              <span className="ph-card-media">
                <span className="ph-card-photo"><img src="/brochure/ctech_official/p11_02.jpg" alt="" /></span>
                <span className="ph-card-badge">DÀNH CHO HỌC SINH LỚP 9 &amp; PHỤ HUYNH</span>
                <span className="ph-card-icon"><GraduationCap size={22} /></span>
              </span>
              <span className="ph-card-body">
                <h3>Cẩm nang THPT Hà Nội</h3>
                <p>
                  Học THPT ngay trong campus CTECH: chương trình GDPT 2018, tổ hợp môn, hướng nghiệp tại xưởng – lab và tuyển sinh lớp 10.
                </p>
                <span className="ph-chips">
                  <span><BookOpen size={12} /> Bản khung · đang cập nhật</span>
                  <span><Sparkles size={12} /> Lật trang 3D</span>
                  <span><Box size={12} /> VR Tour 360°</span>
                </span>
                <span className="ph-card-link">
                  Mở cẩm nang THPT
                  <span className="ph-arrow"><ArrowUpRight size={17} /></span>
                </span>
              </span>
            </Link>
          </div>

          <p className="ph-footnote">
            Nội dung kế hoạch tuyển sinh, học phí, học bổng và các số liệu trong tài liệu là thông tin tham khảo cho đến khi được đơn vị phụ trách xác nhận và cập nhật.
          </p>
        </section>
      </main>
    </div>
  );
};
