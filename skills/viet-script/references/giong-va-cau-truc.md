# Giọng văn và cấu trúc script AI Fire

Nguồn: "Quy trình sản xuất và edit video bằng AI" (bản cập nhật 08/12/2026, mục 0 và 2), cộng với script mẫu trong `script-mau/` và giáo án trong `../prep-mau/`.

## Cấu hình mặc định

| Hạng mục | Mặc định |
|---|---|
| Kênh | YouTube ngang 16:9 |
| Video | 1920 × 1080, 30 fps, BT.709 limited |
| Thời lượng | Khoảng 10 phút cho tutorial/review/explainer (CEO chốt 08/12/2026); 2–3 phút cho intro/trailer |
| Narration | 100% tiếng Anh: casual, conversational, friendly, confident, natural |
| Audience | Marketer, founder, creator, người đi làm biết AI cơ bản; không mặc định biết code |
| Tốc độ | 169 từ/phút (headtalk sẽ tăng 1.2× khi edit) |
| Giao tiếp nội bộ | Prompt, hướng dẫn quay, feedback có thể bằng tiếng Việt |

## Cấu trúc nội dung

**Hook → Vấn đề/tình huống → Giải thích & demo → Kết quả/insight → Takeaway/CTA**

- Hook thực hiện đúng lời hứa của title/thumbnail. Nêu vấn đề hoặc cho thấy kết quả đủ sớm. Không clickbait, không giới thiệu dài, không kéo dài cho đủ phút.
- Xác định **một viewer outcome rõ**: xem xong người xem biết gì, làm được gì, hoặc quyết định tốt hơn điều gì. Mỗi section phải thêm kiến thức, bằng chứng hoặc góc nhìn mới.
- Giải thích vừa đủ cho beginner. Dùng ví dụ cụ thể, một tình huống xuyên suốt nếu hợp. Không đọc danh sách tính năng. Với tutorial: giải thích **vì sao** làm và **cách biết đã làm đúng**.
- Đưa nhận xét có căn cứ của Creator, kể cả khi tool thất bại. Không dựng chuyện "I've tested..." nếu chưa có trong `ket-qua-demo.md`.
- Narration sạch: không chèn timestamp. Cue edit, hướng dẫn quay, prompt và time budget để ở file riêng.

**Video là một bài trong khóa học** (như thư viện tham chiếu): "Welcome back! In the last lesson, we…" → mục tiêu hôm nay → section đánh số → "Creative takeaway" sau demo quan trọng → "What's Next?" dẫn sang bài sau → "I'll see you there!".

## Giọng: nên và tránh

| Nên | Tránh |
|---|---|
| Tiếng Anh đơn giản, tự nhiên, gần gũi, có cá tính. Trộn câu ngắn và câu dài; ưu tiên câu ghép, đủ chủ ngữ vị ngữ | Câu cụt liên tiếp, nhịp đọc checklist hoặc slogan |
| Xưng I, we, you; dùng dạng rút gọn I'll, we're, don't, let's | Nhiều câu liền nhau mở bằng cùng một từ; lặp cấu trúc "It's not X. It's Y." |
| Slang/idiom nhẹ, humor đúng chỗ, chuyển ý tự nhiên | Quá nhiều câu hỏi tu từ; cố chẻ câu thành nhiều mệnh đề |
| Mô tả hành động cụ thể; giải thích thuật ngữ khi người xem cần để theo kịp | Từ quảng cáo sáo rỗng: dive into, unlock, unleash, game changer, revolutionize, seamless |
| Khi nhận xét tool hay kết quả: điểm tốt, vấn đề, nguyên nhân, hướng xử lý | Khen chung chung, cảm thán vô nghĩa: "And there we go!", "Pretty amazing, right?" |
| Dấu câu linh hoạt, nối câu và đoạn mạch lạc, dễ đọc thành tiếng | Lạm dụng em dash; giải thích lan man; nhắc lại điều người xem đã hiểu |

Danh sách cụm từ cấm và cần hạn chế: `cum-tu-tranh.txt` (Leader và Creator tự thêm bớt; `kiem-tra-script.mjs` đọc file này). Script mẫu khóa học có dùng vài cụm trong danh sách; gặp trường hợp đó thì **theo danh sách, không theo script mẫu**.

Script phải nghe như một creator có kinh nghiệm đang trực tiếp chia sẻ, không giống bài viết được đọc lại.
Ưu tiên "video", "finished video", "export" thay cho thuật ngữ định dạng kỹ thuật khi người xem không cần biết. Dùng thuật ngữ chính xác khi đang hướng dẫn thao tác.

Ví dụ:
- Chưa đạt: "Now let's configure our video and make sure everything looks good."
- Tốt hơn: "I'll open BrandPreview and check our logo, fonts, and colors. Then we'll try a longer headline to see how the layout handles it."

Cụm từ tự nhiên Creator đã dùng (giáo án L2): take things a step further, give Claude enough material to work with, carry across all our videos, keep those handy, draw attention to, give us more room to, a handful of well-chosen assets, keep the brief fairly simple, pay attention to, carry over into the next scene, come in handy, work our way through. "Alright" và "First up" được giữ khi chuyển sang thao tác.

## Edit direction mẫu

| Lời thoại | Visual hoặc hành động |
|---|---|
| "Wait, you're still spending hours editing videos?" | Nhiều đoạn video ngắn xuất hiện liên tiếp hoặc chồng lớp. Chữ WAIT hiện đúng lúc người nói phát âm, background tối nhẹ để chữ nổi |
| "Here's how the workflow works." | Video quay màn hình thật. Phóng to, highlight đúng nút hoặc vùng đang nói |
| "Look at the difference." | Phát hai phiên bản trước và sau, cùng phân đoạn, góc nhìn, điều kiện hiển thị |

## Ví dụ chọn góc

"Why Your AI Videos Still Look Amateur" có giá trị hơn "How to Use Claude Code" nếu có hai phiên bản thương mại thật để phân tích lỗi design, motion và cách sửa.

## Trước khi gửi script

Kiểm hook, viewer outcome, giọng đọc, độ mới, tính thực hành, demo evidence, nguồn và thời lượng thực tế (tính cả playback). Đọc thử thành tiếng. Video phải đủ giá trị để người xem dành thời gian.

## Chính tả

Không quan trọng (Creator, 08/12): chính tả chỉ nằm trong script, lúc quay Creator đọc theo accent tự nhiên. Viết nhất quán một kiểu trong một script.

## Còn thiếu

- Script video YouTube độc lập của AI Fire theo style mới. Trong lúc chờ, dùng mạch và quy tắc hook ở trên cùng các pain point thật. (3 kênh ref style chỉ dùng cho phần edit, xem `../../edit-video/references/kenh-ref-style.md`.)
