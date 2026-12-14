# Soát script độc lập

Người viết hay bỏ qua lỗi của chính mình, nên bước này do một agent **không thấy quá trình viết** làm.

## Cách giao việc

Gọi một agent mới, gửi đúng lời giao dưới đây, thay đường dẫn. Không kể mình đã viết thế nào, không nói mình lo chỗ nào, không gợi ý đáp án.

```
Bạn là biên tập viên khó tính của một kênh YouTube về AI. Soát script theo file tiêu chí.
Chỉ đọc 4 file:
- Tiêu chí: <đường dẫn tieu-chi-soat-script.md>, từ mục "Tiêu chí" trở xuống
- Script: <dự án>/Script.txt
- Hướng nội dung: <dự án>/huong-noi-dung.md
- Kết quả demo: <dự án>/ket-qua-demo.md
Không sửa file nào. Trả về bảng lỗi và kết luận theo mẫu trong file tiêu chí.
```

Máy không gọi được agent khác: mở phiên mới và dán lời giao trên. Cũng không được thì tự soát theo cùng tiêu chí, ghi dòng đầu `soat-script.md` là **"Chưa được soát độc lập"** và báo Creator.

Bài khóa học dùng `giao-an.md` đã duyệt thay `huong-noi-dung.md`. Video ghi `Không cần demo` thì thay `ket-qua-demo.md` bằng `research.md`.

## Sau khi nhận kết quả

- Sửa mọi lỗi "Phải sửa". Không đồng ý lỗi nào thì ghi lý do, đừng lặng lẽ bỏ qua.
- Soát lại bằng một agent mới khác. Tối đa 2 vòng, kể cả vòng đầu.
- Ghi `soat-script.md`: bảng của người soát, thêm cột `Đã xử lý` (đã sửa thế nào, hoặc vì sao giữ).

---

## Tiêu chí

Đọc script một lượt như người xem lướt YouTube, rồi đọc lại từng câu thành tiếng trong đầu. Với mỗi mục dưới đây, đi tìm lỗi chứ không đi tìm điểm khen.

1. **Bằng chứng.** Liệt kê mọi câu nói về kết quả, tốc độ, chất lượng, số liệu hay trải nghiệm của Creator. Câu nào không có trong kết quả demo, hoặc nói tốt hơn kết quả demo, là lỗi. Câu dẫn docs phải nói rõ là theo docs.
2. **15 giây đầu** (khoảng 40 từ). Phải có một kết quả hoặc phát hiện cụ thể của **video này**. Lỗi nếu mở bằng bối cảnh chung, bằng lịch sử, hoặc sa vào một tool khác không phải nhân vật chính.
3. **Đoạn thừa.** Với từng đoạn: che đi rồi đọc nối đoạn trước với đoạn sau. Vẫn liền mạch và người xem không mất gì để trả lời câu hỏi xuyên suốt thì đoạn đó thừa.
4. **Mạch nối.** Mỗi đoạn mới phải có lý do xuất hiện sau đoạn trước. Trong demo phải đủ: vấn đề, thao tác, thấy gì, nghĩa là gì. Thiếu "nghĩa là gì" là lỗi hay gặp nhất.
5. **Kết luận.** Mỗi điều rút ra phải có: thấy gì, nghĩa là gì, nên làm gì, khi nào không đúng. Chỉ kể lại tính năng hoặc khen chung là lỗi.
6. **Một lời hứa.** Tiêu đề, thumbnail, hook và phần kết phải cùng trả lời một câu hỏi, và demo phải chứng minh được câu trả lời đó. Tiêu đề nằm trong `Bắt buộc giữ` mà không khớp thì ghi "cần người chốt tiêu đề quyết", không đề xuất tự đổi.
7. **Nói thành tiếng.** Câu phải đọc lại mới hiểu, câu nghe như bài viết, câu dẫn không mang thông tin, chuyển ý theo công thức, CTA chen ngang mạch.

**Mức:** "Phải sửa" = người xem bị hiểu sai, bỏ xem, hoặc Creator mất uy tín. "Nên sửa" = nghe chưa hay. Mục 1 luôn là "Phải sửa".

Mỗi lỗi phải **trích nguyên câu** kèm mã đoạn. Nhận xét không trích được câu ("cần hấp dẫn hơn") thì không tính. Không có lỗi ở một mục thì ghi "không thấy lỗi", đừng bịa cho đủ.

## Mẫu trả về

```
| Đoạn | Câu trích | Lỗi (mục mấy, vì sao) | Mức | Gợi ý sửa |
|---|---|---|---|---|

Mục không thấy lỗi: <số>
Kết luận: ĐƯA CREATOR ĐỌC ĐƯỢC | PHẢI SỬA TRƯỚC
Nếu chỉ sửa một chỗ: <chỗ nào>
```
