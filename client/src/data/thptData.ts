/**
 * Dữ liệu cuốn cẩm nang sách lật "THPT Hà Nội" (tách riêng khỏi cuốn CTECH).
 *
 * Quy ước: giá trị `null` = chưa có nội dung từ nhà trường → trang sẽ hiện khung
 * "[CHỜ BỔ SUNG]" kèm mã mục tương ứng trong THPT-yeu-cau-noi-dung.md (A1, B4, C7…).
 * Không tự điền số liệu, học phí, mã trường, thành tích khi chưa được duyệt.
 *
 * Nguồn nội dung: THPT_Ha_Noi_Noi_dung_cam_nang_2027_2028_V3.docx (03/12/2026).
 */
import { BOOK_LOGOS } from './flipbookData';

export type Pending<T> = T | null;

export interface ThptPerson {
  name: Pending<string>;
  title: Pending<string>;
  photo: Pending<string>;
}

export interface ThptCombo {
  /** Tên nhóm chương trình (4 nhóm đã công bố W10; chưa phải tổ hợp môn lớp 10) */
  name: Pending<string>;
  subjects: Pending<string[]>;
  suitableFor: Pending<string>;
  careerPaths: Pending<string[]>;
  activities: Pending<string[]>;
  photo: string;
}

export interface ThptPoster {
  src: string;
  alt: string;
  tone: 'gold' | 'green';
  top: string;
  lines: { text: string; kind: 'lead' | 'strong' | 'span' }[];
  footLabel: string;
}

/** Nhóm A — Thông tin trường và nhận diện */
export const THPT_INFO = {
  /** A1 */
  name: 'Trường THPT Hà Nội',
  officialName: 'Trường Trung học phổ thông Hà Nội' as string,
  shortName: 'THPT Hà Nội',
  /** A2 — [ĐÃ CÔNG BỐ]; mã trường / giấy phép cập nhật: chưa có */
  legal:
    'Trường THPT ngoài công lập (tư thục), thành lập theo giấy phép số 3002/QĐ-UB ngày 06/08/1997 của UBND thành phố Hà Nội. Từ 05/10/2026, Công ty cổ phần đầu tư Thương mại và Xây dựng Hải Phong nhận chuyển nhượng 100% tỷ lệ góp vốn của trường. Mã trường và hồ sơ pháp lý cập nhật tại địa điểm mới: chờ bổ sung.',
  /** A3 */
  firstIntake:
    'Thành lập năm 1997 (trụ sở lịch sử số 106 Thái Thịnh, Thanh Xuân). Từ 2026 phát triển tại cơ sở Thường Tín trong Hải Phong Group. Năm học 2027–2028 là mốc 30 năm. Khóa đầu tiên / năm tuyển sinh đầu tiên tại cơ sở mới: chờ công bố.',
  /** A4 — tạm dùng logo trên website trường, chờ file PNG gốc */
  logo: BOOK_LOGOS.thpt as string,
  logoWhite: null as Pending<string>,
  /** A5 */
  slogan: 'Khơi nguồn tri thức – Kiến tạo tương lai',
  /** A6 */
  principal: { name: null, title: null, photo: null } as ThptPerson,
  /** A7 — bản thảo [ĐANG CHỜ DUYỆT] */
  principalLetter: [
    'Kính gửi quý phụ huynh và các em học sinh!',
    'Bước vào lớp 10 là thời điểm quan trọng để mỗi học sinh khám phá năng lực, hình thành mục tiêu và chuẩn bị cho tương lai. Kế thừa truyền thống từ năm 1997, Trường THPT Hà Nội bước vào giai đoạn phát triển mới trong hệ sinh thái giáo dục Hải Phong Group, hướng tới mô hình THPT học trong lòng Đại học. Tại đây, các em được xây dựng nền tảng văn hóa vững vàng, đồng thời phát triển ngoại ngữ, công nghệ, AI, kỹ năng và thể chất.',
    'Với lợi thế của hệ sinh thái giáo dục UTECH – CTECH và Hải Phong Group, nhà trường định hướng phương pháp Learning by Doing, kết nối kiến thức với thực hành và trải nghiệm nghề nghiệp từ lớp 10. Chúng tôi mong muốn đồng hành cùng gia đình, theo sát sự tiến bộ của từng học sinh, nuôi dưỡng tinh thần tự học, trách nhiệm và sự tự tin. Qua ba năm THPT, mỗi em có thêm cơ sở lựa chọn con đường phù hợp: đại học, cao đẳng hoặc du học.',
    'Hy vọng cuốn cẩm nang này sẽ giúp quý phụ huynh và các em hiểu rõ hơn về định hướng giáo dục, môi trường học tập và phương án tuyển sinh của nhà trường. Chúc các em có một hành trình trưởng thành đầy ý nghĩa. Trân trọng!',
  ],
  /** A8 — bản thảo [ĐANG CHỜ DUYỆT] */
  foreword: [
    'Chọn trường THPT là chọn môi trường để học tập, trưởng thành và định hình tương lai. Cẩm nang Trường THPT Hà Nội dành cho học sinh lớp 9 và phụ huynh, giới thiệu mô hình THPT học trong lòng Đại học với chương trình văn hóa, ngoại ngữ, STEM, AI, kỹ năng và hướng nghiệp từ lớp 10. Qua từng trang, bạn có thể khám phá Campus chuẩn 5C, 9 đặc quyền học sinh, 5 đảm bảo toàn diện, đời sống học đường và phương án tuyển sinh. Hy vọng cẩm nang giúp mỗi gia đình hiểu rõ hơn về hành trình ba năm THPT và lựa chọn lộ trình tương lai phù hợp.',
  ],
  /** A9 — Zalo / QR nộp hồ sơ: chưa có */
  contact: {
    address: 'Số 60 Quốc lộ 1A, xã Thường Tín, Hà Nội',
    hotline: '0963 545 099',
    email: 'contact@thpthanoi.edu.vn',
    website: 'https://thpthanoi.edu.vn/',
    fanpage: 'https://facebook.com/thpthanoi.edu.vn/',
    zalo: null as Pending<string>,
    registerUrl: 'https://thpthanoi.edu.vn/tuyen-sinh',
  },
  /** Ghi chú bản thảo A7/A8 hiển thị trên sách */
  draftNotice: 'Bản thảo — chờ Ban Giám hiệu duyệt và xác nhận người ký trước khi công bố chính thức.',
};

/** Số liệu dùng chung với hệ sinh thái CTECH (đã có trong cuốn CTECH) */
export const THPT_SHARED_CAMPUS = {
  area: '22.000 m²',
  buildings: '5 tòa nhà N01–N05',
  partners: '500+',
  group: 'Hải Phong Group',
  vrTourUrl: 'https://vrtour.ctech.edu.vn/',
};

/** Nhóm B — Mô hình và chương trình */
export const THPT_PROGRAM = {
  /** B1 — [ĐANG CHỜ DUYỆT] nội dung giới thiệu */
  modelSummary:
    'Trường THPT Hà Nội hướng tới mô hình “THPT học trong lòng Đại học”, kết hợp chương trình văn hóa theo GDPT 2018 với ngoại ngữ, STEM, AI, kỹ năng mềm và hướng nghiệp sớm. Phương pháp Learning by Doing giúp học sinh học qua thực hành, dự án và tương tác. Campus 22.000 m² trong hệ sinh thái UTECH – CTECH và Hải Phong Group mở rộng không gian học tập và làm quen nghề nghiệp từ lớp 10.',
  modelHighlights: [
    'Campus đại học 22.000 m² trong hệ sinh thái giáo dục.',
    'Định hướng 5 ngoại ngữ: Anh, Trung, Hàn, Nhật, Đức.',
    'Learning by Doing: STEM, công nghệ, AI và dự án.',
    'Phát triển hài hòa văn hóa, kỹ năng và thể chất; giáo viên đồng hành.',
    'Hướng nghiệp từ lớp 10; ba lộ trình sau THPT: đại học, cao đẳng, du học.',
  ],
  /** Khung 5C · 9 đặc quyền · 5 đảm bảo [ĐANG CHỜ DUYỆT cấu trúc truyền thông] */
  campus5C: [
    'C01 – Cơ sở vật chất hiện đại: campus, lớp thông minh, lab, thư viện.',
    'C02 – Chương trình giảng dạy tiên tiến: GDPT 2018, Learning by Doing, STEM, ngoại ngữ, AI.',
    'C03 – Chất lượng đội ngũ: đồng hành, theo sát, phát triển năng lực học sinh.',
    'C04 – Trải nghiệm đa dạng: CLB, thể thao, nghệ thuật, kỹ năng thế kỷ 21, kết nối doanh nghiệp.',
    'C05 – Cam kết tương lai rộng mở: định hướng chuyển tiếp UTECH – CTECH hoặc du học (điều kiện H3).',
  ],
  privileges9: [
    '01 Không gian giáo dục hiện đại.',
    '02 Học tập quốc tế.',
    '03 Đặc quyền tuyển thẳng — theo chính sách chính thức (H3).',
    '04 Tự lập và quản trị; nội trú tự nguyện.',
    '05 Khai phá tiềm năng — học qua thực hành, trải nghiệm doanh nghiệp.',
    '06 Ngoại ngữ tại trường.',
    '07 Năng lực số và định hướng nghề.',
    '08 Bản sắc cá nhân — đa văn hóa.',
    '09 Xét tuyển linh hoạt — hai phương thức.',
  ],
  guarantees5: [
    'Giỏi kiến thức',
    'Giỏi ngoại ngữ',
    'Giỏi công nghệ, AI',
    'Phát triển kỹ năng mềm',
    'Thể chất toàn diện',
  ],
  /** B2 */
  whyReasons: [
    {
      title: 'Không gian học tập đa dạng',
      body: 'Campus 22.000 m², 5 tòa nhà, phòng học thông minh, lab, xưởng, thư viện số và khu thể thao.',
    },
    {
      title: 'Khám phá nghề sớm',
      body: 'Hệ sinh thái 7 khoa, 34 ngành nghề giúp học sinh tiếp cận nhiều lĩnh vực và trải nghiệm thực hành.',
    },
    {
      title: 'Kết nối doanh nghiệp và quốc tế',
      body: 'Mạng lưới hơn 500 đối tác doanh nghiệp, cùng Hải Phong Group, hỗ trợ hướng nghiệp và ngoại ngữ.',
    },
    {
      title: 'Lựa chọn sau lớp 12',
      body: 'Định hướng ba lộ trình đại học, cao đẳng, du học; điều kiện ưu tiên từng chương trình cần xác nhận.',
    },
    {
      title: 'Phát triển toàn diện',
      body: 'Giáo viên theo sát, ngoại ngữ và công nghệ tăng cường, kỹ năng, thể thao và đời sống học đường đa dạng.',
    },
  ],
  /** B3 — định hướng công khai; bộ SM/TN/GT chính thức riêng: chưa có */
  mission:
    'Bồi dưỡng thế hệ “Trí thức Vàng”: học tập chủ động, tư duy sáng tạo, kỹ năng ứng dụng và định hướng nghề nghiệp.',
  vision: 'Phát triển hài hòa văn hóa – kỹ năng – thể chất trong môi trường campus đại học.',
  coreValues: ['Giỏi kiến thức', 'Giỏi ngoại ngữ', 'Giỏi công nghệ, AI', 'Phát triển kỹ năng mềm', 'Thể chất toàn diện'],
  /** B4 */
  coreSubjects: [
    'Ngữ văn, Toán, Ngoại ngữ 1, Lịch sử, Giáo dục thể chất, Giáo dục quốc phòng và an ninh',
    'Hoạt động bắt buộc, môn lựa chọn và chuyên đề theo Chương trình GDPT 2018',
    'Tổ hợp môn lớp 10 cụ thể: chờ nhà trường công bố',
  ],
  /** B5 — thời lượng/chi phí từng môn: chưa có */
  languages: [
    'Tiếng Anh tăng cường dự kiến 10–15 tiết/tuần (3 tiết với giáo viên bản ngữ) — chờ duyệt',
    'Cơ hội ngoại ngữ tăng cường: Anh, Trung, Hàn, Nhật, Đức (không mặc nhiên học cả 5)',
    'Định hướng chứng chỉ IELTS, TOEFL, HSK — không phải cam kết đầu ra',
  ],
  /** B6 */
  stemSkills: [
    'STEM & công nghệ: lập trình, thiết kế 3D, robot, dự án; lab và chuyên gia hệ sinh thái',
    'Tin học, AI và năng lực số trong học tập',
    'Kỹ năng thế kỷ 21 & SEL: phản biện, sáng tạo, giao tiếp, hợp tác, quản trị bản thân',
    'Thể chất: bóng đá, bóng rổ, cầu lông, võ thuật và hoạt động thể thao',
    'Thời lượng tuần/năm, chuẩn tin học và chứng chỉ: chờ công bố',
  ],
  /** B7 */
  careerGuidance: [
    'Bước 1 — Khám phá bản thân: sở thích, năng lực, đánh giá đa trí tuệ',
    'Bước 2 — Trải nghiệm nghề: gặp chuyên gia, tham quan và trải nghiệm nghề nghiệp',
    'Bước 3 — Lộ trình tương lai: kế hoạch học tập, định hướng sau THPT',
    'Kiến tập doanh nghiệp, hội thảo, talkshow chuyên gia — số buổi/năm: chờ công bố',
  ],
  afterGrade12: [
    'Đại học trong hệ sinh thái UTECH – CTECH hoặc đối tác',
    'Cao đẳng',
    'Du học (định hướng Nhật, Đức, Hàn, Trung)',
    'Điều kiện ưu tiên / chuyển tiếp: xem mục H3 — chờ chính sách chính thức',
  ],
  /** B8 */
  schedule: [
    'Tối đa 30 học sinh/lớp; chỉ tiêu 470 học sinh lớp 10 (đã công bố W4)',
    'Dự kiến 16 lớp — chờ xác nhận chính thức',
    'Campus có căng tin, phòng nghỉ trưa điều hòa; bán trú, nội trú tự nguyện (chi tiết: chờ công bố)',
    'Học 1 hay 2 buổi/ngày, giờ học, phí bán trú: chờ công bố',
  ],
  /** B9 */
  timetableImage: null as Pending<string>,
};

/** Lộ trình 3 năm — B7 */
export const THPT_JOURNEY = {
  grades: [
    {
      title: 'Lớp 10',
      items: ['Khám phá bản thân (sở thích, năng lực, đánh giá đa trí tuệ).', 'Làm quen campus, ngoại ngữ và trải nghiệm nghề ban đầu.'],
    },
    {
      title: 'Lớp 11',
      items: ['Trải nghiệm nghề: chuyên gia, tham quan doanh nghiệp trong phạm vi được xác nhận.', 'Củng cố văn hóa và kỹ năng.'],
    },
    {
      title: 'Lớp 12',
      items: ['Lộ trình tương lai: kế hoạch học tập, thi thử tốt nghiệp, định hướng đại học / du học.', '4 đợt khảo thí/năm — kế hoạch chi tiết chờ duyệt.'],
    },
  ],
  after12: ['Đại học · Cao đẳng · Du học — theo năng lực và nguyện vọng'],
};

/** H1–H2 — Cơ sở vật chất */
export const THPT_CAMPUS = {
  h1: [
    'Cơ sở tại campus CTECH, Số 60 QL1A, xã Thường Tín — quy mô 22.000 m², 5 tòa nhà N01–N05',
    'Sơ đồ khu riêng THPT và phân luồng học sinh – sinh viên: chờ công bố',
  ],
  h2: [
    'Phòng học văn hóa có điều hòa, thiết bị trình chiếu tương tác',
    'Phòng STEM/CNTT, máy in 3D, bộ kit robot; phòng thí nghiệm Lý – Hóa – Sinh',
    'Thư viện số; sân bóng đá, sân cầu lông tầng 2 tòa N02; quảng trường',
    'Phòng lab/xưởng hệ sinh thái dùng chung theo kế hoạch — khung giờ & quy định: chờ công bố',
  ],
};

/**
 * B4 — 4 nhóm chương trình [ĐÃ CÔNG BỐ W10]. Không phải tổ hợp môn lớp 10.
 */
export const THPT_COMBOS: ThptCombo[] = [
  {
    name: 'THPT Nền tảng',
    subjects: [
      'Chương trình GDPT 2018: văn hóa, hoạt động bắt buộc, môn lựa chọn',
      '4 đợt khảo thí/năm; lớp 12 thi thử tốt nghiệp THPT',
      'Giáo viên theo sát tiến bộ từng học sinh',
    ],
    suitableFor: 'Học sinh cần nền tảng văn hóa vững và được đồng hành trong suốt ba năm THPT.',
    careerPaths: [
      'Khối xét tuyển đại học tham khảo (W8): A00, A01, B00, C00, D01',
      'Đây là tham chiếu xét ĐH, không phải danh sách tổ hợp môn lớp 10',
    ],
    activities: ['Đánh giá định kỳ theo chương trình', 'Ôn luyện và thi thử lớp 12'],
    photo: '/brochure/ctech_official/p20_02.jpg',
  },
  {
    name: 'STEM & Công nghệ thực tiễn',
    subjects: [
      'Khoa học, công nghệ, kỹ thuật, toán học',
      'Lập trình, thiết kế mô hình 3D, điều khiển robot, học qua dự án',
      'CLB Vườn Ươm; không gian trải nghiệm CVIBE.VN (theo tờ trình)',
    ],
    suitableFor: 'Học sinh yêu thích công nghệ, sáng tạo và học qua sản phẩm thực tế.',
    careerPaths: ['Định hướng ngành CNTT, kỹ thuật, khoa học trong hệ sinh thái UTECH – CTECH'],
    activities: ['Thực hành tại lab và xưởng (theo kế hoạch được duyệt)', 'Dự án STEM'],
    photo: '/brochure/ctech_official/p23_03.jpg',
  },
  {
    name: 'Ngoại ngữ & Công dân Toàn cầu',
    subjects: [
      'Tiếng Anh tăng cường (dự kiến 10–15 tiết/tuần, 3 tiết bản ngữ) — chờ duyệt',
      'Ngoại ngữ lựa chọn: Anh, Trung, Hàn, Nhật, Đức',
      'CLB ngoại ngữ & truyền thông (MC, Truyền thông)',
    ],
    suitableFor: 'Học sinh muốn mở rộng giao tiếp quốc tế và hội nhập đa văn hóa.',
    careerPaths: ['Định hướng chứng chỉ IELTS, TOEFL, HSK — không cam kết đầu ra'],
    activities: ['Giao lưu văn hóa', 'Hoạt động ngoại ngữ tại trường'],
    photo: '/brochure/ctech_official/p34_01.jpg',
  },
  {
    name: 'Kỹ năng & Hướng nghiệp sớm',
    subjects: [
      'Quy trình 3 bước: khám phá bản thân → trải nghiệm nghề → lộ trình tương lai',
      'Kỹ năng thế kỷ 21 & SEL; quản trị bản thân, thời gian, tài chính cá nhân',
      'Kết nối doanh nghiệp trong hệ sinh thái (số buổi/năm: chờ công bố)',
    ],
    suitableFor: 'Học sinh cần định hướng sớm và kỹ năng sống để tự tin chọn lộ trình sau lớp 12.',
    careerPaths: ['Đại học', 'Cao đẳng', 'Du học — tư vấn cá nhân theo năng lực'],
    activities: ['Talkshow chuyên gia', 'Ngày hội hướng nghiệp doanh nghiệp'],
    photo: '/brochure/ctech_official/p27_01.jpg',
  },
];

/** Nhóm C — Tuyển sinh lớp 10 */
export const THPT_ADMISSION = {
  /** C1 */
  quota: '470 học sinh lớp 10; tối đa 30 học sinh/lớp (đã công bố W4). Dự kiến 16 lớp — chờ xác nhận.',
  /** C2 */
  eligibility: [
    'Học sinh đã hoàn thành chương trình THCS hoặc có bằng tốt nghiệp THCS, đúng độ tuổi quy định',
    'Tuổi vào lớp 10 là 15 (trừ ngoại lệ theo quy định)',
    'Phạm vi tuyển sinh Hà Nội; học sinh ngoại tỉnh: theo điều kiện cư trú và quy định từng năm — chi tiết chờ công bố',
  ],
  /** C3 */
  methods: [
    'Phương thức 1: Xét điểm học bạ THCS kết hợp phỏng vấn đánh giá năng lực đầu vào (Toán, Ngữ văn)',
    'Phương thức 2: Xét điểm thi vào lớp 10 do Sở GD&ĐT địa phương tổ chức',
    'Ngưỡng điểm, trọng số, tiêu chí phỏng vấn: chờ công bố',
  ],
  /** C4 */
  documents: [
    '01 Phiếu đăng ký xét tuyển theo mẫu của trường',
    '01 Giấy khai sinh (bản sao có công chứng)',
    '01 Bằng tốt nghiệp THCS hoặc Giấy chứng nhận tốt nghiệp THCS tạm thời',
    '01 Học bạ THCS bản chính',
    '01 CCCD/Thẻ căn cước học sinh (bản công chứng) hoặc giấy định danh',
    '01 Phiếu báo kết quả thi vào lớp 10 THPT (nếu xét bằng điểm thi)',
    '02 ảnh 3×4, ghi họ tên và ngày sinh phía sau',
    'Giấy tờ chứng minh cư trú tại Hà Nội',
    'Giấy xác nhận ưu tiên (nếu có)',
  ],
  /** C5 */
  timeline: [{ label: 'Nhận hồ sơ', date: '01/11/2026 – 30/08/2027' }],
  /** C6 */
  howToRegister: [
    'Bước 1 — Đăng ký thông tin: điền thông tin học sinh và phụ huynh, nhận mã hồ sơ',
    'Bước 2 — Nộp hồ sơ và lệ phí 100.000 đồng/hồ sơ: trực tuyến hoặc trực tiếp tại Phòng Tuyển sinh, Số 60 QL1A, Thường Tín',
    'Bước 3 — Xét tuyển theo phương thức đã đăng ký; phỏng vấn Toán, Ngữ văn nếu áp dụng',
    'Bước 4 — Nhận kết quả qua email, SMS hoặc trực tiếp',
    'Bước 5 — Xác nhận nhập học: nộp bản gốc, hoàn tất phí',
    'Đăng ký tư vấn: https://thpthanoi.edu.vn/tuyen-sinh hoặc hotline 0963 545 099 (không phải xác nhận nhập học)',
    'Giờ tiếp nhận hồ sơ chính thức / link CTOOL: chờ công bố',
  ],
  /**
   * C7 — Lệ phí 100k đã công bố; các khoản khác dự toán nội bộ [ĐANG CHỜ DUYỆT].
   * Không dùng làm báo giá công khai (xem tuitionDisclaimer).
   */
  tuition: [
    { item: 'Lệ phí xét tuyển', amount: '100.000 đồng/hồ sơ', note: 'Đã công bố 18/11/2026 (W4)' },
    {
      item: 'Học phí học kỳ I',
      amount: 'Dự toán: 18.000.000 đồng (4,5 tháng)',
      note: 'ĐANG CHỜ PHÊ DUYỆT — không phải mức thu chính thức',
    },
    { item: 'Điều hòa, quạt, nước uống bình lọc', amount: 'Dự toán: 1.000.000 đồng/năm', note: 'Nội bộ — chờ duyệt' },
    { item: 'Đồng phục', amount: 'Dự toán: 800.000 đồng', note: 'Trả nhà cung cấp; số bộ: chờ công bố' },
    { item: 'Thẻ học sinh, phí khám sức khỏe', amount: 'Dự toán: 125.000 đồng', note: 'Chu kỳ thu: chờ công bố' },
  ],
  tuitionDisclaimer:
    'Học phí và các khoản thu khác sẽ được thông báo sau khi phê duyệt (W5). Các dòng dự toán trên không được dùng làm báo giá công khai. Học phí kỳ II, bán trú, ăn uống, sách, xe đưa đón: chờ công bố.',
  /** C8 */
  paymentPolicy: [
    'Lệ phí xét tuyển nộp khi hoàn thiện hồ sơ (đã công bố)',
    'Hoàn tất phí và hồ sơ gốc khi xác nhận nhập học',
    'Hình thức thanh toán, tài khoản, lịch đóng và hoàn phí: chờ công bố',
  ],
};

/** Nhóm D — Học bổng */
export const THPT_SCHOLARSHIP = {
  /** D1 */
  items: null as Pending<{ name: string; value: string; slots?: string; condition: string }[]>,
  /** D2 */
  otherOffers: [
    'Học phí học kỳ I năm 2027–2028: mức ưu đãi dự kiến 18.000.000 đồng — chờ duyệt; chưa công bố mức gốc và điều kiện',
    'Ưu đãi anh chị em ruột, con em cán bộ, đăng ký sớm: chờ chính sách',
  ],
  /** D3 */
  totalFund: null as Pending<string>,
};

/** Nhóm E — Đội ngũ, đời sống, thành tích */
export const THPT_LIFE = {
  /** E1 */
  teachersSummary:
    'Bộ khung Ban Giám hiệu và giáo viên cơ hữu tiếp tục đồng hành tại cơ sở mới (W9, 02/12/2026). Giáo viên giảng dạy đúng chuyên môn, có kinh nghiệm, chú trọng ôn thi lớp 12. Tổng số, cơ cấu học vị và hồ sơ tiêu biểu: chờ bổ sung.',
  featuredTeachers: null as Pending<ThptPerson[]>,
  /** E2 */
  safety: [
    'Phối hợp định kỳ giữa giáo viên chủ nhiệm và phụ huynh theo dõi học tập, sức khỏe, tâm lý (W8)',
    'Kế hoạch 4 đợt khảo thí/năm, thi thử lớp 12 — chờ duyệt chi tiết',
    'Quy trình giám thị, camera, y tế: chờ công bố',
  ],
  /** E3 */
  boarding: [
    'Căng tin và phòng nghỉ trưa điều hòa, khu nghỉ nam/nữ riêng (W6)',
    'Ký túc xá, nội trú tự nguyện theo định hướng slide — phí và đăng ký: chờ công bố',
    'Bán trú, xe đưa đón: tổ chức theo nhu cầu và điều kiện thực tế (W8)',
  ],
  /** E4 — [ĐANG CHỜ DUYỆT] danh sách CLB đã thành lập */
  clubs: [
    'Học thuật: CLB Toán, Văn học; CLB Vườn Ươm',
    'Ngoại ngữ & truyền thông: CLB Anh, Trung, Hàn, Nhật; CLB MC, Truyền thông',
    'Thể thao & nghệ thuật: bóng đá, bóng rổ, cầu lông, võ thuật/boxing, âm nhạc, sự kiện',
    'Trải nghiệm: dã ngoại, giao lưu văn hóa, thiện nguyện',
  ],
  /** E5 */
  uniformPhoto: null as Pending<string>,
  /**
   * E6 — Mục tiêu chân dung sau 3 năm (không phải thành tích có minh chứng).
   * Thành tích cụ thể: chờ bổ sung.
   */
  achievements: [
    'Giỏi kiến thức, vững ngoại ngữ — sẵn sàng cho kỳ thi',
    'Kỹ năng thế kỷ 21 & SEL — phản biện, sáng tạo, giao tiếp, trí tuệ cảm xúc',
    'Năng lực công nghệ và kết nối thực tiễn — ứng dụng AI, học đi đôi thực hành',
    'Thể chất toàn diện — thể lực, sức bền, tinh thần đồng đội',
    'Định hướng nghề nghiệp từ lớp 10 — khám phá, trải nghiệm, lộ trình tương lai',
  ],
  achievementsNote:
    'Trường có lịch sử từ 1997; năm 2026 chuyển giai đoạn mới cùng Hải Phong Group. Các mục trên là mục tiêu đào tạo, không phải thành tích đã đạt. Kết quả thi, giải HSG: chờ minh chứng.',
  /** E7 */
  testimonials: null as Pending<{ quote: string; author: string; role: string; photo?: string }[]>,
};

/** Nhóm F — Cam kết với phụ huynh [ĐANG CHỜ DUYỆT] */
export const THPT_COMMITMENTS: { title: string; body: string }[] = [
  {
    title: 'Giỏi kiến thức',
    body: 'Tổ chức dạy học theo chương trình phổ thông, đánh giá định kỳ và đồng hành với sự tiến bộ của học sinh.',
  },
  {
    title: 'Giỏi ngoại ngữ',
    body: 'Tăng cường bốn kỹ năng và thực hành giao tiếp, thuyết trình, tranh biện theo chương trình được duyệt.',
  },
  {
    title: 'Giỏi công nghệ, AI',
    body: 'Tổ chức STEM, tin học, dự án và trải nghiệm thực hành phù hợp lứa tuổi.',
  },
  {
    title: 'Phát triển kỹ năng mềm',
    body: 'Bồi dưỡng phản biện, sáng tạo, giao tiếp, hợp tác, tự lập và SEL.',
  },
  {
    title: 'Thể chất toàn diện',
    body: 'Khuyến khích rèn thể lực, sức bền, tinh thần đồng đội qua thể thao và hoạt động phù hợp.',
  },
  {
    title: 'Đồng hành định hướng tương lai',
    body: 'Hướng nghiệp từ lớp 10, tư vấn ba lộ trình đại học, cao đẳng hoặc du học theo năng lực và nguyện vọng.',
  },
];

/** Phụ lục — FAQ phụ huynh (theo V3) */
export const THPT_FAQ: { q: string; a: string }[] = [
  {
    q: 'THPT Hà Nội có gì khác biệt?',
    a: 'Mô hình THPT học trong lòng Đại học, kết hợp văn hóa với ngoại ngữ, STEM, AI, kỹ năng và hướng nghiệp từ lớp 10 — không chỉ chuẩn bị cho một kỳ thi.',
  },
  {
    q: 'Mô hình THPT trong lòng Đại học mang lại lợi ích gì?',
    a: 'Campus 22.000 m², 5 tòa nhà mở rộng cơ hội tiếp cận lab, xưởng, thư viện và lĩnh vực nghề — trong phạm vi nhà trường xác nhận.',
  },
  {
    q: 'Học lực trung bình có theo được chương trình không?',
    a: 'Nhà trường đánh giá năng lực, sự tiến bộ và thế mạnh từng học sinh; giáo viên đồng hành, khảo thí định kỳ.',
  },
  {
    q: 'Học nhiều tiếng Anh có ảnh hưởng môn văn hóa không?',
    a: 'Văn hóa vẫn là nền tảng; dự kiến 10–15 tiết Anh/tuần (3 tiết bản ngữ). Thời khóa biểu chính thức cần được xác nhận.',
  },
  {
    q: 'Học sinh có phải học cả 5 ngoại ngữ không?',
    a: 'Không mặc định học cả 5; ngoại ngữ, thời lượng và hình thức lựa chọn theo chương trình chính thức.',
  },
  {
    q: 'Nhà trường quản lý và theo sát kết quả học tập thế nào?',
    a: 'Tối đa 30 học sinh/lớp; định hướng giáo viên đồng hành, 4 đợt khảo thí/năm, lớp 12 thi thử tốt nghiệp — kế hoạch chi tiết chờ duyệt.',
  },
  {
    q: 'Sau 3 năm, học sinh nhận được những gì?',
    a: 'Hướng tới 5 đảm bảo toàn diện và định hướng nghề nghiệp — đây là mục tiêu đào tạo, không phải thành tích đã đạt.',
  },
  {
    q: 'Cam kết 100% chuyển tiếp được hiểu như thế nào?',
    a: 'Hệ sinh thái hỗ trợ ba lộ trình đại học, cao đẳng, du học; tuyển thẳng/chuyển tiếp tuân theo điều kiện chính thức từng chương trình.',
  },
  {
    q: 'Học phí bao nhiêu? Có phát sinh thêm chi phí không?',
    a: 'Lệ phí xét tuyển: 100.000 đồng/hồ sơ (đã công bố). Học phí và khoản khác thông báo sau phê duyệt; không dùng dự toán nội bộ làm báo giá.',
  },
  {
    q: 'Điều kiện xét tuyển là gì?',
    a: 'Hoàn thành THCS, đúng độ tuổi. Hai phương thức: xét học bạ + phỏng vấn Toán, Văn; hoặc xét điểm thi lớp 10 do Sở GD&ĐT tổ chức.',
  },
];

/**
 * Poster thương hiệu: tạm dùng bộ ảnh campus chung của CTECH (đã xóa chữ),
 * câu chữ trung tính. Thay bằng poster THPT khi có nhóm G7.
 */
export const THPT_POSTERS: ThptPoster[] = [
  {
    src: '/brochure/ctech_env_creative.jpg?v=8',
    alt: 'Môi trường học tập năng động',
    tone: 'gold',
    top: '11%',
    lines: [
      { text: 'MÔI TRƯỜNG', kind: 'strong' },
      { text: 'NĂNG ĐỘNG', kind: 'span' },
    ],
    footLabel: 'MÔI TRƯỜNG NĂNG ĐỘNG',
  },
  {
    src: '/brochure/ctech_shine_together.jpg?v=8',
    alt: 'Cùng nhau toả sáng',
    tone: 'green',
    top: '11%',
    lines: [
      { text: 'CÙNG NHAU', kind: 'strong' },
      { text: 'TOẢ SÁNG', kind: 'span' },
    ],
    footLabel: 'CÙNG NHAU TOẢ SÁNG',
  },
  {
    src: '/brochure/ctech_practice_today.jpg?v=8',
    alt: 'Trải nghiệm thực hành',
    tone: 'gold',
    top: '13%',
    lines: [
      { text: 'TRẢI NGHIỆM', kind: 'strong' },
      { text: 'HÔM NAY', kind: 'span' },
    ],
    footLabel: 'TRẢI NGHIỆM HÔM NAY',
  },
  {
    src: '/brochure/ctech_combat_future.jpg?v=8',
    alt: 'Vững bước tương lai',
    tone: 'green',
    top: '12%',
    lines: [
      { text: 'VỮNG BƯỚC', kind: 'strong' },
      { text: 'TƯƠNG LAI', kind: 'span' },
    ],
    footLabel: 'VỮNG BƯỚC TƯƠNG LAI',
  },
  {
    src: '/brochure/ctech_scholar_diversity.jpg?v=8',
    alt: 'Học bổng đa dạng',
    tone: 'gold',
    top: '3%',
    lines: [
      { text: 'CHƯƠNG TRÌNH', kind: 'lead' },
      { text: 'HỌC BỔNG', kind: 'strong' },
      { text: 'ĐA DẠNG', kind: 'span' },
    ],
    footLabel: 'HỌC BỔNG ĐA DẠNG',
  },
  {
    src: '/brochure/ctech_intl_open.jpg?v=8',
    alt: 'Hội nhập quốc tế',
    tone: 'green',
    top: '3%',
    lines: [
      { text: 'CƠ HỘI', kind: 'lead' },
      { text: 'HỘI NHẬP', kind: 'strong' },
      { text: 'QUỐC TẾ', kind: 'span' },
    ],
    footLabel: 'CƠ HỘI HỘI NHẬP QUỐC TẾ',
  },
];