---
name: viet-script
description: Viết script video cho Creator của AI Fire từ một chủ đề đã chọn (mạch Hook → vấn đề → nội dung/demo → kết quả → takeaway/CTA, giọng casual, chỉ dùng kết quả thật, lồng giải pháp cho các pain point thật của người xem), ước lượng thời lượng, và lên edit plan cho từng đoạn (headtalk, B-roll, quay màn hình, typography, motion, before/after) cùng checklist demo/asset. Dùng khi Creator cần "viết script", "lên kịch bản", "edit direction", "edit plan", hoặc khi skill lam-video gọi tới.
---

# Viết script và edit plan

Đầu vào: chủ đề đã chọn (từ `de-xuat-chu-de.md` hoặc Creator đưa), research notes, demo evidence, và `pain-points.md` trong thư mục dự án (từ skill `tim-pain-point`; chưa có thì chạy skill đó trước, trừ khi Creator bảo bỏ qua).
Đầu ra trong thư mục dự án `Documents/AIFire/Video Projects/<YYYY-MM-DD>-<slug>/`:

- `Script.txt`: lời thoại, chia đoạn có mã `[01]`, `[02]`…
- `Editing_Notes.md`: edit plan theo đúng format bên dưới, cùng mã đoạn với script.
- `Demo-Asset-Checklist.md`: những gì cần quay, cần chụp, cần tìm.

## Các bước

1. Tạo thư mục dự án nếu chưa có (slug ngắn, không dấu, ví dụ `2026-12-08-ai-videos-amateur`). Copy phần chủ đề đã chọn và research notes sang `research.md` trong thư mục dự án. Đọc `pain-points.md` và `hoc-nhanh.md` (nếu có): lời thoại phải khớp các dữ kiện đã kiểm và tránh mọi điều trong mục "Không được nói / phải nói cẩn thận". Dòng `Bắt buộc giữ` trong chủ đề đã chọn (góc, hook, tiêu đề, định dạng do Creator/Leader chốt) phải giữ đúng; muốn đổi thì hỏi Creator. Chủ đề có dòng `Cần đăng trước`: lời thoại dùng ngày cụ thể ("on December 11th"), không dùng "in two days" / "this week" vì video còn được xem sau ngày đăng; nói rõ điều gì thay đổi sau ngày đó.
2. Đọc `references/giong-va-cau-truc.md`, `references/script-mau/README.md` và ít nhất 2 script mẫu gần dạng video nhất (bài demo UI: L3; so sánh/thử nghiệm: L1; review và sửa bản dựng: L5; tinh chỉnh visual, motion, âm thanh: L6). Prompt dài mẫu: `prep-mau/L5-prompt-5A-5B.md`, `prep-mau/L6-prompt-6A-6B.md`. Đọc giáo án mẫu tương ứng trong `references/prep-mau/` để bám cách Creator viết hook, outline và hướng dẫn demo.
   - **Video YouTube độc lập** (không phải bài khóa học): nội dung, hook và cấu trúc theo `references/giong-va-cau-truc.md` và các pain point thật; 3 kênh ref style (Ben AI, kaye.creatives, Jason Lee) **chỉ** dùng cho phần edit, không dùng cho nội dung, script hay hook. Script mẫu khóa học chỉ dùng để học cách nói về demo. Không lấy video hiện tại trên kênh AI Fire làm mẫu: kênh chưa viral.
3. Ghi **viewer outcome** (một câu: xem xong người xem biết gì, làm được gì) ở đầu `Editing_Notes.md`.
4. Viết script theo mạch: **Hook → vấn đề/tình huống → giải thích & demo → kết quả/insight → takeaway/CTA**.
   - Video dài: mỗi section một ý rõ, đánh số section. Short: một thông điệp duy nhất, hook trong 2 giây đầu.
   - Nếu là một bài trong khóa học: mở "Welcome back! In the last lesson…", kết "What's Next?… I'll see you there!" (xem script mẫu).
   - Viết 2–3 phương án hook theo kiểu giáo án mẫu (Phương án A/B/C, mỗi phương án có Ý tưởng / Hình ảnh / Hướng lời dẫn). Chọn 1 đặt vào script, các phương án còn lại ghi trong `Editing_Notes.md`. Có thể dùng skill `hook-forge` để sinh thêm.
   - Video YouTube độc lập: câu đầu cho thấy kết quả hoặc nêu vấn đề lớn nhất (pain point số 1), không chào hỏi dài; hook giữ đúng lời hứa của tiêu đề. Đề xuất kèm 3 tiêu đề dựa trên tiêu đề các video vượt trội cùng chủ đề trong `research.md` (không chép nguyên văn) và 1 ý thumbnail (1–3 chữ, một hình chính).
   - **Lồng pain point vào script** (từ `pain-points.md`, ưu tiên 3–5 pain point xếp hạng cao nhất):
     - Hook hoặc phần vấn đề mở bằng pain point số 1, nói bằng chữ người dùng hay dùng ("Your render keeps failing with 'Chrome not found'?"), không bằng thuật ngữ của mình.
     - Phần "cái sai phổ biến" trong khung hook lấy từ pain point thật, không tự nghĩ ra.
     - Mỗi pain point được chọn phải được **giải quyết bằng demo hoặc giải thích cụ thể** ở một đoạn rõ ràng: nói vấn đề → vì sao xảy ra → cách sửa → kết quả sau khi sửa.
     - Lỗi hay gặp còn lại gom thành đoạn gỡ lỗi ngắn gần cuối video ("If you hit X, do Y", khoảng 30–60 giây), hoặc chuyển sang pinned comment / tài nguyên đi kèm nếu video đã dài.
     - Dẫn nguồn kiểu chung ("A lot of people in the comments of tutorials like this get stuck on…"); chỉ nói con số khi đã đếm trong `pain-points.md`. Không đọc tên tài khoản người comment.
     - Giải pháp ghi `CHƯA TEST` trong `pain-points.md` thì câu tương ứng trong script phải có `[CHƯA TEST]`.
     - Ghi bảng "Pain point → đoạn giải quyết" trong `Editing_Notes.md`. Pain point nào không đưa vào video thì ghi lý do (ngoài phạm vi, video đã dài, chưa test được).
5. Đánh dấu mọi câu nói về kết quả **chưa test thật** bằng `[CHƯA TEST]` ngay trong script, và liệt kê chúng ở mục "Lời thoại chờ xác nhận sau demo" trong `Editing_Notes.md` (như `prep-mau/L0-footage-va-cho-can-xac-nhan.md`).
6. **Ước lượng thời lượng:** 169 từ/phút cho lời thoại (đã tính headtalk tăng 1.2×); cộng riêng thời gian demo, playback video/audio. Lập bảng **time budget theo section** (như `prep-mau/L5-demo-click-by-click-va-thoi-luong.md`) và ghi tổng ở đầu `Script.txt`. Video YouTube nhắm **khoảng 10 phút** (CEO chốt). Nếu vượt xa, cắt bớt tính năng hoặc tách thành 2 video, chuyển phần phụ (số liệu, checklist, search phrase) sang text overlay hoặc tài nguyên đi kèm thay vì đọc hết.
7. Lên edit plan cho từng đoạn (format bên dưới). Ưu tiên asset thật: giao diện thật, logo thật, kết quả thật.
   - Video YouTube độc lập: dựng theo mục "Kỹ thuật dựng" trong `../edit-video/references/kenh-ref-style.md` (mặt người nói gần như suốt video, thu nhỏ khi có UI; nền sáng, UI thật zoom đúng chỗ đang nói; sơ đồ đơn giản; thẻ chương có thanh tiến độ; chèn trích tài liệu chính thức). Cột "Mô tả visual" ghi rõ đoạn nào theo kỹ thuật nào. Học cách dựng, không chép đồ họa hay concept của các kênh đó.
8. Viết **hướng dẫn demo click-by-click bằng tiếng Việt** cho mỗi demo, theo mẫu `prep-mau/L2-demo-click-by-click-va-edit-direction.md`: mỗi bước có *Lời thoại* (câu tiếng Anh sẽ nói), *Bạn thực hiện* (thao tác đánh số), và ghi chú quay (dừng bao lâu, zoom chỗ nào, cần che gì). Prompt dùng trong demo phải copy-ready, có input/output/constraints/checks; nếu dài, lưu vào `Demo/prompts/`.
9. Lập `Demo-Asset-Checklist.md`.
10. Tự kiểm theo checklist cuối file, rồi **dừng lại chờ Creator sửa lời thoại và chốt** (cổng duyệt 2). Khi Creator chốt, đổi dòng trạng thái trong `Script.txt` thành `ĐÃ DUYỆT <ngày>`.

## Mẫu `Script.txt`

```
TRẠNG THÁI: NHÁP
Chủ đề: <working title>
Định dạng: video dài 16:9 | Short 9:16
Thời lượng ước tính: <x:xx> (lời thoại <n> từ ≈ <x:xx> + demo <x:xx>)

[01] HOOK
Wait, you're still spending hours editing videos?

[02] VẤN ĐỀ
...
```

## Mẫu `Editing_Notes.md`

```
# Edit plan — <working title>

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
| [02] | 0:04–0:12 | "Here's how the workflow works." | SCREEN | Quay giao diện thật, zoom vào thao tác đang nói | Quay màn hình demo 1 | Tự quay | Cần quay |
| [05] | 1:10–1:25 | "Look at the difference." | BEFORE-AFTER | Phát before/after thật, cùng ngữ cảnh, giữ audio gốc | before.mp4, after.mp4 | Tự làm | Cần làm |

## Pain point → đoạn giải quyết
| Pain point (từ pain-points.md) | Số comment | Đoạn giải quyết | Cách giải quyết | Trạng thái |
|---|---|---|---|---|
| 1. Render lỗi "Chrome not found" trên Windows | 12 | [05] demo + [11] gỡ lỗi | Cài Chrome Headless Shell, chạy lại | ĐÃ TEST |
| 4. Hỏi giá theo tháng | 5 | Không đưa vào | Ngoài phạm vi, ghi trong pinned comment | — |

## Hook: các phương án
Phương án A – <tên>: Ý tưởng / Hình ảnh / Hướng lời dẫn
Phương án B – ...

## Hướng dẫn demo click-by-click
### Demo 1 – <tên> (đoạn [04])
Bước 1. <tên bước>
Lời thoại: "<câu tiếng Anh>"
Bạn thực hiện:
1. ...
Ghi chú quay: dừng ~2 giây ở …; che email/token/đường dẫn riêng tư.

## Lời thoại chờ xác nhận sau demo
- "<câu>" – cần <kết quả thật nào>

## Yêu cầu riêng cho bản dựng
- 1920×1080, 30 fps; headtalk tăng 1.2× (không tăng tốc demo, giữ nguyên tốc độ đoạn playback).
- Không phụ đề tự động, không nhạc nền (trừ khi brief yêu cầu và có quyền). SFX nhẹ đúng hành động.
- Các đoạn cần xem/nghe nguyên tốc độ: <liệt kê>.
```

**Loại visual** chỉ dùng các mã: `HEADTALK`, `BROLL`, `SCREEN` (quay màn hình thật), `UI-REBUILD` (dựng lại giao diện từ screenshot thật), `TYPO` (kinetic typography), `MOTION` (motion graphic), `PIP`, `BEFORE-AFTER`, `IMAGE`.
**Trạng thái** chỉ dùng: `Có sẵn`, `Cần quay`, `Cần làm`, `Cần tìm`, `Thiếu quyền`.

## Mẫu `Demo-Asset-Checklist.md`

```
# Checklist demo và asset — <working title>

## Cần quay (Human)
- [ ] Headtalk theo Script.txt đã duyệt
- [ ] Demo 1: <tên> — xem hướng dẫn quay trong Shot-List.md

## Cần tìm / chuẩn bị (Agent)
- [ ] Logo <tool> — nguồn chính thức: <link press kit>
- [ ] Screenshot <màn hình> — chụp từ tài khoản test

## Cần bổ sung trước khi quay
- [ ] [CHƯA TEST] <kết quả cần chạy thử> — đoạn [04]
```

## Checklist trước khi giao

- [ ] Phần "Bắt buộc giữ" của Creator/Leader (nếu có) được giữ đúng.
- [ ] Hook nằm ở câu đầu, giữ đúng lời hứa của title/thumbnail, không chào hỏi dài.
- [ ] Có một viewer outcome rõ; mỗi section thêm kiến thức, bằng chứng hoặc góc nhìn mới.
- [ ] Không có từ trong danh sách "Tránh" (dive into, unlock, unleash, game changer, revolutionize, seamless, "And there we go!", "Pretty amazing, right?"), không lạm dụng em dash, không lặp "It's not X. It's Y."
- [ ] Mỗi câu có chủ ngữ và vị ngữ, từ ngữ đơn giản, không hype, không claim thiếu bằng chứng.
- [ ] Đọc thử thành tiếng (hoặc tự rà nhịp): nghe như đang nói, không như bài viết.
- [ ] Có ví dụ cụ thể và kết quả thật; giải thích **vì sao** làm từng thao tác, không đọc lại danh sách tính năng.
- [ ] Mọi kết quả chưa test đều có `[CHƯA TEST]`.
- [ ] Hook hoặc phần vấn đề dùng pain point thật từ `pain-points.md`; 3–5 pain point hàng đầu đều có đoạn giải quyết (hoặc ghi lý do không đưa vào) trong bảng "Pain point → đoạn giải quyết".
- [ ] Không đọc tên người comment; con số "bao nhiêu người gặp" khớp số đã đếm.
- [ ] Không lặp cùng một cấu trúc câu nhiều lần liên tiếp; không câu cụt.
- [ ] Đoạn nào trong script cũng có dòng tương ứng trong edit plan, và ngược lại.
- [ ] Video YouTube độc lập: edit plan bám kỹ thuật dựng của 3 kênh ref style trong `../edit-video/references/kenh-ref-style.md`; hook và nội dung không lấy từ các kênh này.
- [ ] Asset nào cũng ghi nguồn và quyền. Video công khai của người khác chỉ là reference, không phải footage được dùng.
- [ ] Thời lượng ước tính khớp định dạng (video YouTube khoảng 10 phút, intro 2–3 phút, Short ≤ 60 giây) và có bảng time budget.
- [ ] Mỗi demo có hướng dẫn click-by-click tiếng Việt và prompt copy-ready.
