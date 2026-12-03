import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
import { cleanMockData } from './seedMock.mjs';
import { MOCK_TAG } from './config.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');
const BASE_URL = process.env.TARGET_URL || 'http://localhost:8080';

function flushTestRateLimits() {
  const keysRes = spawnSync(
    'docker',
    ['compose', 'exec', '-T', 'redis', 'redis-cli', 'KEYS', 'rl:*'],
    { cwd: PROJECT_ROOT, encoding: 'utf8' }
  );
  const keys = (keysRes.stdout || '')
    .split(/\r?\n/)
    .map((k) => k.trim())
    .filter(Boolean);
  if (keys.length > 0) {
    spawnSync(
      'docker',
      ['compose', 'exec', '-T', 'redis', 'redis-cli', 'DEL', ...keys],
      { cwd: PROJECT_ROOT, encoding: 'utf8' }
    );
  }
}

async function main() {
  console.log(`\n🦈 BẮT ĐẦU RED-TEAM PENTEST VERIFY -> ${BASE_URL}\n`);
  flushTestRateLimits();

  // Check initial cache metrics
  const mBeforeRes = await fetch(`${BASE_URL}/api/admin/metrics`);
  const mBefore = await mBeforeRes.json();
  const lruBefore = mBefore?.data?.cache?.lruEntries ?? 0;

  // ------------------------------------------------------------------
  // ATTACK 1: L1 LRU Cache Pollution via invalid ?group=, ?category=, /:slug
  // ------------------------------------------------------------------
  let groupBypassCount = 0;
  let catBypassCount = 0;
  let slug404Count = 0;

  for (let i = 1; i <= 300; i += 1) {
    const [rGroup, rCat, rSlug] = await Promise.all([
      fetch(`${BASE_URL}/api/majors?group=suc_vat_${i}`),
      fetch(`${BASE_URL}/api/news?category=rac_category_${i}`),
      fetch(`${BASE_URL}/api/majors/slug-rac-tan-cong-${i}`),
    ]);
    if (rGroup.headers.get('x-cache-tier') === 'BYPASS-INVALID') groupBypassCount += 1;
    if (rCat.headers.get('x-cache-tier') === 'BYPASS-INVALID') catBypassCount += 1;
    if (rSlug.status === 404 && rSlug.headers.get('x-cache-tier') === 'BYPASS-404') slug404Count += 1;
    // Pace at ~85 req/s so every junk request bypasses Nginx Edge RL and directly tests Express L1 LRU
    if (i % 10 === 0) {
      await new Promise((r) => setTimeout(r, 360));
    }
  }

  await new Promise((r) => setTimeout(r, 300));
  const mAfterRes = await fetch(`${BASE_URL}/api/admin/metrics`);
  assert.equal(mAfterRes.status, 200, `Expected metrics HTTP 200, got ${mAfterRes.status}`);
  const mAfter = await mAfterRes.json();
  const lruAfter = mAfter?.data?.cache?.lruEntries ?? 0;

  assert.equal(groupBypassCount, 300, 'Expected all 300 invalid ?group= to bypass cache');
  assert.equal(catBypassCount, 300, 'Expected all 300 invalid ?category= to bypass cache');
  assert.equal(slug404Count, 300, 'Expected all 300 invalid /:slug to bypass L1/L2 404 caching');
  assert.ok(lruAfter <= Math.max(15, lruBefore + 5), `L1 LRU bloated: before=${lruBefore}, after=${lruAfter}`);
  console.log(
    `✅ [Đòn #1 Cache Pollution] 900 request rác đều bị BYPASS-INVALID/BYPASS-404 | L1 LRU: ${lruBefore} -> ${lruAfter} keys (Miễn nhiễm!)`
  );

  // ------------------------------------------------------------------
  // ATTACK 2: X-Forwarded-For IP Spoofing + Field MaxLength + Excel Formula Injection
  // ------------------------------------------------------------------
  const hugeNotes = `${MOCK_TAG} ` + 'A'.repeat(900);
  const statusList = [];
  for (let i = 1; i <= 10; i += 1) {
    const res = await fetch(`${BASE_URL}/api/admissions/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Forwarded-For': `10.99.0.${i}`,
      },
      body: JSON.stringify({
        full_name: `=HYPERLINK("http://evil.local","Payload_${i}")`,
        phone: `09876543${String(i).padStart(2, '0')}`,
        email: `redteam.${i}@ctech-mock.edu.vn`,
        major_interest: 'Công nghệ ô tô',
        graduation_year: '2026',
        notes: hugeNotes,
      }),
    });
    statusList.push(res.status);
  }

  const okWrites = statusList.filter((s) => s === 200).length;
  const blockedWrites = statusList.filter((s) => s === 429).length;
  assert.equal(okWrites, 8, `Expected 8 writes allowed before IP rate-limit, got ${okWrites} (${statusList})`);
  assert.equal(blockedWrites, 2, `Expected 2 writes blocked with 429 despite spoofed XFF, got ${blockedWrites}`);

  const regListRes = await fetch(`${BASE_URL}/api/admissions/registrations?page=1&limit=20`);
  const regList = await regListRes.json();
  const sampleRow = (regList.data || []).find((r) => String(r.notes || '').includes(MOCK_TAG));
  assert.ok(sampleRow, 'Expected inserted mock row to exist');
  assert.ok(String(sampleRow.notes).length <= 500, `Expected notes truncated <= 500, got ${sampleRow.notes.length}`);

  console.log(
    `✅ [Đòn #2 Giả X-Forwarded-For + Bomb Input] 8 OK + 2 bị chặn 429 chuẩn theo IP thật | notes cắt còn ${sampleRow.notes.length}/500 ký tự`
  );

  // ------------------------------------------------------------------
  // ATTACK 3: Zero-Vector & Overflow Vector (1e308) on pgvector + limit clamping
  // ------------------------------------------------------------------
  const zeroVec = new Array(768).fill(0);
  const hugeVec = new Array(768).fill(1e308);

  const [rZero, rHuge, rLimit] = await Promise.all([
    fetch(`${BASE_URL}/api/majors/semantic-search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ embedding: zeroVec }),
    }),
    fetch(`${BASE_URL}/api/majors/semantic-search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ embedding: hugeVec }),
    }),
    fetch(`${BASE_URL}/api/majors/semantic-search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: 'cong nghe', limit: 99999 }),
    }),
  ]);

  assert.equal(rZero.status, 400, `Zero-vector should return 400, got ${rZero.status}`);
  assert.equal(rHuge.status, 400, `1e308 vector should return 400, got ${rHuge.status}`);
  const limitData = await rLimit.json();
  assert.equal(rLimit.status, 200);
  assert.ok(Array.isArray(limitData.data) && limitData.data.length <= 20, 'limit=99999 must clamp <= 20');
  console.log(
    `✅ [Đòn #3 Zero/Overflow Vector] [0..0] -> 400 | [1e308..1e308] -> 400 | limit=99999 kẹp còn ${limitData.data.length}/20`
  );

  // ------------------------------------------------------------------
  // ATTACK 4: Excel Formula Injection Sanitization & Export Check
  // ------------------------------------------------------------------
  const expRes = await fetch(`${BASE_URL}/api/admissions/registrations/export`);
  assert.equal(expRes.status, 200, `Expected Excel export 200, got ${expRes.status}`);
  const xlsxBuf = Buffer.from(await expRes.arrayBuffer());
  assert.ok(xlsxBuf.length > 1000, 'Expected valid non-empty XLSX buffer');

  const xlsxModPath = pathToFileURL(path.join(PROJECT_ROOT, 'server', 'node_modules', 'xlsx', 'xlsx.mjs')).href;
  const XLSX = await import(xlsxModPath);
  const wb = XLSX.read(xlsxBuf, { type: 'buffer' });
  const ws = wb.Sheets[wb.SheetNames[0]];
  const parsedRows = XLSX.utils.sheet_to_json(ws);
  const formulaRow = parsedRows.find((r) => String(r['Họ và tên thí sinh'] || '').includes('HYPERLINK'));
  assert.ok(formulaRow, 'Expected HYPERLINK test row inside exported Excel');
  assert.ok(
    String(formulaRow['Họ và tên thí sinh']).startsWith("'="),
    `Formula not neutralized! Got: ${formulaRow['Họ và tên thí sinh']}`
  );
  console.log(
    `✅ [Đòn #4 Excel Formula Injection] Ô nguy hiểm đã tự bọc dấu nháy đơn: ${formulaRow['Họ và tên thí sinh']}`
  );

  // ------------------------------------------------------------------
  // ATTACK 5: Deep Pagination (?page=99999999&limit=100000) & Status Whitelist
  // ------------------------------------------------------------------
  const [rPage, rStatus] = await Promise.all([
    fetch(`${BASE_URL}/api/admissions/registrations?page=99999999&limit=100000`),
    fetch(`${BASE_URL}/api/admissions/registrations/${sampleRow.id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'HACKED_STATUS' }),
    }),
  ]);
  const pageJson = await rPage.json();
  assert.equal(rPage.status, 200);
  assert.equal(pageJson.meta.page, 1000, `Expected page clamped to 1000, got ${pageJson.meta.page}`);
  assert.equal(pageJson.meta.limit, 100, `Expected limit clamped to 100, got ${pageJson.meta.limit}`);
  assert.equal(rStatus.status, 400, `Expected invalid status rejected with 400, got ${rStatus.status}`);
  console.log(
    `✅ [Đòn #5 Deep Pagination & Status Enum] page=99999999&limit=100000 -> kẹp còn page=${pageJson.meta.page}, limit=${pageJson.meta.limit} | status='HACKED_STATUS' -> 400`
  );

  // Cleanup mock rows & Redis test buckets
  const cleaned = cleanMockData();
  flushTestRateLimits();
  console.log(
    `\n🧹 Đã dọn sạch ${cleaned.deletedRegs} registrations & ${cleaned.deletedContacts} contacts test + xóa rate-limit buckets tạm.`
  );
  console.log('🛡️  TẤT CẢ 5 BÀI TEST RED-TEAM ĐỀU PASS 100%!\n');
}

main().catch((err) => {
  console.error('❌ RED-TEAM TEST FAILED:', err);
  try {
    cleanMockData();
    flushTestRateLimits();
  } catch {
    // ignore
  }
  process.exit(1);
});
