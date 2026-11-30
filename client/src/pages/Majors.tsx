import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, ArrowRight, BookOpen, Clock, DollarSign } from 'lucide-react';
import type { Major } from '../types';
import { SafeImage } from '../components/SafeImage';

export const Majors: React.FC = () => {
  const [majors, setMajors] = useState<Major[]>([]);
  const [search, setSearch] = useState('');
  const [group, setGroup] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (group !== 'all') params.append('group', group);

    fetch(`/api/majors?${params.toString()}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setMajors(data.data);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [search, group]);

  return (
    <div>
      {/* Page Hero */}
      <section style={{ backgroundColor: '#f0f7f3', padding: '50px 0 60px', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <span className="eyebrow">CHƯƠNG TRÌNH ĐÀO TẠO ĐẠI HỌC</span>
          <h1>Khám phá các ngành đào tạo tại UTECH</h1>
          <p style={{ maxWidth: '680px', marginTop: '12px' }}>
            UTECH cung cấp các chương trình đào tạo kỹ sư công nghệ cao, đón đầu xu thế chuyển đổi số, công nghệ bán dẫn, tự động hóa và phát triển bền vững.
          </p>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section className="section">
        <div className="container">
          <div style={{
            display: 'flex',
            gap: '16px',
            marginBottom: '40px',
            flexWrap: 'wrap',
            alignItems: 'center',
            background: '#ffffff',
            padding: '20px',
            borderRadius: '16px',
            border: '1px solid var(--line)',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{ flex: 1, minWidth: '260px', display: 'flex', alignItems: 'center', gap: '10px', background: '#f6faf7', padding: '10px 16px', borderRadius: '8px' }}>
              <Search size={18} color="#08734d" />
              <input 
                type="text" 
                placeholder="Tìm kiếm ngành học theo tên hoặc từ khóa..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: '0.95rem' }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Filter size={18} color="#08734d" />
              <select 
                value={group} 
                onChange={(e) => setGroup(e.target.value)}
                className="form-control"
                style={{ minWidth: '220px' }}
              >
                <option value="all">Tất cả nhóm ngành</option>
                <option value="Công nghệ & Máy tính">Công nghệ & Máy tính</option>
                <option value="Kỹ thuật & Tự động">Kỹ thuật & Tự động</option>
                <option value="Cơ khí & Chế tạo">Cơ khí & Chế tạo</option>
                <option value="Quản lý & Kinh tế số">Quản lý & Kinh tế số</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--muted)' }}>
              Đang tải danh sách ngành đào tạo...
            </div>
          ) : majors.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <h3>Không tìm thấy ngành học phù hợp</h3>
              <p>Vui lòng thử tìm kiếm với từ khóa khác hoặc xóa bộ lọc.</p>
            </div>
          ) : (
            <div className="grid-3">
              {majors.map(m => (
                <div key={m.id} className="card">
                  <div className="card-img-wrap">
                    <SafeImage 
                      src={m.image_url} 
                      alt={m.name} 
                      className="card-img" 
                      fallbackType={m.slug.includes('co-khi') ? 'gear' : m.slug.includes('dien') ? 'circuit' : 'code'} 
                    />
                    <span style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      backgroundColor: 'rgba(7, 63, 48, 0.85)',
                      color: '#ffffff',
                      padding: '4px 10px',
                      borderRadius: '6px',
                      fontSize: '0.75rem',
                      fontWeight: 700
                    }}>
                      {m.group_name}
                    </span>
                  </div>
                  <div className="card-body">
                    <span className="eyebrow">{m.faculty_name}</span>
                    <h3>{m.name}</h3>
                    <p>{m.description}</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', margin: '14px 0', fontSize: '0.85rem', color: '#427258' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Clock size={15} /> Thời gian đào tạo: {m.duration}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <DollarSign size={15} /> Học phí: {m.tuition}
                      </span>
                    </div>
                    <div className="card-footer">
                      <span className="badge">{m.degree}</span>
                      <Link to={`/nganh-dao-tao/${m.slug}`} className="text-link">
                        Xem chi tiết
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
