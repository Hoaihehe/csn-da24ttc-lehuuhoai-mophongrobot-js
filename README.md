# ĐỒ ÁN CƠ SỞ NGÀNH: XÂY DỰNG ỨNG DỤNG MÔ PHỎNG HOẠT ĐỘNG CỦA ROBOT DI CHUYỂN TRONG KHO HÀNG

<p>
  <a href="https://hoaihehe.github.io/csn-da24ttc-lehuuhoai-mophongrobot-js/"><strong>Xem Ứng Dụng Trực Tuyến (Demo)</strong></a>
  &nbsp;·&nbsp;
  <a href="thesis/pdf/BaoCao_DoAnCoSoNganh_LeHuuHoai_110124067.pdf">Báo cáo Đồ án (PDF)</a>
  &nbsp;·&nbsp;
  <a href="thesis/abs/Slide_BaoVe_DoAn_LeHuuHoai_110124067.pptx">Slide thuyết trình (PPTX)</a>
  &nbsp;·&nbsp;
  <a href="thesis/pdf/Poster_DoAn_60x90cm.pdf">Poster 60×90 cm (PDF)</a>
  &nbsp;·&nbsp;
  <a href="thesis/pdf/DeCuongChiTiet_LeHuuHoai_110124067.pdf">Đề cương chi tiết (PDF)</a>
  &nbsp;·&nbsp;
  <a href="progress-report/BaoCaoTienDo_LeHuuHoai_110124067.pdf">Báo cáo tiến độ (PDF)</a>
</p>

Ứng dụng Web mô phỏng trực quan hoạt động đồng thời của **03 Robot tự hành** trong kho hàng thông minh `20×21`, tích hợp bộ **03 thuật toán tìm đường (BFS, Dijkstra, A\*)** có đo **số bước, chi phí, số ô quét và thời gian thực thi (`ms`)**, môi trường sàn chậm (`w = 4`), rào chắn cứng tùy biến/ngẫu nhiên, **thanh tiến trình 3 Robot**, **khung thoại tương tác trên đầu Robot**, **Trợ lý Chatbot AI** và giao diện phản ứng xây dựng bằng **HTML5 + CSS3 thuần (Grid/Flexbox) + JavaScript ES6+ + Vue 3 (Composition API)**.

---

## 1. Thông tin thực hiện & Liên lạc
- **Đơn vị:** Khoa Công nghệ thông tin – Trường Kỹ thuật và Công nghệ – Trường Đại học Trà Vinh
- **Sinh viên thực hiện:** Lê Hữu Hoài
- **MSSV:** `110124067`
- **Lớp:** `DA24TTC`
- **Ngành:** Công nghệ thông tin
- **Giảng viên hướng dẫn:** TS. Nguyễn Nhứt Lam
- **Điện thoại:** `0394669074`
- **Email sinh viên (TVU):** `110124067@st.tvu.edu.vn`
- **Email nhận góp ý:** `hoaigiam123@gmail.com`

---

## 2. Tính năng chính của sản phẩm
- **Giao diện đa trang tách bạch rõ vai trò (5 trang + Chatbot AI nổi):**
  - **🏠 Trang chủ (`src/html/trang-chu.html`):** Giao diện Xanh dương – Trắng hiện đại, thanh đặt hàng nhanh 4 tab, 3 nút Demo 1-bấm (*3 Robot chạy ngay*, *A* tránh sàn chậm*, *Vật cản ngẫu nhiên*), dải đối sánh 3 thuật toán và 6 dãy kệ 36 sản phẩm thực tế.
  - **🏭 Mô phỏng kho (`src/html/mo-phong.html`):** Bảng điều khiển đa Robot có công tắc bật/tắt gọn gàng, phòng thử nghiệm 3 thuật toán, thanh tiến trình, tùy chỉnh tốc độ và bản đồ kho 20×21.
  - **📘 Giới thiệu (`src/html/gioi-thieu.html`):** Chuyên sâu học thuật & kỹ thuật — mục tiêu đề tài, kiến trúc 4 công nghệ, 3 thuật toán có đo `ms`, 5 ràng buộc an toàn và điểm nổi bật của hệ thống.
  - **📖 Hướng dẫn sử dụng (`src/html/huong-dan.html`):** Quy trình 6 bước trực quan cho người dùng mới.
  - **📞 Liên hệ (`src/html/lien-he.html`):** Thông tin sinh viên, GVHD và biểu mẫu gửi góp ý trực tiếp về Gmail `hoaigiam123@gmail.com` (FormSubmit AJAX kèm mở Gmail soạn sẵn).
  - **🤖 Trợ lý Chatbot AI (`src/html/chatbot.html`):** Bong bóng nổi đi theo thanh trượt, tra cứu trực tiếp tồn kho/giá 36 sản phẩm, trạng thái 3 Robot và giải thích thuật toán.
- **Mặt bằng kho 2D trực quan (`20×21`) & Diễn hoạt sinh động:**
  - Khu nội khu `20×20` gồm **6 dãy kệ – 36 mặt hàng thực tế** (Kệ 4 nước uống tính theo `thùng`) kèm hình ảnh trong `src/assets/images/`, đơn giá, khối lượng và nhãn tồn kho trực tiếp trên kệ.
  - **Thanh tiến trình nhặt hàng & xuất kho** theo từng bước cho cả 3 Robot kèm nút chỉnh tốc độ di chuyển (**🐢 Chậm / ⚡ Chuẩn / 🚀 Nhanh**).
  - **Bong bóng thoại tương tác trên đầu từng Robot:** Dừng tại kệ hỏi *"Bạn cần lấy thêm sản phẩm không?"* (chọn **Lấy** tự cuộn lên chọn thêm món; chọn **Không** tự xuất kho và về trạm), kèm cảnh báo đỏ khi đầy tải trọng `30,0 kg` hoặc đủ `15` chủng loại.
- **Tích hợp & Đối sánh trực tiếp 3 thuật toán tìm đường:**
  - **BFS (Theo chiều rộng):** tìm đường ít số ô nhất (bỏ qua trọng số `w = 4`).
  - **Dijkstra:** tối ưu tổng chi phí trọng số `w`, tự động vòng tránh vùng sàn chậm.
  - **A\* (Heuristic Manhattan):** tối ưu tổng chi phí như Dijkstra đồng thời giảm **73,7% – 89,0%** số ô quét.
  - Reusable Component `<algo-compare-card>` hiển thị đồng bộ **4 chỉ số**: *Số bước đi, Tổng chi phí, Số ô đã quét và Thời gian thực thi (`ms`)*.
- **Môi trường kho động & 5 ràng buộc an toàn:**
  - Bật/tắt **vùng sàn chậm mẫu (`w = 4`)**, **🎲 Vật cản ngẫu nhiên** (có kiểm tra đảm bảo luôn còn lối đi hợp lệ), hoặc tự nhấp chuột vẽ rào chắn cứng / ô chậm.
  - Đổi linh hoạt **Trạm Robot** và **Cổng xuất kho** (mặc định `(19, 20)`) bằng nhập tọa độ hoặc nhấp chọn trực tiếp trên bản đồ.
  - Điều phối 1, 2 hoặc 3 Robot chạy song song kèm **5 ràng buộc an toàn** (`số lượng > 0`, số nguyên theo đơn vị, tải trọng `≤ 30,0 kg`, tối đa `15` chủng loại/Robot và **khóa giữ tồn kho liên Robot `queue + inTransit`** chống xuất âm kho).

---

## 3. Công nghệ sử dụng
- **HTML5 & Kiến trúc tách trang:** `index.html` nhẹ ở thư mục gốc, tự động nạp 6 tệp giao diện con trong `src/html/` (hỗ trợ cả `fetch()` trên GitHub Pages/Live Server lẫn bản dự phòng `src/js/pages.js` khi nhấp đúp mở `file://`).
- **CSS3 thuần (Grid & Flexbox Responsive):** Tệp `src/css/style.css` định nghĩa lưới kho 21 cột và hệ thống 12 cột Responsive tự viết tối ưu cả PC lẫn Điện thoại (`360–390px`), không phụ thuộc thư viện CSS ngoài.
- **JavaScript ES6+:** Tệp `src/js/javascript.js` cài đặt lưới `WarehouseGrid`, thuật toán `Pathfinding` (BFS / Dijkstra / A\*), tác tử `RobotAgent` và `WarehouseChatbot`.
- **Vue 3 Composition API CDN:** Tệp `src/js/vue.js` sử dụng `ref`, `reactive`, `computed`, Virtual DOM và Reusable Component `<algo-compare-card>` (chạy trực tiếp không cần cài Node.js).

---

## 4. Cấu trúc thư mục dự án (Chuẩn Đồ án CNTT – TVU)
```text
csn-da24ttc-lehuuhoai-mophongrobot-js/
├── README.md                                          # Tài liệu giới thiệu & hướng dẫn chạy dự án
├── index.html                                         # Khung vỏ chính nạp tự động các trang & Vue 3 CDN
├── docker/
│   └── .gitkeep
├── progress-report/
│   ├── .gitkeep
│   ├── BaoCaoTienDo_LeHuuHoai_110124067.docx          # Báo cáo tiến độ thực hiện đồ án (Word)
│   └── BaoCaoTienDo_LeHuuHoai_110124067.pdf           # Báo cáo tiến độ thực hiện đồ án (PDF)
├── setup/
│   └── .gitkeep
├── soft/
│   └── .gitkeep
├── src/
│   ├── assets/
│   │   └── images/                                    # 38 tệp hình ảnh nội bộ
│   │       ├── 0do.jpg … traicayxay.jpg               # 36 ảnh sản phẩm thực tế trên 6 dãy kệ
│   │       ├── robot-icon.png                         # Biểu tượng Robot tự hành
│   │       └── tvu-logo.png                           # Logo Trường Đại học Trà Vinh
│   ├── css/
│   │   └── style.css                                  # Toàn bộ CSS3 thuần (Grid, Flexbox, Responsive)
│   ├── html/                                          # 6 tệp giao diện HTML5 tách gọn
│   │   ├── chatbot.html                               # Khung Trợ lý Chatbot AI nổi góc phải dưới
│   │   ├── gioi-thieu.html                            # Trang Giới thiệu đề tài, công nghệ & thuật toán
│   │   ├── huong-dan.html                             # Trang Hướng dẫn sử dụng 6 bước
│   │   ├── lien-he.html                               # Trang Liên hệ & biểu mẫu gửi góp ý Gmail
│   │   ├── mo-phong.html                              # Trang Mô phỏng kho 20×21, 3 Robot & thuật toán
│   │   └── trang-chu.html                             # Trang chủ Xanh dương – Trắng & Demo nhanh
│   └── js/                                            # 3 mô-đun JavaScript & Vue 3
│       ├── javascript.js                              # Lưới kho 20×21, BFS/Dijkstra/A*, RobotAgent & Chatbot
│       ├── pages.js                                   # Bản dự phòng HTML cho chế độ mở trực tiếp file://
│       └── vue.js                                     # Ứng dụng Vue 3 Composition API & <algo-compare-card>
└── thesis/
    ├── abs/
    │   ├── .gitkeep
    │   ├── Slide_BaoVe_DoAn_LeHuuHoai_110124067.pptx  # Slide PowerPoint thuyết trình bảo vệ đồ án (13 slide)
    │   └── TomTat_DoAn_110124067.md                   # Tóm tắt đồ án cơ sở ngành
    ├── doc/
    │   ├── .gitkeep
    │   ├── BaoCao_DoAnCoSoNganh_LeHuuHoai_110124067.docx  # Quyển báo cáo Đồ án Cơ sở ngành (Word)
    │   ├── DeCuongChiTiet_LeHuuHoai_110124067.docx        # Đề cương chi tiết đồ án (Word)
    │   └── SoDo_ThietKe_MoPhongRobotKhoHang.drawio        # File gốc 4 sơ đồ thiết kế draw.io
    ├── html/
    │   └── .gitkeep
    ├── pdf/
    │   ├── .gitkeep
    │   ├── BaoCao_DoAnCoSoNganh_LeHuuHoai_110124067.pdf   # Quyển báo cáo Đồ án Cơ sở ngành (PDF)
    │   ├── DeCuongChiTiet_LeHuuHoai_110124067.pdf         # Đề cương chi tiết đồ án (PDF)
    │   ├── Poster_DoAn_60x90cm.pdf                        # Poster chuẩn in 60×90 cm (PDF)
    │   └── Slide_BaoVe_DoAn_LeHuuHoai_110124067.pdf       # Bản PDF Slide bảo vệ đồ án
    └── refs/                                              # 14 tài liệu tham khảo chuẩn IEEE
        ├── .gitkeep
        ├── TaiLieu_ThamKhao.md
        └── [1] … [9] (*.pdf)
```

- **Link trực tuyến GitHub Pages:** https://hoaihehe.github.io/csn-da24ttc-lehuuhoai-mophongrobot-js/

---

## 5. Hướng dẫn chạy ứng dụng
Ứng dụng chạy hoàn toàn phía trình duyệt (Client-Side), **không cần cài đặt Node.js hay máy chủ**:

1. **Cách 1 (Nhanh nhất):** Tải (hoặc `git clone`) repository về máy và **nhấp đúp trực tiếp tệp `index.html`** để mở bằng Chrome / Edge / Firefox.
2. **Cách 2 (Dùng VS Code):** Mở thư mục dự án bằng Visual Studio Code → nhấp chuột phải vào `index.html` → chọn **Open with Live Server**.
3. **Cách 3 (Trực tuyến):** Truy cập trực tiếp qua link **GitHub Pages** của repository (khi đã bật GitHub Pages trên nhánh `main`).

---

## 6. Tóm tắt kết quả thực nghiệm (Sàn chậm mẫu 52 ô, `w = 4`)

| Tuyến từ `(0,0)` → Đích | BFS (Bước / Chi phí / Ô quét) | Dijkstra (Bước / Chi phí / Ô quét) | A\* (Bước / Chi phí / Ô quét) | A\* giảm ô quét vs Dijkstra |
| :--- | :---: | :---: | :---: | :---: |
| Kệ Coca `(3,11)` | 14 / **38 đv** / 108 ô | 24 / **24 đv** / 198 ô | 24 / **24 đv** / **52 ô** | **-73,7%** |
| Kệ Áo sơ mi `(3,14)` | 17 / **38 đv** / 154 ô | 27 / **27 đv** / 258 ô | 27 / **27 đv** / **56 ô** | **-78,3%** |
| Kệ Thịt bò `(3,17)` | 20 / **41 đv** / 207 ô | 30 / **30 đv** / 315 ô | 30 / **30 đv** / **61 ô** | **-80,6%** |
| Kệ Tôm `(15,17)` | 32 / 32 đv / 343 ô | 32 / 32 đv / 333 ô | 32 / 32 đv / **43 ô** | **-87,1%** |
| Cổng xuất `(19,20)` | 39 / 39 đv / 365 ô | 39 / 39 đv / 365 ô | 39 / 39 đv / **40 ô** | **-89,0%** |
