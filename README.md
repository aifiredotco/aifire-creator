# AI Fire — Đội Agent cho Creator

**Phiên bản 0.7.0** (08/12/2026) · Repo nội bộ, giữ private.

Plugin giúp Creator đi từ **chọn chủ đề → script → quay → video đã edit**. Agent làm phần nghiên cứu, chuẩn bị và **edit video**; bạn quyết định ở các bước in đậm.

## Có gì mới ở bản 0.7

**1. Agent edit video cho bạn (bước cuối của dây chuyền).** Làm theo "AI Fire Creator – Video Editing Prompt Guide" v3.0, dùng 2 prompt:

| Lượt | Agent làm | Bạn làm |
|---|---|---|
| Prompt 1 – Cắt headtalk | Gửi prompt đã điền sẵn những gì lấy được từ thư mục dự án | Điền nốt chỗ trống (thứ tự take, câu cần giữ/bỏ...), gửi lại |
| | Cắt headtalk sạch, tăng 1.2×, kèm transcript và cue map | **Xem/nghe bản clean**, ghi lỗi theo timestamp của bản clean |
| Prompt 2 – Edit video | Gửi prompt đã điền sẵn (demo, asset, edit plan, ref style) | Chọn trạng thái headtalk, ghi feedback, chọn chế độ chạy, gửi lại |
| | Dựng tới bản review | **Xem/nghe toàn bộ bản review** |
| Prompt 3 – Sửa lỗi | Gửi khung sửa lỗi, sửa đúng chỗ, giữ bản cũ | Ghi lỗi `Timestamp \| Lỗi \| Cách sửa`, lặp tới khi duyệt final |

- Mỗi lượt chỉ một prompt. Prompt bằng tiếng Anh; bạn điền và nhận báo cáo bằng tiếng Việt.
- Agent không cài phần mềm, không tải model, không dùng dịch vụ trả phí, không tự đăng video khi bạn chưa đồng ý.
- Prompt Guide gốc và 3 prompt template lưu trong `skills/edit-video/references/`.

**2. 3 kênh ref style chỉ dùng cho phần edit.**

| Nhóm | Kênh | Dùng cho |
|---|---|---|
| Kênh research chủ đề (8 kênh) | Fireship, Nate Herk, Tina Huang, Matt Wolfe, Paul J Lipsky, Nick Saraev, Bijan Bowen, Malva AI | Tìm chủ đề hot |
| Kênh ref style (3 kênh) | Ben AI, kaye.creatives, Jason Lee | **Chỉ phần edit video**: bố cục, cách dựng, motion. Không dùng cho nội dung, script, hook |

Muốn thêm/bớt kênh research: sửa danh sách `- @handle` trong `skills/nghien-cuu-chu-de/references/kenh-youtube.md`.

## Các tính năng có từ bản trước

- **Bài học nhanh cho Creator (0.5):** agent soạn `hoc-nhanh.md` (đọc ~15 phút, thực hành ~30 phút đúng demo sẽ quay): tool là gì, giá/giới hạn, lỗi hay gặp, câu người xem sẽ hỏi, **điều không được nói**, 5 câu tự kiểm tra. Lưu chung vào `Video Projects\kien-thuc\`. Rành tool rồi thì nói "mình rành tool này rồi".
- **Pain point từ comment YouTube (0.4):** agent đọc ~800 comment cùng chủ đề, tự loại comment seeding (quảng cáo, chèn link, khen chung chung...), giữ comment chê/kêu lỗi. Ra `pain-points.md`; hook mở bằng vấn đề lớn nhất và script giải quyết các vấn đề hàng đầu.

## Làm một video

1. Mở Claude ở thư mục `Documents\AIFire`, gõ **"làm video mới"** (hoặc "làm video về <chủ đề>").
2. Agent quét 8 kênh research và đề xuất 3–5 chủ đề. **Bạn chọn 1.**
3. Agent đọc comment YouTube và viết `pain-points.md`.
4. Agent soạn `hoc-nhanh.md` cho bạn. **Bạn đọc trước khi duyệt script.**
5. Agent viết script và edit plan. **Bạn xem pain point, sửa lời thoại và chốt.**
6. Agent viết shot list. **Bạn làm bài thực hành + 5 câu tự kiểm tra trong `hoc-nhanh.md`, rồi quay** headtalk và demo.
7. Nhắn **"quay xong rồi"**: agent kiểm tra footage, rồi gửi **Prompt 1**. *(mới)* **Bạn điền nốt và gửi lại.**
8. Agent cắt headtalk. **Bạn xem bản clean, điền Prompt 2 và gửi lại.** *(mới)*
9. Agent dựng bản review. **Bạn xem, gửi lỗi qua Prompt 3 tới khi duyệt final.** *(mới)*
10. 7 ngày sau khi đăng: **bạn điền** views, CTR, retention vào `Video Projects\ket-qua-video.csv`.

Hướng dẫn kèm hình (chưa có bước 3, 4 và 7–9): https://claude.ai/artifact/C4MSuSEY61ouMZUSPX1fu9

## Trước khi dùng: lưu YouTube API key (làm một lần)

Bước 3 cần key để đọc comment. Key **miễn phí**, không cần thẻ thanh toán.

- **Nếu quản lý đã gửi key cho bạn:** mở PowerShell, chạy lần lượt 2 lệnh dưới, dán key khi được hỏi rồi Enter.
  ```powershell
  New-Item -ItemType Directory -Force "$HOME\.aifire" | Out-Null
  Read-Host "Dán YouTube API key" | Set-Content -NoNewline -Encoding ascii "$HOME\.aifire\youtube-api-key.txt"
  ```
- **Nếu tự tạo key:** làm theo [hướng dẫn tạo key](skills/tim-pain-point/references/tao-youtube-api-key.md), mất khoảng 5 phút.

Lưu ý:
- **Không dán key vào khung chat với Claude**, không gửi key qua nhóm chat chung.
- Mỗi video dùng khoảng 210 trên 10.000 đơn vị miễn phí mỗi ngày, cả team dùng thoải mái.
- Chưa có key thì agent vẫn làm tiếp bằng nguồn khác và ghi rõ là chưa đọc comment YouTube.

## Cần cài

Node.js 18+, FFmpeg, Internet.

Bước edit cần thêm skill **`video-use`** trên máy (thường ở `%USERPROFILE%.claudeskillsideo-use`) và Production Kit ở `DocumentsAIFireVideo Projects_referenceproduction-kit`. Chưa có thì agent báo; lần đầu cài môi trường (Python, model nhận giọng) agent sẽ hỏi bạn trước.

## Còn thiếu (cần người bổ sung)

- `Brand Video Rules.md` ghi thư mục font là `Fonts/`, nhưng thư mục thật tên là `Font/`: sửa một trong hai.
- Video YouTube đầu tiên làm theo quy trình mới (edit theo style 3 kênh ref style), kèm số liệu sau 7 ngày, để làm mẫu cho các video sau.
- Production Kit còn thiếu: renderer v3C đã duyệt, script kiểm tra headtalk Lesson 5–6.

---

<details>
<summary>Dành cho người quản lý plugin</summary>

**Các skill**

| Skill | Việc |
|---|---|
| `lam-video` | Chạy cả dây chuyền, có 5 cổng duyệt |
| `nghien-cuu-chu-de` | Đề xuất chủ đề bằng số liệu video vượt trội của 8 kênh research (`references/kenh-youtube.md`) |
| `tim-pain-point` | Đọc comment YouTube (YouTube Data API), lọc seeding, ra `pain-points.md` |
| `hoc-nhanh` | Bài học nhanh cho Creator về tool/chủ đề mới (`hoc-nhanh.md`), lưu vào thư viện `Video Projects\kien-thuc\` |
| `viet-script` | Script, thời lượng, edit plan, checklist demo/asset |
| `chuan-bi-quay` | Asset, shot list, kiểm tra footage |
| `edit-video` | Agent edit video qua Prompt 1 (cắt headtalk), Prompt 2 (edit), Prompt 3 (sửa lỗi); style dựng theo 3 kênh ref style |

**Lịch sử thay đổi**
- **0.7.0:** thêm skill `edit-video` theo "AI Fire Creator – Video Editing Prompt Guide" v3.0 (bản lưu và 3 prompt template trong `skills/edit-video/references/`, nguồn: https://claude.ai/artifact/RoeGX9idvz8UqwUGjJQQrq). `lam-video` thêm bước 7 edit với 3 cổng duyệt mới. 3 kênh ref style chỉ còn dùng cho phần edit: `kenh-mau-viral.md` chuyển thành `edit-video/references/kenh-ref-style.md`, bỏ phần hook, cấu trúc nội dung, tiêu đề, thumbnail; `viet-script` không lấy hook/tiêu đề từ các kênh này nữa.
- **0.6.0:** research chủ đề quét 8 kênh CEO chọn (Fireship, nateherk, TinaHuang1, mreflow, PaulJLipsky, nicksaraev, Bijanbowen, malvaAI), thay danh sách 18 kênh cũ. Ben AI, kaye.creatives, Jason Lee chuyển hẳn sang vai trò ref style: bỏ khỏi điểm "Nhu cầu" khi chấm chủ đề, thêm vào bước lên edit plan của `viet-script`. Chạy thử: quét đủ 8/8 kênh, 56 video trong 14 ngày.
- **0.5.0:** thêm skill `hoc-nhanh`. Dây chuyền `lam-video` chạy nó sau bước pain point; `viet-script` đọc nó để lời thoại khớp dữ kiện đã kiểm và tránh mục "không được nói"; `Shot-List.md` có checklist "Trước khi bấm quay". Chạy thử với chủ đề Claude Motion: bắt được câu trong script cũ nói Motion xử lý âm thanh, trong khi docs chính thức không xác nhận.
- **0.4.1:** chỉ đọc video tiếng Anh khi tìm theo từ khóa (thêm `--lang any` để đọc mọi ngôn ngữ). Bớt bắt nhầm seeding: không còn bắt câu nhắc "my channel" và câu ngắn phổ biến nhiều người cùng viết. Hướng dẫn thêm 2 kiểu seeding tinh vi: bám comment người khác để chèn tên tool lạ, và slogan quảng cáo khóa học.
- **0.4.0:** thêm skill `tim-pain-point`; script lồng giải pháp cho pain point, có bảng "Pain point → đoạn giải quyết" trong `Editing_Notes.md`.
- **0.3.1:** sửa script kiểm tra dự án; thêm link hướng dẫn kèm hình.

**Tài liệu tham chiếu:** Prompt Guide edit và kênh ref style ở `skills/edit-video/references/` (doc gốc đổi thì lưu lại file ở đây); script mẫu và giáo án ở `skills/viet-script/references/`; chuẩn sản xuất ở `skills/lam-video/references/chuan-san-xuat.md`; video mẫu và Production Kit ở `Documents\AIFire\Video Projects\_reference\`; brand kit ở `Documents\AIFire\Brand\`.

**Cài đặt:** gói Team: claude.ai → Organization settings → Plugins & skills → Add → Sync from GitHub, chọn repo này, bật "Sync automatically". Claude Code: `claude plugin marketplace add aifiredotco/aifire-creator` rồi `claude plugin install aifire-creator@aifire-creator-agents`.

**Phát hành bản mới:** tăng `version` trong `.claude-plugin/plugin.json`, ghi vào "Lịch sử thay đổi", commit và push. Không tăng version thì máy nhân viên giữ bản cũ.

</details>
