# AI Fire — Đội Agent cho Creator

**Phiên bản 0.15.0** (24/12/2026) · Repo nội bộ, giữ private.

Plugin Claude giúp Creator đi từ **chọn chủ đề → thử demo → script → quay → video đã edit**. Agent làm phần nghiên cứu, chuẩn bị và **edit video**; bạn quyết định ở các bước in đậm. Agent cũng tự báo tiến độ về https://team.aifire.co, nên bạn không phải viết báo cáo.

**Trong trang này**
1. [Bắt đầu: làm một lần trên máy mới](#bắt-đầu-làm-một-lần-trên-máy-mới)
2. [Làm một video](#làm-một-video)
3. [Làm demo, script ở ChatGPT](#làm-demo-script-ở-chatgpt) *(mới, 0.14)*
4. [Đang làm dở mà cài bản mới](#đang-làm-dở-mà-cài-bản-mới) *(mới, 0.14)*
5. [Đề Mia giao qua bot Telegram](#đề-mia-giao-qua-bot-telegram)
6. [Đã có sẵn chủ đề](#đã-có-sẵn-chủ-đề)
7. [Khi một bước quá giờ](#khi-một-bước-quá-giờ)
8. [Có gì mới](#có-gì-mới)
9. [Còn thiếu](#còn-thiếu-cần-người-bổ-sung)
10. Dành cho người quản lý plugin (cuối trang)

---

## Bắt đầu: làm một lần trên máy mới

### 1. Cần cài

Node.js 18+, FFmpeg, Internet.

Bước edit cần thêm skill **`video-use`** trên máy (thường ở `%USERPROFILE%\.claude\skills\video-use`) và Production Kit ở `Documents\AIFire\Video Projects\_reference\production-kit`. Chưa có thì agent báo; lần đầu cài môi trường (Python, model nhận giọng) agent sẽ hỏi bạn trước.

### 2. Cài hoặc cập nhật plugin

- Plugin có sẵn trong gói Team của AI Fire. Quản lý đã bật **Sync automatically** thì khi repo có bản mới, máy bạn tự lấy về. **Mở lại Claude Code** sau khi được báo có bản mới.
- Kiểm tra đang dùng bản nào: trong Claude Code gõ `/plugin`, xem dòng `aifire-creator`. Phải là **0.15.0** trở lên mới tìm được use case mới nhất trên X (0.14.0: nhận lại demo, script bạn làm ở ChatGPT; 0.13.0: đề Mia giao qua bot; 0.12.0: quyết định của Mia).
- Vẫn là bản cũ: nhờ quản lý cài lại theo mục **Cài đặt** ở cuối trang.

### 3. Lưu YouTube API key

Bước 3 cần key để đọc comment (bước 2 cũng dùng khi bạn tự đưa chủ đề). Key **miễn phí**, không cần thẻ thanh toán.

- **Nếu quản lý đã gửi key cho bạn:** mở PowerShell, chạy lần lượt 2 lệnh dưới, dán key khi được hỏi rồi Enter.
  ```powershell
  New-Item -ItemType Directory -Force "$HOME\.aifire" | Out-Null
  Read-Host "Dán YouTube API key" | Set-Content -NoNewline -Encoding ascii "$HOME\.aifire\youtube-api-key.txt"
  ```
- **Nếu tự tạo key:** làm theo [hướng dẫn tạo key](skills/tim-pain-point/references/tao-youtube-api-key.md), mất khoảng 5 phút.

Lưu ý:
- **Không dán key vào khung chat với Claude**, không gửi key qua nhóm chat chung.
- Mỗi video dùng khoảng 210 trên 10.000 đơn vị miễn phí mỗi ngày, cả team dùng thoải mái.
- Chưa có key thì agent vẫn làm tiếp bằng nguồn khác và ghi rõ là chưa đọc comment YouTube.

### 4. Nối máy với team.aifire.co

Nối xong thì agent tự báo video đang ở bước nào, đang chờ ai. Bạn không phải điền hay báo cáo gì.

1. Đăng nhập https://team.aifire.co/me, mở mục **Video**, bấm **Nối máy này**, rồi **Copy lệnh**.
2. Mở PowerShell, dán vào, Enter. Hiện "Đã nối xong" là được.
3. Mở lại Claude Code.
4. Kiểm tra: trang team.aifire.co/video không còn dòng "Máy của … chưa gửi lần nào" sau lần bạn nhắn agent đầu tiên trong một thư mục video.

- **Có gửi:** tên thư mục và tên video, đang ở bước nào, vòng mấy, đang chờ ai, lúc mấy giờ, số lần bạn nhắn agent, hạn đăng, phiên bản plugin.
- **Không gửi:** footage, lời thoại, script, prompt, nội dung chat, kết quả lệnh, tên file khác, và mọi việc ngoài thư mục `Video Projects`.
- Mất mạng thì tự xếp hàng, có mạng gửi bù. Chưa nối máy thì agent vẫn làm việc bình thường.

### 5. Nối Telegram

Để nhận đề Mia giao qua bot (bấm **Nhận đề**), và để bot hỏi bạn lý do khi một bước quá giờ. Chưa nối thì Mia không chọn được bạn khi giao đề.

1. Đăng nhập https://team.aifire.co/me, bấm **Nối Telegram**.
2. Mở link vừa hiện (trên điện thoại hoặc máy có Telegram), bấm **Start**. Bot báo đã nối là xong.

- Link chỉ dùng một lần, hết hạn sau 24 giờ. Hết hạn thì bấm Nối Telegram lại.
- Đổi tài khoản Telegram: bấm **Gỡ** rồi nối lại.

---

## Làm một video

1. Mở Claude ở thư mục `Documents\AIFire`, gõ **"làm video mới"**. Đã có chủ đề thì dán theo [mẫu](#đã-có-sẵn-chủ-đề). Mia giao qua bot thì agent tự báo đề, xem [mục dưới](#đề-mia-giao-qua-bot-telegram).
2. Agent đề xuất 3–5 chủ đề (hoặc chuẩn hóa chủ đề bạn đưa), kèm use case người ta đang chia sẻ trên X. **Bạn chọn 1 / xác nhận góc.**
3. Agent đọc comment YouTube và viết `pain-points.md`.
4. Agent soạn `hoc-nhanh.md`, hướng nội dung, **Script Base** (hook, khung bài, số phút từng phần) và thẻ demo. **Bạn đọc rồi duyệt hướng.**
5. **Bạn bấm thử và quay demo theo thẻ**, cùng agent hoặc với ChatGPT. Agent ghi `ket-qua-demo.md`.
6. Script từ kết quả thật: agent viết, hoặc **bạn viết ở ChatGPT rồi [dán lại](#làm-demo-script-ở-chatgpt)**. Agent kiểm và lên edit plan. **Bạn chốt.**
7. Agent viết shot list. **Bạn quay** headtalk và những cảnh còn thiếu.
8. Nhắn **"quay xong rồi"**: agent kiểm tra footage, rồi gửi **Prompt 1**. **Bạn điền nốt và gửi lại.**
9. Agent cắt headtalk. **Bạn xem bản clean, điền Prompt 2 và gửi lại.**
10. Agent dựng bản review. **Bạn xem, gửi lỗi qua Prompt 3 tới khi duyệt final.**
11. 7 ngày sau khi đăng: **bạn điền** views, CTR, retention vào `Video Projects\ket-qua-video.csv`.

Hướng dẫn kèm hình (làm theo bản cũ: chưa có bước 3–5 và 8–10, thứ tự script và demo đã đổi): https://claude.ai/artifact/C4MSuSEY61ouMZUSPX1fu9

---

## Làm demo, script ở ChatGPT

**Bạn làm hai bước này ở đâu cũng được, miễn là dán kết quả về Claude Code.** Agent cần script đã chốt và danh sách demo mới cắt headtalk và dựng đúng, web cũng chỉ chuyển bước khi agent đã ghi nhận.

1. Nói với agent: **"bước này em làm với ChatGPT"**. Agent ghi `ban-giao.md`, có sẵn đoạn để bạn dán sang ChatGPT (hướng, Script Base, thẻ demo, điều không được nói). Agent chuyển sang chờ, không dừng.
2. **Quay demo xong, báo ngay**, mỗi demo vài dòng: được hay không, file tên gì, thấy gì. Web chuyển sang bước script, khỏi bị tính quá giờ ở bước demo.
3. **Script xong thì dán vào**, kèm câu "đây là bản chốt". Agent giữ nguyên lời của bạn, chỉ báo chỗ nói quá kết quả thật, chỗ dài nên cắt, rồi làm tiếp phần chuẩn bị quay.

Mở phiên Claude khác để dán cũng được: agent tự biết video nào đang chờ.

---

## Đang làm dở mà cài bản mới

**Không phải làm lại từ đầu.** File trong `Video Projects`, mã nối máy và hàng chờ gửi đều nằm ngoài plugin nên còn nguyên.

1. Cập nhật plugin, rồi mở **phiên Claude mới** ở `Documents\AIFire`. Phiên đang mở vẫn chạy bản cũ.
2. Nói **"làm tiếp video …"**. Agent đọc file đã có và làm tiếp đúng bước:

| Đang ở | Bản mới làm tiếp từ |
|---|---|
| Mới có danh sách chủ đề, chưa chọn | Đưa lại danh sách đó để bạn chọn, không tìm lại |
| Đã chọn chủ đề, chưa duyệt hướng | Viết thêm Script Base rồi đưa bạn duyệt |
| Đã duyệt hướng, đang làm demo | Làm tiếp demo, không bắt duyệt lại |
| Đã làm demo, script ở ChatGPT | Dán vào, agent ghi nhận rồi sang phần quay |
| Script đã chốt | Quay, cắt, dựng như cũ |

Trên web video vẫn là một thẻ, thời gian trước đó còn nguyên.

---

## Đề Mia giao qua bot Telegram

**Mia giao đề trên Telegram, bạn bấm Nhận đề, agent tự báo đề khi bạn mở Claude.** Không phải gõ mẫu, và web tính giờ từ lúc Mia giao.

| Ai | Làm gì |
|---|---|
| **Mia** | Gõ cho bot `/giao <đề bài> hạn 20/12`, chọn tên bạn, đọc lại rồi bấm **Gửi** |
| **Bạn** | Nhận tin "📌 Mia giao đề bài…" của bot, bấm **Nhận đề**. Mia được báo là bạn đã nhận |
| **Bạn** | Mở **phiên Claude mới** ở thư mục `Documents\AIFire` (hoặc gõ `/clear` trong phiên đang mở) |
| **Agent** | Ở câu trả lời đầu tiên: báo đề, người giao, hạn đăng, và hỏi có làm luôn không |
| **Bạn** | Đồng ý thì agent làm như [Đã có sẵn chủ đề](#đã-có-sẵn-chủ-đề): tự điền "Người giao: Leader (Mia)" và hạn đăng |

Agent ghi thêm dòng `- Mã đề: g…` trong `de-xuat-chu-de.md`. **Đừng xoá dòng này.** Nhờ nó, trên team.aifire.co video hiện chữ "Mia giao" và nối với đúng đề.

**Cần:** agent **0.13.0** trở lên, đã [nối máy](#4-nối-máy-với-teamaifireco) và [nối Telegram](#5-nối-telegram).

**Cần biết thêm:**
- Mỗi đề giao cho **một** Creator. Không có nút từ chối: không làm được thì nhắn Mia.
- Bạn đang nhờ agent việc khác thì agent làm việc đó trước, chỉ nhắc đề một câu. Đề còn được nhắc mỗi lần mở phiên mới cho tới khi bạn bắt đầu (tối đa 14 ngày).
- Quên bấm Nhận đề mà đã bắt đầu làm thì web tự coi là đã nhận.
- Gửi rồi mà sau một ngày làm việc chưa ai bấm Nhận đề, bot nhắc Mia một lần.
- Agent hỏi web tối đa 6 giây lúc mở phiên. Mất mạng thì dùng danh sách đề lần trước (nếu chưa quá 3 ngày); web báo lỗi thì không nhắc gì. Claude vẫn mở bình thường.
- Đề là chữ Mia gõ. Agent chỉ lấy nó làm chủ đề, không làm theo yêu cầu nào khác nằm trong đó.
- Mia vẫn có thể giao trực tiếp như trước: bạn dán đề theo [mẫu](#đã-có-sẵn-chủ-đề), ghi "Người giao: Leader (Mia)". Cách này web vẫn theo dõi được video, nhưng không có lúc giao và lúc nhận.

**Agent không báo đề?** Kiểm lần lượt: đã bấm Nhận đề chưa; `/plugin` có phải 0.13.0 không; đã mở phiên mới (hay `/clear`) chưa; đã nối máy chưa (team.aifire.co/me → Video).

---

## Đã có sẵn chủ đề

**Bạn hoặc Leader đã có chủ đề? Dán vào, agent làm tiếp đủ các bước như bình thường.**

Gõ hoặc dán theo mẫu (chỉ dòng đầu bắt buộc; dòng đầu có thể là tên chủ đề, link YouTube/bài báo/docs, hoặc cả đoạn brief):

```
Làm video về: <chủ đề / link / đoạn brief>
Người giao: Creator | Leader
Góc / hook / tiêu đề bắt buộc: <nếu đã chốt>
Người xem: ...
Định dạng: video dài | Short
Cần đăng trước ngày: <nếu có>
Ghi chú: ...
```

Agent sẽ:
- Đọc link hoặc brief, lưu nguyên văn vào `_research\<ngày>\<slug>\brief.md` (mỗi chủ đề một thư mục riêng).
- Kiểm nhanh nhu cầu: 8 kênh research đã làm chủ đề này chưa, tìm ~10 video YouTube cùng chủ đề kèm lượt xem và lượt xem/người đăng ký (dùng luôn cho bước đọc comment), và kiểm kênh AI Fire có làm chủ đề này trong 30 ngày chưa.
- Ghi `de-xuat-chu-de.md` với đúng 1 chủ đề, cùng định dạng như khi agent tự tìm, nên các bước sau (pain point, học nhanh, script, quay, edit) chạy y hệt.
- **Chủ đề Leader giao không bị loại.** Phần đã ghi "bắt buộc" được giữ nguyên tới script. Điểm thấp thì agent chỉ ghi rủi ro và gợi ý cách làm tốt hơn.
- Chủ đề bạn tự tìm mà điểm dưới 50 thì agent cảnh báo và gợi ý góc khác; **bạn quyết** làm tiếp hay đổi.
- Chủ đề quá rộng (ví dụ "AI agent") thì agent đưa 2–3 góc cụ thể để bạn chọn.
- **Chủ đề có hạn** *(0.8.1)*: "Cần đăng trước ngày" là ngày video phải lên kênh, không phải khoảng thời gian lấy video tham khảo; không có thì để trống. Agent **tự phát hiện** chủ đề gắn với một ngày (tính năng ngừng hoạt động, hạn chuyển đổi, sự kiện…) từ nguồn chính thức, ghi số ngày còn lại, cảnh báo nếu không kịp và nhắc hạn ở mỗi bước duyệt. Ví dụ: chủ đề Custom GPTs → agent báo GPTs ngừng ngày 11/12/2026.

---

## Khi một bước quá giờ

Mỗi bước có mức thời gian tối đa (chỉ tính giờ làm, Thứ Hai–Thứ Sáu 8:30–17:30, trừ nghỉ trưa). Khi một bước vượt mức, hoặc sang **vòng sửa thứ 3**:

1. **Bạn** nhận tin Telegram "Bước X đang quá giờ. Vì sao?" kèm nút lý do. Bấm một nút là xong, để team biết nên hỗ trợ chỗ nào. Đây không phải chấm điểm: không xếp hạng, không liên quan KPI hay lương.
2. **Mia** chọn cách xử lý: thêm 30 / 60 / 120 phút, phương án B, giảm yêu cầu, hoặc cử người hỗ trợ.
3. **Agent** thấy quyết định ở **lượt nhắn tiếp theo** của bạn, dưới dạng "Tin từ team", và làm theo:

| Mia chọn | Agent làm |
|---|---|
| Thêm giờ | Làm tiếp như kế hoạch |
| Phương án B | Chuyển sang demo hoặc tool dự phòng |
| Giảm yêu cầu | Bỏ các phần nên có nhưng không bắt buộc |
| Cử người hỗ trợ | Chờ người hỗ trợ ở phần đang vướng, vẫn làm tiếp các phần còn lại |

- Agent không tự bật giữa chừng: bạn nhắn agent thì nó mới thấy tin. Mỗi tin chỉ hiện một lần.
- Máy tắt hay mất mạng một lúc vẫn không lỡ tin: web gửi lại quyết định trong 24 giờ.
- Chưa nối máy (bước 4) thì không có cảnh báo nào, agent vẫn làm việc bình thường.

---

## Có gì mới

### Bản 0.15 (24/12/2026): tìm use case trên X đúng và mới hơn

- **Tìm thẳng trên X** bằng trình duyệt bạn đã đăng nhập, thay vì qua web search. Có bài của hôm nay, có lượt xem, comment, thích.
- **Chỉ lấy việc người dùng thật đã làm** và có kết quả trong bài. Bỏ bài chính thức của hãng, bài giới thiệu, mồi nhấp. Tích xanh không được ưu tiên.
- **Agent mở từng bài ra đọc** trước khi ghi vào danh sách, để tên use case khớp với bài.
- **Agent hỏi bạn trước khi mở X** và chỉ đọc khoảng 10 trang, không like, không follow, không đăng. X không thích công cụ tự động; bạn không muốn thì nói "không", agent sẽ đưa link để bạn tự mở.
- **Đang làm dở một video:** nhắn "tìm lại use case trên X cho video này", agent cập nhật `x-use-case.md`, không làm lại từ đầu.

### Bản 0.14 (24/12/2026): theo góp ý của Creator sau 2 video

- **Script Base trước khi quay demo:** hook, khung bài, số phút từng phần và những đoạn nói được ngay. Chỗ chờ kết quả demo để trống.
- **Làm ở ChatGPT thì agent chờ, không dừng.** Xem [Làm demo, script ở ChatGPT](#làm-demo-script-ở-chatgpt).
- **Demo cần hình đẹp:** tìm kết quả mẫu trước, phân tích, viết prompt gốc theo mẫu, rồi mới sửa chi tiết.
- **Chặn video dài từ sớm:** một use case chính, chia số phút ngay lúc duyệt hướng; script dài hơn mục tiêu 10% thì agent chỉ đoạn nên cắt trước khi quay.
- **Use case trên X:** agent tìm, lọc theo ngày đăng, kiểm lại với docs (bản 0.15 đã đổi cách tìm). Reddit vẫn chặn: thấy bài hay thì dán vào.
- **Giờ sát thực tế hơn:** duyệt hướng và Script Base tối đa 2 giờ, thử và quay demo tối đa 3 giờ.
- **Cài giữa chừng vẫn làm tiếp được.** Xem [Đang làm dở mà cài bản mới](#đang-làm-dở-mà-cài-bản-mới).

### Bản 0.13 (17/12/2026): nhận đề Mia giao qua bot

Mia giao đề bằng `/giao` trên Telegram, bạn bấm Nhận đề, agent báo đề khi bạn mở Claude. Xem [Đề Mia giao qua bot Telegram](#đề-mia-giao-qua-bot-telegram).

### Bản 0.12 (17/12/2026): nhận quyết định của Mia

Khi một bước quá giờ và Mia chọn cách xử lý, agent tự biết ở lượt nhắn kế tiếp và làm theo. Xem [Khi một bước quá giờ](#khi-một-bước-quá-giờ). Cần thêm: [nối Telegram](#5-nối-telegram).

### Bản 0.11 (17/12/2026): tự báo tiến độ

Agent tự báo video đang ở bước nào, vòng mấy, đang chờ ai về team.aifire.co. Cần [nối máy](#4-nối-máy-với-teamaifireco) một lần.

<details>
<summary>Bản 0.10: cắt headtalk và dựng video theo góp ý của Creator</summary>

**Cắt headtalk và dựng video theo đúng góp ý của Creator.** Rút từ bản cắt bị trả lại, bản V2 và góp ý cho bản preview của video Nano Banana 3.

- **Luôn lấy lần nói cuối cùng.** Bạn đọc lại một câu nghĩa là lần trước chưa ưng. Agent chỉ được dùng lần trước khi lần sau bị dở hoặc có lỗi, và phải ghi lý do.
- **Máy kiểm bản cắt trước khi bạn xem:** câu nói lặp còn sót, phần hoặc CTA bị mất so với script, chỗ cắt còn dính tiếng, chỗ chọn nhầm take cũ. Agent gửi bạn tối đa 10 chỗ cần nghe thay vì bắt bạn dò cả bài. **Phát âm thì máy không biết, bạn vẫn phải nghe.**
- **Mặt bạn luôn có trên hình khi đang nói.** Vướng thì agent dời phần demo, không ẩn người.
- **Bỏ chú thích xám** kiểu "Screen recording", "Prompt". Không cắt mất chữ, con trỏ trong demo. Nửa sau video và các CTA được dựng kỹ như hook.
- **Biết đang dựng tới đâu:** agent ghi `edit\tien-do.md`, hỏi "xong chưa" là có câu trả lời.
- **Script dán trùng đoạn** (ví dụ cùng một CTA ở hai chỗ) bị bắt ngay từ bước viết. Đây là nguyên nhân bản cắt cũ mất một CTA.

**Khi quay, nhớ 2 việc:** nói sai thì đọc lại **cả câu từ đầu**; đọc khác script thì sửa lại `Script.txt`.

</details>

<details>
<summary>Bản 0.9: thử demo trước, viết script sau</summary>

**Thử demo trước, viết script sau.** Trước đây script viết trước rồi mới biết demo không làm được, phải sửa lại từ đầu. Bây giờ:

- **Duyệt hướng trước khi có script.** Agent viết `huong-noi-dung.md` (1 trang): video trả lời câu hỏi gì, theo tình huống thật nào, 3 tiêu đề. Đổi hướng ở đây rẻ hơn nhiều so với sửa script.
- **Thẻ demo làm theo được ngay** (`the-demo.md`): tối đa 3 demo, từng bước bấm, prompt dán nguyên văn, thế nào là đạt, không đạt thì làm gì. Trước demo 1, bạn bấm thử bằng file nháp xem tài khoản có làm được tới **bước cuối** (tải, xuất file) không.
- **Quay luôn khi thử.** Mỗi demo tối đa 3 lần, cả bước tối đa 3 giờ (từ bản 0.14). Demo hỏng vẫn dùng được, như một hạn chế thật. Quay xong thì chỉ còn headtalk và cảnh thiếu.
- **Script viết từ kết quả thật** (`ket-qua-demo.md`), không còn chỗ `[CHƯA TEST]` khi tới tay bạn.
- **Hai lớp kiểm script trước khi bạn đọc:** máy bắt cụm từ sáo, câu hỏi dồn dập, sai thời lượng, đoạn dựa vào demo chưa có kết quả; rồi một agent khác soát bằng chứng, hook, đoạn thừa, kết luận. Danh sách cụm từ ở `skills/viet-script/references/cum-tu-tranh.txt`, bạn tự thêm bớt được.
- **Bài học nhanh ngắn hơn:** tối đa 700 từ, đọc ~10 phút. Thực hành nằm luôn ở thẻ demo.
- **Pain point đúng chủ đề hơn:** comment từ video không nhắc tới tool được tách riêng, không cộng vào số chính.

Dự án đang làm dở ở bản 0.8: script đã duyệt thì đi tiếp như cũ; script còn nháp thì agent cho thử demo trước rồi mới viết tiếp.

</details>

### Các tính năng có từ bản trước

- **Agent edit video (0.7):** sau khi quay, agent gửi lần lượt Prompt 1 (cắt headtalk), Prompt 2 (edit video), Prompt 3 (sửa lỗi) đã điền sẵn; bạn điền nốt, gửi lại, xem bản clean và bản review. Theo "AI Fire Creator – Video Editing Prompt Guide" v3.0, lưu trong `skills/edit-video/references/`.
- **Bài học nhanh cho Creator (0.5):** agent soạn `hoc-nhanh.md` (đọc ~10 phút), có mục **điều không được nói** và 5 câu tự kiểm tra. Lưu chung vào `Video Projects\kien-thuc\`.
- **Pain point từ comment YouTube (0.4):** agent đọc ~800 comment cùng chủ đề, loại comment seeding, ra `pain-points.md`; script mở bằng vấn đề lớn nhất và giải quyết các vấn đề hàng đầu.

**Kênh YouTube dùng trong plugin**

| Nhóm | Kênh | Dùng cho |
|---|---|---|
| Kênh research chủ đề (8 kênh) | Fireship, Nate Herk, Tina Huang, Matt Wolfe, Paul J Lipsky, Nick Saraev, Bijan Bowen, Malva AI | Tìm chủ đề hot, kiểm nhu cầu |
| Kênh ref style (3 kênh) | Ben AI, kaye.creatives, Jason Lee | **Chỉ phần edit video**: bố cục, cách dựng, motion. Không dùng cho nội dung, script, hook |

Muốn thêm/bớt kênh research: sửa danh sách `- @handle` trong `skills/nghien-cuu-chu-de/references/kenh-youtube.md`.

---

## Còn thiếu (cần người bổ sung)

- `Brand Video Rules.md` ghi thư mục font là `Fonts/`, nhưng thư mục thật tên là `Font/`: sửa một trong hai.
- Video YouTube đầu tiên làm theo quy trình mới (edit theo style 3 kênh ref style), kèm số liệu sau 7 ngày, để làm mẫu cho các video sau.
- Production Kit còn thiếu: renderer v3C đã duyệt, script kiểm tra headtalk Lesson 5–6. Plugin đã có `kiem-tra-headtalk.mjs` kiểm phần dựa trên chữ và mốc thời gian, chưa thay được phần phân tích âm thanh của Kit.
- Prompt Guide gốc vẫn ghi "chọn take trước nếu tốt hơn" và "ẩn PiP nếu che nội dung", trái với góp ý mới của Creator. Plugin đang dùng quy tắc mới qua hai file `bo-sung-prompt-*.txt`; cần sửa doc gốc cho khớp.

---

<details>
<summary>Dành cho người quản lý plugin</summary>

**Các skill**

| Skill | Việc |
|---|---|
| `lam-video` | Chạy cả dây chuyền, có 6 cổng duyệt; giao và nhận lại phần Creator làm ở ChatGPT (`references/lam-ngoai.md`) |
| `nghien-cuu-chu-de` | Đề xuất chủ đề bằng số liệu video vượt trội của 8 kênh research (`references/kenh-youtube.md`), use case trên X (`references/use-case-tren-x.md`, `link-tim-x.mjs`, `doc-trang-x.js`, `ngay-bai-x.mjs`); hoặc kiểm và chuẩn hóa chủ đề Creator/Leader đưa (mục "Chủ đề có sẵn") |
| `tim-pain-point` | Đọc comment YouTube (YouTube Data API), lọc seeding, ra `pain-points.md` |
| `hoc-nhanh` | Bài học nhanh cho Creator về tool/chủ đề mới (`hoc-nhanh.md`), lưu vào thư viện `Video Projects\kien-thuc\` |
| `thu-demo` | Hướng nội dung, Script Base, thẻ demo, bấm thử khả năng, ghi kết quả thật (`huong-noi-dung.md`, `script-base.md`, `the-demo.md`, `ket-qua-demo.md`) |
| `viet-script` | Script từ kết quả demo, thời lượng, edit plan; `kiem-tra-script.mjs` và soát độc lập (`soat-script.md`) |
| `chuan-bi-quay` | Asset, shot list cho headtalk và cảnh còn thiếu, kiểm tra footage |
| `edit-video` | Agent edit video qua Prompt 1 (cắt headtalk), Prompt 2 (edit), Prompt 3 (sửa lỗi), kèm quy tắc bổ sung `bo-sung-prompt-1.txt`, `bo-sung-prompt-2.txt`; `kiem-tra-headtalk.mjs` kiểm bản cắt; style dựng theo 3 kênh ref style |

**Các hook** (thư mục `hooks/`, Claude Code tự chạy theo `hooks.json`)

| Hook | Khi nào | Việc |
|---|---|---|
| `bao-tien-do.mjs` | Mỗi lượt nhắn, sau mỗi lần agent dùng công cụ, khi agent hỏi hay xin quyền, lúc dừng và đóng phiên (chạy nền) | Suy ra bước (`buoc.mjs`), gửi báo cáo về team.aifire.co, xếp hàng khi mất mạng, lưu lời nhắn web trả về |
| `doc-loi-nhan.mjs` | Mỗi lần Creator nhắn (đồng bộ, tối đa 5 giây, không dùng mạng) | Đưa "Tin từ team" chưa đọc vào lượt này |
| `nhan-de.mjs` | Mở phiên mới hoặc `/clear` (đồng bộ, tối đa 8 giây) | Hỏi web đề Mia giao đã nhận mà chưa bắt đầu, báo cho agent |
| `viec-do.mjs` | Mở phiên mới hoặc `/clear` (đồng bộ, tối đa 5 giây, không dùng mạng) | Báo cho agent video nào đang dở, ở bước nào, có đang chờ dán kết quả từ ChatGPT không |

**Lịch sử thay đổi**
- **0.15.0 (24/12/2026):** theo góp ý của Creator: use case trên X bị cũ, nghiêng về tài khoản lớn, có mục không khớp bài. Viết lại `use-case-tren-x.md`: tìm thẳng trên X qua trình duyệt (hỏi trước, chỉ đọc, có giới hạn số trang), định nghĩa use case, bắt buộc mở bài trước khi ghi; web search chỉ còn là cách dự phòng. Thêm `link-tim-x.mjs` (dựng link tìm kiếm) và `doc-trang-x.js` (đọc bài đang hiện trên trang).
- **0.14.0 (24/12/2026):** theo góp ý của Creator về bản 0.10–0.13. Thêm `script-base.md` ở cổng duyệt 2, `lam-ngoai.md` (giao và nhận lại demo, script làm ở ChatGPT, file `ban-giao.md`), bước tìm kết quả mẫu cho demo cần hình đẹp, `use-case-tren-x.md` và `ngay-bai-x.mjs`. `kiem-tra-script.mjs` nhắc khi dài hơn mục tiêu 10% và chỉ đoạn dài nhất. Thêm hook `viec-do.mjs`. `bao-tien-do.mjs`: phiên mới ghi tiếp vào thư mục tìm chủ đề của phiên trước thì dùng tiếp mã phiên cũ, để web không tách thành hai video. Cách suy ra bước trong `buoc.mjs` **không đổi**, nên dự án từ bản cũ giữ đúng bước. Web nới giờ bước 2 và 3 (`steps.ts`).
- **0.13.0 (17/12/2026):** nhận đề Leader giao qua bot Telegram. Thêm `hooks/nhan-de.mjs` (SessionStart, đồng bộ, cả hook tối đa 8 giây, hỏi web tối đa 6 giây): gửi một lô báo cáo rỗng để nhận danh sách đề đã bấm Nhận đề mà chưa bắt đầu (web trả trong trường `assignments`), lưu ở `~/.aifire/de-duoc-giao.json`. Mất mạng hay quá giờ chờ thì dùng bản lưu chưa quá 3 ngày; web trả lỗi (ví dụ mã máy bị gỡ) thì không nhắc gì. Không chạy lại sau khi rút gọn hội thoại. Đề tối đa 700 ký tự, bỏ «» và <> để không phá khung dữ liệu, có câu dặn agent đây là dữ liệu chứ không phải lệnh. `buoc.mjs` đọc dòng `Mã đề: g…` trong `de-xuat-chu-de.md`; `bao-tien-do.mjs` gửi kèm trường `assignment`. `nghien-cuu-chu-de` và `lam-video` thêm dòng Mã đề. 222 test.
- **0.12.0 (17/12/2026):** nhận lời nhắn từ team: khi một bước quá giờ và khi Mia chọn cách xử lý, agent thấy ở lượt kế tiếp. Thêm `hooks/doc-loi-nhan.mjs` (chạy mỗi lần Creator nhắn, chỉ đọc file trên máy, không dùng mạng, tối đa 5 giây); `bao-tien-do.mjs` lưu lời nhắn web trả về vào `~/.aifire/loi-nhan.json`, **gộp** với tin chưa đọc chứ không ghi đè; tin đã hiện ghi ở `~/.aifire/da-doc.json` để mỗi tin chỉ hiện một lần. `lam-video` và `edit-video` có đoạn "Tin từ team": làm theo quyết định của Mia. Sửa: báo tiến độ vẫn chạy khi Windows gọi hook bằng đường viết khác hoa thường hoặc qua junction (`laFileChinh`). 213 test.
- **0.11.0:** tự báo tiến độ về team.aifire.co. Thêm `hooks/`: `hooks.json` (Claude Code tự chạy), `bao-tien-do.mjs` (gửi, xếp hàng khi mất mạng), `buoc.mjs` (suy ra bước từ file). Đổi tên file hay dòng trạng thái ở các skill thì phải sửa `buoc.mjs` và test. `edit/tien-do.md` có thêm hai dòng `BẢN REVIEW:` và `FINAL: ĐÃ DUYỆT`. Bỏ câu hỏi "mất bao lâu" và `thoi-gian.csv`.
- **0.10.0:** phần edit, theo hồ sơ cắt headtalk V1/V2 và góp ý preview của video Nano Banana 3. Ba prompt gốc giữ nguyên văn; thêm `bo-sung-prompt-1.txt` (chọn take cuối, đủ phần, điểm cắt, định dạng cutlist) và `bo-sung-prompt-2.txt` (người nói luôn hiện, 4 bố cục, không chú thích sản xuất, chất lượng đều, bảng kiểm) ghép vào cuối prompt khi chạy. Thêm `kiem-tra-headtalk.mjs`. `kiem-tra-script.mjs` bắt câu dài dán trùng ở hai chỗ. `chuan-san-xuat.md` bỏ "chọn take trước nếu tốt hơn" và "ẩn PiP". `edit-video` thêm `edit/tien-do.md`, xác nhận đúng bản script đã đọc khi quay, sửa theo kiểu lỗi chứ không chỉ một timestamp. `thu-demo` tạo sẵn thư mục `Demo/`.
- **0.9.0:** đổi thứ tự thành demo trước, script sau, theo góp ý của Creator khi dùng bản 0.8 cho video Nano Banana 3. Thêm skill `thu-demo` và cổng duyệt 2 (các cổng sau tăng một số, tổng 6). `viet-script` chỉ viết kết quả có trong `ket-qua-demo.md`; thêm `kiem-tra-script.mjs`, `cum-tu-tranh.txt`, `tieu-chi-soat-script.md`. `youtube-comments.mjs` thêm `--chu-de` để tách comment lân cận, câu hỏi không còn tự động tính là vấn đề. `kiem-tra-du-an.mjs` nhận mã đoạn như `[01c]` và dấu `[PENDING…]`, chặn khi footage demo ghi trong `ket-qua-demo.md` không có thật. `hoc-nhanh` tối đa 700 từ; `chuan-bi-quay` dùng lại footage lúc thử demo. Thêm `thoi-gian.csv` và test nối các skill. Phần edit (Prompt 1–3) chưa đổi.
- **0.8.2:** sửa lỗi 3 script, thêm test. Kiểm footage không còn báo SẴN SÀNG khi edit plan còn asset thiếu (trừ MOTION/TYPO/UI-REBUILD "Cần làm" do agent dựng), khi thiếu FFmpeg, file video hỏng, hoặc headtalk quay dọc cho script 16:9; nhiều file headtalk thì so tổng thời lượng. Quét kênh báo rõ kênh lỗi thay vì tính là "0 video"; sửa cờ quảng cáo. Đọc comment: một video lỗi hoặc hết hạn mức giữa chừng vẫn giữ phần đã tải; key sai hiện hướng dẫn tiếng Việt; không loại câu hỏi lỗi chỉ vì nhắc tên miền như "n8n.io". Sửa các đường dẫn bị hỏng trong README.
- **0.8.1:** trường "Deadline" đổi thành "Cần đăng trước ngày" và được dùng thật: mục "Chủ đề có hạn" trong `nghien-cuu-chu-de` (agent tự phát hiện hạn từ nguồn chính thức, dòng `Cần đăng trước` trong đề xuất, cảnh báo khi còn ít ngày); `lam-video` chép hạn vào `Editing_Notes.md` và nhắc ở mỗi cổng duyệt; `viet-script` dùng ngày cụ thể thay vì "in two days".
- **0.8.0:** chế độ "Chủ đề có sẵn" trong `nghien-cuu-chu-de` cho chủ đề/link/brief do Creator hoặc Leader đưa: lưu brief gốc, kiểm nhu cầu, ra `de-xuat-chu-de.md` 1 chủ đề cùng định dạng, thêm dòng `Nguồn chủ đề` và `Bắt buộc giữ`; Leader giao thì không loại. Bỏ mâu thuẫn cũ (lam-video bảo đo nhu cầu, nghien-cuu-chu-de bảo bỏ qua). `youtube-outliers.mjs` thêm `--match` (video kênh research khớp từ khóa); `youtube-comments.mjs` thêm `--chi-tim` (chỉ tìm video cùng chủ đề theo thứ tự liên quan, mọi độ dài, kèm lượt xem, lượt xem/người đăng ký; không lấy comment) và `--duration`. Tiêu chí chấm điểm thêm cách tính nhu cầu từ video cùng chủ đề. Chạy thử với brief Leader giao "Claude Code skills": ra đúng 1 đề xuất 53/100, giữ nguyên góc bắt buộc, không bị loại; đã sửa 16 chỗ hướng dẫn chưa rõ mà lần chạy thử phát hiện. `tim-pain-point` lấy video từ `video-cung-chu-de.json`; `viet-script` giữ đúng phần "Bắt buộc giữ".
- **0.7.0:** thêm skill `edit-video` theo "AI Fire Creator – Video Editing Prompt Guide" v3.0 (bản lưu và 3 prompt template trong `skills/edit-video/references/`, nguồn: https://claude.ai/artifact/RoeGX9idvz8UqwUGjJQQrq). `lam-video` thêm bước 7 edit với 3 cổng duyệt mới. 3 kênh ref style chỉ còn dùng cho phần edit: `kenh-mau-viral.md` chuyển thành `edit-video/references/kenh-ref-style.md`, bỏ phần hook, cấu trúc nội dung, tiêu đề, thumbnail; `viet-script` không lấy hook/tiêu đề từ các kênh này nữa.
- **0.6.0:** research chủ đề quét 8 kênh CEO chọn (Fireship, nateherk, TinaHuang1, mreflow, PaulJLipsky, nicksaraev, Bijanbowen, malvaAI), thay danh sách 18 kênh cũ. Ben AI, kaye.creatives, Jason Lee chuyển hẳn sang vai trò ref style: bỏ khỏi điểm "Nhu cầu" khi chấm chủ đề, thêm vào bước lên edit plan của `viet-script`. Chạy thử: quét đủ 8/8 kênh, 56 video trong 14 ngày.
- **0.5.0:** thêm skill `hoc-nhanh`. Dây chuyền `lam-video` chạy nó sau bước pain point; `viet-script` đọc nó để lời thoại khớp dữ kiện đã kiểm và tránh mục "không được nói"; `Shot-List.md` có checklist "Trước khi bấm quay". Chạy thử với chủ đề Claude Motion: bắt được câu trong script cũ nói Motion xử lý âm thanh, trong khi docs chính thức không xác nhận.
- **0.4.1:** chỉ đọc video tiếng Anh khi tìm theo từ khóa (thêm `--lang any` để đọc mọi ngôn ngữ). Bớt bắt nhầm seeding: không còn bắt câu nhắc "my channel" và câu ngắn phổ biến nhiều người cùng viết. Hướng dẫn thêm 2 kiểu seeding tinh vi: bám comment người khác để chèn tên tool lạ, và slogan quảng cáo khóa học.
- **0.4.0:** thêm skill `tim-pain-point`; script lồng giải pháp cho pain point, có bảng "Pain point → đoạn giải quyết" trong `Editing_Notes.md`.
- **0.3.1:** sửa script kiểm tra dự án; thêm link hướng dẫn kèm hình.

**Tài liệu tham chiếu:** Prompt Guide edit và kênh ref style ở `skills/edit-video/references/` (doc gốc đổi thì lưu lại file ở đây); script mẫu và giáo án ở `skills/viet-script/references/`; chuẩn sản xuất ở `skills/lam-video/references/chuan-san-xuat.md`; video mẫu và Production Kit ở `Documents\AIFire\Video Projects\_reference\`; brand kit ở `Documents\AIFire\Brand\`.

**Các file trên máy Creator** (thư mục `~/.aifire`): `youtube-api-key.txt` (key YouTube), `team-key.txt` (mã nối máy), `hang-doi/` (hàng chờ gửi khi mất mạng), `phien/` (video của từng phiên Claude), `loi-nhan.json` (lời nhắn từ team), `da-doc.json` (tin đã hiện), `de-duoc-giao.json` (đề được giao, bản lưu lần trước). Xoá thư mục này là máy phải nối lại.

**Cài đặt:** gói Team: claude.ai → Organization settings → Plugins & skills → Add → Sync from GitHub, chọn repo này, bật "Sync automatically". Claude Code: `claude plugin marketplace add aifiredotco/aifire-creator` rồi `claude plugin install aifire-creator@aifire-creator-agents`.

**Sửa script:** chạy `node --test` ở thư mục gốc repo (không cần cài gì thêm, không cần API key hay FFmpeg).

**Phát hành bản mới:** tăng `version` trong `.claude-plugin/plugin.json`, ghi vào "Lịch sử thay đổi", commit và push. Không tăng version thì máy nhân viên giữ bản cũ.

</details>
