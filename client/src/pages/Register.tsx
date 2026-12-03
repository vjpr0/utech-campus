import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, AlertCircle, Sparkles, Award } from 'lucide-react';
import type { Major } from '../types';
import { apiFetch } from '../utils/apiClient';

export const Register: React.FC = () => {
  const [majors, setMajors] = useState<Major[]>([]);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [majorInterest, setMajorInterest] = useState('');
  const [graduationYear, setGraduationYear] = useState('2026');
  const [notes, setNotes] = useState('');

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    apiFetch<Major[]>('/api/majors', { signal: controller.signal })
      .then(d => {
        if (d.success && d.data && d.data.length > 0) {
          setMajors(d.data);
          setMajorInterest(d.data[0].name);
        }
      })
      .catch(() => {});

    return () => controller.abort();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');

    if (!fullName || !phone || !email || !majorInterest) {
      setErrorMsg('Vui lòng điền đầy đủ các thông tin bắt buộc (*)');
      return;
    }

    setLoading(true);
    try {
      const data = await apiFetch('/api/admissions/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName,
          phone,
          email,
          major_interest: majorInterest,
          graduation_year: graduationYear,
          notes
        })
      });

      if (data.success) {
        setSuccessMsg(data.message || 'Đăng ký thành công!');
        setFullName('');
        setPhone('');
        setEmail('');
        setNotes('');
      } else {
        setErrorMsg(data.message || 'Có lỗi xảy ra, vui lòng thử lại.');
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Không thể kết nối đến máy chủ. Vui lòng kiểm tra lại mạng.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <section style={{ backgroundColor: '#f0f7f3', padding: '50px 0 60px', borderBottom: '1px solid var(--line)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '780px' }}>
          <span className="badge gold">
            <Sparkles size={14} /> CỔNG TIẾP NHẬN HỒ SƠ TRỰC TUYẾN 2026
          </span>
          <h1 style={{ marginTop: '16px' }}>Đăng ký tư vấn tuyển sinh UTECH</h1>
          <p style={{ fontSize: '1.1rem', marginTop: '12px' }}>
            Điền thông tin để nhận tài liệu cẩm nang ngành học, hướng dẫn đăng ký xét tuyển sớm và xét duyệt học bổng khuyến học Bách Khoa.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '840px' }}>
          <div className="form-card">
            {successMsg && (
              <div style={{
                background: '#e8f7ee',
                border: '1px solid #75d19a',
                color: '#08734d',
                padding: '20px',
                borderRadius: '12px',
                marginBottom: '28px',
                display: 'flex',
                alignItems: 'center',
                gap: '14px'
              }}>
                <CheckCircle2 size={28} />
                <div>
                  <strong>{successMsg}</strong>
                  <p style={{ margin: '4px 0 0', color: '#165737', fontSize: '0.9rem' }}>
                    Thầy cô ban tuyển sinh sẽ gọi điện trực tiếp hoặc gửi thông tin chi tiết qua email của bạn trong thời gian sớm nhất.
                  </p>
                </div>
              </div>
            )}

            {errorMsg && (
              <div style={{
                background: '#fdeeed',
                border: '1px solid #f59b95',
                color: '#c22d23',
                padding: '16px 20px',
                borderRadius: '12px',
                marginBottom: '24px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <AlertCircle size={22} />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="form-grid">
              <div className="form-group">
                <label className="form-label">Họ và tên thí sinh (*)</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Ví dụ: Nguyễn Văn An"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Số điện thoại Zalo / Di động (*)</label>
                <input 
                  type="tel" 
                  className="form-control" 
                  placeholder="Ví dụ: 0912 345 678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Địa chỉ Email (*)</label>
                <input 
                  type="email" 
                  className="form-control" 
                  placeholder="Ví dụ: email@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Năm tốt nghiệp THPT</label>
                <select 
                  className="form-control"
                  value={graduationYear}
                  onChange={(e) => setGraduationYear(e.target.value)}
                >
                  <option value="2026">2026 (Năm nay)</option>
                  <option value="2025">2025</option>
                  <option value="2024">2024</option>
                  <option value="Trước 2024">Trước 2024 (Đã tốt nghiệp)</option>
                </select>
              </div>

              <div className="form-group full">
                <label className="form-label">Ngành đào tạo quan tâm hàng đầu (*)</label>
                <select 
                  className="form-control"
                  value={majorInterest}
                  onChange={(e) => setMajorInterest(e.target.value)}
                  required
                >
                  {majors.map(m => (
                    <option key={m.id} value={m.name}>
                      {m.name} ({m.faculty_name})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group full">
                <label className="form-label">Ghi chú hoặc câu hỏi dành cho ban tư vấn (nếu có)</label>
                <textarea 
                  className="form-control" 
                  rows={4} 
                  placeholder="Bạn muốn hỏi về học phí, điểm chuẩn xét học bạ, hay chính sách học bổng..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div className="form-group full" style={{ marginTop: '10px' }}>
                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  disabled={loading}
                  style={{ width: '100%', padding: '16px', fontSize: '1.05rem' }}
                >
                  <Send size={18} />
                  {loading ? 'Đang gửi hồ sơ...' : 'Xác nhận gửi thông tin đăng ký tư vấn'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
