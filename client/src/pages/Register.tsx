import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, CheckCircle2, AlertCircle, Sparkles, GraduationCap, Tag } from 'lucide-react';
import type { Major, SchoolCode } from '../types';
import { apiFetch } from '../utils/apiClient';
import { getFlipbookRefCode } from '../utils/flipbookAnalytics';

const SCHOOL_OPTIONS: {
  code: SchoolCode;
  shortName: string;
  title: string;
  desc: string;
  gradLabel: string;
}[] = [
  {
    code: 'ctech',
    shortName: 'CTECH (Cao đẳng)',
    title: 'Đăng ký tư vấn tuyển sinh CTECH',
    desc: 'Điền thông tin để nhận cẩm nang 34 chuyên ngành thực chiến, lộ trình Từ năm 2 Mở khóa thu nhập và chính sách học bổng.',
    gradLabel: 'Năm tốt nghiệp THPT / THCS',
  },
  {
    code: 'utech',
    shortName: 'UTECH (Đại học)',
    title: 'Đăng ký tư vấn tuyển sinh UTECH',
    desc: 'Điền thông tin để nhận tài liệu 6 ngành Đại học ứng dụng thực hành, tư vấn xét tuyển sớm và học bổng Bách Khoa.',
    gradLabel: 'Năm tốt nghiệp THPT',
  },
  {
    code: 'thpt',
    shortName: 'THPT Hà Nội',
    title: 'Đăng ký tư vấn tuyển sinh THPT Hà Nội',
    desc: 'Điền thông tin để được tư vấn tổ hợp môn GDPT 2018, định hướng nghề nghiệp sớm và lộ trình học tập.',
    gradLabel: 'Năm tốt nghiệp THCS',
  },
];

function parseInitialSchool(raw: string | null): SchoolCode {
  const val = (raw || '').trim().toLowerCase();
  if (val === 'utech' || val === 'thpt' || val === 'ctech') return val;
  return 'ctech';
}

export const Register: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [school, setSchool] = useState<SchoolCode>(() =>
    parseInitialSchool(searchParams.get('school'))
  );
  const [majors, setMajors] = useState<Major[]>([]);
  const [loadedSchool, setLoadedSchool] = useState<SchoolCode | null>(null);
  const loadingMajors = loadedSchool !== school;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [majorInterest, setMajorInterest] = useState('');
  const [graduationYear, setGraduationYear] = useState('2026');
  const [notes, setNotes] = useState('');
  const [website, setWebsite] = useState('');

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const refFromUrl = (searchParams.get('ref') || searchParams.get('utm_source') || '').trim();
  const activeRefCode = (refFromUrl || getFlipbookRefCode())
    .replace(/[^a-zA-Z0-9._-]/g, '')
    .slice(0, 40);

  const schoolMeta = SCHOOL_OPTIONS.find((s) => s.code === school) || SCHOOL_OPTIONS[0];

  useEffect(() => {
    const controller = new AbortController();
    const preferredMajor = (searchParams.get('major') || '').trim().toLowerCase();

    apiFetch<Major[]>(`/api/majors?school=${school}`, { signal: controller.signal })
      .then((d) => {
        if (d.success && d.data && d.data.length > 0) {
          setMajors(d.data);
          const matched = preferredMajor
            ? d.data.find((m) => m.name.toLowerCase().includes(preferredMajor))
            : undefined;
          setMajorInterest(matched ? matched.name : d.data[0].name);
        } else {
          setMajors([]);
          setMajorInterest('');
        }
        setLoadedSchool(school);
      })
      .catch(() => {
        setLoadedSchool(school);
      });

    return () => controller.abort();
  }, [school, searchParams]);

  const handleSelectSchool = (nextSchool: SchoolCode) => {
    setSchool(nextSchool);
    setSuccessMsg('');
    setErrorMsg('');
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('school', nextSchool);
    nextParams.delete('major');
    setSearchParams(nextParams, { replace: true });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');

    if (!fullName.trim() || !phone.trim() || !majorInterest) {
      setErrorMsg('Vui lòng điền đầy đủ Họ tên, Số điện thoại và Ngành học quan tâm (*)');
      return;
    }

    setLoading(true);
    try {
      const data = await apiFetch('/api/admissions/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          school,
          full_name: fullName,
          phone,
          email,
          major_interest: majorInterest,
          graduation_year: graduationYear,
          notes,
          ref_code: activeRefCode,
          website,
        }),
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
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Không thể kết nối đến máy chủ. Vui lòng kiểm tra lại mạng.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <section
        style={{
          backgroundColor: '#f0f7f3',
          padding: '44px 0 52px',
          borderBottom: '1px solid var(--line)',
        }}
      >
        <div className="container" style={{ textAlign: 'center', maxWidth: '820px' }}>
          <span className="badge gold">
            <Sparkles size={14} /> CỔNG TIẾP NHẬN HỒ SƠ TRỰC TUYẾN 2026
          </span>
          <h1 style={{ marginTop: '16px' }}>{schoolMeta.title}</h1>
          <p style={{ fontSize: '1.08rem', marginTop: '12px' }}>{schoolMeta.desc}</p>

          <div
            role="group"
            aria-label="Chọn trường đăng ký tư vấn"
            style={{
              display: 'inline-flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '8px',
              marginTop: '22px',
              padding: '6px',
              background: '#ffffff',
              borderRadius: '999px',
              border: '1px solid #cde2d6',
              boxShadow: '0 4px 14px rgba(7, 63, 48, 0.06)',
            }}
          >
            {SCHOOL_OPTIONS.map((opt) => {
              const active = opt.code === school;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => handleSelectSchool(opt.code)}
                  aria-pressed={active}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '9px 16px',
                    borderRadius: '999px',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    background: active ? '#08734d' : 'transparent',
                    color: active ? '#ffffff' : '#0b3a29',
                    transition: 'all 0.16s ease',
                  }}
                >
                  <GraduationCap size={15} />
                  <span>{opt.shortName}</span>
                </button>
              );
            })}
          </div>

          {activeRefCode && (
            <div style={{ marginTop: '12px' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  color: '#08734d',
                  background: '#e5f5ec',
                  padding: '4px 12px',
                  borderRadius: '999px',
                }}
              >
                <Tag size={13} /> Mã tư vấn viên hỗ trợ: {activeRefCode}
              </span>
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '840px' }}>
          <div className="form-card">
            {successMsg && (
              <div
                role="status"
                style={{
                  background: '#e8f7ee',
                  border: '1px solid #75d19a',
                  color: '#08734d',
                  padding: '20px',
                  borderRadius: '12px',
                  marginBottom: '28px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                }}
              >
                <CheckCircle2 size={28} />
                <div>
                  <strong>{successMsg}</strong>
                  <p style={{ margin: '4px 0 0', color: '#165737', fontSize: '0.9rem' }}>
                    Thầy cô ban tuyển sinh sẽ gọi điện trực tiếp hoặc liên hệ qua Zalo theo số điện thoại của bạn trong thời gian sớm nhất.
                  </p>
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                style={{
                  background: '#fdeeed',
                  border: '1px solid #f59b95',
                  color: '#c22d23',
                  padding: '16px 20px',
                  borderRadius: '12px',
                  marginBottom: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <AlertCircle size={22} />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="form-grid">
              {/* Invisible honeypot field for automated bot filtering */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '-9999px',
                  width: '1px',
                  height: '1px',
                  overflow: 'hidden',
                }}
              >
                <label htmlFor="reg-website">Website</label>
                <input
                  id="reg-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reg-fullname">
                  Họ và tên thí sinh (*)
                </label>
                <input
                  id="reg-fullname"
                  type="text"
                  className="form-control"
                  placeholder="Ví dụ: Nguyễn Văn An"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reg-phone">
                  Số điện thoại Zalo / Di động (*)
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  className="form-control"
                  placeholder="Ví dụ: 0912 345 678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reg-email">
                  Địa chỉ Email (không bắt buộc)
                </label>
                <input
                  id="reg-email"
                  type="email"
                  className="form-control"
                  placeholder="Ví dụ: email@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reg-grad">
                  {schoolMeta.gradLabel}
                </label>
                <select
                  id="reg-grad"
                  className="form-control"
                  value={graduationYear}
                  onChange={(e) => setGraduationYear(e.target.value)}
                >
                  <option value="2026">2026 (Năm nay)</option>
                  <option value="2027">2027 (2K9)</option>
                  <option value="2025">2025</option>
                  <option value="2024">2024</option>
                  <option value="Trước 2024">Trước 2024 (Đã tốt nghiệp)</option>
                </select>
              </div>

              <div className="form-group full">
                <label className="form-label" htmlFor="reg-major">
                  Ngành / Tổ hợp đào tạo quan tâm (*)
                </label>
                <select
                  id="reg-major"
                  className="form-control"
                  value={majorInterest}
                  onChange={(e) => setMajorInterest(e.target.value)}
                  disabled={loadingMajors}
                  required
                >
                  {majors.length === 0 ? (
                    <option value="">Đang tải danh sách ngành...</option>
                  ) : (
                    majors.map((m) => (
                      <option key={m.id} value={m.name}>
                        {m.name} ({m.faculty_name})
                      </option>
                    ))
                  )}
                </select>
              </div>

              <div className="form-group full">
                <label className="form-label" htmlFor="reg-notes">
                  Ghi chú hoặc câu hỏi dành cho ban tư vấn (nếu có)
                </label>
                <textarea
                  id="reg-notes"
                  className="form-control"
                  rows={4}
                  placeholder="Bạn muốn hỏi về học phí, xét học bạ, ký túc xá hay chính sách học bổng..."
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
                  {loading
                    ? 'Đang gửi hồ sơ...'
                    : `Xác nhận gửi thông tin tư vấn (${school.toUpperCase()})`}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
