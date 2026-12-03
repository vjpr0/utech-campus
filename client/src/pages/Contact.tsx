import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { apiFetch } from '../utils/apiClient';

export const Contact: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');

    if (!fullName || !email || !subject || !message) {
      setErrorMsg('Vui lòng điền đầy đủ các thông tin bắt buộc (*)');
      return;
    }

    setLoading(true);
    try {
      const data = await apiFetch('/api/admissions/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName,
          email,
          phone,
          subject,
          message
        })
      });

      if (data.success) {
        setSuccessMsg(data.message || 'Gửi liên hệ thành công!');
        setFullName('');
        setEmail('');
        setPhone('');
        setSubject('');
        setMessage('');
      } else {
        setErrorMsg(data.message || 'Có lỗi xảy ra, vui lòng thử lại.');
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Không thể kết nối đến máy chủ.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <section style={{ backgroundColor: '#f0f7f3', padding: '50px 0 60px', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <span className="eyebrow">KẾT NỐI VỚI CHÚNG TÔI</span>
          <h1>Thông tin liên hệ & Cơ sở đào tạo</h1>
          <p style={{ maxWidth: '680px', marginTop: '12px' }}>
            Ban Tuyển sinh và Hỗ trợ sinh viên UTECH luôn sẵn sàng giải đáp mọi thắc mắc của quý phụ huynh và học sinh.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '48px' }}>
          <div>
            <h2>Địa chỉ & Kênh liên lạc</h2>
            <p style={{ marginBottom: '28px' }}>
              Quý phụ huynh và học sinh có thể đến trực tiếp văn phòng tuyển sinh để tham quan khuôn viên và được tư vấn hướng nghiệp chuyên sâu.
            </p>

            <div style={{ display: 'grid', gap: '20px' }}>
              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <MapPin size={24} color="#08734d" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong style={{ color: '#073f30' }}>Cơ sở chính UTECH Future Campus:</strong>
                  <p style={{ margin: '4px 0 0' }}>Khu Công Nghệ Cao, TP. Hồ Chí Minh</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <Phone size={24} color="#08734d" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong style={{ color: '#073f30' }}>Hotline tư vấn tuyển sinh:</strong>
                  <p style={{ margin: '4px 0 0' }}>1900 888 999 · (028) 38.654.321</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <Mail size={24} color="#08734d" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong style={{ color: '#073f30' }}>Thư điện tử chính thức:</strong>
                  <p style={{ margin: '4px 0 0' }}>tuyensinh@utech.edu.vn · info@utech.edu.vn</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <Clock size={24} color="#08734d" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong style={{ color: '#073f30' }}>Giờ làm việc:</strong>
                  <p style={{ margin: '4px 0 0' }}>Thứ Hai – Thứ Bảy: 08:00 – 17:30</p>
                </div>
              </div>
            </div>
          </div>

          <div className="form-card">
            <h3 style={{ marginBottom: '8px' }}>Gửi thư liên hệ trực tuyến</h3>
            <p style={{ marginBottom: '24px', fontSize: '0.9rem' }}>
              Bộ phận phụ trách sẽ liên hệ phản hồi qua Email hoặc Số điện thoại trong 24 giờ.
            </p>

            {successMsg && (
              <div style={{ background: '#e8f7ee', border: '1px solid #75d19a', color: '#08734d', padding: '16px', borderRadius: '10px', marginBottom: '20px', display: 'flex', gap: '10px', alignItems: 'center' }}>
                <CheckCircle2 size={20} />
                <span>{successMsg}</span>
              </div>
            )}

            {errorMsg && (
              <div style={{ background: '#fdeeed', border: '1px solid #f59b95', color: '#c22d23', padding: '16px', borderRadius: '10px', marginBottom: '20px', display: 'flex', gap: '10px', alignItems: 'center' }}>
                <AlertCircle size={20} />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '16px' }}>
              <div>
                <label className="form-label">Họ và tên (*)</label>
                <input 
                  type="text" 
                  className="form-control" 
                  style={{ width: '100%' }}
                  placeholder="Họ và tên của bạn"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  required 
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label className="form-label">Email (*)</label>
                  <input 
                    type="email" 
                    className="form-control" 
                    style={{ width: '100%' }}
                    placeholder="email@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required 
                  />
                </div>
                <div>
                  <label className="form-label">Số điện thoại</label>
                  <input 
                    type="tel" 
                    className="form-control" 
                    style={{ width: '100%' }}
                    placeholder="0912..."
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="form-label">Chủ đề (*)</label>
                <input 
                  type="text" 
                  className="form-control" 
                  style={{ width: '100%' }}
                  placeholder="Ví dụ: Tư vấn học bổng, Đăng ký tham quan campus..."
                  value={subject}
                  onChange={e => setSubject(e.target.value)}
                  required 
                />
              </div>

              <div>
                <label className="form-label">Nội dung tin nhắn (*)</label>
                <textarea 
                  className="form-control" 
                  style={{ width: '100%' }}
                  rows={4}
                  placeholder="Nội dung cần hỗ trợ..."
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  required 
                />
              </div>

              <button type="submit" className="btn btn-primary" disabled={loading} style={{ marginTop: '8px' }}>
                <Send size={18} />
                {loading ? 'Đang gửi...' : 'Gửi lời nhắn'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
