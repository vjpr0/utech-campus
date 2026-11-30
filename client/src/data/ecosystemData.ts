// Unified Single Source of Truth for Hai Phong Group Education Ecosystem & Salekit
// Powers both Pitch/Showcase Mode (HSSV & Parents) and Academy/Study Mode (Admissions Staff)

export type AppViewMode = 'pitch' | 'academy';

export interface EcosystemTier {
  id: string;
  tier: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  accent: 'gold' | 'green' | 'teal' | 'dark';
}

export interface QuotaBranch {
  id: 'university' | 'college' | 'thpt';
  shortCode: string;
  label: string;
  eyebrow: string;
  target2027: number;
  currentCount?: number;
  sharePercent: number;
  summary: string;
  focusItems: string[];
}

export interface WhoProfile {
  id: string;
  label: string;
  tag: string;
  audience: string;
  recommendedBranch: string;
  whyReasons: string[];
  futureSteps: { year: string; title: string; detail: string }[];
  suggestedMajors: string[];
  ctaText: string;
}

export interface CompareTab {
  id: string;
  label: string;
  columns: string[];
  rows: { criteria: string; values: string[] }[];
}

export interface AchievementItem {
  id: string;
  tag: string;
  title: string;
  summary: string;
  image: string;
}

export interface CampusSpot {
  id: string;
  code: string;
  title: string;
  detail: string;
  image: string;
}

export interface FlipbookDeck {
  id: string;
  code: string;
  title: string;
  branch: string;
  tagline: string;
  badges: string[];
  coverImage: string;
  practiceImage: string;
  practiceHours: string;
  practiceNote: string;
  internshipHours: string;
  projectHours: string;
  careers: { title: string; desc: string }[];
  interests: string[];
  learningSteps: { step: string; title: string; desc: string }[];
  tracks: { id: string; label: string; desc: string }[];
  whyPoints: { num: string; title: string; desc: string }[];
  tuitionNote: string;
}

export interface FlashcardItem {
  category: string;
  question: string;
  answer: string;
}

export interface QuizQuestion {
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const REAL_IMAGES = {
  bannerCtech: 'https://ctech.edu.vn/storage/general/phg-banner-web-ctecheduvn.png',
  campusBuilding: 'https://ctech.edu.vn/storage/home-page/about/about3.webp',
  campusOverview: 'https://ctech.edu.vn/storage/co-so-vat-chat/2025-06-28-08-40-img-2103-1.JPG',
  studentsPractice: 'https://ctech.edu.vn/storage/home-page/about/about1.webp',
  graduation: 'https://ctech.edu.vn/storage/home-page/about/about2.webp',
  nissan17Boys: 'https://ctech.edu.vn/storage/651743824-1647385670119161-5733524892168632961-n.jpg',
  pegatronIntern: 'https://ctech.edu.vn/storage/644275911-1634897481367980-2041466473735665207-n-1.jpg',
  sunGroupIntern: 'https://ctech.edu.vn/storage/614575371-1589075145950214-3539747965518885205-n.jpg',
  luxshareIntern: 'https://ctech.edu.vn/storage/blog-image/co-hoi-viec-lam/trai-nghiem-nghe-nghiep-ngay-mua-he-nay-danh-cho-sv-ctech-voi-co-hoi-viec-lam-co-luong-tai-luxshare-ict-viet-nam/img-1.webp',
  semiconductorBca: 'https://ctech.edu.vn/storage/image-74.png',
  japanCoop: 'https://ctech.edu.vn/storage/0711-st-1.jpg',
  scholarshipEvent: 'https://ctech.edu.vn/storage/bong-da-2026/ket-nap-doan-2026/ket-thuc-giai-bong-2026/z7710473978355-ed0285202f0aae2c9305d6a099e71729.jpg',
  logoCtech: 'https://ctech.edu.vn/storage/logo/logo.webp',
};

export const ECOSYSTEM_TIERS: EcosystemTier[] = [
  {
    id: 'thpt',
    tier: 'Bậc Phổ thông',
    badge: 'Lớp 10 – 12',
    title: 'Trường THPT Hà Nội',
    subtitle: 'Kiến tạo thế hệ "Trí thức Vàng" trong Không gian Đại học',
    description:
      'Học sinh lớp 10–12 hưởng trọn đặc quyền sử dụng hệ thống phòng Lab công nghệ cao, xưởng thực hành và khuôn viên 22.000m² ngay từ bậc phổ thông.',
    highlights: ['Chỉ tiêu 2027–2028: 470 học sinh', 'Chương trình THPT nền tảng + STEM & Ngoại ngữ', 'Định hướng nghề nghiệp sớm liên thông CTECH/UTECH'],
    image: REAL_IMAGES.campusBuilding,
    accent: 'gold',
  },
  {
    id: 'ctech',
    tier: 'Bậc Cao đẳng',
    badge: 'Mã trường CCG',
    title: 'Cao đẳng CTECH',
    subtitle: '70% Thực hành – 30% Lý thuyết · 7 Khoa · 34 Ngành',
    description:
      'Thành lập từ 2008 bởi các GS/TS ĐH Bách Khoa Hà Nội. Đào tạo nghề gắn chặt doanh nghiệp, hỗ trợ 70% học phí Nhà nước (11 ngành) và học bổng Nhật Bản.',
    highlights: ['Chỉ tiêu 2027–2028: 2.850 sinh viên', '150 suất học bổng Hokusei Nissan · 50 suất Terumo', 'Hệ Chính quy (2,5–3 năm), Liên thông & 3–3'],
    image: REAL_IMAGES.studentsPractice,
    accent: 'green',
  },
  {
    id: 'utech',
    tier: 'Bậc Đại học',
    badge: 'Ứng dụng thực hành',
    title: 'Đại học UTECH',
    subtitle: 'Tiền thân Phân hiệu ĐH Công nghiệp TP.HCM',
    description:
      'Nhánh đào tạo bậc Đại học chuyên sâu gắn với dự án doanh nghiệp, mở rộng quy mô từ 1.000 lên 1.500 chỉ tiêu năm học 2027–2028.',
    highlights: ['Chỉ tiêu 2027–2028: 1.500 sinh viên', '3 ngành mũi nhọn: Điện–Điện tử, CNTT, Kế toán', 'Lộ trình liên thông thuận lợi trong cùng hệ sinh thái'],
    image: REAL_IMAGES.graduation,
    accent: 'teal',
  },
  {
    id: 'haiphong',
    tier: 'Doanh nghiệp & Quốc tế',
    badge: '500+ Đối tác',
    title: 'Tập đoàn Hải Phong Group',
    subtitle: 'Phái cử Nhật Bản, Đức, Canada · Mitsubishi Việt Hồng',
    description:
      'Vòng tròn việc làm khép kín: Học viên được thực tập tại doanh nghiệp nội bộ (Mitsubishi Việt Hồng, Nông nghiệp CNC) và kết nối việc làm quốc tế qua Hải Phong MTV/Connect.',
    highlights: ['Xếp hạng uy tín cao nhất VAMAS', 'Hàng vạn nhân lực tại Nhật Bản, CHLB Đức, Canada', 'Mạng lưới 3 miền: Hà Nội, Huế, Đà Nẵng, TP.HCM, Cần Thơ'],
    image: REAL_IMAGES.nissan17Boys,
    accent: 'dark',
  },
];

export const QUOTA_2027_2028 = {
  totalSystem: 5780,
  hanoiTotal: 4820,
  nationalExpansion: 960,
  branches: [
    {
      id: 'university',
      shortCode: 'U',
      label: 'Đại học UTECH',
      eyebrow: 'TRỌNG TÂM TUYỂN SINH · UTECH',
      target2027: 1500,
      currentCount: 1000,
      sharePercent: 31.1,
      summary: 'Hiện trạng 1.000 chỉ tiêu trên 6 ngành; tăng +500 chỉ tiêu (+50%) và tập trung mũi nhọn vào 3 ngành trọng điểm.',
      focusItems: ['CNKT Điện – Điện tử', 'Công nghệ thông tin (CNTT)', 'Kế toán'],
    },
    {
      id: 'college',
      shortCode: 'C',
      label: 'Cao đẳng CTECH',
      eyebrow: 'TRỤ CỘT ĐÀO TẠO NGHỀ · CTECH',
      target2027: 2850,
      sharePercent: 59.1,
      summary: 'Chiếm gần 60% quy mô tại Hà Nội với 7 khoa – 34 ngành, nổi bật nhóm kỹ thuật ô tô, điện tử, bán dẫn, CNTT, ngoại ngữ và sức khỏe.',
      focusItems: ['Công nghệ Ô tô & Cơ khí', 'CNTT & Vi mạch Bán dẫn', 'Ngoại ngữ (Nhật/Hàn/Trung/Đức)', 'Điều dưỡng & Du lịch'],
    },
    {
      id: 'thpt',
      shortCode: 'H',
      label: 'THPT Hà Nội',
      eyebrow: 'NỀN TẢNG PHỔ THÔNG · THPT HÀ NỘI',
      target2027: 470,
      sharePercent: 9.8,
      summary: 'Khối phổ thông chất lượng cao tại 60 QL1A Thường Tín, đào tạo chuẩn lớp 10–12 kết hợp trải nghiệm Không gian Đại học.',
      focusItems: ['THPT Nền tảng', 'STEM & Công nghệ thực tiễn', 'Ngoại ngữ & Hướng nghiệp sớm'],
    },
  ] as QuotaBranch[],
};

export const WHO_PROFILES: WhoProfile[] = [
  {
    id: 'grade9',
    label: 'Học sinh Lớp 9 (Chuẩn bị vào Lớp 10)',
    tag: 'THPT HÀ NỘI',
    audience: 'Học sinh hoàn thành THCS & Phụ huynh tìm môi trường cấp 3 kỷ luật, hiện đại.',
    recommendedBranch: 'Trường THPT Hà Nội',
    whyReasons: [
      'Đặc quyền sử dụng phòng Lab công nghệ cao, xưởng thực hành & sân thể thao trong khuôn viên 22.000m².',
      'Môi trường kỷ luật, văn hóa 5T chuẩn mực, định hướng nghề nghiệp sớm ngay từ lớp 10.',
      'Lộ trình chuyển tiếp thẳng lên Cao đẳng CTECH hoặc Đại học UTECH trong cùng hệ sinh thái.',
    ],
    futureSteps: [
      { year: 'Lớp 10', title: 'Xây nền tảng & Khám phá', detail: 'Ổn định kiến thức phổ thông, trải nghiệm CLB và xưởng thực hành STEM.' },
      { year: 'Lớp 11', title: 'Rèn ngoại ngữ & Kỹ năng', detail: 'Tăng tốc ngoại ngữ hội nhập, tham gia dự án học tập thực tế.' },
      { year: 'Lớp 12', title: 'Chốt hướng Đại học / Nghề', detail: 'Tốt nghiệp THPT vững vàng, sẵn sàng vào UTECH/CTECH hoặc du học.' },
    ],
    suggestedMajors: ['Chương trình THPT Nền tảng', 'Tổ hợp STEM – Công nghệ', 'Tổ hợp Ngoại ngữ Hội nhập'],
    ctaText: 'Khám phá ấn phẩm chi tiết',
  },
  {
    id: 'grade12-practice',
    label: 'Học sinh Lớp 12 thích thực hành, muốn ra nghề sớm',
    tag: 'CAO ĐẲNG CTECH',
    audience: 'Học sinh tốt nghiệp THPT muốn học 70% thực hành, tiết kiệm chi phí, đi làm hoặc sang Nhật/Đức sớm.',
    recommendedBranch: 'Cao đẳng CTECH (Chính quy 2,5–3 năm)',
    whyReasons: [
      '70% thời lượng thực hành tại xưởng/phòng Lab & thực tập doanh nghiệp (VD: CNTT có 1.649 giờ thực hành).',
      'Đòn bẩy tài chính cực mạnh: 11 ngành thuộc diện hỗ trợ 70% học phí Nhà nước (NĐ 238) + 150 suất Nissan / 50 suất Terumo.',
      'Ra trường sớm hơn đại học 1,5–2 năm, đi làm ngay tại Sun Group, Pegatron, Luxshare, Mitsubishi Việt Hồng hoặc bay sang Nhật Bản.',
    ],
    futureSteps: [
      { year: 'Năm 1', title: 'Nắm chắc tay nghề & Tác phong', detail: 'Thực hành ngay tại tổ hợp xưởng N01–N05 + học ngoại ngữ nền tảng.' },
      { year: 'Năm 2', title: 'Thực tập doanh nghiệp có lương', detail: 'Đi thực tập thực tế tại đối tác lớn (Pegatron, Luxshare, Sun Group, đại lý ô tô).' },
      { year: 'Năm 2,5–3', title: 'Tốt nghiệp & Bứt phá thu nhập', detail: 'Đi làm đúng nghề, bay sang Nhật/Đức qua Hải Phong hoặc liên thông lên UTECH.' },
    ],
    suggestedMajors: ['Công nghệ Ô tô', 'CNTT – Ứng dụng phần mềm', 'Vi mạch Bán dẫn', 'Điều dưỡng', 'Tiếng Nhật / Trung / Hàn'],
    ctaText: 'Khám phá ấn phẩm chi tiết',
  },
  {
    id: 'grade12-uni',
    label: 'Học sinh Lớp 12 hướng tới Bằng Đại học Ứng dụng',
    tag: 'ĐẠI HỌC UTECH',
    audience: 'Học sinh & Phụ huynh ưu tiên bằng Cử nhân/Kỹ sư chính quy nhưng vẫn đề cao thực chiến doanh nghiệp.',
    recommendedBranch: 'Đại học Kỹ thuật – Công nghệ Bách Khoa (UTECH)',
    whyReasons: [
      'Tiền thân là Phân hiệu Đại học Công nghiệp TP.HCM (từ 2008) — nền tảng học thuật ứng dụng vững chắc.',
      'Tập trung nguồn lực vào 3 ngành có nhu cầu nhân lực cao nhất thị trường: Điện – Điện tử, CNTT, Kế toán.',
      'Hưởng chung hệ sinh thái 500+ doanh nghiệp đối tác và mạng lưới việc làm quốc tế của Hải Phong Group.',
    ],
    futureSteps: [
      { year: 'Năm 1–2', title: 'Tư duy kỹ sư & Nền tảng chuyên sâu', detail: 'Học chuẩn chương trình đại học kết hợp phòng thí nghiệm công nghệ cao.' },
      { year: 'Năm 3', title: 'Dự án doanh nghiệp & Chuyên môn hóa', detail: 'Tham gia giải quyết bài toán thực tế cùng kỹ sư và doanh nghiệp đối tác.' },
      { year: 'Năm 4', title: 'Đồ án tốt nghiệp & Kỹ sư toàn cầu', detail: 'Nhận bằng Đại học, đảm nhiệm vị trí kỹ sư/chuyên viên trong và ngoài nước.' },
    ],
    suggestedMajors: ['Công nghệ kỹ thuật Điện – Điện tử', 'Công nghệ thông tin (CNTT)', 'Kế toán'],
    ctaText: 'Khám phá ấn phẩm chi tiết',
  },
  {
    id: 'working-upgrade',
    label: 'Đã có bằng Trung cấp / Đang đi làm muốn nâng bằng',
    tag: 'LIÊN THÔNG & 3–3',
    audience: 'Người đã đi làm hoặc tốt nghiệp trung cấp cần nâng trình độ nhanh để tăng lương, thăng tiến.',
    recommendedBranch: 'Hệ Liên thông CTECH (1–1,5 năm)',
    whyReasons: [
      'Thời gian đào tạo tối ưu 1–1,5 năm, chương trình linh hoạt phù hợp người đang đi làm.',
      'Bằng cấp chính quy, chuẩn hóa năng lực chuyên môn và mở cửa tham gia các chương trình kỹ sư quốc tế.',
    ],
    futureSteps: [
      { year: 'Kỳ 1–2', title: 'Bổ sung kiến thức chuyên sâu', detail: 'Cập nhật công nghệ mới, chuẩn hóa kỹ năng vận hành và quản lý.' },
      { year: 'Kỳ 3', title: 'Đồ án & Nâng bậc nghề nghiệp', detail: 'Hoàn thành văn bằng Cao đẳng/liên thông lên bậc cao hơn.' },
    ],
    suggestedMajors: ['Liên thông Công nghệ Ô tô', 'Liên thông Điện – Điện tử', 'Liên thông Điều dưỡng / CNTT'],
    ctaText: 'Khám phá ấn phẩm chi tiết',
  },
];

export const COMPARE_TABS: CompareTab[] = [
  {
    id: 'ecosystem-3',
    label: 'Ba bậc đào tạo trong Hệ sinh thái',
    columns: ['Tiêu chí', 'THPT Hà Nội', 'Cao đẳng CTECH', 'Đại học UTECH'],
    rows: [
      {
        criteria: 'Đối tượng đầu vào',
        values: ['Học sinh tốt nghiệp THCS (vào lớp 10)', 'Tốt nghiệp THPT hoặc tương đương; hệ Liên thông', 'Tốt nghiệp THPT theo phương thức xét tuyển đại học'],
      },
      {
        criteria: 'Thời gian học',
        values: ['3 năm (Lớp 10 – 11 – 12)', '2,5 – 3 năm (Liên thông: 1 – 1,5 năm)', '3,5 – 4 năm bậc Đại học ứng dụng'],
      },
      {
        criteria: 'Trọng tâm đào tạo',
        values: ['Phổ thông chuẩn + STEM + Không gian Đại học', '70% thực hành xưởng/Lab – 30% lý thuyết, 34 ngành', 'Chuyên sâu kỹ thuật – công nghệ ứng dụng (3 ngành mũi nhọn)'],
      },
      {
        criteria: 'Quy mô đào tạo',
        values: ['470 học sinh (kế hoạch HN)', '2.850 sinh viên (kế hoạch HN)', '1.500 sinh viên (mục tiêu mở rộng từ 1.000)'],
      },
      {
        criteria: 'Lộ trình tiếp theo',
        values: ['Chuyển tiếp thuận lợi lên CTECH / UTECH', 'Đi làm ngay · Sang Nhật/Đức · Liên thông UTECH', 'Kỹ sư/Cử nhân doanh nghiệp lớn & toàn cầu'],
      },
    ],
  },
  {
    id: 'ctech-vs-traditional',
    label: 'Cao đẳng thực chiến & Đại học truyền thống',
    columns: ['Yếu tố cân nhắc', 'Cao đẳng Thực chiến CTECH', 'Đại học Lý thuyết Truyền thống'],
    rows: [
      {
        criteria: 'Thời gian ra đi làm',
        values: ['2,5 – 3 năm → Đi làm kiếm thu nhập sớm hơn 1,5–2 năm', '4 – 5 năm mới ra trường'],
      },
      {
        criteria: 'Tỷ lệ thực hành tay nghề',
        values: ['70% thực hành trên máy thật, xe thật, dự án & thực tập doanh nghiệp', 'Thiên về kiến thức hàn lâm, ít giờ xưởng thực tế'],
      },
      {
        criteria: 'Bài toán tài chính gia đình',
        values: ['11 ngành hỗ trợ 70% học phí (NĐ 238) + Học bổng Nissan/Terumo + Thực tập có lương', 'Chi phí học phí & sinh hoạt kéo dài 4–5 năm'],
      },
      {
        criteria: 'Cơ hội đi Nhật / Đức',
        values: ['Có sẵn bệ phóng Hải Phong Group (17 SV sang Nissan, học bổng N4/N3)', 'Sinh viên thường phải tự tìm kênh bên ngoài'],
      },
      {
        criteria: 'Muốn lấy bằng Đại học?',
        values: ['Hoàn toàn có thể vừa đi làm có lương vừa liên thông lên UTECH', 'Học liền mạch từ đầu'],
      },
    ],
  },
  {
    id: 'majors-pair',
    label: 'Phân biệt các nhóm ngành dễ nhầm',
    columns: ['Cặp ngành', 'Hướng đi A (Chuyên sâu gì?)', 'Hướng đi B (Chuyên sâu gì?)', 'Chọn thế nào cho đúng?'],
    rows: [
      {
        criteria: 'Công nghệ Ô tô vs Cơ điện tử',
        values: [
          'Động cơ, điện–điện tử ô tô, chẩn đoán, xe Hybrid/EV (Xưởng ô tô & Mitsubishi Việt Hồng)',
          'Kết hợp cơ khí + điện tử + lập trình robot & dây chuyền tự động hóa nhà máy',
          'Thích xe cộ/bảo dưỡng → Ô tô; Thích nhà máy tự động/robot → Cơ điện tử',
        ],
      },
      {
        criteria: 'CNTT Phần mềm vs Thiết kế Đồ họa',
        values: [
          'Lập trình Web, App Mobile, Java/C#, CSDL, kiểm thử phần mềm (1.649h thực hành)',
          'Tư duy mỹ thuật, bố cục, thương hiệu, UI/UX, đồ họa vector & sản phẩm thị giác',
          'Thích logic/code → CNTT; Thích thẩm mỹ/hình ảnh → Thiết kế Đồ họa',
        ],
      },
      {
        criteria: 'Tiếng Nhật vs Tiếng Trung / Đức',
        values: [
          'Gắn chặt học bổng Nissan/Terumo & thị trường kỹ sư/kỹ năng đặc định Nhật Bản',
          'Tiếng Trung thực tập Pegatron/Luxshare; Tiếng Đức hướng nghề nhà hàng–KS–điều dưỡng tại Đức',
          'Chọn theo quốc gia hoặc doanh nghiệp FDI em muốn làm việc',
        ],
      },
    ],
  },
  {
    id: 'domestic-vs-global',
    label: 'Lộ trình làm việc Trong nước & Quốc tế',
    columns: ['Tiêu chí', 'Việc làm Trong nước (Doanh nghiệp đối tác)', 'Việc làm Quốc tế (Hải Phong Group phái cử)'],
    rows: [
      {
        criteria: 'Đối tác tiêu biểu',
        values: ['Mitsubishi Việt Hồng, Sun Group, Pegatron, Luxshare-ICT, LG Display/Innotek', 'Tập đoàn Nissan (Ishikawa), Terumo, nghiệp đoàn Nhật Bản, đối tác CHLB Đức & Canada'],
      },
      {
        criteria: 'Yêu cầu ngoại ngữ',
        values: ['Cơ bản theo ngành (lợi thế lớn nếu biết thêm Anh/Trung/Nhật/Hàn)', 'Đào tạo bài bản tại trường: Tiếng Nhật N4–N3 (Nissan/Terumo) hoặc Tiếng Đức B1'],
      },
      {
        criteria: 'Hỗ trợ từ Hệ sinh thái',
        values: ['Thực tập hưởng lương ngay năm 2, giới thiệu việc làm đúng ngành', 'Hỗ trợ học bổng ngoại ngữ, 50% phí dịch vụ (đề án Nissan), đồng hành toàn lộ trình xuất cảnh'],
      },
    ],
  },
];

export const CAMPUS_SPOTS: CampusSpot[] = [
  {
    id: 'overview',
    code: '22.000m²',
    title: 'Quần thể Khuôn viên 5 Tòa nhà (N01–N05)',
    detail: 'Tọa lạc tại Số 60 QL1A, Thường Tín, Hà Nội gồm quảng trường trung tâm, 5 tòa nhà chức năng, ký túc xá, thư viện, căng tin và sân thể thao.',
    image: REAL_IMAGES.campusOverview,
  },
  {
    id: 'n01',
    code: 'TÒA N01',
    title: 'Tổ hợp Hành chính & Không gian Công nghệ',
    detail: 'Hội trường lớn sự kiện cấp trường, Phòng Tuyển sinh – Công tác HSSV và hệ thống phòng máy tính cấu hình cao cho CNTT, Đồ họa, Ngoại ngữ.',
    image: REAL_IMAGES.campusBuilding,
  },
  {
    id: 'labs',
    code: 'N02 – N05',
    title: 'Hệ thống Xưởng Thực hành & Lab Chuyên sâu',
    detail: 'Xưởng Công nghệ Ô tô, CNC – Cơ khí, Lab Điện – Điện tử – Vi mạch Bán dẫn, Bếp Á–Âu và Phòng thực hành Điều dưỡng chuẩn doanh nghiệp.',
    image: REAL_IMAGES.studentsPractice,
  },
];

export const REAL_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'nissan17',
    tag: 'QUỐC TẾ · NHẬT BẢN',
    title: '17 Chàng trai CTECH cất cánh gia nhập Tập đoàn Nissan',
    summary: 'Minh chứng sống cho hành trình từ giảng đường CTECH + Hải Phong MTV trực tiếp vươn ra tập đoàn ô tô hàng đầu thế giới tại Nhật Bản.',
    image: REAL_IMAGES.nissan17Boys,
  },
  {
    id: 'semiconductor',
    tag: 'CÔNG NGHỆ CAO · BỘ CÔNG AN',
    title: 'Hải Phong & CTECH đồng hành cùng Bộ Công an thúc đẩy Bán dẫn',
    summary: 'Đón đầu làn sóng công nghiệp bán dẫn quốc gia, mở ra cơ hội đào tạo và việc làm chất lượng cao cho sinh viên khối kỹ thuật.',
    image: REAL_IMAGES.semiconductorBca,
  },
  {
    id: 'sungroup',
    tag: 'THỰC TẬP DOANH NGHIỆP',
    title: 'Sinh viên CTECH thực tập tại Sun Group, Pegatron & Luxshare-ICT',
    summary: 'Trải nghiệm môi trường làm việc Top 100 nơi làm việc tốt nhất Châu Á (Sun Group SGEN) và cơ hội thực tập có lương ngay từ năm 2.',
    image: REAL_IMAGES.sunGroupIntern,
  },
  {
    id: 'japan-toyo',
    tag: 'HỢP TÁC QUỐC TẾ',
    title: 'Mở rộng hợp tác ĐH Toyo (Nhật Bản), CHLB Đức & Canada',
    summary: 'Cùng Bộ Nội vụ thúc đẩy hợp tác Canada, ký kết ĐH Toyo và duy trì 150 suất học bổng Hokusei Nissan + 50 suất Terumo.',
    image: REAL_IMAGES.japanCoop,
  },
];

export const FLIPBOOK_DECKS: FlipbookDeck[] = [
  {
    id: 'cntt',
    code: '6480202',
    title: 'Công nghệ thông tin (Ứng dụng phần mềm)',
    branch: 'Cao đẳng CTECH · Khoa CNTT',
    tagline: 'Từ người sử dụng công nghệ đến người tạo ra sản phẩm số.',
    badges: ['Ứng dụng phần mềm', 'Cao đẳng Chính quy', '1.649 giờ thực hành'],
    coverImage: REAL_IMAGES.studentsPractice,
    practiceImage: REAL_IMAGES.campusBuilding,
    practiceHours: '1.649 giờ',
    practiceNote: 'Thực hành, thực tập, thí nghiệm trong tổng 2.480 giờ theo khung CTĐT CNTT.',
    internshipHours: '455 giờ',
    projectHours: '135 giờ',
    careers: [
      { title: 'Lập trình phần mềm', desc: 'Xây dựng và tối ưu hệ thống phần mềm cho doanh nghiệp.' },
      { title: 'Lập trình Website', desc: 'Thiết kế web bán hàng, cổng thông tin và dịch vụ trực tuyến.' },
      { title: 'Phát triển Mobile', desc: 'Tạo ứng dụng và game trên nền tảng di động.' },
      { title: 'Kiểm thử phần mềm (Tester)', desc: 'Phát hiện lỗi, đảm bảo chất lượng sản phẩm số.' },
      { title: 'Quản trị Cơ sở dữ liệu', desc: 'Tổ chức, vận hành và bảo mật dữ liệu hệ thống.' },
      { title: 'Triển khai & Hỗ trợ IT', desc: 'Tư vấn, cài đặt và vận hành hạ tầng phần mềm.' },
    ],
    interests: [
      'Em thích máy tính, điện thoại và các công nghệ mới.',
      'Em thích tư duy logic, tìm nguyên nhân và giải quyết vấn đề.',
      'Em muốn tự tay tạo ra website, ứng dụng hoặc game.',
      'Em đủ kiên trì thử lại và sửa lỗi khi chương trình chưa chạy.',
    ],
    learningSteps: [
      { step: '01', title: 'Nền tảng máy tính', desc: 'Kiến trúc máy tính, mạng, lắp ráp và cài đặt hệ thống.' },
      { step: '02', title: 'Tư duy lập trình', desc: 'Lập trình căn bản, hướng đối tượng (OOP), cấu trúc dữ liệu.' },
      { step: '03', title: 'Tạo sản phẩm số', desc: 'Thiết kế Web, Java, C#, lập trình Web và Cơ sở dữ liệu.' },
      { step: '04', title: 'Dự án & Thực tập', desc: 'Phân tích hệ thống, bảo mật, thực tập doanh nghiệp & đồ án.' },
    ],
    tracks: [
      { id: 'mobile', label: 'Ứng dụng Mobile', desc: 'Phát triển ứng dụng trên thiết bị di động và lập trình Game Mobile.' },
      { id: 'website', label: 'Quản trị Website', desc: 'Quản trị Web Server, Mail Server và làm project website bán hàng thực tế.' },
    ],
    whyPoints: [
      { num: '01', title: 'Đi từ gốc đến sản phẩm thật', desc: 'Không yêu cầu biết code trước; học từng bước tới khi tự làm được Web/App.' },
      { num: '02', title: '2 định hướng chuyên sâu rõ ràng', desc: 'Tự chọn đi sâu vào Ứng dụng Mobile hoặc Thiết kế & Quản trị Website.' },
      { num: '03', title: '455 giờ thực tập doanh nghiệp', desc: 'Cọ xát sớm tại mạng lưới 500+ doanh nghiệp đối tác của CTECH & Hải Phong.' },
    ],
    tuitionNote: 'Học phí minh họa tham khảo khóa K17: 11.170.000đ / kỳ (5 tháng). Liên hệ bộ phận tuyển sinh nhận bảng phí chính thức đợt hiện hành.',
  },
  {
    id: 'oto',
    code: '6510216',
    title: 'Công nghệ Ô tô',
    branch: 'Cao đẳng CTECH · Khoa Cơ khí & Công nghệ',
    tagline: 'Làm chủ động cơ, điện – điện tử ô tô và công nghệ xe điện tương lai.',
    badges: ['Hỗ trợ 70% học phí NĐ 238', '50 suất Học bổng Nissan', 'Xưởng thực hành chuẩn'],
    coverImage: REAL_IMAGES.nissan17Boys,
    practiceImage: REAL_IMAGES.campusOverview,
    practiceHours: '70% Thời lượng',
    practiceNote: 'Thực hành trực tiếp tại xưởng ô tô CTECH kết hợp thực tập tại đại lý 3S (Mitsubishi Việt Hồng) và đối tác Nhật Bản.',
    internshipHours: 'Thực tập 3S',
    projectHours: 'Chuẩn Nissan',
    careers: [
      { title: 'Kỹ thuật viên Sửa chữa & Chẩn đoán', desc: 'Bắt bệnh, bảo dưỡng động cơ, gầm, điện ô tô tại đại lý 3S.' },
      { title: 'Kỹ thuật viên tại Nhật Bản (Nissan)', desc: 'Cơ hội gia nhập Tập đoàn Nissan & các đại lý ô tô tỉnh Ishikawa.' },
      { title: 'Cố vấn Dịch vụ Ô tô', desc: 'Tiếp nhận, tư vấn kỹ thuật và điều phối xưởng dịch vụ.' },
      { title: 'Kỹ thuật viên Xe Hybrid & EV', desc: 'Đón đầu xu hướng bảo trì hệ thống điện cao áp xe điện.' },
      { title: 'Đăng kiểm & Kiểm định chất lượng', desc: 'Kiểm tra an toàn kỹ thuật tại nhà máy lắp ráp hoặc trung tâm.' },
      { title: 'Quản lý / Mở Garage riêng', desc: 'Vận hành trung tâm chăm sóc và sửa chữa ô tô độc lập.' },
    ],
    interests: [
      'Em thích tìm hiểu máy móc, động cơ và các dòng xe ô tô mới.',
      'Em thích làm việc thực tế bằng tay nghề hơn là ngồi văn phòng cả ngày.',
      'Em muốn có cơ hội sang Nhật Bản làm việc thu nhập cao tại hãng xe lớn.',
      'Gia đình em quan tâm ngành được Nhà nước hỗ trợ 70% học phí.',
    ],
    learningSteps: [
      { step: '01', title: 'Cấu tạo & Nguyên lý ô tô', desc: 'Nắm vững cấu tạo động cơ, hộp số, hệ thống truyền lực và gầm.' },
      { step: '02', title: 'Điện – Điện tử & Cảm biến', desc: 'Đọc sơ đồ mạch, dùng máy chẩn đoán lỗi ECU hiện đại.' },
      { step: '03', title: 'Bảo dưỡng & Công nghệ EV', desc: 'Quy trình bảo dưỡng định kỳ, sửa chữa chung và tiếp cận xe Hybrid/điện.' },
      { step: '04', title: 'Thực tập Xưởng & Xuất cảnh', desc: 'Thực tập tại Mitsubishi Việt Hồng / đối tác hoặc tham gia lớp Nissan N4.' },
    ],
    tracks: [
      { id: 'domestic', label: 'Xưởng 3S Trong nước', desc: 'Thực tập & làm việc tại hệ thống đại lý Mitsubishi Việt Hồng, Toyota, Honda...' },
      { id: 'japan', label: 'Định hướng Nissan Nhật Bản', desc: 'Xét 50 suất học bổng Hokusei Nissan: miễn phí tiếng Nhật N4 + hỗ trợ 50% phí sang Nhật.' },
    ],
    whyPoints: [
      { num: '01', title: 'Thuộc danh mục hỗ trợ 70% học phí', desc: 'Nằm trong 11 ngành trọng điểm được đề cập chính sách miễn giảm theo NĐ 238.' },
      { num: '02', title: '17 chàng trai CTECH đã sang Nissan', desc: 'Bằng chứng thực tế sinh viên tốt nghiệp bay thẳng sang tập đoàn ô tô Nhật Bản.' },
      { num: '03', title: 'Có đại lý 3S ngay trong Tập đoàn', desc: 'Mitsubishi Việt Hồng thuộc Hải Phong Group là bệ đỡ thực tập thực chiến.' },
    ],
    tuitionNote: 'Ngành Công nghệ Ô tô thuộc nhóm ngành có chính sách hỗ trợ 70% học phí Nhà nước (cần đối chiếu đối tượng & thông báo khóa đang tuyển).',
  },
  {
    id: 'utech-ecosystem',
    code: 'UTECH-2027',
    title: 'Đại học UTECH & Hệ sinh thái Hải Phong',
    branch: 'Khối Đại học Ứng dụng · Kế hoạch 1.500 Chỉ tiêu',
    tagline: 'Đại học ứng dụng thực hành đầu tiên khu vực Hà Nội — Gắn liền doanh nghiệp.',
    badges: ['1.500 Chỉ tiêu 2027–2028', '3 Ngành mũi nhọn', 'Tiền thân ĐH Công nghiệp TP.HCM'],
    coverImage: REAL_IMAGES.graduation,
    practiceImage: REAL_IMAGES.semiconductorBca,
    practiceHours: 'Ứng dụng 100%',
    practiceNote: 'Kế thừa nền tảng từ Phân hiệu ĐH Công nghiệp TP.HCM (thành lập 2008), tập trung đào tạo kỹ sư/cử nhân làm được việc ngay.',
    internshipHours: '1.500 CT',
    projectHours: '3 Ngành lõi',
    careers: [
      { title: 'Kỹ sư Điện – Điện tử & Bán dẫn', desc: 'Thiết kế mạch, tự động hóa công nghiệp, vi điều khiển & IoT.' },
      { title: 'Kỹ sư Công nghệ Thông tin', desc: 'Phát triển phần mềm, hệ thống doanh nghiệp, dữ liệu & AI.' },
      { title: 'Cử nhân Kế toán Doanh nghiệp', desc: 'Kế toán tổng hợp, kiểm soát tài chính, ERP & thuế doanh nghiệp.' },
      { title: 'Quản lý Kỹ thuật & Dự án', desc: 'Điều hành dây chuyền sản xuất tại tập đoàn FDI Nhật/Hàn/Âu.' },
      { title: 'Kỹ sư làm việc tại Nhật Bản', desc: 'Cơ hội visa Kỹ sư chất lượng cao thông qua Hải Phong Group.' },
      { title: 'Học tiếp Sau đại học / Nghiên cứu', desc: 'Nền tảng vững chắc để phát triển học thuật và quản trị cấp cao.' },
    ],
    interests: [
      'Em muốn sở hữu tấm bằng Đại học chính quy định hướng thực hành.',
      'Em quan tâm 1 trong 3 ngành mũi nhọn: Điện – Điện tử, CNTT hoặc Kế toán.',
      'Em muốn học trong hệ sinh thái có sẵn mạng lưới 500+ doanh nghiệp lớn.',
      'Em muốn kết hợp học đại học với cơ hội hội nhập quốc tế (Nhật, Đức, Canada).',
    ],
    learningSteps: [
      { step: '01', title: 'Nền tảng Đại học Ứng dụng', desc: 'Kiến thức đại cương tinh gọn, tiếp cận sớm môn cơ sở ngành.' },
      { step: '02', title: 'Phòng Lab & Dự án Thực tế', desc: 'Thực hành chuyên sâu trên hệ thống thiết bị hiện đại tại cơ sở Hà Nội.' },
      { step: '03', title: 'Kỳ học Doanh nghiệp', desc: 'Tham gia trực tiếp quy trình vận hành tại đối tác của Hải Phong Group.' },
      { step: '04', title: 'Tốt nghiệp & Hội nhập Toàn cầu', desc: 'Hoàn thiện đồ án tốt nghiệp và kết nối tuyển dụng đầu ra.' },
    ],
    tracks: [
      { id: 'tech', label: 'Khối Kỹ thuật (Điện – CNTT)', desc: 'Tập trung công nghệ cao, bán dẫn, phần mềm và chuyển đổi số.' },
      { id: 'econ', label: 'Khối Kinh tế (Kế toán)', desc: 'Đào tạo kế toán thực chiến trên phần mềm ERP và quản trị tài chính.' },
    ],
    whyPoints: [
      { num: '01', title: 'Lịch sử uy tín từ năm 2008', desc: 'Tiền thân là phân hiệu ĐH Công nghiệp TP.HCM tại khu vực Hà Nội.' },
      { num: '02', title: 'Tập trung nguồn lực vào 3 ngành lõi', desc: 'Không dàn trải — đầu tư chiều sâu cho Điện–Điện tử, CNTT và Kế toán.' },
      { num: '03', title: 'Mở rộng mạnh mẽ lên 1.500 chỉ tiêu', desc: 'Nằm trong kế hoạch chiến lược 5.780 chỉ tiêu toàn hệ sinh thái 2027–2028.' },
    ],
    tuitionNote: 'Thông tin xét tuyển, học phí và đề án chi tiết từng đợt của Đại học UTECH được tư vấn theo thông báo công bố chính thức của nhà trường.',
  },
];

export const ACADEMY_MODULES = [
  { num: '01', title: 'Nhận diện thương hiệu & 5C', desc: 'Lịch sử 2008, Mã trường CCG, 5C chuẩn hóa, Triết lý Thực học – Thực hành – Thực nghiệp.' },
  { num: '02', title: 'Nhận diện 3 nhánh sản phẩm', desc: 'Phân biệt chính xác đối tượng, lộ trình & bằng cấp giữa THPT Hà Nội – CTECH – UTECH.' },
  { num: '03', title: 'Chính sách Nhà nước (NĐ 238)', desc: '11 ngành hỗ trợ 70% học phí, bộ hồ sơ 5 thành phần, quy trình 5 bước & nguyên tắc không hứa bừa.' },
  { num: '04', title: 'Học bổng Doanh nghiệp Nhật', desc: '150 suất Hokusei Nissan (N4, Ishikawa) & 50 suất Terumo (70 tiết chuyên gia, N3).' },
  { num: '05', title: 'Kỹ năng Tư vấn 6 bước', desc: 'Kết nối → Khám phá → Định hướng 1–2 ngành → Chứng minh → Giải đáp → Chốt bước tiếp theo.' },
];

export const ACADEMY_FLASHCARDS: FlashcardItem[] = [
  { category: 'Chuyên đề 01 · Thương hiệu', question: 'Mô hình 5C của CTECH gồm những yếu tố nào?', answer: 'C1: CSVC hiện đại · C2: Chương trình linh hoạt thực tiễn · C3: Chất lượng giảng dạy cao · C4: Phát triển toàn diện · C5: Hợp tác quốc tế & 500+ doanh nghiệp.' },
  { category: 'Chuyên đề 01 · Văn hóa', question: 'Hệ giá trị cốt lõi, Tâm thế làm việc và Tác phong của CTECH là gì?', answer: 'Giá trị: TÍN – TÂM – TRÍ | Tâm thế Dương: 2 THẤU + 1 Ý | Tác phong 5T: Tự giác cải tiến, Tự học, Tương tác chân thành, Tuân thủ kỷ luật, Trao nhau lời chào.' },
  { category: 'Kế hoạch 2027–2028', question: 'Tổng chỉ tiêu toàn hệ thống 2027–2028 là bao nhiêu và chia ở Hà Nội thế nào?', answer: 'Toàn hệ thống: 5.780 chỉ tiêu. Tại Hà Nội: 4.820 (UTECH 1.500 · CTECH 2.850 · THPT Hà Nội 470). Còn lại 960 chỉ tiêu toàn hệ thống.' },
  { category: 'Chuyên đề 03 · Chính sách', question: 'Có bao nhiêu ngành trong danh mục hỗ trợ 70% học phí và nguyên tắc tư vấn?', answer: '11 ngành cao đẳng. Bắt buộc kiểm tra khóa, mã nghề, đối tượng, văn bản hiện hành; không tự trừ học bổng vào tiền nộp và không cam kết ngày chi trả.' },
  { category: 'Chuyên đề 04 · Học bổng', question: 'Quy mô 2 học bổng doanh nghiệp Nhật Bản tiêu biểu (K17)?', answer: 'Hokusei Nissan: 150 suất (50 Ô tô, miễn phí 1 năm tiếng Nhật N4, hỗ trợ 50% phí đi Ishikawa). Terumo: 50 suất Hóa học (70 tiết chuyên gia Nhật, định hướng N3).' },
  { category: 'Chuyên đề 05 · Tư vấn', question: 'Sau khi khám phá nhu cầu học sinh, tư vấn viên nên gợi ý mấy ngành?', answer: 'Chỉ ưu tiên 1–2 lựa chọn phù hợp nhất kèm lý do rõ ràng, tránh dàn trải cả 34 ngành gây rối cho học sinh và phụ huynh.' },
];

export const ACADEMY_QUIZ: QuizQuestion[] = [
  {
    topic: 'Hệ sinh thái',
    question: 'Kế hoạch tuyển sinh 2027–2028 tại Hà Nội (4.820 chỉ tiêu) phân bổ cho UTECH, CTECH, THPT Hà Nội lần lượt là?',
    options: ['1.000 – 3.000 – 820', '1.500 – 2.850 – 470', '1.500 – 2.500 – 820', '1.200 – 3.100 – 520'],
    correctIndex: 1,
    explanation: 'Tại Hà Nội: Đại học UTECH 1.500, Cao đẳng CTECH 2.850, THPT Hà Nội 470 (Tổng 4.820; cộng 960 toàn hệ thống = 5.780).',
  },
  {
    topic: 'Thương hiệu',
    question: 'Khuôn viên trụ sở chính CTECH tại 60 QL1A Thường Tín rộng bao nhiêu và gồm mấy tòa nhà?',
    options: ['10.000m² – 3 tòa nhà', '22.000m² – 5 tòa nhà (N01–N05)', '15.000m² – 4 tòa nhà', '30.000m² – 6 tòa nhà'],
    correctIndex: 1,
    explanation: 'Theo thông tin công khai trên ctech.edu.vn, khuôn viên rộng 22.000m² gồm 5 tòa nhà chức năng N01–N05, quảng trường và sân thể thao.',
  },
  {
    topic: 'Chính sách',
    question: 'Khi phụ huynh hỏi: "Con tôi học Công nghệ ô tô thì chắc chắn được giảm 70% học phí đúng không?", câu trả lời chuẩn nhất là?',
    options: [
      'Đúng rồi, trường tự trừ thẳng 70% khi đóng tiền.',
      'Ngành này nằm trong nhóm có chính sách hỗ trợ; cần đối chiếu khóa, đối tượng, văn bản hiện hành và hướng dẫn bộ hồ sơ 5 thành phần.',
      'Chắc chắn được giảm và 3 ngày sau Nhà nước chuyển tiền về tài khoản.',
      'Chỉ giảm cho sinh viên có tiếng Nhật N4.',
    ],
    correctIndex: 1,
    explanation: 'Cán bộ tư vấn phải minh bạch điều kiện, văn bản hiệu lực và hồ sơ 5 thành phần, tuyệt đối không cam kết ngày chi trả thay cơ quan chức năng.',
  },
  {
    topic: 'Học bổng',
    question: 'Chương trình học bổng Terumo dành cho nhóm ngành nào và có bao nhiêu tiết học với chuyên gia Nhật?',
    options: [
      'Công nghệ ô tô – 100 tiết',
      'Công nghệ thông tin – 50 tiết',
      'Công nghệ kỹ thuật hóa học (hóa sinh – y sinh) – 70 tiết',
      'Điều dưỡng – 60 tiết',
    ],
    correctIndex: 2,
    explanation: 'Học bổng Terumo (50 suất K17) dành cho SV năm 2 Công nghệ kỹ thuật hóa học với 70 tiết cùng chuyên gia Nhật Bản.',
  },
];

export const CULTURE_PILLARS = {
  values: [
    {
      code: 'TÍN',
      title: 'Bảo chứng chất lượng & Lời cam kết tương lai',
      desc: 'Minh bạch lộ trình đào tạo, cơ cấu học phí và điều kiện cơ sở vật chất; tư vấn trung thực vì quyền lợi người học.',
    },
    {
      code: 'TÂM',
      title: 'Gốc rễ nghề giáo & Tâm thế phụng sự',
      desc: 'Truyền cảm hứng nghề nghiệp, đồng hành vừa học vừa hành; mọi chính sách hỗ trợ đều xuất phát từ lợi ích sinh viên.',
    },
    {
      code: 'TRÍ',
      title: 'Tri thức hiện đại & Chuyển đổi số 4.0',
      desc: 'Liên tục tự nâng cấp chuyên môn, làm chủ công nghệ mới trong giảng dạy và quản lý giáo dục.',
    },
  ],
  mindset: {
    title: 'Tâm thế Dương: 2 Thấu + 1 Ý',
    items: [
      { code: 'THẤU 01', name: 'Thấu hiểu bản thân', detail: 'Biết mình mạnh gì để cống hiến, yếu gì để sửa đổi và làm việc với mục tiêu rõ ràng.' },
      { code: 'THẤU 02', name: 'Thấu cảm tổ chức & khách hàng', detail: 'Đặt mình vào góc nhìn phụ huynh, học sinh và đồng nghiệp để thấu hiểu và phối hợp đồng lòng.' },
      { code: '1 Ý', name: 'Ý chí chủ động & vươn lên', detail: 'Chủ động chịu trách nhiệm 100% với kết quả công việc, không tìm lý do, chỉ tìm giải pháp.' },
    ],
  },
  fiveT: [
    { code: 'T1', name: 'Tự giác cải tiến', detail: 'Chủ động tối ưu quy trình, đổi mới cách tư vấn mỗi ngày.' },
    { code: 'T2', name: 'Tự học không ngừng', detail: 'Mỗi cán bộ giảng viên là một tấm gương cập nhật tri thức mới.' },
    { code: 'T3', name: 'Tương tác chân thành', detail: 'Trao đổi dựa trên dữ liệu thực tế, phối hợp minh bạch.' },
    { code: 'T4', name: 'Tuân thủ kỷ luật', detail: 'Đúng giờ, tác phong chỉnh tề, bảo mật tuyệt đối dữ liệu thí sinh.' },
    { code: 'T5', name: 'Trao nhau lời chào', detail: 'Chủ động mỉm cười, cúi đầu chào đồng nghiệp, đối tác và sinh viên.' },
  ],
};

export const DAILY_COUNSELING_CHECKLIST = [
  'Có thông báo tuyển sinh mới nhất cho đúng cơ sở và khối học (THPT / CTECH / UTECH).',
  'Đã đối chiếu tên pháp lý, mã trường (CCG) và văn bằng tương ứng.',
  'Có bảng học phí, phụ phí đã duyệt và không tự khấu trừ học bổng chưa duyệt.',
  'Đã kiểm tra văn bản hỗ trợ 70% Nhà nước (NĐ 238) còn hiệu lực cho khóa hiện tại.',
  'Có quy chế học bổng doanh nghiệp (Nissan / Terumo) còn hạn, chỉ tiêu và tiêu chí.',
  'Có ảnh thực tế khuôn viên 22.000m², xưởng thực hành và thành tích sinh viên để trình chiếu.',
  'Không đánh đồng quyền lợi giữa 3 khối THPT Hà Nội – Cao đẳng CTECH – Đại học UTECH.',
  'Chỉ gợi ý 1–2 ngành phù hợp nhất sau khi khai thác kỹ nhu cầu học sinh.',
  'Chốt bước tiếp theo cụ thể: gửi Sách lật 3D qua Zalo, bảng phí hoặc hẹn lịch tham quan.',
];
