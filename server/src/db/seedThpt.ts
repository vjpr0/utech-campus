import type { SeedMajor } from './seedCtech.js';

export interface ThptSeedMajor extends SeedMajor {
  school: 'thpt';
}

export interface ThptSeedNews {
  school: 'thpt';
  slug: string;
  title: string;
  category: string;
  published_at: string;
  summary: string;
  content: string;
  image_url: string;
}

/**
 * Premade seed catalog for Trường THPT Hà Nội (`school = 'thpt'`).
 * Ready for frontend integration when THPT Hà Nội UI lands.
 */
export const SEED_THPT_MAJORS: ThptSeedMajor[] = [
  {
    school: 'thpt',
    slug: 'thpt-to-hop-khoa-hoc-tu-nhien',
    name: 'Tổ hợp Định hướng Khoa học Tự nhiên & Kỹ thuật',
    group_name: 'Tổ hợp Tự nhiên',
    faculty_name: 'Khối Chuyên môn Tự nhiên',
    degree: 'Tốt nghiệp THPT',
    duration: '3 năm (Lớp 10 – 12)',
    tuition: 'Theo quy định Trường THPT Hà Nội',
    description:
      'Chương trình GDPT 2018 tăng cường Toán, Vật lí, Hóa học, Tin học và định hướng nghề nghiệp sớm gắn hệ sinh thái CTECH – UTECH.',
    image_url: '/brochure/thpt_logo.png',
    curriculum: [
      'Môn bắt buộc: Ngữ văn, Toán, Tiếng Anh, Lịch sử, GDTC, GDQP&AN',
      'Môn lựa chọn trọng tâm: Vật lí, Hóa học, Sinh học, Tin học',
      'Trải nghiệm thực hành STEM tại hệ thống Lab kỹ thuật',
    ],
    career_paths: [
      'Xét tuyển thẳng / liên thông định hướng khối Kỹ thuật – Công nghệ UTECH & CTECH',
      'Dự thi các khối A00, A01, B00 vào đại học trong và ngoài nước',
    ],
  },
  {
    school: 'thpt',
    slug: 'thpt-to-hop-cong-nghe-tin-hoc',
    name: 'Tổ hợp Công nghệ – Tin học & Ngoại ngữ Ứng dụng',
    group_name: 'Tổ hợp Công nghệ',
    faculty_name: 'Khối Công nghệ & Ngoại ngữ',
    degree: 'Tốt nghiệp THPT',
    duration: '3 năm (Lớp 10 – 12)',
    tuition: 'Theo quy định Trường THPT Hà Nội',
    description:
      'Kết hợp tư duy lập trình cơ bản, ứng dụng AI trong học tập cùng lộ trình ngoại ngữ thực hành (Tiếng Anh · Tiếng Nhật · Tiếng Trung).',
    image_url: '/brochure/thpt_logo.png',
    curriculum: [
      'Lập trình căn bản & Tư duy giải quyết vấn đề với Tin học – Công nghệ',
      'Phát triển năng lực Tiếng Anh giao tiếp & chứng chỉ quốc tế',
      'Định hướng nghề nghiệp sớm khối CNTT, Tự động hóa & Thiết kế số',
    ],
    career_paths: [
      'Chuyển tiếp học bổng khối Công nghệ tại UTECH & CTECH',
      'Chuẩn bị nền tảng du học nghề & đại học khối kỹ thuật quốc tế',
    ],
  },
  {
    school: 'thpt',
    slug: 'thpt-to-hop-khoa-hoc-xa-hoi-ngoai-ngu',
    name: 'Tổ hợp Khoa học Xã hội – Kinh tế & Du lịch',
    group_name: 'Tổ hợp Xã hội & Kinh tế',
    faculty_name: 'Khối Xã hội – Ngoại ngữ',
    degree: 'Tốt nghiệp THPT',
    duration: '3 năm (Lớp 10 – 12)',
    tuition: 'Theo quy định Trường THPT Hà Nội',
    description:
      'Phát triển năng lực ngôn ngữ, Giáo dục Kinh tế & Pháp luật, Địa lí, Lịch sử và kỹ năng mềm cho nhóm ngành Quản trị, Kế toán, Du lịch – Khách sạn.',
    image_url: '/brochure/thpt_logo.png',
    curriculum: [
      'Trọng tâm Ngữ văn, Tiếng Anh, Giáo dục Kinh tế & Pháp luật, Địa lí, Lịch sử',
      'Kỹ năng thuyết trình, làm việc nhóm và trải nghiệm môi trường doanh nghiệp',
      'Định hướng chuyên sâu khối Kinh tế – Dịch vụ',
    ],
    career_paths: [
      'Xét tuyển nhóm ngành Kế toán, Quản trị khách sạn, Du lịch – Lữ hành',
      'Dự thi các khối D01, C00, D14, D15 theo quy định Bộ GD&ĐT',
    ],
  },
];

export const SEED_THPT_NEWS: ThptSeedNews[] = [
  {
    school: 'thpt',
    slug: 'thpt-ha-noi-tuyen-sinh-lop-10-he-sinh-thai',
    title: 'Trường THPT Hà Nội chuẩn bị lộ trình tuyển sinh Lớp 10 gắn hệ sinh thái 3 bậc',
    category: 'Tuyển sinh Lớp 10',
    published_at: '2026-06-01',
    summary:
      'Học sinh THPT Hà Nội được định hướng tổ hợp môn GDPT 2018 bài bản và trải nghiệm môi trường thực hành liên thông lên Cao đẳng CTECH, Đại học UTECH.',
    content:
      'Mô hình giáo dục liên thông THPT Hà Nội – CTECH – UTECH giúp học sinh lớp 10 sớm xác định năng lực bản thân, chọn đúng tổ hợp môn tự chọn và giảm áp lực chọn ngành ở cuối bậc THPT.',
    image_url: '/brochure/thpt_logo.png',
  },
  {
    school: 'thpt',
    slug: 'thpt-ha-noi-dinh-huong-nghe-nghiep-som',
    title: 'Chương trình trải nghiệm STEM & Hướng nghiệp sớm dành cho học sinh THPT Hà Nội',
    category: 'Hoạt động Giáo dục THPT',
    published_at: '2026-08-20',
    summary:
      'Các buổi tham quan phòng Lab, xưởng thực hành và tư vấn chọn tổ hợp môn giúp học sinh lớp 10–12 tự tin xây dựng lộ trình học tập.',
    content:
      'Thông qua sự kết nối trực tiếp cùng giảng viên và cố vấn học tập trong hệ sinh thái Hải Phong Group, học sinh THPT Hà Nội được tiếp cận các bài toán thực tiễn ngay từ ghế nhà trường phổ thông.',
    image_url: '/brochure/thpt_logo.png',
  },
];
