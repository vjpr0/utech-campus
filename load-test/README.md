# CTECH Campus — Bộ công cụ Mock Data & Sustained Load Test

Công cụ Node.js thuần (không cần cài thêm thư viện ngoài) dùng để bơm dữ liệu số lượng lớn vào PostgreSQL và bắn tải đồng thời duy trì theo thời gian vào cụm API + Nginx Load Balancer.

## 0. Mở Giao diện Web Control Panel (Khuyên dùng)

- **Cách 1 (Click đúp):** Mở file `load-test/start-loadtest-ui.bat` — tự động bật server tại `http://localhost:4100` và mở trình duyệt.
- **Cách 2 (Terminal):**
  ```powershell
  node load-test/uiServer.mjs --open
  # Hoặc đổi cổng: node load-test/uiServer.mjs --port 4200
  ```
Trên Web UI có đầy đủ nút tùy chỉnh số lượng bơm Mock (`Registrations`/`Contacts`), dọn sạch mock, chọn preset hoặc tự điền `VUs`, `Duration`, `Target RPS`, tỷ trọng `Mixed`, xem biểu đồ RPS/p95 trực tiếp và đọc lại các báo cáo `.md`.

## 1. Bơm & Dọn dữ liệu Mock (`[LOADTEST_MOCK]`)

```powershell
# Bơm nhanh 2.000 hồ sơ đăng ký + 500 liên hệ vào PostgreSQL
node load-test/seedMock.mjs --seed 2000

# Kiểm tra số lượng bản ghi mock đang có trong DB
node load-test/seedMock.mjs --count

# Dọn sạch 100% dữ liệu mock (không đụng dữ liệu thật)
node load-test/seedMock.mjs --clean
```

## 2. Chạy các kịch bản Load Test duy trì theo thời gian

```powershell
# 1) Kịch bản hỗn hợp (55% đọc, 25% tìm kiếm không dấu, 10% ghi, 8% health, 2% export Excel)
#    Giữ ổn định 80 req/s trong 30 giây với 40 VUs (dưới ngưỡng Nginx Edge Limit 100r/s)
node load-test/runner.mjs --scenario mixed --vus 40 --duration 30 --target-rps 80

# 2) Bắn phanh tối đa để kiểm chứng Nginx Edge Rate Limit (429) & độ ổn định khi quá tải
node load-test/runner.mjs --scenario read --vus 100 --duration 20

# 3) Tấn công tìm kiếm không dấu / gõ sai + query rác chống Cache Pollution (pg_trgm + FTS)
node load-test/runner.mjs --scenario search --vus 40 --duration 20 --target-rps 60

# 4) Xuất Excel 2.000+ dòng song song với luồng /api/health (chứng minh Event Loop không bị block)
node load-test/runner.mjs --scenario export --vus 20 --duration 15

# 5) Bơm 3.000 bản ghi -> Chạy 60s -> Tự động dọn sạch mock sau khi test xong
node load-test/runner.mjs --seed 3000 --scenario mixed --vus 50 --duration 60 --target-rps 80 --auto-clean
```

Báo cáo sau mỗi lần chạy được lưu tự động tại `load-test/reports/`.
