PROMPT 5A
Act as a senior motion designer, creative developer, and Remotion engineer.
Build the first complete animated commercial for AI Fire Academy using our existing Remotion project and approved production storyboard.
Work autonomously through the production and validation stages below. Complete them within this task rather than stopping for approval after each routine implementation step.
1. Production sources
Our working directory is the existing AI-Fire-Video-Course folder.
Before implementation, read and inspect:
* 01-Brand Kit/Brand Video Rules.md
* 03-Campaign Brief/academy-brief.md
* 03-Campaign Brief/Academy-Production-Storyboard.md
* The revised v2 styleframes and supporting files in 06-Tool Tests/Lesson-04-Styleframes/
* 05-Audio/academy-voiceover-v2.mp3 and its corresponding settings file
* The existing Remotion project in 07-Remotion Project/aifirevideo
Use the approved storyboard as the primary authority for the commercial's narrative, composition, motion choreography, asset selection, scene timing, and transitions. Use Brand Video Rules.md as the authority for brand requirements.
Inspect the actual styleframe images and required product assets rather than relying only on their filenames or descriptions.
Preserve our approved creative concept, The Through-Line. Do not brainstorm alternative concepts or rewrite the approved commercial script.
2. Implementation scope
Create a new composition named AcademyCommercial in the existing Remotion project.
Specifications:
* Resolution: 1920 × 1080
* Frame rate: 30 fps
* Duration: 1,356 frames / 45.20 seconds
* Approved narration: Maisie v2, 26.00 seconds
* Six scenes with the exact scene ranges defined in the storyboard
Preserve the existing BrandPreview composition and working project configuration.
Reuse the existing brand configuration, font-loading logic, and relevant components wherever practical. Inspect their actual implementation before making changes.
Keep campaign-specific content, timing, asset references, and creative decisions separate from shared brand configuration.
Organize the implementation into manageable scene components with a shared timeline and reusable visual components where appropriate. Avoid unnecessary abstraction or introducing dependencies simply for convenience.
Use deterministic, frame-driven animation that behaves consistently during preview, seeking, and rendering.
3. Establish the audio and timeline first
Verify the approved audio file and storyboard timing map.
Copy the approved narration into the project's media directory without modifying the source file.
Implement the six narration passages using the source and video frame ranges in Section B3 of the storyboard.
Preserve the original spoken wording, playback speed, natural speech boundaries, and existing pauses. Do not count source pauses twice when adding visual-only time.
Keep all six scenes and their transitions synchronized with the master timeline.
Where storyboard transitions overlap scene boundaries, ensure the outgoing and incoming elements remain available for the complete transition without duplication, flicker, or blank frames.
Verify the appropriate audio-trimming implementation against the installed Remotion version.
Do not invent word-level alignment or claim to have listened to the narration if that capability is unavailable.
Music, sound effects, and final audio mixing are outside this lesson's scope. Preserve their planned cue frames for the next production stage.
4. Implement the approved visual direction
Build all six scenes using the latest approved storyboard, including its instructor revisions.
Pay particular attention to:
The Cut
Preserve the aligned typographic wall, restrained pressure-building scale movement, orange hairline, decisive diagonal cut, and brand reveal.
Maintain the approved geometry and avoid fragmented or unnecessarily distorted typography.
Academy Introduction
Use the approved product framing and clean editorial hierarchy. Give the product name and genuine imagery sufficient reading time.
The Reading Band
Use generic AI-related editorial fragments to represent scattered information.
Reveal the genuine curriculum in its correct order. Preserve the two featured lessons and their intended reading holds.
Never use disorganized Academy materials to represent the problem.
Inside the Courses
Prototype the dimensional product stage early in production.
Establish convincing depth, controlled perspective, clear foreground and background relationships, accurate ribbon layering, and a dominant hero product asset.
Keep the course imagery readable once the main movement resolves.
The Door
Reconstruct the recognizable geometry of the opening wall.
Build the doorway payoff using the storyboard's intended motion and synchronize the reveal with the approved narration.
Brand Resolution
Preserve the proposition, official logo, product name, and approved CTA. Maintain a clear hierarchy and a readable closing hold.
Throughout the commercial, follow the specific motion choreography and timing already documented in the storyboard.
[cut off here: this tool result is too long to check for sensitive data, so what follows is left out. Read a smaller part.]

[Bản sao dừng ở đây. Phần còn lại của Prompt 5A (mục 5 Assets, 6 Validation, 7 Deliverables) và toàn bộ Prompt 5B nằm trong Google Doc "Lesson 5: Build Your Branded Commercial in Remotion", tab Prompt.]

Tóm tắt khuôn mẫu của hai prompt này (để tái sử dụng):
- Mở bằng vai trò ("Act as a senior motion designer, creative developer, and Remotion engineer").
- Nêu nguồn sự thật: file nào là authority cho cái gì (storyboard cho nhịp và bố cục, Brand Video Rules cho thương hiệu).
- Phạm vi: thông số (1920×1080, 30 fps, số khung), giữ nguyên composition cũ, tách dữ liệu chiến dịch khỏi cấu hình thương hiệu.
- Ràng buộc asset: chỉ dùng asset đã được duyệt quyền, ghi rõ danh sách được phép; asset lấy từ web phải lưu local và ghi nguồn.
- Bắt buộc tự kiểm: code check, render still full-res ở các điểm chuyển cảnh rủi ro, kiểm trạng thái trung gian của chuyển động; không được nói "đã kiểm" nếu không xem được output.
- Deliverables cụ thể + nơi lưu + không ghi đè bản trước (V1 giữ nguyên, V2 tên riêng).
- Điểm dừng rõ ràng: dừng sau khi giao bản review, không tự làm nhạc/SFX/master; chỉ ngắt khi có blocker thật.
- Prompt sửa (5B): nêu vấn đề cụ thể theo từng scene, giữ phần đã chạy tốt, không dựng lại từ đầu.
