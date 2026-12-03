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
    "description": "Lập trình đa nền tảng, làm chủ dữ liệu và số hóa doanh nghiệp.",
    "image_url": "/brochure/ctech_majors/01_cntt_pm.jpg",
    "curriculum": [
      "Lập trình hướng đối tượng với C#, Java",
      "Thiết kế web và phát triển mã nguồn mở (PHP)",
      "Quản trị CSDL SQL Server và MySQL",
      "Chuyên sâu tự chọn: App Mobile & Game HOẶC Quản trị Web Server & E-Commerce"
    ],
    "career_paths": [
      "Lập trình viên Web / Mobile",
      "Kỹ thuật viên phát triển phần mềm",
      "Chuyên viên kiểm thử phần mềm (Tester)",
      "Quản trị hệ thống CSDL và mạng"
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
    "description": "Quy trình sản xuất phần mềm chuẩn mực từ ý tưởng đến mã lệnh tối ưu.",
    "image_url": "/brochure/ctech_majors/02_lap_trinh.jpg",
    "curriculum": [
      "Cấu trúc dữ liệu, giải thuật và kiến trúc máy tính",
      "Lập trình C#, Java nâng cao, Web Client/Server",
      "Quản trị CSDL quan hệ và an toàn bảo mật mạng",
      "Quy trình kiểm thử và quản lý dự án phần mềm"
    ],
    "career_paths": [
      "Lập trình viên Backend / Frontend",
      "Kỹ thuật viên phát triển App di động",
      "Chuyên viên kiểm thử phần mềm",
      "Quản trị website nội bộ"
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
    "description": "Kết hợp thẩm mỹ thị giác và công nghệ đồ họa đa phương tiện.",
    "image_url": "/brochure/ctech_majors/03_thiet_ke_dh.jpg",
    "curriculum": [
      "Mỹ thuật cơ sở, bố cục màu sắc, nghệ thuật chữ (Typography)",
      "Bộ công cụ chuyên nghiệp: Photoshop, Illustrator, InDesign",
      "Thiết kế nhận diện thương hiệu, bao bì, ấn phẩm sự kiện",
      "Kỹ xảo video, đồ họa 3D và đồ họa chuyển động (Motion Graphic)"
    ],
    "career_paths": [
      "Chuyên viên thiết kế nhận diện thương hiệu",
      "Họa sĩ minh họa số & thiết kế in ấn",
      "Thiết kế bao bì sản phẩm",
      "Biên tập viên kỹ xảo video & motion graphics"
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
    "description": "Kỹ thuật bảo dưỡng, chẩn đoán ô tô hiện đại, tiên phong xe điện & AI.",
    "image_url": "/brochure/ctech_majors/04_cong_nghe_oto.jpg",
    "curriculum": [
      "Đọc bản vẽ kỹ thuật, đo kiểm và điện tử ô tô căn bản",
      "Bảo dưỡng động cơ xăng, diesel CRDi, hộp số tự động và khung gầm",
      "Chẩn đoán quét lỗi chuyên sâu và mạng giao tiếp CAN bus",
      "Bảo dưỡng sửa chữa ô tô điện và ứng dụng công nghệ AI trên xe"
    ],
    "career_paths": [
      "Kỹ thuật viên bảo dưỡng & sửa chữa (xe xăng, xe điện)",
      "Cố vấn dịch vụ khách hàng ô tô",
      "Kỹ thuật viên chẩn đoán điện ô tô",
      "Giám định viên xe, Quản lý xưởng dịch vụ"
    ]
  },
  {
    "slug": "05-vi-mach-ban-d-n",
    "name": "Vi mạch bán dẫn",
    "group_name": "Điện – Điện tử và Vi mạch bán dẫn",
    "faculty_name": "Khoa 3: Điện – Điện tử và Vi mạch bán dẫn",
    "degree": "Đào tạo theo yêu cầu",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Thiết kế phần cứng, kiểm thử vi mạch và công nghệ sản xuất phòng sạch.",
    "image_url": "/brochure/ctech_majors/05_vi_mach.jpg",
    "curriculum": [
      "Mạch điện tử tiên tiến, kỹ thuật xung số và vi điều khiển",
      "Thiết kế CAD/CAM vi mạch, lập trình chip logic khả trình (FPGA)",
      "Viết mã RTL, lập trình mô phỏng và kiểm thử Testbench",
      "Quy trình công nghệ phòng sạch, đóng gói linh kiện bán dẫn và chip SoC"
    ],
    "career_paths": [
      "Kỹ thuật viên vận hành dây chuyền sản xuất chip",
      "Kỹ thuật viên kiểm thử vi mạch bán dẫn",
      "Kỹ thuật viên lập trình thiết kế bo mạch FPGA/RTL",
      "Kỹ thuật viên quản lý phòng sạch và đóng gói chip"
    ]
  },
  {
    "slug": "06-cong-ngh-ky-thu-t-co-di-n-t",
    "name": "Công nghệ kỹ thuật cơ điện tử",
    "group_name": "Điện – Điện tử và Vi mạch bán dẫn",
    "faculty_name": "Khoa 3: Điện – Điện tử và Vi mạch bán dẫn",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Tích hợp cơ khí chính xác, điều khiển thông minh và robot công nghiệp.",
    "image_url": "/brochure/ctech_majors/06_co_dien_tu.jpg",
    "curriculum": [
      "Gia công nguội, lắp đặt mạch điện tử và đo lường cảm biến",
      "Điều khiển điện khí nén - thủy lực và kỹ thuật vi điều khiển",
      "Lập trình PLC cơ bản đến nâng cao, điều khiển cánh tay robot",
      "Lập trình gia công máy CNC và vận hành trạm sản xuất linh hoạt MPS"
    ],
    "career_paths": [
      "Kỹ thuật viên lắp ráp, vận hành hệ thống cơ điện tử",
      "Kỹ thuật viên lập trình robot công nghiệp",
      "Kỹ thuật viên gia công cơ khí CNC",
      "Kỹ thuật viên bảo trì dây chuyền sản xuất tự động"
    ]
  },
  {
    "slug": "07-cong-ngh-ky-thu-t-di-u-khi-n-t-d-ng-hoa",
    "name": "Công nghệ kỹ thuật điều khiển và tự động hóa",
    "group_name": "Điện – Điện tử và Vi mạch bán dẫn",
    "faculty_name": "Khoa 3: Điện – Điện tử và Vi mạch bán dẫn",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Thiết kế mạch điều khiển, lập trình PLC và vận hành dây chuyền công nghiệp.",
    "image_url": "/brochure/ctech_majors/07_tu_dong_hoa.jpg",
    "curriculum": [
      "Đo lường điện tử, kỹ thuật xung số và vẽ kỹ thuật điện bằng CAD",
      "Cảm biến công nghiệp, điện khí nén thủy lực và mạng truyền thông",
      "Lập trình điều khiển bộ lập trình LOGO và hệ thống PLC nâng cao",
      "Thiết kế sơ đồ, đấu nối tủ điện điều khiển và xử lý sự cố dây chuyền"
    ],
    "career_paths": [
      "Kỹ thuật viên lập trình điều khiển tự động hóa",
      "Kỹ thuật viên thiết kế và lắp ráp tủ điện công nghiệp",
      "Nhân viên bảo trì tự động hóa tại các nhà máy sản xuất",
      "Chuyên viên kinh doanh thiết bị kỹ thuật"
    ]
  },
  {
    "slug": "08-cong-ngh-ky-thu-t-di-n-di-n-t",
    "name": "Công nghệ kỹ thuật điện, điện tử",
    "group_name": "Điện – Điện tử và Vi mạch bán dẫn",
    "faculty_name": "Khoa 3: Điện – Điện tử và Vi mạch bán dẫn",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Thiết kế, sửa chữa bo mạch công nghiệp và thi công mạng lưới điện.",
    "image_url": "/brochure/ctech_majors/08_dien_dien_tu.jpg",
    "curriculum": [
      "Đo lường điện tử, an toàn điện và vận hành máy điện",
      "Thiết kế, lắp ráp mạch điện tử và lập trình vi điều khiển, PLC",
      "Kỹ thuật chẩn đoán và sửa chữa board mạch điện tử công nghiệp",
      "Trang bị điện máy sản xuất, lắp đặt biến tần và thi công mạng điện"
    ],
    "career_paths": [
      "Kỹ thuật viên bảo trì hệ thống điện nhà máy",
      "Kỹ thuật viên chẩn đoán và sửa chữa bo mạch điện tử",
      "Nhân viên vận hành trạm phân phối điện",
      "Chủ thầu thi công hoặc cơ sở dịch vụ kỹ thuật"
    ]
  },
  {
    "slug": "09-c-t-got-kim-loai-co-khi-cnc",
    "name": "Cắt gọt kim loại",
    "group_name": "Công nghệ ô tô",
    "faculty_name": "Khoa 2: Công nghệ ô tô",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Gia công cơ khí chính xác, làm chủ trung tâm tiện và phay CNC.",
    "image_url": "/brochure/ctech_majors/09_cnc.jpg",
    "curriculum": [
      "Đọc bản vẽ cơ khí, dung sai lắp ghép và nguyên lý dụng cụ cắt",
      "Gia công nguội, hàn tấm, tiện - phay - mài vạn năng và gia công tia lửa điện EDM",
      "Thiết kế đồ gá cơ khí và lập quy trình công nghệ bằng CAD/CAM",
      "Lập trình mã G-code, mô phỏng và vận hành máy tiện CNC, phay CNC"
    ],
    "career_paths": [
      "Kỹ thuật viên lập trình và vận hành máy CNC",
      "Thợ tiện - phay cơ khí chính xác bậc cao",
      "Cán bộ lập quy trình công nghệ gia công CAD/CAM",
      "Tổ trưởng sản xuất tại các nhà máy cơ khí chế tạo"
    ]
  },
  {
    "slug": "10-ch-tao-thi-t-bi-co-khi",
    "name": "Chế tạo thiết bị cơ khí",
    "group_name": "Công nghệ ô tô",
    "faculty_name": "Khoa 2: Công nghệ ô tô",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Thi công kết cấu kim loại lớn, hàn công nghệ cao và chế tạo thiết bị.",
    "image_url": "/brochure/ctech_majors/10_che_tao_ck.jpg",
    "curriculum": [
      "Vẽ kỹ thuật cơ khí, AutoCAD và quản lý tổ chức sản xuất xưởng",
      "Khai triển phôi kim loại tấm, cắt oxy-khí cháy và hồ quang Plasma",
      "Hàn áp lực và kết cấu công nghệ cao: Hàn hồ quang que SMAW, MIG/MAG, TIG",
      "Tính toán thiết kế kết cấu thép, bồn bể áp lực, silo và hệ thống băng tải"
    ],
    "career_paths": [
      "Cán bộ kỹ thuật chế tạo kết cấu thép",
      "Thợ hàn công nghệ cao (TIG, MIG/MAG, áp lực)",
      "Kỹ thuật viên khai triển phôi kim loại tấm",
      "Tổ trưởng sản xuất nhà máy cơ khí, kết cấu, nhiệt điện"
    ]
  },
  {
    "slug": "11-quan-tri-kinh-doanh",
    "name": "Quản trị kinh doanh",
    "group_name": "Kinh tế, Du lịch và Truyền thông",
    "faculty_name": "Khoa 4: Kinh tế, Du lịch và Truyền thông",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Tổ chức bán hàng, kiểm soát tài chính và quản trị vận hành thực chiến.",
    "image_url": "/brochure/ctech_majors/11_qtkd.jpg",
    "curriculum": [
      "Kinh tế học, pháp luật kinh doanh, nguyên lý kế toán và tài chính",
      "Quản trị tác nghiệp, quản trị nhân sự và quản trị bán hàng",
      "Nghiệp vụ xuất nhập khẩu và giao tiếp đàm phán thương mại",
      "Kỹ thuật soạn thảo văn bản quản lý và lập dự án kinh doanh"
    ],
    "career_paths": [
      "Chuyên viên phòng kinh doanh / phát triển thị trường",
      "Quản lý cửa hàng, chuỗi bán lẻ",
      "Thư ký ban giám đốc, Chuyên viên nhân sự",
      "Khởi sự kinh doanh, điều hành doanh nghiệp riêng"
    ]
  },
  {
    "slug": "12-marketing",
    "name": "Marketing",
    "group_name": "Kinh tế, Du lịch và Truyền thông",
    "faculty_name": "Khoa 4: Kinh tế, Du lịch và Truyền thông",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Nghiên cứu thị trường, tiếp thị số (Digital) và truyền thông thương hiệu.",
    "image_url": "/brochure/ctech_majors/12_marketing.jpg",
    "curriculum": [
      "Nghiên cứu hành vi khách hàng, quản trị kênh phân phối và sản phẩm",
      "Xây dựng chiến dịch truyền thông marketing tích hợp (IMC)",
      "Thực thi E-Marketing, tối ưu quảng cáo đa nền tảng và sàn E-Commerce",
      "Phân tích dữ liệu tiếp thị và chăm sóc khách hàng chuyên nghiệp"
    ],
    "career_paths": [
      "Chuyên viên Digital Marketing",
      "Chuyên viên sáng tạo nội dung (Content Creator)",
      "Chuyên viên quản lý nhãn hàng (Brand Executive)",
      "Chuyên viên nghiên cứu thị trường, sàn E-Commerce"
    ]
  },
  {
    "slug": "13-logistics",
    "name": "Logistics",
    "group_name": "Kinh tế, Du lịch và Truyền thông",
    "faculty_name": "Khoa 4: Kinh tế, Du lịch và Truyền thông",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Xử lý chứng từ xuất nhập khẩu, thủ tục hải quan và điều phối kho vận.",
    "image_url": "/brochure/ctech_majors/13_logistics.jpg",
    "curriculum": [
      "Tổng quan chuỗi cung ứng, kinh tế quốc tế và thanh toán quốc tế",
      "Nghiệp vụ xuất nhập khẩu, giao nhận vận tải đa phương thức",
      "Quy trình thủ tục hải quan và khai báo phần mềm hải quan điện tử",
      "Nghiệp vụ quản lý kho bãi, thu mua và hệ thống thông tin logistics"
    ],
    "career_paths": [
      "Nhân viên chứng từ xuất nhập khẩu (Docs)",
      "Nhân viên hiện trường hải quan (Ops)",
      "Nhân viên điều phối vận tải & kho bãi",
      "Chuyên viên thu mua (Procurement), Sales Logistics"
    ]
  },
  {
    "slug": "14-quan-h-cong-chung-pr",
    "name": "Quan hệ công chúng",
    "group_name": "Kinh tế, Du lịch và Truyền thông",
    "faculty_name": "Khoa 4: Kinh tế, Du lịch và Truyền thông",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Xây dựng hình ảnh thương hiệu, tổ chức sự kiện và làm chủ sân khấu.",
    "image_url": "/brochure/ctech_majors/14_pr.jpg",
    "curriculum": [
      "Văn hóa truyền thông, quản trị thương hiệu và đạo đức báo chí",
      "Kỹ năng dẫn chương trình (MC) và thuyết trình trước đám đông",
      "Nhiếp ảnh, quay video, dàn trang ấn phẩm Photoshop & InDesign",
      "Lập kế hoạch tổ chức sự kiện (Event), Digital PR và quản trị mạng xã hội"
    ],
    "career_paths": [
      "Chuyên viên Quan hệ công chúng (PR Executive)",
      "Chuyên viên tổ chức sự kiện (Event Coordinator)",
      "Người dẫn chương trình (MC), Phát ngôn viên",
      "Chuyên viên truyền thông nội bộ, Quản trị mạng xã hội"
    ]
  },
  {
    "slug": "15-truy-n-thong-da-phuong-ti-n",
    "name": "Truyền thông đa phương tiện",
    "group_name": "Kinh tế, Du lịch và Truyền thông",
    "faculty_name": "Khoa 4: Kinh tế, Du lịch và Truyền thông",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Sản xuất video, kỹ xảo điện ảnh và sáng tạo nội dung số bắt nhịp xu hướng.",
    "image_url": "/brochure/ctech_majors/15_truyen_thong.jpg",
    "curriculum": [
      "Mỹ thuật cơ bản, Photoshop, minh họa Illustrator và dàn trang InDesign",
      "Viết kịch bản, quay phim, dựng hậu kỳ và kỹ xảo hình ảnh (VFX)",
      "Thiết kế giao diện người dùng (UI/UX) cho sản phẩm số",
      "Mô hình hóa và thiết kế không gian 3D với Autodesk Maya, ZBrush"
    ],
    "career_paths": [
      "Biên tập viên dựng phim (Video Editor)",
      "Chuyên viên kỹ xảo hình ảnh (VFX Artist)",
      "Chuyên viên sáng tạo nội dung số (Content Creator)",
      "Nhà thiết kế UI/UX, Đạo diễn hình ảnh/quay phim"
    ]
  },
  {
    "slug": "16-hu-ng-d-n-du-lich",
    "name": "Hướng dẫn du lịch",
    "group_name": "Kinh tế, Du lịch và Truyền thông",
    "faculty_name": "Khoa 4: Kinh tế, Du lịch và Truyền thông",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Thuyết minh tuyến điểm, điều hành tour và tinh tế trong văn hóa dịch vụ.",
    "image_url": "/brochure/ctech_majors/16_du_lich.jpg",
    "curriculum": [
      "Văn hóa Việt Nam, lịch sử văn minh thế giới và tâm lý du khách",
      "Tuyến điểm du lịch Việt Nam, hệ thống di tích và văn hóa ẩm thực",
      "Nghiệp vụ hướng dẫn, kỹ năng thuyết minh trên xe và tại điểm tham quan",
      "Nghiệp vụ lữ hành, thiết kế chương trình tour, lễ tân và tiếng Anh chuyên ngành"
    ],
    "career_paths": [
      "Hướng dẫn viên du lịch nội địa và quốc tế",
      "Chuyên viên điều hành tour (Tour Operator)",
      "Chuyên viên kinh doanh lữ hành (Tour Sales)",
      "Trưởng đoàn du lịch nước ngoài (Tour Leader), Quản lý điểm đến"
    ]
  },
  {
    "slug": "17-ky-thu-t-ch-bi-n-mon-an",
    "name": "Kỹ thuật chế biến món ăn",
    "group_name": "Kinh tế, Du lịch và Truyền thông",
    "faculty_name": "Khoa 4: Kinh tế, Du lịch và Truyền thông",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Làm chủ ẩm thực Á - Âu, kỹ thuật bánh tiệc và tư duy quản trị bếp sao.",
    "image_url": "/brochure/ctech_majors/17_che_bien_mon.jpg",
    "curriculum": [
      "Văn hóa ẩm thực, sinh lý dinh dưỡng và an toàn vệ sinh thực phẩm",
      "Kỹ thuật chế biến món ăn Việt Nam, món Á, món Âu, món chay và tiệc",
      "Kỹ thuật làm bánh Á - Âu, kỹ năng cắt tỉa hoa củ và pha chế cơ bản",
      "Xây dựng thực đơn, hạch toán định mức chi phí nguyên liệu (Food Cost) và quản trị bếp"
    ],
    "career_paths": [
      "Đầu bếp chính (Bếp Việt, Á, Âu, Bếp Bánh)",
      "Bếp trưởng điều hành nhà hàng, khách sạn",
      "Quản lý bộ phận ẩm thực (F&B Supervisor)",
      "Chuyên viên tư vấn tiệc, Khởi sự kinh doanh ăn uống"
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
    "description": "Y đức chuẩn mực, làm chủ kỹ thuật chăm sóc toàn diện và phục hồi sức khỏe.",
    "image_url": "/brochure/ctech_majors/18_dieu_duong.jpg",
    "curriculum": [
      "Giải phẫu - sinh lý, dược lý, vi sinh và dinh dưỡng tiết chế",
      "Điều dưỡng cơ sở, kiểm soát nhiễm khuẩn và kỹ thuật tiêm truyền, sơ cứu",
      "Chăm sóc người bệnh Nội, Ngoại, Sản, Nhi, Truyền nhiễm, Lão khoa",
      "Phục hồi chức năng, Y học cổ truyền và quy trình quản lý hồ sơ bệnh án"
    ],
    "career_paths": [
      "Điều dưỡng viên bệnh viện công lập và tư nhân",
      "Điều dưỡng viên phòng khám đa khoa, trung tâm y tế",
      "Chuyên viên chăm sóc tại viện dưỡng lão, trung tâm phục hồi",
      "Cán bộ y tế học đường, doanh nghiệp"
    ]
  },
  {
    "slug": "19-y-si-da-khoa",
    "name": "Y sỹ đa khoa",
    "group_name": "Chăm sóc sức khỏe",
    "faculty_name": "Khoa 5: Chăm sóc sức khỏe",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Thăm khám, chẩn đoán, xử trí cấp cứu và kết hợp Đông - Tây Y cơ sở.",
    "image_url": "/brochure/ctech_majors/19_y_si.jpg",
    "curriculum": [
      "Giải phẫu sinh lý, bệnh học cơ sở, dược lý và chẩn đoán hình ảnh",
      "Thăm khám, phát hiện và điều trị các bệnh Nội, Ngoại, Sản, Nhi thông thường",
      "Xử trí sơ cấp cứu ban đầu, chăm sóc sức khỏe cộng đồng và y học gia đình",
      "Ứng dụng y học cổ truyền: Châm cứu, xoa bóp bấm huyệt và phục hồi chức năng"
    ],
    "career_paths": [
      "Y sĩ thăm khám tại Trạm y tế xã, phường, thị trấn",
      "Y sĩ điều trị tại Trung tâm y tế huyện, phòng khám đa khoa",
      "Cán bộ y tế tại các cơ quan, trường học, xí nghiệp",
      "Mở cơ sở chăm sóc, xoa bóp bấm huyệt phục hồi sức khỏe"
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
    "description": "Trị liệu da công nghệ cao, nghệ thuật làm đẹp và kỹ năng làm chủ Spa.",
    "image_url": "/brochure/ctech_majors/20_sac_dep.jpg",
    "curriculum": [
      "Khoa học cơ thể người, vệ sinh vô trùng và hóa mỹ phẩm chuyên sâu",
      "Massage bấm huyệt y học cổ truyền và kỹ thuật chăm sóc da mặt, toàn thân",
      "Nghệ thuật trang điểm (Makeup), thiết kế móng (Nail), kỹ thuật nối mi",
      "Kỹ thuật phun xăm thẩm mỹ và setup, quản trị vận hành cơ sở Spa"
    ],
    "career_paths": [
      "Kỹ thuật viên chăm sóc & trị liệu da chuyên sâu",
      "Chuyên viên trang điểm (Makeup Artist), Nối mi, Nail",
      "Kỹ thuật viên phun xăm thẩm mỹ",
      "Quản lý viện thẩm mỹ/Spa, Tự làm chủ cơ sở làm đẹp"
    ]
  },
  {
    "slug": "21-cnkt-hoa-hoc-dinh-hu-ng-hoa-sinh-y-hoc",
    "name": "Công nghệ kỹ thuật hóa học",
    "group_name": "Chăm sóc sức khỏe",
    "faculty_name": "Khoa 5: Chăm sóc sức khỏe",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Kỹ thuật phân tích xét nghiệm y sinh, kiểm nghiệm chất lượng và ứng dụng AI.",
    "image_url": "/brochure/ctech_majors/21_hoa_hoc.jpg",
    "curriculum": [
      "Giải phẫu sinh lý, hóa hữu cơ, hóa phân tích và sinh lý bệnh miễn dịch",
      "Kỹ thuật xét nghiệm Hóa sinh lâm sàng, Huyết học, Vi sinh và Ký sinh trùng",
      "Quy trình kiểm soát nhiễm khuẩn và đảm bảo chất lượng phòng xét nghiệm",
      "Ứng dụng nhập môn khoa học dữ liệu và trí tuệ nhân tạo trong phân tích kết quả"
    ],
    "career_paths": [
      "Kỹ thuật viên phòng xét nghiệm bệnh viện, phòng khám",
      "Kiểm nghiệm viên chất lượng (QC/QA) nhà máy dược, mỹ phẩm",
      "Kỹ thuật viên phân tích an toàn thực phẩm, môi trường",
      "Chuyên viên quản lý thiết bị và hóa chất xét nghiệm"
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
    "description": "Tiếng Anh thương mại thực chiến, biên dịch chuẩn xác và nghiệp vụ văn phòng.",
    "image_url": "/brochure/ctech_majors/22_tieng_anh.jpg",
    "curriculum": [
      "Hoàn thiện 4 kỹ năng Nghe - Nói - Đọc - Viết học thuật và giao tiếp",
      "Tiếng Anh thương mại, đàm phán hợp đồng, tiếng Anh du lịch - khách sạn",
      "Kỹ thuật biên dịch tài liệu kinh tế, xã hội và giao thoa văn hóa",
      "Nghiệp vụ hành chính văn phòng, soạn thảo thư tín thương mại quốc tế"
    ],
    "career_paths": [
      "Nhân viên hành chính - đối ngoại tại doanh nghiệp quốc tế",
      "Chuyên viên quan hệ khách hàng, biên dịch tài liệu",
      "Điều phối viên dự án, trợ lý ngôn ngữ",
      "Lễ tân khách sạn quốc tế, tư vấn tuyển sinh"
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
    "description": "Giao tiếp thành thạo, dịch thuật thương mại và đón đầu làn sóng FDI.",
    "image_url": "/brochure/ctech_majors/23_tieng_trung.jpg",
    "curriculum": [
      "4 kỹ năng Nghe - Nói - Đọc - Viết chữ Hán từ sơ cấp đến cao cấp",
      "Tiếng Trung thương mại, soạn thảo hợp đồng và chứng từ kinh doanh",
      "Kỹ năng biên phiên dịch cơ bản và lễ tân đối ngoại công sở",
      "Văn hóa giao tiếp và quy tắc ứng xử thương mại Trung Quốc, Đài Loan"
    ],
    "career_paths": [
      "Trợ lý giám đốc, nhân viên thu mua tại công ty Trung Quốc, Đài Loan",
      "Chuyên viên nhân sự, quản lý đơn hàng sản xuất (Merchandiser)",
      "Phiên dịch viên kinh tế, chuyên viên xuất nhập khẩu",
      "Hướng dẫn viên du lịch đón khách nói tiếng Trung"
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
    "description": "Chuẩn năng lực TOPIK 4, quản trị văn phòng và am hiểu văn hóa Hàn Quốc.",
    "image_url": "/brochure/ctech_majors/24_tieng_han.jpg",
    "curriculum": [
      "Thành thạo 5 cấp độ Nghe, Nói, Đọc, Viết tiếng Hàn từ căn bản đến chuyên sâu",
      "Tiếng Hàn thương mại, soạn thảo văn bản hành chính và thư tín kinh doanh",
      "Kỹ thuật biên phiên dịch cơ bản và nâng cao",
      "Nghiệp vụ quản trị văn phòng và quy tắc văn hóa ứng xử doanh nghiệp Hàn"
    ],
    "career_paths": [
      "Trợ lý tiếng Hàn, nhân viên nhân sự, thu mua tập đoàn Hàn Quốc",
      "Chuyên viên quản lý đơn hàng, điều phối viên sản xuất",
      "Phiên dịch viên hội nghị, văn bản kinh tế",
      "Giáo viên tiếng Hàn tại các trung tâm ngoại ngữ"
    ]
  },
  {
    "slug": "25-phien-dich-ti-ng-d-c-kinh-t-thuong-mai",
    "name": "Phiên dịch Tiếng Đức Kinh tế, Thương mại",
    "group_name": "Ngoại ngữ",
    "faculty_name": "Khoa 6: Ngoại ngữ",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Năng lực chuẩn B2 Châu Âu, dịch thuật kinh tế và bệ phóng làm việc tại Đức.",
    "image_url": "/brochure/ctech_majors/25_phien_dich_duc.jpg",
    "curriculum": [
      "Ngữ âm thực hành, ngữ pháp chuyên sâu và hoàn thiện 4 kỹ năng ngôn ngữ",
      "Tiếng Đức kinh tế, thương mại và giao tiếp xử lý công việc nơi công sở",
      "Kỹ thuật phiên dịch đuổi, dịch hội thảo và biên dịch văn bản kinh tế",
      "Văn hóa doanh nghiệp Đức và tác phong làm việc chuẩn mực châu Âu"
    ],
    "career_paths": [
      "Phiên dịch viên kinh tế, thương mại",
      "Trợ lý ban giám đốc tại doanh nghiệp Đức, châu Âu",
      "Chuyên viên điều phối dự án liên kết giáo dục, thương mại Đức - Việt",
      "Tư vấn viên du học, định cư nghề tại CHLB Đức"
    ]
  },
  {
    "slug": "26-ti-ng-nh-t",
    "name": "Tiếng Nhật",
    "group_name": "Ngôn ngữ – Văn hóa Nhật Bản và Phát triển quốc tế",
    "faculty_name": "Khoa 7: Ngôn ngữ – Văn hóa Nhật Bản và Phát triển quốc tế",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Chuẩn quốc tế JLPT N3, văn hóa Omotenashi và cơ hội thực tập hưởng lương tại Nhật.",
    "image_url": "/brochure/ctech_majors/26_tieng_nhat.jpg",
    "curriculum": [
      "4 cấp độ ngữ pháp, đọc hiểu, nghe nói và viết văn bản tiếng Nhật",
      "Tiếng Nhật du lịch, tiếng Nhật soạn thảo văn bản và giao tiếp doanh nghiệp",
      "Luyện đề chuyên sâu theo chuẩn cấu trúc kỳ thi quốc tế JLPT",
      "Văn hóa ứng xử Omotenashi và kỷ luật làm việc chuẩn Nhật Bản"
    ],
    "career_paths": [
      "Trợ lý tiếng Nhật, nhân viên hành chính - nhân sự công ty Nhật Bản",
      "Biên phiên dịch viên tiếng Nhật",
      "Kỹ sư cầu nối cơ sở, chăm sóc khách hàng Nhật Bản",
      "Làm việc tại Nhật Bản theo diện thực tập sinh/kỹ sư"
    ]
  },
  {
    "slug": "27-nong-nghi-p-cong-ngh-cao",
    "name": "Nông nghiệp công nghệ cao",
    "group_name": "Kinh tế, Du lịch và Truyền thông",
    "faculty_name": "Khoa 4: Kinh tế, Du lịch và Truyền thông",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Nhân giống nuôi cấy mô, tự động hóa nhà màng và canh tác chuẩn VietGAP.",
    "image_url": "/brochure/ctech_majors/27_nong_nghiep.jpg",
    "curriculum": [
      "Sinh lý cây trồng, dinh dưỡng giá thể và quản lý dịch hại sinh học",
      "Kỹ thuật nhân giống vô tính bằng phương pháp nuôi cấy mô tế bào",
      "Vận hành hệ thống tưới tự động, nhà màng thông minh và trồng rau thủy canh",
      "Quản lý chất lượng nông sản VietGAP, sơ chế chế biến và bảo quản sau thu hoạch"
    ],
    "career_paths": [
      "Kỹ thuật viên phòng thí nghiệm nuôi cấy mô thực vật",
      "Quản lý kỹ thuật trang trại nhà màng nông nghiệp công nghệ cao",
      "Cán bộ chuyển giao kỹ thuật nông nghiệp hữu cơ",
      "Chuyên viên kiểm soát chất lượng nông sản VietGAP"
    ]
  },
  {
    "slug": "28-cnkt-ki-n-truc",
    "name": "Công nghệ kỹ thuật kiến trúc",
    "group_name": "Công nghệ ô tô",
    "faculty_name": "Khoa 2: Công nghệ ô tô",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Triển khai bản vẽ kiến trúc 2D/3D, thiết kế nội thất và lập dự toán thi công.",
    "image_url": "/brochure/ctech_majors/28_kien_truc.jpg",
    "curriculum": [
      "Vẽ kỹ thuật xây dựng, phối cảnh kiến trúc và cấu tạo kiến trúc công trình",
      "Phần mềm chuyên ngành: Triển khai AutoCAD, mô hình hóa Revit và SketchUp",
      "Thực hiện chuỗi 4 đồ án thiết kế nhà ở, biệt thự và công trình công cộng",
      "Kỹ thuật thi công, trắc địa, trang trí nội ngoại thất và lập dự toán xây dựng"
    ],
    "career_paths": [
      "Họa viên kiến trúc, triển khai bản vẽ kỹ thuật 2D/3D",
      "Chuyên viên thiết kế và diễn họa 3D nội - ngoại thất",
      "Giám sát thi công hoàn thiện kiến trúc, nội thất",
      "Cán bộ quản lý hồ sơ bản vẽ tại các công ty tư vấn thiết kế"
    ]
  },
  {
    "slug": "29-cnkt-xay-d-ng",
    "name": "Công nghệ kỹ thuật xây dựng",
    "group_name": "Công nghệ ô tô",
    "faculty_name": "Khoa 2: Công nghệ ô tô",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Tổ chức thi công hiện trường, giám sát kỹ thuật và bóc tách dự toán công trình.",
    "image_url": "/brochure/ctech_majors/29_xay_dung.jpg",
    "curriculum": [
      "Vẽ kỹ thuật, cơ học kết cấu, kết cấu bê tông cốt thép và vật liệu xây dựng",
      "Kỹ thuật thi công từ móng, ván khuôn, cốt thép, đổ bê tông đến xây trát ốp lát",
      "Đo đạc trắc địa hiện trường và hoàn thiện lắp đặt mạng điện nước công trình",
      "Bóc tách khối lượng vật tư và lập dự toán chi phí xây dựng"
    ],
    "career_paths": [
      "Cán bộ kỹ thuật thi công hiện trường",
      "Cán bộ giám sát kỹ thuật chất lượng công trình",
      "Chuyên viên bóc tách khối lượng và lập dự toán xây dựng",
      "Đội trưởng thi công, Cán bộ an toàn lao động"
    ]
  },
  {
    "slug": "30-cnkt-cong-trinh-xay-d-ng",
    "name": "Công nghệ kỹ thuật công trình xây dựng",
    "group_name": "Công nghệ ô tô",
    "faculty_name": "Khoa 2: Công nghệ ô tô",
    "degree": "Cao đẳng",
    "duration": "3 năm",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Phân tích kết cấu phần mềm SAP2000, trắc đạc và lập hồ sơ thanh quyết toán (QS).",
    "image_url": "/brochure/ctech_majors/30_cong_trinh_xd.jpg",
    "curriculum": [
      "Cơ kỹ thuật, cơ học đất nền móng và kết cấu bê tông cốt thép",
      "Phân tích ứng lực và mô phỏng kết cấu công trình bằng phần mềm SAP2000",
      "Trắc địa công trình cao tầng, biện pháp tổ chức thi công tiên tiến",
      "Lập hồ sơ dự toán, quản lý hao phí và thanh quyết toán công trình xây dựng"
    ],
    "career_paths": [
      "Kỹ sư thực hành quản lý dự án công trình",
      "Kỹ sư QS (bóc tách khối lượng và thanh quyết toán)",
      "Cán bộ trắc đạc kỹ thuật công trình",
      "Kỹ thuật viên hiện trường các dự án nhà xưởng, hạ tầng"
    ]
  },
  {
    "slug": "31-ti-ng-d-c-h-trung-c-p",
    "name": "Tiếng Đức",
    "group_name": "Ngoại ngữ",
    "faculty_name": "Khoa 6: Ngoại ngữ",
    "degree": "Đào tạo theo yêu cầu",
    "duration": "Theo yêu cầu",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đào tạo tinh gọn 2 năm, phản xạ giao tiếp đời sống và định hướng làm việc tại Đức.",
    "image_url": "/brochure/ctech_majors/31_tieng_duc_tc.jpg",
    "curriculum": [
      "Ngữ âm căn bản, ngữ pháp cốt lõi và rèn luyện 4 kỹ năng Nghe - Nói - Đọc - Viết",
      "Tiếng Đức giao tiếp đời sống và tình huống làm việc nơi công sở",
      "Tiếng Đức thương mại cơ bản và văn hóa giao tiếp nước Đức",
      "Thực tập nhận thức tại doanh nghiệp"
    ],
    "career_paths": [
      "Nhân viên văn phòng, trợ lý biết tiếng Đức",
      "Nhân viên hỗ trợ khách hàng, dịch thuật cơ bản",
      "Chuyển tiếp du học nghề tại CHLB Đức"
    ]
  },
  {
    "slug": "32-di-n-dan-dung-h-so-c-p",
    "name": "Điện dân dụng",
    "group_name": "Điện – Điện tử và Vi mạch bán dẫn",
    "faculty_name": "Khoa 3: Điện – Điện tử và Vi mạch bán dẫn",
    "degree": "Đào tạo theo yêu cầu",
    "duration": "Theo yêu cầu",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Khóa nghề cấp tốc 3 tháng: Lắp đặt mạng điện sinh hoạt và sửa chữa thiết bị gia dụng.",
    "image_url": "/brochure/ctech_majors/32_dien_dan_dung.jpg",
    "curriculum": [
      "Quy tắc an toàn điện và sử dụng dụng cụ đo kiểm điện áp, dòng điện",
      "Kỹ thuật đi dây, lắp đặt bảng điện, thiết bị đóng cắt và mạng điện gia đình",
      "Chẩn đoán và sửa chữa các hư hỏng thường gặp ở thiết bị điện dân dụng",
      "Bảo dưỡng định kỳ động cơ điện xoay chiều 1 pha và bình nóng lạnh"
    ],
    "career_paths": [
      "Thợ kỹ thuật lắp đặt & sửa chữa điện sinh hoạt gia đình",
      "Nhân viên bảo trì điện tại các tòa nhà, khách sạn, xí nghiệp",
      "Tự mở cơ sở dịch vụ sửa chữa thiết bị điện dân dụng"
    ]
  },
  {
    "slug": "33-nhan-vien-cham-soc-ngu-i-cao-tu-i",
    "name": "Chăm sóc sức khỏe người cao tuổi",
    "group_name": "Chăm sóc sức khỏe",
    "faculty_name": "Khoa 5: Chăm sóc sức khỏe",
    "degree": "Đào tạo theo yêu cầu",
    "duration": "Theo yêu cầu",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Kỹ thuật hỗ trợ sinh hoạt, dinh dưỡng bệnh lý và xoa bóp bấm huyệt phục hồi.",
    "image_url": "/brochure/ctech_majors/33_cham_soc_nct.jpg",
    "curriculum": [
      "Giải phẫu sinh lý cơ bản và tâm lý học người cao tuổi",
      "Kỹ năng hỗ trợ di chuyển, vệ sinh cá nhân và phòng ngừa loét tì đè",
      "Chăm sóc người bệnh mãn tính: Huyết áp, tai biến, sa sút trí tuệ, xương khớp",
      "Chế độ dinh dưỡng dưỡng sinh, kỹ thuật xoa bóp bấm huyệt và sơ cứu khẩn cấp"
    ],
    "career_paths": [
      "Nhân viên chăm sóc tại các viện dưỡng lão, trung tâm bảo trợ xã hội",
      "Nhân viên hỗ trợ chăm sóc tại khoa lão khoa các bệnh viện",
      "Chăm sóc y tế riêng cho người cao tuổi tại gia đình"
    ]
  },
  {
    "slug": "34-cong-ngh-ky-thu-t-di-u-khi-n-t-d-ng-h-trung-c-p",
    "name": "Công nghệ kỹ thuật điều khiển tự động",
    "group_name": "Điện – Điện tử và Vi mạch bán dẫn",
    "faculty_name": "Khoa 3: Điện – Điện tử và Vi mạch bán dẫn",
    "degree": "Đào tạo theo yêu cầu",
    "duration": "Theo yêu cầu",
    "tuition": "Theo quy định Nhà trường (Hỗ trợ học bổng 500+ doanh nghiệp)",
    "description": "Đấu nối tủ điện công nghiệp, bảo dưỡng thiết bị điện và lập trình PLC căn bản.",
    "image_url": "/brochure/ctech_majors/34_dieu_khien_tc.jpg",
    "curriculum": [
      "An toàn điện, kỹ thuật đo lường cảm biến và linh kiện điện tử",
      "Vận hành máy điện, khí cụ điện và mạch biến đổi công suất",
      "Lắp đặt tủ điện công nghiệp và mạch điều khiển động cơ điện",
      "Lập trình logic căn bản và lập trình điều khiển hệ thống PLC"
    ],
    "career_paths": [
      "Kỹ thuật viên bảo trì máy móc dây chuyền sản xuất",
      "Thợ lắp ráp và đấu nối tủ điện điều khiển",
      "Nhân viên vận hành thiết bị tại các nhà máy công nghiệp"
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
