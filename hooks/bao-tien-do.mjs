// Claude Code tự chạy file này (hooks/hooks.json) để báo video đang ở bước nào, đang chờ ai về team.aifire.co.
//
// CHỈ GỬI: tên thư mục và tên video, bước, vòng, đang chờ ai, giờ, có phải Creator vừa nhắn không, hạn đăng, mã đề (nếu đề
// được giao qua bot), phiên bản plugin.
// KHÔNG gửi: nội dung chat, prompt, script, footage, kết quả lệnh, tên file, và mọi phiên không làm video.
// Chưa nối máy (không có ~/.aifire/team-key.txt) thì không làm gì. Lỗi gì cũng thoát êm: theo dõi hỏng không được làm dừng việc.
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { xemBuoc } from './buoc.mjs';

const URL_NHAN = process.env.AIFIRE_TEAM_URL || 'https://team.aifire.co/api/video/events';
const NHA = path.join(os.homedir(), '.aifire');
const HANG_DOI = path.join(NHA, 'hang-doi'); // mỗi sự kiện một file: nhiều hook chạy cùng lúc không ghi đè nhau
const PHIEN = path.join(NHA, 'phien');
const LOI_NHAN = path.join(NHA, 'loi-nhan.json'); // lời nhắn từ team, hook doc-loi-nhan.mjs đọc
const LOI = path.join(NHA, 'gui-loi'); // có file này và còn mới: vừa gửi hỏng, chưa thử lại vội
const PHUT = 60_000, NGAY = 1440 * PHUT;
const TOI_DA = 2000, MOI_LO = 40;
export const TEN_DU_AN = /^\d{4}-\d{2}-\d{2}-[^\\/:*?"<>|\p{Cc}]+$/u;
const GHI = new Set(['Write', 'Edit', 'MultiEdit', 'NotebookEdit']);

const bam = s => crypto.createHash('sha256').update(String(s)).digest('hex').slice(0, 12);
const docJson = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };
const tuoi = f => { try { return Date.now() - fs.statSync(f).mtimeMs; } catch { return Infinity; } };
// Mã sự kiện tính từ chính nội dung: nhiều hook chạy song song cùng gửi một sự kiện thì web chỉ giữ một.
const maSuKien = s => { const h = crypto.createHash('sha256').update(s).digest('hex'); return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-8${h.slice(17, 20)}-${h.slice(20, 32)}`; };
const laThuMuc = d => { try { return fs.statSync(d).isDirectory(); } catch { return false; } };
// Ghi ra file tạm rồi đổi tên, để không ai đọc phải file mới ghi được một nửa.
function ghi(f, data) {
  fs.mkdirSync(path.dirname(f), { recursive: true });
  const tam = `${f}.${process.pid}.tam`;
  fs.writeFileSync(tam, JSON.stringify(data));
  fs.renameSync(tam, f);
}

// Windows không phân biệt hoa thường: lấy đúng tên trên ổ đĩa, để một thư mục không thành hai video.
function tenThat(d) {
  if (d.dir) try {
    const that = fs.realpathSync.native(d.dir);
    return { ...d, dir: that, file: d.file && path.join(that, path.relative(d.dir, d.file)) };
  } catch {}
  return d;
}

// Thư mục dự án (hoặc thư mục research) mà thao tác này đụng tới.
function timDuAn(e, cwd) {
  const t = e.tool_input ?? {};
  const file = t.file_path ?? t.notebook_path ?? t.path;
  const tach = s => /^(.*?Video Projects)[\\/]+([^\\/]+)/i.exec(s);
  if (typeof file === 'string') {
    const m = tach(path.resolve(cwd, file));
    if (m) return m[2] === '_research' ? { research: GHI.has(e.tool_name), thuMuc: path.dirname(path.resolve(cwd, file)) } : { dir: path.join(m[1], m[2]), file: path.resolve(cwd, file), ghi: GHI.has(e.tool_name) };
  }
  const trong = tach(cwd);
  if (typeof t.command === 'string') {
    // Lệnh có nhiều cách viết đường dẫn (C:\, C:/, /c/): chỉ lấy tên thư mục rồi tìm nó ở những chỗ đã biết.
    const ten = /Video Projects[\\/]+(\d{4}-\d{2}-\d{2}-[^\\/:*?"'<>|\s]+)/i.exec(t.command)?.[1];
    const goc = [trong?.[1], path.join(cwd, 'Video Projects'), path.join(os.homedir(), 'Documents', 'AIFire', 'Video Projects')];
    const dir = ten && goc.filter(Boolean).map(g => path.join(g, ten)).find(laThuMuc);
    if (dir) return { dir, ghi: false };
    if (/Video Projects[\\/]+_research/i.test(t.command) && /\.mjs\b/.test(t.command)) return { research: true };
  }
  return trong && trong[2] !== '_research' ? { dir: path.join(trong[1], trong[2]), ghi: false } : {};
}

// Mở phiên mới (vd. sau khi cài bản mới) rồi ghi tiếp vào thư mục tìm chủ đề của phiên trước: vẫn là một lần tìm, nên
// dùng tiếp mã phiên đó. Không thì web coi là hai lần tìm, và thời gian đã làm bị tách khỏi video.
function phienTimTruoc(thuMuc, phien, luc) {
  let cu = Infinity;
  for (const n of fs.readdirSync(thuMuc)) {
    const s = fs.statSync(path.join(thuMuc, n));
    if (s.isFile()) cu = Math.min(cu, s.birthtimeMs || Infinity, s.mtimeMs);
  }
  return (fs.existsSync(PHIEN) ? fs.readdirSync(PHIEN) : []).map(n => docJson(path.join(PHIEN, n)))
    .filter(q => q?.research && !q.dir && q.phien !== phien && luc - q.luc < 3 * NGAY && cu <= q.luc + PHUT)
    .sort((a, b) => b.luc - a.luc)[0]?.phien ?? null;
}

// Mới đọc thì chưa chắc đang làm video đó: chỉ nhận khi video chưa xong và có file mới sửa trong 7 ngày.
// Nhờ vậy mở dự án cũ ra tham khảo không làm nó hiện lại trên bảng theo dõi.
function dangLam(dir) {
  if (xemBuoc(dir).step > 8) return false;
  return [dir, path.join(dir, 'edit'), path.join(dir, 'edit', 'prompts')].some(d => {
    try { return fs.readdirSync(d).some(f => tuoi(path.join(d, f)) < 7 * NGAY); } catch { return false; }
  });
}

const KIND = {
  UserPromptSubmit: () => 'agent',
  PostToolUse: () => 'agent',
  PostToolUseFailure: e => (e.is_interrupt ? 'creator' : 'agent'),
  Stop: e => (e.background_tasks ?? []).some(b => b.status === 'running' && b.type !== 'monitor') ? 'agent' : 'creator',
};

function xuLy(e, luc) {
  const kind = (KIND[e.hook_event_name] ?? (() => 'creator'))(e);
  const cwd = e.cwd || process.cwd();
  const f = path.join(PHIEN, `${bam(e.session_id)}.json`);
  const p = docJson(f) ?? { phien: bam(e.session_id), dir: null, research: false, cho: [] };
  // Báo cáo của việc chạy nền cũng đi qua UserPromptSubmit, không phải Creator nhắn. Chỉ xem chữ đầu, không lưu, không gửi.
  const nhan = e.hook_event_name === 'UserPromptSubmit' && !/^\s*<(task-notification|agent-message|system-reminder)/.test(e.prompt ?? '');

  const suKien = (s, o) => {
    const project = p.dir && path.basename(p.dir).normalize('NFC');
    const id = maSuKien([p.phien, project, s.at, s.kind, s.turn].join('|'));
    ghi(path.join(HANG_DOI, `${s.at}-${id}.json`), { id, at: new Date(s.at).toISOString(), session: p.phien, kind: s.kind, turn: s.turn, step: p.step, round: p.round, project, title: null, due: null, assignment: null, ...o });
  };
  // Rời video đang làm: báo agent đã dừng ở đó, nếu không video cũ cứ hiện "agent đang làm".
  const roi = () => { if ((p.dir || p.research) && p.kind === 'agent') suKien({ at: luc - 1, kind: 'creator', turn: false }); };

  if (p.dir && !laThuMuc(p.dir)) { // thư mục đã bị đổi tên, dời hoặc xoá: không đoán bước nữa
    roi();
    Object.assign(p, { dir: null, kind: null });
    ghi(f, p);
  }
  const cu = { dir: p.dir, research: p.research };
  const d = tenThat(timDuAn(e, cwd));
  if (d.dir && d.dir !== p.dir && TEN_DU_AN.test(path.basename(d.dir).normalize('NFC')) && path.basename(d.dir).length <= 150 && laThuMuc(d.dir) && (d.ghi || (!p.dir && !p.research && dangLam(d.dir)))) {
    roi();
    p.dir = d.dir;
    p.research = false;
  } else if (d.research && (!p.dir || xemBuoc(p.dir).step >= 5)) {
    if (p.dir) roi();
    // Xong việc của video trước rồi tìm chủ đề mới trong cùng phiên: coi như một phiên khác, để không cộng vào video trước.
    if (p.dir) p.phien = bam(e.session_id + p.dir);
    else if (!p.research && d.thuMuc) try { p.phien = phienTimTruoc(d.thuMuc, p.phien, luc) ?? p.phien; } catch {}
    p.dir = null;
    p.research = true;
  }
  const moiBiet = (p.dir || p.research) && !cu.dir && !cu.research;

  if (!p.dir && !p.research) {
    // Chưa biết đang làm video nào: giữ lại trên máy từ lúc Creator nhắn, biết rồi mới gửi bù. Không biết thì không bao giờ gửi.
    if (nhan) p.cho = [];
    if (p.cho.at(-1)?.kind !== kind || nhan) p.cho = [...p.cho, { at: luc, kind, turn: nhan }].slice(-20);
    if (p.cho.length) ghi(f, p);
    return;
  }

  const xem = boQua => (p.dir ? xemBuoc(p.dir, boQua) : { step: 1, round: 1, title: null, due: null, assignment: null });
  const { step, round, title, due, assignment } = xem();
  // Những gì xảy ra trước lần ghi này thuộc về bước lúc file đó chưa có.
  if (moiBiet) for (const s of p.cho) suKien(s, { step: Math.min(step, xem(d.file).step), round, title, due, assignment });
  p.cho = [];

  const nhuCu = p.dir === cu.dir && p.research === cu.research && p.kind === kind && p.step === step && p.round === round;
  if (!nhan && nhuCu && luc - p.luc < PHUT) return;
  suKien({ at: luc, kind, turn: nhan }, { step, round, title, due, assignment });
  ghi(f, { ...p, kind, step, round, luc });
}

// Dọn phiên cũ hơn 7 ngày và hàng đợi quá dài (bỏ cái cũ nhất).
function don() {
  for (const n of fs.existsSync(PHIEN) ? fs.readdirSync(PHIEN) : []) if (tuoi(path.join(PHIEN, n)) > 7 * NGAY) fs.rmSync(path.join(PHIEN, n), { force: true });
  const cho = hangDoi();
  for (const n of cho.slice(0, Math.max(0, cho.length - TOI_DA))) fs.rmSync(path.join(HANG_DOI, n), { force: true });
}
const hangDoi = () => (fs.existsSync(HANG_DOI) ? fs.readdirSync(HANG_DOI).filter(n => n.endsWith('.json')).sort() : []);

// Web trả {"ok":true,"notes":[...]}. Bản web cũ trả chữ "ok", hoặc trả gì khác: bỏ qua êm, không đụng file cũ.
export function luuLoiNhan(body) {
  try {
    const notes = JSON.parse(body)?.notes;
    if (!Array.isArray(notes)) return;
    const sach = notes
      .filter(n => n && typeof n.id === 'string' && typeof n.project === 'string' && Number.isInteger(n.step) && typeof n.text === 'string')
      .slice(0, 20)
      .map(n => ({ id: n.id, project: n.project, step: n.step, text: n.text.slice(0, 500) }));
    // Gộp với tin cũ chưa đọc, không ghi đè: lô sau (vd. lúc agent dừng) có thể không còn tin đó nữa.
    const doc = (f) => { const v = docJson(f); return Array.isArray(v) ? v : []; };
    const daDoc = new Set(doc(path.join(NHA, 'da-doc.json')));
    const moi = new Set(sach.map(n => n.id));
    const cu = doc(LOI_NHAN).filter(n => n && typeof n.id === 'string' && !moi.has(n.id) && !daDoc.has(n.id));
    ghi(LOI_NHAN, [...sach, ...cu].slice(0, 50));
  } catch {}
}

// Video đang làm của phiên này: theo file phiên (hook báo tiến độ ghi), chưa có thì đoán từ thư mục đang đứng.
export function duAnHienTai(e) {
  try {
    const p = docJson(path.join(PHIEN, `${bam(e.session_id)}.json`));
    const dir = p?.dir ?? tenThat(timDuAn(e, e.cwd || process.cwd())).dir;
    return dir ? path.basename(dir).normalize('NFC') : null;
  } catch { return null; }
}

async function gui(ma) {
  if (tuoi(LOI) < PHUT) return;
  const version = docJson(new URL('../.claude-plugin/plugin.json', import.meta.url))?.version ?? null;
  const cho = hangDoi();
  for (let i = 0; i < cho.length; i += MOI_LO) {
    const lo = cho.slice(i, i + MOI_LO).map(n => path.join(HANG_DOI, n));
    const events = lo.map(docJson).filter(Boolean);
    let status = 0;
    if (events.length) {
      try {
        const r = await fetch(URL_NHAN, {
          method: 'POST',
          headers: { authorization: `Bearer ${ma}`, 'content-type': 'application/json' },
          body: JSON.stringify({ sentAt: new Date().toISOString(), version, events }),
          signal: AbortSignal.timeout(8000),
        });
        status = r.status;
        if (status === 200) luuLoiNhan(await r.text());
      } catch {}
    }
    // 400 và 413: gửi lại cũng không nhận, bỏ lô này. Còn lại (mất mạng, web lỗi, mã sai): giữ nguyên, lần sau gửi bù.
    if (events.length && ![200, 400, 413].includes(status)) return fs.writeFileSync(LOI, '');
    for (const f of lo) fs.rmSync(f, { force: true });
  }
  fs.rmSync(LOI, { force: true });
}

// Chỉ chạy khi Claude Code gọi thẳng file này; import từ hook khác thì chỉ lấy hàm.
// Chạy thẳng (từ hooks.json) thì làm việc; được hook khác import thì không. So bằng đường thật, không phân biệt
// hoa thường trên Windows: Claude Code có thể gọi bằng đường viết khác hoa thường hoặc qua junction.
export function laFileChinh(argv1 = process.argv[1], me = fileURLToPath(import.meta.url)) {
  try {
    const a = fs.realpathSync.native(path.resolve(argv1));
    const b = fs.realpathSync.native(me);
    return process.platform === 'win32' ? a.toLowerCase() === b.toLowerCase() : a === b;
  } catch {
    return false;
  }
}

if (laFileChinh()) {
  try {
    const luc = Date.now();
    let vao = '';
    for await (const c of process.stdin.setEncoding('utf8')) vao += c;
    const ma = fs.existsSync(path.join(NHA, 'team-key.txt')) ? fs.readFileSync(path.join(NHA, 'team-key.txt'), 'utf8').replace(/^\ufeff/, '').trim() : '';
    if (ma) {
      const e = JSON.parse(vao);
      if (e.session_id) xuLy(e, luc);
      if (e.hook_event_name === 'SessionEnd' || e.hook_event_name === 'UserPromptSubmit') don();
      await gui(ma);
    }
  } catch {}
  process.exitCode = 0;
}
