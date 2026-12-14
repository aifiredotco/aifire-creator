#!/usr/bin/env node
// Tìm video "vượt trội" của các kênh YouTube cùng niche, không cần API key.
// Nguồn: RSS công khai của từng kênh (15 video mới nhất, có lượt xem).
// Vượt trội = lượt xem của video / trung vị lượt xem của chính kênh đó.
//
// node youtube-outliers.mjs --channels kenh-youtube.md --out youtube.json [--days 14] [--cache kenh-cache.json] [--top 30]
//                           [--match "từ khóa 1,từ khóa 2"]   (chủ đề có sẵn: liệt kê video của kênh research có tiêu đề chứa từ khóa)

import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : def; };
const CHANNELS = opt('channels');
const OUT = opt('out', 'youtube.json');
const DAYS = Number(opt('days', 14));
const TOP = Number(opt('top', 30));
const CACHE = opt('cache', path.join(path.dirname(OUT), 'kenh-cache.json'));
const MATCH = String(opt('match', '')).split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
if (!CHANNELS) { console.error('Thiếu --channels <file .md có danh sách @handle>'); process.exit(1); }

const sleep = ms => new Promise(r => setTimeout(r, ms));
const UA = { 'accept-language': 'en-US,en;q=0.9', 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36' };
const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

// Chỉ đọc các dòng danh sách dạng "- @handle ..."
const handles = [...fs.readFileSync(CHANNELS, 'utf8').matchAll(/^\s*[-*]\s*@([\w.-]+)/gm)].map(m => m[1]);
const cache = fs.existsSync(CACHE) ? JSON.parse(fs.readFileSync(CACHE, 'utf8')) : {};

async function channelId(h) {
  if (cache[h]) return cache[h];
  const r = await fetch(`https://www.youtube.com/@${h}`, { headers: UA });
  const t = await r.text();
  const id = (t.match(/<link rel="canonical" href="https:\/\/www\.youtube\.com\/channel\/(UC[\w-]{22})"/) || t.match(/"externalId":"(UC[\w-]{22})"/) || [])[1];
  if (id) cache[h] = id;
  return id;
}

async function feed(id) {
  const r = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${id}`, { headers: UA });
  const t = await r.text();
  // Không kiểm thì kênh lỗi trông giống kênh không có video mới, dễ hiểu nhầm là chủ đề không có nhu cầu.
  if (!r.ok) throw new Error(`RSS trả lỗi HTTP ${r.status}`);
  if (!/<feed[\s>]/.test(t)) throw new Error('RSS không trả về danh sách video');
  const name = decode((t.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
  const vids = [...t.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(m => {
    const e = m[1];
    const g = re => (e.match(re) || [])[1];
    return {
      id: g(/<yt:videoId>([^<]*)</),
      title: decode(g(/<title>([^<]*)<\/title>/) || ''),
      published: g(/<published>([^<]*)</),
      views: Number(g(/<media:statistics views="(\d+)"/) || 0),
      isShort: /\/shorts\//.test(g(/<link rel="alternate" href="([^"]*)"/) || ''),
    };
  });
  return { name, vids };
}

const median = a => { const s = [...a].sort((x, y) => x - y); const n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : 0; };

const now = Date.now();
const all = [];
const failed = [];
for (const h of handles) {
  try {
    const id = await channelId(h);
    if (!id) { failed.push(`@${h}: không tìm thấy kênh`); continue; }
    const { name, vids } = await feed(id);
    // Trung vị tính riêng cho Shorts và video dài (Shorts có lượt xem khác hẳn),
    // trên video đã ra ít nhất 3 ngày để video mới không kéo trung vị xuống.
    const medOf = list => {
      const mature = list.filter(v => now - Date.parse(v.published) > 3 * 864e5).map(v => v.views);
      return median(mature.length >= 3 ? mature : list.map(v => v.views));
    };
    const shorts = vids.filter(v => v.isShort), longs = vids.filter(v => !v.isShort);
    const medShort = shorts.length >= 3 ? medOf(shorts) : medOf(vids);
    const medLong = longs.length >= 3 ? medOf(longs) : medOf(vids);
    for (const v of vids) {
      const med = v.isShort ? medShort : medLong;
      const age = (now - Date.parse(v.published)) / 864e5;
      if (age > DAYS) continue;
      all.push({
        channel: name, handle: '@' + h, title: v.title, link: `https://www.youtube.com/watch?v=${v.id}`,
        published: v.published.slice(0, 10), age_days: +age.toFixed(1), views: v.views,
        channel_median: Math.round(med), ratio: med ? +(v.views / med).toFixed(2) : null, short: v.isShort,
        maybe_paid: /#(ad|ads|partner|paid)\b|\bsponsored\b|\bpaid partner(ship)?\b/i.test(v.title),
      });
    }
  } catch (e) { failed.push(`@${h}: ${e.message}`); }
  await sleep(400);
}
fs.mkdirSync(path.dirname(path.resolve(CACHE)), { recursive: true });
fs.writeFileSync(CACHE, JSON.stringify(cache, null, 2));

// Gom chủ đề: các video ở nhiều kênh khác nhau cùng nói một chuyện = nhu cầu rõ.
const STOP = new Set(('the a an and or of to in on for with by at from as is are was were be been it its this that these those ' +
  'after over into about new says say said will would could can may how why what who when your you his her their our ' +
  'than more most just now all get got this here there out not just only really every everything ai news week video full guide ' +
  'use using make made best top vs').split(' '));
const tokens = t => new Set((t.toLowerCase().replace(/[’']/g, '').match(/[a-z0-9.]+/g) || []).map(w => w.replace(/\.$/, '')).filter(w => w.length > 2 && !STOP.has(w)));
const clusters = [];
for (const v of all) {
  const tk = tokens(v.title);
  const c = clusters.find(c => { let n = 0; for (const w of tk) if (c.tk.has(w)) n++; return n >= 2 && n / Math.min(tk.size, c.tk.size) >= 0.4; });
  if (c) c.items.push(v); else clusters.push({ tk, items: [v] });
}
const topics = clusters
  .map(c => ({ channels: [...new Set(c.items.map(i => i.channel))], items: c.items.sort((a, b) => (b.ratio || 0) - (a.ratio || 0)) }))
  .filter(c => c.channels.length >= 2)
  .sort((a, b) => b.channels.length - a.channels.length || (b.items[0].ratio || 0) - (a.items[0].ratio || 0))
  .map(c => ({ channels_count: c.channels.length, channels: c.channels, best_ratio: c.items[0].ratio, total_views: c.items.reduce((s, i) => s + i.views, 0), videos: c.items }));

const outliers = all.filter(v => v.ratio !== null).sort((a, b) => b.ratio - a.ratio).slice(0, TOP);
// Chủ đề có sẵn: video nào của kênh research có tiêu đề chứa một trong các từ khóa.
const matches = MATCH.length ? all.filter(v => MATCH.some(k => v.title.toLowerCase().includes(k))).sort((a, b) => (b.ratio || 0) - (a.ratio || 0)) : undefined;
fs.mkdirSync(path.dirname(path.resolve(OUT)), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify({ generated: new Date().toISOString(), days: DAYS, channels_ok: handles.length - failed.length, failed, ...(MATCH.length ? { match: MATCH, matches } : {}), outliers, topics }, null, 2));

const fmt = n => n.toLocaleString('en-US');
console.log(`Quét ${handles.length - failed.length}/${handles.length} kênh, ${all.length} video trong ${DAYS} ngày.\n`);
console.log('VIDEO VƯỢT TRỘI (lượt xem / trung vị của kênh):');
for (const v of outliers.slice(0, 15)) console.log(`  ${String(v.ratio).padStart(5)}x  ${fmt(v.views).padStart(9)} views  ${v.age_days}d  ${v.channel}: ${v.title}${v.short ? ' [Short]' : ''}${v.maybe_paid ? ' [có thể là quảng cáo]' : ''}`);
console.log('\nCHỦ ĐỀ NHIỀU KÊNH CÙNG LÀM:');
for (const t of topics.slice(0, 10)) console.log(`  ${t.channels_count} kênh · tốt nhất ${t.best_ratio}x · ${fmt(t.total_views)} views — ${t.videos[0].title}`);
if (matches) {
  console.log(`\nVIDEO KHỚP TỪ KHÓA (${MATCH.join(', ')}): ${matches.length}`);
  for (const v of matches) console.log(`  ${String(v.ratio).padStart(5)}x  ${fmt(v.views).padStart(9)} views  ${v.age_days}d  ${v.channel}: ${v.title}${v.short ? ' [Short]' : ''} ${v.link}`);
  if (!matches.length) console.log('  (không có: các kênh trong danh sách chưa làm chủ đề này trong khoảng thời gian quét)');
}
if (failed.length) console.log('\nKênh lỗi:\n  ' + failed.join('\n  '));
if (handles.length && failed.length === handles.length) {
  console.error('\nKhông quét được kênh nào: không được kết luận gì về nhu cầu từ lần chạy này. Chờ vài phút rồi chạy lại.');
  process.exitCode = 1;
}
console.log(`\nĐã ghi: ${path.resolve(OUT)}`);
