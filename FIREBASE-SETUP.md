# APEX AUTO · Xe gia đình

APEX AUTO là trang tham khảo độc lập về mẫu MPV/SUV gia đình. Trang không tự nhận là website chính thức hay đại lý được ủy quyền. Giá/phiên bản/khuyến mãi phải được xác nhận với đại lý chính hãng.

## Nguồn nội dung và ảnh đã dùng

- Toyota Innova Cross: [trang sản phẩm](https://www.toyota.com.vn/innova-cross). Ảnh card được lưu cục bộ tại `images/xe-viet-nam/toyota-innova-cross.jpg` để tránh lỗi tải ảnh từ host ngoài; ảnh tìm thấy qua [bài viết Vietnam.vn](https://vietnam.vn/en/danh-gia-toyota-innova-cross-2026-lot-xac-toan-dien-cung-cong-nghe-hybrid-tiet-kiem-xang).
- Mitsubishi Xpander: [thông tin sản phẩm/ảnh chính hãng](https://www.mitsubishi-motors.com.vn/tin-tuc/mitsubishi-xpander-038-xpander-cross-moi-chinh-thuc-ra-mat-n152295.html).
- Hyundai Santa Fe: [trang sản phẩm/ảnh chính hãng](https://hyundai.thanhcong.vn/san-pham/santa-fe).

Ảnh card và hero đang tải trực tiếp từ CDN/site chính thức của nhà sản xuất; đổi đường dẫn phía hãng có thể khiến ảnh không còn hiển thị. Thông số/giá trong danh mục chỉ là tham khảo; mẫu xe, năm sản xuất, phiên bản, giá lăn bánh và khuyến mãi có thể khác.

Thư viện ảnh chi tiết hiện có 3 ảnh cho mỗi mẫu xe trong danh mục; một số ảnh phụ được lưu local để tránh lỗi hotlink. Nguồn tham khảo ảnh phụ gồm [gallery Xpander](https://www.oto.com/en/mobil-baru/mitsubishi/xpander/gambar), [gallery Innova Cross](https://zigwheels.vn/en/new-cars/toyota/innova-cross/images), [ảnh Santa Fe](https://vietnam.vn/en/hyundai-santa-fe-hoan-toan-moi-chinh-thuc-ra-mat-tai-viet-nam), [VinFast VF 3](https://vinfastauto.us/investor-relations/news/vinfast-launches-vf-3-the-mini-electric-car-for-the-mass-market), [gallery VF 5](https://www.oto.com/en/mobil-baru/vinfast/vf-5/gambar) và [press image VF MPV 7](https://vinfastauto.us/investor-relations/news/vinfast-launches-the-all-new-vf-mpv-7-a-spacious-electric-seven-seater-for).

## FormSubmit

Form tư vấn gửi tới `ln462397@gmail.com` qua `js/apex-card.js`. Người nhận có thể cần xác minh email kích hoạt ở lần đầu; thử gửi bằng browser và xác nhận thư đến. Cooldown/honeypot chỉ chạy phía trình duyệt, không chống người sửa mã. Không gửi dữ liệu nhạy cảm.

## Tài khoản demo và Firebase production

Khi `js/firebase-config.js` còn giá trị `REPLACE_...`, trang đăng ký/đăng nhập chạy ở **chế độ demo cục bộ**. Tài khoản được lưu trong localStorage của cùng trình duyệt; mật khẩu gốc không được lưu, chỉ có verifier PBKDF2 có salt. Chế độ này không đồng bộ thiết bị, không gửi email, không có khôi phục mật khẩu qua email và không phù hợp cho tài khoản/ dữ liệu thật.

Để bật xác thực thật bằng Firebase:

1. Tạo Firebase project và Web App; điền `apiKey`, `authDomain`, `projectId`, `appId` trong `js/firebase-config.js`.
2. Bật Email/Password trong Authentication và thêm domain triển khai vào Authorized domains.
3. Thử đăng ký, xác minh email, đăng nhập và đặt lại mật khẩu. Cấu hình Firestore/Storage rules riêng nếu sau này lưu hồ sơ hoặc dữ liệu người dùng.

Firebase Web App config được dùng ở client; tuyệt đối không đưa Admin SDK key, service-account key hoặc mật khẩu quản trị vào repository.

## Tính năng hiện có

Danh mục gia đình, lọc/tìm kiếm, so sánh tối đa ba mẫu, yêu cầu tư vấn và tài khoản demo cục bộ. Chưa có thanh toán, tồn kho, đặt cọc hoặc CRM/backend.
