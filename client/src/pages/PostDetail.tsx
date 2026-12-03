import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Tag, Share2, ArrowRight } from 'lucide-react';
import type { NewsItem } from '../types';
import { apiFetch } from '../utils/apiClient';

export const PostDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<NewsItem | null>(null);
  const [related, setRelated] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    apiFetch<NewsItem>(`/api/news/${slug}`, { signal: controller.signal })
      .then(data => {
        if (data.success && data.data) {
          setPost(data.data);
          setRelated(data.related || []);
        }
        setLoading(false);
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [slug]);

  if (loading) {
    return <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>Đang tải nội dung...</div>;
  }

  if (!post) {
    return (
      <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
        <h2>Không tìm thấy bài viết</h2>
        <Link to="/tin-tuc" className="btn btn-outline" style={{ marginTop: '20px' }}>
          Quay lại bản tin
        </Link>
      </div>
    );
  }

  return (
    <div>
      <section style={{ backgroundColor: '#f0f7f3', padding: '36px 0 40px', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <Link to="/tin-tuc" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#08734d', fontWeight: 700, marginBottom: '14px' }}>
            <ArrowLeft size={16} /> Quay lại danh sách tin tức
          </Link>
          <div style={{ maxWidth: '850px' }}>
            <span className="badge" style={{ marginBottom: '10px' }}>{post.category}</span>
            <h1>{post.title}</h1>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#688274', fontSize: '0.9rem', marginTop: '12px' }}>
              <Calendar size={15} /> Đăng ngày: {post.published_at} · Ban Truyền thông UTECH
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.4fr 0.6fr', gap: '50px' }}>
          <div>
            <img 
              src={post.image_url} 
              alt={post.title} 
              style={{ width: '100%', height: '420px', objectFit: 'cover', borderRadius: '16px', marginBottom: '32px', boxShadow: 'var(--shadow-md)' }} 
            />

            <div style={{ fontSize: '1.15rem', lineHeight: '1.8', color: '#163326', fontWeight: 500, marginBottom: '24px' }}>
              {post.summary}
            </div>

            <div style={{ fontSize: '1.05rem', lineHeight: '1.8', color: '#334b3e' }}>
              <p style={{ marginBottom: '20px' }}>{post.content}</p>
              
              <blockquote style={{
                borderLeft: '4px solid var(--gold)',
                background: '#f8faf9',
                padding: '20px 24px',
                borderRadius: '0 12px 12px 0',
                margin: '28px 0',
                color: '#073f30',
                fontWeight: 600,
                fontSize: '1.1rem'
              }}>
                “Mục tiêu của UTECH là đào tạo ra những thế hệ kỹ sư không chỉ vững chuyên môn mà còn có tinh thần dấn thân giải quyết những bài toán lớn của đất nước.”
              </blockquote>

              <p>
                Nhà trường luôn đồng hành cùng các bạn học sinh, sinh viên và quý phụ huynh trong suốt quá trình học tập, rèn luyện và lập nghiệp.
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div style={{ background: '#f8faf9', border: '1px solid var(--line)', borderRadius: '16px', padding: '24px' }}>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '18px', borderBottom: '1px solid var(--line)', paddingBottom: '10px' }}>
                Tin tức liên quan
              </h3>
              <div style={{ display: 'grid', gap: '16px' }}>
                {related.map(r => (
                  <Link key={r.id} to={`/tin-tuc/${r.slug}`} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <img src={r.image_url} alt={r.title} style={{ width: '75px', height: '60px', objectFit: 'cover', borderRadius: '8px' }} />
                    <div>
                      <h4 style={{ fontSize: '0.88rem', margin: 0, color: '#073f30', lineHeight: 1.3 }}>{r.title}</h4>
                      <small style={{ color: '#688274' }}>{r.published_at}</small>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '24px', background: 'linear-gradient(135deg, var(--dark), var(--green))', borderRadius: '16px', padding: '28px', color: '#ffffff' }}>
              <h3 style={{ color: '#ffffff', fontSize: '1.2rem' }}>Tư vấn tuyển sinh</h3>
              <p style={{ color: '#d9ece2', fontSize: '0.9rem', margin: '8px 0 18px' }}>
                Đăng ký nhận thông tin tuyển sinh và học bổng UTECH 2026 ngay hôm nay!
              </p>
              <Link to="/dang-ky" className="btn btn-primary" style={{ width: '100%' }}>
                Đăng ký ngay
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
