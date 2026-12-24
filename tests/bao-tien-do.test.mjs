// Chạy hook thật trong tiến trình riêng, với máy chủ giả và thư mục người dùng giả.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { docJson, tmp } from './ho-tro.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const HOOK = path.join(ROOT, 'hooks', 'bao-tien-do.mjs');
const MA = 'afv_' + 'a'.repeat(32);

async function may(t, { ma = MA } = {}) {
  const nha = path.join(tmp(t), 'Người Dùng Evie');
  const goc = path.join(nha, 'Documents', 'AIFire', 'Video Projects');
  fs.mkdirSync(path.join(nha, '.aifire'), { recursive: true });
  fs.mkdirSync(goc, { recursive: true });
  if (ma) fs.writeFileSync(path.join(nha, '.aifire', 'team-key.txt'), ma + '\r\n');
  const web = { status: 200, goi: [] };
  const s = http.createServer((q, r) => {
    let b = '';
    q.on('data', c => (b += c)).on('end', () => { web.goi.push({ auth: q.headers.authorization, raw: b, ...JSON.parse(b) }); r.writeHead(web.status).end(); });
  });
  await new Promise(ok => s.listen(0, '127.0.0.1', ok));
  t.after(() => s.close());
  const chay = (hook_event_name, them = {}) => new Promise(ok => {
    const p = spawn(process.execPath, [HOOK], { env: { ...process.env, HOME: nha, USERPROFILE: nha, AIFIRE_TEAM_URL: web.url ?? `http://127.0.0.1:${s.address().port}/` } });
    let out = '';
    p.stdout.on('data', c => (out += c)); p.stderr.on('data', c => (out += c));
    p.on('close', code => { assert.equal(code, 0); assert.equal(out, '', 'hook không được in gì'); ok(); });
    p.stdin.end(JSON.stringify({ session_id: 'phien-1', cwd: path.dirname(goc), hook_event_name, ...them }));
  });
  const duAn = (ten, files = {}, ngayTruoc = 0) => {
    const d = path.join(goc, ten);
    fs.mkdirSync(d, { recursive: true });
    for (const [f, noiDung] of Object.entries(files)) {
      fs.mkdirSync(path.dirname(path.join(d, f)), { recursive: true });
      fs.writeFileSync(path.join(d, f), noiDung);
      const luc = new Date(Date.now() - ngayTruoc * 86_400_000);
      fs.utimesSync(path.join(d, f), luc, luc);
    }
    return d;
  };
  const hetLoi = () => fs.rmSync(path.join(nha, '.aifire', 'gui-loi'), { force: true });
  const cho = () => { try { return fs.readdirSync(path.join(nha, '.aifire', 'hang-doi')).length; } catch { return 0; } };
  return { nha, goc, web, chay, duAn, hetLoi, cho, nhan: () => web.goi.flatMap(g => g.events) };
}
const ghi = f => ({ tool_name: 'Write', tool_input: { file_path: f, content: 'NỘI DUNG BÍ MẬT' } });
const doc = f => ({ tool_name: 'Read', tool_input: { file_path: f } });
const SCRIPT_NHAP = { 'de-xuat-chu-de.md': '## 1. Video X — 70/100\n', 'huong-noi-dung.md': 'Trạng thái: ĐÃ DUYỆT\nKhông cần demo: tin tức\n', 'Script.txt': 'TRẠNG THÁI: NHÁP\n' };

test('chưa nối máy thì không gửi và không ghi gì', async t => {
  const m = await may(t, { ma: null });
  await m.chay('PostToolUse', ghi(path.join(m.duAn('2026-12-17-x'), 'a.md')));
  assert.equal(m.web.goi.length, 0);
  assert.deepEqual(fs.readdirSync(path.join(m.nha, '.aifire')), []);
});

test('phiên không liên quan tới video thì không gửi gì', async t => {
  const m = await may(t);
  await m.chay('UserPromptSubmit', { prompt: 'viết email', cwd: m.nha });
  await m.chay('PostToolUse', { cwd: m.nha, ...ghi(path.join(m.nha, 'thu.txt')) });
  await m.chay('Stop', { cwd: m.nha });
  assert.equal(m.web.goi.length, 0);
});

test('"làm tiếp": tin gửi trước khi biết video nào được gửi bù, đúng giờ, đúng bước', async t => {
  const m = await may(t);
  const d = m.duAn('2026-12-17-video-x', SCRIPT_NHAP);
  const truoc = Date.now();
  await m.chay('UserPromptSubmit', { prompt: 'làm tiếp' });
  assert.equal(m.web.goi.length, 0);
  await m.chay('PostToolUse', doc(path.join(d, 'Script.txt')));
  const e = m.nhan();
  assert.deepEqual(e.map(x => [x.kind, x.turn, x.step, x.project, x.title]), [['agent', true, 4, '2026-12-17-video-x', 'Video X'], ['agent', false, 4, '2026-12-17-video-x', 'Video X']]);
  assert.ok(Date.parse(e[0].at) >= truoc && Date.parse(e[0].at) < Date.parse(e[1].at));
  assert.equal(m.web.goi[0].auth, `Bearer ${MA}`);
  assert.equal(m.web.goi[0].version, docJson(path.join(ROOT, '.claude-plugin', 'plugin.json')).version);
});

test('tin giữ lại từ lượt trước không bị tính cho video', async t => {
  const m = await may(t);
  const d = m.duAn('2026-12-17-x', SCRIPT_NHAP);
  await m.chay('UserPromptSubmit', { prompt: 'việc khác' });
  await m.chay('Stop');
  await m.chay('UserPromptSubmit', { prompt: 'làm tiếp' });
  await m.chay('PostToolUse', doc(path.join(d, 'Script.txt')));
  assert.equal(m.nhan().length, 2);
});

test('ghi file làm xong một bước: phần trước đó vẫn thuộc bước cũ', async t => {
  const m = await may(t);
  const d = m.duAn('2026-12-17-x', { 'de-xuat-chu-de.md': 'x' });
  await m.chay('UserPromptSubmit', { prompt: 'chọn số 2' });
  await m.chay('PostToolUse', ghi(path.join(d, 'de-xuat-chu-de.md')));
  assert.deepEqual(m.nhan().map(x => x.step), [1, 2]);
});

test('chỉ đọc dự án cũ để tham khảo thì không báo', async t => {
  const m = await may(t);
  const cu = m.duAn('2026-11-01-cu', SCRIPT_NHAP, 30);
  const xong = m.duAn('2026-12-15-xong', { 'Script.txt': 'TRẠNG THÁI: ĐÃ DUYỆT', 'edit/prompts/prompt-1.txt': '', 'edit/prompts/prompt-2.txt': '', 'edit/tien-do.md': 'FINAL: ĐÃ DUYỆT' });
  await m.chay('PostToolUse', doc(path.join(cu, 'Script.txt')));
  await m.chay('PostToolUse', doc(path.join(xong, 'Script.txt')));
  assert.equal(m.web.goi.length, 0);
  const moi = m.duAn('2026-12-17-moi', SCRIPT_NHAP);
  await m.chay('PostToolUse', ghi(path.join(moi, 'Script.txt')));
  await m.chay('PostToolUse', doc(path.join(cu, 'Script.txt')));
  assert.deepEqual([...new Set(m.nhan().map(x => x.project))], ['2026-12-17-moi']);
});

test('đang chờ ai', async t => {
  const m = await may(t);
  const d = m.duAn('2026-12-17-x', SCRIPT_NHAP);
  await m.chay('PostToolUse', ghi(path.join(d, 'Script.txt')));
  await m.chay('PreToolUse', { tool_name: 'AskUserQuestion', tool_input: {} });
  await m.chay('PostToolUse', { tool_name: 'AskUserQuestion', tool_input: {} });
  await m.chay('Stop', { background_tasks: [{ type: 'shell', status: 'running', command: 'ffmpeg' }] });
  await m.chay('Stop', { background_tasks: [] });
  await m.chay('UserPromptSubmit', { prompt: '<task-notification>xong</task-notification>' });
  await m.chay('PermissionRequest', { tool_name: 'Bash' });
  assert.deepEqual(m.nhan().map(x => x.kind), ['agent', 'creator', 'agent', 'creator', 'agent', 'creator']);
  assert.ok(m.nhan().every(x => x.turn === false), 'việc chạy nền báo về không phải Creator nhắn');
});

test('nhiều thao tác liền nhau chỉ gửi một tin mỗi phút; mỗi lần Creator nhắn đều được đếm', async t => {
  const m = await may(t);
  const d = m.duAn('2026-12-17-x', SCRIPT_NHAP);
  for (let i = 0; i < 4; i++) await m.chay('PostToolUse', ghi(path.join(d, 'Script.txt')));
  assert.equal(m.nhan().length, 1);
  for (let i = 0; i < 2; i++) await m.chay('UserPromptSubmit', { prompt: 'sửa lại' });
  assert.equal(m.nhan().filter(x => x.turn).length, 2);
});

test('tìm chủ đề khi chưa có thư mục dự án', async t => {
  const m = await may(t);
  const f = path.join(m.goc, '_research', '2026-12-17', 'de-xuat-chu-de.md');
  await m.chay('PostToolUse', ghi(f));
  assert.deepEqual(m.nhan().map(x => [x.project, x.step]), [[null, 1]]);
  const d = m.duAn('2026-12-17-x', { 'de-xuat-chu-de.md': 'x' });
  await m.chay('PostToolUse', ghi(path.join(d, 'de-xuat-chu-de.md')));
  assert.deepEqual(m.nhan().map(x => [x.project, x.kind]), [[null, 'agent'], [null, 'creator'], ['2026-12-17-x', 'agent']]);
  assert.equal(m.nhan()[2].session, m.nhan()[0].session, 'web dựa vào phiên để gộp hai phần');
});

const TIM = m => path.join(m.goc, '_research', '2026-12-24', 'de-xuat-chu-de.md');
test('cài bản mới giữa lúc tìm chủ đề: phiên mới ghi tiếp vào cùng thư mục thì vẫn là một lần tìm', async t => {
  const m = await may(t);
  const f = TIM(m);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, 'x');
  await m.chay('PostToolUse', ghi(f));
  await m.chay('SessionEnd');
  await m.chay('UserPromptSubmit', { session_id: 'phien-2', prompt: 'làm tiếp' });
  await m.chay('PostToolUse', { session_id: 'phien-2', ...ghi(f) });
  const d = m.duAn('2026-12-24-x', { 'de-xuat-chu-de.md': 'x' });
  await m.chay('PostToolUse', { session_id: 'phien-2', ...ghi(path.join(d, 'de-xuat-chu-de.md')) });
  assert.equal(new Set(m.nhan().map(x => x.session)).size, 1);
  assert.equal(m.nhan().at(-1).project, '2026-12-24-x');
});
test('tìm chủ đề khác ở thư mục khác: là lần tìm mới', async t => {
  const m = await may(t);
  const f = TIM(m), g = path.join(m.goc, '_research', '2026-12-24', 'chu-de-b', 'brief.md');
  for (const x of [f, g]) fs.mkdirSync(path.dirname(x), { recursive: true });
  fs.writeFileSync(f, 'x');
  await m.chay('PostToolUse', ghi(f));
  const file = fs.readdirSync(path.join(m.nha, '.aifire', 'phien')).map(n => path.join(m.nha, '.aifire', 'phien', n))[0];
  fs.writeFileSync(file, JSON.stringify({ ...docJson(file), luc: Date.now() - 3_600_000 })); // phiên cũ dừng một giờ trước
  fs.writeFileSync(g, 'x');
  await m.chay('PostToolUse', { session_id: 'phien-2', ...ghi(g) });
  assert.equal(new Set(m.nhan().map(x => x.session)).size, 2);
});

test('tìm chủ đề mới sau khi video trước đã quay: không cộng vào video trước', async t => {
  const m = await may(t);
  const d = m.duAn('2026-12-17-x', { 'Script.txt': 'TRẠNG THÁI: ĐÃ DUYỆT' });
  await m.chay('PostToolUse', ghi(path.join(d, 'Script.txt')));
  await m.chay('PostToolUse', ghi(path.join(m.goc, '_research', '2026-12-18', 'a.md')));
  const [a, het, b] = m.nhan();
  assert.deepEqual([het.project, het.kind, het.session], [a.project, 'creator', a.session]);
  assert.equal(b.project, null);
  assert.notEqual(a.session, b.session);
});

test('lệnh chạy trong thư mục video được nhận ra, kể cả đường dẫn kiểu /c/', async t => {
  const m = await may(t);
  m.duAn('2026-12-17-x', SCRIPT_NHAP);
  await m.chay('PostToolUse', { tool_name: 'Bash', tool_input: { command: 'node a.mjs "/c/Users/evie/Documents/AIFire/Video Projects/2026-12-17-x" --init' } });
  assert.equal(m.nhan()[0].project, '2026-12-17-x');
});

test('mất mạng thì xếp hàng, có mạng thì gửi bù đủ', async t => {
  const m = await may(t);
  const d = m.duAn('2026-12-17-x', SCRIPT_NHAP);
  m.web.url = 'http://127.0.0.1:1/';
  await m.chay('PostToolUse', ghi(path.join(d, 'Script.txt')));
  await m.chay('Stop');
  assert.equal(m.cho(), 2);
  m.web.url = undefined;
  await m.chay('UserPromptSubmit', { prompt: 'tiếp' });
  assert.equal(m.cho(), 3, 'vừa hỏng thì chưa thử lại ngay');
  m.hetLoi();
  await m.chay('Stop');
  assert.equal(m.cho(), 0);
  assert.deepEqual(m.nhan().map(x => x.kind), ['agent', 'creator', 'agent', 'creator']);
});

test('web lỗi hoặc mã sai thì giữ lại; web từ chối nội dung thì bỏ', async t => {
  const m = await may(t);
  const d = m.duAn('2026-12-17-x', SCRIPT_NHAP);
  for (const [status, con] of [[503, 1], [401, 2], [400, 0]]) {
    m.web.status = status;
    m.hetLoi();
    await m.chay('UserPromptSubmit', { prompt: 'a', ...doc(path.join(d, 'Script.txt')) });
    assert.equal(m.cho(), con, String(status));
  }
});

test('nhiều hook chạy cùng lúc: không mất, không hỏng', async t => {
  const m = await may(t);
  const d = m.duAn('2026-12-17-x', SCRIPT_NHAP);
  await Promise.all([1, 2, 3, 4, 5].map(i => m.chay('PostToolUse', { session_id: `s${i}`, ...ghi(path.join(d, 'Script.txt')) })));
  await m.chay('Stop');
  assert.equal(new Set(m.nhan().map(x => x.session)).size >= 5, true);
  assert.equal(m.cho(), 0);
});

test('gói gửi đi chỉ có đúng các trường đã hứa', async t => {
  const m = await may(t);
  const d = m.duAn('2026-12-17-x', SCRIPT_NHAP);
  await m.chay('UserPromptSubmit', { prompt: 'CHAT BÍ MẬT' });
  await m.chay('PostToolUse', { ...ghi(path.join(d, 'Script.txt')), tool_response: 'KẾT QUẢ BÍ MẬT' });
  await m.chay('Stop', { last_assistant_message: 'TRẢ LỜI BÍ MẬT', background_tasks: [] });
  for (const g of m.web.goi) {
    assert.doesNotMatch(g.raw, /BÍ MẬT|Script|Evie|Documents/);
    assert.deepEqual(Object.keys(JSON.parse(g.raw)).sort(), ['events', 'sentAt', 'version']);
    for (const e of g.events) assert.deepEqual(Object.keys(e).sort(), ['assignment', 'at', 'due', 'id', 'kind', 'project', 'round', 'session', 'step', 'title', 'turn']);
  }
});

test('video từ đề Leader giao qua bot: gửi kèm mã đề để web nối video với đề', async t => {
  const m = await may(t);
  const d = m.duAn('2026-12-17-de-giao', { ...SCRIPT_NHAP, 'de-xuat-chu-de.md': '## 1. Video X — 70/100\n- Nguồn chủ đề: Leader giao (Mia)\n- Mã đề: gabc12345\n' });
  await m.chay('PostToolUse', ghi(path.join(d, 'Script.txt')));
  const events = m.web.goi.flatMap(g => g.events);
  assert.ok(events.length);
  for (const e of events) assert.equal(e.assignment, 'gabc12345');
});

test('đầu vào hỏng cũng thoát êm', async t => {
  const m = await may(t);
  await m.chay('PostToolUse', { tool_input: null, cwd: 'Z:/khong/co' });
  await m.chay('Stop', { session_id: undefined });
});

test('chuyển sang video khác trong cùng phiên: video cũ được báo là agent đã dừng', async t => {
  const m = await may(t);
  const a = m.duAn('2026-12-16-a', { ...SCRIPT_NHAP, 'Script.txt': 'TRẠNG THÁI: ĐÃ DUYỆT' }), b = m.duAn('2026-12-17-b', SCRIPT_NHAP);
  await m.chay('PostToolUse', ghi(path.join(a, 'Script.txt')));
  await m.chay('Stop');
  await m.chay('UserPromptSubmit', { prompt: 'giờ làm video B' });
  await m.chay('PostToolUse', ghi(path.join(b, 'Script.txt')));
  const cuaA = m.nhan().filter(x => x.project === '2026-12-16-a');
  assert.deepEqual([cuaA.at(-1).kind, cuaA.at(-1).step], ['creator', 5]);
  assert.equal(m.nhan().at(-1).project, '2026-12-17-b');
  // Tìm chủ đề mới từ một video đang dở cũng vậy.
  await m.chay('PostToolUse', ghi(path.join(a, 'Script.txt')));
  await m.chay('PostToolUse', ghi(path.join(m.goc, '_research', 'x', 'a.md')));
  assert.equal(m.nhan().filter(x => x.project === '2026-12-16-a').at(-1).kind, 'creator');
});

test('đang tìm chủ đề mà đọc video khác để tham khảo: không nhận nhầm sang video đó', async t => {
  const m = await may(t);
  const cu = m.duAn('2026-12-16-dang-lam', SCRIPT_NHAP);
  await m.chay('PostToolUse', ghi(path.join(m.goc, '_research', 'x', 'a.md')));
  await m.chay('PostToolUse', doc(path.join(cu, 'Script.txt')));
  await m.chay('Stop');
  assert.ok(m.nhan().every(x => x.project === null));
});

test('đọc nhiều file song song khi vừa vào: lời nhắn chỉ được đếm một lần', async t => {
  const m = await may(t);
  const d = m.duAn('2026-12-17-x', SCRIPT_NHAP);
  await m.chay('UserPromptSubmit', { prompt: 'làm tiếp' });
  await Promise.all(['Script.txt', 'huong-noi-dung.md', 'de-xuat-chu-de.md', 'Script.txt'].map(f => m.chay('PostToolUse', doc(path.join(d, f)))));
  await m.chay('Stop');
  assert.equal(new Set(m.nhan().filter(x => x.turn).map(x => x.id)).size, 1);
});

test('thư mục bị dời đi: không báo video lùi về bước 1', async t => {
  const m = await may(t);
  const d = m.duAn('2026-12-17-x', SCRIPT_NHAP);
  await m.chay('PostToolUse', ghi(path.join(d, 'Script.txt')));
  fs.renameSync(d, path.join(m.nha, 'luu-tru'));
  await m.chay('Stop');
  await m.chay('SessionEnd');
  assert.deepEqual(m.nhan().map(x => [x.kind, x.step]), [['agent', 4], ['creator', 4]]);
});

test('lệnh lỗi thì agent vẫn đang làm, bấm Esc giữa chừng thì chờ Creator', async t => {
  const m = await may(t);
  const d = m.duAn('2026-12-17-x', SCRIPT_NHAP);
  await m.chay('PostToolUse', ghi(path.join(d, 'Script.txt')));
  await m.chay('PermissionRequest', { tool_name: 'Bash' });
  await m.chay('PostToolUseFailure', { tool_name: 'Bash', error: 'x' });
  await m.chay('PostToolUseFailure', { tool_name: 'Bash', error: 'x', is_interrupt: true });
  assert.deepEqual(m.nhan().map(x => x.kind), ['agent', 'creator', 'agent', 'creator']);
});

test('gõ sai hoa thường vẫn là một video', { skip: process.platform !== 'win32' }, async t => {
  const m = await may(t);
  m.duAn('2026-12-17-Nano', SCRIPT_NHAP);
  await m.chay('PostToolUse', ghi(path.join(m.goc.replace('Video Projects', 'video projects'), '2026-12-17-nano', 'Script.txt')));
  assert.deepEqual(m.nhan().map(x => x.project), ['2026-12-17-Nano']);
});
