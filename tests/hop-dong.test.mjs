// Các skill nối nhau bằng tên file và số cổng duyệt. Đổi một chỗ mà quên chỗ khác thì dây chuyền đứt giữa chừng.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SKILLS = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'skills');
const names = fs.readdirSync(SKILLS).filter(n => fs.existsSync(path.join(SKILLS, n, 'SKILL.md')));
const doc = n => fs.readFileSync(path.join(SKILLS, n, 'SKILL.md'), 'utf8');

test('tên trong frontmatter trùng tên thư mục', () =>
  assert.deepEqual(names.map(n => doc(n).match(/^name: (.+)$/m)?.[1]), names));

test('mọi file references/ và scripts/ được nhắc trong SKILL.md đều tồn tại', () => {
  const RE = /(?:<thư mục skill ([\w-]+|này)>\/|\.\.\/([\w-]+)\/)?((?:references|scripts)\/[\w./-]+\.\w+)/g;
  const hong = names.flatMap(n => [...doc(n).matchAll(RE)]
    .filter(([, theoTen, anhEm, f]) => !fs.existsSync(path.join(SKILLS, theoTen && theoTen !== 'này' ? theoTen : anhEm || n, f)))
    .map(m => `${n}: ${m[0]}`));
  assert.deepEqual(hong, []);
});

test('lam-video có đủ 6 cổng duyệt theo thứ tự, thử demo trước khi viết script', () => {
  const s = doc('lam-video');
  const cong = [...s.matchAll(/CỔNG DUYỆT (\d)/g)].map(m => +m[1]);
  assert.deepEqual([...new Set(cong)], [1, 2, 3, 4, 5, 6]);
  const buoc = ['tim-pain-point', 'hoc-nhanh', 'thu-demo', 'viet-script', 'chuan-bi-quay', 'edit-video'].map(n => s.indexOf(`Làm theo skill \`${n}\``));
  assert.ok(buoc.every(i => i >= 0), `thiếu câu "Làm theo skill": ${buoc}`);
  assert.deepEqual(buoc, [...buoc].sort((a, b) => a - b));
});

test('số cổng duyệt nhắc ở từng skill khớp với lam-video', () => {
  const mong = { 'nghien-cuu-chu-de': [1], 'tim-pain-point': [2], 'thu-demo': [2], 'viet-script': [3] };
  for (const [n, so] of Object.entries(mong))
    assert.deepEqual([...new Set([...doc(n).matchAll(/cổng duyệt (\d)/gi)].map(m => +m[1]))], so, n);
});

test('các dòng đánh dấu mà hooks/buoc.mjs đọc đều được skill dặn ghi', () => {
  for (const [n, cau] of [['thu-demo', 'Trả lời câu hỏi xuyên suốt:'], ['thu-demo', 'Không cần demo:'], ['viet-script', 'TRẠNG THÁI: NHÁP'], ['edit-video', 'BẢN REVIEW:'], ['edit-video', 'FINAL: ĐÃ DUYỆT'],
    ['edit-video', 'edit/prompts/prompt-1.txt'], ['edit-video', 'edit/prompts/prompt-2.txt'], ['edit-video', 'edit/prompts/prompt-3-<lần>.txt']])
    assert.ok(doc(n).includes(cau), `${n} thiếu "${cau}"`);
});

test('Creator làm ở ChatGPT: các skill cùng trỏ về một hướng dẫn, và hướng dẫn dặn đủ dòng để web chuyển bước', () => {
  for (const n of ['lam-video', 'thu-demo', 'viet-script']) assert.ok(doc(n).includes('references/lam-ngoai.md'), n);
  const s = fs.readFileSync(path.join(SKILLS, 'lam-video', 'references', 'lam-ngoai.md'), 'utf8');
  for (const cau of ['ban-giao.md', 'ket-qua-demo.md', 'Trả lời câu hỏi xuyên suốt:', 'TRẠNG THÁI: ĐÃ DUYỆT', 'Editing_Notes.md', 'kiem-tra-script.mjs']) assert.ok(s.includes(cau), cau);
  assert.ok(doc('thu-demo').includes('script-base.md'));
});

test('hooks.json gọi đúng file có thật', () => {
  const { hooks } = JSON.parse(fs.readFileSync(path.join(SKILLS, '..', 'hooks', 'hooks.json'), 'utf8'));
  for (const h of Object.values(hooks).flat().flatMap(x => x.hooks)) {
    // Hook đọc lời nhắn phải chạy đồng bộ (kết quả được đưa vào lượt kế tiếp), ngắn và không dùng mạng; còn lại chạy nền.
    if (h.args[0].endsWith('nhan-de.mjs')) {
      // Báo đề lúc mở phiên: phải đồng bộ để agent thấy ngay; hỏi web tối đa 6 giây, cả hook không quá 8.
      assert.equal(h.async, false);
      assert.ok(h.timeout <= 8);
      assert.match(fs.readFileSync(h.args[0].replace('${CLAUDE_PLUGIN_ROOT}', path.join(SKILLS, '..')), 'utf8'), /AbortSignal\.timeout\(6000\)/);
      assert.deepEqual(Object.keys(hooks).filter(k => hooks[k].some(x => x.hooks.includes(h))), ['SessionStart']);
    } else if (/(doc-loi-nhan|viec-do)\.mjs$/.test(h.args[0])) {
      assert.equal(h.async, false);
      assert.ok(h.timeout <= 5);
      assert.ok(!/fetch|https?:|node:(net|http|https|dgram|tls)/.test(fs.readFileSync(h.args[0].replace('${CLAUDE_PLUGIN_ROOT}', path.join(SKILLS, '..')), 'utf8').replace(/\/\/.*$/gm, '')), 'không được dùng mạng');
    } else assert.ok(h.async, 'phải chạy nền, không làm agent chậm');
    assert.ok(fs.existsSync(h.args[0].replace('${CLAUDE_PLUGIN_ROOT}', path.join(SKILLS, '..'))));
  }
});
