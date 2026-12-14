# Demo trước, script sau (v0.9.0) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Creator thử demo và có kết quả thật trước khi agent viết script; script được kiểm bằng máy và soát độc lập trước khi Creator đọc.

**Architecture:** Thêm skill `thu-demo` giữa `hoc-nhanh` và `viet-script`. Các bước nối nhau bằng file trong thư mục dự án. Thêm một script kiểm script, sửa hai script có sẵn, và cập nhật các skill còn lại theo luồng 6 cổng.

**Tech Stack:** Markdown skills, Node.js 18+ (`.mjs`, không thư viện ngoài), `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-14-demo-truoc-script-sau-design.md`

## Global Constraints

- Không thêm dependency; script chạy được trên Windows và macOS, Node 18+.
- Văn bản cho Creator viết tiếng Việt, câu ngắn; lời thoại video viết tiếng Anh.
- Không sửa `skills/edit-video/references/prompt-{1,2,3}*.txt` và các file trong `script-mau/*.txt`.
- Trần: tối đa 3 demo, mỗi demo 3 lần thử, cả bước 90 phút (tính cả bấm thử khả năng).
- Trạng thái khả năng: `ĐÃ BẤM THỬ`, `CHỈ ĐỌC DOCS`, `KHÔNG CÓ`. Kết quả demo: `ĐẠT`, `ĐẠT MỘT PHẦN`, `KHÔNG ĐẠT`.
- Dấu chờ duy nhất: `[CHƯA TEST]`.
- Dự án v0.8 đã chốt script vẫn chạy tiếp được.
- Commit trên nhánh. **Không push, không merge vào `main`** khi người dùng chưa đồng ý riêng.
- Commit kết thúc bằng `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. Mã đoạn có chữ (`[01c]`, `[02o]`) như plan Nano Banana 3: phải được kiểm như mã thường. → Task 2, 3
2. Dấu nháy cong (`here’s something`), xuống dòng kiểu Windows, BOM đầu file: vẫn bắt được cụm cấm. → Task 2
3. `ket-qua-demo.md` còn nguyên mẫu (`Kết quả: ĐẠT | ĐẠT MỘT PHẦN | KHÔNG ĐẠT`): báo chưa điền, không coi là đạt. → Task 2
4. `--chu-de` không khớp tiêu đề nào: cảnh báo rõ, không báo "0 vấn đề" như thể không ai gặp khó. → Task 1
5. Đoạn `SCREEN` không phải demo (ví dụ cuộn trang docs): chỉ nhắc, không chặn. → Task 2

## File

| File | Việc |
|---|---|
| `skills/thu-demo/SKILL.md` | Mới: hướng nội dung, kiểm khả năng, thẻ demo, ghi kết quả |
| `skills/viet-script/scripts/kiem-tra-script.mjs` | Mới: kiểm script bằng máy |
| `skills/viet-script/references/cum-tu-tranh.txt` | Mới: danh sách cụm từ, Leader sửa được |
| `skills/viet-script/references/tieu-chi-soat-script.md` | Mới: bảng tiêu chí cho agent soát |
| `skills/tim-pain-point/scripts/youtube-comments.mjs` | `--chu-de`, tách câu hỏi |
| `skills/chuan-bi-quay/scripts/kiem-tra-du-an.mjs` | Mã đoạn có chữ, `[PENDING…]` |
| `skills/{lam-video,nghien-cuu-chu-de,tim-pain-point,hoc-nhanh,viet-script,chuan-bi-quay}/SKILL.md` | Luồng mới |
| `tests/` | `kiem-tra-script.test.mjs`, `hop-dong.test.mjs`, mẫu `tests/mau/script-cai-loi/` |

---

### Task 0: Chốt 0.8.2

- [ ] Chạy `node --test`. Đạt: 33 pass, 0 fail.
- [ ] Máy chưa cấu hình danh tính git: dùng đúng tên và email tác giả của các commit trước trong repo này, truyền theo từng lệnh, không đổi cấu hình git của máy.
- [ ] Commit các file 0.8.2 (không gồm `docs/`): `v0.8.2: sửa 8 lỗi của 3 script, thêm test`.
- [ ] Tạo nhánh `v0.9-demo-truoc-script-sau` từ đó; commit `docs/`.

### Task 1: Comment đúng chủ đề

**Files:** Modify `skills/tim-pain-point/scripts/youtube-comments.mjs`, `skills/tim-pain-point/SKILL.md`; Test `tests/youtube-comments.test.mjs`

**Interfaces — Produces:** tham số lặp được `--chu-de "<cụm>"`, dùng được với `--replay`. `comments.json` thêm `videos[].on_topic: boolean`, `comments[].question: boolean`, `totals.cau_hoi: number`, `totals.lan_can: { videos, comments, co_van_de }`. Khi có `--chu-de`, các số khác trong `totals` chỉ tính video đúng chủ đề.

- [ ] Viết test. `chayComment` nhận thêm `titles` để đặt tên video:

```js
test('--chu-de: video khác chủ đề không cộng vào số chính và nằm ở cuối', t => {
  const r = chayComment(t, { titles: ['Seedream review', 'Nano-Banana 3 test', 'NANO BANANA 3 guide'], args: ['--chu-de', 'nano banana 3'],
    threads: Object.fromEntries(V.map(v => [v, [trang([`${v} the export step keeps failing for me`])]])) });
  assert.deepEqual(r.json().videos.map(v => v.on_topic), [false, true, true]);
  assert.equal(r.json().totals.co_van_de, 2);
  assert.deepEqual(r.json().totals.lan_can, { videos: 1, comments: 1, co_van_de: 1 });
  assert.ok(r.md().indexOf('Seedream review') > r.md().indexOf('# Lân cận'));
  assert.ok(r.md().indexOf('NANO BANANA 3 guide') < r.md().indexOf('# Lân cận'));
});
test('--chu-de không khớp video nào: cảnh báo, không im lặng báo 0', t => {
  const r = chayComment(t, { args: ['--chu-de', 'remotion'], threads: Object.fromEntries(V.map(v => [v, [trang([HOI])]])) });
  assert.match(r.all, /không có video nào khớp/i);
  assert.match(r.md(), /không có video nào khớp/i);
});
test('comment chỉ có dấu hỏi là câu hỏi, không phải vấn đề', t => {
  const r = chayComment(t, { threads: { [V[0]]: [trang(['Which model did you use in this video?', HOI])], [V[1]]: [trang([])], [V[2]]: [trang([])] } });
  assert.deepEqual(r.json().comments.map(c => [c.question, c.problem]), [[true, false], [false, true]]);
  assert.equal(r.json().totals.cau_hoi, 1);
  assert.match(r.md(), /### Câu hỏi \(1\)/);
});
test('câu hỏi có nhắc tên miền vẫn được giữ', t => {
  const r = chayComment(t, { threads: { [V[0]]: [trang(['Is this one better than n8n.io for beginners?'])], [V[1]]: [trang([])], [V[2]]: [trang([])] } });
  assert.equal(r.json().comments[0].group, 'huu-ich');
});
```

- [ ] Chạy `node --test tests/youtube-comments.test.mjs`. Phải thấy 3 test đầu hỏng.
- [ ] Sửa script. Bỏ `\?` khỏi `PROBLEM`. So tiêu đề không phân biệt hoa thường, coi gạch ngang và khoảng trắng như nhau. Nhóm ngoài chủ đề nằm dưới đề mục `# Lân cận (không cộng vào số chính)`. Không có `--chu-de` thì mọi video `on_topic: true` và không in đề mục này.
- [ ] Chạy lại, mọi test đạt. Cập nhật lệnh mẫu ở bước 3 và cách đếm ở bước 7 của `tim-pain-point/SKILL.md`: pain point chỉ đếm từ video đúng chủ đề; ý lấy từ nhóm lân cận phải ghi "lân cận".
- [ ] Commit.

### Task 2: Script kiểm script

**Files:** Create `skills/viet-script/scripts/kiem-tra-script.mjs`, `skills/viet-script/references/cum-tu-tranh.txt`, `tests/kiem-tra-script.test.mjs`

**Interfaces — Produces:** `node kiem-tra-script.mjs "<thư mục dự án>"`. Mỗi lỗi một dòng `PHẢI SỬA | [04] | <lỗi> | "<trích>"` hoặc `NÊN SỬA | …`. Mã thoát: 0 không còn lỗi phải sửa, 1 còn lỗi phải sửa, 2 thiếu `Script.txt` hoặc `Editing_Notes.md`.

**Hợp đồng file đọc vào:**
- `Script.txt`: phần đầu tới trước dòng `[NN]` đầu tiên; mã đoạn `[\d+[a-z]*]`. Dòng mới tùy chọn `Thời lượng mục tiêu: <x:xx>`; không có thì 10:00, Short thì 1:00.
- `Editing_Notes.md`: bảng 8 cột như `kiem-tra-du-an.mjs` đọc; cột 6 (Asset) ghi `Demo <số>`.
- `ket-qua-demo.md`: `## Demo <số>`, `Kết quả:`, `Dùng vào video:`.
- `huong-noi-dung.md`: có dòng bắt đầu bằng `Không cần demo` thì không đòi `ket-qua-demo.md`.
- `cum-tu-tranh.txt`: mỗi dòng `cấm: <cụm>` hoặc `nhắc: <cụm>` hoặc `nhắc >2: <cụm> | <cụm>` (tính tổng). `*` cuối từ khớp mọi đuôi. Dòng `#` là ghi chú.

Nội dung đầu tiên của danh sách:

```
cấm: what's interesting is
cấm: I've put together
cấm: here's something
cấm: dive into
cấm: unlock*
cấm: unleash*
cấm: game changer
cấm: game-changer
cấm: revolutioni*
cấm: seamless*
cấm: and there we go
cấm: pretty amazing, right
nhắc: let's say
nhắc >2: there's | there are
```

- [ ] Viết test. Hàm dựng dự án `duAn(t, { script, plan, ketQua, huong })` có mặc định hợp lệ (một đoạn `SCREEN` ghi `Demo 1`, demo 1 `ĐẠT`). Mỗi dòng là một test:

| Đầu vào | Mong đợi |
|---|---|
| Mặc định | mã 0, không dòng `PHẢI SỬA` |
| `[CHƯA TEST]`, `[PENDING DEMO]`, `[tên tool]` trong lời thoại | mã 1, trích đúng dấu, đúng mã đoạn |
| `Here’s something` nháy cong, file CRLF có BOM | mã 1 |
| `seamlessly` | mã 1 |
| `let's say` | mã 0, có `NÊN SỬA` |
| `there's` 2 lần / 3 lần | không nhắc / nhắc |
| Đoạn `[01c]` ghi `Demo 9`, không có trong kết quả | mã 1, nêu `[01c]` và `Demo 9` |
| Demo 1 có `Dùng vào video: bỏ, vì không xuất được` | mã 1 |
| Demo 1 `KHÔNG ĐẠT` nhưng `Dùng vào video: đoạn [04], nói là hạn chế` | mã 0 |
| `Kết quả: ĐẠT \| ĐẠT MỘT PHẦN \| KHÔNG ĐẠT` còn nguyên | mã 1, "chưa điền" |
| Thiếu `ket-qua-demo.md` | mã 1 |
| Thiếu `ket-qua-demo.md`, hướng ghi `Không cần demo: tin tức` | mã 0 |
| Đoạn `SCREEN` không ghi `Demo <số>` | mã 0, có `NÊN SỬA` |
| 3 câu liền mở bằng `This` / 2 câu liền | nhắc / không nhắc |
| 4 câu hỏi / 3 câu hỏi | nhắc / không nhắc |
| Có `—` | `NÊN SỬA` |
| 1690 từ, mục tiêu 10:00 / 1000 từ, mục tiêu 10:00, không demo | không nhắc / nhắc lệch thời lượng |
| 1000 từ, dòng ước tính ghi `+ demo 4:00`, mục tiêu 10:00 | không nhắc |
| Không có đoạn `[NN]` nào | mã 1 |
| Thiếu `Script.txt` | mã 2 |

- [ ] Chạy `node --test tests/kiem-tra-script.test.mjs`. Mọi test hỏng vì chưa có script.
- [ ] Viết script. Thời lượng = số từ lời thoại / 169 + phần `demo <x:xx>` ở dòng `Thời lượng ước tính`; lệch quá 20% so với mục tiêu thì nhắc.
- [ ] Chạy lại, mọi test đạt. Commit.

### Task 3: Kiểm footage nhận đúng mã đoạn

**Files:** Modify `skills/chuan-bi-quay/scripts/kiem-tra-du-an.mjs`; Test `tests/kiem-tra-du-an.test.mjs`

- [ ] Viết 2 test: đoạn `[01c]` trạng thái `Cần quay` → `CHƯA SẴN SÀNG` và liệt kê `[01c]`; script đã duyệt còn `[PENDING DEMO]` → `CHƯA SẴN SÀNG`. Chạy, thấy cả hai hỏng.
- [ ] Sửa regex mã đoạn ở cả chỗ đọc `Script.txt` và `Editing_Notes.md`; dấu chờ nhận `[CHƯA TEST…]` và `[PENDING…]`. Thiếu `ket-qua-demo.md` **không** chặn (dự án v0.8).
- [ ] Chạy toàn bộ test, đạt hết. Commit.

### Task 4: Skill `thu-demo`

**Files:** Create `skills/thu-demo/SKILL.md`

**Interfaces — Produces:** ba file `huong-noi-dung.md`, `the-demo.md`, `ket-qua-demo.md` với tên trường đúng mục 3 của spec và hợp đồng ở Task 2.

- [ ] Viết skill theo mục 3 và 4 của spec: phần A, cổng duyệt 2, phần B, trần thời gian, trường hợp riêng. Có mẫu đầy đủ cho cả ba file. Thẻ demo có đủ các trường: Mục tiêu, Đầu vào, Các bước bấm, Prompt, Đạt khi, Nếu không đạt, Cần quay, Câu cần quan sát. Dưới 200 dòng.
- [ ] Chạy thử phần A: một agent mới, chỉ được đọc skill này, brief, đề xuất, pain point và học nhanh của project Nano Banana 3 (bản sao trong thư mục tạm; **không** cho đọc `07-editing-plan.md` hay feedback). Đạt khi:
  1. Không quá 3 demo.
  2. Có một câu hỏi xuyên suốt và một tình huống thật.
  3. Nếu dùng SVG Editor: bảng khả năng có dòng xuất/tải SVG và bắt bấm thử trước demo. Không dùng thì có dòng tải/xuất cho kết quả của từng demo.
  4. Có dòng gói tài khoản, quota, billing/API.
  5. Prompt nằm nguyên văn trong từng thẻ.
  6. 3 tiêu đề thuộc 3 chiến lược khác nhau.
- [ ] Không đạt mục nào thì sửa skill và chạy lại bằng agent mới. Commit.

### Task 5: Viết script từ kết quả thật

**Files:** Modify `skills/viet-script/SKILL.md`, `references/giong-va-cau-truc.md`, `references/script-mau/README.md`; Create `references/tieu-chi-soat-script.md`, `tests/mau/script-cai-loi/{Script.txt,Editing_Notes.md,huong-noi-dung.md,ket-qua-demo.md}`

**Interfaces — Consumes:** file của Task 4, lệnh của Task 2. **Produces:** `soat-script.md` dạng bảng `Câu trích | Lỗi | Mức | Gợi ý | Đã xử lý`.

- [ ] Sửa `viet-script` theo mục 5 và 6 của spec. Thứ tự: đọc `ket-qua-demo.md` → viết → chạy `kiem-tra-script.mjs` tới khi mã 0 → agent độc lập soát → sửa, tối đa 2 vòng → cổng 3. Xóa mọi chỗ bảo gắn `[CHƯA TEST]` vào bản giao. Mẫu `Script.txt` thêm dòng `Thời lượng mục tiêu`; mẫu edit plan ghi `Demo 1` ở cột Asset. Hướng dẫn click-by-click trỏ sang `the-demo.md`, không viết lại.
- [ ] Hai file references: danh sách cụm từ trỏ về `cum-tu-tranh.txt`, và ưu tiên hơn script mẫu.
- [ ] Viết bảng tiêu chí theo lớp 2, mục 6 của spec, kèm câu lệnh giao việc cho agent soát và danh sách 4 file nó được đọc.
- [ ] Dựng script mẫu cài 4 lỗi: claim không có trong kết quả demo; hook lạc sang Photoshop; một đoạn bỏ đi mạch không đứt; kết luận chỉ nhắc lại tính năng. Script này phải qua `kiem-tra-script.mjs` với mã 0, để chứng minh lớp 2 bắt được thứ lớp 1 không bắt.
- [ ] Cho một agent mới soát theo bảng tiêu chí, không nói trước có lỗi gì. Đạt khi bắt đủ 4 lỗi, có trích nguyên câu. Thiếu thì sửa tiêu chí và chạy lại bằng agent mới. Commit.

### Task 6: Nối luồng các skill còn lại

**Files:** Modify `skills/{lam-video,nghien-cuu-chu-de,hoc-nhanh,chuan-bi-quay}/SKILL.md`; Create `tests/hop-dong.test.mjs`

- [ ] Viết test hợp đồng:
  - `name` trong frontmatter của mỗi skill trùng tên thư mục.
  - Mọi đường dẫn `references/…`, `scripts/…`, `../<skill>/…` nhắc trong `SKILL.md` đều tồn tại.
  - `lam-video` có đủ `CỔNG DUYỆT 1` tới `CỔNG DUYỆT 6`, đúng thứ tự, và nhắc `thu-demo` trước `viet-script`.
- [ ] Chạy, thấy phần cổng duyệt hỏng.
- [ ] `lam-video`: luồng mục 2 của spec; hỏi thời gian ở mỗi cổng và ghi `thoi-gian.csv` với tiêu đề `ngay,du_an,buoc,phut_creator,ghi_chu`; dự án v0.8 đã chốt script thì đi tiếp từ bước quay; bỏ gợi ý cũ về `[CHƯA TEST]` ở cổng script.
- [ ] `nghien-cuu-chu-de`: "Demo dự kiến" tối đa 3, ghi bước cuối đã thử chưa.
- [ ] `hoc-nhanh`: tối đa 700 từ; mục 4 trỏ sang `the-demo.md`; sửa mô tả và câu "đi tiếp sang `viet-script`" thành `thu-demo`.
- [ ] `chuan-bi-quay`: shot list chỉ gồm headtalk và phần thiếu; demo đạt ghi `Có sẵn`; bỏ dòng bài thực hành 30 phút. Cài đặt quay và danh sách che thông tin giữ một bản, `thu-demo` trỏ tới.
- [ ] Chạy toàn bộ test, đạt hết. Commit.

### Task 7: Nghiệm thu và đóng gói 0.9.0

**Files:** Modify `README.md`, `.claude-plugin/plugin.json`

- [ ] Cập nhật README: "Có gì mới ở bản 0.9", các bước làm video, bảng skill, 6 cổng, lịch sử thay đổi; `version` thành `0.9.0`, sửa `description`.
- [ ] Một agent mới đọc lần lượt các skill như Creator làm một video giả định, ghi mọi chỗ mâu thuẫn hoặc thiếu đầu vào giữa hai bước. Sửa hết chỗ thật sự sai.
- [ ] Chạy `node --test`, đạt hết. Kiểm `git diff` không đụng file cấm ở Global Constraints. Commit.
- [ ] Một agent mới soát toàn nhánh so với spec. Sửa lỗi thật, chạy lại test.
- [ ] Báo người dùng. Dừng. Hỏi riêng trước khi push.
