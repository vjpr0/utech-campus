// Auto-generated & curated from ctech.edu.vn, utech.edu.vn, vrtour.ctech.edu.vn
export type CtechTrainingGroup = 'Cao đẳng' | 'Đào tạo theo yêu cầu';

export interface BookMajorSpread {
  id: string;
  num?: number;
  school: 'UTECH' | 'CTECH';
  level: string;
  trainingGroup?: CtechTrainingGroup;
  code?: string;
  duration?: string;
  practicePct?: number;
  faculty: string;
  name: string;
  url: string;
  imageLeft: string;
  imageRight: string;
  overview: string;
  highlights: string[];
  knowledge: string[];
  skills: string[];
  whyChoose?: string[];
  careers?: string;
  durationShort?: string;
  totalHours?: string;
  practiceHours?: string;
  theoryHours?: string;
  careerNote: string;
}

export interface BookPartnerLogo {
  name: string;
  logo: string;
  category: string;
}

export const PARTNER_BRANDS: BookPartnerLogo[] = [
  { name: 'Mitsubishi Motors', logo: '/brochure/partners/1.png', category: 'Ô tô & Cơ khí' },
  { name: 'Nissan', logo: '/brochure/partners/2.png', category: 'Ô tô Nhật Bản' },
  { name: 'Toyota', logo: '/brochure/partners/3.png', category: 'Công nghệ Ô tô' },
  { name: 'Tokyo Metro', logo: '/brochure/partners/4.png', category: 'Kỹ thuật & Vận hành' },
  { name: 'Nisso Kosan', logo: '/brochure/partners/5.png', category: 'Học bổng & Nhân lực' },
  { name: 'Honda', logo: '/brochure/partners/6.png', category: 'Ô tô & Xe máy' },
  { name: 'KIOXIA', logo: '/brochure/partners/7.png', category: 'Vi mạch Bán dẫn' },
  { name: 'VinFast', logo: '/brochure/partners/8.png', category: 'Xe điện thông minh' },
  { name: 'TERUMO', logo: '/brochure/partners/9.png', category: 'Thiết bị Y tế' },
  { name: 'Hamaden (Denso)', logo: '/brochure/partners/10.png', category: 'Linh kiện Ô tô' },
  { name: 'Hino Motors', logo: '/brochure/partners/11.png', category: 'Cơ khí & Vận tải' },
  { name: 'Sun Group', logo: '/brochure/partners/12.png', category: 'Du lịch & Khách sạn' },
  { name: 'Toyodenso', logo: '/brochure/partners/13.png', category: 'Điện – Tự động hóa' },
  { name: 'LG Display', logo: '/brochure/partners/14.png', category: 'Điện tử Công nghiệp' },
  { name: 'LG Innotek', logo: '/brochure/partners/15.png', category: 'Công nghệ Cao' },
  { name: 'Pegatron', logo: '/brochure/partners/pegatron.png', category: 'Điện tử Công nghệ cao' },
  { name: 'Luxshare-ICT', logo: '/brochure/partners/luxshare.png', category: 'Linh kiện Điện tử' },
  { name: 'Samsung', logo: '/brochure/partners/samsung.png', category: 'Công nghệ & R&D' },
  { name: 'FPT Software', logo: '/brochure/partners/fpt_software.webp', category: 'Công nghệ Thông tin' },
  { name: 'VNPT', logo: '/brochure/partners/vnpt.png', category: 'Viễn thông & CNTT' },
  { name: 'Viettel', logo: '/brochure/partners/viettel.png', category: 'Viễn thông & CNTT' },
  { name: 'Amkor Technology', logo: '/brochure/partners/amkor.png', category: 'Bán dẫn & Vi mạch' },
  { name: 'Intel', logo: '/brochure/partners/intel.svg', category: 'Bán dẫn & Vi mạch' },
  { name: 'Bosch', logo: '/brochure/partners/bosch.png', category: 'Ô tô & Tự động hóa' },
  { name: 'Hyundai', logo: '/brochure/partners/hyundai.svg', category: 'Ô tô & Cơ khí' },
  { name: 'Siba Group', logo: '/brochure/partners/siba.png', category: 'Cơ khí Công nghệ cao' },
  { name: 'Hải Phong Group', logo: '/brochure/partners/haiphong.png', category: 'Đào tạo & Nhân lực QT' },
  { name: 'ManpowerGroup', logo: '/brochure/partners/manpower.svg', category: 'Nhân lực & Tuyển dụng' },
];

export const DOMESTIC_PARTNER_GROUPS: { title: string; spanClass: string; items: { name: string; logo: string }[] }[] = [
  {
    title: 'Điện tử – Bán dẫn & Công nghệ thông tin',
    spanClass: 'span-full cols-6',
    items: [
      { name: 'KIOXIA', logo: '/brochure/partners/7.png' },
      { name: 'LG Display', logo: '/brochure/partners/14.png' },
      { name: 'LG Innotek', logo: '/brochure/partners/15.png' },
      { name: 'Toyodenso', logo: '/brochure/partners/13.png' },
      { name: 'Pegatron', logo: '/brochure/partners/pegatron.png' },
      { name: 'Luxshare-ICT', logo: '/brochure/partners/luxshare.png' },
      { name: 'Samsung', logo: '/brochure/partners/samsung.png' },
      { name: 'FPT Software', logo: '/brochure/partners/fpt_software.webp' },
      { name: 'VNPT', logo: '/brochure/partners/vnpt.png' },
      { name: 'Viettel', logo: '/brochure/partners/viettel.png' },
      { name: 'Amkor Technology', logo: '/brochure/partners/amkor.png' },
      { name: 'Intel', logo: '/brochure/partners/intel.svg' },
    ],
  },
  {
    title: 'Ô tô – Cơ khí & Tự động hóa',
    spanClass: 'span-full cols-5',
    items: [
      { name: 'Mitsubishi Motors', logo: '/brochure/partners/1.png' },
      { name: 'Nissan', logo: '/brochure/partners/2.png' },
      { name: 'Toyota', logo: '/brochure/partners/3.png' },
      { name: 'Honda', logo: '/brochure/partners/6.png' },
      { name: 'VinFast', logo: '/brochure/partners/8.png' },
      { name: 'Hino Motors', logo: '/brochure/partners/11.png' },
      { name: 'Hamaden (Denso)', logo: '/brochure/partners/10.png' },
      { name: 'Bosch', logo: '/brochure/partners/bosch.png' },
      { name: 'Siba Group', logo: '/brochure/partners/siba.png' },
      { name: 'Hyundai', logo: '/brochure/partners/hyundai.svg' },
    ],
  },
  {
    title: 'Kinh tế – Du lịch & Nhân lực',
    spanClass: 'span-wide cols-3',
    items: [
      { name: 'Hải Phong Group', logo: '/brochure/partners/haiphong.png' },
      { name: 'Sun Group', logo: '/brochure/partners/12.png' },
      { name: 'Tokyo Metro', logo: '/brochure/partners/4.png' },
      { name: 'Nisso Kosan', logo: '/brochure/partners/5.png' },
      { name: 'Tsunagu Group', logo: '/brochure/partners/20.png' },
      { name: 'ManpowerGroup', logo: '/brochure/partners/manpower.svg' },
    ],
  },
  {
    title: 'Y tế – Chăm sóc Sức khỏe',
    spanClass: 'span-narrow cols-2',
    items: [
      { name: 'TERUMO', logo: '/brochure/partners/9.png' },
      { name: 'Chungbuk CHSU', logo: '/brochure/partners/22.png' },
    ],
  },
];

export const INTL_PARTNER_LOGOS: BookPartnerLogo[] = [
  { name: 'Anabuki College Group', logo: '/brochure/partners/anabuki.png', category: 'Học viện Nhật Bản' },
  { name: 'Toyo University', logo: '/brochure/partners/toyo.png', category: 'Đại học Nhật Bản' },
  { name: 'Tsunagu Group', logo: '/brochure/partners/20.png', category: 'Học bổng Nhật Bản' },
  { name: 'Dongseo Univ. (DSU)', logo: '/brochure/partners/17.png', category: 'Đại học Hàn Quốc' },
  { name: 'Soonchunhyang (SCH)', logo: '/brochure/partners/18.png', category: 'Đại học Hàn Quốc' },
  { name: 'Kyungnam Coll. (KIT)', logo: '/brochure/partners/21.png', category: 'Học viện Hàn Quốc' },
  { name: 'Chungbuk (CHSU)', logo: '/brochure/partners/22.png', category: 'Y tế & Khoa học HQ' },
  { name: 'Kainan University', logo: '/brochure/partners/23.png', category: 'Đại học Đài Loan' },
  { name: 'BIPT (Bắc Kinh)', logo: '/brochure/partners/16.png', category: 'Học viện Công nghệ' },
  { name: 'Warwick (WBS)', logo: '/brochure/partners/19.png', category: 'Đối tác Anh Quốc' },
];

export const INTL_PARTNER_GROUPS: { title: string; colsClass: string; items: { name: string; logo: string }[] }[] = [
  {
    title: 'Nhật Bản – Đại học, Học viện & Tổ chức Hợp tác',
    colsClass: 'cols-3',
    items: [
      { name: 'Anabuki College Group (Nhật Bản)', logo: '/brochure/partners/anabuki.png' },
      { name: 'Đại học Toyo (Toyo University)', logo: '/brochure/partners/toyo.png' },
      { name: 'Tsunagu Group Holdings', logo: '/brochure/partners/20.png' },
    ],
  },
  {
    title: 'Hàn Quốc – Đại học & Cao đẳng Liên kết',
    colsClass: 'cols-4',
    items: [
      { name: 'Dongseo University (DSU)', logo: '/brochure/partners/17.png' },
      { name: 'Soonchunhyang University (SCH)', logo: '/brochure/partners/18.png' },
      { name: 'Kyungnam College (KIT)', logo: '/brochure/partners/21.png' },
      { name: 'Chungbuk Health & Science Univ. (CHSU)', logo: '/brochure/partners/22.png' },
    ],
  },
  {
    title: 'Đài Loan · Trung Quốc · Anh Quốc',
    colsClass: 'cols-3',
    items: [
      { name: 'Kainan University (Đài Loan)', logo: '/brochure/partners/23.png' },
      { name: 'Beijing Institute of Petrochemical Tech (BIPT)', logo: '/brochure/partners/16.png' },
      { name: 'Warwick Business School (WBS)', logo: '/brochure/partners/19.png' },
    ],
  },
];

export const TEXT_PARTNERS_CTECH = [
  { name: 'Tập đoàn Nissan (Nhật Bản)', detail: 'Tiếp nhận 17 kỹ thuật viên CTECH sang Nhật làm việc' },
  { name: 'Pegatron Hải Phòng', detail: 'Tiếp nhận sinh viên K14 thực tập tốt nghiệp điện tử' },
  { name: 'Sun Group (Phú Quốc)', detail: 'Tiếp nhận 21 sinh viên khối Ngôn ngữ thực tập 5 sao' },
  { name: 'Tập đoàn KIOXIA (Nhật Bản)', detail: 'Hợp tác phát triển nhân lực ngành Vi mạch Bán dẫn' },
  { name: 'Hiệp hội Ô tô tỉnh Ishikawa', detail: '50 cựu sinh viên CTECH đang làm việc tại Nhật Bản' },
  { name: 'Hiệp hội Bệnh viện Nhật Bản (AJHA)', detail: 'Đào tạo và tiếp nhận sinh viên ngành Điều dưỡng' },
];

export const BOOK_LOGOS = {
  ctech: 'https://ctech.edu.vn/storage/logo/logo.webp',
  utech: 'https://utech.edu.vn/storage/logo-no-text-color.png',
  thpt: 'https://thpthanoi.edu.vn/storage/logo-no-text-color.png',
};

export const VR_TOUR_SPOTS = [
  { label: 'Tổng quan Campus 22.000m²', code: 'Toàn cảnh' },
  { label: 'N01 · Hội trường & Thực hành CNTT', code: 'Tòa N01' },
  { label: 'N02 · Xưởng Ô tô & Ký túc xá', code: 'Tòa N02' },
  { label: 'N03 · Điều dưỡng & Chăm sóc Sắc đẹp', code: 'Tòa N03' },
  { label: 'N04 · Ngoại ngữ & Chế biến món ăn', code: 'Tòa N04' },
  { label: 'N05 · Hiệu bộ & Thư viện', code: 'Tòa N05' },
  { label: 'Quảng trường & Sân bóng đá', code: 'Thể chất' },
];

export const ROADMAP_STAGES = [
  {
    id: 'stage-1',
    badge: 'Chặng 01',
    title: 'Định hướng & Nhập học',
    bullets: [
      'Tư vấn chọn hệ đào tạo phù hợp tại CTECH: Cao đẳng Chính quy (2,5–3 năm), Hệ 9+ hoặc Liên thông',
      'Đánh giá năng lực & định hướng nghề nghiệp rõ ràng ngay từ học kỳ đầu',
    ],
  },
  {
    id: 'stage-2',
    badge: 'Chặng 02',
    title: 'Nền tảng & Thực hành Lab / Xưởng (70%)',
    bullets: [
      '70% thời lượng thực hành trực tiếp trên thiết bị thật tại xưởng Ô tô, Lab Bán dẫn, CNTT, Điều dưỡng',
      'Giảng viên là kỹ sư, chuyên gia từ các tập đoàn lớn trực tiếp cầm tay chỉ việc',
    ],
  },
  {
    id: 'stage-3',
    badge: 'Chặng 03',
    title: 'Ngoại ngữ & Tác phong Doanh nghiệp',
    bullets: [
      'Rèn luyện ngoại ngữ (Nhật, Hàn, Trung, Anh, Đức) và kỷ luật công nghiệp 5S',
      'Tham gia CLB học thuật, cuộc thi Olympic Tin học, Ý tưởng sáng tạo',
    ],
  },
  {
    id: 'stage-4',
    badge: 'Chặng 04',
    title: 'Thực tập Hưởng lương tại 500+ Đối tác',
    bullets: [
      'Trải nghiệm thực tế tại Nissan, Pegatron, Sun Group, Samsung, VinFast, FPT...',
      'Làm quen quy trình sản xuất & dịch vụ chuẩn quốc tế trước khi tốt nghiệp',
    ],
  },
  {
    id: 'stage-5',
    badge: 'Chặng 05',
    title: 'Việc làm Vững chắc & Liên thông Quốc tế',
    bullets: [
      '100% sinh viên CTECH ra trường có việc làm đúng chuyên ngành ngay lập tức',
      'Mở rộng cơ hội liên thông lên Đại học hoặc làm việc tại Nhật Bản, Đức, Canada',
    ],
  },
];

export const BOOK_MAJORS: BookMajorSpread[] = [
  {
    "id": "utech-cong-nghe-ky-thuat-dien-dien-tu",
    "school": "UTECH",
    "level": "Đại học Chính quy · 4 năm",
    "faculty": "Hệ Đại học Ứng dụng Thực hành",
    "name": "Công nghệ Kỹ thuật Điện - Điện tử",
    "url": "https://utech.edu.vn/cong-nghe-ky-thuat-dien-dien-tu",
    "imageLeft": "https://utech.edu.vn/storage/nganh/tpt-7255.JPG",
    "imageRight": "https://utech.edu.vn/storage/nganh/tpt-7243.JPG",
    "overview": "Nghiên cứu và ứng dụng điện, điện tử vào sản xuất và đời sống Công nghệ kỹ thuật Điện - Điện tử được xem là ngành học tâm điểm trong thời đại công nghệ cao: Từ nhà máy, dây chuyền sản xuất tự động đến bệnh viện hay ngôi nhà thông minh, đâu cũng cần hệ thống Điện - Điện tử vận hành ổn định, an toàn và hiệu quả. UTECH trang bị cho sinh viên đầy đủ kiến thức...",
    "highlights": [
      "Thiết kế - vận hành hệ thống điện",
      "Điện tử và viễn thông",
      "Hệ thống nhúng - nhà thông minh"
    ],
    "knowledge": [
      "Nắm vững kiến thức giáo dục đại cương về toán học, khoa học tự nhiên và khoa học xã hội.",
      "Có kiến thức cơ sở và kiến thức cốt lõi của ngành Công nghệ kỹ thuật điện, điện tử."
    ],
    "skills": [
      "Tính toán, thiết kế, lắp đặt, vận hành, bảo trì và sửa chữa thiết bị, hệ thống điện – điện tử.",
      "Kiểm định, thử nghiệm và khai thác các dịch vụ công nghệ trong lĩnh vực điện – điện tử.",
      "Sử dụng thành thạo phần mềm mô phỏng và phần mềm tính toán chuyên ngành."
    ],
    "careerNote": "100% sinh viên tốt nghiệp được Nhà trường kết nối với mạng lưới 500+ doanh nghiệp đối tác (Samsung, FPT, VinFast, Hyundai, Bosch...)."
  },
  {
    "id": "utech-cong-nghe-thong-tin",
    "school": "UTECH",
    "level": "Đại học Chính quy · 4 năm",
    "faculty": "Hệ Đại học Ứng dụng Thực hành",
    "name": "Công nghệ Thông tin",
    "url": "https://utech.edu.vn/cong-nghe-thong-tin",
    "imageLeft": "https://utech.edu.vn/storage/nganh/tpt-7289.JPG",
    "imageRight": "https://utech.edu.vn/storage/utech-pages/lab.jpg",
    "overview": "Ứng dụng máy tính và phần mềm để tạo ra, xử lý, lưu trữ và khai thác thông tin Công nghệ thông tin được xem là nền tảng của mọi lĩnh vực trong thời đại số: Từ sản xuất, tài chính, y tế đến giáo dục, đâu cũng cần hệ thống máy tính, phần mềm và mạng vận hành ổn định, bảo mật. UTECH trang bị cho sinh viên đầy đủ kiến thức và kỹ năng ở các mảng chuyên sâu như...",
    "highlights": [
      "Lập trình - phát triển phần mềm",
      "Mạng máy tính và an ninh mạng",
      "Quản trị hệ thống CNTT"
    ],
    "knowledge": [
      "Nắm vững kiến thức giáo dục chuyên sâu về toán học, khoa học tự nhiên và khoa học xã hội.",
      "Có kiến thức cơ sở và kiến thức cốt lõi của ngành Công nghệ thông tin.",
      "Hiểu chuyên sâu về phần cứng, phần mềm, mạng máy tính và an toàn, bảo mật thông tin."
    ],
    "skills": [
      "Phân tích và giải quyết các bài toán công nghệ thông tin trong thực tế.",
      "Thiết kế, xây dựng, cài đặt, vận hành, bảo trì và sửa chữa hệ thống máy tính.",
      "Quản trị hệ thống công nghệ thông tin đáp ứng yêu cầu thực tế của doanh nghiệp.",
      "Sử dụng tiếng Anh, tiếng Trung và các phần mềm chuyên ngành."
    ],
    "careerNote": "100% sinh viên tốt nghiệp được Nhà trường kết nối với mạng lưới 500+ doanh nghiệp đối tác (Samsung, FPT, VinFast, Hyundai, Bosch...)."
  },
  {
    "id": "utech-cong-nghe-ky-thuat-dieu-khien-tu-dong-hoa",
    "school": "UTECH",
    "level": "Đại học Chính quy · 4 năm",
    "faculty": "Hệ Đại học Ứng dụng Thực hành",
    "name": "Công nghệ Kỹ thuật Điều khiển & Tự động hóa",
    "url": "https://utech.edu.vn/cong-nghe-ky-thuat-dieu-khien-tu-dong-hoa",
    "imageLeft": "https://utech.edu.vn/storage/nganh/tpt-7160.jpg",
    "imageRight": "/brochure/pdf_library/p29_02.jpg",
    "overview": "Thiết kế, vận hành và điều khiển hệ thống sản xuất tự động Công nghệ kỹ thuật Điều khiển, Tự động hóa có mặt trong mọi dây chuyền sản xuất hiện đại: Từ nhà máy xi măng, thép, nước giải khát đến dược phẩm, đâu cũng cần hệ thống tự động vận hành chính xác và hiệu quả. UTECH trang bị cho sinh viên đầy đủ kiến thức và kỹ năng để nghiên cứu, thiết kế, vận hành...",
    "highlights": [
      "Đào tạo gắn dự án doanh nghiệp",
      "Thực hành phòng Lab chuẩn công nghiệp",
      "Giới thiệu việc làm tại 500+ đối tác"
    ],
    "knowledge": [
      "Nắm vững kiến thức giáo dục đại cương về toán học, khoa học tự nhiên và khoa học xã hội.",
      "Có nền tảng về mạch điện – điện tử, đo lường và cảm biến thông minh, mạng truyền thông công nghiệp.",
      "Nắm vững các phương pháp điều khiển truyền thống và hiện đại, lập trình tự động hóa, điện tử công suất và truyền động điện."
    ],
    "skills": [
      "Phân tích và giải quyết vấn đề kỹ thuật với tư duy hệ thống.",
      "Hình thành ý tưởng và xây dựng dự án kỹ thuật.",
      "Thiết kế thiết bị đo lường, điều khiển; triển khai, vận hành và bảo trì hệ thống tự động trong công nghiệp."
    ],
    "careerNote": "100% sinh viên tốt nghiệp được Nhà trường kết nối với mạng lưới 500+ doanh nghiệp đối tác (Samsung, FPT, VinFast, Hyundai, Bosch...)."
  },
  {
    "id": "utech-ke-toan",
    "school": "UTECH",
    "level": "Đại học Chính quy · 4 năm",
    "faculty": "Hệ Đại học Ứng dụng Thực hành",
    "name": "Kế toán",
    "url": "https://utech.edu.vn/ke-toan",
    "imageLeft": "/brochure/pdf_library/p41_05.jpg",
    "imageRight": "/brochure/pdf_library/p31_02.jpg",
    "overview": "Thu nhận, xử lý và cung cấp thông tin tài chính cho doanh nghiệp Kế toán là ngành có tính ổn định cao, bởi mọi doanh nghiệp đều cần kế toán theo quy định của pháp luật. Người làm kế toán thu nhận, xử lý và cung cấp thông tin về tài sản và sự biến động của tài sản, giúp lãnh đạo ra quyết định và đánh giá hiệu quả hoạt động. UTECH trang bị cho sinh viên đầy...",
    "highlights": [
      "Đào tạo gắn dự án doanh nghiệp",
      "Thực hành phòng Lab chuẩn công nghiệp",
      "Giới thiệu việc làm tại 500+ đối tác"
    ],
    "knowledge": [
      "Nắm vững kiến thức nền tảng về kinh tế, tài chính, pháp luật và tiếng Anh chuyên ngành.",
      "Hiểu khung pháp lý về kế toán, kiểm toán; chuẩn mực kế toán Việt Nam và quốc tế.",
      "Nắm vững đạo đức nghề nghiệp và quy trình thu thập, xử lý, kiểm tra, cung cấp thông tin tài chính."
    ],
    "skills": [
      "Thu thập, xử lý số liệu kế toán theo chuẩn mực và chế độ kế toán hiện hành.",
      "Kiểm tra, giám sát các khoản thu chi và việc sử dụng tài sản; phát hiện, ngăn ngừa vi phạm tài chính.",
      "Phân tích số liệu, lập báo cáo tài chính, báo cáo quản trị và đề xuất giải pháp quản trị.",
      "Lập dự toán, phương án tài chính; tổ chức và điều hành hệ thống kế toán của đơn vị."
    ],
    "careerNote": "100% sinh viên tốt nghiệp được Nhà trường kết nối với mạng lưới 500+ doanh nghiệp đối tác (Samsung, FPT, VinFast, Hyundai, Bosch...)."
  },
  {
    "id": "utech-quan-tri-khach-san",
    "school": "UTECH",
    "level": "Đại học Chính quy · 4 năm",
    "faculty": "Hệ Đại học Ứng dụng Thực hành",
    "name": "Quản trị Khách sạn",
    "url": "https://utech.edu.vn/quan-tri-khach-san",
    "imageLeft": "https://utech.edu.vn/storage/nganh/img-0699.JPG",
    "imageRight": "https://utech.edu.vn/storage/nganh/img-2351.JPG",
    "overview": "Quản lý và tổ chức hoạt động khách sạn hiệu quả, chuyên nghiệp Quản trị khách sạn là ngành học về quản lý và tổ chức hoạt động của khách sạn một cách khoa học, hiệu quả: Từ báo cáo tài chính, thu - chi, quản lý nhân sự, tỷ lệ phòng bán ra và phòng trống đến khâu chế biến thực phẩm. UTECH trang bị cho sinh viên lý thuyết quản trị cùng các kỹ năng nghiệp vụ...",
    "highlights": [
      "Nghiệp vụ lễ tân - buồng - nhà hàng",
      "Quản trị doanh thu và dịch vụ",
      "Tiếng Anh và ngoại ngữ thứ hai"
    ],
    "knowledge": [
      "Nắm vững nghiệp vụ nhà hàng",
      "khách sạn: quản lý hệ thống phòng, quản lý nhân viên, chuẩn bị sự kiện, giải quyết rủi ro.",
      "Hiểu biết về rượu, đồ uống và các loại thực phẩm thông dụng.",
      "Am hiểu văn hóa đa quốc gia và pháp luật về lưu trú."
    ],
    "skills": [
      "Giao tiếp, chăm sóc khách hàng và xử lý tình huống.",
      "Sử dụng ngoại ngữ và tin học trong công việc.",
      "Làm việc nhóm, thuyết trình và viết báo cáo khoa học.",
      "Tư duy và kỹ năng khởi nghiệp."
    ],
    "careerNote": "100% sinh viên tốt nghiệp được Nhà trường kết nối với mạng lưới 500+ doanh nghiệp đối tác (Samsung, FPT, VinFast, Hyundai, Bosch...)."
  },
  {
    "id": "utech-quan-tri-dich-vu-du-lich-va-lu-hanh",
    "school": "UTECH",
    "level": "Đại học Chính quy · 4 năm",
    "faculty": "Hệ Đại học Ứng dụng Thực hành",
    "name": "Quản trị Dịch vụ Du lịch và Lữ hành",
    "url": "https://utech.edu.vn/quan-tri-dich-vu-du-lich-va-lu-hanh",
    "imageLeft": "/brochure/pdf_library/p36_01.jpg",
    "imageRight": "https://utech.edu.vn/storage/nganh/img-4529.JPG",
    "overview": "Quản lý, điều hành và thiết kế các chương trình du lịch Quản trị dịch vụ du lịch và lữ hành là ngành học năng động, gắn với quản lý và điều hành hoạt động du lịch: Từ thiết kế chương trình tour, phân công công việc cho hướng dẫn viên đến phối hợp với các bộ phận, cơ quan chức năng để xử lý phát sinh. Trong bối cảnh toàn cầu hóa, du lịch được xem là ngành ...",
    "highlights": [
      "Thiết kế và điều hành tour",
      "Hướng dẫn du lịch chuyên nghiệp",
      "Tổ chức sự kiện du lịch"
    ],
    "knowledge": [
      "Nắm vững kiến thức về địa lý du lịch, các vùng miền và danh lam thắng cảnh.",
      "Hiểu văn hóa, tâm lý và tập quán của du khách trong nước và quốc tế.",
      "Nắm vững nghiệp vụ hướng dẫn du lịch, thiết kế tour, quản lý và điều hành tour.",
      "Có kiến thức về thiết kế và quản trị sự kiện du lịch; kinh tế, văn hóa và ẩm thực các vùng miền."
    ],
    "skills": [
      "Giao tiếp tốt, xử lý tình huống và giải quyết mâu thuẫn trong công việc.",
      "Sử dụng tiếng Anh chuyên ngành du lịch cùng tiếng Nhật, tiếng Trung.",
      "Thành thạo các kỹ năng mềm cần thiết cho nghề du lịch."
    ],
    "careerNote": "100% sinh viên tốt nghiệp được Nhà trường kết nối với mạng lưới 500+ doanh nghiệp đối tác (Samsung, FPT, VinFast, Hyundai, Bosch...)."
  },
  {
    "num": 1,
    "id": "ctech-01-cong-ngh-thong-tin-ng-dung-ph-n-m-m",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6480202",
    "faculty": "Khoa 3: Công nghệ thông tin",
    "name": "Công nghệ thông tin (ứng dụng phần mềm)",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo nhân lực thực hành CNTT làm chủ kỹ thuật lập trình, quản trị dữ liệu, an toàn mạng và xây dựng các giải pháp ứng dụng phục vụ vận hành, thương mại điện tử và số hóa doanh nghiệp.",
    "highlights": [
      "Chương trình định hướng chuyên sâu kép rõ ràng: Người học chủ động lựa chọn nhánh nghề nghiệp mũi nhọn theo năng lực: phát triển App di động/Game Mobile hoặc quản trị hệ thống Website thương mại điện tử.",
      "Mô hình đào tạo gắn liền dự án sản phẩm: Chú trọng xây dựng ứng dụng hoàn chỉnh từ thiết kế cơ sở dữ liệu đến bảo mật và kiểm thử, giúp người học sở hữu sản phẩm thực tế ngay trong quá trình học.",
      "Tích hợp chuẩn kỹ năng nghề quốc tế: Sinh viên được trang bị năng lực tin học theo chuẩn ICDL, kiến thức an toàn thông tin và kỹ năng kiểm thử phần mềm đáp ứng tiêu chuẩn tuyển dụng công nghệ."
    ],
    "knowledge": [
      "Lập trình & Cơ sở dữ liệu: Cấu trúc dữ liệu & Giải thuật, Hệ quản trị CSDL SQL Server và MySQL, Lập trình hướng đối tượng, Lập trình C#, Lập trình Java.",
      "Ứng dụng Web & Hệ thống: Thiết kế Web, Lập trình Web mã nguồn mở (PHP), Quản lý dự án CNTT, An toàn & Bảo mật thông tin, Phân tích thiết kế hệ thống.",
      "Chuyên môn mũi nhọn tự chọn: Phát triển ứng dụng trên thiết bị di động & Lập trình Game Mobile HOẶC Quản trị Web/Mail Server & Dự án xây dựng Website bán hàng."
    ],
    "skills": [
      "Lập trình & Cơ sở dữ liệu",
      "Ứng dụng Web & Hệ thống",
      "Chuyên môn mũi nhọn tự chọn"
    ],
    "whyChoose": [
      "Chương trình định hướng chuyên sâu kép rõ ràng: Người học chủ động lựa chọn nhánh nghề nghiệp mũi nhọn theo năng lực: phát triển App di động/Game Mobile hoặc quản trị hệ thống Website thương mại điện tử.",
      "Mô hình đào tạo gắn liền dự án sản phẩm: Chú trọng xây dựng ứng dụng hoàn chỉnh từ thiết kế cơ sở dữ liệu đến bảo mật và kiểm thử, giúp người học sở hữu sản phẩm thực tế ngay trong quá trình học.",
      "Tích hợp chuẩn kỹ năng nghề quốc tế: Sinh viên được trang bị năng lực tin học theo chuẩn ICDL, kiến thức an toàn thông tin và kỹ năng kiểm thử phần mềm đáp ứng tiêu chuẩn tuyển dụng công nghệ."
    ],
    "careers": "Lập trình viên Web/Mobile, Kỹ thuật viên phát triển phần mềm ứng dụng, Chuyên viên kiểm thử phần mềm (Tester), Quản trị hệ thống mạng và cơ sở dữ liệu doanh nghiệp.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.480 giờ; gồm 732 giờ lý thuyết, 1.748 giờ thực hành và thực tập).",
    "durationShort": "3 năm",
    "totalHours": "2.480",
    "practiceHours": "1.748",
    "theoryHours": "732",
    "practicePct": 70,
    "careerNote": "Lập trình viên Web/Mobile, Kỹ thuật viên phát triển phần mềm ứng dụng, Chuyên viên kiểm thử phần mềm (Tester), Quản trị hệ thống mạng và cơ sở dữ liệu doanh nghiệp.",
    "imageLeft": "/brochure/ctech_majors/01_cntt_pm.jpg",
    "imageRight": "/brochure/ctech_official/p03_02.jpg"
  },
  {
    "num": 2,
    "id": "ctech-02-l-p-trinh-may-tinh",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6480207",
    "faculty": "Khoa 3: Công nghệ thông tin",
    "name": "Lập trình máy tính",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo chuyên viên kỹ thuật phần mềm nắm vững quy trình sản xuất phần mềm khép kín: từ tiếp nhận bài toán, xây dựng thuật toán, viết mã lệnh, kiểm thử đến triển khai hệ thống an toàn trên môi trường mạng.",
    "highlights": [
      "Rèn luyện tư duy lập trình và kỷ luật mã nguồn chuẩn mực: Đào tạo bài bản từ giải thuật, tối ưu hóa cấu trúc dữ liệu đến kỹ thuật viết code sạch theo chuẩn công nghiệp.",
      "Tập trung mảng công nghệ ứng dụng di động & Game: Tiếp cận trực tiếp kỹ thuật phát triển ứng dụng di động và lập trình game trên smartphone, đón đầu nhu cầu tiêu thụ nội dung số.",
      "Cọ xát thực tế qua các kỳ thực tập chuyên sâu: Sinh viên tham gia trực tiếp vào các quy trình phát triển và kiểm thử phần mềm thực tế tại các doanh nghiệp đối tác trước khi tốt nghiệp."
    ],
    "knowledge": [
      "Nền tảng kỹ thuật phần mềm: Kiến trúc máy tính, Cấu trúc dữ liệu & Giải thuật, Mạng máy tính, An toàn và Bảo mật thông tin.",
      "Kỹ thuật lập trình chuyên sâu: Lập trình C#, Lập trình Java nâng cao, Lập trình Web Client/Server, Hệ quản trị cơ sở dữ liệu quan hệ.",
      "Dự án thực tế: Lập trình ứng dụng di động, Lập trình Game Mobile, Thực hành quy trình kiểm thử và Quản lý dự án công nghệ thông tin."
    ],
    "skills": [
      "Nền tảng kỹ thuật phần mềm",
      "Kỹ thuật lập trình chuyên sâu",
      "Dự án thực tế"
    ],
    "whyChoose": [
      "Rèn luyện tư duy lập trình và kỷ luật mã nguồn chuẩn mực: Đào tạo bài bản từ giải thuật, tối ưu hóa cấu trúc dữ liệu đến kỹ thuật viết code sạch theo chuẩn công nghiệp.",
      "Tập trung mảng công nghệ ứng dụng di động & Game: Tiếp cận trực tiếp kỹ thuật phát triển ứng dụng di động và lập trình game trên smartphone, đón đầu nhu cầu tiêu thụ nội dung số.",
      "Cọ xát thực tế qua các kỳ thực tập chuyên sâu: Sinh viên tham gia trực tiếp vào các quy trình phát triển và kiểm thử phần mềm thực tế tại các doanh nghiệp đối tác trước khi tốt nghiệp."
    ],
    "careers": "Lập trình viên Backend/Frontend, Chuyên viên phát triển ứng dụng di động, Nhân viên kiểm thử phần mềm, Quản trị hệ thống website và mạng nội bộ.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.435 giờ; gồm 718 giờ lý thuyết, 1.717 giờ thực hành và thực tập).",
    "durationShort": "3 năm",
    "totalHours": "2.435",
    "practiceHours": "1.717",
    "theoryHours": "718",
    "practicePct": 71,
    "careerNote": "Lập trình viên Backend/Frontend, Chuyên viên phát triển ứng dụng di động, Nhân viên kiểm thử phần mềm, Quản trị hệ thống website và mạng nội bộ.",
    "imageLeft": "/brochure/ctech_majors/02_lap_trinh.jpg",
    "imageRight": "/brochure/ctech_official/p07_01.jpg"
  },
  {
    "num": 3,
    "id": "ctech-03-thi-t-k-d-hoa",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6210402",
    "faculty": "Khoa 3: Công nghệ thông tin",
    "name": "Thiết kế đồ họa",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo cử nhân thiết kế kết hợp mỹ thuật ứng dụng với công nghệ phần mềm đồ họa hiện đại, tạo ra các sản phẩm nhận diện thương hiệu, ấn phẩm truyền thông, bao bì in ấn và đồ họa chuyển động.",
    "highlights": [
      "Học tập qua chuỗi đồ án thương mại thực tế: Sinh viên làm chủ kỹ năng thông qua các đồ án ấn phẩm truyền thông, hệ thống nhận diện thương hiệu hoàn chỉnh và bao bì sản phẩm.",
      "Đón đầu xu hướng Đồ họa chuyển động & 3D: Mở rộng năng lực thiết kế từ đồ họa in ấn 2D truyền thống sang biên tập video, kỹ xảo và diễn họa không gian 3D bắt nhịp kỷ nguyên số.",
      "Chủ động xây dựng Portfolio nghề nghiệp sớm: Quá trình học tạo ra các sản phẩm thiết kế có tính ứng dụng cao, giúp sinh viên sớm tích lũy hồ sơ năng lực để nhận việc và làm nghề."
    ],
    "knowledge": [
      "Mỹ thuật cơ sở & Tạo hình: Hình họa, Nghệ thuật chữ (Typography), Cơ sở tạo hình, Màu sắc, Cơ sở văn hóa Việt Nam.",
      "Bộ công cụ đồ họa chuyên nghiệp: Adobe Photoshop, Adobe Illustrator, Adobe InDesign, Kỹ thuật nhiếp ảnh, Chế bản in ấn.",
      "Ứng dụng thương mại & Đa phương tiện: Thiết kế Logo, Bộ nhận diện thương hiệu, Thiết kế bao bì, Thiết kế ấn phẩm sự kiện, Biên tập & Kỹ xảo Video, Đồ họa 3D, Đồ họa chuyển động."
    ],
    "skills": [
      "Mỹ thuật cơ sở & Tạo hình",
      "Bộ công cụ đồ họa chuyên nghiệp",
      "Ứng dụng thương mại & Đa phương tiện"
    ],
    "whyChoose": [
      "Học tập qua chuỗi đồ án thương mại thực tế: Sinh viên làm chủ kỹ năng thông qua các đồ án ấn phẩm truyền thông, hệ thống nhận diện thương hiệu hoàn chỉnh và bao bì sản phẩm.",
      "Đón đầu xu hướng Đồ họa chuyển động & 3D: Mở rộng năng lực thiết kế từ đồ họa in ấn 2D truyền thống sang biên tập video, kỹ xảo và diễn họa không gian 3D bắt nhịp kỷ nguyên số.",
      "Chủ động xây dựng Portfolio nghề nghiệp sớm: Quá trình học tạo ra các sản phẩm thiết kế có tính ứng dụng cao, giúp sinh viên sớm tích lũy hồ sơ năng lực để nhận việc và làm nghề."
    ],
    "careers": "Chuyên viên thiết kế nhận diện thương hiệu, Họa sĩ minh họa số, Chuyên viên thiết kế quảng cáo & in ấn, Thiết kế bao bì sản phẩm, Biên tập viên kỹ xảo video và đồ họa chuyển động.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.804 giờ; gồm 892 giờ lý thuyết, 1.912 giờ thực hành và đồ án).",
    "durationShort": "3 năm",
    "totalHours": "2.804",
    "practiceHours": "1.912",
    "theoryHours": "892",
    "practicePct": 68,
    "careerNote": "Chuyên viên thiết kế nhận diện thương hiệu, Họa sĩ minh họa số, Chuyên viên thiết kế quảng cáo & in ấn, Thiết kế bao bì sản phẩm, Biên tập viên kỹ xảo video và đồ họa chuyển động.",
    "imageLeft": "/brochure/ctech_majors/03_thiet_ke_dh.jpg",
    "imageRight": "/brochure/ctech_official/p10_01.jpg"
  },
  {
    "num": 4,
    "id": "ctech-04-cong-ngh-o-to",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6510216",
    "faculty": "Khoa 1: Công nghệ ô tô",
    "name": "Công nghệ ô tô",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo Kỹ sư thực hành có năng lực kiểm tra, chẩn đoán, bảo dưỡng và đại tu toàn diện các hệ thống động cơ, khung gầm, điện – điện tử ô tô; đón đầu công nghệ ô tô điện và xe thông minh.",
    "highlights": [
      "Tiên phong tích hợp công nghệ Xe điện & Trí tuệ nhân tạo (AI): Đón đầu bước chuyển dịch của ngành ô tô thế giới với học phần chuyên sâu về cấu tạo, sửa chữa xe điện và ứng dụng AI chẩn đoán.",
      "Làm chủ hệ thống điện tử và mạng truyền thông trên ô tô: Chú trọng đào tạo chẩn đoán hộp điều khiển ECU, hệ thống an toàn và mạng CAN bus trên các dòng xe hiện đại.",
      "Đào tạo toàn diện hướng đến vị trí quản lý: Không chỉ giỏi tay nghề sửa chữa cơ khí, người học được trang bị tư duy cố vấn dịch vụ, kiểm định xe và điều hành xưởng dịch vụ kỹ thuật."
    ],
    "knowledge": [
      "Cơ sở kỹ thuật: Vẽ kỹ thuật & AutoCAD ô tô, Dung sai đo kiểm, Vật liệu công nghiệp, Điện – điện tử ô tô, Nguội – Hàn cơ bản.",
      "Bảo dưỡng hệ thống cốt lõi: Động cơ xăng, Diesel, hệ thống phun dầu điện tử CRDi, Hộp số tự động, Hệ thống truyền lực, Treo – Lái – Phanh, Điều hòa không khí ô tô.",
      "Công nghệ chẩn đoán hiện đại: Kỹ thuật chẩn đoán quét lỗi chuyên sâu, Mạng giao tiếp CAN trên xe, Bảo dưỡng sửa chữa ô tô điện, Ứng dụng công nghệ AI trên ô tô."
    ],
    "skills": [
      "Cơ sở kỹ thuật",
      "Bảo dưỡng hệ thống cốt lõi",
      "Công nghệ chẩn đoán hiện đại"
    ],
    "whyChoose": [
      "Tiên phong tích hợp công nghệ Xe điện & Trí tuệ nhân tạo (AI): Đón đầu bước chuyển dịch của ngành ô tô thế giới với học phần chuyên sâu về cấu tạo, sửa chữa xe điện và ứng dụng AI chẩn đoán.",
      "Làm chủ hệ thống điện tử và mạng truyền thông trên ô tô: Chú trọng đào tạo chẩn đoán hộp điều khiển ECU, hệ thống an toàn và mạng CAN bus trên các dòng xe hiện đại.",
      "Đào tạo toàn diện hướng đến vị trí quản lý: Không chỉ giỏi tay nghề sửa chữa cơ khí, người học được trang bị tư duy cố vấn dịch vụ, kiểm định xe và điều hành xưởng dịch vụ kỹ thuật."
    ],
    "careers": "Kỹ thuật viên bảo dưỡng & sửa chữa ô tô (xe xăng, xe điện), Cố vấn dịch vụ khách hàng, Kỹ thuật viên chẩn đoán điện ô tô, Giám định viên xe, Quản lý xưởng dịch vụ.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.760 giờ; gồm 821 giờ lý thuyết, 1.801 giờ thực hành xưởng và thực tập).",
    "durationShort": "3 năm",
    "totalHours": "2.760",
    "practiceHours": "1.801",
    "theoryHours": "821",
    "practicePct": 65,
    "careerNote": "Kỹ thuật viên bảo dưỡng & sửa chữa ô tô (xe xăng, xe điện), Cố vấn dịch vụ khách hàng, Kỹ thuật viên chẩn đoán điện ô tô, Giám định viên xe, Quản lý xưởng dịch vụ.",
    "imageLeft": "/brochure/ctech_majors/04_cong_nghe_oto.jpg",
    "imageRight": "/brochure/ctech_official/p10_02.jpg"
  },
  {
    "num": 5,
    "id": "ctech-05-vi-mach-ban-d-n",
    "school": "CTECH",
    "level": "Đào tạo theo yêu cầu · 3 năm",
    "trainingGroup": "Đào tạo theo yêu cầu",

    "faculty": "Khoa 2: Điện - Điện tử và vi mạch bán dẫn",
    "name": "Vi mạch bán dẫn",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo kỹ thuật viên làm việc trong chuỗi cung ứng sản xuất bán dẫn: từ thiết kế logic, mô phỏng kiểm thử vi mạch đến công nghệ phòng sạch và đóng gói linh kiện điện tử.",
    "highlights": [
      "Đón đầu ngành công nghệ mũi nhọn cấp quốc gia: Chương trình đào tạo trực tiếp cung ứng nguồn nhân lực kỹ thuật cao cho làn sóng đầu tư các nhà máy vi mạch, bán dẫn tại Việt Nam.",
      "Thành thạo công cụ thiết kế và kiểm thử chuẩn công nghiệp: Sinh viên làm chủ quy trình viết mã RTL, lập trình chip mảng khả trình FPGA và thiết lập môi trường kiểm tra Testbench.",
      "Trang bị tiêu chuẩn vận hành phòng sạch khắt khe: Người học được rèn luyện quy chuẩn làm việc trong môi trường phòng sạch và nắm vững quy trình đóng gói, kiểm thử linh kiện bán dẫn."
    ],
    "knowledge": [
      "Cơ sở vi điện tử: Linh kiện điện tử, Kỹ thuật xung số, Vi điều khiển, Kiến trúc máy tính, Mạch điện tử tiên tiến.",
      "Thiết kế & Lập trình phần cứng: CAD/CAM vi mạch, Thiết bị logic khả trình (FPGA), Viết mã RTL, Đồ án thiết kế vi mạch, Đồ án FPGA.",
      "Công nghệ sản xuất bán dẫn: Kỹ thuật phòng sạch, Công nghệ đóng gói vi điện tử, Công nghệ Nano & Micro, Hệ cơ điện tử vi mô MEMS, Hệ thống chip SoC."
    ],
    "skills": [
      "Cơ sở vi điện tử",
      "Thiết kế & Lập trình phần cứng",
      "Công nghệ sản xuất bán dẫn"
    ],
    "whyChoose": [
      "Đón đầu ngành công nghệ mũi nhọn cấp quốc gia: Chương trình đào tạo trực tiếp cung ứng nguồn nhân lực kỹ thuật cao cho làn sóng đầu tư các nhà máy vi mạch, bán dẫn tại Việt Nam.",
      "Thành thạo công cụ thiết kế và kiểm thử chuẩn công nghiệp: Sinh viên làm chủ quy trình viết mã RTL, lập trình chip mảng khả trình FPGA và thiết lập môi trường kiểm tra Testbench.",
      "Trang bị tiêu chuẩn vận hành phòng sạch khắt khe: Người học được rèn luyện quy chuẩn làm việc trong môi trường phòng sạch và nắm vững quy trình đóng gói, kiểm thử linh kiện bán dẫn."
    ],
    "careers": "Kỹ thuật viên vận hành dây chuyền sản xuất chip bán dẫn, Kỹ thuật viên kiểm thử vi mạch, Kỹ thuật viên lập trình thiết kế bo mạch FPGA/RTL, Kỹ thuật viên quản lý phòng sạch và đóng gói linh kiện.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.985 giờ; gồm 902 giờ lý thuyết, 1.943 giờ thực hành thí nghiệm và đồ án).",
    "durationShort": "3 năm",
    "totalHours": "2.985",
    "practiceHours": "1.943",
    "theoryHours": "902",
    "practicePct": 65,
    "careerNote": "Kỹ thuật viên vận hành dây chuyền sản xuất chip bán dẫn, Kỹ thuật viên kiểm thử vi mạch, Kỹ thuật viên lập trình thiết kế bo mạch FPGA/RTL, Kỹ thuật viên quản lý phòng sạch và đóng gói linh kiện.",
    "imageLeft": "/brochure/ctech_majors/05_vi_mach.jpg",
    "imageRight": "/brochure/ctech_official/p10_03.jpg"
  },
  {
    "num": 6,
    "id": "ctech-06-cong-ngh-ky-thu-t-co-di-n-t",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6510304",
    "faculty": "Khoa 2: Điện - Điện tử và vi mạch bán dẫn",
    "name": "Công nghệ kỹ thuật cơ điện tử",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo Kỹ sư thực hành kết hợp cơ khí chính xác, mạch điện tử và điều khiển tự động; chuyên vận hành, lắp đặt và bảo trì các hệ thống sản xuất tự động trong nhà máy hiện đại.",
    "highlights": [
      "Làm chủ công nghệ cốt lõi của nhà máy thông minh: Kết hợp đồng bộ giữa cơ cấu chấp hành cơ khí chính xác, hệ thống cảm biến và bộ điều khiển thông minh.",
      "Trực tiếp lập trình Robot công nghiệp & gia công CNC: Người học được rèn luyện kỹ năng điều khiển cánh tay robot công nghiệp và vận hành gia công chi tiết trên máy CNC.",
      "Năng lực bảo trì và cải tiến dây chuyền tự động: Sinh viên có khả năng chẩn đoán sự cố, lập trình tối ưu hóa các trạm sản xuất tích hợp linh hoạt (MPS)."
    ],
    "knowledge": [
      "Cơ sở kỹ thuật tích hợp: Điện kỹ thuật, Đo lường điện tử, Điện tử cơ bản, Lập trình C, Gia công nguội, Lắp đặt điện.",
      "Điều khiển & Cảm biến: Cảm biến công nghiệp, Điều khiển điện khí nén – thủy lực, Điện tử công suất, Kỹ thuật vi điều khiển.",
      "Tự động hóa tích hợp: Lập trình PLC cơ bản & nâng cao, Gia công trên máy CNC, Robot công nghiệp, Vận hành mô-đun sản xuất linh hoạt MPS."
    ],
    "skills": [
      "Cơ sở kỹ thuật tích hợp",
      "Điều khiển & Cảm biến",
      "Tự động hóa tích hợp"
    ],
    "whyChoose": [
      "Làm chủ công nghệ cốt lõi của nhà máy thông minh: Kết hợp đồng bộ giữa cơ cấu chấp hành cơ khí chính xác, hệ thống cảm biến và bộ điều khiển thông minh.",
      "Trực tiếp lập trình Robot công nghiệp & gia công CNC: Người học được rèn luyện kỹ năng điều khiển cánh tay robot công nghiệp và vận hành gia công chi tiết trên máy CNC.",
      "Năng lực bảo trì và cải tiến dây chuyền tự động: Sinh viên có khả năng chẩn đoán sự cố, lập trình tối ưu hóa các trạm sản xuất tích hợp linh hoạt (MPS)."
    ],
    "careers": "Kỹ thuật viên lắp ráp – vận hành hệ thống cơ điện tử, Kỹ thuật viên lập trình robot công nghiệp, Kỹ thuật viên gia công CNC, Kỹ thuật viên bảo trì dây chuyền sản xuất tự động.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.550 giờ; gồm 646 giờ lý thuyết, 1.744 giờ thực hành xưởng và doanh nghiệp).",
    "durationShort": "3 năm",
    "totalHours": "2.550",
    "practiceHours": "1.744",
    "theoryHours": "646",
    "practicePct": 68,
    "careerNote": "Kỹ thuật viên lắp ráp – vận hành hệ thống cơ điện tử, Kỹ thuật viên lập trình robot công nghiệp, Kỹ thuật viên gia công CNC, Kỹ thuật viên bảo trì dây chuyền sản xuất tự động.",
    "imageLeft": "/brochure/ctech_majors/06_co_dien_tu.jpg",
    "imageRight": "/brochure/ctech_official/p10_04.jpg"
  },
  {
    "num": 7,
    "id": "ctech-07-cong-ngh-ky-thu-t-di-u-khi-n-t-d-ng-hoa",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6510305",
    "faculty": "Khoa 2: Điện - Điện tử và vi mạch bán dẫn",
    "name": "Công nghệ kỹ thuật điều khiển và tự động hóa",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo chuyên gia điều khiển hệ thống; làm chủ kỹ thuật thiết kế mạch, lập trình PLC, đấu nối tủ điện và vận hành dây chuyền sản xuất tự động trong công nghiệp.",
    "highlights": [
      "Lập trình chuyên sâu các hệ thống điều khiển PLC công nghiệp: Đào tạo bài bản từ bộ điều khiển cỡ nhỏ đến các dòng PLC công nghiệp công suất lớn và mạng truyền thông SCADA.",
      "Kỹ năng thiết kế & thi công tủ điện thực chiến: Rèn luyện năng lực đọc bản vẽ, thiết kế sơ đồ nguyên lý và trực tiếp đấu nối tủ bảng điện công nghiệp theo quy chuẩn an toàn.",
      "Khả năng ứng biến và khắc phục sự cố dây chuyền: Sinh viên được trang bị tư duy phát hiện lỗi hệ thống, bảo dưỡng cảm biến và tối ưu hóa quy trình điều khiển tự động."
    ],
    "knowledge": [
      "Cơ sở điện – điện tử: An toàn điện, Điện kỹ thuật, Đo lường điện tử, Kỹ thuật số, Lập trình C, Vẽ kỹ thuật điện máy tính.",
      "Lập trình & Truyền thông công nghiệp: Kỹ thuật cảm biến, Điện khí nén thủy lực, Lập trình PLC cơ bản & nâng cao, Bộ điều khiển lập trình cỡ nhỏ LOGO, Mạng truyền thông công nghiệp.",
      "Thi công hệ thống điện: Lắp đặt điện công nghiệp, Trang bị điện nhà máy, Xử lý sự cố dây chuyền sản xuất tự động."
    ],
    "skills": [
      "Cơ sở điện – điện tử",
      "Lập trình & Truyền thông công nghiệp",
      "Thi công hệ thống điện"
    ],
    "whyChoose": [
      "Lập trình chuyên sâu các hệ thống điều khiển PLC công nghiệp: Đào tạo bài bản từ bộ điều khiển cỡ nhỏ đến các dòng PLC công nghiệp công suất lớn và mạng truyền thông SCADA.",
      "Kỹ năng thiết kế & thi công tủ điện thực chiến: Rèn luyện năng lực đọc bản vẽ, thiết kế sơ đồ nguyên lý và trực tiếp đấu nối tủ bảng điện công nghiệp theo quy chuẩn an toàn.",
      "Khả năng ứng biến và khắc phục sự cố dây chuyền: Sinh viên được trang bị tư duy phát hiện lỗi hệ thống, bảo dưỡng cảm biến và tối ưu hóa quy trình điều khiển tự động."
    ],
    "careers": "Kỹ thuật viên lập trình điều khiển tự động hóa, Kỹ thuật viên thiết kế và lắp ráp tủ điện công nghiệp, Nhân viên bảo trì tự động hóa tại các nhà máy FDI, Chuyên viên kinh doanh thiết bị kỹ thuật.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.550 giờ; gồm 625 giờ lý thuyết, 1.768 giờ thực hành xưởng và đồ án).",
    "durationShort": "3 năm",
    "totalHours": "2.550",
    "practiceHours": "1.768",
    "theoryHours": "625",
    "practicePct": 69,
    "careerNote": "Kỹ thuật viên lập trình điều khiển tự động hóa, Kỹ thuật viên thiết kế và lắp ráp tủ điện công nghiệp, Nhân viên bảo trì tự động hóa tại các nhà máy FDI, Chuyên viên kinh doanh thiết bị kỹ thuật.",
    "imageLeft": "/brochure/ctech_majors/07_tu_dong_hoa.jpg",
    "imageRight": "/brochure/ctech_official/p10_06.jpg"
  },
  {
    "num": 8,
    "id": "ctech-08-cong-ngh-ky-thu-t-di-n-di-n-t",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6510303",
    "faculty": "Khoa 2: Điện - Điện tử và vi mạch bán dẫn",
    "name": "Công nghệ kỹ thuật điện, điện tử",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo Kỹ sư thực hành chuyên sâu về thiết kế và sửa chữa bo mạch điện tử, bảo trì thiết bị điện tử công nghiệp và thi công mạng lưới phân phối điện.",
    "highlights": [
      "Kỹ năng chẩn đoán & phục hồi bo mạch công nghiệp: Đào tạo phương pháp dò mạch, phân tích lỗi linh kiện và sửa chữa bo mạch điện tử phức tạp – kỹ năng có giá trị cao trên thị trường.",
      "Khả năng ứng dụng rộng rãi cả mảng dân dụng và công nghiệp: Người học làm chủ từ mạng điện phân phối công trình đến hệ thống máy biến đổi công suất và máy điện công nghiệp.",
      "Năng lực tự chủ nghề nghiệp cao: Trang bị nền tảng vững vàng để người học có thể làm việc tại các nhà máy hoặc tự phát triển cơ sở dịch vụ kỹ thuật, thi công điện."
    ],
    "knowledge": [
      "Cơ sở kỹ thuật: Đo lường điện tử, An toàn điện, Lắp đặt & Vận hành máy điện, Linh kiện điện tử, Kỹ thuật xung – số.",
      "Kỹ năng chuyên môn: Thiết kế & Lắp ráp mạch điện tử, Vận hành cảm biến, Điều khiển điện khí nén, Lập trình vi điều khiển, Lập trình PLC, Sửa chữa Board mạch điện tử công nghiệp, CAD trong kỹ thuật điện.",
      "Hệ thống công nghiệp: Trang bị điện cho máy sản xuất, Lắp đặt bộ biến đổi công suất, Xử lý sự cố hệ thống công nghiệp."
    ],
    "skills": [
      "Cơ sở kỹ thuật",
      "Kỹ năng chuyên môn",
      "Hệ thống công nghiệp"
    ],
    "whyChoose": [
      "Kỹ năng chẩn đoán & phục hồi bo mạch công nghiệp: Đào tạo phương pháp dò mạch, phân tích lỗi linh kiện và sửa chữa bo mạch điện tử phức tạp – kỹ năng có giá trị cao trên thị trường.",
      "Khả năng ứng dụng rộng rãi cả mảng dân dụng và công nghiệp: Người học làm chủ từ mạng điện phân phối công trình đến hệ thống máy biến đổi công suất và máy điện công nghiệp.",
      "Năng lực tự chủ nghề nghiệp cao: Trang bị nền tảng vững vàng để người học có thể làm việc tại các nhà máy hoặc tự phát triển cơ sở dịch vụ kỹ thuật, thi công điện."
    ],
    "careers": "Kỹ thuật viên bảo trì hệ thống điện nhà máy, Kỹ thuật viên sửa chữa bo mạch điện tử công nghiệp, Nhân viên vận hành trạm phân phối điện, Tự nhận thầu thi công hoặc mở cơ sở dịch vụ kỹ thuật.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.515 giờ; gồm 762 giờ lý thuyết, 1.646 giờ thực hành xưởng và thực tập).",
    "durationShort": "3 năm",
    "totalHours": "2.515",
    "practiceHours": "1.646",
    "theoryHours": "762",
    "practicePct": 65,
    "careerNote": "Kỹ thuật viên bảo trì hệ thống điện nhà máy, Kỹ thuật viên sửa chữa bo mạch điện tử công nghiệp, Nhân viên vận hành trạm phân phối điện, Tự nhận thầu thi công hoặc mở cơ sở dịch vụ kỹ thuật.",
    "imageLeft": "/brochure/ctech_majors/08_dien_dien_tu.jpg",
    "imageRight": "/brochure/ctech_official/p11_02.jpg"
  },
  {
    "num": 9,
    "id": "ctech-09-c-t-got-kim-loai-co-khi-cnc",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6520121",
    "faculty": "Khoa 1: Công nghệ ô tô",
    "name": "Cắt gọt kim loại",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo thợ kỹ thuật bậc cao và cán bộ phân xưởng làm chủ kỹ thuật gia công cơ khí chính xác: gia công tiện, phay vạn năng và lập trình gia công trên các máy CNC hiện đại.",
    "highlights": [
      "Làm chủ công nghệ gia công CNC hiện đại: Sinh viên được đào tạo chuyên sâu về lập trình G-code, mô phỏng đường chạy dao và trực tiếp vận hành các trung tâm tiện, phay CNC.",
      "Tay nghề cơ khí chính xác toàn diện: Kết hợp thành thạo giữa gia công cơ khí truyền thống (tiện, phay, mài, gia công tia lửa điện EDM) và công nghệ số CAD/CAM.",
      "Cơ hội làm việc tại các tập đoàn cơ khí chính xác và quốc tế: Nhu cầu tuyển dụng kỹ thuật viên CNC tại các doanh nghiệp FDI và thị trường lao động kỹ sư nước ngoài luôn ở mức rất cao."
    ],
    "knowledge": [
      "Cơ sở cơ khí: Vẽ kỹ thuật cơ khí, Dung sai lắp ghép, Cơ kỹ thuật, Nguyên lý cắt & Dao cắt kim loại, Máy cắt.",
      "Gia công truyền thống & Đặc biệt: Nguội cơ bản, Hàn cắt kim loại tấm, Tiện cơ bản & nâng cao, Phay cơ bản & nâng cao, Gia công mài phẳng/mài tròn, Gia công tia lửa điện (EDM), Thiết kế đồ gá.",
      "Gia công CNC cao cấp: Thiết kế quy trình công nghệ CAD/CAM, Tiện CNC cơ bản & nâng cao, Phay CNC cơ bản & nâng cao."
    ],
    "skills": [
      "Cơ sở cơ khí",
      "Gia công truyền thống & Đặc biệt",
      "Gia công CNC cao cấp"
    ],
    "whyChoose": [
      "Làm chủ công nghệ gia công CNC hiện đại: Sinh viên được đào tạo chuyên sâu về lập trình G-code, mô phỏng đường chạy dao và trực tiếp vận hành các trung tâm tiện, phay CNC.",
      "Tay nghề cơ khí chính xác toàn diện: Kết hợp thành thạo giữa gia công cơ khí truyền thống (tiện, phay, mài, gia công tia lửa điện EDM) và công nghệ số CAD/CAM.",
      "Cơ hội làm việc tại các tập đoàn cơ khí chính xác và quốc tế: Nhu cầu tuyển dụng kỹ thuật viên CNC tại các doanh nghiệp FDI và thị trường lao động kỹ sư nước ngoài luôn ở mức rất cao."
    ],
    "careers": "Kỹ thuật viên lập trình và vận hành máy CNC, Thợ tiện – phay cơ khí bậc cao, Cán bộ lập quy trình công nghệ CAD/CAM, Tổ trưởng sản xuất tại các nhà máy cơ khí chế tạo.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.955 giờ; gồm 861 giờ lý thuyết, 2.094 giờ thực hành xưởng và thực tập).",
    "durationShort": "3 năm",
    "totalHours": "2.955",
    "practiceHours": "2.094",
    "theoryHours": "861",
    "practicePct": 71,
    "careerNote": "Kỹ thuật viên lập trình và vận hành máy CNC, Thợ tiện – phay cơ khí bậc cao, Cán bộ lập quy trình công nghệ CAD/CAM, Tổ trưởng sản xuất tại các nhà máy cơ khí chế tạo.",
    "imageLeft": "/brochure/ctech_majors/09_cnc.jpg",
    "imageRight": "/brochure/ctech_official/p13_02.jpg"
  },
  {
    "num": 10,
    "id": "ctech-10-ch-tao-thi-t-bi-co-khi",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6520104",
    "faculty": "Khoa 1: Công nghệ ô tô",
    "name": "Chế tạo thiết bị cơ khí",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo cán bộ kỹ thuật thi công và chế tạo các kết cấu kim loại công nghiệp: khai triển phôi tấm, gia công kết cấu thép nhà tiền chế, bồn bể áp lực, silo chứa và hệ thống băng tải.",
    "highlights": [
      "Làm chủ các phương pháp hàn chất lượng cao: Đào tạo chuyên sâu kỹ thuật hàn kết cấu và áp lực (TIG, MIG/MAG, SMAW) đáp ứng các tiêu chuẩn kỹ thuật nghiêm ngặt.",
      "Kỹ năng khai triển và chế tạo thiết bị cơ khí công nghiệp lớn: Người học tính toán và thi công được các hệ thống bồn bể công nghiệp, silo chứa liệu và kết cấu thép nhà xưởng.",
      "Năng lực quản lý và tổ chức sản xuất tại công trường/phân xưởng: Được trang bị kiến thức mô hình hóa sản phẩm, bóc tách vật liệu và điều hành tiến độ thi công cơ khí."
    ],
    "knowledge": [
      "Cơ sở & Thiết kế: Vẽ kỹ thuật cơ khí, AutoCAD, Dung sai đo lường, Vật liệu cơ khí, Công nghệ gia công kim loại, Quản lý tổ chức sản xuất.",
      "Công nghệ cắt & Hàn kết cấu: Khai triển kim loại tấm, Cắt kim loại tấm bằng Oxy-khí cháy & Hồ quang Plasma, Hàn hồ quang que (SMAW), Hàn khí, Hàn MIG/MAG, Hàn TIG.",
      "Chế tạo thiết bị: Tiện – Phay cơ bản, Tiện – Phay CNC, Mô hình hóa sản phẩm, Tính toán kết cấu thép, Tính toán thiết kế băng tải công nghiệp, Thiết kế bun ke – silô."
    ],
    "skills": [
      "Cơ sở & Thiết kế",
      "Công nghệ cắt & Hàn kết cấu",
      "Chế tạo thiết bị"
    ],
    "whyChoose": [
      "Làm chủ các phương pháp hàn chất lượng cao: Đào tạo chuyên sâu kỹ thuật hàn kết cấu và áp lực (TIG, MIG/MAG, SMAW) đáp ứng các tiêu chuẩn kỹ thuật nghiêm ngặt.",
      "Kỹ năng khai triển và chế tạo thiết bị cơ khí công nghiệp lớn: Người học tính toán và thi công được các hệ thống bồn bể công nghiệp, silo chứa liệu và kết cấu thép nhà xưởng.",
      "Năng lực quản lý và tổ chức sản xuất tại công trường/phân xưởng: Được trang bị kiến thức mô hình hóa sản phẩm, bóc tách vật liệu và điều hành tiến độ thi công cơ khí."
    ],
    "careers": "Cán bộ kỹ thuật chế tạo kết cấu thép, Thợ hàn công nghệ cao, Cán bộ khai triển phôi kim loại tấm, Tổ trưởng sản xuất tại các nhà máy cơ khí chế tạo và nhà máy xi măng, nhiệt điện.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.975 giờ; gồm 777 giờ lý thuyết, 2.198 giờ thực hành xưởng và thực tập).",
    "durationShort": "3 năm",
    "totalHours": "2.975",
    "practiceHours": "2.198",
    "theoryHours": "777",
    "practicePct": 74,
    "careerNote": "Cán bộ kỹ thuật chế tạo kết cấu thép, Thợ hàn công nghệ cao, Cán bộ khai triển phôi kim loại tấm, Tổ trưởng sản xuất tại các nhà máy cơ khí chế tạo và nhà máy xi măng, nhiệt điện.",
    "imageLeft": "/brochure/ctech_majors/10_che_tao_ck.jpg",
    "imageRight": "/brochure/ctech_official/p13_04.jpg"
  },
  {
    "num": 11,
    "id": "ctech-11-quan-tri-kinh-doanh",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6340404",
    "faculty": "Khoa 6: Kinh tế, Du lịch và truyền thông",
    "name": "Quản trị kinh doanh",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo cử nhân thực hành có năng lực tổ chức bán hàng, quản lý nhân sự, kiểm soát tài chính và điều hành tác nghiệp tại các cơ sở kinh doanh, doanh nghiệp vừa và nhỏ.",
    "highlights": [
      "Mô hình đào tạo gắn liền dự án kinh doanh thực tế: Người học trực tiếp xây dựng kế hoạch kinh doanh mô phỏng, xử lý số liệu bán hàng và giải bài toán tài chính doanh nghiệp.",
      "Kỹ năng giao tiếp và đàm phán thương mại vượt trội: Rèn luyện khả năng thương thuyết hợp đồng, quản lý quan hệ khách hàng và xử lý khủng hoảng tác nghiệp.",
      "Nền tảng khởi nghiệp vững vàng: Trang bị hệ thống kiến thức pháp lý, quản trị nhân lực và dòng tiền giúp người học tự tin thiết lập và điều hành mô hình kinh doanh riêng."
    ],
    "knowledge": [
      "Nền tảng kinh tế: Kinh tế học, Pháp luật kinh tế, Toán kinh tế, Nguyên lý kế toán, Marketing căn bản, Tiếng Anh kinh tế.",
      "Nghiệp vụ vận hành: Quản trị tài chính doanh nghiệp, Quản trị tác nghiệp, Quản trị nhân sự, Quản trị bán hàng, Nghiệp vụ kinh doanh ngoại thương.",
      "Kỹ năng thực chiến: Giao tiếp & Đàm phán kinh doanh, Kỹ thuật soạn thảo văn bản quản lý, Kiến tập quản trị doanh nghiệp, Thực hành dự án kinh doanh."
    ],
    "skills": [
      "Nền tảng kinh tế",
      "Nghiệp vụ vận hành",
      "Kỹ năng thực chiến"
    ],
    "whyChoose": [
      "Mô hình đào tạo gắn liền dự án kinh doanh thực tế: Người học trực tiếp xây dựng kế hoạch kinh doanh mô phỏng, xử lý số liệu bán hàng và giải bài toán tài chính doanh nghiệp.",
      "Kỹ năng giao tiếp và đàm phán thương mại vượt trội: Rèn luyện khả năng thương thuyết hợp đồng, quản lý quan hệ khách hàng và xử lý khủng hoảng tác nghiệp.",
      "Nền tảng khởi nghiệp vững vàng: Trang bị hệ thống kiến thức pháp lý, quản trị nhân lực và dòng tiền giúp người học tự tin thiết lập và điều hành mô hình kinh doanh riêng."
    ],
    "careers": "Chuyên viên phòng kinh doanh, Quản lý cửa hàng/chuỗi bán lẻ, Thư ký ban giám đốc, Chuyên viên phòng nhân sự, Khởi sự kinh doanh tự thân.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.025 giờ; gồm 712 giờ lý thuyết, 1.313 giờ thực hành dự án và thực tập).",
    "durationShort": "3 năm",
    "totalHours": "2.025",
    "practiceHours": "1.313",
    "theoryHours": "712",
    "practicePct": 65,
    "careerNote": "Chuyên viên phòng kinh doanh, Quản lý cửa hàng/chuỗi bán lẻ, Thư ký ban giám đốc, Chuyên viên phòng nhân sự, Khởi sự kinh doanh tự thân.",
    "imageLeft": "/brochure/ctech_majors/11_qtkd.jpg",
    "imageRight": "/brochure/ctech_official/p13_06.jpg"
  },
  {
    "num": 12,
    "id": "ctech-12-marketing",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6340116",
    "faculty": "Khoa 6: Kinh tế, Du lịch và truyền thông",
    "name": "Marketing",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo nhân sự tiếp thị am hiểu hành vi người tiêu dùng, thành thạo công cụ tiếp thị kỹ thuật số (Digital Marketing) và tổ chức các chiến dịch truyền thông đa kênh cho thương hiệu.",
    "highlights": [
      "Chuyên sâu Digital Marketing & Thương mại điện tử: Nắm vững các công cụ chạy quảng cáo trực tuyến, tối ưu hóa công cụ tìm kiếm và vận hành gian hàng trên sàn thương mại điện tử.",
      "Thực chiến qua các chiến dịch truyền thông tích hợp: Sinh viên trực tiếp lên kế hoạch ra mắt sản phẩm, sáng tạo nội dung đa kênh và đo lường hiệu quả bằng các chỉ số tiếp thị.",
      "Tính ứng dụng cao trong mọi lĩnh vực kinh doanh: Kiến thức marketing hiện đại giúp người học dễ dàng thích ứng với mọi ngành nghề từ công nghệ, bán lẻ đến dịch vụ."
    ],
    "knowledge": [
      "Nền tảng tiếp thị: Kinh tế vi mô, Marketing căn bản, Quản trị marketing, Quản trị kênh phân phối, Hành vi khách hàng.",
      "Tiếp thị kỹ thuật số (Digital): Nghiên cứu marketing, Truyền thông marketing tích hợp (IMC), E-Marketing, Thương mại điện tử, Phân tích dữ liệu tiếp thị.",
      "Kỹ năng bổ trợ: Kỹ năng mềm, Tiếng Anh chuyên ngành Marketing, Nghiệp vụ chăm sóc khách hàng."
    ],
    "skills": [
      "Nền tảng tiếp thị",
      "Tiếp thị kỹ thuật số (Digital)",
      "Kỹ năng bổ trợ"
    ],
    "whyChoose": [
      "Chuyên sâu Digital Marketing & Thương mại điện tử: Nắm vững các công cụ chạy quảng cáo trực tuyến, tối ưu hóa công cụ tìm kiếm và vận hành gian hàng trên sàn thương mại điện tử.",
      "Thực chiến qua các chiến dịch truyền thông tích hợp: Sinh viên trực tiếp lên kế hoạch ra mắt sản phẩm, sáng tạo nội dung đa kênh và đo lường hiệu quả bằng các chỉ số tiếp thị.",
      "Tính ứng dụng cao trong mọi lĩnh vực kinh doanh: Kiến thức marketing hiện đại giúp người học dễ dàng thích ứng với mọi ngành nghề từ công nghệ, bán lẻ đến dịch vụ."
    ],
    "careers": "Chuyên viên Digital Marketing, Chuyên viên sáng tạo nội dung (Content Creator), Chuyên viên quản lý nhãn hàng, Nhân viên nghiên cứu thị trường, Chuyên viên chăm sóc khách hàng.",
    "duration": "3 năm chính quy (Tổng thời lượng: 1.995 giờ; gồm 614 giờ lý thuyết, 1.381 giờ thực hành dự án và thực tập).",
    "durationShort": "3 năm",
    "totalHours": "1.995",
    "practiceHours": "1.381",
    "theoryHours": "614",
    "practicePct": 69,
    "careerNote": "Chuyên viên Digital Marketing, Chuyên viên sáng tạo nội dung (Content Creator), Chuyên viên quản lý nhãn hàng, Nhân viên nghiên cứu thị trường, Chuyên viên chăm sóc khách hàng.",
    "imageLeft": "/brochure/ctech_majors/12_marketing.jpg",
    "imageRight": "/brochure/ctech_official/p13_07.jpg"
  },
  {
    "num": 13,
    "id": "ctech-13-logistics",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6340113",
    "faculty": "Khoa 6: Kinh tế, Du lịch và truyền thông",
    "name": "Logistics",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo cử nhân thực hành am hiểu toàn diện quy trình giao nhận vận tải quốc tế: thủ tục hải quan, xử lý chứng từ xuất nhập khẩu, quản trị kho hàng và thu mua toàn cầu.",
    "highlights": [
      "Thành thạo quy trình xử lý chứng từ và thủ tục hải quan: Trực tiếp thao tác trên các bộ chứng từ vận tải quốc tế thực tế và phần mềm khai báo hải quan điện tử.",
      "Tập trung ngoại ngữ chuyên ngành chuỗi cung ứng: Trang bị vốn tiếng Anh logistics chuyên sâu, giúp người học tự tin giao dịch với các hãng tàu, đại lý giao nhận toàn cầu.",
      "Kỹ năng quản trị kho bãi và tối ưu chi phí vận hành: Đào tạo phương pháp tổ chức kho hàng thông minh, quản lý tồn kho và hoạch định lộ trình giao nhận hiệu quả."
    ],
    "knowledge": [
      "Nền tảng chuỗi cung ứng: Logistics căn bản, Chuỗi cung ứng cơ bản, Kinh tế quốc tế, Quản trị học, Kinh tế vi mô.",
      "Nghiệp vụ xuất nhập khẩu & Kho vận: Vận tải và giao nhận hàng hóa XNK, Nghiệp vụ kinh doanh XNK, Thủ tục hải quan, Nghiệp vụ quản lý kho hàng, Thu mua trong logistics, Vận tải đa phương thức.",
      "Kỹ thuật chuyên ngành: Thanh toán quốc tế, Tiếng Anh chuyên ngành Logistics, Hệ thống thông tin logistics, Phân tích và thiết kế hệ thống logistics."
    ],
    "skills": [
      "Nền tảng chuỗi cung ứng",
      "Nghiệp vụ xuất nhập khẩu & Kho vận",
      "Kỹ thuật chuyên ngành"
    ],
    "whyChoose": [
      "Thành thạo quy trình xử lý chứng từ và thủ tục hải quan: Trực tiếp thao tác trên các bộ chứng từ vận tải quốc tế thực tế và phần mềm khai báo hải quan điện tử.",
      "Tập trung ngoại ngữ chuyên ngành chuỗi cung ứng: Trang bị vốn tiếng Anh logistics chuyên sâu, giúp người học tự tin giao dịch với các hãng tàu, đại lý giao nhận toàn cầu.",
      "Kỹ năng quản trị kho bãi và tối ưu chi phí vận hành: Đào tạo phương pháp tổ chức kho hàng thông minh, quản lý tồn kho và hoạch định lộ trình giao nhận hiệu quả."
    ],
    "careers": "Nhân viên chứng từ xuất nhập khẩu (Docs), Nhân viên hiện trường hải quan (Ops), Nhân viên điều độ vận tải & kho bãi, Chuyên viên thu mua (Procurement), Nhân viên kinh doanh cước vận tải (Logistics Sales).",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.010 giờ; gồm 616 giờ lý thuyết, 1.320 giờ thực hành nghiệp vụ và thực tập).",
    "durationShort": "3 năm",
    "totalHours": "2.010",
    "practiceHours": "1.320",
    "theoryHours": "616",
    "practicePct": 66,
    "careerNote": "Nhân viên chứng từ xuất nhập khẩu (Docs), Nhân viên hiện trường hải quan (Ops), Nhân viên điều độ vận tải & kho bãi, Chuyên viên thu mua (Procurement), Nhân viên kinh doanh cước vận tải (Logistics Sales).",
    "imageLeft": "/brochure/ctech_majors/13_logistics.jpg",
    "imageRight": "/brochure/ctech_official/p13_08.jpg"
  },
  {
    "num": 14,
    "id": "ctech-14-quan-h-cong-chung-pr",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6320108",
    "faculty": "Khoa 6: Kinh tế, Du lịch và truyền thông",
    "name": "Quan hệ công chúng",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo chuyên viên truyền thông đối ngoại; có năng lực xây dựng hình ảnh thương hiệu, tổ chức sự kiện chuyên nghiệp, quản trị mạng xã hội và xử lý quan hệ báo chí.",
    "highlights": [
      "Tích hợp kỹ năng MC & Thuyết trình chuyên nghiệp: Rèn luyện phong thái bản lĩnh, khả năng làm chủ sân khấu, phát ngôn trước công chúng và ống kính truyền thông.",
      "Thực chiến điều hành sự kiện thực tế: Sinh viên trực tiếp tham gia lên ý tưởng, lập kế hoạch ngân sách, điều phối nhân sự và vận hành các sự kiện quy mô.",
      "Năng lực xây dựng thương hiệu và quản lý khủng hoảng: Đào tạo cách thiết lập mối quan hệ với báo chí, phát triển kênh mạng xã hội và xử lý các vấn đề truyền thông."
    ],
    "knowledge": [
      "Nền tảng đối ngoại: Kỹ năng giao tiếp, Kỹ năng trình bày trước công chúng, Văn hóa truyền thông, Quản trị thương hiệu, Đạo đức báo chí.",
      "Sản xuất truyền thông đa phương tiện: Kỹ thuật nhiếp ảnh & quay video, Kỹ năng dẫn chương trình (MC), Tin học chuyên ngành Photoshop & InDesign, Tổ chức sản xuất chương trình phát thanh.",
      "Quản trị chiến dịch PR: Tổ chức sự kiện (Event), Digital Marketing, Truyền thông xã hội, Tác phẩm báo mạng điện tử, Thực tập doanh nghiệp."
    ],
    "skills": [
      "Nền tảng đối ngoại",
      "Sản xuất truyền thông đa phương tiện",
      "Quản trị chiến dịch PR"
    ],
    "whyChoose": [
      "Tích hợp kỹ năng MC & Thuyết trình chuyên nghiệp: Rèn luyện phong thái bản lĩnh, khả năng làm chủ sân khấu, phát ngôn trước công chúng và ống kính truyền thông.",
      "Thực chiến điều hành sự kiện thực tế: Sinh viên trực tiếp tham gia lên ý tưởng, lập kế hoạch ngân sách, điều phối nhân sự và vận hành các sự kiện quy mô.",
      "Năng lực xây dựng thương hiệu và quản lý khủng hoảng: Đào tạo cách thiết lập mối quan hệ với báo chí, phát triển kênh mạng xã hội và xử lý các vấn đề truyền thông."
    ],
    "careers": "Chuyên viên Quan hệ công chúng (PR), Chuyên viên tổ chức sự kiện, Người dẫn chương trình (MC), Chuyên viên truyền thông nội bộ, Phóng viên/Biên tập viên truyền thông số.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.500 giờ; gồm 741 giờ lý thuyết, 1.667 giờ thực hành sự kiện và thực tập).",
    "durationShort": "3 năm",
    "totalHours": "2.500",
    "practiceHours": "1.667",
    "theoryHours": "741",
    "practicePct": 67,
    "careerNote": "Chuyên viên Quan hệ công chúng (PR), Chuyên viên tổ chức sự kiện, Người dẫn chương trình (MC), Chuyên viên truyền thông nội bộ, Phóng viên/Biên tập viên truyền thông số.",
    "imageLeft": "/brochure/ctech_majors/14_pr.jpg",
    "imageRight": "/brochure/ctech_official/p13_10.jpg"
  },
  {
    "num": 15,
    "id": "ctech-15-truy-n-thong-da-phuong-ti-n",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6320106",
    "faculty": "Khoa 6: Kinh tế, Du lịch và truyền thông",
    "name": "Truyền thông đa phương tiện",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo nhà sáng tạo nội dung số toàn năng: kết hợp thẩm mỹ hình ảnh với công nghệ để sản xuất các sản phẩm video, âm thanh, kỹ xảo điện ảnh và quản trị truyền thông mạng xã hội.",
    "highlights": [
      "Làm chủ toàn bộ quy trình sản xuất video & phim số: Đào tạo khép kín từ khâu lên ý tưởng, viết kịch bản phân cảnh, kỹ thuật quay hình đến dựng phim và kỹ xảo âm thanh.",
      "Tiếp cận phần mềm 3D và kỹ xảo chuẩn điện ảnh: Sinh viên được tiếp cận các công cụ tiêu chuẩn ngành như Autodesk Maya, ZBrush và phần mềm dựng hậu kỳ chuyên nghiệp.",
      "Phát triển tư duy sáng tạo nội dung số bắt nhịp thị trường: Nắm vững kỹ thuật sản xuất các định dạng video ngắn, TVC quảng cáo và quản trị kênh truyền thông thu hút khán giả."
    ],
    "knowledge": [
      "Mỹ thuật & Đồ họa: Mỹ thuật cơ bản, Photoshop, Thiết kế minh họa Illustrator, Nghệ thuật chữ, Dàn trang InDesign, Thiết kế bao bì.",
      "Quy trình làm phim & Video: Kịch bản và kịch bản phân cảnh, Kỹ thuật nhiếp ảnh, Kỹ thuật quay phim, Xử lý hậu kỳ, Thiết kế dựng phim, Thiết kế kỹ xảo hình ảnh (VFX).",
      "Công nghệ tương tác & 3D: Thiết kế giao diện trải nghiệm người dùng (UI/UX), Thiết kế 3D cơ bản, Thiết kế 3D với Autodesk Maya và ZBrush."
    ],
    "skills": [
      "Mỹ thuật & Đồ họa",
      "Quy trình làm phim & Video",
      "Công nghệ tương tác & 3D"
    ],
    "whyChoose": [
      "Làm chủ toàn bộ quy trình sản xuất video & phim số: Đào tạo khép kín từ khâu lên ý tưởng, viết kịch bản phân cảnh, kỹ thuật quay hình đến dựng phim và kỹ xảo âm thanh.",
      "Tiếp cận phần mềm 3D và kỹ xảo chuẩn điện ảnh: Sinh viên được tiếp cận các công cụ tiêu chuẩn ngành như Autodesk Maya, ZBrush và phần mềm dựng hậu kỳ chuyên nghiệp.",
      "Phát triển tư duy sáng tạo nội dung số bắt nhịp thị trường: Nắm vững kỹ thuật sản xuất các định dạng video ngắn, TVC quảng cáo và quản trị kênh truyền thông thu hút khán giả."
    ],
    "careers": "Biên tập viên dựng phim (Video Editor), Chuyên viên kỹ xảo hình ảnh, Chuyên viên sáng tạo nội dung số (Content Creator), Quản trị mạng xã hội, Đạo diễn hình ảnh/Quay phim.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.330 giờ; gồm 697 giờ lý thuyết, 1.550 giờ thực hành quay dựng và đồ án).",
    "durationShort": "3 năm",
    "totalHours": "2.330",
    "practiceHours": "1.550",
    "theoryHours": "697",
    "practicePct": 67,
    "careerNote": "Biên tập viên dựng phim (Video Editor), Chuyên viên kỹ xảo hình ảnh, Chuyên viên sáng tạo nội dung số (Content Creator), Quản trị mạng xã hội, Đạo diễn hình ảnh/Quay phim.",
    "imageLeft": "/brochure/ctech_majors/15_truyen_thong.jpg",
    "imageRight": "/brochure/ctech_official/p14_02.jpg"
  },
  {
    "num": 16,
    "id": "ctech-16-hu-ng-d-n-du-lich",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6810103",
    "faculty": "Khoa 6: Kinh tế, Du lịch và truyền thông",
    "name": "Hướng dẫn du lịch",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo cử nhân thực hành hướng dẫn du lịch am hiểu văn hóa lịch sử, thành thạo kỹ năng thuyết minh tuyến điểm, điều hành tour và xử lý tình huống chuyên nghiệp cho du khách trong và ngoài nước.",
    "highlights": [
      "Học tập thực địa qua các chuyến đi tour thực tế: Người học được cọ xát trực tiếp trên các tuyến điểm du lịch trọng điểm để rèn luyện kỹ năng thuyết minh trên xe và tại điểm tham quan.",
      "Đáp ứng trọn vẹn điều kiện cấp thẻ Hướng dẫn viên Quốc tế/Nội địa: Tốt nghiệp bằng Cao đẳng chính quy là điều kiện pháp lý để làm thủ tục xin cấp thẻ hành nghề theo quy định nhà nước.",
      "Năng lực quản trị và điều hành tour lữ hành linh hoạt: Không chỉ dừng lại ở vai trò hướng dẫn viên, sinh viên được đào tạo nghiệp vụ thiết kế tour, chăm sóc khách hàng và xử lý khủng hoảng chuyến đi."
    ],
    "knowledge": [
      "Cơ sở văn hóa: Tổng quan du lịch, Tâm lý và kỹ năng giao tiếp trong du lịch, Tiến trình lịch sử Việt Nam, Lịch sử văn minh thế giới, Văn hóa Việt Nam.",
      "Nghiệp vụ lữ hành: Tuyến điểm du lịch Việt Nam, Hệ thống di tích & danh thắng, Nghiệp vụ hướng dẫn & Thực hành tour, Nghiệp vụ lữ hành & Thực hành điều hành tour, Marketing du lịch, Tổ chức sự kiện.",
      "Ngoại ngữ & Nghiệp vụ hỗ trợ: 2 học phần Ngoại ngữ chuyên ngành, Nghiệp vụ lễ tân, Văn hóa ẩm thực."
    ],
    "skills": [
      "Cơ sở văn hóa",
      "Nghiệp vụ lữ hành",
      "Ngoại ngữ & Nghiệp vụ hỗ trợ"
    ],
    "whyChoose": [
      "Học tập thực địa qua các chuyến đi tour thực tế: Người học được cọ xát trực tiếp trên các tuyến điểm du lịch trọng điểm để rèn luyện kỹ năng thuyết minh trên xe và tại điểm tham quan.",
      "Đáp ứng trọn vẹn điều kiện cấp thẻ Hướng dẫn viên Quốc tế/Nội địa: Tốt nghiệp bằng Cao đẳng chính quy là điều kiện pháp lý để làm thủ tục xin cấp thẻ hành nghề theo quy định nhà nước.",
      "Năng lực quản trị và điều hành tour lữ hành linh hoạt: Không chỉ dừng lại ở vai trò hướng dẫn viên, sinh viên được đào tạo nghiệp vụ thiết kế tour, chăm sóc khách hàng và xử lý khủng hoảng chuyến đi."
    ],
    "careers": "Hướng dẫn viên du lịch nội địa & quốc tế, Chuyên viên điều hành tour (Tour Operator), Chuyên viên kinh doanh lữ hành, Trưởng đoàn du lịch nước ngoài (Tour Leader), Quản lý điểm tham quan.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.040 giờ; gồm 722 giờ lý thuyết, 1.245 giờ thực hành đi tour và thực tập lữ hành).",
    "durationShort": "3 năm",
    "totalHours": "2.040",
    "practiceHours": "1.245",
    "theoryHours": "722",
    "practicePct": 61,
    "careerNote": "Hướng dẫn viên du lịch nội địa & quốc tế, Chuyên viên điều hành tour (Tour Operator), Chuyên viên kinh doanh lữ hành, Trưởng đoàn du lịch nước ngoài (Tour Leader), Quản lý điểm tham quan.",
    "imageLeft": "/brochure/ctech_majors/16_du_lich.jpg",
    "imageRight": "/brochure/ctech_official/p14_04.jpg"
  },
  {
    "num": 17,
    "id": "ctech-17-ky-thu-t-ch-bi-n-mon-an",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6810207",
    "faculty": "Khoa 6: Kinh tế, Du lịch và truyền thông",
    "name": "Kỹ thuật chế biến món ăn",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo đầu bếp chuyên nghiệp làm chủ bí quyết chế biến các món ăn Á, Âu, món Việt, kỹ thuật làm bánh, pha chế thức uống và phương pháp quản trị bếp nhà hàng – khách sạn tiêu chuẩn sao.",
    "highlights": [
      "Làm chủ toàn diện kỹ thuật ẩm thực Á – Âu – Bánh – Tiệc: Được rèn luyện tay nghề đa dạng trên nhiều nền ẩm thực khác nhau, đáp ứng tiêu chuẩn khắt khe của khách sạn và nhà hàng cao cấp.",
      "Trang bị tư duy Quản trị chi phí (Food Cost) của Bếp trưởng: Đào tạo cách tính toán giá vốn nguyên liệu, thiết kế thực đơn sinh lời và quản lý quy trình bảo quản thực phẩm tiêu chuẩn.",
      "Môi trường thực hành xưởng bếp chuyên nghiệp: Sinh viên được làm quen với trang thiết bị bếp hiện đại, tiêu chuẩn an toàn vệ sinh thực phẩm quốc tế và phong cách làm việc tập trung cao độ."
    ],
    "knowledge": [
      "Cơ sở ẩm thực: Sinh lý dinh dưỡng, Thương phẩm & An toàn thực phẩm, Văn hóa ẩm thực, Vệ sinh an toàn lao động trong bếp.",
      "Kỹ thuật chế biến món: Kỹ thuật tỉa hoa rau củ, Kỹ thuật chế biến món ăn Việt Nam, Món ăn Á, Món ăn Âu, Bánh Á, Bánh Âu, Món chay, Món ăn đãi tiệc.",
      "Nghiệp vụ & Quản lý: Xây dựng thực đơn, Hạch toán định mức chi phí (Food Cost), Nghiệp vụ Bar & Nhà hàng, Quản trị tác nghiệp và điều hành bếp."
    ],
    "skills": [
      "Cơ sở ẩm thực",
      "Kỹ thuật chế biến món",
      "Nghiệp vụ & Quản lý"
    ],
    "whyChoose": [
      "Làm chủ toàn diện kỹ thuật ẩm thực Á – Âu – Bánh – Tiệc: Được rèn luyện tay nghề đa dạng trên nhiều nền ẩm thực khác nhau, đáp ứng tiêu chuẩn khắt khe của khách sạn và nhà hàng cao cấp.",
      "Trang bị tư duy Quản trị chi phí (Food Cost) của Bếp trưởng: Đào tạo cách tính toán giá vốn nguyên liệu, thiết kế thực đơn sinh lời và quản lý quy trình bảo quản thực phẩm tiêu chuẩn.",
      "Môi trường thực hành xưởng bếp chuyên nghiệp: Sinh viên được làm quen với trang thiết bị bếp hiện đại, tiêu chuẩn an toàn vệ sinh thực phẩm quốc tế và phong cách làm việc tập trung cao độ."
    ],
    "careers": "Đầu bếp chính (Bếp Á, Bếp Âu, Bếp Việt, Bếp Bánh), Bếp trưởng điều hành, Quản trị bộ phận ẩm thực (F&B), Chuyên viên tư vấn thực đơn tiệc, Tự mở cơ sở kinh doanh ăn uống.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.085 giờ; gồm 745 giờ lý thuyết, 1.252 giờ thực hành đứng bếp và thực tập).",
    "durationShort": "3 năm",
    "totalHours": "2.085",
    "practiceHours": "1.252",
    "theoryHours": "745",
    "practicePct": 60,
    "careerNote": "Đầu bếp chính (Bếp Á, Bếp Âu, Bếp Việt, Bếp Bánh), Bếp trưởng điều hành, Quản trị bộ phận ẩm thực (F&B), Chuyên viên tư vấn thực đơn tiệc, Tự mở cơ sở kinh doanh ăn uống.",
    "imageLeft": "/brochure/ctech_majors/17_che_bien_mon.jpg",
    "imageRight": "/brochure/ctech_official/p14_06.jpg"
  },
  {
    "num": 18,
    "id": "ctech-18-di-u-du-ng",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6720301",
    "faculty": "Khoa 7: Chăm sóc sức khỏe",
    "name": "Điều dưỡng",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo Điều dưỡng viên có y đức chuẩn mực, làm chủ các quy trình kỹ thuật chăm sóc sức khỏe toàn diện, phục hồi chức năng và hỗ trợ bác sĩ điều trị người bệnh.",
    "highlights": [
      "Thời lượng thực tập lâm sàng chuyên sâu tại các bệnh viện tuyến đầu: Sinh viên được cọ xát thực tế bên giường bệnh tại đầy đủ các chuyên khoa, thuần thục quy trình chăm sóc bệnh nhân.",
      "Đón đầu cơ hội làm việc quốc tế (Đức, Nhật Bản): Năng lực điều dưỡng được chuẩn hóa theo chuẩn quốc tế, mở ra cơ hội làm việc và định cư tại các quốc gia đang già hóa dân số.",
      "Đào tạo kỹ năng xử trí y khoa và giao tiếp thấu cảm: Sinh viên thành thạo kỹ thuật tiêm truyền, sơ cấp cứu khẩn cấp kết hợp kỹ năng đồng cảm, hỗ trợ tâm lý người bệnh."
    ],
    "knowledge": [
      "Y học cơ sở: Giải phẫu – Sinh lý, Dược lý, Hóa sinh, Vi sinh – Ký sinh trùng, Sinh lý bệnh, Dinh dưỡng – Tiết chế.",
      "Kỹ thuật điều dưỡng: Điều dưỡng cơ sở 1 & 2, Kiểm soát nhiễm khuẩn, Quản lý điều dưỡng.",
      "Chăm sóc chuyên khoa: Chăm sóc người bệnh Nội, Ngoại, Sản, Nhi, Truyền nhiễm, Người cao tuổi, Tâm thần, Y học cổ truyền & Phục hồi chức năng.",
      "8 học phần thực tập lâm sàng tại các bệnh viện lớn."
    ],
    "skills": [
      "Y học cơ sở",
      "Kỹ thuật điều dưỡng",
      "Chăm sóc chuyên khoa",
      "8 học phần thực tập lâm sàng tại…"
    ],
    "whyChoose": [
      "Thời lượng thực tập lâm sàng chuyên sâu tại các bệnh viện tuyến đầu: Sinh viên được cọ xát thực tế bên giường bệnh tại đầy đủ các chuyên khoa, thuần thục quy trình chăm sóc bệnh nhân.",
      "Đón đầu cơ hội làm việc quốc tế (Đức, Nhật Bản): Năng lực điều dưỡng được chuẩn hóa theo chuẩn quốc tế, mở ra cơ hội làm việc và định cư tại các quốc gia đang già hóa dân số.",
      "Đào tạo kỹ năng xử trí y khoa và giao tiếp thấu cảm: Sinh viên thành thạo kỹ thuật tiêm truyền, sơ cấp cứu khẩn cấp kết hợp kỹ năng đồng cảm, hỗ trợ tâm lý người bệnh."
    ],
    "careers": "Điều dưỡng viên tại các bệnh viện công lập và tư nhân, phòng khám đa khoa, trung tâm y tế dự phòng, viện dưỡng lão, phòng y tế học đường và doanh nghiệp.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.538 giờ; gồm 929 giờ lý thuyết, 1.523 giờ thực hành lâm sàng và thực tập).",
    "durationShort": "3 năm",
    "totalHours": "2.538",
    "practiceHours": "1.523",
    "theoryHours": "929",
    "practicePct": 60,
    "careerNote": "Điều dưỡng viên tại các bệnh viện công lập và tư nhân, phòng khám đa khoa, trung tâm y tế dự phòng, viện dưỡng lão, phòng y tế học đường và doanh nghiệp.",
    "imageLeft": "/brochure/ctech_majors/18_dieu_duong.jpg",
    "imageRight": "/brochure/ctech_official/p15_01.jpg"
  },
  {
    "num": 19,
    "id": "ctech-19-y-si-da-khoa",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6720101",
    "faculty": "Khoa 7: Chăm sóc sức khỏe",
    "name": "Y sỹ đa khoa",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo người hành nghề y tế có năng lực thăm khám, chẩn đoán, điều trị các bệnh thông thường và xử trí cấp cứu ban đầu ở tuyến y tế cơ sở; kết hợp y học hiện đại và y học cổ truyền.",
    "highlights": [
      "Kết hợp hài hòa tinh hoa Tây Y và Y học cổ truyền: Sinh viên nắm vững chẩn đoán điều trị bằng y học hiện đại song song với các phương pháp châm cứu, xoa bóp bấm huyệt và phục hồi chức năng.",
      "Rèn luyện kỹ năng thăm khám thực tế tại các khoa lâm sàng: Trực tiếp tham gia tiếp đón bệnh nhân, chẩn đoán phân biệt, lập kế hoạch điều trị và sơ cấp cứu ban đầu.",
      "Lực lượng trụ cột của mạng lưới y tế cơ sở: Chương trình đào tạo sát với nhu cầu thực tế của trạm y tế, trung tâm y tế huyện và phòng khám tư nhân, đảm bảo cơ hội việc làm rộng mở."
    ],
    "knowledge": [
      "Y học cơ sở: Giải phẫu – Sinh lý, Dược lý, Vi sinh – Ký sinh trùng, Sinh lý bệnh – Miễn dịch, Chẩn đoán hình ảnh, Điều dưỡng cơ sở & Cấp cứu ban đầu.",
      "Bệnh học & Điều trị: Bệnh học Nội khoa, Bệnh học Ngoại khoa, Sức khỏe trẻ em, Sức khỏe sinh sản, Dịch tễ học & Bệnh truyền nhiễm, Y học gia đình, Bệnh chuyên khoa (Mắt, Tai Mũi Họng, Răng Hàm Mặt, Da liễu).",
      "Y học cổ truyền & Lâm sàng: Y học cổ truyền & Phục hồi chức năng, chuỗi các đợt thực tập lâm sàng bệnh viện."
    ],
    "skills": [
      "Y học cơ sở",
      "Bệnh học & Điều trị",
      "Y học cổ truyền & Lâm sàng"
    ],
    "whyChoose": [
      "Kết hợp hài hòa tinh hoa Tây Y và Y học cổ truyền: Sinh viên nắm vững chẩn đoán điều trị bằng y học hiện đại song song với các phương pháp châm cứu, xoa bóp bấm huyệt và phục hồi chức năng.",
      "Rèn luyện kỹ năng thăm khám thực tế tại các khoa lâm sàng: Trực tiếp tham gia tiếp đón bệnh nhân, chẩn đoán phân biệt, lập kế hoạch điều trị và sơ cấp cứu ban đầu.",
      "Lực lượng trụ cột của mạng lưới y tế cơ sở: Chương trình đào tạo sát với nhu cầu thực tế của trạm y tế, trung tâm y tế huyện và phòng khám tư nhân, đảm bảo cơ hội việc làm rộng mở."
    ],
    "careers": "Y sĩ thăm khám và điều trị tại Trạm y tế xã/phường, Trung tâm y tế huyện, Phòng khám đa khoa tư nhân, Cán bộ y tế cơ quan/trường học/doanh nghiệp.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.760 giờ; gồm 835 giờ lý thuyết, 1.846 giờ thực hành lâm sàng và thực tập).",
    "durationShort": "3 năm",
    "totalHours": "2.760",
    "practiceHours": "1.846",
    "theoryHours": "835",
    "practicePct": 67,
    "careerNote": "Y sĩ thăm khám và điều trị tại Trạm y tế xã/phường, Trung tâm y tế huyện, Phòng khám đa khoa tư nhân, Cán bộ y tế cơ quan/trường học/doanh nghiệp.",
    "imageLeft": "/brochure/ctech_majors/19_y_si.jpg",
    "imageRight": "/brochure/ctech_official/p16_01.jpg"
  },
  {
    "num": 20,
    "id": "ctech-20-cham-soc-s-c-dep",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6810404",
    "faculty": "Khoa 7: Chăm sóc sức khỏe",
    "name": "Chăm sóc sắc đẹp",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo chuyên gia chăm sóc sắc đẹp và trị liệu thẩm mỹ: chăm sóc da mặt, da toàn thân, massage bấm huyệt, nghệ thuật trang điểm, vẽ móng, nối mi và kỹ năng vận hành Spa chuyên nghiệp.",
    "highlights": [
      "Đào tạo trọn gói mọi dịch vụ làm đẹp thịnh hành: Thành thạo từ kỹ thuật chăm sóc điều trị da, massage bấm huyệt dưỡng sinh, trang điểm, nail đến công nghệ phun xăm thẩm mỹ.",
      "Ứng dụng máy móc công nghệ thẩm mỹ hiện đại: Sinh viên được thực hành trực tiếp trên các thiết bị soi da, máy chăm sóc da công nghệ cao và các dòng mỹ phẩm chuyên sâu an toàn.",
      "Tư duy quản trị và thiết lập cơ sở Spa riêng: Hướng dẫn kỹ năng lập dự toán tài chính, bài trí không gian, tuyển dụng và quản lý khách hàng để người học tự tin làm chủ cơ sở làm đẹp."
    ],
    "knowledge": [
      "Khoa học thẩm mỹ: Vệ sinh phòng bệnh, Hóa mỹ phẩm, Vệ sinh an toàn lao động, Khoa học cơ thể người, Dinh dưỡng & vận động.",
      "Kỹ thuật dịch vụ Spa: Kỹ thuật massage y học cổ truyền, Kỹ thuật chăm sóc da cơ bản & chuyên sâu, Chăm sóc da toàn thân, Kỹ thuật trang điểm, Kỹ thuật chăm sóc móng, Kỹ thuật nối mi.",
      "Chuyên sâu & Quản trị: Kỹ thuật phun xăm thẩm mỹ, Thiết lập – vận hành và quản trị cơ sở chăm sóc sắc đẹp."
    ],
    "skills": [
      "Khoa học thẩm mỹ",
      "Kỹ thuật dịch vụ Spa",
      "Chuyên sâu & Quản trị"
    ],
    "whyChoose": [
      "Đào tạo trọn gói mọi dịch vụ làm đẹp thịnh hành: Thành thạo từ kỹ thuật chăm sóc điều trị da, massage bấm huyệt dưỡng sinh, trang điểm, nail đến công nghệ phun xăm thẩm mỹ.",
      "Ứng dụng máy móc công nghệ thẩm mỹ hiện đại: Sinh viên được thực hành trực tiếp trên các thiết bị soi da, máy chăm sóc da công nghệ cao và các dòng mỹ phẩm chuyên sâu an toàn.",
      "Tư duy quản trị và thiết lập cơ sở Spa riêng: Hướng dẫn kỹ năng lập dự toán tài chính, bài trí không gian, tuyển dụng và quản lý khách hàng để người học tự tin làm chủ cơ sở làm đẹp."
    ],
    "careers": "Kỹ thuật viên chăm sóc da & điều trị da thẩm mỹ, Chuyên viên trang điểm (Makeup Artist), Kỹ thuật viên phun xăm thẩm mỹ, Quản lý viện thẩm mỹ/Spa, Tự mở cơ sở làm đẹp.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.470 giờ; gồm 586 giờ lý thuyết, 1.798 giờ thực hành tay nghề và thực tập).",
    "durationShort": "3 năm",
    "totalHours": "2.470",
    "practiceHours": "1.798",
    "theoryHours": "586",
    "practicePct": 73,
    "careerNote": "Kỹ thuật viên chăm sóc da & điều trị da thẩm mỹ, Chuyên viên trang điểm (Makeup Artist), Kỹ thuật viên phun xăm thẩm mỹ, Quản lý viện thẩm mỹ/Spa, Tự mở cơ sở làm đẹp.",
    "imageLeft": "/brochure/ctech_majors/20_sac_dep.jpg",
    "imageRight": "/brochure/ctech_official/p16_03.jpg"
  },
  {
    "num": 21,
    "id": "ctech-21-cnkt-hoa-hoc-dinh-hu-ng-hoa-sinh-y-hoc",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6510401",
    "faculty": "Khoa 7: Chăm sóc sức khỏe",
    "name": "Công nghệ kỹ thuật hóa học",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo kỹ thuật viên phân tích và kiểm nghiệm; làm chủ các kỹ thuật xét nghiệm hóa sinh, huyết học, vi sinh phục vụ chẩn đoán y khoa, kiểm định dược phẩm, mỹ phẩm và an toàn thực phẩm.",
    "highlights": [
      "Cọ xát thực tế qua 6 đợt thực tập chuyên sâu tại bệnh viện: Sinh viên được trực tiếp vận hành các dàn máy xét nghiệm sinh hóa, miễn dịch và máy đếm tế bào máu tự động.",
      "Tích hợp ứng dụng dữ liệu và Trí tuệ nhân tạo (AI): Đón đầu xu thế phân tích y sinh với học phần nhập môn khoa học dữ liệu và AI trong hỗ trợ chẩn đoán xét nghiệm.",
      "Lĩnh vực nghề nghiệp đa dạng, không lo bão hòa: Tốt nghiệp có thể làm việc tại các phòng xét nghiệm y khoa, nhà máy sản xuất dược phẩm, mỹ phẩm hoặc trung tâm kiểm nghiệm thực phẩm."
    ],
    "knowledge": [
      "Cơ sở y sinh & Hóa học: Sinh học đại cương, Giải phẫu – Sinh lý, Sinh lý bệnh – Miễn dịch, Hóa hữu cơ, Hóa phân tích, Bệnh học cơ sở.",
      "Kỹ thuật phân tích & Xét nghiệm: Hóa sinh 1 & 2, Vi sinh, Ký sinh trùng, Huyết học, Phân tích hóa sinh cơ bản & miễn dịch, Phân tích sinh hóa lâm sàng.",
      "Kiểm định & Bệnh viện: 6 đợt thực tập bệnh viện (Hóa sinh, Vi ký sinh, Huyết học), Đảm bảo chất lượng xét nghiệm, Kiểm soát nhiễm khuẩn, Nhập môn khoa học dữ liệu và trí tuệ nhân tạo."
    ],
    "skills": [
      "Cơ sở y sinh & Hóa học",
      "Kỹ thuật phân tích & Xét nghiệm",
      "Kiểm định & Bệnh viện"
    ],
    "whyChoose": [
      "Cọ xát thực tế qua 6 đợt thực tập chuyên sâu tại bệnh viện: Sinh viên được trực tiếp vận hành các dàn máy xét nghiệm sinh hóa, miễn dịch và máy đếm tế bào máu tự động.",
      "Tích hợp ứng dụng dữ liệu và Trí tuệ nhân tạo (AI): Đón đầu xu thế phân tích y sinh với học phần nhập môn khoa học dữ liệu và AI trong hỗ trợ chẩn đoán xét nghiệm.",
      "Lĩnh vực nghề nghiệp đa dạng, không lo bão hòa: Tốt nghiệp có thể làm việc tại các phòng xét nghiệm y khoa, nhà máy sản xuất dược phẩm, mỹ phẩm hoặc trung tâm kiểm nghiệm thực phẩm."
    ],
    "careers": "Kỹ thuật viên phòng xét nghiệm y khoa, Kiểm nghiệm viên chất lượng (QC/QA) tại các nhà máy dược/mỹ phẩm/thực phẩm, Chuyên viên quản lý thiết bị và hóa chất xét nghiệm.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.586 giờ; gồm 872 giờ lý thuyết, 1.614 giờ thực hành thí nghiệm và thực tập bệnh viện).",
    "durationShort": "3 năm",
    "totalHours": "2.586",
    "practiceHours": "1.614",
    "theoryHours": "872",
    "practicePct": 62,
    "careerNote": "Kỹ thuật viên phòng xét nghiệm y khoa, Kiểm nghiệm viên chất lượng (QC/QA) tại các nhà máy dược/mỹ phẩm/thực phẩm, Chuyên viên quản lý thiết bị và hóa chất xét nghiệm.",
    "imageLeft": "/brochure/ctech_majors/21_hoa_hoc.jpg",
    "imageRight": "/brochure/ctech_official/p17_02.jpg"
  },
  {
    "num": 22,
    "id": "ctech-22-ti-ng-anh",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6220206",
    "faculty": "Khoa 4: Ngoại ngữ",
    "name": "Tiếng Anh",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo cử nhân thực hành tiếng Anh có năng lực giao tiếp đạt chuẩn quốc tế, thành thạo biên dịch văn bản và kỹ năng hành chính văn phòng trong môi trường thương mại đa quốc gia.",
    "highlights": [
      "Định hướng Tiếng Anh Thương mại thực chiến: Tập trung chuyên sâu vào kỹ năng soạn thảo hợp đồng mua bán, viết email thương mại quốc tế và đàm phán hợp đồng kinh tế.",
      "Tích hợp nghiệp vụ văn phòng và quản trị hành chính: Người học được rèn luyện tác phong công sở, kỹ năng tổ chức cuộc họp và thuyết trình dự án bằng tiếng Anh chuyên nghiệp.",
      "Năng lực biên dịch tài liệu chuẩn xác: Đào tạo phương pháp chuyển ngữ chính xác các văn bản kinh tế, du lịch và giao tiếp liên văn hóa."
    ],
    "knowledge": [
      "Năng lực ngôn ngữ: 4 kỹ năng Nghe – Nói – Đọc – Viết 2 cấp độ, Ngữ âm – Âm vị, Ngữ pháp tiếng Anh, Dẫn luận ngôn ngữ, Giao thoa văn hóa.",
      "Tiếng Anh ứng dụng: Tiếng Anh thương mại, Tiếng Anh du lịch – khách sạn, Tiếng Anh nâng cao, Dịch cơ bản.",
      "Kỹ năng nghề nghiệp: Nghiệp vụ hành chính văn phòng, Kỹ năng thuyết trình tiếng Anh, Kỹ năng viết báo cáo kinh doanh."
    ],
    "skills": [
      "Năng lực ngôn ngữ",
      "Tiếng Anh ứng dụng",
      "Kỹ năng nghề nghiệp"
    ],
    "whyChoose": [
      "Định hướng Tiếng Anh Thương mại thực chiến: Tập trung chuyên sâu vào kỹ năng soạn thảo hợp đồng mua bán, viết email thương mại quốc tế và đàm phán hợp đồng kinh tế.",
      "Tích hợp nghiệp vụ văn phòng và quản trị hành chính: Người học được rèn luyện tác phong công sở, kỹ năng tổ chức cuộc họp và thuyết trình dự án bằng tiếng Anh chuyên nghiệp.",
      "Năng lực biên dịch tài liệu chuẩn xác: Đào tạo phương pháp chuyển ngữ chính xác các văn bản kinh tế, du lịch và giao tiếp liên văn hóa."
    ],
    "careers": "Nhân viên hành chính – đối ngoại tại các công ty nước ngoài, Chuyên viên học vụ tại các tổ chức giáo dục quốc tế, Nhân viên biên dịch tài liệu, Lễ tân khách sạn quốc tế.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.355 giờ; gồm 733 giờ lý thuyết, 1.506 giờ thực hành và thực tập).",
    "durationShort": "3 năm",
    "totalHours": "2.355",
    "practiceHours": "1.506",
    "theoryHours": "733",
    "practicePct": 64,
    "careerNote": "Nhân viên hành chính – đối ngoại tại các công ty nước ngoài, Chuyên viên học vụ tại các tổ chức giáo dục quốc tế, Nhân viên biên dịch tài liệu, Lễ tân khách sạn quốc tế.",
    "imageLeft": "/brochure/ctech_majors/22_tieng_anh.jpg",
    "imageRight": "/brochure/ctech_official/p19_02.jpg"
  },
  {
    "num": 23,
    "id": "ctech-23-ti-ng-trung-qu-c",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6220209",
    "faculty": "Khoa 4: Ngoại ngữ",
    "name": "Tiếng Trung Quốc",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo nhân sự thành thạo 4 kỹ năng tiếng Trung Quốc, am hiểu giao tiếp thương mại, dịch thuật văn bản kinh tế và văn hóa doanh nghiệp Trung Quốc, Đài Loan.",
    "highlights": [
      "Chuẩn đầu ra Bậc 4/6 (tương đương HSK 4/5): Đảm bảo năng lực giao tiếp lưu loát và kỹ năng biên dịch các tài liệu, hợp đồng kinh doanh thông dụng.",
      "Đón đầu làn sóng đầu tư khổng lồ từ doanh nghiệp FDI: Các doanh nghiệp sản xuất Trung Quốc và Đài Loan tại Việt Nam liên tục tuyển dụng nhân sự biết tiếng Trung với chế độ đãi ngộ cao.",
      "Chuyên sâu kỹ năng văn phòng và đàm phán thương mại: Người học được trang bị kỹ năng soạn thảo thư tín xuất nhập khẩu, xử lý chứng từ và quy tắc ứng xử trên bàn đàm phán."
    ],
    "knowledge": [
      "4 kỹ năng nền tảng: Nghe, Nói, Đọc hiểu, Viết chữ Hán từ cơ bản đến trung cao cấp.",
      "Tiếng Trung thương mại: Soạn thảo văn bản và hợp đồng thương mại, Thư tín thương mại quốc tế, Nghiệp vụ văn phòng.",
      "Kỹ năng đối ngoại: Biên phiên dịch cơ bản, Giao tiếp đàm phán kinh doanh và lễ tân đối ngoại."
    ],
    "skills": [
      "4 kỹ năng nền tảng",
      "Tiếng Trung thương mại",
      "Kỹ năng đối ngoại"
    ],
    "whyChoose": [
      "Chuẩn đầu ra Bậc 4/6 (tương đương HSK 4/5): Đảm bảo năng lực giao tiếp lưu loát và kỹ năng biên dịch các tài liệu, hợp đồng kinh doanh thông dụng.",
      "Đón đầu làn sóng đầu tư khổng lồ từ doanh nghiệp FDI: Các doanh nghiệp sản xuất Trung Quốc và Đài Loan tại Việt Nam liên tục tuyển dụng nhân sự biết tiếng Trung với chế độ đãi ngộ cao.",
      "Chuyên sâu kỹ năng văn phòng và đàm phán thương mại: Người học được trang bị kỹ năng soạn thảo thư tín xuất nhập khẩu, xử lý chứng từ và quy tắc ứng xử trên bàn đàm phán."
    ],
    "careers": "Trợ lý giám đốc, Nhân viên nhân sự/thu mua/kinh doanh tại các công ty Trung Quốc và Đài Loan, Biên phiên dịch viên, Chuyên viên chứng từ xuất nhập khẩu.",
    "duration": "3 năm chính quy theo chuẩn khung đào tạo quốc gia.",
    "durationShort": "3 năm",
    "totalHours": "",
    "practiceHours": "",
    "theoryHours": "",
    "practicePct": 70,
    "careerNote": "Trợ lý giám đốc, Nhân viên nhân sự/thu mua/kinh doanh tại các công ty Trung Quốc và Đài Loan, Biên phiên dịch viên, Chuyên viên chứng từ xuất nhập khẩu.",
    "imageLeft": "/brochure/ctech_majors/23_tieng_trung.jpg",
    "imageRight": "/brochure/ctech_official/p20_02.jpg"
  },
  {
    "num": 24,
    "id": "ctech-24-ti-ng-han-qu-c",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6220211",
    "faculty": "Khoa 4: Ngoại ngữ",
    "name": "Tiếng Hàn Quốc",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo cử nhân thực hành tiếng Hàn Quốc đạt năng lực tương đương chuẩn TOPIK 4; làm chủ kỹ năng biên phiên dịch, nghiệp vụ quản trị văn phòng và văn hóa doanh nghiệp Hàn Quốc.",
    "highlights": [
      "Cam kết chuẩn đầu ra tương đương TOPIK 4: Đủ năng lực phiên dịch trực tiếp và giao tiếp lưu loát các chủ đề kinh tế, kỹ thuật, đời sống trong môi trường doanh nghiệp Hàn.",
      "Cơ chế miễn giảm học phần theo chứng chỉ quốc tế: Sinh viên đã có chứng chỉ TOPIK được công nhận điểm và miễn học các học phần năng lực tương đương, rút ngắn thời gian tập trung chuyên ngành.",
      "Am hiểu sâu sắc văn hóa doanh nghiệp Hàn Quốc: Được đào tạo tác phong làm việc kỷ luật, phong cách giao tiếp và kỹ năng quản trị văn phòng chuẩn Hàn."
    ],
    "knowledge": [
      "Kỹ năng tiếng Hàn: 5 cấp độ Ngữ pháp, Nghe – Nói, Đọc hiểu, Viết từ sơ cấp đến nâng cao.",
      "Tiếng Hàn ứng dụng: Tiếng Hàn thương mại, Tiếng Hàn soạn thảo văn bản, Tiếng Hàn quản trị văn phòng.",
      "Biên phiên dịch: Biên phiên dịch cơ bản & nâng cao, Thực hành năng lực tiếng Hàn và Thực tập tốt nghiệp tại doanh nghiệp Hàn Quốc."
    ],
    "skills": [
      "Kỹ năng tiếng Hàn",
      "Tiếng Hàn ứng dụng",
      "Biên phiên dịch"
    ],
    "whyChoose": [
      "Cam kết chuẩn đầu ra tương đương TOPIK 4: Đủ năng lực phiên dịch trực tiếp và giao tiếp lưu loát các chủ đề kinh tế, kỹ thuật, đời sống trong môi trường doanh nghiệp Hàn.",
      "Cơ chế miễn giảm học phần theo chứng chỉ quốc tế: Sinh viên đã có chứng chỉ TOPIK được công nhận điểm và miễn học các học phần năng lực tương đương, rút ngắn thời gian tập trung chuyên ngành.",
      "Am hiểu sâu sắc văn hóa doanh nghiệp Hàn Quốc: Được đào tạo tác phong làm việc kỷ luật, phong cách giao tiếp và kỹ năng quản trị văn phòng chuẩn Hàn."
    ],
    "careers": "Trợ lý tiếng Hàn, Chuyên viên hành chính – nhân sự – thu mua tại các tập đoàn Hàn Quốc (Samsung, LG, Hyundai...), Phiên dịch viên, Giáo viên tiếng Hàn.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.510 giờ; gồm 755 giờ lý thuyết, 1.755 giờ thực hành và thực tập).",
    "durationShort": "3 năm",
    "totalHours": "2.510",
    "practiceHours": "1.755",
    "theoryHours": "755",
    "practicePct": 70,
    "careerNote": "Trợ lý tiếng Hàn, Chuyên viên hành chính – nhân sự – thu mua tại các tập đoàn Hàn Quốc (Samsung, LG, Hyundai...), Phiên dịch viên, Giáo viên tiếng Hàn.",
    "imageLeft": "/brochure/ctech_majors/24_tieng_han.jpg",
    "imageRight": "/brochure/ctech_official/p21_01.jpg"
  },
  {
    "num": 25,
    "id": "ctech-25-phien-dich-ti-ng-d-c-kinh-t-thuong-mai",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6220205",
    "faculty": "Khoa 4: Ngoại ngữ",
    "name": "Phiên dịch Tiếng Đức Kinh tế, Thương mại",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo chuyên gia tiếng Đức ứng dụng; thành thạo dịch thuật tài liệu kinh tế, giao tiếp thương mại và tác phong làm việc chuẩn mực theo môi trường doanh nghiệp Đức.",
    "highlights": [
      "Chuẩn năng lực B2 Châu Âu (Bậc 4/6): Đạt chuẩn ngôn ngữ quốc tế để tự tin làm việc tại các tập đoàn đa quốc gia hoặc học tập chuyển tiếp tại châu Âu.",
      "Bệ phóng hoàn hảo để sang CHLB Đức làm việc: Nội dung chương trình bám sát ngôn ngữ kinh tế và đời sống, giúp người học dễ dàng hoàn thiện hồ sơ du học nghề hoặc làm việc tại Đức.",
      "Kỹ năng phiên dịch và xử lý văn bản thương mại chuyên sâu: Đào tạo kỹ thuật dịch đuổi, dịch hội thảo và chuyển ngữ các hợp đồng ngoại thương chính xác."
    ],
    "knowledge": [
      "Tiếng Đức nền tảng: Ngữ âm thực hành, Ngữ pháp tiếng Đức 1 đến 4, Kỹ năng tổng hợp và Nghe – Nói – Đọc – Viết.",
      "Kinh tế & Thương mại: Tiếng Đức thương mại 1 & 2, Tiếng Đức nơi làm việc 1 & 2.",
      "Biên phiên dịch: Phiên dịch tiếng Đức 1 & 2, Biên dịch tiếng Đức 1 & 2, Thực tập tốt nghiệp 410 giờ."
    ],
    "skills": [
      "Tiếng Đức nền tảng",
      "Kinh tế & Thương mại",
      "Biên phiên dịch"
    ],
    "whyChoose": [
      "Chuẩn năng lực B2 Châu Âu (Bậc 4/6): Đạt chuẩn ngôn ngữ quốc tế để tự tin làm việc tại các tập đoàn đa quốc gia hoặc học tập chuyển tiếp tại châu Âu.",
      "Bệ phóng hoàn hảo để sang CHLB Đức làm việc: Nội dung chương trình bám sát ngôn ngữ kinh tế và đời sống, giúp người học dễ dàng hoàn thiện hồ sơ du học nghề hoặc làm việc tại Đức.",
      "Kỹ năng phiên dịch và xử lý văn bản thương mại chuyên sâu: Đào tạo kỹ thuật dịch đuổi, dịch hội thảo và chuyển ngữ các hợp đồng ngoại thương chính xác."
    ],
    "careers": "Phiên dịch viên kinh tế – thương mại, Trợ lý tiếng Đức cho ban giám đốc, Nhân viên điều phối dự án liên kết Đức – Việt, Chuyên viên tư vấn du học.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.657 giờ; gồm 800 giờ lý thuyết, 1.857 giờ thực hành và thực tập).",
    "durationShort": "3 năm",
    "totalHours": "2.657",
    "practiceHours": "1.857",
    "theoryHours": "800",
    "practicePct": 70,
    "careerNote": "Phiên dịch viên kinh tế – thương mại, Trợ lý tiếng Đức cho ban giám đốc, Nhân viên điều phối dự án liên kết Đức – Việt, Chuyên viên tư vấn du học.",
    "imageLeft": "/brochure/ctech_majors/25_phien_dich_duc.jpg",
    "imageRight": "/brochure/ctech_official/p23_02.jpg"
  },
  {
    "num": 26,
    "id": "ctech-26-ti-ng-nh-t",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6220212",
    "faculty": "Khoa 5: Ngôn ngữ - Văn hóa Nhật Bản và Phát triển quốc tế",
    "name": "Tiếng Nhật",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo cử nhân thực hành tiếng Nhật đạt chuẩn quốc tế JLPT N3; thành thạo giao tiếp, văn hóa ứng xử Omotenashi và tác phong làm việc chuyên nghiệp tại các công ty Nhật Bản.",
    "highlights": [
      "Chuẩn đầu ra tương đương chứng chỉ quốc tế JLPT N3: Đủ năng lực vượt qua các vòng phỏng vấn tuyển dụng trực tiếp và xử lý công việc bằng tiếng Nhật.",
      "Cơ hội thực tập hưởng lương tại Nhật Bản (Internship): Sinh viên được tham gia chương trình thực tập tại các doanh nghiệp đối tác ở Nhật Bản và thuận lợi chuyển đổi visa làm việc sau khi tốt nghiệp.",
      "Rèn luyện tác phong kỷ luật và văn hóa ứng xử Omotenashi: Đào tạo cách chào hỏi, lễ nghi công sở và tinh thần phục vụ tận tâm theo chuẩn mực Nhật Bản."
    ],
    "knowledge": [
      "Ngôn ngữ 4 cấp độ: Ngữ pháp 1–4, Nghe – Nói 1–4, Đọc hiểu, Viết văn bản, Ngữ pháp trung cấp.",
      "Tiếng Nhật doanh nghiệp: Văn hóa doanh nghiệp Nhật Bản, Tiếng Nhật du lịch, Tiếng Nhật soạn thảo văn bản hành chính.",
      "Luyện thi & Thực tập: 2 học phần rèn luyện Năng lực tiếng Nhật theo đề thi JLPT và Thực tập tốt nghiệp 420 giờ."
    ],
    "skills": [
      "Ngôn ngữ 4 cấp độ",
      "Tiếng Nhật doanh nghiệp",
      "Luyện thi & Thực tập"
    ],
    "whyChoose": [
      "Chuẩn đầu ra tương đương chứng chỉ quốc tế JLPT N3: Đủ năng lực vượt qua các vòng phỏng vấn tuyển dụng trực tiếp và xử lý công việc bằng tiếng Nhật.",
      "Cơ hội thực tập hưởng lương tại Nhật Bản (Internship): Sinh viên được tham gia chương trình thực tập tại các doanh nghiệp đối tác ở Nhật Bản và thuận lợi chuyển đổi visa làm việc sau khi tốt nghiệp.",
      "Rèn luyện tác phong kỷ luật và văn hóa ứng xử Omotenashi: Đào tạo cách chào hỏi, lễ nghi công sở và tinh thần phục vụ tận tâm theo chuẩn mực Nhật Bản."
    ],
    "careers": "Trợ lý tiếng Nhật, Nhân viên hành chính – nhân sự tại các công ty Nhật Bản, Biên phiên dịch viên, Giao dịch viên khách hàng, Giáo viên tiếng Nhật.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.720 giờ; gồm 742 giờ lý thuyết, 1.833 giờ thực hành giao tiếp và thực tập).",
    "durationShort": "3 năm",
    "totalHours": "2.720",
    "practiceHours": "1.833",
    "theoryHours": "742",
    "practicePct": 67,
    "careerNote": "Trợ lý tiếng Nhật, Nhân viên hành chính – nhân sự tại các công ty Nhật Bản, Biên phiên dịch viên, Giao dịch viên khách hàng, Giáo viên tiếng Nhật.",
    "imageLeft": "/brochure/ctech_majors/26_tieng_nhat.jpg",
    "imageRight": "/brochure/ctech_official/p23_03.jpg"
  },
  {
    "num": 27,
    "id": "ctech-27-nong-nghi-p-cong-ngh-cao",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6620131",
    "faculty": "Khoa 6: Kinh tế, Du lịch và truyền thông",
    "name": "Nông nghiệp Công nghệ cao",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo kỹ thuật viên nông nghiệp thông minh: ứng dụng nuôi cấy mô tế bào, vận hành nhà màng, hệ thống tưới tự động và quản lý chất lượng nông sản an toàn theo chuẩn VietGAP.",
    "highlights": [
      "Làm chủ kỹ thuật nuôi cấy mô và thủy canh hồi lưu: Tự tay nhân giống cây trồng sạch bệnh trong phòng thí nghiệm và điều hành các mô hình thủy canh hiện đại.",
      "Vận hành hệ thống nông nghiệp thông minh tự động: Điều khiển nhiệt độ, độ ẩm, dinh dưỡng trong nhà màng, nhà lưới thông qua hệ thống cảm biến chính xác.",
      "Quản lý chất lượng nông sản theo chuẩn VietGAP/GlobalGAP: Nắm vững quy trình canh tác sạch, kiểm soát dịch hại sinh học và bảo quản nông sản sau thu hoạch đạt chuẩn xuất khẩu."
    ],
    "knowledge": [
      "Cơ sở sinh học: Giá thể & Dinh dưỡng cây trồng, Sinh lý cây trồng, Côn trùng & bệnh học, Nông nghiệp hữu cơ, Nông nghiệp tốt & an toàn.",
      "Kỹ thuật canh tác cao cấp: Sản xuất giống bằng nuôi cấy mô, Hệ thống tưới tiêu tự động, Sản xuất rau công nghệ cao, Trồng rau thủy canh, Nông nghiệp chính xác.",
      "Quản trị trang trại: Quản lý dịch hại nhà kính, Bảo quản chế biến nông sản sau thu hoạch, Khởi tạo doanh nghiệp nông nghiệp."
    ],
    "skills": [
      "Cơ sở sinh học",
      "Kỹ thuật canh tác cao cấp",
      "Quản trị trang trại"
    ],
    "whyChoose": [
      "Làm chủ kỹ thuật nuôi cấy mô và thủy canh hồi lưu: Tự tay nhân giống cây trồng sạch bệnh trong phòng thí nghiệm và điều hành các mô hình thủy canh hiện đại.",
      "Vận hành hệ thống nông nghiệp thông minh tự động: Điều khiển nhiệt độ, độ ẩm, dinh dưỡng trong nhà màng, nhà lưới thông qua hệ thống cảm biến chính xác.",
      "Quản lý chất lượng nông sản theo chuẩn VietGAP/GlobalGAP: Nắm vững quy trình canh tác sạch, kiểm soát dịch hại sinh học và bảo quản nông sản sau thu hoạch đạt chuẩn xuất khẩu."
    ],
    "careers": "Cán bộ kỹ thuật phòng nuôi cấy mô, Quản lý kỹ thuật trang trại thông minh, Cán bộ chuyển giao kỹ thuật nông nghiệp, Chuyên viên quản lý chất lượng nông sản.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.205 giờ; gồm 669 giờ lý thuyết, 1.420 giờ thực hành phòng lab và trang trại).",
    "durationShort": "3 năm",
    "totalHours": "2.205",
    "practiceHours": "1.420",
    "theoryHours": "669",
    "practicePct": 64,
    "careerNote": "Cán bộ kỹ thuật phòng nuôi cấy mô, Quản lý kỹ thuật trang trại thông minh, Cán bộ chuyển giao kỹ thuật nông nghiệp, Chuyên viên quản lý chất lượng nông sản.",
    "imageLeft": "/brochure/ctech_majors/27_nong_nghiep.jpg",
    "imageRight": "/brochure/ctech_official/p25_02.jpg"
  },
  {
    "num": 28,
    "id": "ctech-28-cnkt-ki-n-truc",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6510101",
    "faculty": "Khoa 1: Công nghệ ô tô",
    "name": "Công nghệ kỹ thuật kiến trúc",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo kỹ thuật viên kiến trúc kết hợp mỹ thuật không gian với kỹ thuật kết cấu; thành thạo triển khai bản vẽ thiết kế 2D/3D, thiết kế nội – ngoại thất và lập hồ sơ kỹ thuật thi công.",
    "highlights": [
      "Rèn luyện kỹ năng qua chuỗi 4 Đồ án kiến trúc thực tế: Thiết kế từ công trình nhà ở gia đình, biệt thự đến các công trình công cộng hoàn chỉnh.",
      "Thành thạo công cụ mô hình hóa 3D chuyên nghiệp: Sử dụng thành thạo AutoCAD, Revit, SketchUp để xuất phối cảnh nội ngoại thất và hồ sơ kỹ thuật thi công chi tiết.",
      "Tư duy kết hợp giữa thẩm mỹ và tính khả thi kết cấu: Sinh viên hiểu rõ về vật liệu, cấu tạo công trình và dự toán chi phí để bản vẽ ứng dụng được vào thực tế."
    ],
    "knowledge": [
      "Cơ sở kiến trúc: Vẽ kỹ thuật xây dựng, Vẽ phối cảnh kiến trúc, AutoCAD cơ bản, Vật liệu xây dựng, Trang thiết bị công trình.",
      "Nguyên lý & Đồ án: Nguyên lý thiết kế kiến trúc, Cấu tạo kiến trúc, 4 Đồ án kiến trúc thực tế, Tin học ứng dụng kiến trúc (Revit/SketchUp).",
      "Kỹ thuật & Dự toán: Dự toán xây dựng, Quản lý dự án, Kỹ thuật thi công, Hoàn thiện trang trí nội ngoại thất, Trắc địa."
    ],
    "skills": [
      "Cơ sở kiến trúc",
      "Nguyên lý & Đồ án",
      "Kỹ thuật & Dự toán"
    ],
    "whyChoose": [
      "Rèn luyện kỹ năng qua chuỗi 4 Đồ án kiến trúc thực tế: Thiết kế từ công trình nhà ở gia đình, biệt thự đến các công trình công cộng hoàn chỉnh.",
      "Thành thạo công cụ mô hình hóa 3D chuyên nghiệp: Sử dụng thành thạo AutoCAD, Revit, SketchUp để xuất phối cảnh nội ngoại thất và hồ sơ kỹ thuật thi công chi tiết.",
      "Tư duy kết hợp giữa thẩm mỹ và tính khả thi kết cấu: Sinh viên hiểu rõ về vật liệu, cấu tạo công trình và dự toán chi phí để bản vẽ ứng dụng được vào thực tế."
    ],
    "careers": "Kỹ thuật viên triển khai bản vẽ thiết kế kiến trúc, Chuyên viên diễn họa 3D nội ngoại thất, Giám sát thi công hoàn thiện nội thất, Cán bộ quản lý hồ sơ thiết kế.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.145 giờ; gồm 654 giờ lý thuyết, 1.426 giờ thực hành đồ án và thực tập).",
    "durationShort": "3 năm",
    "totalHours": "2.145",
    "practiceHours": "1.426",
    "theoryHours": "654",
    "practicePct": 66,
    "careerNote": "Kỹ thuật viên triển khai bản vẽ thiết kế kiến trúc, Chuyên viên diễn họa 3D nội ngoại thất, Giám sát thi công hoàn thiện nội thất, Cán bộ quản lý hồ sơ thiết kế.",
    "imageLeft": "/brochure/ctech_majors/28_kien_truc.jpg",
    "imageRight": "/brochure/ctech_official/p28_01.jpg"
  },
  {
    "num": 29,
    "id": "ctech-29-cnkt-xay-d-ng",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6510103",
    "faculty": "Khoa 1: Công nghệ ô tô",
    "name": "Công nghệ kỹ thuật xây dựng",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo Kỹ sư thực hành xây dựng có năng lực tổ chức thi công, giám sát an toàn, đo đạc trắc địa, bóc tách dự toán và chỉ đạo thi công các công trình dân dụng & công nghiệp.",
    "highlights": [
      "Nắm trọn kỹ thuật thi công xây dựng từ móng đến hoàn thiện: Trực tiếp thực hiện các công đoạn đào móng, gia công cốt thép, đổ bê tông, xây trát ốp lát và lắp đặt điện nước công trình.",
      "Kỹ năng đo đạc trắc địa và bóc tách dự toán chuẩn xác: Sử dụng máy thủy bình, máy kinh vĩ và phần mềm chuyên dụng để lập dự toán khối lượng vật tư nhân công.",
      "Năng lực chỉ huy và giám sát an toàn hiện trường: Đào tạo cách lập biện pháp thi công, kiểm soát chất lượng vật liệu và quản lý an toàn lao động tại công trường."
    ],
    "knowledge": [
      "Cơ sở xây dựng: Vẽ kỹ thuật, Bảo hộ lao động, Vật liệu xây dựng, Cơ học kết cấu, Kết cấu bê tông cốt thép, Ứng dụng AutoCAD.",
      "Kỹ thuật & Tổ chức thi công: Đào móng, Xây tường kết cấu cơ bản và phức tạp, Trát, Ốp lát, Gia công ván khuôn giàn giáo, Cốt thép, Đổ bê tông, Thi công mái.",
      "Hoàn thiện công trình: Lắp đặt mạng điện sinh hoạt, Lắp đặt cấp thoát nước, Lắp đặt thiết bị vệ sinh, Dự toán công trình."
    ],
    "skills": [
      "Cơ sở xây dựng",
      "Kỹ thuật & Tổ chức thi công",
      "Hoàn thiện công trình"
    ],
    "whyChoose": [
      "Nắm trọn kỹ thuật thi công xây dựng từ móng đến hoàn thiện: Trực tiếp thực hiện các công đoạn đào móng, gia công cốt thép, đổ bê tông, xây trát ốp lát và lắp đặt điện nước công trình.",
      "Kỹ năng đo đạc trắc địa và bóc tách dự toán chuẩn xác: Sử dụng máy thủy bình, máy kinh vĩ và phần mềm chuyên dụng để lập dự toán khối lượng vật tư nhân công.",
      "Năng lực chỉ huy và giám sát an toàn hiện trường: Đào tạo cách lập biện pháp thi công, kiểm soát chất lượng vật liệu và quản lý an toàn lao động tại công trường."
    ],
    "careers": "Cán bộ kỹ thuật thi công hiện trường, Giám sát kỹ thuật công trình, Cán bộ lập dự toán và bóc tách khối lượng, Đội trưởng thi công, Cán bộ an toàn lao động.",
    "duration": "3 năm chính quy (Tổng thời lượng: 2.300 giờ; gồm 703 giờ lý thuyết, 1.485 giờ thực hành tay nghề và thực tập).",
    "durationShort": "3 năm",
    "totalHours": "2.300",
    "practiceHours": "1.485",
    "theoryHours": "703",
    "practicePct": 65,
    "careerNote": "Cán bộ kỹ thuật thi công hiện trường, Giám sát kỹ thuật công trình, Cán bộ lập dự toán và bóc tách khối lượng, Đội trưởng thi công, Cán bộ an toàn lao động.",
    "imageLeft": "/brochure/ctech_majors/29_xay_dung.jpg",
    "imageRight": "/brochure/ctech_official/p33_01.jpg"
  },
  {
    "num": 30,
    "id": "ctech-30-cnkt-cong-trinh-xay-d-ng",
    "school": "CTECH",
    "level": "Cao đẳng · 3 năm",
    "trainingGroup": "Cao đẳng",
    "code": "6510104",
    "faculty": "Khoa 1: Công nghệ ô tô",
    "name": "Công nghệ kỹ thuật công trình xây dựng",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Chuyên sâu về phân tích kết cấu công trình, lập biện pháp thi công, thí nghiệm vật liệu, đo vẽ trắc địa và thanh quyết toán các dự án nhà cao tầng, hạ tầng kỹ thuật.",
    "highlights": [
      "Ứng dụng phần mềm phân tích kết cấu SAP2000: Sinh viên nắm vững bản chất chịu lực của công trình để đề xuất phương án kết cấu và biện pháp thi công an toàn, kinh tế.",
      "Kỹ năng bóc tách khối lượng và thanh quyết toán công trình (QS): Đào tạo chuyên sâu kỹ thuật lập hồ sơ dự toán, quản lý hao phí vật tư và hoàn thiện hồ sơ nghiệm thu.",
      "Cọ xát thực tế tại các dự án xây dựng quy mô lớn: Người học tham gia thực tập đo đạc trắc đạc, giám sát thi công tại các nhà xưởng công nghiệp và công trình cao tầng."
    ],
    "knowledge": [
      "Cơ sở kỹ thuật: Vẽ kỹ thuật, Vật liệu xây dựng, Nền móng, Cơ xây dựng, Kết cấu bê tông cốt thép, An toàn lao động.",
      "Chuyên môn thi công: Kỹ thuật thi công, Thực tập tay nghề cơ bản, Trắc địa công trình, Tổ chức thi công, Thực tập tốt nghiệp 450 giờ.",
      "Ứng dụng phần mềm: Dự toán công trình xây dựng, AutoCAD chuyên sâu, Quản lý dự án, Phân tích kết cấu bằng phần mềm SAP2000."
    ],
    "skills": [
      "Cơ sở kỹ thuật",
      "Chuyên môn thi công",
      "Ứng dụng phần mềm"
    ],
    "whyChoose": [
      "Ứng dụng phần mềm phân tích kết cấu SAP2000: Sinh viên nắm vững bản chất chịu lực của công trình để đề xuất phương án kết cấu và biện pháp thi công an toàn, kinh tế.",
      "Kỹ năng bóc tách khối lượng và thanh quyết toán công trình (QS): Đào tạo chuyên sâu kỹ thuật lập hồ sơ dự toán, quản lý hao phí vật tư và hoàn thiện hồ sơ nghiệm thu.",
      "Cọ xát thực tế tại các dự án xây dựng quy mô lớn: Người học tham gia thực tập đo đạc trắc đạc, giám sát thi công tại các nhà xưởng công nghiệp và công trình cao tầng."
    ],
    "careers": "Kỹ sư thực hành quản lý dự án, Chuyên viên bóc tách khối lượng và lập hồ sơ thanh quyết toán (QS), Cán bộ trắc đạc công trình, Cán bộ kỹ thuật hiện trường.",
    "duration": "3 năm chính quy (Tổng thời lượng: 1.875 giờ; gồm 566 giờ lý thuyết, 1.235 giờ thực hành và thực tập công trình).",
    "durationShort": "3 năm",
    "totalHours": "1.875",
    "practiceHours": "1.235",
    "theoryHours": "566",
    "practicePct": 66,
    "careerNote": "Kỹ sư thực hành quản lý dự án, Chuyên viên bóc tách khối lượng và lập hồ sơ thanh quyết toán (QS), Cán bộ trắc đạc công trình, Cán bộ kỹ thuật hiện trường.",
    "imageLeft": "/brochure/ctech_majors/30_cong_trinh_xd.jpg",
    "imageRight": "/brochure/ctech_official/p33_03.jpg"
  },
  {
    "num": 31,
    "id": "ctech-31-ti-ng-d-c-h-trung-c-p",
    "school": "CTECH",
    "level": "Đào tạo theo yêu cầu · 2 năm",
    "trainingGroup": "Đào tạo theo yêu cầu",
    "code": "5220210",
    "faculty": "Khoa 4: Ngoại ngữ",
    "name": "Tiếng Đức",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Chương trình đào tạo tiếng Đức tập trung (2 năm); chú trọng phản xạ giao tiếp, tiếng Đức thương mại cơ bản và định hướng du học nghề tại CHLB Đức.",
    "highlights": [
      "Tập trung rèn luyện phản xạ giao tiếp thực tế: Chương trình chú trọng giao tiếp đời sống và tình huống làm việc nơi công sở, giúp học viên tự tin nghe nói tiếng Đức.",
      "Định hướng du học nghề Đức rõ ràng: Kiến thức ngôn ngữ và văn hóa được thiết kế tương thích để hoàn thiện hồ sơ sang CHLB Đức học tập và làm việc.",
      "Lộ trình liên thông chuyển tiếp thuận lợi: Sau khi hoàn thành hệ trung cấp, người học dễ dàng đăng ký học liên thông lên bậc học cao hơn khi có nhu cầu."
    ],
    "knowledge": [
      "Ngữ âm & Ngữ pháp: Ngữ âm thực hành, Ngữ pháp cơ bản, Kỹ năng tổng hợp 1 & 2, Rèn luyện Nghe – Nói – Đọc – Viết.",
      "Tiếng Đức ứng dụng: Tiếng Đức thương mại 1 & 2, Tiếng Đức giao tiếp nơi làm việc.",
      "Thực tập nhận thức: 305 giờ thực tập tại doanh nghiệp."
    ],
    "skills": [
      "Ngữ âm & Ngữ pháp",
      "Tiếng Đức ứng dụng",
      "Thực tập nhận thức"
    ],
    "whyChoose": [
      "Tập trung rèn luyện phản xạ giao tiếp thực tế: Chương trình chú trọng giao tiếp đời sống và tình huống làm việc nơi công sở, giúp học viên tự tin nghe nói tiếng Đức.",
      "Định hướng du học nghề Đức rõ ràng: Kiến thức ngôn ngữ và văn hóa được thiết kế tương thích để hoàn thiện hồ sơ sang CHLB Đức học tập và làm việc.",
      "Lộ trình liên thông chuyển tiếp thuận lợi: Sau khi hoàn thành hệ trung cấp, người học dễ dàng đăng ký học liên thông lên bậc học cao hơn khi có nhu cầu."
    ],
    "careers": "Nhân viên văn phòng biết tiếng Đức, Nhân viên hỗ trợ dịch thuật, Tiếp tục chuyển tiếp du học nghề tại Đức.",
    "duration": "2 năm chính quy (Tổng thời lượng: 1.400 giờ; gồm 358 giờ lý thuyết, 1.042 giờ thực hành giao tiếp và thực tập).",
    "durationShort": "2 năm",
    "totalHours": "1.400",
    "practiceHours": "1.042",
    "theoryHours": "358",
    "practicePct": 74,
    "careerNote": "Nhân viên văn phòng biết tiếng Đức, Nhân viên hỗ trợ dịch thuật, Tiếp tục chuyển tiếp du học nghề tại Đức.",
    "imageLeft": "/brochure/ctech_majors/31_tieng_duc_tc.jpg",
    "imageRight": "/brochure/ctech_official/p33_05.jpg"
  },
  {
    "num": 32,
    "id": "ctech-32-di-n-dan-dung-h-so-c-p",
    "school": "CTECH",
    "level": "Đào tạo theo yêu cầu · 3 tháng",
    "trainingGroup": "Đào tạo theo yêu cầu",

    "faculty": "Khoa 2: Điện - Điện tử và vi mạch bán dẫn",
    "name": "Điện dân dụng",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Khóa đào tạo nghề ngắn hạn (3 tháng) giúp học viên nắm vững an toàn điện, kỹ thuật lắp đặt hệ thống điện gia đình và sửa chữa các thiết bị điện dân dụng thông thường.",
    "highlights": [
      "Đào tạo trọng tâm những kỹ năng thực tế nhất: Tập trung đúng vào các sự cố điện và nhu cầu lắp đặt mạng điện sinh hoạt thường gặp trong đời sống hằng ngày.",
      "Cầm tay chỉ việc trực tiếp trên thiết bị: Học viên được trực tiếp đấu nối tủ điện gia đình, đo kiểm mạch điện và sửa chữa các thiết bị gia dụng quen thuộc.",
      "Cấp chứng chỉ sơ cấp chính quy, dễ dàng hành nghề tự do: Hoàn thành khóa học, người học tự tin nhận thầu thi công điện nước hoặc tự mở cửa hàng dịch vụ riêng."
    ],
    "knowledge": [
      "An toàn điện và kiến thức cơ bản.",
      "Sử dụng đồng hồ đo điện, khí cụ điện hạ thế và dụng cụ thi công.",
      "Lắp đặt mạng điện sinh hoạt trong gia đình.",
      "Chẩn đoán và sửa chữa các thiết bị điện dân dụng (quạt điện, nồi cơm điện, bàn là, bình nóng lạnh...)."
    ],
    "skills": [
      "An toàn điện và kiến thức cơ bản.",
      "Sử dụng đồng hồ đo điện, khí cụ…",
      "Lắp đặt mạng điện sinh hoạt trong…",
      "Chẩn đoán và sửa chữa các thiết…"
    ],
    "whyChoose": [
      "Đào tạo trọng tâm những kỹ năng thực tế nhất: Tập trung đúng vào các sự cố điện và nhu cầu lắp đặt mạng điện sinh hoạt thường gặp trong đời sống hằng ngày.",
      "Cầm tay chỉ việc trực tiếp trên thiết bị: Học viên được trực tiếp đấu nối tủ điện gia đình, đo kiểm mạch điện và sửa chữa các thiết bị gia dụng quen thuộc.",
      "Cấp chứng chỉ sơ cấp chính quy, dễ dàng hành nghề tự do: Hoàn thành khóa học, người học tự tin nhận thầu thi công điện nước hoặc tự mở cửa hàng dịch vụ riêng."
    ],
    "careers": "Thợ lắp đặt & sửa chữa điện dân dụng, Kỹ thuật viên bảo trì hệ thống điện tại tòa nhà/khách sạn, Tự mở cửa hàng sửa chữa đồ điện.",
    "duration": "3 tháng (12 tuần; Tổng thời lượng: 400 giờ; gồm 109 giờ lý thuyết, 269 giờ thực hành và 22 giờ ôn thi/kiểm tra).",
    "durationShort": "3 tháng",
    "totalHours": "400",
    "practiceHours": "269",
    "theoryHours": "109",
    "practicePct": 67,
    "careerNote": "Thợ lắp đặt & sửa chữa điện dân dụng, Kỹ thuật viên bảo trì hệ thống điện tại tòa nhà/khách sạn, Tự mở cửa hàng sửa chữa đồ điện.",
    "imageLeft": "/brochure/ctech_majors/32_dien_dan_dung.jpg",
    "imageRight": "/brochure/ctech_official/p33_07.jpg"
  },
  {
    "num": 33,
    "id": "ctech-33-nhan-vien-cham-soc-ngu-i-cao-tu-i",
    "school": "CTECH",
    "level": "Đào tạo theo yêu cầu · 100 giờ",
    "trainingGroup": "Đào tạo theo yêu cầu",

    "faculty": "Khoa 7: Chăm sóc sức khỏe",
    "name": "Nhân viên chăm sóc người cao tuổi",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Đào tạo kỹ năng hỗ trợ chăm sóc toàn diện cho người cao tuổi về dinh dưỡng, sinh hoạt hằng ngày, tâm lý và các bài tập phục hồi chức năng vận động.",
    "highlights": [
      "Đón đầu xu hướng nhân lực già hóa dân số: Nhu cầu nhân viên chăm sóc người cao tuổi được đào tạo bài bản đang tăng mạnh tại Việt Nam, Nhật Bản và CHLB Đức.",
      "Kỹ năng chăm sóc toàn diện kết hợp Đông y dưỡng sinh: Người học được trang bị kiến thức dinh dưỡng bệnh lý, kỹ thuật hỗ trợ vận động và phương pháp xoa bóp bấm huyệt nâng cao sức khỏe.",
      "Thực tập lâm sàng trực tiếp tại cơ sở chăm sóc: Được rèn luyện kỹ năng thực tế tại các viện dưỡng lão và trung tâm bảo trợ, giúp nhanh chóng tự tin khi đi làm."
    ],
    "knowledge": [
      "Chăm sóc cơ sở 1: Giải phẫu sinh lý cơ bản, Tâm lý người cao tuổi, Kỹ năng giao tiếp và hỗ trợ di chuyển/vận động.",
      "Chăm sóc cơ sở 2: Vệ sinh thân thể, bài tiết, chăm sóc người cao tuổi mắc các bệnh mãn tính (tim mạch, tai biến, sa sút trí tuệ, xương khớp).",
      "Chăm sóc cơ sở 3: Chế độ dinh dưỡng, dưỡng sinh, xoa bóp bấm huyệt và sơ cấp cứu khẩn cấp."
    ],
    "skills": [
      "Chăm sóc cơ sở 1",
      "Chăm sóc cơ sở 2",
      "Chăm sóc cơ sở 3"
    ],
    "whyChoose": [
      "Đón đầu xu hướng nhân lực già hóa dân số: Nhu cầu nhân viên chăm sóc người cao tuổi được đào tạo bài bản đang tăng mạnh tại Việt Nam, Nhật Bản và CHLB Đức.",
      "Kỹ năng chăm sóc toàn diện kết hợp Đông y dưỡng sinh: Người học được trang bị kiến thức dinh dưỡng bệnh lý, kỹ thuật hỗ trợ vận động và phương pháp xoa bóp bấm huyệt nâng cao sức khỏe.",
      "Thực tập lâm sàng trực tiếp tại cơ sở chăm sóc: Được rèn luyện kỹ năng thực tế tại các viện dưỡng lão và trung tâm bảo trợ, giúp nhanh chóng tự tin khi đi làm."
    ],
    "careers": "Nhân viên chăm sóc tại các viện dưỡng lão, trung tâm bảo trợ xã hội, khoa lão khoa bệnh viện hoặc chăm sóc người cao tuổi tại gia đình.",
    "duration": "Khóa ngắn hạn 100 giờ (gồm 15 giờ lý thuyết, 34 giờ thực hành, 48 giờ thực tập lâm sàng và 3 giờ kiểm tra).",
    "durationShort": "100 giờ",
    "totalHours": "",
    "practiceHours": "",
    "theoryHours": "",
    "practicePct": 70,
    "careerNote": "Nhân viên chăm sóc tại các viện dưỡng lão, trung tâm bảo trợ xã hội, khoa lão khoa bệnh viện hoặc chăm sóc người cao tuổi tại gia đình.",
    "imageLeft": "/brochure/ctech_majors/33_cham_soc_nct.jpg",
    "imageRight": "/brochure/ctech_official/p33_09.jpg"
  },
  {
    "num": 34,
    "id": "ctech-34-cong-ngh-ky-thu-t-di-u-khi-n-t-d-ng-h-trung-c-p",
    "school": "CTECH",
    "level": "Đào tạo theo yêu cầu · 2 năm",
    "trainingGroup": "Đào tạo theo yêu cầu",
    "code": "5510305",
    "faculty": "Khoa 2: Điện - Điện tử và vi mạch bán dẫn",
    "name": "Công nghệ kỹ thuật điều khiển tự động",
    "url": "https://ctech.edu.vn/chuong-trinh-dao-tao",
    "overview": "Chương trình đào tạo trung cấp 2 năm; trang bị kỹ năng đấu nối mạch điện, bảo dưỡng máy điện, đo lường cảm biến và lập trình điều khiển tự động hóa căn bản.",
    "highlights": [
      "Nắm vững kỹ năng đấu nối và lắp ráp tủ điện công nghiệp: Đọc bản vẽ thành thạo, trực tiếp lắp ráp thiết bị đóng cắt, biến tần và mạch điều khiển động cơ.",
      "Lập trình điều khiển logic và PLC căn bản: Trang bị phương pháp lập trình điều khiển dây chuyền, kiểm tra tín hiệu cảm biến và xử lý sự cố thiết bị.",
      "Cơ hội liên thông nâng cao trình độ thuận lợi: Tốt nghiệp có thể học liên thông lên Kỹ sư thực hành Cao đẳng tại trường để mở rộng cơ hội nghề nghiệp."
    ],
    "knowledge": [
      "Cơ sở kỹ thuật: Kỹ thuật điện, Cơ khí căn bản, Máy điện – Thiết bị điện, An toàn lao động, Kỹ thuật đo lường & Cảm biến, Linh kiện điện tử.",
      "Kỹ năng chuyên môn: Kỹ thuật xung số, Điện tử cơ bản, Điện tử công suất, Kỹ thuật vi điều khiển, Điều khiển logic, Lập trình PLC, Lắp đặt điện công nghiệp."
    ],
    "skills": [
      "Cơ sở kỹ thuật",
      "Kỹ năng chuyên môn"
    ],
    "whyChoose": [
      "Nắm vững kỹ năng đấu nối và lắp ráp tủ điện công nghiệp: Đọc bản vẽ thành thạo, trực tiếp lắp ráp thiết bị đóng cắt, biến tần và mạch điều khiển động cơ.",
      "Lập trình điều khiển logic và PLC căn bản: Trang bị phương pháp lập trình điều khiển dây chuyền, kiểm tra tín hiệu cảm biến và xử lý sự cố thiết bị.",
      "Cơ hội liên thông nâng cao trình độ thuận lợi: Tốt nghiệp có thể học liên thông lên Kỹ sư thực hành Cao đẳng tại trường để mở rộng cơ hội nghề nghiệp."
    ],
    "careers": "Kỹ thuật viên bảo trì máy móc công nghiệp, Thợ lắp ráp tủ điện điều khiển, Nhân viên vận hành dây chuyền sản xuất tự động.",
    "duration": "2 năm chính quy (Tổng thời lượng: 1.365 giờ; gồm 498 giờ lý thuyết, 793 giờ thực hành xưởng và 74 giờ kiểm tra).",
    "durationShort": "2 năm",
    "totalHours": "1.365",
    "practiceHours": "793",
    "theoryHours": "498",
    "practicePct": 58,
    "careerNote": "Kỹ thuật viên bảo trì máy móc công nghiệp, Thợ lắp ráp tủ điện điều khiển, Nhân viên vận hành dây chuyền sản xuất tự động.",
    "imageLeft": "/brochure/ctech_majors/34_dieu_khien_tc.jpg",
    "imageRight": "/brochure/ctech_official/p34_02.jpg"
  }
];

/** Nguồn chuẩn V2: `client/src/data/ctech_34_nganh_app_data_v2.json` */
// Thứ tự trong cẩm nang. Giữ nguyên num V2 để tra cứu nội dung và hình ảnh.
const ctechPageOrder = [
  4, 9, 10, 28, 29, 30, // Công nghệ ô tô
  6, 7, 34, 8, 5, 32, // Điện - Điện tử và vi mạch bán dẫn
  1, 3, 2, // Công nghệ thông tin
  22, 23, 24, 25, 31, // Ngoại ngữ
  26, // Ngôn ngữ - Văn hóa Nhật Bản và Phát triển quốc tế
  16, 17, 27, 11, 15, 14, 12, 13, // Kinh tế, Du lịch và truyền thông
  20, 18, 33, 19, 21, // Chăm sóc sức khỏe
];
const ctechByNum = new Map(BOOK_MAJORS.filter(m => m.school === 'CTECH').map(m => [m.num, m]));
export const CTECH_MAJORS_DATA = ctechPageOrder.map(num => {
  const major = ctechByNum.get(num);
  if (!major) throw new Error(`Missing CTECH major #${num}`);
  return major;
});

export function getCtechTrainingStats(majors: BookMajorSpread[] = CTECH_MAJORS_DATA) {
  const caoDang = majors.filter((m) => m.trainingGroup === 'Cao đẳng').length;
  const onDemand = majors.filter((m) => m.trainingGroup === 'Đào tạo theo yêu cầu').length;
  const faculties = new Set(majors.map((m) => m.faculty.replace(/^Khoa\s*\d+\s*:\s*/i, '').trim()));
  const codes = majors.map((m) => m.code?.trim()).filter((c): c is string => !!c && /^\d{5,}$/.test(c));
  const dupCodes = codes.filter((c, i) => codes.indexOf(c) !== i);
  return {
    total: majors.length,
    faculties: faculties.size,
    caoDang,
    onDemand,
    dupCodes: [...new Set(dupCodes)],
  };
}

export interface FiveCPetal {
  key: string;
  title: string;
  shortDesc: string;
  metric: string;
}

export const FIVE_C_PETALS: FiveCPetal[] = [
  { key: 'C1', title: 'Cơ sở vật chất', shortDesc: 'Khuôn viên 22.000m² với 5 tòa nhà N01–N05, xưởng Ô tô & Lab hiện đại.', metric: '22.000 m²' },
  { key: 'C2', title: 'Chương trình thực tế', shortDesc: '70% thời lượng thực hành tại xưởng & dự án doanh nghiệp ngay từ năm đầu.', metric: '70% Thực hành' },
  { key: 'C3', title: 'Chất lượng giảng viên', shortDesc: 'Giảng viên giàu kinh nghiệm kết hợp chuyên gia trực tiếp từ tập đoàn lớn.', metric: '100% Thực chiến' },
  { key: 'C4', title: 'Cam kết toàn diện', shortDesc: 'Đồng hành rèn kỹ năng mềm, tác phong 5S và giới thiệu việc làm đầu ra.', metric: '100% Có việc' },
  { key: 'C5', title: 'Chú trọng quốc tế', shortDesc: 'Mở rộng thực tập, học bổng và làm việc tại Nhật Bản, Hàn Quốc, Đức.', metric: '500+ Đối tác' },
];

export interface EducationTrackPillar {
  id: string;
  audience: string;
  badge: string;
  program: string;
  duration: string;
  outcome: string;
  highlights: string[];
}

export const EDUCATION_TRACKS: EducationTrackPillar[] = [
  {
    id: 'lop9',
    audience: 'Mới xong Lớp 9',
    badge: 'Hệ 9+ (THPT – Cao đẳng)',
    program: 'Học song song Văn hóa THPT + Nghề tại CTECH',
    duration: '3 – 4 năm',
    outcome: 'Nhận 2 bằng: Bằng THPT + Bằng Cao đẳng Chính quy',
    highlights: ['Rút ngắn 1–2 năm so với lộ trình truyền thống', 'Hỗ trợ 70% học phí học nghề theo quy định'],
  },
  {
    id: 'lop12',
    audience: 'Xong Lớp 12',
    badge: 'Cao đẳng Chính quy CTECH',
    program: 'Đào tạo Kỹ sư & Cử nhân Thực hành (70% thời lượng tại xưởng)',
    duration: '2,5 – 3 năm',
    outcome: 'Việc làm ngay tại DN lớn hoặc xuất cảnh Nhật/Đức/Hàn',
    highlights: ['7 Khoa · 34 Chuyên ngành thực chiến', 'Thực tập có lương tại 500+ Doanh nghiệp đối tác'],
  },
  {
    id: 'dilam',
    audience: 'Đã đi làm / Có bằng nghề',
    badge: 'Liên thông · Cử nhân Đức',
    program: 'Hệ Liên thông nâng bậc hoặc Đào tạo từ xa Cử nhân Đức',
    duration: 'Linh hoạt',
    outcome: 'Nâng chuẩn bằng cấp Quốc tế, thăng tiến sự nghiệp',
    highlights: ['Học trực tuyến kết hợp thực hành linh hoạt', 'Cơ hội việc làm tại các tập đoàn châu Âu & Nhật'],
  },
];

export interface CampusBuildingNode {
  id: string;
  code: string;
  name: string;
  image: string;
  facilities: string[];
}

export const CAMPUS_BUILDINGS: CampusBuildingNode[] = [
  {
    id: 'N01',
    code: 'N01',
    name: 'Tòa N01 · Tuyển sinh & CNTT',
    image: '/brochure/p08_1.jpg',
    facilities: ['Hội trường lớn', 'Phòng thực hành CNTT', 'Trung tâm Văn hóa Nhật'],
  },
  {
    id: 'N02',
    code: 'N02',
    name: 'Tòa N02 · Xưởng Ô tô & KTX',
    image: '/brochure/ctech_official/p15_01.jpg',
    facilities: ['Xưởng thực hành Ô tô', 'Lab Vi mạch Bán dẫn', 'Khu Ký túc xá nội trú'],
  },
  {
    id: 'N03',
    code: 'N03',
    name: 'Tòa N03 · Điều dưỡng & Sắc đẹp',
    image: '/brochure/p32_0.jpg',
    facilities: ['Phòng thực hành Spa & Sắc đẹp', 'Phòng thực hành Điều dưỡng', 'Giảng đường lớn'],
  },
  {
    id: 'N04',
    code: 'N04',
    name: 'Tòa N04 · Ngoại ngữ & Ẩm thực',
    image: '/brochure/p13_0.jpg',
    facilities: ['Trung tâm Ngoại ngữ', 'Bếp thực hành Chế biến', 'Phòng học đa phương tiện'],
  },
  {
    id: 'N05',
    code: 'N05',
    name: 'Tòa N05 · Hiệu bộ & Thư viện',
    image: '/brochure/p13_1.jpg',
    facilities: ['Thư viện Tầng 4', 'Ban Giám hiệu & Đào tạo', 'Căng tin Tầng 1'],
  },
];

export interface PhotoEvidenceItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  tag: string;
}

export const EVENT_PHOTO_STACK: PhotoEvidenceItem[] = [
  {
    id: 'tsunagu',
    title: 'Học bổng Tập đoàn TSUNAGU (14/11/2025)',
    caption: 'Thỏa thuận tài trợ học bổng năm thứ 3 giữa CTECH và Tập đoàn Tsunagu Nhật Bản.',
    image: '/brochure/p34_3.jpg',
    tag: 'Học bổng Nhật Bản',
  },
  {
    id: 'terumo',
    title: 'Hợp tác Tập đoàn TERUMO (Nhật Bản)',
    caption: 'Lễ ký kết ghi nhớ hợp tác đào tạo và tiếp nhận sinh viên kỹ thuật – y tế.',
    image: '/brochure/p34_1.jpg',
    tag: 'Đối tác Chiến lược',
  },
  {
    id: 'anabuki',
    title: 'Anabuki College Group (23/05/2025)',
    caption: 'Mở rộng liên kết đào tạo và chuyển tiếp học tập – làm việc tại Nhật Bản.',
    image: '/brochure/p34_2.jpg',
    tag: 'Hợp tác Quốc tế',
  },
  {
    id: 'korea',
    title: 'Đối tác Giáo dục & Doanh nghiệp Hàn Quốc',
    caption: 'Ký kết hợp tác đào tạo ngôn ngữ và thực tập có lương cho sinh viên.',
    image: '/brochure/p34_0.jpg',
    tag: 'Đối tác Hàn Quốc',
  },
  {
    id: 'tsunagu-award',
    title: 'Vinh danh Sinh viên nhận Học bổng TSUNAGU',
    caption: 'Hàng chục sinh viên nhận suất học bổng trực tiếp ngay tại hội trường trường.',
    image: '/brochure/p34_5.jpg',
    tag: 'Thành tích Sinh viên',
  },
  {
    id: 'sports',
    title: 'Giải Bóng đá Sinh viên CTECH 2025',
    caption: 'Môi trường rèn luyện thể chất sôi động, kết nối sinh viên các khoa.',
    image: '/brochure/p14_7.jpg',
    tag: 'Đời sống Sinh viên',
  },
  {
    id: 'ai-stage',
    title: 'Hội thảo Kỹ năng & Định hướng Nghề nghiệp',
    caption: 'Chuyên gia trực tiếp chia sẻ lộ trình phát triển năng lực tại hội trường lớn.',
    image: '/brochure/pdf_library/p36_02.jpg',
    tag: 'Hội thảo',
  },
  {
    id: 'career-genz',
    title: 'Chuyên đề Hội trường & Giao lưu Chuyên gia',
    caption: 'Hoạt động kết nối doanh nghiệp và định hướng nghề nghiệp cho sinh viên.',
    image: '/brochure/pdf_library/p40_03.jpg',
    tag: 'Hướng nghiệp',
  },
  {
    id: 'team-practice',
    title: 'Tư vấn Lộ trình Cá nhân hóa 1-1',
    caption: 'Giảng viên và cố vấn học tập đồng hành sát sao cùng từng sinh viên.',
    image: '/brochure/pdf_library/p07_02.jpg',
    tag: 'Đồng hành',
  },
  {
    id: 'creative-project',
    title: 'Ngày hội Sách & Văn hóa Sinh viên',
    caption: 'Không gian giao lưu học thuật sôi nổi ngay tại sân trường.',
    image: '/brochure/pdf_library/p38_06.jpg',
    tag: 'Ngoại khóa',
  },
];

export const PDF_GALLERY_PHOTOS: PhotoEvidenceItem[] = [
  {
    id: 'gal-class',
    title: 'Lớp học Thảo luận Nhóm',
    caption: 'Thực hành chuyên đề theo nhóm nhỏ ngay tại giảng đường.',
    image: '/brochure/pdf_library/p16_02.jpg',
    tag: 'Thực hành',
  },
  {
    id: 'gal-career',
    title: 'Hội thảo Hướng nghiệp Gen Z',
    caption: 'Xây dựng hồ sơ năng lực và kỹ năng phỏng vấn doanh nghiệp.',
    image: '/brochure/pdf_library/p36_04.jpg',
    tag: 'Hướng nghiệp',
  },
  {
    id: 'gal-pair',
    title: 'Thực hành Học nhóm Cặp đôi',
    caption: 'Rèn kỹ năng trao đổi và giải quyết bài tập trực tiếp tại lớp.',
    image: '/brochure/pdf_library/p32_02.jpg',
    tag: 'Đào tạo',
  },
  {
    id: 'gal-project',
    title: 'Bảo vệ Dự án Sáng tạo',
    caption: 'Sinh viên trình bày mô hình thực tế trước ban giám khảo.',
    image: '/brochure/pdf_library/p42_02.jpg',
    tag: 'Dự án',
  },
  {
    id: 'gal-outdoor',
    title: 'Sự kiện Sân trường Toàn khóa',
    caption: 'Hoạt động ngoại khóa gắn kết sinh viên các khoa.',
    image: '/brochure/pdf_library/p38_03.jpg',
    tag: 'Sự kiện',
  },
  {
    id: 'gal-seminar',
    title: 'Hội trường Chuyên đề DN',
    caption: 'Buổi chia sẻ định hướng nghề nghiệp cùng doanh nghiệp đối tác.',
    image: '/brochure/pdf_library/p40_04.jpg',
    tag: 'Chuyên đề',
  },
  {
    id: 'gal-exam',
    title: 'Đánh giá Năng lực Chuyên môn',
    caption: 'Không gian thi và kiểm tra đánh giá chuẩn mực.',
    image: '/brochure/pdf_library/p39_01.jpg',
    tag: 'Đánh giá',
  },
  {
    id: 'gal-showcase',
    title: 'Triển lãm Mô hình Sinh viên',
    caption: 'Giới thiệu sản phẩm thực hành và sáng tạo của sinh viên.',
    image: '/brochure/pdf_library/p42_05.jpg',
    tag: 'Sáng tạo',
  },
];

export const PDF_PORTRAIT_AVATARS = {
  parents: [
    '/brochure/pdf_library/p44_01.jpg',
    '/brochure/pdf_library/p44_03.jpg',
  ],
  students: [
    '/brochure/pdf_library/p45_01.jpg',
    '/brochure/pdf_library/p45_03.jpg',
    '/brochure/pdf_library/p44_02.jpg',
    '/brochure/pdf_library/p46_02.jpg',
    '/brochure/pdf_library/p46_03.jpg',
  ],
};

export const MAJOR_INTERACTIVE_EXTRAS: Record<string, { skills: string[]; fit: string[]; companies: string[] }> = {
  'utech-cong-nghe-ky-thuat-dien-dien-tu': {
    skills: ['Mạch điện & Điện tử công suất', 'Hệ thống nhúng IoT', 'Vận hành & Bảo trì công nghiệp', 'Phần mềm mô phỏng'],
    fit: ['Thích tìm hiểu thiết bị điện, bo mạch & cảm biến', 'Muốn làm kỹ sư tại nhà máy công nghệ cao', 'Ưa thích thực hành đo kiểm trực tiếp tại Lab'],
    companies: ['Samsung', 'Panasonic', 'VinFast', 'LG Electronics'],
  },
  'utech-cong-nghe-thong-tin': {
    skills: ['Lập trình Web & Mobile', 'Cơ sở dữ liệu & Cloud', 'AI & Phân tích dữ liệu', 'Quản trị dự án Agile'],
    fit: ['Thích tư duy logic, lập trình tạo sản phẩm số', 'Muốn làm việc tại công ty phần mềm lớn', 'Ham học hỏi công nghệ mới (AI, Cloud)'],
    companies: ['FPT Software', 'Samsung R&D', 'VNPT', 'Viettel'],
  },
  'utech-cong-nghe-ky-thuat-dieu-khien-tu-dong-hoa': {
    skills: ['Lập trình PLC & SCADA', 'Robot công nghiệp', 'Điều khiển tự động', 'Cảm biến & Truyền động'],
    fit: ['Đam mê dây chuyền tự động & cánh tay Robot', 'Thích kết hợp giữa cơ khí, điện và lập trình', 'Muốn làm kỹ sư vận hành nhà máy thông minh'],
    companies: ['VinFast', 'Bosch', 'Hyundai', 'Honda'],
  },
  'ctech-cong-nghe-o-to': {
    skills: ['Chẩn đoán lỗi ô tô điện tử', 'Bảo dưỡng động cơ & Gầm', 'Công nghệ xe Hybrid/EV', 'Quy trình Service chuẩn hãng'],
    fit: ['Đam mê xe hơi, động cơ & sửa chữa thực tế', 'Thích học 70% tại xưởng hơn ngồi bàn giấy', 'Muốn có cơ hội làm cho Nissan/Mitsubishi tại Nhật'],
    companies: ['Mitsubishi Motors', 'Honda', 'VinFast', 'Nissan Nhật Bản'],
  },
  'ctech-vi-mach-ban-dan': {
    skills: ['Nguyên lý chip & Bán dẫn', 'Phân tích & Đọc sơ đồ mạch', 'Quy trình đóng gói & Kiểm thử', 'An toàn phòng sạch'],
    fit: ['Thích công nghệ lõi, độ chính xác cao', 'Muốn đón đầu ngành công nghiệp bán dẫn', 'Quan tâm cơ hội hợp tác với KIOXIA Nhật Bản'],
    companies: ['KIOXIA Nhật Bản', 'Samsung', 'Pegatron', 'Amkor'],
  },
};
