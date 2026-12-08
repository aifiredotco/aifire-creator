VII. Tổng hợp hướng dẫn demo click-by-click cho toàn bộ Lesson 5
Sau khi xem xét V2, mình muốn đóng toàn bộ phạm vi production của Lesson 5 tại đây. Không thêm prompt, không yêu cầu generate lại commercial.
Cấu trúc demo cuối cùng như sau.
Demo 1 — Build Your First Commercial
Mục tiêu: Chuyển storyboard từ Lesson 4 thành một commercial có thể preview trong Remotion.
Phần A — Setup và gửi Master Production Prompt
1. Mở Claude Code.
2. Quay lại session đã sử dụng trong Lesson 4.
3. Kiểm tra working directory hiện tại.
4. Chọn Opus.
5. Chọn High effort.
6. Chọn Accept Edits.
7. Paste Master Production Prompt 5A.
8. Gửi prompt.
Bạn đã thực hiện phần này, nên sử dụng footage hiện có. Không cần quay lại.
Khi edit, chỉ highlight các nội dung quan trọng trong prompt: production sources, timeline, scene organization, validation và deliverables.
Phần B — Claude tự kiểm tra và sửa lỗi
Sử dụng footage Claude build commercial và tự xử lý các vấn đề đã phát hiện.
Ưu tiên ba tình huống:
Tình huống
Kiến thức giảng dạy
TypeScript và ESLint pass nhưng render vẫn có visual defects
Phân biệt code validation và visual validation
Curriculum text quá nhỏ và ribbon che headline
Readability và visual hierarchy
Doors biến mất đột ngột
Transition continuity
Không cần quay hoặc đọc từng terminal log.
Phần C — Mở deliverables
1. Mở File Explorer.
2. Truy cập:
F:\AI-Fire-Video-Course\06-Tool Tests\Lesson-05-First-Cut
3. Chỉ vào file V1 review preview.
4. Mở Academy-First-Cut-Production-Report.md.
5. Scroll qua validation results.
6. Mở thư mục stills.
7. Mở thử một vài full-resolution frames.
Takeaway
Giải thích lý do Claude render preview 960 × 540 trong khi commercial có composition 1920 × 1080.
Draft preview giúp kiểm tra pacing và movement với chi phí xử lý thấp hơn, còn full-resolution stills phù hợp để kiểm tra typography, clipping và image quality.
Demo 2 — Understand & Navigate Remotion Studio
Mục tiêu: Học viên biết cách truy cập project, tự review animation và xác định chính xác phần cần sửa.
Phần A — Khởi động lại Studio
1. Giải thích Claude đã dừng local server sau khi hoàn thành validation.
2. Mở File Explorer.
3. Truy cập:
F:\AI-Fire-Video-Course\07-Remotion Project\aifirevideo
4. Click vào address bar.
5. Nhập cmd.
6. Nhấn Enter.
7. Chạy lệnh:
npm run dev
8. 
Mở localhost theo địa chỉ terminal hiển thị.
9. Giữ terminal hoạt động.
Takeaway: Project vẫn được lưu trên máy. Việc server dừng không làm mất video source hay animations.
Phần B — Composition và video specifications
1. Click BrandPreview.
2. Click AcademyCommercial.
3. Chỉ vào Composition Config bên phải.
4. Giải thích width, height, duration và frame rate.
5. Giải thích một project có thể chứa nhiều compositions dùng chung brand configuration.
Nếu Studio hiện 00:45.06, giải thích đây là 45 giây và 6 frames, tương đương 45.20 giây ở 30 fps.
Phần C — Timeline và frame navigation
1. Click Play.
2. Pause video.
3. Di chuyển playhead đến khoảng 6 giây.
4. Kiểm tra The Cut.
5. Di chuyển tới khoảng 25 giây để xem product showcase.
6. Di chuyển tới khoảng 35 giây để xem The Door.
7. Dùng Previous Frame hoặc Next Frame để kiểm tra một đoạn chuyển động ngắn.
8. Chỉ vào timestamp và frame number ở góc dưới bên trái.
Takeaway: Khi feedback cho Claude, sử dụng scene name, timestamp hoặc frame number để xác định đúng phạm vi cần chỉnh sửa.
Phần D — Cảnh báo khi chỉnh sửa shared sequences
Sử dụng footage warning bạn đã quay.
Delete sequence?
This sequence is programmatically duplicated 8 times in the code. Deleting removes all instances. Continue?
Cancel
Delete
Minh họa thông báo thực tế đã xuất hiện trong project.
1. Chọn sequence trên timeline.
2. Nhấn Delete để hiển thị cảnh báo.
3. Giải thích sequence được tạo lặp lại qua code.
4. Click Cancel.
5. Quay lại commercial preview.
Takeaway: Nếu chỉ cần sửa một instance cụ thể, nên chỉ định đúng scene và phạm vi thay đổi cho Claude. Thao tác trực tiếp trên shared code có thể ảnh hưởng nhiều instances cùng lúc.
Phần này rất đáng giữ vì nó giúp học viên tránh một lỗi thao tác thực tế.
Demo 3 — Review the First Cut
Mục tiêu: Dạy học viên đánh giá output dưới góc nhìn người xem và khách hàng tiềm năng.
Phần A — Playback V1
1. Mở AcademyCommercial-first-cut-review-960x540.
2. Play từ đầu đến cuối.
3. Giữ nguyên voiceover gốc.
4. Không thêm nhạc vào commercial preview khi edit lesson.
Bạn có thể sử dụng trực tiếp video file trong quá trình edit, không cần record lại màn hình.
Phần B — Personal creative review
Không cần dựng comparison với reference như đề xuất trước đó.
Hãy nhận xét tự nhiên dựa trên ba góc nhìn đã thống nhất:
Góc nhìn
Nhận xét chính
Người xem
Video khá tĩnh, khó giữ sự chú ý
Khách hàng
Chưa thấy đủ hình ảnh khóa học và sản phẩm
Người có kinh nghiệm motion design
Chuyển động giống presentation, thiếu chiều sâu và visual rhythm
Nhắc ngắn đến sự khác biệt với creative references đã chuẩn bị từ đầu.
Ở đây cũng cần giải thích rằng chúng ta chưa bổ sung background music và sound effects vì chúng thuộc giai đoạn refinement.
Takeaway
Successful rendering chưa đảm bảo successful communication.
Khi review một marketing video, học viên cần kiểm tra xem họ có hiểu sản phẩm, cảm nhận được thông điệp và muốn tiếp tục xem hay không.
Demo 4 — Improve Product Representation
Mục tiêu đã điều chỉnh: Khôi phục product imagery, mở rộng nguồn tài nguyên và cải thiện production baseline.
Phần A — Gửi Prompt 5B
1. Quay lại Claude Code session hiện tại.
2. Giữ Opus, High effort và Accept Edits.
3. Hiển thị Prompt 5B đã thực hiện.
4. Highlight yêu cầu về asset clearance, official website access, product representation và visual improvements.
5. Sử dụng footage gửi prompt hiện có.
Không cần đọc toàn bộ prompt hoặc thực hiện lại.
Phần B — Website asset sourcing
Sử dụng footage Claude truy cập website, tìm kiếm course covers và xác định các nguồn tài nguyên.
Tập trung vào những việc thực sự xảy ra:
* Claude tìm được Google cover từ courses page.
* Personal Brand Playbook không xuất hiện trên các public pages đã kiểm tra.
* Claude sử dụng crop từ local course-library screenshot.
* Các assets được đưa vào project dưới dạng local files.
* Nguồn được ghi lại trong Web-Sourced-Asset-Log.md.
Takeaway: Nếu học viên đã có website, có thể tận dụng website như một nguồn tài nguyên bổ sung cho commercial. Tuy nhiên, cần xác nhận quyền sử dụng và lưu tài nguyên locally để project không phụ thuộc vào URL trực tiếp.
Phần C — Review V2 response
Scroll qua những phần sau trong final response:
1. Main creative changes.
2. Assets.
3. Checks.
4. Files created.
Không cần trình bày chi tiết mọi lỗi nhỏ, quá trình render lại hoặc vấn đề dung lượng ổ C.
Phần D — Mở V2
1. Truy cập thư mục 06-Tool Tests\Lesson-05-First-Cut.
2. Mở Academy-V2-Change-Report.md.
3. Mở AcademyCommercial-V2-review-960x540.
4. Play toàn bộ commercial.
5. Giữ lại V1 và V2 để so sánh.
Phần E — Before-and-after review
Chỉ cần sử dụng hai đoạn so sánh:
Timestamp
Nội dung
10–13s
Academy introduction với course imagery
23–29s
Inside the Courses với genuine thumbnails và library landing
Không cần so sánh toàn bộ hai commercial vì mức độ cải thiện motion chưa đủ rõ để việc đó mang lại thêm giá trị.
Demo 4 — Lời thoại kết luận dự kiến
Looking at our revised version, I'm much happier with the way the Academy is represented. We've brought in real course artwork, supplemented our existing assets with resources from our website, and given viewers a clearer idea of what the Academy offers.
That said, the motion still feels a little too basic for the kind of commercial I'm aiming for.
Claude can inspect rendered frames and analyse the code behind our animations, but in this workflow, it can't experience the movement in continuous playback the way we can.
So, rather than sending another general prompt asking for a more dynamic video, I'd like to take a different approach to refining our motion in the next lesson.
We've now got a working commercial with our actual product imagery, narration, and an editable project to build on.
Đoạn này sẽ giúp học viên hiểu đúng kết quả Prompt 5B. Chúng ta không cố thuyết phục họ rằng một output chưa đẹp đã trở nên chuyên nghiệp.
VIII. Recording checklist — Chốt toàn bộ Lesson 5
Lesson 5 — Final footage checklist
0/15
Demo 1 — First Cut Production
Setup Claude Code và gửi Prompt 5A
Claude self-validation và visual fixes
Final response V1
Production report và diagnostic stills
V1 full playback
Demo 2 — Remotion Studio
Khởi động Studio bằng CMD
Composition selector và Config
Timeline, playhead và frame navigation
Delete sequence warning và Cancel
Demo 3 — Creative Review
Giữ file V1 để sử dụng trong phần review cá nhân
Demo 4 — Production Corrections
Footage gửi Prompt 5B
Website asset sourcing
Claude final response và V2 change report
V2 full playback
Giữ V1 và V2 để edit before-and-after
IX. Thời lượng Lesson 5 — Điều chỉnh để không lặp lại Lesson 4
Section
Target duration
Introduction
0:25
Demo 1 — Master prompt và production
1:40
Self-validation và production tips
0:45
Demo 2 — Remotion Studio
1:45
Demo 3 — V1 playback và creative review
1:35
Demo 4 — Prompt 5B và website assets
1:05
V1–V2 comparison và remaining limitations
1:00
Outro
0:25
Total
8:40
Mình sẽ đặt mục tiêu khoảng 1,050–1,200 từ narration ở tốc độ 169 WPM, dành phần thời lượng còn lại cho thao tác và video playback. Đây là editing budget dự kiến, chưa phải thời lượng đã được kiểm chứng bằng final script.
Không cần chiếu toàn bộ V1 và V2 trong lesson. Chọn những đoạn có giá trị minh họa cao nhất và cung cấp video đầy đủ dưới dạng lesson resource nếu phù hợp.
X. Đánh giá khắt khe về định hướng course hiện tại
Nếu mình là một người bỏ tiền ra mua khóa học này, vấn đề khiến mình lo ngại nhất không phải Lesson 4 dài hơn bình thường.
Vấn đề lớn nhất là sự chênh lệch giữa chất lượng commercial mà course muốn hướng tới và chất lượng commercial thực tế sau rất nhiều công đoạn production.
Chúng ta đã đầu tư nhiều vào planning, asset preparation, prompt engineering, storyboard, validation và version management. Những phần đó có giá trị, nhưng học viên mua một course về branded marketing videos cuối cùng vẫn cần nhìn thấy một video đủ hấp dẫn.
Mình sẽ điều chỉnh ưu tiên của những lesson còn lại như sau:
Lesson
Trọng tâm
Lesson 4
Hoàn thành pre-production, xử lý độ dài bằng editing
Lesson 5
Xây dựng working commercial và kiểm soát project
Lesson 6
Ưu tiên chất lượng motion và sound thực tế, thử nghiệm trước khi full render
Lesson 7
QA và final delivery
Lesson 8
Chứng minh khả năng tái sử dụng workflow với Newsletter commercial
Nếu Lesson 6 vẫn chưa thể tạo ra motion đủ thuyết phục, mình sẽ không khuyến nghị giữ nguyên creative execution chỉ vì chúng ta đã đầu tư nhiều thời gian vào nó. Khi đó, chúng ta cần sẵn sàng đơn giản hóa hoặc thay đổi choreography, thậm chí thiết kế lại một số scenes trong phạm vi brand và campaign đã duyệt.
Hiện tại, Lesson 5 có thể kết thúc ở V2. Bạn không cần gửi thêm prompt hay render lại bất kỳ phiên bản nào cho lesson này. Chỉ cần hoàn tất footage còn thiếu trong checklist, giữ nguyên các deliverables và chuyển sang phương pháp motion refinement mới ở Lesson 6.
