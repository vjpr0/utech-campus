import fs from 'node:fs';
import path from 'node:path';

export function percentile(sortedArr, p) {
  if (!sortedArr.length) return 0;
  const idx = Math.min(sortedArr.length - 1, Math.max(0, Math.ceil((p / 100) * sortedArr.length) - 1));
  return sortedArr[idx];
}

export function summarizeLatencies(arr) {
  if (!arr.length) {
    return { count: 0, min: 0, avg: 0, p50: 0, p95: 0, p99: 0, max: 0 };
  }
  const sorted = [...arr].sort((a, b) => a - b);
  const sum = sorted.reduce((acc, v) => acc + v, 0);
  return {
    count: sorted.length,
    min: Number(sorted[0].toFixed(2)),
    avg: Number((sum / sorted.length).toFixed(2)),
    p50: Number(percentile(sorted, 50).toFixed(2)),
    p95: Number(percentile(sorted, 95).toFixed(2)),
    p99: Number(percentile(sorted, 99).toFixed(2)),
    max: Number(sorted[sorted.length - 1].toFixed(2)),
  };
}

function formatNum(n) {
  return Number(n || 0).toLocaleString('en-US');
}

function formatMetricsDelta(before, after) {
  const bCache = before?.data?.cache;
  const aCache = after?.data?.cache;
  const bDb = before?.data?.database;
  const aDb = after?.data?.database;

  if (!bCache || !aCache) {
    return { available: false };
  }

  return {
    available: true,
    note: 'Số liệu từ 1 worker đại diện qua LB; xác nhận xu hướng LRU & pool.',
    before: {
      workerHost: before.data.workerHost,
      hitRate: bCache.hitRate,
      l1Hits: bCache.l1Hits,
      l1Misses: bCache.l1Misses,
      l2Hits: bCache.l2Hits,
      l2Misses: bCache.l2Misses,
      dbQueries: bCache.dbQueries,
      coalescedCount: bCache.coalescedCount,
      lruEntries: bCache.lruEntries,
      lruBytes: bCache.lruBytes,
      dbPool: bDb,
    },
    after: {
      workerHost: after.data.workerHost,
      hitRate: aCache.hitRate,
      l1Hits: aCache.l1Hits,
      l1Misses: aCache.l1Misses,
      l2Hits: aCache.l2Hits,
      l2Misses: aCache.l2Misses,
      dbQueries: aCache.dbQueries,
      coalescedCount: aCache.coalescedCount,
      lruEntries: aCache.lruEntries,
      lruBytes: aCache.lruBytes,
      dbPool: aDb,
    },
  };
}

export function buildReportData(raw) {
  const allStats = summarizeLatencies(raw.allLatencies);
  const byGroup = {};
  for (const [groupName, g] of Object.entries(raw.groups)) {
    byGroup[groupName] = {
      total: g.total,
      ok2xx: g.ok2xx,
      rate429: g.rate429,
      err4xx: g.err4xx,
      err5xx: g.err5xx,
      networkErr: g.networkErr,
      bytesReceived: g.bytesReceived,
      latency: summarizeLatencies(g.latencies),
    };
  }

  const totalRequests = raw.totalRequests;
  const durationSec = Math.max(0.001, raw.elapsedMs / 1000);
  const avgRps = Number((totalRequests / durationSec).toFixed(2));
  const metricsDelta = formatMetricsDelta(raw.beforeMetrics, raw.afterMetrics);

  return {
    config: raw.config,
    elapsedMs: raw.elapsedMs,
    durationSec: Number(durationSec.toFixed(2)),
    totalRequests,
    avgRps,
    peakWindowRps: Number((raw.peakWindowRps || 0).toFixed(2)),
    statusCounts: raw.statusCounts,
    cacheStatuses: raw.cacheStatuses,
    workerHosts: raw.workerHosts,
    allLatency: allStats,
    byGroup,
    metricsDelta,
    dbCountsBefore: raw.dbCountsBefore || null,
    timestampIso: new Date().toISOString(),
  };
}

export function printSummary(report) {
  const { statusCounts: sc, allLatency: lat, cacheStatuses, workerHosts } = report;
  const okRate = report.totalRequests
    ? ((sc.ok2xx / report.totalRequests) * 100).toFixed(1)
    : '0.0';

  console.log('\n========================================================================');
  console.log(`📊 KẾT QUẢ LOAD TEST — Kịch bản: ${report.config.scenario.toUpperCase()}`);
  console.log('========================================================================');
  console.log(`• Mục tiêu       : ${report.config.url}`);
  console.log(`• Cấu hình tải   : ${report.config.vus} VUs | ${report.durationSec}s | target-rps=${report.config.targetRps || 'MAX'}`);
  console.log(`• Tổng request   : ${formatNum(report.totalRequests)} | Avg RPS: ${report.avgRps}/s | Peak(2s): ${report.peakWindowRps}/s`);
  console.log(
    `• Kết quả HTTP   : 2xx=${formatNum(sc.ok2xx)} (${okRate}%) | 429=${formatNum(sc.rate429)} | 4xx=${formatNum(sc.err4xx)} | 5xx=${formatNum(sc.err5xx)} | NetErr=${formatNum(sc.networkErr)}`
  );
  console.log(
    `• Độ trễ (ms)    : min=${lat.min} | avg=${lat.avg} | p50=${lat.p50} | p95=${lat.p95} | p99=${lat.p99} | max=${lat.max}`
  );

  console.log('\n--- Chi tiết theo nhóm API ---');
  console.log(
    `${'Group'.padEnd(10)} ${'Total'.padStart(8)} ${'2xx'.padStart(8)} ${'429'.padStart(7)} ${'5xx'.padStart(6)} ${'p50(ms)'.padStart(9)} ${'p95(ms)'.padStart(9)} ${'p99(ms)'.padStart(9)} ${'max(ms)'.padStart(9)}`
  );
  for (const [name, g] of Object.entries(report.byGroup)) {
    console.log(
      `${name.padEnd(10)} ${String(g.total).padStart(8)} ${String(g.ok2xx).padStart(8)} ${String(g.rate429).padStart(7)} ${String(g.err5xx).padStart(6)} ${String(g.latency.p50).padStart(9)} ${String(g.latency.p95).padStart(9)} ${String(g.latency.p99).padStart(9)} ${String(g.latency.max).padStart(9)}`
    );
  }

  const cacheEntries = Object.entries(cacheStatuses);
  if (cacheEntries.length) {
    console.log('\n--- Nginx Edge X-Cache-Status ---');
    console.log(
      cacheEntries.map(([k, v]) => `${k}: ${formatNum(v)}`).join(' | ')
    );
  }

  const workerEntries = Object.entries(workerHosts);
  if (workerEntries.length) {
    console.log('\n--- Phân bổ Load Balancing qua Worker Containers ---');
    console.log(
      workerEntries.map(([k, v]) => `${k}: ${formatNum(v)}`).join(' | ')
    );
  }

  if (report.metricsDelta.available) {
    const { before, after } = report.metricsDelta;
    console.log('\n--- Backend Cache & DB Pool (/api/admin/metrics) ---');
    console.log(
      `• Trước tải (${before.workerHost}): hitRate=${before.hitRate}% | L1=${before.l1Hits}/${before.l1Misses} | L2=${before.l2Hits}/${before.l2Misses} | dbQ=${before.dbQueries} | coalesced=${before.coalescedCount} | LRU=${before.lruEntries} keys | DBPool=${JSON.stringify(before.dbPool)}`
    );
    console.log(
      `• Sau tải   (${after.workerHost}): hitRate=${after.hitRate}% | L1=${after.l1Hits}/${after.l1Misses} | L2=${after.l2Hits}/${after.l2Misses} | dbQ=${after.dbQueries} | coalesced=${after.coalescedCount} | LRU=${after.lruEntries} keys | DBPool=${JSON.stringify(after.dbPool)}`
    );
  }
  console.log('========================================================================\n');
}

export function saveMarkdownReport(report, reportsDir) {
  fs.mkdirSync(reportsDir, { recursive: true });
  const stamp = report.timestampIso.replace(/[:.]/g, '-').slice(0, 19);
  const filePath = path.join(reportsDir, `report-${stamp}-${report.config.scenario}.md`);

  const groupRows = Object.entries(report.byGroup)
    .map(
      ([name, g]) =>
        `| \`${name}\` | ${g.total} | ${g.ok2xx} | ${g.rate429} | ${g.err5xx} | ${g.latency.p50} | ${g.latency.p95} | ${g.latency.p99} | ${g.latency.max} |`
    )
    .join('\n');

  const cacheLine = Object.entries(report.cacheStatuses)
    .map(([k, v]) => `- **${k}:** ${v}`)
    .join('\n');

  const workerLine = Object.entries(report.workerHosts)
    .map(([k, v]) => `- **\`${k}\`:** ${v} hits`)
    .join('\n');

  const md = `# Báo cáo Load Test — ${report.config.scenario.toUpperCase()}

- **Thời gian:** ${report.timestampIso}
- **Mục tiêu:** ${report.config.url}
- **Cấu hình:** \`vus=${report.config.vus}\`, \`duration=${report.durationSec}s\`, \`target-rps=${report.config.targetRps || 'MAX'}\`

## Tổng quan

| Chỉ số | Giá trị |
| :--- | :--- |
| Tổng request | ${report.totalRequests} |
| Avg RPS / Peak 2s RPS | ${report.avgRps}/s / ${report.peakWindowRps}/s |
| HTTP \`2xx\` | ${report.statusCounts.ok2xx} |
| HTTP \`429\` (Rate Limited) | ${report.statusCounts.rate429} |
| HTTP \`5xx\` / Network Error | ${report.statusCounts.err5xx} / ${report.statusCounts.networkErr} |
| Latency tổng thể (ms) | min=${report.allLatency.min} · p50=${report.allLatency.p50} · p95=${report.allLatency.p95} · p99=${report.allLatency.p99} · max=${report.allLatency.max} |

## Chi tiết theo nhóm API

| Nhóm | Total | 2xx | 429 | 5xx | p50 (ms) | p95 (ms) | p99 (ms) | max (ms) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
${groupRows}

## Nginx Edge \`X-Cache-Status\`
${cacheLine || '- Không ghi nhận'}

## Phân bổ Worker Containers
${workerLine || '- Không ghi nhận (chưa gọi /api/health trong kịch bản này)'}
`;

  fs.writeFileSync(filePath, md, 'utf8');
  return filePath;
}
