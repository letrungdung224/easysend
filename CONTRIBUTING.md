# Đóng góp / Contributing

## Tiếng Việt

- EasySend cố ý nhỏ gọn: `server.js` chạy bằng Node.js 18+, không thư viện ngoài. Đóng góp nên giữ tính chất đó, hoặc giải thích rõ vì sao cần thêm.
- Không đưa khóa bí mật, dữ liệu cá nhân, file thật của người dùng vào kho hay báo lỗi.
- Báo lỗi qua [mẫu báo lỗi](https://github.com/letrungdung224/easysend/issues/new/choose): ghi trình duyệt, điện thoại/máy tính, các bước lặp lại lỗi, dung lượng file nếu liên quan.
- Sửa nhỏ gửi yêu cầu kéo (pull request — đề nghị gộp thay đổi), một việc một lần, kèm cách kiểm tra: chạy `node server.js`, mở `http://localhost:8787`, quét QR bằng điện thoại cùng Wi-Fi, gửi thử hai chiều.
- Chữ hiển thị cho người dùng giữ song ngữ Tiếng Việt / English.

## English

- EasySend is intentionally small: `server.js` on Node.js 18+, zero dependencies. Keep it that way, or explain clearly why a dependency is needed.
- Never commit secrets, personal data, or real user files.
- Report bugs via the [issue form](https://github.com/letrungdung224/easysend/issues/new/choose) with browser, devices, reproduction steps and file size if relevant.
- Send small pull requests, one change at a time, with a re-check: run `node server.js`, open `http://localhost:8787`, scan the QR with a phone on the same Wi-Fi, send both ways.
- Keep user-facing text bilingual Vietnamese / English.
