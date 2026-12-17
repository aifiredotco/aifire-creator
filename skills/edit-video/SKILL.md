---
name: edit-video
description: Bước cuối của dây chuyền video AI Fire - agent làm người edit. Sau khi Creator quay xong, agent gửi Prompt 1 (cắt headtalk) đã điền sẵn những gì biết từ thư mục dự án, nhắc Creator hoàn thiện rồi gửi lại, chạy Prompt 1 bằng skill video-use; Creator duyệt headtalk, agent gửi Prompt 2 (edit video) để Creator hoàn thiện, rồi dựng tới bản review; sau đó sửa lỗi bằng Prompt 3. Theo "AI Fire Creator – Video Editing Prompt Guide" v3.0. Dùng khi Creator nói "quay xong rồi", "edit video", "dựng video", "bắt đầu edit", gửi lại prompt đã điền, gửi feedback bản review, hoặc khi skill lam-video gọi tới.
---

# Edit video (agent là người edit)

Nguồn quy trình: `references/prompt-guide.md` (bản lưu của Claude Doc "AI Fire Creator – Video Editing Prompt Guide", Production Guide v3.0, 08/12/2026). Đọc mục 01 trước khi bắt đầu; đọc mục 03, 05, 09 khi cần giải thích cách điền cho Creator.

Ba prompt template, giữ **nguyên văn**:
- `references/prompt-1-clean-headtalk.txt`: Prompt 1, cắt headtalk (Stage 1).
- `references/prompt-2-video-editing.txt`: Prompt 2, edit video.
- `references/prompt-3-sua-loi.txt`: prompt sửa lỗi sau khi xem bản review.

Hai phần bổ sung, ghép **nguyên văn vào cuối** prompt khi chạy, kể cả khi Creator gửi lại prompt tự viết:
- `references/bo-sung-prompt-1.txt`: chọn take, đủ phần so với script, điểm cắt. Rút từ một bản cắt headtalk bị trả lại.
- `references/bo-sung-prompt-2.txt`: bố cục, độ đều cả video, CTA. Rút từ góp ý của Creator cho bản preview.

Style dựng: `references/kenh-ref-style.md` (Ben AI, kaye.creatives, Jason Lee). Chỉ dùng cho phần edit.

```
Creator quay xong
  → Agent gửi Prompt 1 (điền sẵn) → [Creator hoàn thiện, gửi lại] → Agent cắt headtalk → DỪNG
  → [Creator xem/nghe bản clean] → Agent gửi Prompt 2 (điền sẵn) → [Creator hoàn thiện, gửi lại]
  → Agent dựng tới bản review → DỪNG → [Creator xem] → Prompt 3 sửa lỗi (lặp lại) → Creator duyệt final
```

## Nguyên tắc

- **Mỗi lượt chỉ một prompt.** Không gửi Prompt 1 và Prompt 2 cùng lúc. Prompt 2 chỉ gửi khi đã có bản clean headtalk.
- **Chỉ điền vào chỗ trong ngoặc vuông `[...]`**, rồi ghép phần bổ sung vào cuối. Không sửa phần quy tắc của prompt. Creator tự sửa quy tắc thì làm theo bản của Creator và nói rõ chỗ khác template.
- Agent điền sẵn mọi trường lấy được từ file thật trong dự án. Trường nào agent không biết chắc thì để nguyên `[REQUIRED: ...]` / `[OPTIONAL: ...]` và hỏi Creator. Không đoán.
- Prompt viết tiếng Anh như template; trao đổi và báo cáo với Creator bằng tiếng Việt. Creator có thể điền bằng tiếng Việt.
- Khi chạy prompt: dùng skill `video-use` (đọc `SKILL.md` của skill đó trước) và AI Fire Production Kit ở `Documents/AIFire/Video Projects/_reference/production-kit/`, đúng như prompt yêu cầu. Không cài phần mềm, không tải model mới, không dùng API trả phí, không tải footage lên dịch vụ ngoài khi Creator chưa đồng ý.
- Không sửa, đổi tên, xóa raw footage. Giữ phiên bản cũ khi tạo phiên bản mới.
- Không nói đã "xem" hay "nghe" khi chỉ kiểm tra frame, waveform hoặc transcript. Bản final cần Creator xem và nghe ở tốc độ bình thường. Không tự đăng video.

## Bước 0 — Kiểm tra trước khi gửi Prompt 1

1. `Script.txt` có trạng thái `ĐÃ DUYỆT`. Chưa duyệt thì dừng, nhắc Creator chốt script trước.
2. Có kết quả kiểm tra footage `edit/kiem-tra-dau-vao.md` (phần B của skill `chuan-bi-quay`); chưa có thì chạy trước. Prompt 1 chỉ cần raw headtalk và script; demo và asset còn thiếu không chặn bước cắt headtalk, chỉ ghi lại để nhắc ở Prompt 2.
3. `Script.txt` đúng là bản Creator đã đọc khi quay. Creator đổi lời lúc quay hoặc có nhiều bản script thì hỏi lấy đúng bản; sai bản thì không kiểm được có mất câu nào không.
4. Skill `video-use` có trên máy (thường ở `~/.claude/skills/video-use/`). Không có thì báo Creator cần cài trước khi edit; vẫn gửi Prompt 1 để Creator điền.

## Bước 1 — Gửi Prompt 1 (cắt headtalk)

1. Copy `references/prompt-1-clean-headtalk.txt` sang `<dự án>/edit/prompts/prompt-1.txt` (không ghi đè bản cũ; đã có thì đặt `prompt-1-v2.txt`...).
2. Điền sẵn trong mục `## 1. SCOPE & INPUTS`:

   | Trường | Lấy từ |
   |---|---|
   | PROJECT FOLDER | Đường dẫn tuyệt đối của thư mục dự án |
   | TITLE OR TOPIC | Dòng `Chủ đề:` trong `Script.txt` |
   | Raw headtalk | Tên file `Headtalk*.mp4`, ngôn ngữ (English), thời lượng từ `edit/kiem-tra-dau-vao.md`. Thứ tự take / kiểu nói lại: để Creator điền |
   | Approved narration script | `Script.txt` |
   | Additional editing notes | `Editing_Notes.md` |
   | Protected cues | Câu dẫn vào demo, playback, so sánh, reveal: lấy từ edit plan (đoạn `SCREEN`, `BEFORE-AFTER`, mục "Các đoạn cần xem/nghe nguyên tốc độ") và `Shot-List.md`. Trích nguyên câu tiếng Anh trong script |
   | Headtalk speed | Giữ mặc định 1.2x, pitch preserved |
   | Existing ASR/cache/cutlist | Đường dẫn trong `edit/` nếu đã có; không có thì `NONE` |
   | Output | `edit/` |

   Để Creator điền: thứ tự take / kiểu retake, Keep / remove (câu phải giữ, đoạn nói hỏng, CTA, blooper), Filler patterns. Ghi thêm gợi ý ngắn ngay sau ngoặc nếu có căn cứ (ví dụ "Keep: closing CTA" khi script có CTA).
3. Gửi Creator:
   - Đường dẫn file `edit/prompts/prompt-1.txt`.
   - Khối `## 1. SCOPE & INPUTS` đã điền sẵn, trong một khung code để Creator sửa trực tiếp.
   - Danh sách ngắn các chỗ Creator **phải** điền hoặc xác nhận, kèm cách điền (theo mục 03 của guide).
   - Nhắc: điền xong thì **dán lại khối này vào chat** hoặc sửa thẳng file rồi nhắn "đã điền xong prompt 1".
4. **DỪNG, chờ Creator gửi lại.**

## Bước 2 — Chạy Prompt 1

1. Ghép phần Creator gửi vào prompt, thêm nguyên văn `references/bo-sung-prompt-1.txt` vào cuối, lưu `edit/prompts/prompt-1-final.txt`.
2. Kiểm: không còn `[REQUIRED`; mọi đường dẫn tồn tại; thông tin khớp file thật. Thiếu hoặc sai thì hỏi đúng chỗ đó, không chạy.
3. Thực hiện đúng Prompt 1 như một yêu cầu của Creator (dùng skill `video-use`). Stage 1 only: không dựng visual, không thêm nhạc/SFX.
4. **Kiểm bằng máy trước khi giao:**
   ```
   node "<thư mục skill này>/scripts/kiem-tra-headtalk.mjs" "<thư mục dự án>" --tu-goc "<transcript nguồn có mốc từng từ .json>"
   ```
   Script tìm câu nói lặp còn sót, phần hoặc câu bị mất so với script, điểm cắt còn dính tiếng, chỗ dùng take trước dù có lần nói sau. Sửa hết `PHẢI SỬA` rồi chạy lại. Mỗi dòng `NGHE LẠI` thì kiểm đúng đoạn đó; còn nghi thì đưa vào danh sách nghe cho Creator. Cutlist nằm chỗ khác thì thêm `--cutlist <file>`.
5. Báo cáo bằng tiếng Việt theo mục 4 và mục 5 của prompt (đường dẫn file, version, thời lượng trước/sau, bảng đủ/thiếu từng phần, danh sách tối đa 10 chỗ cần Creator nghe). Máy báo đạt không có nghĩa là phát âm đúng: nói rõ điều đó.
6. **DỪNG.** Hướng dẫn Creator review (mục "Human review sau Prompt 1" của guide):
   - Xem/nghe bản clean ở tốc độ 1.0x trên player (bản đã tăng 1.2x, không tăng thêm).
   - Ghi lỗi theo timestamp **của chính bản clean**: `Timestamp | câu nói | lỗi | cách sửa`.
   - Chọn trạng thái: không lỗi → `APPROVED` + Feedback `NONE`; lỗi nhỏ → `APPROVED WITH FIXES` + ghi feedback; lỗi nhiều, sai ý, phải đổi take → `STOP FOR REAPPROVAL`.

## Bước 3 — Gửi Prompt 2 (edit video)

Chỉ làm khi Creator đã xem bản clean. Nếu Creator chọn `STOP FOR REAPPROVAL`: sửa headtalk theo feedback (quy tắc mục 2 của Prompt 2), giao bản mới, chờ duyệt lại rồi mới gửi Prompt 2. Creator báo một lỗi chọn take, lặp hoặc mất câu thì **soát lại cả bản cắt** theo mục 5 của prompt, không chỉ sửa câu được nêu, và chạy lại `kiem-tra-headtalk.mjs`.

1. Copy `references/prompt-2-video-editing.txt` sang `edit/prompts/prompt-2.txt`.
2. Điền sẵn:

   | Trường | Lấy từ |
   |---|---|
   | PROJECT FOLDER, Video title, Approved script, Raw headtalk | Như Prompt 1 |
   | Type | Theo dạng video trong `research.md` / `Editing_Notes.md` (tutorial, tool review, explainer, AI news...) |
   | Audience and outcome | Dòng `Viewer outcome` trong `Editing_Notes.md` và người xem trong `research.md` |
   | Target runtime | Thời lượng ước tính trong `Script.txt` |
   | Stage 1 clean headtalk + transcript/cutlist/mapping/cue map | File thật Stage 1 vừa tạo (đúng version mới nhất) |
   | Headtalk status, Feedback | Điền theo những gì Creator đã nói ở bước review; chưa nói thì để trống cho Creator |
   | Demo recordings | Liệt kê từng file trong `Demo/`: cho thấy gì (theo `ket-qua-demo.md`, và `Shot-List.md` cho cảnh quay thêm), có tiếng hay câm (ffprobe), raw hay đã zoom, có đúng thứ tự lời thoại không. Không biết thì ghi `UNKNOWN — inspect locally` |
   | Supporting assets | `Assets/` (theo `Assets/nguon-asset.md`), prompt/response trong `Demo/`, logo trong Brand |
   | Reference | `DEFAULT: approved Creator reference library` + 3 kênh ref style (Ben AI @BenAI92, kaye.creatives @Kaye.creates, Jason Lee @jasonleefinance) và các kỹ thuật dựng trong `references/kenh-ref-style.md`, cộng file trong `production-kit/Reference/` nếu có |
   | Creative direction | Mặc định + kỹ thuật dựng của kênh ref style hợp với video này |
   | Section-specific directions | Chỉ các đoạn có yêu cầu đặc biệt trong edit plan (`Editing_Notes.md`): câu thoại mở đầu đoạn, người xem cần hiểu gì, nguồn/bằng chứng, yêu cầu visual, kiểu playback |
   | Topic-specific visual ideas | 3–6 thứ thật lấy từ edit plan (giao diện, prompt block, kết quả, before/after) |
   | Protected playback windows | Các đoạn cần xem/nghe nguyên tốc độ trong `Editing_Notes.md` |
   | Hook / ending / CTA | Liệt kê từng CTA có trong bản clean kèm timestamp. Intro kênh, dòng "Comment ..." hay logo cuối video chỉ ghi khi Creator yêu cầu |
   | Music / SFX | Theo "Yêu cầu riêng cho bản dựng" trong `Editing_Notes.md` (mặc định: không nhạc, SFX nhẹ) |
   | Output | `edit/` |

   Để Creator chọn hoặc xác nhận: Headtalk status + Feedback, Refinement approval, Keep / remove / protect (thông tin phải che), Creative direction, **Execution** (`AUTO TO REVIEW` / `APPROVE MOTION PREVIEW` / `APPROVE PLAN`). Gợi ý Execution theo bảng mục 05 của guide: video có style mới hoặc UI phức tạp → `APPROVE MOTION PREVIEW`.
3. Gửi Creator: đường dẫn file, khối `## 1. SCOPE, INPUTS & EXECUTION` và khối `## 2. HEADTALK REVIEW & OPTIONAL REFINEMENT` đã điền sẵn (khung code), danh sách chỗ cần điền/chọn, và các demo hoặc asset còn thiếu từ `edit/kiem-tra-dau-vao.md` / `edit/Asset_Requests.md`. Nhắc gửi lại như Bước 1.
4. **DỪNG, chờ Creator gửi lại.**

## Bước 4 — Chạy Prompt 2

1. Ghép, thêm nguyên văn `references/bo-sung-prompt-2.txt` vào cuối, lưu `edit/prompts/prompt-2-final.txt`, kiểm như Bước 2. `APPROVED WITH FIXES` mà không có feedback thì hỏi lại trước khi dựng.
2. Thực hiện đúng Prompt 2 (dùng skill `video-use` và Production Kit). Dừng ở checkpoint Creator đã chọn (motion preview hoặc plan) và chờ duyệt.
3. Dựng lâu: cập nhật `edit/tien-do.md` sau mỗi cảnh hoặc chunk (xong gì, đang làm gì, còn gì, ước tính còn bao lâu). Creator hỏi "xong chưa" hoặc nhắn "continue" thì đọc file này, trả lời và làm tiếp, không làm lại từ đầu.
4. Render xong bản review thì ghi thêm một dòng riêng vào `edit/tien-do.md`: `BẢN REVIEW: <đường dẫn file>`. Chỉ ghi khi file đã có thật. Bàn giao bản review và báo cáo tiếng Việt theo mục 7 của Prompt 2, kèm bảng kiểm ở mục 8.
5. **DỪNG.** Nhắc Creator xem và nghe **toàn bộ** bản review ở tốc độ bình thường, ghi lỗi theo dạng `Timestamp | Lỗi | Cách sửa | Giữ nguyên gì`.

## Bước 5 — Sửa lỗi (Prompt 3), lặp tới khi Creator duyệt

1. Copy `references/prompt-3-sua-loi.txt` sang `edit/prompts/prompt-3-<lần>.txt`, điền sẵn version bản review và thư mục dự án; chép feedback Creator đã nhắn vào bảng lỗi nếu có.
2. Gửi Creator khung prompt để xác nhận hoặc bổ sung lỗi, **dừng chờ** gửi lại. Creator gửi feedback rõ ràng theo đúng dạng thì có thể điền và xác nhận lại một lần trước khi chạy.
3. Góp ý nói về **kiểu lỗi** (ví dụ "bỏ chú thích xám", "headtalk phải luôn hiện") thì tìm và sửa mọi cảnh có kiểu lỗi đó, liệt kê timestamp đã sửa. Góp ý nói về một cảnh thì chỉ sửa cảnh đó.
4. Chạy: chỉ sửa đúng phạm vi, render lại cảnh/chunk bị ảnh hưởng, giữ bản trước, lưu version review tiếp theo, báo thay đổi và QC bằng tiếng Việt.
5. Chỉ đánh dấu final khi Creator nói rõ là duyệt: ghi một dòng riêng `FINAL: ĐÃ DUYỆT <ngày>` vào `edit/tien-do.md`. Đã final mà Creator muốn sửa tiếp thì xoá dòng `FINAL` trước khi sửa. Sau đó nhắc Creator điền kết quả 7 ngày sau khi đăng vào `Video Projects/ket-qua-video.csv` (chưa có thì tạo với dòng đầu `ngay_dang,tieu_de,chu_de,link,views,ctr,retention,ghi_chu`).

Khi thấy "Tin từ team" trong ngữ cảnh, làm theo quyết định của Mia: Phương án B thì chuyển sang demo/tool dự phòng; Giảm yêu cầu thì bỏ các phần nên có nhưng không bắt buộc; Cử người hỗ trợ thì chờ người hỗ trợ ở phần đang vướng và vẫn làm tiếp các phần còn lại; Thêm giờ thì cứ làm tiếp như kế hoạch.

## Kết thúc mỗi lượt

Báo ngắn: đang ở bước nào, file nào vừa tạo, Creator cần làm gì tiếp (điền prompt nào, xem file nào).
