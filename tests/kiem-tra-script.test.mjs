import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chay, tmp } from './ho-tro.mjs';

const dong = (ma, visual, asset) => `| ${ma} | 0:00–0:10 | "x" | ${visual} | mô tả | ${asset} | Tự quay | Có sẵn |`;
const script = (loi, { muc = '[04] DEMO', dau = [] } = {}) =>
  ['TRẠNG THÁI: NHÁP', 'Chủ đề: X', 'Định dạng: video dài 16:9', ...dau, '', muc, loi, ''].join('\n');
const ketQua = (kq = 'ĐẠT', dung = 'đoạn [04]') => `# Kết quả demo\n\n## Demo 1 — Đổi màu\nKết quả: ${kq}\nSố lần thử: 1\nDùng vào video: ${dung}\n`;
// khoảng n từ, câu 11 từ, câu kề nhau không mở cùng một từ.
const tu = n => Array.from({ length: Math.round(n / 11) }, (_, i) => `${['We', 'They', 'Now'][i % 3]} open file ${i} and check the new colors with care.`).join(' ');

function kiem(t, { s = script(tu(1690)), plan = dong('[04]', 'SCREEN', 'Demo 1'), kq = ketQua(), huong = null, giaoAn = null } = {}) {
  const cwd = tmp(t), d = path.join(cwd, 'du-an');
  fs.mkdirSync(d);
  for (const [f, nd] of Object.entries({ 'Script.txt': s, 'Editing_Notes.md': plan, 'ket-qua-demo.md': kq, 'huong-noi-dung.md': huong, 'giao-an.md': giaoAn }))
    if (nd !== null) fs.writeFileSync(path.join(d, f), nd);
  const r = chay('viet-script/scripts/kiem-tra-script.mjs', [d], { cwd, giaLap: '' });
  const loc = dau => r.out.split('\n').filter(l => l.startsWith(dau));
  return { ...r, phai: loc('PHẢI SỬA |'), nen: loc('NÊN SỬA |') };
}
// Thêm câu vào một script đủ dài, để chỉ lỗi đang thử hiện ra.
const them = cau => script(`${tu(1690)}\n${cau}`);
const khongLoi = r => { assert.equal(r.code, 0, r.all); assert.deepEqual([r.phai, r.nen], [[], []]); };
const phaiSua = (r, mau) => { assert.equal(r.code, 1, r.all); assert.ok(r.phai.some(l => mau.test(l)), r.all); };
const nenSua = (r, mau) => { assert.equal(r.code, 0, r.all); assert.ok(r.nen.some(l => mau.test(l)), r.all); };

test('script hợp lệ: không lỗi', t => khongLoi(kiem(t)));

for (const [dau, mau] of [['[CHƯA TEST]', /\[04\].*\[CHƯA TEST\]/], ['[PENDING DEMO]', /\[04\].*\[PENDING DEMO\]/], ['[tên tool]', /\[04\].*\[tên tool\]/]])
  test(`còn dấu ${dau} trong lời thoại`, t => phaiSua(kiem(t, { s: them(`The export works ${dau}.`) }), mau));

test('cụm cấm: nháy cong, file Windows có BOM', t =>
  phaiSua(kiem(t, { s: '﻿' + them('Here’s something you should see.').replace(/\n/g, '\r\n') }), /\[04\].*Here.s something/));
test('cụm cấm khớp mọi đuôi từ', t => phaiSua(kiem(t, { s: them('It blends seamlessly.') }), /seamlessly/));
test('từ có chứa cụm cấm ở giữa thì không bắt', t => khongLoi(kiem(t, { s: them('Please relunlocka the table.') })));
test('cụm cấm bị ngắt dòng vẫn bắt được', t => phaiSua(kiem(t, { s: them("What's interesting\nis the color.") }), /interesting/));
test('"let\'s say" chỉ nhắc', t => nenSua(kiem(t, { s: them("Let's say we sell soda.") }), /let's say/i));
test('"there\'s" 2 lần: không nhắc', t => khongLoi(kiem(t, { s: them("There's a menu. Next to it, there are tabs.") })));
test('"there\'s" 3 lần: nhắc', t => nenSua(kiem(t, { s: them("There's a menu. Next to it, there are tabs. Below, there’s a list.") }), /there's/));

test('mã đoạn có chữ, dùng demo không có kết quả', t =>
  phaiSua(kiem(t, { plan: `${dong('[04]', 'SCREEN', 'Demo 1')}\n${dong('[01c]', 'SCREEN + PIP', 'Demo 9')}` }), /\[01c\].*Demo 9/));
test('đoạn dùng demo đã bỏ', t => phaiSua(kiem(t, { kq: ketQua('KHÔNG ĐẠT', 'bỏ, vì không xuất được SVG') }), /Demo 1.*bỏ/));
test('demo không đạt nhưng dùng làm hạn chế thật: được', t => khongLoi(kiem(t, { kq: ketQua('KHÔNG ĐẠT', 'đoạn [04], nói là hạn chế') })));
test('kết quả demo còn nguyên mẫu', t => phaiSua(kiem(t, { kq: ketQua('ĐẠT | ĐẠT MỘT PHẦN | KHÔNG ĐẠT') }), /Demo 1.*chưa điền/));
test('thiếu ket-qua-demo.md', t => phaiSua(kiem(t, { kq: null }), /ket-qua-demo\.md/));
test('video không cần demo: không đòi ket-qua-demo.md', t =>
  khongLoi(kiem(t, { kq: null, huong: '# Hướng nội dung\nKhông cần demo: tin tức, dùng trang chính thức\n', plan: dong('[04]', 'HEADTALK', '—') })));
const khongDemo = { kq: null, plan: dong('[04]', 'HEADTALK', '—') };
test('bài khóa học không có demo: ghi trong giao-an.md', t =>
  khongLoi(kiem(t, { ...khongDemo, giaoAn: '# Giáo án\nKhông cần demo: bài tổng kết\n' })));
for (const dongGhi of ['1. Không cần demo: tin tức', 'Demo: Không cần demo, tin tức', '`Không cần demo: tin tức`', '**Không cần demo:** tin tức'])
  test(`nhận dòng "${dongGhi}"`, t => khongLoi(kiem(t, { ...khongDemo, huong: `# Hướng\n${dongGhi}\n` })));
test('nhắc tới giữa câu thì không tính là miễn demo', t =>
  phaiSua(kiem(t, { ...khongDemo, huong: '# Hướng\nPhần mở đầu thì không cần demo.\n' }), /ket-qua-demo\.md/));
test('đoạn quay màn hình không ghi số demo: chỉ nhắc', t => nenSua(kiem(t, { plan: dong('[04]', 'SCREEN', 'Cuộn trang docs') }), /\[04\].*Demo/));
test('edit plan không có dòng nào', t => phaiSua(kiem(t, { plan: 'chưa viết' }), /Editing_Notes/));

test('3 câu liền mở cùng một từ: nhắc', t => nenSua(kiem(t, { s: them('This is red. This is blue. This is green.') }), /This/));
test('2 câu liền mở cùng một từ: không nhắc', t => khongLoi(kiem(t, { s: them('This is red. This is blue. Green is last.') })));
test('4 câu hỏi: nhắc', t => nenSua(kiem(t, { s: them('Is it red? Was it blue? Can we fix it? Does it last?') }), /câu hỏi/));
test('3 câu hỏi: không nhắc', t => khongLoi(kiem(t, { s: them('Is it red? Was it blue? Can we fix it?') })));
test('em dash: nhắc', t => nenSua(kiem(t, { s: them('The color — our main one — stays.') }), /em dash/));

test('quá ngắn so với mục tiêu: nhắc', t => nenSua(kiem(t, { s: script(tu(1000)) }), /thời lượng/i));
test('dài quá mục tiêu 10%: nhắc cắt, chỉ ra đoạn dài nhất', t => {
  const s = script(`${tu(1200)}\n\n[05] DEMO 2\n${tu(800).replaceAll('file', 'page')}`);
  nenSua(kiem(t, { s }), /dài hơn mục tiêu 1:5\d.*\[04\] 7:0\d, \[05\] 4:4\d/);
});
test('dài hơn mục tiêu dưới 10%: không nhắc', t => khongLoi(kiem(t, { s: script(tu(1840)) })));
test('còn dấu [CHỜ DEMO 1: ...] từ Script Base: chặn', t => phaiSua(kiem(t, { s: them('The result was [CHỜ DEMO 1: nhanh hơn bao nhiêu].') }), /\[04\].*CHỜ DEMO 1/));
test('thời gian demo được cộng vào', t =>
  khongLoi(kiem(t, { s: script(tu(1000), { dau: ['Thời lượng mục tiêu: 10:00', 'Thời lượng ước tính: 9:55 (lời thoại 1000 từ ≈ 5:55 + demo 4:00)'] }) })));
test('mục tiêu riêng thay cho 10 phút', t => khongLoi(kiem(t, { s: script(tu(1000), { dau: ['Thời lượng mục tiêu: 6:00'] }) })));
test('Short mặc định 1 phút', t => khongLoi(kiem(t, { s: script(tu(170)).replace('video dài 16:9', 'Short 9:16') })));

test('không có đoạn [NN] nào', t => phaiSua(kiem(t, { s: script(tu(1690), { muc: 'DEMO' }) }), /đoạn/));
for (const [ten, thieu] of [['Script.txt', { s: null }], ['Editing_Notes.md', { plan: null }]])
  test(`thiếu ${ten}: mã 2`, t => { const r = kiem(t, thieu); assert.equal(r.code, 2, r.all); assert.ok(r.err.includes(ten)); });

// ---------- Cách viết tay hay gặp ----------

const mauChuaDien = ketQua('ĐẠT | ĐẠT MỘT PHẦN | KHÔNG ĐẠT');
for (const [visual, asset] of [['SCREEN', 'Quay Flow'], ['PIP', 'Quay Flow']])
  test(`kết quả chưa điền, đoạn ${visual} quên ghi số demo: vẫn chặn`, t =>
    phaiSua(kiem(t, { kq: mauChuaDien, plan: dong('[04]', visual, asset) }), /Demo 1.*chưa điền/));
test('ket-qua-demo.md không có mục Demo nào', t => phaiSua(kiem(t, { kq: '# Kết quả demo\nSẽ điền sau\n' }), /không có mục/));
test('có kết quả demo nhưng không đoạn nào ghi Demo <số>: nhắc', t => nenSua(kiem(t, { plan: dong('[04]', 'PIP', 'Quay Flow') }), /không đoạn nào/));

for (const v of ['**ĐẠT**', 'ĐẠT.', 'ĐẠT (lần 2)', 'Đạt một phần, chữ nhỏ bị nhòe', '`KHÔNG ĐẠT`'])
  test(`nhận kết quả ghi là "${v}"`, t => khongLoi(kiem(t, { kq: ketQua(v) })));
test('kết quả lạ thì báo chưa điền', t => phaiSua(kiem(t, { kq: ketQua('ĐẠTT') }), /chưa điền/));
for (const d of ['## Demo 01 — A', '### Demo 1 — A'])
  test(`nhận tiêu đề "${d}"`, t => khongLoi(kiem(t, { kq: ketQua().replace(/## Demo 1.*/, d) })));
test('"Không dùng, vì lỗi" cũng là bỏ', t => phaiSua(kiem(t, { kq: ketQua('KHÔNG ĐẠT', 'Không dùng, vì lỗi') }), /Demo 1.*bỏ/));
for (const a of ['Demo 1 và 2', 'Demo 1, 2', 'Demo 1 + Demo 2'])
  test(`"${a}" kiểm cả hai demo`, t => phaiSua(kiem(t, { plan: dong('[04]', 'SCREEN', a) }), /Demo 2/));
for (const a of ['Demo 1, 0:20–0:45', 'Demo 1, 10 giây đầu', 'Demo 1: before.mp4, 2.png'])
  test(`"${a}" chỉ là Demo 1`, t => khongLoi(kiem(t, { plan: dong('[04]', 'SCREEN', a) })));

test('lời thoại nằm cùng dòng với mã đoạn: chặn', t =>
  phaiSua(kiem(t, { s: script('', { muc: "[01] Here's something. It works [CHƯA TEST]." }) }), /\[01\].*dòng dưới/));
test('đoạn chỉ có tên, không có lời: nhắc', t => nenSua(kiem(t, { s: script(tu(1690), { dau: ['', '[03] DEMO PLAYBACK'] }) }), /\[03\].*không có lời thoại/));
test('tên đoạn là câu hỏi, lời thoại ở dưới: không sao', t => khongLoi(kiem(t, { s: script(tu(1690), { muc: "[04] What's next?" }) })));

test('"Không cần demo dự phòng" không miễn kết quả demo', t =>
  phaiSua(kiem(t, { ...khongDemo, huong: '# Hướng\nKhông cần demo dự phòng vì demo 1 chắc chạy.\n' }), /ket-qua-demo\.md/));
test('"## Không cần demo: ..." được nhận', t => khongLoi(kiem(t, { ...khongDemo, huong: '# Hướng\n## Không cần demo: tin tức\n' })));
test('dòng edit plan thiếu | cuối vẫn được đọc', t =>
  phaiSua(kiem(t, { plan: `${dong('[04]', 'SCREEN', 'Demo 1')}\n${dong('[05]', 'SCREEN', 'Demo 9').replace(/ \|$/, '')}` }), /\[05\].*Demo 9/));

test('cum-tu-tranh.txt: nhận gạch đầu dòng và ghi chú, báo dòng không hiểu', t => {
  const cwd = tmp(t), goc = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'skills', 'viet-script', 'scripts', 'kiem-tra-script.mjs');
  for (const d of ['scripts', 'references', 'da']) fs.mkdirSync(path.join(cwd, d));
  fs.copyFileSync(goc, path.join(cwd, 'scripts', 'k.mjs'));
  fs.writeFileSync(path.join(cwd, 'references', 'cum-tu-tranh.txt'), '# ghi chú\n- cấm: shiny |   # chê 12/2026\ncấm powerful tool\n');
  fs.writeFileSync(path.join(cwd, 'da', 'Script.txt'), them('This shiny button works.'));
  fs.writeFileSync(path.join(cwd, 'da', 'Editing_Notes.md'), dong('[04]', 'SCREEN', 'Demo 1'));
  fs.writeFileSync(path.join(cwd, 'da', 'ket-qua-demo.md'), ketQua());
  const out = spawnSync(process.execPath, [path.join(cwd, 'scripts', 'k.mjs'), path.join(cwd, 'da')], { encoding: 'utf8' }).stdout;
  assert.equal(out.match(/PHẢI SỬA \|/g)?.length, 1, out);
  assert.match(out, /"shiny"/);
  assert.match(out, /NÊN SỬA \| cum-tu-tranh\.txt \| dòng 3 không hiểu/);
});

const CTA = 'In our latest course, we walk you through two real marketing campaigns. You will find the link in the description below this video.';
const haiDoan = (a, b) => script(`${tu(1690)}\n${a}\n\n[05] MID-CTA\n${b}`);
test('dán trùng một đoạn lời thoại ở hai chỗ', t => {
  const r = kiem(t, { s: haiDoan(CTA, CTA) });
  phaiSua(r, /\[05\].*2 câu trùng.*\[04\]/);
  assert.equal(r.phai.length, 1, r.all);
});
test('nhắc lại một câu ngắn thì không tính là dán trùng', t => khongLoi(kiem(t, { s: haiDoan('Look at the result.', 'Look at the result.') })));
