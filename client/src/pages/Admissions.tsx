import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CheckCircle2, Award, FileText, ArrowRight, Sparkles } from 'lucide-react';

export const Admissions: React.FC = () => {
  return (
    <div>
      <section style={{ backgroundColor: '#f0f7f3', padding: '50px 0 60px', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <span className="badge gold">
            <Sparkles size={14} /> THÔNG BÁO CHÍNH THỨC
          </span>
          <h1 style={{ marginTop: '16px' }}>Đề án tuyển sinh Đại học chính quy 2026</h1>
          <p style={{ maxWidth: '720px', marginTop: '14px', fontSize: '1.1rem' }}>
            UTECH xét tuyển đa dạng phương thức, tạo điều kiện thuận lợi nhất cho thí sinh có năng khiếu và đam mê khoa học công nghệ.
          </p>
        </div>
      </section>

      {/* 4 Phương thức xét tuyển */}
      <section className="section">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">PHƯƠNG THỨC XÉT TUYỂN</span>
            <h2>4 Phương thức tuyển sinh linh hoạt</h2>
          </div>

          <div className="grid-4">
            <div className="card" style={{ padding: '24px' }}>
              <span className="badge" style={{ marginBottom: '14px' }}>Phương thức 1</span>
              <h3>Xét điểm thi TN THPT</h3>
              <p>Dựa trên kết quả kỳ thi tốt nghiệp THPT năm 2026 với các tổ hợp: A00, A01, B00, D01, D07.</p>
              <div style={{ marginTop: 'auto', fontSize: '0.85rem', color: '#08734d', fontWeight: 700 }}>
                Chỉ tiêu: 50%
              </div>
            </div>

            <div className="card" style={{ padding: '24px' }}>
              <span className="badge" style={{ marginBottom: '14px' }}>Phương thức 2</span>
              <h3>Xét kết quả Đánh giá năng lực</h3>
              <p>Sử dụng điểm thi ĐGNL của ĐHQG TP.HCM hoặc ĐHQG Hà Nội tổ chức.</p>
              <div style={{ marginTop: 'auto', fontSize: '0.85rem', color: '#08734d', fontWeight: 700 }}>
                Chỉ tiêu: 25%
              </div>
            </div>

            <div className="card" style={{ padding: '24px' }}>
              <span className="badge" style={{ marginBottom: '14px' }}>Phương thức 3</span>
              <h3>Xét kết quả học bạ THPT</h3>
              <p>Xét tổng điểm trung bình 3 môn theo tổ hợp hoặc điểm trung bình cả năm lớp 12 từ 18.0 trở lên.</p>
              <div style={{ marginTop: 'auto', fontSize: '0.85rem', color: '#08734d', fontWeight: 700 }}>
                Chỉ tiêu: 20%
              </div>
            </div>

            <div className="card" style={{ padding: '24px' }}>
              <span className="badge gold" style={{ marginBottom: '14px' }}>Phương thức 4</span>
              <h3>Xét tuyển thẳng & Ưu tiên</h3>
              <p>Dành cho thí sinh đạt giải học sinh giỏi quốc gia, cuộc thi KHKT hoặc có chứng chỉ IELTS 6.0+.</p>
              <div style={{ marginTop: 'auto', fontSize: '0.85rem', color: '#946908', fontWeight: 700 }}>
                Chỉ tiêu: 5%
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Học bổng & Mốc thời gian */}
      <section className="section tint">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '48px', alignItems: 'center' }}>
          <div>
            <span className="eyebrow">CHÍNH SÁCH KHUYẾN TÀI</span>
            <h2>Quỹ học bổng tài năng Bách Khoa UTECH</h2>
            <p style={{ marginBottom: '24px' }}>
              Nhà trường dành hơn 35 tỷ đồng mỗi năm để trao tặng các suất học bổng toàn phần, bán phần cho sinh viên xuất sắc:
            </p>
            <div style={{ display: 'grid', gap: '14px' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <Award size={22} color="#08734d" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Học bổng Thủ khoa UTECH (100% học phí toàn khóa)</strong>
                  <p style={{ margin: 0, fontSize: '0.9rem' }}>Trao tặng cho thủ khoa các phương thức xét tuyển và thí sinh đoạt giải Nhất/Nhì quốc gia.</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <Award size={22} color="#08734d" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Học bổng Nữ sinh theo học ngành Kỹ thuật (50% học phí năm nhất)</strong>
                  <p style={{ margin: 0, fontSize: '0.9rem' }}>Khuyến khích sinh viên nữ theo đuổi lĩnh vực STEM, vi mạch và AI.</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <Award size={22} color="#08734d" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Học bổng Doanh nghiệp đồng hành (10 - 30 triệu/suất)</strong>
                  <p style={{ margin: 0, fontSize: '0.9rem' }}>Do các tập đoàn đối tác công nghệ tài trợ trực tiếp cho sinh viên xuất sắc.</p>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '32px' }}>
              <Link to="/dang-ky" className="btn btn-primary">
                Đăng ký xét học bổng ngay
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="card" style={{ padding: '36px', background: '#ffffff' }}>
            <span className="eyebrow">LỊCH TRÌNH DỰ KIẾN</span>
            <h3 style={{ marginBottom: '20px' }}>Các mốc thời gian quan trọng</h3>
            <div style={{ display: 'grid', gap: '18px' }}>
              <div style={{ borderLeft: '3px solid var(--green)', paddingLeft: '14px' }}>
                <strong style={{ color: '#08734d' }}>Đợt 1: Xét tuyển sớm (Học bạ & ĐGNL)</strong>
                <p style={{ margin: '4px 0 0', fontSize: '0.85rem' }}>Từ 01/03/2026 đến 30/05/2026</p>
              </div>
              <div style={{ borderLeft: '3px solid var(--gold)', paddingLeft: '14px' }}>
                <strong style={{ color: '#946908' }}>Đợt 2: Xét điểm thi tốt nghiệp THPT</strong>
                <p style={{ margin: '4px 0 0', fontSize: '0.85rem' }}>Theo lịch công bố của Bộ GD&ĐT (Tháng 7/2026)</p>
              </div>
              <div style={{ borderLeft: '3px solid var(--dark)', paddingLeft: '14px' }}>
                <strong style={{ color: '#073f30' }}>Đợt 3: Nhập học chính thức & Nhận học bổng</strong>
                <p style={{ margin: '4px 0 0', fontSize: '0.85rem' }}>Dự kiến Tháng 8/2026</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
