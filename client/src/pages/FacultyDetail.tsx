import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check, BookOpen, Users, Award, ArrowRight } from 'lucide-react';

export const FacultyDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  return (
    <div>
      <section style={{ backgroundColor: '#f0f7f3', padding: '40px 0 50px', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <Link to="/khoa-vien" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#08734d', fontWeight: 700, marginBottom: '16px' }}>
            <ArrowLeft size={16} /> Quay lại danh sách Khoa – Viện
          </Link>
          <span className="eyebrow">CHI TIẾT ĐƠN VỊ ĐÀO TẠO</span>
          <h1>Khoa Công nghệ thông tin</h1>
          <p style={{ maxWidth: '680px', marginTop: '12px', fontSize: '1.1rem' }}>
            Đơn vị nòng cốt đào tạo nguồn nhân lực số chất lượng cao, đón đầu xu thế AI, An ninh mạng, Điện toán đám mây và Kỹ thuật phần mềm.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.4fr 0.6fr', gap: '48px' }}>
          <div>
            <h2>Giới thiệu chung về Khoa</h2>
            <p style={{ marginBottom: '24px' }}>
              Khoa Công nghệ thông tin quy tụ đội ngũ hơn 40 giảng viên là Giáo sư, Phó Giáo sư, Tiến sĩ và Thạc sĩ giàu kinh nghiệm nghiên cứu học thuật cũng như tư vấn kiến trúc phần mềm cho các tập đoàn lớn.
            </p>

            <h3 style={{ marginTop: '32px' }}>Các ngành đào tạo trực thuộc</h3>
            <div style={{ display: 'grid', gap: '14px', marginTop: '16px' }}>
              <Link to="/nganh-dao-tao/cong-nghe-thong-tin" className="card" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4 style={{ margin: 0, color: '#073f30' }}>Ngành Công nghệ thông tin (Software Engineering & Security)</h4>
                  <small style={{ color: '#5b7567' }}>Hệ chính quy 4 năm · Kỹ sư</small>
                </div>
                <ArrowRight size={18} color="#08734d" />
              </Link>

              <Link to="/nganh-dao-tao/tri-tue-nhan-tao" className="card" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4 style={{ margin: 0, color: '#073f30' }}>Ngành Trí tuệ nhân tạo & Khoa học dữ liệu (AI & Data Science)</h4>
                  <small style={{ color: '#5b7567' }}>Hệ chính quy 4 năm · Kỹ sư</small>
                </div>
                <ArrowRight size={18} color="#08734d" />
              </Link>
            </div>

            <h3 style={{ marginTop: '36px' }}>Hệ thống phòng nghiên cứu chuyên đề</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px', marginTop: '16px' }}>
              <div style={{ padding: '18px', background: '#f6faf7', borderRadius: '12px', border: '1px solid var(--line)' }}>
                <strong>Phòng Lab AI & Deep Learning</strong>
                <p style={{ margin: '6px 0 0', fontSize: '0.85rem' }}>Trang bị cụm máy chủ GPU hiệu năng cao hỗ trợ huấn luyện mô hình ngôn ngữ lớn.</p>
              </div>
              <div style={{ padding: '18px', background: '#f6faf7', borderRadius: '12px', border: '1px solid var(--line)' }}>
                <strong>Phòng Lab Cyber Security</strong>
                <p style={{ margin: '6px 0 0', fontSize: '0.85rem' }}>Môi trường giả lập phòng thủ tấn công mạng (Cyber Range) chuẩn quốc tế.</p>
              </div>
            </div>
          </div>

          <div>
            <div className="card" style={{ padding: '28px' }}>
              <span className="eyebrow">BAN CHỦ NHIỆM KHOA</span>
              <h3 style={{ margin: '8px 0 16px' }}>PGS. TS. Trần Quốc Hùng</h3>
              <p style={{ fontSize: '0.9rem', marginBottom: '20px' }}>
                "Khoa CNTT cam kết mang đến cho sinh viên chương trình cập nhật công nghệ mới nhất cùng cơ hội cọ xát với các đề tài nghiên cứu cấp bách của thời đại."
              </p>
              <div style={{ borderTop: '1px solid var(--line)', paddingTop: '16px', fontSize: '0.85rem', color: '#5b7567' }}>
                📧 Email: fit@utech.edu.vn<br />
                📍 Văn phòng: Tòa nhà Innovation, Phòng A.302
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
