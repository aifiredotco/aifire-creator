#!/usr/bin/env node
// Kiểm script bằng máy trước khi đưa agent soát và Creator đọc.
//
//   node kiem-tra-script.mjs "<thư mục dự án>"
//
// Đọc Script.txt, Editing_Notes.md, ket-qua-demo.md, huong-noi-dung.md (hoặc giao-an.md) trong thư mục dự án.
// Mỗi lỗi in một dòng: PHẢI SỬA | [mã đoạn] | <lỗi> | "<trích>"   hoặc   NÊN SỬA | ...
// Mã thoát: 0 = không còn lỗi phải sửa · 1 = còn lỗi phải sửa · 2 = thiếu file đầu vào.
// Danh sách cụm từ: ../references/cum-tu-tranh.txt

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const WORDS_PER_MIN = 169; // headtalk đã tăng 1.2×
const MAX_DRIFT = 0.2, MAX_OVER = 0.1, MAX_QUESTIONS = 3;
const CODE = /^\[\d+[a-z]*\]/i;
// "Demo 1", "Demo 1 và 2", "Demo 1, 2" → các số demo. "Demo 1, 0:20–0:45" hay "Demo 1, 10 giây" chỉ là demo 1.
const demoNums = s => [...s.matchAll(/\bDemo\s+(\d+(?:\s*(?:,|và|&|\+)\s*\d+(?=\s*(?:$|[,;(&+]|và\s|—)))*)/gi)].flatMap(m => m[1].match(/\d+/g).map(Number));

const dir = process.argv[2];
const stop = msg => { console.error(msg); process.exit(2); };
if (!dir) stop('Cách dùng: node kiem-tra-script.mjs "<thư mục dự án>"');
// Word và macOS hay đổi sang nháy cong, BOM, dấu tiếng Việt tách rời: đưa về một dạng trước khi so.
const read = f => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8').replace(/^\ufeff/, '').normalize('NFC').replace(/[‘’]/g, "'").replace(/\r\n?/g, '\n') : null);
const script = read(path.join(dir, 'Script.txt')), notes = read(path.join(dir, 'Editing_Notes.md'));
if (script === null) stop(`Thiếu Script.txt trong ${dir}`);
if (notes === null) stop(`Thiếu Editing_Notes.md trong ${dir}`);

const must = [], should = [];
const add = (list, code, msg, quote = '') => list.push(`${code} | ${msg}${quote ? ` | "${quote}"` : ''}`);

// ---------- Lời thoại ----------

const header = [], sections = [];
for (const line of script.split('\n')) {
  const m = line.trim().match(CODE);
  if (m) sections.push({ code: m[0], title: line.trim().slice(m[0].length).trim(), text: '' });
  else if (sections.length) sections.at(-1).text += line + ' ';
  else header.push(line);
}
if (!sections.length) add(must, 'Script.txt', 'không có đoạn nào theo dạng "[01] TÊN ĐOẠN"');
for (const s of sections) {
  s.text = s.text.replace(/\s+/g, ' ').trim();
  s.sentences = s.text.split(/(?<=[.!?…]["”']?)\s+/).filter(Boolean);
  if (s.text) continue;
  if (/\p{Ll}.*[.!?…]/u.test(s.title)) add(must, s.code, 'lời thoại phải nằm ở dòng dưới mã đoạn, không cùng dòng với mã', s.title);
  else add(should, s.code, 'đoạn không có lời thoại nào. Đúng ý thì bỏ qua nhắc này');
}

for (const s of sections) for (const c of s.sentences) {
  for (const m of c.matchAll(/\[[^\]]+\]/g)) add(must, s.code, `còn dấu ${m[0]} trong lời thoại: thay bằng kết quả thật hoặc bỏ câu`, c);
  if (c.includes('—')) add(should, s.code, 'có em dash: tách câu hoặc dùng dấu phẩy', c);
}

const listFile = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'references', 'cum-tu-tranh.txt');
const phrase = p => p.trim().replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '\\p{L}*').replace(/\s+/g, '\\s+');
for (const [i, raw] of read(listFile).split('\n').entries()) {
  const line = raw.replace(/(^|\s)#.*$/, '').trim();
  if (!line) continue;
  const m = line.match(/^(?:[-*•]\s*)?(cấm|nhắc)\s*(?:>\s*(\d+))?\s*:\s*(.+)$/i);
  if (m) m[3] = m[3].split('|').map(p => p.trim()).filter(p => /[\p{L}\p{N}]/u.test(p)).join(' | ');
  if (!m?.[3]) { add(should, 'cum-tu-tranh.txt', `dòng ${i + 1} không hiểu, cần dạng "cấm: <cụm>" hoặc "nhắc: <cụm>"`, line); continue; }
  const re = new RegExp(`(?<![\\p{L}\\p{N}])(?:${m[3].split('|').map(phrase).join('|')})(?![\\p{L}\\p{N}])`, 'giu');
  const hits = sections.flatMap(s => s.sentences.flatMap(c => [...c.matchAll(re)].map(() => ({ code: s.code, c }))));
  if (m[2]) { if (hits.length > +m[2]) add(should, hits[0].code, `dùng "${m[3].trim()}" ${hits.length} lần (nên tối đa ${m[2]})`, hits[0].c); }
  else for (const h of hits) add(m[1].toLowerCase() === 'cấm' ? must : should, h.code, `cụm nên tránh "${m[3].trim()}"`, h.c);
}

const all = sections.flatMap(s => s.sentences.map(c => ({ code: s.code, c, first: (c.match(/[\p{L}\p{N}']+/u) || [''])[0].toLowerCase() })));
let run = 1;
for (let i = 1; i < all.length; i++) {
  run = all[i].first && all[i].first === all[i - 1].first ? run + 1 : 1;
  if (run === 3) add(should, all[i].code, `3 câu liền nhau mở bằng "${all[i].first}"`, all[i].c);
}
// Dán trùng một đoạn (hay gặp nhất là CTA) làm người cắt headtalk tưởng là nói lặp và bỏ mất cả phần.
const firstAt = {}, dup = {};
for (const x of all) {
  const key = x.c.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  if (key.split(' ').length < 8) continue;
  if (key in firstAt) (dup[`${x.code} ${firstAt[key]}`] ??= []).push(x);
  else firstAt[key] = x.code;
}
for (const [k, list] of Object.entries(dup)) add(must, list[0].code, `${list.length} câu trùng nguyên văn với đoạn ${k.split(' ')[1]}: có phải dán nhầm không? Giữ một chỗ, viết đúng nội dung cho chỗ kia`, list[0].c);
const questions = all.filter(x => /\?["”']?$/.test(x.c));
if (questions.length > MAX_QUESTIONS) add(should, 'Cả script', `${questions.length} câu hỏi (nên tối đa ${MAX_QUESTIONS}): ${[...new Set(questions.map(x => x.code))].join(', ')}`);

// ---------- Thời lượng ----------

const head = header.join('\n');
const secs = m => (m ? +m[1] * 60 + +m[2] : null);
const mmss = s => `${Math.floor(Math.round(s) / 60)}:${String(Math.round(s) % 60).padStart(2, '0')}`;
const isShort = /^Định dạng:.*(short|9:16)/im.test(head);
const target = secs(head.match(/^Thời lượng mục tiêu:\s*(\d+):(\d{2})/im)) ?? (isShort ? 60 : 600);
const demoSec = secs(head.match(/^Thời lượng ước tính:.*demo\D*?(\d+):(\d{2})/im)) ?? 0;
for (const s of sections) s.words = s.text.split(' ').filter(w => /[\p{L}\p{N}]/u.test(w)).length;
const words = sections.reduce((n, s) => n + s.words, 0);
const est = words / WORDS_PER_MIN * 60 + demoSec;
// Dài thì phải cắt trước khi quay: mỗi phút thừa còn tốn thêm giờ quay và giờ dựng.
if (words && est > target * (1 + MAX_OVER))
  add(should, 'Cả script', `dài hơn mục tiêu ${mmss(est - target)} (thời lượng ước tính ${mmss(est)}: ${words} từ + demo ${mmss(demoSec)}; mục tiêu ${mmss(target)}). Cắt trước khi quay. Đoạn nhiều lời nhất: ${[...sections].sort((a, b) => b.words - a.words).slice(0, 3).map(s => `${s.code} ${mmss(s.words / WORDS_PER_MIN * 60)}`).join(', ')}`);
else if (words && (target - est) / target > MAX_DRIFT)
  add(should, 'Cả script', `thời lượng ước tính ${mmss(est)} (${words} từ + demo ${mmss(demoSec)}), lệch quá ${MAX_DRIFT * 100}% so với mục tiêu ${mmss(target)}`);

// ---------- Demo ----------

// Bảng edit plan 8 cột, cùng cách đọc với kiem-tra-du-an.mjs.
const rows = notes.split('\n').map(l => l.split('|').map(x => x.trim())).filter(c => c.length >= 9 && CODE.test(c[1])); // 9: dòng thiếu dấu | cuối
if (!rows.length) add(must, 'Editing_Notes.md', 'không có dòng edit plan nào theo đúng format "| [01] | ..."');
const uses = rows.flatMap(c => demoNums(c[6]).map(n => ({ code: c[1], n })));
for (const c of rows) if (/SCREEN|BEFORE-AFTER/i.test(c[4]) && !/\bDemo\s+\d+/i.test(c[6]))
  add(should, c[1], `đoạn ${c[4]} chưa ghi "Demo <số>" ở cột Asset. Không phải demo thì bỏ qua nhắc này`);

const results = read(path.join(dir, 'ket-qua-demo.md'));
// Bài khóa học dùng giao-an.md thay huong-noi-dung.md. Phải là một dòng riêng "Không cần demo: ...", không phải "Không cần demo dự phòng".
const noDemo = ['huong-noi-dung.md', 'giao-an.md'].some(f => /^[\s>*_`#-]*(?:\d+[.)]\s*)?(?:Demo:\s*)?[*_`]*Không cần demo[*_`]*[ \t]*(?:[:,.;(–—-]|$)/im.test(read(path.join(dir, f)) || ''));
const R = 'ket-qua-demo.md';
if (results === null) { if (!noDemo) add(must, R, 'chưa có file kết quả demo. Chạy skill thu-demo trước khi viết script'); }
else {
  const demos = {};
  for (const block of results.split(/^(?=#{2,3}\s+Demo\s+\d+)/im)) {
    const n = block.match(/^#{2,3}\s+Demo\s+(\d+)/i)?.[1];
    const field = name => (block.match(new RegExp(`^[\\s*-]*${name}:[ \\t*]*(.*)$`, 'im'))?.[1] || '').replace(/[*_`]/g, '').trim();
    if (n) demos[+n] = { result: field('Kết quả'), use: field('Dùng vào video') };
  }
  const dropped = d => /^(bỏ|không dùng)(?!\p{L})/iu.test(d.use);
  if (!Object.keys(demos).length && !noDemo) add(must, R, 'không có mục "## Demo <số>" nào');
  // Xét mọi demo, kể cả khi edit plan quên ghi số: script viết khi demo chưa có kết quả là lỗi chính cần chặn.
  for (const [n, d] of Object.entries(demos)) {
    if (dropped(d)) continue;
    if (d.result.includes('|') || !/^(ĐẠT MỘT PHẦN|KHÔNG ĐẠT|ĐẠT)(?!\p{L})/iu.test(d.result)) add(must, R, `Demo ${n} chưa điền kết quả (cần một trong: ĐẠT, ĐẠT MỘT PHẦN, KHÔNG ĐẠT)`);
    else if (!d.use || d.use.startsWith('<')) add(must, R, `Demo ${n} chưa điền "Dùng vào video"`);
  }
  for (const { code, n } of uses) {
    if (!demos[n]) add(must, code, `dùng Demo ${n} nhưng ket-qua-demo.md không có Demo ${n}`);
    else if (dropped(demos[n])) add(must, code, `Demo ${n} đã ghi là bỏ, không được dùng trong video`, demos[n].use);
  }
  if (rows.length && !uses.length && Object.values(demos).some(d => !dropped(d))) add(should, 'Editing_Notes.md', 'không đoạn nào ghi "Demo <số>" ở cột Asset, nên chưa kiểm được đoạn nào dựa vào demo nào');
}

for (const x of must) console.log('PHẢI SỬA | ' + x);
for (const x of should) console.log('NÊN SỬA | ' + x);
console.log(`\n${must.length ? 'CHƯA ĐẠT' : 'ĐẠT'}: ${must.length} lỗi phải sửa, ${should.length} chỗ nên xem lại. Ước tính ${mmss(est)} / mục tiêu ${mmss(target)}.`);
process.exitCode = must.length ? 1 : 0;
