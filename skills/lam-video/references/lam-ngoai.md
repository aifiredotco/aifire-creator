# Khi Creator làm bước demo hoặc script ở ngoài (ChatGPT, tool khác)

Creator được thử demo và viết script ở ChatGPT. Việc của agent là **giao đủ thông tin mang đi, chờ, rồi nhận kết quả về** để làm tiếp phần quay, cắt, dựng. Không dừng quy trình, không giành việc viết lại.

Trên team.aifire.co video chỉ chuyển bước khi agent ghi đúng file vào thư mục dự án. Dán vào khung chat mà không ghi file thì web và bot Telegram vẫn tưởng video đứng yên và báo quá giờ.

## A. Lúc giao: "bước này em làm với ChatGPT"

1. Hỏi tối đa một câu nếu chưa rõ: làm ngoài phần **demo**, **script**, hay **cả hai**. Creator đã nói rồi thì không hỏi.
2. Chưa có `script-base.md` (dự án làm từ bản cũ) thì viết luôn, ngắn gọn, để có khung bài và hook mang đi. Không xin duyệt lại, chỉ báo một dòng là vừa thêm.
3. Ghi `ban-giao.md` trong thư mục dự án theo mẫu dưới. Phần "Mang sang ChatGPT" điền sẵn nội dung thật để Creator dán một lần là đủ, không bắt Creator tự ghép từ nhiều file. Phần này viết tiếng Anh; dữ kiện nào `hoc-nhanh.md` không có nguồn thì ghi `source not checked`.
4. `Demo/` đã có file quay: hỏi luôn trong cùng tin đó có phải demo của video này không. Phải thì khỏi quay lại, chỉ cần báo kết quả.
5. Trả lời ngắn, đúng ba ý: file ở đâu; **demo xong thì quay lại báo ngay, script xong thì dán tiếp**; agent vẫn đang chờ, mở phiên mới cũng làm tiếp được.
6. Không đổi dòng `Trạng thái` nào, không tạo `ket-qua-demo.md` hay `Script.txt` trống.

Báo ngay sau khi demo xong giúp web chuyển sang bước script, không dồn giờ viết script vào bước demo.

### Mẫu `ban-giao.md`

```
# Bàn giao — <working title>
Làm ở ngoài: <demo | script | demo và script> · từ <DD/MM/YYYY>

## 1. Mang sang ChatGPT (dán nguyên phần này)
Video question: <câu hỏi xuyên suốt>
Viewer and situation: <người xem, tình huống xuyên suốt>
Must keep: <Bắt buộc giữ | none>
Length: about <10> minutes, 169 words per minute, including demo time.
Outline and minutes: <bảng khung bài từ script-base.md>
Hook options and lines already written: <từ script-base.md>
Tool shown in the demos: <tool của video. ChatGPT chỉ giúp chuẩn bị và viết, trừ khi video nói về ChatGPT>
Demos: <từng thẻ demo: tên, mục tiêu, các bước bấm, prompt, "Đạt khi", "Nếu không đạt">
Facts checked, with sources: <dữ kiện từ hoc-nhanh.md>
Do not say: <mục "Không được nói" từ hoc-nhanh.md>
Voice: casual, friendly, natural spoken English for marketers, founders and creators who are not developers. Use contractions. Avoid: <các cụm "cấm" trong cum-tu-tranh.txt>.
Rule: only state results I tell you I saw. If a result is missing, leave [CHỜ DEMO ...] instead of guessing.

## 2. Lúc quay demo
Quay màn hình ngay từ lần thử đầu, lưu vào thư mục `Demo` của video này. Che email, tên khách, dữ liệu thật.
Để ý: <"Câu cần quan sát" của từng thẻ demo>

## 3. Dán lại cho agent
**Ngay khi quay demo xong** (mỗi demo vài dòng, viết tắt cũng được):
Demo 1: <được / được một phần / không được> · file: <tên file trong thư mục Demo> · thấy gì: … · nhận xét của mình: …
Trả lời câu hỏi của video: <một câu>

**Khi script xong:** dán cả script, kèm câu "đây là bản chốt" nếu không sửa nữa.
```

## B. Lúc nhận lại: Creator dán kết quả demo hoặc script

Làm đúng thứ tự này. Mỗi file ghi xong là web tự chuyển bước.

1. **Tìm đúng dự án.** Đang làm dở video nào trong phiên này thì là video đó. Phiên mới: video có `ban-giao.md` hoặc đã duyệt hướng mà `Script.txt` chưa duyệt, khớp với nội dung dán. Hơn một video khớp thì hỏi một câu. Không tạo thư mục mới cho video đã có thư mục.
2. **Lưu nguyên văn** phần Creator dán vào `ban-giao-nguyen-van.md` (ghi thêm ở cuối kèm ngày, không ghi đè).
3. **Ghi `ket-qua-demo.md`** theo mẫu của skill `thu-demo`.
   - Chỉ lấy từ điều Creator nói và file có thật trong `Demo/`. Mở file ra xem khi có. File quay còn nằm chỗ khác thì nhờ Creator chép vào `Demo/`.
   - Creator chỉ dán script, không kể kết quả: liệt kê các câu nói về kết quả trong script, hỏi **một lần** "những kết quả này có đúng là đã thấy khi thử không, file quay tên gì". Không tự coi script là bằng chứng.
   - Thiếu trường nào thì gom lại hỏi trong một tin, không bắt làm lại demo. Trường không chặn việc tiếp theo (số lần thử, tổng thời gian) thì để trống.
   - Đã biết kết quả thì điền dòng `Trả lời câu hỏi xuyên suốt:`.
   - Video thật sự không có demo: ghi `Không cần demo: <lý do>` trong `huong-noi-dung.md`.
   - Demo khác với thẻ đã duyệt thì ghi theo demo thật, không bắt quay lại theo thẻ.
4. **Chỉ có kết quả demo, chưa có script:** cập nhật kết quả thật vào phần "Mang sang ChatGPT" của `ban-giao.md` nếu Creator viết script ở ngoài, rồi chờ tiếp. Creator muốn agent viết thì sang skill `viet-script`.
5. **Ghi `Script.txt`** theo format của skill `viet-script`, trạng thái `NHÁP`.
   - **Giữ nguyên từng câu của Creator.** Agent chỉ thêm phần đầu file (tiêu đề, thời lượng mục tiêu, thời lượng ước tính có cộng thời gian demo lên hình: lấy `Lên hình khoảng` của thẻ demo hoặc bảng số phút trong `script-base.md`, không có thì hỏi Creator trong tin ở việc 8) và mã đoạn `[01]`, `[02]`.
   - Ghi chú dựng, mô tả cảnh, mốc giờ lẫn trong script thì chuyển sang `Editing_Notes.md`, không để trong lời thoại.
6. **Ghi `Editing_Notes.md` và `Demo-Asset-Checklist.md`** theo skill `viet-script` (bước 7–9): đây là phần ChatGPT không có và bước dựng cần. Mục nào của mẫu lấy từ `pain-points.md` hay 3 tiêu đề mà dự án không có thì để trống, ghi `không có`; không chạy lại bước trước.
7. **Kiểm** bằng `kiem-tra-script.mjs`, rồi nhờ agent khác soát **một vòng** (`tieu-chi-soat-script.md`). Script của Creator thì **chỉ báo lỗi, không tự sửa lời thoại**, kể cả khi tiêu chí soát ghi "sửa mọi lỗi". Chuyện Creator tự kể về mình ("I used to…") là lời Creator, không tính là lỗi.
8. **Báo Creator trong một tin,** tối đa 10 ý, xếp theo mức quan trọng: câu nói quá kết quả thật; chỗ còn `[CHỜ DEMO …]`; dài hơn mục tiêu bao nhiêu và **nên cắt câu nào, đoạn nào** (ngắn hơn thì báo một dòng, Creator muốn ngắn thì đổi `Thời lượng mục tiêu`, không chặn việc chốt); cụm từ nên tránh. Mỗi ý trích đúng câu kèm câu đề xuất, Creator trả lời "sửa 1, 3" là xong.
9. **Chốt.**
   - Creator đã nói đây là bản chốt và không còn câu sai kết quả hay chỗ trống: đổi ngay thành `TRẠNG THÁI: ĐÃ DUYỆT <ngày>`, góp ý còn lại để Creator tự quyết. Không bắt duyệt lại lần nữa.
   - Còn câu sai kết quả hoặc chỗ trống: hỏi đúng các câu đó, sửa xong thì đổi trạng thái.
   - Creator chưa nói chốt: hỏi "chốt bản này chưa".
   - Cụm từ bị máy nhắc mà Creator muốn giữ thì giữ.
10. **Đi tiếp luôn** sang Bước 5 của `lam-video` (chuẩn bị quay). Creator đã quay headtalk rồi thì sang Bước 6. Đừng kết thúc ở câu "đã ghi nhận".

## Đã lỡ dừng ở bản cũ

Video mà agent bản trước đã dừng khi Creator nói làm với ChatGPT: không cần làm lại gì. Creator dán script và kết quả demo (hoặc nói chúng nằm ở file nào), agent làm phần B từ việc 1. Thiếu `script-base.md`, `ban-giao.md` là bình thường.
