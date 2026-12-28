/* ==========================================================================
   Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS
   - Bấm nút gạt (.cong-gat) để thêm / bỏ class .toi trên <body>.
   - Mọi thành phần đổi màu qua biến CSS khai báo trong :root và body.toi.
   - Cập nhật aria-checked cho nút gạt và dòng trạng thái ở cuối trang.
   ========================================================================== */

(function () {
    'use strict';

    var nutGat = document.querySelector('.cong-gat');
    var dongTrangThai = document.querySelector('.trang-thai');

    if (!nutGat || !dongTrangThai) {
        return;
    }

    function dangBatCheDoToi() {
        return document.body.classList.contains('toi');
    }

    function capNhatGiaoDien(bat) {
        document.body.classList.toggle('toi', bat);
        nutGat.setAttribute('aria-checked', String(bat));
        dongTrangThai.textContent = bat
            ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
            : 'Đây là giao diện ở chế độ SÁNG (đang tắt).';
    }

    nutGat.addEventListener('click', function () {
        capNhatGiaoDien(!dangBatCheDoToi());
    });

    capNhatGiaoDien(false);
})();
