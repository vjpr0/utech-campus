import { BOOK_MAJORS, CTECH_MAJORS_DATA, getCtechTrainingStats } from '../src/data/flipbookData.ts';
import v2 from '../src/data/ctech_34_nganh_app_data_v2.json' with { type: 'json' };

const ctech = BOOK_MAJORS.filter((m) => m.school === 'CTECH');
const stats = getCtechTrainingStats(ctech);
const errors = [];

if (ctech.length !== 34) errors.push(`Expected 34 majors, got ${ctech.length}`);
if (stats.faculties !== 7) errors.push(`Expected 7 faculties, got ${stats.faculties}`);
if (stats.caoDang !== 29) errors.push(`Expected 29 Cao đẳng, got ${stats.caoDang}`);
if (stats.onDemand !== 5) errors.push(`Expected 5 Đào tạo theo yêu cầu, got ${stats.onDemand}`);
if (stats.dupCodes.length > 0) errors.push(`Duplicate codes: ${stats.dupCodes.join(', ')}`);

for (const row of v2) {
  const m = ctech.find((x) => x.num === row.id);
  if (!m) {
    errors.push(`Missing major num=${row.id}`);
    continue;
  }
  if (m.name !== row.name) errors.push(`#${row.id} name mismatch: ${m.name} vs ${row.name}`);
  if (m.faculty.replace(/^Khoa\s*\d+:\s*/, '') !== row.faculty) {
    errors.push(`#${row.id} faculty mismatch: ${m.faculty} vs ${row.faculty}`);
  }
  if (m.trainingGroup !== row.training_group) {
    errors.push(`#${row.id} trainingGroup: ${m.trainingGroup} vs ${row.training_group}`);
  }
  const v2Code = (row.code || '').trim();
  const appCode = (m.code || '').trim();
  if (v2Code) {
    if (appCode !== v2Code) errors.push(`#${row.id} code: ${appCode} vs ${v2Code}`);
  } else if (appCode && /^\d/.test(appCode)) {
    errors.push(`#${row.id} should have empty code but has ${appCode}`);
  }
  if (v2Code && m.code && !/^\d{5,}$/.test(m.code)) {
    errors.push(`#${row.id} invalid code format: ${m.code}`);
  }
}

if (CTECH_MAJORS_DATA.length !== 34 || new Set(CTECH_MAJORS_DATA.map(m => m.id)).size !== 34) {
  errors.push('Expected 34 distinct CTECH major pages');
}
const facNums = CTECH_MAJORS_DATA.map((m) => Number(m.faculty.match(/^Khoa\s*(\d+)/)?.[1]));
if (facNums.some((n, i) => i > 0 && n < facNums[i - 1])) errors.push('Page order is not grouped by faculty');

const ids = new Set(ctech.map((m) => m.id));
if (ids.size !== 34) errors.push('Duplicate or missing slug ids');

console.log('=== CTECH V2 Verification ===');
console.log(stats);
if (errors.length) {
  console.error('FAILED:\n' + errors.join('\n'));
  process.exit(1);
}
console.log('OK — all checks passed');