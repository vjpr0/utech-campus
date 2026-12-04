import type { SeedMajor } from './seedCtech.js';

export interface MultiSchoolSeedMajor extends SeedMajor {
  school: 'utech';
}

export interface MultiSchoolSeedNews {
  school: 'utech';
  slug: string;
  title: string;
  category: string;
  published_at: string;
  summary: string;
  content: string;
  image_url: string;
}

export const SEED_UTECH_MAJORS: MultiSchoolSeedMajor[] = [
  {
    school: 'utech',
    slug: 'utech-cong-nghe-thong-tin',
    name: 'Công nghệ thông tin',
    group_name: 'Công nghệ thông tin',
    faculty_name: 'Khoa Công nghệ thông tin',
    degree: 'Đại học chính quy',
    duration: '4 năm',
    tuition: 'Theo quy định Nhà trường (Học bổng & hỗ trợ doanh nghiệp)',
    description:
      'Trang bị đầy đủ kiến thức và kỹ năng ở các mảng chuyên sâu: Khoa học máy tính, kỹ thuật máy tính, hệ thống thông tin, mạng máy tính, kỹ thuật phần mềm và an ninh mạng.',
    image_url: '/brochure/utech/major-cntt.jpg',
    curriculum: [
      'Lập trình & Phần mềm doanh nghiệp',
      'Mạng máy tính & An ninh mạng',
      'Hệ thống thông tin & Cơ sở dữ liệu',
      'Ngoại ngữ chuyên ngành (Tiếng Anh · Tiếng Trung) & thực hành Lab',
    ],
    career_paths: [
      'Lập trình viên, chuyên viên dự án phần mềm',
      'Kỹ sư quản trị mạng, bảo mật & an ninh mạng',
      'Kỹ sư thiết kế đồ họa & hệ thống thông tin',
      'Phân tích dữ liệu & triển khai giải pháp chuyển đổi số',
    ],
  },
  {
    school: 'utech',
    slug: 'utech-cong-nghe-ky-thuat-dien-dien-tu',
    name: 'Công nghệ kỹ thuật Điện, Điện tử',
    group_name: 'Kỹ thuật – Công nghệ',
    faculty_name: 'Khoa Kỹ thuật',
    degree: 'Đại học chính quy',
    duration: '4 năm',
    tuition: 'Theo quy định Nhà trường (Học bổng & hỗ trợ doanh nghiệp)',
    description:
      'Đào tạo kỹ sư ứng dụng thực hành về mạch điện – điện tử, vi điều khiển, hệ thống nhúng, Robotics, truyền thông công nghiệp và năng lượng hiện đại.',
    image_url: '/brochure/utech/major-dien-tu.jpg',
    curriculum: [
      'Hình họa – Vẽ kỹ thuật, Mạch điện, Vật liệu & An toàn điện',
      'Đo lường điện, Khí cụ hạ áp & Máy điện',
      'Vi điều khiển, Hệ thống nhúng & Xử lý tín hiệu',
      'Robotics, Thiết kế nhà thông minh & Phần mềm mô phỏng chuyên ngành',
    ],
    career_paths: [
      'Kỹ sư, chuyên gia, kỹ thuật viên Điện – Điện tử',
      'Thiết kế, lắp đặt, vận hành và bảo trì hệ thống điện',
      'Cán bộ kỹ thuật, quản lý sản xuất, lập và quản lý dự án',
      'Giảng dạy, nghiên cứu trong lĩnh vực điện – điện tử',
    ],
  },
  {
    school: 'utech',
    slug: 'utech-cong-nghe-ky-thuat-dieu-khien-tu-dong-hoa',
    name: 'Công nghệ kỹ thuật Điều khiển, Tự động hóa',
    group_name: 'Kỹ thuật – Công nghệ',
    faculty_name: 'Khoa Kỹ thuật',
    degree: 'Đại học chính quy',
    duration: '4 năm',
    tuition: 'Theo quy định Nhà trường (Học bổng & hỗ trợ doanh nghiệp)',
    description:
      'Trang bị năng lực nghiên cứu, thiết kế, vận hành hệ thống điều khiển và dây chuyền tự động; chế tạo và điều khiển robot trong các khu công nghiệp hiện đại.',
    image_url: '/brochure/utech/major-tu-dong-hoa.jpg',
    curriculum: [
      'Cảm biến thông minh & Mạng truyền thông công nghiệp',
      'Điện tử công suất & Truyền động điện',
      'Lập trình Tự động hóa dây chuyền sản xuất',
      'Thiết kế, vận hành, bảo trì tay máy & Robot công nghiệp',
    ],
    career_paths: [
      'Kỹ sư tại phòng giám sát, điều khiển trung tâm & tự động hóa',
      'Quản lý, vận hành và bảo trì tay máy, robot công nghiệp',
      'Tư vấn kỹ thuật, phát triển sản phẩm điều khiển – tự động hóa',
      'Nghiên cứu, chuyển giao công nghệ hoặc khởi nghiệp tự động hóa',
    ],
  },
  {
    school: 'utech',
    slug: 'utech-ke-toan',
    name: 'Kế toán',
    group_name: 'Kinh tế – Quản trị',
    faculty_name: 'Khoa Kinh tế – Quản trị',
    degree: 'Đại học chính quy',
    duration: '4 năm',
    tuition: 'Theo quy định Nhà trường (Học bổng & hỗ trợ doanh nghiệp)',
    description:
      'Trang bị nghiệp vụ thu nhận, xử lý, kiểm tra thông tin tài sản – tài chính, tính phí, lập dự toán, phân bổ ngân sách cùng chuẩn mực kế toán Việt Nam và quốc tế.',
    image_url: '/brochure/utech/major-ke-toan.jpg',
    curriculum: [
      'Kinh tế, Tài chính, Pháp luật & Khung pháp lý Kế toán – Kiểm toán',
      'Nghiệp vụ Kế toán tài chính & Kế toán quản trị',
      'Phân tích Báo cáo tài chính & Lập dự toán ngân sách',
      'Chuẩn mực kế toán VAS, Quốc tế & Thực tập doanh nghiệp',
    ],
    career_paths: [
      'Kế toán viên, điều hành hệ thống kế toán doanh nghiệp',
      'Chuyên viên lập & phân tích báo cáo tài chính, quản trị',
      'Tham mưu quản trị, tư vấn tài chính – thuế – kiểm toán',
      'Thành lập doanh nghiệp dịch vụ tư vấn kế toán, kiểm toán',
    ],
  },
  {
    school: 'utech',
    slug: 'utech-quan-tri-khach-san',
    name: 'Quản trị khách sạn',
    group_name: 'Kinh tế – Quản trị',
    faculty_name: 'Khoa Kinh tế – Quản trị',
    degree: 'Đại học chính quy',
    duration: '4 năm',
    tuition: 'Theo quy định Nhà trường (Học bổng & hỗ trợ doanh nghiệp)',
    description:
      'Kết hợp lý thuyết quản trị chiến lược, tài chính – doanh thu với thực hành chuyên sâu nghiệp vụ tiền sảnh – lễ tân, buồng phòng, nhà hàng, pha chế và tổ chức sự kiện.',
    image_url: '/brochure/utech/major-khach-san.jpg',
    curriculum: [
      'Quản trị chiến lược, Tài chính & Quản trị doanh thu lưu trú',
      'Nghiệp vụ Tiền sảnh – Lễ tân, Buồng phòng, Nhà hàng & Bếp',
      'Tổ chức Hội nghị, Yến tiệc & Sự kiện (MICE)',
      'Tiếng Anh chuyên ngành & Ngoại ngữ 2 (Tiếng Trung / Tiếng Nhật)',
    ],
    career_paths: [
      'Quản lý bộ phận Tiền sảnh – Lễ tân, Buồng phòng, Nhà hàng & Bếp',
      'Chuyên viên kinh doanh, phát triển dịch vụ & Marketing lưu trú',
      'Chuyên viên tổ chức sự kiện, hội nghị – yến tiệc (MICE)',
      'Điều hành cơ sở lưu trú, khách sạn, resort cao cấp',
    ],
  },
  {
    school: 'utech',
    slug: 'utech-quan-tri-dich-vu-du-lich-va-lu-hanh',
    name: 'Quản trị dịch vụ du lịch và lữ hành',
    group_name: 'Kinh tế – Quản trị',
    faculty_name: 'Khoa Kinh tế – Quản trị',
    degree: 'Đại học chính quy',
    duration: '4 năm',
    tuition: 'Theo quy định Nhà trường (Học bổng & hỗ trợ doanh nghiệp)',
    description:
      'Trang bị nền tảng địa lý, văn hóa, tâm lý du khách cùng nghiệp vụ thiết kế tour, điều hành lữ hành, hướng dẫn viên và truyền thông sự kiện du lịch trong nước & quốc tế.',
    image_url: '/brochure/utech/major-du-lich.jpg',
    curriculum: [
      'Địa lý du lịch, Văn hóa lễ hội & Tâm lý du khách quốc tế',
      'Thiết kế lịch trình, tính giá & Điều hành tour trong – ngoài nước',
      'Nghiệp vụ Hướng dẫn viên & Xử lý tình huống dẫn đoàn',
      'Marketing du lịch, Sự kiện PR & 3 Ngoại ngữ (Anh · Nhật · Trung)',
    ],
    career_paths: [
      'Chuyên viên thiết kế, quản trị và điều hành tour',
      'Hướng dẫn viên du lịch nội địa & quốc tế',
      'Chuyên viên tiếp thị, CSKH & tổ chức sự kiện hội nghị',
      'Quản lý điều phối nhân sự hoặc giảng dạy chuyên ngành du lịch',
    ],
  },
];

export const SEED_UTECH_NEWS: MultiSchoolSeedNews[] = [
  {
    school: 'utech',
    slug: 'utech-triet-ly-dai-hoc-ung-dung-thuc-hanh',
    title: 'UTECH tiên phong mô hình Đại học Ứng dụng Thực hành gắn kết 500+ Doanh nghiệp',
    category: 'Đào tạo Đại học',
    published_at: '2026-06-15',
    summary:
      'Trường Đại học Kỹ thuật – Công nghệ Bách Khoa (UTECH) triển khai mô hình đào tạo song hành tại Phòng Lab hiện đại và doanh nghiệp đối tác ngay từ năm thứ hai.',
    content:
      'Với triết lý Giá trị cốt lõi 4T (Thực tiễn – Tận tâm – Tiên phong – Trách nhiệm) cùng lộ trình Học – Thực hành – Thực tập – Làm việc, sinh viên 6 ngành Đại học chính quy tại UTECH được rèn kỹ năng nghề nghiệp thực chất và ngoại ngữ ứng dụng.',
    image_url: '/brochure/utech/cover-campus.jpg',
  },
  {
    school: 'utech',
    slug: 'utech-cam-nang-tuyen-sinh-2027-cho-2k9',
    title: 'UTECH công bố Cẩm nang chuẩn bị Tuyển sinh Đại học 2027 dành cho thí sinh 2K9',
    category: 'Tuyển sinh UTECH',
    published_at: '2026-09-01',
    summary:
      'Cập nhật điểm mới kỳ thi tốt nghiệp THPT 2027 và chiến lược chọn tổ hợp, sắp xếp nguyện vọng cho hai nhóm ngành Kỹ thuật và Kinh tế – Dịch vụ.',
    content:
      'Cẩm nang hướng dẫn chi tiết cách tinh gọn phương thức xét tuyển, lựa chọn môn tự chọn phù hợp theo thế mạnh Kỹ thuật (Vật lí, Tin học, Công nghệ) hoặc Kinh tế – Dịch vụ (Tiếng Anh, GDKT&PL, Địa lí), giúp thí sinh 2K9 tối ưu cơ hội trúng tuyển vào UTECH.',
    image_url: '/brochure/utech/lab-research.jpg',
  },
  {
    school: 'utech',
    slug: 'utech-ket-noi-doanh-nghiep-cong-nghe-cao',
    title: 'Mạng lưới doanh nghiệp công nghệ cao đồng hành cùng sinh viên Kỹ thuật UTECH',
    category: 'Hợp tác Doanh nghiệp',
    published_at: '2026-10-12',
    summary:
      'FPT Software, Samsung, VinFast, Hyundai, Bosch, LG và các tập đoàn Nhật Bản tham gia cố vấn chương trình và tiếp nhận sinh viên UTECH thực tập.',
    content:
      'Sinh viên các ngành CNTT, Điện – Điện tử và Tự động hóa của UTECH có cơ hội tiếp cận chuẩn vận hành công nghiệp, nhận học bổng doanh nghiệp và tuyển dụng trực tiếp sau kỳ thực tập tốt nghiệp.',
    image_url: '/brochure/utech/students-global.jpg',
  },
];
