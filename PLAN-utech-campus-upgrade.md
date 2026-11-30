# 📋 KẾ HOẠCH NÂNG CẤP TOÀN DIỆN UTECH FUTURE CAMPUS
> **Kế hoạch chiến lược**: PLAN-utech-campus-upgrade.md  
> **Chủ nhiệm dự án**: Anh Bảo Anh IT  
> **Đơn vị thực thi**: Antigravity Orchestrator & Fullstack Team  
> **Tiêu chuẩn áp dụng**: `/ui-ux-pro-max` (Frontend 2026 Standards) & Zero-Silent-Failure Backend  

---

## 🎯 1. Mục tiêu chiến lược (Core Objectives)

1. **Khắc phục lỗi hiển thị & bố cục (Layout Fixes)**:
   - Xóa bỏ hoàn toàn lỗi ngắt đôi chữ trên Navbar (`white-space: nowrap`), tối ưu khoảng cách hiển thị 1 dòng mượt mà trên mọi độ phân giải.
   - Chuyển đổi các khối danh sách nhiều thẻ (Góc chia sẻ / Giảng viên) từ dạng rớt dòng lẻ loi sang **Horizontal Physics Carousel (Slider ngang)** có nút điều hướng ❮ ❯ và hỗ trợ vuốt chạm / kéo thả.
2. **Nâng cấp hoạt ảnh đỉnh cao (`/ui-ux-pro-max`)**:
   - Trang bị hiệu ứng kính lỏng (Liquid Glass Header) mờ dần khi cuộn.
   - Thêm bộ đếm nhảy số tự động (Animated Counter) cho các chỉ số thành tích (12,500+ sinh viên, 98.6% việc làm, 35 Tỷ học bổng).
   - Thêm hiệu ứng viên thuốc trượt theo chuột (Magnetic Hover Glider) trên menu.
   - Thêm hiệu ứng thẻ xuất hiện so le (Staggered Scroll Reveal) và ánh sáng quét qua nút CTA (Shimmer Effect).
3. **Gia cố Backend bền vững (Production-Ready)**:
   - Khẳng định và tối ưu độ bền vững của SQLite (`node:sqlite` DatabaseSync file-based).
   - Bổ sung tính năng xuất dữ liệu hồ sơ tuyển sinh ra file Excel (.xlsx).
   - Tích hợp middleware kiểm tra định dạng dữ liệu (validation) và cơ chế tự động backup cơ sở dữ liệu định kỳ.

---

## ⚠️ 2. Đánh giá rủi ro & Rào chắn (Risk Analysis & Guardrails)

> [!IMPORTANT]
> **Về tính toàn vẹn dữ liệu SQLite**: Tuyệt đối không xóa hay ghi đè file `utech-campus/data/utech.db` khi cập nhật code để đảm bảo hồ sơ đã nộp của thí sinh không bị mất mát. Mọi thay đổi schema phải dùng migration an toàn (`ALTER TABLE` hoặc `CREATE TABLE IF NOT EXISTS`).

> [!WARNING]
> **Về hiệu năng hoạt ảnh (60FPS Performance)**: Chỉ sử dụng các thuộc tính CSS được GPU tăng tốc (`transform`, `opacity`, `backdrop-filter`). Tránh animate các thuộc tính gây reflow nặng như `width`, `height`, `left`, `top`.

> [!TIP]
> **Trải nghiệm Responsive Mobile**: Khi trên màn hình điện thoại (<768px), thanh Slider ngang sẽ tự động bật tính năng Touch-Swipe Native của trình duyệt kết hợp CSS Scroll Snap để vuốt ngón tay nhẹ nhàng như ứng dụng di động.

---

## 🗺️ 3. Lộ trình triển khai chi tiết (Phase Breakdown)

```mermaid
graph TD
    P1[Phase 1: Fix Bố cục & Dựng Slider Ngang] --> P2[Phase 2: Hoạt ảnh UI/UX Pro Max]
    P2 --> P3[Phase 3: Gia cố Backend & Export Excel]
    P3 --> P4[Phase 4: Kiểm thử E2E & Bàn giao]
```

### 🔹 GIAI ĐOẠN 1: Bố cục & Horizontal Carousel Engine
*Mục tiêu: Xử lý dứt điểm 2 lỗi giao diện trong phản hồi của anh Bảo Anh.*
- [ ] **Task 1.1 (Navbar single-line)**:
  - Cập nhật `.nav-item` với `white-space: nowrap;`.
  - Tinh chỉnh `gap` và font-size của Navbar; bổ sung padding an toàn để toàn bộ 10 mục menu hiển thị hoàn hảo trên 1 dòng duy nhất.
- [ ] **Task 1.2 (Horizontal Carousel Component)**:
  - Xây dựng component `CarouselSlider.tsx` tái sử dụng được cho cả **Góc chia sẻ (Reviews)** và **Đội ngũ Giảng viên**.
  - Thiết lập CSS Scroll-snap (`scroll-snap-type: x mandatory`).
  - Tích hợp 2 nút điều hướng mũi tên tròn (❮ / ❯) gắn hiệu ứng chuyển động mượt mà (`scrollBy({ behavior: 'smooth' })`).
  - Hỗ trợ thao tác kéo thả chuột (Drag-to-Scroll).

---

### 🔹 GIAI ĐOẠN 2: Bộ hoạt ảnh Visuals & Motion Pro Max
*Mục tiêu: Biến cổng thông tin thành một trải nghiệm công nghệ tương lai đầy cảm hứng.*
- [ ] **Task 2.1 (Liquid Glass Sticky Navbar)**:
  - Hook lắng nghe sự kiện scroll (`useScrollPosition`).
  - Header kích hoạt hiệu ứng kính mờ `backdrop-filter: blur(20px)` và viền dạ quang nhẹ khi rời khỏi vị trí đầu trang.
- [ ] **Task 2.2 (Animated Stat Counters & Mesh Glow)**:
  - Component `Counter.tsx` sử dụng `requestAnimationFrame` và `IntersectionObserver` để kích hoạt hiệu ứng nhảy số khi cuộn tới.
  - Tạo 2 vùng hào quang (Mesh Gradient Orbs) trôi nhẹ phía sau tiêu đề Hero.
- [ ] **Task 2.3 (Micro-Interactions & Shimmer)**:
  - Thêm hiệu ứng ánh sáng quét ngang (Shimmer Sweep) trên nút *"Đăng ký tư vấn"*.
  - Thêm hiệu ứng bay bồng bềnh tự nhiên (`@keyframes float`) cho huy hiệu "TOP 1".
  - Thêm tab chuyển đổi lướt trượt mượt mà (Sliding Pill) cho bộ lọc Reviews và Ngành học.

---

### 🔹 GIAI ĐOẠN 3: Gia cố Backend & Tính năng Quản trị
*Mục tiêu: Đảm bảo dữ liệu bền vững, tiện lợi cho ban tuyển sinh trích xuất thông tin.*
- [ ] **Task 3.1 (Thư viện Export Excel)**:
  - Thêm endpoint `GET /api/admissions/registrations/export` sinh file `.xlsx` trực tiếp từ SQLite.
  - Tích hợp nút "Xuất file Excel" trên trang `/admin` để anh Bảo Anh và nhà trường tải danh sách thí sinh bất kỳ lúc nào.
- [ ] **Task 3.2 (Validation Middleware & Auto Backup)**:
  - Kiểm tra tính hợp lệ của Số điện thoại (10 chữ số) và Email trước khi ghi vào Database.
  - Thiết lập cơ chế tự động tạo snapshot sao lưu `utech-backup.db` mỗi khi server khởi động.

---

### 🔹 GIAI ĐOẠN 4: Kiểm thử, Tối ưu & Bàn giao
*Mục tiêu: Đảm bảo không lỗi trên mọi trình duyệt và mạng LAN.*
- [ ] **Task 4.1 (Biên dịch & Kiểm thử)**:
  - Chạy `npm run build` trên cả Client và Server đảm bảo 0 lỗi TypeScript.
  - Kiểm thử luồng gửi form và xem kết quả trên trang Admin qua mạng LAN (`192.168.62.86:5173`).
- [ ] **Task 4.2 (Bàn giao & Hướng dẫn)**:
  - Cập nhật tài liệu kỹ thuật và hướng dẫn sử dụng các tính năng mới cho anh Bảo Anh.

---

## 🔍 4. Kế hoạch xác thực (Verification Checklist)

| Tiêu chí kiểm tra | Phương pháp | Kết quả mong đợi |
| :--- | :--- | :--- |
| **Không vỡ chữ Navbar** | Kiểm tra trực quan trên màn hình từ 1200px trở lên | 100% các chữ nằm trên 1 hàng, không ngắt đôi từ |
| **Slider ngang Reviews** | Click nút ❮ ❯ và kéo chuột lướt | Cuộn ngang mượt mà, không còn card lẻ loi ở hàng 2 |
| **Nhảy số thống kê** | F5 tải lại trang và cuộn xuống | Các con số 12,500+, 98.6% nhảy từ 0 lên đích |
| **Lưu & Xuất Excel** | Nộp 1 hồ sơ thử nghiệm, bấm nút Export | File Excel tải về mở được trên Microsoft Excel |
| **Truy cập mạng LAN** | Mở trình duyệt tại `192.168.62.86:5173` | Tải trang hoàn hảo với HTTP 200 OK |
