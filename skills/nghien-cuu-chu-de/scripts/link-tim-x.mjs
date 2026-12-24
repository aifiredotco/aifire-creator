#!/usr/bin/env node
// Link tìm kiếm trên X cho một chủ đề: bài nhiều người quan tâm và bài mới nhất, đã bỏ tài khoản chính thức của tool.
// Không mở X, không dùng mạng.
//
//   node link-tim-x.mjs --tool "Sonnet 5.6" [--tool "Opus 5.6"] [--bo claudeai --bo AnthropicAI] [--viec "spreadsheet"] [--days 14]

const args = process.argv.slice(2);
const lay = ten => args.flatMap((a, i) => (a === ten && args[i + 1] && !args[i + 1].startsWith('--') ? [args[i + 1].trim()] : [])).filter(Boolean);
const tool = lay('--tool'), viec = lay('--viec'), bo = lay('--bo').map(x => x.replace(/^@/, ''));
const days = Number(lay('--days')[0] ?? 14);
if (!tool.length || !(days >= 1 && days <= 365) || bo.some(x => !/^\w{1,15}$/.test(x))) {
  console.error('Cách dùng: node link-tim-x.mjs --tool "<tên tool>" [--tool ...] [--bo <tài khoản chính thức>] [--viec "<việc>"] [--days 14]');
  process.exit(2);
}
const nhom = xs => { const q = xs.map(x => `"${x.replace(/"/g, '')}"`); return q.length > 1 ? `(${q.join(' OR ')})` : q[0]; };
const tu = d => new Date(Date.now() - d * 86_400_000).toISOString().slice(0, 10);
const chung = [...bo.map(x => `-from:${x}`), '-filter:replies', 'lang:en'].join(' ');
const LAM = '("I built" OR "I made" OR "I used" OR "my workflow" OR "here\'s how")';
const link = (q, f) => `https://x.com/search?q=${encodeURIComponent(q)}&src=typed_query&f=${f}`;
const ra = [
  ['HOT, người dùng kể việc đã làm', `${nhom(tool)} ${LAM} min_faves:20 ${chung} since:${tu(days)}`, 'top'],
  ['MỚI NHẤT, 2 ngày qua', `${nhom(tool)} (built OR made OR used OR workflow OR prompt) min_faves:10 ${chung} since:${tu(2)}`, 'live'],
  ...(viec.length ? [['HOT, theo việc của người xem', `${nhom(tool)} ${nhom(viec)} min_faves:10 ${chung} since:${tu(days)}`, 'top']] : []),
];
for (const [ten, q, f] of ra) console.log(`${ten}\n${link(q, f)}\n`);
