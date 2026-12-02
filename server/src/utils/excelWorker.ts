import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Worker } from 'node:worker_threads';
import { generateRegistrationsXlsxBytes } from './excelWorkerTask.js';

const workerScriptUrl = new URL('./excelWorkerTask.js', import.meta.url);
const workerScriptPath = fileURLToPath(workerScriptUrl);

/**
 * Offload CPU-bound XLSX serialization to a Node Worker Thread so main event loop stays unblocked.
 */
export function buildRegistrationsExcelBuffer(
  rows: Record<string, unknown>[]
): Promise<Buffer> {
  if (!fs.existsSync(workerScriptPath) || path.extname(workerScriptPath) !== '.js') {
    // Fallback when running unbuilt TypeScript directly via tsx
    return Promise.resolve(Buffer.from(generateRegistrationsXlsxBytes(rows)));
  }

  return new Promise((resolve, reject) => {
    const worker = new Worker(workerScriptUrl, {
      workerData: { rows },
    });

    worker.once('message', (bytes: Uint8Array) => {
      resolve(Buffer.from(bytes));
    });
    worker.once('error', (err) => {
      reject(err);
    });
    worker.once('exit', (code) => {
      if (code !== 0) {
        reject(new Error(`Excel worker exited with code ${code}`));
      }
    });
  });
}
