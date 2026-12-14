import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { chay, tmp } from './ho-tro.mjs';

// probes: tên file -> kết quả ffprobe, null = ffprobe không đọc được file. probes = null: máy không có ffprobe.
const ffprobe = probes => `
import cp from 'node:child_process';
import path from 'node:path';
import { syncBuiltinESMExports } from 'node:module';
const P = ${JSON.stringify(probes)};
cp.spawnSync = (cmd, args) => {
  if (!P) return { status: null, stdout: null };
  if (args[0] === '-version') return { status: 0, stdout: '' };
  const j = P[path.basename(args.at(-1))];
  return j ? { status: 0, stdout: JSON.stringify(j) } : { status: 1, stdout: '{\\n\\n}\\n' };
};
syncBuiltinESMExports();`;

const video = (giay, them = {}) => ({
  streams: [{ codec_type: 'video', width: 1920, height: 1080, avg_frame_rate: '30/1', ...them }, { codec_type: 'audio' }],
  format: { duration: String(giay) },
});
const dong = (visual, trangThai, ma = '[01]') => `| ${ma} | 0:00 | "x" | ${visual} | mô tả | asset | tự quay | ${trangThai} |`;

// 1410 từ ≈ 10 phút khi quay (169/1.2 từ/phút).
function kiemTra(t, { files = { 'Headtalk.mp4': video(600) }, plan = dong('SCREEN', 'Có sẵn'), dinhDang = 'video dài 16:9', coFfprobe = true, loi = '', kq = null, demo = [] } = {}) {
  const cwd = tmp(t), d = path.join(cwd, 'du-an');
  fs.mkdirSync(d);
  fs.writeFileSync(path.join(d, 'Script.txt'), `TRẠNG THÁI: ĐÃ DUYỆT 08/12\nĐịnh dạng: ${dinhDang}\n[01] HOOK\n${'word '.repeat(1410)}${loi}`);
  fs.writeFileSync(path.join(d, 'Editing_Notes.md'), plan + '\n');
  if (kq !== null) fs.writeFileSync(path.join(d, 'ket-qua-demo.md'), kq);
  for (const f of demo) { fs.mkdirSync(path.dirname(path.join(d, f)), { recursive: true }); fs.writeFileSync(path.join(d, f), ''); }
  for (const f of Object.keys(files)) fs.writeFileSync(path.join(d, f), '');
  const r = chay('chuan-bi-quay/scripts/kiem-tra-du-an.mjs', [d], { cwd, giaLap: ffprobe(coFfprobe ? files : null) });
  assert.equal(r.code, 0, r.err);
  return r.out;
}
const SAN_SANG = /Kết luận: SẴN SÀNG/, CHUA = /Kết luận: CHƯA SẴN SÀNG/;

test('dự án đủ đầu vào thì sẵn sàng', t => assert.match(kiemTra(t), SAN_SANG));

for (const tt of ['Cần quay', 'Cần tìm', 'Cần làm', 'Thiếu quyền', ''])
  test(`đoạn quay màn hình ở trạng thái "${tt}" thì chưa sẵn sàng`, t => assert.match(kiemTra(t, { plan: dong('SCREEN', tt) }), CHUA));

for (const v of ['MOTION', 'TYPO', 'UI-REBUILD'])
  test(`${v} "Cần làm" do agent dựng lúc edit nên không chặn`, t => assert.match(kiemTra(t, { plan: dong(v, 'Cần làm') }), SAN_SANG));

test('MOTION thiếu quyền asset thì vẫn chặn', t => assert.match(kiemTra(t, { plan: dong('MOTION', 'Thiếu quyền') }), CHUA));

test('edit plan không có dòng nào thì chưa sẵn sàng', t => assert.match(kiemTra(t, { plan: 'chưa viết' }), CHUA));

test('không có ffprobe thì chưa sẵn sàng', t => assert.match(kiemTra(t, { coFfprobe: false }), CHUA));

test('headtalk hỏng, ffprobe không đọc được, thì chưa sẵn sàng', t => {
  const out = kiemTra(t, { files: { 'Headtalk.mp4': null } });
  assert.match(out, /Không đọc được: Headtalk\.mp4/);
  assert.match(out, CHUA);
});

for (const [ten, them] of [
  ['side data', { side_data_list: [{ rotation: -90 }] }],
  ['tag rotate', { tags: { rotate: '90' } }],
]) test(`headtalk điện thoại quay dọc (${ten}) không hợp script 16:9`, t => {
  const out = kiemTra(t, { files: { 'Headtalk.mp4': video(600, them) } });
  assert.match(out, /quay dọc/);
  assert.match(out, /1080x1920/);
  assert.match(out, CHUA);
});

test('video xoay 180 độ vẫn là quay ngang', t =>
  assert.match(kiemTra(t, { files: { 'Headtalk.mp4': video(600, { side_data_list: [{ rotation: 180 }] }) } }), SAN_SANG));

test('nhiều file headtalk: so tổng thời lượng với lời thoại', t => {
  const out = kiemTra(t, { files: { 'Headtalk-01.mp4': video(300), 'Headtalk-02.mp4': video(300) } });
  assert.doesNotMatch(out, /quay thiếu/);
  assert.match(out, SAN_SANG);
});

test('tổng các file headtalk vẫn quá ngắn thì báo quay thiếu', t => {
  const out = kiemTra(t, { files: { 'Headtalk-01.mp4': video(120), 'Headtalk-02.mp4': video(120) } });
  assert.equal(out.match(/quay thiếu/g)?.length, 1);
  assert.match(out, CHUA);
});

test('thời lượng 599.7 giây ghi là 10:00, không phải 9:60', t =>
  assert.match(kiemTra(t, { files: { 'Headtalk.mp4': video(599.7) } }), /\| 10:00 \|/));

test('đoạn có mã chữ như [01c] cũng được kiểm', t => {
  const out = kiemTra(t, { plan: dong('SCREEN', 'Có sẵn') + '\n' + dong('SCREEN', 'Cần quay', '[01c]') });
  assert.match(out, /\[01c\] SCREEN/);
  assert.match(out, /có 2 đoạn/);
  assert.match(out, CHUA);
});

test('script đã duyệt mà còn [PENDING DEMO] thì chưa sẵn sàng', t =>
  assert.match(kiemTra(t, { loi: '\nIt exports cleanly [PENDING DEMO].' }), CHUA));

test('dự án v0.8 không có ket-qua-demo.md vẫn sẵn sàng', t => {
  const out = kiemTra(t);
  assert.match(out, SAN_SANG);
  assert.doesNotMatch(out, /ket-qua-demo/);
});

test('dòng Tiêu đề ở đầu script không tính vào lời thoại', t =>
  assert.match(kiemTra(t, { dinhDang: 'video dài 16:9\nTiêu đề: ' + 'word '.repeat(600) }), SAN_SANG));

// Footage quay lúc thử demo: edit plan ghi "Có sẵn" thì file phải có thật.
const dongDemo = '| [01] | 0:00 | "x" | SCREEN | mô tả | Demo 1, đoạn 0:20–0:45 | tự quay | Có sẵn |';
const ketQua = file => `## Demo 1 — A\nKết quả: ĐẠT\nFile: ${file}\nDùng vào video: đoạn [01]\n\n## Demo 2 — B\nKết quả: KHÔNG ĐẠT\nFile: Demo/demo-2.mp4\nDùng vào video: bỏ, vì lỗi\n`;

test('đoạn ghi Có sẵn nhưng thiếu file demo thì chưa sẵn sàng', t => {
  const out = kiemTra(t, { plan: dongDemo, kq: ketQua('Demo/a.txt, Demo/ket-qua.png'), demo: ['Demo/a.txt'] });
  assert.match(out, /Demo 1.*Demo\/ket-qua\.png/);
  assert.doesNotMatch(out, /Demo 2/);
  assert.match(out, CHUA);
});
test('đủ file demo, kể cả thư mục và tên có dấu cách, thì sẵn sàng', t =>
  assert.match(kiemTra(t, { plan: dongDemo, kq: ketQua('Demo/bản cuối.png, `Demo/layers/`'), demo: ['Demo/bản cuối.png', 'Demo/layers/1.png'] }), SAN_SANG));
test('kết quả demo không ghi file nào thì chưa sẵn sàng', t => {
  const out = kiemTra(t, { plan: dongDemo, kq: ketQua('') });
  assert.match(out, /Demo 1 chưa ghi/);
  assert.match(out, CHUA);
});

for (const [ten, file, demo] of [
  ['ghi chú trong ngoặc có dấu phẩy', 'Demo/a.png (lần 1, 2)', ['Demo/a.png']],
  ['mỗi file một gạch đầu dòng', '\n- Demo/a.png — ảnh cuối\n- Demo/b.png: ảnh gốc', ['Demo/a.png', 'Demo/b.png']],
  ['tên có dấu cách kèm ghi chú', 'Demo/bản cuối.png (ảnh chính)', ['Demo/bản cuối.png']],
  ['tên có ngoặc như Windows hay đặt', 'Demo/quay (1).png', ['Demo/quay (1).png']],
  ['link Markdown, nháy kép, dấu chấm cuối', '[ảnh](Demo/a.png), "Demo/b.png".', ['Demo/a.png', 'Demo/b.png']],
  ['đường dẫn kiểu Windows', 'Demo\\a.png', ['Demo/a.png']],
  ['dấu * thay nhiều file', 'Demo/03-*.png', ['Demo/03-nen.png']],
  ['hai file nối bằng chữ và', 'Demo/a.png và b.png', ['Demo/a.png', 'Demo/b.png']],
])
  test(`dòng File viết kiểu: ${ten}`, t => assert.match(kiemTra(t, { plan: dongDemo, kq: ketQua(file), demo }), SAN_SANG));

for (const [ten, file, demo, thieu] of [
  ['gạch đầu dòng', '\n- Demo/a.png\n- Demo/b.png', ['Demo/a.png'], /thiếu file: Demo\/b\.png/],
  ['nối bằng chữ và', 'Demo/a.png và b.png', ['Demo/a.png'], /thiếu file: b\.png/],
  ['thư mục rỗng', 'Demo/', [], /thiếu file: Demo\//],
])
  test(`thiếu file vẫn bị chặn: ${ten}`, t => {
    const out = kiemTra(t, { plan: dongDemo, kq: ketQua(file), demo });
    assert.match(out, thieu);
    assert.match(out, CHUA);
  });

test('"Demo 1 và 2" kiểm file của cả hai demo', t =>
  assert.match(kiemTra(t, { plan: dongDemo.replace('Demo 1, đoạn 0:20–0:45', 'Demo 1 và 2'), kq: ketQua('Demo/a.png'), demo: ['Demo/a.png'] }), /Demo 2 thiếu file/));

test('dòng edit plan thiếu | cuối vẫn được kiểm', t =>
  assert.match(kiemTra(t, { plan: `${dong('SCREEN', 'Có sẵn')}\n${dong('SCREEN', 'Cần quay', '[02]').replace(/ \|$/, '')}` }), CHUA));

test('chữ có dấu tách rời (NFD) được đọc như thường', t => {
  assert.match(kiemTra(t, { loi: '\nIt works [CHƯA TEST].'.normalize('NFD') }), CHUA);
  assert.match(kiemTra(t, { plan: dong('SCREEN', 'Có sẵn').normalize('NFD') }), SAN_SANG);
});
