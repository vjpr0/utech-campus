# Kế hoạch Chiến lược Nâng cấp Backend Chịu tải, Cache Đa tầng & PostgreSQL (`pgvector`)

> **Ngày lập:** 2026-12-02  
> **Phạm vi:** Backend (`server/`), Database, Cache Đa tầng & Hạ tầng Load Balancing (`deploy/`, `docker-compose.yml`)  
> **Mục tiêu cốt lõi:** Host web ổn định, cân bằng tải đa worker không nghẽn cổ chai, tối ưu lượng cache **tỉ lệ thuận với hiệu năng** (càng đông người truy cập thì hit-rate càng cao, RAM luôn phẳng) và sẵn sàng nền tảng **PostgreSQL + `pgvector`** cho AI/RAG lâu dài.

---

> [!IMPORTANT]
> **Ràng buộc Phạm vi Tuyệt đối (Tránh Xung đột Git với Nhánh Frontend):**
> - Chỉ thao tác trong `server/`, `deploy/`, `docker-compose.yml`, `Dockerfile.server`, `.env.example`.
> - **TUYỆT ĐỐI KHÔNG chỉnh sửa** bất kỳ tệp nào trong thư mục `client/` vì đồng đội đang tiếp tục phát triển Frontend song song trên Git.
> - **Tương thích ngược 100% API Contract:** Giữ nguyên cấu trúc URL và JSON response của toàn bộ 12 endpoint hiện có (`/api/health`, `/api/majors`, `/api/majors/:slug`, `/api/news`, `/api/news/:slug`, `/api/admissions/register`, `/api/admissions/registrations`, `/api/admissions/registrations/export`, `/api/admissions/registrations/:id/status`, `/api/admissions/contact`, `/api/admissions/contacts`, `/api/lecturers`, `/api/reviews`, `/api/settings`) để Frontend hiện tại chạy trơn tru ngay lập tức.

> [!WARNING]
> **Rủi ro Phối hợp Bảo mật Admin với Frontend (`ADMIN_AUTH_ENFORCED`):**
> - Hiện tại `AdminDashboard.tsx` ở `client/` chưa có form đăng nhập để gửi header `Authorization: Bearer <token>`.
> - Nếu khóa cứng các API `/api/admissions/registrations`, `/export`, `/status`, `/contacts` ngay lập tức mà Frontend chưa cập nhật kịp, trang `/admin` sẽ nhận lỗi `401`.
> - **Giải pháp:** Triển khai đầy đủ `POST /api/auth/login` + middleware JWT HMAC-SHA256, đồng thời điều khiển qua biến môi trường `ADMIN_AUTH_ENFORCED=true|false` (tạm để mặc định `false` để trang `/admin` hiện tại chạy bình thường, khi Frontend ghép xong form login chỉ cần đổi thành `true` trong `.env`).

### Cấu hình Chốt Mặc định (Zero-Friction cho cả 2 máy)

| Hạng mục | Cấu hình đã chốt | Lý do |
|---|---|---|
| **Phạm vi Git** | `0` tệp chạm vào `client/` (chỉ sửa/tạo trong `server/`, `deploy/`, `docker-compose.yml`, `Dockerfile.server`, `.env.example`) | Tuyệt đối không gây conflict khi đồng đội push/pull Frontend |
| **Cài đặt trên OS** | Không cần cài PostgreSQL/Redis trực tiếp lên Windows | Cả `PostgreSQL 17 (pgvector)` & `Redis 7` chạy trong Docker; máy không bật Docker tự fallback `SQLite WAL + L1 LRU` |
| **API Dev lẻ** | Giữ nguyên cổng `5000` | Khớp 100% proxy Vite của Frontend (`npm run dev`) |
| **Nginx Load Balancer** | Mở cổng `8080:80` | Không đụng cổng `80` nếu máy đang chạy dịch vụ web khác |
| **PostgreSQL & Redis** | Giao tiếp nội bộ trong mạng Docker (tùy chọn mở cổng phụ `5433:5432` nếu cần soi DB bằng DBeaver/DataGrip) | Tránh trùng cổng `5432` / `6379` mặc định trên máy host |
| **Admin Auth Flag** | `ADMIN_AUTH_ENFORCED=false` (tạm thời) | Giữ trang `/admin` hiện tại hoạt động bình thường cho đến khi Frontend ghép màn hình Login |

---

## 1. Kiến trúc Đích Tổng quan

```mermaid
flowchart TD
    User["Người dùng / Thí sinh (Web & Mobile)"] --> Nginx["Nginx Edge & Load Balancer<br/>(Reverse Proxy + Gzip/Brotli + API Micro-cache)"]
    Nginx -- "Static Assets (/assets, /brochure, /sounds)" --> Static["File Tĩnh Build sẵn / Volume<br/>(Immutable Cache, không chạm Node)"]
    Nginx -- "/api/* (least_conn)" --> W1["Node API Worker #1"]
    Nginx -- "/api/* (least_conn)" --> W2["Node API Worker #2"]
    Nginx -- "/api/* (least_conn)" --> W3["Node API Worker #3"]

    subgraph TieredCache ["Hệ thống Cache Tỉ lệ thuận Hiệu năng"]
        L1["L1: Bounded LRU RAM (trong từng Worker)<br/>Hit ~0.01ms | Trần 500 keys / 32MB"]
        L2["L2: Redis 7 Shared Cache + Singleflight<br/>Hit ~0.3ms | Pub/Sub Invalidation + Rate Limit"]
    end

    W1 & W2 & W3 --> L1
    L1 -- "Miss L1" --> L2
    L2 -- "Miss L2 (Singleflight gộp 1 query)" --> PG[("PostgreSQL 17 + pgvector<br/>Connection Pool + HNSW Vector + FTS Unaccent")]
```

### Nguyên tắc Dual-Mode (Không làm chậm môi trường Dev cá nhân)
- **Production / Docker (`DATABASE_URL` + `REDIS_URL` được khai báo):** Chạy toàn bộ cụm **Nginx Load Balancer + 3 Node API Workers + Redis 7 + PostgreSQL 17 (`pgvector`)**.
- **Local Dev lẻ (`start.bat` không bật Docker):** Tự nhận diện thiếu `DATABASE_URL` / `REDIS_URL` và fallback mượt về **SQLite WAL + L1 LRU Cache**, đảm bảo anh em Frontend kéo code về chỉ cần `npm run dev` là chạy ngay.

---

## 2. Chuỗi Phụ thuộc & Phân rã theo Phase

```
Phase 1 (DB Adapter + Postgres pgvector + Seed CTECH)
   └─► Phase 2 (L1 LRU + L2 Redis + Singleflight + Pub/Sub + ETag)
          └─► Phase 3 (Auth JWT + Distributed Rate Limit + Metrics + Excel Async)
                 └─► Phase 4 (Dockerfile.server + Nginx LB + Docker Compose)
                        └─► Phase 5 (Build + Benchmark Chịu tải + Kiểm chứng 12 API)
```

---

### Phase 1: Nâng cấp Tầng Database (`PostgreSQL 17 + pgvector`) & Đồng bộ Dữ liệu CTECH
- **Tệp tạo mới / cập nhật:**
  - `server/package.json`: Bổ sung `pg`, `@types/pg`, `ioredis` (chính thức), giữ `xlsx`, `cors`, `express`.
  - `server/src/db/adapter.ts`: Định nghĩa interface truy vấn bất đồng bộ chuẩn (`DbAdapter`) dùng chung cho mọi route.
  - `server/src/db/postgres.ts`: Kết nối PostgreSQL qua `pg.Pool` (cấu hình `max: 20`, `idleTimeoutMillis: 30000`, `connectionTimeoutMillis: 5000`), tự khởi tạo schema + extension.
  - `server/src/db/sqliteFallback.ts`: Chuyển logic SQLite WAL từ `server/src/db.ts` sang adapter dự phòng khi chạy dev không có Postgres.
  - `server/src/db/seedCtech.ts`: Thay thế 6 ngành mẫu UTECH cũ bằng **đầy đủ 34 chuyên ngành CTECH**, thông tin Campus CTECH, giảng viên, cảm nhận và tin tức/sự kiện thật.
  - Cập nhật [server/src/routes/majors.ts](file:///c:/Users/Quick/Desktop/it/utech-campus/server/src/routes/majors.ts), [news.ts](file:///c:/Users/Quick/Desktop/it/utech-campus/server/src/routes/news.ts), [admissions.ts](file:///c:/Users/Quick/Desktop/it/utech-campus/server/src/routes/admissions.ts), [general.ts](file:///c:/Users/Quick/Desktop/it/utech-campus/server/src/routes/general.ts) sang dùng `DbAdapter` bất đồng bộ (`async/await`).
- **Thiết kế Schema & Vector AI (`pgvector`):**
  - Bật extension: `CREATE EXTENSION IF NOT EXISTS vector;` và `CREATE EXTENSION IF NOT EXISTS unaccent;`.
  - Bổ sung cột `embedding vector(768)` và `search_tsv tsvector` trên bảng `majors`, `news`, cùng bảng `knowledge_chunks` (lưu mảnh tri thức tuyển sinh cho RAG Chatbot sau này).
  - Chỉ mục hiệu năng cao:
    - **HNSW Vector Index:** `CREATE INDEX idx_majors_embedding_hnsw ON majors USING hnsw (embedding vector_cosine_ops);` (truy vấn vector ngữ nghĩa trong vài ms).
    - **GIN Full-Text Index (hỗ trợ tiếng Việt không dấu):** Tìm kiếm tức thì cho `cntt`, `o to`, `dieu duong` thay cho `LIKE '%...%'` quét toàn bảng.
    - **B-Tree Composite Indexes:** `registrations(status, created_at DESC)`, `contacts(created_at DESC)`.
  - Thêm endpoint mở rộng (không ảnh hưởng route cũ): `POST /api/majors/semantic-search` (hỗ trợ tìm kiếm ngữ nghĩa khi truyền `embedding` hoặc fallback sang Full-Text tiếng Việt không dấu).

---

### Phase 2: Hệ thống Cache "Tỉ lệ thuận với Hiệu năng"
- **Tệp cập nhật / tạo mới:**
  - Viết lại [server/src/utils/cache.ts](file:///c:/Users/Quick/Desktop/it/utech-campus/server/src/utils/cache.ts) thành `TieredCacheManager`.
  - Tạo `server/src/middleware/httpCache.ts` xử lý `Cache-Control` + `Weak ETag` (`304 Not Modified`).
- **4 Cơ chế cốt lõi:**
  1. **L1 In-Process Bounded LRU (`maxEntries: 500`, `maxBytes: 32MB`):**
     - Key nóng (ngành hot, cài đặt chung, danh sách tin mới) tự động nổi lên đầu danh sách và nằm trên RAM worker → trả trong **`~0.01ms`**.
     - Truy vấn tìm kiếm lẻ tẻ ít lặp lại tự động bị đẩy ra khi chạm trần → **RAM luôn ổn định phẳng, không bao giờ rò rỉ bộ nhớ**.
  2. **L2 Redis 7 Shared Cache + Pub/Sub Invalidation:**
     - Đồng bộ dữ liệu cache giữa mọi Node worker phía sau Nginx Load Balancer.
     - Khi có thao tác ghi (`POST /register`, `PUT /status`, cập nhật dữ liệu), worker bắn thông điệp lên kênh Redis `ctech:cache:invalidate` → tất cả worker đồng loạt xóa ngay bản ghi L1 tương ứng trong `< 2ms`.
  3. **Singleflight (Request Coalescing — Chống Cache Stampede):**
     - Khi một key vừa hết hạn mà có hàng trăm request ập vào cùng lúc, `singleflight` gộp toàn bộ vào **1 Promise truy vấn DB duy nhất**, chia sẻ kết quả cho tất cả người chờ.
  4. **HTTP `ETag` + `Stale-While-Revalidate`:**
     - Tự gắn `ETag` cho các `GET` public API; client gửi `If-None-Match` khớp sẽ nhận `304 Not Modified` (0KB body).

| Endpoint / Nhóm API | L1 RAM TTL | L2 Redis TTL | HTTP `Cache-Control` |
|---|---|---|---|
| `GET /api/settings`, `/lecturers`, `/reviews` | `30s` | `15 phút` | `public, max-age=30, stale-while-revalidate=120` + `ETag` |
| `GET /api/majors`, `/api/majors/:slug` | `15s` | `5 phút` | `public, max-age=15, stale-while-revalidate=60` + `ETag` |
| `GET /api/news`, `/api/news/:slug` | `15s` | `5 phút` | `public, max-age=15, stale-while-revalidate=60` + `ETag` |
| `GET /api/admissions/registrations`, `/contacts` | Không cache L1 | `10s` (xóa ngay khi `POST`/`PUT`) | `private, no-store` |

---

### Phase 3: Bảo mật, Chống Spam, Metrics & Tối ưu Luồng Ghi
- **Tệp tạo mới / cập nhật:**
  - `server/src/middleware/auth.ts` & `server/src/routes/auth.ts`: Cấp & xác thực JWT HMAC-SHA256 thuần (dùng `node:crypto`, không phụ thuộc thư viện nặng) qua `POST /api/auth/login`, kiểm tra `ADMIN_PASSWORD` / `JWT_SECRET` từ `.env`. Áp dụng cho `/api/admissions/registrations*`, `/api/admissions/contacts*`, `/api/admin/metrics` khi `ADMIN_AUTH_ENFORCED=true` (trong `.env.example` đặt mặc định `ADMIN_AUTH_ENFORCED=false` trong giai đoạn chuyển giao).
  - `server/src/middleware/rateLimit.ts`: Sliding-window Rate Limiter phân tán trên Redis (fallback Map khi dev lẻ):
    - `POST /api/admissions/register` & `/contact`: tối đa `8 request / 10 phút / IP`.
    - `POST /api/auth/login`: tối đa `5 request / 15 phút / IP`.
  - `server/src/middleware/security.ts`: Bổ sung security headers cơ bản (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, ẩn `X-Powered-By`), giới hạn kích thước JSON body (`express.json({ limit: '256kb' })`), hỗ trợ `app.set('trust proxy', 1)` để lấy đúng IP thật qua Nginx/Cloudflare.
  - Cập nhật [server/src/index.ts](file:///c:/Users/Quick/Desktop/it/utech-campus/server/src/index.ts):
    - Mở rộng `GET /api/health` trả `status`, `dbMode` (`postgres` | `sqlite`), `redisConnected`, `workerPid`, `uptime`.
    - Thêm `GET /api/admin/metrics` thống kê `l1Hits`, `l1Misses`, `l2Hits`, `l2Misses`, `hitRate`, `coalescedCount`, `lruEntries`, `lruBytes`, `workerPid`.

---

### Phase 4: Đóng gói Hạ tầng Host & Cân bằng tải (`Docker Compose` + `Nginx`)
- **Tệp tạo mới (tuyệt đối không chạm `client/`):**
  - `Dockerfile.server`: Multi-stage build Node 22 Alpine, chạy user `node` (non-root), build `server/dist`.
  - `deploy/nginx/nginx.conf`:
    - `upstream api_cluster { least_conn; server api:5000; ... }` tự động cân bằng tải sang cụm container API.
    - Khai báo `proxy_cache_path` (Nginx API micro-cache `10s–30s` cho `GET /api/majors`, `/api/news`, `/api/settings` kèm header `X-Cache-Status` để kiểm chứng `HIT`/`MISS`).
    - Bật `gzip on`, `gzip_types application/json text/css application/javascript`, truyền `X-Real-IP`, `X-Forwarded-For`, và nếu có thư mục build sẵn `client/dist` được mount read-only thì Nginx trả thẳng tài nguyên tĩnh với header cache dài hạn (`30–365 ngày`) mà không đi qua Node.
  - `docker-compose.yml` & `.env.example` tại gốc `utech-campus/`:
    - `db`: `pgvector/pgvector:pg17` (giao tiếp nội bộ trong mạng Docker, tùy chọn mở cổng phụ `5433:5432` để kết nối công cụ quản trị DB mà không đụng cổng `5432` mặc định, kèm volume `pgdata` & healthcheck `pg_isready`).
    - `redis`: `redis:7-alpine` (chạy nội bộ mạng Docker không chiếm cổng `6379` trên host, `--maxmemory 256mb --maxmemory-policy allkeys-lru --save ""`, healthcheck `redis-cli ping`).
    - `api`: build từ `Dockerfile.server`, `deploy.replicas: 3`, phụ thuộc `db` & `redis` healthy.
    - `gateway`: `nginx:alpine` lắng nghe cổng `8080:80` (cấu hình qua biến `NGINX_PORT` trong `.env`). API dev lẻ (`npm run dev`) vẫn giữ nguyên cổng `5000`.

---

### Phase 5: Kế hoạch Kiểm chứng (Automated & Load Benchmark)
1. **Kiểm tra Biên dịch & TypeScript:**
   - `npm run build` tại `c:\Users\Quick\Desktop\it\utech-campus\server` phải thoát mã `0`.
   - Kiểm tra `git status` khẳng định **0 tệp nào trong `client/` bị thay đổi**.
2. **Kiểm tra Chạy Chế độ Dev Fallback (SQLite):**
   - Khởi động `server` không có `DATABASE_URL` → xác nhận fallback về SQLite và `GET /api/health`, `GET /api/majors` (34 ngành CTECH), `POST /api/admissions/register` hoạt động bình thường.
3. **Kiểm tra Cụm Production Docker (`docker compose up -d --build`):**
   - Xác nhận cả 4 dịch vụ (`db pgvector`, `redis`, `3x api workers`, `nginx gateway`) đều `healthy`.
   - Kết nối Postgres kiểm tra `SELECT extname FROM pg_extension;` có `vector` và `unaccent`; kiểm tra bảng `majors` đủ 34 bản ghi CTECH và index HNSW đã tạo.
4. **Kiểm tra Tương thích ngược toàn bộ 12 API + `ETag` + Rate Limit + Auth:**
   - Test tự động gọi đủ 12 endpoint qua cổng Nginx Gateway: xác nhận HTTP `200`, `304 Not Modified` khi gửi `If-None-Match`, `429 Too Many Requests` khi spam `POST /register` quá ngưỡng, và `401` / `200` với `POST /api/auth/login` khi bật `ADMIN_AUTH_ENFORCED=true`.
5. **Đo Benchmark Chịu tải & Phân phối Worker:**
   - Dùng script benchmark Node/Python bắn **400 request đồng thời** vào `/api/majors` và `/api/news` qua Nginx:
     - Xác nhận header/metrics phân bổ đều qua cả 3 `workerPid`.
     - Xác nhận `Nginx X-Cache-Status: HIT` và `L1/L2 Hit-Rate > 98%`, độ trễ `p95 < 15ms`, `0` request lỗi.
