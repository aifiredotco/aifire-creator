<!-- Bản lưu nguyên văn của Claude Doc "AI Fire Creator – Video Editing Prompt Guide" (Production Guide v3.0, 08/12/2026), nguồn: https://claude.ai/artifact/RoeGX9idvz8UqwUGjJQQrq . Khi doc gốc đổi, lưu lại file này và 3 file prompt-*.txt. -->

# AI Fire Creator – Video Editing Prompt Guide
**Hướng dẫn tùy chỉnh Prompt dựng video**
**AI Fire Creator · Production Guide v3.0 · 08/12/2026**
Dành cho Agent edit video từ headtalk, script, demo recording và tài nguyên minh họa. Áp dụng cho tutorial, tool review, explainer, AI news và video marketing có narration. Mặc định: YouTube ngang 16:9.

## 01. Quy trình sử dụng hai prompt

```
Raw headtalk + Script
        |
        v
PROMPT 1: CLEAN HEADTALK
        |
        v
Clean headtalk + Transcript + Cutlist + Cue map
        |
        v
HUMAN xem/nghe và ghi feedback nếu cần
        |
        v
PROMPT 2: VIDEO EDITING
        |
        +-- Feedback NONE: tái sử dụng bản đã duyệt
        |
        +-- Có feedback: sửa đúng phạm vi
            -> kiểm tra -> cập nhật timing
            -> duyệt lại nếu cần
        |
        v
Scene plan -> Motion test -> Visual / Audio -> Render -> QC
        |
        v
HUMAN duyệt review -> Sửa lỗi nếu có -> Final
```
**Nguyên tắc:** Prompt 1 chỉ xử lý headtalk và dừng để Human xem. Prompt 2 chỉ bắt đầu edit visual khi headtalk đã sẵn sàng; nếu lỗi cắt còn tồn tại, phải xử lý xong và cập nhật cue trước khi dựng. Không dùng lại timestamp của bản headtalk cũ.

| Prompt / Khối | Làm gì | Khi tạo video mới |
|---|---|---|
| **1. Scope & inputs** | Chỉ định raw footage, script, tốc độ và phạm vi Stage 1. | Luôn điền. |
| 1. Environment & safety | Kiểm tra và tái sử dụng toolchain; giữ raw. | Giữ nguyên. |
| 1. Cutting the headtalk | Chọn take, cắt retake, bảo vệ âm tiết và sync. | Giữ quy tắc. |
| 1. QC & handoff | Kiểm tra bản clean và lưu timeline/cue map. | Giữ nguyên. |
| **2. Scope, inputs & execution** | Chọn bản clean, demo, assets, creative direction và checkpoint. | Luôn điền. |
| 2. Headtalk refinement | Sửa feedback có timestamp; bỏ qua nếu không có. | Luôn chọn trạng thái. |
| 2. Hard rules | Giữ brand, độ chính xác, thông số kỹ thuật. | Giữ mặc định. |
| 2. Visual language | Thiết kế scene, motion, headtalk layout, UI. | Chỉnh theo video. |
| 2. Sound & playback | Narration, SFX, BGM, demo/audio sample. | Chỉnh khi cần. |
| 2. Engine & render | Tái sử dụng component, cache, render theo phạm vi. | Giữ nguyên. |
| 2. Acceptance checks | QC video, sửa lỗi và bàn giao. | Thêm tiêu chí riêng nếu cần. |

### Cách điền
- `[REQUIRED]`: thay bằng thông tin thực tế. Thiếu input thiết yếu thì Agent phải báo.
- `[DEFAULT]`: giữ giá trị mặc định, chỉ thay khi brief có ngoại lệ được phép.
- `[OPTIONAL]`: có thể để `NONE` hoặc `AUTO` tùy trường. Ghi `UNKNOWN — inspect locally` nếu chưa rõ.
- Các tên mode trong tài liệu là chỉ dẫn bằng prompt, chưa phải command của repo đã được xác minh.
- Copy riêng Prompt 1 hoặc Prompt 2; không gửi cả hai cùng một lượt. Quy tắc kỹ thuật bằng American English, thông tin điền và feedback có thể bằng tiếng Việt.

## 02. Prompt 1 - Cắt headtalk
Dùng khi có raw headtalk và script đã duyệt. Mục tiêu là tạo bản clean có transcript và timing đáng tin cậy để dựng video ở giai đoạn sau. Không cần chờ đủ demo và assets mới bắt đầu cắt headtalk.

```
# AI FIRE CREATOR — PROMPT 1: CLEAN HEADTALK

## 1. SCOPE & INPUTS

The `video-use` skill is already installed and available in this environment.

Read its SKILL.md and inspect the available helpers before starting. Throughout the editing workflow, proactively invoke and reuse the skill whenever its existing capabilities can handle a task.

Prioritize using the skill's existing scripts, tools, and utilities instead of recreating equivalent functionality from scratch. This is intended to minimize unnecessary token consumption, code generation, and processing time.

If a task is not supported by `video-use`, reuse the existing AI Fire Production Kit or develop a custom solution only where necessary, while maintaining the required editing quality.

Use the integrated video-use skill (SKILL.md and available helpers) as the base toolkit for headtalk processing.

Follow the approved AI Fire Creator production workflow. Reuse the existing transcription pipeline, headtalk scripts, utilities, and QC tools before writing new code. Inspect the skill instructions and applicable repository rules before acting.

Work only in [REQUIRED: PROJECT FOLDER].
Video title / context: [REQUIRED: TITLE OR TOPIC].
Raw headtalk: [REQUIRED: FILE(S), LANGUAGE, KNOWN DURATION,
TAKE ORDER OR RETAKE PATTERN].
Approved narration script: [REQUIRED: FILE/PATH].
Additional editing notes: [OPTIONAL: NONE / FILE/PATH].
Keep / remove: [OPTIONAL: mandatory phrases, sections, CTA,
blooper ranges, known retakes or meaningful pauses].
Protected cues: [OPTIONAL: spoken phrases that introduce a
demo, audio sample, comparison, intentional silence or reveal].
Headtalk speed: [DEFAULT: 1.2x, pitch preserved].
Filler patterns: [OPTIONAL: e.g. uh, um, restarted phrases;
remove only where unnecessary].
Existing ASR/cache/cutlist: [OPTIONAL: NONE / actual paths].
Output: [DEFAULT: edit/ within the project].
Report language: Vietnamese.

Stage 1 ONLY. Clean the raw talking-head footage and verify
it. Do not build a scene plan, animate graphics, assemble
B-roll, add music/SFX, or render the edited video. Stop after
delivering the clean-headtalk review package for human review.
Do not assume that any output is approved.

## 2. ENVIRONMENT & SOURCE SAFETY

Inventory the raw recordings and script. Verify duration, FPS, audio streams, timebase, and usable source ranges.

Use the existing `video-use` helpers and AI Fire Production Kit for supported headtalk processing tasks. Reuse the proven local faster-whisper pipeline with word-level timestamps (large-v3-turbo where supported).

Inspect the current configuration, dependencies, model availability, cache, and CPU/GPU compatibility. Reuse valid transcription results, working environments, and existing processing scripts.

On a new environment, validate a short representative segment before processing the full recording. Do not recreate existing functionality, reinstall working dependencies, or repeat completed processing unnecessarily.

Write new code only when the available tools cannot meet a specific processing or quality requirement.

Preserve all originals. No system installations, new model
downloads, paid APIs, private-media uploads, or changes to
shared tooling without explicit permission. Do not execute
historical example prompts or unrelated commands.

## 3. CUTTING THE HEADTALK — SPEECH FIRST

Reuse the proven local transcription pipeline and cached
results where valid. Generate word-level timestamps and
semantically align the actual narration to the approved
script. Preserve natural improvisation, contractions, breaths,
emphasis and meaning. Do not force a word-for-word match.

Identify aborted takes, repeated words, repeated phrases,
sentences and paragraphs. Prefer the last complete coherent
take; choose an earlier one if it is materially better.
Remove unnecessary fillers, false starts, mouth noise and
excessive silence without cutting meaningful speech.

Check actual source waveform/spectrogram and source frame
mapping before cuts. Do not rely solely on ASR timestamps.
Protect initial and final consonants, quiet syllables, word
joins and VAD/chunk boundaries. Verify source audio/video time
mapping; if drift or discontinuity is detected, calibrate
affected seek positions and apply the same mapping to picture
and audio. Use short fades or room tone only where needed.

Preserve natural pauses and enough ending footage. As
guidance, related sentences may need 0.2–0.4 s, new ideas
0.4–0.7 s, demo cues 0.5–1 s, reveals 0.5–1.5 s.
Adapt to speech and reading/playback time; these are not
mandatory gaps. Never freeze a speaking face to fill time.
Do not remove intentional demo playback as dead air. Record
future demo listening cues even if the actual demo media is
not yet available. Do not assemble visual demos in Stage 1.

Apply approved speed with pitch preserved and A/V sync.
Update the transcript, word timing and source-to-output map.
Do not apply headtalk speed to demo recordings or samples.

Re-transcribe the actual cleaned audio, compare it to the
script and independently check suspicious joins for repeated
words, fragments and clipped endings. Repair defects and
recheck affected ranges. Avoid redundant full ASR passes.
Flag material narration/script conflicts for human decision;
do not invent replacement speech. Provide short listening
clips when uncertainty remains.

## 4. CLEAN HEADTALK QC & HANDOFF

Check the actual exported headtalk, not only the cutlist.
Verify that essential script meaning remains intact; no
unintended repeated words, retakes, leaked fragments,
truncated endings, excessive gaps, frozen speaking face
or audio/video drift. Verify frame count, duration, decode,
source-to-output mapping and preserved pitch. Keep natural
speech and useful handles for later visual editing.

Run targeted checks and repairs for objective defects,
up to three verification passes by default. Flag unresolved
speech or factual discrepancies and provide short review
clips if human listening is needed. Do not invent corrected
speech or claim human listening from ASR/waveform checks.
Do not apply final mixed-video loudness targets to the
intermediate speech export as a substitute for final mix QC.

Save within the project output folder:
- Clean headtalk video, with version and speed in its name.
- Source and cleaned word-level transcripts.
- Editable cutlist, take decisions and source-to-output map.
- Semantic cue map for demo, protected playback and reveals.
- Removed-takes summary and unresolved issues.
- Listening checklist with short clips for flagged joins,
  when needed; environment and technical QC notes.

Report actual file paths, version, duration before/after,
speed, what was removed or kept, what was verified, and
what needs human review in Vietnamese.

STOP HERE. Wait for the user's review before video editing.
```

## 03. Cách tùy chỉnh Prompt 1

| Trường | Cách điền |
|---|---|
| Project folder | Folder của video, giới hạn phạm vi Agent được truy cập. |
| Raw headtalk | Tên file, ngôn ngữ, có nhiều take không; ghi thời lượng nếu biết. |
| Approved script | Script narration đã duyệt. Nếu có nhiều phiên bản, chỉ định đúng bản. |
| Keep / remove | Câu cần giữ nguyên, phần nói nhầm, CTA hoặc blooper muốn loại bỏ. |
| Protected cues | Các câu dẫn vào demo, phát audio, xem kết quả; giữ cue và khoảng nghỉ cần thiết. |
| Speed / filler patterns | Mặc định 1.2x, giữ pitch; chỉ loại từ đệm thừa, không ép xóa mọi từ như `like` hoặc `well`. |
| Existing cache | Đường dẫn ASR/cutlist có sẵn, nếu không có ghi NONE. |

**Vì sao tách cắt headtalk:** một lỗi nhỏ ở lời thoại có thể dịch tất cả mốc animation phía sau. Kiểm tra headtalk trước giúp sửa lỗi âm đầu/cuối, câu lặp hoặc nhịp nghỉ mà chưa phải render lại cả video.
Ví dụ lỗi cắt lời thoại:

```
Raw:    So what, | what we're going to do next is...
Đúng:   So what we're going to do next is...
Sai:    So wha we're going to do next is...
```

| Quy tắc | Vì sao giữ |
|---|---|
| Ưu tiên take hoàn chỉnh tốt nhất | Take cuối thường tốt hơn nhưng không phải lúc nào cũng đủ ý hoặc tự nhiên. |
| ASR + waveform + frame mapping | ASR có thể lệch ở từ lặp, âm tiết nhỏ và ranh giới chunk. |
| Giữ khoảng nghỉ tự nhiên | Cắt hết hơi thở và pause khiến lời nói thiếu tự nhiên; không xóa đoạn playback chủ đích. |
| Re-transcribe bản clean | Kiểm tra lỗi sót retake và cụt chữ trên đúng output đã cắt. |
| Targeted recheck | Sửa và kiểm tra điểm nối lân cận, tránh chạy lại ASR toàn bộ nhiều lần. |

### Human review sau Prompt 1
Xem và nghe bản clean ở tốc độ phát bình thường của file xuất (1.0x trên player, nếu headtalk đã được tăng 1.2x thì không tăng thêm). Đối chiếu script khi cần. Ghi timestamp của **chính bản clean đang xem**, không phải timestamp raw hoặc video cuối chưa dựng.

| Kiểm tra | Feedback nên ghi |
|---|---|
| Lặp từ / retake | 00:42 — “those, those” — giữ một từ, nối tự nhiên. |
| Mất âm đầu/cuối | 01:18 — “business needs” mất âm cuối — lấy lại từ take gốc. |
| Nhịp nghỉ | 02:06 — pause quá ngắn trước câu demo — thêm khoảng nghỉ tự nhiên. |
| Nội dung bị thiếu | Ghi cụm từ, câu hoặc đoạn script bị bỏ; xác định lại take thực tế. |
| Không có lỗi | Headtalk APPROVED; Feedback NONE. |

Ví dụ trên mô phỏng định dạng feedback; timestamp không phải vị trí lỗi đã xác minh trong một lesson cụ thể. Không yêu cầu Agent sửa một lỗi nếu chưa có bằng chứng.
**Quyết định chuyển sang Prompt 2:** nếu bản clean tốt, chọn APPROVED và NONE. Nếu chỉ có lỗi nhỏ, chọn APPROVED WITH FIXES và ghi feedback. Với lỗi nhiều, sai ý hoặc phải thay take đáng kể, chọn STOP FOR REAPPROVAL để duyệt lại headtalk trước khi dựng.

## 04. Prompt 2 - Edit video
Dùng sau khi đã xem bản clean headtalk. Prompt này bao gồm một khối refine tùy chọn và toàn bộ quy tắc visual, audio, render, QC. Agent phải sử dụng bản headtalk chính xác sau khi sửa, không chạy lại Stage 1 nếu bản đã duyệt.

```
# AI FIRE CREATOR — PROMPT 2: VIDEO EDITING

## 1. SCOPE, INPUTS & EXECUTION
The `video-use` skill is already installed and available in this environment.

Read its SKILL.md and inspect the available helpers before starting. Throughout the editing workflow, proactively invoke and reuse the skill whenever its existing capabilities can handle a task.

Prioritize using the skill's existing scripts, tools, and utilities instead of recreating equivalent functionality from scratch. This is intended to minimize unnecessary token consumption, code generation, and processing time.

If a task is not supported by `video-use`, reuse the existing AI Fire Production Kit or develop a custom solution only where necessary, while maintaining the required editing quality.

Use the integrated `video-use` skill (SKILL.md and available helpers) as the base toolkit for video editing.

Combine its capabilities with the approved AI Fire Creator production workflow, Production Kit, brand guidelines, editing rules, reusable components, and QC standards.

Prioritize existing scripts, helpers, renderers, and validated components before developing new implementations. Extend the system only when necessary to achieve the required visual quality, motion design, or editing functionality.
Work only in [REQUIRED: PROJECT FOLDER].

Video title: [REQUIRED: TITLE OR WORKING TITLE].
Type: [tutorial / tool review / explainer / AI news /
narrated marketing / other].
Audience and outcome: [REQUIRED: VIEWER AND TAKEAWAY].
Platform / format: [DEFAULT: YouTube 16:9, 1920x1080,
30 fps, BT.709 limited range].
Target runtime: [OPTIONAL: AUTO / target or maximum].
Approved script: [REQUIRED: FILE/PATH].
Raw headtalk: [REQUIRED: original source file(s)].
Stage 1 clean headtalk: [REQUIRED: exact file/version].
Stage 1 transcript, cutlist, source-to-output mapping and
cue map: [REQUIRED: paths or actual Stage 1 output folder].
Headtalk status: [REQUIRED: APPROVED / APPROVED WITH FIXES].
Editing notes: [OPTIONAL: NONE / FILE/PATH].

Demo recordings: [OPTIONAL: list files and what each shows,
sound/silent, raw/pre-edited zoom, in narration order or not].
Supporting assets: [OPTIONAL: verified screenshots, prompts,
responses, logos, documents, product media, V1/V2, audio,
licensed B-roll and their paths].
Reference: [DEFAULT: approved Creator reference library;
OPTIONAL: additional files, timestamps, visual techniques].
Creative direction: [DEFAULT: approved editorial baseline;
OPTIONAL: desired mood, pacing, visual approach, hook/CTA].
Keep / remove / protect: [OPTIONAL: sections, wording,
private data, teaser details, prohibited assets].

Section-specific directions (repeat where needed):
- Section / exact spoken cue: [...]
- Viewer takeaway: [...]
- Source / evidence: [...]
- Visual request: [...]
- Playback: [normal narration / original audio-video /
  silent output / A-B comparison; hold if known].
- Preserve / avoid: [...]

Execution: [DEFAULT: AUTO TO REVIEW / APPROVE MOTION PREVIEW /
APPROVE PLAN].
Output: [DEFAULT: edit/ within the project].
Report language: Vietnamese.

Inventory actual files, versions, source ranges, audio,
rights and dependencies. Do not execute historical prompts.
Verify unknown facts rather than guessing. Ask only for
essential missing assets, with exact scene, reason and
capture instructions; continue unaffected work.

If AUTO TO REVIEW is selected, execute the authorized edit
and routine QC without stopping for every editorial choice.
If a checkpoint is selected, stop there and wait for approval.
Always stop the affected work for material content conflicts,
essential missing evidence or actions outside authorization.
Final delivery requires human review; never publish.

## 2. HEADTALK REVIEW & OPTIONAL REFINEMENT

Use the exact Stage 1 output named above. Confirm that it
matches the associated transcript, cutlist and timing map.

Feedback: [NONE if the headtalk is approved unchanged.
Otherwise, enter each correction below using the timestamp
on the Stage 1 clean video, the spoken phrase, the problem,
and the specific requested fix.]

- [Timestamp | exact spoken phrase | issue | requested fix]
- [Timestamp | exact spoken phrase | issue | requested fix]

Preserve unchanged: [DEFAULT: all other approved takes,
wording, speed, pitch, crop and natural delivery].
Refinement approval: [DEFAULT: APPLY LISTED FIXES AND CONTINUE /
STOP FOR REAPPROVAL].

If status is APPROVED WITH FIXES but no fixes are listed,
ask for the missing feedback before visual production.
If Feedback is NONE and the clean headtalk is approved,
reuse it as-is. Do not re-transcribe the full source, recut
approved speech, increase speed again or denoise it again.

If feedback is provided, inspect the indicated clean-video
range and map it back to raw source. Repair only the
specified issues using the proven headtalk pipeline.
Recover missing consonants/words from the genuine raw take;
verify waveform, source frames, surrounding joins and A/V
sync. Preserve all unaffected content and save a new clean
version. Keep the previous version and raw files.

Re-transcribe/recheck affected speech and adjacent joins;
update the final transcript, cutlist, source/output mapping
and all shifted semantic cues. Do not retain stale timestamps.
Record the new exact version as the editing master. Build
scene plans from its verified timing, not from the old cut.

If STOP FOR REAPPROVAL is selected, deliver the corrected
headtalk and stop before visual production. Otherwise,
continue only if requested fixes pass QC and no material
uncertainty remains. If a problem requires unapproved
rewording, a different take that changes meaning, or a
substantial recut, flag it for human decision first.

## 3. HARD RULES

Follow the latest approved video brief and applicable repo
rules. Explicit authorized video-specific overrides may change
defaults; report conflicts rather than silently choosing.
Accuracy, privacy, permissions and source preservation remain
mandatory.

- Preserve originals, existing approved assets and versions.
  Do not modify unrelated projects or shared implementation
  without authorization. Keep generated files in the assigned
  output folder.
- Do not install system software, download new model weights,
  use paid APIs, upload private media, or publish without
  explicit permission. Do not expose credentials or private UI.
- No automatic subtitles, channel watermark or extra logo
  intro/outro by default. Genuine product logos, approved
  brand artwork, editorial text and spoken CTAs are allowed.
- Preserve real UI wording, actions, outputs and relevant
  context. Never invent evidence, statistics, prompts,
  responses, historical screens or product behavior.
- Default editorial background: #141413. This is an editing
  baseline, not an official AI Fire brand color. Use approved
  brand colors for brand identity. Preserve original tool logos
  and UI colors; adapt scene colors where readability requires.
- AI Fire brand palette: #F8AE52, #EA2580, #FF3131, #030712,
  #FFFFFF, #FFF6F2. Use selectively. Poppins for headings and
  emphasis; Open Sans for supporting text; native UI fonts
  where appropriate. Use American English for authored text,
  preserving source quotes, product names and UI labels.
- Default final output: 1920x1080, 30 fps, BT.709 limited,
  explicitly tagged. Master the overall audio mix to about
  -14 LUFS integrated; true peak must not exceed -1.5 dBTP
  on the encoded video. Adjust defaults only when explicitly
  authorized by the brief.

## 4. VISUAL LANGUAGE — DESIGN BEFORE ANIMATION

Use the approved video references as a quality benchmark.
Study representative frames AND consecutive sequences around
important transitions when accessible. Record the relevant
source timestamps, visual hierarchy, movement, pacing and
narration relationship. Borrow principles, not protected
artwork, branding or exact scene sequences.

Build a scene plan from the clean transcript. For each
scene record ID, time range, spoken cue, viewer takeaway,
asset/evidence, composition, motion, transition, reading
or playback hold, and SFX if needed.

Choose headtalk layout by purpose:
- Full-screen headtalk for important explanations, opinions
  and natural openings/closings.
- Integrated headtalk with graphics directly beside the host
  on a shared background; no visible outline around the host.
- Side-by-side layout with a borderless right portrait when
  more structured content needs its own space.
- Demo-focused view with a small borderless bottom-right PiP
  when useful. Reposition, reduce or hide it if it obscures
  text, cursor, controls or important motion.

No fixed full-face percentage or maximum hold. Use natural
cropping, adequate headroom, coherent scale and deliberate
transitions. Direct cuts are allowed. Use animated layout
changes only when they improve continuity or explanation.

For demonstrations, find the actual source range that
matches the spoken cue. Do not assume recordings follow
narration order. Preserve chronological meaning and real
outcomes. Use original recordings, purposeful crop/zoom,
masking, selective dimming and highlights when helpful.
Do not stack zoom on pre-edited footage. Keep important UI
readable and unobstructed in every relevant frame.

When recording text is too small or a long prompt/response
needs clarity, use verified screenshots and exact content
for faithful hybrid UI reconstruction. Animate typing,
scrolling, cursor or highlights in sync with the narration
or actual interaction. Label conceptual illustrations when
historical evidence is incomplete. Do not fake tool actions,
progress, playback or outputs.

For explanation, design meaningful graphic objects,
diagrams, UI fragments, product visuals and kinetic type.
Use a clear focal point, visual hierarchy, negative space
and readable holds. Motion should explain relationships or
direct attention: use masking, connected transformations,
shared elements, layering, controlled camera moves and
depth where appropriate. Sync key reveals to speech beats;
not every word needs a new animation.

Avoid text-heavy slides, repetitive generic cards/icons,
random decoration, excessive bounce/zoom, unmotivated motion,
internal production captions, fake UI and unnecessary
automatic subtitles. Do not reveal teaser content through
an incomplete blur. Compare outputs with the same framing,
scale and conditions; preserve actual flaws in the before.

Topic-specific visual ideas: [OPTIONAL: 3–6 actual objects,
interfaces, results or comparisons; AUTO if none supplied].
Hook / ending / CTA: [OPTIONAL: instructions; otherwise
start promptly and end naturally according to the script].

Select representative difficult scenes for motion tests
before full production, including integrated headtalk,
dense UI, key transitions or complex graphics as applicable.
A text-only plan or static styleframe is not proof of motion
quality. Respect the selected approval checkpoint.

## 5. SOUND DESIGN & PLAYBACK

Music: [DEFAULT: none for headtalk/explainer;
OPTIONAL: approved file, mood, and permitted usage].
SFX: [DEFAULT: subtle and purposeful; OPTIONAL: off /
specific sonic direction].
Protected playback windows: [OPTIONAL: cue, source file,
time range if known, original sound/silent, comparison role].

Keep narration clear and primary. Use gentle noise reduction,
EQ or compression only if needed. Do not repeatedly process
an approved clean master. Maintain timing and pitch.

Use licensed or approved original SFX for significant
B-roll actions, interface interactions and reveals. No SFX
for ordinary headtalk cuts, changes of size or position.
Do not enforce a fixed number per minute. Music is optional;
if approved, duck smoothly under speech and avoid masking
word endings. Commercial sound design may follow a separate
approved creative brief.

When the viewer needs to hear or evaluate a demo, sample or
commercial, reserve an independent playback window. Preserve
source speed, pitch, intentional silence and audio content.
No overlapping host narration, added music or editor SFX.
Never double the same source audio from a recording and a
separate file. Use verified source/time mapping and real
waveforms or playback indicators. Resume narration naturally.

For A/B comparisons use the same relevant section and
conditions, with comparable perceived loudness where
appropriate. Do not process a sample in a way that hides
the difference being evaluated. Record any excerpting or
gain matching. Keep all original media unchanged.

Measure the final encoded mix against the production targets
in HARD RULES. Check clipping, harshness, dropouts, sync,
double audio and masked speech. Numerical measurements do
not replace human listening.

## 6. ENGINE & RENDER — REUSE THE WORKING SYSTEM

Use `video-use` as the base video editing toolkit and inspect its available helpers before implementing any processing or rendering functionality.

Reuse the approved AI Fire Production Kit, including the existing local transcription pipeline, HTML/CSS/JavaScript compositor, Chrome-headless renderer, FFmpeg utilities, reusable motion components, and QC scripts where applicable.

Use Remotion when the project requires reusable scene or component-based animation and the existing setup supports it.

Follow this implementation priority:

1. Reuse existing validated `video-use` helpers and Production Kit implementations.
2. Configure or adapt existing components to meet the video's requirements.
3. Write project-specific extensions only for functionality or visual treatments that the existing system cannot support.

Do not recreate working functionality, regenerate unchanged assets, or repeat completed analysis and processing. Read only the relevant instructions and source files needed for the current task.

Inspect the actual environment, dependencies, fonts, media specifications, configuration, and resource limits. Do not assume that machine-specific settings or copied virtual environments remain compatible.

On a new environment, validate a short representative render.
Do not repeat Stage 1 ASR or setup if already validated. Use existing approved
components; create project-local extensions only when needed.
Keep the source editable and separate from raw assets.

Render tests for difficult scenes. Use chunked rendering
and safe concurrency where supported; cache stable assets
and ASR results. Re-render affected scenes/chunks after a
targeted fix instead of restarting everything. Maintain
frame counts, timestamps and continuity at chunk boundaries.
Record actual progress and failures; do not claim completion
from an unverified process.

Resume from an approved plan or motion preview without
repeating already validated work. Keep the editing master
unchanged unless an authorized correction is required.

A 960x540 review is acceptable for faster iterations if
accompanied by full-resolution checks of text and layout.
Final delivery must match the approved output specification.
Keep the previous version until the new version is approved.

## 7. ACCEPTANCE CHECKS — FIX, VERIFY, REPORT

Run the checks relevant to the authorized scope on the actual
outputs. Repair objective defects with targeted changes, up
to three verification passes by default. Report unresolved
issues rather than looping indefinitely.

1. Speech: no unintended retakes/repetition, truncated words,
   leaked speech fragments, awkward joins or missing essential
   content. Verify the clean output and suspicious boundaries.
2. Content/evidence: claims, prompts, UI, demos, playback and
   comparison outcomes match the actual sources and narration.
3. Visual: readable hierarchy, correct logos/fonts, no text
   clipping/overflow, unintended blank frames, PiP occlusion,
   incomplete blur, fake UI, leaked internal notes or private
   information. Check moving sequences and transitions, not
   just their first/last frames.
4. Motion/timing: meaningful movements, correct cue timing,
   enough reading/playback time, no flicker, broken transitions,
   frozen speaking face or chunk discontinuities.
5. Audio: clear speech, correct playback windows, no unwanted
   audio overlap, clipping or sync drift. Measure integrated
   loudness and true peak on the encoded output.
6. Technical: verify duration, exact frame count, resolution,
   frame rate, BT.709 limited tags, audio/video decode and
   subtitle streams against the approved brief.
7. Rights and language: asset sources and permissions recorded;
   consistent American English in authored on-screen copy,
   preserving genuine source labels and quotes.

Deliver the full review package (or the selected stage's
relevant files):
- Review video (or final video after human approval).
- Editable scene source, components and render scripts.
- The exact approved/refined headtalk version and updated
  transcript, cutlist, timeline/cue mapping; reuse existing
  files rather than duplicating them unnecessarily.
- Asset provenance/licenses and QC notes.
- Short report in Vietnamese: exact output paths, version,
  runtime, measured specs, important decisions and changes,
  checks actually performed, residual risks and items needing
  human review.

For revision requests, preserve approved parts, fix only the
specified scope and recheck adjacent scenes and related cues.
Do not claim to have watched or listened when you only
inspected frames or measured/transcribed audio. Human review
at normal playback speed is required before final approval.
```

## 05. Cách tùy chỉnh Prompt 2

### 1. Scope, inputs & execution

| Dữ liệu | Cách điền |
|---|---|
| Bản headtalk | Tên file/version chính xác và folder output của Prompt 1. |
| Script, transcript và mapping | Dùng đúng script đã duyệt, transcript của bản clean và cutlist/cue map tương ứng. |
| Demo recordings | File, mục đích, âm thanh, đã zoom chưa, theo thứ tự lời thoại hay không. |
| Supporting assets | Screenshot, prompt/response thật, output V1/V2, audio, logo và tài liệu đúng phiên bản. |
| Reference | Video đã duyệt; nếu có mẫu mới, ghi kỹ thuật cần học và timestamp. |
| Keep / protect | Nội dung phải giữ, phần teaser phải blur, email/token cần che. |
| Scene-specific | Chỉ ghi các scene có yêu cầu đặc biệt, không cần tự thiết kế mọi câu. |

**Chọn chế độ thực hiện:**

| Mode | Khi sử dụng |
|---|---|
| AUTO TO REVIEW | Brief rõ, visual baseline phù hợp, muốn Agent tự dựng và QC tới bản review. |
| APPROVE MOTION PREVIEW | Video có style mới, UI phức tạp, hoặc motion quan trọng cần xem thực tế trước. |
| APPROVE PLAN | Có vấn đề về cách kể chuyện, nguồn dữ liệu hoặc nội dung cần chốt trước. |

Không dùng text-only plan thay thế đánh giá motion. Khi preview đã được duyệt, tiếp tục từ output đó, không phân tích và render lại phần đã duyệt.

### 2. Headtalk refinement

| Tình huống | Điền |
|---|---|
| Không có lỗi | `Headtalk status: APPROVED. Feedback: NONE.` |
| Sửa 1–3 lỗi nhỏ đã xác định | `APPROVED WITH FIXES`; ghi mỗi lỗi theo timestamp; `APPLY LISTED FIXES AND CONTINUE`. |
| Phải đổi take, nội dung chưa chắc chắn | `APPROVED WITH FIXES`; `STOP FOR REAPPROVAL`. |

**Mẫu ghi feedback:** `Timestamp trên clean video | Spoken phrase | Issue | Requested fix`. Ví dụ: `01:18 | business needs | clipped final consonant | recover the ending from the raw take; preserve the rest.`
Khi sửa headtalk, Agent phải lưu version mới, đối chiếu với raw và cập nhật toàn bộ mốc thời gian bị dịch. Không được dùng transcript cũ để animate. Nếu không có feedback, không tự tăng tốc lần nữa, chạy lại khử ồn hoặc cắt lại toàn bộ.

### 3. Hard rules
**Làm gì:** bảo vệ các yêu cầu không được tự ý thay đổi, đồng thời giữ nhất quán giữa tài liệu và code.

| Nếu muốn | Cách sửa |
|---|---|
| Có subtitles | Ghi rõ ngôn ngữ, kiểu chữ, vị trí và ngoại lệ cho mặc định không subtitle. |
| Video dọc 9:16 | Ghi `1080x1920, 30 fps` và yêu cầu bố cục/safe area tương ứng; xác minh renderer hỗ trợ trước khi chạy. |
| Đổi tốc độ headtalk | Chỉnh trong Prompt 1 trước khi duyệt headtalk; không tự tăng tốc bản clean lần nữa. |
| Có logo intro hoặc CTA đồ họa | Nêu file logo thật, nội dung và vị trí, giới hạn thời lượng. |
| Brand khác AI Fire | Cung cấp brand guideline đã duyệt, thay palette/font tương ứng trong brief. |

**Brand colors và Editing palette:** màu `#141413` là nền edit mặc định theo thông tin Production Kit được cung cấp, khác với màu near-black `#030712` của thương hiệu AI Fire. Màu thương hiệu dùng để thể hiện nhận diện; có thể dùng màu nền sáng hoặc màu công cụ ở cảnh phù hợp. Không áp một bảng màu vào tất cả demo.
**Audio:** `-1.5 dBTP` là giới hạn QC nội bộ trên video đã mã hóa; `-1 dBTP` trong PDF Lesson 6 là giới hạn tham khảo cho học viên. Giữ một ngưỡng production rõ ràng để Agent không tự chọn tiêu chuẩn dễ hơn.

### 4. Visual language
**Làm gì:** quyết định chất lượng phần nhìn và khả năng truyền đạt. Agent phải thiết kế scene trước khi animate, thay vì gắn hiệu ứng vào chữ và card một cách máy móc.

| Mục đích | Bố cục và cách dựng |
|---|---|
| Creator giải thích hoặc nhận xét | Fullscreen headtalk, integrated headtalk; có thể push-in nhẹ hoặc cut tự nhiên. |
| Giải thích khái niệm/quy trình | Integrated hoặc side-by-side; dùng các đối tượng đồ họa có quan hệ và chuyển động có ý nghĩa. |
| Thao tác trên công cụ | Demo chiếm khung chính; PiP góc phải dưới nếu không che UI, có thể ẩn. |
| Prompt/response khó đọc | Hybrid UI từ screenshot và text đã xác minh; nhập text, scroll, highlight đúng cue. |
| So sánh output | Hai bản cùng điều kiện; giữ lỗi thật của bản trước, đủ thời gian đọc/xem. |
| Hook/teaser | Montage, kinetic typography, reveal có mục đích; blur đầy đủ nếu chưa muốn tiết lộ. |

**Bố cục headtalk tham khảo (16:9):**

```
FULLSCREEN           INTEGRATED
+----------------+   +----------------+
|     HOST       |   |  GRAPHIC  HOST |
|                |   |  GRAPHIC  HOST |
+----------------+   +----------------+

SIDE-BY-SIDE         DEMO / PIP
+-----------+----+   +----------------+
|  CONTENT  |HOST|   |       UI       |
|           |    |   |           HOST |
+-----------+----+   +----------------+
```
Sơ đồ chỉ thể hiện vị trí thành phần; không yêu cầu vẽ khung viền cho headtalk. Nếu PiP che nút quan trọng, ưu tiên ẩn hoặc đổi bố cục. Không ép tỷ lệ fullscreen hay motion morph cố định.
**Cách tùy chỉnh:** thay `Topic-specific visual ideas` bằng 3–6 thành phần có giá trị minh họa, ví dụ: file tree thật, prompt block, permission dialog, progress panel, before/after output. Thêm câu mô tả reference như `Use a shared-element transition when a prompt block becomes a workflow node; hold the final layout until the viewer can read it.` Agent vẫn cần tự lựa chọn cách thể hiện dựa trên source.
Không chỉ ghi `make it cinematic / premium / add more B-roll`. Nêu scene nào quan trọng, người xem cần hiểu gì và bằng chứng nào phải xuất hiện. Nếu chưa biết ý tưởng visual, để `AUTO` cho Agent đề xuất và kiểm tra preview.

### 5. Sound design & playback
**Làm gì:** làm rõ narration là lớp chính, nhưng vẫn cho phép người xem nghe kết quả thực tế. Đây là thay đổi quan trọng từ các demo voiceover và commercial của Lesson 4–6.

```
Explanation      Original playback      Explanation
Narration ██████ |                    | ██████████
Music     ▂▂▂▂▂▂ |                    | ▂▂▂▂▂▂▂▂▂▂
SFX         •    |                    |     •
Demo audio       | ██████████████████ |
```
Sơ đồ giả định nhạc đã được phép dùng. Trong playback window, âm thanh cần đánh giá được phát riêng, không có narration, nhạc hoặc SFX bổ sung.

| Tình huống | Cách ghi |
|---|---|
| Tutorial bình thường | `Music: none. SFX: subtle and purposeful.` |
| Review hai audio sample | Ghi tên hai file, cue, phần cần so sánh; nguyên tốc độ, level-match nếu phù hợp. |
| Demo có click nhưng không cần nghe | Ghi `mute incidental screen-recording audio`. |
| Demo vốn không có tiếng | Ghi `preserve silence during evaluation`. |
| Commercial có nhạc | Nêu source được phép, mood, yêu cầu ducking, giữ giọng rõ. |

Không cần quy định 15–20 SFX/phút. Chọn số lượng theo hành động có ý nghĩa. Không thêm tiếng whoosh vào mọi lần chuyển bố cục headtalk.

### 6. Engine & render
**Làm gì:** Chủ động gọi và sử dụng skill video-use đã được cài đặt ở bất kỳ bước nào trong quy trình edit mà skill có khả năng hỗ trợ. Kết hợp với Production Kit và các công cụ, thành phần đã được phát triển và kiểm chứng qua những lần edit video trước.
Agent phải ưu tiên tận dụng các helper, script, renderer và component có sẵn thay vì tự xây dựng lại những chức năng tương đương. Chỉ điều chỉnh hoặc viết thêm code khi các công cụ hiện tại chưa đáp ứng được yêu cầu. Mục đích là tiết kiệm token, hạn chế xử lý lại những công việc đã hoàn thành và tối ưu thời gian production mà vẫn đảm bảo chất lượng video.

| Trường hợp | Agent cần thực hiện |
|---|---|
| Video-use | Đọc hướng dẫn của skill, xác định và chủ động gọi những helper phù hợp với nhiệm vụ hiện tại. |
| Máy mới | Kiểm tra phần cứng, phiên bản Python/FFmpeg, fonts, dependencies, model/cache và đường dẫn. |
| ASR đã có | Kiểm tra cache và mapping; tái sử dụng nếu hợp lệ. |
| Chức năng hoặc visual mới | Kiểm tra các script và component hiện có trước khi viết code. Chỉ phát triển thêm những phần chưa được hỗ trợ. |
| Đồ họa phức tạp | Render thử một scene đại diện có độ khó tương ứng để kiểm tra chất lượng và khả năng triển khai. |
| Video dài | Render theo chunk nếu renderer hỗ trợ; đảm bảo frame count và các điểm nối giữa những phân đoạn nhất quán. |
| Feedback nhỏ | Chỉ sửa và render lại scene/chunk liên quan, kiểm tra để tránh phát sinh lỗi mới và giữ nguyên phiên bản trước. |

Không dùng số credit ElevenLabs từ prompt cũ làm dự toán cho ASR local. Chỉ ước lượng thời gian và chi phí dựa trên môi trường thực tế nếu cần; không mặc định một thời gian render cho tất cả máy.

### 7. Acceptance checks
**Làm gì:** định nghĩa điều kiện được bàn giao. Kiểm tra phải dựa trên output thực tế chứ không chỉ source code, ASR score hay contact sheet.

| Hạng mục | Ví dụ lỗi cần kiểm tra |
|---|---|
| Speech | Lặp `those`, `use`; mất âm cuối trong `business needs`; câu nói bị cắt. |
| Content | Demo lệch lời thoại; prompt/response giả; nhầm bản V1 và V2. |
| Visual | PiP che UI, chữ tràn mép, layer chồng nhau, teaser blur không hết. |
| Motion | Flicker, khung hình trống, animation sai cue, lỗi nối chunk. |
| Audio | Double audio, SFX lấn giọng, demo bị tăng tốc, playback bị cắt. |
| Technical | Sai thông số, không giải mã được, loudness/peak vượt ngưỡng. |
| Rights & language | Asset chưa có quyền sử dụng, lộ dữ liệu, text không nhất quán. |

Bản review chỉ được đánh dấu đã kiểm tra những gì Agent thực sự có khả năng kiểm tra. Human cần xem và nghe toàn bộ trước khi duyệt final. Nếu phát hiện lỗi tại một timestamp, gửi feedback theo cấu trúc ở phần 08.

## 06. Checklist trước khi gửi hai prompt

### Trước Prompt 1
- Tạo folder riêng cho video, raw không đổi.
- Chỉ định đúng raw headtalk, script và ngôn ngữ narration.
- Ghi tốc độ mong muốn, take/retake, câu cần giữ hoặc bỏ nếu có.
- Ghi cue quan trọng dẫn vào playback hoặc demo nếu biết.
- Kiểm tra quyền truy cập workspace, thiết bị và các giới hạn toolchain.

### Sau Prompt 1 / trước Prompt 2
- Xem/nghe clean headtalk; ghi feedback hoặc NONE.
- Chỉ định đúng phiên bản clean, transcript, cutlist, timing và cue map.
- Chọn tiếp tục sau sửa lỗi nhỏ hoặc dừng để duyệt lại.
- Ghi file demo, âm thanh, thứ tự, zoom có sẵn và playback cần giữ nguyên.
- Cung cấp tài nguyên thật cho UI, prompt/response, logo và output so sánh.
- Chọn creative direction, format, thời lượng, music và yêu cầu đặc biệt.
- Chọn AUTO TO REVIEW hoặc checkpoint phù hợp.
- Kiểm tra placeholder bắt buộc, quyền sử dụng, thông tin phải che và các ngoại lệ.

## 07. Ví dụ: một video tutorial qua hai prompt
Tình huống giả định: tutorial YouTube hướng dẫn tạo workflow với Claude Code. Các đường dẫn và timestamp chỉ minh họa cách điền, không phải số liệu của lesson thật. Copy prompt đầy đủ ở trên; chỉ thay các trường tương ứng bằng ví dụ sau.

### Prompt 1 - Các trường cần điền

```
Project folder: D:/Creator/Claude-Workflow/
Video title: Build Your First AI Workflow with Claude Code.
Raw headtalk: Headtalk.mp4; English; about 20 minutes;
many restarted sentences.
Approved narration script: Script.txt.
Additional editing notes: Editing_Notes.md.
Keep: troubleshooting tip and closing CTA.
Protected cues: "Here's what we'll build today";
"Look at the difference"; "Let's give it a listen".
Headtalk speed: 1.2x, preserve pitch.
Filler patterns: uh, um, repeated sentence starts.
Existing ASR/cache/cutlist: NONE.
Output: edit/.
Report language: Vietnamese.
```
Sau khi Agent bàn giao, Human xem bản clean. Giả sử phát hiện hai lỗi nhỏ: từ lặp và âm cuối bị cắt. Ghi timestamp của bản clean, không sửa trực tiếp file gốc.

### Prompt 2 - Các trường cần điền

```
Project folder: D:/Creator/Claude-Workflow/
Title: Build Your First AI Workflow with Claude Code.
Type: tutorial.
Audience and outcome: marketers and nontechnical creators
who want to set up and verify a reusable workflow.
Target runtime: 7–9 minutes; preserve required playback.
Approved script: Script.txt.
Raw headtalk: Headtalk.mp4.
Stage 1 clean headtalk: edit/Headtalk_clean_1.2x_v1.mp4.
Stage 1 maps: edit/ (use the matching Stage 1 reports).
Headtalk status: APPROVED WITH FIXES.

Feedback:
- 00:42 | "those, those" | unintended repeat |
  keep one complete word and a natural join.
- 01:18 | "business needs" | clipped final consonant |
  recover the ending from the raw take.
Preserve unchanged: approved content, speed and pitch.
Refinement approval: APPLY LISTED FIXES AND CONTINUE.

Demo recordings:
- Demo/01-setup.mp4 — raw, silent.
- Demo/02-prompt.mp4 — pre-edited zoom, silent,
  not in exact narration order.
- Demo/03-before.mp4 and Demo/04-after.mp4 —
  actual outputs with sound; preserve comparison playback.

Supporting assets: Assets/UI/, Assets/Prompts/,
Assets/Logos/ (verified sources).
Reference: approved Creator reference library.
Creative direction: modern editorial, integrated
borderless headtalk, legible UI, purposeful motion.
Keep: troubleshooting tip and closing CTA.
Protect: email address, private paths and account details.

Section-specific directions:
- Hook / "Here's what we'll build today":
  brief montage of the outputs, blur teaser details.
- Setup / "Open the project folder":
  use 01-setup.mp4; highlight the real folder selection;
  hide PiP if it covers the control.
- Prompt / "Here is the prompt I'm using":
  verified prompt text and screenshot; animate typing
  and scroll with a readable hold.
- Comparison / "Look at the difference":
  play matching excerpts of the before and after at
  original speed, with original audio; no overlapping
  narration, music or editor SFX.

Topic-specific visuals: folder tree, prompt block,
permission dialog, progress panel, before/after output.
Music: none.
SFX: subtle, selected reveals/actions only.
Protected playback: before/after outputs after comparison cue.
Execution: APPROVE MOTION PREVIEW.
Output: edit/.
Report language: Vietnamese.
```
Nếu bản clean không có lỗi, chỉ đổi `Headtalk status` thành `APPROVED`, `Feedback` thành `NONE`. Không cần gửi prompt refine riêng. Nếu lỗi lớn, chọn `STOP FOR REAPPROVAL` và chỉ tiếp tục khi bản headtalk sửa đã được duyệt.

## 08. Prompt sửa lỗi sau khi xem review
Sau khi đã có bản dựng, không gửi lại yêu cầu edit toàn bộ từ đầu. Dùng mẫu ngắn dưới đây và nêu đúng version cần sửa.

```
Revise [REQUIRED: REVIEW VIDEO / VERSION] in
[REQUIRED: PROJECT FOLDER]. Follow the existing agent rules.
Reuse the existing `video-use` helpers, approved Production Kit, headtalk, timeline, assets, components, and cached render results where valid. Apply targeted fixes using the existing implementation. Do not rebuild the editing pipeline or regenerate unaffected scenes.

Fix only the following issues:
[Timestamp | Problem | Requested fix | Preserve unchanged]

Re-render affected scenes/chunks, recheck adjacent
transitions, audio sync, reading time and related cues.
If speech timing changes, update downstream mappings.
Keep the previous version. Save the next review version
and report the exact changes, QC results and remaining
issues in Vietnamese. Do not redesign unrelated scenes or
mark the result final without human approval.
```
Ví dụ feedback: `01:20 | PiP che nút Accept Edits | Ẩn PiP đến khi thao tác hoàn tất | Giữ zoom, cursor, text và audio hiện tại.`

## 09. Lỗi hay gặp khi sử dụng

| Lỗi | Hậu quả | Cách đúng |
|---|---|---|
| Gửi cả hai prompt cùng lúc | Agent có thể dựng trên lời thoại chưa được duyệt. | Chạy Prompt 1, review, rồi Prompt 2. |
| Ghi timestamp raw khi feedback clean | Sửa nhầm đoạn. | Ghi version và timestamp bản đang xem. |
| Refine headtalk nhưng không cập nhật cue | Animation, demo và âm thanh lệch sau điểm cắt. | Tạo master mới, cập nhật mapping trước scene plan. |
| Cắt lại bản đã duyệt hoặc tăng 1.2x lần hai | Mất nhịp, tốn thời gian. | Feedback NONE thì reuse. |
| Không ghi vai trò/thứ tự/âm thanh demo | Ghép sai thao tác hoặc double audio. | Ghi nguồn thật; UNKNOWN nếu chưa rõ. |
| Chỉ ghi “make it premium” | Visual dễ thành slide chữ và icon lặp. | Nêu mục đích, source, kỹ thuật tham chiếu và motion test. |
| Bắt mọi cảnh có headtalk | PiP che UI. | Cho phép ẩn hoặc đổi layout. |
| Tăng tốc toàn bộ timeline | Demo hoặc audio sample mất điều kiện đánh giá. | Giữ nguyên tốc độ playback. |
| Tự cài lại toolchain | Tốn tài nguyên, có thể hỏng môi trường. | Inspect, reuse, test ngắn, xin phép khi cần. |
| Chỉ tin số đo hoặc contact sheet | Có thể bỏ sót lỗi cắt, chuyển động và âm thanh. | Kiểm tra output thực tế; Human xem/nghe bản review. |
| Render lại mọi thứ sau một lỗi | Mất cache, tạo regression. | Sửa đúng timestamp, rerender vùng ảnh hưởng. |
| Không tận dụng video-use và Production Kit | Agent có thể viết lại những chức năng đã có, gây tốn token, thời gian và phát sinh lỗi mới. | Ưu tiên dùng helper, script và component đã kiểm chứng. Chỉ viết thêm code khi thực sự cần thiết. |

##
