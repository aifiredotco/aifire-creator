import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { chay, docJson, tmp } from './ho-tro.mjs';

const ngay = n => new Date(Date.now() - n * 864e5).toISOString();
const rss = titles => `<feed><title>Kênh</title>${titles.map((t, i) => `<entry><yt:videoId>v${i}</yt:videoId><title>${t}</title><link rel="alternate" href="https://www.youtube.com/watch?v=v${i}"/><published>${ngay(5)}</published><media:statistics views="100"/></entry>`).join('')}</feed>`;

// feeds: handle -> { status, body }
function quet(t, feeds) {
  const cwd = tmp(t), handles = Object.keys(feeds);
  const id = h => 'UC' + String(handles.indexOf(h)).padStart(22, '0');
  fs.writeFileSync(path.join(cwd, 'kenh.md'), handles.map(h => `- @${h}`).join('\n'));
  const byId = Object.fromEntries(handles.map(h => [id(h), feeds[h]]));
  const pages = Object.fromEntries(handles.map(h => [h, `<link rel="canonical" href="https://www.youtube.com/channel/${id(h)}"`]));
  const r = chay('nghien-cuu-chu-de/scripts/youtube-outliers.mjs', ['--channels', 'kenh.md', '--out', 'y.json', '--cache', 'c.json'], {
    cwd, giaLap: `const F=${JSON.stringify(byId)},P=${JSON.stringify(pages)};
globalThis.fetch = async u => { u = new URL(u); const c = u.searchParams.get('channel_id');
  return c ? new Response(F[c].body, { status: F[c].status }) : new Response(P[u.pathname.slice(2)]); };` });
  return { ...r, json: docJson(path.join(cwd, 'y.json')) };
}
const tot = { status: 200, body: rss(['Video A']) };

test('RSS trả lỗi HTTP: tính là kênh lỗi, kênh khác vẫn quét', t => {
  const r = quet(t, { tot, hong: { status: 500, body: 'Error' } });
  assert.equal(r.code, 0, r.err);
  assert.equal(r.json.channels_ok, 1);
  assert.equal(r.json.failed.length, 1);
  assert.match(r.json.failed[0], /@hong.*500/);
  assert.equal(r.json.outliers.length, 1);
});

test('RSS trả 200 nhưng không phải feed cũng là kênh lỗi', t => {
  const r = quet(t, { tot, hong: { status: 200, body: '<html>captcha</html>' } });
  assert.equal(r.json.channels_ok, 1);
});

test('kênh có feed rỗng không phải kênh lỗi', t => {
  const r = quet(t, { trong: { status: 200, body: rss([]) } });
  assert.equal(r.code, 0);
  assert.equal(r.json.channels_ok, 1);
});

test('mọi kênh đều lỗi: thoát với mã lỗi và nói không được kết luận về nhu cầu', t => {
  const r = quet(t, { hong: { status: 500, body: '' } });
  assert.equal(r.code, 1);
  assert.match(r.all, /không được kết luận/i);
});

test('cờ quảng cáo: bắt hashtag và câu tài trợ, không bắt tin hợp tác', t => {
  const mong = { 'I tried this tool #ad': true, 'New phone #partner': true, 'Build fast #sponsored': true, 'My setup (sponsored)': true,
    'OpenAI partners with Microsoft': false, 'Your AI partner for coding': false, 'Testing #adobe firefly': false };
  const r = quet(t, { k: { status: 200, body: rss(Object.keys(mong)) } });
  assert.deepEqual(Object.fromEntries(r.json.outliers.map(v => [v.title, v.maybe_paid])), mong);
});
