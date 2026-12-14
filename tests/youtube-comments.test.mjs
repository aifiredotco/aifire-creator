import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { chay, docJson, tmp } from './ho-tro.mjs';

const V = ['AAAAAAAAAAA', 'BBBBBBBBBBB', 'CCCCCCCCCCC'];
const loi = (code, reason, status, detail) => ({ status: code, body: { error: { code, errors: [{ reason }], status, ...(detail ? { details: [{ reason: detail }] } : {}) } } });
const thread = (id, text) => ({ id, snippet: { totalReplyCount: 0, topLevelComment: { snippet: { authorDisplayName: id, authorChannelId: { value: id }, textOriginal: text, likeCount: 5, publishedAt: '2026-11-05T00:00:00Z' } } } });
const trang = (texts, next) => ({ status: 200, body: { items: texts.map((x, i) => thread(x.slice(0, 8) + i, x)), ...(next ? { nextPageToken: next } : {}) } });

// threads: video -> danh sách phản hồi theo thứ tự trang. videos: phản hồi của endpoint videos (mặc định thành công).
function chayComment(t, { threads = {}, videos, titles = [], args = [] }) {
  const cwd = tmp(t);
  const info = { status: 200, body: { items: V.map((id, i) => ({ id, snippet: { title: titles[i] || 'Video ' + id, channelTitle: 'K', channelId: 'kenh' + i, publishedAt: '2026-11-01T00:00:00Z' }, statistics: { viewCount: '10', commentCount: String(9 - i) } })) } };
  const r = chay('tim-pain-point/scripts/youtube-comments.mjs', [...V.flatMap(v => ['--video', v]), '--out', 'r/comments.json', ...args], {
    cwd, env: { YOUTUBE_API_KEY: 'key-gia' }, giaLap: `const T=${JSON.stringify(threads)},I=${JSON.stringify(videos || info)};
const R = x => new Response(JSON.stringify(x.body), { status: x.status });
globalThis.fetch = async u => { u = new URL(u);
  if (u.pathname.endsWith('/videos')) return R(I);
  const q = T[u.searchParams.get('videoId')]; console.error('GOI ' + u.searchParams.get('videoId')); return R(q.shift()); };` });
  const f = n => path.join(cwd, 'r', n);
  return { ...r, coFile: n => fs.existsSync(f(n)), json: () => docJson(f('comments.json')), raw: () => docJson(f('comments.raw.json')), md: () => fs.readFileSync(f('comments.md'), 'utf8') };
}
const HOI = 'How do I fix Chrome not found when rendering?';

test('một video lỗi: giữ comment các video khác và ghi rõ video lỗi', t => {
  const r = chayComment(t, { threads: { [V[0]]: [trang([HOI])], [V[1]]: [loi(400, 'processingFailure')], [V[2]]: [trang(['Why does the export step fail every time?'])] } });
  assert.equal(r.code, 0, r.err);
  assert.equal(r.json().comments.length, 2);
  assert.deepEqual(r.json().errors, [{ video: V[1], reason: 'processingFailure' }]);
  assert.match(r.md(), /Chưa đọc (hết|được) comment/);
  assert.match(r.all, /Video BBBBBBBBBBB/);
});

test('hết hạn mức giữa chừng: giữ phần đã tải, không gọi tiếp', t => {
  const r = chayComment(t, { threads: { [V[0]]: [trang([HOI])], [V[1]]: [loi(403, 'quotaExceeded')], [V[2]]: [] } });
  assert.equal(r.code, 0, r.err);
  assert.equal(r.raw().threads[V[0]].length, 1);
  assert.deepEqual(r.json().errors.map(e => e.video), [V[1], V[2]]);
  assert.doesNotMatch(r.err, /GOI CCCCCCCCCCC/);
  assert.match(r.all, /hết hạn mức/i);
});

test('lỗi ở trang 2: giữ comment trang 1 của video đó', t => {
  const r = chayComment(t, { args: ['--per-video', '200'], threads: { [V[0]]: [trang([HOI], 'p2'), loi(500, 'backendError')], [V[1]]: [trang([])], [V[2]]: [trang([])] } });
  assert.equal(r.code, 0, r.err);
  assert.equal(r.json().comments.length, 1);
  assert.equal(r.json().errors.length, 1);
});

test('mọi video đều lỗi: dừng và báo lỗi, không ghi file rỗng', t => {
  const r = chayComment(t, { threads: Object.fromEntries(V.map(v => [v, [loi(403, 'quotaExceeded')]])) });
  assert.equal(r.code, 1);
  assert.match(r.err, /hết hạn mức/i);
  assert.equal(r.coFile('comments.json'), false);
});

test('video tắt comment không bị tính là lỗi', t => {
  const r = chayComment(t, { threads: { [V[0]]: [trang([HOI])], [V[1]]: [loi(403, 'commentsDisabled', 'PERMISSION_DENIED')], [V[2]]: [trang([])] } });
  assert.equal(r.code, 0, r.err);
  assert.deepEqual(r.json().errors, []);
  assert.equal(r.json().videos.find(v => v.id === V[1]).comments_disabled, true);
});

test('key sai: in hướng dẫn tiếng Việt (phản hồi thật của Google)', t => {
  const r = chayComment(t, { videos: loi(400, 'badRequest', 'INVALID_ARGUMENT', 'API_KEY_INVALID') });
  assert.equal(r.code, 1);
  assert.match(r.err, /API key không hợp lệ/);
});

test('key bị giới hạn API: in hướng dẫn sửa API restrictions', t => {
  const r = chayComment(t, { videos: loi(403, 'forbidden', 'PERMISSION_DENIED', 'API_KEY_SERVICE_BLOCKED') });
  assert.match(r.err, /API restrictions/);
});

test('lọc seeding: câu hỏi lỗi có nhắc tên miền được giữ, quảng cáo bị loại', t => {
  const mong = {
    'Why does my n8n.io webhook keep failing with error 500?': 'huu-ich',
    'I get an error on http://localhost:3000 after the install step': 'huu-ich',
    'Visit cheapaccounts.com for the best premium accounts today': 'nghi-seeding',
    'This fixed my error, see https://spam.example/abc for the tool': 'nghi-seeding',
    'Contact him on telegram, he can help with any problem': 'nghi-seeding',
  };
  const r = chayComment(t, { threads: { [V[0]]: [trang(Object.keys(mong))], [V[1]]: [trang([])], [V[2]]: [trang([])] } });
  assert.deepEqual(Object.fromEntries(r.json().comments.map(c => [c.text, c.group])), mong);
  assert.match(r.md(), /n8n\.io.*nhắc tên miền/);
});

test('--chu-de: video khác chủ đề không cộng vào số chính và nằm ở cuối', t => {
  const r = chayComment(t, { titles: ['Seedream review', 'Nano-Banana 3 test', 'NANO BANANA 3 guide'], args: ['--chu-de', 'nano banana 3'],
    threads: Object.fromEntries(V.map(v => [v, [trang([`${v} the export step keeps failing for me`])]])) });
  assert.equal(r.code, 0, r.err);
  assert.deepEqual(r.json().videos.map(v => v.on_topic), [false, true, true]);
  assert.equal(r.json().totals.videos, 2);
  assert.equal(r.json().totals.co_van_de, 2);
  assert.deepEqual(r.json().totals.lan_can, { videos: 1, comments: 1, co_van_de: 1 });
  assert.ok(r.md().indexOf('# Lân cận') > 0);
  assert.ok(r.md().indexOf('Seedream review') > r.md().indexOf('# Lân cận'));
  assert.ok(r.md().indexOf('NANO BANANA 3 guide') < r.md().indexOf('# Lân cận'));
});

test('--chu-de không khớp video nào: cảnh báo, không im lặng báo 0', t => {
  const r = chayComment(t, { args: ['--chu-de', 'remotion'], threads: Object.fromEntries(V.map(v => [v, [trang([HOI])]])) });
  assert.match(r.all, /không có video nào khớp/i);
  assert.match(r.md(), /không có video nào khớp/i);
});

test('không truyền --chu-de: mọi video đều đúng chủ đề, không có nhóm lân cận', t => {
  const r = chayComment(t, { threads: { [V[0]]: [trang([HOI])], [V[1]]: [trang([])], [V[2]]: [trang([])] } });
  assert.deepEqual(r.json().videos.map(v => v.on_topic), [true, true, true]);
  assert.doesNotMatch(r.md(), /Lân cận/);
});

test('comment chỉ có dấu hỏi là câu hỏi, không phải vấn đề', t => {
  const r = chayComment(t, { threads: { [V[0]]: [trang(['Which model did you use in this video?', HOI])], [V[1]]: [trang([])], [V[2]]: [trang([])] } });
  assert.deepEqual(r.json().comments.map(c => [c.question, c.problem]), [[true, false], [false, true]]);
  assert.equal(r.json().totals.cau_hoi, 1);
  assert.match(r.md(), /### Câu hỏi \(1\)/);
});

test('câu hỏi có nhắc tên miền vẫn được giữ', t => {
  const r = chayComment(t, { threads: { [V[0]]: [trang(['Is this one better than n8n.io for beginners?'])], [V[1]]: [trang([])], [V[2]]: [trang([])] } });
  assert.equal(r.json().comments[0].group, 'huu-ich');
});

test('--chu-de so theo từ trọn vẹn', t => {
  const khop = (titles, cum) => chayComment(t, { titles, args: ['--chu-de', cum], threads: Object.fromEntries(V.map(v => [v, [trang([HOI])]])) }).json().videos.map(v => v.on_topic);
  assert.deepEqual(khop(['n8n workflow', 'Google Flow: full guide', 'FLOW!'], 'flow'), [false, true, true]);
  assert.deepEqual(khop(['Claude Code tips', 'Learn C++ fast', 'C++'], 'C++'), [false, true, true]);
  assert.deepEqual(khop(['Custom GPTs are ending', 'custom gpt', 'ChatGPT'], 'custom gpt'), [true, true, false]);
});
test('--chu-de chỉ có ký hiệu: báo lỗi, không chạy', t => {
  const r = chayComment(t, { args: ['--chu-de', '???'], threads: Object.fromEntries(V.map(v => [v, [trang([HOI])]])) });
  assert.equal(r.code, 1);
  assert.match(r.err, /--chu-de/);
});
