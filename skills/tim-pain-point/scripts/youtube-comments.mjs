#!/usr/bin/env node
// Lấy comment YouTube về một chủ đề bằng YouTube Data API v3 (chính thức, miễn phí trong hạn mức),
// gắn cờ comment nghi seeding / không có thông tin, và lọc ra comment nói về vấn đề thật của người xem.
//
// API key: biến môi trường YOUTUBE_API_KEY, hoặc file ~/.aifire/youtube-api-key.txt (một dòng, chỉ chứa key).
// Hướng dẫn tạo key: ../references/tao-youtube-api-key.md
//
// node youtube-comments.mjs --query "claude code remotion" [--query "..."] [--video <link hoặc id>] [--max-videos 8]
//                           [--per-video 100] [--months 12] [--lang en|any] [--chu-de "<cụm trong tiêu đề>"] --out "<thư mục dự án>/research/comments.json"
//                           (--chu-de: video có tiêu đề không chứa cụm này xếp vào nhóm "Lân cận", không cộng vào số chính; lặp được)
// node youtube-comments.mjs --chi-tim --query "..." [--query "..."] [--max-videos 10] [--duration medium|long|any] --out "<...>/video-cung-chu-de.json"
//                           (chỉ tìm video cùng chủ đề + lượt xem, không lấy comment; ~100 đơn vị mỗi từ khóa)
// node youtube-comments.mjs --replay "<...>/comments.raw.json" --out "<...>/comments.json"   (phân tích lại, không tốn hạn mức)
//
// Hạn mức miễn phí: 10.000 đơn vị/ngày. Mỗi --query tốn 100, mỗi 100 comment tốn 1, thông tin video tốn 1 / 50 video.
// Ra 3 file: comments.json (đã phân tích), comments.md (bản đọc nhanh cho agent), comments.raw.json (dữ liệu gốc để --replay).

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : def; };
const optAll = name => args.flatMap((a, i) => (a === '--' + name && args[i + 1] ? [args[i + 1]] : []));
const fail = msg => { console.error(msg); process.exit(1); };

const OUT = path.resolve(opt('out', 'comments.json'));
const BASE = OUT.replace(/\.json$/i, '');
const REPLAY = opt('replay');
const QUERIES = optAll('query');
const VIDEO_ARGS = optAll('video');
const MAX_VIDEOS = Number(opt('max-videos', 8));
const PER_VIDEO = Math.min(Number(opt('per-video', 100)), 500);
const MONTHS = Number(opt('months', 12));
const LANG = String(opt('lang', 'en')).toLowerCase();
const TOPICS = optAll('chu-de');
if (TOPICS.some(x => !/[\p{L}\p{N}]/u.test(x))) fail('--chu-de phải có chữ hoặc số, ví dụ --chu-de "nano banana 3".');
const SEARCH_ONLY = args.includes('--chi-tim');
// --chi-tim mặc định lấy mọi độ dài (gồm video trên 20 phút); lấy comment thì mặc định 4–20 phút như trước.
const DURATION = String(opt('duration', SEARCH_ONLY ? 'any' : 'medium'));

// ---------- Lấy dữ liệu ----------

function readKey() {
  if (process.env.YOUTUBE_API_KEY) return process.env.YOUTUBE_API_KEY.trim();
  const f = path.join(os.homedir(), '.aifire', 'youtube-api-key.txt');
  if (fs.existsSync(f)) return fs.readFileSync(f, 'utf8').trim();
  return null;
}

let quota = 0;
async function api(key, endpoint, params, cost) {
  const qs = new URLSearchParams({ ...params, key });
  const r = await fetch(`https://www.googleapis.com/youtube/v3/${endpoint}?${qs}`);
  quota += cost;
  const j = await r.json().catch(() => ({}));
  if (!r.ok) {
    // Google hay trả lý do chung chung ở errors[0] (key sai → "badRequest"), lý do thật nằm ở details.
    const first = j?.error?.errors?.[0]?.reason;
    const detail = j?.error?.details?.find(d => d.reason)?.reason;
    const reason = (['badRequest', 'forbidden'].includes(first) ? detail : first) || first || detail || j?.error?.status || r.status;
    const e = new Error(String(reason));
    e.reason = reason;
    throw e;
  }
  return j;
}

function explain(reason) {
  const m = {
    keyInvalid: 'API key không hợp lệ. Kiểm tra lại key (xem references/tao-youtube-api-key.md).',
    API_KEY_INVALID: 'API key không hợp lệ. Kiểm tra lại key (xem references/tao-youtube-api-key.md).',
    accessNotConfigured: 'Project Google Cloud chưa bật "YouTube Data API v3". Vào APIs & Services → Library để bật.',
    SERVICE_DISABLED: 'Project Google Cloud chưa bật "YouTube Data API v3". Vào APIs & Services → Library để bật.',
    quotaExceeded: 'Đã hết hạn mức miễn phí hôm nay (10.000 đơn vị). Hạn mức đặt lại lúc 0h giờ Thái Bình Dương (~14–15h Việt Nam).',
    API_KEY_SERVICE_BLOCKED: 'Key bị giới hạn không cho dùng YouTube Data API v3. Sửa phần API restrictions của key.',
    PERMISSION_DENIED: 'Key bị giới hạn không cho dùng YouTube Data API v3. Sửa phần API restrictions của key.',
  };
  return m[reason] || `Lỗi API: ${reason}`;
}

const videoId = s => (s.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/) || [])[1] || (/^[\w-]{11}$/.test(s) ? s : null);

async function fetchAll(key) {
  const raw = { fetched_at: new Date().toISOString(), queries: QUERIES, videos: [], threads: {} };
  const ids = VIDEO_ARGS.map(videoId).filter(Boolean);

  const after = new Date(Date.now() - MONTHS * 30 * 864e5).toISOString();
  for (const q of QUERIES) {
    const j = await api(key, 'search', {
      part: 'snippet', q, type: 'video', order: 'relevance', maxResults: String(Math.min(MAX_VIDEOS * 2, 25)),
      publishedAfter: after, relevanceLanguage: 'en', ...(DURATION === 'any' ? {} : { videoDuration: DURATION }),
    }, 100);
    for (const it of j.items || []) if (it.id?.videoId && !ids.includes(it.id.videoId)) ids.push(it.id.videoId);
  }
  if (!ids.length) fail('Không có video nào. Thêm --query "<chủ đề>" hoặc --video <link>.');

  // Thông tin video, rồi chọn video có nhiều comment nhất (video truyền vào bằng --video luôn được giữ).
  const info = [];
  for (let i = 0; i < ids.length; i += 50) {
    const j = await api(key, 'videos', { part: 'snippet,statistics', id: ids.slice(i, i + 50).join(',') }, 1);
    info.push(...(j.items || []));
  }
  const forced = new Set(VIDEO_ARGS.map(videoId).filter(Boolean));
  // Video tìm theo từ khóa: chỉ giữ video có ngôn ngữ (metadata, rồi tới audio) khớp --lang. Video truyền bằng --video luôn giữ.
  const langOk = v => { const l = v.snippet.defaultLanguage || v.snippet.defaultAudioLanguage; return LANG === 'any' || !l || l.toLowerCase().startsWith(LANG); };
  const skipped = info.filter(v => !forced.has(v.id) && !langOk(v));
  if (skipped.length) console.log(`  Bỏ ${skipped.length} video khác ngôn ngữ "${LANG}": ${skipped.map(v => v.snippet.title.slice(0, 50)).join(' | ')}`);
  // --chi-tim: giữ thứ tự liên quan của YouTube. Lấy comment: ưu tiên video nhiều comment.
  const order = new Map(ids.map((id, i) => [id, i]));
  const rest = info.filter(v => !forced.has(v.id) && langOk(v)).sort(SEARCH_ONLY
    ? (a, b) => order.get(a.id) - order.get(b.id)
    : (a, b) => Number(b.statistics?.commentCount || 0) - Number(a.statistics?.commentCount || 0));
  const picked = [...info.filter(v => forced.has(v.id)), ...rest].slice(0, Math.max(MAX_VIDEOS, forced.size));
  raw.videos = picked;
  if (SEARCH_ONLY) {
    // Lượt đăng ký của kênh để so: video có lượt xem vượt xa số người đăng ký = chủ đề kéo được người ngoài kênh.
    const chIds = [...new Set(picked.map(v => v.snippet.channelId))];
    raw.channels = {};
    for (let i = 0; i < chIds.length; i += 50) {
      const j = await api(key, 'channels', { part: 'statistics', id: chIds.slice(i, i + 50).join(',') }, 1);
      for (const c of j.items || []) raw.channels[c.id] = c.statistics?.hiddenSubscriberCount ? null : Number(c.statistics?.subscriberCount || 0);
    }
    raw.quota_used = quota;
    return raw;
  }

  // Một video lỗi không được làm mất comment đã tải của các video khác (đã tốn hạn mức).
  raw.errors = [];
  let outOfQuota = null;
  for (const v of picked) {
    if (outOfQuota) { raw.errors.push({ video: v.id, reason: outOfQuota }); continue; }
    const items = [];
    let pageToken;
    try {
      do {
        const j = await api(key, 'commentThreads', {
          part: 'snippet,replies', videoId: v.id, order: 'relevance', textFormat: 'plainText',
          maxResults: String(Math.min(100, PER_VIDEO - items.length)), ...(pageToken ? { pageToken } : {}),
        }, 1);
        items.push(...(j.items || []));
        pageToken = j.nextPageToken;
      } while (pageToken && items.length < PER_VIDEO);
    } catch (e) {
      if (e.reason === 'commentsDisabled') { raw.threads[v.id] = { disabled: true }; continue; }
      const reason = String(e.reason || e.message);
      raw.errors.push({ video: v.id, reason });
      if (/^(quotaExceeded|dailyLimitExceeded)$/.test(reason)) outOfQuota = reason;
      if (!items.length) continue;
    }
    raw.threads[v.id] = items;
    console.log(`  ${items.length} comment — ${v.snippet.title}`);
  }
  if (raw.errors.length && !Object.values(raw.threads).some(Array.isArray)) fail(explain(raw.errors[0].reason));
  raw.quota_used = quota;
  return raw;
}

// ---------- Phân tích ----------

const GENERIC = /\b(great|amazing|awesome|nice|excellent|fantastic|brilliant|wonderful|informative|helpful|useful|best|good|cool|perfect|incredible|insane|thanks?|thank you|love (this|it|your|you)|well (done|explained)|keep it up|first)\b/i;
const CONTACT = /(https?:\/\/(?!localhost|127\.)|www\.|t\.me|telegram|whats ?app|wa\.me|signal app|dm me|contact (me|him|her)|reach (me|out to)|\+\d{6,}|check out my|subscribe to my)/i;
// Tên miền trần ("n8n.io", "make.com") thường chính là tên tool: chỉ coi là quảng cáo khi comment không nói về vấn đề nào.
const DOMAIN = /\b[\w-]+\.(com|io)\b/i;
const PROBLEM = /(error|doesn'?t work|does not work|not working|won'?t|can'?t|cannot|couldn'?t|stuck|fail|issue|problem|bug|crash|confus|struggl|help|how (do|can|to)|what if|limit|expensive|cost|price|paid|subscription|token|slow|wrong|broke|missing|skipped|didn'?t (show|explain|work)|tried|but when|keeps? (failing|crashing|getting|giving|saying|showing|asking)|hallucinat)/i;
// So tiêu đề với --chu-de: không phân biệt hoa thường, "Nano-Banana 3" khớp "nano banana 3".
// So trọn từ (cho thêm "s" số nhiều) để "flow" không khớp "workflow"; giữ + và # để "C++" không thành "c".
const plain = s => s.toLowerCase().replace(/[^\p{L}\p{N}.+#]+/gu, ' ').trim();
const TOPIC_RE = TOPICS.map(x => new RegExp(`(?<![\\p{L}\\p{N}])${plain(x).replace(/[.+?^${}()|[\]\\*]/g, '\\$&')}s?(?![\\p{L}\\p{N}+#])`, 'u'));
const onTopic = title => !TOPICS.length || TOPIC_RE.some(re => re.test(plain(title)));
const EMOJI_ONLY = s => !/\p{L}{2,}/u.test(s);
const norm = s => s.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 80);
const words = s => s.trim().split(/\s+/).filter(Boolean).length;

function analyze(raw) {
  const videos = raw.videos.map(v => ({
    id: v.id, title: v.snippet.title, channel: v.snippet.channelTitle, channel_id: v.snippet.channelId,
    published: v.snippet.publishedAt, views: Number(v.statistics?.viewCount || 0),
    comment_count: Number(v.statistics?.commentCount || 0), link: `https://www.youtube.com/watch?v=${v.id}`,
    comments_disabled: !!raw.threads[v.id]?.disabled, on_topic: onTopic(v.snippet.title),
  }));
  const byId = Object.fromEntries(videos.map(v => [v.id, v]));

  const comments = [];
  for (const [vid, items] of Object.entries(raw.threads)) {
    if (!Array.isArray(items)) continue;
    for (const t of items) {
      const s = t.snippet.topLevelComment.snippet;
      comments.push({
        video: vid, id: t.id, author: s.authorDisplayName, author_channel: s.authorChannelId?.value || '',
        text: s.textOriginal || s.textDisplay || '', likes: s.likeCount || 0, replies: t.snippet.totalReplyCount || 0,
        published: s.publishedAt, link: `https://www.youtube.com/watch?v=${vid}&lc=${t.id}`,
        top_replies: (t.replies?.comments || []).slice(0, 5).map(r => ({
          author: r.snippet.authorDisplayName, text: r.snippet.textOriginal || r.snippet.textDisplay || '',
          likes: r.snippet.likeCount || 0, by_video_owner: r.snippet.authorChannelId?.value === byId[vid]?.channel_id,
        })),
      });
    }
  }

  // Trùng lặp: cùng nội dung (đã chuẩn hóa) xuất hiện từ 2 lần trở lên trong toàn bộ tập comment.
  const seen = {};
  // Câu ngắn phổ biến ("heroes don't wear capes") nhiều người viết giống nhau là bình thường: chỉ xét câu từ 40 ký tự.
  for (const c of comments) { const k = norm(c.text); if (k.length >= 40) seen[k] = (seen[k] || 0) + 1; }
  // Cùng một người comment trên nhiều video trong tập.
  const authorVideos = {};
  for (const c of comments) if (c.author_channel) (authorVideos[c.author_channel] ||= new Set()).add(c.video);

  for (const c of comments) {
    const v = byId[c.video];
    const flags = [];
    const strong = [];
    if (c.author_channel && c.author_channel === v?.channel_id) strong.push('chủ kênh tự comment');
    if (CONTACT.test(c.text)) strong.push('có link / kêu gọi liên hệ');
    else if (DOMAIN.test(c.text)) (PROBLEM.test(c.text) || c.text.includes('?') ? flags : strong).push('nhắc tên miền');
    if (seen[norm(c.text)] > 1) strong.push('nội dung trùng với comment khác');
    if ((authorVideos[c.author_channel]?.size || 0) >= 3) strong.push('cùng người comment trên 3+ video trong tập');
    if (EMOJI_ONLY(c.text)) flags.push('chỉ có emoji/ký tự');
    const generic = words(c.text) <= 15 && GENERIC.test(c.text) && !c.text.includes('?') && !PROBLEM.test(c.text.replace(/help(ful)?/gi, ''));
    if (generic) flags.push('khen chung chung, không nói gì cụ thể');
    const minutes = v ? (new Date(c.published) - new Date(v.published)) / 60000 : Infinity;
    if (minutes >= 0 && minutes <= 15) flags.push('đăng trong 15 phút đầu sau khi video lên');

    c.flags = [...strong, ...flags];
    c.problem = !strong.length && !generic && PROBLEM.test(c.text) && words(c.text) >= 5;
    c.group = strong.length || (generic && minutes <= 15) ? 'nghi-seeding'
      : (generic || EMOJI_ONLY(c.text) || words(c.text) < 5) ? 'khong-thong-tin'
      : 'huu-ich';
    // Chỉ hỏi thông tin, không kể mình bị kẹt: để riêng, không đếm là vấn đề.
    c.question = c.group === 'huu-ich' && !c.problem && c.text.includes('?');
  }

  const main = comments.filter(c => byId[c.video]?.on_topic), side = comments.filter(c => !byId[c.video]?.on_topic);
  const count = g => main.filter(c => c.group === g).length;
  const problems = list => list.filter(c => c.problem).length;
  const mainVideos = videos.filter(v => v.on_topic).length;
  return {
    fetched_at: raw.fetched_at, queries: raw.queries, quota_used: raw.quota_used,
    topics: TOPICS,
    totals: { videos: mainVideos, comments: main.length, huu_ich: count('huu-ich'), co_van_de: problems(main), cau_hoi: main.filter(c => c.question).length, khong_thong_tin: count('khong-thong-tin'), nghi_seeding: count('nghi-seeding'),
      lan_can: { videos: videos.length - mainVideos, comments: side.length, co_van_de: problems(side) } },
    errors: raw.errors || [], videos, comments,
  };
}

// ---------- Bản đọc nhanh ----------

const clip = (s, n) => (s.length > n ? s.slice(0, n).trim() + '…' : s).replace(/\s*\n+\s*/g, ' / ');

const noMatch = r => (r.topics.length && !r.totals.videos
  ? `⚠️ Không có video nào khớp --chu-de ${r.topics.map(x => `"${x}"`).join(', ')}: các số chính bằng 0 vì chưa có dữ liệu, không phải vì người xem không gặp khó. Đổi cụm từ hoặc tìm video khác.` : '');

function digest(r) {
  const L = [];
  const t = r.totals;
  L.push(`# Comment YouTube — ${r.fetched_at.slice(0, 10)}`);
  L.push(`Từ khóa: ${r.queries.map(q => `"${q}"`).join(', ') || '(chỉ video chỉ định)'} · ${t.videos} video · ${t.comments} comment · hạn mức đã dùng ≈ ${r.quota_used ?? '?'} đơn vị`);
  L.push(`Hữu ích: ${t.huu_ich} (có tín hiệu vấn đề: ${t.co_van_de}, câu hỏi: ${t.cau_hoi}) · Không có thông tin: ${t.khong_thong_tin} · Nghi seeding: ${t.nghi_seeding}`);
  if (r.topics.length) L.push(`Chỉ tính video có tiêu đề chứa ${r.topics.map(x => `"${x}"`).join(' hoặc ')}. Lân cận: ${t.lan_can.videos} video, ${t.lan_can.comments} comment, ${t.lan_can.co_van_de} có tín hiệu vấn đề.`);
  if (noMatch(r)) L.push(noMatch(r));
  L.push('', 'Cờ do script gắn tự động theo dấu hiệu, không chắc chắn 100%. Agent đọc lại trước khi kết luận.', '');
  let sideHeading = false;
  for (const v of [...r.videos.filter(x => x.on_topic), ...r.videos.filter(x => !x.on_topic)]) {
    if (!v.on_topic && !sideHeading) { L.push('# Lân cận (không cộng vào số chính)', ''); sideHeading = true; }
    const cs = r.comments.filter(c => c.video === v.id);
    L.push(`## ${v.title}`, `${v.channel} · ${v.views.toLocaleString('en-US')} lượt xem · ${v.comment_count} comment · ${v.published.slice(0, 10)} · ${v.link}`);
    if (v.comments_disabled) { L.push('Video tắt comment.', ''); continue; }
    const err = r.errors.find(e => e.video === v.id);
    if (err) L.push(`⚠️ Chưa đọc ${cs.length ? 'hết' : 'được'} comment video này. ${explain(err.reason)}`);
    const prob = cs.filter(c => c.problem).sort((a, b) => b.likes - a.likes);
    const asks = cs.filter(c => c.question).sort((a, b) => b.likes - a.likes);
    const other = cs.filter(c => c.group === 'huu-ich' && !c.problem && !c.question).sort((a, b) => b.likes - a.likes).slice(0, 10);
    const seed = cs.filter(c => c.group === 'nghi-seeding');
    L.push('', `### Có tín hiệu vấn đề (${prob.length})`);
    const domain = c => (c.flags.includes('nhắc tên miền') ? ' — ⚠️ nhắc tên miền, kiểm xem có phải quảng cáo' : '');
    for (const c of prob) {
      L.push(`- [${c.likes}👍 ${c.replies}💬] ${clip(c.text, 500)} — ${c.link}${domain(c)}`);
      for (const rp of c.top_replies.filter(x => x.likes >= 2 || x.by_video_owner).slice(0, 2))
        L.push(`  - ↳ ${rp.by_video_owner ? '(chủ kênh) ' : ''}[${rp.likes}👍] ${clip(rp.text, 300)}`);
    }
    L.push('', `### Câu hỏi (${asks.length})`);
    for (const c of asks) L.push(`- [${c.likes}👍 ${c.replies}💬] ${clip(c.text, 300)} — ${c.link}${domain(c)}`);
    L.push('', `### Hữu ích khác, nhiều like nhất (${other.length})`);
    for (const c of other) L.push(`- [${c.likes}👍 ${c.replies}💬] ${clip(c.text, 300)} — ${c.link}${domain(c)}`);
    L.push('', `### Bị loại vì nghi seeding (${seed.length})`);
    for (const c of seed.slice(0, 15)) L.push(`- ${clip(c.text, 160)} — lý do: ${c.flags.join('; ')}`);
    if (seed.length > 15) L.push(`- … và ${seed.length - 15} comment khác (xem comments.json)`);
    L.push('');
  }
  return L.join('\n');
}

// ---------- Chạy ----------

function searchReport(raw) {
  const now = Date.now();
  const videos = raw.videos.map(v => {
    const views = Number(v.statistics?.viewCount || 0), subs = raw.channels?.[v.snippet.channelId] ?? null;
    const days = Math.max(1, (now - Date.parse(v.snippet.publishedAt)) / 864e5);
    return { id: v.id, title: v.snippet.title, channel: v.snippet.channelTitle, published: v.snippet.publishedAt.slice(0, 10),
      views, views_per_day: Math.round(views / days), subscribers: subs, views_per_sub: subs ? +(views / subs).toFixed(2) : null,
      comment_count: Number(v.statistics?.commentCount || 0), link: `https://www.youtube.com/watch?v=${v.id}` };
  });
  return { fetched_at: raw.fetched_at, queries: raw.queries, quota_used: raw.quota_used, videos };
}

let raw;
if (SEARCH_ONLY) {
  const key = readKey();
  if (!key) fail('Chưa có YouTube API key. Đặt biến YOUTUBE_API_KEY hoặc lưu key vào ~/.aifire/youtube-api-key.txt.\nHướng dẫn: skills/tim-pain-point/references/tao-youtube-api-key.md');
  if (!QUERIES.length && !VIDEO_ARGS.length) fail('Thêm --query "<chủ đề>" hoặc --video <link>.');
  try { raw = await fetchAll(key); } catch (e) { fail(explain(e.reason || e.message)); }
  const r = searchReport(raw);
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(r, null, 2));
  const fmt = n => (n ?? 0).toLocaleString('en-US');
  const L = [`# Video cùng chủ đề — ${r.fetched_at.slice(0, 10)}`, `Từ khóa: ${r.queries.map(q => `"${q}"`).join(', ') || '(chỉ video chỉ định)'} · ${r.videos.length} video · hạn mức ≈ ${r.quota_used} đơn vị`, '',
    '| Lượt xem | Xem/ngày | Xem/người đăng ký | Comment | Ngày đăng | Kênh | Video |', '|---|---|---|---|---|---|---|',
    ...r.videos.map(v => `| ${fmt(v.views)} | ${fmt(v.views_per_day)} | ${v.views_per_sub ?? '?'} | ${fmt(v.comment_count)} | ${v.published} | ${v.channel} | [${v.title.replace(/\|/g, '/')}](${v.link}) |`)];
  fs.writeFileSync(BASE + '.md', L.join('\n') + '\n');
  console.log(`Xong: ${r.videos.length} video. Hạn mức ≈ ${r.quota_used} đơn vị.`);
  for (const v of r.videos.slice(0, 10)) console.log(`  ${fmt(v.views).padStart(10)} views · ${String(v.views_per_sub ?? '?').padStart(5)}x đăng ký · ${v.channel}: ${v.title}`);
  console.log(`Đọc nhanh: ${BASE}.md`);
  process.exit(0);
}
if (REPLAY) {
  raw = JSON.parse(fs.readFileSync(path.resolve(REPLAY), 'utf8'));
} else {
  const key = readKey();
  if (!key) fail('Chưa có YouTube API key. Đặt biến YOUTUBE_API_KEY hoặc lưu key vào ~/.aifire/youtube-api-key.txt.\nHướng dẫn: skills/tim-pain-point/references/tao-youtube-api-key.md');
  if (!QUERIES.length && !VIDEO_ARGS.length) fail('Thêm --query "<chủ đề>" hoặc --video <link>.');
  try { raw = await fetchAll(key); }
  catch (e) { fail(explain(e.reason || e.message)); }
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(BASE + '.raw.json', JSON.stringify(raw));
}

const result = analyze(raw);
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(result, null, 2));
fs.writeFileSync(BASE + '.md', digest(result));
const t = result.totals;
for (const e of result.errors) console.log(`  ⚠️ Chưa đọc hết comment: ${result.videos.find(v => v.id === e.video)?.title || e.video}. ${explain(e.reason)}`);
console.log(`Xong: ${t.videos} video, ${t.comments} comment (hữu ích ${t.huu_ich}, có vấn đề ${t.co_van_de}, câu hỏi ${t.cau_hoi}, nghi seeding ${t.nghi_seeding}). Hạn mức ≈ ${result.quota_used ?? 0} đơn vị.`);
if (t.lan_can.videos) console.log(`Lân cận, không cộng vào số trên: ${t.lan_can.videos} video, ${t.lan_can.comments} comment.`);
if (noMatch(result)) console.log(noMatch(result));
console.log(`Đọc nhanh: ${BASE}.md`);
