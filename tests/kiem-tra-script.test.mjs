import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { chay, tmp } from './ho-tro.mjs';

const dong = (ma, visual, asset) => `| ${ma} | 0:00–0:10 | "x" | ${visual} | mô tả | ${asset} | Tự quay | Có sẵn |`;
const script = (loi, { muc = '[04] DEMO', dau = [] } = {}) =>
  ['TRẠNG THÁI: NHÁP', 'Chủ đề: X', 'Định dạng: video dài 16:9', ...dau, '', muc, loi, ''].join('\n');
const ketQua = (kq = 'ĐẠT', dung = 'đoạn [04]') => `# Kết quả demo\n\n## Demo 1 — Đổi màu\nKết quả: ${kq}\nSố lần thử: 1\nDùng vào video: ${dung}\n`;
// n từ, câu 10 từ, câu kề nhau không mở cùng một từ.
const tu = n => Array.from({ length: n / 10 }, (_, i) => `${['We', 'They', 'Now'][i % 3]} open the file and check the colors with care.`).join(' ');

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
test('thời gian demo được cộng vào', t =>
  khongLoi(kiem(t, { s: script(tu(1000), { dau: ['Thời lượng mục tiêu: 10:00', 'Thời lượng ước tính: 9:55 (lời thoại 1000 từ ≈ 5:55 + demo 4:00)'] }) })));
test('mục tiêu riêng thay cho 10 phút', t => khongLoi(kiem(t, { s: script(tu(1000), { dau: ['Thời lượng mục tiêu: 6:00'] }) })));
test('Short mặc định 1 phút', t => khongLoi(kiem(t, { s: script(tu(170)).replace('video dài 16:9', 'Short 9:16') })));

test('không có đoạn [NN] nào', t => phaiSua(kiem(t, { s: script(tu(1690), { muc: 'DEMO' }) }), /đoạn/));
for (const [ten, thieu] of [['Script.txt', { s: null }], ['Editing_Notes.md', { plan: null }]])
  test(`thiếu ${ten}: mã 2`, t => { const r = kiem(t, thieu); assert.equal(r.code, 2, r.all); assert.ok(r.err.includes(ten)); });
