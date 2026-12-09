---
name: lam-video
description: Chạy dây chuyền làm video cho Creator của AI Fire, có cổng duyệt của người - research đề xuất chủ đề, chờ Creator chọn, viết script và edit plan, chờ Creator chốt, chuẩn bị tài nguyên và shot list, kiểm tra footage sau khi quay, rồi agent edit video qua Prompt 1 (cắt headtalk) và Prompt 2 (edit video) do Creator hoàn thiện, tới bản review và bản final. Dùng khi Creator nói "làm video mới", "làm video về ...", "bắt đầu video", "lên video tuần này", hoặc dán chủ đề, link, brief do Creator/Leader tự tìm.
---

# Làm video (từ chủ đề tới video đã edit)

Dây chuyền: **Research → [Creator chọn chủ đề] → Tìm pain point → Học nhanh cho Creator → Script + edit plan → [Creator chốt script] → Chuẩn bị tài nguyên + shot list → (Creator quay) → Kiểm tra footage → [Creator hoàn thiện Prompt 1] → Cắt headtalk → [Creator duyệt headtalk, hoàn thiện Prompt 2] → Edit video → [Creator xem bản review, sửa lỗi] → Final.**

Thư mục làm việc: `Documents/AIFire/Video Projects/`. Mỗi video một thư mục `<YYYY-MM-DD>-<slug>/`.

Mỗi bước bàn giao bằng file. Nếu phiên làm việc dài, có thể dừng sau mỗi cổng duyệt; lần sau mở phiên mới, đọc file trong thư mục dự án để làm tiếp.

Chuẩn sản xuất (thông số video, brand kit, layout headtalk, âm thanh, QC, bộ công cụ edit): `references/chuan-san-xuat.md`. Đọc trước khi bắt đầu.

## Bước 1 — Research chủ đề

- Creator chưa có chủ đề: làm theo skill `nghien-cuu-chu-de`, ra `_research/<ngày>/de-xuat-chu-de.md`.
- Creator hoặc Leader đã có chủ đề (gõ "làm video về …", dán link hoặc brief): làm mục "Chủ đề có sẵn" của skill `nghien-cuu-chu-de`. Ra `_research/<ngày>/<slug>/de-xuat-chu-de.md` với đúng một chủ đề, cùng định dạng như khi agent tự tìm, nên mọi bước sau chạy y hệt. Chủ đề Leader giao không bị loại; phần Leader đã chốt (góc, hook, tiêu đề, định dạng) được giữ nguyên tới script.
- Video là **một bài trong khóa học** (đã có outline khóa): bỏ phần tìm chủ đề. Đọc outline và script các bài trước, rồi viết giáo án bài này theo mẫu `../viet-script/references/prep-mau/L0-giao-an-prep.md` (mục tiêu bài, phương án hook, outline nội dung ↔ demo cần quay, chi tiết phân đoạn, danh sách demo, tài nguyên). Cổng duyệt 1 là Creator duyệt giáo án.

## Bước 2 — CỔNG DUYỆT 1: Creator chọn chủ đề

Hiển thị danh sách và **dừng lại chờ**. Không tự chọn. Creator có thể chọn kèm định dạng ("2, làm Short") hoặc đổi góc.
Chủ đề có sẵn: cho Creator xem bản đã chuẩn hóa (góc, người xem, định dạng, bằng chứng nhu cầu, cảnh báo nếu có) và chờ Creator xác nhận.

## Bước 3 — Pain point, học nhanh, rồi script và edit plan

1. Làm theo skill `tim-pain-point`: tạo thư mục dự án, đọc comment YouTube của các video cùng chủ đề (YouTube Data API), lọc seeding, bổ sung nguồn khác, ra `pain-points.md`.
   - Chưa có API key: chỉ Creator làm theo `../tim-pain-point/references/tao-youtube-api-key.md`. Creator muốn làm tiếp ngay thì tìm pain point từ nguồn khác và ghi rõ là chưa đọc comment YouTube.
   - Bài trong khóa học: làm bước này nếu chủ đề bài có video hướng dẫn trên YouTube; không có thì bỏ qua.
2. Làm theo skill `hoc-nhanh`: soạn `hoc-nhanh.md` cho Creator (đọc ~15 phút, thực hành ~30 phút đúng demo sẽ quay) và cập nhật thư viện `Video Projects/kien-thuc/`. Creator đã rành tool thì chỉ làm phần "người xem sẽ hỏi gì" và "không được nói".
3. Làm theo skill `viet-script`: `Script.txt`, `Editing_Notes.md`, `Demo-Asset-Checklist.md`, lồng giải pháp cho các pain point hàng đầu vào script.

**Hạn đăng:** nếu chủ đề đã chọn có dòng `Cần đăng trước`, chép dòng đó lên đầu `Editing_Notes.md`. Ở mỗi cổng duyệt và khi báo cuối lượt, nhắc số ngày còn lại. Còn ít ngày thì gợi ý rút gọn (bỏ bước học nhanh nếu Creator đã rành tool, chọn `AUTO TO REVIEW` ở Prompt 2, làm bản ngắn hơn), Creator quyết.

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

## Bước 7 — Edit video (agent là người edit)

Làm theo skill `edit-video`, theo "AI Fire Creator – Video Editing Prompt Guide" v3.0:
1. Gửi **Prompt 1 (cắt headtalk)** đã điền sẵn từ file dự án, nhắc Creator hoàn thiện các chỗ còn trống rồi gửi lại. **CỔNG DUYỆT 3: chờ Creator gửi lại Prompt 1.**
2. Chạy Prompt 1 bằng skill `video-use` + Production Kit, giao bản clean headtalk. **CỔNG DUYỆT 4: Creator xem/nghe bản clean, chọn trạng thái, hoàn thiện Prompt 2 và gửi lại.**
3. Chạy Prompt 2, dựng tới bản review (dừng ở motion preview hoặc plan nếu Creator chọn). **CỔNG DUYỆT 5: Creator xem bản review, gửi lỗi qua Prompt 3 sửa lỗi; lặp tới khi duyệt final.**

Mỗi lượt chỉ gửi một prompt. Cài môi trường, tải model, dùng API trả phí đều cần Creator đồng ý trước. Không tự đăng video.

## Kết thúc mỗi lượt

Báo ngắn: đang ở bước nào, file nào vừa tạo, việc tiếp theo của Creator (điền prompt nào, xem file nào). Không tự đăng, không tải footage lên dịch vụ ngoài, không phát sinh chi phí khi chưa được cho phép.
