---
name: nghien-cuu-chu-de
description: Research và đề xuất 3–5 chủ đề video (hoặc kiểm và chuẩn hóa một chủ đề có sẵn do Creator/Leader đưa: chủ đề, link hay brief) cho Creator của AI Fire, đo nhu cầu bằng số liệu thật (video vượt trội của các kênh YouTube cùng niche, chủ đề nhiều kênh cùng làm, thảo luận trên Hacker News), kiểm tra tool/flow bằng tài liệu chính thức, rồi ghi mỗi đề xuất kèm người xem, vấn đề, hook, giá trị, demo dự kiến, bằng chứng và điểm. Dùng khi Creator cần "tìm chủ đề video", "research topic", "ý tưởng video", hoặc khi skill lam-video gọi tới.
---

# Nghiên cứu chủ đề

Đầu ra: `Documents/AIFire/Video Projects/_research/<YYYY-MM-DD>/de-xuat-chu-de.md` (tạo thư mục nếu chưa có). Chủ đề có sẵn: `_research/<YYYY-MM-DD>/<slug>/de-xuat-chu-de.md`.

Hai chế độ:
- **Tìm chủ đề** (Creator chưa có chủ đề): làm các bước 1–6 dưới đây.
- **Chủ đề có sẵn** (Creator hoặc Leader dán chủ đề, link, hoặc brief): làm mục "Chủ đề có sẵn" bên dưới. Không quét tìm chủ đề khác, không tự đổi chủ đề.

## Các bước

1. **Đọc kết quả cũ.** Nếu có `Video Projects/ket-qua-video.csv`, đọc để biết loại video nào của AI Fire chạy tốt hay kém. Đọc `Video Projects/kien-thuc/loi-can-tranh.md` nếu có.
2. **Đo nhu cầu trên YouTube:**
   ```
   node "<thư mục skill này>/scripts/youtube-outliers.mjs" --channels "<thư mục skill này>/references/kenh-youtube.md" --out "<thư mục research>/youtube.json" --cache "<HOME>/Documents/AIFire/Video Projects/_research/kenh-cache.json" --days 14
   ```
   - **Vượt trội** = lượt xem / trung vị lượt xem của chính kênh đó (Shorts và video dài tính riêng). Từ 3x trở lên là tín hiệu mạnh.
   - Script quét **các kênh research do CEO chọn** trong `references/kenh-youtube.md` (Fireship, Nate Herk, Tina Huang, Matt Wolfe, Paul J Lipsky, Nick Saraev, Bijan Bowen, Malva AI). Các kênh có trọng số ngang nhau.
   - 3 kênh ref style (Ben AI, kaye.creatives, Jason Lee) **không** dùng để chọn chủ đề: chỉ dùng cho phần edit video (skill `edit-video`), không dùng cho nội dung, script, hook.
   - **Chủ đề nhiều kênh cùng làm** = khán giả đang muốn xem chủ đề đó.
   - Không dùng lượt xem kênh AI Fire hiện tại để chọn góc hay style (kênh chưa viral); chỉ dùng để tránh trùng chủ đề.
   - Bỏ qua video gắn cờ "có thể là quảng cáo": lượt xem đến từ tiền quảng cáo, không phải nhu cầu.
   - Script in "Kênh lỗi" thì chạy lại một lần; vẫn lỗi thì ghi rõ trong đề xuất đã quét được bao nhiêu kênh. Kênh lỗi là chưa có dữ liệu, không phải chủ đề không có nhu cầu.
3. **Tìm thêm tín hiệu** bằng web search: Hacker News (`https://hn.algolia.com/api/v1/search?tags=story&query=<từ khóa>&numericFilters=created_at_i><unix 7 ngày trước>`), changelog và blog chính thức của các tool AI lớn, Google Trends nếu mở được. Nếu có `Documents/AIFire/AIFire-Posts/<hôm nay>/tin-hom-nay.md` (của agent Social), đọc để lấy tin nóng. Reddit chặn truy cập tự động: không cố vượt; Creator thấy bài hay thì dán nội dung vào.
   - **Use case trên X:** khi đã có danh sách rút gọn, tìm mỗi chủ đề 1 trang HOT theo `references/use-case-tren-x.md`, để biết người ta đang dùng tool vào việc gì. Creator chọn chủ đề xong mới tìm kỹ.
   - Tin mới: kiểm tra ngày xảy ra sự kiện, ngày đăng, và có nguồn chính thức. Chủ đề gắn với một ngày (ngừng hoạt động, hạn chuyển đổi, sự kiện…): ghi hạn theo mục "Chủ đề có hạn".
   - Viral không đồng nghĩa với tool tốt hay có nhu cầu mua. Đánh giá thêm: audience, pain point, tính mới, ứng dụng thực tế, content gap, khả năng minh họa.
4. **Research tool/flow cho mỗi chủ đề tiềm năng:**
   - Đọc docs chính thức: tính năng, quyền truy cập, giá, giới hạn. Ghi link.
   - Chạy thử workflow nếu làm được bằng tài khoản/công cụ có sẵn và **không phát sinh chi phí**. Muốn dùng tính năng trả phí thì hỏi Creator trước.
   - Lưu prompt, response, ảnh chụp kết quả và lỗi gặp phải vào `<thư mục research>/demo-evidence/<slug>/`.
   - Kiểm tra version. Nếu cần so sánh nhiều phương án, chạy trên **cùng một input**.
   - Mọi thứ chưa tự chạy thử được thì ghi rõ "CHƯA TEST". Tách kết quả đã test khỏi giả định.
   - Chọn góc có bằng chứng và kết quả cụ thể; tránh tutorial chung chung. Demo phải là việc người xem cần làm thật, không phải bài test chỉ để trình diễn tính năng.
5. **Chấm điểm** theo `references/tieu-chi-chon-chu-de.md`, chọn 3–5 chủ đề tốt nhất.
6. **Ghi file** theo mẫu dưới, rồi **dừng lại chờ Creator chọn** (cổng duyệt 1). Không viết script trước khi Creator chọn.

## Chủ đề có sẵn (Creator hoặc Leader đưa)

Dùng khi Creator nói "làm video về …" hoặc dán link/brief. Mẫu Creator có thể dán (chỉ dòng đầu bắt buộc):

```
Làm video về: <chủ đề / link / đoạn brief>
Người giao: Creator | Leader (<tên>)
Góc / hook / tiêu đề bắt buộc: <nếu đã chốt>
Người xem: ...
Định dạng: video dài | Short
Cần đăng trước ngày: <DD/MM/YYYY, nếu có>
Ghi chú: ...
```

**Thư mục làm việc** của chế độ này: `<HOME>/Documents/AIFire/Video Projects/_research/<YYYY-MM-DD>/<slug>/` (gọi là `<thư mục chủ đề>`; `<HOME>` là thư mục người dùng, ví dụ `C:/Users/<tên>`). `<slug>`: 3–6 từ tiếng Anh hoặc tiếng Việt bỏ dấu, chữ thường, nối bằng gạch ngang (ví dụ `claude-code-skills-quy-trinh`). Mọi file của chủ đề này nằm trong thư mục đó, không đụng file của chế độ tìm chủ đề cùng ngày. Luôn dùng đường dẫn đầy đủ trong lệnh.

1. **Đọc đầu vào.** Lưu nguyên văn vào `<thư mục chủ đề>/brief.md`, bên dưới tách từng trường.
   - Link (video YouTube, bài báo, tweet, docs): mở và tóm tắt sự kiện/tính năng, ngày, nguồn chính thức. Không mở được (link X, Reddit thường không mở thẳng được) thì tìm nguồn khác cùng nội dung hoặc hỏi Creator dán nội dung. Link YouTube: dùng làm video tham chiếu ở bước 2.
   - Không có "Người giao" thì coi là Creator tự tìm.
   - **Đề giao qua bot Telegram** (lúc mở phiên, agent được báo "Đề bài Leader giao qua bot…" kèm mã đề `g` + 8 ký tự): đầu vào là đề đó, Người giao là người đã giao, hạn đăng lấy theo đề. Ghi `- Mã đề: <mã>` ngay dưới dòng `Nguồn chủ đề` trong `de-xuat-chu-de.md` (và giữ dòng này khi chép sang thư mục dự án) để team.aifire.co nối video với đề. Không có mã thì không ghi dòng này.
   - Chủ đề quá rộng hoặc mơ hồ (ví dụ "làm video về AI agent"): đề xuất 2–3 góc cụ thể để Creator chọn, không tự chọn.
   - **Bắt buộc giữ** = chủ đề Creator/Leader đưa + mọi trường họ đã điền (góc, hook, tiêu đề, người xem, định dạng, ngày cần đăng). Không đổi ý, không "cải thiện". Video YouTube của AI Fire nói tiếng Anh: được dịch góc/hook sang tiếng Anh nhưng phải giữ đúng ý, và ghi nguyên văn gốc ở dòng `Bắt buộc giữ`.
2. **Kiểm nhanh nhu cầu** (để có bằng chứng và video tham chiếu, không phải để loại chủ đề). Chọn 1–2 cụm từ khóa cụ thể (ví dụ "claude code skills", không dùng "skill" đơn lẻ); dùng cùng các cụm này cho cả hai lệnh.
   - Kênh research đã làm chưa (miễn phí):
     ```
     node "<thư mục skill này>/scripts/youtube-outliers.mjs" --channels "<thư mục skill này>/references/kenh-youtube.md" --out "<thư mục chủ đề>/youtube.json" --cache "<HOME>/Documents/AIFire/Video Projects/_research/kenh-cache.json" --days 30 --match "<cụm 1>,<cụm 2>"
     ```
     `--match` so khớp chuỗi trong tiêu đề: tự bỏ video lạc đề trước khi ghi vào đề xuất. Script chỉ đọc 15 video mới nhất mỗi kênh (RSS), kênh đăng dày thì có thể chưa phủ hết 30 ngày.
   - Video YouTube cùng chủ đề và lượt xem (cần YouTube API key, ~100 đơn vị mỗi `--query`, tối đa 2):
     ```
     node "<thư mục skill tim-pain-point>/scripts/youtube-comments.mjs" --chi-tim --query "<cụm 1>" [--query "<cụm 2>"] [--video "<link YouTube trong brief>"] --max-videos 10 --months 6 --out "<thư mục chủ đề>/video-cung-chu-de.json"
     ```
     Chỉ thêm `--video` khi brief có link YouTube. Kết quả giữ thứ tự liên quan của YouTube, gồm cả video dài trên 20 phút. Ra `video-cung-chu-de.md`: lượt xem, lượt xem/ngày, lượt xem/người đăng ký (≥ 1x là chủ đề kéo được người ngoài kênh), số comment. Đánh dấu video lạc đề; bước tìm pain point dùng các video đúng chủ đề. Mặc định chỉ lấy video tiếng Anh; muốn xem cả đối thủ tiếng Việt thì chạy thêm với `--lang any` và ghi riêng. Chưa có key thì bỏ qua và ghi rõ.
   - Use case đang được chia sẻ trên X: làm theo `references/use-case-tren-x.md`, ghi `<thư mục chủ đề>/x-use-case.md`.
   - Hacker News 30 ngày (`numericFilters=created_at_i><unix 30 ngày trước>`, URL như bước 3 của chế độ tìm chủ đề), changelog/blog chính thức, tin của agent Social.
   - **Trùng chủ đề AI Fire:** đọc `Video Projects/ket-qua-video.csv` nếu có; rồi tạo file tạm chỉ có dòng `- @aifire_academy.official` và chạy `youtube-outliers.mjs` với file đó, `--days 30 --match` cùng cụm từ khóa (miễn phí). Không kiểm được thì ghi "chưa kiểm được trùng chủ đề".
   - **Hạn thời gian:** xem mục "Chủ đề có hạn" bên dưới.
3. **Research tool/flow** như bước 4 của chế độ tìm chủ đề (docs chính thức, chạy thử, `<thư mục chủ đề>/demo-evidence/`, ghi CHƯA TEST). Dùng tài khoản/gói công ty đang có thì được; phải mua thêm hoặc nâng gói thì hỏi Creator trước. Ghi rõ gói người xem cần có để làm theo.
4. **Chấm điểm để tham khảo** theo `references/tieu-chi-chon-chu-de.md` (có cách tính nhu cầu từ `video-cung-chu-de.md`):
   - **Leader giao:** không loại, không đề xuất bỏ, kể cả dưới 50 điểm. Ghi rủi ro và gợi ý làm video tốt hơn mà vẫn giữ phần bắt buộc.
   - **Creator tự tìm:** dưới 50 điểm thì cảnh báo kèm lý do và 1–2 góc thay thế; Creator quyết làm tiếp hay đổi.
   - Trùng chủ đề AI Fire đã đăng trong 30 ngày: cảnh báo, không tự đổi.
5. **Ghi `<thư mục chủ đề>/de-xuat-chu-de.md` với đúng một chủ đề** theo mẫu dưới (cùng định dạng với chế độ tìm chủ đề, để các bước sau chạy y hệt). Tiêu đề: dùng tiêu đề trong brief nếu có; không có thì viết working title theo góc bắt buộc, tham khảo tiêu đề các video cùng chủ đề nhiều lượt xem. Đường dẫn trong file ghi tương đối so với `<thư mục chủ đề>`.
6. **Dừng chờ Creator xác nhận** (cổng duyệt 1): chủ đề, góc, định dạng. Creator xác nhận thì sang `tim-pain-point` như bình thường.

## Chủ đề có hạn (cả hai chế độ)

"Cần đăng trước ngày" là ngày video phải lên kênh (hoặc phải xong), **không** phải khoảng thời gian lấy video tham khảo (khoảng quét do agent tự đặt).

- **Agent tự phát hiện**, kể cả khi Creator/Leader để trống: chủ đề gắn với một ngày cụ thể thì video hết giá trị (hoặc phải đổi nội dung) sau ngày đó. Ví dụ: tính năng/sản phẩm ngừng hoạt động, hạn chuyển đổi, đổi giá, ưu đãi hết hạn, sự kiện, bản beta đóng, tin nóng mà các kênh khác sẽ làm trong vài ngày. Lấy ngày từ **nguồn chính thức** (ghi link); không có nguồn chính thức thì ghi "chưa xác nhận".
- Ghi dòng `Cần đăng trước` trong đề xuất: ngày, lý do, nguồn (Creator/Leader đưa, hoặc agent phát hiện + link), và **số ngày còn lại** tính từ hôm nay.
- Còn ít ngày (dưới khoảng 5 ngày làm việc: research, học nhanh, script, quay, edit): cảnh báo ngay đầu đề xuất và gợi ý một trong hai: làm bản gọn kịp ngày (Short hoặc video ngắn, bỏ bớt bước), hoặc đổi trọng tâm để video vẫn đúng sau ngày đó. Creator quyết.
- Ngày Creator/Leader đưa sớm hơn ngày agent phát hiện: dùng ngày sớm hơn. Ngày đưa **muộn hơn** hạn thật (ví dụ đăng sau khi tính năng đã ngừng): cảnh báo, không tự đổi.
- Không có hạn: ghi `Cần đăng trước: không có`.

## Mẫu `de-xuat-chu-de.md`

```
# Đề xuất chủ đề video — <DD/MM/YYYY>
Đã quét: <N> kênh YouTube (<M> video trong <số> ngày), <các nguồn khác>

## 1. <Tên chủ đề / working title học từ tiêu đề các video vượt trội của kênh research> — <điểm>/100
- Nguồn chủ đề: Agent tìm | Creator tự tìm | Leader giao (<tên nếu có>) — brief gốc: `brief.md` (chỉ khi chủ đề có sẵn)
- Mã đề: <mã đề giao qua bot, ví dụ gk3x9p2qa> (chỉ khi đề giao qua bot; không có thì bỏ dòng này)
- Bắt buộc giữ: <góc / hook / tiêu đề / định dạng Creator hoặc Leader đã chốt> | không có
- Cần đăng trước: <DD/MM/YYYY> — còn <n> ngày — <lý do> — nguồn: <Creator/Leader đưa | agent phát hiện: link chính thức> | không có
- Video cùng chủ đề (để đọc comment): <video-cung-chu-de.md, hoặc các video vượt trội ở dòng dưới>
- Video vượt trội cùng chủ đề: <kênh research, tiêu đề, lượt xem, x lần trung vị, link> | không có
- Định dạng đề xuất: video dài 16:9 (~<x> phút) | Short 9:16
- Người xem: <ai, trình độ>
- Vấn đề: <pain point cụ thể> (sơ bộ; sau khi Creator chọn, skill `tim-pain-point` đọc comment YouTube để xác nhận và tìm thêm)
- Hook: "<câu mở đầu, tiếng Anh>"
- Giá trị nhận được: <xem xong làm được gì>
- Demo dự kiến (tối đa 3): <mỗi demo một dòng, là một bước của việc thật người xem cần làm> — <ĐÃ TEST: link evidence | CHƯA TEST> — bước cuối (tải, xuất, mở ở tool khác): <đã thử | chưa thử>
- Bằng chứng nhu cầu: <video vượt trội: kênh, tiêu đề, lượt xem, x lần trung vị, link> · <số kênh cùng làm> · <HN, trend…>
- Use case trên X: <2–3 use case đáng làm nhất, mỗi cái kèm link, ngày đăng, lượt xem và comment> · chi tiết: `x-use-case.md` | chưa thấy bài đáng chú ý | chưa tìm
- Góc khác biệt: <khác gì các video đang có>
- Nguồn: <docs chính thức, bài gốc>
- ⚠️ <rủi ro: tool trả phí, tin chưa xác nhận, khó quay…>

...

👉 Chọn chủ đề bằng số thứ tự (ví dụ "2"), có thể kèm định dạng ("2, làm Short").
   Chủ đề có sẵn: trả lời "ok" để làm tiếp, hoặc sửa góc/định dạng.
```

## Quy tắc

- Không bịa số liệu. Mọi con số lượt xem phải có trong `youtube.json` hoặc nguồn có link.
- Bài trên X chỉ cho biết người ta đang quan tâm gì. Không ghi "hot", "viral" khi chưa thấy số like thật, không lấy lời khoe trong bài làm kết quả của tool.
- Lượt xem cao chứng minh **nhu cầu** của chủ đề, không chứng minh tool đó tốt. Đánh giá tool bằng docs và chạy thử.
- Ưu tiên góc nhìn mới hơn chủ đề chung chung. Ví dụ: thay vì "How to Use Claude Code", chọn "Why Your AI Videos Still Look Amateur" và minh họa bằng before/after thật.
- Không làm 2 chủ đề quá giống video AI Fire đã đăng trong 30 ngày (xem `ket-qua-video.csv`).
