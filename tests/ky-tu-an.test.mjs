// Ghi file bằng công cụ hiểu "\b", "\v" là ký tự điều khiển sẽ làm hỏng regex và đường dẫn Windows mà mắt không thấy.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

test('không file nào chứa ký tự điều khiển ẩn', () => {
  const files = ['README.md', ...['skills', 'tests', '.claude-plugin'].flatMap(d =>
    fs.readdirSync(path.join(ROOT, d), { recursive: true }).map(f => path.join(d, f)))]
    .filter(f => /\.(md|mjs|json|txt)$/.test(f));
  const hong = files.flatMap(f => fs.readFileSync(path.join(ROOT, f), 'utf8').split('\n')
    .flatMap((l, i) => (/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(l) ? [`${f}:${i + 1}`] : [])));
  assert.deepEqual(hong, []);
});
