import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Maximize2,
  Minimize2,
  BookOpen,
  CheckCircle2,
  ArrowRight,
  Compass,
  Award,
  Building2,
  Scale,
  MapPin,
  Layers,
} from 'lucide-react';
import { useAppMode } from '../context/ModeContext';
import { SafeImage } from '../components/SafeImage';
import {
  ECOSYSTEM_TIERS,
  WHO_PROFILES,
  COMPARE_TABS,
  CAMPUS_SPOTS,
  REAL_ACHIEVEMENTS,
  REAL_IMAGES,
} from '../data/ecosystemData';

const STAT_RIBBON = [
  { value: '22.000 m²', label: 'Khuôn viên tổ hợp N01–N05' },
  { value: '70%', label: 'Thời lượng thực hành chuyên sâu' },
  { value: '07 Khoa · 34 Ngành', label: 'Đa dạng lĩnh vực công nghệ & dịch vụ' },
  { value: '500+', label: 'Doanh nghiệp đối tác trong & ngoài nước' },
];

export const SalekitHub: React.FC = () => {
  const { isFullscreen, toggleFullscreen } = useAppMode();
  const [activeWhoId, setActiveWhoId] = useState<string>(WHO_PROFILES[1].id);
  const [activeCompareId, setActiveCompareId] = useState<string>(COMPARE_TABS[0].id);

  const activeWho = WHO_PROFILES.find((w) => w.id === activeWhoId) || WHO_PROFILES[0];
  const activeCompare = COMPARE_TABS.find((c) => c.id === activeCompareId) || COMPARE_TABS[0];

  return (
    <div>
      {/* SECTION 1: EDITORIAL HERO & STAT RIBBON */}
      <section className="sk-hero">
        <div className="container sk-hero-grid">
          <div>
            <span className="sk-hero-eyebrow">
              HỆ SINH THÁI GIÁO DỤC &amp; NGHỀ NGHIỆP HẢI PHONG GROUP
            </span>
            <h1>
              Thực học vững tay nghề.<br />
              <em>Thực nghiệp vươn toàn cầu.</em>
            </h1>
            <p>
              Hành trình học tập và phát triển sự nghiệp khép kín từ Trường THPT Hà Nội, Cao đẳng CTECH đến Đại học UTECH — kết nối trực tiếp hơn 500 doanh nghiệp trong nước và cơ hội việc làm tại Nhật Bản, CHLB Đức, Canada.
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '28px' }}>
              <a href="#lo-trinh" className="btn btn-primary">
                <Compass size={17} />
                <span>Khám phá lộ trình phù hợp</span>
              </a>
              <Link to="/salekit/flipbook" className="btn btn-outline" style={{ borderColor: 'rgba(255,255,255,0.45)', color: '#fff' }}>
                <BookOpen size={17} />
                <span>Mở Ấn phẩm 3D</span>
              </Link>
              <button
                type="button"
                className="sk-ghost-btn"
                onClick={toggleFullscreen}
                title="Chế độ trình chiếu toàn màn hình"
              >
                {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
                <span>{isFullscreen ? 'Thu nhỏ' : 'Toàn màn hình'}</span>
              </button>
            </div>
          </div>

          <div className="sk-hero-media">
            <SafeImage
              src={REAL_IMAGES.campusOverview}
              alt="Khuôn viên 22.000m² Trường CTECH thuộc Hệ sinh thái Hải Phong Group"
              style={{ width: '100%', height: '340px', objectFit: 'cover' }}
            />
            <div className="sk-hero-float-tag">
              <MapPin size={15} color="#f9c640" style={{ flexShrink: 0 }} />
              <div>
                <strong>Số 60 QL1A, Thường Tín, Hà Nội</strong>
                <small>Khuôn viên chuẩn 22.000m² · KTX &amp; Xưởng thực hành</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Stat Ribbon */}
      <div className="sk-stat-ribbon-wrap">
        <div className="container">
          <div className="sk-stat-ribbon">
            {STAT_RIBBON.map((item) => (
              <div key={item.value} className="sk-stat-cell">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 2: 4-TIER HAI PHONG ECOSYSTEM */}
      <section className="section">
        <div className="container">
          <div style={{ marginBottom: '32px' }}>
            <span className="eyebrow">HỆ SINH THÁI HẢI PHONG GROUP</span>
            <h2>Bốn mảnh ghép trong một hành trình phát triển</h2>
            <p style={{ maxWidth: '760px' }}>
              Người học được đồng hành xuyên suốt từ bậc Phổ thông, đào tạo nghề Cao đẳng, chuyên sâu Đại học cho tới thực tập và tuyển dụng chính thức tại các doanh nghiệp hàng đầu.
            </p>
          </div>

          <div className="sk-tier-grid">
            {ECOSYSTEM_TIERS.map((item) => (
              <article key={item.id} className="sk-tier-card">
                <div className="sk-tier-img-wrap">
                  <SafeImage src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <span className="sk-tier-badge">{item.tier}</span>
                </div>
                <div className="sk-tier-body">
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#08734d', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                    {item.badge}
                  </span>
                  <h3>{item.title}</h3>
                  <div className="sk-tier-sub">{item.subtitle}</div>
                  <p style={{ fontSize: '0.86rem', marginBottom: '12px' }}>{item.description}</p>
                  <ul className="sk-tier-list">
                    {item.highlights.map((h) => (
                      <li key={h}>
                        <CheckCircle2 size={14} color="#08734d" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: PERSONALIZED PATHFINDER (WHO -> WHY -> FUTURE) */}
      <section className="section tint" id="lo-trinh">
        <div className="container">
          <div style={{ marginBottom: '26px' }}>
            <span className="eyebrow">ĐỊNH HƯỚNG NGHỀ NGHIỆP</span>
            <h2>Lộ trình nào dành riêng cho bạn?</h2>
            <p>Chọn giai đoạn học tập hiện tại để xem ngay điểm mạnh phù hợp, chính sách hỗ trợ và bước tiến trong 3 năm tới.</p>
          </div>

          <div className="sk-who-pills">
            {WHO_PROFILES.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`sk-who-pill ${activeWhoId === p.id ? 'active' : ''}`}
                onClick={() => setActiveWhoId(p.id)}
              >
                <span style={{ display: 'block', fontSize: '0.72rem', fontWeight: 800, color: '#08734d', marginBottom: '6px' }}>
                  {p.tag}
                </span>
                <strong style={{ display: 'block', fontSize: '0.94rem', lineHeight: 1.35, color: 'inherit' }}>{p.label}</strong>
              </button>
            ))}
          </div>

          <div className="sk-who-result">
            <div>
              <span className="eyebrow">LỢI THẾ VƯỢT TRỘI · {activeWho.tag}</span>
              <h3 style={{ marginTop: '8px', fontSize: '1.45rem' }}>{activeWho.recommendedBranch}</h3>
              <p style={{ marginBottom: '16px', fontSize: '0.92rem' }}>{activeWho.audience}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {activeWho.whyReasons.map((reason, idx) => (
                  <div
                    key={reason}
                    style={{
                      display: 'flex',
                      gap: '12px',
                      background: '#f4faf6',
                      border: '1px solid #d9ebe0',
                      borderRadius: '12px',
                      padding: '13px 15px',
                    }}
                  >
                    <span style={{ fontWeight: 900, color: '#08734d' }}>0{idx + 1}</span>
                    <span style={{ fontSize: '0.9rem', color: '#132b21' }}>{reason}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '18px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {activeWho.suggestedMajors.map((m) => (
                  <span
                    key={m}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      background: '#fff6d8',
                      color: '#6b4e00',
                      padding: '6px 12px',
                      borderRadius: '999px',
                      fontSize: '0.79rem',
                      fontWeight: 800,
                    }}
                  >
                    <Award size={13} color="#b58300" />
                    <span>{m}</span>
                  </span>
                ))}
              </div>
            </div>

            <div style={{ background: '#073f30', color: '#ffffff', borderRadius: '18px', padding: '26px', display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.12em', color: '#f9c640' }}>
                CỘT MỐC PHÁT TRIỂN QUA TỪNG NĂM
              </span>
              <h3 style={{ color: '#ffffff', marginTop: '8px', marginBottom: '18px' }}>Từ giảng đường đến tương lai vững chắc</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', flex: 1 }}>
                {activeWho.futureSteps.map((st) => (
                  <div
                    key={st.year}
                    style={{
                      background: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(255,255,255,0.16)',
                      borderRadius: '14px',
                      padding: '14px 16px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                      <span
                        style={{
                          background: '#f9c640',
                          color: '#073f30',
                          fontSize: '0.72rem',
                          fontWeight: 900,
                          padding: '3px 9px',
                          borderRadius: '6px',
                        }}
                      >
                        {st.year}
                      </span>
                      <strong style={{ color: '#ffffff', fontSize: '0.96rem' }}>{st.title}</strong>
                    </div>
                    <p style={{ color: '#d0e8db', fontSize: '0.84rem', margin: 0 }}>{st.detail}</p>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <Link to="/salekit/flipbook" className="btn btn-primary btn-sm">
                  <span>{activeWho.ctaText}</span>
                  <ArrowRight size={15} />
                </Link>
                <Link to="/dang-ky" className="sk-ghost-btn">
                  Đăng ký tư vấn ngay
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: CAMPUS 22.000m² & REAL ACHIEVEMENTS */}
      <section className="section" id="khong-gian">
        <div className="container">
          <div style={{ marginBottom: '26px' }}>
            <span className="eyebrow">CƠ SỞ VẬT CHẤT &amp; THÀNH TỰU</span>
            <h2>Hạ tầng chuẩn thực chiến &amp; Dấu ấn hội nhập quốc tế</h2>
            <p>Không gian học tập hiện đại rộng 22.000m² cùng những bước tiến thực tế của sinh viên tại các tập đoàn trong và ngoài nước.</p>
          </div>

          <div className="sk-magazine-grid">
            <div className="sk-photo-collage">
              <div className="sk-photo-main">
                <SafeImage src={CAMPUS_SPOTS[0].image} alt={CAMPUS_SPOTS[0].title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div className="sk-photo-label">
                  <Building2 size={14} style={{ verticalAlign: '-2px', marginRight: '6px', color: '#f9c640' }} />
                  {CAMPUS_SPOTS[0].code} — {CAMPUS_SPOTS[0].title}
                </div>
              </div>
              {CAMPUS_SPOTS.slice(1).map((spot) => (
                <div key={spot.id} className="sk-photo-sub">
                  <SafeImage src={spot.image} alt={spot.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div className="sk-photo-label">
                    {spot.code}: {spot.title}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {REAL_ACHIEVEMENTS.map((ach) => (
                <div key={ach.id} className="sk-ach-card">
                  <div style={{ height: '86px', borderRadius: '10px', overflow: 'hidden', background: '#073f30' }}>
                    <SafeImage src={ach.image} alt={ach.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#08734d', letterSpacing: '0.06em' }}>
                      <Award size={12} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
                      {ach.tag}
                    </span>
                    <h4 style={{ fontSize: '0.94rem', margin: '3px 0 4px', color: 'var(--darker)' }}>{ach.title}</h4>
                    <p style={{ fontSize: '0.8rem', margin: 0, lineHeight: 1.45 }}>{ach.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: MULTI-DIMENSIONAL COMPARE TABLE */}
      <section className="section tint" id="doi-chieu">
        <div className="container">
          <div style={{ marginBottom: '22px' }}>
            <span className="eyebrow">SO SÁNH MINH BẠCH</span>
            <h2>
              <Scale size={26} color="#08734d" style={{ verticalAlign: '-4px', marginRight: '8px' }} />
              Đối chiếu chi tiết các lộ trình đào tạo
            </h2>
            <p>Đặt các bậc học, chi phí, thời gian thực hành và cơ hội nghề nghiệp lên cùng một bảng để dễ dàng cân nhắc.</p>
          </div>

          <div className="sk-compare-tabs" role="tablist">
            {COMPARE_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeCompareId === tab.id}
                className={`sk-compare-tab ${activeCompareId === tab.id ? 'active' : ''}`}
                onClick={() => setActiveCompareId(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="sk-compare-table">
              <thead>
                <tr>
                  {activeCompare.columns.map((col) => (
                    <th key={col}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {activeCompare.rows.map((row) => (
                  <tr key={row.criteria}>
                    <td>{row.criteria}</td>
                    {row.values.map((val, i) => (
                      <td key={i}>{val}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 6: EDITORIAL CLOSING CALLOUT */}
      <section className="section green" style={{ padding: '58px 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <span style={{ color: '#f9c640', fontSize: '0.78rem', fontWeight: 800, letterSpacing: '0.12em' }}>
              ẤN PHẨM TƯƠNG TÁC HỆ SINH THÁI
            </span>
            <h2 style={{ margin: '6px 0 8px' }}>Khám phá sâu từng ngành học qua Ấn phẩm 3D</h2>
            <p style={{ margin: 0, maxWidth: '640px' }}>
              Trải nghiệm góc nhìn chi tiết về nghề nghiệp tương lai, giờ thực hành tại xưởng, học bổng doanh nghiệp và chính sách hỗ trợ học phí theo từng chuyên ngành.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link to="/salekit/flipbook" className="btn btn-primary">
              <Layers size={17} />
              <span>Mở Ấn phẩm 3D ngay</span>
            </Link>
            <Link to="/dang-ky" className="btn btn-outline" style={{ borderColor: '#fff', color: '#fff' }}>
              Đăng ký tư vấn tuyển sinh
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
