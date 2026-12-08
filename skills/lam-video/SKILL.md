---
name: lam-video
description: Chạy dây chuyền làm video cho Creator của AI Fire, có cổng duyệt của người - research đề xuất chủ đề, chờ Creator chọn, viết script và edit plan, chờ Creator chốt, chuẩn bị tài nguyên và shot list, rồi kiểm tra footage sau khi quay để sẵn sàng edit. Dùng khi Creator nói "làm video mới", "làm video về ...", "bắt đầu video", "lên video tuần này".
---

# Làm video (giai đoạn 1: từ chủ đề tới sẵn sàng edit)

Dây chuyền: **Research → [Creator chọn chủ đề] → Tìm pain point → Học nhanh cho Creator → Script + edit plan → [Creator chốt script] → Chuẩn bị tài nguyên + shot list → (Creator quay) → Kiểm tra footage → sẵn sàng edit.**

Thư mục làm việc: `Documents/AIFire/Video Projects/`. Mỗi video một thư mục `<YYYY-MM-DD>-<slug>/`.

Mỗi bước bàn giao bằng file. Nếu phiên làm việc dài, có thể dừng sau mỗi cổng duyệt; lần sau mở phiên mới, đọc file trong thư mục dự án để làm tiếp.

Chuẩn sản xuất (thông số video, brand kit, layout headtalk, âm thanh, QC, bộ công cụ edit): `references/chuan-san-xuat.md`. Đọc trước khi bắt đầu.

## Bước 1 — Research chủ đề

- Creator chưa có chủ đề: làm theo skill `nghien-cuu-chu-de`, ra `_research/<ngày>/de-xuat-chu-de.md`.
- Creator đã đưa chủ đề: vẫn research tool/flow và nhu cầu cho chủ đề đó (bước 4 của `nghien-cuu-chu-de`), ghi một đề xuất duy nhất để Creator xác nhận góc.
- Video là **một bài trong khóa học** (đã có outline khóa): bỏ phần tìm chủ đề. Đọc outline và script các bài trước, rồi viết giáo án bài này theo mẫu `../viet-script/references/prep-mau/L0-giao-an-prep.md` (mục tiêu bài, phương án hook, outline nội dung ↔ demo cần quay, chi tiết phân đoạn, danh sách demo, tài nguyên). Cổng duyệt 1 là Creator duyệt giáo án.

## Bước 2 — CỔNG DUYỆT 1: Creator chọn chủ đề

Hiển thị danh sách và **dừng lại chờ**. Không tự chọn. Creator có thể chọn kèm định dạng ("2, làm Short") hoặc đổi góc.

## Bước 3 — Pain point, học nhanh, rồi script và edit plan

1. Làm theo skill `tim-pain-point`: tạo thư mục dự án, đọc comment YouTube của các video cùng chủ đề (YouTube Data API), lọc seeding, bổ sung nguồn khác, ra `pain-points.md`.
   - Chưa có API key: chỉ Creator làm theo `../tim-pain-point/references/tao-youtube-api-key.md`. Creator muốn làm tiếp ngay thì tìm pain point từ nguồn khác và ghi rõ là chưa đọc comment YouTube.
   - Bài trong khóa học: làm bước này nếu chủ đề bài có video hướng dẫn trên YouTube; không có thì bỏ qua.
2. Làm theo skill `hoc-nhanh`: soạn `hoc-nhanh.md` cho Creator (đọc ~15 phút, thực hành ~30 phút đúng demo sẽ quay) và cập nhật thư viện `Video Projects/kien-thuc/`. Creator đã rành tool thì chỉ làm phần "người xem sẽ hỏi gì" và "không được nói".
3. Làm theo skill `viet-script`: `Script.txt`, `Editing_Notes.md`, `Demo-Asset-Checklist.md`, lồng giải pháp cho các pain point hàng đầu vào script.

## Bước 4 — CỔNG DUYỆT 2: Creator chốt script

Nhắc Creator đọc `hoc-nhanh.md` trước khi sửa lời thoại (hiểu tool thì sửa lời thoại đúng hơn). Cho Creator xem: các pain point hàng đầu (số comment, trích dẫn tiêu biểu) và bảng "Pain point → đoạn giải quyết", viewer outcome, bảng time budget, toàn bộ lời thoại, các phương án hook, edit plan, hướng dẫn demo click-by-click, các chỗ `[CHƯA TEST]`.
- Creator sửa lời thoại → cập nhật `Script.txt` và edit plan cho khớp.
- Còn `[CHƯA TEST]` → đề xuất cách test (agent tự chạy thử nếu không tốn phí, hoặc nhờ Creator) hoặc bỏ câu đó.
- Chỉ khi Creator nói rõ là chốt mới đổi trạng thái thành `ĐÃ DUYỆT <ngày>`.

## Bước 5 — Chuẩn bị tài nguyên và hướng dẫn quay

Làm theo phần A của skill `chuan-bi-quay`: tìm asset có sẵn, viết `Shot-List.md`. Báo Creator ngắn gọn: cần quay những gì, ở đâu có hướng dẫn, và nhắc làm bài thực hành + 5 câu tự kiểm tra trong `hoc-nhanh.md` trước khi bấm quay.

## Bước 6 — Sau khi Creator quay xong

Khi Creator báo đã quay (hoặc mở phiên mới và nói "kiểm tra footage"), làm phần B của skill `chuan-bi-quay`. Kết quả:
- **SẴN SÀNG**: báo Creator và chuyển sang Bước 7.
- **CHƯA SẴN SÀNG**: liệt kê đúng những gì còn thiếu, ai cần làm.

## Bước 7 — Bàn giao sang edit

Bộ công cụ edit chuẩn của quy trình là **AI Fire Video Production Kit** (Python + faster-whisper + FFmpeg + Chrome headless), đã tải về `Documents/AIFire/Video Projects/_reference/production-kit/`. Đọc `README.md` của kit trước: kit chưa được cài và chạy thử trên máy này, và còn thiếu vài phần (xem `references/chuan-san-xuat.md`).
- Stage 1 (headtalk sạch, tăng 1.2×): theo `_shared/headtalk/README.md`. Cài môi trường (venv Python 3.11, model ~1,6 GB) cần Creator đồng ý trước.
- Cách nhanh khi chỉ cần bản cắt thô: `/auto-edit "<thư mục dự án>/Headtalk.mp4" --script "<thư mục dự án>/Script.txt"`. Skill này không tăng 1.2× và không làm các bước QC của kit.
- Dừng chờ Creator nghe duyệt headtalk trước khi dựng visual. Dựng visual, QC và bàn giao thuộc giai đoạn 2 của plugin.

## Kết thúc mỗi lượt

Báo ngắn: đang ở bước nào, file nào vừa tạo, việc tiếp theo của Creator. Không tự đăng, không tải footage lên dịch vụ ngoài, không phát sinh chi phí khi chưa được cho phép.
