// Đọc các bài đang hiện trên trang X đang mở (trang tìm kiếm hoặc một bài). Chỉ đọc, không bấm gì.
// Dán nguyên file vào công cụ chạy JavaScript của trình duyệt. Cuộn xuống rồi chạy lại: kết quả cộng dồn.
// Mỗi bài một dòng riêng, vì công cụ trình duyệt cắt chuỗi dài quá 1.000 ký tự.
(() => {
  const trang = location.pathname + location.search;
  if (window.__baiX?.trang !== trang) window.__baiX = { trang, bai: {} };
  const so = (s, ten) => { const m = new RegExp(`([\\d,.]+) ${ten}`).exec(s); return m ? Number(m[1].replace(/\D/g, '')) : null; };
  for (const a of document.querySelectorAll('article')) {
    const t = a.querySelector('a[href*="/status/"] time');
    const m = /^\/(\w+)\/status\/(\d+)/.exec(t?.closest('a').getAttribute('href') ?? '');
    if (!m) continue; // quảng cáo không có ngày đăng
    const s = [...a.querySelectorAll('[role="group"][aria-label]')].map(e => e.getAttribute('aria-label')).join(' ');
    const chu = [...a.querySelectorAll('[data-testid="tweetText"]')].map(e => e.innerText.replace(/\s+/g, ' ').trim());
    window.__baiX.bai[m[2]] = {
      link: `https://x.com/${m[1]}/status/${m[2]}`,
      ngay: new Date(Date.parse(t.dateTime) + 7 * 3_600_000).toISOString().slice(0, 16).replace('T', ' '), // giờ Việt Nam
      gioTruoc: Math.round((Date.now() - Date.parse(t.dateTime)) / 3_600_000),
      xem: so(s, 'views?'), thich: so(s, 'likes?') ?? 0, comment: so(s, 'repl(?:y|ies)') ?? 0, luu: so(s, 'bookmarks?') ?? 0,
      coHinh: !!a.querySelector('[data-testid="tweetPhoto"], [data-testid="videoPlayer"], video'),
      noiDung: (chu[0] ?? '').slice(0, 600),
    };
  }
  const bai = Object.values(window.__baiX.bai).sort((a, b) => (b.xem ?? 0) - (a.xem ?? 0) || b.thich - a.thich);
  return [`${bai.length} bài`, ...bai.map(b => [b.link, `${b.ngay} (${b.gioTruoc} giờ trước)`, `xem ${b.xem ?? 'mở bài mới thấy'}`, `thích ${b.thich}`, `comment ${b.comment}`, `lưu ${b.luu}`, b.coHinh ? 'có hình/video' : 'không hình', b.noiDung].join(' | '))];
})()
