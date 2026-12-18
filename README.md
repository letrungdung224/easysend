![EasySend — gửi chữ, ảnh, file giữa máy tính và điện thoại qua mã QR](assets/cover.svg)

![License](https://img.shields.io/badge/license-MIT-blue) ![GitHub stars](https://img.shields.io/github/stars/letrungdung224/easysend?style=flat) ![Author](https://img.shields.io/badge/author-L%C3%AA%20Trung%20D%C5%A9ng-teal)

[EnterFun — www.enterfun.app](https://www.enterfun.app) · [GitHub @letrungdung224](https://github.com/letrungdung224) · [Báo lỗi / Report a bug](https://github.com/letrungdung224/easysend/issues/new/choose) · [Đóng góp / Contributing](CONTRIBUTING.md)

# EasySend — Gửi chữ, ảnh, file giữa máy tính và điện thoại qua mã QR


![EasySend hoạt động thế nào / How EasySend works](assets/demo.svg)

**EasySend là công cụ gửi chữ, ảnh và file hai chiều giữa máy tính và điện thoại.** Mở trang trên máy tính, quét mã QR bằng điện thoại để vào cùng một phòng, rồi gửi qua lại ngay lập tức — không cần tài khoản, không cần cài ứng dụng trên điện thoại, không cần cáp, không cần gửi qua Zalo hay thư điện tử.

**EasySend sends text, images and files both ways between your computer and your phone.** Open the page on your computer, scan the QR code with your phone to join the same room, and send things back and forth instantly — no account, no phone app, no cable, no emailing files to yourself.

## Dùng thử ngay / Try it now

👉 **https://www.enterfun.app/tools/easysend**

Bản trên EnterFun dùng ngay trên trình duyệt, không cần cài đặt.
The EnterFun version runs right in your browser — nothing to install.

## Dung lượng tối đa / Maximum file size

| | Tiếng Việt | English |
|---|---|---|
| **Bản trên EnterFun (dùng ngay)** | **Tối đa 20 MB mỗi file** | **Up to 20 MB per file** |
| **Bản mã nguồn này (tự chạy)** | **Tối đa 100 MB mỗi file** | **Up to 100 MB per file** |
| Chữ / đường link | Tối đa khoảng 200 KB mỗi lần gửi | Up to about 200 KB per message |
| Ảnh | Gửi như file, theo giới hạn của từng bản ở trên | Sent as a file, within each version's limit above |

File lớn hơn giới hạn sẽ bị từ chối. Đã kiểm tra thật trên EnterFun: file đúng 20 MB gửi và tải về nguyên vẹn.
Files larger than the limit are rejected. Verified on EnterFun: a full 20 MB file uploads and downloads intact.

## EasySend làm được gì / What it does

- 📝 Gửi chữ và đường link, bấm một nút để chép lại — Text & links with one-tap copy
- 🖼️ Dán ảnh từ bộ nhớ tạm (Ctrl+V) — Paste images from the clipboard
- 📁 Kéo thả file, tối đa **100 MB mỗi file** — Drag & drop files, up to **100 MB each**
- 🔢 Mã phòng 6 số + mã QR để điện thoại vào phòng — 6-digit room code + QR code to join
- 🔄 Gửi hai chiều, hiện ngay lập tức — Both ways, instantly
- 🌐 Song ngữ Tiếng Việt / English — Bilingual Vietnamese / English
- 🚫 Không tài khoản, không cài ứng dụng trên điện thoại — No account, no phone app needed

## Cách tự chạy bản mã nguồn này / Run this version yourself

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

## Riêng tư / Privacy

- Bản tự chạy hoạt động hoàn toàn trong mạng nhà bạn; dữ liệu không đi qua máy chủ bên ngoài.
- File chỉ giữ trong bộ nhớ máy tính, phòng tự xóa sau 24 giờ, tắt chương trình là mất hết.
- Ai có mã phòng và cùng mạng Wi-Fi đều vào được phòng — đừng chia sẻ mã cho người lạ.

- The self-hosted version runs entirely on your home network; data never leaves it.
- Files live in memory only; rooms auto-delete after 24 hours and vanish when the program stops.
- Anyone with the room code on the same Wi-Fi can join — do not share the code with strangers.

## Tác giả / Author

Lê Trung Dũng — [EnterFun](https://www.enterfun.app) · [GitHub @letrungdung224](https://github.com/letrungdung224)

## Giấy phép / License

MIT — xem [LICENSE](LICENSE). / MIT — see [LICENSE](LICENSE).

---

## Dự án khác của Lê Trung Dũng / More by Lê Trung Dũng

- [AI Engineering 30 Days](https://github.com/letrungdung224/ai-engineering-30-days) — lộ trình 30 ngày, 20 giai đoạn, 523 bài khung về AI Agent, MCP, kiểm định và triển khai. / A 30-day roadmap, 20 phases, 523 lesson outlines on AI agents, MCP, evaluation and deployment.
- [Chuẩn Bộ Công Thương cho website](https://github.com/letrungdung224/bo-cong-thuong-website) — quy trình, 8 mẫu chính sách và mã kiểm tra hồ sơ online.gov.vn (bản cơ bản miễn phí). / Workflow, 8 policy templates and checker scripts for online.gov.vn filings (free basic edition).
- [EasySend](https://github.com/letrungdung224/easysend) — gửi chữ, ảnh, file giữa máy tính và điện thoại qua mã QR. / Send text, images and files between computer and phone via QR.
- [VietQR Generator](https://github.com/letrungdung224/vietqr-generator) · [Bỏ dấu tiếng Việt & tạo slug](https://github.com/letrungdung224/bo-dau-tieng-viet) · [Đọc số thành chữ](https://github.com/letrungdung224/doc-so-thanh-chu)
- Công cụ dùng ngay trên trình duyệt / Browser tools you can use right away: [EnterFun — www.enterfun.app](https://www.enterfun.app)
- GitHub: [@letrungdung224](https://github.com/letrungdung224)
