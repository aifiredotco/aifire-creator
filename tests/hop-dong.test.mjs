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
