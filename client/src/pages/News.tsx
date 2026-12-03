import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, Tag, ArrowRight } from 'lucide-react';
import type { NewsItem } from '../types';
import { SafeImage } from '../components/SafeImage';
import { apiFetch } from '../utils/apiClient';

export const News: React.FC = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);

    const timer = window.setTimeout(() => {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (category !== 'all') params.append('category', category);

      apiFetch<NewsItem[]>(`/api/news?${params.toString()}`, { signal: controller.signal })
        .then(data => {
          if (data.success && Array.isArray(data.data)) {
            setNews(data.data);
            if (!search && category === 'all') {
              const uniqueCategories = Array.from(
                new Set(data.data.map(item => item.category).filter(Boolean))
              );
              setCategories(uniqueCategories);
            }
          }
          setLoading(false);
        })
        .catch((err) => {
          if (err?.name !== 'AbortError') {
            setLoading(false);
          }
        });
    }, search ? 300 : 0);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [search, category]);

  return (
    <div>
      <section style={{ backgroundColor: '#f0f7f3', padding: '50px 0 60px', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <span className="eyebrow">TIN TỨC – SỰ KIỆN</span>
          <h1>Bản tin UTECH Future Campus</h1>
          <p style={{ maxWidth: '680px', marginTop: '12px' }}>
            Thông tin hoạt động học thuật, hội thảo công nghệ, phong trào sinh viên và thông báo mới nhất từ trường.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Search bar */}
          <div style={{
            display: 'flex',
            gap: '16px',
            marginBottom: '40px',
            flexWrap: 'wrap',
            background: '#ffffff',
            padding: '18px',
            borderRadius: '16px',
            border: '1px solid var(--line)',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{ flex: 1, minWidth: '260px', display: 'flex', alignItems: 'center', gap: '10px', background: '#f6faf7', padding: '10px 16px', borderRadius: '8px' }}>
              <Search size={18} color="#08734d" />
              <input 
                type="text" 
                placeholder="Tìm kiếm bài viết..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: '0.95rem' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {['all', ...categories].map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`btn btn-sm ${category === cat ? 'btn-dark' : 'btn-outline'}`}
                >
                  {cat === 'all' ? 'Tất cả' : cat}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>Đang tải tin tức...</div>
          ) : news.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>Không tìm thấy bài viết nào.</div>
          ) : (
            <div className="grid-3">
              {news.map(n => (
                <div key={n.id} className="card">
                  <div className="card-img-wrap">
                    <SafeImage 
                      src={n.image_url} 
                      alt={n.title} 
                      className="card-img" 
                      fallbackType="campus"
                    />
                    <span style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      backgroundColor: 'var(--green)',
                      color: '#ffffff',
                      padding: '4px 10px',
                      borderRadius: '6px',
                      fontSize: '0.75rem',
                      fontWeight: 700
                    }}>
                      {n.category}
                    </span>
                  </div>
                  <div className="card-body">
                    <span style={{ fontSize: '0.8rem', color: '#688274', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Calendar size={14} /> {n.published_at}
                    </span>
                    <h3 style={{ fontSize: '1.2rem', margin: '8px 0 12px' }}>{n.title}</h3>
                    <p>{n.summary}</p>
                    <Link to={`/tin-tuc/${n.slug}`} className="text-link" style={{ marginTop: 'auto' }}>
                      Xem chi tiết bài viết
                      <ArrowRight size={16} />
                    </Link>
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
