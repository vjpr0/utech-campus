/**
 * One-off sync: merge ctech_34_nganh_app_data_v2.json into flipbookData.ts CTECH entries by num (= v2.id).
 * Preserves id, images, urls, overview, knowledge, highlights, etc.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, '../src/data');
const flipbookPath = path.join(dataDir, 'flipbookData.ts');
const v2 = JSON.parse(
  fs.readFileSync(path.join(dataDir, 'ctech_34_nganh_app_data_v2.json'), 'utf8'),
);

const FACULTY_V2_TO_PREFIX = {
  'Công nghệ thông tin': 'Khoa 1: Công nghệ thông tin',
  'Công nghệ ô tô': 'Khoa 2: Công nghệ ô tô',
  'Điện – Điện tử và Vi mạch bán dẫn': 'Khoa 3: Điện - điện tử và vi mạch bán dẫn',
  'Kinh tế, Du lịch và Truyền thông': 'Khoa 4: Kinh tế, du lịch và truyền thông',
  'Chăm sóc sức khỏe': 'Khoa 5: Chăm sóc sức khỏe',
  'Ngoại ngữ': 'Khoa 6: Ngoại ngữ',
  'Ngôn ngữ – Văn hóa Nhật Bản và Phát triển quốc tế':
    'Khoa 7: Ngôn ngữ - văn hóa nhật bản và phát triển quốc tế',
};

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function extractCtechBlock(text, num) {
  const marker = `"num": ${num},`;
  const idx = text.indexOf(marker);
  if (idx < 0) throw new Error(`Missing num ${num}`);
  const schoolIdx = text.indexOf('"school": "CTECH"', idx);
  if (schoolIdx < 0 || schoolIdx - idx > 400) throw new Error(`num ${num} is not CTECH`);
  const nextNum = text.indexOf('\n    "num": ', idx + marker.length);
  const end = nextNum > 0 ? nextNum : text.indexOf('\n  }\n];', idx);
  return { start: idx, end, block: text.slice(idx, end) };
}

function replaceField(block, field, value) {
  const re = new RegExp(`"${field}": "[^"]*"`, 'm');
  if (!re.test(block)) throw new Error(`Field ${field} not in block`);
  return block.replace(re, `"${field}": ${JSON.stringify(value)}`);
}

function setOrReplaceTrainingGroup(block, value) {
  if (block.includes('"trainingGroup":')) {
    return block.replace(/"trainingGroup": "[^"]*"/, `"trainingGroup": ${JSON.stringify(value)}`);
  }
  return block.replace(/"level": "[^"]*"/, (m) => `${m},\n    "trainingGroup": ${JSON.stringify(value)}`);
}

function setCode(block, code) {
  if (code && /^\d+$/.test(code)) {
    if (block.includes('"code":')) {
      return block.replace(/"code": "[^"]*"/, `"code": ${JSON.stringify(code)}`);
    }
    return block.replace(/"level": "[^"]*"/, (m) => `${m},\n    "code": ${JSON.stringify(code)}`);
  }
  return block.replace(/\n    "code": "[^"]*",/g, '\n');
}

function levelFor(row, oldBlock) {
  if (row.training_group === 'Cao đẳng') return 'Cao đẳng · 3 năm';
  const oldLevel = (oldBlock.match(/"level": "([^"]*)"/) || [])[1] || '';
  const tail = oldLevel.includes('·') ? oldLevel.split('·').slice(1).join('·').trim() : oldLevel;
  if (tail && !/^Cao đẳng/i.test(tail)) {
    return `Đào tạo theo yêu cầu · ${tail}`;
  }
  return 'Đào tạo theo yêu cầu';
}

let text = fs.readFileSync(flipbookPath, 'utf8');

for (const row of v2) {
  const faculty = FACULTY_V2_TO_PREFIX[row.faculty];
  if (!faculty) throw new Error(`Unknown faculty: ${row.faculty}`);
  const { start, end, block } = extractCtechBlock(text, row.id);
  let next = block;
  next = replaceField(next, 'name', row.name);
  next = replaceField(next, 'faculty', faculty);
  next = replaceField(next, 'level', levelFor(row, block));
  next = setOrReplaceTrainingGroup(next, row.training_group);
  next = setCode(next, (row.code || '').trim());
  text = text.slice(0, start) + next + text.slice(end);
}

fs.writeFileSync(flipbookPath, text);
console.log('Applied V2 to', v2.length, 'CTECH majors in flipbookData.ts');