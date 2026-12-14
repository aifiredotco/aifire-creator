#!/usr/bin/env node
// Kiểm bản cắt headtalk bằng máy TRƯỚC khi giao Creator xem.
//
//   node kiem-tra-headtalk.mjs "<thư mục dự án>" [--cutlist <file>] [--script <file>] [--tu-goc <transcript nguồn có mốc từng từ .json>]
//
// Mặc định đọc edit/cutlist.json và Script.txt. Cutlist cần danh sách "ranges", mỗi khối có start, end (giây trên file gốc), quote, flags.
// Có --tu-goc thì kiểm thêm: bản cắt có dùng take trước trong khi còn lần nói sau không, và từ nào dài bất thường.
// Mỗi lỗi in một dòng: PHẢI SỬA | ...   hoặc   NGHE LẠI | ... (máy không chắc, cần nghe hoặc kiểm đoạn đó).
// Mã thoát: 0 = không có lỗi phải sửa · 1 = có · 2 = thiếu hoặc sai file đầu vào.
// Không thay được việc nghe: phát âm sai, câu nối gượng thì máy không biết.

import fs from 'node:fs';
import path from 'node:path';

const HOT_DB = -60;       // mép cắt to hơn mức này là còn tiếng nói
const LONG_WORD = 0.8;    // giây trên file gốc; từ dài hơn thường là hai lần nói bị máy gộp làm một
const LATER_WITHIN = 240; // giây; lần nói lại thường nằm ngay sau
const STOP = new Set('a an the and or but so to of in on at it its is are was were be been i you we they my your our this that these those with for from as by if then than just also will would can could do does did have has had not no there here what how when now'.split(' '));

const args = process.argv.slice(2);
const opt = n => { const i = args.indexOf(n); return i < 0 ? null : args.splice(i, 2)[1]; };
const stop = msg => { console.error(msg); process.exit(2); };
const [cutArg, scriptArg, wordsArg] = ['--cutlist', '--script', '--tu-goc'].map(opt);
const dir = args[0];
if (!dir && !(cutArg && scriptArg)) stop('Cách dùng: node kiem-tra-headtalk.mjs "<thư mục dự án>" [--cutlist <file>] [--script <file>] [--tu-goc <file>]');
const read = f => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8').replace(/^\ufeff/, '').normalize('NFC').replace(/[‘’]/g, "'").replace(/\r\n?/g, '\n') : stop(`Thiếu file ${f}`));
const json = f => { const s = read(f); try { return JSON.parse(s); } catch (e) { return stop(`${f} không phải JSON hợp lệ: ${e.message}`); } };

const cut = json(cutArg || path.join(dir, 'edit', 'cutlist.json'));
const scriptText = read(scriptArg || path.join(dir, 'Script.txt'));
const speed = +cut.speed || 1;
const ranges = (Array.isArray(cut.ranges) ? cut.ranges : []).filter(r => Number.isFinite(r?.start) && Number.isFinite(r?.end));
if (!ranges.length) stop('Cutlist không có khối nào trong "ranges" với start và end.');

const must = [], listen = [];
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const tok = s => (String(s ?? '').toLowerCase().match(/[\p{L}\p{N}]+(?:'[\p{L}]+)?/gu) || []);
let t = 0;
for (const r of ranges) { r.out = t; t += (r.end - r.start) / speed + (+r.pause_after_s || 0); }
// Creator nghe trên bản clean, agent sửa trên file gốc: luôn in cả hai mốc.
const at = (r, src = r.start) => `clean ${mmss(r.out + (src - r.start) / speed)} (gốc ${mmss(src)})`;

// ---------- 1. Nói lặp còn sót ----------

const kept = ranges.flatMap(r => tok(r.quote).map((w, i, a) => ({ w, r, src: r.start + (r.end - r.start) * i / a.length })));
const same = (i, j, n, sub = 0) => { for (let k = 0; k < n; k++) if (kept[i + k].w !== kept[j + k].w && --sub < 0) return false; return true; };
const text = (i, n) => kept.slice(i, i + n).map(x => x.w).join(' ');
for (let i = 0; i < kept.length; i++) {
  let hit = null;
  for (let n = 14; n >= 1 && !hit; n--) for (const gap of n >= 4 ? [0, 1] : [0]) {
    const j = i + n + gap;
    // Cho lệch một từ ở giữa ("would also be" / "will also be"), không ở hai đầu, để khỏi bắt nhầm phép liệt kê.
    if (j + n > kept.length || !same(i, j, n, n >= 5 && kept[i].w === kept[j].w && kept[i + n - 1].w === kept[j + n - 1].w ? 1 : 0)) continue;
    if (n === 1 && /^(very|really|that|had|no|\d+)$/.test(kept[i].w)) continue;
    hit = { n, next: j, list: n >= 3 ? must : listen }; break;
  }
  // Câu bỏ dở rồi nói lại từ đầu: hai lần mở giống nhau, giữa chừng có vài từ khác.
  for (let j = i + 6; !hit && j <= i + 30 && j + 6 <= kept.length; j++) if (same(i, j, 6)) {
    let n = 6; while (i + n < j && j + n < kept.length && kept[i + n].w === kept[j + n].w) n++;
    hit = { n, next: j, list: listen };
  }
  if (!hit) continue;
  hit.list.push(`${at(kept[i].r, kept[i].src)} | nói lặp: giữ lần sau, bỏ lần trước | "${text(i, hit.next - i + hit.n)}"`);
  i = hit.next - 1;
}

// ---------- 2. Thiếu phần hoặc câu so với script ----------

const sections = [];
for (const line of scriptText.split('\n')) {
  const m = line.trim().match(/^(?:\[(\d+[a-z]*)\]|(\d{1,2})\.(?=\s+\p{Lu}{2}))\s*(.*)$/iu);
  if (m && (m[1] || m[3] === m[3].toUpperCase())) sections.push({ code: `[${m[1] || m[2]}]`, title: m[3], text: '' });
  else if (sections.length) sections.at(-1).text += line + ' ';
}
const stem = w => w.replace(/'\w+$/, '').replace(/(?<=\w{3})s$/, '');
const keptStems = kept.map(x => stem(x.w));
function covered(words) { // phần ý chính của câu có mặt gần nhau trong bản cắt
  const key = [...new Set(words.filter(w => !STOP.has(w)).map(stem))];
  if (key.length < 3) return null;
  const size = words.length * 2 + 4;
  let best = 0;
  for (let i = 0; i < keptStems.length; i += 3) {
    const near = new Set(keptStems.slice(i, i + size));
    best = Math.max(best, key.filter(k => near.has(k)).length / key.length);
  }
  return best;
}
if (!sections.length) listen.push('Script.txt | không thấy mã đoạn "[01] TÊN ĐOẠN" nên chưa kiểm được có thiếu phần nào không');
for (const s of sections) s.sent = s.text.split(/(?<=[.!?…]["”']?)\s+/).map(c => ({ c: c.trim(), score: covered(tok(c)) })).filter(x => x.score !== null);
const all = sections.flatMap(s => s.sent), lost = all.filter(x => x.score < 0.5);
if (all.length >= 3 && lost.length / all.length > 0.35)
  must.push(`Script.txt | ${lost.length}/${all.length} câu không thấy trong bản cắt. Có thể file này không phải bản đã đọc khi quay: hỏi Creator lấy đúng bản, rồi chạy lại. Nếu đúng bản thì bản cắt đang mất rất nhiều đoạn`);
else for (const s of sections) {
  const miss = s.sent.filter(x => x.score < 0.5);
  if (miss.length && miss.length / s.sent.length >= 0.7) must.push(`${s.code} ${s.title} | mất gần hết phần này (${miss.length}/${s.sent.length} câu). Tìm lại trong file gốc; chỉ bỏ khi Creator đồng ý | "${miss[0].c}"`);
  else for (const x of miss) listen.push(`${s.code} ${s.title} | không thấy câu này trong bản cắt: tìm lại trong file gốc, không có thì ghi là Creator không nói | "${x.c}"`);
}

// ---------- 3. Mép cắt ----------

if (!ranges.some(r => r.flags)) console.log('Chưa kiểm mép cắt: cutlist không có "flags" ghi độ to ở mép (ví dụ [] hoặc "tight-end(-34.4 dB)").');
for (const r of ranges) {
  for (const f of [].concat(r.flags || [])) {
    const m = String(f).match(/^tight-(start|end)\((-?[\d.]+) dB\)/);
    if (m && +m[2] > HOT_DB) must.push(`${at(r, m[1] === 'start' ? r.start : r.end)} | mép ${m[1] === 'start' ? 'đầu' : 'cuối'} còn tiếng (${m[2]} dB), dễ cụt chữ: dời vào khoảng lặng | "${String(r.quote).slice(0, 80)}"`);
  }
  if (!tok(r.quote).length) listen.push(`${at(r)} | khối ${(r.end - r.start).toFixed(1)} giây không có lời: tiếng thừa hay hơi thở?`);
}

// ---------- 4. Chọn take (cần transcript nguồn) ----------

if (wordsArg) {
  const words = [];
  (function walk(x) {
    if (Array.isArray(x)) return x.forEach(walk);
    if (!x || typeof x !== 'object') return;
    const w = x.word ?? x.text;
    if (typeof w === 'string' && /^\S+$/.test(w.trim()) && Number.isFinite(x.start) && Number.isFinite(x.end) && !x.words) { for (const p of tok(w)) words.push({ w: p, start: x.start, end: x.end }); return; }
    Object.values(x).forEach(walk);
  })(json(wordsArg));
  if (!words.length) stop(`${wordsArg} không có mốc thời gian từng từ (cần word/text, start, end).`);
  words.sort((a, b) => a.start - b.start);
  const inCut = w => ranges.find(r => (w.start + w.end) / 2 >= r.start && (w.start + w.end) / 2 <= r.end);

  for (const w of words) if (w.end - w.start > LONG_WORD && inCut(w))
    listen.push(`${at(inCut(w), w.start)} | từ "${w.w}" dài ${(w.end - w.start).toFixed(1)} giây: có thể máy gộp hai lần nói làm một. Nhận giọng lại riêng đoạn này`);

  const dropped = words.filter(w => !inCut(w));
  const lcs = (a, b) => { // số từ khớp đúng thứ tự
    let prev = new Array(b.length + 1).fill(0);
    for (const x of a) { const cur = [0]; for (let j = 0; j < b.length; j++) cur.push(x === b[j] ? prev[j] + 1 : Math.max(prev[j + 1], cur[j])); prev = cur; }
    return prev.at(-1);
  };
  for (const r of ranges) {
    const reason = String(r.note || '').match(/GIỮ TAKE TRƯỚC:\s*(.+)/i)?.[1];
    const later = dropped.filter(w => w.start > r.end && w.start < r.end + LATER_WITHIN);
    for (const c of String(r.quote || '').split(/(?<=[.!?…])\s+/)) {
      const a = tok(c);
      if (a.length < 5) continue;
      let best = null;
      for (let i = 0; i + 4 < later.length; i++) {
        if (!a.slice(0, 3).includes(later[i].w)) continue;
        const b = later.slice(i, i + a.length + 2).map(x => x.w), score = lcs(a, b) / a.length;
        if (!best || score >= best.score) best = { score, at: later[i].start, b }; // bằng điểm thì lấy lần cuối
      }
      if (!best || best.score < 0.45) continue;
      const full = best.score >= 0.8;
      (full && !reason ? must : listen).push(`${at(r)} | có lần nói sau ở gốc ${mmss(best.at)}${full ? '' : ' (có vẻ bỏ dở)'}: ${reason ? `đang giữ take trước vì ${reason}` : 'giữ lần cuối nói trọn và đúng; muốn giữ lần trước thì ghi "GIỮ TAKE TRƯỚC: <lý do>" vào note'} | "${best.b.join(' ')}"`);
    }
  }
} else console.log('Chưa kiểm việc chọn take: thêm --tu-goc <transcript nguồn có mốc từng từ>.');

for (const x of must) console.log('PHẢI SỬA | ' + x);
for (const x of listen) console.log('NGHE LẠI | ' + x);
console.log(`\n${must.length ? 'CHƯA ĐẠT' : 'ĐẠT PHẦN MÁY KIỂM'}: ${must.length} lỗi phải sửa, ${listen.length} chỗ cần nghe lại. Bản clean dài ${mmss(t)}, ${ranges.length} khối.`);
process.exitCode = must.length ? 1 : 0;
