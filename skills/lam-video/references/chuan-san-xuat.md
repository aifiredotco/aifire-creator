# Chuẩn sản xuất video AI Fire

Tổng hợp từ: "Quy trình sản xuất và edit video bằng AI" (bản 08/12/2026), `Brand Video Rules.md`, `_shared/Course_Editing_Rules.md` và quyết định Lesson 1 (02/12/2026) trong Production Kit.
Khi các nguồn khác nhau: quy trình bản mới nhất thắng. Chỗ đã chốt và chỗ còn mở ghi ở cuối file; gặp mâu thuẫn mới thì hỏi Creator, không tự chọn.

## Vị trí tài nguyên

| Thứ | Ở đâu |
|---|---|
| Brand kit (logo, font, Brand Video Rules) | `Documents/AIFire/Brand/` |
| 7 video tham chiếu L0–L6 | `Documents/AIFire/Video Projects/_reference/videos/` |
| PDF tài nguyên đi kèm L1–L6 | `Documents/AIFire/Video Projects/_reference/tai-nguyen-di-kem/` |
| Production Kit (headtalk, renderer, transcription, SFX) | `Documents/AIFire/Video Projects/_reference/production-kit/` |
| Script mẫu và giáo án mẫu | `skills/viet-script/references/script-mau/`, `prep-mau/` |

## Thông số

- 1920 × 1080, 30 fps, BT.709 limited (tag rõ). Không luồng phụ đề, không watermark kênh.
- Video YouTube (tutorial/review/explainer): **khoảng 10 phút** (CEO chốt 08/12/2026; quy trình ghi 5–10 phút). Intro/trailer 2–3 phút.
- Headtalk tăng 1.2× sau khi cắt sạch (giữ pitch, đồng bộ hình tiếng). Không tăng tốc demo hay đoạn playback.
- Âm thanh cuối: −14 LUFS integrated, true peak ≤ −1.5 dBTP. Đo bằng EBU R128; không dùng `loudnorm` một lượt.

## Brand

- Logo: chỉ dùng file gốc `LOGO-01.png` (chính), `LOGO-02.png` (trắng), `LOGO-03.png` (icon). Không vẽ lại, kéo giãn, đổi màu. Không tìm thấy file thì báo, không tự vẽ.
- Màu thương hiệu AI Fire: cam `#F8AE52`, magenta `#EA2580`, đỏ `#FF3131`, nền gần đen `#030712`, trắng `#FFFFFF`, trắng ấm `#FFF6F2`.
- Font: Poppins (800 hero, 700 tiêu đề, 600 phụ đề/CTA) cho tiêu đề và điểm nhấn; Open Sans (700/500/400) cho chữ giải thích. Giữ font gốc của giao diện khi dựng lại UI.
- Slogan đúng nguyên văn: `Master AI before AI Masters you` (không đặt ở mọi cảnh).
- Logo tool/mascot: chỉ dùng asset chính thức hoặc được phép, giữ màu và hình gốc.

## Màu khi dựng (khác bảng màu thương hiệu)

Theo quy trình bản 08/12 và trả lời của Creator (08/12):
- **Nền dựng mặc định `#141413`** cho phân đoạn đồ họa và animation thông thường. Đây là màu phục vụ edit, **không** thuộc bảng màu thương hiệu AI Fire.
- **Màu thương hiệu AI Fire** (6 màu ở mục Brand) ưu tiên dùng khi cảnh thể hiện nhận diện AI Fire. Màu nhấn dùng có chọn lọc, không trộn quá nhiều màu trong một cảnh.
- **Không bắt buộc cả video chỉ dùng màu trong brand guideline.** Được chọn nền sáng, nền phụ, màu nhấn theo nội dung, công cụ đang giới thiệu và mục đích minh họa, miễn hài hòa, chữ dễ đọc, thông tin chính nổi bật.
- Giữ nguyên màu chính thức của logo, mascot và giao diện sản phẩm.
- Creator nhắc tới `#17191C` là "màu thương hiệu của mình"; quy trình mới không còn liệt kê màu này. Không dùng làm nền dựng mặc định; chỉ dùng khi brief yêu cầu.

Hệ tiêu đề (quyết định Lesson 1 trong Production Kit, quy trình mới không nhắc lại; dùng khi không có brief khác):
- (A) số mục Poppins 300 màu nhấn + tiêu đề Poppins 700, thẻ toàn màn hình rồi thu về trái-trên; (B) dấu hiệu theo chủ đề, chỉ khi được duyệt; (C) chữ biên tập Poppins 700 + một cụm Light Italic màu nhấn, dùng đúng chữ trong lời. Màu nhấn chọn theo nội dung như trên.
- Cấm: eyebrow viết hoa giãn chữ, gạch trang trí trước tiêu đề, em dash trong chữ mới viết, nhãn lặp thông tin.
- Chữ trên màn hình chỉ cho: tên khóa/tiêu đề mục, tên công cụ/model/thuật ngữ, điều cần nhớ, số liệu đã kiểm chứng, hướng dẫn giao diện, chữ thật của prompt/tài liệu. Không dùng cho phụ đề hay câu diễn giải lời. Chữ quan trọng giữ ≥ 1,5 s.
- Không để chú thích sản xuất trên hình: "Screen recording", "Demo footage", "Prompt", tên app ghi dưới chính bản quay app đó.
- Nhãn minh bạch khi cần: "Illustration", "Concept", "Original export, original speed", "Review copy · … rights pending".

## Cắt headtalk

- faster-whisper local cho word-level timestamp; so với script theo ý nghĩa, giữ câu nói thêm tự nhiên, không ép khớp từng chữ.
- Retake: giữ **lần nói cuối cùng** trọn câu và đúng lời. Chỉ lấy lần trước khi mọi lần sau bị dở hoặc có lỗi nêu tên được (cụt chữ, tiếng ồn, sai tên, sai số), và ghi lý do; "khớp script hơn" không phải lý do. Chi tiết: `skills/edit-video/references/bo-sung-prompt-1.txt`. Bỏ false start, lặp ngoài chủ ý, filler thừa, mouth noise, dead air; giữ hơi thở và âm tiết nhỏ.
- Cắt theo timestamp + waveform + khung hình gốc. Không cắt giữa từ. Ví dụ trong quy trình:
  - Raw: `So what, | what we're going to do next is...`
  - Đúng: `So what we're going to do next is...` (bỏ trọn cụm "what" lặp)
  - Sai: `So wha we're going to do next is...` (cụt âm cuối)
- Mọi phần đã quay đều phải còn, kể cả từng CTA. Script dán trùng hay sai tiêu đề thì tin bản ghi âm.
- Một từ dài hơn khoảng 0,8 giây trên file gốc thường là hai lần nói bị máy gộp: nhận giọng lại riêng đoạn đó.
- Trước khi giao Creator, chạy `skills/edit-video/scripts/kiem-tra-headtalk.mjs`.
- Sau khi cắt, transcribe lại bản clean, nghe các điểm cắt đáng ngờ. ASR điểm cao chưa đủ; còn nghi thì xuất clip ngắn cho Human nghe.
- Lưu: clean headtalk, transcript có timestamp, cutlist, cue map, danh sách lỗi chưa xử lý.

## Layout headtalk

- Không viền, không glow. Ngoài toàn màn hình, giảng viên **luôn ở bên phải hoặc góc dưới phải**; không bao giờ ở bên trái.
- Tích hợp: giảng viên bên phải, đồ họa đặt thẳng lên footage bên trái, không khung bao. Portrait phải: 620×860 tại (1204, 110), bo 22 px. PiP dưới phải: ô vuông bo góc khoảng 384×384, sát vị trí cũ (mép phải 1864, mép trên 640), thấy trọn đầu và vai.
- **Người nói luôn có trên hình khi đang nói**, kể cả hook và đoạn so sánh; chỉ trừ intro đã duyệt và đoạn playback. PiP che nội dung thì dời, thu nhỏ demo hoặc đổi bố cục, không ẩn người nói (góp ý của Creator 12/12/2026, thay quy tắc "ẩn PiP" cũ trong Prompt Guide).
- Đổi bố cục bằng chuyển động mượt (vị trí, cỡ, khung cắt, mask, bo góc cùng lúc), không tiếng động.
- Không lật ảnh, kéo giãn, crop quá tay. Không đóng băng mặt đang nói.
- Khoảng nghỉ tham khảo: câu liên quan 0,2–0,4 s; ý mới 0,4–0,7 s; trước demo 0,5–1 s; sau reveal 0,5–1,2 s; chuyển mục 0,8–1,5 s.
- Kết bài: giữ 1–1,5 s footage thật sau câu cuối, fade đen 0,6–1 s. Không outro, không nhạc.

## Chọn visual theo tình huống

| Tình huống | Cách dựng ưu tiên |
|---|---|
| Creator giải thích, nhận định | Headtalk toàn màn hình hoặc kết hợp B-roll/animation; push-in nhẹ hoặc cắt thẳng khi sang ý mới |
| Keyword, số liệu, câu hỏi quan trọng | Kinetic typography; nhấn bằng cỡ, màu, tương phản; giữ đủ lâu để đọc |
| Giải thích quy trình/hệ thống | Hình, biểu tượng, đối tượng đồ họa liên quan trực tiếp; di chuyển, kết nối, biến đổi |
| Demo thao tác, kiểm tra kết quả | Recording gốc; mask/zoom/highlight có mục đích |
| Prompt, response dài, chữ UI quá nhỏ | Dựng lại từ screenshot thật và nội dung đã xác minh; gõ chữ, cuộn, highlight theo lời |
| So sánh hai output | Cùng điều kiện, cùng kích thước; giữ nguyên điểm chưa tốt của bản đầu |
| Chiếu trước kết quả chưa muốn lộ | Làm mờ toàn vùng; kiểm mọi khung để không lộ chi tiết |

Design before animation. Mỗi cảnh một focal point. Không đặt bản quay lên nền gradient rồi để trống phần còn lại. Nửa sau video được dựng kỹ như hook. Không animate mọi câu. Tránh slide chữ dài, card/icon generic, bounce/zoom lặp, trang trí ngẫu nhiên, zoom chồng zoom có sẵn, UI giả, subtitle tự động.

## Âm thanh

- Narration là lớp chính. Xử lý đã duyệt cho phòng thu hiện tại: highpass 75 Hz, `afftdn` 12 dB, `acompressor` 2:1 ở −22 dBFS (`refine_audio.py`). Luôn xuất file nghe so sánh trước/sau.
- SFX nhẹ, đúng hành động, thấp hơn lời ≥ 18 dB. Có SFX: tiêu đề vào, phần tử chính hiện, đổi trạng thái, highlight quan trọng. Không SFX: cắt headtalk, đổi khung/cỡ giảng viên.
- Mặc định không nhạc nền cho headtalk/explainer. Đoạn playback demo/audio giữ nguyên tốc độ và tiếng gốc, không chồng lời hay SFX.

## QC trước khi giao

- Nội dung: đúng script/ý nghĩa, đúng nguồn và thao tác, không lộ dữ liệu.
- Headtalk: không lặp từ, retake sót, cụt âm đầu/cuối, pause gượng, mặt đóng băng, lệch tiếng.
- Visual: chữ/logo/UI đọc được, không tràn, không cắt, PiP không che nội dung, không UI giả. Xem cả chuyển động, không chỉ ảnh đơn.
- Audio: giọng rõ, SFX đúng cue, không clip, không tiếng đôi.
- Kỹ thuật và quyền: đúng thông số, decode tốt, asset được phép dùng.
- Còn vấn đề quyền hay dữ kiện: xuất `final_review.mp4`, không gọi là bản phát hành.
- Feedback của Human theo format: `Timestamp | Lỗi | Cách sửa mong muốn | Phần cần giữ nguyên`. Sửa đúng phạm vi, giữ bản cũ, xuất `final_review_v2.mp4`.

## Trạng thái Production Kit (theo README của kit)

- Chưa cài và chạy thử trên máy này. Cài venv Python 3.11 và tải model large-v3-turbo (~1,6 GB) cần Creator đồng ý.
- **Thiếu:** renderer/compositor "v3C" đã duyệt của Lesson 1 (không tái tạo chính xác được giao diện đã duyệt); 5 script kiểm tra headtalk của Lesson 5–6 (`d3_*.py`); ghi chú môi trường "Device 3". Cần lấy từ máy đã edit Lesson 1 (VPS) và Lesson 5–6.
- `Course_Editing_Rules.md` v1.0 ghi hệ visual chưa được duyệt; các quyết định sau nằm ở file riêng, chưa gộp.

## Đã chốt (08/12)

- **Nền dựng:** `#141413` (xem mục "Màu khi dựng"). README của Production Kit vẫn ghi `#17191C`; theo quy trình mới.
- **True peak:** video AI Fire dùng ≤ −1.5 dBTP theo quy trình. Mức ≤ −1 dBTP trong PDF L06 là con số dạy học viên, không áp cho video của mình.
- **Chính tả narration:** không quan trọng. Chính tả chỉ nằm trong script, Creator đọc theo accent tự nhiên. Viết nhất quán một kiểu trong một script là đủ.

## Còn mở

- **Đường dẫn font:** `Brand Video Rules.md` trỏ `./Fonts/`, thư mục thật tên `Font/`. Agent tìm cả hai tên cho tới khi file được sửa.
