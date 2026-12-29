# APEX AUTO · Xe gia đình

APEX AUTO là trang tham khảo độc lập về mẫu MPV/SUV gia đình. Trang không tự nhận là website chính thức hay đại lý được ủy quyền. Giá/phiên bản/khuyến mãi phải được xác nhận với đại lý chính hãng.

## Nguồn nội dung và ảnh đã dùng

- Toyota Innova Cross: [trang sản phẩm](https://www.toyota.com.vn/innova-cross) · ảnh từ [Toyota Việt Nam](https://www.toyota.com.vn/tin-tuc/thong-tin-bo-tro/danh-gia-xe-innova-cross-41405).
- Mitsubishi Xpander: [thông tin sản phẩm/ảnh chính hãng](https://www.mitsubishi-motors.com.vn/tin-tuc/mitsubishi-xpander-038-xpander-cross-moi-chinh-thuc-ra-mat-n152295.html).
- Hyundai Santa Fe: [trang sản phẩm/ảnh chính hãng](https://hyundai.thanhcong.vn/san-pham/santa-fe).

Ảnh card và hero đang tải trực tiếp từ CDN/site chính thức của nhà sản xuất; đổi đường dẫn phía hãng có thể khiến ảnh không còn hiển thị. Thông số/giá trong danh mục chỉ là tham khảo; mẫu xe, năm sản xuất, phiên bản, giá lăn bánh và khuyến mãi có thể khác.

## FormSubmit

Form tư vấn gửi tới `ln7504023@gmail.com` qua `js/apex-card.js`. Người nhận có thể cần xác minh email kích hoạt ở lần đầu; thử gửi bằng browser và xác nhận thư đến. Cooldown/honeypot chỉ chạy phía trình duyệt, không chống người sửa mã. Không gửi dữ liệu nhạy cảm.

## Firebase (tùy chọn)

1. Tạo Web App trong Firebase Console; chép `apiKey`, `authDomain`, `projectId`, `appId` vào `js/firebase-config.js`.
2. Bật Email/Password và thêm domain website trong Authorized domains.
3. Thử đăng ký, xác minh email, đăng nhập và đặt lại mật khẩu.

Firebase config hiện là placeholder, nên chức năng tài khoản chưa chạy. Không đưa Admin SDK key, service-account key hoặc mật khẩu vào repository.

## Tính năng hiện có

Danh mục gia đình, lọc/tìm kiếm, lưu mẫu xe trên thiết bị, so sánh tối đa ba mẫu và gửi yêu cầu tư vấn. Chưa có thanh toán, tồn kho, đặt cọc hoặc CRM/backend.
