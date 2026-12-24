import test from 'node:test';
import assert from 'node:assert/strict';
import { chay, tmp } from './ho-tro.mjs';

const ma = ngayTruoc => String((BigInt(Date.now() - ngayTruoc * 86_400_000) - 1288834974657n) << 22n);
const x = (t, args) => chay('nghien-cuu-chu-de/scripts/ngay-bai-x.mjs', args, { cwd: tmp(t), giaLap: '' });

test('ngày đăng tính từ link: đúng với bài thật', t =>
  assert.match(x(t, ['--days', '99999', 'https://x.com/xai/status/1975607901571199086']).out, /08\/10\/2025 \| \d+ ngày trước \| @xai/)); // 07/10 17:03 UTC = 08/10 giờ Việt Nam
test('tách bài mới và bài cũ, mới nhất trước, bỏ link trùng', t => {
  const [a, b, c] = [2, 10, 90].map(ma);
  const r = x(t, [`https://x.com/u/status/${b}`, `https://twitter.com/u/article/${a}?s=20`, `x.com/u/status/${b}/photo/1`, `https://x.com/i/status/${c}`, 'https://example.com/1']);
  assert.equal(r.code, 0, r.all);
  assert.match(r.out, new RegExp(`CÒN MỚI \\(trong 30 ngày\\): 2\\n.*\\| 2 ngày trước \\|.*${a}\\n.*\\| 10 ngày trước \\|.*${b}\\nQUÁ CŨ, bỏ: 1\\n.*\\(không rõ\\).*${c}`));
  assert.match(r.out, /Không phải link bài trên X: https:\/\/example\.com\/1/);
});
test('không có link: chỉ cách dùng', t => assert.equal(x(t, []).code, 2));
