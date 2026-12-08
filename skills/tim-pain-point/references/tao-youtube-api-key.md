# Tạo YouTube API key (miễn phí, khoảng 5 phút)

Key dùng để agent đọc comment công khai trên YouTube qua YouTube Data API v3, cách chính thức của Google. Hạn mức miễn phí 10.000 đơn vị mỗi ngày; một lượt tìm pain point dùng khoảng 210–220 đơn vị. **Không cần thẻ thanh toán**: không bật billing thì không bao giờ bị tính tiền.

Mỗi người tự tạo và tự lưu key trên máy mình. Không gửi key qua chat, không dán vào Claude, không lưu vào thư mục dự án hay repo.

## 1. Tạo project và bật API

1. Mở https://console.cloud.google.com/ và đăng nhập bằng tài khoản Google công ty.
2. Thanh trên cùng → chọn project → **New Project**. Đặt tên `aifire-youtube-research` → **Create**. Chọn project vừa tạo.
3. Menu bên trái → **APIs & Services** → **Library**. Tìm **YouTube Data API v3** → **Enable**.

## 2. Tạo key

1. **APIs & Services** → **Credentials** → **Create credentials** → **API key**.
2. Bấm **Edit API key** (hoặc tên key vừa tạo):
   - **API restrictions** → **Restrict key** → chỉ tích **YouTube Data API v3** → **Save**.
   - Giới hạn này giúp key bị lộ cũng không dùng được cho dịch vụ khác.
3. Copy key (chuỗi bắt đầu bằng `AIza…`).

## 3. Lưu key trên máy (Windows)

Mở PowerShell, chạy 2 lệnh dưới. Lệnh thứ hai sẽ hỏi key: dán key vào rồi Enter. Làm khi không chia sẻ màn hình, vì key hiện ra lúc dán.

```powershell
New-Item -ItemType Directory -Force "$HOME\.aifire" | Out-Null
Read-Host "Dán YouTube API key" | Set-Content -NoNewline -Encoding ascii "$HOME\.aifire\youtube-api-key.txt"
```

Kiểm tra: trong Claude gõ "tìm pain point cho chủ đề <…>". Nếu báo "API key không hợp lệ" hoặc "chưa bật YouTube Data API v3", xem lại bước 1–2.

## Khi có sự cố

- **Hết hạn mức hôm nay:** chờ hạn mức đặt lại lúc 0h giờ Thái Bình Dương (~14–15h giờ Việt Nam).
- **Nghi key bị lộ:** vào Credentials → xóa key cũ → tạo key mới → lưu lại theo bước 3.
- **Đổi máy:** làm lại bước 3 trên máy mới (dùng lại key cũ được).
