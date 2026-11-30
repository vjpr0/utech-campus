import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbDir = path.resolve(__dirname, '../../data');
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}
const dbPath = path.join(dbDir, 'utech.db');

export const db = new DatabaseSync(dbPath);

// High-Performance & Concurrency PRAGMA Tuning
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA synchronous = NORMAL;
  PRAGMA cache_size = -64000;
  PRAGMA temp_store = MEMORY;
  PRAGMA mmap_size = 268435456;
  PRAGMA foreign_keys = ON;
  PRAGMA busy_timeout = 5000;
`);

// Initialize Tables & Indexes
export function initDatabase() {
  // Auto-backup current DB if exists
  if (fs.existsSync(dbPath)) {
    try {
      const backupPath = path.join(dbDir, 'utech-backup.db');
      fs.copyFileSync(dbPath, backupPath);
      console.log('🔒 Auto-backup: Database snapshot created at data/utech-backup.db');
    } catch (e) {
      console.warn('Backup warning:', e);
    }
  }

  db.exec(`
    CREATE TABLE IF NOT EXISTS majors (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      group_name TEXT NOT NULL,
      faculty_name TEXT NOT NULL,
      degree TEXT NOT NULL,
      duration TEXT NOT NULL,
      tuition TEXT NOT NULL,
      description TEXT NOT NULL,
      image_url TEXT NOT NULL,
      curriculum_json TEXT,
      career_paths_json TEXT
    );

    CREATE TABLE IF NOT EXISTS news (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      published_at TEXT NOT NULL,
      summary TEXT NOT NULL,
      content TEXT NOT NULL,
      image_url TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS lecturers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      title TEXT NOT NULL,
      role TEXT NOT NULL,
      faculty TEXT NOT NULL,
      bio TEXT NOT NULL,
      avatar_symbol TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      author_name TEXT NOT NULL,
      role_type TEXT NOT NULL,
      quote TEXT NOT NULL,
      stars INTEGER NOT NULL DEFAULT 5,
      relation_detail TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS registrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      major_interest TEXT NOT NULL,
      graduation_year TEXT NOT NULL,
      notes TEXT,
      status TEXT NOT NULL DEFAULT 'NEW',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    -- Performance & Query Plan Indexes
    CREATE INDEX IF NOT EXISTS idx_majors_group ON majors(group_name);
    CREATE INDEX IF NOT EXISTS idx_news_category_published ON news(category, published_at DESC);
    CREATE INDEX IF NOT EXISTS idx_news_published ON news(published_at DESC);
    CREATE INDEX IF NOT EXISTS idx_reviews_role ON reviews(role_type);
    CREATE INDEX IF NOT EXISTS idx_registrations_status_created ON registrations(status, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_registrations_created ON registrations(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_contacts_created ON contacts(created_at DESC);
  `);

  seedInitialData();
}

function seedInitialData() {
  // Check if majors already seeded
  const countRow = db.prepare('SELECT COUNT(*) as count FROM majors').get() as { count: number };
  if (countRow.count > 0) return;

  console.log('🌱 Seeding initial UTECH data into database...');

  // 1. Majors
  const insertMajor = db.prepare(`
    INSERT INTO majors (slug, name, group_name, faculty_name, degree, duration, tuition, description, image_url, curriculum_json, career_paths_json)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const initialMajors = [
    {
      slug: 'cong-nghe-thong-tin',
      name: 'Công nghệ thông tin',
      group_name: 'Công nghệ & Máy tính',
      faculty_name: 'Khoa Công nghệ thông tin',
      degree: 'Kỹ sư / Cử nhân',
      duration: '4 năm (135 tín chỉ)',
      tuition: 'Dự kiến 18 - 22 triệu / học kỳ',
      description: 'Chương trình đào tạo kỹ sư phần mềm, an toàn thông tin, điện toán đám mây và phát triển ứng dụng thông minh theo chuẩn quốc tế.',
      image_url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=85',
      curriculum: ['Cấu trúc dữ liệu & Giải thuật', 'Lập trình Fullstack (React/Node)', 'Điện toán đám mây & DevOps', 'Trí tuệ nhân tạo cơ bản', 'Bảo mật thông tin doanh nghiệp'],
      career_paths: ['Kỹ sư phần mềm Fullstack', 'Chuyên viên an ninh mạng', 'DevOps & Cloud Architect', 'Kỹ sư phân tích dữ liệu']
    },
    {
      slug: 'ky-thuat-dien-dien-tu',
      name: 'Kỹ thuật điện – điện tử',
      group_name: 'Kỹ thuật & Tự động',
      faculty_name: 'Khoa Điện - Điện tử',
      degree: 'Kỹ sư',
      duration: '4.5 năm (150 tín chỉ)',
      tuition: 'Dự kiến 17 - 21 triệu / học kỳ',
      description: 'Đào tạo kỹ sư chuyên sâu về hệ thống điện thông minh, IoT, vi mạch bán dẫn và tự động hóa các dây chuyền công nghiệp.',
      image_url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1200&q=85',
      curriculum: ['Mạch điện tử cao cấp', 'Vi xử lý & Hệ thống nhúng', 'Thiết kế vi mạch (VLSI)', 'Năng lượng tái tạo', 'Hệ thống điều khiển SCADA'],
      career_paths: ['Kỹ sư thiết kế vi mạch', 'Kỹ sư phần cứng IoT', 'Chuyên viên vận hành lưới điện thông minh', 'R&D Kỹ thuật tự động']
    },
    {
      slug: 'cong-nghe-ky-thuat-co-khi',
      name: 'Công nghệ kỹ thuật cơ khí',
      group_name: 'Cơ khí & Chế tạo',
      faculty_name: 'Khoa Cơ khí & Cơ điện tử',
      degree: 'Kỹ sư',
      duration: '4 năm (140 tín chỉ)',
      tuition: 'Dự kiến 16 - 20 triệu / học kỳ',
      description: 'Ứng dụng công nghệ CAD/CAM/CNC, chế tạo thông minh và robot công nghiệp trong cuộc cách mạng Công nghiệp 4.0.',
      image_url: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=1200&q=85',
      curriculum: ['Thiết kế CAD 3D nâng cao', 'Công nghệ gia công CNC', 'Robot công nghiệp', 'Vật liệu mới & Nhiệt luyện', 'Quản lý sản xuất Lean'],
      career_paths: ['Kỹ sư thiết kế cơ khí CAD/CAE', 'Kỹ sư vận hành hệ thống CNC', 'Chuyên viên tự động hóa dây chuyền', 'Quản lý phân xưởng công nghệ cao']
    },
    {
      slug: 'tri-tue-nhan-tao',
      name: 'Trí tuệ nhân tạo & Khoa học dữ liệu',
      group_name: 'Công nghệ & Máy tính',
      faculty_name: 'Khoa Công nghệ thông tin',
      degree: 'Cử nhân / Kỹ sư',
      duration: '4 năm (135 tín chỉ)',
      tuition: 'Dự kiến 20 - 24 triệu / học kỳ',
      description: 'Chuyên sâu Machine Learning, Deep Learning, Computer Vision và Generative AI ứng dụng trong tự động hóa và kinh doanh.',
      image_url: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?w=1200&q=85',
      curriculum: ['Toán học cho AI & Thống kê', 'Machine Learning thực chiến', 'Xử lý ngôn ngữ tự nhiên (NLP)', 'Thị giác máy tính (Computer Vision)', 'Triển khai MLOps'],
      career_paths: ['Kỹ sư AI / Machine Learning', 'Chuyên viên khoa học dữ liệu (Data Scientist)', 'Kỹ sư MLOps', 'Nghiên cứu viên thuật toán AI']
    },
    {
      slug: 'cong-nghe-o-to',
      name: 'Công nghệ kỹ thuật ô tô',
      group_name: 'Cơ khí & Chế tạo',
      faculty_name: 'Khoa Cơ khí & Ô tô',
      degree: 'Kỹ sư',
      duration: '4 năm (140 tín chỉ)',
      tuition: 'Dự kiến 18 - 22 triệu / học kỳ',
      description: 'Đón đầu xu thế xe điện (EV), hệ thống truyền động thông minh và công nghệ xe tự hành an toàn.',
      image_url: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=1200&q=85',
      curriculum: ['Động cơ đốt trong & Động cơ điện', 'Hệ thống pin & trạm sạc EV', 'Hệ thống điện tử trên xe', 'Khí động học ô tô', 'Chẩn đoán kỹ thuật số'],
      career_paths: ['Kỹ sư nghiên cứu & phát triển xe điện', 'Kỹ sư kiểm định & thử nghiệm xe', 'Quản trị dịch vụ kỹ thuật ô tô', 'Chuyên gia hệ thống ADAS']
    },
    {
      slug: 'quan-ly-cong-nghiep',
      name: 'Quản lý công nghiệp & Logistics',
      group_name: 'Quản lý & Kinh tế số',
      faculty_name: 'Khoa Quản trị công nghệ',
      degree: 'Cử nhân',
      duration: '4 năm (130 tín chỉ)',
      tuition: 'Dự kiến 16 - 20 triệu / học kỳ',
      description: 'Kết hợp tư duy kỹ thuật và năng lực quản trị chuỗi cung ứng, số hóa quy trình vận hành toàn cầu.',
      image_url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=85',
      curriculum: ['Quản trị chuỗi cung ứng toàn cầu', 'Tối ưu hóa hệ thống kho bãi', 'Mô phỏng quy trình sản xuất', 'ERP & Quản trị dự án', 'Logistics cảng biển & hàng không'],
      career_paths: ['Chuyên viên hoạch định chuỗi cung ứng', 'Quản lý vận hành kho vận', 'Chuyên viên tư vấn ERP', 'Giám đốc chuỗi cung ứng tương lai']
    }
  ];

  for (const m of initialMajors) {
    insertMajor.run(
      m.slug,
      m.name,
      m.group_name,
      m.faculty_name,
      m.degree,
      m.duration,
      m.tuition,
      m.description,
      m.image_url,
      JSON.stringify(m.curriculum),
      JSON.stringify(m.career_paths)
    );
  }

  // 2. Lecturers
  const insertLecturer = db.prepare(`
    INSERT INTO lecturers (name, title, role, faculty, bio, avatar_symbol)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  const initialLecturers = [
    {
      name: 'PGS. TS. Trần Quốc Hùng',
      title: 'Phó Giáo sư, Tiến sĩ',
      role: 'Trưởng khoa Công nghệ thông tin',
      faculty: 'Khoa Công nghệ thông tin',
      bio: 'Hơn 20 năm kinh nghiệm nghiên cứu Trí tuệ nhân tạo và Điện toán phân tán, từng công tác tại Viện Nghiên cứu Quốc gia.',
      avatar_symbol: '💻'
    },
    {
      name: 'TS. Nguyễn Thị Mai Lan',
      title: 'Tiến sĩ',
      role: 'Phó Trưởng khoa Điện - Điện tử',
      faculty: 'Khoa Điện - Điện tử',
      bio: 'Chuyên gia vi mạch bán dẫn, chủ nhiệm 4 đề tài cấp Bộ về IoT và hệ thống nhúng tiết kiệm năng lượng.',
      avatar_symbol: '⚡'
    },
    {
      name: 'TS. Lê Hoàng Bách',
      title: 'Tiến sĩ',
      role: 'Trưởng Bộ môn Cơ điện tử',
      faculty: 'Khoa Cơ khí & Cơ điện tử',
      bio: 'Tốt nghiệp Tiến sĩ tại ĐH Bách Khoa Tokyo, chuyên gia Robot cánh tay công nghiệp và tự động hóa nhà máy.',
      avatar_symbol: '⚙️'
    },
    {
      name: 'ThS. GVC. Phạm Đình Vũ',
      title: 'Thạc sĩ, Giảng viên chính',
      role: 'Giám đốc Trung tâm Sáng tạo & Ươm tạo Sinh viên',
      faculty: 'Viện Đổi mới Sáng tạo Bách Khoa',
      bio: 'Cố vấn hơn 30 dự án khởi nghiệp công nghệ sinh viên đoạt giải quốc gia và quốc tế.',
      avatar_symbol: '🚀'
    }
  ];

  for (const l of initialLecturers) {
    insertLecturer.run(l.name, l.title, l.role, l.faculty, l.bio, l.avatar_symbol);
  }

  // 3. Reviews
  const insertReview = db.prepare(`
    INSERT INTO reviews (author_name, role_type, quote, stars, relation_detail)
    VALUES (?, ?, ?, ?, ?)
  `);

  const initialReviews = [
    {
      author_name: 'Nguyễn Văn Minh (K22 - CNTT)',
      role_type: 'student',
      quote: 'Môi trường học tập tại UTECH rất mở, phòng Lab cấu hình cao mở 24/7 giúp chúng em dễ dàng làm đồ án và luyện thi hackathon.',
      stars: 5,
      relation_detail: 'Sinh viên năm 3, Thủ khoa Olympic Tin học Sinh viên'
    },
    {
      author_name: 'Bác Trần Quang Khải (Hà Nội)',
      role_type: 'parent',
      quote: 'Gia đình rất an tâm khi thấy trường định hướng thực hành rõ ràng ngay từ năm nhất. Nhà trường thường xuyên cập nhật kết quả rèn luyện.',
      stars: 5,
      relation_detail: 'Phụ huynh sinh viên Khoa Điện – Điện tử'
    },
    {
      author_name: 'Lê Thu Trang (K23 - AI & Data)',
      role_type: 'student',
      quote: 'Các thầy cô vừa dạy lý thuyết vừa kết nối doanh nghiệp đến giao đề bài thực tế. Chưa tốt nghiệp em đã có cơ hội thực tập có lương.',
      stars: 5,
      relation_detail: 'Sinh viên ngành Trí tuệ nhân tạo'
    },
    {
      author_name: 'Cô Hoàng Minh Nguyệt (Đà Nẵng)',
      role_type: 'parent',
      quote: 'Khuôn viên campus hiện đại, ký túc xá khang trang an toàn và học bổng khuyến khích tài năng rất thiết thực cho các cháu.',
      stars: 5,
      relation_detail: 'Phụ huynh sinh viên ngành Kỹ thuật Cơ khí'
    }
  ];

  for (const r of initialReviews) {
    insertReview.run(r.author_name, r.role_type, r.quote, r.stars, r.relation_detail);
  }

  // 4. News
  const insertNews = db.prepare(`
    INSERT INTO news (slug, title, category, published_at, summary, content, image_url)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const initialNews = [
    {
      slug: 'utech-cong-bo-chi-tieu-tuyen-sinh-2026',
      title: 'UTECH công bố chỉ tiêu và đề án tuyển sinh đại học chính quy',
      category: 'Tuyển sinh',
      published_at: '2026-10-15',
      summary: 'Năm học mới, trường dự kiến mở rộng chỉ tiêu các nhóm ngành Trí tuệ nhân tạo, Vi mạch bán dẫn và Công nghệ xe điện với nhiều suất học bổng toàn phần.',
      content: 'Trường Đại học Kỹ thuật – Công nghệ Bách Khoa (UTECH) thông báo chính thức phương thức tuyển sinh đại học chính quy với 4 phương thức xét tuyển linh hoạt, cam kết đầu ra và tạo điều kiện tối đa cho các thí sinh có đam mê khoa học kỹ thuật.',
      image_url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=85'
    },
    {
      slug: 'hop-tac-doanh-nghiep-vi-mach-ban-dan',
      title: 'Ký kết hợp tác chuyển giao công nghệ và tài trợ phòng Lab Vi mạch với tập đoàn quốc tế',
      category: 'Hợp tác & NCKH',
      published_at: '2026-10-10',
      summary: 'Gói tài trợ trị giá 25 tỷ đồng bao gồm thiết bị kiểm thử vi mạch hiện đại và 50 suất học bổng thực tập tại Singapore cho sinh viên UTECH.',
      content: 'Nhằm đón đầu làn sóng dịch chuyển chuỗi cung ứng bán dẫn toàn cầu, UTECH đã hoàn tất thỏa thuận hợp tác song phương cùng liên minh doanh nghiệp bán dẫn hàng đầu khu vực.',
      image_url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&q=85'
    },
    {
      slug: 'ngay-hoi-sang-tao-bach-khoa-future-campus',
      title: 'Bùng nổ Ngày hội Sáng tạo UTECH TechFest quy tụ hơn 300 sản phẩm nghiên cứu sinh viên',
      category: 'Đời sống sinh viên',
      published_at: '2026-10-05',
      summary: 'Sự kiện thu hút đông đảo chuyên gia công nghệ, cựu sinh viên và các quỹ đầu tư mạo hiểm cùng tham quan trải nghiệm các phát minh sinh viên.',
      content: 'TechFest là điểm hẹn thường niên tôn vinh tinh thần dấn thân, nghiên cứu đổi mới và phát triển sản phẩm công nghệ thực tiễn của sinh viên trường Bách Khoa UTECH.',
      image_url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200&q=85'
    }
  ];

  for (const n of initialNews) {
    insertNews.run(n.slug, n.title, n.category, n.published_at, n.summary, n.content, n.image_url);
  }

  // 5. Settings / Campus Stats
  const insertSetting = db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)');
  insertSetting.run('campus_video_url', 'https://www.youtube.com/embed/dQw4w9WgXcQ');
  insertSetting.run('campus_title', 'UTECH Future Campus');
  insertSetting.run('campus_address', 'Khu Công Nghệ Cao, TP. Hồ Chí Minh');
  insertSetting.run('campus_hotline', '1900 888 999 - (028) 38.654.321');
  insertSetting.run('campus_email', 'tuyensinh@utech.edu.vn');
  insertSetting.run('stats_students', '12,500+');
  insertSetting.run('stats_employment', '98.6%');
  insertSetting.run('stats_partners', '250+ Doanh nghiệp');
  insertSetting.run('stats_scholarships', '35 Tỷ đồng/năm');

  console.log('✅ UTECH database initialization complete!');
}
