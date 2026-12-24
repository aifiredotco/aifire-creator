#!/usr/bin/env node
// Tạo cấu trúc thư mục dự án video, hoặc kiểm tra đầu vào trước khi edit.
//
//   node kiem-tra-du-an.mjs --init "<thư mục dự án>"     tạo thư mục còn thiếu (không ghi đè gì)
//   node kiem-tra-du-an.mjs "<thư mục dự án>"            kiểm tra, ghi edit/kiem-tra-dau-vao.md
//
// Cần ffprobe (đi kèm FFmpeg) để đọc thông số video; không có thì chỉ kiểm tra file.

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const args = process.argv.slice(2);
const init = args.includes('--init');
const dir = args.filter(a => a !== '--init')[0];
if (!dir) { console.error('Cách dùng: node kiem-tra-du-an.mjs [--init] "<thư mục dự án>"'); process.exit(1); }
const P = (...p) => path.join(dir, ...p);
const SUBDIRS = ['Demo', 'Assets', 'Reference', 'edit'];

if (init) {
  fs.mkdirSync(dir, { recursive: true });
  for (const d of SUBDIRS) fs.mkdirSync(P(d), { recursive: true });
  console.log(`Đã có đủ thư mục: ${SUBDIRS.join(', ')} trong ${path.resolve(dir)}`);
  process.exit(0);
}

if (!fs.existsSync(dir)) { console.error(`Không thấy thư mục: ${dir}`); process.exit(1); }
const VIDEO = /\.(mp4|mov|mkv|m4v|webm|avi)$/i;
const AUDIO = /\.(wav|mp3|m4a|aac|flac)$/i;
const IMAGE = /\.(png|jpe?g|webp|gif|svg)$/i;
const walk = d => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]) : [];

// Mã đoạn: [01], hoặc có chữ khi một đoạn chia nhiều cảnh: [01c].
const CODE = /^\[\d+[a-z]*\]/i;
// "Demo 1", "Demo 1 và 2", "Demo 1, 2" → các số demo. "Demo 1, 0:20–0:45" hay "Demo 1, 10 giây" chỉ là demo 1.
const demoNums = s => [...s.matchAll(/\bDemo\s+(\d+(?:\s*(?:,|và|&|\+)\s*\d+(?=\s*(?:$|[,;(&+]|và\s|—)))*)/gi)].flatMap(m => m[1].match(/\d+/g).map(Number));
// Dấu tiếng Việt có thể ở dạng tách rời tùy máy soạn: đưa về một dạng trước khi so.
const read = f => fs.readFileSync(P(f), 'utf8').replace(/^\ufeff/, '').normalize('NFC');
const ok = [], warn = [], miss = [];
// block = cảnh báo khiến dự án CHƯA SẴN SÀNG; warn.push = chỉ nhắc.
let blocked = false;
const block = m => { warn.push(m); blocked = true; };

// 1. Script
let format = null, estSec = null, words = 0;
if (fs.existsSync(P('Script.txt'))) {
  const s = read('Script.txt');
  if (/TRẠNG THÁI:\s*ĐÃ DUYỆT/i.test(s)) ok.push('Script.txt đã duyệt');
  else block('Script.txt chưa ở trạng thái "ĐÃ DUYỆT". Creator cần chốt script trước khi edit.');
  if (/9:16|short/i.test((s.match(/Định dạng:.*$/m) || [''])[0])) format = '9:16';
  else if (/16:9/.test(s)) format = '16:9';
  const m = s.match(/Thời lượng ước tính:\s*(\d+):(\d{2})/);
  if (m) estSec = +m[1] * 60 + +m[2];
  const spoken = s.split(/\r?\n/).filter(l => l.trim() && !/^(TRẠNG THÁI|Chủ đề|Tiêu đề|Định dạng|Thời lượng|Ghi chú)/.test(l) && !CODE.test(l));
  words = spoken.join(' ').split(/\s+/).filter(Boolean).length;
  const untested = (s.match(/\[(CHƯA TEST|PENDING|CHỜ DEMO)[^\]]*\]/gi) || []).length;
  if (untested) block(`Script còn ${untested} chỗ [CHƯA TEST], [CHỜ DEMO…] hoặc [PENDING…]. Phải bổ sung kết quả thật hoặc bỏ câu đó.`);
} else miss.push('Script.txt');

// 2. Edit plan
const pending = [], usedDemos = new Set();
// Agent tự dựng các loại này khi edit, nên "Cần làm" không phải đầu vào còn thiếu.
const AGENT_MADE = /^(MOTION|TYPO|UI-REBUILD)$/i;
if (fs.existsSync(P('Editing_Notes.md'))) {
  // Chỉ lấy bảng edit plan (8 cột); bỏ qua bảng time budget cũng bắt đầu bằng [01].
  const rows = read('Editing_Notes.md').split(/\r?\n/).filter(l => /^\|\s*\[\d+[a-z]*\]/i.test(l) && l.split('|').length >= 9); // 9: dòng thiếu dấu | cuối
  for (const r of rows) {
    const c = r.split('|').map(x => x.trim());
    const status = c[8] || '';
    if (/^Có sẵn$/i.test(status)) {
      for (const n of demoNums(c[6])) usedDemos.add(n);
      continue;
    }
    const agentMakes = AGENT_MADE.test(c[4]) && /^Cần làm$/i.test(status);
    pending.push(`${c[1]} ${c[4]} — ${c[6]} — trạng thái: ${status || '(trống)'}${agentMakes ? ' (agent dựng khi edit, không chặn)' : ''}`);
    if (!agentMakes) blocked = true;
  }
  if (rows.length) ok.push(`Editing_Notes.md có ${rows.length} đoạn`);
  else block('Editing_Notes.md không có dòng edit plan nào theo đúng format "| [01] | ...".');
} else miss.push('Editing_Notes.md');

// Footage quay lúc thử demo: file ghi trong ket-qua-demo.md phải có thật. Dự án v0.8 không có file này thì bỏ qua.
if (usedDemos.size && fs.existsSync(P('ket-qua-demo.md'))) {
  const blocks = read('ket-qua-demo.md').split(/^(?=#{2,3}\s+Demo\s+\d+)/im);
  const exists = x => [/^([a-z]:)?\//i.test(x) ? x : P(x), P('Demo', x)].some(f => fs.existsSync(f) && (!fs.statSync(f).isDirectory() || walk(f).length));
  const glob = x => { const [head] = x.split('*'), full = P(head + 'x'); return walk(path.dirname(full)).some(f => path.basename(f).startsWith(path.basename(full).slice(0, -1))); };
  // Dòng File viết tay hay kèm ghi chú: "(lần 1, 2)", "— ảnh cuối", "a.png tới b.png". Thử từ nguyên văn tới bản bỏ ghi chú.
  const has = f => [f, f.replace(/\s*\([^)]*\)/g, ''), f.split(/\s+[—–-]\s+|:\s/)[0], f.split(/\s/)[0]]
    .map(x => x.trim().replace(/\.$/, '')).filter(Boolean).some(x => (x.includes('*') ? glob(x) : exists(x)));
  const filesOf = b => {
    const lines = b.split(/\r?\n/), i = lines.findIndex(l => /^[\s*-]*File:/i.test(l));
    if (i < 0) return [];
    const items = [lines[i].replace(/^[\s*-]*File:[\s*]*/i, '')];
    for (const l of lines.slice(i + 1)) {
      if (!l.trim()) continue;
      if (!/^\s*[-*•]\s+/.test(l) || /^[\s*-]*[\p{L} ]+:/u.test(l)) break;
      items.push(l.replace(/^\s*[-*•]\s+/, ''));
    }
    return items.flatMap(x => x.replace(/\[[^\]]*\]\(([^)]+)\)/g, '$1').split(/[,;](?![^(]*\))/))
      .map(x => x.replace(/\*\*|[`"“”]/g, '').replace(/\\/g, '/').trim())
      .flatMap(x => (!exists(x) && /\.\w{2,4}\s+và\s+\S.*\.\w{2,4}/.test(x) ? x.split(/\s+và\s+/) : [x])).filter(x => /[\p{L}\p{N}]/u.test(x));
  };
  for (const n of usedDemos) {
    const files = filesOf(blocks.find(x => +x.match(/^#{2,3}\s+Demo\s+(\d+)/i)?.[1] === n) || '');
    if (!files.length) block(`Demo ${n} chưa ghi file nào trong ket-qua-demo.md, nhưng edit plan ghi "Có sẵn".`);
    const lost = files.filter(f => !has(f));
    if (lost.length) block(`Demo ${n} thiếu file: ${lost.join(', ')}. Chép file vào Demo/ hoặc sửa dòng "File" trong ket-qua-demo.md.`);
  }
}

// 3. Headtalk
const rootFiles = fs.readdirSync(dir).filter(f => fs.statSync(P(f)).isFile());
const headtalks = rootFiles.filter(f => /^headtalk/i.test(f) && VIDEO.test(f));
if (!headtalks.length) miss.push('Headtalk (đặt file tên bắt đầu bằng "Headtalk", ví dụ Headtalk.mp4, ở thư mục gốc dự án)');

// 4. Thông số video bằng ffprobe
const hasProbe = spawnSync('ffprobe', ['-version'], { encoding: 'utf8' }).status === 0;
const probe = f => {
  const r = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration:stream=codec_type,width,height,avg_frame_rate:stream_tags=rotate:stream_side_data=rotation', '-of', 'json', f], { encoding: 'utf8' });
  if (r.status !== 0) return null; // file hỏng: ffprobe vẫn in "{}" nên phải xem mã thoát
  try { return JSON.parse(r.stdout); } catch { return null; }
};
// Điện thoại quay dọc thường lưu khung ngang kèm metadata xoay 90°: trả về khung hình người xem thấy.
const frameSize = v => {
  const rot = Number(v.side_data_list?.find(d => d.rotation !== undefined)?.rotation ?? v.tags?.rotate ?? 0);
  return Math.abs(rot) % 180 === 90 ? [v.height, v.width] : [v.width, v.height];
};
const mmss = sec => { const s = Math.round(sec); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const headPaths = new Set(headtalks.map(f => P(f)));
const media = [...headPaths, ...walk(P('Demo')), ...walk(P('Assets'))].filter(f => VIDEO.test(f));
const table = [];
let headSec = 0, headUnread = false;
if (!hasProbe) block('Không tìm thấy ffprobe: chưa kiểm được thông số video. Cài FFmpeg rồi chạy lại.');
else for (const f of media) {
  const j = probe(f);
  const isHead = headPaths.has(f);
  if (!j) { block(`Không đọc được: ${path.relative(dir, f)}. File có thể bị hỏng hoặc chép chưa xong.`); headUnread ||= isHead; continue; }
  const v = (j.streams || []).find(s => s.codec_type === 'video');
  const a = (j.streams || []).find(s => s.codec_type === 'audio');
  const dur = +(j.format?.duration || 0);
  const [n, d] = (v?.avg_frame_rate || '0/1').split('/').map(Number);
  const fps = d ? n / d : 0;
  const rel = path.relative(dir, f);
  const [w, h] = v ? frameSize(v) : [];
  table.push(`| ${rel} | ${mmss(dur)} | ${v ? `${w}x${h}` : '—'} | ${fps ? fps.toFixed(2) : '—'} | ${a ? 'có' : 'KHÔNG'} |`);
  if (isHead) headSec += dur;
  if (isHead && !a) block(`${rel}: không có âm thanh.`);
  if (v && Math.min(w, h) < 1080) warn.push(`${rel}: độ phân giải ${w}x${h}, thấp hơn 1080p.`);
  if (isHead && v && format) {
    const vertical = h > w;
    if (format === '16:9' && vertical) block(`${rel}: quay dọc nhưng script ghi định dạng 16:9.`);
    if (format === '9:16' && !vertical) ok.push(`${rel}: quay ngang, sẽ cắt khung sang 9:16 khi edit (kiểm tra mặt nằm giữa khung).`);
  }
  // Bộ công cụ edit giả định nguồn 30 fps cố định.
  if (isHead && fps && Math.abs(fps - 30) > 0.5) warn.push(`${rel}: ${fps.toFixed(2)} fps, quy trình edit cần 30 fps cố định. Quay lại ở 30 fps hoặc báo người edit chuyển đổi trước.`);
}
// Quy trình: 169 từ/phút sau khi headtalk tăng 1.2× → nói thật khi quay ≈ 141 từ/phút.
// So tổng các file (Headtalk-01, Headtalk-02…) với cả lời thoại; có file chưa đọc được thì chưa so.
const needSec = words / (169 / 1.2) * 60;
if (headSec && !headUnread && headSec < needSec * 0.8) block(`Headtalk dài tổng cộng ${mmss(headSec)}, ngắn hơn nhiều so với lời thoại (~${mmss(needSec)} khi quay ở tốc độ thường). Có thể quay thiếu đoạn.`);

// 5. Tổng hợp asset
const assets = walk(P('Assets')), demos = walk(P('Demo')), refs = walk(P('Reference'));
const count = (list, re) => list.filter(f => re.test(f)).length;
ok.push(`Demo: ${count(demos, VIDEO)} video, ${count(demos, IMAGE)} ảnh · Assets: ${count(assets, VIDEO)} video, ${count(assets, IMAGE)} ảnh, ${count(assets, AUDIO)} audio · Reference: ${refs.length} file`);

const ready = !miss.length && !blocked;
const report = [
  `# Kiểm tra đầu vào — ${path.basename(path.resolve(dir))}`,
  `Thời điểm: ${new Date().toLocaleString('vi-VN')}`,
  '',
  `**Kết luận: ${ready ? 'SẴN SÀNG để edit' : 'CHƯA SẴN SÀNG'}**`,
  '',
  miss.length ? '## Thiếu\n' + miss.map(x => `- ${x}`).join('\n') + '\n' : '',
  warn.length ? '## Cần xử lý\n' + warn.map(x => `- ${x}`).join('\n') + '\n' : '',
  pending.length ? '## Đoạn trong edit plan chưa "Có sẵn"\n' + pending.map(x => `- ${x}`).join('\n') + '\n' : '',
  '## Đã có\n' + ok.map(x => `- ${x}`).join('\n') + '\n',
  table.length ? '## Thông số video\n| File | Thời lượng | Khung hình | FPS | Âm thanh |\n|---|---|---|---|---|\n' + table.join('\n') + '\n' : '',
].filter(Boolean).join('\n');
fs.mkdirSync(P('edit'), { recursive: true });
fs.writeFileSync(P('edit', 'kiem-tra-dau-vao.md'), report);
console.log(report);
console.log(`\nĐã ghi: ${path.resolve(P('edit', 'kiem-tra-dau-vao.md'))}`);
