/**
 * UTECH Flipbook Dataset (24 Pages)
 * --------------------------------------------------------------------------
 * Extracted 100% from real public pages & articles on https://utech.edu.vn
 * (see c:\Users\Quick\Desktop\it\utech-crawl\).
 * Strictly isolated from CTECH's `flipbookData.ts`.
 */

export interface UtechFaculty {
  id: 'cntt' | 'ky-thuat' | 'kinh-te';
  num: string;
  name: string;
  shortName: string;
  summary: string;
  color: string;
}

export interface UtechMajor {
  id: string;
  num: number;
  facultyId: UtechFaculty['id'];
  facultyName: string;
  name: string;
  slug: string;
  url: string;
  image: string;
  careerPhoto: string;
  tagline: string;
  overview: string;
  kpiLevel: string;
  kpiModel: string;
  kpiLang: string;
  skills3: { title: string; desc: string }[];
  whyChoose3: string[];
  careers: string[];
  workplaces: string[];
  knowledgeGoals: string[];
  skillGoals: string[];
  programBlocks: { title: string; items: string }[];
}

export const UTECH_LOGOS = {
  white: '/brochure/utech/logo-white.png',
  color: '/brochure/utech/logo-color.png',
  thpt: '/brochure/utech/logo-thpt.png',
  ctech: '/brochure/ctech_logo_white.png',
  ctechColor: '/brochure/ctech_logo_web.png',
};

export const UTECH_PHOTOS = {
  coverCampus: '/brochure/utech/cover-campus.jpg',
  flycamCampus: '/brochure/utech/flycam-campus.jpg',
  historyCampus: '/brochure/utech/history-campus.jpg',
  missionCampus: '/brochure/utech/mission-campus.jpg',
  labResearch: '/brochure/utech/lab-research.jpg',
  studentsGlobal: '/brochure/utech/students-global.jpg',
  overview1: '/brochure/utech/overview-1.jpg',
  overview2: '/brochure/utech/overview-2.jpg',
  campusLife1: '/brochure/utech/campus-life-1.jpg',
  campusLife2: '/brochure/utech/campus-life-2.jpg',
};

export const UTECH_PARTNERS = [
  { name: 'FPT Software', logo: '/brochure/utech/partner-fpt.webp', sector: 'Công nghệ thông tin' },
  { name: 'Samsung', logo: '/brochure/utech/partner-samsung.webp', sector: 'Điện tử – Bán dẫn' },
  { name: 'VinFast', logo: '/brochure/utech/partner-vinfast.webp', sector: 'Công nghiệp công nghệ cao' },
  { name: 'Hyundai', logo: '/brochure/utech/partner-hyundai.jpg', sector: 'Kỹ thuật – Tự động hóa' },
  { name: 'Panasonic', logo: '/brochure/utech/partner-panasonic.jpg', sector: 'Điện – Tự động hóa' },
  { name: 'LG Electronics', logo: '/brochure/utech/partner-lg.jpg', sector: 'Điện tử – Sản xuất thông minh' },
  { name: 'Bosch', logo: '/brochure/utech/partner-bosch.webp', sector: 'Điều khiển & Tự động hóa' },
  { name: 'Hino Motors', logo: '/brochure/utech/partner-hino.png', sector: 'Công nghiệp Nhật Bản' },
];

export const UTECH_CORE_4T = [
  {
    num: '01',
    title: 'Thực tiễn',
    desc: 'Học đến đâu, ứng dụng làm được việc đến đó ngay trên thiết bị, phòng Lab và bài toán thực tế của doanh nghiệp.',
  },
  {
    num: '02',
    title: 'Tận tâm',
    desc: 'Lấy người học làm trung tâm, đồng hành sát sao từ khâu chọn ngành theo năng lực đến khi lập nghiệp bền vững.',
  },
  {
    num: '03',
    title: 'Tiên phong',
    desc: 'Liên tục cập nhật công nghệ mới, phần mềm mô phỏng và chuẩn mực quản trị từ doanh nghiệp vào giảng đường.',
  },
  {
    num: '04',
    title: 'Trách nhiệm',
    desc: 'Cam kết bằng năng lực thực chất, tác phong công nghiệp và đạo đức nghề nghiệp vững vàng của từng cử nhân, kỹ sư.',
  },
];

export const UTECH_ROADMAP_4STEPS = [
  {
    step: 'BƯỚC 01 · HỌC',
    title: 'Nắm vững nguyên lý & Nền tảng',
    desc: 'Trang bị kiến thức nền tảng khoa học kỹ thuật – kinh tế và tư duy giải quyết bài toán thực tế ngay từ năm đầu.',
  },
  {
    step: 'BƯỚC 02 · THỰC HÀNH',
    title: 'Làm chủ tại Lab & Xưởng trường',
    desc: 'Thực hành song song với lý thuyết trên hệ thống phòng thí nghiệm, phần mềm mô phỏng tính toán và xưởng chuyên ngành.',
  },
  {
    step: 'BƯỚC 03 · THỰC TẬP',
    title: 'Trải nghiệm thực chiến tại Doanh nghiệp',
    desc: 'Tham gia thực tập trong môi trường sản xuất – kinh doanh thật cùng hơn 500+ doanh nghiệp đối tác của nhà trường.',
  },
  {
    step: 'BƯỚC 04 · LÀM VIỆC',
    title: 'Tự tin hội nhập & Lập nghiệp',
    desc: 'Đáp ứng ngay yêu cầu tuyển dụng với ngoại ngữ chuyên ngành (Anh / Trung / Nhật) và năng lực triển khai công việc độc lập.',
  },
];

export const UTECH_ECOSYSTEM_3TIERS = [
  {
    tier: 'BẬC PHỔ THÔNG · THPT HÀ NỘI',
    name: 'Trường THPT Hà Nội',
    logo: UTECH_LOGOS.thpt,
    desc: 'Nằm trong hệ sinh thái giáo dục kiểu mẫu, tiên phong đào tạo học sinh chất lượng cao và định hướng nghề nghiệp sớm.',
    highlight: false,
  },
  {
    tier: 'BẬC CAO ĐẲNG · CTECH',
    name: 'Trường Cao đẳng Kỹ thuật – Công nghệ Bách Khoa',
    logo: UTECH_LOGOS.ctechColor,
    desc: 'Đào tạo nghề nghiệp thực tiễn, năng động và gắn kết chặt chẽ với doanh nghiệp trong nước lẫn quốc tế.',
    highlight: false,
  },
  {
    tier: 'BẬC ĐẠI HỌC · UTECH',
    name: 'Trường Đại học Kỹ thuật – Công nghệ Bách Khoa',
    logo: UTECH_LOGOS.color,
    desc: 'Đại học ứng dụng thực hành đầu tiên tại khu vực Hà Nội — đào tạo kỹ sư, cử nhân thực hành chất lượng cao.',
    highlight: true,
  },
];

export const UTECH_FACULTIES: UtechFaculty[] = [
  {
    id: 'cntt',
    num: '01',
    name: 'Khoa Công nghệ thông tin',
    shortName: 'Công nghệ thông tin',
    summary: 'Đào tạo và nghiên cứu chuyên sâu về phần mềm, hệ thống thông tin, mạng máy tính và an ninh mạng.',
    color: '#08734d',
  },
  {
    id: 'ky-thuat',
    num: '02',
    name: 'Khoa Kỹ thuật',
    shortName: 'Kỹ thuật & Tự động hóa',
    summary: 'Nền tảng công nghệ Điện – Điện tử, Hệ thống nhúng, Robotics, Điều khiển thông minh và Dây chuyền tự động.',
    color: '#0a5e78',
  },
  {
    id: 'kinh-te',
    num: '03',
    name: 'Khoa Kinh tế – Quản trị',
    shortName: 'Kinh tế – Du lịch – Khách sạn',
    summary: 'Phát triển tư duy quản trị tài chính kế toán, vận hành khách sạn và điều hành lữ hành chuẩn quốc tế.',
    color: '#b45309',
  },
];

export const UTECH_MAJORS: UtechMajor[] = [
  {
    id: 'cntt',
    num: 1,
    facultyId: 'cntt',
    facultyName: 'Khoa Công nghệ thông tin',
    name: 'Công nghệ thông tin',
    slug: 'cong-nghe-thong-tin',
    url: 'https://utech.edu.vn/cong-nghe-thong-tin',
    image: '/brochure/utech/major-cntt.jpg',
    careerPhoto: UTECH_PHOTOS.labResearch,
    tagline: 'Ngành mũi nhọn của kỷ nguyên số — Làm chủ phần mềm, hệ thống mạng và an toàn thông tin.',
    overview:
      'Trang bị đầy đủ kiến thức và kỹ năng ở các mảng chuyên sâu: Khoa học máy tính, kỹ thuật máy tính, hệ thống thông tin, mạng máy tính, kỹ thuật phần mềm và an ninh mạng.',
    kpiLevel: 'Đại học',
    kpiModel: 'Thực hành Lab',
    kpiLang: 'Anh · Trung',
    skills3: [
      {
        title: 'Lập trình & Phần mềm',
        desc: 'Phân tích bài toán thực tế, thiết kế và phát triển phần mềm, phần cứng và hệ thống thông tin doanh nghiệp.',
      },
      {
        title: 'Mạng & An ninh mạng',
        desc: 'Cài đặt, vận hành, bảo trì hệ thống mạng máy tính và đảm bảo an toàn, bảo mật dữ liệu tổ chức.',
      },
      {
        title: 'Ngoại ngữ & Tự nghiên cứu',
        desc: 'Sử dụng tiếng Anh, tiếng Trung và phần mềm chuyên ngành để làm chủ công nghệ mới trong chuyển đổi số.',
      },
    ],
    whyChoose3: [
      'Thị trường thiếu 150.000–200.000 nhân lực CNTT có kỹ năng thực chất',
      'Thực hành song song lý thuyết cùng phần mềm mô phỏng chuyên ngành',
      'Kết nối thực tập tại 500+ doanh nghiệp công nghệ & khu công nghiệp',
    ],
    careers: [
      'Lập trình viên, chuyên viên dự án phần mềm',
      'Kỹ sư quản trị mạng, bảo mật & an ninh mạng',
      'Kỹ sư thiết kế đồ họa & hệ thống thông tin',
      'Nghiên cứu viên, giảng viên lĩnh vực CNTT',
    ],
    workplaces: [
      'Doanh nghiệp phần mềm, công ty công nghệ',
      'Phòng CNTT tại các công ty, tập đoàn, khu công nghiệp',
    ],
    knowledgeGoals: [
      'Nắm vững kiến thức toán học, khoa học tự nhiên, khoa học xã hội và kiến thức cốt lõi ngành CNTT.',
      'Hiểu chuyên sâu về phần cứng, phần mềm, mạng máy tính và an toàn, bảo mật thông tin.',
    ],
    skillGoals: [
      'Phân tích và giải quyết các bài toán công nghệ thông tin trong thực tế.',
      'Thiết kế, xây dựng, cài đặt, vận hành, bảo trì và sửa chữa hệ thống máy tính.',
      'Quản trị hệ thống CNTT đáp ứng yêu cầu thực tế của doanh nghiệp.',
      'Sử dụng tiếng Anh, tiếng Trung và các phần mềm chuyên ngành; thuyết trình và làm việc nhóm.',
    ],
    programBlocks: [
      { title: 'Cốt lõi ngành', items: 'Phần cứng máy tính · Phần mềm · Mạng máy tính · An toàn & Bảo mật thông tin' },
      { title: 'Định hướng chuyên sâu', items: 'Khoa học máy tính · Kỹ thuật phần mềm · Hệ thống thông tin · An ninh mạng' },
    ],
  },
  {
    id: 'dien-tu',
    num: 2,
    facultyId: 'ky-thuat',
    facultyName: 'Khoa Kỹ thuật',
    name: 'Công nghệ kỹ thuật Điện – Điện tử',
    slug: 'cong-nghe-ky-thuat-dien-dien-tu',
    url: 'https://utech.edu.vn/cong-nghe-ky-thuat-dien-dien-tu',
    image: '/brochure/utech/major-dien-tu.jpg',
    careerPhoto: UTECH_PHOTOS.flycamCampus,
    tagline: 'Tâm điểm công nghiệp 4.0 — Làm chủ năng lượng, thiết bị điện tử và hệ thống điều khiển thông minh.',
    overview:
      'Trang bị kiến thức và kỹ năng chuyên sâu về năng lượng điện, điện tử, hệ thống điều khiển, xử lý tín hiệu và viễn thông cho nhà máy thông minh và sản xuất hiện đại.',
    kpiLevel: 'Đại học',
    kpiModel: 'Thực hành Lab',
    kpiLang: 'Mô phỏng CAD',
    skills3: [
      {
        title: 'Mạch & Thiết bị điện',
        desc: 'Tính toán, thiết kế, lắp đặt, vận hành và bảo trì hệ thống điện – điện tử, khí cụ hạ áp và máy điện.',
      },
      {
        title: 'Nhúng & Robotics',
        desc: 'Làm chủ vi điều khiển, hệ thống nhúng, xử lý tín hiệu, Robotics và thiết kế nhà thông minh.',
      },
      {
        title: 'Kiểm định & Dự án',
        desc: 'Sử dụng phần mềm mô phỏng chuyên ngành, kiểm định thiết bị và tham gia quản lý, chuyển giao công nghệ.',
      },
    ],
    whyChoose3: [
      'Đón đầu chiến lược 50.000 kỹ sư Điện – Điện tử & Bán dẫn đến 2030',
      'Học thực hành trên hệ thống đo lường điện, truyền thông & Robotics',
      'Làm việc đa ngành từ nhà máy tự động đến nông nghiệp CNC & y tế',
    ],
    careers: [
      'Kỹ sư, chuyên gia, kỹ thuật viên Điện – Điện tử',
      'Thiết kế, lắp đặt, vận hành và bảo trì hệ thống điện',
      'Cán bộ kỹ thuật, quản lý sản xuất, lập và quản lý dự án',
      'Giảng dạy, nghiên cứu trong lĩnh vực điện – điện tử',
    ],
    workplaces: [
      'Nhà máy, dây chuyền sản xuất tự động',
      'Doanh nghiệp công nghiệp, nông nghiệp công nghệ cao, y tế',
    ],
    knowledgeGoals: [
      'Nắm vững cơ sở kỹ thuật: Hình họa – Vẽ kỹ thuật, Vẽ điện, Mạch điện, Vật liệu điện, An toàn điện.',
      'Hiểu sâu thiết bị đo lường điện, điện tử – truyền thông, cao tần, vi điều khiển và hệ thống nhúng.',
    ],
    skillGoals: [
      'Tính toán, thiết kế, lắp đặt, vận hành, bảo trì và sửa chữa thiết bị, hệ thống điện – điện tử.',
      'Kiểm định, thử nghiệm và khai thác các dịch vụ công nghệ trong lĩnh vực điện – điện tử.',
      'Sử dụng thành thạo phần mềm mô phỏng, tính toán chuyên ngành và tham gia quản lý dự án.',
    ],
    programBlocks: [
      { title: 'Cơ sở & Thiết bị', items: 'Mạch điện · Vật liệu điện · An toàn điện · Khí cụ hạ áp · Máy điện · Đo lường điện' },
      { title: 'Ứng dụng hiện đại', items: 'Vi điều khiển · Hệ thống nhúng · Robotics · Thiết kế nhà thông minh · Truyền thông' },
    ],
  },
  {
    id: 'tu-dong-hoa',
    num: 3,
    facultyId: 'ky-thuat',
    facultyName: 'Khoa Kỹ thuật',
    name: 'Công nghệ kỹ thuật Điều khiển, Tự động hóa',
    slug: 'cong-nghe-ky-thuat-dieu-khien-tu-dong-hoa',
    url: 'https://utech.edu.vn/cong-nghe-ky-thuat-dieu-khien-tu-dong-hoa',
    image: '/brochure/utech/major-tu-dong-hoa.jpg',
    careerPhoto: '/brochure/utech/major-dien-tu.jpg',
    tagline: 'Trái tim của nhà máy thông minh — Làm chủ dây chuyền tự động, robot và điều khiển hiện đại.',
    overview:
      'Trang bị năng lực nghiên cứu, thiết kế, vận hành hệ thống điều khiển và dây chuyền tự động; chế tạo và điều khiển robot trong các khu công nghiệp hiện đại.',
    kpiLevel: 'Đại học',
    kpiModel: 'Tự động & Robot',
    kpiLang: 'Anh · Trung · Nhật',
    skills3: [
      {
        title: 'Cảm biến & Truyền thông',
        desc: 'Làm chủ mạch điện – điện tử, kỹ thuật đo lường, cảm biến thông minh và mạng truyền thông công nghiệp.',
      },
      {
        title: 'Lập trình Tự động hóa',
        desc: 'Triển khai các phương pháp điều khiển truyền thống & hiện đại, điện tử công suất và truyền động điện.',
      },
      {
        title: 'Thiết kế & Vận hành Robot',
        desc: 'Tư duy hệ thống, xây dựng dự án kỹ thuật, vận hành và bảo trì tay máy, robot dây chuyền sản xuất.',
      },
    ],
    whyChoose3: [
      'Robot và tự động hóa thuộc nhóm công nghệ chiến lược quốc gia',
      'Đa ngoại ngữ kỹ thuật: Tiếng Anh, Tiếng Trung và Tiếng Nhật',
      'Thực tập trực tiếp tại dây chuyền sản xuất trong các KCN lớn',
    ],
    careers: [
      'Kỹ sư tại phòng giám sát, điều khiển trung tâm & tự động hóa',
      'Quản lý, vận hành và bảo trì tay máy, robot công nghiệp',
      'Tư vấn kỹ thuật, phát triển sản phẩm điều khiển – tự động hóa',
      'Nghiên cứu, chuyển giao công nghệ hoặc khởi nghiệp tự động hóa',
    ],
    workplaces: [
      'Nhà máy sản xuất công nghiệp, thực phẩm, vật liệu, điện tử',
      'Doanh nghiệp nông nghiệp công nghệ cao & viện nghiên cứu',
    ],
    knowledgeGoals: [
      'Nền tảng vững về mạch điện – điện tử, đo lường, cảm biến thông minh và mạng truyền thông công nghiệp.',
      'Nắm vững các phương pháp điều khiển truyền thống & hiện đại, lập trình tự động hóa và truyền động điện.',
    ],
    skillGoals: [
      'Phân tích và giải quyết vấn đề kỹ thuật với tư duy hệ thống; hình thành và triển khai dự án kỹ thuật.',
      'Thiết kế thiết bị đo lường, điều khiển; vận hành và bảo trì hệ thống tự động trong công nghiệp.',
      'Tổ chức làm việc nhóm, thuyết trình, đàm phán và sử dụng tiếng Anh, Trung, Nhật chuyên ngành.',
    ],
    programBlocks: [
      { title: 'Điều khiển & Truyền động', items: 'Mạch điện tử · Cảm biến thông minh · Điện tử công suất · Truyền động điện' },
      { title: 'Tự động hóa công nghiệp', items: 'Mạng truyền thông công nghiệp · Lập trình tự động hóa dây chuyền · Robot' },
    ],
  },
  {
    id: 'ke-toan',
    num: 4,
    facultyId: 'kinh-te',
    facultyName: 'Khoa Kinh tế – Quản trị',
    name: 'Kế toán',
    slug: 'ke-toan',
    url: 'https://utech.edu.vn/ke-toan',
    image: '/brochure/utech/major-ke-toan.jpg',
    careerPhoto: UTECH_PHOTOS.overview1,
    tagline: 'Ngành học ổn định, doanh nghiệp nào cũng cần — Làm chủ con số và thông tin tài chính.',
    overview:
      'Trang bị nghiệp vụ thu nhận, xử lý, kiểm tra thông tin tài sản – tài chính, tính phí, lập dự toán, phân bổ ngân sách cùng chuẩn mực kế toán Việt Nam và quốc tế.',
    kpiLevel: 'Đại học',
    kpiModel: 'VAS & Quốc tế',
    kpiLang: 'Tiếng Anh CN',
    skills3: [
      {
        title: 'Nghiệp vụ & Chế độ Kế toán',
        desc: 'Thu thập, xử lý số liệu theo chuẩn mực kế toán Việt Nam & quốc tế; kiểm tra thu chi và tài sản.',
      },
      {
        title: 'Báo cáo Tài chính & Quản trị',
        desc: 'Phân tích số liệu, lập báo cáo tài chính, báo cáo quản trị, lập dự toán và tham mưu quyết định.',
      },
      {
        title: 'Kiểm soát & Đạo đức nghề',
        desc: 'Nắm vững khung pháp lý kế toán – kiểm toán, phát hiện phòng ngừa sai phạm và điều hành bộ máy kế toán.',
      },
    ],
    whyChoose3: [
      'Giữ Top 2 nhóm ngành tuyển dụng nhiều nhất với độ ổn định cao',
      'Nằm trong nhóm nghề được tự do di chuyển lao động trong khối ASEAN',
      'Thực hành nghiệp vụ song song lý thuyết xuyên suốt toàn khóa học',
    ],
    careers: [
      'Kế toán viên, điều hành hệ thống kế toán doanh nghiệp',
      'Chuyên viên lập & phân tích báo cáo tài chính, quản trị',
      'Tham mưu quản trị, tư vấn tài chính – thuế – kiểm toán',
      'Tự thành lập doanh nghiệp dịch vụ tư vấn kế toán, kiểm toán',
    ],
    workplaces: [
      'Doanh nghiệp thuộc mọi lĩnh vực, ngành nghề',
      'Công ty tư vấn kế toán – kiểm toán & thị trường lao động ASEAN',
    ],
    knowledgeGoals: [
      'Nắm vững kiến thức nền tảng kinh tế, tài chính, pháp luật và tiếng Anh chuyên ngành.',
      'Hiểu khung pháp lý kế toán – kiểm toán, chuẩn mực kế toán Việt Nam & quốc tế và đạo đức nghề nghiệp.',
    ],
    skillGoals: [
      'Thu thập, xử lý số liệu kế toán; kiểm tra giám sát thu chi và ngăn ngừa vi phạm tài chính.',
      'Phân tích báo cáo tài chính, báo cáo quản trị, lập dự toán và tổ chức hệ thống kế toán đơn vị.',
    ],
    programBlocks: [
      { title: 'Nền tảng & Pháp lý', items: 'Kinh tế · Tài chính · Pháp luật · Khung pháp lý kế toán & Kiểm toán' },
      { title: 'Chuyên sâu', items: 'Kế toán tài chính · Kế toán quản trị · Chuẩn mực VAS & Quốc tế · Thực tập DN' },
    ],
  },
  {
    id: 'khach-san',
    num: 5,
    facultyId: 'kinh-te',
    facultyName: 'Khoa Kinh tế – Quản trị',
    name: 'Quản trị khách sạn',
    slug: 'quan-tri-khach-san',
    url: 'https://utech.edu.vn/quan-tri-khach-san',
    image: '/brochure/utech/major-khach-san.jpg',
    careerPhoto: UTECH_PHOTOS.campusLife1,
    tagline: 'Đón đầu sự phát triển của du lịch — Làm chủ nghiệp vụ và kỹ năng quản lý khách sạn chuyên nghiệp.',
    overview:
      'Kết hợp lý thuyết quản trị chiến lược, tài chính – doanh thu với thực hành chuyên sâu nghiệp vụ tiền sảnh – lễ tân, buồng phòng, nhà hàng, pha chế và tổ chức sự kiện.',
    kpiLevel: 'Đại học',
    kpiModel: 'Nghiệp vụ 5★',
    kpiLang: 'Anh · Trung/Nhật',
    skills3: [
      {
        title: 'Lễ tân – Buồng – Nhà hàng',
        desc: 'Thành thạo nghiệp vụ tiền sảnh, quản trị buồng phòng, bếp – ẩm thực, pha chế và hội nghị yến tiệc.',
      },
      {
        title: 'Quản trị Doanh thu & Vận hành',
        desc: 'Quản trị tài chính, kiểm soát giá vốn, tỷ lệ phòng, an ninh an toàn và cơ sở vật chất khách sạn.',
      },
      {
        title: 'Đa văn hóa & Ngoại ngữ 2',
        desc: 'Giao tiếp chăm sóc khách hàng đa quốc gia bằng Tiếng Anh chuyên ngành cùng Tiếng Trung hoặc Tiếng Nhật.',
      },
    ],
    whyChoose3: [
      '89,7% cơ sở lưu trú có nhu cầu cao về nhân sự quản trị bài bản',
      'Trang bị đồng thời Tiếng Anh chuyên ngành & Ngoại ngữ 2 (Trung/Nhật)',
      'Đào tạo tư duy khởi nghiệp và vận hành dịch vụ giải trí, sự kiện',
    ],
    careers: [
      'Quản lý bộ phận Tiền sảnh – Lễ tân, Buồng phòng, Nhà hàng & Bếp',
      'Chuyên viên kinh doanh, phát triển dịch vụ & Marketing lưu trú',
      'Chuyên viên tổ chức sự kiện, hội nghị – yến tiệc (MICE)',
      'Giảng viên hoặc điều hành cơ sở lưu trú, resort',
    ],
    workplaces: [
      'Hệ thống khách sạn, resort, khu du lịch nghỉ dưỡng',
      'Trung tâm hội nghị, ẩm thực & khu vui chơi giải trí',
    ],
    knowledgeGoals: [
      'Nắm vững nghiệp vụ nhà hàng – khách sạn: quản lý phòng, nhân sự, sự kiện và xử lý rủi ro.',
      'Am hiểu đồ uống, thực phẩm, văn hóa đa quốc gia và pháp luật về lưu trú.',
    ],
    skillGoals: [
      'Giao tiếp, chăm sóc khách hàng và xử lý tình huống chuyên nghiệp trong môi trường đa quốc gia.',
      'Sử dụng thành thạo Tiếng Anh chuyên ngành và Ngoại ngữ 2 (Trung hoặc Nhật) cùng tư duy khởi nghiệp.',
    ],
    programBlocks: [
      { title: 'Cơ sở ngành', items: 'Quản trị chiến lược · Tài chính & Nhân lực · An ninh an toàn · Chăm sóc khách hàng' },
      { title: 'Chuyên ngành', items: 'Quản trị lễ tân · Buồng · Bếp · Nhà hàng · Doanh thu · Hội nghị & Sự kiện' },
    ],
  },
  {
    id: 'du-lich',
    num: 6,
    facultyId: 'kinh-te',
    facultyName: 'Khoa Kinh tế – Quản trị',
    name: 'Quản trị dịch vụ du lịch và lữ hành',
    slug: 'quan-tri-dich-vu-du-lich-va-lu-hanh',
    url: 'https://utech.edu.vn/quan-tri-dich-vu-du-lich-va-lu-hanh',
    image: '/brochure/utech/major-du-lich.jpg',
    careerPhoto: UTECH_PHOTOS.studentsGlobal,
    tagline: 'Khám phá thế giới bằng nghề nghiệp — Thiết kế và điều hành những hành trình du lịch đáng nhớ.',
    overview:
      'Trang bị nền tảng địa lý, văn hóa, tâm lý du khách cùng nghiệp vụ thiết kế tour, điều hành lữ hành, hướng dẫn viên và truyền thông sự kiện du lịch trong nước & quốc tế.',
    kpiLevel: 'Đại học',
    kpiModel: 'Lữ hành & Tour',
    kpiLang: 'Anh · Nhật · Trung',
    skills3: [
      {
        title: 'Thiết kế & Điều hành Tour',
        desc: 'Xây dựng lịch trình, tính giá, phân công hướng dẫn viên và điều phối hoạt động lữ hành trong & ngoài nước.',
      },
      {
        title: 'Hướng dẫn & Văn hóa Du lịch',
        desc: 'Am hiểu địa lý, danh thắng, phong tục lễ hội, ẩm thực vùng miền và tâm lý du khách quốc tế.',
      },
      {
        title: 'Sự kiện & 3 Ngoại ngữ',
        desc: 'Marketing du lịch, tổ chức sự kiện PR kết hợp Tiếng Anh chuyên ngành cùng Tiếng Nhật, Tiếng Trung.',
      },
    ],
    whyChoose3: [
      'Đón sóng du lịch Việt Nam vượt mốc 21 triệu khách quốc tế',
      'Làm chủ kỹ năng xử lý tình huống thực tế khi dẫn đoàn và điều hành',
      'Thực tập trực tiếp tại doanh nghiệp lữ hành trong nước & quốc tế',
    ],
    careers: [
      'Chuyên viên thiết kế, quản trị và điều hành tour',
      'Hướng dẫn viên du lịch nội địa & quốc tế',
      'Chuyên viên tiếp thị, CSKH & tổ chức sự kiện hội nghị',
      'Quản lý điều phối nhân sự hoặc giảng dạy chuyên ngành du lịch',
    ],
    workplaces: [
      'Công ty du lịch, hãng lữ hành trong nước & quốc tế',
      'Khách sạn, khu nghỉ dưỡng & đơn vị tổ chức sự kiện',
    ],
    knowledgeGoals: [
      'Nắm vững địa lý du lịch, văn hóa, lễ hội, ẩm thực các vùng miền và tâm lý du khách quốc tế.',
      'Thành thạo nghiệp vụ hướng dẫn, thiết kế, điều hành tour và quản trị sự kiện du lịch.',
    ],
    skillGoals: [
      'Giao tiếp ứng xử linh hoạt, xử lý tình huống phát sinh khi dẫn đoàn và điều phối đối tác.',
      'Sử dụng tiếng Anh chuyên ngành du lịch cùng tiếng Nhật, tiếng Trung và kỹ năng marketing lữ hành.',
    ],
    programBlocks: [
      { title: 'Cơ sở ngành', items: 'Kinh tế & Địa lý du lịch · Văn hóa lễ hội · Du lịch tôn giáo · Văn hóa tổ chức' },
      { title: 'Chuyên ngành', items: 'Quản trị lữ hành · Hướng dẫn du lịch · Marketing du lịch · Sự kiện & PR' },
    ],
  },
];

export const UTECH_RESEARCH_PILLARS = [
  {
    code: '01',
    title: 'Công bố khoa học',
    desc: 'Hệ thống bài báo, công trình nghiên cứu ứng dụng theo từng năm học của giảng viên và sinh viên.',
  },
  {
    code: '02',
    title: 'Hệ thống Phòng thí nghiệm',
    desc: 'Không gian Lab thực hành kỹ thuật, mô phỏng tính toán, phần mềm chuyên ngành và thiết bị đo lường.',
  },
  {
    code: '03',
    title: 'Dự án đổi mới sáng tạo',
    desc: 'Khuyến khích sinh viên hình thành ý tưởng, thiết kế mô hình kỹ thuật, phần mềm và giải pháp quản trị mới.',
  },
  {
    code: '04',
    title: 'Hợp tác nghiên cứu & Chuyển giao',
    desc: 'Kết nối chuyên môn giữa nhà trường với viện nghiên cứu và hơn 500 doanh nghiệp đối tác thực tế.',
  },
];

export const UTECH_ADMISSIONS_2027_RULES = [
  {
    title: 'Tinh gọn phương thức (tối đa 5 / trường, 3 / ngành)',
    desc: 'Thí sinh nên chọn ngành học trước khi chọn phương thức để tập trung đúng môn thi trọng tâm.',
  },
  {
    title: 'Điểm cộng tối đa 0,5 điểm (tiến tới bỏ từ 2028)',
    desc: 'Năng lực thực chất từ kết quả học tập THPT và điểm thi tốt nghiệp quyết định cơ hội trúng tuyển.',
  },
  {
    title: 'Lịch thi THPT 2027 (dự kiến 11–12/6/2027) · 4 môn',
    desc: '2 môn bắt buộc (Toán, Ngữ văn) + 2 môn tự chọn theo nhóm ngành kỹ thuật hoặc kinh tế – dịch vụ.',
  },
  {
    title: 'Quy đổi một thang điểm chung & giảm giấy tờ',
    desc: 'Không thu lệ phí xét tuyển trực tiếp; tích hợp dữ liệu quốc gia giúp quy trình minh bạch, gọn nhẹ.',
  },
];

export const UTECH_ADMISSIONS_2027_TIPS = [
  {
    title: 'Nguyên tắc 1: Xếp nguyện vọng theo độ yêu thích',
    desc: 'Luôn xếp ngành yêu thích nhất lên đầu thay vì đặt nguyện vọng an toàn lên trên.',
  },
  {
    title: 'Nguyên tắc 2: Chia 3 nhóm (Mơ ước · Vừa sức · An toàn)',
    desc: 'Phân bổ hợp lý số nguyện vọng theo dải điểm chuẩn dự kiến để tránh trượt oan.',
  },
  {
    title: 'Tổ hợp tự chọn cho 2K9 theo định hướng ngành',
    desc: 'Nhóm Kỹ thuật ưu tiên Vật lí, Tin học, Công nghệ, Hóa học, Tiếng Anh; nhóm Kinh tế – Dịch vụ ưu tiên Tiếng Anh, GDKT&PL, Địa lí, Lịch sử.',
  },
  {
    title: 'Chi phí & Học bổng khi học tại Hà Nội',
    desc: 'Cân đối học phí theo kỳ/tín chỉ, ký túc xá hoặc thuê trọ gần trường cùng các suất học bổng đầu vào & khuyến khích học tập.',
  },
];

export const UTECH_ENROLL_4STEPS = [
  { num: '01', title: 'Tìm hiểu ngành học', desc: 'Khám phá 6 ngành đào tạo đại học ứng dụng thực hành phù hợp năng lực và sở thích.' },
  { num: '02', title: 'Nhận tư vấn 1-1', desc: 'Để lại thông tin trực tuyến qua utech.edu.vn/dang-ky-tu-van để được giải đáp chi tiết.' },
  { num: '03', title: 'Chuẩn bị hồ sơ', desc: 'Hoàn thiện minh chứng học bạ, kết quả thi và giấy tờ theo hướng dẫn tuyển sinh.' },
  { num: '04', title: 'Hoàn tất đăng ký', desc: 'Nộp hồ sơ và xác nhận nhập học đúng mốc thời gian công bố chính thức.' },
];

export interface UtechTocItem {
  pageNum: string;
  pageIdx: number;
  label: string;
}

// Canonical 24-page UTECH TOC mapping (0-based pageIdx)
export const UTECH_TOC_ITEMS: UtechTocItem[] = [
  { pageNum: '01', pageIdx: 0, label: 'Bìa & Tổng quan UTECH' },
  { pageNum: '03', pageIdx: 2, label: 'Triết lý Đại học Ứng dụng Thực hành' },
  { pageNum: '05', pageIdx: 4, label: 'Lịch sử (2008 → Nay) & Sứ mệnh – Tầm nhìn' },
  { pageNum: '07', pageIdx: 6, label: 'Bộ Giá trị cốt lõi 4T của UTECH' },
  { pageNum: '08', pageIdx: 7, label: 'Lộ trình 4 bước (Học – Thực hành – Thực tập – Làm việc)' },
  { pageNum: '09', pageIdx: 8, label: 'Hệ sinh thái 3 bậc Hải Phong Group' },
  { pageNum: '10', pageIdx: 9, label: 'Cơ sở vật chất & Hệ thống Lab – Xưởng thực hành' },
  { pageNum: '11', pageIdx: 10, label: 'Mạng lưới 500+ Đối tác Doanh nghiệp (2 Trang)' },
  { pageNum: '13', pageIdx: 12, label: 'Sơ đồ 3 Khoa – 6 Ngành Đại học chính quy' },
  { pageNum: '14', pageIdx: 13, label: '6 Ngành đào tạo chi tiết (Trang 14–19)' },
  { pageNum: '20', pageIdx: 19, label: 'Nghiên cứu khoa học & Đổi mới sáng tạo' },
  { pageNum: '21', pageIdx: 20, label: 'Cẩm nang Tuyển sinh ĐH 2027 cho 2K9 (Trang 21–22)' },
  { pageNum: '23', pageIdx: 22, label: 'Hành trình 4 bước Nhập học & Kết nối UTECH' },
];
