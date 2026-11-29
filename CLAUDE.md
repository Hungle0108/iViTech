# CLAUDE.md — Bộ nhớ project iViTech Website

## Quy tắc commit (yêu cầu của chủ repo)
- Commit đứng tên tài khoản của chủ repo: `git config user.name "Hungle0108"` và `git config user.email "76689271+Hungle0108@users.noreply.github.com"`.
- **Không** thêm dòng `Co-Authored-By: Claude…`, `Claude-Session:` hay bất kỳ ghi công Claude nào vào commit message hoặc mô tả PR.

## Tổng quan
- Website landing page của **Công ty Cổ phần Công nghệ iViTech**, tên miền **ivitech.vn** (file `CNAME`), deploy bằng **GitHub Pages** (bản xem trước: `hungle0108.github.io/iViTech`).
- Site tĩnh HTML + CSS + JS vanilla, **build bằng Jekyll 3.10 do GitHub Pages tự chạy** (từ nhánh `main`). Trang quản trị nội dung ở `/admin` dùng Decap CMS + DecapBridge (xem mục "Trang quản trị"). Đã gộp vào `main` ngày 28/11/2026. Toàn bộ nội dung bằng **tiếng Việt**, khi viết nội dung giữ đúng tiếng Việt có dấu, UTF-8.
- Định vị: hệ sinh thái AI, chuyển đổi số và giáo dục công nghệ cho 3 nhóm khách hàng: **cơ quan nhà nước / phường xã**, **doanh nghiệp**, **trường học**.
- Thông điệp: "Kiến tạo năng lực số từ tri thức và công nghệ". Nguyên tắc AI: "Đúng nguồn • Đúng quyền • Có kiểm chứng".

## Thông tin liên hệ hiện hành (nguồn: `_data/thong_tin.yml`, sửa được trong /admin)
- Hotline/Zalo: **0936 946 956** (`tel:0936946956`, `https://zalo.me/0936946956`). Số cũ 0989 318 789 trong CHANGELOG đã bỏ.
- Email: contact@ivitech.vn
- Trụ sở: Lầu 2, toà nhà Kasati, 270A Lý Thường Kiệt, Phường Diên Hồng, TP.HCM
- Facebook: facebook.com/ivitech.vn · YouTube: youtube.com/@ivitech
- Mã số thuế đã được gỡ khỏi footer theo yêu cầu.

## Hệ sinh thái sản phẩm: 4 lớp giá trị
| Lớp | Tên | Sản phẩm | Trang |
|---|---|---|---|
| 01 | Dữ liệu số | Chỉnh lý & số hóa hồ sơ (quy trình 6 bước: Hồ sơ gốc → Chỉnh lý → Số hóa → Dữ liệu số → Truy xuất → Tri thức & AI) | `product-digitization.html` |
| 02 | Vận hành số | **Smart iVier**: "Nền tảng Trợ lý AI và Hỗ trợ điều hành thông minh cấp phường, xã" (1 nền tri thức, 3 trợ lý: Công vụ, Pháp luật, Soạn thảo văn bản) | `product-smart-ivier.html` |
| 02 | Vận hành số | **iViHRM**: quản trị nhân sự, AI OCR CCCD/hợp đồng, chấm công, phân ca | `product-ivihrm.html` |
| 03 | Môi trường học tập số | **Smart Study 2**, **Màn hình tương tác**, **Nexta** (học liệu) | `product-smart-study-2.html`, `product-interactive-displays.html`, `product-nexta.html` |
| 04 | Năng lực số con người | **iViVi**: giáo dục AI & Robotics, phương pháp 20/80 (20% lý thuyết nền tảng – 80% thực hành sáng tạo) | `product-ivivi.html` |

## Các trang
- `index.html`: trang chủ (~106 KB). Thứ tự section: `#hero` (Live AI Simulator 3 tab: Smart iVier / iViHRM / iViVi) → trust strip → `#challenges` (4 điểm nghẽn ↔ 5 yếu tố kết nối) → `#roadmap` (giải pháp theo vai trò) → `#ecosystem` (4 lớp, deep link `#ecosystem/layer-1..4`) → `#case-studies` → `#process` (5 bước) → `#about` + `#team` → `#faq` → `#contact` (form lead) → footer.
- 7 trang `product-*.html` + `product-template.html` (mẫu để tạo trang sản phẩm mới).
- `chuyen-doi-so-phu-lam.html`: bài/case chuyển đổi số Phường Phú Lâm (có video).
- `profile.html` + `profile/index.html`: hồ sơ năng lực (PDF `assets/docs/iViTech_Profile_2026.pdf`), URL đẹp `ivitech.vn/profile`.
- `smartivier.html` + `smartivier/index.html`: trang video Smart iVier V5, URL `ivitech.vn/smartivier`.
  - Hai bản trong thư mục con dùng `<base href="/">` nên đường dẫn tài nguyên tương đối từ gốc. **Bản `.html` ở gốc và bản `/index.html` khác nhau**: sửa nội dung thì phải sửa cả hai.
- Pháp lý: `chinh-sach-bao-mat.html` (theo Nghị định 13/2023/NĐ-CP), `dieu-khoan.html`, `quy-dinh-ai.html`.

## Cấu trúc mã
- `css/styles.css`: design system chính. Màu: Navy `#002561`, Tech Blue `#2363EB`, Cyan `#0891B2`, Xanh lá `#15803D` / `#39D353`. Font: Plus Jakarta Sans + Be Vietnam Pro (Google Fonts). Icon: Font Awesome 6.5.1 (CDN cdnjs).
- `js/main.js`: toàn bộ tương tác (simulator, tab, roadmap, mega menu, scroll-spy, form, toast, video modal, `trackEvent` → `dataLayer`).
- `js/simulator-data.js`: kịch bản mô phỏng (có `verifiedAt`, disclaimer, các `TODO(legal-review)`).
- `js/videos-data.js`: `window.IVITECH_VIDEOS`, danh sách video YouTube (id, title, duration, badge).
- `js/yt-fallback.js` và `assets/js/yt-fallback.js`: khi mở qua `file://` thì đổi iframe YouTube thành thumbnail (tránh lỗi 153).
- `assets/css/motion.css` + `assets/js/motion.js`: **Motion Kit**. Chỗ áp hiệu ứng nằm trong bảng `MAP` đầu `motion.js` hoặc qua `data-reveal`, `data-stagger`, `data-count`, `data-parallax`, `data-tilt`, `data-sequence`. Tôn trọng `prefers-reduced-motion`. Chi tiết xem `MOTION.md`.
- `assets/video/*.mp4`: video tự host (Phú Lâm, Smart iVier, Smart iVier V5).
- `assets/img/generated/`: ảnh WebP 640/1024/1600 gắn qua `<img data-img="<id>">`.
- `brand/`: logo, favicon, ảnh hero.
- `partials/header.html`, `partials/footer.html`: header/footer dùng chung (footer có Liquid).

## Quy trình làm việc quan trọng
- **Header/Footer**: chỉ sửa trong `partials/`, rồi chạy `python tools/build_partials.py` để đồng bộ vào mọi trang (thay nội dung giữa `<!-- @include header -->…<!-- /@include header -->` và tương tự với footer). Danh sách trang nằm ở `TARGET_PAGES` trong script. Khi thêm trang mới thì thêm vào đó. Các trang pháp lý không dùng partial.
- **Motion Kit**: sau khi sửa `motion.css`/`motion.js` thì chạy `python tools/apply_motion.py install --bump` để tăng `?v=` (chống cache GitHub Pages). Kiểm tra bằng `python tools/apply_motion.py status`.
- **Ảnh**: manifest ở `tools/image_manifest*.json`, lock ở `image_manifest.lock.json`. Có thể tạo ảnh bằng `tools/generate_images.py` (Gemini API, hoặc `prompts` → `import-dir` → `inject`) hoặc vẽ minh họa offline bằng `tools/render_illustrations.py`. Xem `ILLUSTRATIONS.md`, `MOTION.md`. Không commit `tools/_image_sources/`, `tools/_incoming/`, `tools/_preview/`.
- **Chạy local**: `bundle install` rồi `bundle exec jekyll serve` (http://localhost:4000). `npx serve` hay `python -m http.server` sẽ không xử lý Liquid. Nếu Jekyll báo lỗi "Invalid US-ASCII" thì đặt `LC_ALL=C.UTF-8`.

## Trang quản trị (Decap CMS) — thêm 11/2026
- Người dùng: nhân viên HR/Marketing, đăng nhập email/mật khẩu qua **DecapBridge** (`backend: git-gateway`). Mỗi lần đăng bài là một commit vào `main`, GitHub Pages build lại sau 1–2 phút. HR đăng thẳng, không có bước duyệt.
- `admin/index.html` nạp `decap-cms@3.17.3` từ unpkg, giao diện tiếng Việt (`locale: vi`). `admin/config.yml` đã cấu hình DecapBridge kiểu **PKCE** (site id `a4cb83f1-6d12-49a4-915b-88f9ceea8c17`). DecapBridge bật *Hide commit author* nên commit từ admin đứng tên chủ token (Hungle0108). Có `local_backend: true` để chạy thử với `npx decap-server`.
- Collections (định nghĩa trong `_config.yml`, file `.html` có front matter):
  - `_tin_tuc/` → `/tin-tuc/<slug>/`, layout `bai-viet`. Trường: title, date, danh_muc, anh_bia, tom_tat, tac_gia (mặc định "iViTech"), published.
  - `_tuyen_dung/` → `/tuyen-dung/<slug>/`, layout `tuyen-dung` (có JSON-LD `JobPosting`). Trường: phong_ban, dia_diem, hinh_thuc, so_luong, muc_luong, han_nop, trang_thai (Đang tuyển/Đã đóng), email_nhan_cv. Ứng viên gửi CV qua email/Zalo, **không có form upload**.
  - `_du_an/` → `/du-an/<slug>/`, layout `du-an`. 3 case study cũ của trang chủ đã chuyển vào đây. `hien_trang_chu` + `thu_tu` quyết định 3 thẻ trên trang chủ.
  - File tên `YYYY-MM-DD-slug.md`: Jekyll bỏ phần ngày khi tạo URL.
- `_data/thong_tin.yml` (liên hệ, dùng trong `partials/footer.html` và trang tuyển dụng), `_data/doi_ngu.yml` (ban lãnh đạo `#team`), `_data/doi_tac.yml` (trust strip).
- Trang danh sách: `tin-tuc/index.html`, `tuyen-dung/index.html`, `du-an/index.html`. Trang chủ có section `#tin-tuc` (chỉ hiện khi có bài).
- Thẻ dùng chung ở `_includes/` (`the-tin-tuc`, `the-tuyen-dung`, `the-du-an`, `anh`: tự tạo srcset cho ảnh `-1024.webp`).
- CSS/JS riêng: `css/noi-dung.css` (tiền tố class `nd-`), `js/noi-dung.js` (lọc danh mục; đánh dấu tin hết hạn phía client vì site không build lại mỗi ngày).
- `_layouts/default.html` dùng `<base href="/">` và có trong `TARGET_PAGES` của `build_partials.py`.
- **Mọi trang trong `TARGET_PAGES` đều có front matter `---`** vì partial footer dùng Liquid (`{{ tt.hotline }}`…). Trang mới dùng partial cũng phải có front matter. Không viết `{{`/`{%` thô trong HTML/JS của các trang này.
- Menu: mục **"Tin tức ▾"** (thay chỗ nút "Hỏi đáp" cũ) là dropdown `.has-dropdown` / `.nav-dropdown` trong `partials/header.html`: Tất cả tin tức, Sự kiện, Thông cáo báo chí (link `tin-tuc/?danh-muc=…`), Tuyển dụng, Dự án tiêu biểu. JS mở/đóng ở cuối `js/main.js`; lọc theo `?danh-muc=` ở `js/noi-dung.js`. Danh mục cố định trên trang tin tức phải khớp `options` của trường `danh_muc` trong `admin/config.yml`. Trang sản phẩm có `<style>` inline ghi đè `.nav-item`, nên rule CSS phải đủ cụ thể.
- Nhãn "Đã công bố" của Decap chỉ nghĩa là đã lưu; hiện/ẩn trên web do trường `published` (ô "Hiển thị trên website"). Danh sách admin ghi `[ĐANG ẨN]` cho bài tắt ô này. Không tạo sẵn bài mẫu ẩn trong repo (từng gây nhầm).
- **Trình soạn thảo văn bản**: ô Nội dung dùng widget tự viết `vanban` (`admin/soan-thao.js`, thư viện Jodit 4.20.1 từ unpkg, MIT). Nội dung lưu dạng **HTML**; ba collection dùng `extension: html` (file `_tin_tuc/*.html`…) để Jekyll không chạy Markdown. Widget tự vô hiệu hoá `{{`/`{%`, chuyển Markdown cũ sang HTML khi mở, nút ảnh mở thư viện tệp của Decap (`assets/uploads`). CSS hiển thị ở `.nd-prose` trong `css/noi-dung.css`. Bố cục kiểu Word (trang giấy, thứ tự nút như thẻ Home) và nút **Xem trước** (`#vanban-top-preview`, tự gắn vào thanh trên cùng của Decap `[class*="ToolbarSubSectionFirst"]` cạnh nút Công bố và gắn lại nếu bị vẽ lại; mở khung nổi `#vanban-preview`, dựng bài bằng CSS của site). Thanh công cụ dính bằng CSS `position: sticky; top: 0` (chế độ `toolbarSticky` của Jodit bị giật trong khung cuộn của Decap). Form soạn bài rộng toàn màn hình (`editor: { preview: false }`). Lưu ý kỹ thuật: Decap không vẽ lại widget tự viết khi `mediaPaths` đổi và có thể dựng lại widget sau khi chọn ảnh, nên widget phải tự hỏi lại (bật/tắt active style) và ảnh mới tải lên được hiện tạm bằng blob của file (`data-anh` giữ đường dẫn thật).
- Thử admin không cần mạng thật: `npx decap-server` trong repo + mở `/admin/` qua localhost (`local_backend: true`).
- Hướng dẫn cho người dùng: `HUONG-DAN-QUAN-TRI.md`.
- Dải logo đối tác trên trang chủ: `_includes/dai-logo-doi-tac.html` (marquee, class `.u421`, giữ dòng license MIT ở đầu file). Dữ liệu từ `_data/doi_tac.yml`. Khi bật giảm chuyển động thì đứng yên, xếp giữa.

## Thiết kế lại (đang chờ duyệt)
- `design/mockup-trang-chu.html` (+ ảnh `design/mockup-trang-chu-desktop.png`): bản mẫu trang chủ phong cách "deel.com". Nền kem, font tiêu đề Bricolage Grotesque, nội dung Be Vietnam Pro, khối màu phẳng, bo góc lớn. `design/` bị loại khỏi Jekyll build. Chưa áp vào site thật.
- Tránh các mẫu "AI slop": chữ gradient, quầng sáng/radial glow, chấm nhấp nháy, viền nhấn bên trái, thẻ lồng thẻ, chữ in hoa toàn bộ.

## Lưu ý & nợ kỹ thuật
- **Form liên hệ đang là mock**: `js/main.js` khai báo `FORM_ENDPOINT = 'https://api.ivitech.vn/v1/contact'` nhưng chỉ `setTimeout` 800ms rồi báo thành công. Chưa gửi dữ liệu thật.
- Form bắt buộc tick đồng ý xử lý dữ liệu (NĐ 13/2023), validate SĐT VN `^(0|\+84)\d{9,10}$`, email không bắt buộc.
- Các TODO còn mở (xem `CHANGELOG.md`): `TODO(legal-review)` trong `js/simulator-data.js` (cấp phép xây dựng, xử phạt hè phố, PCCC); `TODO(content)` trong `index.html` (logo đối tác, số liệu thật, case study thật, ảnh/tên ban lãnh đạo).
- Không đưa số liệu tuyệt đối chưa kiểm chứng. `data-count` chỉ dùng cho số liệu iViTech đã xác nhận. Ảnh AI ở case study phải có nhãn "Ảnh minh họa (AI)".
- Nút chọn ngôn ngữ ENG đã ẩn vì chưa có bản tiếng Anh.
- `README.md` nhắc repo nguồn cũ `Hungle0108/ivitech-website`. Repo hiện tại là `Hungle0108/iViTech`.
- Gắn `data-cta` cho các nút CTA mới để tracking.
- SEO: mỗi trang có OG/Twitter meta, canonical `https://ivitech.vn/...`, JSON-LD `Organization` + `FAQPage` trên trang chủ.

## Tài liệu trong repo
- `README.md`: tổng quan UI/UX, cách chạy.
- `HUONG-DAN-QUAN-TRI.md`: thiết lập DecapBridge và hướng dẫn HR đăng bài.
- `CHANGELOG.md`: nhật ký nâng cấp P0/P1/P2 và danh sách TODO bàn giao.
- `MOTION.md`: hướng dẫn Motion Kit, vị trí ảnh, checklist nghiệm thu.
- `ILLUSTRATIONS.md`: vẽ minh họa thay ảnh placeholder.
