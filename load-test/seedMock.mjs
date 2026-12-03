import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { MOCK_TAG } from './config.mjs';
import { generateRegistration, generateContact } from './mockGenerator.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');

function escapeSql(value) {
  return String(value ?? '').replace(/'/g, "''");
}

function runPsql(sql) {
  const result = spawnSync(
    'docker',
    ['compose', 'exec', '-T', 'db', 'psql', '-U', 'ctech', '-d', 'ctech_campus', '-v', 'ON_ERROR_STOP=1', '-t', '-A'],
    {
      cwd: PROJECT_ROOT,
      input: sql,
      encoding: 'utf8',
      maxBuffer: 32 * 1024 * 1024,
    }
  );

  if (result.error) {
    throw new Error(`Không thể chạy docker psql: ${result.error.message}`);
  }
  if (result.status !== 0) {
    throw new Error(`psql thất bại (exit ${result.status}): ${result.stderr || result.stdout}`);
  }
  return (result.stdout || '').trim();
}

export function bumpAdmissionsRedisVersions() {
  const keys = ['ver:admissions:registrations', 'ver:admissions:contacts'];
  for (const key of keys) {
    const res = spawnSync(
      'docker',
      ['compose', 'exec', '-T', 'redis', 'redis-cli', 'INCR', key],
      { cwd: PROJECT_ROOT, encoding: 'utf8' }
    );
    if (res.status !== 0) {
      console.warn(`[Warning] Không thể INCR Redis key ${key}: ${res.stderr || res.stdout}`);
    }
  }
}

export function seedMockData(regCount = 2000, contactCount = Math.max(100, Math.floor(regCount / 4))) {
  const startedAt = Date.now();
  const statuses = ['NEW', 'CONTACTED', 'COMPLETED'];
  const CHUNK_SIZE = 500;

  let insertedRegs = 0;
  for (let offset = 0; offset < regCount; offset += CHUNK_SIZE) {
    const batchEnd = Math.min(offset + CHUNK_SIZE, regCount);
    const values = [];
    for (let i = offset; i < batchEnd; i += 1) {
      const row = generateRegistration(i + 1);
      const status = statuses[i % statuses.length];
      values.push(
        `('${escapeSql(row.full_name)}','${escapeSql(row.phone)}','${escapeSql(row.email)}','${escapeSql(row.major_interest)}','${escapeSql(row.graduation_year)}','${escapeSql(row.notes)}','${status}')`
      );
    }
    const sql = `INSERT INTO registrations (full_name, phone, email, major_interest, graduation_year, notes, status) VALUES\n${values.join(',\n')};`;
    runPsql(sql);
    insertedRegs += batchEnd - offset;
  }

  let insertedContacts = 0;
  for (let offset = 0; offset < contactCount; offset += CHUNK_SIZE) {
    const batchEnd = Math.min(offset + CHUNK_SIZE, contactCount);
    const values = [];
    for (let i = offset; i < batchEnd; i += 1) {
      const row = generateContact(i + 1);
      values.push(
        `('${escapeSql(row.full_name)}','${escapeSql(row.email)}','${escapeSql(row.phone)}','${escapeSql(row.subject)}','${escapeSql(row.message)}')`
      );
    }
    const sql = `INSERT INTO contacts (full_name, email, phone, subject, message) VALUES\n${values.join(',\n')};`;
    runPsql(sql);
    insertedContacts += batchEnd - offset;
  }

  bumpAdmissionsRedisVersions();

  return {
    insertedRegs,
    insertedContacts,
    elapsedMs: Date.now() - startedAt,
  };
}

export function cleanMockData() {
  const startedAt = Date.now();
  const tagEscaped = escapeSql(MOCK_TAG);
  const out = runPsql(`
    WITH del_reg AS (
      DELETE FROM registrations WHERE notes LIKE '%${tagEscaped}%' RETURNING id
    ),
    del_con AS (
      DELETE FROM contacts WHERE subject LIKE '%${tagEscaped}%' RETURNING id
    )
    SELECT (SELECT count(*) FROM del_reg) || '|' || (SELECT count(*) FROM del_con);
  `);
  const [deletedRegs = '0', deletedContacts = '0'] = out.split('|').map((s) => s.trim());

  bumpAdmissionsRedisVersions();

  return {
    deletedRegs: parseInt(deletedRegs, 10) || 0,
    deletedContacts: parseInt(deletedContacts, 10) || 0,
    elapsedMs: Date.now() - startedAt,
  };
}

export function countMockData() {
  const tagEscaped = escapeSql(MOCK_TAG);
  const out = runPsql(`
    SELECT
      (SELECT count(*) FROM registrations WHERE notes LIKE '%${tagEscaped}%') || '|' ||
      (SELECT count(*) FROM registrations) || '|' ||
      (SELECT count(*) FROM contacts WHERE subject LIKE '%${tagEscaped}%') || '|' ||
      (SELECT count(*) FROM contacts);
  `);
  const parts = out.split('|').map((v) => parseInt(v.trim(), 10) || 0);
  return {
    mockRegistrations: parts[0] || 0,
    totalRegistrations: parts[1] || 0,
    mockContacts: parts[2] || 0,
    totalContacts: parts[3] || 0,
  };
}

if (process.argv[1] === __filename) {
  const args = process.argv.slice(2);
  if (args.includes('--clean')) {
    const res = cleanMockData();
    console.log(
      `🧹 Đã dọn sạch dữ liệu mock: ${res.deletedRegs} registrations, ${res.deletedContacts} contacts (${res.elapsedMs}ms).`
    );
  } else if (args.includes('--count')) {
    const counts = countMockData();
    console.log(
      `📊 Mock DB Status: registrations=${counts.mockRegistrations}/${counts.totalRegistrations}, contacts=${counts.mockContacts}/${counts.totalContacts}`
    );
  } else {
    const seedIdx = args.indexOf('--seed');
    const regCount = seedIdx !== -1 && args[seedIdx + 1] ? Math.max(1, parseInt(args[seedIdx + 1], 10) || 2000) : 2000;
    const contactCount = Math.max(100, Math.floor(regCount / 4));
    const res = seedMockData(regCount, contactCount);
    console.log(
      `🌱 Đã bơm ${res.insertedRegs} registrations + ${res.insertedContacts} contacts mock (${MOCK_TAG}) trong ${res.elapsedMs}ms.`
    );
  }
}
