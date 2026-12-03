import http from 'node:http';
import https from 'node:https';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { performance } from 'node:perf_hooks';
import {
  generateRegistration,
  generateContact,
  pickSearchQuery,
  pickReadPath,
} from './mockGenerator.mjs';
import { seedMockData, cleanMockData, countMockData } from './seedMock.mjs';
import { buildReportData, saveMarkdownReport } from './reporter.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const REPORTS_DIR = path.join(__dirname, 'reports');

export const DEFAULT_WEIGHTS = {
  read: 55,
  search: 25,
  write: 10,
  health: 8,
  export: 2,
};

export function normalizeWeights(weights = DEFAULT_WEIGHTS) {
  const raw = {
    read: Math.max(0, Number(weights.read) || 0),
    search: Math.max(0, Number(weights.search) || 0),
    write: Math.max(0, Number(weights.write) || 0),
    health: Math.max(0, Number(weights.health) || 0),
    export: Math.max(0, Number(weights.export) || 0),
  };
  const total = raw.read + raw.search + raw.write + raw.health + raw.export;
  if (total <= 0) {
    return { ...DEFAULT_WEIGHTS };
  }
  return {
    read: (raw.read / total) * 100,
    search: (raw.search / total) * 100,
    write: (raw.write / total) * 100,
    health: (raw.health / total) * 100,
    export: (raw.export / total) * 100,
  };
}

export function createAgent(targetUrl, vus) {
  const isHttps = targetUrl.startsWith('https://');
  const AgentCtor = isHttps ? https.Agent : http.Agent;
  return new AgentCtor({
    keepAlive: true,
    maxSockets: Math.max(vus * 2, 128),
    maxFreeSockets: Math.max(vus, 64),
  });
}

export function sendHttpRequest(
  targetUrl,
  { method = 'GET', reqPath, body = null, parseJson = false, agent, timeoutMs = 10000 }
) {
  return new Promise((resolve) => {
    const started = performance.now();
    const fullUrl = new URL(reqPath, targetUrl);
    const lib = fullUrl.protocol === 'https:' ? https : http;

    const payloadStr = body ? JSON.stringify(body) : null;
    const headers = {};
    if (payloadStr) {
      headers['Content-Type'] = 'application/json';
      headers['Content-Length'] = Buffer.byteLength(payloadStr);
    }

    const req = lib.request(
      fullUrl,
      {
        method,
        agent,
        headers,
        timeout: timeoutMs,
      },
      (res) => {
        const chunks = [];
        let byteLen = 0;

        res.on('data', (chunk) => {
          byteLen += chunk.length;
          if (parseJson && byteLen < 128 * 1024) {
            chunks.push(chunk);
          }
        });

        res.on('end', () => {
          const latencyMs = performance.now() - started;
          let json = null;
          if (parseJson && chunks.length) {
            try {
              json = JSON.parse(Buffer.concat(chunks).toString('utf8'));
            } catch {
              json = null;
            }
          }
          resolve({
            status: res.statusCode || 0,
            latencyMs,
            cacheStatus: String(res.headers['x-cache-status'] || '').toUpperCase(),
            byteLen,
            json,
            networkErr: false,
          });
        });
      }
    );

    req.on('timeout', () => {
      req.destroy(new Error('ETIMEDOUT'));
    });

    req.on('error', () => {
      resolve({
        status: 0,
        latencyMs: performance.now() - started,
        cacheStatus: '',
        byteLen: 0,
        json: null,
        networkErr: true,
      });
    });

    if (payloadStr) {
      req.write(payloadStr);
    }
    req.end();
  });
}

export async function fetchJsonSafe(targetUrl, reqPath, agent, timeoutMs = 5000) {
  const res = await sendHttpRequest(targetUrl, {
    method: 'GET',
    reqPath,
    parseJson: true,
    agent,
    timeoutMs,
  });
  return res.status >= 200 && res.status < 300 ? res.json : null;
}

function chooseTask(scenario, seq, normWeights) {
  if (scenario === 'read') {
    return { group: 'read', method: 'GET', reqPath: pickReadPath(), parseJson: false };
  }

  if (scenario === 'search') {
    const q = pickSearchQuery();
    if (Math.random() < 0.7) {
      return {
        group: 'search',
        method: 'GET',
        reqPath: `/api/majors?search=${encodeURIComponent(q)}`,
        parseJson: false,
      };
    }
    return {
      group: 'search',
      method: 'POST',
      reqPath: '/api/majors/semantic-search',
      body: { query: q, limit: 6 },
      parseJson: false,
    };
  }

  if (scenario === 'write') {
    if (Math.random() < 0.7) {
      return {
        group: 'write',
        method: 'POST',
        reqPath: '/api/admissions/register',
        body: generateRegistration(seq),
        parseJson: false,
      };
    }
    return {
      group: 'write',
      method: 'POST',
      reqPath: '/api/admissions/contact',
      body: generateContact(seq),
      parseJson: false,
    };
  }

  if (scenario === 'export') {
    if (Math.random() < 0.15) {
      return {
        group: 'export',
        method: 'GET',
        reqPath: '/api/admissions/registrations/export',
        parseJson: false,
      };
    }
    return {
      group: 'health',
      method: 'GET',
      reqPath: '/api/health',
      parseJson: true,
    };
  }

  // mixed with custom normalized percentage weights
  const r = Math.random() * 100;
  let acc = normWeights.read;
  if (r < acc) {
    return chooseTask('read', seq, normWeights);
  }
  acc += normWeights.search;
  if (r < acc) {
    return chooseTask('search', seq, normWeights);
  }
  acc += normWeights.write;
  if (r < acc) {
    return chooseTask('write', seq, normWeights);
  }
  acc += normWeights.health;
  if (r < acc) {
    return { group: 'health', method: 'GET', reqPath: '/api/health', parseJson: true };
  }
  return {
    group: 'export',
    method: 'GET',
    reqPath: '/api/admissions/registrations/export',
    parseJson: false,
  };
}

function createRpsPacer(targetRps) {
  if (!targetRps || targetRps <= 0) {
    return async (endTimeMs, isStopped) => !isStopped() && Date.now() < endTimeMs;
  }
  const intervalMs = 1000 / targetRps;
  let nextSlotMs = performance.now();

  return async (endTimeMs, isStopped) => {
    const mySlot = nextSlotMs;
    const now = performance.now();
    nextSlotMs = Math.max(now, mySlot) + intervalMs;
    const waitMs = mySlot - now;
    if (waitMs > 1) {
      await new Promise((r) => setTimeout(r, waitMs));
    }
    return !isStopped() && Date.now() < endTimeMs;
  };
}

function recordResult(state, groupName, res) {
  state.totalRequests += 1;
  state.windowRequests += 1;
  state.allLatencies.push(res.latencyMs);
  state.windowLatencies.push(res.latencyMs);

  if (!state.groups[groupName]) {
    state.groups[groupName] = {
      total: 0,
      ok2xx: 0,
      rate429: 0,
      err4xx: 0,
      err5xx: 0,
      networkErr: 0,
      bytesReceived: 0,
      latencies: [],
    };
  }

  const g = state.groups[groupName];
  g.total += 1;
  g.bytesReceived += res.byteLen || 0;
  g.latencies.push(res.latencyMs);

  if (res.networkErr || res.status === 0) {
    state.statusCounts.networkErr += 1;
    g.networkErr += 1;
  } else if (res.status >= 200 && res.status < 300) {
    state.statusCounts.ok2xx += 1;
    g.ok2xx += 1;
  } else if (res.status === 429) {
    state.statusCounts.rate429 += 1;
    g.rate429 += 1;
  } else if (res.status >= 400 && res.status < 500) {
    state.statusCounts.err4xx += 1;
    g.err4xx += 1;
  } else if (res.status >= 500) {
    state.statusCounts.err5xx += 1;
    g.err5xx += 1;
  }

  if (res.cacheStatus) {
    state.cacheStatuses[res.cacheStatus] = (state.cacheStatuses[res.cacheStatus] || 0) + 1;
    if (res.cacheStatus === 'HIT') {
      state.windowCacheHits += 1;
    }
    state.windowCacheTotal += 1;
  }

  const host = res.json?.workerHost;
  if (host) {
    state.workerHosts[host] = (state.workerHosts[host] || 0) + 1;
  }
}

export async function runLoadTest(config, callbacks = {}) {
  const { onTick, onLog, isStopped = () => false, tickIntervalMs = 1000 } = callbacks;
  const log = (msg) => {
    if (onLog) onLog(msg);
  };

  if (config.seedCount > 0) {
    const contactCount =
      config.contactCount !== undefined
        ? Math.max(0, Number(config.contactCount) || 0)
        : Math.max(100, Math.floor(config.seedCount / 4));
    log(`🌱 Đang bơm ${config.seedCount} registrations + ${contactCount} contacts mock vào PostgreSQL...`);
    const seeded = seedMockData(config.seedCount, contactCount);
    log(
      `✔ Hoàn tất bơm ${seeded.insertedRegs} registrations & ${seeded.insertedContacts} contacts trong ${seeded.elapsedMs}ms.`
    );
  }

  let dbCountsBefore = null;
  try {
    dbCountsBefore = countMockData();
  } catch {
    dbCountsBefore = null;
  }

  const agent = createAgent(config.url, config.vus);
  const beforeMetrics = await fetchJsonSafe(config.url, '/api/admin/metrics', agent, config.timeoutMs);
  const healthCheck = await fetchJsonSafe(config.url, '/api/health', agent, config.timeoutMs);

  if (!healthCheck) {
    agent.destroy();
    throw new Error(`Không kết nối được tới ${config.url}/api/health. Hãy kiểm tra cụm Docker/server đang chạy.`);
  }

  const normWeights = normalizeWeights(config.weights);

  log(`🚀 BẮT ĐẦU LOAD TEST [${config.scenario.toUpperCase()}] -> ${config.url}`);
  log(
    `   VUs=${config.vus} | Duration=${config.duration}s | TargetRPS=${config.targetRps || 'MAX'} | DB=${healthCheck.dbMode} | Redis=${healthCheck.redisConnected}`
  );
  if (dbCountsBefore) {
    log(
      `   DB hiện tại: registrations=${dbCountsBefore.totalRegistrations} (mock=${dbCountsBefore.mockRegistrations}), contacts=${dbCountsBefore.totalContacts} (mock=${dbCountsBefore.mockContacts})`
    );
  }

  const state = {
    totalRequests: 0,
    windowRequests: 0,
    windowCacheHits: 0,
    windowCacheTotal: 0,
    windowLatencies: [],
    peakWindowRps: 0,
    allLatencies: [],
    statusCounts: { ok2xx: 0, rate429: 0, err4xx: 0, err5xx: 0, networkErr: 0 },
    cacheStatuses: {},
    workerHosts: {},
    groups: {},
  };

  const startedWallMs = Date.now();
  const endTimeMs = startedWallMs + config.duration * 1000;
  const pace = createRpsPacer(config.targetRps);
  let seqCounter = 0;
  let lastTickMs = Date.now();

  const emitTick = () => {
    const now = Date.now();
    const winSec = Math.max(0.25, (now - lastTickMs) / 1000);
    const winRps = state.windowRequests / winSec;
    if (winRps > state.peakWindowRps) {
      state.peakWindowRps = winRps;
    }

    const sortedWin = [...state.windowLatencies].sort((a, b) => a - b);
    const winP95 = sortedWin.length
      ? Number(sortedWin[Math.min(sortedWin.length - 1, Math.ceil(0.95 * sortedWin.length) - 1)].toFixed(2))
      : 0;
    const edgeHitPct = state.windowCacheTotal
      ? Number(((state.windowCacheHits / state.windowCacheTotal) * 100).toFixed(1))
      : 0;

    const elapsedSec = Math.min(config.duration, Number(((now - startedWallMs) / 1000).toFixed(1)));

    if (onTick) {
      onTick({
        elapsedSec,
        duration: config.duration,
        vus: config.vus,
        windowRps: Number(winRps.toFixed(1)),
        totalRequests: state.totalRequests,
        ok2xx: state.statusCounts.ok2xx,
        rate429: state.statusCounts.rate429,
        err4xx: state.statusCounts.err4xx,
        err5xx: state.statusCounts.err5xx,
        networkErr: state.statusCounts.networkErr,
        winP95,
        edgeHitPct,
      });
    }

    lastTickMs = now;
    state.windowRequests = 0;
    state.windowCacheHits = 0;
    state.windowCacheTotal = 0;
    state.windowLatencies = [];
  };

  const ticker = setInterval(emitTick, tickIntervalMs);

  const workers = Array.from({ length: config.vus }, async () => {
    while (!isStopped() && Date.now() < endTimeMs) {
      const canRun = await pace(endTimeMs, isStopped);
      if (!canRun) break;

      seqCounter += 1;
      const task = chooseTask(config.scenario, seqCounter, normWeights);
      const res = await sendHttpRequest(config.url, {
        method: task.method,
        reqPath: task.reqPath,
        body: task.body || null,
        parseJson: task.parseJson,
        agent,
        timeoutMs: config.timeoutMs,
      });
      recordResult(state, task.group, res);
    }
  });

  await Promise.all(workers);
  clearInterval(ticker);

  const elapsedMs = Date.now() - startedWallMs;
  await new Promise((r) => setTimeout(r, 200));
  const afterMetrics = await fetchJsonSafe(config.url, '/api/admin/metrics', agent, config.timeoutMs);
  agent.destroy();

  const report = buildReportData({
    config,
    elapsedMs,
    ...state,
    beforeMetrics,
    afterMetrics,
    dbCountsBefore,
  });

  let savedPath = null;
  if (config.saveReport !== false) {
    savedPath = saveMarkdownReport(report, REPORTS_DIR);
    log(`📝 Đã lưu báo cáo tại: ${savedPath}`);
  }

  if (config.autoClean) {
    try {
      const cleaned = cleanMockData();
      log(
        `🧹 Auto-clean hoàn tất: đã xóa ${cleaned.deletedRegs} registrations & ${cleaned.deletedContacts} contacts mock (${cleaned.elapsedMs}ms).`
      );
    } catch (cleanErr) {
      log(`⚠️ Auto-clean thất bại: ${cleanErr.message}`);
    }
  }

  return { report, savedPath };
}
