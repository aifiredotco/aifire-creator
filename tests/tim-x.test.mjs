import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { chay, tmp } from './ho-tro.mjs';

const link = (t, args) => chay('nghien-cuu-chu-de/scripts/link-tim-x.mjs', args, { cwd: tmp(t), giaLap: '' });
const cau = out => [...out.matchAll(/https:\S+/g)].map(m => new URL(m[0]).searchParams);

test('link tìm X: bài hot và bài mới nhất, bỏ tài khoản chính thức', t => {
  const r = link(t, ['--tool', 'Sonnet 5.6', '--tool', 'Opus 5.6', '--bo', '@claudeai', '--bo', 'AnthropicAI', '--days', '14']);
  assert.equal(r.code, 0, r.all);
  const [hot, moi, thua] = cau(r.out);
  const ngay = d => new Date(Date.now() - d * 86_400_000).toISOString().slice(0, 10);
  assert.equal(hot.get('f'), 'top');
  assert.ok(hot.get('q').startsWith('("Sonnet 5.6" OR "Opus 5.6") ("I built"'), hot.get('q'));
  assert.match(hot.get('q'), /-from:claudeai -from:AnthropicAI -filter:replies lang:en/);
  assert.ok(hot.get('q').endsWith(`since:${ngay(14)}`));
  assert.equal(moi.get('f'), 'live');
  assert.ok(moi.get('q').endsWith(`since:${ngay(2)}`));
  assert.equal(thua, undefined);
});
test('link tìm X: thêm việc của người xem, dấu nháy và ký tự lạ không làm hỏng link', t => {
  const q = cau(link(t, ['--tool', 'A "B" & C', '--viec', 'spreadsheet']).out)[2].get('q');
  assert.ok(q.startsWith('"A B & C" "spreadsheet" min_faves:10'), q);
});
test('link tìm X: thiếu tool, số ngày sai, tài khoản sai thì chỉ cách dùng', t => {
  for (const a of [[], ['--tool', 'x', '--days', '0'], ['--tool', 'x', '--days', 'abc'], ['--tool', 'x', '--bo', 'a b']]) assert.equal(link(t, a).code, 2, a.join(' '));
});

// Trang X giả, chỉ có những thứ script đọc.
const MA = fs.readFileSync(new URL('../skills/nghien-cuu-chu-de/scripts/doc-trang-x.js', import.meta.url), 'utf8');
const bai = ({ ma, nhan, chu = '', gio = 1, hinh = false }) => ({
  querySelector: s => (s.includes('time') ? (ma ? { dateTime: new Date(Date.now() - gio * 3_600_000).toISOString(), closest: () => ({ getAttribute: () => `/u/status/${ma}` }) } : null) : hinh ? {} : null),
  querySelectorAll: s => (s.includes('tweetText') ? [{ innerText: chu }] : [{ getAttribute: () => nhan }]),
});
const trang = () => { const w = { window: {}, location: { pathname: '/search', search: '?q=1' }, bai: [] }; w.document = { querySelectorAll: () => w.bai }; return { w, doc: () => [...vm.runInNewContext(MA, w)] }; };

test('đọc trang X: đủ số, bỏ quảng cáo, cộng dồn khi cuộn, nhiều người xem lên trước', () => {
  const { w, doc } = trang();
  w.bai = [
    bai({ ma: '1', nhan: '27 replies, 71 reposts, 1,562 likes, 881 bookmarks', chu: 'I built\n a thing', hinh: true }),
    bai({ nhan: '9 likes', chu: 'quảng cáo' }),
    bai({ ma: '2', nhan: '1 reply, 1 like, 256,589 views', chu: 'dài '.repeat(400), gio: 30 }),
  ];
  const lan1 = doc();
  assert.equal(lan1[0], '2 bài');
  assert.match(lan1[1], /status\/2 \| .*\(30 giờ trước\) \| xem 256589 \| thích 1 \| comment 1 \| lưu 0 \| không hình/);
  assert.match(lan1[2], /status\/1 \| .*\| xem mở bài mới thấy \| thích 1562 \| comment 27 \| lưu 881 \| có hình\/video \| I built a thing$/);
  assert.ok(lan1.every(d => d.length < 1000)); // công cụ trình duyệt cắt chuỗi quá 1.000 ký tự
  w.bai = [bai({ ma: '3', nhan: '', chu: '' })];
  assert.equal(doc()[0], '3 bài');
  w.location = { pathname: '/u/status/1', search: '' }; // sang trang khác thì đếm lại
  assert.equal(doc()[0], '1 bài');
});
