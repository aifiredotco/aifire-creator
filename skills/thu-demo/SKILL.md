---
name: thu-demo
description: Chốt hướng nội dung và thử demo thật TRƯỚC khi viết script video cho Creator của AI Fire - viết hướng nội dung 1 trang và Script Base (hook, khung bài, số phút từng phần), kiểm tài khoản có làm được tới bước cuối không (gói, quota, billing, nút tải/xuất), soạn thẻ demo từng bước bấm kèm prompt dán được ngay, rồi xem output và ghi kết quả thật để viết script. Dùng khi Creator nói "thử demo", "lên demo", "demo bị lỗi", "demo không ra đúng ý", gửi ảnh hoặc video kết quả demo, hoặc khi skill lam-video gọi tới.
---

# Thử demo

Script hoàn chỉnh chỉ được viết khi đã biết demo ra kết quả gì; trước đó chỉ có Script Base. Skill này có hai phần: **A** chuẩn bị rồi dừng chờ duyệt, **B** thử và ghi kết quả.

Đầu vào trong thư mục dự án: `de-xuat-chu-de.md` (chủ đề đã chọn; chưa có thì chép từ `_research/<ngày>/`), `pain-points.md`, `hoc-nhanh.md`. Bài khóa học: `giao-an.md` thay cho `de-xuat-chu-de.md`.
Đầu ra trong thư mục dự án: `huong-noi-dung.md`, `script-base.md`, `the-demo.md`, `ket-qua-demo.md`, và footage trong `Demo/`.

**Trần:** một use case chính, tối đa 3 demo, mỗi demo 3 lần thử. Duyệt hướng và Script Base: 1–2 giờ. Thử và quay demo: 2–3 giờ (tính cả lúc bấm thử khả năng). Creator được vượt trần; ghi lý do vào `ket-qua-demo.md`.

**Creator thử demo bằng ChatGPT hoặc tự làm:** vẫn làm phần A, rồi theo `../lam-video/references/lam-ngoai.md` thay cho phần B.

## A. Trước khi thử

### A1. Viết `huong-noi-dung.md` (tối đa 1 trang, khoảng 600 từ)

Bắt đầu từ người xem, không bắt đầu từ danh sách tính năng. Cách nghĩ: người xem đang làm một việc thật, tool mới đổi được bước nào trong việc đó, và câu trả lời có đáng để họ xem 10 phút không.

- **Câu hỏi xuyên suốt:** một câu mà cả video đi trả lời. Ví dụ đạt: "Can I update a finished video ad without opening an editor?". Chưa đạt: "What's new in Remotion?" (danh sách tính năng).
- **Tình huống thật xuyên suốt:** một người, một việc, một kết quả cần giao. Ví dụ: cửa hàng phải đổi giá trong 5 video quảng cáo đã làm, giao lại trong ngày. Không dùng bài test không ai làm ngoài đời, kiểu chạy lặp lại chỉ để đo giới hạn.
- **Một use case chính** cho cả video. Use case thứ hai chỉ thêm khi câu trả lời thiếu nó thì sai; còn lại để dành cho video khác.
- Có `x-use-case.md` (thư mục dự án hoặc `_research/`) thì đọc trước khi chọn tình huống. Chưa có thì làm theo `../nghien-cuu-chu-de/references/use-case-tren-x.md` và lưu vào thư mục dự án.
- Mỗi demo là một bước của tình huống đó, bước sau dùng kết quả bước trước khi hợp lý.
- Không cố đưa hết tính năng. Ghi rõ bỏ gì, vì sao.
- `Bắt buộc giữ` trong chủ đề đã chọn (góc, hook, tiêu đề, định dạng) giữ đúng. Muốn đổi thì hỏi Creator. Phần khác trong đề xuất (demo dự kiến, góc gợi ý) được đổi nếu chưa thực tế; nói rõ đã đổi gì ở cổng duyệt 2.
- Tra lại thấy `hoc-nhanh.md` hoặc `pain-points.md` sai thì sửa ngay file đó kèm nguồn, và báo Creator.

### A2. Viết `script-base.md`

Khung bài để Creator duyệt sớm và mang đi viết tiếp, theo mẫu bên dưới. Lời thoại tiếng Anh, giọng theo `../viet-script/references/giong-va-cau-truc.md`.

- **Hook:** 2–3 phương án viết thành câu nói thật (15 giây đầu, khoảng 40 từ). Phương án nào cần demo ra đúng kết quả mới dùng được thì ghi rõ cần kết quả gì.
- **Phần nói được ngay:** vấn đề, bối cảnh, khái niệm, giá và giới hạn theo docs, cách làm cũ. Viết đủ câu.
- **Phần chờ demo:** không đoán kết quả. Để trống bằng `[CHỜ DEMO <số>: <cần biết điều gì>]`, càng cụ thể càng tốt ("mất bao lâu", "chữ trên lon có đúng không").
- **Số phút từng phần:** tổng bằng thời lượng mục tiêu (mặc định 10:00, 169 từ/phút). Mỗi demo ghi số phút lên hình. Vượt thì bớt demo hoặc bớt phần giải thích ngay ở đây, đừng để tới lúc dựng.
- **Không đưa vào:** thao tác và thông tin người xem không cần để làm theo được (đăng nhập, chờ tải, tính năng phụ).

### A3. Chọn tối đa 3 demo, và 1 demo dự phòng

Với mỗi demo tự hỏi: ngoài đời có ai cần không; có phát hiện gì đáng nói không, kể cả khi hỏng; hình lên video có đẹp không; tốn bao nhiêu công. Demo nào yếu hai mục trở lên thì bỏ. Demo dự phòng chỉ ghi tên và lý do; khi phải dùng mới viết thẻ và cho Creator xem nhanh, không cần quay lại cổng duyệt 2.

**Ước tính cho lần thử đầu không quá 120 phút**, gồm cả chuẩn bị và bấm thử khả năng, để còn khoảng 60 phút thử lại. Quá thì bớt demo hoặc thu nhỏ demo, đừng để Creator tự xoay.

**Demo mà kết quả phải đẹp** (ảnh, video, layout, slide, giao diện): tìm mẫu trước, viết prompt sau. Prompt đầu tiên hiếm khi ra đúng ý khi chỉ tả bằng lời.
1. Tìm 2–3 **kết quả mẫu** gần với thứ muốn có (trang mẫu của chính tool, bài trên X trong `x-use-case.md`, trang tham khảo thiết kế). Đưa link để Creator chọn 1.
2. Phân tích mẫu đã chọn: bố cục, màu, chữ, ánh sáng, tỉ lệ, chuyển động.
3. Viết **prompt gốc** tái tạo phong cách đó, rồi đổi chủ thể và chi tiết theo tình huống của video.
4. Thử lại thì chỉ sửa từng chi tiết từ prompt gốc, không viết prompt mới từ đầu.
Mẫu chỉ để học phong cách: không chép logo, nhân vật, hay nguyên bố cục của người khác. Ghi link mẫu ở dòng `Mẫu tham khảo` của thẻ.

### A4. Lập bảng kiểm khả năng (đầu `the-demo.md`)

Mỗi dòng là một chức năng mà demo phụ thuộc vào. Đọc docs chỉ cho biết tính năng tồn tại, chưa cho biết tài khoản của mình dùng được tới bước cuối.

- Luôn có dòng cho: gói tài khoản, quota, billing/API (nếu có gọi API), và **bước cuối của từng demo**: tải về, xuất đúng định dạng, mở được ở tool tiếp theo.
- Trạng thái chỉ dùng `ĐÃ BẤM THỬ`, `CHỈ ĐỌC DOCS`, `KHÔNG CÓ`. Chỉ có nguồn ngoài hoặc chưa mở được docs thì vẫn là `CHỈ ĐỌC DOCS`, ghi rõ điều đó ở cột Bằng chứng.
- Mọi dòng `CHỈ ĐỌC DOCS` phải được bấm thử bằng **file nháp** trước khi làm demo 1. Viết sẵn cách thử ngắn nhất và thế nào là được. Mở tool ra xem chưa tính là thử: phải có file kết quả nằm trên máy.
- Agent tự thử được dòng nào, không mất phí và không cần tài khoản của Creator, thì tự thử.
- `KHÔNG CÓ`: đổi hoặc bỏ demo ngay. Không mua, nâng gói hay bật billing khi Creator chưa đồng ý.

### A5. Viết thẻ cho từng demo (`the-demo.md`)

Theo mẫu bên dưới. Creator phải làm được mà không cần hỏi thêm AI nào khác. Creator vừa đọc vừa bấm nên thẻ chỉ ghi thứ cần lúc đó; lý do để ở `huong-noi-dung.md`.

- **Bước bấm:** nút nằm ở đâu, tên gì, nhập gì, chờ thấy gì, lưu file tên gì. Nút chưa thấy trên giao diện thật thì ghi `(tên nút theo docs)`.
- **Prompt** nằm nguyên văn trong thẻ, dán được ngay, không để chỗ trống và không chỉ ghi mã như "P2". Prompt tạo hoặc sửa ảnh, video phải nói đủ: dùng để làm gì, file nào đính kèm, được đổi gì, **phải giữ nguyên gì**, bố cục, ánh sáng, phong cách, tỉ lệ và độ phân giải. Chữ xuất hiện trong ảnh thì ghi đúng từng chữ. Demo có nhiều thao tác thì mỗi thao tác một prompt; thao tác không cần prompt thì ghi "không cần prompt".
- **Đạo cụ, file đầu vào:** chọn thứ Creator dễ có sẵn, ghi ở Đầu vào, và hỏi ở cổng duyệt 2. Ảnh quảng cáo thử dùng thương hiệu tự đặt; không ghép giá hay lời quảng cáo giả vào thương hiệu thật.
- **Đạt khi** nói về việc demo trả lời được mục tiêu hay chưa. Demo so sánh là đạt khi làm đủ các cách và so được cạnh nhau, dù kết quả xấu.
- **Nếu không đạt** có sẵn prompt hoặc thao tác cho lần 2, sửa đúng lỗi hay gặp nhất.
- **Nơi lưu:** tạo sẵn thư mục `Demo/` và ghi đường dẫn đầy đủ của nó ở đầu `the-demo.md`, để Creator lưu thẳng vào đúng chỗ.
- **Cần quay:** Creator quay ngay từ lần thử đầu, nên cài đặt quay và danh sách thông tin phải che đọc ở `../chuan-bi-quay/references/quay-man-hinh.md`, nhắc lại ở đầu `the-demo.md`.

### A6. CỔNG DUYỆT 2: dừng chờ Creator

Cho Creator xem hướng nội dung, 3 tiêu đề, Script Base (hook và bảng số phút), danh sách demo, các dòng `CHỈ ĐỌC DOCS` cần bấm thử, đạo cụ cần chuẩn bị, thời gian ước tính và những chỗ khác với đề xuất đã chọn. Chờ Creator đồng ý hoặc sửa. Duyệt xong thì đổi dòng `Trạng thái` ở cả `huong-noi-dung.md` và `the-demo.md` thành `ĐÃ DUYỆT <ngày>`. **Chưa tạo `Script.txt`.** Rồi hỏi: thử demo và viết script cùng agent, hay làm ở ChatGPT.

## B. Thử và ghi kết quả

1. **Bấm thử khả năng.** Creator báo từng dòng được hay không; cập nhật bảng thành `ĐÃ BẤM THỬ` kèm ngày và ảnh chụp. Có dòng hỏng thì sửa demo trước khi làm tiếp.
2. **Video nặng về hình ảnh:** làm ảnh chính của demo 1 trước. Creator duyệt ảnh đó (đủ đẹp để làm thumbnail chưa) rồi mới làm các demo sau, vì các bước sau dùng lại ảnh này.
3. **Chạy từng demo.** Creator bấm và quay. Agent mở file kết quả ra xem thật, so từng ý trong "Đạt khi", nói rõ ý nào đạt, ý nào không, rồi đề nghị dừng hoặc thử lại bằng prompt đã sửa. Mỗi lần thử lại chỉ đổi một thứ.
4. **Hết 3 lần chưa đạt thì dừng**, đưa Creator chọn một: nói trong video như một hạn chế thật, đổi sang demo dự phòng, hoặc bỏ. Kết quả xấu vẫn là kết quả; không làm lại cho "đẹp như dự kiến".
5. **Hỏi Creator 2–3 câu ngắn** sau mỗi demo, theo "Câu cần quan sát" trong thẻ. Ghi nguyên văn câu trả lời: phần nhận xét và kết luận của video lấy từ đây. Không tự nghĩ ra trải nghiệm thay Creator.
6. **Ghi `ket-qua-demo.md`** theo mẫu, kể cả demo hỏng và demo bỏ. Lưu các prompt đã dùng thật vào `Demo/demo-<số>-prompt.txt` (agent lưu, Creator không phải chép).
7. Báo Creator ngắn gọn: demo nào dùng được, câu hỏi xuyên suốt được trả lời thế nào, tiêu đề nào còn đúng. Câu trả lời khác dự kiến thì sửa `huong-noi-dung.md` và cho Creator xem lại, rồi sang skill `viet-script`.
8. **Tiêu đề hoặc góc bắt buộc mà demo không chứng minh được:** dừng, đưa người đã chốt nó (Creator hoặc Leader) chọn: sửa tiêu đề theo kết quả thật, thử thêm một demo, hoặc giữ tiêu đề và nói thẳng kết quả trái ngược ngay trong hook. Ghi quyết định vào dòng `Bắt buộc giữ` của `huong-noi-dung.md`.

## Trường hợp riêng

- **Không có gì để demo** (tin tức, giải thích): ghi một dòng riêng, đứng đầu dòng, `Không cần demo: <lý do>` trong `huong-noi-dung.md` (bài khóa học: trong `giao-an.md`), vẫn qua cổng duyệt 2, bỏ phần B. Thay vào đó ghi `research.md`: mỗi dữ kiện một dòng kèm link nguồn chính thức và ngày kiểm; hỏi Creator 2–3 câu về ý kiến của họ và ghi nguyên văn vào mục "Nhận xét của Creator". Đừng dùng cách này cho tool chỉ vì khó demo.
- **Bài trong khóa học:** giáo án đã duyệt (`giao-an.md`) thay cho `huong-noi-dung.md`; vẫn làm A4, A5 và phần B trước khi viết lời thoại.
- **Agent chạy được cả demo** (code, dòng lệnh, không mất phí): agent chạy và lưu output; Creator chỉ quay lại thao tác cần lên hình.

## Mẫu `huong-noi-dung.md`

```
# Hướng nội dung — <working title>
Trạng thái: CHỜ DUYỆT
Cần đăng trước: <ngày · còn mấy ngày>   ← bỏ dòng này nếu chủ đề không có hạn
Bắt buộc giữ: <chép từ chủ đề đã chọn | không có>

Câu hỏi xuyên suốt: <một câu tiếng Anh>
Người xem đang vướng: <việc cụ thể, kèm số comment nếu đã đếm>
Hiện họ làm: <các bước hiện tại, bước nào mất công nhất>
Tool mới đổi được: <đúng bước nào>
Video khác chưa nói: <điều còn thiếu, kèm link video đã xem; chỉ đọc transcript hoặc bài tóm tắt thì nói rõ; chưa có gì thì ghi "chưa kiểm">
Video của AI Fire khác ở: <…>
Xem xong làm được: <một câu>
Tình huống xuyên suốt: <ai, việc gì, giao kết quả gì>

## Demo (tối đa 3)
1. <tên> — trả lời phần nào của câu hỏi — phát hiện mong đợi, và vẫn đáng nói gì nếu hỏng
Dự phòng: <tên> — <lý do>
Không đưa vào: <tính năng> — <lý do>

## 3 tiêu đề, 3 chiến lược khác nhau
(chọn trong: lợi ích · tò mò · thử nghiệm · so sánh · vấn đề)
1. <tiêu đề> — <chiến lược> — thumbnail: <1 hình chính, 1–3 chữ, không lặp lại tiêu đề> — vì sao: <dựa vào video nào, pain point nào> — cần demo <số> đúng như <…>
```

## Mẫu `script-base.md`

```
# Script Base — <working title>
Thời lượng mục tiêu: 10:00 · Use case chính: <một câu>

## Hook (chọn 1)
A. "<câu nói tiếng Anh>" — cần: <không cần demo | Demo 1 phải ra …>
B. ...

## Khung bài
| Phần | Số phút | Ý chính | Dựa vào |
|---|---|---|---|
| Hook | 0:20 | … | Demo 1 |
| Vấn đề | 1:00 | … | pain point số 1 |
| Demo 1 — <tên> | 3:00 | … | Demo 1 |
| Kết luận, CTA | 1:00 | … | nhận xét của Creator |
| **Tổng** | **10:00** | | |

## Lời thoại đã viết được
### Vấn đề
<lời thoại tiếng Anh>
### Demo 1
<câu dẫn vào demo> [CHỜ DEMO 1: mất bao lâu, chữ trên lon có đúng không] <câu chuyển>

## Không đưa vào video
- <thao tác, thông tin> — <vì sao>
```

## Mẫu `the-demo.md`

```
# Thẻ demo — <working title>
Trạng thái: CHỜ DUYỆT
Ước tính lần thử đầu: <n> phút (tối đa 120) · Tài khoản dùng: <loại gói, không ghi email>
Lưu mọi file vào: <đường dẫn đầy đủ tới thư mục Demo đã tạo sẵn>
Trước khi quay: <cài đặt quay và thông tin phải che, theo quay-man-hinh.md>

## Kiểm khả năng (bấm thử bằng file nháp trước demo 1)
| Chức năng cần có | Dùng ở demo | Trạng thái | Cách thử ngắn nhất → thế nào là được | Bằng chứng |
|---|---|---|---|---|
| Tải ảnh đã sửa về máy | 1 | CHỈ ĐỌC DOCS | Sửa ảnh nháp → tải → mở được file PNG | <link docs, ngày> |

## Demo 1 — <tên>
Mục tiêu: <trả lời phần nào của câu hỏi xuyên suốt>
Lên hình khoảng: <số phút trong Script Base>
Mẫu tham khảo: <link kết quả mẫu Creator đã chọn, học gì từ mẫu>   ← chỉ khi kết quả phải đẹp
Đầu vào: <tên file, lấy từ đâu>
Các bước bấm:
1. <mở gì, bấm gì, ở đâu> → thấy <gì>
Prompt (dán nguyên văn, hoặc "không cần prompt"):
> <prompt đầy đủ>
Đạt khi: <2–4 điều nhìn là biết đúng hay sai>
Nếu không đạt: <lỗi hay gặp → prompt hoặc thao tác lần 2, nguyên văn>
Cần quay: <thao tác nào, dừng bao lâu, có cần quay lúc chờ không>
Lưu: Demo/demo-1.mp4, Demo/demo-1-prompt.txt, <file kết quả>
Câu cần quan sát: <2–3 câu hỏi cho Creator>
```

## Mẫu `ket-qua-demo.md`

Các bước sau và script kiểm đọc đúng tên trường này, đừng đổi. `Kết quả` ghi **một** trong ba giá trị: `ĐẠT`, `ĐẠT MỘT PHẦN`, `KHÔNG ĐẠT`. Demo bị bỏ thì `Dùng vào video` bắt đầu bằng chữ `bỏ`.

```
# Kết quả demo — <working title>
Ngày thử: <DD/MM/YYYY> · Tổng thời gian: <n phút Creator báo, hoặc để trống> · Vượt trần: <không | lý do>
Trả lời câu hỏi xuyên suốt: <một câu, theo kết quả thật>

## Demo 1 — <tên>
Kết quả: ĐẠT
Số lần thử: 2
File: Demo/demo-1.mp4, Demo/01-ket-qua.png
Quan sát: <điều nhìn thấy thật, kể cả điểm xấu; số đo nếu có>
Nhận xét của Creator: "<nguyên văn>"
Dùng vào video: <dùng để chứng minh điều gì | bỏ, vì …>
```

## Quy tắc

- Không ghi kết quả khi chưa thấy file kết quả thật.
- Không đưa email, API key, tên khách hàng hay ảnh chụp có dữ liệu riêng tư vào file.
- Không phát sinh chi phí, không tải footage lên dịch vụ ngoài khi Creator chưa đồng ý.
