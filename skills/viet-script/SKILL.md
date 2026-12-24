---
name: viet-script
description: Viết script video cho Creator của AI Fire từ kết quả demo thật (ket-qua-demo.md) và hướng nội dung đã duyệt (mạch Hook → vấn đề → nội dung/demo → kết quả → takeaway/CTA, giọng casual, chỉ dùng kết quả thật, lồng giải pháp cho các pain point thật của người xem), ước lượng thời lượng, và lên edit plan cho từng đoạn (headtalk, B-roll, quay màn hình, typography, motion, before/after) cùng checklist demo/asset; kiểm bằng script và nhờ một agent khác soát trước khi đưa Creator. Cũng nhận script Creator đã viết ở ChatGPT để kiểm và lên edit plan, không viết lại. Dùng khi Creator cần "viết script", "lên kịch bản", "edit direction", "edit plan", hoặc khi skill lam-video gọi tới.
---

# Viết script và edit plan

**Creator dán script đã viết ở ngoài (ChatGPT)?** Không viết script mới. Làm theo `../lam-video/references/lam-ngoai.md`, phần B; chỉ dùng skill này cho format file, edit plan và bước kiểm.

Đầu vào trong thư mục dự án:
- `huong-noi-dung.md` và `ket-qua-demo.md` (từ skill `thu-demo`). **Chưa có thì dừng, chạy `thu-demo` trước**, kể cả dự án cũ còn script nháp. Ngoại lệ: `huong-noi-dung.md` ghi `Không cần demo` thì không cần `ket-qua-demo.md`; bài khóa học dùng giáo án đã duyệt (`giao-an.md`) thay `huong-noi-dung.md`.
- `script-base.md` (từ `thu-demo`; dự án cũ không có thì bỏ qua): hook, khung bài và số phút Creator đã duyệt. Viết tiếp từ đây, thay mọi `[CHỜ DEMO …]` bằng kết quả thật. Kết quả khác dự kiến thì được đổi khung, nói rõ đã đổi gì ở cổng duyệt 3.
- `pain-points.md` (từ `tim-pain-point`; chưa có thì chạy trước, trừ khi Creator bảo bỏ qua hoặc `giao-an.md` đã ghi lý do bỏ qua), `de-xuat-chu-de.md` và research notes.

Đầu ra trong thư mục dự án `Documents/AIFire/Video Projects/<YYYY-MM-DD>-<slug>/`:

- `Script.txt`: lời thoại, chia đoạn có mã `[01]`, `[02]`…
- `Editing_Notes.md`: edit plan theo đúng format bên dưới, cùng mã đoạn với script.
- `Demo-Asset-Checklist.md`: những gì **còn thiếu** phải quay, chụp, tìm. Demo đã quay lúc thử thì không quay lại.
- `soat-script.md`: kết quả soát độc lập.

## Các bước

1. Tạo thư mục dự án nếu chưa có (slug ngắn, không dấu, ví dụ `2026-12-08-ai-videos-amateur`). Copy phần chủ đề đã chọn và research notes sang `research.md` trong thư mục dự án. Đọc `huong-noi-dung.md`, `ket-qua-demo.md`, `pain-points.md` và `hoc-nhanh.md` (nếu có): script trả lời đúng câu hỏi xuyên suốt, đi theo tình huống xuyên suốt; lời thoại phải khớp các dữ kiện đã kiểm và tránh mọi điều trong mục "Không được nói / phải nói cẩn thận". Dòng `Bắt buộc giữ` trong chủ đề đã chọn (góc, hook, tiêu đề, định dạng do Creator/Leader chốt) phải giữ đúng; muốn đổi thì hỏi Creator. Chủ đề có dòng `Cần đăng trước`: lời thoại dùng ngày cụ thể ("on December 11th"), không dùng "in two days" / "this week" vì video còn được xem sau ngày đăng; nói rõ điều gì thay đổi sau ngày đó.
2. Đọc `references/giong-va-cau-truc.md`, `references/script-mau/README.md` và ít nhất 2 script mẫu gần dạng video nhất (bài demo UI: L3; so sánh/thử nghiệm: L1; review và sửa bản dựng: L5; tinh chỉnh visual, motion, âm thanh: L6). Prompt dài mẫu: `prep-mau/L5-prompt-5A-5B.md`, `prep-mau/L6-prompt-6A-6B.md`. Đọc giáo án mẫu tương ứng trong `references/prep-mau/` để bám cách Creator viết hook, outline và hướng dẫn demo.
   - **Video YouTube độc lập** (không phải bài khóa học): nội dung, hook và cấu trúc theo `references/giong-va-cau-truc.md` và các pain point thật; 3 kênh ref style (Ben AI, kaye.creatives, Jason Lee) **chỉ** dùng cho phần edit, không dùng cho nội dung, script hay hook. Script mẫu khóa học chỉ dùng để học cách nói về demo. Không lấy video hiện tại trên kênh AI Fire làm mẫu: kênh chưa viral.
3. Ghi **viewer outcome** (một câu: xem xong người xem biết gì, làm được gì) ở đầu `Editing_Notes.md`.
4. Viết script theo mạch: **Hook → vấn đề/tình huống → giải thích & demo → kết quả/insight → takeaway/CTA**.
   - Video dài: mỗi section một ý rõ, đánh số section. Short: một thông điệp duy nhất, hook trong 2 giây đầu.
   - Nếu là một bài trong khóa học: mở "Welcome back! In the last lesson…", kết "What's Next?… I'll see you there!" (xem script mẫu).
   - Viết 2–3 phương án hook theo kiểu giáo án mẫu (Phương án A/B/C, mỗi phương án có Ý tưởng / Hình ảnh / Hướng lời dẫn). Chọn 1 đặt vào script, các phương án còn lại ghi trong `Editing_Notes.md`. Có thể dùng skill `hook-forge` để sinh thêm.
   - Video YouTube độc lập: câu đầu cho thấy kết quả hoặc nêu vấn đề lớn nhất (pain point số 1), không chào hỏi dài; hook giữ đúng lời hứa của tiêu đề. Chọn lại tiêu đề trong 3 tiêu đề ở `huong-noi-dung.md` theo kết quả demo: tiêu đề hứa điều demo không chứng minh được thì bỏ hoặc sửa (tiêu đề trong `Bắt buộc giữ` thì không tự đổi: dừng và hỏi người đã chốt nó theo phần B, việc 8 của skill `thu-demo`). Ghi tiêu đề chọn và ý thumbnail ở đầu `Script.txt`, các tiêu đề còn lại trong `Editing_Notes.md`.
   - **Lồng pain point vào script** (từ `pain-points.md`, ưu tiên 3–5 pain point xếp hạng cao nhất):
     - Hook hoặc phần vấn đề mở bằng pain point số 1, nói bằng chữ người dùng hay dùng ("Your render keeps failing with 'Chrome not found'?"), không bằng thuật ngữ của mình.
     - Phần "cái sai phổ biến" trong khung hook lấy từ pain point thật, không tự nghĩ ra.
     - Mỗi pain point được chọn phải được **giải quyết bằng demo hoặc giải thích cụ thể** ở một đoạn rõ ràng: nói vấn đề → vì sao xảy ra → cách sửa → kết quả sau khi sửa. Pain point không có demo nào giải quyết thì đừng chọn làm pain point số 1 của hook.
     - Lỗi hay gặp còn lại gom thành đoạn gỡ lỗi ngắn gần cuối video ("If you hit X, do Y", khoảng 30–60 giây), hoặc chuyển sang pinned comment / tài nguyên đi kèm nếu video đã dài.
     - Dẫn nguồn kiểu chung ("A lot of people in the comments of tutorials like this get stuck on…"); chỉ nói con số khi đã đếm trong `pain-points.md`. Không đọc tên tài khoản người comment.
     - Giải pháp ghi `CHƯA TEST` trong `pain-points.md`: có docs chính thức thì được nói và nói rõ là theo docs ("According to Google's docs…"); không có thì chuyển sang pinned comment hoặc bỏ.
     - Ghi bảng "Pain point → đoạn giải quyết" trong `Editing_Notes.md`. Pain point nào không đưa vào video thì ghi lý do (ngoài phạm vi, video đã dài, chưa test được).
5. **Chỉ nói kết quả có trong `ket-qua-demo.md`.** Không có kết quả thì không viết câu đó.
   - Mỗi demo đi theo mạch: vấn đề → thao tác → thấy gì → nghĩa là gì → vì sao phải sang phần sau. Nói cả điểm chưa tốt. Demo `KHÔNG ĐẠT` được dùng như một hạn chế thật.
   - Phần kết: mỗi điều rút ra có đủ bốn ý, nói tự nhiên chứ không đọc như danh sách: thấy gì, nghĩa là gì, nên làm gì, khi nào không đúng. Lấy từ "Nhận xét của Creator", không nhắc lại tính năng.
   - Video ghi `Không cần demo`: bằng chứng là `research.md` thay cho `ket-qua-demo.md`, lời thoại nói rõ nguồn; pain point được giải quyết bằng giải thích có nguồn; phần kết lấy từ mục "Nhận xét của Creator" trong `research.md`. Chưa có nhận xét thì hỏi, đừng tự nghĩ ra.
   - Cần một kết quả chưa thử thì quay lại `thu-demo` thử thêm. Trong lúc viết được đánh dấu tạm bằng `[CHƯA TEST]` (hoặc `[CHỜ DEMO …]` còn lại từ Script Base), nhưng bản đưa Creator ở cổng duyệt 3 **không còn dấu nào**.
6. **Ước lượng thời lượng:** 169 từ/phút cho lời thoại (đã tính headtalk tăng 1.2×); cộng riêng thời gian demo, playback video/audio. Lập bảng **time budget theo section** (như `prep-mau/L5-demo-click-by-click-va-thoi-luong.md`) và ghi tổng ở đầu `Script.txt`. Video YouTube nhắm **khoảng 10 phút** (CEO chốt). Dài hơn mục tiêu 10% là máy nhắc: cắt trước khi đưa Creator, theo thứ tự thao tác không cần để làm theo, ý nhắc lại, use case phụ. Vẫn vượt xa thì tách thành 2 video, chuyển phần phụ (số liệu, checklist, search phrase) sang text overlay hoặc tài nguyên đi kèm thay vì đọc hết.
7. Lên edit plan cho từng đoạn (format bên dưới). Ưu tiên asset thật: giao diện thật, logo thật, kết quả thật.
   - Video YouTube độc lập: dựng theo mục "Kỹ thuật dựng" trong `../edit-video/references/kenh-ref-style.md` (mặt người nói gần như suốt video, thu nhỏ khi có UI; nền sáng, UI thật zoom đúng chỗ đang nói; sơ đồ đơn giản; thẻ chương có thanh tiến độ; chèn trích tài liệu chính thức). Cột "Mô tả visual" ghi rõ đoạn nào theo kỹ thuật nào. Học cách dựng, không chép đồ họa hay concept của các kênh đó.
8. **Hướng dẫn demo:** thao tác và prompt đã có trong `the-demo.md`, không viết lại. Trong `Editing_Notes.md` chỉ ghi đoạn nào dùng Demo số mấy, lấy phần nào của footage. Cảnh còn thiếu phải quay thêm thì viết click-by-click tiếng Việt theo mẫu `prep-mau/L2-demo-click-by-click-va-edit-direction.md`.
9. Lập `Demo-Asset-Checklist.md`.
10. **Kiểm bằng máy:**
   ```
   node "<thư mục skill này>/scripts/kiem-tra-script.mjs" "<thư mục dự án>"
   ```
   Sửa tới khi không còn dòng `PHẢI SỬA`. Dòng `NÊN SỬA` thì đọc lại từng chỗ, giữ nếu câu nghe tự nhiên. Danh sách cụm từ ở `references/cum-tu-tranh.txt`.
11. **Soát độc lập:** giao cho một agent khác theo `references/tieu-chi-soat-script.md`. Người viết không tự chấm bài mình. Sửa lỗi rồi soát lại, **tối đa 2 vòng**; sửa xong chạy lại bước 10. Ghi `soat-script.md`.
12. Rà checklist cuối file, rồi **dừng lại chờ Creator sửa lời thoại và chốt** (cổng duyệt 3). Báo kèm lỗi soát còn lại và chỗ mình không đồng ý với người soát. Khi Creator chốt, đổi dòng trạng thái trong `Script.txt` thành `ĐÃ DUYỆT <ngày>`.

## Mẫu `Script.txt`

```
TRẠNG THÁI: NHÁP
Chủ đề: <working title>
Tiêu đề: <tiêu đề chọn sau demo> · Thumbnail: <1 hình chính, 1–3 chữ>
Định dạng: video dài 16:9 | Short 9:16
Thời lượng mục tiêu: 10:00
Thời lượng ước tính: <x:xx> (lời thoại <n> từ ≈ <x:xx> + demo <x:xx>)

[01] HOOK
Wait, you're still spending hours editing videos?

[02] VẤN ĐỀ
...
```

## Mẫu `Editing_Notes.md`

```
# Edit plan — <working title>

Cần đăng trước: <ngày · còn mấy ngày>   ← bỏ dòng này nếu không có hạn
Viewer outcome: <một câu>
Thời lượng dự kiến: <x:xx> · Vai trò của video: <…>

## Time budget
| Section | Thời lượng mục tiêu |
|---|---|
| Hook | 0:20 |
| ... | ... |
| Tổng | x:xx (lời thoại ~<n> từ ở 169 từ/phút, phần còn lại cho demo và playback) |

## Edit plan theo đoạn
| Đoạn | Thời điểm (ước tính) | Lời thoại (rút gọn) | Loại visual | Mô tả visual | Asset cần | Nguồn / quyền | Trạng thái |
|---|---|---|---|---|---|---|---|
| [01] | 0:00–0:04 | "Wait, you're still spending hours…" | MOTION | Montage video chồng lớp, chữ WAIT lớn, nền tối nhẹ | 4–6 clip video mẫu | Footage của AI Fire | Có sẵn |
| [02] | 0:04–0:12 | "Here's how the workflow works." | SCREEN | Quay giao diện thật, zoom vào thao tác đang nói | Demo 1, đoạn 0:20–0:45 | Tự quay | Có sẵn |
| [05] | 1:10–1:25 | "Look at the difference." | BEFORE-AFTER | Phát before/after thật, cùng ngữ cảnh, giữ audio gốc | Demo 2: before.mp4, after.mp4 | Tự làm | Có sẵn |

## Pain point → đoạn giải quyết
| Pain point (từ pain-points.md) | Số comment | Đoạn giải quyết | Cách giải quyết | Trạng thái |
|---|---|---|---|---|
| 1. Render lỗi "Chrome not found" trên Windows | 12 | [05] demo + [11] gỡ lỗi | Cài Chrome Headless Shell, chạy lại | ĐÃ TEST |
| 4. Hỏi giá theo tháng | 5 | Không đưa vào | Ngoài phạm vi, ghi trong pinned comment | — |

## Hook: các phương án
Phương án A – <tên>: Ý tưởng / Hình ảnh / Hướng lời dẫn
Phương án B – ...

## Tiêu đề khác
- <tiêu đề> — <vì sao không chọn>

## Cảnh phải quay thêm (bỏ mục này nếu không có)
### <tên cảnh> (đoạn [04])
Bước 1. <tên bước>
Lời thoại: "<câu tiếng Anh>"
Bạn thực hiện:
1. ...
Ghi chú quay: dừng ~2 giây ở …; che email/token/đường dẫn riêng tư.

## Yêu cầu riêng cho bản dựng
- 1920×1080, 30 fps; headtalk tăng 1.2× (không tăng tốc demo, giữ nguyên tốc độ đoạn playback).
- Không phụ đề tự động, không nhạc nền (trừ khi brief yêu cầu và có quyền). SFX nhẹ đúng hành động.
- Các đoạn cần xem/nghe nguyên tốc độ: <liệt kê>.
```

**Loại visual** chỉ dùng các mã: `HEADTALK`, `BROLL`, `SCREEN` (quay màn hình thật), `UI-REBUILD` (dựng lại giao diện từ screenshot thật), `TYPO` (kinetic typography), `MOTION` (motion graphic), `PIP`, `BEFORE-AFTER`, `IMAGE`. Mỗi dòng ghi **một mã**; đoạn có nhiều loại thì tách thành nhiều dòng (`[05a]`, `[05b]`).
Đoạn `SCREEN` hoặc `BEFORE-AFTER` lấy từ demo phải ghi `Demo <số>` ở cột Asset, đúng số trong `ket-qua-demo.md`, để script kiểm được đoạn nào dựa vào demo nào.
**Trạng thái** chỉ dùng: `Có sẵn`, `Cần quay`, `Cần làm`, `Cần tìm`, `Thiếu quyền`.

## Mẫu `Demo-Asset-Checklist.md`

```
# Checklist demo và asset — <working title>

## Cần quay (Human)
- [ ] Headtalk theo Script.txt đã duyệt
- [ ] <cảnh còn thiếu> — xem hướng dẫn quay trong Shot-List.md

## Cần tìm / chuẩn bị (Agent)
- [ ] Logo <tool> — nguồn chính thức: <link press kit>
- [ ] Screenshot <màn hình> — chụp từ tài khoản test
```

## Checklist trước khi giao

- [ ] Phần "Bắt buộc giữ" của Creator/Leader (nếu có) được giữ đúng.
- [ ] Hook nằm ở câu đầu, giữ đúng lời hứa của title/thumbnail, không chào hỏi dài.
- [ ] Có một viewer outcome rõ; mỗi section thêm kiến thức, bằng chứng hoặc góc nhìn mới.
- [ ] Không lặp "It's not X. It's Y." (từ cấm và em dash đã do script kiểm).
- [ ] Mỗi câu có chủ ngữ và vị ngữ, từ ngữ đơn giản, không hype, không claim thiếu bằng chứng.
- [ ] Đọc thử thành tiếng (hoặc tự rà nhịp): nghe như đang nói, không như bài viết.
- [ ] Có ví dụ cụ thể và kết quả thật; giải thích **vì sao** làm từng thao tác, không đọc lại danh sách tính năng.
- [ ] `kiem-tra-script.mjs` không còn `PHẢI SỬA`; không còn `[CHƯA TEST]`; mọi kết quả nói trong script đều có trong `ket-qua-demo.md` (video không cần demo: trong `research.md`).
- [ ] Đã soát độc lập, có `soat-script.md`.
- [ ] Hook hoặc phần vấn đề dùng pain point thật từ `pain-points.md`; 3–5 pain point hàng đầu đều có đoạn giải quyết (hoặc ghi lý do không đưa vào) trong bảng "Pain point → đoạn giải quyết".
- [ ] Không đọc tên người comment; con số "bao nhiêu người gặp" khớp số đã đếm.
- [ ] Không lặp cùng một cấu trúc câu nhiều lần liên tiếp; không câu cụt.
- [ ] Đoạn nào trong script cũng có dòng tương ứng trong edit plan, và ngược lại.
- [ ] Video YouTube độc lập: edit plan bám kỹ thuật dựng của 3 kênh ref style trong `../edit-video/references/kenh-ref-style.md`; hook và nội dung không lấy từ các kênh này.
- [ ] Asset nào cũng ghi nguồn và quyền. Video công khai của người khác chỉ là reference, không phải footage được dùng.
- [ ] Thời lượng ước tính khớp định dạng (video YouTube khoảng 10 phút, intro 2–3 phút, Short ≤ 60 giây) và có bảng time budget.
- [ ] Cảnh phải quay thêm có hướng dẫn click-by-click tiếng Việt.
