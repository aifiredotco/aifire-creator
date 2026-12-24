---
name: chuan-bi-quay
description: Chuẩn bị tài nguyên và hướng dẫn quay cho video của AI Fire sau khi script đã chốt - tạo cấu trúc thư mục dự án, tìm asset có sẵn trước khi nhờ người quay, viết Shot-List (hướng dẫn quay headtalk và những cảnh còn thiếu sau bước thử demo, checklist che thông tin riêng tư), rồi kiểm tra file thật sau khi quay (đủ file, thông số video, đoạn còn thiếu). Dùng khi Creator cần "chuẩn bị quay", "shot list", "hướng dẫn quay demo", "kiểm tra footage", hoặc khi skill lam-video gọi tới.
---

# Chuẩn bị tài nguyên và quay

Làm việc trong thư mục dự án `Documents/AIFire/Video Projects/<YYYY-MM-DD>-<slug>/` (đã có `Script.txt` đã duyệt và `Editing_Notes.md`).

## Cấu trúc thư mục

```
<dự án>/
  Headtalk.mp4          # raw footage, KHÔNG BAO GIỜ sửa, đổi tên, xóa
  Script.txt            # script đã duyệt
  Editing_Notes.md      # edit plan, yêu cầu riêng
  Demo-Asset-Checklist.md
  Shot-List.md          # hướng dẫn quay (skill này viết)
  research.md
  huong-noi-dung.md, script-base.md, the-demo.md, ket-qua-demo.md   # từ skill thu-demo
  ban-giao.md, ban-giao-nguyen-van.md   # chỉ có khi Creator làm demo/script ở ChatGPT
  soat-script.md        # kết quả soát độc lập
  Demo/                 # quay màn hình, screenshot, prompt/response nguyên văn
  Assets/               # logo, hình ảnh, B-roll, SFX… kèm Assets/nguon-asset.md
  Reference/            # video tham chiếu (chỉ để học kỹ thuật)
  edit/                 # transcript, timeline, render, QC
```

Tạo thư mục còn thiếu (không ghi đè file nào):
```
node "<thư mục skill này>/scripts/kiem-tra-du-an.mjs" --init "<thư mục dự án>"
```

## A. Trước khi quay

1. **Tìm asset có sẵn trước**, chỉ nhờ người quay khi không có nguồn thay thế:
   - Thư viện brand `Documents/AIFire/Brand/`: `Logos/LOGO-01.png` (chính), `LOGO-02.png` (trắng, cho nền tối), `LOGO-03.png` (icon); font Poppins và Open Sans trong `Font/`; quy tắc trong `Brand Video Rules.md`. Bảng màu, font và quy tắc dựng tóm tắt ở `../lam-video/references/chuan-san-xuat.md`.
   - SFX tự tổng hợp (click, key, pop, tick, whoosh) trong `Documents/AIFire/Video Projects/_reference/production-kit/_shared/assets/sfx/`. Logo Anthropic/Claude/Claude Code trong `_shared/assets/brand/` chỉ dùng nội bộ, **không phân phối lại** (không có license).
   - Các dự án cũ trong `Video Projects/` (B-roll, screenshot, footage đã dùng).
   - Logo, ảnh sản phẩm, mascot từ **press kit chính thức** của công ty.
   - Copy vào `Assets/` và ghi vào `Assets/nguon-asset.md`: tên file, nguồn (link), quyền sử dụng.
2. **Phân biệt reference và footage được dùng.** Video công khai của người khác chỉ để vào `Reference/` để học bố cục, motion, pacing; không đưa vào video cuối. Ghi nguồn của từng reference.
3. **Dùng lại footage demo trước.** Với mỗi đoạn ghi `Demo <số>`, mở file trong `ket-qua-demo.md`: có đúng thao tác, đủ rõ, không lộ thông tin riêng tư thì ghi `Có sẵn`. Chỉ quay lại khi footage hỏng hoặc thiếu đúng thao tác mà lời thoại nhắc tới.
4. **Viết `Shot-List.md`** theo mẫu bên dưới, chỉ gồm headtalk và các đoạn có trạng thái `Cần quay`.
5. Cập nhật cột Trạng thái trong `Editing_Notes.md` (ví dụ `Cần tìm` → `Có sẵn` khi đã có asset).

## Mẫu `Shot-List.md`

```
# Shot list — <working title>

## Trước khi bấm quay
- [ ] Trả lời được 5 câu tự kiểm tra cuối `hoc-nhanh.md` (bỏ dòng này nếu file không có mục đó).
- [ ] Đã đọc lại `ket-qua-demo.md` (video không cần demo: `research.md`): biết mình đang nói về kết quả nào, kể cả chỗ chưa tốt.

## Headtalk
- Quay theo Script.txt đã duyệt, đoạn [01] → [nn].
- Khung hình: 16:9 ngang, 1920×1080, **30 fps cố định** (tắt chế độ fps tự động trên điện thoại). Ngồi lệch để có chỗ đặt đồ họa bên trái: khi edit, giảng viên luôn ở bên phải hoặc góc dưới phải. Giữ cùng một góc máy suốt buổi quay.
- Âm thanh: mic cài áo hoặc mic rời, phòng yên tĩnh, tắt điều hòa/quạt nếu ồn. Quay sẵn 10 giây im lặng (room tone) ở đầu buổi.
- Nói sai: dừng 1–2 giây rồi đọc lại **cả câu từ đầu**, không nối từ giữa câu. Bản cắt lấy **lần nói cuối cùng**, nên câu nào chưa ưng thì cứ đọc lại thêm lần nữa. Không cần tự cắt.
- Đọc thử các tên và từ dễ vấp trước khi quay: <tên tool, số phiên bản, mã giảm giá, từ chuyên ngành có trong script>.
- Đọc khác script ở ý nào (đổi, thêm, bỏ câu) thì sửa luôn `Script.txt` hoặc báo agent, để lúc cắt còn biết có thiếu câu nào không.
- Để khoảng đệm 1–2 giây ở đầu và cuối mỗi take; sau câu cuối của bài giữ yên thêm 2 giây.
- Tốc độ nói bình thường. Bản dựng sẽ tăng headtalk 1.2×, nên không cần nói nhanh.
- Lưu file tên `Headtalk.mp4` (nhiều file: `Headtalk-01.mp4`, `Headtalk-02.mp4`) vào thư mục gốc dự án.

## Cảnh quay thêm 1 — <tên> (đoạn [04])   ← bỏ mục này nếu không thiếu cảnh nào
Vì sao cần: <footage demo thiếu gì>
Chuẩn bị: <tài khoản test, file mẫu, tab cần mở sẵn>
Cài đặt quay: theo `references/quay-man-hinh.md` của skill này (chép phần cần thiết vào đây cho Creator).
1. Mở <trang>. Dừng 2 giây cho người xem đọc giao diện.
2. Bấm <nút>. ...
3. Dán prompt sau (nguyên văn):
   > <prompt>
4. Chờ kết quả hiện đủ, giữ màn hình thêm 3 giây.
Lưu: `Demo/demo-1b.mp4` (không ghi đè footage lúc thử).
Nếu kết quả khác lúc thử: ghi lại kết quả thật vào `ket-qua-demo.md`, báo để sửa lời thoại. Không quay lại cho "giống script".

## Product asset (khi video giới thiệu sản phẩm)
Gợi ý từ giáo án L2: 1–2 ảnh tổng quan, 3–6 ảnh chi tiết, 1–3 clip sản phẩm đang dùng (nếu có).
Chụp ở độ phân giải cao nhất, giữ file gốc, chụp cả tổng quan lẫn chi tiết, chữ quan trọng đọc được, bỏ thông tin riêng tư, dùng hình mới nhất (không còn khuyến mãi cũ).

## Che thông tin riêng tư khi quay
<chép danh sách trong `references/quay-man-hinh.md`>
```

## B. Sau khi quay

1. Chạy kiểm tra:
   ```
   node "<thư mục skill này>/scripts/kiem-tra-du-an.mjs" "<thư mục dự án>"
   ```
   Script ghi `edit/kiem-tra-dau-vao.md`: file thiếu, script chưa duyệt, chỗ `[CHƯA TEST]`, đoạn edit plan chưa có asset, file demo ghi trong `ket-qua-demo.md` mà không có thật, thông số từng video (thời lượng, khung hình, fps, âm thanh), headtalk ngắn bất thường so với lời thoại (nhiều file thì tính tổng).
   - CHƯA SẴN SÀNG khi còn file thiếu (kể cả footage demo của đoạn ghi `Có sẵn`), script chưa duyệt, còn `[CHƯA TEST]`, video hỏng, headtalk quay dọc cho script 16:9, máy chưa có FFmpeg, hoặc còn đoạn edit plan chưa `Có sẵn`. Riêng `MOTION`, `TYPO`, `UI-REBUILD` ở trạng thái `Cần làm` không chặn vì agent dựng khi edit.
   - Đã có asset thì cập nhật cột Trạng thái trong `Editing_Notes.md` rồi chạy lại.
2. **Xem nhanh file thật**: lấy vài frame của headtalk và demo (`ffmpeg -ss <giây> -i <file> -frames:v 1 <ảnh>.png`) để kiểm tra khung hình, ánh sáng, thông tin riêng tư bị lộ.
3. Chỉ hỏi Creator khi **thiếu input thiết yếu** (headtalk, demo không có nguồn thay thế) hoặc **thiếu quyền sử dụng** asset. Còn lại tự xử lý.
4. Nếu thiếu asset: ghi rõ scene, lý do, hướng dẫn capture và phương án thay thế vào `edit/Asset_Requests.md`, rồi tiếp tục phần việc không bị ảnh hưởng.
5. Kết luận "SẴN SÀNG để edit" thì báo Creator và chuyển sang bước edit: skill `edit-video` (bước 7 của skill `lam-video`).

## Quy tắc

- Không sửa, đổi tên, di chuyển hay xóa raw footage.
- Không tải footage riêng tư lên dịch vụ ngoài. Không phát sinh chi phí khi chưa được cho phép.
- Không coi video công khai là được phép tái sử dụng.
