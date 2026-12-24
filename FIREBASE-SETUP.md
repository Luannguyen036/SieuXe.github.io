# Kết nối đăng nhập/đăng ký Firebase cho APEX Motors

Các trang `html/dangnhap.html` và `html/dangky.html` dùng Firebase Authentication (email/mật khẩu), xác minh email và gửi email đặt lại mật khẩu. Mặc định tài khoản bị tắt cho đến khi cấu hình Firebase thật được thêm vào; không có mật khẩu mẫu hay dữ liệu tài khoản giả.

## Cấu hình lần đầu

1. Tạo một Firebase project trong Firebase Console và đăng ký một **Web App**.
2. Vào **Authentication → Sign-in method**, bật **Email/Password**.
3. Vào **Authentication → Settings → Authorized domains**, thêm `luannguyen036.github.io` (và domain riêng nếu sau này dùng).
4. Sao chép cấu hình Web App (apiKey, authDomain, projectId, appId) vào `js/firebase-config.js`, thay các giá trị `REPLACE_WITH_...`.
5. Deploy lại site qua GitHub Pages; kiểm tra đăng ký, nhận email xác minh, đăng nhập và quên mật khẩu bằng một email thử nghiệm.

Cấu hình Web App ở phía trình duyệt không phải Admin SDK credential. Tuyệt đối không đưa service-account private key hoặc Admin SDK secret vào repository. Firebase Authentication nhận và bảo vệ mật khẩu; trang APEX không ghi mật khẩu vào localStorage hoặc tự lưu mật khẩu.

Nếu domain triển khai thay đổi, cập nhật danh sách Authorized domains trong Firebase Console. Hãy thiết lập mẫu email xác minh/đặt lại mật khẩu và chính sách bảo mật phù hợp trước khi mở cho người dùng thật.
