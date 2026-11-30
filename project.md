# CTECH / UTECH Campus — Salekit Flipbook (Hồ sơ bàn giao dự án)

> **Cập nhật lần cuối:** 2026-11-30  
> **Thư mục mã nguồn:** `c:\Users\Quick\Desktop\it\utech-campus`  
> **GitHub Repository:** `https://github.com/vjpr0/utech-campus.git` (Private · nhánh `main`)

---

## 1. Cấu trúc tệp trọng tâm

- `client/src/pages/SalekitFlipbook.tsx`: Giao diện sách lật 64 trang (`TOTAL_PAGES = 64`):
  - Trang 01: Bìa trước
  - Trang 02–04: Giới thiệu, Lời mở đầu & Tâm thư
  - Trang 05–15: Tổng quan CTECH, 7 Khoa đào tạo, cơ sở vật chất, lộ trình
  - Trang 16: Trang Greeting mới chèn sau sơ đồ 7 Khoa
  - Trang 17–50: **34 trang Chuyên ngành CTECH** (`.vid-page-single`, mỗi trang hiển thị `.vid-intro-split` với ảnh `major.imageLeft` trong `.vid-intro-photo`)
  - Trang 51–64: Các trang tổng kết & bìa sau
- `client/src/data/flipbookData.ts`: Mảng `BOOK_MAJORS` gồm 6 ngành `UTECH` và **34 ngành `CTECH`**.
- `client/src/styles/salekit.css`: Toàn bộ CSS layout của Flipbook.
- `client/src/components/FlipbookEnhancements.tsx`: Mind map & các thành phần tương tác.
- `client/public/brochure/`: Thư mục ảnh tĩnh local (`ctech_official/`, `ctech_majors/`, `events/`, `partners/`, `pdf_library/`, `ctech_logo_web.png`).

---

## 2. Nhật ký công việc đã hoàn thành (theo Git commits)

- `0f66740` — Khởi tạo repo `utech-campus` và toàn bộ cấu trúc CTECH Salekit Flipbook.
- `c353e94` & `1b809a2` — Gắn logo CTECH nền trong suốt (`/brochure/ctech_logo_web.png`) ở gáy sách làm watermark, chỉ hiển thị trên 34 trang chuyên ngành (`.vid-page-single`).
- `baa5aab`, `22a00a1`, `3a90e06` — Chuẩn hóa thông số đầu ra (`100% Sinh viên ra trường có việc làm`), bỏ chữ `"Bằng chứng"` và số lượng đối tác; đồng bộ kích thước chữ Lời mở đầu – Tâm thư (Trang 03–04); xóa phụ đề thừa trên Trang 01; mở rộng hộp tiêu đề xanh lá `.vid-intro-split` và bỏ lớp blur che ảnh.
- `6da297e` — Thêm Trang 16 Greeting sau sơ đồ 7 Khoa (nâng tổng số trang lên `64`), thu gọn khung `.vid-knowledge-sec` để nới rộng hộp tiêu đề chuyên ngành và khung ảnh `.vid-intro-photo`.
- `190668b` — Thay thế 34 ảnh `imageLeft` trong `flipbookData.ts` bằng 34 ảnh riêng biệt lưu cục bộ tại `client/public/brochure/ctech_majors/` (hết trùng lặp giữa Quản trị kinh doanh & Marketing, bỏ ảnh tờ rơi sai mã `6720501` của Điều dưỡng, bỏ ảnh `VNBA Beauty Awards` của Chế biến món ăn, bỏ ảnh xe Hino của Tiếng Hàn, bỏ ảnh múa Nhật của Tiếng Đức, bỏ ảnh bệnh viện/ký MOU của Xây dựng). Build `npm run build` đã pass sau chỉnh sửa.

---

## 3. Tồn đọng cần xử lý & Mong muốn cho Co-worker / Phiên sau

### ⚠️ Vấn đề tồn đọng quan trọng nhất
1. **9/34 ngành đang dùng ảnh minh họa AI (phong cách hoạt hình) lấy từ `ctech.edu.vn/storage/categories/`**:
   - Các file ảnh cần thay bằng **ảnh chụp thật 100% của CTECH**:
     - `05_vi_mach.jpg` (Vi mạch bán dẫn)
     - `12_marketing.jpg` (Marketing)
     - `13_logistics.jpg` (Logistics)
     - `22_tieng_anh.jpg` (Tiếng Anh)
     - `23_tieng_trung.jpg` (Tiếng Trung Quốc)
     - `27_nong_nghiep.jpg` (Nông nghiệp công nghệ cao)
     - `30_cong_trinh_xd.jpg` (CNKT Công trình xây dựng)
     - `31_tieng_duc_tc.jpg` (Tiếng Đức Hệ Trung cấp)
     - `33_cham_soc_nct.jpg` (Nhân viên chăm sóc người cao tuổi)
   - **Yêu cầu bắt buộc từ chủ dự án:**
     - **KHÔNG dùng ảnh hoạt hình / AI** (kể cả ảnh AI nằm trên web CTECH).
     - **TUYỆT ĐỐI KHÔNG dùng ảnh stock / người nước ngoài từ Wikimedia, Openverse, Unsplash...**
     - **CHỈ dùng ảnh chụp thật của sinh viên, giảng viên, xưởng thực hành, hoạt động tại CTECH.** Nếu ngành nào trên website CTECH thực sự không có ảnh chụp thật phù hợp, phải báo lại để chủ dự án cung cấp ảnh gốc, không tự ý lấy ảnh ngoài hoặc ảnh AI thế chỗ.
2. **Một số ảnh chụp thật có thể cải thiện cho sát ngành hơn nếu tìm thấy ảnh tốt hơn trong kho CTECH:**
   - `11_qtkd.jpg` (Quản trị kinh doanh): hiện đang là ảnh thí sinh cầm mic thuyết trình Shark Tank CTECH (slide hơi sáng gắt).
   - `24_tieng_han.jpg` (Tiếng Hàn Quốc): hiện là ảnh giảng viên Hàn Quốc đứng trước bảng chữ Hàn, có thể đổi sang ảnh lớp sinh viên học tiếng Hàn hoặc hoạt động giao lưu Hàn Quốc nếu có ảnh rõ hơn.
   - `16_du_lich.jpg` (Hướng dẫn du lịch): hiện là ảnh đoàn sinh viên Khoa Du lịch tại sảnh khách sạn Ascott Tây Hồ.
3. **Chưa chạy kiểm tra trực quan toàn bộ 34 trang trên trình duyệt (Playwright):**
   - Mới chạy `npm run build` và xem ảnh contact sheet cắt tĩnh; chưa mở đủ 34 trang trên Flipbook để kiểm tra hiển thị thực tế và `naturalWidth > 0`.

---

## 4. Kho dữ liệu ảnh CTECH ĐÃ TẢI SẴN cho phiên sau (Không cần crawl lại)

Ở cuối phiên trước, toàn bộ **706 bài viết** trên `https://ctech.edu.vn/` đã được quét và tải sẵn **2.329 ảnh** về thư mục scratch:

- **Thư mục ảnh gốc:**  
  `C:\Users\Quick\.gemini\antigravity\brain\9930a507-64c6-4125-96cd-704ec05385c5\scratch\ctech_all_posts\`
  - Gồm `a001.jpg` đến `a2329.jpg` và tệp chỉ mục `manifest.json` (chứa `url`, `src` là slug bài viết gốc trên `ctech.edu.vn`, `w`, `h`).
- **94 bảng ảnh xem trước (Contact Sheets, 25 ảnh/tấm):**  
  `C:\Users\Quick\.gemini\antigravity\brain\9930a507-64c6-4125-96cd-704ec05385c5\scratch\all_sheet_1.jpg` .. `all_sheet_94.jpg`

### Quy trình khuyến nghị cho Co-worker / Phiên làm việc tiếp theo
1. **Lọc ảnh thật từ `ctech_all_posts/manifest.json`**: Tìm theo slug bài viết (`src`) hoặc duyệt các `all_sheet_*.jpg` cho 9 ngành đang dùng ảnh AI + các ngành cần nâng cấp (`vi-mach`, `ban-dan`, `marketing`, `kinh-doanh`, `logistics`, `tieng-anh`, `tieng-trung`, `tieng-han`, `tieng-duc`, `nong-nghiep`, `xay-dung`, `cong-trinh`, `cham-soc`, `nguoi-cao-tuoi`, `dieu-duong`, `thuc-tap`).
2. **Kiểm duyệt bằng mắt 100% ảnh được chọn** trước khi đưa vào `client/public/brochure/ctech_majors/` (đảm bảo là ảnh chụp thật, đúng ngành, không dính poster chữ quảng cáo sai mã, không bị cắt mất đầu/mặt khi ghép vào khung `.vid-intro-photo` tỉ lệ ngang ~2:1, và không trùng lặp giữa 34 ngành).
3. **Báo cáo trung thực những ngành thiếu ảnh thật:** Nếu sau khi lọc hết 2.329 ảnh trong `ctech_all_posts/` mà ngành nào vẫn không có ảnh chụp thật phù hợp, liệt kê rõ tên ngành để chủ dự án gửi bổ sung ảnh thật.
4. **Kiểm tra trên trình duyệt & Đóng gói:**
   - Chạy `npm run build` trong `utech-campus/client`.
   - Dùng Playwright kiểm tra trực tiếp các spread trang 17–50 trên `http://localhost:5173` (đảm bảo `naturalWidth > 0`, bố cục chuẩn).
   - Commit & push lên `origin/main` (chú ý truyền token qua header tạm khi push, không lưu token vào `.git/config`).
