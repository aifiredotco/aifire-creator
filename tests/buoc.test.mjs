// Bước của video suy ra từ file trong thư mục dự án. Sai ở đây là bảng theo dõi trên web sai.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { tmp } from './ho-tro.mjs';
import { xemBuoc } from '../hooks/buoc.mjs';

const duAn = (t, files) => {
  const d = tmp(t);
  for (const [f, s] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(d, f)), { recursive: true });
    fs.writeFileSync(path.join(d, f), s);
  }
  return d;
};
const DE_XUAT = { 'de-xuat-chu-de.md': 'Creator chọn: 14/12\n\n## 1. Đổi chữ trong ảnh AI — 71/100\n- Cần đăng trước: 20/12/2026 — còn 6 ngày\n' };
const DUYET = { ...DE_XUAT, 'huong-noi-dung.md': 'Trạng thái: ĐÃ DUYỆT 14/12\n', 'the-demo.md': '**Trạng thái:** ĐÃ DUYỆT 14/12\n' };
const DEMO = { ...DUYET, 'ket-qua-demo.md': 'Trả lời câu hỏi xuyên suốt: Được, nếu kiểm chữ nhỏ.\n' };
const SCRIPT = { ...DEMO, 'Script.txt': 'TRẠNG THÁI: ĐÃ DUYỆT 15/12\nChủ đề: X\nTiêu đề: Change One Thing · Thumbnail: lon nước\n' };
const P1 = { ...SCRIPT, 'edit/prompts/prompt-1.txt': 'x' };
const P2 = { ...P1, 'edit/prompts/prompt-2.txt': 'x' };
const REVIEW = { ...P2, 'edit/tien-do.md': 'Cảnh 9/9 xong\nBẢN REVIEW: edit/review-v1.mp4\n' };

const bang = [
  ['thư mục trống', {}, 1],
  ['đã chọn chủ đề', DE_XUAT, 2],
  ['mới duyệt hướng, chưa duyệt thẻ demo', { ...DUYET, 'the-demo.md': 'Trạng thái: CHỜ DUYỆT\n' }, 2],
  ['có hướng nhưng chưa có thẻ demo', { ...DE_XUAT, 'huong-noi-dung.md': 'Trạng thái: ĐÃ DUYỆT\n' }, 2],
  ['đã duyệt hướng và thẻ demo', DUYET, 3],
  ['kết quả demo còn để mẫu', { ...DUYET, 'ket-qua-demo.md': 'Trả lời câu hỏi xuyên suốt: <một câu, theo kết quả thật>\n' }, 3],
  ['demo xong', DEMO, 4],
  ['video không cần demo', { ...DE_XUAT, 'huong-noi-dung.md': 'Trạng thái: ĐÃ DUYỆT\nKhông cần demo: tin tức\n' }, 4],
  ['"Không cần demo dự phòng" vẫn phải demo', { ...DUYET, 'huong-noi-dung.md': 'Trạng thái: ĐÃ DUYỆT\nKhông cần demo dự phòng vì chắc chạy\n' }, 3],
  ['script còn nháp', { ...DEMO, 'Script.txt': 'TRẠNG THÁI: NHÁP\n' }, 4],
  ['script đã chốt', SCRIPT, 5],
  ['đã gửi Prompt 1', P1, 6],
  ['đã gửi Prompt 2', P2, 7],
  ['đang dựng', { ...P2, 'edit/tien-do.md': 'Cảnh 3/9. Chưa có BẢN REVIEW: còn 6 cảnh\n' }, 7],
  ['có bản review', REVIEW, 8],
  ['quên ghi bản review nhưng đã sang Prompt 3', { ...P2, 'edit/prompts/prompt-3-1.txt': 'x' }, 8],
  ['final đã duyệt', { ...REVIEW, 'edit/tien-do.md': 'BẢN REVIEW: a.mp4\nFINAL: ĐÃ DUYỆT 16/12\n' }, 9],
  ['dự án bản 0.8: chỉ có script đã chốt', { 'Script.txt': 'TRẠNG THÁI: ĐÃ DUYỆT\n' }, 5],
  ['bài khóa học chờ duyệt giáo án', { 'giao-an.md': 'Trạng thái: CHỜ DUYỆT\n' }, 2],
  ['bài khóa học đã duyệt giáo án', { 'giao-an.md': 'Trạng thái: ĐÃ DUYỆT 14/12\n' }, 3],
  ['Script Base chưa làm đổi bước', { ...DE_XUAT, 'script-base.md': 'x' }, 2],
  ['đang làm ở ChatGPT: vẫn chờ ở bước demo', { ...DUYET, 'script-base.md': 'x', 'ban-giao.md': 'x' }, 3],
  ['dán lại kết quả demo, chưa có script', { ...DEMO, 'ban-giao.md': 'x' }, 4],
  ['dán lại cả script đã chốt', { ...SCRIPT, 'ban-giao.md': 'x', 'ban-giao-nguyen-van.md': 'x' }, 5],
  ['script mở lại sau khi đã gửi Prompt 1', { ...P1, 'Script.txt': 'TRẠNG THÁI: NHÁP\n' }, 4],
];
for (const [ten, files, step] of bang) test(`bước: ${ten}`, t => assert.equal(xemBuoc(duAn(t, files)).step, step));

test('dấu tiếng Việt dạng tách rời vẫn nhận ra', t => {
  const d = duAn(t, Object.fromEntries(Object.entries(DUYET).map(([f, s]) => [f, s.normalize('NFD')])));
  assert.equal(xemBuoc(d).step, 3);
});
test('vòng sửa lỗi đếm theo số Prompt 3', t => {
  assert.equal(xemBuoc(duAn(t, REVIEW)).round, 1);
  assert.equal(xemBuoc(duAn(t, { ...REVIEW, 'edit/prompts/prompt-3-1.txt': 'x', 'edit/prompts/prompt-3-2.txt': 'x' })).round, 2);
});
test('tên và hạn đăng', t => {
  assert.deepEqual(xemBuoc(duAn(t, DE_XUAT)), { step: 2, round: 1, title: 'Đổi chữ trong ảnh AI', due: '2026-12-20', assignment: null });
  assert.equal(xemBuoc(duAn(t, SCRIPT)).title, 'Change One Thing');
  assert.equal(xemBuoc(duAn(t, { 'Script.txt': 'TRẠNG THÁI: NHÁP\nChủ đề: Tên tạm\nTiêu đề: <tiêu đề chọn sau demo>\n' })).title, 'Tên tạm');
  assert.equal(xemBuoc(duAn(t, { 'de-xuat-chu-de.md': '- Cần đăng trước: không có\n' })).due, null);
});
test('mã đề Leader giao qua bot', t => {
  const de = s => xemBuoc(duAn(t, { 'de-xuat-chu-de.md': s })).assignment;
  assert.equal(de('## 1. Video A\n- Nguồn chủ đề: Leader giao (Mia)\n- Mã đề: gabc12345\n'), 'gabc12345');
  assert.equal(de('- **Mã đề:** `gabc12345`\n'), 'gabc12345');
  assert.equal(de('- Mã đề: gabc123456\n'), null); // dài hơn 8 ký tự: không phải mã
  assert.equal(de('- Mã đề: <mã>\n'), null);
});
test('bỏ qua một file: biết bước ngay trước khi file đó được ghi', t => {
  const d = duAn(t, DE_XUAT);
  assert.equal(xemBuoc(d, path.join(d, 'de-xuat-chu-de.md')).step, 1);
});
