# AI Fire — Đội Agent cho Creator

Plugin cho Claude (desktop tab Code, hoặc Claude Code). Giai đoạn 1: từ chủ đề tới footage sẵn sàng edit.

| Skill | Việc |
|---|---|
| `lam-video` | Skill tổng: chạy cả dây chuyền, có 2 cổng duyệt |
| `nghien-cuu-chu-de` | Đề xuất 3–5 chủ đề, đo nhu cầu bằng video vượt trội của các kênh YouTube cùng niche |
| `viet-script` | Script, ước lượng thời lượng, edit plan theo từng đoạn, checklist demo/asset |
| `chuan-bi-quay` | Cấu trúc thư mục, tìm asset có sẵn, shot list, kiểm tra footage sau khi quay |

Edit theo AI Fire Video Production Kit (headtalk sạch, tăng 1.2×); cắt thô nhanh có thể dùng skill `auto-edit`. Dựng visual, QC và bàn giao sẽ thêm ở giai đoạn 2.

Tham chiếu đi kèm: 6 script mẫu và 7 giáo án/hướng dẫn demo của khóa "Claude Code + Remotion" (`skills/viet-script/references/`), chuẩn sản xuất tổng hợp (`skills/lam-video/references/chuan-san-xuat.md`). Video mẫu, PDF tài nguyên và Production Kit nằm ở `Documents\AIFire\Video Projects\_reference\`; brand kit ở `Documents\AIFire\Brand\`.

**Repo này chứa tài liệu nội bộ của khóa học: để private.**

## Một video

Hướng dẫn chi tiết kèm hình từng bước: https://claude.ai/artifact/C4MSuSEY61ouMZUSPX1fu9

1. Mở Claude ở thư mục `Documents\AIFire`, gõ: **"làm video mới"** (hoặc "làm video về <chủ đề>").
2. Agent đề xuất 3–5 chủ đề kèm điểm và bằng chứng nhu cầu. **Bạn chọn 1.**
3. Agent viết `Script.txt`, `Editing_Notes.md`, `Demo-Asset-Checklist.md`. **Bạn sửa lời thoại và chốt.**
4. Agent tìm asset và viết `Shot-List.md`. **Bạn quay** headtalk và demo theo hướng dẫn.
5. Gõ **"kiểm tra footage"**. Agent kiểm file thật và báo sẵn sàng edit hay còn thiếu gì.
6. Sau 7 ngày đăng: điền views, CTR, retention vào `Video Projects\ket-qua-video.csv` để agent research học.

## Yêu cầu

- Node.js 18+.
- FFmpeg (có ffprobe) để kiểm tra thông số video.
- Internet.

## Cần bổ sung

- `Brand Video Rules.md` trỏ font tới `./Fonts/` nhưng thư mục thật tên `Font/`: sửa một trong hai.
- Script video YouTube độc lập đầu tiên làm theo style kênh mẫu, kèm views/retention sau 7 ngày, để thêm vào thư viện mẫu (hiện mới có phân tích kênh mẫu ở `skills/viet-script/references/kenh-mau-viral.md`).
- Phần còn thiếu của Production Kit: renderer v3C đã duyệt, script kiểm tra headtalk Lesson 5–6.

## Cài đặt và cập nhật

Giống plugin `aifire-social-media`: thêm marketplace từ repo GitHub này rồi cài plugin `aifire-creator`. Mỗi lần phát hành: tăng `version` trong `.claude-plugin/plugin.json`, commit và push.
