# Kênh ref style: mẫu cho phần EDIT video

CEO chọn 3 kênh (08/12/2026): **Ben AI** (@BenAI92), **kaye.creatives** (@Kaye.creates), **Jason Lee** (@jasonleefinance).

**Chỉ dùng cho phần edit video:** bố cục, cách dựng, nhịp cắt, motion, hình ảnh minh họa, cách đưa UI và demo lên màn hình.
**Không dùng cho** chọn chủ đề, nội dung, script, hook, tiêu đề. Chủ đề lấy từ các kênh research (`../../nghien-cuu-chu-de/references/kenh-youtube.md`); script theo `../../viet-script/references/giong-va-cau-truc.md`.

Kênh AI Fire hiện chưa viral nên không lấy video AI Fire làm mẫu dựng.

## Dùng ở đâu

- **Prompt 2 (edit video):** trường `Reference` điền 3 kênh này cùng các file mẫu trong `Documents/AIFire/Video Projects/_reference/production-kit/Reference/` (nếu có). Mục 4 của Prompt 2 (Visual language) dùng các video này làm chuẩn chất lượng: học nguyên tắc, không chép đồ họa, branding hay chuỗi cảnh.
- **Edit plan trong `Editing_Notes.md`** (bước viết script): cột "Mô tả visual" ghi đoạn nào dựng theo kỹ thuật nào dưới đây.

## Kỹ thuật dựng (xem từ video Ben AI, file gốc trong `production-kit/Reference/`)

- Mặt người nói xuất hiện gần như suốt video: toàn màn hình ở đoạn nhận định, thu nhỏ ở bên phải/góc dưới phải khi có UI. Khớp với 4 bố cục headtalk của Prompt 2 (fullscreen, integrated, side-by-side, demo + PiP).
- Nền sáng màu kem có lưới mờ; screenshot UI thật đặt trên nền, zoom vào đúng chỗ đang nói, highlight chữ quan trọng.
- Sơ đồ, thẻ minh họa đơn giản dựng lại từ khái niệm (nhóm chat, orchestrator → thread).
- Thẻ chương dạng "06 / 07 New slash commands" có thanh tiến độ.
- Chèn đoạn trích tài liệu chính thức khi người nói nhắc "Anthropic công bố…".
- So sánh V1 → V2 hoặc AI với người: hai bản đặt cạnh nhau cùng khung, cùng điều kiện.

## Lưu ý

- Nền mặc định của Prompt 2 là #141413 (nền edit). Nền sáng kiểu Ben AI là lựa chọn theo cảnh, không bắt buộc; ghi rõ trong `Creative direction` nếu muốn dùng.
- Muốn xem số liệu mới của 3 kênh: tạo file .md chỉ có 3 dòng `- @BenAI92`, `- @Kaye.creates`, `- @jasonleefinance` rồi chạy `../../nghien-cuu-chu-de/scripts/youtube-outliers.mjs --channels <file đó> --out <file .json>`. Số liệu này chỉ để chọn video mẫu xem cách dựng, không dùng để chọn chủ đề.
