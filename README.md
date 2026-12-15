# EasySend

Gửi chữ, ảnh và file giữa máy tính và điện thoại qua mã QR, ngay trên trình duyệt.
Send text, images and files between your computer and phone with a QR code, right in the browser.

## Cách dùng / How to use

Yêu cầu: [Node.js](https://nodejs.org) 18 trở lên. Không cần cài thêm thư viện nào.
Requires Node.js 18+. No dependencies to install.

```bash
node server.js
```

1. Trên máy tính, mở `http://localhost:8787`.
2. Quét mã QR trên màn hình bằng điện thoại (cùng Wi-Fi) để vào cùng phòng.
3. Gửi chữ, dán ảnh, kéo thả file — hai chiều, hiện ngay lập tức.

1. On your computer, open `http://localhost:8787`.
2. Scan the QR code with your phone (same Wi-Fi) to join the room.
3. Send text, paste images, drag & drop files — both ways, instantly.

Đổi cổng / Change port: `PORT=9000 node server.js`

## Tính năng / Features

- Gửi chữ và đường link, bấm một nút để chép lại / Text & links with one-tap copy
- Dán ảnh từ bộ nhớ tạm (Ctrl+V) / Paste images from clipboard
- Kéo thả file, tối đa 100 MB mỗi file / Drag & drop files, up to 100 MB each
- Mã phòng 6 số + mã QR / 6-digit room code + QR code
- Song ngữ Tiếng Việt / English
- Không tài khoản, không cài ứng dụng trên điện thoại / No account, no phone app needed

## Riêng tư / Privacy

- Chạy hoàn toàn trong mạng nhà bạn; dữ liệu không đi qua máy chủ bên ngoài.
- File chỉ giữ trong bộ nhớ máy tính, phòng tự xóa sau 24 giờ, tắt chương trình là mất hết.
- Ai có mã phòng và cùng mạng Wi-Fi đều vào được phòng — đừng chia sẻ mã cho người lạ.

- Runs entirely on your home network; data never leaves it.
- Files live in memory only; rooms auto-delete after 24 hours and vanish when the program stops.
- Anyone with the room code on the same Wi-Fi can join — do not share the code with strangers.

## Giấy phép / License

MIT — xem [LICENSE](LICENSE).
