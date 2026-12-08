# AI Fire — Đội Agent cho Creator

Phiên bản hiện tại: **0.4.1** (08/12/2026)

Plugin cho Claude (desktop tab Code, hoặc Claude Code). Giai đoạn 1: từ chủ đề tới footage sẵn sàng edit.

**Repo này chứa tài liệu nội bộ của khóa học: để private.**

| Skill | Việc |
|---|---|
| `lam-video` | Skill tổng: chạy cả dây chuyền, có 2 cổng duyệt |
| `nghien-cuu-chu-de` | Đề xuất 3–5 chủ đề, đo nhu cầu bằng video vượt trội của các kênh YouTube cùng niche |
| `tim-pain-point` | **Mới.** Đọc comment YouTube của các video cùng chủ đề, lọc comment seeding, tìm vấn đề thật người xem đang gặp và cách giải quyết |
| `viet-script` | Script (lồng giải pháp cho các pain point), ước lượng thời lượng, edit plan theo từng đoạn, checklist demo/asset |
| `chuan-bi-quay` | Cấu trúc thư mục, tìm asset có sẵn, shot list, kiểm tra footage sau khi quay |

## Làm một video

1. Mở Claude ở thư mục `Documents\AIFire`, gõ: **"làm video mới"** (hoặc "làm video về <chủ đề>").
2. Agent đề xuất 3–5 chủ đề kèm điểm và bằng chứng nhu cầu. **Bạn chọn 1.**
3. Agent tìm **pain point**: đọc comment ở 6–10 video YouTube cùng chủ đề, bỏ comment seeding, gom thành danh sách vấn đề người xem hay gặp (bao nhiêu người nhắc, trích nguyên văn, link, cách giải quyết). Kết quả: `pain-points.md`.
4. Agent viết `Script.txt`, `Editing_Notes.md`, `Demo-Asset-Checklist.md`. Hook mở bằng vấn đề lớn nhất, các vấn đề hàng đầu được giải quyết ngay trong video. **Bạn xem pain point, sửa lời thoại và chốt.**
5. Agent tìm asset và viết `Shot-List.md`. **Bạn quay** headtalk và demo theo hướng dẫn.
6. Gõ **"kiểm tra footage"**. Agent kiểm file thật và báo sẵn sàng edit hay còn thiếu gì.
7. Sau 7 ngày đăng: điền views, CTR, retention vào `Video Projects\ket-qua-video.csv` để agent research học.

Hướng dẫn kèm hình (bản trước, chưa có bước pain point): https://claude.ai/artifact/C4MSuSEY61ouMZUSPX1fu9

Edit theo AI Fire Video Production Kit (headtalk sạch, tăng 1.2×); cắt thô nhanh có thể dùng skill `auto-edit`. Dựng visual, QC và bàn giao sẽ thêm ở giai đoạn 2.

## Việc cần làm một lần: tạo YouTube API key

Bước tìm pain point cần một YouTube API key để đọc comment. Key **miễn phí**, tạo mất khoảng 5 phút, không cần thẻ thanh toán. Mỗi người tự tạo và lưu trên máy mình.

Làm theo: [`skills/tim-pain-point/references/tao-youtube-api-key.md`](skills/tim-pain-point/references/tao-youtube-api-key.md)

- Key lưu ở `C:\Users\<tên bạn>\.aifire\youtube-api-key.txt`. Không gửi key qua chat, không dán vào Claude, không để trong thư mục dự án.
- Hạn mức miễn phí 10.000 đơn vị/ngày. Một video dùng khoảng 210–220 đơn vị, nên mỗi ngày làm được hàng chục video.
- Chưa có key thì agent vẫn tìm pain point từ nguồn khác (Hacker News, diễn đàn, GitHub issues) và ghi rõ là chưa đọc comment YouTube.

## Có gì mới

### v0.4.1 (08/12/2026): sửa sau lượt chạy thật đầu tiên (800 comment, 8 video)
- Chỉ đọc video tiếng Anh khi tìm theo từ khóa (lượt thử có lẫn video tiếng Indonesia, tiếng Việt, tiếng Ả Rập). Muốn đọc mọi ngôn ngữ thì thêm `--lang any`.
- Bớt bắt nhầm seeding: comment nhắc "my channel" không còn bị coi là kêu gọi liên hệ; câu ngắn phổ biến nhiều người cùng viết ("heroes don't wear capes") không còn bị coi là trùng lặp.
- Bổ sung vào hướng dẫn 2 kiểu seeding tinh vi agent phải tự đọc ra: bám vào comment người khác để chèn tên tool lạ, và câu slogan quảng cáo khóa học.

### v0.4.0 (08/12/2026): tìm pain point từ comment YouTube
- **Skill mới `tim-pain-point`**, chạy ngay sau khi bạn chọn chủ đề:
  - Lấy comment từ các video cùng chủ đề (video mẫu trong đề xuất + video tìm theo từ khóa) qua YouTube Data API chính thức.
  - Tự gắn cờ **comment seeding**: có link hoặc kêu gọi nhắn Telegram/WhatsApp, nội dung trùng nhau giữa nhiều tài khoản, chủ kênh tự comment, cùng một người comment khắp nơi. Comment khen chung chung ("Great video!") không có thông tin nên cũng bị bỏ qua.
  - Comment bị loại đều ghi lý do để bạn kiểm lại. Comment chê hoặc kêu lỗi **không** bị loại: đó là nguồn pain point tốt nhất.
  - Ra `pain-points.md`: mỗi vấn đề có số comment, trích nguyên văn kèm link, nguyên nhân, cách giải quyết (đã test hay chưa), và nên đưa vào đoạn nào của video. Thêm mục "video khác đang bỏ sót gì" và "câu hỏi hay gặp".
- **Script lồng giải pháp cho pain point:**
  - Hook mở bằng vấn đề số 1, nói bằng chữ của người dùng.
  - 3–5 vấn đề hàng đầu đều có đoạn giải quyết trong video; lỗi lặt vặt gom vào đoạn gỡ lỗi ngắn gần cuối.
  - `Editing_Notes.md` có bảng "Pain point → đoạn giải quyết".
  - Không đọc tên người comment trên video; chỉ nói con số đã đếm thật.
- Dây chuyền `lam-video` thêm bước tìm pain point; ở cổng duyệt 2 bạn xem pain point cùng script.

### v0.3.1
- Sửa script kiểm tra dự án (`kiem-tra-du-an.mjs`): chỉ đọc bảng edit plan 8 cột, không đếm dòng tiêu đề khi đếm từ.
- Thêm link hướng dẫn kèm hình.

## Tham chiếu đi kèm

- 6 script mẫu và 7 giáo án/hướng dẫn demo của khóa "Claude Code + Remotion" (`skills/viet-script/references/`).
- Phân tích 3 kênh mẫu viral (`skills/viet-script/references/kenh-mau-viral.md`).
- Chuẩn sản xuất tổng hợp (`skills/lam-video/references/chuan-san-xuat.md`).
- Video mẫu, PDF tài nguyên và Production Kit nằm ở `Documents\AIFire\Video Projects\_reference\`; brand kit ở `Documents\AIFire\Brand\`.

## Yêu cầu

- Node.js 18+.
- FFmpeg (có ffprobe) để kiểm tra thông số video.
- Internet.
- YouTube API key (miễn phí, xem mục trên) cho bước tìm pain point.

## Cần bổ sung

- `Brand Video Rules.md` trỏ font tới `./Fonts/` nhưng thư mục thật tên `Font/`: sửa một trong hai.
- Script video YouTube độc lập đầu tiên làm theo style kênh mẫu, kèm views/retention sau 7 ngày, để thêm vào thư viện mẫu.
- Phần còn thiếu của Production Kit: renderer v3C đã duyệt, script kiểm tra headtalk Lesson 5–6.

## Cài đặt và cập nhật

- **Gói Team:** Owner vào claude.ai → Organization settings → Plugins & skills → Add → Sync from GitHub, chọn repo này, bật "Sync automatically".
- **Claude Code:** `claude plugin marketplace add aifiredotco/aifire-creator` rồi `claude plugin install aifire-creator@aifire-creator-agents`.

Mỗi lần phát hành bản mới: tăng `version` trong `.claude-plugin/plugin.json`, ghi thay đổi vào mục "Có gì mới", commit và push. Không tăng version thì máy nhân viên vẫn giữ bản cũ.
