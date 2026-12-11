# Báo Cáo Kiểm Toán & Bảo Mật Hệ Thống (Audit & Deep Security Audit)

> **Ngày kiểm toán:** 2026-12-11  
> **Phạm vi:** Cụm Đa trường CTECH / UTECH / THPT Hà Nội (`server/src/`, `client/src/`, `deploy/nginx/nginx.conf`, Docker Production `http://localhost:8080`)  
> **Thứ tự ưu tiên thiết kế (theo yêu cầu vận hành):** **1. Hiệu năng & Kết nối → 2. Trải nghiệm người dùng → 3. Bảo mật nhẹ nhàng (không cản trở thí sinh)**

---

## 1. Tóm Tắt Kết Quả Tổng Quan

| Hạng mục kiểm tra | Trạng thái | Chi tiết xác minh |
|---|---|---|
| TypeScript & Build (`server` + `client`) | **PASS** | `server` (`tsc`) exit `0`; `client` (`tsc -b && vite build`) exit `0` (`1.24s`), main bundle `279.97 kB` (gzip `89.94 kB`). |
| Lint & Kiểu dữ liệu (`oxlint` + Static Scan) | **PASS** | Đã sửa `any` trong [apiClient.ts](file:///c:/Users/Quick/Desktop/it/utech-campus/client/src/utils/apiClient.ts), bỏ import thừa `Maximize2` trong [UtechFlipbook.tsx](file:///c:/Users/Quick/Desktop/it/utech-campus/client/src/pages/UtechFlipbook.tsx), bỏ `setState` đồng bộ trong effect tại [Register.tsx](file:///c:/Users/Quick/Desktop/it/utech-campus/client/src/pages/Register.tsx) và sửa ref mutation tại [flipbookAnalytics.ts](file:///c:/Users/Quick/Desktop/it/utech-campus/client/src/utils/flipbookAnalytics.ts). |
| Quản lý Secrets & `.env` | **PASS** | [.gitignore](file:///c:/Users/Quick/Desktop/it/utech-campus/.gitignore) chặn `.env`; [auth.ts](file:///c:/Users/Quick/Desktop/it/utech-campus/server/src/middleware/auth.ts#L19-L35) ép buộc fail-fast khi `NODE_ENV=production` + `ADMIN_AUTH_ENFORCED=true` mà còn mật khẩu mặc định hoặc `JWT_SECRET < 24` ký tự. |
| Xác thực Admin & JWT | **PASS** | Toàn bộ endpoint quản trị (`/registrations`, `/export`, `/contacts`, `/analytics/summary`, `/admin/metrics`) trả `401` khi thiếu token hoặc giả mạo `"alg": "none"`; [auth.ts](file:///c:/Users/Quick/Desktop/it/utech-campus/server/src/middleware/auth.ts#L64-L99) kiểm tra `alg === 'HS256'`, chữ ký `timingSafeEqual` và hạn `exp`. |
| Chống SQL Injection | **PASS** | 100% truy vấn trên [postgres.ts](file:///c:/Users/Quick/Desktop/it/utech-campus/server/src/db/postgres.ts) và [sqliteFallback.ts](file:///c:/Users/Quick/Desktop/it/utech-campus/server/src/db/sqliteFallback.ts) sử dụng parameterized queries (`$1..$N` / `?`), không nối chuỗi input người dùng vào SQL. |
| Chống Excel Formula Injection | **PASS** | [excelWorkerTask.ts](file:///c:/Users/Quick/Desktop/it/utech-campus/server/src/utils/excelWorkerTask.ts#L7-L13) trung hòa các ký tự đầu nguy hiểm (`=`, `+`, `-`, `@`, `\t`, `\r`) khi xuất `.xlsx` trên Worker Thread tách riêng. |
| Kết nối & Rate Limit Wifi Chung | **PASS** | [admissions.ts](file:///c:/Users/Quick/Desktop/it/utech-campus/server/src/routes/admissions.ts#L15-L20) nới IP limit lên `80 req / 10 phút` (tránh chặn nhầm thí sinh chung Wifi trường THPT), kết hợp chuẩn hóa SĐT VN, giới hạn nhẹ theo SĐT (`4 req / 15 phút`) và chống nộp trùng 10 phút (`findRecentRegistration`). |
| Nginx Cache & HTTP Security Headers | **PASS** | [nginx.conf](file:///c:/Users/Quick/Desktop/it/utech-campus/deploy/nginx/nginx.conf) tắt `server_tokens off;`, set `s-maxage=31536000` cho `/brochure/` & `/sounds/` (giữ nguyên 100% chất lượng ảnh gốc), và bổ sung `nosniff`, `SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`. |
| Kiểm toán Thư viện (`npm audit --omit=dev`) | **ĐÃ VÁ 2/3** | Đã vá `body-parser <1.20.9` (server) và `react-router-dom <7.18.5` (client còn `0` CVE). Còn lại `xlsx@0.18.5` (rủi ro tồn dư có kiểm soát — xem mục 3). |

---

## 2. Các Điểm Đã Phát Hiện & Khắc Phục Ngay Trong Phiên Audit

1. **Vá lỗ hổng Dependency (`body-parser` & `react-router-dom`):**
   - `client/`: `npm audit --omit=dev` phát hiện `react-router-dom@7.18.4` (`GHSA-2rq8-3rm6-2w8f`, `GHSA-qhgm-jj2j-75wj`). Đã nâng cấp bằng `npm audit fix` → **0 vulnerabilities**.
   - `server/`: `npm audit --omit=dev` phát hiện `body-parser <1.20.9` (`GHSA-27r3-jxmh-p828`, DoS). Đã nâng cấp qua `npm audit fix` và build lại Docker `api`.
2. **Làm sạch Header `alg` trên JWT ([auth.ts](file:///c:/Users/Quick/Desktop/it/utech-campus/server/src/middleware/auth.ts#L68-L75)):**
   - Bổ sung kiểm tra tường minh `parsedHeader.alg === 'HS256'` trước khi xác thực chữ ký HMAC, từ chối mọi token giả mạo `"alg": "none"`.
3. **Ẩn chi tiết Exception 500 trong Production ([safeError.ts](file:///c:/Users/Quick/Desktop/it/utech-campus/server/src/utils/safeError.ts)):**
   - Tập trung hóa xử lý lỗi nội bộ across 5 router (`admissions`, `analytics`, `general`, `majors`, `news`): log chi tiết tại server (`console.error`), trả thông báo chung an toàn cho client khi `NODE_ENV === 'production'`.
4. **Chống Cache Pollution trên `/api/reviews` ([general.ts](file:///c:/Users/Quick/Desktop/it/utech-campus/server/src/routes/general.ts#L38-L45)):**
   - Whitelist `?type=` chỉ nhận `'student'` hoặc `'parent'`; giá trị lạ trả `[]` kèm `X-Cache-Tier: BYPASS-INVALID`, không đưa vào L1/L2 Cache.
5. **Làm sạch Header `Cache-Control` kép trên Nginx ([nginx.conf](file:///c:/Users/Quick/Desktop/it/utech-campus/deploy/nginx/nginx.conf#L108-L145)):**
   - Loại bỏ `expires 30d;` thừa khi đã có `add_header Cache-Control "public, max-age=2592000, s-maxage=31536000, stale-while-revalidate=86400" always;`, giúp Cloudflare Edge và trình duyệt nhận đúng 1 chuỗi header chuẩn, không trùng lặp.
6. **Làm sạch Lint & Type Safety trên Frontend:**
   - Chuyển `ApiResponse<T = unknown>` trong [apiClient.ts](file:///c:/Users/Quick/Desktop/it/utech-campus/client/src/utils/apiClient.ts#L6-L13) (bỏ `any`), sửa ref update trong effect tại [flipbookAnalytics.ts](file:///c:/Users/Quick/Desktop/it/utech-campus/client/src/utils/flipbookAnalytics.ts#L101-L106), và bỏ `setState` đồng bộ trong effect tại [Register.tsx](file:///c:/Users/Quick/Desktop/it/utech-campus/client/src/pages/Register.tsx#L39-L76).

---

## 3. Rủi Ro Tồn Dư & Biện Pháp Kiểm Soát (`xlsx@0.18.5`)

- **Phát hiện:** `xlsx@0.18.5` trên `server/` có 2 advisory mức High (`GHSA-4r6h-8v6p-xvw6` Prototype Pollution và `GHSA-5pgg-2g8v-p4x9` ReDoS), chưa có bản vá trên npm registry (`fixAvailable: false`).
- **Đánh giá rủi ro thực tế (Thấp):** Mã nguồn tại [excelWorkerTask.ts](file:///c:/Users/Quick/Desktop/it/utech-campus/server/src/utils/excelWorkerTask.ts#L1-L63) **chỉ sử dụng `XLSX.utils.json_to_sheet` và `XLSX.write` để xuất file từ dữ liệu nội bộ** (không dùng `XLSX.read` / không cho phép người dùng tải lên hoặc parse file Excel từ bên ngoài). Đồng thời mọi ô dữ liệu chuỗi đều được đi qua `sanitizeExcelCell()` và chạy cô lập trong `worker_threads` có semaphore `MAX_CONCURRENT_EXCEL_WORKERS = 2` + timeout `15s`.
- **Khuyến nghị dài hạn (tùy chọn):** Khi có nhu cầu đọc/nhập file Excel từ người dùng sau này, cần thay thế `xlsx` bằng `exceljs`.

---

## 4. Bằng Chứng Kiểm Thử E2E Trực Tiếp (`http://localhost:8080`)

- `GET /api/health` → `200`, `dbMode: postgres`, `redisConnected: true`, header `Server: nginx` (không lộ version), đủ `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Permissions-Policy`.
- `GET /brochure/utech/logo-color.png` → `200`, `Cache-Control: public, max-age=2592000, s-maxage=31536000, stale-while-revalidate=86400`.
- `GET /api/reviews?type=hacker_probe_xyz` → `200`, `X-Cache-Tier: BYPASS-INVALID`, `data: []`.
- `POST /api/admissions/register` (`+84 988.776.655`, không email, `ref_code: SALE_AUDIT_01`) → Lần 1 `200` (chuẩn hóa SĐT thành `0988776655`, lưu `[REF:SALE_AUDIT_01]`); Lần 2 → `200` + `deduplicated: true` (trùng `id`); payload bot kèm field ẩn `website` → `200` giả lập (`id: 0`, không ghi DB).
- Kiểm thử Auth: Toàn bộ 5 route quản trị trả `401` khi không có token hoặc dùng token `alg: none`; trả `200` sau khi đăng nhập bằng JWT hợp lệ (đã dọn sạch dữ liệu test khỏi PostgreSQL sau khi chạy).
