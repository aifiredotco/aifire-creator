#!/usr/bin/env node
// Ngày đăng của bài trên X, tính từ chính số trong link (không mở X, không dùng mạng). Web search không cho biết ngày.
//
//   node ngay-bai-x.mjs [--days 30] <link> <link> ...
//
// In các bài còn mới (mới nhất trước), rồi các bài quá cũ. Link trùng chỉ tính một lần.

const args = process.argv.slice(2);
const i = args.indexOf('--days');
const days = i >= 0 ? Number(args[i + 1]) : 30;
const links = i >= 0 ? args.filter((_, k) => k !== i && k !== i + 1) : args;
if (!links.length || !(days > 0)) { console.error('Cách dùng: node ngay-bai-x.mjs [--days 30] <link bài X> ...'); process.exit(2); }

const bai = new Map(), la = [];
for (const l of links) {
  const m = /^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x|twitter)\.com\/([^/?#]+)\/(?:web\/)?(?:status|article)\/(\d{15,20})(?!\d)/i.exec(l.trim());
  if (!m) { la.push(l); continue; }
  const at = Number(BigInt(m[2]) >> 22n) + 1288834974657; // mã bài của X chứa giờ đăng
  bai.set(m[2], { at, ai: m[1] === 'i' ? '(không rõ)' : `@${m[1]}`, link: `https://x.com/${m[1]}/status/${m[2]}` });
}
const tuoi = b => Math.floor((Date.now() - b.at) / 86_400_000);
const vn = b => new Date(b.at + 7 * 3_600_000).toISOString().slice(0, 10).split('-').reverse().join('/');
const all = [...bai.values()].sort((a, b) => b.at - a.at);
for (const [ten, xs] of [[`CÒN MỚI (trong ${days} ngày)`, all.filter(b => tuoi(b) <= days)], ['QUÁ CŨ, bỏ', all.filter(b => tuoi(b) > days)]]) {
  console.log(`${ten}: ${xs.length}`);
  for (const b of xs) console.log(`${vn(b)} | ${tuoi(b)} ngày trước | ${b.ai} | ${b.link}`);
}
if (la.length) console.log(`Không phải link bài trên X: ${la.join(' ')}`);
