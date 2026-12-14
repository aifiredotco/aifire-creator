# Script mẫu: khóa "Claude Code + Remotion: Create On-Brand Marketing Videos & Workflow"

Đây là thư viện tham chiếu 7 video Creator đưa vào quy trình (mục 0C). Narration do Evie (AI Fire) đọc, tiếng Anh.
Dùng để bám **giọng, nhịp câu, cách chuyển ý và cách nói về demo**. Không chép câu chữ sang video mới. Các script này quay trước khi có danh sách `../cum-tu-tranh.txt` nên vẫn còn cụm như "here's something", "there's", "let's say": đừng học theo các cụm đó.

Video gốc tải về: `Documents/AIFire/Video Projects/_reference/videos/Lesson-<N>.mp4` (1920×1080, 30 fps, BT.709 limited).
Giáo án tiếng Việt đi kèm (hook, outline, demo click-by-click, thời lượng): `../prep-mau/`.

| Bài | File | Số từ | Thời lượng video | Từ/phút (tính cả demo) | Học gì |
|---|---|---|---|---|---|
| L0 | `L0-roadmap.txt` | 587 | 2:35.67 | ~226 | Cold open dồn dập, chữ WAIT/REALLY, headtalk toàn màn hình, teaser làm mờ |
| L1 | `L1-branded-video-blueprint.txt` | 1 036 | 6:10.53 | ~168 | So sánh 3 cách trên cùng một input, headtalk tích hợp, logo/mascot thật |
| L2 | `L2-brand-kit-rules.txt` | 1 824 | 9:56.23 | ~184 | Minh họa tài liệu, brand asset, workflow; headtalk không che chữ |
| L3 | `L3-setup-claude-remotion-elevenlabs.txt` | 1 552 | 7:50.20 | ~198 | Demo UI click-by-click, BrandPreview, thử headline dài |
| L4 | `L4-product-brief-30s-plan.txt` | 2 386 | 12:56.57 | ~184 | Creative concept, styleframe before/after, voiceover, waveform |
| L5 | `L5-build-commercial-remotion.txt` | 1 333 | 8:23.80 | ~159 | Remotion Studio, review first cut, V1/V2, feedback theo scene |
| L6 | `L6-visual-sound-design.txt` | 1 831 | 10:25.33 | ~176 | Mở session mới trước khi tinh chỉnh, chỉ đạo graphic/motion bằng một prompt dài, 3 lớp âm thanh, so sánh cùng một đoạn trước/sau khi có sound |

Prompt 6A (visual + motion) và 6B (âm thanh) của L6: `../prep-mau/L6-prompt-6A-6B.md`.

## Ghi chú khi dùng

- **Tốc độ:** quy trình dùng 169 từ/phút để lập kế hoạch (headtalk đã tăng 1.2×). Đo trên 7 video thật, số từ chia tổng thời lượng ra 159–226 từ/phút (trung vị ~184), vì phần demo và playback chen giữa lời. Nghĩa là 169 từ/phút cho ước tính dư, an toàn.
- **Khung bài giảng:** "Welcome back! In the last lesson, we…" → nhắc nhanh bài trước → mục tiêu hôm nay → các section đánh số → "Creative takeaway" ngắn sau demo quan trọng → "What's Next?" → "I'll see you there!". Video YouTube độc lập không cần "Welcome back".
- **Chính tả:** script mẫu dùng chính tả Anh-Anh (colour, organised, summarise). Creator xác nhận (08/12) việc này không quan trọng: chính tả chỉ nằm trong script, lúc quay Creator đọc theo accent tự nhiên. Viết nhất quán một kiểu trong một script, không cần hỏi.
- **Bài L6 dạy thêm:** nói rõ lý do mở session mới ("Claude may summarise earlier parts of the conversation… some important details can get lost"); trước khi chạy prompt dài thì giải thích từng phần của prompt bằng lời; sau mỗi demo có "Creative takeaway" một câu (Design before you animate / Give every element a purpose / Be selective with sound effects).
- **Câu mẫu hay:** "I'll give Claude that feedback and bring in some of the qualities I liked from the other two concepts." Nói cụ thể đang làm gì, vì sao, kết quả ra sao. Khi kết quả chưa tốt thì nói thẳng ("Well, frankly speaking, I'm quite disappointed."), rồi giải thích nguyên nhân và hướng sửa.
