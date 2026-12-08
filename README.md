# AI Fire — Đội Agent cho Creator

**Phiên bản 0.6.0** (08/12/2026) · Repo nội bộ, giữ private.

Plugin giúp Creator đi từ **chọn chủ đề → script → quay → footage sẵn sàng edit**. Agent làm phần nghiên cứu và chuẩn bị, bạn quyết định ở các bước in đậm.

## Có gì mới ở bản 0.6

**Tách rõ 2 nhóm kênh YouTube: nhóm để tìm chủ đề hot, nhóm để học style dựng.**

| Nhóm | Kênh | Dùng ở bước |
|---|---|---|
| **Kênh research chủ đề** (8 kênh) | Fireship, Nate Herk, Tina Huang, Matt Wolfe, Paul J Lipsky, Nick Saraev, Bijan Bowen, Malva AI | Bước 2: agent quét video mới, tìm video có lượt xem vượt trội để đề xuất chủ đề |
| **Kênh ref style** (3 kênh) | Ben AI, kaye.creatives, Jason Lee | Bước 5: hook, tiêu đề, thumbnail và **cách dựng** trong edit plan |

- 3 kênh ref style **không còn** được dùng để chọn chủ đề hay cộng điểm chủ đề.
- Edit plan của video YouTube giờ ghi rõ đoạn nào dựng theo kỹ thuật nào của kênh ref style (mặt người nói thu nhỏ khi có UI, nền sáng, zoom UI thật, thẻ chương...).
- Muốn thêm/bớt kênh research: sửa danh sách `- @handle` trong `skills/nghien-cuu-chu-de/references/kenh-youtube.md`.

## Bản 0.5: bài học nhanh cho Creator

**Agent soạn bài học nhanh cho chính bạn khi làm video về một tool mới.** Bạn là người đứng trước camera, nên cần hiểu tool để nói tự nhiên, demo không vấp và trả lời được comment.

- File `hoc-nhanh.md` trong thư mục dự án: **đọc ~15 phút, thực hành ~30 phút**.
- Gồm: tool là gì, khái niệm cốt lõi, gói/giá/giới hạn (có link nguồn chính thức), **bài thực hành đúng demo sẽ quay**, lỗi hay gặp, câu hỏi người xem sẽ hỏi, **những điều không được nói**, và 5 câu tự kiểm tra.
- Bước nào agent chưa tự thử được (ví dụ cần tài khoản trả phí) thì ghi rõ **"CHƯA TEST — bạn thử"**.
- Đã rành tool thì nói "mình rành tool này rồi": agent chỉ soạn phần câu hỏi người xem và điều không được nói.
- Mỗi bài học được lưu vào thư viện chung `Video Projects\kien-thuc\`. Lần sau làm video về cùng tool, agent chỉ cập nhật phần đã đổi; người mới vào cũng đọc được.

## Bản 0.4: đọc comment YouTube tìm pain point

**Agent đọc comment YouTube để biết người xem đang gặp khó khăn gì, rồi đưa cách giải quyết vào script.**

- Sau khi bạn chọn chủ đề, agent đọc khoảng 800 comment ở 8 video YouTube cùng chủ đề.
- Agent tự loại **comment seeding**: quảng cáo, chèn link, rủ nhắn Telegram, nhiều tài khoản viết cùng một câu, khen chung chung kiểu "Great video!". Comment bị loại đều ghi lý do.
- Comment chê hoặc kêu lỗi **được giữ lại**, vì đó chính là vấn đề thật của người xem.
- Kết quả là file `pain-points.md`: mỗi vấn đề có số người nhắc tới, câu trích nguyên văn kèm link, và cách giải quyết.
- Script dùng file này: **hook mở bằng vấn đề lớn nhất**, các vấn đề hàng đầu được giải quyết ngay trong video.

## Làm một video

1. Mở Claude ở thư mục `Documents\AIFire`, gõ **"làm video mới"** (hoặc "làm video về <chủ đề>").
2. Agent quét 8 kênh research và đề xuất 3–5 chủ đề. **Bạn chọn 1.**
3. Agent đọc comment YouTube và viết `pain-points.md`.
4. Agent soạn `hoc-nhanh.md` cho bạn. **Bạn đọc trước khi duyệt script.**
5. Agent viết script và edit plan theo style 3 kênh ref style. **Bạn xem pain point, sửa lời thoại và chốt.**
6. Agent viết shot list. **Bạn làm bài thực hành + 5 câu tự kiểm tra trong `hoc-nhanh.md`, rồi quay** headtalk và demo.
7. Gõ **"kiểm tra footage"**: agent báo đã sẵn sàng edit hay còn thiếu gì.
8. 7 ngày sau khi đăng: **bạn điền** views, CTR, retention vào `Video Projects\ket-qua-video.csv`.

Hướng dẫn kèm hình (chưa có bước 3 và 4): https://claude.ai/artifact/C4MSuSEY61ouMZUSPX1fu9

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

## Còn thiếu (cần người bổ sung)

- `Brand Video Rules.md` ghi thư mục font là `Fonts/`, nhưng thư mục thật tên là `Font/`: sửa một trong hai.
- Video YouTube đầu tiên làm theo style 3 kênh ref style, kèm số liệu sau 7 ngày, để làm mẫu cho các video sau.
- Production Kit còn thiếu: renderer v3C đã duyệt, script kiểm tra headtalk Lesson 5–6.

---

<details>
<summary>Dành cho người quản lý plugin</summary>

**Các skill**

| Skill | Việc |
|---|---|
| `lam-video` | Chạy cả dây chuyền, có 2 cổng duyệt |
| `nghien-cuu-chu-de` | Đề xuất chủ đề bằng số liệu video vượt trội của 8 kênh research (`references/kenh-youtube.md`) |
| `tim-pain-point` | Đọc comment YouTube (YouTube Data API), lọc seeding, ra `pain-points.md` |
| `hoc-nhanh` | Bài học nhanh cho Creator về tool/chủ đề mới (`hoc-nhanh.md`), lưu vào thư viện `Video Projects\kien-thuc\` |
| `viet-script` | Script, thời lượng, edit plan, checklist demo/asset |
| `chuan-bi-quay` | Asset, shot list, kiểm tra footage |

**Lịch sử thay đổi**
- **0.6.0:** research chủ đề quét 8 kênh CEO chọn (Fireship, nateherk, TinaHuang1, mreflow, PaulJLipsky, nicksaraev, Bijanbowen, malvaAI), thay danh sách 18 kênh cũ. Ben AI, kaye.creatives, Jason Lee chuyển hẳn sang vai trò ref style: bỏ khỏi điểm "Nhu cầu" khi chấm chủ đề, thêm vào bước lên edit plan của `viet-script`. Chạy thử: quét đủ 8/8 kênh, 56 video trong 14 ngày.
- **0.5.0:** thêm skill `hoc-nhanh`. Dây chuyền `lam-video` chạy nó sau bước pain point; `viet-script` đọc nó để lời thoại khớp dữ kiện đã kiểm và tránh mục "không được nói"; `Shot-List.md` có checklist "Trước khi bấm quay". Chạy thử với chủ đề Claude Motion: bắt được câu trong script cũ nói Motion xử lý âm thanh, trong khi docs chính thức không xác nhận.
- **0.4.1:** chỉ đọc video tiếng Anh khi tìm theo từ khóa (thêm `--lang any` để đọc mọi ngôn ngữ). Bớt bắt nhầm seeding: không còn bắt câu nhắc "my channel" và câu ngắn phổ biến nhiều người cùng viết. Hướng dẫn thêm 2 kiểu seeding tinh vi: bám comment người khác để chèn tên tool lạ, và slogan quảng cáo khóa học.
- **0.4.0:** thêm skill `tim-pain-point`; script lồng giải pháp cho pain point, có bảng "Pain point → đoạn giải quyết" trong `Editing_Notes.md`.
- **0.3.1:** sửa script kiểm tra dự án; thêm link hướng dẫn kèm hình.

**Tài liệu tham chiếu:** script mẫu và giáo án ở `skills/viet-script/references/`; chuẩn sản xuất ở `skills/lam-video/references/chuan-san-xuat.md`; video mẫu và Production Kit ở `Documents\AIFire\Video Projects\_reference\`; brand kit ở `Documents\AIFire\Brand\`.

**Cài đặt:** gói Team: claude.ai → Organization settings → Plugins & skills → Add → Sync from GitHub, chọn repo này, bật "Sync automatically". Claude Code: `claude plugin marketplace add aifiredotco/aifire-creator` rồi `claude plugin install aifire-creator@aifire-creator-agents`.

**Phát hành bản mới:** tăng `version` trong `.claude-plugin/plugin.json`, ghi vào "Lịch sử thay đổi", commit và push. Không tăng version thì máy nhân viên giữ bản cũ.

</details>
