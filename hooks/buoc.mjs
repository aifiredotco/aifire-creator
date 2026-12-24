// Video đang ở bước nào: nhìn file trong thư mục dự án. Bước hiện tại là bước đầu tiên chưa có dấu hiệu xong.
// Danh sách bước trên web: subscription-manager, src/modules/video/domain/steps.ts. Đổi một bên thì đổi cả hai.
//   1 chọn chủ đề · 2 duyệt hướng, Script Base và thẻ demo · 3 thử demo · 4 chốt script · 5 quay headtalk
//   6 cắt headtalk · 7 dựng video · 8 sửa lỗi · 9 final đã duyệt
// script-base.md và ban-giao.md KHÔNG quyết định bước: dự án làm từ bản cũ không có hai file này vẫn đi tiếp bình thường.
import fs from 'node:fs';
import path from 'node:path';

const DUYET = /^[\s>*_`#-]*Trạng thái[\s*_`]*:[\s*_`]*ĐÃ DUYỆT/imu;
// Giống viet-script/scripts/kiem-tra-script.mjs: "Không cần demo dự phòng" không tính.
const KHONG_DEMO = /^[\s>*_`#-]*(?:\d+[.)]\s*)?(?:Demo:\s*)?[*_`]*Không cần demo[*_`]*[ \t]*(?:[:,.;(–—-]|$)/imu;
// Đề Leader giao qua bot Telegram (/giao): mã để web nối video với đề. Ghi trong de-xuat-chu-de.md (skill nghien-cuu-chu-de).
const MA_DE = /^[\s>*_`#-]*Mã đề[\s*_`]*:[\s*_`]*(g[0-9a-z]{8})(?![0-9a-z])/imu;
const KET_QUA = /^[\s>*_`#-]*Trả lời câu hỏi xuyên suốt[\s*_`]*:[ \t*_`]*[^\s*_`<]/imu;

// boQua: đường dẫn một file coi như chưa có.
export function xemBuoc(dir, boQua = null) {
  const bo = boQua && path.resolve(boQua);
  const co = (...f) => path.resolve(dir, ...f) !== bo && fs.existsSync(path.join(dir, ...f));
  const doc = (...f) => {
    if (!co(...f)) return '';
    try { return fs.readFileSync(path.join(dir, ...f), 'utf8').replace(/^\ufeff/, '').normalize('NFC'); } catch { return ''; }
  };
  const deXuat = doc('de-xuat-chu-de.md'), huong = doc('huong-noi-dung.md'), giaoAn = doc('giao-an.md');
  const script = doc('Script.txt'), tienDo = doc('edit', 'tien-do.md');
  const khongDemo = KHONG_DEMO.test(huong) || KHONG_DEMO.test(giaoAn);
  let prompt3 = 0;
  try { prompt3 = fs.readdirSync(path.join(dir, 'edit', 'prompts')).filter(f => /^prompt-3-\d+\.txt$/i.test(f)).length; } catch {}

  const duyetHuong = DUYET.test(giaoAn) || (DUYET.test(huong) && (khongDemo || DUYET.test(doc('the-demo.md'))));
  let step;
  if (DUYET.test(script)) {
    if (!co('edit', 'prompts', 'prompt-1.txt')) step = 5;
    else if (!co('edit', 'prompts', 'prompt-2.txt')) step = 6;
    else if (/^[\s>*_`#-]*FINAL[\s*_`]*:[\s*_`]*ĐÃ DUYỆT/imu.test(tienDo)) step = 9;
    else step = prompt3 || /^[\s>*_`#-]*BẢN REVIEW[\s*_`]*:/mu.test(tienDo) ? 8 : 7;
  } else if (!co('de-xuat-chu-de.md') && !co('giao-an.md')) step = 1;
  else if (!duyetHuong) step = 2;
  else step = khongDemo || KET_QUA.test(doc('ket-qua-demo.md')) ? 4 : 3;

  const dong = (s, re) => { const v = s.match(re)?.[1].trim(); return v && !v.startsWith('<') ? v : null; };
  const title = dong(script, /^Tiêu đề:[ \t]*(.+?)(?:\s*·\s*Thumbnail.*)?$/mu) ?? dong(script, /^Chủ đề:[ \t]*(.+)$/mu)
    ?? dong(deXuat, /^##[ \t]*(?:\d+[.)][ \t]*)?(.+?)(?:\s*—\s*\d+\/100.*)?$/mu);
  const han = (huong + '\n' + deXuat).match(/Cần đăng trước(?: ngày)?[\s*_`]*:[\s*_`]*(\d{1,2})\/(\d{1,2})\/(\d{4})/u);
  return {
    step,
    round: step >= 8 ? Math.max(1, Math.min(99, prompt3)) : 1,
    title: title ? [...title.replace(/\p{Cc}/gu, '')].slice(0, 200).join('') : null,
    due: han ? `${han[3]}-${han[2].padStart(2, '0')}-${han[1].padStart(2, '0')}` : null,
    assignment: deXuat.match(MA_DE)?.[1] ?? null,
  };
}
