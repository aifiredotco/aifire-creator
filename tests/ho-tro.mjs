// Dùng chung cho các test: chạy script thật trong tiến trình riêng, chỉ giả lập mạng hoặc ffprobe.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

export const tmp = t => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'aifire-'));
  t.after(() => fs.rmSync(d, { recursive: true, force: true }));
  return d;
};

// giaLap: code JS chạy trước script (ví dụ thay globalThis.fetch).
export function chay(script, args, { cwd, giaLap, env = {} }) {
  const pre = path.join(cwd, 'gia-lap.mjs');
  fs.writeFileSync(pre, giaLap);
  const r = spawnSync(process.execPath, ['--import', pathToFileURL(pre).href, path.join(ROOT, 'skills', script), ...args],
    { cwd, encoding: 'utf8', env: { ...process.env, ...env } });
  return { code: r.status, out: r.stdout, err: r.stderr, all: r.stdout + r.stderr };
}

export const docJson = f => JSON.parse(fs.readFileSync(f, 'utf8'));
