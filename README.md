# iViTech Website — Bản Thiết Kế Giao Diện & Tương Tác Nâng Cấp Toàn Diện

Bản nâng cấp UI/UX và hệ thống tương tác hiện đại cho website **iViTech (Công ty Cổ phần Công nghệ iViTech)**, được trích xuất dữ liệu chuẩn xác từ kho mã nguồn `https://github.com/Hungle0108/ivitech-website`.

---

## 🌟 Điểm Cải Tiến Đột Phá Về UI/UX & Interactions

### 1. Nhận Diện Thương Hiệu Doanh Nghiệp Công Nghệ (High-Tech Enterprise)
- **Bảng màu chuẩn hóa**: Màu xanh Navy tin cậy (`#002561`), Xanh Tech Blue (`#2363EB`), Cyan (`#0891B2`) kết hợp sắc Xanh Lá đại diện cho giáo dục, tri thức và năng lực (`#15803D` / `#39D353`) lấy cảm hứng từ logo gốc của iViTech.
- **Typography & Layout**: Font chữ `Plus Jakarta Sans` và `Be Vietnam Pro` sắc nét, khoảng cách dòng thoáng đãng, hiệu ứng glassmorphism và gradient viền tinh tế.

### 2. Mô Hình Trực Quan Trợ Lý AI Live Simulator (Hero Section - H01)
- Thay thế khối hero văn bản tĩnh bằng **khung mô phỏng tương tác thời gian thực (Live AI Simulator)**:
  - **Smart iVier (Trợ lý AI Công vụ)**: Khách truy cập có thể nhấn thử các câu hỏi mẫu nghiệp vụ thực tế (*Cấp phép xây dựng*, *Xử phạt vi phạm hè phố*, *Soạn thảo thông báo PCCC*) để xem câu trả lời của AI kèm căn cứ luật/nghị định chính xác và kịch bản phê duyệt của cán bộ.
  - **iViHRM (AI OCR Nhân sự)**: Mô phỏng bóc tách dữ liệu CCCD/hợp đồng tự động trong 1.2 giây và tự động đồng bộ bảng chấm công, phân ca.
  - **iViVi (Robotics & AI 20/80)**: Mô phỏng thanh chia tỷ lệ 20% lý thuyết / 80% thực hành sáng tạo công nghệ.

### 3. Bộ Chuyển Đổi Tương Tác Thách Thức vs. Giải Pháp (H02 vs H03)
- Người dùng có thể bấm chuyển đổi giữa:
  - **4 Điểm nghẽn thực tế (H02)**: *Có dữ liệu nhưng chưa dễ khai thác*, *Có công nghệ nhưng chưa vào đúng việc*, *Có công cụ nhưng chưa thành năng lực chung*, *Có thiết bị nhưng chưa đủ tạo năng lực*.
  - **5 Yếu tố kết nối iViTech (H03)**: *Dữ liệu & Tri thức* ➔ *Phần mềm & AI* ➔ *Thiết bị & Môi trường* ➔ *Nội dung & Phương pháp* ➔ *Triển khai & Đồng hành*.
  - Định vị thông điệp cốt lõi: **Năng lực số ➔ Tạo ra giá trị thực**.

### 4. Khối Kiến Trúc 4 Lớp Giá Trị Tương Tác (H04)
- **Lớp 01: Nền tảng Dữ liệu số**: *Chỉnh lý & Số hóa hồ sơ*.
- **Lớp 02: Nền tảng Vận hành số**: *Smart iVier* & *iViHRM*.
- **Lớp 03: Môi trường Học tập số**: *Smart Study 2*, *Màn hình tương tác*, *Nexta*.
- **Lớp 04: Năng lực số con người**: *iViVi (20/80)*.

### 5. Quy Trình 6 Bước Số Hóa Hồ Sơ Trực Quan (H05)
- Hiển thị lộ trình số hóa trực quan: `Hồ sơ gốc` ➔ `Chỉnh lý` ➔ `Số hóa` ➔ `Dữ liệu số` ➔ `Truy xuất` ➔ `Tri thức & AI`.

### 6. Công Cụ Khảo Sát Lộ Trình Theo Đơn Vị (Organization Roadmap Finder)
- Cho phép người dùng nhấp chọn nhóm tổ chức của mình:
  - 🏛️ **Cơ quan Hành chính Nhà nước / Phường Xã**
  - 🏢 **Doanh nghiệp & Bộ phận Quản trị Nhân sự**
  - 🏫 **Trường học & Cơ sở Giáo dục**
  - Hệ thống tự động cập nhật giải pháp đề xuất, lợi ích thực tế và kết quả đo lường được.

### 7. Form Trao Đổi Chuyên Nghiệp (H13) & Tiện Ích Nổi
- Form thu thập nhu cầu có phân loại mô hình tổ chức và giải pháp quan tâm, tích hợp animation gửi dữ liệu và thông báo Toast.
- Hotline nhấp nháy phát sáng (Ring pulse animation) và nút Back to top.

---

## 📁 Cấu Trúc Thư Mục Bản Nâng Cấp

```text
ivitech-modern/
├── index.html          # Trang chủ hoàn chỉnh đầy đủ tương tác & nội dung
├── css/
│   └── styles.css      # Hệ thống CSS hiện đại, responsive, animations
├── js/
│   └── main.js         # Xử lý tương tác: Simulator, Tab, Roadmap, Form Toast
└── brand/              # Tài sản nhận diện gốc iViTech (Logo primary, hero image)
```

---

## 🚀 Cách Chạy Và Trải Nghiệm Website

> 🆕 **Từ khi có trang quản trị (/admin):** website được build bằng **Jekyll** (GitHub Pages tự build). Các trang có dòng `---` ở đầu dùng dữ liệu từ `_data/`, `_tin_tuc/`, `_tuyen_dung/`, `_du_an/`. Mở bằng `npx serve` hay `python -m http.server` sẽ thấy cú pháp `{{ ... }}` chưa được xử lý. Để xem đúng, chạy:
> ```bash
> bundle install          # lần đầu, cần Ruby
> bundle exec jekyll serve
> ```
> Rồi mở http://localhost:4000. Hướng dẫn quản trị nội dung: xem `HUONG-DAN-QUAN-TRI.md`.

> ⚠️ **LƯU Ý QUAN TRỌNG VỀ VIDEO YOUTUBE:**
> Để các video YouTube nhúng trực tiếp phát ổn định và không gặp lỗi bảo mật của YouTube (*"Error 153 – Video player configuration error"* vốn do trình duyệt chặn gửi Referer header khi mở qua giao thức `file://`), **hãy luôn xem trang web qua Local HTTP Server (`http://localhost:<port>`) thay vì mở file trực tiếp.**

### Cách 1: Sử dụng npm / npx (Khuyến nghị nếu có Node.js)
```bash
npm run dev
# hoặc
npx serve .
```
Truy cập: [http://localhost:3000](http://localhost:3000) (hoặc port được hiển thị).

### Cách 2: Sử dụng Python (Luôn có sẵn trên Windows/Mac/Linux)
```bash
# Khởi chạy server tại cổng 8080:
python -m http.server 8080
```
Truy cập: [http://localhost:8080](http://localhost:8080) hoặc [http://localhost:8080/product-smart-ivier.html](http://localhost:8080/product-smart-ivier.html).

---

### 🛡️ Cơ chế dự phòng khi mở qua `file://` (Fallback Mode)
Nếu người dùng vẫn nhấp đúp mở file HTML trực tiếp qua giao thức `file:///`:
- Hệ thống đã tích hợp sẵn script `assets/js/yt-fallback.js`.
- Script sẽ tự động nhận diện `location.protocol === 'file:'` và chuyển đổi các iframe YouTube thành card thumbnail sắc nét (16:9) kèm nút Play để mở video trên YouTube tab mới một cách an toàn và tiện lợi, tránh hoàn toàn màn hình đen thông báo "Error 153".
