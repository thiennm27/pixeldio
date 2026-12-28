# Hướng dẫn

[English](guide.md) · **Tiếng Việt** · [简体中文](guide.zh-CN.md)

Bạn cứ nói chuyện với trợ lý như bình thường. Trang này cho biết bạn có thể nhờ những gì.

## Hình đầu tiên

```
Vẽ pixel art một quán cà phê đêm mưa
```

Trước khi vẽ, bạn được hỏi tối đa bốn câu ngắn: loại sản phẩm, kích thước, độ mịn và ngôn ngữ. Trả lời kiểu `1a 2b 3b 4a`, hoặc `ok` để lấy các gợi ý. Nói "tùy bạn" nếu muốn bỏ qua.

## Bạn được chọn gì

| Mục | Lựa chọn |
|---|---|
| Loại sản phẩm | Hình tĩnh, GIF lặp, phim ngắn có phụ đề và nhạc (MP4) |
| Kích thước | 720p, Full HD, 1440p, 4K; ngang, dọc, vuông; icon app |
| Độ mịn | Thô (ô to, kiểu 8-bit), vừa, mịn |
| Phong cách | Ấm áp, neon, u tối |
| Ngôn ngữ | Tiếng Trung, hoặc mọi ngôn ngữ dùng chữ Latinh; làm nhiều thứ tiếng một lúc được |

Mục nào bạn đã nói sẵn thì không bị hỏi lại.

## Những câu nhờ hiệu quả

- `Phim 15 giây giới thiệu tiệm bánh của tôi, nhạc ấm áp, tiếng Việt và tiếng Anh, 4K`
- `GIF lặp một con cáo đi giữa lá rơi, khung vuông`
- `Phố neon có quầy mì, độ mịn cao, làm hình nền điện thoại`
- `Icon app: con cú buồn ngủ cầm đèn lồng`

Hãy nói trong cảnh có gì, chuyện gì xảy ra và bạn dùng ở đâu. Màu sắc và cách vẽ cứ để trợ lý lo.

## Sửa sau khi vẽ

Ở lại đúng cuộc trò chuyện đó và nhờ sửa:

- `Đổi chiếc ô sang màu đỏ`: phần còn lại giữ nguyên.
- `Làm thêm bản tiếng Anh`: chỉ thêm một file chữ.
- `Cho tôi bản 4K`: chạy lại đúng code cũ.

Sửa nhỏ tốn ít hơn vẽ mới nhiều, nên hãy sửa thay vì làm lại từ đầu.

## Làm phim

1. Bạn nhận trước một bảng khung hình của mọi cảnh. Hãy duyệt câu chuyện ở bước này.
2. Sau đó phim mới được dựng. Trợ lý không nghe được âm thanh, nên bạn tự nghe nhạc nhé.

Phim 10 đến 20 giây, 3 đến 6 cảnh là đẹp nhất.

## Khi gặp trục trặc

| Bạn thấy | Cách xử lý |
|---|---|
| Vẽ luôn mà không hỏi | Xem Pixeldio đã cài và đang bật chưa, rồi mở cuộc trò chuyện mới |
| Không có MP4 | Nơi trợ lý chạy code thiếu ffmpeg. Bạn sẽ nhận GIF thay thế |
| Không chạy được gì | Nơi đó thiếu Node.js. Bản 18 trở lên là đủ |
| Dấu `?` thay cho chữ | Loại chữ đó chưa có sẵn. Bạn có thể [tự thêm](../skills/pixeldio/code/letters/README.md) |
| Hình chưa đẹp | Thử model mạnh hơn, hoặc bớt đồ vật trong cảnh |

## Cập nhật hoặc gỡ

- **App Claude:** trong **Customize > Plugins**, bấm **Check for updates** ở marketplace, hoặc bật **Sync automatically**. Nút **Remove** nằm trong menu của plugin.
- **Cài bằng `npx skills`:** `npx skills update`, `npx skills remove pixeldio`.

## Riêng tư

Pixeldio chỉ gồm hướng dẫn và code vẽ. Nó không kết nối dịch vụ nào và không lưu gì.
