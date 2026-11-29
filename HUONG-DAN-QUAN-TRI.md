# Hướng dẫn trang quản trị nội dung iViTech

Trang quản trị: **https://ivitech.vn/admin/**

Dùng để đăng và sửa **Tin tức**, **Tuyển dụng**, **Dự án / Case study** và **Thông tin chung** (hotline, địa chỉ, email, ban lãnh đạo, đối tác) mà không cần sửa code.

---

## Phần 1. Thiết lập ban đầu (người phụ trách kỹ thuật, làm 1 lần)

Trang quản trị dùng **Decap CMS**. Người đăng bài đăng nhập bằng email/mật khẩu qua **DecapBridge** (miễn phí), không cần tài khoản GitHub.

1. **Gộp code vào nhánh `main`.** Trang quản trị ghi bài vào nhánh `main`, và GitHub Pages cũng build từ `main`.
2. **Kiểm tra GitHub Pages:** vào repo → Settings → Pages. Mục *Build and deployment* phải là **Deploy from a branch**, branch `main`, thư mục `/ (root)`. Website tự build bằng Jekyll, không cần làm thêm gì.
3. **Tạo site trên DecapBridge:**
   - Vào https://decapbridge.com, đăng ký bằng tài khoản GitHub có quyền ghi vào repo `Hungle0108/iViTech`.
   - Bấm *Create site*:
     - Repository: `Hungle0108/iViTech`
     - GitHub access token: tạo **Fine-grained token** tại GitHub → Settings → Developer settings → Personal access tokens. Chỉ chọn repo `iViTech`, cấp quyền **Contents: Read and write** (và *Pull requests: Read and write* nếu được yêu cầu).
     - Decap CMS login URL: `https://ivitech.vn/admin/#/`
   - DecapBridge sẽ hiện một đoạn cấu hình `backend:`. Lấy mã site (`sites/<SITE_ID>`) và thay vào `<SITE_ID>` trong `admin/config.yml`. Nếu đoạn DecapBridge đưa khác cấu hình hiện tại thì **chép nguyên đoạn `backend` của DecapBridge**, giữ lại phần `commit_messages`.
   - Commit và push thay đổi đó lên `main`.
4. **Mời người dùng:** trong DecapBridge → *Collaborators*, nhập email của nhân viên HR/Marketing. Họ sẽ nhận email để đặt mật khẩu.
5. Token GitHub có hạn dùng. Ghi lại ngày hết hạn và gia hạn trong DecapBridge trước ngày đó.

---

## Phần 2. Dành cho người đăng bài (HR / Marketing)

### Đăng nhập
Vào **https://ivitech.vn/admin/** → *Đăng nhập* → nhập email và mật khẩu.

### Đăng tin tức
1. Menu trái chọn **Tin tức** → **Tạo mới Tin tức**.
2. Điền: Tiêu đề, Ngày đăng, Danh mục, Ảnh bìa (ảnh ngang, nên dưới 500 KB), Tóm tắt 1–2 câu, Nội dung.
3. Bấm **Publish → Publish now**.
4. Đợi **1–2 phút** để bài hiện trên https://ivitech.vn/tin-tuc/ và khối "Tin mới" ở trang chủ.

### Đăng tin tuyển dụng
1. Chọn **Tuyển dụng** → **Tạo mới Tin tuyển dụng**.
2. Điền: Tên vị trí, Địa điểm, Hình thức, Số lượng, Mức lương, **Hạn nộp hồ sơ**, Tóm tắt. Phần Mô tả chi tiết có sẵn mẫu 3 mục: Mô tả công việc, Yêu cầu, Quyền lợi.
3. Phần **Cách ứng tuyển** (gửi CV qua email, Zalo) được thêm tự động. Email nhận CV lấy từ *Thông tin chung → Email nhận CV*. Nếu một vị trí cần email riêng thì điền vào ô *Email nhận CV riêng*.
4. Khi qua hạn nộp, tin tự hiện "Đã hết hạn" và bị ẩn khỏi trang chủ. Muốn đóng tin sớm thì đổi **Trạng thái** thành *Đã đóng*.

### "Đã công bố" nghĩa là gì?
Nhãn **Đã công bố** ở đầu trang soạn bài chỉ có nghĩa là bài **đã được lưu**. Bài có hiện trên website hay không là do ô **Hiển thị trên website** ở cuối form. Bài đang ẩn được ghi **[ĐANG ẨN]** trong danh sách.

### Soạn nội dung
Ô **Nội dung** là trình soạn thảo đầy đủ: kiểu đoạn/tiêu đề, cỡ chữ, in đậm, nghiêng, gạch chân, màu chữ và màu nền, căn lề, danh sách, liên kết, đường kẻ, bảng, ký tự đặc biệt, video YouTube (dán link), toàn màn hình và xem mã HTML.
- **Chèn ảnh:** bấm nút hình ảnh trên thanh công cụ → tải ảnh lên hoặc chọn ảnh đã có → *Chọn*.
- Dán từ Word: định dạng thừa được tự làm sạch, nên kiểm tra lại tiêu đề và bảng sau khi dán.
- Vùng soạn hiển thị như một trang giấy, thanh công cụ xếp theo thứ tự quen thuộc của Word (phông chữ, cỡ chữ, B/I/U, màu, danh sách, căn lề, giãn dòng…).
- **Xem trước:** bấm nút **Xem trước** (màu xanh đậm, trên thanh trên cùng, cạnh nút Công bố) để xem bài sẽ hiển thị thế nào trên website, có chế độ Máy tính / Điện thoại. Bấm **Đóng** hoặc phím Esc để quay lại soạn.

### Ẩn hoặc xóa bài
- Ẩn tạm: tắt **Hiển thị trên website** rồi Publish.
- Xóa hẳn: mở bài → **Delete entry**.

### Dự án / Case study
- Ô **Hiện trên trang chủ** và **Thứ tự hiển thị** quyết định 3 dự án nào hiện ở mục "Kết quả thực tế" trên trang chủ.
- Chỉ ghi tên đơn vị, số liệu và trích dẫn khi đơn vị đã đồng ý. Ảnh không phải ảnh thật thì bật **Là ảnh minh họa**.

### Thông tin chung
**Thông tin chung** gồm 3 mục: Liên hệ công ty, Ban lãnh đạo, Khách hàng & Đối tác. Sửa ở đây sẽ cập nhật chân trang (hotline, địa chỉ, email) trên **mọi trang** của website.

### Lưu ý
- Chỉ dùng ảnh có bản quyền hoặc ảnh của công ty.
- Nếu bài không hiện sau 5 phút, báo người phụ trách kỹ thuật kiểm tra tab **Actions** của repo GitHub.
