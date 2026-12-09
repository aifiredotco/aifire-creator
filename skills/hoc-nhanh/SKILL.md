---
name: hoc-nhanh
description: Soạn bản học nhanh cho chính Creator của AI Fire khi làm video về một chủ đề hoặc tool mới - tool là gì, khái niệm cốt lõi, gói/giá/giới hạn, bài thực hành đúng demo sẽ quay, lỗi hay gặp, câu hỏi người xem sẽ hỏi, điều không được nói, câu tự kiểm tra - để Creator đọc 15 phút, thực hành 30 phút là đủ hiểu để quay và trả lời comment. Lưu thêm vào thư viện kiến thức để dùng lại. Dùng khi Creator nói "hướng dẫn mình nhanh về tool này", "mình chưa rành tool này", "học nhanh", hoặc khi skill lam-video gọi tới.
---

# Học nhanh cho Creator

Creator là người đứng trước camera: phải hiểu tool đủ để nói tự nhiên, demo không vấp và trả lời được comment. Skill này biến tài liệu agent đã thu thập (docs chính thức, demo evidence, `pain-points.md`) thành một bài học ngắn cho Creator.

Đầu vào: chủ đề đã chọn, research notes, `pain-points.md` (nếu đã có), demo evidence trong `_research/<ngày>/demo-evidence/` (chủ đề có sẵn: `_research/<ngày>/<slug>/demo-evidence/`).
Đầu ra:
- `<thư mục dự án>/hoc-nhanh.md`: bài học cho video này.
- `Documents/AIFire/Video Projects/kien-thuc/<slug-tool>.md`: bản lưu vào thư viện kiến thức chung (ví dụ `claude-motion.md`, `remotion.md`), để video sau và người mới dùng lại.

Mục tiêu: **đọc 15 phút + thực hành 30 phút**. Cả file dài tối đa khoảng 2 trang. Viết tiếng Việt, câu ngắn, không thuật ngữ khi không cần. Thuật ngữ bắt buộc phải có thì giải thích ngay bằng ví dụ đời thường.

## Các bước

1. **Hỏi nhanh Creator đã biết tool chưa** (nếu chưa rõ). Creator nói "rành rồi" thì chỉ làm mục 6, 7 và cập nhật thư viện; bỏ các mục còn lại.
2. **Đọc thư viện trước:** nếu đã có `kien-thuc/<slug-tool>.md`, đọc và chỉ kiểm tra lại phần có thể đã đổi (giá, gói, tính năng beta, giao diện), ghi ngày kiểm. Không làm lại từ đầu.
3. **Kiểm thông tin bằng nguồn chính thức:** docs, trang giá, changelog, help center của tool. Mỗi dữ kiện về gói, giá, giới hạn, tính năng đều có link và ngày kiểm. Tin từ video YouTube hay bài tổng hợp chỉ là gợi ý, phải đối chiếu nguồn chính thức.
4. **Soạn bài thực hành** đúng demo sẽ quay (theo "Demo dự kiến" trong đề xuất chủ đề). Phần nào agent đã tự chạy thử thì ghi `ĐÃ TEST` kèm link evidence; phần cần tài khoản trả phí hoặc agent không chạy được thì ghi `CHƯA TEST — Creator thử`.
5. **Ghi `hoc-nhanh.md`** theo mẫu, rồi ghi bản tổng quát (bỏ phần riêng của video này: bài thực hành chi tiết, câu tự kiểm tra) vào `kien-thuc/<slug-tool>.md`. Thư viện đã có file thì cập nhật, ghi thêm dòng lịch sử ở cuối.
6. Báo Creator: file ở đâu, cần khoảng bao lâu, phần nào phải tự thử. Bài học không phải cổng duyệt: dây chuyền đi tiếp sang `viet-script`.

## Mẫu `hoc-nhanh.md`

```
# Học nhanh: <tên tool / chủ đề>
Cho video: <working title> · Soạn ngày <DD/MM/YYYY> · Thông tin kiểm tra ngày <DD/MM/YYYY>
Thời gian: đọc ~15 phút, thực hành ~30 phút

## 1. Tool này là gì (3 câu)
<làm được gì> · <dùng khi nào> · <khi nào KHÔNG nên dùng>
Giống/khác gì với <tool Creator đã quen>: <…>

## 2. Khái niệm cốt lõi
- **<thuật ngữ>**: <giải thích 1–2 câu> — ví dụ: <ví dụ đời thường>
(5–7 khái niệm, chỉ những cái sẽ xuất hiện trong video hoặc lúc demo)

## 3. Truy cập, gói và chi phí
- Cần: <tài khoản / gói / phần mềm> — <link nguồn chính thức>
- Giá: <…> · Giới hạn: <…>
- Tài khoản AI Fire hiện dùng được chưa: <ĐÃ KIỂM | CHƯA KIỂM — Creator kiểm>

## 4. Thực hành 30 phút (đúng demo sẽ quay)
Bước 1. <việc cần làm>
- Bạn làm: <thao tác cụ thể>
- Đúng thì thấy: <kết quả mong đợi>
- Trạng thái: ĐÃ TEST <link evidence> | CHƯA TEST — Creator thử
...
Thử thêm 1 lần "làm sai" có chủ đích (ví dụ prompt mơ hồ) để thấy kết quả xấu trông thế nào: <…>

## 5. Lỗi hay gặp và cách sửa
- <lỗi> → <cách sửa> — nguồn: <pain-points.md mục n | docs>

## 6. Người xem sẽ hỏi gì (để trả lời comment)
- <câu hỏi> → <trả lời 1–2 câu, có nguồn>

## 7. Không được nói / phải nói cẩn thận
- <claim chưa test, tính năng beta, chỉ có ở gói cao, con số chưa đo> → nói thế này: "<cách nói an toàn>"

## 8. Tự kiểm tra trước khi quay
Trả lời được cả 5 câu là sẵn sàng quay:
1. <câu hỏi về khái niệm cốt lõi>
2. <câu hỏi về cách làm demo>
3. <câu hỏi về lỗi hay gặp>
4. <câu hỏi về gói/giới hạn>
5. <câu hỏi người xem hay hỏi nhất>
(Đáp án ở cuối file, gập lại.)

## Đọc thêm (tùy chọn)
- <docs chính thức> · <video/bài viết tốt nhất về chủ đề>
```

## Quy tắc

- Chỉ ghi dữ kiện có nguồn. Không đoán giá, gói, giới hạn: thiếu nguồn thì ghi "chưa rõ, Creator kiểm tại <link>".
- Tách rõ đã test và chưa test. Không viết "chắc chắn được" cho thứ agent chưa chạy.
- Ngắn. Mục nào không giúp Creator quay tốt hơn hoặc trả lời comment tốt hơn thì bỏ.
- Không đưa thông tin tài khoản, API key, email hay ảnh chụp có dữ liệu riêng tư vào file.
