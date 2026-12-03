import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { DEFAULT_CONFIG, VALID_SCENARIOS } from './config.mjs';
import { seedMockData, cleanMockData, countMockData } from './seedMock.mjs';
import { createAgent, fetchJsonSafe, runLoadTest, REPORTS_DIR, DEFAULT_WEIGHTS } from './engine.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const UI_HTML_PATH = path.join(__dirname, 'ui.html');

function parseCliPortAndOpen() {
  const args = process.argv.slice(2);
  let port = parseInt(process.env.PORT || '4100', 10) || 4100;
  let openBrowser = false;

  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === '--port' && args[i + 1]) {
      port = parseInt(args[i + 1], 10) || port;
      i += 1;
    } else if (args[i] === '--open') {
      openBrowser = true;
    }
  }
  return { port, openBrowser };
}

const state = {
  running: false,
  stopRequested: false,
  activeConfig: null,
  lastReport: null,
  lastSavedPath: null,
  sseClients: new Set(),
};

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function readJsonBody(req, maxBytes = 64 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;

    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('Body quá lớn'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (!chunks.length) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(new Error('JSON không hợp lệ'));
      }
    });

    req.on('error', (err) => reject(err));
  });
}

function broadcastEvent(eventName, data) {
  const frame = `event: ${eventName}\ndata: ${JSON.stringify(data)}\n\n`;
  for (const client of state.sseClients) {
    try {
      client.write(frame);
    } catch {
      state.sseClients.delete(client);
    }
  }
}

function listReportFiles() {
  if (!fs.existsSync(REPORTS_DIR)) return [];
  return fs
    .readdirSync(REPORTS_DIR)
    .filter((name) => /^report-[\w-]+\.md$/.test(name))
    .map((name) => {
      const fullPath = path.join(REPORTS_DIR, name);
      const stat = fs.statSync(fullPath);
      return {
        name,
        sizeBytes: stat.size,
        mtimeIso: stat.mtime.toISOString(),
      };
    })
    .sort((a, b) => b.name.localeCompare(a.name));
}

async function handleRequest(req, res) {
  const urlObj = new URL(req.url || '/', 'http://127.0.0.1');
  const pathname = urlObj.pathname;
  const method = (req.method || 'GET').toUpperCase();

  if (method === 'GET' && pathname === '/') {
    try {
      const html = fs.readFileSync(UI_HTML_PATH, 'utf8');
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      res.end(html);
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end(`Không đọc được ui.html: ${err.message}`);
    }
    return;
  }

  if (method === 'GET' && pathname === '/api/stream') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    });
    res.write(': connected\n\n');
    state.sseClients.add(res);

    res.write(
      `event: status\ndata: ${JSON.stringify({
        running: state.running,
        activeConfig: state.activeConfig,
        lastReport: state.lastReport,
        lastSavedPath: state.lastSavedPath,
      })}\n\n`
    );

    const hb = setInterval(() => {
      try {
        res.write(': ping\n\n');
      } catch {
        clearInterval(hb);
      }
    }, 15000);

    req.on('close', () => {
      clearInterval(hb);
      state.sseClients.delete(res);
    });
    return;
  }

  if (method === 'GET' && pathname === '/api/db-status') {
    const targetUrl = (urlObj.searchParams.get('url') || DEFAULT_CONFIG.url).replace(/\/+$/, '');
    let counts = null;
    let countsError = null;
    try {
      counts = countMockData();
    } catch (err) {
      countsError = err.message;
    }

    const agent = createAgent(targetUrl, 2);
    let health = null;
    let metrics = null;
    try {
      [health, metrics] = await Promise.all([
        fetchJsonSafe(targetUrl, '/api/health', agent, 4000),
        fetchJsonSafe(targetUrl, '/api/admin/metrics', agent, 4000),
      ]);
    } finally {
      agent.destroy();
    }

    sendJson(res, 200, {
      success: true,
      targetUrl,
      counts,
      countsError,
      health,
      metrics: metrics?.data || null,
    });
    return;
  }

  if (method === 'POST' && pathname === '/api/seed') {
    try {
      const body = await readJsonBody(req);
      const regCount = Math.max(0, Math.min(50000, parseInt(body.regCount ?? '2000', 10) || 0));
      const contactCount = Math.max(0, Math.min(20000, parseInt(body.contactCount ?? '500', 10) || 0));

      if (regCount === 0 && contactCount === 0) {
        sendJson(res, 400, { success: false, message: 'Số lượng bơm phải lớn hơn 0.' });
        return;
      }

      const seeded = seedMockData(regCount, contactCount);
      const counts = countMockData();
      broadcastEvent('log', {
        message: `🌱 Đã bơm ${seeded.insertedRegs} registrations + ${seeded.insertedContacts} contacts mock (${seeded.elapsedMs}ms).`,
      });

      sendJson(res, 200, { success: true, seeded, counts });
    } catch (err) {
      sendJson(res, 500, { success: false, message: err.message });
    }
    return;
  }

  if (method === 'POST' && pathname === '/api/clean') {
    try {
      const cleaned = cleanMockData();
      const counts = countMockData();
      broadcastEvent('log', {
        message: `🧹 Đã dọn sạch ${cleaned.deletedRegs} registrations + ${cleaned.deletedContacts} contacts mock (${cleaned.elapsedMs}ms).`,
      });
      sendJson(res, 200, { success: true, cleaned, counts });
    } catch (err) {
      sendJson(res, 500, { success: false, message: err.message });
    }
    return;
  }

  if (method === 'GET' && pathname === '/api/status') {
    sendJson(res, 200, {
      success: true,
      running: state.running,
      activeConfig: state.activeConfig,
      lastReport: state.lastReport,
      lastSavedPath: state.lastSavedPath,
    });
    return;
  }

  if (method === 'POST' && pathname === '/api/run') {
    if (state.running) {
      sendJson(res, 409, { success: false, message: 'Đang có một phiên bắn tải chạy, hãy đợi hoàn tất hoặc bấm Dừng.' });
      return;
    }

    try {
      const body = await readJsonBody(req);
      const scenario = VALID_SCENARIOS.includes(body.scenario) ? body.scenario : DEFAULT_CONFIG.scenario;
      const targetUrl = String(body.url || DEFAULT_CONFIG.url).trim().replace(/\/+$/, '');
      if (!/^https?:\/\/.+/.test(targetUrl)) {
        sendJson(res, 400, { success: false, message: 'URL mục tiêu phải bắt đầu bằng http:// hoặc https://.' });
        return;
      }

      const seedBefore = Boolean(body.seedBefore);
      const regCount = seedBefore ? Math.max(0, Math.min(50000, parseInt(body.regCount ?? '2000', 10) || 0)) : 0;
      const contactCount = seedBefore ? Math.max(0, Math.min(20000, parseInt(body.contactCount ?? '500', 10) || 0)) : 0;

      const config = {
        url: targetUrl,
        scenario,
        vus: Math.max(1, Math.min(1000, parseInt(body.vus ?? DEFAULT_CONFIG.vus, 10) || DEFAULT_CONFIG.vus)),
        duration: Math.max(1, Math.min(3600, parseInt(body.duration ?? DEFAULT_CONFIG.duration, 10) || DEFAULT_CONFIG.duration)),
        targetRps: Math.max(0, Math.min(20000, parseInt(body.targetRps ?? DEFAULT_CONFIG.targetRps, 10) || 0)),
        timeoutMs: Math.max(1000, Math.min(60000, parseInt(body.timeoutMs ?? DEFAULT_CONFIG.timeoutMs, 10) || DEFAULT_CONFIG.timeoutMs)),
        weights: body.weights && typeof body.weights === 'object' ? body.weights : { ...DEFAULT_WEIGHTS },
        seedCount: regCount,
        contactCount,
        autoClean: Boolean(body.autoClean),
        saveReport: body.saveReport !== false,
      };

      state.running = true;
      state.stopRequested = false;
      state.activeConfig = config;

      broadcastEvent('status', { running: true, activeConfig: config });

      runLoadTest(config, {
        tickIntervalMs: 1000,
        isStopped: () => state.stopRequested,
        onLog: (message) => broadcastEvent('log', { message }),
        onTick: (tick) => broadcastEvent('tick', tick),
      })
        .then(({ report, savedPath }) => {
          state.running = false;
          state.stopRequested = false;
          state.lastReport = report;
          state.lastSavedPath = savedPath;
          broadcastEvent('done', { report, savedPath });
          broadcastEvent('status', { running: false, activeConfig: null, lastSavedPath: savedPath });
        })
        .catch((err) => {
          state.running = false;
          state.stopRequested = false;
          broadcastEvent('error', { message: err.message || String(err) });
          broadcastEvent('status', { running: false, activeConfig: null });
        });

      sendJson(res, 202, { success: true, config });
    } catch (err) {
      sendJson(res, 400, { success: false, message: err.message });
    }
    return;
  }

  if (method === 'POST' && pathname === '/api/stop') {
    if (!state.running) {
      sendJson(res, 200, { success: true, message: 'Không có phiên tải nào đang chạy.' });
      return;
    }
    state.stopRequested = true;
    broadcastEvent('log', { message: '⚠️ Đã nhận lệnh DỪNG từ giao diện, đang đợi worker hoàn tất lượt cuối...' });
    sendJson(res, 200, { success: true, message: 'Đang dừng...' });
    return;
  }

  if (method === 'GET' && pathname === '/api/reports') {
    sendJson(res, 200, { success: true, reports: listReportFiles() });
    return;
  }

  if (method === 'GET' && pathname.startsWith('/api/reports/')) {
    const fileName = decodeURIComponent(pathname.slice('/api/reports/'.length));
    if (!/^report-[\w-]+\.md$/.test(fileName)) {
      sendJson(res, 400, { success: false, message: 'Tên tệp báo cáo không hợp lệ.' });
      return;
    }
    const targetFile = path.join(REPORTS_DIR, fileName);
    if (!fs.existsSync(targetFile)) {
      sendJson(res, 404, { success: false, message: 'Không tìm thấy báo cáo.' });
      return;
    }
    const content = fs.readFileSync(targetFile, 'utf8');
    res.writeHead(200, { 'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(content);
    return;
  }

  sendJson(res, 404, { success: false, message: 'Không tìm thấy endpoint.' });
}

const { port, openBrowser } = parseCliPortAndOpen();
const server = http.createServer((req, res) => {
  handleRequest(req, res).catch((err) => {
    console.error('[UI Server Error]', err);
    if (!res.headersSent) {
      sendJson(res, 500, { success: false, message: err.message || 'Lỗi máy chủ' });
    }
  });
});

server.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE') {
    const uiUrl = `http://localhost:${port}`;
    console.log(`ℹ️  CTECH Load Test Control Panel đã chạy sẵn tại: ${uiUrl}`);
    if (openBrowser && process.platform === 'win32') {
      spawn('cmd', ['/c', 'start', '', uiUrl], { detached: true, stdio: 'ignore' }).unref();
    }
    process.exit(0);
  }
  console.error('❌ Không thể khởi chạy Load Test Web UI:', err);
  process.exit(1);
});

server.listen(port, '127.0.0.1', () => {
  const uiUrl = `http://localhost:${port}`;
  console.log(`🎛️  CTECH Load Test Control Panel đang chạy tại: ${uiUrl}`);
  if (openBrowser && process.platform === 'win32') {
    spawn('cmd', ['/c', 'start', '', uiUrl], { detached: true, stdio: 'ignore' }).unref();
  }
});
