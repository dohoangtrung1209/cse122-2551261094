# cse122-2551261094

## Description

Kho bài tập môn **Phát triển ứng dụng web (CSE122)** của sinh viên mã số **2551261094**.

Mỗi thư mục `exNN` là một bài tập hoàn chỉnh, gồm trang HTML (`index.html`), tệp CSS bên ngoài (`css/style.css`), thư mục `images/` (nếu đề bài có sử dụng hình ảnh) và tệp `js/script.js` (nếu đề bài yêu cầu JavaScript). Toàn bộ tên thư mục và tệp đều viết bằng tiếng Anh, chữ thường, nối bằng dấu gạch ngang.

## Structure

```text
cse122-2551261094/
├── ex01/ ... ex09/          # các bài tập từ Bài 01 đến Bài 09
├── ex10/                    # Bài 10: Trang biểu mẫu liên hệ khách hàng (HTML5 Form)
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── screenshots/
│       └── ex10-contact-form.png
├── ex11/                    # Bài 11: Thư viện ảnh danh thắng Việt Nam (figure / figcaption)
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── images/              # 6 ảnh danh thắng
│   └── screenshots/
│       └── ex11-gallery.png
├── ex12/                    # Bài 12: Ứng dụng in lịch tờ theo Ngày – Tháng – Năm
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js        # tính thứ trong tuần, lời chào, xử lý submit
│   ├── images/
│   │   └── Nen.gif          # ảnh nền lặp
│   └── screenshots/
│       └── ex12-calendar.png
├── ex13/                    # Bài 13: Đồng hồ số điện tử thời gian thực (setInterval)
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js        # cập nhật HH:MM:SS và lời chào mỗi giây
│   ├── images/              # 00.gif .. 09.gif (chữ số LED 7 thanh) và haicham.gif
│   └── screenshots/
│       └── ex13-clock.png
├── ex14/                    # Bài 14: Trang chuyên đề "6 Kỳ quan thiên nhiên Việt Nam"
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js        # kết xuất 6 thẻ kỳ quan từ mảng dữ liệu đối tượng
│   ├── images/              # 1-vinh-ha-long.jpg .. 6-phong-nha.jpg
│   └── screenshots/
│       └── ex14-wonders.png
├── ex15/                    # Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js        # bàn phím 4×5, tính biểu thức an toàn (không dùng eval)
│   └── screenshots/
│       └── ex15-calculator.png
├── ex16/                    # Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js        # quản lý mảng trạng thái công việc, thêm / xoá / đánh dấu hoàn thành, bộ đếm tự động
│   └── screenshots/
│       └── ex16-todo-list.png
├── ex17/                    # Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js        # kiểm tra Họ tên / Email (regex) / Mật khẩu / Xác nhận mật khẩu, phản hồi viền xanh – đỏ
│   └── screenshots/
│       ├── ex17-form-validation.png
│       └── ex17-form-validation-errors.png
├── ex18/                    # Bài 18: Bài viết "Bông điên điển" & Danh sách ẩm thực 2 cột
│   ├── index.html
│   ├── css/
│   │   └── style.css        # bố cục báo giấy: Grid 2fr 1fr, drop cap, danh sách 2 cột
│   ├── images/
│   │   └── Diendien.jpg     # ảnh bông điên điển
│   └── screenshots/
│       └── ex18-bong-dien-dien.png
├── ex19/                    # Bài 19: Trang địa danh "Mũi Né – Huyền bí và quyến rũ"
│   ├── index.html
│   ├── css/
│   │   └── style.css        # Grid 300px 1fr, tiêu đề vàng text-shadow kép, khung viền nét đứt, từ khoá đỏ
│   ├── images/
│   │   └── muine.jpg        # ảnh đồi cát Mũi Né
│   └── screenshots/
│       └── ex19-mui-ne.png
├── ex20/                    # Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter
│   ├── index.html
│   ├── css/
│   │   └── style.css        # 13 hiệu ứng bằng filter / transform / SVG filter / mask, nút chọn thuần CSS (:checked)
│   ├── images/
│   │   └── hoahong.gif      # ảnh hoa hồng nền trong suốt
│   └── screenshots/
│       ├── ex20-filter-lab.png
│       ├── ex20-effects-grid.png
│       └── ex20-filter-lab-mobile.png
├── ex21/                    # Bài 21: Bố cục cộng thông tin 4 vùng với CSS Grid Areas
│   ├── index.html
│   ├── css/
│   │   └── style.css        # grid-template-areas 4 vùng (banner / menu 200px / main 1fr / qc 160px), menu gradient, hộp vàng, @media gộp 1 cột
│   ├── images/
│   │   ├── LogoTT.gif       # logo TT nền trong suốt
│   │   ├── Nen_banner.jpg   # ảnh nền banner đỏ
│   │   ├── Qcao01.gif       # banner quảng cáo 1 (dọc)
│   │   └── Qcao02.gif       # banner quảng cáo 2 (dọc)
│   └── screenshots/
│       ├── ex21-layout-desktop.png
│       └── ex21-layout-mobile.png
├── ex22/                    # Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS
│   ├── index.html
│   ├── css/
│   │   └── style.css        # biến màu :root (Sáng) / body.toi (Tối), nút gạt .cong-gat 64×32 trượt bằng translateX, thẻ .the bo góc 10px, transition 0.3s, @media 480px, prefers-reduced-motion
│   ├── js/
│   │   └── script.js        # bật / tắt class .toi trên <body>, cập nhật aria-checked và dòng trạng thái cuối trang
│   └── screenshots/
│       ├── ex22-light.png
│       ├── ex22-dark.png
│       └── ex22-mobile.png
├── ex23/                    # Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom
│   ├── index.html
│   ├── css/
│   │   └── style.css        # lưới 3 cột repeat(3, 1fr) gap 16px tối đa 1000px, ô ảnh .o-anh bo góc 12px + overflow hidden, ảnh cao 180px scale 1.02 → hover 1.12, lớp phủ .lop-phu gradient đen mờ, prefers-color-scheme: dark, prefers-reduced-motion
│   ├── images/              # 6 ảnh danh thắng: 1-vinh-ha-long.jpg .. 6-phong-nha.jpg
│   └── screenshots/
│       ├── ex23-desktop.png
│       ├── ex23-hover.png
│       ├── ex23-mobile.png
│       └── ex23-dark.png
├── ex24/                    # Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)
│   ├── index.html
│   ├── css/
│   │   └── style.css        # lưới .plans 3 cột repeat(3, 1fr) gap 20px, thẻ .plan flex dọc, gói Pro .plan.hot viền 2px #4f46e5 + translateY(-10px), nút .nut dính đáy nhờ .quyen-loi flex: 1, prefers-color-scheme: dark, prefers-reduced-motion
│   └── screenshots/
│       ├── ex24-desktop.png
│       ├── ex24-mobile.png
│       └── ex24-dark.png
├── ex25/                    # Bài 25: Trang du lịch với Navbar & Grid (Bootstrap 6)
│   ├── index.html           # nạp Bootstrap 6.0.0-alpha.2 từ CDN jsDelivr (CSS + JS module) rồi css/style.css
│   ├── css/
│   │   └── style.css        # .card-img-top cao 180px object-fit cover, cuộn mượt + giữ bộ màu sáng cho khối hero bg-white, prefers-reduced-motion
│   ├── images/              # 3 ảnh địa danh: 1-vinh-ha-long.jpg, 3-thac-ban-gioc.jpg, 4-fansipan.jpg
│   └── screenshots/
│       ├── ex25-desktop.png
│       ├── ex25-mobile.png
│       ├── ex25-drawer.png
│       └── ex25-dark.png
├── ex26/                    # Bài 26: Form đăng ký CLB Lập trình Web (Bootstrap 6)
│   ├── index.html           # nạp Bootstrap 6.0.0-alpha.2 từ CDN jsDelivr (CSS + JS module) rồi css/style.css; thẻ club-card + form#frmClb
│   ├── css/
│   │   └── style.css        # .club-card max-width 728px
│   ├── js/
│   │   └── script.js        # chặn submit, checkValidity(), ghi #ketQua rồi bỏ d-none; nút Nhập lại ẩn hộp thông báo
│   └── screenshots/
│       ├── ex26-desktop.png
│       ├── ex26-success.png
│       ├── ex26-dark.png
│       └── ex26-mobile.png
├── ex27/                    # Bài 27: Danh lam thắng cảnh – Card, Dialog & Accordion (Bootstrap 6)
│   ├── index.html           # nạp Bootstrap 6.0.0-alpha.2 từ CDN jsDelivr (CSS + JS module) rồi css/style.css; 3 thẻ card + accordion#ac + dialog#md + script module nội tuyến
│   ├── css/
│   │   └── style.css        # .card-img-top cao 175px object-fit cover; .card-title fw 600; .card-text 1rem
│   ├── images/              # 3 ảnh: 2-son-doong.jpg, 5-mekong.jpg, 6-phong-nha.jpg
│   └── screenshots/
│       ├── ex27-desktop.png
│       ├── ex27-dialog.png
│       ├── ex27-accordion.png
│       ├── ex27-dark.png
│       └── ex27-mobile.png
├── ex28/                    # Bài 28: Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)
│   ├── index.html           # nạp Bootstrap 6.0.0-alpha.2 từ CDN jsDelivr (CSS + JS module) rồi css/style.css; carousel#trinh 3 slide ảnh có chú thích + 3 nút tab (Giới thiệu / Lịch trình / Chi phí) điều khiển 3 tab-pane
│   ├── css/
│   │   └── style.css        # .container max-width 980px; .carousel-item img cao 360px object-fit cover; h5 trong hộp chú thích .fg-white thừa kế màu chữ trắng
│   ├── images/              # 3 ảnh: 1-vinh-ha-long.jpg, 2-son-doong.jpg, 3-thac-ban-gioc.jpg
│   └── screenshots/
│       ├── ex28-desktop.png
│       ├── ex28-slide2.png
│       ├── ex28-tab-lichtrinh.png
│       ├── ex28-dark.png
│       └── ex28-mobile.png
├── ex29/                    # Bài 29: Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)
│   ├── index.html           # nạp Bootstrap 6.0.0-alpha.2 từ CDN jsDelivr (CSS + JS module) rồi css/style.css; card gồm thanh tiêu đề + huy hiệu học kỳ, bảng .table-striped.table-hover 5 sinh viên với huy hiệu trạng thái, thanh phân trang 5 nút + script module nội tuyến
│   ├── css/
│   │   └── style.css        # .table th nowrap để đầu bảng gọn trên một dòng và .table-responsive cuộn ngang trên màn hình hẹp
│   └── screenshots/
│       ├── ex29-desktop.png
│       ├── ex29-page3-hover.png
│       ├── ex29-dark.png
│       ├── ex29-mobile.png
│       └── ex29-mobile-scroll.png
├── .gitignore
└── README.md
```

| Bài | Nội dung |
| --- | --- |
| ex01 | Bốn mùa |
| ex02 | Hành trình Trung Hoa |
| ex03 | Vịnh Hạ Long – Kỳ quan thiên nhiên thế giới |
| ex04 | Đà Nẵng – Thành phố đáng sống |
| ex05 | Công ty Hoa tươi Nhân Ái |
| ex06 | Các món ngon Hà Nội |
| ex07 | Chương trình khuyến mãi dầu gội Double Rich |
| ex08 | Ai? Cái gì? Ở đâu? ... |
| ex09 | Hồ sơ cá nhân – Nguyễn Văn An (CV Online) |
| ex10 | Liên hệ với chúng tôi (HTML5 Form) |
| ex11 | Thư viện ảnh danh thắng Việt Nam (figure / figcaption) |
| ex12 | Ứng dụng in lịch tờ theo Ngày – Tháng – Năm |
| ex13 | Đồng hồ số điện tử thời gian thực (setInterval) |
| ex14 | Trang chuyên đề "6 Kỳ quan thiên nhiên Việt Nam" (render thẻ từ mảng JS + CSS Grid) |
| ex15 | Ứng dụng Máy tính bỏ túi đơn giản – Calculator (Grid 4×5, tính biểu thức an toàn) |
| ex16 | Ứng dụng Quản lý danh sách việc cần làm – To-do List (thêm / xoá / đánh dấu hoàn thành, bộ đếm tự động) |
| ex17 | Kiểm tra dữ liệu biểu mẫu bằng JavaScript – Form Validation (đăng ký tài khoản, viền xanh / đỏ, thông báo lỗi cụ thể) |
| ex18 | Bài viết "Bông điên điển" & Danh sách ẩm thực 2 cột (Grid 2fr 1fr, drop cap `::first-letter`, `columns: 2`) |
| ex19 | Trang địa danh "Mũi Né – Huyền bí và quyến rũ" (Grid 300px 1fr, tiêu đề vàng bóng đổ kép, khung `2px dashed`, tô đỏ từ khoá địa danh) |
| ex20 | Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter (13 hiệu ứng Gray, Xray, Invert, FlipH, FlipV, Glow, Shadow, Bold Shadow, DropShadow, Blur, Wave, Mask, Alpha; chữ ánh kim `background-clip: text`, chọn nút thuần CSS bằng `:checked ~`) |
| ex21 | Hệ thống bài tập Lập trình Web – Bố cục cộng thông tin 4 vùng với CSS Grid Areas (banner `#C62828` kéo dài 3 cột, menu dọc 200px chuyển sắc `#C62828 → #8E0000`, nội dung chính `1fr` có hộp vàng `#FFE082` và khung nội dung, cột quảng cáo 160px; `@media (max-width: 768px)` gộp về 1 cột) |
| ex22 | Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS (bảng biến màu `:root` / `body.toi`, nút gạt `.cong-gat` 64×32 trượt bằng `translateX`, 3 thẻ `.the` chuyển màu `transition 0.3s`, dòng trạng thái hiện tại) |
| ex23 | Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom (lưới 6 ảnh danh thắng 3 cột `repeat(3, 1fr)` gap 16px tối đa 1000px; ô ảnh `.o-anh` bo góc 12px, `overflow: hidden`; ảnh cao 180px `object-fit: cover`, mặc định `scale(1.02)`, rê chuột phóng to `scale(1.12)` với `transition: transform 0.4s ease`; lớp phủ `.lop-phu` chữ trắng trên nền `linear-gradient(transparent, rgba(0, 0, 0, 0.75))` đặt bằng `position: absolute; inset: auto 0 0 0`; không dùng JavaScript) |
| ex24 | Bảng giá dịch vụ 3 gói chuyên nghiệp – Pricing Table (lưới `.plans` 3 cột `repeat(3, 1fr)` gap 20px `align-items: stretch`; 3 thẻ `article.plan` nền trắng viền `1px solid #e2e8f0` bo góc 14px `padding: 26px 22px` flex dọc; gói giữa `.plan.hot` viền `2px solid #4f46e5`, `transform: translateY(-10px)`, `box-shadow: 0 18px 40px rgba(79, 70, 229, 0.22)`; nhãn `.tag` bo tròn 999px nền `#eef2ff` chữ `#4338ca`; giá `.price` 36px/800 `#1e293b` kèm đơn vị `span` 14px `#64748b`; `.quyen-loi` `flex: 1` để nút `.nut` luôn thẳng hàng ở đáy thẻ; nút gói Pro nền `#4f46e5` chữ trắng, hover / active chuyển động mượt bằng CSS; `@media (max-width: 768px)` về 1 cột và bỏ `translateY`; không dùng JavaScript) |
| ex25 | Trang du lịch với Navbar & Grid – Bootstrap 6.0.0-alpha.2 (thanh điều hướng `nav.navbar.lg:navbar-expand.bg-primary[data-bs-theme="dark"]` có thương hiệu `a.navbar-brand.fw-bold` "CSE.TLU Travel", nút thu gọn `button.btn-icon.navbar-toggler` chứa `span.navbar-toggler-icon` mở `dialog.drawer.drawer-end#menu` gồm `.drawer-header` (`.drawer-title` + `.btn-close[data-bs-dismiss="drawer"]`) và `.drawer-body` với `ul.nav.navbar-nav.ms-auto` 3 mục Trang chủ (`.active`, `aria-current="page"`) / Điểm đến / Liên hệ — màn ≥ 1024px menu tự giãn ngang trong navbar, màn hẹp hơn bấm nút thu gọn để drawer trượt vào từ cạnh phải; khối hero `.container.py-7` chứa `.p-7.mb-7.bg-white.rounded-5.shadow-sm` với `h1.fs-3xl.fw-bold` "Khám phá Việt Nam" và `p.fg-3.mb-0` mô tả; lưới `row g-7` (gap 24px) × 3 cột `md:col-4` (≥ 768px) chứa `article.card.h-100.shadow-sm` có `img.card-img-top` cao 180px `object-fit: cover`, `h5.card-title`, `p.card-text.fg-3`, nút `a.btn-outline.theme-primary.btn-sm.align-self-start` "Xem thêm" cho Vịnh Hạ Long, Thác Bản Giốc, Đỉnh Fansipan; footer `bg-black fg-white text-center py-5 mt-7` "© 2026 CSE.TLU - Bootstrap 6") |
| ex26 | Form đăng ký CLB Lập trình Web – Bootstrap 6.0.0-alpha.2 (thân trang `body.bg-1.py-7` chứa `main.container` với thẻ `.card.club-card.shadow-sm.mx-auto` rộng tối đa 728px canh giữa; `.card-header.bg-success.fg-contrast-success.fw-bold.fs-lg` nền xanh lá chữ trắng đậm "Đăng ký Câu lạc bộ Lập trình Web", thân `.card-body.p-7`; biểu mẫu `form#frmClb.row.g-5[data-bs-validate]` gồm 4 ô `.md:col-6.form-field` (Họ và tên `#hoTen` placeholder "Nguyễn Văn A", Mã sinh viên `#maSv` "2251172001", Email `#email` "sv@tlu.edu.vn", Lớp `select#lop.form-control` 4 lựa chọn 64KTPM1 / 64KTPM2 / 64CNTT1 / 64HTTT1), hàng `.col-12.form-group` "Kỹ năng yêu thích" với `.d-flex.flex-wrap.gap-7` chứa 3 radio `.form-field > input.radio` (HTML5 / CSS3 mặc định, JavaScript, Bootstrap 6), `textarea#mucTieu.form-control[rows="3"]`, ô `input.check#camKet` cam kết (checked, required), hàng `.col-12.text-end` với `button.btn-solid.theme-secondary.me-3[type="reset"]` "Nhập lại" và `button.btn-solid.theme-success[type="submit"]` "Đăng ký ngay"; hộp `#ketQua.alert.theme-success.mt-5.mb-0.d-none[role="alert"]` ngay dưới form; `js/script.js` chặn `submit` bằng `e.preventDefault()`, kiểm tra `form.checkValidity()`, ghi dòng "Đăng ký thành công: Họ tên (Mã SV – Lớp) / Kỹ năng: …" vào `#ketQua` rồi bỏ `d-none`; nút "Nhập lại" ẩn lại hộp thông báo) |
| ex27 | Danh lam thắng cảnh – Card, Dialog & Accordion – Bootstrap 6.0.0-alpha.2 (thân trang `body.bg-1.py-7` chứa `main.container`; tiêu đề `h2.text-center.fg-danger.mb-7` "Danh lam thắng cảnh" màu đỏ cỡ 32px; lưới `.row.g-7` (gap 24px) × 3 cột `sm:col-6 lg:col-4` (≥ 1024px 3 cột, 576–1023px 2 cột, < 576px 1 cột) gồm 3 `article.card.h-100.shadow-sm` với `img.card-img-top` cao 175px `object-fit: cover` (`images/2-son-doong.jpg`, `images/5-mekong.jpg`, `images/6-phong-nha.jpg`), `.card-body` chứa `h5.card-title` (Hang Sơn Đoòng / Đồng bằng sông Cửu Long / Động Phong Nha), `p.card-text.fg-3` mô tả, `button.btn-solid.theme-danger.mt-auto.w-100` "Chi tiết" có `data-bs-toggle="dialog" data-bs-target="#md"` kèm `data-title`, `data-info`; khối `.accordion.theme-primary.mt-7.shadow-sm#ac` gồm 2 `details.accordion-item[name="ac"]` (mục đầu có `open`) "Kinh nghiệm du lịch" / "Chi phí dự kiến", mỗi mục `summary.accordion-header` (chữ + `svg.accordion-icon` mũi tên) và `.accordion-body`; hộp thoại `<dialog class="dialog" id="md" aria-labelledby="mdTitle">` gồm `.dialog-header` (`h5.dialog-title#mdTitle` + `button.btn-close[data-bs-dismiss="dialog"]`), `.dialog-body#mdBody`, `.dialog-footer` (`button.btn-solid.theme-secondary[data-bs-dismiss="dialog"]` "Đóng"); `<script type="module">` nội tuyến lắng nghe `show.bs.dialog` trên `#md`, đọc `event.relatedTarget.dataset.title` / `.dataset.info` đổ vào `#mdTitle` / `#mdBody` trước khi hộp thoại hiện) |
| ex28 | Khám phá điểm đến – Carousel & Tabs – Bootstrap 6.0.0-alpha.2 (thân trang `body.bg-1.py-7` chứa `main.container` rộng tối đa 980px; tiêu đề `h1.text-center.fg-primary.fw-bold.mb-7` "Khám phá điểm đến"; trình chiếu `#trinh.carousel.carousel-overlay.slide.rounded.overflow-hidden.shadow[data-bs-autoplay="true"]` gồm `.carousel-inner` chứa 3 `div.carousel-item.position-relative` (slide 1 `active`): ảnh `img.d-block.w-100` cao 360px `object-fit: cover` (`images/1-vinh-ha-long.jpg`, `images/2-son-doong.jpg`, `images/3-thac-ban-gioc.jpg`) và hộp chú thích `div.position-absolute.bottom-0.start-50.translate-middle-x.mb-12.bg-black.bg-opacity-50.fg-white.text-center.rounded.px-7.py-3` chứa `h5` + `p.mb-0` (Vịnh Hạ Long – Kỳ quan thiên nhiên thế giới / Hang Sơn Đoòng – Khám phá lòng đất kỳ vĩ / Thác Bản Giốc – Vẻ đẹp biên cương Việt Nam); `.carousel-overlay-controls` chứa nút trước `button.btn-icon.btn-subtle.theme-secondary[data-bs-target="#trinh"][data-bs-slide="prev"]` (icon `span.carousel-icon-prev` + `span.visually-hidden` "Trước"), `.carousel-indicators` gồm 3 nút `[data-bs-slide-to="0|1|2"]` (`aria-label="Slide 1|2|3"`, nút đầu `active` + `aria-current="true"`) và nút tiếp `[data-bs-slide="next"]` (icon `span.carousel-icon-next` + `span.visually-hidden` "Tiếp"); bên dưới là `.d-flex.justify-content-center.mt-9` chứa `ul.nav.nav-pills` với 3 `li.nav-item > button.nav-link[data-bs-toggle="tab"]` (Giới thiệu `#t1` đang `active`, Lịch trình `#t2`, Chi phí `#t3`) và `.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm` chứa 3 `div.tab-pane` (`#t1` có `show active`) với nội dung giới thiệu / lịch trình 3 ngày / chi phí trọn gói 4.900.000đ; carousel tự chạy 5 giây mỗi slide, đổi slide bằng nút mũi tên, chấm chỉ báo hoặc phím mũi tên trái/phải, đổi tab bằng cách bấm vào tên tab) |
| ex29 | Bảng kết quả học tập – Bảng dữ liệu sinh viên & Phân trang – Bootstrap 6.0.0-alpha.2 (thân trang `body.bg-1.py-7` chứa `main.container > .card.shadow-sm > .card-body.p-7`; thanh tiêu đề `div.d-flex.justify-content-between.align-items-center.mb-5` gồm `h4.fw-bold.mb-0` "Bảng kết quả học tập" và `span.badge.badge-lg.theme-primary` "Học kỳ 2 - 2026"; `.table-responsive` bọc `table.table.table-striped.table-hover.align-middle` với `thead[data-bs-theme="dark"]` 6 cột `#`, Mã SV, Họ và tên, Lớp, Điểm TB, Trạng thái và `tbody` 5 sinh viên 2251172001–2251172005 (cột Trạng thái là `span.badge.theme-success` "Đạt" ×4 và `span.badge.theme-warning` "Thi lại" của Phạm Minh Dũng – 4.2 điểm); `nav[aria-label="Phân trang kết quả học tập"] > ul.pagination.justify-content-center.mb-0` gồm 5 `li.page-item > a.page-link[href="#"]`: Trước (`.disabled`, `aria-disabled="true"`, `tabindex="-1"`), 1 (`.active`, `aria-current="page"`), 2, 3, Sau; `<script type="module">` nội tuyến bắt sự kiện click trên `.pagination` để dời `.active` + `aria-current="page"` theo trang được chọn, bật / khoá nút Trước và Sau theo vị trí trang và chặn nhảy tới `href="#"`) |

## Installation

Không cần cài đặt thư viện hay công cụ build — toàn bộ bài tập là HTML, CSS và JavaScript thuần, chạy trực tiếp trên trình duyệt.

```bash
# 1. Tải mã nguồn về máy (thay <ten-tai-khoan> bằng tên tài khoản GitHub của bạn)
git clone https://github.com/<ten-tai-khoan>/cse122-2551261094.git
cd cse122-2551261094

# 2. Mở một bài bất kỳ để xem, ví dụ Bài 23
#    - Cách 1: mở trực tiếp tệp ex23/index.html bằng trình duyệt (Chrome, Edge, Firefox, ...)
#    - Cách 2 (khuyến nghị): mở thư mục bằng VS Code, cài tiện ích Live Server rồi bấm "Go Live"
```

Không cần cài `npm`, không cần biên dịch — thư mục `images/` và `css/` được tham chiếu bằng đường dẫn tương đối nên chỉ cần giữ nguyên cấu trúc thư mục là chạy được. Riêng **Bài 25** và **Bài 26** nạp Bootstrap 6.0.0-alpha.2 từ CDN jsDelivr (`<link>` CSS và `<script type="module">` JS trong `<head>`) nên cần có kết nối Internet khi mở trang; nếu mất mạng, trang vẫn hiển thị nội dung và JavaScript tự viết vẫn chạy nhưng mất định dạng (Bài 25: nút thu gọn menu không hoạt động; Bài 26: không thấy viền đỏ báo lỗi nhưng nút Đăng ký vẫn kiểm tra và hiện đúng thông báo).

## Usage

1. Mở thư mục `exNN` tương ứng với bài muốn xem.
2. Mở tệp `index.html` bằng trình duyệt (Chrome, Edge, Firefox, ...) hoặc dùng tiện ích **Live Server** trong VS Code.
3. Với Bài 10, bấm **Gửi liên hệ** khi để trống ô bắt buộc để xem thông báo lỗi, hoặc nhập đầy đủ thông tin để xem thông báo gửi thành công; nút **Nhập lại** xóa nội dung và thông báo.
4. Với Bài 11, bấm vào một ảnh để mở ảnh phóng to kèm chú thích; bấm nút **×**, phím `Esc` hoặc bấm ra ngoài để đóng.
5. Với Bài 12, trang tự điền ngày hiện tại; nhập **Ngày / Tháng / Năm** rồi bấm **In lịch** để tờ lịch và thứ trong tuần cập nhật ngay mà không tải lại trang. Dòng chào tự đổi theo giờ hệ thống: sáng (trước 12h), chiều (12h–17h), tối (từ 18h).
6. Với Bài 13, mở trang là đồng hồ LED chạy theo giờ hệ thống dạng `hh:mm:ss`; hai dấu hai chấm nhấp nháy mỗi giây và lời chào bên dưới tự đổi theo buổi (sáng / chiều / tối).
7. Với Bài 14, mở trang là dải tiêu đề xanh lá – chữ vàng, đoạn dẫn nhập in nghiêng và lưới 3 cột × 2 hàng gồm 6 thẻ kỳ quan được JavaScript kết xuất từ mảng dữ liệu; thu hẹp cửa sổ trình duyệt để xem lưới tự chuyển còn 2 cột rồi 1 cột.
8. Với Bài 15, bấm các phím số và phép tính để nhập biểu thức: dòng trên hiển thị biểu thức đang nhập (ví dụ `12 + 8 × 3`), dòng dưới hiển thị kết quả ngay khi biểu thức hợp lệ (ví dụ `36`); bấm **=** để chốt kết quả, **C** để xóa sạch. Nút **( )** tự mở/đóng ngoặc hợp lệ, nút **%** đổi số phía trước thành phần trăm (vd `200 × 10% = 20`).
9. Với Bài 16, nhập tên công việc vào ô nhập rồi bấm **Thêm** hoặc nhấn `Enter` để thêm việc mới (ô nhập tự xoá trắng); bấm vào dòng công việc hoặc ô vuông bên trái để bật / tắt trạng thái hoàn thành (ô vuông tô tím, chữ gạch ngang chuyển màu xám); bấm **Xoá** để xoá công việc khỏi danh sách. Dòng "Còn X việc chưa hoàn thành" ở chân danh sách tự cập nhật sau mỗi thao tác thêm, xoá hoặc đánh dấu.
10. Với Bài 17, nhập lần lượt **Họ và tên** (tối thiểu 2 ký tự), **Email** (đúng dạng `ten@tenmien`, ví dụ `an.nv@tlu.edu.vn`), **Mật khẩu** (tối thiểu 6 ký tự) và **Xác nhận mật khẩu** (trùng khớp ô Mật khẩu). Ngay khi gõ, mỗi ô tự kiểm tra: hợp lệ thì viền xanh lá `#16a34a` kèm dòng "✓ Hợp lệ"; chưa hợp lệ thì viền đỏ `#dc2626`, nền hồng nhạt kèm dòng "✗ Lý do lỗi cụ thể". Bấm **Đăng ký** sẽ kiểm tra toàn bộ biểu mẫu, báo lỗi ở mọi ô sai và đưa con trỏ tới ô sai đầu tiên; nếu tất cả hợp lệ sẽ hiện thông báo đăng ký thành công.
11. Với Bài 18, mở trang là bài viết theo bố cục báo giấy với phông chữ có chân (Times New Roman): tiêu đề cam đậm "Bông điên điển" kèm dòng phụ "Món ngon mùa nước nổi", đoạn văn bên trái có chữ cái đầu **M** in hoa màu cam cỡ lớn (drop cap) chiếm 2 dòng, ảnh bông điên điển nằm ở cột phải. Bên dưới là khung "Hương vị miền Nam" viền xanh lá, chữ nghiêng đậm, danh sách 7 món chia 2 cột (4 trái / 3 phải). Thu hẹp cửa sổ trình duyệt để xem ảnh tự xuống dưới đoạn văn và danh sách chuyển còn 1 cột trên điện thoại.
12. Với Bài 19, mở trang là bố cục 2 cột: cột trái (300px) là ảnh đồi cát Mũi Né bo góc 8px có bóng đổ; cột phải gồm tiêu đề "Mũi Né – Huyền bí và quyến rũ" màu vàng đồng có bóng đổ nổi khối và khung viền nét đứt màu cam bo góc 8px chứa 2 đoạn văn giới thiệu, trong đó các từ khoá địa danh **Phan Thiết** và **Hòn Rơm** được tô đỏ in đậm. Thu hẹp cửa sổ trình duyệt dưới 720px để ảnh tự xuống trên, tiêu đề và khung văn bản về 1 cột.
13. Với Bài 20, mở trang là khung trưng bày nền tối `#1c2226` bo góc 12px chứa ảnh hoa hồng `images/hoahong.gif` (nền trong suốt) và dòng chữ nghệ thuật "Special For You" in nghiêng màu vàng ánh kim chuyển sắc; mặc định nút **Gray** được chọn (nền xanh `#0d6efd`, ảnh `grayscale(1)`). Bấm lần lượt 13 nút **Gray · Xray · Invert · FlipH · FlipV · Glow · Shadow · Bold Shadow · DropShadow · Blur · Wave · Mask · Alpha** để xem ảnh chuyển ngay sang hiệu ứng tương ứng với chuyển động mượt (`transition`): Xray = âm bản trắng đen, FlipH / FlipV = lật ngang / dọc, Glow = quầng sáng vàng, các nút Shadow = bóng đổ, Blur = làm mờ, Wave = gợn sóng bằng SVG filter, Mask = mặt nạ mờ dần quanh viền ảnh, Alpha = giảm độ mờ đục. Thu hẹp cửa sổ trình duyệt để xem khung và các nút tự co, xuống dòng gọn gàng.
14. Với Bài 21, mở trang là bố cục cộng thông tin 4 vùng dựng bằng `grid-template-areas`: trên cùng là banner đỏ `#C62828` có ảnh nền `Nen_banner.jpg`, logo `LogoTT.gif` bên trái và tiêu đề "Hệ thống bài tập Lập trình Web"; bên trái là menu dọc rộng 200px nền chuyển sắc đỏ có 4 liên kết (Ngôn ngữ HTML, Ngôn ngữ JavaScript, Các đối tượng trong JavaScript, CSS và bố cục hiện đại); ở giữa là vùng nội dung chính rộng `1fr` gồm tiêu đề "Bài tập HTML cơ bản", hộp vàng `#FFE082` chứa menu con nằm ngang (Đảo chuỗi, Phân tích chuỗi, Tìm và thay thế) và khung nội dung có viền; bên phải là cột quảng cáo rộng 160px xếp dọc `Qcao01.gif` và `Qcao02.gif`. Thu hẹp cửa sổ trình duyệt dưới 768px để 4 vùng tự gộp về 1 cột theo thứ tự banner → menu → nội dung → quảng cáo.
15. Với Bài 22, mở trang là giao diện chế độ Sáng (nền trắng, 3 thẻ thông tin nền xám nhạt, chữ xanh `#2563eb`). Bấm nút gạt hình viên thuốc ở góc phải thanh đầu trang để chuyển sang chế độ Tối: JavaScript thêm class `.toi` vào `<body>`, bảng biến CSS bị ghi đè nên toàn bộ nền, chữ, 3 thẻ và tiêu đề đổi màu đồng loạt với hiệu ứng chuyển màu mượt `0.3s`, chấm tròn trắng trượt sang phải; dòng trạng thái cuối trang đổi thành "Đây là giao diện ở chế độ TỐI (đang bật).". Bấm gạt lần nữa để quay lại chế độ Sáng.
16. Với Bài 23, mở trang là "Thư viện ảnh — Hiệu ứng Hover" gồm tiêu đề, dòng hướng dẫn và lưới 3 cột × 2 hàng gồm 6 ảnh danh thắng (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Săn mây Tà Xùa, Đồng bằng sông Cửu Long, Động Phong Nha). Đưa chuột (rê chuột) lên một ô ảnh bất kỳ: ảnh bên trong phóng to mượt từ `scale(1.02)` lên `scale(1.12)` trong `0.4s` nhưng vẫn nằm gọn trong khung bo góc 12px nhờ `overflow: hidden`; đồng thời tên địa danh màu trắng luôn hiển thị trên lớp phủ gradient đen mờ ở đáy mỗi ô ảnh. Thu hẹp cửa sổ trình duyệt để xem lưới tự chuyển còn 2 cột (dưới 720px) rồi 1 cột (dưới 480px). Trang cũng tự đổi sang bảng màu tối khi hệ điều hành đang bật chế độ tối (`prefers-color-scheme: dark`) và tắt hiệu ứng phóng to khi bật giảm chuyển động (`prefers-reduced-motion: reduce`).
17. Với Bài 24, mở trang là bảng giá khoá học 3 gói xếp trên 1 hàng: **Starter** (nhãn CƠ BẢN, `0 đ`, nút "Bắt đầu"), **Pro** (nhãn PHỔ BIẾN NHẤT, `499 k/tháng`, nút "Đăng ký ngay") và **Team** (nhãn NÂNG CAO, `1.2 tr/tháng`, nút "Liên hệ"). Thẻ gói Pro được làm nổi bật: viền chàm dày 2px, nhấc cao hơn 2 thẻ kia 10px (`translateY(-10px)`), đổ bóng màu chàm và nút màu tím chàm `#4f46e5` chữ trắng. Rê chuột lên nút để thấy nền đổi màu mượt (`transition 0.2s`), nhấn giữ nút để thấy nút hạ xuống 1px (`translateY(1px)`); ba nút luôn nằm thẳng hàng ở đáy thẻ dù gói Pro có nhiều quyền lợi hơn. Thu hẹp cửa sổ trình duyệt xuống dưới 768px để 3 gói xếp dọc 1 cột và gói Pro bỏ nhấc cao. Trang cũng tự đổi bảng màu tối khi hệ điều hành bật chế độ tối và tắt chuyển động khi bật giảm chuyển động.
18. Với Bài 25, mở trang (có Internet) là trang du lịch dựng bằng Bootstrap 6: thanh điều hướng nền xanh `bg-primary` với thương hiệu **CSE.TLU Travel** bên trái và 3 mục menu bên phải (**Trang chủ** đang chọn sáng hơn, **Điểm đến**, **Liên hệ**); bấm một mục để cuộn mượt tới vùng tương ứng (khối giới thiệu, lưới điểm đến, chân trang). Bên dưới là khối giới thiệu nền trắng bo góc có tiêu đề lớn "Khám phá Việt Nam", rồi lưới 3 cột 3 thẻ địa danh **Vịnh Hạ Long**, **Thác Bản Giốc**, **Đỉnh Fansipan** (ảnh cao 180px bằng nhau, nút "Xem thêm" viền xanh mở tab Wikipedia mới) và chân trang nền đen "© 2026 CSE.TLU - Bootstrap 6". Thu hẹp cửa sổ trình duyệt: dưới 1024px menu ẩn vào nút thu gọn (ba gạch) ở góc phải navbar — bấm nút để mở drawer trượt vào từ cạnh phải, đóng bằng nút **×**, phím `Esc` hoặc phóng to lại ≥ 1024px; dưới 768px 3 thẻ xếp dọc 1 cột. Trang cũng tự chuyển nền tối theo chế độ tối của hệ điều hành (riêng khối giới thiệu `bg-white` giữ nền trắng và chữ đậm để luôn đủ tương phản).
19. Với Bài 26, mở trang (có Internet) là biểu mẫu đăng ký CLB Lập trình Web dựng bằng Bootstrap 6 trong thẻ nền trắng rộng 728px canh giữa, đầu thẻ là thanh xanh lá chữ trắng đậm "Đăng ký Câu lạc bộ Lập trình Web". Điền **Họ và tên**, **Mã sinh viên**, **Email**, chọn **Lớp**, kỹ năng yêu thích, mục tiêu rồi bấm **Đăng ký ngay** (hoặc nhấn `Enter` trong ô nhập): trang không tải lại mà hiện ngay hộp thông báo xanh lá nhạt "Đăng ký thành công: Họ tên (Mã SV – Lớp) / Kỹ năng: …" bên dưới biểu mẫu. Bỏ trống ô bắt buộc, gõ email sai định dạng hoặc bỏ tích cam kết rồi bấm **Đăng ký ngay** để thấy viền đỏ `:user-invalid` trên ô lỗi và biểu mẫu bị giữ lại; bấm **Nhập lại** để đưa các ô về mặc định và ẩn hộp thông báo. Thu hẹp cửa sổ trình duyệt: dưới 768px hai cột đầu tự xếp dọc 100% (cột `md:col-6`), hàng radio tự xuống dòng; trang cũng tự chuyển nền tối theo chế độ tối của hệ điều hành.
20. Với Bài 27, mở trang (có Internet) là trang "Danh lam thắng cảnh" dựng bằng Bootstrap 6: tiêu đề đỏ canh giữa, bên dưới là lưới 3 thẻ địa danh **Hang Sơn Đoòng**, **Đồng bằng sông Cửu Long**, **Động Phong Nha** (ảnh cao 175px bằng nhau, mô tả xám, nút đỏ **Chi tiết** rộng hết thẻ và luôn thẳng hàng ở đáy). Bấm **Chi tiết** ở một thẻ: hộp thoại giữa màn hình hiện lên (nền trang mờ và tối đi, cuộn trang bị khoá) với tiêu đề và thông tin lịch trình – giá vé đúng của địa danh vừa bấm; đóng bằng nút **×**, nút **Đóng**, phím `Esc` hoặc bấm vào nền tối bên ngoài, sau đó tiêu điểm trở về nút vừa bấm. Bên dưới lưới thẻ là khối accordion 2 mục "Kinh nghiệm du lịch" (mở sẵn, đầu mục nền xanh nhạt chữ xanh, mũi tên quay lên) và "Chi phí dự kiến" — bấm mục còn lại để mở, mục đang mở tự đóng. Thu hẹp cửa sổ trình duyệt: dưới 1024px lưới còn 2 cột, dưới 576px còn 1 cột; trang cũng tự chuyển nền tối theo chế độ tối của hệ điều hành (kể cả hộp thoại đang mở).
21. Với Bài 28, mở trang (có Internet) là trang "Khám phá điểm đến" dựng bằng Bootstrap 6: tiêu đề xanh dương canh giữa, bên dưới là trình chiếu ảnh 3 slide **Vịnh Hạ Long**, **Hang Sơn Đoòng**, **Thác Bản Giốc** (ảnh cao 360px phủ kín khung bo góc) — mỗi slide có hộp chú thích nền đen mờ 50% chữ trắng ở đáy ảnh. Mở trang là slide 1 tự chạy (thanh tiến độ trắng chạy dần trên chấm chỉ báo màu trắng; ảnh tự chuyển sang slide kế sau 5 giây và quay vòng về slide đầu hết 3 ảnh). Di chuột vào khung ảnh để tạm dừng, rời chuột để chạy tiếp; bấm nút mũi tên vuông bên trái / phải, bấm chấm chỉ báo hoặc nhấn `←` / `→` khi tiêu điểm ở khung để chuyển slide thủ công (thao tác tay sẽ tắt tự chạy). Bên dưới là thanh tab dạng viên thuốc **Giới thiệu** (đang chọn nền xanh chữ trắng) · **Lịch trình** · **Chi phí**; bấm mỗi tab để khung nội dung viền xám bên dưới đổi sang đoạn văn tương ứng (lịch trình 3 ngày, chi phí trọn gói 4.900.000đ/người). Việc chuyển slide và chuyển tab hoàn toàn độc lập nhau. Thu hẹp cửa sổ trình duyệt để xem ảnh co theo chiều ngang, hộp chú thích tự xuống dòng, thanh tab và khung nội dung trải hết chiều rộng; trang cũng tự đổi bản màu tối theo chế độ tối của hệ điều hành (nền, khung nội dung, nút mũi tên, chấm chỉ báo — riêng hộp chú thích trên ảnh vẫn là chữ trắng trên nền đen mờ để đủ tương phản).
22. Với Bài 29, mở trang (có Internet) là trang "Bảng kết quả học tập" dựng bằng Bootstrap 6: khung thẻ nền trắng bo góc, thanh tiêu đề có tên bảng in đậm bên trái và huy hiệu xanh dương "Học kỳ 2 - 2026" bên phải. Bên dưới là bảng 6 cột (#, Mã SV, Họ và tên, Lớp, Điểm TB, Trạng thái) với đầu bảng nền đen chữ trắng và 5 dòng sinh viên tô sọc xen kẽ; rê chuột lên dòng nào thì dòng đó đậm lên. Cột Trạng thái hiện huy hiệu màu: xanh lá "Đạt" (4 sinh viên) và vàng "Thi lại" (Phạm Minh Dũng, 4.2 điểm). Dưới cùng là thanh phân trang canh giữa gồm Trước · 1 · 2 · 3 · Sau: mở trang là trang 1 đang chọn (nền xanh chữ trắng) và nút Trước bị khoá (nền xám, bấm không có tác dụng); bấm số 2 hoặc 3 (hay nút Sau) để chuyển trang đang chọn và nút Trước được mở lại; tới trang 3 thì nút Sau bị khoá; điều hướng bàn phím bằng Tab / Enter cũng hoạt động (bỏ qua nút đang khoá). Thu hẹp cửa sổ trình duyệt: bảng nằm trong khung tự cuộn ngang khi màn hình hẹp hơn nội dung bảng còn trang không bị tràn ngang, thanh phân trang vẫn đủ 5 nút; trang cũng tự đổi bản màu tối theo chế độ tối của hệ điều hành (riêng đầu bảng vẫn nền đen chữ trắng, huy hiệu giữ nguyên màu).

## Result

![Kết quả Bài 10 - Biểu mẫu liên hệ khách hàng](ex10/screenshots/ex10-contact-form.png)

![Kết quả Bài 11 - Thư viện ảnh danh thắng Việt Nam](ex11/screenshots/ex11-gallery.png)

![Kết quả Bài 12 - Ứng dụng in lịch tờ theo Ngày – Tháng – Năm](ex12/screenshots/ex12-calendar.png)

![Kết quả Bài 13 - Đồng hồ số điện tử thời gian thực](ex13/screenshots/ex13-clock.png)

![Kết quả Bài 14 - Trang chuyên đề "6 Kỳ quan thiên nhiên Việt Nam"](ex14/screenshots/ex14-wonders.png)

![Kết quả Bài 15 - Ứng dụng Máy tính bỏ túi đơn giản (Calculator)](ex15/screenshots/ex15-calculator.png)

![Kết quả Bài 16 - Ứng dụng Quản lý danh sách việc cần làm (To-do List)](ex16/screenshots/ex16-todo-list.png)

![Kết quả Bài 17 - Kiểm tra dữ liệu biểu mẫu (trạng thái hợp lệ)](ex17/screenshots/ex17-form-validation.png)

![Kết quả Bài 17 - Kiểm tra dữ liệu biểu mẫu (trạng thái báo lỗi)](ex17/screenshots/ex17-form-validation-errors.png)

![Kết quả Bài 18 - Bài viết "Bông điên điển" & Danh sách ẩm thực 2 cột](ex18/screenshots/ex18-bong-dien-dien.png)

![Kết quả Bài 19 - Trang địa danh "Mũi Né – Huyền bí và quyến rũ"](ex19/screenshots/ex19-mui-ne.png)

![Kết quả Bài 20 - Phòng thí nghiệm hiệu ứng ảnh (trạng thái mặc định Gray)](ex20/screenshots/ex20-filter-lab.png)

![Kết quả Bài 20 - Thử nghiệm đủ 13 hiệu ứng ảnh](ex20/screenshots/ex20-effects-grid.png)

![Kết quả Bài 20 - Giao diện trên điện thoại (390px)](ex20/screenshots/ex20-filter-lab-mobile.png)

![Kết quả Bài 21 - Bố cục cộng thông tin 4 vùng (máy tính)](ex21/screenshots/ex21-layout-desktop.png)

![Kết quả Bài 21 - Giao diện trên điện thoại (390px, gộp về 1 cột)](ex21/screenshots/ex21-layout-mobile.png)

![Kết quả Bài 22 - Giao diện chế độ Sáng (máy tính)](ex22/screenshots/ex22-light.png)

![Kết quả Bài 22 - Giao diện chế độ Tối sau khi bật nút gạt (máy tính)](ex22/screenshots/ex22-dark.png)

![Kết quả Bài 22 - Giao diện chế độ Tối trên điện thoại (390px)](ex22/screenshots/ex22-mobile.png)

![Kết quả Bài 23 - Thư viện ảnh với hiệu ứng Hover Zoom (máy tính)](ex23/screenshots/ex23-desktop.png)

![Kết quả Bài 23 - Rê chuột vào ô ảnh "Hang Sơn Đoòng": ảnh phóng to 1.12 lần bên trong khung bo góc](ex23/screenshots/ex23-hover.png)

![Kết quả Bài 23 - Giao diện trên điện thoại (390px, lưới 1 cột)](ex23/screenshots/ex23-mobile.png)

![Kết quả Bài 23 - Giao diện khi hệ điều hành bật chế độ tối (prefers-color-scheme: dark)](ex23/screenshots/ex23-dark.png)

![Kết quả Bài 24 - Bảng giá khoá học 3 gói, gói Pro được làm nổi bật (máy tính)](ex24/screenshots/ex24-desktop.png)

![Kết quả Bài 24 - Giao diện trên điện thoại (390px, 3 gói xếp dọc 1 cột)](ex24/screenshots/ex24-mobile.png)

![Kết quả Bài 24 - Giao diện khi hệ điều hành bật chế độ tối (prefers-color-scheme: dark)](ex24/screenshots/ex24-dark.png)

![Kết quả Bài 25 - Trang du lịch Bootstrap 6 với navbar ngang và lưới 3 thẻ địa danh (máy tính 1280px)](ex25/screenshots/ex25-desktop.png)

![Kết quả Bài 25 - Giao diện trên điện thoại (390px, thanh điều hướng thu gọn, 3 thẻ xếp dọc 1 cột)](ex25/screenshots/ex25-mobile.png)

![Kết quả Bài 25 - Drawer menu trượt vào từ cạnh phải sau khi bấm nút thu gọn (390px)](ex25/screenshots/ex25-drawer.png)

![Kết quả Bài 25 - Giao diện khi hệ điều hành bật chế độ tối (prefers-color-scheme: dark)](ex25/screenshots/ex25-dark.png)

![Kết quả Bài 26 - Biểu mẫu đăng ký CLB Lập trình Web dựng bằng Bootstrap 6 (máy tính 1280px)](ex26/screenshots/ex26-desktop.png)

![Kết quả Bài 26 - Hộp thông báo "Đăng ký thành công" màu xanh lá hiện ngay dưới biểu mẫu sau khi gửi hợp lệ](ex26/screenshots/ex26-success.png)

![Kết quả Bài 26 - Giao diện trên điện thoại (390px, các trường xếp dọc 1 cột, nhóm radio tự xuống dòng)](ex26/screenshots/ex26-mobile.png)

![Kết quả Bài 26 - Giao diện khi hệ điều hành bật chế độ tối (prefers-color-scheme: dark)](ex26/screenshots/ex26-dark.png)

![Kết quả Bài 27 - Danh lam thắng cảnh: tiêu đề đỏ, lưới 3 thẻ địa danh và accordion đang mở mục "Kinh nghiệm du lịch" (máy tính 1280px)](ex27/screenshots/ex27-desktop.png)

![Kết quả Bài 27 - Hộp thoại "Chi tiết" của Hang Sơn Đoòng: nền trang được làm mờ tối phía sau](ex27/screenshots/ex27-dialog.png)

![Kết quả Bài 27 - Accordion đổi sang mục "Chi phí dự kiến": mục đang mở tự đóng](ex27/screenshots/ex27-accordion.png)

![Kết quả Bài 27 - Hộp thoại chi tiết Đồng bằng sông Cửu Long khi hệ điều hành bật chế độ tối (prefers-color-scheme: dark)](ex27/screenshots/ex27-dark.png)

![Kết quả Bài 27 - Giao diện trên điện thoại (390px, 3 thẻ xếp dọc 1 cột, mục accordion dài xuống dòng)](ex27/screenshots/ex27-mobile.png)

![Kết quả Bài 28 - Khám phá điểm đến: trình chiếu ảnh Vịnh Hạ Long kèm chú thích, chấm chỉ báo và thanh tab "Giới thiệu" đang chọn (máy tính 1280px)](ex28/screenshots/ex28-desktop.png)

![Kết quả Bài 28 - Chuyển sang slide 2 "Hang Sơn Đoòng" nhờ bấm nút mũi tên tiếp: chấm chỉ báo thứ 2 sáng lên, hộp chú thích đổi theo ảnh](ex28/screenshots/ex28-slide2.png)

![Kết quả Bài 28 - Tab "Lịch trình" được chọn: thanh tab đổi nền xanh sang mục giữa, khung nội dung hiện lộ trình 3 ngày](ex28/screenshots/ex28-tab-lichtrinh.png)

![Kết quả Bài 28 - Giao diện khi hệ điều hành bật chế độ tối (prefers-color-scheme: dark): nền, khung nội dung và nút mũi tên chuyển tối, tab "Chi phí" đang chọn](ex28/screenshots/ex28-dark.png)

![Kết quả Bài 28 - Giao diện trên điện thoại (390px, ảnh co theo màn hình, hộp chú thích xuống 2 dòng, thanh tab và khung nội dung trải hết chiều rộng)](ex28/screenshots/ex28-mobile.png)

![Kết quả Bài 29 - Bảng kết quả học tập 5 sinh viên với huy hiệu trạng thái và thanh phân trang trang 1 đang chọn (máy tính 1280px)](ex29/screenshots/ex29-desktop.png)

![Kết quả Bài 29 - Bấm trang 3: nút 3 chuyển nền xanh, nút Sau bị khoá màu xám, rê chuột vào dòng 2 làm dòng đó đậm lên](ex29/screenshots/ex29-page3-hover.png)

![Kết quả Bài 29 - Giao diện khi hệ điều hành bật chế độ tối (prefers-color-scheme: dark): nền, thẻ và bảng chuyển tối, đầu bảng và huy hiệu giữ nguyên](ex29/screenshots/ex29-dark.png)

![Kết quả Bài 29 - Giao diện trên điện thoại (375px): bảng cuộn ngang trong khung .table-responsive, thanh phân trang vẫn đủ 5 nút](ex29/screenshots/ex29-mobile.png)

![Kết quả Bài 29 - Cuộn ngang bảng trên điện thoại để xem hai cột Điểm TB và Trạng thái](ex29/screenshots/ex29-mobile-scroll.png)

## Technologies

- **HTML5**: thẻ ngữ nghĩa (`main`, `article`, `section`, `aside`, `header`, `footer`, `figure`, `figcaption`, `dialog`, `form`, `label`, `input`, `select`, `textarea`, `button`, `ul`, `li`, `strong`); Bài 20 thêm SVG nhúng (`svg`, `defs`, `filter`, `feTurbulence`, `feDisplacementMap`) để định nghĩa bộ lọc gợn sóng `#song`; Bài 21 dùng đúng cấu trúc 4 vùng của đề: `<header class="banner">`, `<nav class="menu-doc">` (4 liên kết trực tiếp), `<main>` (chứa `h2`, menu con `.hop-vang` và `<section class="khung-nd">`), `<aside class="quang-cao">` (2 ảnh quảng cáo có `alt`), tiêu đề đi từ `h1` (banner) xuống `h2` (nội dung), kèm `aria-label` cho các vùng điều hướng/quảng cáo; Bài 22 dùng `<header class="thanh-dau">` chứa `h1` "Chế độ Tối / Sáng" và `<button class="cong-gat" type="button" role="switch" aria-checked="false">` cho nút gạt, 3 `<article class="the">` (mỗi thẻ gồm `h2` + `p`), và `<p class="trang-thai" role="status" aria-live="polite">` cho dòng trạng thái hiện tại ở cuối trang; Bài 23 dùng `<header class="thanh-dau">` chứa `h1` "Thư viện ảnh — Hiệu ứng Hover" và `<p class="mo-ta">` hướng dẫn, `<main>` chứa `<div class="luoi-anh">` với 6 `<figure class="o-anh">`, mỗi ô gồm một `<img>` có `alt` mô tả nội dung ảnh và một `<figcaption class="lop-phu">` ghi tên địa danh (không có thẻ `<a>` hay `<script>` vì đề không yêu cầu); Bài 24 dùng `<header class="thanh-dau">` chứa `h1.tieu-de` "Bảng giá khoá học" và `<p class="mo-ta">`, `<main>` chứa `<div class="plans">` gồm đúng 3 `<article class="plan">` (thẻ giữa thêm class `hot`), mỗi thẻ theo thứ tự: `<span class="tag">` nhãn gói, `<h2 class="ten-goi">`, `<div class="price">` chứa đơn vị trong `<span>` (vd `499<span> k/tháng</span>`), `<ul class="quyen-loi">` với các `<li>`, và `<button class="nut" type="button">` (không dùng thẻ `<a>` tránh liên kết chết, không ảnh, không `<script>` vì đề chỉ yêu cầu HTML + CSS thuần, không nạp Bootstrap); Bài 25 dùng đúng cấu trúc của đề Bootstrap 6: `<body class="bg-1">`, `<nav class="navbar lg:navbar-expand bg-primary" data-bs-theme="dark">` chứa `<div class="container">` với `a.navbar-brand.fw-bold` (href `#trang-chu`), `button.btn-icon.navbar-toggler[type="button"][data-bs-toggle="drawer"][data-bs-target="#menu"]` chứa `span.navbar-toggler-icon`, và `<dialog class="drawer drawer-end" id="menu" aria-labelledby="menu-title">` gồm `.drawer-header` (`h2.drawer-title#menu-title` "Menu" + `button.btn-close[data-bs-dismiss="drawer"]`) và `.drawer-body` chứa `ul.nav.navbar-nav.ms-auto` với 3 `li.nav-item > a.nav-link` (mục "Trang chủ" có `.active` và `aria-current="page"`, href lần lượt `#trang-chu`, `#diem-den`, `#lien-he` trỏ tới 3 vùng có id thật nên không có liên kết chết); `<main>` gồm `<section class="container py-7" id="trang-chu">` chứa khối `.p-7.mb-7.bg-white.rounded-5.shadow-sm` với `h1.fs-3xl.fw-bold` và `p.fg-3.mb-0`, và `<section class="container" id="diem-den">` chứa `.row.g-7` gồm 3 `div.md:col-4`, mỗi cột là `<article class="card h-100 shadow-sm">` với `img.card-img-top` (ảnh `images/1-vinh-ha-long.jpg`, `images/3-thac-ban-gioc.jpg`, `images/4-fansipan.jpg` có `alt` mô tả), `.card-body` chứa `h5.card-title`, `p.card-text.fg-3` và `a.btn-outline.theme-primary.btn-sm.align-self-start` "Xem thêm" (`target="_blank" rel="noopener"` tới trang Wikipedia tiếng Việt); `<footer class="bg-black fg-white text-center py-5 mt-7" id="lien-he">` chứa `p.mb-0` "© 2026 CSE.TLU - Bootstrap 6"; `<head>` nạp Bootstrap 6.0.0-alpha.2 từ CDN jsDelivr: `bootstrap.min.css`, rồi `css/style.css` (ghi đè sau), và `bootstrap.bundle.min.js` với `type="module"` (bắt buộc vì Bootstrap 6 chỉ phát hành ES module); Bài 26 dùng đúng cấu trúc biểu mẫu của đề: `body.bg-1.py-7 > main.container > .card.club-card` với `.card-header` và `.card-body.p-7`, `form#frmClb.row.g-5[data-bs-validate]` gồm 4 cột `div.md:col-6.form-field` (mỗi cột `label.form-label.fw-semibold[for]` + `input.form-control` / `select.form-control`), `div.col-12.form-group` nhóm 3 radio `input.radio[name="kn"]` trong `.d-flex.flex-wrap.gap-7`, `textarea.form-control[rows="3"]`, cặp `input.check[type="checkbox"][checked][required]` + `label[for]`, 2 nút `button[type="reset"]` / `button[type="submit"]` (không có liên kết `href="#"` chết, không ảnh ngoài), hộp `div#ketQua.alert.theme-success[role="alert"]` đặt ngay dưới form; `<head>` nạp `bootstrap.min.css`, `css/style.css` rồi `bootstrap.bundle.min.js` (module), còn `<body>` kết thúc bằng `<script src="js/script.js"></script>` (script thường) đúng quy chuẩn nộp bài. Bài 27 dùng đúng cấu trúc của đề: `body.bg-1.py-7 > main.container` gồm `h2.text-center.fg-danger.mb-7`, `.row.g-7` với 3 `div.sm:col-6.lg:col-4 > article.card.h-100.shadow-sm` (mỗi thẻ `img.card-img-top` có `alt` mô tả + `.card-body` chứa `h5.card-title`, `p.card-text.fg-3`, `button.btn-solid.theme-danger.mt-auto.w-100[type="button"]`) và `.accordion.theme-primary.mt-7.shadow-sm#ac` gồm 2 `<details class="accordion-item" name="ac">` (`summary.accordion-header` chứa chữ + `svg.accordion-icon` mũi tên, `div.accordion-body`), sau `</main>` là `<dialog class="dialog" id="md" aria-labelledby="mdTitle">` gồm `.dialog-header` (`h5.dialog-title#mdTitle` + `button.btn-close[aria-label="Đóng"][data-bs-dismiss="dialog"]`), `.dialog-body#mdBody` và `.dialog-footer` (`button.btn-solid.theme-secondary[data-bs-dismiss="dialog"]` "Đóng"); vì đề không có thư mục `js/`, đoạn mã duy nhất được đặt trong `<script type="module">` nội tuyến ở cuối `<body>`; không có liên kết `href="#"` chết. Bài 28 dùng đúng cấu trúc của đề: `body.bg-1.py-7 > main.container` gồm `h1.text-center.fg-primary.fw-bold.mb-7` "Khám phá điểm đến", `#trinh.carousel.carousel-overlay.slide.rounded.overflow-hidden.shadow[data-bs-autoplay="true"]` chứa `.carousel-inner` với 3 `div.carousel-item.position-relative` (slide đầu `.active`), mỗi slide gồm `img.d-block.w-100` (ảnh `images/1-vinh-ha-long.jpg`, `images/2-son-doong.jpg`, `images/3-thac-ban-gioc.jpg` có `alt` mô tả) và hộp chú thích `div.position-absolute.bottom-0.start-50.translate-middle-x.mb-12.bg-black.bg-opacity-50.fg-white.text-center.rounded.px-7.py-3` chứa `h5` + `p.mb-0` (Bootstrap 6 đã bỏ `.carousel-caption` và `.carousel-control-prev/next` nên chú thích và nút đặt bằng tiện ích vị trí); tiếp theo là `.carousel-overlay-controls` gồm 2 nút `button.btn-icon.btn-subtle.theme-secondary[type="button"][data-bs-target="#trinh"][data-bs-slide="prev|next"]` (mỗi nút chứa `span.carousel-icon-prev` / `span.carousel-icon-next` vẽ mũi tên và `span.visually-hidden` "Trước" / "Tiếp" cho trình đọc màn hình) và `.carousel-indicators` với 3 `button[type="button"][data-bs-target="#trinh"][data-bs-slide-to="0|1|2"]` (`aria-label="Slide 1|2|3"`, nút đầu `.active` + `aria-current="true"`); phần tab gồm `.d-flex.justify-content-center.mt-9 > ul.nav.nav-pills` với 3 `li.nav-item > button.nav-link[type="button"][data-bs-toggle="tab"]` (Giới thiệu `#t1` có `.active`, Lịch trình `#t2`, Chi phí `#t3`) và `.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm` chứa 3 `div.tab-pane` (`#t1` có `.show.active`; nội dung 3 đoạn: giới thiệu tour 4 sao, lịch trình 3 ngày Hà Nội – Hạ Long / Quảng Bình – Sơn Đoòng / Cao Bằng – Bản Giốc, chi phí trọn gói 4.900.000đ/người); `<head>` nạp `bootstrap.min.css`, `css/style.css` rồi `bootstrap.bundle.min.js` (module) từ CDN jsDelivr như Bài 25–27, không có `js/script.js` riêng vì đề không có thư mục `js/`; không có liên kết `href="#"` chết. Bài 29 dùng đúng cấu trúc đề yêu cầu: `body.bg-1.py-7 > main.container > .card.shadow-sm > .card-body.p-7` gồm thanh tiêu đề `div.d-flex.justify-content-between.align-items-center.mb-5` (`h4.fw-bold.mb-0` "Bảng kết quả học tập" + `span.badge.badge-lg.theme-primary` "Học kỳ 2 - 2026"), `div.table-responsive > table.table.table-striped.table-hover.align-middle` với `thead[data-bs-theme="dark"]` chứa 6 `th[scope="col"]` (`#`, Mã SV, Họ và tên, Lớp, Điểm TB, Trạng thái) và `tbody` 5 `tr` (mỗi dòng 6 `td`; cột Trạng thái là `span.badge.theme-success` "Đạt" ×4 và `span.badge.theme-warning` "Thi lại"), `nav[aria-label="Phân trang kết quả học tập"] > ul.pagination.justify-content-center.mb-0` với 5 `li.page-item > a.page-link[href="#"]` (nút Trước có `.disabled`, `aria-disabled="true"`, `tabindex="-1"`; trang 1 có `.active` + `aria-current="page"`; các nút còn lại chưa có trạng thái); không có ảnh, không có thư mục `js/` nên mã phân trang đặt trong `<script type="module">` nội tuyến ở cuối `<body>` (đúng quy chuẩn thư mục của đề chỉ gồm `index.html` và `css/style.css`); các `href="#"` đều được xử lý bằng `event.preventDefault()` nên không có liên kết chết.
- **CSS3**: Grid, Flexbox, `object-fit: cover`, biến CSS khai báo trong `:root`, `@media` query cho giao diện responsive, `@keyframes` cho hiệu ứng nhấp nháy dấu hai chấm (Bài 13); Bài 14 dùng CSS Grid `repeat(3, 1fr)` với `gap`, viền dưới ảnh `border-bottom: 3px solid #2E7D32` và viền bo góc thẻ; Bài 15 dùng CSS Grid `repeat(4, 1fr)` cho bàn phím, nút `0` kéo dài 2 cột bằng `grid-column: span 2`, màn hình phông `monospace` căn phải với kết quả cỡ `34px`, `box-shadow` cho vỏ máy và `:hover`/`:active` tạo phản hồi khi bấm phím; Bài 16 dùng Flexbox cho thanh nhập liệu và từng dòng công việc, ô đánh dấu vuông bo góc tự vẽ bằng `appearance: none` kết hợp `border-radius` (viền tím nhạt `#c4b5fd`, khi hoàn thành tô nền tím `#6d28d9`), viền dưới `1px dashed #ede9fe` phân tách các dòng, `box-shadow` cho khung ứng dụng và `@media (max-width: 520px)` cho giao diện điện thoại; Bài 17 dùng biến CSS cho bảng màu kem cam – trắng (`#fff7ed`, `#c2410c`, `#dc2626`, `#16a34a`), lớp trạng thái `.field-input.invalid` / `.field-input.valid` đổi viền `2px` và nền ô nhập (`#fef2f2` / `#ffffff`), dòng thông báo `.field-message.error` / `.field-message.success`, nút Đăng ký rộng 100% bo góc 8px, `transition` cho viền/nền mượt và `@media (max-width: 520px)`; Bài 18 dùng phông chữ có chân `"Times New Roman", Times, serif` cho cả trang, CSS Grid `grid-template-columns: 2fr 1fr; gap: 24px` đặt đoạn văn bên trái – ảnh bên phải, `::first-letter` kết hợp `float: left`, `font-size: 3rem`, `color: #E65100` để tạo chữ cái đầu lớn (drop cap) chiếm 2 dòng chỉ cho đoạn đầu tiên, `h1 span` chuyển thành khối `display: block` cỡ `0.6em` làm dòng phụ đề, ảnh `border-radius: 8px`, khung `aside` nền xanh nhạt `#f4fbf4` viền `2px solid #2E7D32` bo góc 8px, tiêu đề phụ `font-style: italic` màu xanh `#2E7D32` và danh sách `columns: 2; column-gap: 24px` tự chia 7 mục thành 2 cột; `@media (max-width: 640px)` chuyển lưới về 1 cột, `@media (max-width: 420px)` chuyển danh sách về 1 cột trên điện thoại; Bài 19 dùng CSS Grid `grid-template-columns: 300px 1fr; gap: 24px` (ảnh trái cố định 300px – chữ phải co giãn), ảnh `border-radius: 8px` kèm `box-shadow: 0 6px 18px rgba(15, 23, 42, 0.22)`, tiêu đề `color: #C9A227; font-size: 28px` với bóng đổ kép `text-shadow: 2px 2px 3px rgba(120, 84, 8, 0.5), 0 4px 10px rgba(201, 162, 39, 0.35)`, khung nội dung `border: 2px dashed #E07B00; border-radius: 8px; padding: 20px` và lớp `.place-keyword` tô đỏ đậm `#C62828` cho từ khoá địa danh; `@media (max-width: 720px)` chuyển lưới về 1 cột, ảnh canh giữa tối đa 300px; Bài 20 dùng chuỗi `filter` CSS3 (`grayscale`, `invert`, `contrast`, `brightness`, `blur`, `opacity`, `drop-shadow` hai lớp) ghép với `transform: scaleX()/scaleY()` và điều khiển từng hiệu ứng bằng biến CSS (`--fx-gray`, `--fx-invert`, `--fx-blur`, `--fx-shadow`…) để `transition: filter, transform` chuyển động mượt giữa các hiệu ứng; hiệu ứng Wave gọi bộ lọc SVG `filter: url(#song)` gồm `feTurbulence` (nhiễu fractal) + `feDisplacementMap` (kéo giãn điểm ảnh theo nhiễu) tạo gợn sóng; hiệu ứng Mask dùng `mask-image: -webkit-mask-image: radial-gradient(...)` làm mờ dần quanh viền ảnh; chữ "Special For You" ánh kim dùng `linear-gradient` kết hợp `background-clip: text` + `-webkit-background-clip: text` + `color: transparent`; tương tác 13 nút làm hoàn toàn bằng CSS: các `<input type="radio">` ẩn (`.effect-radio`) giữ trạng thái, `<label for="...">` đóng vai nút bấm, bộ chọn `#fx-x:checked ~ .showcase-frame .showcase-image` đổi hiệu ứng ảnh và `#fx-x:checked ~ .control-bar label[for="fx-x"]` tô nền xanh `#0d6efd` cho nút đang chọn, kèm `:focus-visible` cho bàn phím; `@media (max-width: 520px)` và `@media (max-width: 380px)` thu nhỏ khung, chữ và nút trên điện thoại; Bài 21 dùng CSS Grid Areas: `.khung-4-vung` khai báo `grid-template-columns: 200px 1fr 160px` và `grid-template-areas: "banner banner banner" "menu main qc"` với `min-height: 100vh` để menu kéo dài hết màn hình, banner nền `#C62828` phủ ảnh `Nen_banner.jpg` (`background-size: cover`) và dàn bằng Flexbox (`display: flex; align-items: center; gap: 16px`), menu nền `linear-gradient(180deg, #c62828, #8e0000)` với mỗi liên kết `display: block` có `border-bottom` mờ, hộp vàng `.hop-vang` nền `#FFE082` dàn ngang bằng Flexbox và dấu "•" vẽ bằng `::before`, khung nội dung `.khung-nd` viền `1px solid #d9d9d9` bo góc 8px, cột quảng cáo `aside.quang-cao` dùng `flex-direction: column; gap: 14px`, kèm `:focus-visible` cho liên kết, `@media (max-width: 768px)` gộp 4 vùng về 1 cột (`grid-template-areas: "banner" "menu" "main" "qc"`), `@media (prefers-reduced-motion: reduce)` tắt transition và `@media (prefers-color-scheme: dark)` đổi màu nền trang; tên lớp CSS giữ đúng theo bảng đặc tả của đề (`.khung-4-vung`, `.banner`, `.menu-doc`, `.quang-cao`, `.hop-vang`, `.khung-nd`) và đặt thêm lớp tiếng Anh song song (`layout-grid`, `side-menu`, `ad-column`, `yellow-box`, `content-box`); Bài 22 dùng Custom Properties (biến CSS): `:root` khai báo bộ màu chế độ Sáng (`--nen: #ffffff; --chu: #0f172a; --the: #f1f5f9; --vien: #e2e8f0; --nhan: #2563eb`) và `body.toi` ghi đè bộ màu chế độ Tối (`--nen: #0f172a; --chu: #e2e8f0; --the: #1e293b; --vien: #334155; --nhan: #60a5fa`) — mọi thành phần chỉ tham chiếu `var(--nen)`, `var(--chu)`, `var(--the)`, `var(--vien)`, `var(--nhan)`; nút gạt `.cong-gat` 64px × 32px bo tròn `999px`, chấm tròn trắng `::after` (24px) trượt sang phải bằng `transform: translateX(32px)` khi có `body.toi`; thẻ `.the` nền `var(--the)`, viền `1px solid var(--vien)`, `border-radius: 10px`, `padding: 18px 20px`, chuyển màu mượt bằng `transition: background-color 0.3s, border-color 0.3s, box-shadow 0.3s` (chữ và tiêu đề dùng `transition: color 0.3s`, body `transition: background-color 0.3s, color 0.3s`); nút gạt có `:focus-visible` viền nổi, `@media (max-width: 480px)` thu gọn khoảng đệm và tiêu đề trên điện thoại, `@media (prefers-reduced-motion: reduce)` tắt toàn bộ transition; tên lớp CSS giữ đúng theo đề (`.thanh-dau`, `.cong-gat`, `.the`) kèm lớp tiếng Anh song song (`page-header`, `switch`, `card`); Bài 23 dùng CSS Grid cho lưới ảnh `.luoi-anh` (`display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; max-width: 1000px`), ô ảnh `.o-anh` đặt `position: relative`, `overflow: hidden`, `border-radius: 12px`, `box-shadow` mềm và `margin: 0` (bỏ lề mặc định của `figure`) để ảnh phóng to vẫn bị cắt gọn trong khung bo góc; ảnh `.o-anh img` cao `180px`, rộng `100%`, `object-fit: cover`, mặc định `transform: scale(1.02)` (tránh hở viền khi bo góc), chuyển `transition: transform 0.4s ease`; khi rê chuột `.o-anh:hover img { transform: scale(1.12) }`; lớp phủ `.lop-phu` đặt `position: absolute; inset: auto 0 0 0; padding: 10px 14px; color: var(--chu-tren-anh)` (#ffffff) với `background: linear-gradient(var(--lop-phu-trong), var(--lop-phu-den))` tương đương `linear-gradient(transparent, rgba(0, 0, 0, 0.75))`; toàn bộ màu khai báo tập trung trong `:root` (`--nen`, `--chu`, `--chu-phu`, `--nen-anh`, `--chu-tren-anh`, `--lop-phu-den`, `--bong`, `--nhan`, `--ban-kinh-anh`, `--thoi-gian-zoom`); `@media (prefers-color-scheme: dark)` ghi đè bảng màu tối (`--nen: #0f172a`, `--chu: #e2e8f0`, `--chu-phu: #94a3b8`), `@media (prefers-reduced-motion: reduce)` tắt transition, `@media (max-width: 720px)` chuyển lưới còn 2 cột và `@media (max-width: 480px)` còn 1 cột; chỉ dùng đúng các tên lớp của đề (`.khung-trang`, `.thanh-dau`, `.tieu-de`, `.mo-ta`, `.luoi-anh`, `.o-anh`, `.lop-phu`), không thêm lớp alias nào không có rule CSS; Bài 24 dựng bảng giá bằng CSS Grid `.plans` (`display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; align-items: stretch`) nên 3 thẻ luôn rộng và cao bằng nhau; thẻ `.plan` dùng Flexbox dọc (`display: flex; flex-direction: column; padding: 26px 22px; text-align: center; background-color: var(--the)` #ffffff; `border: 1px solid var(--vien-the)` #e2e8f0; `border-radius: 14px`), danh sách `.quyen-loi` đặt `flex: 1` để giãn hết khoảng trống thừa và đẩy nút `.nut` của cả ba gói nằm thẳng hàng sát đáy thẻ; gói nổi bật `.plan.hot` dùng `border: 2px solid var(--tim-cham)` #4f46e5, `transform: translateY(-10px)` và `box-shadow: 0 18px 40px rgba(79, 70, 229, 0.22)` (khai báo trong biến `--bong-hot`); nhãn `.tag` bo tròn `border-radius: 999px`, nền `#eef2ff` chữ `#4338ca`, 12px đậm 700 in hoa (`text-transform: uppercase`); giá `.price` 36px đậm 800 màu `#1e293b`, đơn vị `.price span` 14px màu `#64748b`; nút `.nut` rộng 100%, bo góc 10px, nền xám nhạt `#f1f5f9` chữ `#1e293b`, gói Pro `.plan.hot .nut` nền `#4f46e5` chữ trắng kèm bóng đổ màu chàm, chuyển động mượt bằng `transition: background-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease`, `:hover` đổi nền, `:active` hạ nút `translateY(1px)`, `:focus-visible` viền chàm 3px; toàn bộ màu khai báo tập trung trong `:root` (`--nen-trang`, `--nen-khung-tren`, `--nen-khung-duoi`, `--the`, `--vien-the`, `--chu`, `--chu-phu`, `--chu-goi`, `--tim-cham`, `--tim-cham-dam`, `--tim-nhat`, `--chu-nhan`, `--nen-nut`, `--nen-nut-hover`, `--chu-nut`, `--chu-nut-chinh`, `--bong-khung`, `--bong-the`, `--bong-hot`, `--bong-nut-chinh`); `@media (prefers-color-scheme: dark)` ghi đè bảng màu tối (`--nen-trang: #0b1120`, `--the: #1e293b`, `--chu: #e2e8f0`, `--tim-nhat: #312e81`, `--chu-nhan: #c7d2fe`…), `@media (max-width: 768px)` chuyển `.plans` về 1 cột và bỏ nhấc cao gói Pro (`transform: none`), `@media (max-width: 480px)` thu gọn khung và cỡ tiêu đề, `@media (prefers-reduced-motion: reduce)` tắt transition và hiệu ứng nhấn nút; chỉ dùng đúng các tên lớp của đề (`.khung-trang`, `.thanh-dau`, `.tieu-de`, `.mo-ta`, `.plans`, `.plan`, `.hot`, `.tag`, `.ten-goi`, `.price`, `.quyen-loi`, `.nut`), không thêm lớp alias nào không có rule CSS; Bài 25 giao diện dựng chủ yếu bằng lớp tiện ích Bootstrap 6 (không viết lại CSS cho các thành phần này): `bg-1` (nền xám nhạt, tự tối theo hệ điều hành), `bg-primary` + `data-bs-theme="dark"` (navbar xanh chữ trắng), `fs-3xl` (tiêu đề `clamp(2rem, 1.5rem + 1.875vw, 2.5rem)` — 40px ở màn 1280, co còn 32px trên điện thoại), `fg-3` (chữ xám phụ), `p-7 / mb-7 / py-7 / py-5 / mt-7` (thang cách mới 13 bậc của v6: 7 = 1.5rem = 24px, 5 = 1rem = 16px), `rounded-5` (bo góc 0.5rem = 8px), `bg-white`, `bg-black`, `fg-white`, `shadow-sm`, `fw-bold`, `text-center`, `mb-0`, `ms-auto` (đẩy menu sang phải), `align-self-start` (nút không kéo giãn ngang), `btn-icon`, `btn-outline theme-primary btn-sm`, `h-100`; hệ thống lưới v6: `.row.g-7` là Flexbox có `gap` 24px (không còn margin âm kiểu v5) và cột dùng tiền tố breakpoint đặt trước `md:col-4` (≥ 768px mỗi cột chiếm 1/3, dưới 768px xếp dọc 100%), `dialog.drawer.drawer-end` mở từ cạnh phải khi màn hình < 1024px và tự biến thành menu ngang trong navbar khi ≥ 1024px nhờ container query `@container (width >= 1024px)` của `.lg:navbar-expand`; `css/style.css` chỉ bổ sung 3 phần: `.card-img-top { height: 180px; object-fit: cover }` để 3 ảnh đầu thẻ cao bằng nhau và không bị méo, `html { scroll-behavior: smooth }` cho liên kết neo (kèm `@media (prefers-reduced-motion: reduce)` trả về `auto`), và `#trang-chu .bg-white { color-scheme: light; color: var(--bs-fg-body) }` để khối hero dùng `bg-white` cố định theo đề vẫn giữ chữ sẫm trên nền trắng khi hệ điều hành bật chế độ tối (các phần còn lại — nền `bg-1`, thẻ `.card`, chữ `fg-3` — tự chuyển tối nhờ hàm `light-dark()` có sẵn trong Bootstrap 6, không cần viết thêm bộ màu tối thủ công); mọi tên lớp dùng trong HTML đều là lớp có sẵn của Bootstrap 6 (trừ `card-title`, `card-text` mà đề bắt buộc giữ nên v6 không còn rule) và `css/style.css` chỉ định dạng đúng các lớp có trong HTML; Bài 26 chỉ viết thêm đúng 1 rule trong `css/style.css`: `.club-card { max-width: 728px }` để giới hạn bề rộng thẻ (canh giữa nhờ `.mx-auto`), toàn bộ phần còn lại dùng lớp Bootstrap 6: `.card-header.bg-success.fg-contrast-success.fw-bold.fs-lg` (nền xanh lá đặc, chữ trắng, 20px ở màn 1280), `.card-body.p-7` (v6 là flex column nên form và hộp thông báo cách nhau thêm gap 10px), lưới `row g-5` (gap 16px) với cột `md:col-6` / `col-12`, `.form-field` (CSS Grid nhãn trên điều khiển cách 8px; khi chứa `.radio` / `.check` tự chia 2 cột `auto 1fr` nhờ `:has()`), `select.form-control` (v6 bỏ `.form-select`, mũi tên SVG lấy từ `background-image`), `.btn-solid.theme-secondary` / `.btn-solid.theme-success` (v6 không cần lớp `.btn`), `.alert.theme-success` (nền xanh lá nhạt, chữ và viền xanh); `data-bs-validate` trên form chỉ tô viền đỏ các ô `:user-invalid` sau khi người dùng tương tác (không cần lớp `.was-validated` như v5); mọi thành phần tự chuyển tối nhờ `light-dark()` của v6 — nền `bg-1`, thẻ, ô nhập, nút "Nhập lại", hộp `.alert.theme-success` đổi sang tông tối còn header và nút xanh lá vẫn giữ sắc xanh đậm chữ sáng; không thêm lớp alias nào ngoài các lớp có rule trong Bootstrap 6 hoặc `css/style.css`. Bài 27 dùng chủ yếu lớp tiện ích Bootstrap 6: `bg-1 py-7`, `h2.text-center.fg-danger.mb-7`, lưới `row g-7` (gap 24px, cột không có padding) với cột `sm:col-6 lg:col-4` (≥ 1024px 3 cột, 576–1023px 2 cột, < 576px 1 cột), `card h-100 shadow-sm`, `card-body` (flex dọc, gap 10px), `mt-auto w-100` (đẩy nút xuống đáy thẻ và kéo hết chiều ngang), `btn-solid theme-danger` / `btn-solid theme-secondary`, `accordion theme-primary` (đầu mục đang mở nền `--bs-theme-bg-subtle` xanh nhạt chữ xanh, mũi tên `svg.accordion-icon` xoay `rotate(-180deg)`), `dialog` (thẻ `<dialog>` native ở top layer, rộng 500px, nền mờ `::backdrop` kèm `backdrop-filter: blur(8px)`); `css/style.css` chỉ thêm 3 rule: `.card-img-top { height: 175px; object-fit: cover }` cho ảnh bìa cao bằng nhau không méo, `.card-title { font-weight: 600 }` và `.card-text { font-size: 1rem }` (Bootstrap 6 alpha.2 đã bỏ rule dựng sẵn cho hai lớp này — chỉ còn tên lớp trong khung Card — nên nếu không viết, mô tả bị mặc định 14px); mọi thành phần tự chuyển tối nhờ `light-dark()` của Bootstrap 6: nền `bg-1` và thẻ chuyển xám than, chữ `fg-3` sáng lên, đầu mục accordion đang mở chuyển nền xanh đậm chữ xanh sáng, hộp thoại nền tối chữ sáng, nút `theme-danger` vẫn đỏ đặc chữ trắng; không thêm lớp alias nào ngoài các lớp có rule trong Bootstrap 6 hoặc `css/style.css`. Bài 28 dùng gần như hoàn toàn lớp tiện ích Bootstrap 6 (`bg-1 py-7`, `fg-primary`, `fw-bold`, `text-center`, `mb-7 mb-12 mt-9 mt-5`, `rounded overflow-hidden shadow shadow-sm`, `position-relative position-absolute bottom-0 start-50 translate-middle-x`, `bg-black bg-opacity-50 fg-white`, `px-7 py-3 p-7`, `d-block w-100`, `d-flex justify-content-center`, `nav nav-pills`, `tab-content bg-body border`); `css/style.css` chỉ thêm 3 rule: `.container { max-width: 980px }` giới hạn bề rộng nội dung trang theo đề, `.carousel-item img { height: 360px; object-fit: cover }` cho ảnh cao bằng nhau và phủ kín khung không méo, và `.carousel-item .fg-white h5 { color: inherit }` vì Bootstrap 6 luôn áp `--bs-heading-color` cho tiêu đề nên `h5` sẽ mất màu trắng của hộp chú thích nếu không thừa kế; lớp `slide` đề yêu cầu giữ trên carousel nhưng Bootstrap 6 đã chuyển carousel sang cơ chế `scroll-snap` nên `.slide` không còn rule (vô hại); nút mũi tên dùng `.btn-icon` (38×38px bo góc 8px, `aspect-ratio: 1`) với `.btn-subtle.theme-secondary` nền xám nhạt chữ xám đậm, icon `span.carousel-icon-prev/next` là `mask-image` SVG tô bằng `currentColor` nên tự đổi theo màu chữ; chấm chỉ báo `.carousel-indicators button` cao 12px bo tròn, nút đang `active` giãn rộng 30px (v6 không cần `data-bs-ride`/`data-bs-interval`, tự chạy bằng `data-bs-autoplay="true"` và biến `--bs-carousel-interval`; khi đang chạy, nút active có thanh tiến độ `::after` chạy bằng `animation: carousel-indicator-progress`, màu lấy từ `.carousel-overlay` dùng `light-dark()` nên đảo trắng ↔ đen theo chế độ tối); thanh tab `.nav-pills` nền `bg-1` bo tròn 3rem có gap 2px giữa các mục, `.nav-link` đang `.active` nền xanh dương đặc `--bs-primary-bg` chữ trắng, mục thường chữ xám đậm; khung `.tab-content` nền `bg-body` viền `1px`, vùng `.tab-pane` ẩn bằng `display: none` và hiện khi có `.active`; toàn bộ màu tự chuyển tối nhờ `light-dark()` của Bootstrap 6 (nền `bg-1`, chữ, `.tab-content`, `.nav-pills`, nút mũi tên, chấm chỉ báo) còn hộp chú thích `bg-black bg-opacity-50 fg-white` cố định chữ trắng trên nền đen mờ ở cả hai chế độ để luôn đủ tương phản trên ảnh; ngoài lớp `slide` (không có rule ở v6) mọi lớp trong HTML đều có rule trong Bootstrap 6 hoặc `css/style.css`. Bài 29 dùng gần như hoàn toàn lớp tiện ích Bootstrap 6 (`bg-1 py-7`, `card shadow-sm`, `card-body p-7`, `d-flex justify-content-between align-items-center mb-5`, `fw-bold mb-0`, `badge badge-lg theme-primary`, `table-responsive`, `table table-striped table-hover align-middle`, `badge theme-success` / `theme-warning`, `pagination justify-content-center mb-0`, `page-item disabled` / `active`, `page-link`); `css/style.css` chỉ thêm đúng 1 rule: `.table th { white-space: nowrap }` để 6 nhãn cột nằm gọn trên một dòng (đầu bảng cao đều 40.5px, dòng dữ liệu 41px) và bảng rộng tối thiểu ~471px nên `.table-responsive` (`overflow-x: auto`, `container-type: inline-size`) thực sự cuộn ngang trên màn hình hẹp thay vì bóp chữ xuống dòng; đầu bảng không dùng `.table-dark` (đã bị bỏ ở v6) mà dùng `thead[data-bs-theme="dark"]` — v6 đặt `color-scheme: dark` cho vùng đó nên mọi biến `light-dark()` bên trong tự lấy nhánh tối (nền gần đen `rgb(8, 10, 12)`, chữ trắng) mà không ảnh hưởng phần còn lại của bảng; sọc ngựa vằn `.table-striped` và hiệu ứng hover `.table-hover` ở v6 phủ bằng `box-shadow: inset 0 0 0 9999px color-mix(in srgb, currentColor 5% | 7.5%, transparent)` chồng lên nền ô (không đổi `background-color`) nên tự đảo sắc theo chế độ sáng / tối; huy hiệu `.badge` là viên thuốc cao 22px (`.badge-lg` 30px) bo tròn 12px, `.theme-success` nền xanh lá `rgb(0, 177, 90)` chữ trắng, `.theme-warning` nền vàng `rgb(255, 201, 0)` chữ sẫm (v6 bỏ `text-bg-*` và `bg-dark`); phân trang `.pagination` là flex không chấm đầu dòng, mỗi `.page-link` cao 38px viền 1px, gộp viền −1px giữa các nút, bo 8px ở nút đầu / cuối, `.active > .page-link` nền xanh dương `rgb(0, 135, 254)` chữ trắng `z-index: 3`, `.disabled > .page-link` nền xám chữ mờ `pointer-events: none`; container v6 dùng breakpoint 576 / 768 / 1024 / 1280 / 1536 (rộng tối đa 540 / 720 / 960 / 1200 / 1440px); toàn bộ màu tự chuyển tối nhờ `light-dark()` của Bootstrap 6 (nền `bg-1`, thẻ `.card`, bảng, chữ, phân trang đổi sang tông tối; đầu bảng và 3 loại huy hiệu — học kỳ, Đạt, Thi lại — giữ nguyên màu ở cả hai chế độ); mọi tên lớp trong HTML đều có rule trong Bootstrap 6 hoặc `css/style.css`.
- **JavaScript (ES6+)**: `const`/`let`, arrow function, `addEventListener` để kiểm tra biểu mẫu (Bài 10), mở ảnh phóng to bằng thẻ `<dialog>` (Bài 11); với Bài 12, toàn bộ mã đặt trong `js/script.js`, dùng đối tượng `new Date(year, monthIndex, day)`, bộ định dạng bản địa `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`, `event.preventDefault()` để chặn tải lại trang và cập nhật tờ lịch, lời chào theo giờ thực tế; với Bài 13, tách chữ số hàng chục `Math.floor(n / 10)` và hàng đơn vị `n % 10` để ánh xạ sang ảnh `00.gif`–`09.gif`, dùng `setInterval(capNhat, 1000)` để đồng hồ tự nhảy mỗi giây kèm lời chào theo giờ hệ thống; với Bài 14, lưu 6 kỳ quan trong mảng đối tượng (`name`, `image`, `description`), dùng `document.getElementById` lấy lưới và `map()` kết hợp template literal, `join('')` để kết xuất 6 thẻ `<article>` vào `innerHTML`; với Bài 15, kết xuất bàn phím từ mảng đối tượng phím, ủy quyền sự kiện `click` trên `.keypad` bằng `event.target.closest('.key')`, và tự viết bộ phân tích biểu thức an toàn không dùng `eval`: `tokenize()` tách số/phép tính/ngoặc, các hàm đệ quy `parseExpression` → `parseTerm` → `parseUnary` → `parsePostfix` → `parsePrimary` xử lý đúng thứ tự ưu tiên (ngoặc → nhân/chia → cộng/trừ), hỗ trợ `%` và dấu âm, ném lỗi khi chia cho 0 hoặc biểu thức chưa hoàn chỉnh; với Bài 16, mảng trạng thái `tasks` (mỗi phần tử `{ name, done }`) được kết xuất lại sau mỗi thao tác bằng `map()` + template literal + `join('')`, hàm `escapeHtml()` mã hoá ký tự đặc biệt trước khi gán `innerHTML` để chống XSS; biểu mẫu lắng nghe sự kiện `submit` (bắt cả nút **Thêm** lẫn phím `Enter`, `event.preventDefault()` để không tải lại trang), danh sách dùng ủy quyền sự kiện `click` với `event.target.closest('.task-item')` và `.closest('.delete-button')` để phân biệt xoá hay đổi trạng thái, bộ đếm dùng `tasks.filter((task) => !task.done).length`; với Bài 17, mỗi trường có đối tượng cấu hình `{ input, message, validate }` với hàm `validate` trả về chuỗi lỗi hoặc rỗng; Email được kiểm tra bằng biểu thức chính quy `EMAIL_PATTERN` kèm các nhánh chẩn đoán lỗi cụ thể (thiếu `@`, thiếu tên đăng nhập, thiếu tên miền…); sự kiện `input` kiểm tra ngay khi người dùng gõ (và kiểm tra lại ô Xác nhận mật khẩu khi ô Mật khẩu thay đổi), sự kiện `submit` của form với `event.preventDefault()` kiểm tra toàn bộ, `focus()` ô lỗi đầu tiên và hiện thông báo đăng ký thành công khi hợp lệ; phản hồi trực quan bằng `classList.toggle('valid' / 'invalid', ...)` và `textContent` chứa `✓` / `✗`. Riêng Bài 18, Bài 19, Bài 20, Bài 21, Bài 23 và Bài 24 không sử dụng JavaScript (đề chỉ yêu cầu HTML + CSS nên các thư mục `ex18/`, `ex19/`, `ex20/`, `ex21/`, `ex23/`, `ex24/` không có `js/script.js`; với Bài 20, phần tương tác 13 nút được xử lý hoàn toàn bằng CSS như đã nêu ở trên; với Bài 23, hiệu ứng hover zoom và lớp phủ chú thích cũng được xử lý hoàn toàn bằng CSS `:hover` + `transform` + `transition`; với Bài 24, hiệu ứng chuyển màu nút khi hover, hiệu ứng nhấn nút `:active` và viền `:focus-visible` đều làm bằng CSS thuần); riêng Bài 25 không tự viết `js/script.js` mà dùng JavaScript của thư viện Bootstrap 6: tệp bundle ES module nạp từ CDN bằng `<script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js">` trong `<head>` cung cấp plugin Drawer — bấm `[data-bs-toggle="drawer"]` để mở `<dialog>` đích `#menu`, đóng bằng `[data-bs-dismiss="drawer"]`, phím `Esc`, bấm ra ngoài (backdrop) hoặc khi cửa sổ phóng to lên ≥ 1024px; thiếu thuộc tính `type="module"` thì nút thu gọn sẽ không hoạt động (điểm khác biệt của Bootstrap 6 so với v5); với Bài 22, `js/script.js` nạp bằng `<script src="js/script.js" defer></script>`: lắng nghe sự kiện `click` của nút gạt (hỗ trợ cả bàn phím `Enter` / `Space` vì là `<button>` thật), dùng `document.body.classList.toggle('toi', bat)` để thêm / bỏ class `.toi` trên `<body>`, cập nhật `aria-checked` cho nút gạt và `textContent` của dòng trạng thái ("Đây là giao diện ở chế độ TỐI (đang bật)." / "Đây là giao diện ở chế độ SÁNG (đang tắt)."); trạng thái hiện tại được đọc bằng hàm thuần `dangBatCheDoToi()`, toàn bộ mã gói trong IIFE `'use strict'`; với Bài 26, `js/script.js` nạp bằng `<script src="js/script.js"></script>` ngay trước `</body>` gồm IIFE `'use strict'`: lắng nghe sự kiện `submit` của `form#frmClb`, gọi `e.preventDefault()` để chặn tải lại trang, kiểm tra `form.checkValidity()` (hợp lệ mới xử lý, không hợp lệ gọi `form.reportValidity()`), đọc giá trị các ô bằng `document.getElementById(...).value` và cắt khoảng trắng bằng `trim()`, lấy radio đang chọn bằng `form.querySelector('input[name="kn"]:checked').value`, ghi chuỗi "Đăng ký thành công: Họ tên (Mã SV – Lớp) / Kỹ năng: …" vào `#ketQua.textContent` rồi `classList.remove('d-none')` để hiện hộp `.alert.theme-success`; lắng nghe sự kiện `reset` của form để `classList.add('d-none')` và xóa trắng hộp thông báo khi bấm "Nhập lại". Với Bài 27, phần tương tác dùng chính JavaScript của Bootstrap 6 nạp từ CDN dạng module trong `<head>`: `[data-bs-toggle="dialog"]` mở `<dialog>` đích `#md` ở top layer (thêm class `dialog-open` trên `<html>` để khoá cuộn), đóng bằng `[data-bs-dismiss="dialog"]`, phím `Esc` hoặc bấm vào nền mờ `::backdrop`, rồi trả tiêu điểm về nút đã bấm; đoạn `<script type="module">` nội tuyến duy nhất ở cuối `<body>` lắng nghe sự kiện `show.bs.dialog` trên `#md`, lấy `event.relatedTarget` (chính nút "Chi tiết" vừa bấm) và ghi `dataset.title` / `dataset.info` vào `#mdTitle.textContent` / `#mdBody.textContent`; việc chỉ một mục accordion mở tại một thời điểm do thuộc tính `name="ac"` trên `<details>` (HTML thuần) đảm nhiệm, không cần JavaScript. Với Bài 28, tương tác dùng chính JavaScript của Bootstrap 6 nạp từ CDN dạng module trong `<head>`, không có `js/script.js` riêng: khi trang tải xong, `[data-bs-autoplay="true"]` trên `#trinh` được Bootstrap khởi tạo `Carousel` và tự thêm class `carousel-playing` lên khung, đặt `--bs-carousel-interval: 5000ms` để chấm chỉ báo chạy thanh tiến độ và sau mỗi 5 giây chuyển sang slide kế tiếp (hết slide 3 quay vòng về slide 1 nhờ `ends: "loop"` sao chép tạm một bản `.carousel-item-clone` rồi xoá đi); `Carousel` dùng `IntersectionObserver` trên `.carousel-inner` (cuộn ngang `scroll-snap-type: x mandatory`) để đồng bộ slide đang hiện với chấm `.carousel-indicators button.active` + `aria-current`; di chuột vào khung thì tạm dừng (bỏ `carousel-playing`), rời chuột chạy tiếp; bấm nút `[data-bs-slide="prev|next"]`, chấm `[data-bs-slide-to]`, nhấn phím `ArrowLeft`/`ArrowRight` khi khung có tiêu điểm hoặc chạm kéo trên khung ảnh sẽ dừng tự chạy hẳn và chuyển slide theo yêu cầu; phần tab do plugin Tab đảm nhiệm: bấm `[data-bs-toggle="tab"][data-bs-target="#t1|#t2|#t3"]` sẽ gỡ `.active` khỏi nút và `.tab-pane` cũ, gắn `.active` + `.show` cho nút và `.tab-pane` đích; carousel và tab hoạt động độc lập, đổi bên này không ảnh hưởng bên kia. Với Bài 29, trang vẫn nạp Bootstrap 6 bundle từ CDN dạng module trong `<head>` (bảng và phân trang không cần plugin JS của thư viện) và thêm `<script type="module">` nội tuyến ở cuối `<body>`: lấy `.pagination` cùng 5 `.page-item` (Trước, 3 số trang, Sau), hàm `show(n)` kẹp `n` trong khoảng 1..3 rồi `classList.toggle('active', ...)` cho từng số trang, gắn / gỡ `aria-current="page"` cho đúng nút, và với hai nút Trước / Sau thì `classList.toggle('disabled', ...)`, `setAttribute('aria-disabled', String(off))`, `tabIndex = off ? -1 : 0` (khoá Trước khi ở trang 1, khoá Sau khi ở trang 3); `pager.addEventListener('click', ...)` dùng `event.target.closest('.page-link')`, luôn gọi `event.preventDefault()` (nên URL không bao giờ dính `#`) và bỏ qua khi `.page-item` đang `disabled`; bấm Trước / Sau thì lùi / tiến 1 trang, bấm số thì nhảy thẳng tới trang đó; nút đang khoá có `tabindex="-1"` nên phím `Tab` tự bỏ qua còn `Enter` trên liên kết đang có tiêu điểm kích hoạt sự kiện `click` như bình thường.

## Author / Contact

- Họ và tên: **Đỗ Hoàng Trung**
- Sinh viên mã số: **2551261094**
- Email: **trungdohoang129@gmail.com**
- Môn học: Phát triển ứng dụng web (CSE122)
