import { parseArgs, printHelp } from './config.mjs';
import { cleanMockData } from './seedMock.mjs';
import { printSummary } from './reporter.mjs';
import { runLoadTest } from './engine.mjs';

async function main() {
  let config;
  try {
    config = parseArgs();
  } catch (err) {
    console.error(`❌ ${err.message}`);
    process.exit(1);
  }

  if (config.help) {
    printHelp();
    process.exit(0);
  }

  if (config.cleanOnly) {
    const cleaned = cleanMockData();
    console.log(
      `🧹 Đã dọn sạch dữ liệu mock: ${cleaned.deletedRegs} registrations, ${cleaned.deletedContacts} contacts (${cleaned.elapsedMs}ms).`
    );
    process.exit(0);
  }

  let stopRequested = false;
  process.once('SIGINT', () => {
    stopRequested = true;
    console.log('\n⚠️  Đang dừng sớm theo Ctrl+C, đợi các request đang chạy hoàn tất...');
  });

  const { report } = await runLoadTest(config, {
    tickIntervalMs: 2000,
    isStopped: () => stopRequested,
    onLog: (msg) => console.log(msg),
    onTick: (t) => {
      console.log(
        `[${String(Math.round(t.elapsedSec)).padStart(2, '0')}s/${String(t.duration).padStart(2, '0')}s] VUs:${t.vus} | RPS:${t.windowRps}/s | 2xx:${t.ok2xx} | 429:${t.rate429} | 5xx:${t.err5xx} | p95:${t.winP95}ms | EdgeHIT:${Math.round(t.edgeHitPct)}%`
      );
    },
  });

  printSummary(report);
}

main().catch((err) => {
  console.error('❌ Load test lỗi nghiêm trọng:', err.message || err);
  process.exit(1);
});
