---
name: nghien-cuu-chu-de
description: Research và đề xuất 3–5 chủ đề video cho Creator của AI Fire, đo nhu cầu bằng số liệu thật (video vượt trội của các kênh YouTube cùng niche, chủ đề nhiều kênh cùng làm, thảo luận trên Hacker News), kiểm tra tool/flow bằng tài liệu chính thức, rồi ghi mỗi đề xuất kèm người xem, vấn đề, hook, giá trị, demo dự kiến, bằng chứng và điểm. Dùng khi Creator cần "tìm chủ đề video", "research topic", "ý tưởng video", hoặc khi skill lam-video gọi tới.
---

# Nghiên cứu chủ đề

Đầu ra: `Documents/AIFire/Video Projects/_research/<YYYY-MM-DD>/de-xuat-chu-de.md` (tạo thư mục nếu chưa có). Nếu Creator đưa sẵn một chủ đề, bỏ qua bước 2–3 và đi thẳng vào bước 4.

## Các bước

1. **Đọc kết quả cũ.** Nếu có `Video Projects/ket-qua-video.csv`, đọc để biết loại video nào của AI Fire chạy tốt hay kém. Đọc `Video Projects/kien-thuc/loi-can-tranh.md` nếu có.
2. **Đo nhu cầu trên YouTube:**
   ```
   node "<thư mục skill này>/scripts/youtube-outliers.mjs" --channels "<thư mục skill này>/references/kenh-youtube.md" --out "<thư mục research>/youtube.json" --cache "Documents/AIFire/Video Projects/_research/kenh-cache.json" --days 14
   ```
   - **Vượt trội** = lượt xem / trung vị lượt xem của chính kênh đó (Shorts và video dài tính riêng). Từ 3x trở lên là tín hiệu mạnh.
   - Script quét **các kênh research do CEO chọn** trong `references/kenh-youtube.md` (Fireship, Nate Herk, Tina Huang, Matt Wolfe, Paul J Lipsky, Nick Saraev, Bijan Bowen, Malva AI). Các kênh có trọng số ngang nhau.
   - 3 kênh ref style (Ben AI, kaye.creatives, Jason Lee) **không** dùng để chọn chủ đề: chỉ dùng cho phần edit video (skill `edit-video`), không dùng cho nội dung, script, hook.
   - **Chủ đề nhiều kênh cùng làm** = khán giả đang muốn xem chủ đề đó.
   - Không dùng lượt xem kênh AI Fire hiện tại để chọn góc hay style (kênh chưa viral); chỉ dùng để tránh trùng chủ đề.
   - Bỏ qua video gắn cờ "có thể là quảng cáo": lượt xem đến từ tiền quảng cáo, không phải nhu cầu.
3. **Tìm thêm tín hiệu** bằng web search: Hacker News (`https://hn.algolia.com/api/v1/search?tags=story&query=<từ khóa>&numericFilters=created_at_i><unix 7 ngày trước>`), changelog và blog chính thức của các tool AI lớn, Google Trends nếu mở được. Nếu có `Documents/AIFire/AIFire-Posts/<hôm nay>/tin-hom-nay.md` (của agent Social), đọc để lấy tin nóng. Reddit và X thường chặn truy cập tự động: không cố vượt.
   - Tin mới: kiểm tra ngày xảy ra sự kiện, ngày đăng, và có nguồn chính thức.
   - Viral không đồng nghĩa với tool tốt hay có nhu cầu mua. Đánh giá thêm: audience, pain point, tính mới, ứng dụng thực tế, content gap, khả năng minh họa.
4. **Research tool/flow cho mỗi chủ đề tiềm năng:**
   - Đọc docs chính thức: tính năng, quyền truy cập, giá, giới hạn. Ghi link.
   - Chạy thử workflow nếu làm được bằng tài khoản/công cụ có sẵn và **không phát sinh chi phí**. Muốn dùng tính năng trả phí thì hỏi Creator trước.
   - Lưu prompt, response, ảnh chụp kết quả và lỗi gặp phải vào `<thư mục research>/demo-evidence/<slug>/`.
   - Kiểm tra version. Nếu cần so sánh nhiều phương án, chạy trên **cùng một input**.
   - Mọi thứ chưa tự chạy thử được thì ghi rõ "CHƯA TEST". Tách kết quả đã test khỏi giả định.
   - Chọn góc có bằng chứng và kết quả cụ thể; tránh tutorial chung chung.
5. **Chấm điểm** theo `references/tieu-chi-chon-chu-de.md`, chọn 3–5 chủ đề tốt nhất.
6. **Ghi file** theo mẫu dưới, rồi **dừng lại chờ Creator chọn** (cổng duyệt 1). Không viết script trước khi Creator chọn.

## Mẫu `de-xuat-chu-de.md`

```
# Đề xuất chủ đề video — <DD/MM/YYYY>
Đã quét: <N> kênh YouTube (<M> video trong 14 ngày), <các nguồn khác>

## 1. <Tên chủ đề / working title học từ tiêu đề các video vượt trội của kênh research> — <điểm>/100
- Video vượt trội cùng chủ đề: <kênh research, tiêu đề, lượt xem, x lần trung vị, link> | không có
- Định dạng đề xuất: video dài 16:9 (~<x> phút) | Short 9:16
- Người xem: <ai, trình độ>
- Vấn đề: <pain point cụ thể> (sơ bộ; sau khi Creator chọn, skill `tim-pain-point` đọc comment YouTube để xác nhận và tìm thêm)
- Hook: "<câu mở đầu, tiếng Anh>"
- Giá trị nhận được: <xem xong làm được gì>
- Demo dự kiến: <sẽ quay/minh họa gì> — <ĐÃ TEST: link evidence | CHƯA TEST>
- Bằng chứng nhu cầu: <video vượt trội: kênh, tiêu đề, lượt xem, x lần trung vị, link> · <số kênh cùng làm> · <HN, trend…>
- Góc khác biệt: <khác gì các video đang có>
- Nguồn: <docs chính thức, bài gốc>
- ⚠️ <rủi ro: tool trả phí, tin chưa xác nhận, khó quay…>

...

👉 Chọn chủ đề bằng số thứ tự (ví dụ "2"), có thể kèm định dạng ("2, làm Short").
```

## Quy tắc

- Không bịa số liệu. Mọi con số lượt xem phải có trong `youtube.json` hoặc nguồn có link.
- Lượt xem cao chứng minh **nhu cầu** của chủ đề, không chứng minh tool đó tốt. Đánh giá tool bằng docs và chạy thử.
- Ưu tiên góc nhìn mới hơn chủ đề chung chung. Ví dụ: thay vì "How to Use Claude Code", chọn "Why Your AI Videos Still Look Amateur" và minh họa bằng before/after thật.
- Không làm 2 chủ đề quá giống video AI Fire đã đăng trong 30 ngày (xem `ket-qua-video.csv`).
