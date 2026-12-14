# Thiết kế v0.9.0: demo trước, script sau

Ngày: 14/12/2026 · Trạng thái: ĐÃ DUYỆT 14/12/2026 · Phạm vi: đợt 1 của phương án B

## 1. Mục tiêu

**Vấn đề** (feedback v0.8 và tin nhắn của Creator):
- Quay demo có thể mất cả buổi vì demo lỗi hoặc output không đúng ý.
- Chốt script lâu vì phải sửa nhiều theo kết quả demo.
- Creator phải dùng thêm ChatGPT để chỉnh hướng nội dung, prompt demo và giọng văn.

**Kết quả cần đạt:**
1. Script chỉ được viết khi đã có kết quả demo thật, nên không phải viết lại vì demo hỏng.
2. Thời gian thử demo có trần. Demo hỏng cũng có cách dùng hoặc bị bỏ sớm.
3. Bản script đầu tiên Creator đọc đã qua một lượt soát độc lập.
4. Có số đo thời gian từng bước, để biết video nào làm được trong 1 ngày.

**Giả định của người thiết kế, cần xác nhận khi duyệt:** các con số trần ở mục 4 (3 demo, 3 lần thử, 90 phút) là đề xuất, chưa có số đo.

**Không làm trong đợt này:** cắt headtalk và dựng video (đợt 2); nhận script/footage từ ngoài và phân tích video đối thủ (đợt 3). Prompt 1, 2, 3 giữ nguyên.

## 2. Luồng mới

| Bước | Việc | File ra | Creator làm gì |
|---|---|---|---|
| 1 | Chọn chủ đề | `de-xuat-chu-de.md` | **Cổng 1:** chọn |
| 2 | Pain point, học nhanh | `pain-points.md`, `hoc-nhanh.md` | Đọc |
| 3 | **Hướng nội dung + thẻ demo** (mới) | `huong-noi-dung.md`, `the-demo.md` | **Cổng 2 (mới):** duyệt hướng |
| 4 | **Thử demo, quay luôn** (mới) | `Demo/…`, `ket-qua-demo.md` | Chạy demo theo thẻ |
| 5 | Viết script từ kết quả thật, soát độc lập | `Script.txt`, `Editing_Notes.md`, `soat-script.md` | **Cổng 3:** chốt script |
| 6 | Quay headtalk và phần demo còn thiếu | `Headtalk*.mp4` | Quay |
| 7 | Edit | như cũ | **Cổng 4–6:** như cổng 3–5 hiện nay |

Dây chuyền tăng từ 5 lên 6 cổng. Đổi lại, bài thực hành 30 phút, lần thử demo và lần quay demo gộp thành một.

Vì sao không gộp cổng 2 vào cổng 1: hướng nội dung cần pain point, mà pain point chỉ đọc sau khi đã chọn chủ đề.

## 3. Skill mới: `thu-demo`

Gồm hai phần, chạy ở bước 3 và bước 4.

### Phần A: trước khi thử

1. **Viết `huong-noi-dung.md`, tối đa 1 trang:**
   - Câu hỏi xuyên suốt của video (một câu).
   - Người xem đang vướng gì, hiện họ làm thế nào.
   - Tool mới thay đổi bước nào trong cách làm đó.
   - Các video hiện có chưa nói gì; video của AI Fire khác ở đâu.
   - Xem xong làm được gì.
   - Một tình huống thật xuyên suốt, ví dụ: khách muốn đổi campaign mùa hè sang mùa thu nhưng giữ nguyên sản phẩm.
   - Tính năng nào **không** đưa vào và lý do.
   - 3 tiêu đề theo 3 chiến lược khác nhau (lợi ích, tò mò, thử nghiệm, so sánh, vấn đề), mỗi tiêu đề kèm ý thumbnail và lý do chọn. Tiêu đề trong `Bắt buộc giữ` thì giữ nguyên.
2. **Chọn tối đa 3 demo** phục vụ câu hỏi xuyên suốt. Xét: tính thực tế, có phát hiện gì đáng nói, hình có đẹp không, tốn bao nhiêu công.
3. **Lập bảng kiểm khả năng** trong `the-demo.md`, mỗi dòng là một chức năng mà demo phụ thuộc vào:

   | Chức năng cần có | Dùng ở demo | Trạng thái | Bằng chứng |
   |---|---|---|---|
   | Xuất SVG sửa được | 3 | CHỈ ĐỌC DOCS | link, ngày |

   - Trạng thái chỉ dùng: `ĐÃ BẤM THỬ`, `CHỈ ĐỌC DOCS`, `KHÔNG CÓ`.
   - Luôn có dòng cho: gói tài khoản, quota, billing/API, và **bước cuối** (tải, xuất, mở ở tool khác).
   - Creator bấm thử toàn bộ dòng `CHỈ ĐỌC DOCS` bằng một file nháp **trước khi** làm demo 1. Thử tới tận bước cuối, không chỉ mở tool ra xem.
   - `KHÔNG CÓ`: agent đổi hoặc bỏ demo đó ngay. Không mua hay nâng gói khi Creator chưa đồng ý.
4. **Viết thẻ cho từng demo:** mục tiêu, file đầu vào, các bước bấm đánh số, prompt đầy đủ, điều kiện đạt, cách xử lý nếu không đạt, cần quay gì, câu cần quan sát.
   - Prompt dán được ngay, gồm: mục đích, file đính kèm, phần được đổi, phần phải giữ, hướng hình ảnh, cài đặt kỹ thuật. Prompt nằm **ngay trong thẻ**, không chỉ ghi mã như "P2".
   - Nút nào chưa thấy trên giao diện thật thì ghi "tên nút theo docs".
   - Đầu file có cài đặt quay và danh sách thông tin phải che, vì Creator quay ngay từ lần thử đầu.

**Dừng ở cổng 2.** Creator duyệt hướng và thẻ demo.

### Phần B: thử và ghi kết quả

1. Video nặng về hình ảnh: làm ảnh chính của demo 1 trước, Creator duyệt ảnh đó rồi mới làm tiếp.
2. Creator chạy từng demo và quay màn hình. Agent xem output, so với điều kiện đạt, rồi đề nghị chạy lại với prompt sửa, hoặc dừng.
3. Ghi `ket-qua-demo.md`, mỗi demo một mục:

   ```
   ## Demo 1 — <tên>
   Kết quả: ĐẠT | ĐẠT MỘT PHẦN | KHÔNG ĐẠT
   Số lần thử: <n>
   File: Demo/<...>
   Quan sát: <điều nhìn thấy thật, kể cả điểm xấu>
   Nhận xét của Creator: <nguyên văn>
   Dùng vào video: <đoạn nào, hoặc "bỏ" kèm lý do>
   ```

4. Creator chưa nêu nhận xét thì agent hỏi 2–3 câu ngắn. Phần kết của script lấy từ đây, agent không tự nghĩ ra trải nghiệm.

Demo agent tự chạy được, không mất phí và không cần tài khoản của Creator, thì agent chạy.

## 4. Trần thời gian

- Tối đa **3 demo**, mỗi demo **3 lần thử**, cả bước **90 phút**, tính cả lúc bấm thử khả năng.
- Hết 3 lần mà chưa đạt: agent đề nghị một trong ba hướng: đưa vào video như một hạn chế thật, đổi sang demo dự phòng, hoặc bỏ. Creator quyết.
- Creator được vượt trần. Agent ghi lý do vào `ket-qua-demo.md`.

## 5. Sửa skill hiện có

| Skill | Sửa |
|---|---|
| `lam-video` | Luồng và cổng ở mục 2; ghi thời gian ở mỗi cổng |
| `nghien-cuu-chu-de` | "Demo dự kiến" tối đa 3; nêu rõ bước cuối đã thử chưa |
| `tim-pain-point` | Đếm pain point chỉ từ video đúng chủ đề (mục 7) |
| `hoc-nhanh` | Tối đa 700 từ; bỏ bài thực hành riêng, trỏ sang `the-demo.md` |
| `viet-script` | Bắt buộc có `ket-qua-demo.md`, trừ các trường hợp riêng bên dưới; viết theo quy tắc dưới đây; chạy kiểm máy và soát độc lập |
| `chuan-bi-quay` | Shot list chỉ gồm headtalk và phần còn thiếu; demo đã đạt ghi `Có sẵn`; bỏ dòng nhắc làm bài thực hành 30 phút |

**Quy tắc viết script mới:**
- Chỉ nói kết quả có trong `ket-qua-demo.md`. Bản giao ở cổng 3 **không còn** `[CHƯA TEST]`.
- Giải pháp cho pain point mà chưa thử: chỉ được nói khi có docs chính thức và nói rõ là theo docs; không có thì chuyển sang pinned comment hoặc bỏ. Quy tắc này thay quy tắc cũ (gắn `[CHƯA TEST]` vào lời thoại).
- Chỉ dùng một dấu là `[CHƯA TEST]`. Không tự đặt dấu khác như `[PENDING DEMO]`.
- Mỗi demo đi theo mạch: vấn đề → thao tác → thấy gì → nghĩa là gì → dẫn sang phần sau.
- Mỗi kết luận cuối video có: quan sát, ý nghĩa, lời khuyên, giới hạn.
- Chọn lại tiêu đề sau demo. Tiêu đề hứa điều demo không chứng minh được thì bỏ.

**Trường hợp riêng:**
- Video không cần demo (tin tức, giải thích): ghi `Không cần demo` và lý do trong `huong-noi-dung.md`, bỏ phần B.
- Bài khóa học: giáo án thay cho `huong-noi-dung.md`, vẫn thử demo trước khi viết lời thoại.
- Dự án đang làm dở từ v0.8 đã chốt script: chạy tiếp như cũ, không bị chặn vì thiếu file mới.

## 6. Kiểm script trước khi Creator đọc

**Lớp 1, kiểm bằng máy:** script mới `viet-script/scripts/kiem-tra-script.mjs`, đọc thư mục dự án và báo từng dòng lỗi.

| Kiểm | Mức |
|---|---|
| Còn `[CHƯA TEST]`, `[PENDING…]` hoặc dấu ngoặc vuông lạ trong lời thoại | Phải sửa |
| Cụm cấm: "what's interesting is", "I've put together", "here's something" và các từ đang cấm | Phải sửa |
| Đoạn dùng demo không có trong `ket-qua-demo.md`, hoặc demo ghi "bỏ" | Phải sửa |
| "let's say"; "there's/there are" quá 2 lần | Nên sửa |
| 3 câu liền nhau mở cùng một từ; quá 3 câu hỏi tu từ; em dash | Nên sửa |
| Thời lượng lệch quá 20% so với mục tiêu | Nên sửa |

Danh sách cụm từ nằm ở một file riêng, `references/cum-tu-tranh.txt`, để Leader thêm bớt mà không sửa code. Để máy nối được đoạn với demo, mỗi đoạn `SCREEN` hoặc `BEFORE-AFTER` trong edit plan ghi `Demo <số>` ở cột Asset.

Các cụm bị chê có trong script mẫu khóa học. Không sửa script mẫu vì đó là bản đã quay; thêm ghi chú rằng danh sách tránh được ưu tiên hơn script mẫu.

**Lớp 2, soát độc lập:** một agent khác, không thấy quá trình viết, chỉ nhận `Script.txt`, `huong-noi-dung.md`, `ket-qua-demo.md` và bảng tiêu chí `references/tieu-chi-soat-script.md`. Tiêu chí:
- 15 giây đầu có kết quả hoặc phát hiện cụ thể, không lạc sang tool khác.
- Bỏ một đoạn bất kỳ thì mạch có đứt không; nếu không đứt, đoạn đó có thừa không.
- Câu nào khó đọc thành tiếng.
- Câu nào không có bằng chứng.
- Kết luận có đủ 4 phần không.
- Tiêu đề, thumbnail và nội dung có cùng một lời hứa không.

Mỗi lỗi phải trích nguyên câu, nêu lý do và gợi ý sửa; nhận xét chung chung không được tính. Agent viết sửa tối đa **2 vòng**. Lỗi còn lại ghi trong `soat-script.md` và báo Creator ở cổng 3. Máy không gọi được agent khác thì tự soát theo cùng bảng và ghi rõ "chưa được soát độc lập".

## 7. Comment đúng chủ đề

Ở project thử, 58/105 comment "có vấn đề" đến từ video không có "Nano Banana 3" trong tiêu đề.

- `youtube-comments.mjs` thêm `--chu-de "<cụm từ>"`: video có tiêu đề không khớp được xếp vào nhóm "Lân cận", nằm riêng ở cuối `comments.md` và không cộng vào số chính. Không truyền tham số thì chạy như cũ.
- Comment chỉ có dấu "?" mà không có dấu hiệu vấn đề khác được ghi là **câu hỏi**, không phải vấn đề.

## 8. Đo thời gian

Ở mỗi cổng, agent hỏi một câu: "Bước này bạn mất khoảng bao lâu?" rồi ghi một dòng vào `Video Projects/thoi-gian.csv`: ngày, dự án, bước, phút của Creator, ghi chú. Creator không nhớ thì để trống, agent không tự điền số.

## 9. Kiểm thử

**Script (viết test trước, thấy test hỏng rồi mới sửa):** từng dòng ở bảng mục 6; `--chu-de` và nhóm câu hỏi; dự án v0.8 cũ vẫn qua `kiem-tra-du-an.mjs`. Toàn bộ 33 test hiện có phải đạt.

**Skill, thử lại với đề bài Nano Banana 3.** Cho agent chạy phần A bằng skill mới và so với file v0.8. Đạt khi:
- Không quá 3 demo, có câu hỏi xuyên suốt và một tình huống thật.
- Bảng kiểm khả năng có dòng xuất SVG, và yêu cầu thử trước khi dựng demo phụ thuộc vào nó.
- Prompt nằm đầy đủ trong thẻ.

**Soát độc lập:** đưa một script cài sẵn lỗi (claim không có bằng chứng, hook lạc sang Photoshop, đoạn thừa, kết luận chung chung). Đạt khi bắt được cả 4 lỗi.

**Chưa kiểm được trong đợt này:** hiệu quả thật về thời gian. Cần một video thật chạy trọn quy trình mới.

## 10. Phát hành

1. Commit riêng 8 lỗi đã sửa (0.8.2).
2. Làm đợt 1 thành 0.9.0, cập nhật README và lịch sử thay đổi.
3. Một Creator thử một video trước. Chỉ push lên `main` khi được duyệt, vì push có thể tự cập nhật cho cả team.
