// Claude Code tự chạy file này mỗi khi Creator nhắn (hooks/hooks.json), để agent thấy lời nhắn từ team ở lượt kế tiếp.
// CHỈ ĐỌC file trên máy (~/.aifire/loi-nhan.json do bao-tien-do.mjs ghi). KHÔNG dùng mạng.
// Chưa có lời nhắn mới cho video đang làm, không ở trong video, hay có lỗi gì: không in gì và thoát êm.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { duAnHienTai } from './bao-tien-do.mjs';

const NHA = path.join(os.homedir(), '.aifire');
const DA_DOC = path.join(NHA, 'da-doc.json');
const TOI_DA = 200;
const docJson = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };

try {
  let vao = '';
  for await (const c of process.stdin.setEncoding('utf8')) vao += c;
  const e = JSON.parse(vao);
  const project = duAnHienTai(e);
  const notes = docJson(path.join(NHA, 'loi-nhan.json'));
  if (project && Array.isArray(notes)) {
    const daDoc = docJson(DA_DOC);
    const ids = Array.isArray(daDoc) ? daDoc.filter(x => typeof x === 'string') : [];
    const moi = notes.filter(n => n && n.project?.normalize('NFC') === project && typeof n.id === 'string' && typeof n.text === 'string' && n.text.trim() && !ids.includes(n.id));
    if (moi.length) {
      const additionalContext = ['Tin từ team (team.aifire.co):', ...moi.map(n => `- ${n.text}`)].join('\n');
      // Ghi "đã đọc" trước, rồi mới in: ghi hỏng thì không in, để không lặp lại tin mỗi lượt.
      const tam = `${DA_DOC}.${process.pid}.tam`;
      fs.writeFileSync(tam, JSON.stringify([...ids, ...moi.map(n => n.id)].slice(-TOI_DA)));
      fs.renameSync(tam, DA_DOC);
      process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'UserPromptSubmit', additionalContext } }));
    }
  }
} catch {}
process.exitCode = 0;
