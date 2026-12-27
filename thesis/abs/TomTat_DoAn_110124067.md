# TÓM TẮT ĐỒ ÁN CƠ SỞ NGÀNH CÔNG NGHỆ THÔNG TIN

- **Đề tài:** Xây dựng ứng dụng mô phỏng hoạt động của robot di chuyển trong kho hàng
- **Sinh viên thực hiện:** Lê Hữu Hoài — MSSV: 110124067 — Lớp: DA24TTC
- **Giảng viên hướng dẫn:** TS. Nguyễn Nhứt Lam
- **Đơn vị:** Khoa Công nghệ thông tin — Trường Kỹ thuật và Công nghệ — Trường Đại học Trà Vinh
- **Website trực tuyến:** https://hoaihehe.github.io/csn-da24ttc-lehuuhoai-mophongrobot-js/

## Tóm tắt nội dung
Ứng dụng mô hình hóa mặt bằng nhà kho 2D kích thước **20×21 ô** (nội khu 20×20 gồm 6 dãy kệ / 36 sản phẩm thực tế và Cổng xuất kho tùy chỉnh) thành đồ thị lưới có trọng số **G = (V, E, w)**. Hệ thống cho phép điều phối song song **03 Robot tự hành**, đối sánh trực tiếp 3 thuật toán tìm đường **BFS, Dijkstra và A\* (Heuristic Manhattan)** kèm đo **thời gian thực thi (ms)**, tạo vùng sàn chậm (w=4), **Vật cản ngẫu nhiên**, thanh tiến trình, chỉnh tốc độ 3 mức, bong bóng thoại trên đầu Robot, **Trợ lý Chatbot AI** và giao diện **5 trang** tối ưu điện thoại bằng **HTML5, CSS3 thuần (Grid/Flexbox), JavaScript ES6+ và Vue 3**.

## Kết quả chính
- Vượt qua **16/16 ca kiểm thử** trên máy tính và điện thoại.
- Trên vùng sàn chậm mẫu 52 ô (w=4), **Dijkstra & A\*** giảm **26,8% – 36,8%** tổng chi phí so với BFS.
- **A\* (Manhattan)** đạt chi phí tối ưu tuyệt đối như Dijkstra nhưng giảm **73,7% – 89,0%** số ô quét (thời gian chạy chỉ ~0,25 ms).