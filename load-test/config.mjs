export const MOCK_TAG = '[LOADTEST_MOCK]';

export const VALID_SCENARIOS = ['mixed', 'read', 'search', 'write', 'export'];

export const DEFAULT_CONFIG = {
  url: 'http://localhost:8080',
  scenario: 'mixed',
  vus: 50,
  duration: 30,
  targetRps: 0,
  seedCount: 0,
  cleanOnly: false,
  autoClean: false,
  saveReport: true,
  timeoutMs: 10000,
};

export function parseArgs(argv = process.argv.slice(2)) {
  const config = { ...DEFAULT_CONFIG };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    const nextVal = argv[i + 1];

    if (arg === '--help' || arg === '-h') {
      config.help = true;
      continue;
    }
    if (arg === '--clean') {
      config.cleanOnly = true;
      continue;
    }
    if (arg === '--auto-clean') {
      config.autoClean = true;
      continue;
    }
    if (arg === '--no-report') {
      config.saveReport = false;
      continue;
    }

    if (arg === '--url' && nextVal) {
      config.url = nextVal.replace(/\/+$/, '');
      i += 1;
    } else if (arg === '--scenario' && nextVal) {
      if (!VALID_SCENARIOS.includes(nextVal)) {
        throw new Error(`Invalid scenario "${nextVal}". Valid: ${VALID_SCENARIOS.join(', ')}`);
      }
      config.scenario = nextVal;
      i += 1;
    } else if (arg === '--vus' && nextVal) {
      config.vus = Math.max(1, parseInt(nextVal, 10) || DEFAULT_CONFIG.vus);
      i += 1;
    } else if (arg === '--duration' && nextVal) {
      config.duration = Math.max(1, parseInt(nextVal, 10) || DEFAULT_CONFIG.duration);
      i += 1;
    } else if (arg === '--target-rps' && nextVal) {
      config.targetRps = Math.max(0, parseInt(nextVal, 10) || 0);
      i += 1;
    } else if (arg === '--seed' && nextVal) {
      config.seedCount = Math.max(0, parseInt(nextVal, 10) || 0);
      i += 1;
    } else if (arg === '--timeout' && nextVal) {
      config.timeoutMs = Math.max(1000, parseInt(nextVal, 10) || DEFAULT_CONFIG.timeoutMs);
      i += 1;
    } else {
      throw new Error(`Unknown or incomplete option: ${arg}`);
    }
  }

  return config;
}

export function printHelp() {
  console.log(`
CTECH Campus — Sustained Load Test & Mock Data Suite

Cách dùng:
  node load-test/runner.mjs [tùy chọn]

Tùy chọn:
  --url <url>          URL mục tiêu (mặc định: ${DEFAULT_CONFIG.url})
  --scenario <tên>     Kịch bản: mixed | read | search | write | export (mặc định: ${DEFAULT_CONFIG.scenario})
  --vus <số>           Số người dùng ảo chạy song song (mặc định: ${DEFAULT_CONFIG.vus})
  --duration <giây>    Thời gian duy trì tải (mặc định: ${DEFAULT_CONFIG.duration}s)
  --target-rps <số>    Giới hạn RPS mục tiêu, 0 = bắn tối đa (mặc định: ${DEFAULT_CONFIG.targetRps})
  --seed <số>          Bơm sẵn N hồ sơ đăng ký mock (+ N/4 liên hệ) vào DB trước khi bắn tải
  --auto-clean         Tự động xóa dữ liệu mock (${MOCK_TAG}) ngay sau khi test xong
  --clean              Chỉ dọn sạch toàn bộ dữ liệu mock trong DB rồi thoát
  --no-report          Không ghi file báo cáo .md vào load-test/reports/
  --timeout <ms>       Timeout mỗi request (mặc định: ${DEFAULT_CONFIG.timeoutMs}ms)
  -h, --help           Hiển thị hướng dẫn này

Ví dụ:
  node load-test/seedMock.mjs --seed 2000
  node load-test/runner.mjs --scenario mixed --vus 50 --duration 30 --target-rps 80
  node load-test/runner.mjs --scenario export --vus 20 --duration 15
  node load-test/runner.mjs --scenario read --vus 100 --duration 20
  node load-test/seedMock.mjs --clean
`);
}
