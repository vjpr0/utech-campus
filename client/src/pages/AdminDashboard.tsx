import React, { useState, useEffect } from 'react';
import { Users, Mail, RefreshCw, FileSpreadsheet } from 'lucide-react';
import type { Registration, ContactMessage } from '../types';
import { apiFetch } from '../utils/apiClient';

export const AdminDashboard: React.FC = () => {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [contacts, setContacts] = useState<ContactMessage[]>([]);
  const [activeTab, setActiveTab] = useState<'registrations' | 'contacts'>('registrations');
  const [loading, setLoading] = useState(false);

  const fetchData = () => {
    setLoading(true);
    Promise.all([
      apiFetch<Registration[]>('/api/admissions/registrations', { skipCache: true }),
      apiFetch<ContactMessage[]>('/api/admissions/contacts', { skipCache: true })
    ])
      .then(([regData, contactData]) => {
        if (regData.success && regData.data) setRegistrations(regData.data);
        if (contactData.success && contactData.data) setContacts(contactData.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleUpdateStatus = async (id: number, currentStatus: string) => {
    const nextStatus = currentStatus === 'NEW' ? 'CONTACTED' : currentStatus === 'CONTACTED' ? 'COMPLETED' : 'NEW';
    try {
      await apiFetch(`/api/admissions/registrations/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus })
      });
      fetchData();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div>
      <section style={{ backgroundColor: '#073f30', color: '#ffffff', padding: '40px 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <span className="badge gold">HỆ THỐNG QUẢN TRỊ NỘI BỘ</span>
            <h1 style={{ color: '#ffffff', marginTop: '10px' }}>UTECH Admissions & CRM Portal</h1>
            <p style={{ color: '#c7ded2', margin: 0 }}>
              Dữ liệu thời gian thực được đồng bộ trực tiếp từ SQLite Database của hệ thống.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <a 
              href="/api/admissions/registrations/export" 
              className="btn btn-sm btn-primary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}
              title="Tải toàn bộ danh sách thí sinh về máy dưới dạng Microsoft Excel"
            >
              <FileSpreadsheet size={16} />
              Xuất file Excel (.xlsx)
            </a>
            <button onClick={fetchData} className="btn btn-white-outline btn-sm" disabled={loading}>
              <RefreshCw size={16} className={loading ? 'spin' : ''} />
              Làm mới dữ liệu
            </button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Tab selector */}
          <div style={{ display: 'flex', gap: '14px', marginBottom: '28px' }}>
            <button
              onClick={() => setActiveTab('registrations')}
              className={`btn ${activeTab === 'registrations' ? 'btn-dark' : 'btn-outline'}`}
            >
              <Users size={18} />
              Hồ sơ đăng ký tư vấn ({registrations.length})
            </button>
            <button
              onClick={() => setActiveTab('contacts')}
              className={`btn ${activeTab === 'contacts' ? 'btn-dark' : 'btn-outline'}`}
            >
              <Mail size={18} />
              Tin nhắn liên hệ đóng góp ({contacts.length})
            </button>
          </div>

          {activeTab === 'registrations' && (
            <div style={{ background: '#ffffff', border: '1px solid var(--line)', borderRadius: '16px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
              {registrations.length === 0 ? (
                <div style={{ padding: '60px', textAlign: 'center', color: 'var(--muted)' }}>
                  Chưa có hồ sơ đăng ký nào. Hãy thử nộp một hồ sơ tại trang "Đăng ký tư vấn"!
                </div>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.92rem' }}>
                    <thead>
                      <tr style={{ background: '#f5f9f6', borderBottom: '2px solid var(--line)', color: '#073f30' }}>
                        <th style={{ padding: '16px 20px' }}>Mã #</th>
                        <th style={{ padding: '16px 20px' }}>Họ và tên thí sinh</th>
                        <th style={{ padding: '16px 20px' }}>Điện thoại / Zalo</th>
                        <th style={{ padding: '16px 20px' }}>Email</th>
                        <th style={{ padding: '16px 20px' }}>Ngành quan tâm</th>
                        <th style={{ padding: '16px 20px' }}>Năm TN</th>
                        <th style={{ padding: '16px 20px' }}>Trạng thái</th>
                        <th style={{ padding: '16px 20px' }}>Thời gian</th>
                      </tr>
                    </thead>
                    <tbody>
                      {registrations.map(r => (
                        <tr key={r.id} style={{ borderBottom: '1px solid var(--line)' }}>
                          <td style={{ padding: '16px 20px', fontWeight: 700, color: '#08734d' }}>#{r.id}</td>
                          <td style={{ padding: '16px 20px', fontWeight: 600 }}>{r.full_name}</td>
                          <td style={{ padding: '16px 20px' }}>
                            <a href={`tel:${r.phone}`} style={{ color: '#08734d', fontWeight: 600 }}>{r.phone}</a>
                          </td>
                          <td style={{ padding: '16px 20px' }}>{r.email}</td>
                          <td style={{ padding: '16px 20px', fontWeight: 600 }}>{r.major_interest}</td>
                          <td style={{ padding: '16px 20px' }}>{r.graduation_year}</td>
                          <td style={{ padding: '16px 20px' }}>
                            <button
                              onClick={() => handleUpdateStatus(r.id, r.status)}
                              className="badge"
                              style={{
                                cursor: 'pointer',
                                border: 'none',
                                background: r.status === 'NEW' ? '#fdeeed' : r.status === 'CONTACTED' ? '#fff8e6' : '#e8f7ee',
                                color: r.status === 'NEW' ? '#c22d23' : r.status === 'CONTACTED' ? '#946908' : '#08734d'
                              }}
                              title="Bấm để đổi trạng thái"
                            >
                              {r.status === 'NEW' ? '🔴 Mới' : r.status === 'CONTACTED' ? '🟡 Đang tư vấn' : '🟢 Hoàn tất'}
                            </button>
                          </td>
                          <td style={{ padding: '16px 20px', fontSize: '0.82rem', color: '#688274' }}>
                            {new Date(r.created_at).toLocaleString('vi-VN')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'contacts' && (
            <div style={{ background: '#ffffff', border: '1px solid var(--line)', borderRadius: '16px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
              {contacts.length === 0 ? (
                <div style={{ padding: '60px', textAlign: 'center', color: 'var(--muted)' }}>
                  Chưa có tin nhắn liên hệ nào.
                </div>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.92rem' }}>
                    <thead>
                      <tr style={{ background: '#f5f9f6', borderBottom: '2px solid var(--line)', color: '#073f30' }}>
                        <th style={{ padding: '16px 20px' }}>Mã #</th>
                        <th style={{ padding: '16px 20px' }}>Người gửi</th>
                        <th style={{ padding: '16px 20px' }}>Email / SĐT</th>
                        <th style={{ padding: '16px 20px' }}>Tiêu đề</th>
                        <th style={{ padding: '16px 20px' }}>Nội dung</th>
                        <th style={{ padding: '16px 20px' }}>Thời gian</th>
                      </tr>
                    </thead>
                    <tbody>
                      {contacts.map(c => (
                        <tr key={c.id} style={{ borderBottom: '1px solid var(--line)' }}>
                          <td style={{ padding: '16px 20px', fontWeight: 700, color: '#08734d' }}>#{c.id}</td>
                          <td style={{ padding: '16px 20px', fontWeight: 600 }}>{c.full_name}</td>
                          <td style={{ padding: '16px 20px' }}>
                            {c.email} {c.phone && `· ${c.phone}`}
                          </td>
                          <td style={{ padding: '16px 20px', fontWeight: 600 }}>{c.subject}</td>
                          <td style={{ padding: '16px 20px' }}>{c.message}</td>
                          <td style={{ padding: '16px 20px', fontSize: '0.82rem', color: '#688274' }}>
                            {new Date(c.created_at).toLocaleString('vi-VN')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
