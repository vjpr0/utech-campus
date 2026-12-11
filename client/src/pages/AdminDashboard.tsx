import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertCircle,
  Award,
  BookOpen,
  Check,
  Clock,
  Copy,
  Database,
  FileSpreadsheet,
  Lock,
  LogOut,
  Mail,
  MessageCircle,
  MousePointerClick,
  Phone,
  RefreshCw,
  Search,
  Server,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  User,
  Users,
} from 'lucide-react';
import type {
  AdminMetrics,
  ContactMessage,
  FlipbookAnalyticsSummary,
  Registration,
  SchoolCode,
} from '../types';
import {
  ApiHttpError,
  apiFetch,
  clearAdminToken,
  downloadAdminFile,
  getAdminToken,
  setAdminToken,
} from '../utils/apiClient';
import '../styles/admin-dashboard.css';

type SchoolFilter = 'all' | SchoolCode;
type StatusFilter = 'ALL' | 'NEW' | 'CONTACTED' | 'COMPLETED';
type AdminTab = 'registrations' | 'contacts' | 'analytics' | 'system';

const SCHOOL_LABEL: Record<SchoolCode, string> = {
  ctech: 'CTECH',
  utech: 'UTECH',
  thpt: 'THPT Hà Nội',
};

const SCHOOL_OPTIONS: { id: SchoolFilter; label: string }[] = [
  { id: 'all', label: 'Tất cả 3 trường' },
  { id: 'ctech', label: 'CTECH (Cao đẳng)' },
  { id: 'utech', label: 'UTECH (Đại học)' },
  { id: 'thpt', label: 'THPT Hà Nội' },
];

function normalizeSchool(raw?: string): SchoolCode {
  if (raw === 'utech' || raw === 'thpt') return raw;
  return 'ctech';
}

function normalizeZaloPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('84') && digits.length >= 10) {
    return `0${digits.slice(2)}`;
  }
  return digits;
}

function formatDayKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const AdminDashboard: React.FC = () => {
  const [authChecked, setAuthChecked] = useState(false);
  const [authEnforced, setAuthEnforced] = useState(true);
  const [hasToken, setHasToken] = useState<boolean>(() => Boolean(getAdminToken()));

  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [contacts, setContacts] = useState<ContactMessage[]>([]);
  const [metrics, setMetrics] = useState<AdminMetrics | null>(null);
  const [analytics, setAnalytics] = useState<FlipbookAnalyticsSummary | null>(null);
  const [analyticsDays, setAnalyticsDays] = useState<7 | 30>(7);
  const [analyticsLoading, setAnalyticsLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [bannerError, setBannerError] = useState('');

  const [schoolFilter, setSchoolFilter] = useState<SchoolFilter>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('registrations');
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const handleUnauthorized = useCallback((msg?: string) => {
    clearAdminToken();
    setHasToken(false);
    setAuthError(msg || 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.');
  }, []);

  const fetchAnalyticsSummary = useCallback(
    async (school: SchoolFilter, days: 7 | 30) => {
      setAnalyticsLoading(true);
      try {
        const res = await apiFetch<FlipbookAnalyticsSummary>(
          `/api/analytics/summary?school=${school}&days=${days}`,
          { skipCache: true }
        );
        if (res.success && res.data) setAnalytics(res.data);
      } catch (err) {
        if (err instanceof ApiHttpError && (err.status === 401 || err.status === 403)) {
          handleUnauthorized(err.message);
        }
      } finally {
        setAnalyticsLoading(false);
      }
    },
    [handleUnauthorized]
  );

  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    setBannerError('');
    try {
      const [regRes, contactRes, metricsRes, analyticsRes] = await Promise.all([
        apiFetch<Registration[]>('/api/admissions/registrations', { skipCache: true }),
        apiFetch<ContactMessage[]>('/api/admissions/contacts', { skipCache: true }),
        apiFetch<AdminMetrics>('/api/admin/metrics', { skipCache: true }),
        apiFetch<FlipbookAnalyticsSummary>(
          `/api/analytics/summary?school=${schoolFilter}&days=${analyticsDays}`,
          { skipCache: true }
        ),
      ]);
      if (regRes.success && regRes.data) setRegistrations(regRes.data);
      if (contactRes.success && contactRes.data) setContacts(contactRes.data);
      if (metricsRes.success && metricsRes.data) setMetrics(metricsRes.data);
      if (analyticsRes.success && analyticsRes.data) setAnalytics(analyticsRes.data);
    } catch (err) {
      if (err instanceof ApiHttpError && (err.status === 401 || err.status === 403)) {
        handleUnauthorized(err.message);
      } else {
        setBannerError((err as Error).message || 'Không thể tải dữ liệu quản trị.');
      }
    } finally {
      setLoading(false);
    }
  }, [handleUnauthorized, schoolFilter, analyticsDays]);

  useEffect(() => {
    if (!authChecked) return;
    if (authEnforced && !hasToken) return;
    void fetchAnalyticsSummary(schoolFilter, analyticsDays);
  }, [authChecked, authEnforced, hasToken, schoolFilter, analyticsDays, fetchAnalyticsSummary]);

  useEffect(() => {
    let active = true;
    apiFetch<{ authEnforced: boolean }>('/api/auth/status', { skipCache: true })
      .then((res) => {
        if (!active) return;
        const enforced = Boolean(res.data?.authEnforced);
        setAuthEnforced(enforced);
        setAuthChecked(true);
        if (!enforced || getAdminToken()) {
          void fetchDashboardData();
        }
      })
      .catch(() => {
        if (!active) return;
        setAuthEnforced(true);
        setAuthChecked(true);
        if (getAdminToken()) {
          void fetchDashboardData();
        }
      });
    return () => {
      active = false;
    };
  }, [fetchDashboardData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setAuthError('Vui lòng nhập mật khẩu quản trị.');
      return;
    }
    setAuthLoading(true);
    setAuthError('');
    try {
      const res = await apiFetch<{ token: string; authEnforced: boolean }>('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim() || 'admin', password }),
      });
      const token = res.data?.token;
      if (!token) {
        throw new Error('Không nhận được token xác thực từ máy chủ.');
      }
      setAdminToken(token);
      setHasToken(true);
      setPassword('');
      await fetchDashboardData();
    } catch (err) {
      setAuthError((err as Error).message || 'Đăng nhập thất bại.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    clearAdminToken();
    setHasToken(false);
    setRegistrations([]);
    setContacts([]);
    setMetrics(null);
    setAuthError('');
  };

  const handleUpdateStatus = async (id: number, nextStatus: string) => {
    try {
      await apiFetch(`/api/admissions/registrations/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      setRegistrations((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
      );
    } catch (err) {
      if (err instanceof ApiHttpError && (err.status === 401 || err.status === 403)) {
        handleUnauthorized(err.message);
      } else {
        setBannerError((err as Error).message || 'Không thể cập nhật trạng thái.');
      }
    }
  };

  const handleExportExcel = async () => {
    setExporting(true);
    setBannerError('');
    try {
      const query = schoolFilter !== 'all' ? `?school=${schoolFilter}` : '';
      const fallbackName =
        schoolFilter === 'all'
          ? 'HAIPHONG_GROUP_Danh_Sach_Thi_Sinh_2026.xlsx'
          : `${schoolFilter.toUpperCase()}_Danh_Sach_Thi_Sinh_2026.xlsx`;
      await downloadAdminFile(`/api/admissions/registrations/export${query}`, fallbackName);
    } catch (err) {
      if (err instanceof ApiHttpError && (err.status === 401 || err.status === 403)) {
        handleUnauthorized(err.message);
      } else {
        setBannerError((err as Error).message || 'Xuất Excel thất bại.');
      }
    } finally {
      setExporting(false);
    }
  };

  const handleCopyPhone = async (id: number, phone: string) => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === id ? null : curr));
      }, 1500);
    } catch {
      // ignore clipboard errors in insecure context
    }
  };

  // School breakdown across all registrations
  const schoolBreakdown = useMemo(() => {
    const counts: Record<SchoolCode, number> = { ctech: 0, utech: 0, thpt: 0 };
    for (const r of registrations) {
      counts[normalizeSchool(r.school)] += 1;
    }
    return counts;
  }, [registrations]);

  const scopedRegistrations = useMemo(() => {
    if (schoolFilter === 'all') return registrations;
    return registrations.filter((r) => normalizeSchool(r.school) === schoolFilter);
  }, [registrations, schoolFilter]);

  const scopedContacts = useMemo(() => {
    if (schoolFilter === 'all') return contacts;
    return contacts.filter((c) => normalizeSchool(c.school) === schoolFilter);
  }, [contacts, schoolFilter]);

  const kpiStats = useMemo(() => {
    const total = scopedRegistrations.length;
    const todayKey = formatDayKey(new Date());
    let todayCount = 0;
    let newCount = 0;
    let contactedCount = 0;
    let completedCount = 0;

    for (const r of scopedRegistrations) {
      const created = new Date(r.created_at);
      if (!Number.isNaN(created.getTime()) && formatDayKey(created) === todayKey) {
        todayCount += 1;
      }
      if (r.status === 'NEW') newCount += 1;
      else if (r.status === 'CONTACTED') contactedCount += 1;
      else if (r.status === 'COMPLETED') completedCount += 1;
    }

    const processedRate =
      total > 0 ? Math.round(((contactedCount + completedCount) / total) * 100) : 0;

    return { total, todayCount, newCount, contactedCount, completedCount, processedRate };
  }, [scopedRegistrations]);

  // Last 7 days trend bar chart
  const sevenDayTrend = useMemo(() => {
    const dayMap = new Map<string, number>();
    const days: { key: string; label: string; count: number }[] = [];
    const now = new Date();

    for (let offset = 6; offset >= 0; offset -= 1) {
      const d = new Date(now);
      d.setDate(now.getDate() - offset);
      const key = formatDayKey(d);
      const label = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
      dayMap.set(key, 0);
      days.push({ key, label, count: 0 });
    }

    for (const r of scopedRegistrations) {
      const d = new Date(r.created_at);
      if (Number.isNaN(d.getTime())) continue;
      const key = formatDayKey(d);
      if (dayMap.has(key)) {
        dayMap.set(key, (dayMap.get(key) || 0) + 1);
      }
    }

    let max = 1;
    const filled = days.map((item) => {
      const count = dayMap.get(item.key) || 0;
      if (count > max) max = count;
      return { ...item, count };
    });

    return { days: filled, max };
  }, [scopedRegistrations]);

  // Top 5 requested majors
  const topMajors = useMemo(() => {
    const map = new Map<string, number>();
    for (const r of scopedRegistrations) {
      const name = (r.major_interest || 'Chưa chọn').trim();
      map.set(name, (map.get(name) || 0) + 1);
    }
    const sorted = Array.from(map.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
    const max = sorted[0]?.count || 1;
    return { items: sorted, max };
  }, [scopedRegistrations]);

  const filteredRegistrations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return scopedRegistrations.filter((r) => {
      if (statusFilter !== 'ALL' && r.status !== statusFilter) return false;
      if (!q) return true;
      return (
        r.full_name.toLowerCase().includes(q) ||
        r.phone.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.major_interest.toLowerCase().includes(q) ||
        (r.notes || '').toLowerCase().includes(q)
      );
    });
  }, [scopedRegistrations, statusFilter, searchQuery]);

  const filteredContacts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return scopedContacts;
    return scopedContacts.filter(
      (c) =>
        c.full_name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        (c.phone || '').toLowerCase().includes(q) ||
        c.subject.toLowerCase().includes(q) ||
        c.message.toLowerCase().includes(q)
    );
  }, [scopedContacts, searchQuery]);

  if (!authChecked) {
    return (
      <div className="adm-login-shell">
        <div style={{ color: '#e6f4ec', fontWeight: 700 }}>Đang kiểm tra bảo mật phiên quản trị...</div>
      </div>
    );
  }

  if (authEnforced && !hasToken) {
    return (
      <div className="adm-login-shell">
        <form onSubmit={handleLogin} className="adm-login-card">
          <div className="adm-login-head">
            <div className="adm-login-icon">
              <ShieldCheck size={26} />
            </div>
            <h1>Đăng nhập Quản trị CRM</h1>
            <p>Cổng dữ liệu Tuyển sinh Tập đoàn Hải Phong (CTECH · UTECH · THPT Hà Nội)</p>
          </div>

          {authError && (
            <div className="adm-error-box">
              <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>{authError}</span>
            </div>
          )}

          <div className="adm-field">
            <label htmlFor="adm-user">Tài khoản</label>
            <div className="adm-input-wrap">
              <User size={16} />
              <input
                id="adm-user"
                type="text"
                className="adm-input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                placeholder="admin"
              />
            </div>
          </div>

          <div className="adm-field">
            <label htmlFor="adm-pass">Mật khẩu quản trị</label>
            <div className="adm-input-wrap">
              <Lock size={16} />
              <input
                id="adm-pass"
                type="password"
                className="adm-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                placeholder="Nhập mật khẩu quản trị..."
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={authLoading}
            className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center', marginTop: 6 }}
          >
            {authLoading ? 'Đang xác thực...' : 'Mở khóa Bảng điều khiển'}
          </button>
        </form>
      </div>
    );
  }

  const totalAllSchools = Math.max(1, registrations.length);
  const ctechPct = Math.round((schoolBreakdown.ctech / totalAllSchools) * 100);
  const utechPct = Math.round((schoolBreakdown.utech / totalAllSchools) * 100);
  const thptPct = Math.max(0, 100 - ctechPct - utechPct);

  return (
    <div>
      <section className="adm-hero">
        <div className="container">
          <div className="adm-hero-row">
            <div>
              <span className="badge gold">CRM TUYỂN SINH ĐA TRƯỜNG · BẢO MẬT JWT</span>
              <h1>Hải Phong Group Admissions & CRM</h1>
              <p className="adm-hero-sub">
                Quản lý hồ sơ 3 bậc học ·{' '}
                {metrics?.database?.mode === 'postgres' ? 'PostgreSQL 17 (pgvector)' : 'SQLite WAL'} ·{' '}
                {metrics?.cache?.redisConnected ? 'Redis 7 L2 Connected' : 'Local L1 LRU'}
              </p>
            </div>

            <div className="adm-hero-actions">
              <button
                type="button"
                onClick={handleExportExcel}
                disabled={exporting}
                className="btn btn-sm btn-primary"
                title="Tải Excel đúng trường đang lọc"
              >
                <FileSpreadsheet size={16} />
                {exporting
                  ? 'Đang xuất Excel...'
                  : schoolFilter === 'all'
                    ? 'Xuất Excel (3 trường)'
                    : `Xuất Excel (${SCHOOL_LABEL[schoolFilter]})`}
              </button>
              <button
                type="button"
                onClick={() => void fetchDashboardData()}
                className="btn btn-white-outline btn-sm"
                disabled={loading}
              >
                <RefreshCw size={15} className={loading ? 'spin' : ''} />
                Làm mới
              </button>
              {hasToken && (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="btn btn-white-outline btn-sm"
                  title="Đăng xuất phiên quản trị"
                >
                  <LogOut size={15} />
                  Đăng xuất
                </button>
              )}
            </div>
          </div>

          <div className="adm-school-pills">
            {SCHOOL_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSchoolFilter(opt.id)}
                className={`adm-school-pill ${schoolFilter === opt.id ? 'is-active' : ''}`}
              >
                {opt.label}
                <span>
                  (
                  {opt.id === 'all'
                    ? registrations.length
                    : schoolBreakdown[opt.id]}
                  )
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <main className="adm-main">
        <div className="container">
          {bannerError && (
            <div className="adm-error-box">
              <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>{bannerError}</span>
            </div>
          )}

          {/* 1. 4 KPI Cards */}
          <div className="adm-kpi-grid">
            <div className="adm-kpi-card">
              <div className="adm-kpi-top">
                <span>Tổng hồ sơ ({schoolFilter === 'all' ? 'Tập đoàn' : SCHOOL_LABEL[schoolFilter]})</span>
                <Users size={16} color="#08734d" />
              </div>
              <div className="adm-kpi-val">{kpiStats.total}</div>
              <div className="adm-kpi-sub">
                <span className="adm-pill-today">+{kpiStats.todayCount} hôm nay</span>
                <span>· {scopedContacts.length} liên hệ</span>
              </div>
            </div>

            <div className="adm-kpi-card is-warn">
              <div className="adm-kpi-top">
                <span>Chờ gọi ngay (Mới)</span>
                <Phone size={16} color="#b45309" />
              </div>
              <div className="adm-kpi-val" style={{ color: '#b42318' }}>
                {kpiStats.newCount}
              </div>
              <div className="adm-kpi-sub">
                <span>Ưu tiên gọi tư vấn trong 2 giờ đầu</span>
              </div>
            </div>

            <div className="adm-kpi-card">
              <div className="adm-kpi-top">
                <span>Tỷ lệ đã xử lý</span>
                <TrendingUp size={16} color="#08734d" />
              </div>
              <div className="adm-kpi-val">{kpiStats.processedRate}%</div>
              <div className="adm-progress-track">
                <div className="adm-progress-fill" style={{ width: `${kpiStats.processedRate}%` }} />
              </div>
              <div className="adm-kpi-sub">
                <span>
                  {kpiStats.contactedCount} đang tư vấn · {kpiStats.completedCount} hoàn tất
                </span>
              </div>
            </div>

            <div className="adm-kpi-card">
              <div className="adm-kpi-top">
                <span>Phân bổ 3 Trường</span>
                <Award size={16} color="#08734d" />
              </div>
              <div className="adm-kpi-val" style={{ fontSize: '1.15rem', paddingTop: 4 }}>
                {schoolBreakdown.ctech} / {schoolBreakdown.utech} / {schoolBreakdown.thpt}
              </div>
              <div className="adm-progress-track">
                {registrations.length > 0 && (
                  <>
                    <div className="adm-school-bar-ctech" style={{ width: `${ctechPct}%` }} />
                    <div className="adm-school-bar-utech" style={{ width: `${utechPct}%` }} />
                    <div className="adm-school-bar-thpt" style={{ width: `${thptPct}%` }} />
                  </>
                )}
              </div>
              <div className="adm-kpi-sub">
                <span>CTECH · UTECH · THPT Hà Nội</span>
              </div>
            </div>
          </div>

          {/* 2. 2 Visual Charts */}
          <div className="adm-charts-grid">
            <div className="adm-panel">
              <div className="adm-panel-head">
                <h3>
                  <TrendingUp size={17} color="#08734d" />
                  Xu hướng đăng ký 7 ngày gần nhất
                </h3>
                <span>{schoolFilter === 'all' ? 'Toàn hệ thống' : SCHOOL_LABEL[schoolFilter]}</span>
              </div>
              <div className="adm-bar-chart">
                {sevenDayTrend.days.map((d) => {
                  const pct = Math.max(6, Math.round((d.count / sevenDayTrend.max) * 100));
                  return (
                    <div key={d.key} className="adm-bar-col">
                      <span className="adm-bar-num">{d.count}</span>
                      <div className="adm-bar-track" title={`${d.label}: ${d.count} hồ sơ`}>
                        <div className="adm-bar-fill" style={{ height: `${pct}%` }} />
                      </div>
                      <span className="adm-bar-label">{d.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="adm-panel">
              <div className="adm-panel-head">
                <h3>
                  <Award size={17} color="#eab308" />
                  Top 5 Ngành quan tâm nhiều nhất
                </h3>
                <span>{topMajors.items.length} nhóm nổi bật</span>
              </div>
              {topMajors.items.length === 0 ? (
                <div className="adm-empty" style={{ padding: '28px 12px' }}>
                  Chưa có dữ liệu ngành cho bộ lọc hiện tại.
                </div>
              ) : (
                <div className="adm-rank-list">
                  {topMajors.items.map((item, idx) => (
                    <div key={item.name} className="adm-rank-item">
                      <div className="adm-rank-row">
                        <span className="adm-rank-name">
                          #{idx + 1} · {item.name}
                        </span>
                        <span className="adm-rank-count">{item.count} HS</span>
                      </div>
                      <div className="adm-rank-track">
                        <div
                          className="adm-rank-fill"
                          style={{ width: `${Math.round((item.count / topMajors.max) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 3. Main Tabs */}
          <div className="adm-tabs">
            <button
              type="button"
              onClick={() => setActiveTab('registrations')}
              className={`btn btn-sm ${activeTab === 'registrations' ? 'btn-dark' : 'btn-outline'}`}
            >
              <Users size={16} />
              Hồ sơ đăng ký ({scopedRegistrations.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('contacts')}
              className={`btn btn-sm ${activeTab === 'contacts' ? 'btn-dark' : 'btn-outline'}`}
            >
              <Mail size={16} />
              Tin nhắn liên hệ ({scopedContacts.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('analytics')}
              className={`btn btn-sm ${activeTab === 'analytics' ? 'btn-dark' : 'btn-outline'}`}
            >
              <BookOpen size={16} />
              Analytics Flipbook ({analytics?.totalOpens ?? 0} mở)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('system')}
              className={`btn btn-sm ${activeTab === 'system' ? 'btn-dark' : 'btn-outline'}`}
            >
              <Activity size={16} />
              Hệ thống & Hạ tầng
            </button>
          </div>

          {/* Tab 1: Registrations CRM */}
          {activeTab === 'registrations' && (
            <div className="adm-table-wrap">
              <div className="adm-toolbar">
                <div className="adm-search-box">
                  <Search size={16} />
                  <input
                    type="text"
                    className="adm-search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm theo Tên, SĐT, Email, Ngành, Ghi chú..."
                  />
                </div>
                <div className="adm-status-pills">
                  {(
                    [
                      { id: 'ALL', label: `Tất cả (${scopedRegistrations.length})` },
                      { id: 'NEW', label: `Mới (${kpiStats.newCount})` },
                      { id: 'CONTACTED', label: `Đang tư vấn (${kpiStats.contactedCount})` },
                      { id: 'COMPLETED', label: `Hoàn tất (${kpiStats.completedCount})` },
                    ] as { id: StatusFilter; label: string }[]
                  ).map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setStatusFilter(st.id)}
                      className={`adm-status-pill ${statusFilter === st.id ? 'is-active' : ''}`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              {filteredRegistrations.length === 0 ? (
                <div className="adm-empty">
                  Không tìm thấy hồ sơ nào khớp bộ lọc hiện tại.
                </div>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  <table className="adm-table">
                    <thead>
                      <tr>
                        <th>Mã #</th>
                        <th>Trường</th>
                        <th>Thí sinh & Ghi chú</th>
                        <th>Liên hệ (Gọi / Zalo)</th>
                        <th>Email</th>
                        <th>Ngành quan tâm</th>
                        <th>Trạng thái</th>
                        <th>Thời gian</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredRegistrations.map((r) => {
                        const school = normalizeSchool(r.school);
                        const zaloDigits = normalizeZaloPhone(r.phone);
                        const statusClass =
                          r.status === 'NEW'
                            ? 'is-new'
                            : r.status === 'CONTACTED'
                              ? 'is-contacted'
                              : 'is-completed';

                        return (
                          <tr key={r.id}>
                            <td style={{ fontWeight: 800, color: '#08734d' }}>#{r.id}</td>
                            <td>
                              <span className={`adm-school-tag is-${school}`}>
                                {SCHOOL_LABEL[school]}
                              </span>
                            </td>
                            <td>
                              <div style={{ fontWeight: 700, color: '#053325' }}>{r.full_name}</div>
                              {r.notes && (
                                <div className="adm-note-preview">Ghi chú: {r.notes}</div>
                              )}
                            </td>
                            <td>
                              <div style={{ fontWeight: 700, color: '#08734d' }}>{r.phone}</div>
                              <div className="adm-quick-actions">
                                <a href={`tel:${r.phone}`} className="adm-chip-btn">
                                  <Phone size={11} /> Gọi
                                </a>
                                {zaloDigits && (
                                  <a
                                    href={`https://zalo.me/${zaloDigits}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="adm-chip-btn zalo"
                                  >
                                    <MessageCircle size={11} /> Zalo
                                  </a>
                                )}
                                <button
                                  type="button"
                                  className="adm-chip-btn"
                                  onClick={() => void handleCopyPhone(r.id, r.phone)}
                                >
                                  {copiedId === r.id ? <Check size={11} /> : <Copy size={11} />}
                                  {copiedId === r.id ? 'Đã copy' : 'Copy'}
                                </button>
                              </div>
                            </td>
                            <td style={{ fontSize: '0.84rem' }}>{r.email}</td>
                            <td>
                              <div style={{ fontWeight: 700, color: '#053325' }}>
                                {r.major_interest}
                              </div>
                              <div style={{ fontSize: '0.76rem', color: '#5b786a' }}>
                                Tốt nghiệp: {r.graduation_year}
                              </div>
                            </td>
                            <td>
                              <select
                                aria-label={`Trạng thái hồ sơ #${r.id}`}
                                value={r.status}
                                onChange={(e) => void handleUpdateStatus(r.id, e.target.value)}
                                className={`adm-status-select ${statusClass}`}
                              >
                                <option value="NEW">Mới tiếp nhận</option>
                                <option value="CONTACTED">Đang tư vấn</option>
                                <option value="COMPLETED">Hoàn tất</option>
                              </select>
                            </td>
                            <td style={{ fontSize: '0.78rem', color: '#5b786a', whiteSpace: 'nowrap' }}>
                              {new Date(r.created_at).toLocaleString('vi-VN')}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Contacts Inbox */}
          {activeTab === 'contacts' && (
            <div className="adm-table-wrap">
              <div className="adm-toolbar">
                <div className="adm-search-box">
                  <Search size={16} />
                  <input
                    type="text"
                    className="adm-search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm tin nhắn theo người gửi, email, tiêu đề..."
                  />
                </div>
                <span style={{ fontSize: '0.82rem', color: '#5b786a', fontWeight: 700 }}>
                  Hiển thị {filteredContacts.length} / {scopedContacts.length} tin nhắn
                </span>
              </div>

              {filteredContacts.length === 0 ? (
                <div className="adm-empty">Chưa có tin nhắn liên hệ nào khớp bộ lọc.</div>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  <table className="adm-table">
                    <thead>
                      <tr>
                        <th>Mã #</th>
                        <th>Trường</th>
                        <th>Người gửi</th>
                        <th>Tiêu đề & Nội dung</th>
                        <th>Phản hồi nhanh</th>
                        <th>Thời gian</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredContacts.map((c) => {
                        const school = normalizeSchool(c.school);
                        const zaloDigits = c.phone ? normalizeZaloPhone(c.phone) : '';
                        return (
                          <tr key={c.id}>
                            <td style={{ fontWeight: 800, color: '#08734d' }}>#{c.id}</td>
                            <td>
                              <span className={`adm-school-tag is-${school}`}>
                                {SCHOOL_LABEL[school]}
                              </span>
                            </td>
                            <td>
                              <div style={{ fontWeight: 700, color: '#053325' }}>{c.full_name}</div>
                              <div style={{ fontSize: '0.8rem', color: '#4f6d5e' }}>{c.email}</div>
                              {c.phone && (
                                <div style={{ fontSize: '0.8rem', color: '#08734d', fontWeight: 600 }}>
                                  {c.phone}
                                </div>
                              )}
                            </td>
                            <td>
                              <div style={{ fontWeight: 700, color: '#053325', marginBottom: 4 }}>
                                {c.subject}
                              </div>
                              <div style={{ fontSize: '0.84rem', color: '#395547', lineHeight: 1.45 }}>
                                {c.message}
                              </div>
                            </td>
                            <td>
                              <div className="adm-quick-actions">
                                <a
                                  href={`mailto:${c.email}?subject=${encodeURIComponent(`Re: ${c.subject}`)}`}
                                  className="adm-chip-btn"
                                >
                                  <Mail size={11} /> Gửi Email
                                </a>
                                {zaloDigits && (
                                  <a
                                    href={`https://zalo.me/${zaloDigits}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="adm-chip-btn zalo"
                                  >
                                    <MessageCircle size={11} /> Zalo
                                  </a>
                                )}
                              </div>
                            </td>
                            <td style={{ fontSize: '0.78rem', color: '#5b786a', whiteSpace: 'nowrap' }}>
                              {new Date(c.created_at).toLocaleString('vi-VN')}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Tab 3: Flipbook Analytics */}
          {activeTab === 'analytics' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="adm-table-wrap">
                <div className="adm-toolbar">
                  <div className="adm-status-pills">
                    <button
                      type="button"
                      onClick={() => setAnalyticsDays(7)}
                      className={`adm-status-pill ${analyticsDays === 7 ? 'is-active' : ''}`}
                    >
                      7 ngày gần nhất
                    </button>
                    <button
                      type="button"
                      onClick={() => setAnalyticsDays(30)}
                      className={`adm-status-pill ${analyticsDays === 30 ? 'is-active' : ''}`}
                    >
                      30 ngày gần nhất
                    </button>
                  </div>
                  <button
                    type="button"
                    className="adm-chip-btn"
                    onClick={() => void fetchAnalyticsSummary(schoolFilter, analyticsDays)}
                    disabled={analyticsLoading}
                  >
                    <RefreshCw size={12} className={analyticsLoading ? 'spin' : ''} />
                    {analyticsLoading ? 'Đang cập nhật...' : 'Làm mới thống kê'}
                  </button>
                </div>
              </div>

              {(() => {
                const totalOpens = analytics?.totalOpens ?? 0;
                const uniqueSessions = analytics?.uniqueSessions ?? 0;
                const totalPageViews = analytics?.totalPageViews ?? 0;
                const avgDurSec = analytics?.avgDurationSec ?? 0;
                const mob = analytics?.devices.mobile ?? 0;
                const desk = analytics?.devices.desktop ?? 0;
                const totalDev = Math.max(1, mob + desk);
                const mobPct = Math.round((mob / totalDev) * 100);
                const daily = (analytics?.dailyOpens ?? []).slice(analyticsDays === 30 ? -14 : -7);
                const maxDaily = Math.max(1, ...daily.map((d) => d.opens));
                const bySchool = analytics?.bySchool ?? { ctech: 0, utech: 0, thpt: 0 };

                return (
                  <>
                    <div className="adm-kpi-grid" style={{ marginBottom: 0 }}>
                      <div className="adm-kpi-card">
                        <div className="adm-kpi-top">
                          <span>Lượt mở Cẩm nang</span>
                          <BookOpen size={16} color="#08734d" />
                        </div>
                        <div className="adm-kpi-val">{totalOpens}</div>
                        <div className="adm-kpi-sub">
                          <span className="adm-pill-today">{uniqueSessions} phiên đọc duy nhất</span>
                        </div>
                      </div>

                      <div className="adm-kpi-card">
                        <div className="adm-kpi-top">
                          <span>Lượt đọc trang & TB dừng</span>
                          <Clock size={16} color="#08734d" />
                        </div>
                        <div className="adm-kpi-val">{totalPageViews}</div>
                        <div className="adm-kpi-sub">
                          <span>Trung bình {avgDurSec} giây / trang</span>
                        </div>
                      </div>

                      <div className="adm-kpi-card">
                        <div className="adm-kpi-top">
                          <span>Thiết bị (Mobile / PC)</span>
                          <Smartphone size={16} color="#08734d" />
                        </div>
                        <div className="adm-kpi-val" style={{ fontSize: '1.25rem', paddingTop: 4 }}>
                          {mob} Mobile · {desk} PC
                        </div>
                        <div className="adm-progress-track">
                          <div className="adm-school-bar-utech" style={{ width: `${mobPct}%` }} />
                          <div className="adm-school-bar-ctech" style={{ width: `${100 - mobPct}%` }} />
                        </div>
                        <div className="adm-kpi-sub">
                          <span>{mobPct}% từ điện thoại di động</span>
                        </div>
                      </div>

                      <div className="adm-kpi-card">
                        <div className="adm-kpi-top">
                          <span>CTA & Lượt mở 3 Trường</span>
                          <MousePointerClick size={16} color="#08734d" />
                        </div>
                        <div className="adm-kpi-val" style={{ fontSize: '1.25rem', paddingTop: 4 }}>
                          {analytics?.totalCtaClicks ?? 0} CTA · {analytics?.totalSlideModes ?? 0} Slide
                        </div>
                        <div className="adm-kpi-sub">
                          <span>
                            CTECH {bySchool.ctech} · UTECH {bySchool.utech} · THPT {bySchool.thpt}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="adm-charts-grid" style={{ marginBottom: 0 }}>
                      <div className="adm-panel">
                        <div className="adm-panel-head">
                          <h3>
                            <TrendingUp size={17} color="#08734d" />
                            Lượt mở Cẩm nang ({analyticsDays === 30 ? '14 ngày gần đây' : '7 ngày qua'})
                          </h3>
                          <span>{schoolFilter === 'all' ? 'Tất cả 3 trường' : SCHOOL_LABEL[schoolFilter]}</span>
                        </div>
                        <div
                          className="adm-bar-chart"
                          style={{ gridTemplateColumns: `repeat(${Math.max(1, daily.length)}, minmax(0, 1fr))` }}
                        >
                          {daily.map((d) => {
                            const pct = Math.max(6, Math.round((d.opens / maxDaily) * 100));
                            return (
                              <div key={d.date} className="adm-bar-col">
                                <span className="adm-bar-num">{d.opens}</span>
                                <div
                                  className="adm-bar-track"
                                  title={`${d.label}: ${d.opens} mở · ${d.views} lượt đọc trang`}
                                >
                                  <div className="adm-bar-fill" style={{ height: `${pct}%` }} />
                                </div>
                                <span className="adm-bar-label">{d.label}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="adm-panel">
                        <div className="adm-panel-head">
                          <h3>
                            <Award size={17} color="#eab308" />
                            Top Nguồn / Mã Sale (?ref=...)
                          </h3>
                          <span>{(analytics?.topRefs ?? []).length} mã hoạt động</span>
                        </div>
                        {(analytics?.topRefs ?? []).length === 0 ? (
                          <div className="adm-empty" style={{ padding: '26px 12px' }}>
                            Chưa có lượt mở gắn <code>?ref=ma_sale</code>. Khi gửi link Flipbook, chỉ cần thêm{' '}
                            <code>&amp;ref=ten_sale</code> để đo hiệu quả từng nhân viên tư vấn.
                          </div>
                        ) : (
                          <div className="adm-rank-list">
                            {analytics!.topRefs.map((r, i) => {
                              const maxRef = analytics!.topRefs[0]?.opens || 1;
                              return (
                                <div key={r.refCode} className="adm-rank-item">
                                  <div className="adm-rank-row">
                                    <span className="adm-rank-name">
                                      #{i + 1} · {r.refCode}
                                    </span>
                                    <span className="adm-rank-count">{r.opens} lượt mở</span>
                                  </div>
                                  <div className="adm-rank-track">
                                    <div
                                      className="adm-rank-fill"
                                      style={{ width: `${Math.round((r.opens / maxRef) * 100)}%` }}
                                    />
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="adm-table-wrap">
                      <div className="adm-toolbar">
                        <strong style={{ color: '#053325', fontSize: '0.94rem' }}>
                          Top Trang &amp; Ngành được khách dừng đọc nhiều nhất
                        </strong>
                        <span style={{ fontSize: '0.8rem', color: '#5b786a' }}>
                          Chỉ ghi nhận trang có thời gian xem &ge; 0.8 giây
                        </span>
                      </div>
                      {(analytics?.topPages ?? []).length === 0 ? (
                        <div className="adm-empty">
                          Chưa có dữ liệu đọc trang. Hãy mở thử Cẩm nang và lật qua vài trang để xem thống kê.
                        </div>
                      ) : (
                        <div style={{ overflowX: 'auto' }}>
                          <table className="adm-table">
                            <thead>
                              <tr>
                                <th>Hạng</th>
                                <th>Trường</th>
                                <th>Trang</th>
                                <th>Nội dung / Ngành</th>
                                <th>Lượt xem</th>
                                <th>Thời gian dừng TB</th>
                              </tr>
                            </thead>
                            <tbody>
                              {analytics!.topPages.map((p, idx) => (
                                <tr key={`${p.school}-${p.pageNum}`}>
                                  <td style={{ fontWeight: 800, color: '#08734d' }}>#{idx + 1}</td>
                                  <td>
                                    <span className={`adm-school-tag is-${p.school}`}>
                                      {SCHOOL_LABEL[p.school]}
                                    </span>
                                  </td>
                                  <td style={{ fontWeight: 700 }}>Trang {String(p.pageNum).padStart(2, '0')}</td>
                                  <td style={{ fontWeight: 700, color: '#053325' }}>{p.label}</td>
                                  <td style={{ fontWeight: 800, color: '#08734d' }}>{p.views}</td>
                                  <td style={{ fontWeight: 700, color: '#4c6b5c' }}>{p.avgDurationSec} giây</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {/* Tab 4: System Metrics */}
          {activeTab === 'system' && (
            <div className="adm-metrics-grid">
              <div className="adm-panel">
                <div className="adm-panel-head">
                  <h3>
                    <Activity size={17} color="#08734d" />
                    Hiệu năng Cache Đa tầng
                  </h3>
                  <span>L1 RAM + L2 Redis</span>
                </div>
                <div className="adm-kv-list">
                  <div className="adm-kv-box">
                    <span>Cache Hit-Rate</span>
                    <strong>
                      {typeof metrics?.cache?.hitRate === 'number'
                        ? `${metrics.cache.hitRate}%`
                        : 'N/A'}
                    </strong>
                  </div>
                  <div className="adm-kv-box">
                    <span>Redis L2</span>
                    <strong>{metrics?.cache?.redisConnected ? 'Connected' : 'Fallback L1'}</strong>
                  </div>
                  <div className="adm-kv-box">
                    <span>L1 Hits / L2 Hits</span>
                    <strong>
                      {metrics?.cache?.l1Hits ?? 0} / {metrics?.cache?.l2Hits ?? 0}
                    </strong>
                  </div>
                  <div className="adm-kv-box">
                    <span>Singleflight Gộp</span>
                    <strong>{metrics?.cache?.coalescedCount ?? 0} req</strong>
                  </div>
                </div>
              </div>

              <div className="adm-panel">
                <div className="adm-panel-head">
                  <h3>
                    <Database size={17} color="#08734d" />
                    Cơ sở dữ liệu & Pool
                  </h3>
                  <span>{String(metrics?.database?.mode || 'postgres').toUpperCase()}</span>
                </div>
                <div className="adm-kv-list">
                  <div className="adm-kv-box">
                    <span>Chế độ DB</span>
                    <strong>{String(metrics?.database?.mode || 'N/A')}</strong>
                  </div>
                  <div className="adm-kv-box">
                    <span>Pool (Total / Idle)</span>
                    <strong>
                      {String(metrics?.database?.totalCount ?? 0)} /{' '}
                      {String(metrics?.database?.idleCount ?? 0)}
                    </strong>
                  </div>
                  <div className="adm-kv-box">
                    <span>pgvector (AI RAG)</span>
                    <strong>{String(metrics?.database?.vectorEnabled || 'false')}</strong>
                  </div>
                  <div className="adm-kv-box">
                    <span>pg_trgm (Không dấu)</span>
                    <strong>{String(metrics?.database?.trgmEnabled || 'false')}</strong>
                  </div>
                </div>
              </div>

              <div className="adm-panel">
                <div className="adm-panel-head">
                  <h3>
                    <Server size={17} color="#08734d" />
                    Worker & Bảo mật Cluster
                  </h3>
                  <span>Docker Nginx LB</span>
                </div>
                <div className="adm-kv-list">
                  <div className="adm-kv-box">
                    <span>Worker Host</span>
                    <strong>{metrics?.workerHost || 'local'}</strong>
                  </div>
                  <div className="adm-kv-box">
                    <span>Worker PID / Uptime</span>
                    <strong>
                      #{metrics?.workerPid ?? '-'} · {metrics?.uptimeSec ?? 0}s
                    </strong>
                  </div>
                  <div className="adm-kv-box">
                    <span>Admin JWT Auth</span>
                    <strong style={{ color: metrics?.authEnforced ? '#08734d' : '#b45309' }}>
                      {metrics?.authEnforced ? 'Đã khóa cứng' : 'Chưa khóa'}
                    </strong>
                  </div>
                  <div className="adm-kv-box">
                    <span>L1 LRU Keys</span>
                    <strong>{metrics?.cache?.lruEntries ?? 0} keys</strong>
                  </div>
                </div>
              </div>

              <div className="adm-panel">
                <div className="adm-panel-head">
                  <h3>
                    <ShieldCheck size={17} color="#08734d" />
                    Flipbook Analytics (Đã kích hoạt)
                  </h3>
                  <span>CTECH · UTECH · THPT</span>
                </div>
                <p style={{ margin: '4px 0 12px', fontSize: '0.86rem', color: '#4c6b5c', lineHeight: 1.55 }}>
                  Đang thu thập ẩn danh qua <code style={{ background: '#eef5f1', padding: '1px 6px', borderRadius: 4 }}>sendBeacon</code>: tổng <strong>{analytics?.totalOpens ?? 0}</strong> lượt mở và <strong>{analytics?.totalPageViews ?? 0}</strong> lượt đọc trang trong {analyticsDays} ngày gần nhất.
                </p>
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  onClick={() => setActiveTab('analytics')}
                >
                  <BookOpen size={15} /> Mở tab Analytics Flipbook
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
