---
name: tim-pain-point
description: Sau khi Creator của AI Fire chọn chủ đề video, tìm các vấn đề thực tế (pain point) mà người dùng gặp với chủ đề đó - đọc comment YouTube của các video cùng chủ đề qua YouTube Data API, lọc comment seeding, bổ sung Hacker News/Reddit/diễn đàn chính thức - rồi gom thành danh sách pain point có số lượng, trích dẫn nguyên văn, link nguồn và giải pháp để lồng vào script. Dùng khi Creator nói "tìm pain point", "người xem đang gặp vấn đề gì", "đọc comment YouTube về chủ đề", hoặc khi skill lam-video gọi tới.
---

# Tìm pain point

Đầu vào: chủ đề Creator đã chọn (mục trong `de-xuat-chu-de.md`, hoặc chủ đề Creator đưa).
Đầu ra trong thư mục dự án `Documents/AIFire/Video Projects/<YYYY-MM-DD>-<slug>/` (tạo nếu chưa có, slug ngắn, không dấu):

- `pain-points.md`: danh sách pain point để lồng vào script (mẫu bên dưới).
- `research/comments.json`, `research/comments.md`, `research/comments.raw.json`: dữ liệu comment.

Mục đích: script mở bằng đúng nỗi đau người xem đang gặp, và giải quyết nó bằng demo thật. Comment là nơi người dùng nói thẳng họ kẹt ở đâu, video khác bỏ sót gì.

## Các bước

1. **Kiểm tra API key.** Script đọc key từ biến môi trường `YOUTUBE_API_KEY` hoặc file `~/.aifire/youtube-api-key.txt`. Chưa có thì chỉ Creator làm theo `references/tao-youtube-api-key.md` (khoảng 5 phút, miễn phí). **Không bao giờ tự nhập, in ra, hay ghi key vào file của dự án.** Creator chưa muốn tạo key thì bỏ qua bước 2–3, làm tiếp từ bước 4 và ghi rõ trong `pain-points.md` là chưa đọc comment YouTube.

2. **Chọn video để đọc comment.** Muốn 6–10 video dạy hoặc review đúng chủ đề, trong 12 tháng gần đây, tiếng Anh, có nhiều comment:
   - Video mẫu và video vượt trội đã ghi trong `de-xuat-chu-de.md` / `youtube.json` (truyền bằng `--video`).
   - Chủ đề có sẵn (Creator/Leader đưa): lấy video trong `_research/<ngày>/<slug>/video-cung-chu-de.json` (chọn video đúng chủ đề, nhiều comment) và link YouTube trong brief, truyền bằng `--video`. Lúc này thường không cần thêm `--query`.
   - Thêm 1–2 từ khóa tìm kiếm mô tả đúng việc người xem muốn làm (`--query "claude code remotion video"`), không dùng từ khóa quá rộng như "AI".
   - Video của kênh đối thủ là nguồn tốt nhất: comment ở đó cho biết họ dạy thiếu gì.

3. **Chạy script:**
   ```
   node "<thư mục skill này>/scripts/youtube-comments.mjs" --query "<từ khóa 1>" --query "<từ khóa 2>" --video "<link video mẫu>" --chu-de "<tên tool/chủ đề>" --max-videos 8 --per-video 100 --out "<thư mục dự án>/research/comments.json"
   ```
   - `--chu-de`: cụm phải có trong tiêu đề video, ngắn và đúng tên (ví dụ "nano banana 3"). Video không khớp vẫn được đọc nhưng nằm ở nhóm "Lân cận" cuối file và không cộng vào số chính. Chủ đề có nhiều cách gọi thì lặp lại `--chu-de`. Script báo không có video nào khớp thì đổi cụm, đừng kết luận là không có pain point.
   - Tốn khoảng 100 đơn vị mỗi từ khóa + 1 đơn vị mỗi 100 comment (hạn mức miễn phí 10.000 đơn vị/ngày). Một lượt bình thường ~210–220 đơn vị.
   - Muốn chỉnh cách lọc rồi phân tích lại thì dùng `--replay "<...>/comments.raw.json"`, không tốn hạn mức.
   - Lỗi key, hết hạn mức, chưa bật API: script in hướng dẫn sửa bằng tiếng Việt. Báo lại cho Creator đúng câu đó.
   - Một vài video lỗi hoặc hết hạn mức giữa chừng: script vẫn lưu phần đã tải và ghi "⚠️ Chưa đọc hết comment". Dùng phần đã có, và ghi số video chưa đọc được trong `pain-points.md`.

4. **Đọc `research/comments.md`** (bản đọc nhanh: comment có tín hiệu vấn đề xếp theo like, trả lời của chủ kênh, comment bị loại kèm lý do). Mở `comments.json` khi cần xem thêm.

5. **Rà lại phần lọc seeding** theo mục "Nhận biết comment seeding" bên dưới. Script gắn cờ theo dấu hiệu nên có thể sai: đọc lại các comment bị loại có nhiều like, và tự loại thêm comment seeding tinh vi mà script không bắt được.

6. **Bổ sung nguồn ngoài YouTube** (để không lệch theo khán giả vài kênh):
   - Hacker News: `https://hn.algolia.com/api/v1/search?tags=comment&query=<từ khóa>`.
   - Diễn đàn, GitHub issues, Discord công khai, trang community chính thức của tool (lỗi hay gặp và cách sửa chính thức).
   - Reddit chặn truy cập tự động: không cố vượt, Creator có bài hay thì dán vào. X: tìm qua web search giới hạn `x.com` (cách tìm ở `../nghien-cuu-chu-de/references/use-case-tren-x.md`), dùng để biết người ta vướng gì, không cộng vào số comment đã đếm.

7. **Gom thành pain point.** Mỗi pain point là một vấn đề cụ thể mà video có thể giải quyết (không phải "AI khó dùng"):
   - Đếm số comment nhắc tới và tổng like. Chỉ ghi con số đã đếm thật, và **chỉ đếm từ video đúng chủ đề**. Ý lấy từ nhóm "Lân cận" thì ghi rõ "lân cận" và không xếp trên pain point đúng chủ đề.
   - Mục "Câu hỏi" là người xem hỏi thông tin, không phải bị kẹt: dùng cho "Câu hỏi hay gặp", không đếm là vấn đề. Đọc lại mục "Có tín hiệu vấn đề" trước khi đếm, vì script bắt theo từ khóa nên vẫn lẫn lời khen và câu đùa.
   - Chép 2–3 câu trích nguyên văn, kèm link comment.
   - Phân loại: lỗi kỹ thuật/cài đặt · không hiểu khái niệm · chi phí/giới hạn · kết quả kém · tutorial khác bỏ sót bước · nghi ngờ tool có đáng dùng không.
   - Tìm giải pháp: trả lời của chủ kênh, comment trả lời nhiều like, docs chính thức. Ghi nguồn. Giải pháp chưa tự chạy thử thì ghi `CHƯA TEST`.
   - Xếp hạng theo: số người gặp × mức độ chặn việc × video có giải quyết được bằng demo thật không.

8. **Ghi `pain-points.md`** theo mẫu, rồi chuyển sang skill `hoc-nhanh`. Không cần cổng duyệt riêng: Creator xem pain point cùng hướng nội dung ở cổng duyệt 2 (skill `thu-demo`).

## Mẫu `pain-points.md`

```
# Pain point — <working title>
Đã đọc: <N> comment từ <M> video YouTube (<từ khóa>), sau khi loại <K> comment nghi seeding · <nguồn khác: HN, GitHub issues…>
Ngày: <DD/MM/YYYY>

## 1. <Tên pain point, nói như người dùng nói> — <n> comment, <tổng like> like
- Loại: <lỗi kỹ thuật | không hiểu khái niệm | chi phí/giới hạn | kết quả kém | tutorial khác bỏ sót | nghi ngờ tool>
- Người dùng nói:
  - "<trích nguyên văn>" — <link comment>
  - "<trích nguyên văn>" — <link comment>
- Vì sao xảy ra: <giải thích ngắn>
- Giải pháp: <cách sửa cụ thể> — nguồn: <docs / trả lời của chủ kênh / ĐÃ TEST: link evidence | CHƯA TEST>
- Đưa vào video: <hook | phần "cái sai phổ biến" | demo đoạn nào | đoạn gỡ lỗi cuối video | chỉ text overlay>

...

## Video khác đang bỏ sót gì
- <điều người xem hỏi mà video đối thủ không giải thích> — <số comment, link>

## Câu hỏi hay gặp (để làm đoạn gỡ lỗi / pinned comment)
- <câu hỏi> → <trả lời ngắn>

## Comment bị loại (nghi seeding)
<số lượng, các kiểu seeding gặp nhiều, 2–3 ví dụ>
```

## Nhận biết comment seeding

Seeding là comment do kênh, đối tác hoặc bot đăng để làm đẹp video hoặc quảng cáo. Loại khỏi phân tích, vì nó không phản ánh vấn đề thật.

**Dấu hiệu mạnh** (script tự gắn cờ, thường đúng):
- Có link, số điện thoại, kêu gọi nhắn Telegram/WhatsApp, "contact him", "check out my channel". Comment nói về lỗi mà chỉ nhắc tên miền ("n8n.io", "make.com") thì được giữ, kèm dấu "⚠️ nhắc tên miền": đọc lại xem là tên tool hay quảng cáo.
- Nội dung trùng hoặc gần trùng với comment khác (nhiều tài khoản cùng một câu).
- Chủ kênh tự comment (comment ghim quảng cáo, link khóa học). Trả lời của chủ kênh dưới câu hỏi thì vẫn giữ: đó thường là giải pháp.
- Cùng một người comment trên nhiều video trong tập.

**Dấu hiệu yếu** (cần đọc lại, không tự loại chỉ vì một dấu hiệu):
- Khen chung chung, không nói gì cụ thể ("Great video!", "Very helpful, thanks").
- Đăng trong 15 phút đầu sau khi video lên, nhất là khi kèm lời khen chung chung.
- Nhiều like nhưng không ai trả lời, nội dung lại chung chung.
- Tài khoản tên tự sinh (`@user-xk3…`), không ảnh đại diện.

**Seeding tinh vi script không bắt được** (agent tự đọc):
- Câu hỏi giả để quảng cáo tool khác: "Has anyone tried <tool X>? It fixed this for me in 2 minutes."
- Kể chuyện thành công không có chi tiết kiểm chứng được, kết bằng tên người/dịch vụ.
- Chê đối thủ một cách chung chung để đẩy sản phẩm của mình.
- Bám vào comment người khác để chèn tên một tool lạ: "that tip from the guy in Germany is a lifesaver… so I moved to <tool X>", "like that other guy said… hook Claude with <tool Y>". Dấu hiệu: tool ít ai biết, nhiều comment nhắc cùng tool trong cùng 1–2 ngày.
- Câu như slogan quảng cáo kèm tên khóa học/thương hiệu ("That's what <KHÓA HỌC> by <tên> teaches 🔥").

**Không loại** comment chỉ vì nó chê, cáu hoặc tiêu cực. Comment kêu lỗi, chê video thiếu bước, phàn nàn giá là nguồn pain point tốt nhất.

## Quy tắc

- Trích dẫn nguyên văn, có link. Không bịa comment, không gộp lời của nhiều người thành một câu trích.
- Chỉ ghi con số đã đếm thật ("12 comment nhắc tới lỗi này"). Lời thoại không được nói "hàng trăm người" nếu không đếm được hàng trăm.
- Comment là của người xem kênh khác. Khi đưa lên video: nói chung ("A lot of people in the comments of tutorials like this…"), không đọc tên tài khoản; nếu chụp comment làm visual thì che tên và ảnh đại diện.
- Không lưu, không chia sẻ API key. Không dùng cách lấy comment nào ngoài YouTube Data API chính thức.
