# CTECH / UTECH Campus — Salekit Flipbook (Hồ sơ bàn giao dự án)

> **Cập nhật lần cuối:** 2026-12-23 — **Cẩm nang THPT Hà Nội V3 · 44 trang**\
> **Thư mục mã nguồn (Mac):** `/Volumes/DATA/Dự Án/THPT HÀ NỘI/utech-campus`\
> **Phiên trước:** 2026-12-11 (Windows: Hoàn thành Chuyên đề 1 Admin CRM + JWT, Chuyên đề 2 Flipbook Analytics, Chuyên đề 3 Tối ưu Wifi/Dedup/Quick-Register/CDN Cache, `/audit` & `/deep-security-audit`)
> **Thư mục mã nguồn (Windows):** `c:\Users\Quick\Desktop\it\utech-campus`  
> **GitHub Repository:** `https://github.com/vjpr0/utech-campus.git` (Private · nhánh triển khai `main`)\
> **Chạy local:** `cd client && npm run dev`\
> - CTECH: `http://localhost:5173/salekit/flipbook`\
> - THPT: `http://localhost:5173/salekit/thpt`\
> **Nguồn nội dung THPT:** file Word `THPT_Ha_Noi_Noi_dung_cam_nang_2027_2028_V3.docx` (03/12/2026) — đã map vào `thptData.ts`\
> *(Server SQLite có thể báo `no such table: majors` — không ảnh hưởng xem flipbook vì dữ liệu trang là tĩnh ở frontend.)*

---

## 1. Cấu trúc tệp trọng tâm

- `client/src/pages/SalekitThptFlipbook.tsx`: Sách lật **THPT Hà Nội** (44 trang, `PAGE_IDS` trong file); route `/salekit/thpt`. Tách khỏi CTECH — **không sửa** `SalekitFlipbook.tsx` khi chỉ làm THPT.
- `client/src/data/thptData.ts`: Dữ liệu THPT (A–H, 4 nhóm chương trình, FAQ lưu để đối chiếu); `null` = `[CHỜ BỔ SUNG]`.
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

### Phiên 2026-12-03 (Chiều — Bộ công cụ Load Test, Kiểm thử bảo mật Red-Team & Đồng bộ danh mục V2 Backend)

*(Ghi nhận kỹ thuật theo phạm vi triển khai phía Backend & Kiểm thử vận hành trên môi trường Docker Production `http://localhost:8080`.)*

1. **Xây dựng bộ công cụ Mock Data & Sustained Load Test (`load-test/`):**
   - Triển khai bằng Node.js thuần (không phụ thuộc thư viện ngoài), gồm: [config.mjs](load-test/config.mjs), [mockGenerator.mjs](load-test/mockGenerator.mjs), [seedMock.mjs](load-test/seedMock.mjs), [engine.mjs](load-test/engine.mjs), [runner.mjs](load-test/runner.mjs), [reporter.mjs](load-test/reporter.mjs), và giao diện điều khiển Web Control Panel tại [uiServer.mjs](load-test/uiServer.mjs) / [ui.html](load-test/ui.html) (kèm file mở nhanh [start-loadtest-ui.bat](load-test/start-loadtest-ui.bat) cổng `4100`).
   - Hỗ trợ bơm nhanh dữ liệu giả lập có thẻ `[LOADTEST_MOCK]` vào PostgreSQL, tự điều chỉnh số `VUs` / thời gian duy trì / `target-rps` / tỷ trọng kịch bản (`mixed`, `read`, `search`, `write`, `export`), theo dõi đồ thị RPS & p95 realtime qua SSE, xuất báo cáo `.md` và dọn sạch 100% bản ghi mock (`--clean` / `--auto-clean`).
   - **Kết quả chạy thực tế:** Bơm `2.000` hồ sơ đăng ký + `500` liên hệ trong `2,95s`; kịch bản hỗn hợp `80 RPS` (`40 VUs`, `15s`) đạt `1.200` requests với **`0` lỗi `5xx`**, nhóm Read `p50 = 1,42ms` / `p95 = 1,72ms`, chia tải đều qua 3 worker containers; kịch bản tải cực đại (`20 VUs`, `10s`) đạt **`31.235` requests (Peak `3.686,66 req/s`)** với `p95 = 10,66ms`, `0` lỗi `5xx` và tự dọn sạch DB về `0` bản ghi mock.

2. **Kiểm thử bảo mật hộp đen (Red-Team Audit) & Vá lỗi logic trên `server/src/`:**
   - **Chống Cache Pollution ([majors.ts](server/src/routes/majors.ts), [news.ts](server/src/routes/news.ts)):** Rà soát phát hiện tham số lọc `?group=`, `?category=` lạ và kết quả `404` trên `/:slug` trước đó vẫn đi qua L1 LRU RAM. Đã bổ sung Whitelist theo tập `SEED_MAJORS` / `SEED_NEWS` (giá trị lạ trả `[]` + header `X-Cache-Tier: BYPASS-INVALID`, không chạm cache/DB) và `NotFoundSentinel` + regex `SLUG_PATTERN` để **tuyệt đối không lưu `404` vào L1/L2 Cache**.
   - **Chống giả mạo IP Rate Limit ([rateLimit.ts](server/src/middleware/rateLimit.ts)):** Sửa `getClientIp()` bỏ đọc `X-Forwarded-For` từ client, chuyển sang dùng `X-Real-IP` do Nginx ghi đè từ `$remote_addr` hoặc `req.ip`.
   - **Giới hạn luồng xuất Excel chống OOM ([excelWorker.ts](server/src/utils/excelWorker.ts)):** Đặt Semaphore cứng `MAX_CONCURRENT_EXCEL_WORKERS = 2` kèm timeout `15s` (request vượt ngưỡng nhận HTTP `503`), ngăn bùng nổ `worker_threads` gây tràn RAM.
   - **Khóa toán học Vector & Kẹp phân trang ([majors.ts](server/src/routes/majors.ts), [admissions.ts](server/src/routes/admissions.ts)):** Bắt buộc vector 768 chiều trong `POST /api/majors/semantic-search` thỏa `Math.abs(n) <= 10` và `normSq > 1e-6` (loại bỏ zero-vector `[0..0]` và `1e308` gây lỗi `pgvector`); kẹp cứng `semantic-search limit` (`1..20`), `page` (`1..1000`), `limit` (`1..100`) và whitelist `status` (`NEW | CONTACTED | COMPLETED`).
   - **Chống Excel Formula Injection & Input Bomb ([excelWorkerTask.ts](server/src/utils/excelWorkerTask.ts), [index.ts](server/src/index.ts), [admissions.ts](server/src/routes/admissions.ts)):** Bổ sung `sanitizeExcelCell()` tự thêm dấu `'` đầu ô bắt đầu bằng `=`, `+`, `-`, `@`, `\t`, `\r`; hạ giới hạn JSON body từ `256kb` xuống `64kb` và cắt `maxLength` từng trường nhập liệu (`full_name <= 120`, `notes <= 500`, `message <= 1500`...).
   - *(Thẩm định thêm 2 kịch bản Deep Pagination & SQLite WAL Starvation: API list vốn khóa trần cứng trong adapter không nhận offset tùy ý ở query công khai, còn Dev SQLite đóng transaction trong vài ms trước khi trả HTTP nên không bị giữ khóa bởi client đọc chậm.)*
   - **Kiểm chứng tự động ([redteamVerify.mjs](load-test/redteamVerify.mjs)):** Pass **5/5** bài test trực tiếp vào cụm Docker `http://localhost:8080` (900 request rác không làm tăng L1 LRU; giả `X-Forwarded-For` vẫn bị chặn `429` sau lượt 8; zero-vector/1e308 trả `400`; chuỗi `=HYPERLINK(...)` trong `.xlsx` xuất ra bị trung hòa thành `'=HYPERLINK(...)`; tham số `?page=99999999&limit=100000` bị kẹp đúng ngưỡng).

3. **Đồng bộ danh mục 34 ngành V2 vào Backend Database ([seedCtech.ts](server/src/db/seedCtech.ts), [postgres.ts](server/src/db/postgres.ts)):**
   - Đồng bộ toàn bộ tên ngành, nhóm ngành (`group_name` 7 Khoa chuẩn), tên Khoa (`faculty_name`), bậc/thời lượng (`degree`, `duration`), mô tả, kỹ năng và cơ hội nghề nghiệp trong `SEED_MAJORS` khớp 100% với tệp `client/src/data/ctech_34_nganh_app_data_v2.json`.
   - Bổ sung cơ chế `syncMajorsCatalog()` (`ON CONFLICT (slug) DO UPDATE`) trong [postgres.ts](server/src/db/postgres.ts) để tự động đồng bộ lại danh mục 34 ngành trên DB sẵn có khi khởi động mà không ảnh hưởng dữ liệu thí sinh (`registrations`), liên hệ (`contacts`) hay cột `embedding` `pgvector`.

### Phiên 2026-12-04 (Windows — UTECH Flipbook 24 Trang, Multi-School Gateway, Book Riffle 3D, Backend 3 Trường & KPI CTECH)

1. **Xây dựng trọn bộ UTECH Flipbook 24 Trang tách bạch kiến trúc ([UtechFlipbook.tsx](client/src/pages/UtechFlipbook.tsx), [utechFlipbookData.ts](client/src/data/utechFlipbookData.ts), [utech-flipbook.css](client/src/styles/utech-flipbook.css)):**
   - Cào dữ liệu và ảnh thật từ `https://utech.edu.vn`, đóng gói **27 ảnh chính thức** vào `client/public/brochure/utech/` (logo, campus, phòng Lab, 8 đối tác doanh nghiệp, 6 ngành Đại học chính quy).
   - Triển khai 24 trang giữ nguyên ngôn ngữ thiết kế Emerald–Gold và tương tác StPageFlip (Bìa, Giới thiệu, Triết lý 4T, Lịch sử – Sứ mệnh, Lộ trình 4 bước, Hệ sinh thái 3 bậc Hải Phong Group, Cơ sở vật chất, Đối tác, Sơ đồ 3 Khoa – 6 Ngành, 6 trang chi tiết ngành, Nghiên cứu khoa học, Tuyển sinh 2027 cho 2K9, Nhập học).
   - Mọi CSS UTECH được cô lập dưới `.utech-flipbook-scope`, `.fsel-*`, `.ut-*`, `.fb-riffle-*` để không đụng `salekit.css`.

2. **Multi-School Gateway nền trắng-ngọc, Preload 60fps & Book Riffle 3D ([FlipbookEntry.tsx](client/src/pages/FlipbookEntry.tsx), [FlipbookSchoolSelector.tsx](client/src/components/FlipbookSchoolSelector.tsx), [FlipbookRiffleIntro.tsx](client/src/components/FlipbookRiffleIntro.tsx)):**
   - Màn hình chọn 3 trường (`THPT Hà Nội · CTECH · UTECH`) tại `/salekit/flipbook` với nền trắng-ngọc sáng dịu mắt, FLIP bay logo về tâm và vòng preload 60fps mượt (`requestAnimationFrame` + `dt <= 34ms`, không lặp màn chờ CTECH cũ nhờ `flipbook_skip_intro`).
   - Thêm hiệu ứng **Book Riffle 3D** (`FlipbookRiffleIntro`, 6 lá trang lật ngược từ cuối về Bìa 01 trong ~0.96s, click/`Esc` để bỏ qua) áp dụng cho cả CTECH và UTECH.

3. **Nâng cấp Backend 1-Backend-3-Trường (`ctech` · `utech` · `thpt`):**
   - Tạo [schools.ts](server/src/schools.ts), [seedUtech.ts](server/src/db/seedUtech.ts) (6 ngành ĐH + 3 tin UTECH) và **premade sẵn** [seedThpt.ts](server/src/db/seedThpt.ts) (3 tổ hợp GDPT 2018 + 2 tin THPT Hà Nội).
   - Tự động migrate cột `school` + index trên cả [postgres.ts](server/src/db/postgres.ts) lẫn [sqliteFallback.ts](server/src/db/sqliteFallback.ts); giữ mặc định `school = 'ctech'` để tương thích ngược 100%.
   - Hỗ trợ `?school=ctech|utech|thpt|all` trên `/api/majors`, `/api/news`, `/api/majors/semantic-search`, `/api/admissions/*`, thêm `GET /api/schools`, và thêm cột `Đơn vị / Trường` + tên file động khi xuất Excel ([excelWorkerTask.ts](server/src/utils/excelWorkerTask.ts)).

4. **Cập nhật thanh KPI 34 trang Chuyên ngành CTECH ([SalekitFlipbook.tsx](client/src/pages/SalekitFlipbook.tsx)):**
   - Riêng các ngành đang hiển thị `3 năm` (`Thời gian đào tạo`) được đổi sang **`Từ năm 2` / `Mở khóa thu nhập`** với icon ổ khóa mở (`LockOpen`) giữ nguyên ô tròn vàng và đẩy sang vị trí ngoài cùng bên phải (dồn 2 chỉ số giờ đào tạo & giờ thực hành sang trái). Các ngành khác (`Theo yêu cầu`, v.v.) giữ nguyên như cũ.

### Phiên 2026-12-11 (Windows — Chuyên đề 1 Admin CRM + JWT, Chuyên đề 2 Flipbook Analytics, Chuyên đề 3 Tối ưu Kết nối/UX & Audit/Security Audit)

> **Kim chỉ nam ưu tiên:** **1. Hiệu năng & Kết nối → 2. Trải nghiệm người dùng → 3. Bảo mật nhẹ nhàng (không làm khó thí sinh)**. Tuyệt đối giữ nguyên 100% ảnh gốc `client/public/brochure/` (không nén ảnh) và cô lập layout CTECH.

1. **Chuyên đề 1 — Trang `/admin` 3 trường & Bật chặt JWT (`ADMIN_AUTH_ENFORCED=true`):**
   - Nâng cấp [AdminDashboard.tsx](client/src/pages/AdminDashboard.tsx), [admin-dashboard.css](client/src/styles/admin-dashboard.css), [apiClient.ts](client/src/utils/apiClient.ts): màn hình Đăng nhập JWT Admin (`POST /api/auth/login`), bộ lọc 3 trường (`CTECH · UTECH · THPT Hà Nội`), 4 thẻ KPI, biểu đồ xu hướng 7 ngày & Top 5 ngành, bảng hồ sơ có tìm kiếm/cập nhật trạng thái/nút Gọi-Zalo-Copy, hộp thư liên hệ, tab System Metrics (`/api/admin/metrics`), và tải Excel qua `Blob` + `Authorization: Bearer`.
   - Cập nhật [.env.example](.env.example) mặc định `ADMIN_AUTH_ENFORCED=true`.

2. **Chuyên đề 2 — Flipbook Analytics 3 trường ([analytics.ts](server/src/routes/analytics.ts), [flipbookAnalytics.ts](client/src/utils/flipbookAnalytics.ts)):**
   - Tạo bảng `flipbook_events` trên cả PostgreSQL & SQLite fallback (`POST /api/analytics/flipbook` qua `navigator.sendBeacon` không chặn luồng đọc, lọc thời gian đọc `>= 800ms`, theo dõi `?ref=` / `?utm_source=`).
   - Bổ sung `GET /api/analytics/summary` (JWT protected + Redis cache 20s) và tab **Analytics Flipbook** (7/30 ngày, lượt mở, phiên, thời gian đọc TB, Mobile vs Desktop, CTA & Slide Mode, Top 8 trang, Top `?ref=` tư vấn viên) trong `AdminDashboard.tsx`.
   - Gỡ bỏ hoàn toàn hiệu ứng Book Riffle intro (`FlipbookRiffleIntro.tsx` đã xóa) theo chốt thiết kế mới nhất.

3. **Chuyên đề 3 — Tối ưu Hiệu năng Wifi Chung, Chốt Lead Nhanh & Cache CDN Cloudflare Edge:**
   - **Backend ([admissions.ts](server/src/routes/admissions.ts), [rateLimit.ts](server/src/middleware/rateLimit.ts), [adapter.ts](server/src/db/adapter.ts), [postgres.ts](server/src/db/postgres.ts), [sqliteFallback.ts](server/src/db/sqliteFallback.ts)):** Nới IP Rate Limit cho Wifi chung ngày hội tuyển sinh (`80 req / 10p / IP` cho đăng ký), bổ sung giới hạn nhẹ theo SĐT (`4 req / 15p`), chuẩn hóa SĐT VN (`+84`/`84` → `0...`), Email tùy chọn, chống nộp trùng trong 10 phút (`findRecentRegistration`), gắn `[REF:...]` vào hồ sơ và honeypot ẩn `website`.
   - **Nginx ([deploy/nginx/nginx.conf](deploy/nginx/nginx.conf)):** Tắt `server_tokens off;`, đưa `/api/schools` vào micro-cache, set `s-maxage=31536000` cho `/brochure/` & `/sounds/` để Cloudflare Edge gánh 100% ảnh gốc không nén, set `no-cache` cho `/index.html`, và bổ sung đủ HTTP Security Headers.
   - **Frontend UX ([UtechFlipbook.tsx](client/src/pages/UtechFlipbook.tsx), [utech-flipbook.css](client/src/styles/utech-flipbook.css), [Register.tsx](client/src/pages/Register.tsx)):** Thêm Modal đăng ký tư vấn nhanh ngay trong Flipbook UTECH (Trang 24 + Modal Chi tiết ngành) và nâng cấp `/dang-ky` chọn đủ 3 trường (`CTECH · UTECH · THPT Hà Nội`) + tự bắt mã `?ref=`.

4. **Kiểm toán `/audit` & `/deep-security-audit` ([SECURITY_AUDIT.md](SECURITY_AUDIT.md)):**
   - Vá 2 CVE dependency (`body-parser <1.20.9` ở `server/` và `react-router-dom <7.18.5` ở `client/` → client đạt `0` CVE), kiểm tra `alg === 'HS256'` trên JWT ([auth.ts](server/src/middleware/auth.ts)), tập trung ẩn lỗi 500 trong Production ([safeError.ts](server/src/utils/safeError.ts)), whitelist `?type=` trên `/api/reviews` ([general.ts](server/src/routes/general.ts)), bỏ `any` trong `apiClient.ts`.
   - Kiểm chứng E2E pass 6/6 trên `http://localhost:8080` và dọn sạch bản ghi test trong PostgreSQL.

---

## 3. 🤝 Bàn giao, Hướng dẫn Chạy & Mong muốn gửi tới Đồng đội / Agent Frontend

### A. Cách chạy trên máy (Zero-Friction cho cả 2 bên)
- **Nếu bạn chỉ code Frontend (không muốn bật Docker/Postgres/Redis):**
  - Không cần cài thêm bất kỳ phần mềm DB nào. Cứ chạy `npm run dev` ở `server/` (cổng `5000`) và `client/` (cổng `5173`) như bình thường — Backend tự động fallback về `SQLite WAL + L1 RAM`.
- **Nếu muốn chạy full cụm Load Balancer + `PostgreSQL pgvector` + `Redis 7`:**
  - Copy `.env.example` thành `.env` rồi chạy: `docker compose up -d --build` → truy cập qua cổng **`http://localhost:8080`** (không đụng cổng `80`, Postgres/Redis chạy nội bộ mạng Docker không đụng cổng `5432`/`6379`).

### B. Đầu mối API mới Backend đã làm sẵn — Nhờ Frontend ghép dần
1. **Bảo mật trang `/admin` ([AdminDashboard.tsx](client/src/pages/AdminDashboard.tsx)):** *(✅ Đã hoàn thành & bật `ADMIN_AUTH_ENFORCED=true`)*
   - Đã triển khai màn hình Đăng nhập Admin (`POST /api/auth/login`), lưu token vào `sessionStorage`, gửi `Authorization: Bearer <token>`, tải Excel qua `Blob`, hiển thị `/api/admin/metrics`, và tab `Analytics Flipbook` (`/api/analytics/summary`).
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

- **Phiên 2026-12-03 (Chiều):** Hoàn thiện bộ `load-test/` + Web UI `:4100`, vá 100% lỗ hổng Red-Team trên `server/src/` (pass 5/5 [redteamVerify.mjs](load-test/redteamVerify.mjs)) và đồng bộ 34 ngành V2 (`SEED_MAJORS` + `syncMajorsCatalog`) vào PostgreSQL & Redis.

### Cẩm nang THPT Hà Nội — 44 trang · 23/12/2026

Vercel triển khai từ [nhánh main](https://github.com/vjpr0/utech-campus/tree/main). Mở [sách THPT](https://utech-campus-client.vercel.app/salekit/thpt) hoặc [màn hình chọn trường](https://utech-campus-client.vercel.app/salekit/flipbook). Nhánh ban đầu `feat/thpt-flipbook-v3` đã được hợp nhất tại `40b0b5a`. Để chạy local, dùng `cd client && npm run dev -- --port 5178` rồi mở [sách THPT local](http://127.0.0.1:5178/salekit/thpt).

#### Cập nhật ngày 23/12/2026

- Phông tiêu đề ưu tiên Georgia. Khi thiếu Georgia hoặc phát hiện độ rộng nguyên âm có dấu bất thường ở kiểu thường, đậm, nghiêng hay đậm nghiêng, sách dùng Lora nhúng trong `thpt-flipbook.css`. Phép đo độ rộng không phát hiện mọi lỗi vị trí dấu. Kiểm tra trực quan trang 5–6 trên thiết bị từng gặp lỗi.
- Trang 7 dùng “Khám phá năng lực bản thân để định hướng nghề nghiệp sớm”. Trang 10 dùng “Đa dạng hình thức xét tuyển”. Trang 13 dùng “Phòng thí nghiệm và không gian thực hành”.
- Trang 41 gồm 8 mục cần chuẩn bị và 3 mục theo từng trường hợp. Giấy khai sinh chấp nhận bản sao có công chứng hoặc trích lục. Học bạ THCS dùng bản gốc. Danh sách bổ sung mã định danh cùng mật khẩu tra cứu CSDL ngành và giấy xác nhận của UBND xã/phường cho học sinh tốt nghiệp các năm trước. Trang sách chỉ hiển thị hướng dẫn, không thu thập mật khẩu.
- Trang 42 đổi bước 2 thành “Nộp hồ sơ và lệ phí xét tuyển”. Bước 5 ghi “Nộp hồ sơ bản gốc và hoàn tất chi phí theo thông báo.”
- Khi kiểm tra sau triển khai, mở trang 41–42 để xem chân trang, sau đó đổi trường tại cổng chung và thử lật sách CTECH 64 trang.

#### Bố cục hiện tại

| Trang | Nội dung |
| --- | --- |
| 01–08 | Bìa, tổng quan, thư ngỏ của Ban Giám hiệu, mục lục, hệ sinh thái, sứ mệnh và mô hình 5C. |
| 09–14 | 9 đặc quyền, hành trình 3 năm, chân dung học sinh, không gian học tập và đời sống học đường. |
| 15–18 | Bản đồ 5 tòa nhà, VR Tour và đối tác trong nước, quốc tế. |
| 19–26 | Chương trình học, môn học, 4 nhóm chương trình với mục chọn dọc, ngoại ngữ và STEM. |
| 27–30 | Hướng nghiệp, cơ hội sau lớp 12, phối hợp với gia đình, bán trú và nội trú, hoạt động theo sở thích. |
| 31–39 | Poster và các trang ảnh hoạt động. |
| 40–44 | Tuyển sinh, hồ sơ, 5 bước đăng ký, mục “Chọn trường cùng con” ở trang 43 và bìa sau. |

#### Nội dung và hình ảnh

- Tiếng Anh học 10–15 tiết/tuần, trong đó 3 tiết với giáo viên bản ngữ. Sĩ số ở trang 40 là 30–35 học sinh/lớp.
- Giữ nguyên nội dung đã chốt. Không hiển thị FAQ, trang “Nhịp học lớp 10” hay các mục chưa có thông tin. Giữ dữ liệu gốc để đối chiếu. Trong dữ liệu V3, `null` tương ứng với `[CHỜ BỔ SUNG]`.
- Không công bố học phí nội bộ. Chỉ cập nhật học phí, học bổng và tổ hợp môn lớp 10 khi trường xác nhận. Bốn nhóm chương trình hiện tại không phải tổ hợp môn xét tuyển.
- Trang 13 giữ ảnh lớp học và thư viện ở nửa trên. Nửa dưới dùng ba ảnh minh họa từ `client/public/brochure/ctech_official/` gồm giá ống nghiệm (`p19_02.jpg`), thực hành mạch điện (`p13_06.jpg`) và mô hình cơ thể người (`p16_03.jpg`). Ưu tiên thay bằng ảnh phòng thực hành của THPT Hà Nội khi trường cung cấp.
- Đối chiếu yêu cầu ban đầu trong [THPT-yeu-cau-noi-dung.md](./THPT-yeu-cau-noi-dung.md).

#### Tiếp tục triển khai

- Chỉ chỉnh mã THPT trong `client/src/pages/SalekitThptFlipbook.tsx`, `client/src/data/thptData.ts` và `client/src/styles/thpt-flipbook.css`. Giữ nguyên `SalekitFlipbook.tsx` của CTECH.
- Khi đổi thứ tự, kiểm tra `PAGE_IDS`, `TOC_ITEMS` và các liên kết nội bộ. Số trang được tính theo ID.
- Điện thoại và máy tính bảng dọc hiển thị một trang. Khi kiểm tra trên thiết bị thật, thử xoay màn hình, vuốt lật, mở mục lục và chọn từng mục trong nhóm chương trình.
- Đã kiểm tra TypeScript, `git diff --check` và xem trực tiếp cụm ba ảnh trang 13 trên bản local.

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
