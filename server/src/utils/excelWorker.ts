import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Worker } from 'node:worker_threads';
import { generateRegistrationsXlsxBytes } from './excelWorkerTask.js';

const workerScriptUrl = new URL('./excelWorkerTask.js', import.meta.url);
const workerScriptPath = fileURLToPath(workerScriptUrl);

const MAX_CONCURRENT_EXCEL_WORKERS = 2;
const WORKER_TIMEOUT_MS = 15_000;
let activeExcelWorkers = 0;

/**
 * Offload CPU-bound XLSX serialization to a Node Worker Thread so main event loop stays unblocked.
 * Guarded by a hard concurrency semaphore to prevent worker OOM bombs.
 */
export function buildRegistrationsExcelBuffer(
  rows: Record<string, unknown>[]
): Promise<Buffer> {
  if (activeExcelWorkers >= MAX_CONCURRENT_EXCEL_WORKERS) {
    const busyErr = new Error(
      'Hệ thống đang xử lý quá nhiều yêu cầu xuất Excel cùng lúc, vui lòng thử lại sau ít giây.'
    ) as Error & { statusCode?: number };
    busyErr.statusCode = 503;
    return Promise.reject(busyErr);
  }

  activeExcelWorkers += 1;

  if (!fs.existsSync(workerScriptPath) || path.extname(workerScriptPath) !== '.js') {
    try {
      return Promise.resolve(Buffer.from(generateRegistrationsXlsxBytes(rows)));
    } finally {
      activeExcelWorkers = Math.max(0, activeExcelWorkers - 1);
    }
  }

  return new Promise((resolve, reject) => {
    let settled = false;
    const worker = new Worker(workerScriptUrl, {
      workerData: { rows },
    });

    const finalize = () => {
      if (!settled) {
        settled = true;
        clearTimeout(timeoutHandle);
        activeExcelWorkers = Math.max(0, activeExcelWorkers - 1);
      }
    };

    const timeoutHandle = setTimeout(() => {
      if (!settled) {
        finalize();
        void worker.terminate();
        const timeoutErr = new Error('Quá thời gian tạo tệp Excel.') as Error & {
          statusCode?: number;
        };
        timeoutErr.statusCode = 503;
        reject(timeoutErr);
      }
    }, WORKER_TIMEOUT_MS);

    worker.once('message', (bytes: Uint8Array) => {
      finalize();
      resolve(Buffer.from(bytes));
    });
    worker.once('error', (err) => {
      finalize();
      reject(err);
    });
    worker.once('exit', (code) => {
      if (!settled && code !== 0) {
        finalize();
        reject(new Error(`Excel worker exited with code ${code}`));
      }
    });
  });
}
