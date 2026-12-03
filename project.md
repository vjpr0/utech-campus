# CTECH / UTECH Campus — Salekit Flipbook (Hồ sơ bàn giao dự án)

> **Cập nhật lần cuối:** 2026-12-03 — **Cuốn THPT Hà Nội: khung + nội dung V3 (~45 trang), đã build OK**  
> **Thư mục mã nguồn (Mac):** `/Users/mr.steve/Documents/GitHub/utech-campus`  
> **Thư mục mã nguồn (Windows):** `c:\Users\Quick\Desktop\it\utech-campus`  
> **GitHub Repository:** `https://github.com/vjpr0/utech-campus.git` (Private · nhánh `main`)  
> **Chạy local:** `cd client && npm run dev`  
> - CTECH: `http://localhost:5173/salekit/flipbook`  
> - THPT: `http://localhost:5173/salekit/thpt`  
> **Nguồn nội dung THPT:** file Word `THPT_Ha_Noi_Noi_dung_cam_nang_2027_2028_V3.docx` (03/12/2026) — đã map vào `thptData.ts`  
> *(Server SQLite có thể báo `no such table: majors` — không ảnh hưởng xem flipbook vì dữ liệu trang là tĩnh ở frontend.)*

---

## 1. Cấu trúc tệp trọng tâm

- `client/src/pages/SalekitThptFlipbook.tsx`: Sách lật **THPT Hà Nội** (~45 trang, `PAGE_IDS` trong file); route `/salekit/thpt`. Tách khỏi CTECH — **không sửa** `SalekitFlipbook.tsx` khi chỉ làm THPT.
- `client/src/data/thptData.ts`: Dữ liệu THPT (A–H, FAQ, 4 nhóm chương trình); `null` = `[CHỜ BỔ SUNG]`.
- `client/src/styles/thpt-flipbook.css`: CSS riêng class `th-*`.
- `THPT-yeu-cau-noi-dung.md`: Checklist nội dung gửi nhà trường.
- `client/src/pages/SalekitFlipbook.tsx`: Giao diện sách lật 64 trang (`TOTAL_PAGES = 64`):
  - Trang 01: Bìa trước
  - Trang 02–04: Giới thiệu, Lời mở đầu & Tâm thư
  - Trang 05–15: Tổng quan CTECH, 7 Khoa đào tạo, cơ sở vật chất, lộ trình
  - Trang 16: Trang Greeting mới chèn sau sơ đồ 7 Khoa
  - Trang 17–50: **34 trang Chuyên ngành CTECH** (`.vid-page-single`, mỗi trang hiển thị `.vid-intro-split` với ảnh `major.imageLeft` trong `.vid-intro-photo`)
  - Trang 51–64: Sự kiện, poster brochure (52–60), tổng kết & bìa sau
- `client/src/data/flipbookData.ts`: `BOOK_MAJORS`, `CTECH_MAJORS_DATA` (34 ngành V2, sắp xếp theo Khoa 1→7 rồi `num`), `getCtechTrainingStats()`, `CtechTrainingGroup`, `DOMESTIC_PARTNER_GROUPS`, `INTL_PARTNER_GROUPS`, …
- `client/src/data/ctech_34_nganh_app_data_v2.json`: Nguồn V2 (đối chiếu khi cập nhật).
- `client/src/data/backups/`: Bản sao lưu trước khi đồng bộ V2 (ví dụ `flipbookData.pre-v2-2026-12-03.ts`).
- `client/scripts/apply-ctech-v2.mjs` / `verify-ctech-v2.mjs`: Áp & kiểm tra đồng bộ 34 ngành theo V2.
- `client/src/styles/salekit.css`: Toàn bộ CSS layout của Flipbook (gồm poster `.fb3d-fullposter-page`, StPageFlip `.fb3d-stf-*`, chế độ compact/scaled-spread).
- `client/src/styles/portal-home.css`: Giao diện trang chổ Portal (`PortalDashboard.tsx`, 64 trang cẩm nang).
- `client/src/components/FlipbookEnhancements.tsx`: Mind map 7 Khoa & các thành phần tương tác.
- `client/public/brochure/`: Ảnh tĩnh (`ctech_official/`, `ctech_majors/`, `events/`, `partners/`, `pdf_library/`, poster `ctech_*.jpg`, `ctech_logo_web.png`).

---

## 2. Nhật ký công việc đã hoàn thành (theo Git commits)

- `0f66740` — Khởi tạo repo `utech-campus` và toàn bộ cấu trúc CTECH Salekit Flipbook.
- `c353e94` & `1b809a2` — Gắn logo CTECH nền trong suốt (`/brochure/ctech_logo_web.png`) ở gáy sách làm watermark, chỉ hiển thị trên 34 trang chuyên ngành (`.vid-page-single`).
- `baa5aab`, `22a00a1`, `3a90e06` — Chuẩn hóa thông số đầu ra (`100% Sinh viên ra trường có việc làm`), bỏ chữ `"Bằng chứng"` và số lượng đối tác; đồng bộ kích thước chữ Lời mở đầu – Tâm thư (Trang 03–04); xóa phụ đề thừa trên Trang 01; mở rộng hộp tiêu đề xanh lá `.vid-intro-split` và bỏ lớp blur che ảnh.
- `6da297e` — Thêm Trang 16 Greeting sau sơ đồ 7 Khoa (nâng tổng số trang lên `64`), thu gọn khung `.vid-knowledge-sec` để nới rộng hộp tiêu đề chuyên ngành và khung ảnh `.vid-intro-photo`.
- `190668b` — Thay thế 34 ảnh `imageLeft` trong `flipbookData.ts` bằng 34 ảnh riêng biệt lưu cục bộ tại `client/public/brochure/ctech_majors/` (hết trùng lặp giữa Quản trị kinh doanh & Marketing, bỏ ảnh tờ rơi sai mã `6720501` của Điều dưỡng, bỏ ảnh `VNBA Beauty Awards` của Chế biến món ăn, bỏ ảnh xe Hino của Tiếng Hàn, bỏ ảnh múa Nhật của Tiếng Đức, bỏ ảnh bệnh viện/ký MOU của Xây dựng). Build `npm run build` đã pass sau chỉnh sửa.
- `5a2beb9` — Thêm `project.md` bàn giao tiến độ và hướng dẫn phiên sau.

### Phiên 2026-12-01 (Mac / Cursor)

1. **Trang 03–04 (Lời nói đầu / Tâm thư):** Cân hai khung xanh (`fb3d-foreword-why`, `fb3d-principal-quote-banner`) cùng cao ~290px; trang 04 thêm thanh xanh + badge `04`.
2. **Trang 15 (7 Khoa · 34 ngành):** Ẩn đường nối Khoa→ngành (`.mm-line-branch { display: none }`); tăng cỡ chữ khoa/ngành + icon trong `FlipbookEnhancements.tsx` / `salekit.css`.
3. **Trang 52–60 (poster brochure):** Upscale 9 ảnh `client/public/brochure/ctech_*.jpg` (~596px → ~1200px); chỉnh CSS `.fb3d-fullposter-page` full-bleed, mép 8px, badge số trang; query `?v=4` trên ảnh poster.
4. **Lật trang bị kẹt / sai tọa độ:** Sửa `triggerFlipNext` / `triggerFlipPrev` dùng `rect.left`, `rect.top`, `pageWidth` (StPageFlip mặc định sai khi sách căn giữa).
5. **Trang lơ lửng dưới sách + kẹt quanh trang 50:**
   - Nguyên nhân A: React re-render tạo DOM trang trùng khi `setCurrentPage` → thêm `FlipbookLeavesGate` (memo không re-render), tách `.fb3d-page-source` khỏi stage, `MutationObserver` dọn leaf trùng.
   - Nguyên nhân B (chính cho poster 52–60): CSS `position: relative !important` trên `.fb3d-fullposter-page` **ghi đè** `position: absolute` của StPageFlip → trang poster xếp chồng thẳng xuống. Đã **bỏ** rule `position` đó.
6. **Logo đối tác trang 12** (bổ sung theo yêu cầu chủ dự án):
   - Điện tử – Bán dẫn: **Intel** → `partners/intel.svg`
   - Ô tô – Cơ khí: **Hyundai** → `partners/hyundai.svg`
   - Kinh tế – Du lịch & Nhân lực: **ManpowerGroup** → `partners/manpower.svg`
   - Cập nhật `PARTNER_BRANDS` + `DOMESTIC_PARTNER_GROUPS` trong `flipbookData.ts`.
7. Build client `npm run build --prefix client` đã pass sau các chỉnh sửa trên.

### Phiên 2026-12-02 (Windows — Hoàn thiện UI/UX Flipbook, Ảnh thật & Trình chiếu Slide)

1. **Thay sạch 9/34 ảnh AI bằng 100% ảnh chụp thật CTECH (`?v=real2`):**
   - Đã thay toàn bộ 9 ảnh AI hoạt hình (`05_vi_mach.jpg`, `12_marketing.jpg`, `13_logistics.jpg`, `22_tieng_anh.jpg`, `23_tieng_trung.jpg`, `27_nong_nghiep.jpg`, `30_cong_trinh_xd.jpg`, `31_tieng_duc_tc.jpg`, `33_cham_soc_nct.jpg`) bằng ảnh thật trích xuất từ bài viết `ctech.edu.vn`, đồng thời tinh chỉnh `getCareerPhoto` trong `SalekitFlipbook.tsx`.
2. **Tái cấu trúc toàn bộ 34 trang Chuyên ngành (Trang 17–50, `.mj-page`):**
   - Bỏ nhãn `Cao đẳng · 3 năm`, dời 2 nút `← 7 Khoa` và `Chi tiết ↗` xuống cạnh `Mã ngành`.
   - Chuẩn hóa tiêu đề mục: `"Bạn sẽ được trang bị kỹ năng và kiến thức gì?"` và `"Tại sao lại chọn {tên_ngành}?"`.
   - Nâng cấp bố cục theo **Phương án A**: đưa icon lên cùng hàng tiêu đề ở 3 box kỹ năng (chữ full chiều ngang), chuyển `"Tại sao lại chọn..."` thành 1 hàng ngang 3 thẻ, kéo box `"Cơ hội nghề nghiệp"` xuống sát đáy full chiều ngang với ảnh lớn (44%) + danh sách nghề rõ nét (`overflows: []` trên cả 34 ngành).
3. **Đồng bộ gáy sách & Trang 52–60 (Bộ ảnh Canva nét căng):**
   - Bỏ `data-density="hard"` trên bìa đầu/cuối để hết dải xanh đậm lòi ở mép trái trang trong; đổi nền `.fb3d-fullposter-page` sang trắng `#ffffff`.
   - Thay thế 8 ảnh Trang 53–60 từ bộ PNG Canva (`1800x2545`) và ảnh Trang 52 (`ctech_edu_passport.jpg`), xóa sạch thanh số trang in sẵn trên ảnh (`16`, `11..34`) để dùng thống nhất số trang `TRANG 52/64 – 60/64` của Flipbook (`?v=7`).
4. **Nâng cấp Trang 14 & Trang 51 (Sự kiện):**
   - `PhotoEvidenceStack` (Trang 14): tự động trượt slide mỗi 4s + nút Play/Pause + tạm dừng khi di chuột.
   - `EventsFestivalsPage` (Trang 51): bỏ danh sách bài viết dưới đáy, mở rộng khung sự kiện lớn và hiển thị 4 ảnh gallery cho mỗi sự kiện trong 12 sự kiện.
5. **Âm thanh giấy thật & Chế độ Trình chiếu Slide Mode:**
   - Tạo 2 file âm thanh nội bộ (`client/public/sounds/book-open.wav`, `page-flip.wav`) + `client/src/utils/flipSound.ts` (Web Audio API cache buffer) + nút bật/tắt `Âm thanh / Tắt tiếng` lưu `localStorage`.
   - Nâng cấp nút **Trình chiếu** thành Slide Mode toàn màn hình nền tối: HUD nổi tự ẩn sau 2.8s, chuyển đổi **2 trang / 1 trang phóng to**, con trỏ **Laser đỏ** (`L`), phím tắt (`←/→/Space/Esc/S/L/M`).
   - Ràng buộc tỉ lệ `.fb3d-stf-outer` theo chuẩn `1.6315` của StPageFlip + vùng đệm HUD để không bị cắt mép dưới ở mọi độ phân giải (`1536x864`, `1480x900`).
6. **Script khởi chạy `start.bat`:**
   - Cập nhật `start.bat` hỗ trợ 3 chế độ (Local Dev, Production, Cloudflare Quick Tunnel `--protocol http2` tự retry) và đồng bộ `start-utech.bat`.
7. **Kiểm chứng:** `npm run build` tại `client/` pass (`1.43s`) và Playwright xác nhận 34 trang chuyên ngành, Trang 52–60, âm thanh & Slide Mode hoạt động ổn định.

### Phiên 2026-12-02 (Chiều — Nâng cấp Backend Chịu tải, Cache Đa tầng, PostgreSQL `pgvector` & Hardening Pass)

> **Ràng buộc đã tuân thủ:** `0` tệp chạm vào `client/` để tránh tuyệt đối mọi xung đột Git với nhánh Frontend đang phát triển song song. Kế hoạch chi tiết xem tại [PLAN-backend-scale-cache-pgvector.md](./PLAN-backend-scale-cache-pgvector.md).

1. **Kiến trúc Database Dual-Mode (`PostgreSQL 17 + pgvector` & `SQLite Fallback`):**
   - Tạo `server/src/db/adapter.ts`, `postgres.ts`, `sqliteFallback.ts`, `seedCtech.ts` và cập nhật `server/src/db.ts`.
   - Bật sẵn extension `vector` (`0.8.7`), `unaccent` (`1.1`), `pg_trgm` (`1.6`); tạo cột `embedding vector(768)` + `search_text` + `search_tsv`; đánh đủ chỉ mục **HNSW** (Vector AI), **GIN** (`search_tsv` + `gin_trgm_ops` không dấu) và tạo bảng `knowledge_chunks` cho RAG sau này.
   - Đồng bộ dữ liệu seed **34 chuyên ngành CTECH thật** cùng thông tin thật của Trường (`Số 60 Quốc lộ 1A, xã Thường Tín, Hà Nội`, `1800 6770`, `contact@ctech.edu.vn`, `100%` việc làm, `500+` doanh nghiệp).
   - Giới hạn an toàn `PG_POOL_MAX=10`, `statement_timeout: 5000ms` và trần dòng truy vấn (`500` list / `5000` export).
2. **Hệ thống Cache 4 Tầng "Tỉ lệ thuận với Hiệu năng":**
   - Viết lại `server/src/utils/cache.ts` (`TieredCacheManager`) và tạo `server/src/middleware/httpCache.ts`.
   - **Pre-serialized Cache (`{ bodyStr, etag }`):** Chỉ `JSON.stringify` và băm Weak `ETag` (`SHA-1`) đúng **1 lần** khi query DB; mọi hit L1/L2 sau đó trả thẳng `bodyStr` hoặc `304 Not Modified`.
   - **L1 Bounded LRU (`500 keys / 32MB` trong worker)** + **L2 Redis 7 Shared Cache** + **Singleflight** (gộp request đồng thời khi hết hạn cache) + **O(1) Cache Version Counter** (`INCR ver:*` + Redis Pub/Sub thay hoàn toàn `SCAN`).
   - **Chống Cache Pollution:** Chuẩn hóa `?search=` (tối đa 40 ký tự) và bypass khỏi L1 LRU + Nginx micro-cache (`Cache-Control: private, no-cache`).
3. **Bảo mật, Non-blocking Excel Export & Quan sát (`server/src/middleware/`, `routes/`):**
   - Tạo `auth.ts` + `routes/auth.ts` (JWT HMAC-SHA256 thuần không phụ thuộc ngoài, bảo vệ Production bằng `assertProductionAuthConfig()` khi bật `ADMIN_AUTH_ENFORCED=true`). Tạm để `ADMIN_AUTH_ENFORCED=false` trong giai đoạn chuyển giao để `/admin` hiện tại chạy bình thường.
   - Tạo `rateLimit.ts` (Redis sliding/fixed window, fallback Memory): giới hạn form `/register` & `/contact` (`8 req/10p`), `/auth/login` (`5 req/15p`), `/semantic-search` (`30 req/p`), `/export` (`4 req/p`).
   - Tạo `excelWorker.ts` & `excelWorkerTask.ts`: đẩy `XLSX.write` ra `node:worker_threads`, không khóa Main Event Loop khi xuất Excel.
   - Bổ sung `POST /api/majors/semantic-search` (validate cứng vector 768 chiều) và `GET /api/admin/metrics`, `GET /api/health` trả `workerHost`, `workerPid`, `dbMode`, `redisConnected`, `cache` hitRate/LRU stats.
4. **Hạ tầng Load Balancing & Docker Compose:**
   - Tạo `Dockerfile.server`, `deploy/nginx/nginx.conf` (Nginx 1.31 hỗ trợ **Dynamic DNS `resolve`** tự cập nhật IP các API replica mỗi 5s, `least_conn`, API Micro-cache 15s bypass `?search=`, Edge Rate Limit `100r/s`, phục vụ tĩnh tối ưu), `docker-compose.yml` (`db` pgvector + `redis` + `3x api` + `gateway` cổng `8080:80`) và `.env.example`.
5. **Kết quả Kiểm chứng & Stress Test Thực tế:**
   - **Dev Fallback (SQLite, không bật Docker):** khởi chạy cổng `5000`/`5055` tự chạy `SQLite WAL + L1 LRU` (`dbMode: "sqlite"`, không cần cài Postgres/Redis).
   - **Production Docker Cluster (`http://localhost:8080`):** 6/6 container `healthy`; Nginx tự động phân phối tải đều qua cả 3 `workerHost` ngay cả sau `docker compose restart api` (0 lỗi `502`); Benchmark **400 req đồng thời** đạt **400/400 OK trong 405ms (`988 req/s`)**; 60 query rác `?search=` không làm bẩn L1 LRU (`deltaEntries: 1`); xuất Excel song song với 40 `/api/health` cho `p95 = 36.32ms`.

### Phiên 2026-12-02 (Mac / Cursor — Nội dung & UI “wao”)

1. **Đổi tên hệ đào tạo trong dữ liệu ngành (`flipbookData.ts` + `FlipbookEnhancements.tsx`):**
   - Các ngành Trung cấp / Sơ cấp hiển thị thêm hậu tố **(Đào Tạo Theo Yêu Cầu)** (ví dụ Tiếng Đức, Điện dân dụng, Điều khiển tự động).

2. **Trang chuyên ngành (`.mj-page`):**
   - Ảnh hero nằm gọn trong mép trang (`mj-hero` padding, viền vàng, bo góc).
   - Thanh KPI 3 ô (năm / tổng giờ / giờ TH): nền xanh đậm + viền vàng kim, số vàng phát sáng, icon tròn “thở” sáng (`mj-kpi-bar` trong `salekit.css`).

3. **Trang 07 — Sứ mệnh & Tầm nhìn (`mv2-*`):**
   - Icon/medal orbit, layout đôi, ghost số 01/02, bo góc không đối xứng; import Lucide đổi `Target`/`Eye` → SVG tùy chỉnh + `Users`.

4. **Trang 06 — Lịch sử hình thành (`hs2-page`):**
   - Timeline 2008 / 2019, ảnh `p08_1.jpg`, seal “SINCE 2008”, lưới lĩnh vực Hải Phong Group.

5. **Poster Trang 53–58 (`SalekitFlipbook.tsx` + `salekit.css`):**
   - Xóa chữ trên ảnh gốc (script Python + polygon mask); file đã chỉnh: `ctech_env_creative`, `shine_together`, `practice_today`, `combat_future`, `scholar_diversity`, `intl_open` (bản gốc lưu `client/poster_originals/`).
   - Tiêu đề overlay đồng bộ kiểu Trang 59–60: `.fb3d-fullposter-title` `tone-gold` / `tone-green`, giãn dòng 2 dòng (`line-height`, `margin-top` trên `span`/`strong`).
   - Trang 53: đổi “sáng tạo” → **Môi trường năng động** (2 dòng: MÔI TRƯỜNG / NĂNG ĐỘNG).

6. **Trang 62 — Học bổng (`sc2-page`):**
   - Bỏ khối “Cam kết 100%”; tiêu đề **Quỹ Học bổng 10 Tỷ đồng**; thẻ quỹ vàng-xanh; xét tuyển dạng thẻ 01/02; ảnh nền mờ `client/public/brochure/scholarship_ceremony.jpg` (lễ TSUNAGU).

7. **Trang 05 — Mục lục trong sách (`tc2-page`):**
   - Nền xanh gradient, số trang ô vàng, logo giữa đáy, bỏ “& Cam kết” ở mục lục tương ứng.

8. **Trang 15 — Sơ đồ 7 khoa · 34 ngành (`mm2-*` trong `FlipbookEnhancements.tsx`):**
   - Thay mind map SVG cũ bằng cột 7 khoa + panel ngành động + thanh phân bổ màu; header vàng **7** / **34** + logo.

9. **Mục lục nhanh (drawer trên thanh toolbar, `.tq-*`):**
   - Overlay tối, khung viền vàng; tab khoa kèm tên + số ngành; lưới ngành có icon Lucide + số trang; nút đóng X; bấm ngoài để đóng.

10. **Âm thanh / khác (nếu có trong working tree):** `flipSound.ts`, `page-flip.wav`, `book-open.wav`, biến thể `page-flip-2/3.wav`, chỉnh `RoadmapSCurve.tsx` (nếu cùng commit).

**Kiểm chứng phiên:** `npm run build` trong `client/` pass nhiều lần; kiểm tra trình duyệt Trang 05, 15, 21–22 (KPI), 62, drawer Mục lục nhanh.

**Git:** commit `3933451` (sau rebase lên `origin/main`, tiếp theo là `c5ceca7`).

### Phiên 2026-12-03 (Windows — Đồng bộ Frontend Phase 1 với Backend, giữ nguyên 100% UI/Layout)

> **Nguyên tắc thực thi:** Tuyệt đối **không chỉnh sửa** bố cục JSX, CSS (`salekit.css`), hay cụm Flipbook (`SalekitFlipbook.tsx`, `FlipbookEnhancements.tsx`, `RoadmapSCurve.tsx`). Chỉ nâng cấp tầng kết nối API, lọc động và tách bundle.

1. **Lớp giao tiếp API tập trung (`client/src/utils/apiClient.ts`):**
   - Tạo `apiFetch<T>` kiểm tra `content-type` (`application/json`) trước khi parse JSON để tránh crash khi Nginx/API trả lỗi HTTP (`429`, `401`/`403`, `5xx`), đồng thời chuẩn hóa thông báo lỗi tiếng Việt.
   - Hỗ trợ `AbortController` (`signal`) để hủy request cũ khi đổi trang hoặc gõ tìm kiếm; tự động đính kèm `Authorization: Bearer <token>` từ `sessionStorage` (`ctech_admin_token`) nếu có.
   - Bổ sung GET cache in-memory `15s` cho các endpoint không có `?search=` và `clearApiCache()` tự động khi phát sinh mutation (`POST`/`PUT`/`PATCH`/`DELETE`).
2. **Đồng bộ Bộ lọc Động & Chống spam Request trên `/nganh-dao-tao` và `/tin-tuc`:**
   - [Majors.tsx](client/src/pages/Majors.tsx): Thay thế 4 nhóm ngành UTECH cứng trước đây bằng danh sách nhóm (`group_name`) trích xuất động từ `/api/majors` (khớp đủ **7 nhóm / 34 ngành CTECH** trong PostgreSQL lẫn SQLite fallback); thêm debounce `300ms` khi gõ tìm kiếm + `AbortController`.
   - [News.tsx](client/src/pages/News.tsx): Thay thế 3 chuyên mục cứng bằng danh sách `category` động từ `/api/news` (`Hợp tác & Học bổng`, `Thực tập Doanh nghiệp`, `Giao lưu Quốc tế`); thêm debounce `300ms` + `AbortController`.
3. **Chuẩn hóa toàn bộ lời gọi `/api/` trên các trang Portal:**
   - Cập nhật [Home.tsx](client/src/pages/Home.tsx), [MajorDetail.tsx](client/src/pages/MajorDetail.tsx), [PostDetail.tsx](client/src/pages/PostDetail.tsx), [Register.tsx](client/src/pages/Register.tsx), [Contact.tsx](client/src/pages/Contact.tsx), và [AdminDashboard.tsx](client/src/pages/AdminDashboard.tsx) dùng `apiFetch` với `.catch()`, `AbortController` và bỏ qua GET cache khi refresh Admin.
4. **Route Code Splitting (`client/src/App.tsx`):**
   - Chuyển toàn bộ 20 page component sang `React.lazy(...)` + `<Suspense fallback={...}>` mà giữ nguyên 100% route và `AppLayout`.
   - Main bundle giảm từ ~`697 KB` xuống **`278.01 kB`** (gzip `89.19 kB`); cụm `SalekitFlipbook` (`305.62 kB`) được tách chunk riêng chỉ tải khi truy cập `/salekit/flipbook`.
5. **Kiểm chứng thực tế:**
   - `npm run build` (`tsc -b && vite build`) tại `client/` pass `0` lỗi (`1.64s`).
   - Kiểm tra live qua Nginx (`http://localhost:8080`): `/api/majors` trả `34` ngành / `7` `group_name` động, tìm `?search=o%20to` trả `2` ngành khớp không dấu; `/api/news` trả `3` bài / `3` chuyên mục động; `/salekit/flipbook` HTTP `200` phục vụ chunk mới nhất.

### Phiên 2026-12-03 (Mac / Cursor — Dữ liệu V2, Mobile/Tablet, UI ngành & Trang chủ)

1. **Đồng bộ 34 chuyên ngành CTECH (V2, giữ `id`/`num`, không đổi slug):**
   - Backup `client/src/data/backups/flipbookData.pre-v2-2026-12-03.ts`.
   - Cập nhật `flipbookData.ts`: tên, mã ngành, khoa, `trainingGroup` (`Cao đẳng` | `Đào tạo theo yêu cầu`); **không** bịa mã trống (ngành 5, 32, 33).
   - `CTECH_MAJORS_DATA` sắp xếp theo thứ tự Khoa 1→7, trong khoa theo `num` (ngành ĐTYC không bị đẩy hết xuống cuối sách).
   - Kiểm tra: `cd client && npx tsx scripts/verify-ctech-v2.mjs` → 34 ngành, 7 khoa, 29 CĐ + 5 ĐTYC, không trùng mã.

2. **Mục lục & copy trong sách (`SalekitFlipbook.tsx`):**
   - Trang 15: *Sơ đồ 7 Khoa – 34 Chuyên Ngành*; trang 17: *34 Chuyên Ngành chi tiết*; trang 63: *CTECH Cam kết và Nhập học*.
   - Drawer Mục lục: bỏ thống kê 29/5, bỏ lọc CĐ/ĐTYC; tiêu đề *CHUYÊN NGÀNH CHI TIẾT*; chỉ lọc theo Khoa.

3. **Trang chuyên ngành (`.mj-page`):**
   - Ngành **Đào tạo theo yêu cầu** (trừ Vi mạch `num` 5): KPI *Theo yêu cầu* + `30% Lý thuyết` / `70% Thực hành`; tiêu đề dạng **`{Tên ngành} (Đào tạo theo yêu cầu)`** trên cùng dòng tên ngành (không badge riêng cạnh khoa).
   - Vi mạch: giữ **3 năm**, không hậu tố ĐTYC trên tiêu đề.
   - Nút **Mã ngành** / **7 Khoa** / **Chi tiết** cùng một hàng, font/padding co theo bề ngang trang (`cqi`).

4. **Điện thoại & máy tính bảng dọc (`COMPACT_QUERY`, 640×784 cố định + `transform: scale`):**
   - Một trang/lần; vuốt trái/phải, chạm mép 30% để lật; bỏ kéo góc native (tọa độ sai khi scale).
   - Lật lùi: animation góc dưới-trái trong khung nhìn thấy (thay flip mặc định StPageFlip chạy ngoài màn hình).
   - Gợi ý vuốt; ẩn Phóng to / Trình chiếu trên compact.

5. **Màn hình nhỏ ngang (iPad ngang, laptop ~1366×768) — `is-scaled-spread`:**
   - Khi mỗi trang < **640px** bề rộng: sách **2 trang** 1280×784 thu nhỏ đều (tránh vỡ layout ngành); override `getMousePos` cho đúng tọa độ khi CSS scale.
   - Máy lớn (≥640px/trang) giữ `size: stretch` như cũ.

6. **Âm thanh lật trang (`flipSound.ts`):** Giảm volume (~50%), highpass/lowpass, envelope attack/release, playback rate nhẹ — tiếng giấy nhẹ hơn.

7. **Trang chủ Portal (`PortalDashboard.tsx` + `portal-home.css`):** Hero tối + chip, strip thống kê, thẻ module; **64 trang** cẩm nang.

8. **Khác:** `page-flip.d.ts` thêm `startPage`; `FlipbookEnhancements.tsx` sơ đồ 7 khoa theo thứ tự Khoa 1→7; CSS sách khớp chiều cao khi bề ngang là hạn chế (`--book-w` / `100dvh - 132px`).

**Kiểm chứng:** `npm run build` trong `client/` pass; thử giả lập 390×844, 1180×820, 1366×768, 1536×864.

---

## 3. 🤝 Bàn giao, Hướng dẫn Chạy & Mong muốn gửi tới Đồng đội / Agent Frontend

### A. Cách chạy trên máy (Zero-Friction cho cả 2 bên)
- **Nếu bạn chỉ code Frontend (không muốn bật Docker/Postgres/Redis):**
  - Không cần cài thêm bất kỳ phần mềm DB nào. Cứ chạy `npm run dev` ở `server/` (cổng `5000`) và `client/` (cổng `5173`) như bình thường — Backend tự động fallback về `SQLite WAL + L1 RAM`.
- **Nếu muốn chạy full cụm Load Balancer + `PostgreSQL pgvector` + `Redis 7`:**
  - Copy `.env.example` thành `.env` rồi chạy: `docker compose up -d --build` → truy cập qua cổng **`http://localhost:8080`** (không đụng cổng `80`, Postgres/Redis chạy nội bộ mạng Docker không đụng cổng `5432`/`6379`).

### B. Đầu mối API mới Backend đã làm sẵn — Nhờ Frontend ghép dần
1. **Bảo mật trang `/admin` ([AdminDashboard.tsx](client/src/pages/AdminDashboard.tsx)):**
   - Hiện tại Backend đang tạm để `ADMIN_AUTH_ENFORCED=false` để `/admin` không bị lỗi `401`.
   - Nhờ Frontend bổ sung **màn hình Đăng nhập Admin** gọi `POST /api/auth/login` (body `{ password }`), lưu `data.token` và gửi kèm header `Authorization: Bearer <token>` cho mọi request vào `/api/admissions/registrations`, `/export`, `/status`, `/contacts`, và `/api/admin/metrics`.
   - Với nút **"Xuất file Excel (.xlsx)"**: khi bật `ADMIN_AUTH_ENFORCED=true`, thẻ `<a href="/api/admissions/registrations/export">` thuần sẽ không mang được header `Authorization` → cần đổi sang `fetch(..., { headers: { Authorization: 'Bearer ' + token } })` rồi tải `Blob` về máy.
   - Khi Frontend làm xong phần login này, báo lại để đổi `ADMIN_AUTH_ENFORCED=true` trong `.env`.
2. **Hiển thị Giám sát Cache & Load Balancer trong `/admin`:**
   - Có sẵn `GET /api/admin/metrics` trả về `workerHost`, `cache.hitRate`, `cache.l1Hits`, `cache.l2Hits`, `cache.coalescedCount`, `cache.lruEntries`, `database` pool stats — có thể gắn một thanh trạng thái hệ thống nhỏ ở `/admin`.
3. **Tìm kiếm Ngành Thông minh / Tư vấn AI:**
   - Có sẵn `POST /api/majors/semantic-search` nhận `{ query: "cong nghe o to", limit: 6 }` (tìm tiếng Việt không dấu cực nhanh bằng `pg_trgm + FTS`) hoặc `{ embedding: number[768], limit: 6 }` (chạy vector HNSW trên `pgvector`).
4. **Xử lý mã phản hồi HTTP mới trên Frontend:** *(✅ Đã xong ở Phase 1 qua `client/src/utils/apiClient.ts`)*
   - `429 Too Many Requests`: đã chuẩn hóa thông báo tiếng Việt thân thiện khi gửi form quá tần suất hoặc bị rate limit ở Nginx/API.
   - `401 Unauthorized` & kiểm tra `content-type`: tránh crash `res.json()`, sẵn sàng gắn màn hình mở khóa Admin ở Phase 2.
5. **Đề xuất tối ưu phía Frontend & Kiểm thử Tải (Giai đoạn tiếp theo):**
   - *(✅ Đã xong ở Phase 1)* Tách route bằng `React.lazy` + `Suspense` trong `client/src/App.tsx` (main bundle còn **`278.01 kB`** / gzip `89.19 kB`, `SalekitFlipbook` tách riêng `305.62 kB`).
   - *(Tiếp theo — Phase 2)* Hoàn thiện **Admin Auth Login UI + tải Excel qua `Blob` + Widget `/api/admin/metrics`** trên [AdminDashboard.tsx](client/src/pages/AdminDashboard.tsx) để bật `ADMIN_AUTH_ENFORCED=true`; thêm UI **Semantic Search** (`/api/majors/semantic-search`); bổ sung **Sliding-Window Image Preloader** (`±3 trang`) trong `SalekitFlipbook.tsx`; và xây dựng **chương trình Mock Data + Sustained Load Test** (bắn request & ghi dữ liệu đồng thời duy trì theo thời gian, đo RPS/p95/p99/Cache/DB Pool).

### ✅ Đã hoàn thành ở các phiên 2026-12-01, 2026-12-02 & 2026-12-03 (Không còn tồn đọng chính)
- Toàn bộ 9/34 ảnh AI chuyên ngành đã được thay bằng ảnh chụp thật 100% của CTECH (`?v=real2`).
- Bố cục 34 trang chuyên ngành (Phương án A), Trang 14 auto-slide, Trang 51 gallery 4 ảnh/sự kiện, bộ ảnh Canva Trang 52–60 xóa thanh số trang cũ (`?v=7`), âm thanh lật giấy thật và chế độ Trình chiếu Slide Mode đã hoàn thiện & kiểm chứng qua Playwright.
- Backend đã hoàn tất nâng cấp lên `PostgreSQL 17 (pgvector + pg_trgm) + Redis 7 + L1 LRU + Nginx Load Balancer` và pass Stress Test toàn diện.
- **Flipbook UI phiên Mac:** Mục lục (trang 05 + drawer), sơ đồ 7 khoa (trang 15), KPI ngành, lịch sử/sứ mệnh, học bổng trang 62, poster 53–58 (xóa chữ + overlay); backup poster gốc tại `client/poster_originals/`.
- **Phiên 2026-12-03:** Dữ liệu 34 ngành V2, mobile/tablet + scaled-spread, tiêu đề ngành ĐTYC, âm thanh nhẹ, trang chủ Portal, script verify V2.

### 🆕 Cẩm nang sách lật THPT Hà Nội (ĐÃ NHẬP NỘI DUNG V3 — ~45 trang)

#### ✅ Đã làm (phiên 2026-12-03, commit lên `main`)
| Hạng mục | Chi tiết |
|----------|----------|
| Cuốn sách | `SalekitThptFlipbook.tsx` — lõi lật như CTECH (compact/scaled-spread, VR, âm thanh, mục lục, trình chiếu) |
| Dữ liệu V3 | `thptData.ts`: A9 liên hệ, slogan, pháp lý, thư HT & lời nói đầu (bản thảo), B1–B8, 4 nhóm chương trình, C1–C8, D2, E1–E6, F1 (6 cam kết), H1–H2, 10 FAQ |
| UI | Lộ trình 3 năm, 5C/9 đặc quyền/5 đảm bảo, học phí + disclaimer, trang FAQ, bìa chỉ tiêu 470 |
| Portal | Route `App.tsx`, thẻ Portal `PortalDashboard.tsx`, CSS `.ph-card.thpt` |
| Build | `npm run build` trong `client/` pass |
| Quy tắc nội dung | Không dùng dự toán học phí làm báo giá công khai; mục `[CHƯA CÓ]` vẫn `null` hoặc ghi chú trong text |

**Khung ban đầu (2026-12-03, Mac):** cuốn riêng, tách hẳn khỏi CTECH (không sửa `SalekitFlipbook.tsx`).
- `client/src/pages/SalekitThptFlipbook.tsx` — sao chép lõi lật trang của CTECH (điện thoại/máy tính bảng, âm thanh, trình chiếu, laser, mục lục, VR); thứ tự trang nằm trong `PAGE_IDS`, số trang tự tính. **Lưu ý:** sửa lỗi lõi lật trang cần sửa ở cả 2 file.
- `client/src/data/thptData.ts` — nội dung từ file Word V3 (03/12/2026); `null` = khung `[CHỜ BỔ SUNG]`. `THPT_COMBOS` = 4 nhóm chương trình W10 (chưa phải tổ hợp môn lớp 10). Học phí: chỉ lệ phí 100k công bố; dự toán có ghi chú disclaimer.
- `client/src/styles/thpt-flipbook.css` — chỉ class `th-*`.
- Route `/salekit/thpt`; thẻ "Cẩm nang THPT Hà Nội" trên trang chủ Portal.
- Dùng chung từ CTECH: bản đồ campus, VR Tour (giao diện VR mang thương hiệu CTECH), đối tác, sự kiện, 6 poster (đã đổi câu chữ trung tính), ảnh minh họa campus.
- Logo tạm lấy từ `thpthanoi.edu.vn` (chờ file gốc A4).

**Bối cảnh:** THPT Hà Nội học ngay tại campus CTECH (Số 60 QL1A, Thường Tín), thừa hưởng toàn bộ hệ sinh thái: 22.000 m², tòa N01–N05, lab, xưởng, VR Tour, 500+ đối tác, Hải Phong Group.

**Đã chốt với chủ dự án (2026-12-03):**
- **Mô hình:** THPT văn hóa (GDPT 2018) **+ kỹ năng + hướng nghiệp** thực tế tại xưởng/lab CTECH.
- **Kỹ thuật:** **dùng chung lõi sách lật** (StPageFlip, compact/scaled-spread, VR, âm thanh, mục lục) — thêm route mới (ví dụ `/salekit/thpt`) + file dữ liệu THPT riêng; **không làm thay đổi** giao diện/nội dung cuốn CTECH.
- **Độ dày:** khoảng **40–48 trang**.

**Tái sử dụng từ cuốn CTECH (64 trang):**
- Giữ/sửa nhẹ: bản đồ campus + VR (10–11), đối tác (12–13), sự kiện (51), poster 52–60 (sửa câu chữ), lịch sử Hải Phong/CTECH (06).
- Làm mới: bìa, thư Hiệu trưởng THPT, lộ trình lớp 10→12, **thay 34 trang ngành bằng chương trình THPT** (môn bắt buộc + mỗi tổ hợp lựa chọn 1 trang), đội ngũ, đời sống học sinh, học phí, tuyển sinh lớp 10, học bổng, cam kết phụ huynh, bìa sau.

**Cấu trúc đề xuất (~44 trang):** Bìa & thư HT & mục lục (1–5) → Vì sao THPT trong hệ sinh thái CTECH (6–8) → Mô hình giáo dục (9–11) → Cơ sở vật chất dùng chung (12–16) → Chương trình & tổ hợp môn (17–26) → Hướng nghiệp & liên thông (27–31) → Đội ngũ & đời sống HS (32–37) → Poster thương hiệu (38–42) → Học bổng, học phí, tuyển sinh, cam kết, liên hệ (43–48).

**Prompt yêu cầu nội dung gửi bên trường:** [THPT-yeu-cau-noi-dung.md](./THPT-yeu-cau-noi-dung.md) (nhóm A–H, ưu tiên: Đợt 1 = A + C).

**Bước tiếp theo (sau V3) — giao cho Codex / phiên sau:**
1. Bổ sung khi trường chốt: Hiệu trưởng (A6), logo gốc (A4), **tổ hợp môn lớp 10** (B4 — thêm trang `THPT_COMBOS` nếu khác 4 nhóm), học phí **chính thức** (C7), học bổng (D1), ảnh THPT (G1–G7), cảm nhận (E7).
2. Sau khi BGH duyệt: cập nhật A7, A8, F1; bỏ/ghi rõ nhãn “bản thảo”.
3. Tùy chọn: tách lõi flipbook dùng chung giữa CTECH & THPT (refactor lớn — chỉ khi chủ dự án đồng ý).
4. Kiểm tra UI trang FAQ (10 câu) trên mobile; điều chỉnh CSS nếu tràn trang.

**Prompt mở phiên Codex (copy-paste):**
```
Đọc project.md mục "Cẩm nang THPT Hà Nội". Repo: https://github.com/vjpr0/utech-campus (main).
Tiếp tục cuốn THPT: chỉ sửa SalekitThptFlipbook.tsx, thptData.ts, thpt-flipbook.css — không đụng SalekitFlipbook CTECH.
Nhiệm vụ: [điền — ví dụ bổ sung ảnh G1, hoặc cập nhật học phí sau khi trường gửi file].
Luôn tuân thủ V3: không công bố học phí nội bộ; null = [CHỜ BỔ SUNG].
```

### ⚠️ Có thể làm thêm (không bắt buộc)
- Kiểm tra trực quan đủ 64 trang / 34 ngành trên trình duyệt (Playwright).
- Một số ảnh chuyên ngành có thể đổi ảnh CTECH đẹp hơn (`11_qtkd`, `24_tieng_han`, `16_du_lich`).
- Vết blur nhẹ trên vòng trang trí poster 57–58 (nếu chủ dự án muốn xử lý thêm).

---

## 4. Kho dữ liệu ảnh CTECH ĐÃ TẢI SẴN cho phiên sau (Không cần crawl lại)

Ở cuối phiên trước (Windows), toàn bộ **706 bài viết** trên `https://ctech.edu.vn/` đã được quét và tải sẵn **2.329 ảnh** về thư mục scratch:

- **Thư mục ảnh gốc (máy Windows chủ dự án):**  
  `C:\Users\Quick\.gemini\antigravity\brain\9930a507-64c6-4125-96cd-704ec05385c5\scratch\ctech_all_posts\`
  - Gồm `a001.jpg` đến `a2329.jpg` và tệp chỉ mục `manifest.json` (chứa `url`, `src` là slug bài viết gốc trên `ctech.edu.vn`, `w`, `h`).
- **94 bảng ảnh xem trước (Contact Sheets, 25 ảnh/tấm):**  
  `C:\Users\Quick\.gemini\antigravity\brain\9930a507-64c6-4125-96cd-704ec05385c5\scratch\all_sheet_1.jpg` .. `all_sheet_94.jpg`
- **Lưu ý Mac:** Kho scratch Windows **không có sẵn** trên máy Mac hiện tại — cần copy sang hoặc lấy ảnh từ chủ dự án khi thay 9 ảnh AI.

### Quy trình khuyến nghị cho Co-worker / Phiên làm việc tiếp theo
1. **Lọc ảnh thật từ `ctech_all_posts/manifest.json`**: Tìm theo slug bài viết (`src`) hoặc duyệt các `all_sheet_*.jpg` cho 9 ngành đang dùng ảnh AI + các ngành cần nâng cấp (`vi-mach`, `ban-dan`, `marketing`, `kinh-doanh`, `logistics`, `tieng-anh`, `tieng-trung`, `tieng-han`, `tieng-duc`, `nong-nghiep`, `xay-dung`, `cong-trinh`, `cham-soc`, `nguoi-cao-tuoi`, `dieu-duong`, `thuc-tap`).
2. **Kiểm duyệt bằng mắt 100% ảnh được chọn** trước khi đưa vào `client/public/brochure/ctech_majors/` (đảm bảo là ảnh chụp thật, đúng ngành, không dính poster chữ quảng cáo sai mã, không bị cắt mất đầu/mặt khi ghép vào khung `.vid-intro-photo` tỉ lệ ngang ~2:1, và không trùng lặp giữa 34 ngành).
3. **Báo cáo trung thực những ngành thiếu ảnh thật:** Nếu sau khi lọc hết 2.329 ảnh trong `ctech_all_posts/` mà ngành nào vẫn không có ảnh chụp thật phù hợp, liệt kê rõ tên ngành để chủ dự án gửi bổ sung ảnh thật.
4. **Kiểm tra trên trình duyệt & Đóng gói:**
   - Chạy `npm run build` trong `utech-campus/client`.
   - Hard refresh flipbook local: `http://localhost:5173/salekit/flipbook` — kiểm tra đặc biệt trang 12 (logo mới), 48→60 (lật + poster).
   - Commit & push lên `origin/main` khi chủ dự án yêu cầu.
