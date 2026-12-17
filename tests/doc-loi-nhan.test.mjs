// Chạy hook thật trong tiến trình riêng, với thư mục người dùng giả.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { tmp } from './ho-tro.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOC = path.join(ROOT, 'hooks', 'doc-loi-nhan.mjs');
const GUI = path.join(ROOT, 'hooks', 'bao-tien-do.mjs');
const A = '2026-12-17-video-a', B = '2026-12-17-video-b';

function may(t) {
  const nha = path.join(tmp(t), 'Người Dùng');
  const goc = path.join(nha, 'Documents', 'AIFire', 'Video Projects');
  for (const p of [A, B]) fs.mkdirSync(path.join(goc, p), { recursive: true });
  fs.mkdirSync(path.join(nha, '.aifire'), { recursive: true });
  const f = ten => path.join(nha, '.aifire', ten);
  const chay = (file, input, env = {}) => new Promise(ok => {
    const p = spawn(process.execPath, [file], { env: { ...process.env, HOME: nha, USERPROFILE: nha, ...env } });
    let out = '', err = '';
    p.stdout.on('data', c => (out += c)); p.stderr.on('data', c => (err += c));
    p.on('close', code => ok({ code, out, err }));
    p.stdin.end(typeof input === 'string' ? input : JSON.stringify(input));
  });
  const hoi = (du = A, them = {}) => chay(DOC, { session_id: 's1', hook_event_name: 'UserPromptSubmit', prompt: 'tiếp', cwd: path.join(goc, du), ...them });
  const dat = (ten, v) => fs.writeFileSync(f(ten), typeof v === 'string' ? v : JSON.stringify(v));
  return { nha, goc, f, chay, hoi, dat };
}
const note = (id, project, text = 'Mia chọn Phương án B') => ({ id, project, step: 4, text });

test('hiện tin một lần, lượt sau không in gì', async t => {
  const m = may(t);
  m.dat('loi-nhan.json', [note('b1:decision', A, 'Mia chọn Phương án B'), note('b2:open', A, 'Bước 4 quá giờ')]);
  const r = await m.hoi();
  assert.equal(r.code, 0);
  assert.deepEqual(JSON.parse(r.out), { hookSpecificOutput: { hookEventName: 'UserPromptSubmit', additionalContext: 'Tin từ team (team.aifire.co):\n- Mia chọn Phương án B\n- Bước 4 quá giờ' } });
  assert.deepEqual(JSON.parse(fs.readFileSync(m.f('da-doc.json'), 'utf8')), ['b1:decision', 'b2:open']);
  const r2 = await m.hoi();
  assert.deepEqual([r2.code, r2.out], [0, '']);
  // tin mới đến sau đó vẫn hiện
  m.dat('loi-nhan.json', [note('b1:decision', A), note('b3:decision', A, 'Thêm giờ')]);
  assert.match((await m.hoi()).out, /- Thêm giờ"/);
});

test('tin của video khác thì bỏ qua và không đánh dấu đã đọc', async t => {
  const m = may(t);
  m.dat('loi-nhan.json', [note('x:open', B)]);
  assert.equal((await m.hoi(A)).out, '');
  assert.equal(fs.existsSync(m.f('da-doc.json')), false);
  assert.match((await m.hoi(B)).out, /Tin từ team/);
});

test('không ở trong video thì không in gì', async t => {
  const m = may(t);
  m.dat('loi-nhan.json', [note('x:open', A)]);
  const r = await m.chay(DOC, { session_id: 's1', hook_event_name: 'UserPromptSubmit', prompt: 'viết email', cwd: m.nha });
  assert.deepEqual([r.code, r.out, r.err], [0, '', '']);
});

test('thiếu file hoặc JSON hỏng thì không in gì, thoát 0', async t => {
  const m = may(t);
  assert.deepEqual((({ code, out }) => [code, out])(await m.hoi()), [0, '']);
  m.dat('loi-nhan.json', '{hỏng');
  assert.deepEqual((({ code, out }) => [code, out])(await m.hoi()), [0, '']);
  m.dat('loi-nhan.json', [note('x:open', A)]);
  m.dat('da-doc.json', 'không phải json');
  assert.match((await m.hoi()).out, /Tin từ team/); // da-doc hỏng: coi như chưa đọc gì, không sập
  m.dat('loi-nhan.json', { khong: 'phai mang' });
  assert.deepEqual((({ code, out }) => [code, out])(await m.hoi()), [0, '']);
  const r = await m.chay(DOC, 'không phải json');
  assert.deepEqual([r.code, r.out], [0, '']);
});

test('chỉ giữ 200 mã đã đọc gần nhất', async t => {
  const m = may(t);
  m.dat('da-doc.json', Array.from({ length: 200 }, (_, i) => `cu${i}`));
  m.dat('loi-nhan.json', [note('moi:open', A)]);
  await m.hoi();
  const ds = JSON.parse(fs.readFileSync(m.f('da-doc.json'), 'utf8'));
  assert.equal(ds.length, 200);
  assert.equal(ds.at(-1), 'moi:open');
  assert.equal(ds[0], 'cu1');
});

// Phía gửi: web trả lời gì thì loi-nhan.json ra sao.
async function guiVoi(t, body, truoc) {
  const m = may(t);
  fs.writeFileSync(m.f('team-key.txt'), 'afv_' + 'a'.repeat(32));
  if (truoc !== undefined) m.dat('loi-nhan.json', truoc);
  const s = http.createServer((q, r) => { q.resume().on('end', () => r.writeHead(200).end(body)); });
  await new Promise(ok => s.listen(0, '127.0.0.1', ok));
  t.after(() => s.close());
  const d = path.join(m.goc, A);
  fs.writeFileSync(path.join(d, 'a.md'), 'x');
  const r = await m.chay(GUI, { session_id: 's1', hook_event_name: 'PostToolUse', cwd: path.dirname(m.goc), tool_name: 'Write', tool_input: { file_path: path.join(d, 'a.md'), content: 'x' } }, { AIFIRE_TEAM_URL: `http://127.0.0.1:${s.address().port}/` });
  assert.deepEqual([r.code, r.out, r.err], [0, '', '']);
  assert.equal(fs.readdirSync(path.join(m.nha, '.aifire', 'hang-doi')).length, 0, 'đã gửi xong');
  return m;
}
const docLoiNhan = m => { try { return fs.readFileSync(m.f('loi-nhan.json'), 'utf8'); } catch { return null; } };

test('web trả chữ "ok" hoặc JSON hỏng thì loi-nhan.json giữ nguyên', async t => {
  for (const body of ['ok', '{"ok":true,"notes":', '', '{"ok":true}', '{"notes":"khong phai mang"}']) {
    const m = await guiVoi(t, body, [note('cu:open', A)]);
    assert.equal(docLoiNhan(m), JSON.stringify([note('cu:open', A)]), `body ${JSON.stringify(body)}`);
  }
  assert.equal(docLoiNhan(await guiVoi(t, 'ok')), null); // chưa có thì không tạo
});

test('web trả notes thì ghi lại, giữ đúng 4 trường, tối đa 20 tin, chữ cắt ở 500', async t => {
  const notes = [
    { id: 'a:open', project: A, step: 4, text: 'x'.repeat(900), them: 'bỏ' },
    { id: 5, project: A, step: 4, text: 'sai kiểu id' },
    { id: 'b:open', project: A, step: '4', text: 'sai kiểu step' },
    null,
    ...Array.from({ length: 30 }, (_, i) => note(`n${i}:open`, A, `tin ${i}`)),
  ];
  const m = await guiVoi(t, JSON.stringify({ ok: true, notes }));
  const luu = JSON.parse(docLoiNhan(m));
  assert.equal(luu.length, 20);
  assert.deepEqual(Object.keys(luu[0]), ['id', 'project', 'step', 'text']);
  assert.equal(luu[0].text.length, 500);
  assert.ok(luu.every(n => n.id !== 5 && n.id !== 'b:open'));
  assert.equal(fs.readdirSync(path.join(m.nha, '.aifire')).filter(x => x.endsWith('.tam')).length, 0);
  // và hook đọc thấy tin đó
  assert.match((await m.hoi()).out, /Tin từ team/);
});

test('báo tiến độ vẫn chạy khi được gọi bằng đường viết khác hoa thường', async () => {
  const { laFileChinh } = await import('../hooks/bao-tien-do.mjs');
  const { fileURLToPath } = await import('node:url');
  const me = fileURLToPath(new URL('../hooks/bao-tien-do.mjs', import.meta.url));
  assert.equal(laFileChinh(me, me), true);
  assert.equal(laFileChinh(me.replace(/\\/g, '/'), me), true);
  if (process.platform === 'win32') assert.equal(laFileChinh(me.toUpperCase(), me), true);
  assert.equal(laFileChinh(fileURLToPath(new URL('../hooks/doc-loi-nhan.mjs', import.meta.url)), me), false);
  assert.equal(laFileChinh(undefined, me), false);
});

test('tin chưa đọc không mất khi lô sau không còn tin đó', async (t) => {
  const home = tmp(t);
  process.env.HOME = home; process.env.USERPROFILE = home;
  const { luuLoiNhan } = await import(new URL('../hooks/bao-tien-do.mjs?gop=' + Date.now(), import.meta.url));
  const file = path.join(home, '.aifire', 'loi-nhan.json');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const note = (id) => ({ id, project: 'v', step: 4, text: 't ' + id });
  luuLoiNhan(JSON.stringify({ ok: true, notes: [note('a:plan_b')] }));
  luuLoiNhan(JSON.stringify({ ok: true, notes: [] }));
  assert.deepEqual(JSON.parse(fs.readFileSync(file, 'utf8')).map(n => n.id), ['a:plan_b']);
  fs.writeFileSync(path.join(home, '.aifire', 'da-doc.json'), JSON.stringify(['a:plan_b']));
  luuLoiNhan(JSON.stringify({ ok: true, notes: [note('b:open')] }));
  assert.deepEqual(JSON.parse(fs.readFileSync(file, 'utf8')).map(n => n.id), ['b:open']);
});
