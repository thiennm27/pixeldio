# Pixeldio

<p>
  <a href="https://github.com/thiennm27/pixeldio/releases"><img src="https://img.shields.io/github/v/release/thiennm27/pixeldio" alt="Release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License"></a>
</p>

<a href="README.md">English</a> · <b>Tiếng Việt</b> · <a href="README.zh-CN.md">简体中文</a>

Bộ kỹ năng (skill) mã nguồn mở giúp Claude, Codex và các trợ lý AI khác làm video, GIF và ảnh pixel art. Bạn tả cảnh, trợ lý vẽ cảnh đó bằng code, kèm phụ đề, nhạc và tiếng động nếu bạn muốn.

<img src="assets/banner.png" alt="Người nuôi ong, DJ neon và hiệp sĩ, ba phong cách pixel art" width="100%">

## Tính năng

- Video ngắn (MP4) nhiều cảnh, có phụ đề, nhạc và tiếng động
- Ảnh động GIF, ảnh tĩnh, sprite sheet và icon app
- Ba phong cách: 16-bit ấm áp, neon cyberpunk, giả tưởng u tối
- Ba độ mịn, từ 720p đến 4K, ngang, dọc hoặc vuông
- Chữ tiếng Việt có dấu, tiếng Anh, tiếng Trung và các ngôn ngữ dùng chữ Latinh
- Mọi thứ vẽ bằng code, nên đổi một màu hay dịch một biển hiệu mà phần còn lại giữ nguyên
- Không cần đăng ký hay trả tiền cho dịch vụ tạo ảnh nào

<p align="center"><img src="assets/film.gif" alt="Cùng một đoạn phim bằng tiếng Anh, tiếng Việt và tiếng Trung" width="820"><br><sub>Một đoạn phim, ba ngôn ngữ. Chỉ file chữ thay đổi.</sub></p>

## Cài đặt

### App Claude và claude.ai

Mở **Customize > Plugins > Add > Add marketplace**, nhập `thiennm27/pixeldio`, rồi thêm **Pixeldio**.

### Claude Code

```
/plugin install pixeldio --marketplace thiennm27/pixeldio
```

### Codex

Dán câu này vào khung chat, trong app ChatGPT trên máy tính hoặc Codex CLI:

```
Use $skill-installer to install the skill from https://github.com/thiennm27/pixeldio/tree/main/skills/pixeldio
```

### Cursor, Antigravity, GitHub Copilot và các trợ lý khác

```
npx skills add thiennm27/pixeldio
```

Lệnh sẽ hỏi bạn muốn cài cho trợ lý nào. Với Grok Build, chép `skills/pixeldio` vào `~/.grok/skills/`.

> [!NOTE]
> Nơi trợ lý chạy code cần có Node.js 18 trở lên, và [`ffmpeg`](https://ffmpeg.org) nếu làm video. Pixeldio được thử nhiều nhất trên Claude.

## Cách dùng

Nhờ bằng lời thường:

```
Làm phim pixel art 15 giây về tiệm bánh của tôi, bằng tiếng Việt và tiếng Anh
```

```
Vẽ GIF lặp một con cáo đi giữa lá rơi, khung vuông
```

```
Vẽ icon app: con cú buồn ngủ cầm đèn lồng
```

Nếu bạn chưa nói loại sản phẩm, kích thước, độ mịn hay ngôn ngữ, trợ lý sẽ hỏi trước khi vẽ. Với phim, bạn được xem trước khung hình của mọi cảnh. Muốn sửa thì nhờ ngay trong cuộc trò chuyện đó: "đổi ô sang màu đỏ", "cho tôi bản 4K".

[Hướng dẫn](docs/guide.vi.md) có thêm câu mẫu, các lựa chọn và cách xử lý lỗi thường gặp.

## Ví dụ

### Phong cách

| Ấm áp | Neon | U tối |
|:---:|:---:|:---:|
| ![Dắt chó đi dạo dưới mưa](assets/cozy.gif) | ![Quầy ăn trong thành phố neon](assets/neon.gif) | ![Nhà nguyện đổ nát trong đêm](assets/dark.gif) |

### Độ mịn

| Thô | Vừa | Mịn |
|:---:|:---:|:---:|
| ![Thô](assets/detail-coarse.png) | ![Vừa](assets/detail-medium.png) | ![Mịn](assets/detail-fine.png) |

### Có và không có Pixeldio

Claude Sonnet 5.6 nhận cùng một đề bài hai lần: phim 15 giây về một tiệm bánh nhỏ. Mỗi bên chạy một lần, mức suy luận medium, không chỉnh lại.

| Có Pixeldio | Không có |
|:---:|:---:|
| ![Có Pixeldio](assets/with.gif) | ![Không có](assets/without.gif) |

## Giới hạn

- Pixeldio vẽ mới các cảnh nhìn ngang, không biến ảnh chụp thành pixel art.
- Cảnh hành động nhanh và phức tạp còn khó làm.
- Trợ lý không nghe được nhạc, nên bạn hãy nghe thử phim trước khi chia sẻ.
- Chữ ngoài hệ Latinh và chữ Trung cần thêm [một file chữ](skills/pixeldio/code/letters/README.md).

## Đóng góp

Rất mong nhận báo lỗi, ngôn ngữ mới và phong cách mới. Xem [CONTRIBUTING.md](CONTRIBUTING.md).

## Giấy phép

[MIT](LICENSE). Mẫu chữ Trung lấy từ [Fusion Pixel Font](https://github.com/TakWolf/fusion-pixel-font), giấy phép SIL Open Font License 1.1, xem [NOTICE.md](NOTICE.md).
