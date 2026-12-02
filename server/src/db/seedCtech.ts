export interface SeedMajor {
  slug: string;
  name: string;
  group_name: string;
  faculty_name: string;
  degree: string;
  duration: string;
  tuition: string;
  description: string;
  image_url: string;
  curriculum: string[];
  career_paths: string[];
}

export const SEED_MAJORS: SeedMajor[] = [
  {
    "slug": "01-cong-ngh-thong-tin-ng-dung-ph-n-m-m",
    "name": "Công nghệ thông tin (Ứng dụng phần mềm)",
    "group_name": "Công nghệ thông tin",
    "faculty_name": "Khoa 1: Công nghệ thông tin",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo nhân lực thực hành CNTT làm chủ kỹ thuật lập trình, quản trị dữ liệu, an toàn mạng và xây dựng các giải pháp ứng dụng phục vụ vận hành, thương mại điện tử và số hóa doanh nghiệp.",
    "image_url": "/brochure/ctech_majors/01_cntt_pm.jpg",
    "curriculum": [
      "Lập trình & Cơ sở dữ liệu: Cấu trúc dữ liệu & Giải thuật, Hệ quản trị CSDL SQL Server và MySQL, Lập trình hướng đối tượng, Lập trình C#, Lập trình Java.",
      "Ứng dụng Web & Hệ thống: Thiết kế Web, Lập trình Web mã nguồn mở (PHP), Quản lý dự án CNTT, An toàn & Bảo mật thông tin, Phân tích thiết kế hệ thống.",
      "Chuyên môn mũi nhọn tự chọn: Phát triển ứng dụng trên thiết bị di động & Lập trình Game Mobile HOẶC Quản trị Web/Mail Server & Dự án xây dựng Website bán hàng."
    ],
    "career_paths": [
      "Lập trình viên Web/Mobile",
      "Kỹ thuật viên phát triển phần mềm ứng dụng",
      "Chuyên viên kiểm thử phần mềm (Tester)",
      "Quản trị hệ thống mạng và cơ sở dữ liệu doanh nghiệp."
    ]
  },
  {
    "slug": "02-l-p-trinh-may-tinh",
    "name": "Lập trình máy tính",
    "group_name": "Công nghệ thông tin",
    "faculty_name": "Khoa 1: Công nghệ thông tin",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo chuyên viên kỹ thuật phần mềm nắm vững quy trình sản xuất phần mềm khép kín: từ tiếp nhận bài toán, xây dựng thuật toán, viết mã lệnh, kiểm thử đến triển khai hệ thống an toàn trên môi trường mạng.",
    "image_url": "/brochure/ctech_majors/02_lap_trinh.jpg",
    "curriculum": [
      "Nền tảng kỹ thuật phần mềm: Kiến trúc máy tính, Cấu trúc dữ liệu & Giải thuật, Mạng máy tính, An toàn và Bảo mật thông tin.",
      "Kỹ thuật lập trình chuyên sâu: Lập trình C#, Lập trình Java nâng cao, Lập trình Web Client/Server, Hệ quản trị cơ sở dữ liệu quan hệ.",
      "Dự án thực tế: Lập trình ứng dụng di động, Lập trình Game Mobile, Thực hành quy trình kiểm thử và Quản lý dự án công nghệ thông tin."
    ],
    "career_paths": [
      "Lập trình viên Backend/Frontend",
      "Chuyên viên phát triển ứng dụng di động",
      "Nhân viên kiểm thử phần mềm",
      "Quản trị hệ thống website và mạng nội bộ."
    ]
  },
  {
    "slug": "03-thi-t-k-d-hoa",
    "name": "Thiết kế đồ họa",
    "group_name": "Công nghệ thông tin",
    "faculty_name": "Khoa 1: Công nghệ thông tin",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo cử nhân thiết kế kết hợp mỹ thuật ứng dụng với công nghệ phần mềm đồ họa hiện đại, tạo ra các sản phẩm nhận diện thương hiệu, ấn phẩm truyền thông, bao bì in ấn và đồ họa chuyển động.",
    "image_url": "/brochure/ctech_majors/03_thiet_ke_dh.jpg",
    "curriculum": [
      "Mỹ thuật cơ sở & Tạo hình: Hình họa, Nghệ thuật chữ (Typography), Cơ sở tạo hình, Màu sắc, Cơ sở văn hóa Việt Nam.",
      "Bộ công cụ đồ họa chuyên nghiệp: Adobe Photoshop, Adobe Illustrator, Adobe InDesign, Kỹ thuật nhiếp ảnh, Chế bản in ấn.",
      "Ứng dụng thương mại & Đa phương tiện: Thiết kế Logo, Bộ nhận diện thương hiệu, Thiết kế bao bì, Thiết kế ấn phẩm sự kiện, Biên tập & Kỹ xảo Video, Đồ họa 3D, Đồ họa chuyển động."
    ],
    "career_paths": [
      "Chuyên viên thiết kế nhận diện thương hiệu",
      "Họa sĩ minh họa số",
      "Chuyên viên thiết kế quảng cáo & in ấn",
      "Thiết kế bao bì sản phẩm",
      "Biên tập viên kỹ xảo video và đồ họa chuyển động."
    ]
  },
  {
    "slug": "04-cong-ngh-o-to",
    "name": "Công nghệ ô tô",
    "group_name": "Công nghệ ô tô",
    "faculty_name": "Khoa 2: Công nghệ ô tô",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo Kỹ sư thực hành có năng lực kiểm tra, chẩn đoán, bảo dưỡng và đại tu toàn diện các hệ thống động cơ, khung gầm, điện – điện tử ô tô; đón đầu công nghệ ô tô điện và xe thông minh.",
    "image_url": "/brochure/ctech_majors/04_cong_nghe_oto.jpg",
    "curriculum": [
      "Cơ sở kỹ thuật: Vẽ kỹ thuật & AutoCAD ô tô, Dung sai đo kiểm, Vật liệu công nghiệp, Điện – điện tử ô tô, Nguội – Hàn cơ bản.",
      "Bảo dưỡng hệ thống cốt lõi: Động cơ xăng, Diesel, hệ thống phun dầu điện tử CRDi, Hộp số tự động, Hệ thống truyền lực, Treo – Lái – Phanh, Điều hòa không khí ô tô.",
      "Công nghệ chẩn đoán hiện đại: Kỹ thuật chẩn đoán quét lỗi chuyên sâu, Mạng giao tiếp CAN trên xe, Bảo dưỡng sửa chữa ô tô điện, Ứng dụng công nghệ AI trên ô tô."
    ],
    "career_paths": [
      "Kỹ thuật viên bảo dưỡng & sửa chữa ô tô (xe xăng",
      "xe điện)",
      "Cố vấn dịch vụ khách hàng",
      "Kỹ thuật viên chẩn đoán điện ô tô",
      "Giám định viên xe",
      "Quản lý xưởng dịch vụ."
    ]
  },
  {
    "slug": "05-vi-mach-ban-d-n",
    "name": "Vi mạch bán dẫn",
    "group_name": "Điện - điện tử và vi mạch bán dẫn",
    "faculty_name": "Khoa 3: Điện - điện tử và vi mạch bán dẫn",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo kỹ thuật viên làm việc trong chuỗi cung ứng sản xuất bán dẫn: từ thiết kế logic, mô phỏng kiểm thử vi mạch đến công nghệ phòng sạch và đóng gói linh kiện điện tử.",
    "image_url": "/brochure/ctech_majors/05_vi_mach.jpg",
    "curriculum": [
      "Cơ sở vi điện tử: Linh kiện điện tử, Kỹ thuật xung số, Vi điều khiển, Kiến trúc máy tính, Mạch điện tử tiên tiến.",
      "Thiết kế & Lập trình phần cứng: CAD/CAM vi mạch, Thiết bị logic khả trình (FPGA), Viết mã RTL, Đồ án thiết kế vi mạch, Đồ án FPGA.",
      "Công nghệ sản xuất bán dẫn: Kỹ thuật phòng sạch, Công nghệ đóng gói vi điện tử, Công nghệ Nano & Micro, Hệ cơ điện tử vi mô MEMS, Hệ thống chip SoC."
    ],
    "career_paths": [
      "Kỹ thuật viên vận hành dây chuyền sản xuất chip bán dẫn",
      "Kỹ thuật viên kiểm thử vi mạch",
      "Kỹ thuật viên lập trình thiết kế bo mạch FPGA/RTL",
      "Kỹ thuật viên quản lý phòng sạch và đóng gói linh kiện."
    ]
  },
  {
    "slug": "06-cong-ngh-ky-thu-t-co-di-n-t",
    "name": "Công nghệ kỹ thuật Cơ điện tử",
    "group_name": "Điện - điện tử và vi mạch bán dẫn",
    "faculty_name": "Khoa 3: Điện - điện tử và vi mạch bán dẫn",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo Kỹ sư thực hành kết hợp cơ khí chính xác, mạch điện tử và điều khiển tự động; chuyên vận hành, lắp đặt và bảo trì các hệ thống sản xuất tự động trong nhà máy hiện đại.",
    "image_url": "/brochure/ctech_majors/06_co_dien_tu.jpg",
    "curriculum": [
      "Cơ sở kỹ thuật tích hợp: Điện kỹ thuật, Đo lường điện tử, Điện tử cơ bản, Lập trình C, Gia công nguội, Lắp đặt điện.",
      "Điều khiển & Cảm biến: Cảm biến công nghiệp, Điều khiển điện khí nén – thủy lực, Điện tử công suất, Kỹ thuật vi điều khiển.",
      "Tự động hóa tích hợp: Lập trình PLC cơ bản & nâng cao, Gia công trên máy CNC, Robot công nghiệp, Vận hành mô-đun sản xuất linh hoạt MPS."
    ],
    "career_paths": [
      "Kỹ thuật viên lắp ráp – vận hành hệ thống cơ điện tử",
      "Kỹ thuật viên lập trình robot công nghiệp",
      "Kỹ thuật viên gia công CNC",
      "Kỹ thuật viên bảo trì dây chuyền sản xuất tự động."
    ]
  },
  {
    "slug": "07-cong-ngh-ky-thu-t-di-u-khi-n-t-d-ng-hoa",
    "name": "Công nghệ kỹ thuật Điều khiển & Tự động hóa",
    "group_name": "Điện - điện tử và vi mạch bán dẫn",
    "faculty_name": "Khoa 3: Điện - điện tử và vi mạch bán dẫn",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo chuyên gia điều khiển hệ thống; làm chủ kỹ thuật thiết kế mạch, lập trình PLC, đấu nối tủ điện và vận hành dây chuyền sản xuất tự động trong công nghiệp.",
    "image_url": "/brochure/ctech_majors/07_tu_dong_hoa.jpg",
    "curriculum": [
      "Cơ sở điện – điện tử: An toàn điện, Điện kỹ thuật, Đo lường điện tử, Kỹ thuật số, Lập trình C, Vẽ kỹ thuật điện máy tính.",
      "Lập trình & Truyền thông công nghiệp: Kỹ thuật cảm biến, Điện khí nén thủy lực, Lập trình PLC cơ bản & nâng cao, Bộ điều khiển lập trình cỡ nhỏ LOGO, Mạng truyền thông công nghiệp.",
      "Thi công hệ thống điện: Lắp đặt điện công nghiệp, Trang bị điện nhà máy, Xử lý sự cố dây chuyền sản xuất tự động."
    ],
    "career_paths": [
      "Kỹ thuật viên lập trình điều khiển tự động hóa",
      "Kỹ thuật viên thiết kế và lắp ráp tủ điện công nghiệp",
      "Nhân viên bảo trì tự động hóa tại các nhà máy FDI",
      "Chuyên viên kinh doanh thiết bị kỹ thuật."
    ]
  },
  {
    "slug": "08-cong-ngh-ky-thu-t-di-n-di-n-t",
    "name": "Công nghệ kỹ thuật Điện, điện tử",
    "group_name": "Điện - điện tử và vi mạch bán dẫn",
    "faculty_name": "Khoa 3: Điện - điện tử và vi mạch bán dẫn",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo Kỹ sư thực hành chuyên sâu về thiết kế và sửa chữa bo mạch điện tử, bảo trì thiết bị điện tử công nghiệp và thi công mạng lưới phân phối điện.",
    "image_url": "/brochure/ctech_majors/08_dien_dien_tu.jpg",
    "curriculum": [
      "Cơ sở kỹ thuật: Đo lường điện tử, An toàn điện, Lắp đặt & Vận hành máy điện, Linh kiện điện tử, Kỹ thuật xung – số.",
      "Kỹ năng chuyên môn: Thiết kế & Lắp ráp mạch điện tử, Vận hành cảm biến, Điều khiển điện khí nén, Lập trình vi điều khiển, Lập trình PLC, Sửa chữa Board mạch điện tử công nghiệp, CAD trong kỹ thuật điện.",
      "Hệ thống công nghiệp: Trang bị điện cho máy sản xuất, Lắp đặt bộ biến đổi công suất, Xử lý sự cố hệ thống công nghiệp."
    ],
    "career_paths": [
      "Kỹ thuật viên bảo trì hệ thống điện nhà máy",
      "Kỹ thuật viên sửa chữa bo mạch điện tử công nghiệp",
      "Nhân viên vận hành trạm phân phối điện",
      "Tự nhận thầu thi công hoặc mở cơ sở dịch vụ kỹ thuật."
    ]
  },
  {
    "slug": "09-c-t-got-kim-loai-co-khi-cnc",
    "name": "Cắt gọt kim loại (Cơ khí CNC)",
    "group_name": "Điện - điện tử và vi mạch bán dẫn",
    "faculty_name": "Khoa 3: Điện - điện tử và vi mạch bán dẫn",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo thợ kỹ thuật bậc cao và cán bộ phân xưởng làm chủ kỹ thuật gia công cơ khí chính xác: gia công tiện, phay vạn năng và lập trình gia công trên các máy CNC hiện đại.",
    "image_url": "/brochure/ctech_majors/09_cnc.jpg",
    "curriculum": [
      "Cơ sở cơ khí: Vẽ kỹ thuật cơ khí, Dung sai lắp ghép, Cơ kỹ thuật, Nguyên lý cắt & Dao cắt kim loại, Máy cắt.",
      "Gia công truyền thống & Đặc biệt: Nguội cơ bản, Hàn cắt kim loại tấm, Tiện cơ bản & nâng cao, Phay cơ bản & nâng cao, Gia công mài phẳng/mài tròn, Gia công tia lửa điện (EDM), Thiết kế đồ gá.",
      "Gia công CNC cao cấp: Thiết kế quy trình công nghệ CAD/CAM, Tiện CNC cơ bản & nâng cao, Phay CNC cơ bản & nâng cao."
    ],
    "career_paths": [
      "Kỹ thuật viên lập trình và vận hành máy CNC",
      "Thợ tiện – phay cơ khí bậc cao",
      "Cán bộ lập quy trình công nghệ CAD/CAM",
      "Tổ trưởng sản xuất tại các nhà máy cơ khí chế tạo."
    ]
  },
  {
    "slug": "10-ch-tao-thi-t-bi-co-khi",
    "name": "Chế tạo thiết bị cơ khí",
    "group_name": "Điện - điện tử và vi mạch bán dẫn",
    "faculty_name": "Khoa 3: Điện - điện tử và vi mạch bán dẫn",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo cán bộ kỹ thuật thi công và chế tạo các kết cấu kim loại công nghiệp: khai triển phôi tấm, gia công kết cấu thép nhà tiền chế, bồn bể áp lực, silo chứa và hệ thống băng tải.",
    "image_url": "/brochure/ctech_majors/10_che_tao_ck.jpg",
    "curriculum": [
      "Cơ sở & Thiết kế: Vẽ kỹ thuật cơ khí, AutoCAD, Dung sai đo lường, Vật liệu cơ khí, Công nghệ gia công kim loại, Quản lý tổ chức sản xuất.",
      "Công nghệ cắt & Hàn kết cấu: Khai triển kim loại tấm, Cắt kim loại tấm bằng Oxy-khí cháy & Hồ quang Plasma, Hàn hồ quang que (SMAW), Hàn khí, Hàn MIG/MAG, Hàn TIG.",
      "Chế tạo thiết bị: Tiện – Phay cơ bản, Tiện – Phay CNC, Mô hình hóa sản phẩm, Tính toán kết cấu thép, Tính toán thiết kế băng tải công nghiệp, Thiết kế bun ke – silô."
    ],
    "career_paths": [
      "Cán bộ kỹ thuật chế tạo kết cấu thép",
      "Thợ hàn công nghệ cao",
      "Cán bộ khai triển phôi kim loại tấm",
      "Tổ trưởng sản xuất tại các nhà máy cơ khí chế tạo và nhà máy xi măng",
      "nhiệt điện."
    ]
  },
  {
    "slug": "11-quan-tri-kinh-doanh",
    "name": "Quản trị kinh doanh",
    "group_name": "Kinh tế, du lịch và truyền thông",
    "faculty_name": "Khoa 4: Kinh tế, du lịch và truyền thông",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo cử nhân thực hành có năng lực tổ chức bán hàng, quản lý nhân sự, kiểm soát tài chính và điều hành tác nghiệp tại các cơ sở kinh doanh, doanh nghiệp vừa và nhỏ.",
    "image_url": "/brochure/ctech_majors/11_qtkd.jpg",
    "curriculum": [
      "Nền tảng kinh tế: Kinh tế học, Pháp luật kinh tế, Toán kinh tế, Nguyên lý kế toán, Marketing căn bản, Tiếng Anh kinh tế.",
      "Nghiệp vụ vận hành: Quản trị tài chính doanh nghiệp, Quản trị tác nghiệp, Quản trị nhân sự, Quản trị bán hàng, Nghiệp vụ kinh doanh ngoại thương.",
      "Kỹ năng thực chiến: Giao tiếp & Đàm phán kinh doanh, Kỹ thuật soạn thảo văn bản quản lý, Kiến tập quản trị doanh nghiệp, Thực hành dự án kinh doanh."
    ],
    "career_paths": [
      "Chuyên viên phòng kinh doanh",
      "Quản lý cửa hàng/chuỗi bán lẻ",
      "Thư ký ban giám đốc",
      "Chuyên viên phòng nhân sự",
      "Khởi sự kinh doanh tự thân."
    ]
  },
  {
    "slug": "12-marketing",
    "name": "Marketing",
    "group_name": "Kinh tế, du lịch và truyền thông",
    "faculty_name": "Khoa 4: Kinh tế, du lịch và truyền thông",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo nhân sự tiếp thị am hiểu hành vi người tiêu dùng, thành thạo công cụ tiếp thị kỹ thuật số (Digital Marketing) và tổ chức các chiến dịch truyền thông đa kênh cho thương hiệu.",
    "image_url": "/brochure/ctech_majors/12_marketing.jpg",
    "curriculum": [
      "Nền tảng tiếp thị: Kinh tế vi mô, Marketing căn bản, Quản trị marketing, Quản trị kênh phân phối, Hành vi khách hàng.",
      "Tiếp thị kỹ thuật số (Digital): Nghiên cứu marketing, Truyền thông marketing tích hợp (IMC), E-Marketing, Thương mại điện tử, Phân tích dữ liệu tiếp thị.",
      "Kỹ năng bổ trợ: Kỹ năng mềm, Tiếng Anh chuyên ngành Marketing, Nghiệp vụ chăm sóc khách hàng."
    ],
    "career_paths": [
      "Chuyên viên Digital Marketing",
      "Chuyên viên sáng tạo nội dung (Content Creator)",
      "Chuyên viên quản lý nhãn hàng",
      "Nhân viên nghiên cứu thị trường",
      "Chuyên viên chăm sóc khách hàng."
    ]
  },
  {
    "slug": "13-logistics",
    "name": "Logistics",
    "group_name": "Kinh tế, du lịch và truyền thông",
    "faculty_name": "Khoa 4: Kinh tế, du lịch và truyền thông",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo cử nhân thực hành am hiểu toàn diện quy trình giao nhận vận tải quốc tế: thủ tục hải quan, xử lý chứng từ xuất nhập khẩu, quản trị kho hàng và thu mua toàn cầu.",
    "image_url": "/brochure/ctech_majors/13_logistics.jpg",
    "curriculum": [
      "Nền tảng chuỗi cung ứng: Logistics căn bản, Chuỗi cung ứng cơ bản, Kinh tế quốc tế, Quản trị học, Kinh tế vi mô.",
      "Nghiệp vụ xuất nhập khẩu & Kho vận: Vận tải và giao nhận hàng hóa XNK, Nghiệp vụ kinh doanh XNK, Thủ tục hải quan, Nghiệp vụ quản lý kho hàng, Thu mua trong logistics, Vận tải đa phương thức.",
      "Kỹ thuật chuyên ngành: Thanh toán quốc tế, Tiếng Anh chuyên ngành Logistics, Hệ thống thông tin logistics, Phân tích và thiết kế hệ thống logistics."
    ],
    "career_paths": [
      "Nhân viên chứng từ xuất nhập khẩu (Docs)",
      "Nhân viên hiện trường hải quan (Ops)",
      "Nhân viên điều độ vận tải & kho bãi",
      "Chuyên viên thu mua (Procurement)",
      "Nhân viên kinh doanh cước vận tải (Logistics Sales)."
    ]
  },
  {
    "slug": "14-quan-h-cong-chung-pr",
    "name": "Quan hệ công chúng (PR)",
    "group_name": "Kinh tế, du lịch và truyền thông",
    "faculty_name": "Khoa 4: Kinh tế, du lịch và truyền thông",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo chuyên viên truyền thông đối ngoại; có năng lực xây dựng hình ảnh thương hiệu, tổ chức sự kiện chuyên nghiệp, quản trị mạng xã hội và xử lý quan hệ báo chí.",
    "image_url": "/brochure/ctech_majors/14_pr.jpg",
    "curriculum": [
      "Nền tảng đối ngoại: Kỹ năng giao tiếp, Kỹ năng trình bày trước công chúng, Văn hóa truyền thông, Quản trị thương hiệu, Đạo đức báo chí.",
      "Sản xuất truyền thông đa phương tiện: Kỹ thuật nhiếp ảnh & quay video, Kỹ năng dẫn chương trình (MC), Tin học chuyên ngành Photoshop & InDesign, Tổ chức sản xuất chương trình phát thanh.",
      "Quản trị chiến dịch PR: Tổ chức sự kiện (Event), Digital Marketing, Truyền thông xã hội, Tác phẩm báo mạng điện tử, Thực tập doanh nghiệp."
    ],
    "career_paths": [
      "Chuyên viên Quan hệ công chúng (PR)",
      "Chuyên viên tổ chức sự kiện",
      "Người dẫn chương trình (MC)",
      "Chuyên viên truyền thông nội bộ",
      "Phóng viên/Biên tập viên truyền thông số."
    ]
  },
  {
    "slug": "15-truy-n-thong-da-phuong-ti-n",
    "name": "Truyền thông đa phương tiện",
    "group_name": "Kinh tế, du lịch và truyền thông",
    "faculty_name": "Khoa 4: Kinh tế, du lịch và truyền thông",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo nhà sáng tạo nội dung số toàn năng: kết hợp thẩm mỹ hình ảnh với công nghệ để sản xuất các sản phẩm video, âm thanh, kỹ xảo điện ảnh và quản trị truyền thông mạng xã hội.",
    "image_url": "/brochure/ctech_majors/15_truyen_thong.jpg",
    "curriculum": [
      "Mỹ thuật & Đồ họa: Mỹ thuật cơ bản, Photoshop, Thiết kế minh họa Illustrator, Nghệ thuật chữ, Dàn trang InDesign, Thiết kế bao bì.",
      "Quy trình làm phim & Video: Kịch bản và kịch bản phân cảnh, Kỹ thuật nhiếp ảnh, Kỹ thuật quay phim, Xử lý hậu kỳ, Thiết kế dựng phim, Thiết kế kỹ xảo hình ảnh (VFX).",
      "Công nghệ tương tác & 3D: Thiết kế giao diện trải nghiệm người dùng (UI/UX), Thiết kế 3D cơ bản, Thiết kế 3D với Autodesk Maya và ZBrush."
    ],
    "career_paths": [
      "Biên tập viên dựng phim (Video Editor)",
      "Chuyên viên kỹ xảo hình ảnh",
      "Chuyên viên sáng tạo nội dung số (Content Creator)",
      "Quản trị mạng xã hội",
      "Đạo diễn hình ảnh/Quay phim."
    ]
  },
  {
    "slug": "16-hu-ng-d-n-du-lich",
    "name": "Hướng dẫn du lịch",
    "group_name": "Kinh tế, du lịch và truyền thông",
    "faculty_name": "Khoa 4: Kinh tế, du lịch và truyền thông",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo cử nhân thực hành hướng dẫn du lịch am hiểu văn hóa lịch sử, thành thạo kỹ năng thuyết minh tuyến điểm, điều hành tour và xử lý tình huống chuyên nghiệp cho du khách trong và ngoài nước.",
    "image_url": "/brochure/ctech_majors/16_du_lich.jpg",
    "curriculum": [
      "Cơ sở văn hóa: Tổng quan du lịch, Tâm lý và kỹ năng giao tiếp trong du lịch, Tiến trình lịch sử Việt Nam, Lịch sử văn minh thế giới, Văn hóa Việt Nam.",
      "Nghiệp vụ lữ hành: Tuyến điểm du lịch Việt Nam, Hệ thống di tích & danh thắng, Nghiệp vụ hướng dẫn & Thực hành tour, Nghiệp vụ lữ hành & Thực hành điều hành tour, Marketing du lịch, Tổ chức sự kiện.",
      "Ngoại ngữ & Nghiệp vụ hỗ trợ: 2 học phần Ngoại ngữ chuyên ngành, Nghiệp vụ lễ tân, Văn hóa ẩm thực."
    ],
    "career_paths": [
      "Hướng dẫn viên du lịch nội địa & quốc tế",
      "Chuyên viên điều hành tour (Tour Operator)",
      "Chuyên viên kinh doanh lữ hành",
      "Trưởng đoàn du lịch nước ngoài (Tour Leader)",
      "Quản lý điểm tham quan."
    ]
  },
  {
    "slug": "17-ky-thu-t-ch-bi-n-mon-an",
    "name": "Kỹ thuật chế biến món ăn",
    "group_name": "Kinh tế, du lịch và truyền thông",
    "faculty_name": "Khoa 4: Kinh tế, du lịch và truyền thông",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo đầu bếp chuyên nghiệp làm chủ bí quyết chế biến các món ăn Á, Âu, món Việt, kỹ thuật làm bánh, pha chế thức uống và phương pháp quản trị bếp nhà hàng – khách sạn tiêu chuẩn sao.",
    "image_url": "/brochure/ctech_majors/17_che_bien_mon.jpg",
    "curriculum": [
      "Cơ sở ẩm thực: Sinh lý dinh dưỡng, Thương phẩm & An toàn thực phẩm, Văn hóa ẩm thực, Vệ sinh an toàn lao động trong bếp.",
      "Kỹ thuật chế biến món: Kỹ thuật tỉa hoa rau củ, Kỹ thuật chế biến món ăn Việt Nam, Món ăn Á, Món ăn Âu, Bánh Á, Bánh Âu, Món chay, Món ăn đãi tiệc.",
      "Nghiệp vụ & Quản lý: Xây dựng thực đơn, Hạch toán định mức chi phí (Food Cost), Nghiệp vụ Bar & Nhà hàng, Quản trị tác nghiệp và điều hành bếp."
    ],
    "career_paths": [
      "Đầu bếp chính (Bếp Á",
      "Bếp Âu",
      "Bếp Việt",
      "Bếp Bánh)",
      "Bếp trưởng điều hành",
      "Quản trị bộ phận ẩm thực (F&B)",
      "Chuyên viên tư vấn thực đơn tiệc",
      "Tự mở cơ sở kinh doanh ăn uống."
    ]
  },
  {
    "slug": "18-di-u-du-ng",
    "name": "Điều dưỡng",
    "group_name": "Chăm sóc sức khỏe",
    "faculty_name": "Khoa 5: Chăm sóc sức khỏe",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo Điều dưỡng viên có y đức chuẩn mực, làm chủ các quy trình kỹ thuật chăm sóc sức khỏe toàn diện, phục hồi chức năng và hỗ trợ bác sĩ điều trị người bệnh.",
    "image_url": "/brochure/ctech_majors/18_dieu_duong.jpg",
    "curriculum": [
      "Y học cơ sở: Giải phẫu – Sinh lý, Dược lý, Hóa sinh, Vi sinh – Ký sinh trùng, Sinh lý bệnh, Dinh dưỡng – Tiết chế.",
      "Kỹ thuật điều dưỡng: Điều dưỡng cơ sở 1 & 2, Kiểm soát nhiễm khuẩn, Quản lý điều dưỡng.",
      "Chăm sóc chuyên khoa: Chăm sóc người bệnh Nội, Ngoại, Sản, Nhi, Truyền nhiễm, Người cao tuổi, Tâm thần, Y học cổ truyền & Phục hồi chức năng.",
      "8 học phần thực tập lâm sàng tại các bệnh viện lớn."
    ],
    "career_paths": [
      "Điều dưỡng viên tại các bệnh viện công lập và tư nhân",
      "phòng khám đa khoa",
      "trung tâm y tế dự phòng",
      "viện dưỡng lão",
      "phòng y tế học đường và doanh nghiệp."
    ]
  },
  {
    "slug": "19-y-si-da-khoa",
    "name": "Y sĩ đa khoa",
    "group_name": "Chăm sóc sức khỏe",
    "faculty_name": "Khoa 5: Chăm sóc sức khỏe",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo người hành nghề y tế có năng lực thăm khám, chẩn đoán, điều trị các bệnh thông thường và xử trí cấp cứu ban đầu ở tuyến y tế cơ sở; kết hợp y học hiện đại và y học cổ truyền.",
    "image_url": "/brochure/ctech_majors/19_y_si.jpg",
    "curriculum": [
      "Y học cơ sở: Giải phẫu – Sinh lý, Dược lý, Vi sinh – Ký sinh trùng, Sinh lý bệnh – Miễn dịch, Chẩn đoán hình ảnh, Điều dưỡng cơ sở & Cấp cứu ban đầu.",
      "Bệnh học & Điều trị: Bệnh học Nội khoa, Bệnh học Ngoại khoa, Sức khỏe trẻ em, Sức khỏe sinh sản, Dịch tễ học & Bệnh truyền nhiễm, Y học gia đình, Bệnh chuyên khoa (Mắt, Tai Mũi Họng, Răng Hàm Mặt, Da liễu).",
      "Y học cổ truyền & Lâm sàng: Y học cổ truyền & Phục hồi chức năng, chuỗi các đợt thực tập lâm sàng bệnh viện."
    ],
    "career_paths": [
      "Y sĩ thăm khám và điều trị tại Trạm y tế xã/phường",
      "Trung tâm y tế huyện",
      "Phòng khám đa khoa tư nhân",
      "Cán bộ y tế cơ quan/trường học/doanh nghiệp."
    ]
  },
  {
    "slug": "20-cham-soc-s-c-dep",
    "name": "Chăm sóc sắc đẹp",
    "group_name": "Chăm sóc sức khỏe",
    "faculty_name": "Khoa 5: Chăm sóc sức khỏe",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo chuyên gia chăm sóc sắc đẹp và trị liệu thẩm mỹ: chăm sóc da mặt, da toàn thân, massage bấm huyệt, nghệ thuật trang điểm, vẽ móng, nối mi và kỹ năng vận hành Spa chuyên nghiệp.",
    "image_url": "/brochure/ctech_majors/20_sac_dep.jpg",
    "curriculum": [
      "Khoa học thẩm mỹ: Vệ sinh phòng bệnh, Hóa mỹ phẩm, Vệ sinh an toàn lao động, Khoa học cơ thể người, Dinh dưỡng & vận động.",
      "Kỹ thuật dịch vụ Spa: Kỹ thuật massage y học cổ truyền, Kỹ thuật chăm sóc da cơ bản & chuyên sâu, Chăm sóc da toàn thân, Kỹ thuật trang điểm, Kỹ thuật chăm sóc móng, Kỹ thuật nối mi.",
      "Chuyên sâu & Quản trị: Kỹ thuật phun xăm thẩm mỹ, Thiết lập – vận hành và quản trị cơ sở chăm sóc sắc đẹp."
    ],
    "career_paths": [
      "Kỹ thuật viên chăm sóc da & điều trị da thẩm mỹ",
      "Chuyên viên trang điểm (Makeup Artist)",
      "Kỹ thuật viên phun xăm thẩm mỹ",
      "Quản lý viện thẩm mỹ/Spa",
      "Tự mở cơ sở làm đẹp."
    ]
  },
  {
    "slug": "21-cnkt-hoa-hoc-dinh-hu-ng-hoa-sinh-y-hoc",
    "name": "CNKT Hóa học (Định hướng Hóa sinh y học)",
    "group_name": "Chăm sóc sức khỏe",
    "faculty_name": "Khoa 5: Chăm sóc sức khỏe",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo kỹ thuật viên phân tích và kiểm nghiệm; làm chủ các kỹ thuật xét nghiệm hóa sinh, huyết học, vi sinh phục vụ chẩn đoán y khoa, kiểm định dược phẩm, mỹ phẩm và an toàn thực phẩm.",
    "image_url": "/brochure/ctech_majors/21_hoa_hoc.jpg",
    "curriculum": [
      "Cơ sở y sinh & Hóa học: Sinh học đại cương, Giải phẫu – Sinh lý, Sinh lý bệnh – Miễn dịch, Hóa hữu cơ, Hóa phân tích, Bệnh học cơ sở.",
      "Kỹ thuật phân tích & Xét nghiệm: Hóa sinh 1 & 2, Vi sinh, Ký sinh trùng, Huyết học, Phân tích hóa sinh cơ bản & miễn dịch, Phân tích sinh hóa lâm sàng.",
      "Kiểm định & Bệnh viện: 6 đợt thực tập bệnh viện (Hóa sinh, Vi ký sinh, Huyết học), Đảm bảo chất lượng xét nghiệm, Kiểm soát nhiễm khuẩn, Nhập môn khoa học dữ liệu và trí tuệ nhân tạo."
    ],
    "career_paths": [
      "Kỹ thuật viên phòng xét nghiệm y khoa",
      "Kiểm nghiệm viên chất lượng (QC/QA) tại các nhà máy dược/mỹ phẩm/thực phẩm",
      "Chuyên viên quản lý thiết bị và hóa chất xét nghiệm."
    ]
  },
  {
    "slug": "22-ti-ng-anh",
    "name": "Tiếng Anh",
    "group_name": "Ngoại ngữ",
    "faculty_name": "Khoa 6: Ngoại ngữ",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo cử nhân thực hành tiếng Anh có năng lực giao tiếp đạt chuẩn quốc tế, thành thạo biên dịch văn bản và kỹ năng hành chính văn phòng trong môi trường thương mại đa quốc gia.",
    "image_url": "/brochure/ctech_majors/22_tieng_anh.jpg",
    "curriculum": [
      "Năng lực ngôn ngữ: 4 kỹ năng Nghe – Nói – Đọc – Viết 2 cấp độ, Ngữ âm – Âm vị, Ngữ pháp tiếng Anh, Dẫn luận ngôn ngữ, Giao thoa văn hóa.",
      "Tiếng Anh ứng dụng: Tiếng Anh thương mại, Tiếng Anh du lịch – khách sạn, Tiếng Anh nâng cao, Dịch cơ bản.",
      "Kỹ năng nghề nghiệp: Nghiệp vụ hành chính văn phòng, Kỹ năng thuyết trình tiếng Anh, Kỹ năng viết báo cáo kinh doanh."
    ],
    "career_paths": [
      "Nhân viên hành chính – đối ngoại tại các công ty nước ngoài",
      "Chuyên viên học vụ tại các tổ chức giáo dục quốc tế",
      "Nhân viên biên dịch tài liệu",
      "Lễ tân khách sạn quốc tế."
    ]
  },
  {
    "slug": "23-ti-ng-trung-qu-c",
    "name": "Tiếng Trung Quốc",
    "group_name": "Ngoại ngữ",
    "faculty_name": "Khoa 6: Ngoại ngữ",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo nhân sự thành thạo 4 kỹ năng tiếng Trung Quốc, am hiểu giao tiếp thương mại, dịch thuật văn bản kinh tế và văn hóa doanh nghiệp Trung Quốc, Đài Loan.",
    "image_url": "/brochure/ctech_majors/23_tieng_trung.jpg",
    "curriculum": [
      "4 kỹ năng nền tảng: Nghe, Nói, Đọc hiểu, Viết chữ Hán từ cơ bản đến trung cao cấp.",
      "Tiếng Trung thương mại: Soạn thảo văn bản và hợp đồng thương mại, Thư tín thương mại quốc tế, Nghiệp vụ văn phòng.",
      "Kỹ năng đối ngoại: Biên phiên dịch cơ bản, Giao tiếp đàm phán kinh doanh và lễ tân đối ngoại."
    ],
    "career_paths": [
      "Trợ lý giám đốc",
      "Nhân viên nhân sự/thu mua/kinh doanh tại các công ty Trung Quốc và Đài Loan",
      "Biên phiên dịch viên",
      "Chuyên viên chứng từ xuất nhập khẩu."
    ]
  },
  {
    "slug": "24-ti-ng-han-qu-c",
    "name": "Tiếng Hàn Quốc",
    "group_name": "Ngoại ngữ",
    "faculty_name": "Khoa 6: Ngoại ngữ",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo cử nhân thực hành tiếng Hàn Quốc đạt năng lực tương đương chuẩn TOPIK 4; làm chủ kỹ năng biên phiên dịch, nghiệp vụ quản trị văn phòng và văn hóa doanh nghiệp Hàn Quốc.",
    "image_url": "/brochure/ctech_majors/24_tieng_han.jpg",
    "curriculum": [
      "Kỹ năng tiếng Hàn: 5 cấp độ Ngữ pháp, Nghe – Nói, Đọc hiểu, Viết từ sơ cấp đến nâng cao.",
      "Tiếng Hàn ứng dụng: Tiếng Hàn thương mại, Tiếng Hàn soạn thảo văn bản, Tiếng Hàn quản trị văn phòng.",
      "Biên phiên dịch: Biên phiên dịch cơ bản & nâng cao, Thực hành năng lực tiếng Hàn và Thực tập tốt nghiệp tại doanh nghiệp Hàn Quốc."
    ],
    "career_paths": [
      "Trợ lý tiếng Hàn",
      "Chuyên viên hành chính – nhân sự – thu mua tại các tập đoàn Hàn Quốc (Samsung",
      "LG",
      "Hyundai...)",
      "Phiên dịch viên",
      "Giáo viên tiếng Hàn."
    ]
  },
  {
    "slug": "25-phien-dich-ti-ng-d-c-kinh-t-thuong-mai",
    "name": "Phiên dịch Tiếng Đức Kinh tế & Thương mại",
    "group_name": "Ngoại ngữ",
    "faculty_name": "Khoa 6: Ngoại ngữ",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo chuyên gia tiếng Đức ứng dụng; thành thạo dịch thuật tài liệu kinh tế, giao tiếp thương mại và tác phong làm việc chuẩn mực theo môi trường doanh nghiệp Đức.",
    "image_url": "/brochure/ctech_majors/25_phien_dich_duc.jpg",
    "curriculum": [
      "Tiếng Đức nền tảng: Ngữ âm thực hành, Ngữ pháp tiếng Đức 1 đến 4, Kỹ năng tổng hợp và Nghe – Nói – Đọc – Viết.",
      "Kinh tế & Thương mại: Tiếng Đức thương mại 1 & 2, Tiếng Đức nơi làm việc 1 & 2.",
      "Biên phiên dịch: Phiên dịch tiếng Đức 1 & 2, Biên dịch tiếng Đức 1 & 2, Thực tập tốt nghiệp 410 giờ."
    ],
    "career_paths": [
      "Phiên dịch viên kinh tế – thương mại",
      "Trợ lý tiếng Đức cho ban giám đốc",
      "Nhân viên điều phối dự án liên kết Đức – Việt",
      "Chuyên viên tư vấn du học."
    ]
  },
  {
    "slug": "26-ti-ng-nh-t",
    "name": "Tiếng Nhật",
    "group_name": "Ngôn ngữ - văn hóa nhật bản và phát triển quốc tế",
    "faculty_name": "Khoa 7: Ngôn ngữ - văn hóa nhật bản và phát triển quốc tế",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo cử nhân thực hành tiếng Nhật đạt chuẩn quốc tế JLPT N3; thành thạo giao tiếp, văn hóa ứng xử Omotenashi và tác phong làm việc chuyên nghiệp tại các công ty Nhật Bản.",
    "image_url": "/brochure/ctech_majors/26_tieng_nhat.jpg",
    "curriculum": [
      "Ngôn ngữ 4 cấp độ: Ngữ pháp 1–4, Nghe – Nói 1–4, Đọc hiểu, Viết văn bản, Ngữ pháp trung cấp.",
      "Tiếng Nhật doanh nghiệp: Văn hóa doanh nghiệp Nhật Bản, Tiếng Nhật du lịch, Tiếng Nhật soạn thảo văn bản hành chính.",
      "Luyện thi & Thực tập: 2 học phần rèn luyện Năng lực tiếng Nhật theo đề thi JLPT và Thực tập tốt nghiệp 420 giờ."
    ],
    "career_paths": [
      "Trợ lý tiếng Nhật",
      "Nhân viên hành chính – nhân sự tại các công ty Nhật Bản",
      "Biên phiên dịch viên",
      "Giao dịch viên khách hàng",
      "Giáo viên tiếng Nhật."
    ]
  },
  {
    "slug": "27-nong-nghi-p-cong-ngh-cao",
    "name": "Nông nghiệp công nghệ cao",
    "group_name": "Ngôn ngữ - văn hóa nhật bản và phát triển quốc tế",
    "faculty_name": "Khoa 7: Ngôn ngữ - văn hóa nhật bản và phát triển quốc tế",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo kỹ thuật viên nông nghiệp thông minh: ứng dụng nuôi cấy mô tế bào, vận hành nhà màng, hệ thống tưới tự động và quản lý chất lượng nông sản an toàn theo chuẩn VietGAP.",
    "image_url": "/brochure/ctech_majors/27_nong_nghiep.jpg",
    "curriculum": [
      "Cơ sở sinh học: Giá thể & Dinh dưỡng cây trồng, Sinh lý cây trồng, Côn trùng & bệnh học, Nông nghiệp hữu cơ, Nông nghiệp tốt & an toàn.",
      "Kỹ thuật canh tác cao cấp: Sản xuất giống bằng nuôi cấy mô, Hệ thống tưới tiêu tự động, Sản xuất rau công nghệ cao, Trồng rau thủy canh, Nông nghiệp chính xác.",
      "Quản trị trang trại: Quản lý dịch hại nhà kính, Bảo quản chế biến nông sản sau thu hoạch, Khởi tạo doanh nghiệp nông nghiệp."
    ],
    "career_paths": [
      "Cán bộ kỹ thuật phòng nuôi cấy mô",
      "Quản lý kỹ thuật trang trại thông minh",
      "Cán bộ chuyển giao kỹ thuật nông nghiệp",
      "Chuyên viên quản lý chất lượng nông sản."
    ]
  },
  {
    "slug": "28-cnkt-ki-n-truc",
    "name": "CNKT Kiến trúc",
    "group_name": "Ngôn ngữ - văn hóa nhật bản và phát triển quốc tế",
    "faculty_name": "Khoa 7: Ngôn ngữ - văn hóa nhật bản và phát triển quốc tế",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo kỹ thuật viên kiến trúc kết hợp mỹ thuật không gian với kỹ thuật kết cấu; thành thạo triển khai bản vẽ thiết kế 2D/3D, thiết kế nội – ngoại thất và lập hồ sơ kỹ thuật thi công.",
    "image_url": "/brochure/ctech_majors/28_kien_truc.jpg",
    "curriculum": [
      "Cơ sở kiến trúc: Vẽ kỹ thuật xây dựng, Vẽ phối cảnh kiến trúc, AutoCAD cơ bản, Vật liệu xây dựng, Trang thiết bị công trình.",
      "Nguyên lý & Đồ án: Nguyên lý thiết kế kiến trúc, Cấu tạo kiến trúc, 4 Đồ án kiến trúc thực tế, Tin học ứng dụng kiến trúc (Revit/SketchUp).",
      "Kỹ thuật & Dự toán: Dự toán xây dựng, Quản lý dự án, Kỹ thuật thi công, Hoàn thiện trang trí nội ngoại thất, Trắc địa."
    ],
    "career_paths": [
      "Kỹ thuật viên triển khai bản vẽ thiết kế kiến trúc",
      "Chuyên viên diễn họa 3D nội ngoại thất",
      "Giám sát thi công hoàn thiện nội thất",
      "Cán bộ quản lý hồ sơ thiết kế."
    ]
  },
  {
    "slug": "29-cnkt-xay-d-ng",
    "name": "CNKT Xây dựng",
    "group_name": "Ngôn ngữ - văn hóa nhật bản và phát triển quốc tế",
    "faculty_name": "Khoa 7: Ngôn ngữ - văn hóa nhật bản và phát triển quốc tế",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo Kỹ sư thực hành xây dựng có năng lực tổ chức thi công, giám sát an toàn, đo đạc trắc địa, bóc tách dự toán và chỉ đạo thi công các công trình dân dụng & công nghiệp.",
    "image_url": "/brochure/ctech_majors/29_xay_dung.jpg",
    "curriculum": [
      "Cơ sở xây dựng: Vẽ kỹ thuật, Bảo hộ lao động, Vật liệu xây dựng, Cơ học kết cấu, Kết cấu bê tông cốt thép, Ứng dụng AutoCAD.",
      "Kỹ thuật & Tổ chức thi công: Đào móng, Xây tường kết cấu cơ bản và phức tạp, Trát, Ốp lát, Gia công ván khuôn giàn giáo, Cốt thép, Đổ bê tông, Thi công mái.",
      "Hoàn thiện công trình: Lắp đặt mạng điện sinh hoạt, Lắp đặt cấp thoát nước, Lắp đặt thiết bị vệ sinh, Dự toán công trình."
    ],
    "career_paths": [
      "Cán bộ kỹ thuật thi công hiện trường",
      "Giám sát kỹ thuật công trình",
      "Cán bộ lập dự toán và bóc tách khối lượng",
      "Đội trưởng thi công",
      "Cán bộ an toàn lao động."
    ]
  },
  {
    "slug": "30-cnkt-cong-trinh-xay-d-ng",
    "name": "CNKT Công trình xây dựng",
    "group_name": "Ngôn ngữ - văn hóa nhật bản và phát triển quốc tế",
    "faculty_name": "Khoa 7: Ngôn ngữ - văn hóa nhật bản và phát triển quốc tế",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Chuyên sâu về phân tích kết cấu công trình, lập biện pháp thi công, thí nghiệm vật liệu, đo vẽ trắc địa và thanh quyết toán các dự án nhà cao tầng, hạ tầng kỹ thuật.",
    "image_url": "/brochure/ctech_majors/30_cong_trinh_xd.jpg",
    "curriculum": [
      "Cơ sở kỹ thuật: Vẽ kỹ thuật, Vật liệu xây dựng, Nền móng, Cơ xây dựng, Kết cấu bê tông cốt thép, An toàn lao động.",
      "Chuyên môn thi công: Kỹ thuật thi công, Thực tập tay nghề cơ bản, Trắc địa công trình, Tổ chức thi công, Thực tập tốt nghiệp 450 giờ.",
      "Ứng dụng phần mềm: Dự toán công trình xây dựng, AutoCAD chuyên sâu, Quản lý dự án, Phân tích kết cấu bằng phần mềm SAP2000."
    ],
    "career_paths": [
      "Kỹ sư thực hành quản lý dự án",
      "Chuyên viên bóc tách khối lượng và lập hồ sơ thanh quyết toán (QS)",
      "Cán bộ trắc đạc công trình",
      "Cán bộ kỹ thuật hiện trường."
    ]
  },
  {
    "slug": "31-ti-ng-d-c-h-trung-c-p",
    "name": "Tiếng Đức (Hệ Trung cấp)",
    "group_name": "Ngôn ngữ - văn hóa nhật bản và phát triển quốc tế",
    "faculty_name": "Khoa 7: Ngôn ngữ - văn hóa nhật bản và phát triển quốc tế",
    "degree": "Trung cấp",
    "duration": "2 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Chương trình đào tạo tiếng Đức tập trung (2 năm); chú trọng phản xạ giao tiếp, tiếng Đức thương mại cơ bản và định hướng du học nghề tại CHLB Đức.",
    "image_url": "/brochure/ctech_majors/31_tieng_duc_tc.jpg",
    "curriculum": [
      "Ngữ âm & Ngữ pháp: Ngữ âm thực hành, Ngữ pháp cơ bản, Kỹ năng tổng hợp 1 & 2, Rèn luyện Nghe – Nói – Đọc – Viết.",
      "Tiếng Đức ứng dụng: Tiếng Đức thương mại 1 & 2, Tiếng Đức giao tiếp nơi làm việc.",
      "Thực tập nhận thức: 305 giờ thực tập tại doanh nghiệp."
    ],
    "career_paths": [
      "Nhân viên văn phòng biết tiếng Đức",
      "Nhân viên hỗ trợ dịch thuật",
      "Tiếp tục chuyển tiếp du học nghề tại Đức."
    ]
  },
  {
    "slug": "32-di-n-dan-dung-h-so-c-p",
    "name": "Điện dân dụng (Hệ Sơ cấp)",
    "group_name": "Ngôn ngữ - văn hóa nhật bản và phát triển quốc tế",
    "faculty_name": "Khoa 7: Ngôn ngữ - văn hóa nhật bản và phát triển quốc tế",
    "degree": "Sơ cấp",
    "duration": "3 tháng",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Khóa đào tạo nghề ngắn hạn (3 tháng) giúp học viên nắm vững an toàn điện, kỹ thuật lắp đặt hệ thống điện gia đình và sửa chữa các thiết bị điện dân dụng thông thường.",
    "image_url": "/brochure/ctech_majors/32_dien_dan_dung.jpg",
    "curriculum": [
      "An toàn điện và kiến thức cơ bản.",
      "Sử dụng đồng hồ đo điện, khí cụ điện hạ thế và dụng cụ thi công.",
      "Lắp đặt mạng điện sinh hoạt trong gia đình.",
      "Chẩn đoán và sửa chữa các thiết bị điện dân dụng (quạt điện, nồi cơm điện, bàn là, bình nóng lạnh...)."
    ],
    "career_paths": [
      "Thợ lắp đặt & sửa chữa điện dân dụng",
      "Kỹ thuật viên bảo trì hệ thống điện tại tòa nhà/khách sạn",
      "Tự mở cửa hàng sửa chữa đồ điện."
    ]
  },
  {
    "slug": "33-nhan-vien-cham-soc-ngu-i-cao-tu-i",
    "name": "Nhân viên chăm sóc người cao tuổi",
    "group_name": "Ngôn ngữ - văn hóa nhật bản và phát triển quốc tế",
    "faculty_name": "Khoa 7: Ngôn ngữ - văn hóa nhật bản và phát triển quốc tế",
    "degree": "Ngắn hạn",
    "duration": "100 giờ",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo kỹ năng hỗ trợ chăm sóc toàn diện cho người cao tuổi về dinh dưỡng, sinh hoạt hằng ngày, tâm lý và các bài tập phục hồi chức năng vận động.",
    "image_url": "/brochure/ctech_majors/33_cham_soc_nct.jpg",
    "curriculum": [
      "Chăm sóc cơ sở 1: Giải phẫu sinh lý cơ bản, Tâm lý người cao tuổi, Kỹ năng giao tiếp và hỗ trợ di chuyển/vận động.",
      "Chăm sóc cơ sở 2: Vệ sinh thân thể, bài tiết, chăm sóc người cao tuổi mắc các bệnh mãn tính (tim mạch, tai biến, sa sút trí tuệ, xương khớp).",
      "Chăm sóc cơ sở 3: Chế độ dinh dưỡng, dưỡng sinh, xoa bóp bấm huyệt và sơ cấp cứu khẩn cấp."
    ],
    "career_paths": [
      "Nhân viên chăm sóc tại các viện dưỡng lão",
      "trung tâm bảo trợ xã hội",
      "khoa lão khoa bệnh viện hoặc chăm sóc người cao tuổi tại gia đình."
    ]
  },
  {
    "slug": "34-cong-ngh-ky-thu-t-di-u-khi-n-t-d-ng-h-trung-c-p",
    "name": "Công nghệ kỹ thuật Điều khiển tự động (Hệ Trung cấp)",
    "group_name": "Ngôn ngữ - văn hóa nhật bản và phát triển quốc tế",
    "faculty_name": "Khoa 7: Ngôn ngữ - văn hóa nhật bản và phát triển quốc tế",
    "degree": "Trung cấp",
    "duration": "2 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Chương trình đào tạo trung cấp 2 năm; trang bị kỹ năng đấu nối mạch điện, bảo dưỡng máy điện, đo lường cảm biến và lập trình điều khiển tự động hóa căn bản.",
    "image_url": "/brochure/ctech_majors/34_dieu_khien_tc.jpg",
    "curriculum": [
      "Cơ sở kỹ thuật: Kỹ thuật điện, Cơ khí căn bản, Máy điện – Thiết bị điện, An toàn lao động, Kỹ thuật đo lường & Cảm biến, Linh kiện điện tử.",
      "Kỹ năng chuyên môn: Kỹ thuật xung số, Điện tử cơ bản, Điện tử công suất, Kỹ thuật vi điều khiển, Điều khiển logic, Lập trình PLC, Lắp đặt điện công nghiệp."
    ],
    "career_paths": [
      "Kỹ thuật viên bảo trì máy móc công nghiệp",
      "Thợ lắp ráp tủ điện điều khiển",
      "Nhân viên vận hành dây chuyền sản xuất tự động."
    ]
  }
];

export const SEED_LECTURERS = [
  {
    name: 'TS. Lê Kim Dung',
    title: 'Tiến sĩ · Hiệu trưởng',
    role: 'Hiệu trưởng Trường Cao đẳng Kỹ thuật – Công nghệ Bách Khoa (CTECH)',
    faculty: 'Ban Giám hiệu CTECH',
    bio: 'Trực tiếp định hướng mô hình Trường Thực nghiệm chuẩn 5C, gắn kết 500+ doanh nghiệp trong nước và quốc tế (Nhật Bản, Đức, Hàn Quốc, Đài Loan).',
    avatar_symbol: '🎓',
  },
  {
    name: 'ThS. Nguyễn Văn Hùng',
    title: 'Thạc sĩ · Trưởng Khoa',
    role: 'Trưởng Khoa Công nghệ thông tin',
    faculty: 'Khoa 1: Công nghệ thông tin',
    bio: 'Hơn 15 năm giảng dạy và triển khai các dự án phát triển phần mềm, an toàn mạng và chuẩn kỹ năng ICDL cho sinh viên thực hành.',
    avatar_symbol: '💻',
  },
  {
    name: 'ThS. Trần Minh Đức',
    title: 'Thạc sĩ · Trưởng Khoa',
    role: 'Trưởng Khoa Điện – Điện tử & Vi mạch bán dẫn',
    faculty: 'Khoa 2: Điện – Điện tử & Vi mạch bán dẫn',
    bio: 'Chuyên gia hệ thống PLC, tự động hóa công nghiệp và vận hành dây chuyền nhà máy FDI công nghệ cao.',
    avatar_symbol: '⚡',
  },
  {
    name: 'ThS. Phạm Quốc Bảo',
    title: 'Thạc sĩ · Trưởng Khoa',
    role: 'Trưởng Khoa Cơ khí – Động lực & Công nghệ Ô tô',
    faculty: 'Khoa 3: Cơ khí – Động lực & Công nghệ Ô tô',
    bio: 'Cố vấn kỹ thuật xưởng thực hành ô tô thế hệ mới và hợp tác đào tạo kỹ thuật viên cùng VinFast, Honda, Mitsubishi.',
    avatar_symbol: '⚙️',
  },
];

export const SEED_REVIEWS = [
  {
    author_name: 'Anh Dương (Hà Nội)',
    role_type: 'parent' as const,
    quote: 'Điều gia đình quan tâm nhất là chương trình đào tạo rõ ràng, môi trường học tập tích cực và sự đồng hành sát sao với sinh viên trong suốt quá trình học.',
    stars: 5,
    relation_detail: 'Phụ huynh sinh viên CTECH',
  },
  {
    author_name: 'Chị Thanh Hương (Hưng Yên)',
    role_type: 'parent' as const,
    quote: 'Con được thực hành 70% tại xưởng hiện đại ngay từ năm nhất và có học bổng doanh nghiệp hỗ trợ nên gia đình rất yên tâm.',
    stars: 5,
    relation_detail: 'Phụ huynh sinh viên Khoa Công nghệ Ô tô',
  },
  {
    author_name: 'Nguyễn Minh Quân (K15 - Công nghệ Ô tô)',
    role_type: 'student' as const,
    quote: 'Xưởng thực hành đầy đủ xe thực tế và thiết bị chẩn đoán hiện đại giúp chúng em tự tin đi thực tập có lương tại doanh nghiệp lớn.',
    stars: 5,
    relation_detail: 'Sinh viên thực tập tại VinFast & Mitsubishi',
  },
  {
    author_name: 'Lê Thu Hà (K15 - Tiếng Nhật)',
    role_type: 'student' as const,
    quote: 'Hoạt động giao lưu văn hóa Nhật Bản và các học bổng doanh nghiệp Tsunagu, Terumo giúp em mở rộng cơ hội việc làm quốc tế ngay khi còn đi học.',
    stars: 5,
    relation_detail: 'Sinh viên nhận học bổng doanh nghiệp Nhật Bản',
  },
];

export const SEED_NEWS = [
  {
    slug: 'ctech-hop-tac-doanh-nghiep-tsunagu-2025',
    title: 'Lễ ký kết Thỏa thuận tài trợ Học bổng năm thứ 3 giữa CTECH và Tập đoàn Tsunagu',
    category: 'Hợp tác & Học bổng',
    published_at: '2025-11-14',
    summary: 'Tiếp nối cam kết đồng hành cùng sinh viên CTECH, Tập đoàn Tsunagu Nhật Bản tiếp tục trao quỹ học bổng doanh nghiệp năm thứ 3 và cơ hội thực tập, việc làm tại Nhật Bản.',
    content: 'Ngày 14/11/2025 tại Hà Nội, Trường Cao đẳng Kỹ thuật – Công nghệ Bách Khoa (CTECH) và Tập đoàn Tsunagu đã chính thức ký kết thỏa thuận tài trợ học bổng năm thứ 3, mở rộng cơ hội nghề nghiệp và thực tập quốc tế cho sinh viên nhiều khối ngành.',
    image_url: '/brochure/events/ev_01.jpg',
  },
  {
    slug: 'sinh-vien-o-to-ctech-thuc-chien-vinfast-toyodenso',
    title: 'Sinh viên Ô tô K14 CTECH sẵn sàng thực chiến tại VinFast và Toyodenso',
    category: 'Thực tập Doanh nghiệp',
    published_at: '2026-02-11',
    summary: 'Hàng trăm sinh viên Khoa Cơ khí – Công nghệ Ô tô CTECH bước vào kỳ thực tập chuyên sâu trực tiếp tại dây chuyền sản xuất VinFast và các doanh nghiệp FDI.',
    content: 'Với 70% thời lượng thực hành tại xưởng trường, sinh viên ngành Công nghệ Ô tô CTECH nhanh chóng đáp ứng tiêu chuẩn an toàn, quy trình kỹ thuật và tác phong công nghiệp tại nhà máy VinFast và Toyodenso.',
    image_url: '/brochure/events/ev_06.jpg',
  },
  {
    slug: 'ctech-xuat-ngoai-trai-nghiem-dong-hung-trung-quoc',
    title: 'Sinh viên CTECH xuất ngoại trải nghiệm thực tế tại Đông Hưng, Trung Quốc',
    category: 'Giao lưu Quốc tế',
    published_at: '2026-05-25',
    summary: 'Chương trình trải nghiệm ngôn ngữ và văn hóa doanh nghiệp thực tế giúp sinh viên khối Ngoại ngữ – Kinh tế rèn luyện phản xạ giao tiếp bản địa.',
    content: 'Chuyến thực tế tại Đông Hưng mang đến cho sinh viên CTECH cơ hội giao lưu học thuật, khảo sát hoạt động thương mại biên mậu và nâng cao năng lực ngoại ngữ ứng dụng.',
    image_url: '/brochure/events/ev_04.jpg',
  },
];

export const SEED_SETTINGS: Record<string, string> = {
  campus_video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  campus_title: 'Trường Cao đẳng Kỹ thuật – Công nghệ Bách Khoa (CTECH)',
  campus_address: 'Số 60 Quốc lộ 1A, xã Thường Tín, Hà Nội',
  campus_hotline: '1800 6770 · 0986 301 916',
  campus_email: 'contact@ctech.edu.vn',
  stats_students: '12.2K+',
  stats_employment: '100%',
  stats_partners: '500+ Doanh nghiệp',
  stats_campus_area: '22.000 m²',
};
