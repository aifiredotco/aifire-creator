---
name: lam-video
description: Chạy dây chuyền làm video cho Creator của AI Fire, có cổng duyệt của người - research đề xuất chủ đề, chờ Creator chọn, chốt hướng nội dung, thử demo thật trước, viết script và edit plan từ kết quả demo, chờ Creator chốt, chuẩn bị tài nguyên và shot list, kiểm tra footage sau khi quay, rồi agent edit video qua Prompt 1 (cắt headtalk) và Prompt 2 (edit video) do Creator hoàn thiện, tới bản review và bản final. Dùng khi Creator nói "làm video mới", "làm video về ...", "bắt đầu video", "lên video tuần này", hoặc dán chủ đề, link, brief do Creator/Leader tự tìm. Cũng dùng khi Creator nói "làm tiếp video ...", "bước này em làm với ChatGPT", hoặc dán lại script, kết quả demo đã làm ở ChatGPT.
---

# Làm video (từ chủ đề tới video đã edit)

Dây chuyền: **Research → [Creator chọn chủ đề] → Tìm pain point → Học nhanh cho Creator → Hướng nội dung + Script Base + thẻ demo → [Creator duyệt hướng] → Thử demo và quay luôn → Script + edit plan từ kết quả thật → [Creator chốt script] → Shot list phần còn thiếu → (Creator quay headtalk) → Kiểm tra footage → [Creator hoàn thiện Prompt 1] → Cắt headtalk → [Creator duyệt headtalk, hoàn thiện Prompt 2] → Edit video → [Creator xem bản review, sửa lỗi] → Final.**

Thư mục làm việc: `Documents/AIFire/Video Projects/`. Mỗi video một thư mục `<YYYY-MM-DD>-<slug>/`.

Mỗi bước bàn giao bằng file. Nếu phiên làm việc dài, có thể dừng sau mỗi cổng duyệt; lần sau mở phiên mới, đọc file trong thư mục dự án để làm tiếp.

**Làm tiếp dự án dở** (mở phiên mới, vừa cài bản mới, Creator nói "làm tiếp"): bắt đầu từ file đã có, **không làm lại phần đã xong**. Lúc mở phiên agent được báo danh sách video đang dở; không có thì tìm trong `Video Projects/`.

| Đã có | Làm tiếp từ |
|---|---|
| `_research/…/de-xuat-chu-de.md`, chưa có thư mục video | Cổng duyệt 1. Đọc file đó và cho Creator chọn, không research lại. Chưa có mục use case trên X thì làm thêm **sau khi Creator chọn**, ghi vào thư mục dự án |
| `de-xuat-chu-de.md` trong thư mục dự án | Bước 3, làm nốt file còn thiếu |
| `huong-noi-dung.md`, `the-demo.md` còn `CHỜ DUYỆT` | Viết thêm `script-base.md` nếu chưa có, rồi cổng duyệt 2 |
| Hai file trên đã `ĐÃ DUYỆT` | Bước 4. Chưa có `script-base.md` thì **không quay lại cổng 2**: viết thêm để dùng ở bước script hoặc bàn giao, không cần duyệt lại. Đã có `ket-qua-demo.md` thì khỏi viết |
| Có `ban-giao.md` mà `Script.txt` chưa duyệt, hoặc Creator dán kết quả làm ở ngoài | `references/lam-ngoai.md`, phần B |
| `Script.txt` `ĐÃ DUYỆT` | Bước 5 |

File làm từ bản cũ vẫn dùng được nguyên như vậy: không đổi tên, không viết lại theo mẫu mới, không đổi dòng `Trạng thái` đã duyệt.

Dự án từ bản 0.8 có `Script.txt` đã `ĐÃ DUYỆT` thì đi tiếp từ Bước 5, không cần `huong-noi-dung.md` hay `ket-qua-demo.md`. Khi sửa lời thoại của dự án này, vẫn chạy `kiem-tra-script.mjs` nhưng bỏ qua riêng dòng báo thiếu `ket-qua-demo.md`. Script còn nháp thì làm phần thử demo (Bước 3 việc 3) trước khi viết tiếp. Dòng `Trạng thái` trong `the-demo.md` cho biết cổng 2 đã duyệt chưa (video không cần demo: trong `huong-noi-dung.md`).

**Tiến độ được báo tự động** về trang Video của team.aifire.co, dựa vào file trong thư mục dự án (xem `hooks/` của plugin). Không hỏi Creator mất bao lâu, không ghi `thoi-gian.csv`. Việc của bạn là giữ đúng tên file và các dòng đánh dấu, và **đổi trạng thái ngay khi Creator duyệt**: `Trạng thái: ĐÃ DUYỆT` (hướng, thẻ demo, giáo án), `TRẠNG THÁI: ĐÃ DUYỆT` (`Script.txt`), `BẢN REVIEW:` và `FINAL: ĐÃ DUYỆT` (`edit/tien-do.md`). Quên đổi thì trên web video vẫn kẹt ở bước cũ.

**Creator làm bước nào ở ngoài (ChatGPT, tool khác) thì quy trình chuyển sang chờ, không dừng.** Creator nói "bước này em làm với ChatGPT", "để em tự viết script" nghĩa là agent giao việc và chờ nhận lại, không phải kết thúc video. Làm theo `references/lam-ngoai.md`: phần A lúc giao, phần B lúc Creator dán lại.

Chuẩn sản xuất (thông số video, brand kit, layout headtalk, âm thanh, QC, bộ công cụ edit): `references/chuan-san-xuat.md`. Đọc trước khi bắt đầu.

## Bước 1 — Research chủ đề

- Creator chưa có chủ đề: làm theo skill `nghien-cuu-chu-de`, ra `_research/<ngày>/de-xuat-chu-de.md`.
- Leader giao đề qua bot Telegram và Creator đã bấm Nhận đề: lúc mở phiên agent được báo đề kèm mã đề. Làm như chủ đề có sẵn dưới đây, Người giao là người đã giao, và giữ dòng `Mã đề` trong `de-xuat-chu-de.md` (xem skill `nghien-cuu-chu-de`).
- Creator hoặc Leader đã có chủ đề (gõ "làm video về …", dán link hoặc brief): làm mục "Chủ đề có sẵn" của skill `nghien-cuu-chu-de`. Ra `_research/<ngày>/<slug>/de-xuat-chu-de.md` với đúng một chủ đề, cùng định dạng như khi agent tự tìm, nên mọi bước sau chạy y hệt. Chủ đề Leader giao không bị loại; phần Leader đã chốt (góc, hook, tiêu đề, định dạng) được giữ nguyên tới script.
- Video là **một bài trong khóa học** (đã có outline khóa): bỏ phần tìm chủ đề. Đọc outline và script các bài trước, rồi viết giáo án bài này theo mẫu `../viet-script/references/prep-mau/L0-giao-an-prep.md` (mục tiêu bài, phương án hook, outline nội dung ↔ demo cần quay, chi tiết phân đoạn, danh sách demo, tài nguyên). Tạo thư mục dự án và lưu giáo án thành `giao-an.md` trong đó; đầu file có dòng `Câu hỏi xuyên suốt: <…>` và `Trạng thái: CHỜ DUYỆT`. Cổng duyệt 1 là Creator duyệt giáo án (đổi thành `ĐÃ DUYỆT <ngày>`). Sau đó vẫn thử demo trước khi viết lời thoại.

## Bước 2 — CỔNG DUYỆT 1: Creator chọn chủ đề

Hiển thị danh sách và **dừng lại chờ**. Không tự chọn. Creator có thể chọn kèm định dạng ("2, làm Short") hoặc đổi góc.
Chủ đề có sẵn: cho Creator xem bản đã chuẩn hóa (góc, người xem, định dạng, bằng chứng nhu cầu, cảnh báo nếu có) và chờ Creator xác nhận.

Creator chọn xong thì tạo thư mục dự án và ghi `de-xuat-chu-de.md` trong đó: chỉ chép chủ đề đã chọn, thêm dòng đầu `Creator chọn: <ngày> · định dạng <…> · đổi so với đề xuất: <… | không>`. Các bước sau đọc file này, kể cả khi mở phiên mới.

## Bước 3 — Pain point, học nhanh, hướng nội dung, Script Base và thẻ demo

1. Làm theo skill `tim-pain-point`: tạo thư mục dự án, đọc comment YouTube của các video đúng chủ đề (YouTube Data API), lọc seeding, bổ sung nguồn khác, ra `pain-points.md`.
   - Chưa có API key: chỉ Creator làm theo `../tim-pain-point/references/tao-youtube-api-key.md`. Creator muốn làm tiếp ngay thì tìm pain point từ nguồn khác và ghi rõ là chưa đọc comment YouTube.
   - Bài trong khóa học: làm bước này nếu chủ đề bài có video hướng dẫn trên YouTube; không có thì bỏ qua và ghi lý do vào `giao-an.md`.
2. Làm theo skill `hoc-nhanh`: soạn `hoc-nhanh.md` cho Creator (đọc ~10 phút) và cập nhật thư viện `Video Projects/kien-thuc/`. Creator đã rành tool thì chỉ làm phần "người xem sẽ hỏi gì" và "không được nói".
3. Làm theo skill `thu-demo`, phần A: ra `huong-noi-dung.md` (1 trang), `script-base.md` (hook, khung bài kèm số phút, phần nói được ngay) và `the-demo.md` (một use case chính, tối đa 3 demo, bảng kiểm khả năng, từng bước bấm, prompt đầy đủ).

**CỔNG DUYỆT 2: Creator duyệt hướng nội dung, Script Base và thẻ demo.** Đây là lúc rẻ nhất để đổi hướng, nên hỏi Creator (và Leader nếu chủ đề Leader giao) ngay ở đây, đừng để tới khi có script. Duyệt xong thì đổi dòng `Trạng thái` trong `huong-noi-dung.md` và `the-demo.md` thành `ĐÃ DUYỆT <ngày>`. Script Base là khung, **chưa phải script**: chỗ phụ thuộc kết quả demo để trống `[CHỜ DEMO …]`, chưa tạo `Script.txt`.

**Hạn đăng:** nếu chủ đề đã chọn có dòng `Cần đăng trước`, chép dòng đó lên đầu `huong-noi-dung.md`, sau này lên đầu `Editing_Notes.md`. Ở mỗi cổng duyệt và khi báo cuối lượt, nhắc số ngày còn lại. Còn ít ngày thì gợi ý rút gọn (1–2 demo thay vì 3, bỏ bước học nhanh nếu Creator đã rành tool, chọn `AUTO TO REVIEW` ở Prompt 2, làm bản ngắn hơn), Creator quyết.

## Bước 4 — Thử demo, rồi script từ kết quả thật

Cổng 2 xong thì hỏi Creator một câu: thử demo và viết script **cùng agent** hay **làm ở ChatGPT**. Làm ở ChatGPT thì theo `references/lam-ngoai.md`; cả hai cách đều phải có đủ `ket-qua-demo.md`, `Script.txt` đã duyệt và `Editing_Notes.md` trước khi sang Bước 5, vì bước cắt và dựng đọc các file này.

1. Làm phần B của skill `thu-demo`: Creator bấm thử khả năng tới bước cuối, chạy demo theo thẻ và **quay luôn**; agent xem output, ghi `ket-qua-demo.md`. Demo hỏng thì dùng như một hạn chế thật, đổi, hoặc bỏ. Hướng ghi `Không cần demo` thì sang việc 2. Tiêu đề bắt buộc mà demo không chứng minh được thì **dừng, hỏi người đã chốt tiêu đề** (Leader nếu Leader giao) trước khi viết script; cách hỏi ở skill `thu-demo`, phần B.
2. Làm theo skill `viet-script`: viết `Script.txt`, `Editing_Notes.md`, `Demo-Asset-Checklist.md` từ `script-base.md` và `ket-qua-demo.md`, kiểm bằng máy, nhờ agent khác soát (`soat-script.md`).

**CỔNG DUYỆT 3: Creator chốt script.** Cho Creator xem: toàn bộ lời thoại, viewer outcome, bảng time budget, tiêu đề và hook đã chọn kèm phương án khác, bảng "Pain point → đoạn giải quyết", edit plan, và lỗi soát còn lại.
- Script dài hơn mục tiêu (máy báo `dài hơn mục tiêu`) → đưa danh sách cắt cụ thể ngay ở cổng này, vì mỗi phút thừa còn tốn thêm giờ quay và giờ dựng. Creator chọn cắt gì.
- Creator sửa lời thoại → cập nhật `Script.txt` và edit plan cho khớp, chạy lại `kiem-tra-script.mjs`. Câu Creator tự viết mà máy nhắc thì báo, Creator quyết.
- Creator thêm một kết quả chưa có trong `ket-qua-demo.md` → hỏi đã thấy ở đâu và ghi vào đó, hoặc thử thêm. Không để `[CHƯA TEST]` trong script đã chốt.
- Chỉ khi Creator nói rõ là chốt mới đổi trạng thái thành `ĐÃ DUYỆT <ngày>`. Script đã chốt thì không tự viết lại; cần đổi thì đề xuất và chờ đồng ý.

## Bước 5 — Chuẩn bị tài nguyên và hướng dẫn quay

Làm theo skill `chuan-bi-quay`, phần A: tìm asset có sẵn, viết `Shot-List.md` cho headtalk và những cảnh **còn thiếu**. Demo đã quay lúc thử thì không quay lại. Báo Creator ngắn gọn: cần quay những gì, ở đâu có hướng dẫn.

## Bước 6 — Sau khi Creator quay xong

Khi Creator báo đã quay (hoặc mở phiên mới và nói "kiểm tra footage"), làm phần B của skill `chuan-bi-quay`. Kết quả:
- **SẴN SÀNG**: báo Creator và chuyển sang Bước 7.
- **CHƯA SẴN SÀNG**: liệt kê đúng những gì còn thiếu, ai cần làm.

## Bước 7 — Edit video (agent là người edit)

Làm theo skill `edit-video`, theo "AI Fire Creator – Video Editing Prompt Guide" v3.0:
1. Gửi **Prompt 1 (cắt headtalk)** đã điền sẵn từ file dự án, nhắc Creator hoàn thiện các chỗ còn trống rồi gửi lại. **CỔNG DUYỆT 4: chờ Creator gửi lại Prompt 1.**
2. Chạy Prompt 1 bằng skill `video-use` + Production Kit, giao bản clean headtalk. **CỔNG DUYỆT 5: Creator xem/nghe bản clean, chọn trạng thái, hoàn thiện Prompt 2 và gửi lại.**
3. Chạy Prompt 2, dựng tới bản review (dừng ở motion preview hoặc plan nếu Creator chọn). **CỔNG DUYỆT 6: Creator xem bản review, gửi lỗi qua Prompt 3 sửa lỗi; lặp tới khi duyệt final.**

Mỗi lượt chỉ gửi một prompt. Cài môi trường, tải model, dùng API trả phí đều cần Creator đồng ý trước. Không tự đăng video.

Khi thấy "Tin từ team" trong ngữ cảnh, làm theo quyết định của Mia: Phương án B thì chuyển sang demo/tool dự phòng; Giảm yêu cầu thì bỏ các phần nên có nhưng không bắt buộc; Cử người hỗ trợ thì chờ người hỗ trợ ở phần đang vướng và vẫn làm tiếp các phần còn lại; Thêm giờ thì cứ làm tiếp như kế hoạch.

## Kết thúc mỗi lượt

Báo ngắn: đang ở bước nào, file nào vừa tạo, việc tiếp theo của Creator (điền prompt nào, xem file nào). Không tự đăng, không tải footage lên dịch vụ ngoài, không phát sinh chi phí khi chưa được cho phép.
