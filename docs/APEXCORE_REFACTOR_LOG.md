# Điều chỉnh giao diện ApexCore Exchange

## Thay đổi

- Trading Terminal giữ thứ tự các panel và bảy canvas. Expiry Torus và biểu đồ sóng có vùng hiển thị riêng trong cùng panel. Các bảng số liệu giữ cột thẳng hàng và cuộn bên trong panel ở màn hình hẹp.
- Trang chủ, Thị trường và Terminal dùng cùng nhận diện cho thương hiệu, trạng thái điều khiển và nhãn mô phỏng. Thị trường hiển thị đơn vị yết giá từ dữ liệu hiện có. Terminal hiển thị cặp mô phỏng mặc định kèm thông báo nếu biểu đồ chưa hỗ trợ cặp được yêu cầu.
- Canvas động dừng vẽ ngoài vùng nhìn hoặc khi tab ẩn. Bộ đệm nến chỉ đổi kích thước khi khung đổi. Reactor dùng bản Three.js r128 đầy đủ có sẵn trong dự án và chỉ tải khi vào trang chủ.
- Vite đóng gói các trang HTML hiện có, bao gồm Trading Terminal và worker của Terminal.

## Chạy cục bộ trên Windows PowerShell

```powershell
npm.cmd run dev
npm.cmd run build
npm.cmd run preview
```

Mở URL Vite in ra rồi dùng `/index.html#/home`, `/index.html#/markets` hoặc `/trade.html`.

## Kiểm tra trên Edge

- Kiểm tra Terminal tại 1920×1080, 1440×900, 1366×768, 1024×768, 768×1024, 390×844 và 320×800. Kiểm tra thêm viewport 1152×720 với hệ số thiết bị 1,25 để mô phỏng không gian hiển thị của 1440×900 ở mức zoom 125%.
- Xác minh khung Torus và biểu đồ sóng tách nhau, các hàng panel không đè nhau, và bảng rộng cuộn trong panel. Kiểm tra tab lệnh, đòn bẩy, vốn, quản lý giao dịch và ECO/GOD. Phép đếm lệnh vẽ Torus ghi nhận 0 lượt ngoài viewport trong khoảng quan sát.
- Kiểm tra Reactor WebGL và thông báo dự phòng khi vô hiệu WebGL. Kiểm tra tìm kiếm theo mã, bộ lọc, dropdown, phím Escape và 10 lần chuyển qua lại giữa Trang chủ và Thị trường.
- Build thành công. Vite cảnh báo chunk Three.js tải theo nhu cầu có kích thước 591 kB trước gzip. Các lần kiểm tra dùng Edge headless. Chưa đo FPS hoặc mức sử dụng CPU/GPU trên thiết bị thật.

## Hoàn tác

Thư mục làm việc hiện tại không có metadata Git. Bản sao các tệp frontend đã chỉnh nằm tại `%TEMP%\apexcore-ui-baseline\frontend`. Có thể khôi phục các tệp tương ứng từ bản sao, bỏ ba tệp mới `frontend/styles/apex-controls.css`, `frontend/scripts/core/visible-animation.js`, `frontend/vite.config.mjs`, và đưa script `preview` trong `package.json` về `vite preview`.

## Noir Quantum V2

- Kiến trúc công khai dùng `frontend/js/app.js`, router hash và bộ token noir. Các trang Thị trường, Ví, hồ sơ, sản phẩm và form tài khoản dùng chung hệ điều khiển. Tài khoản lấy trạng thái từ API, bỏ cơ chế tự tạo phiên của giao diện cũ.
- Market Heart gồm các phiến hình học, bề mặt kính tím, cạnh bạc và họa tiết tiền cách điệu tự tạo. Raycaster dùng hình khối gốc để nhận diện hover trong khi mảnh đang tách. Chạm trực tiếp hỗ trợ cảm ứng, và Enter/Space dùng ngay trên vùng mô hình.
- Market Atlas dùng danh bạ 19 mục có lọc, tìm kiếm, sắp xếp và xem thêm. Thị trường có liên kết tới danh bạ và giữ bảng giá mẫu riêng. Nguồn danh bạ có trong `docs/ASSET_LICENSES.md`.
- Living Market Lab dùng nến và thanh khối lượng dạng instanced mesh. Heart và Lab chia sẻ một renderer theo phần đang hiển thị. Hai ảnh WebP từ cảnh gốc hỗ trợ chế độ giảm chuyển động hoặc lỗi WebGL.
- Menu đang chọn dùng một vệt sáng chung, nút đăng nhập/đăng ký phản ứng theo vị trí con trỏ. Market Current nối các phần theo cuộn, phía sau có ký hiệu tài sản, lưới và silhouette. Footer căn các liên kết và nút Cài đặt cùng hàng chữ.
- Terminal giữ bố cục Quantum và ý nghĩa màu dữ liệu. Nhận diện noir dùng lớp CSS riêng. Nút mua/bán thử ghi bản mẫu vào Tape, phím tắt phải bật chủ động và các thao tác hủy/nạp chưa khả dụng được vô hiệu hóa.
- Go ưu tiên bản build Vite. Định tuyến công khai không mở trang Admin cũ, endpoint điều khiển giá hoặc endpoint đặt lệnh cũ. Hai cấu hình PostgreSQL Compose lấy mật khẩu từ môi trường.

Bản sao frontend ngay trước V2 nằm ở `%TEMP%\apexcore-noir-v2-baseline`. Để hoàn tác V2, khôi phục các thư mục nguồn tương ứng từ bản sao này. Bản sao trước Noir Quantum, gồm cả mã Go và cấu hình Compose đã chỉnh, nằm tại `%TEMP%\apexcore-noir-baseline-20261217-063839`.

### Kiểm tra Noir Quantum V2

- `npm.cmd run build` thành công. Kiểm tra bản build trên Edge headless qua `npm.cmd run preview` tại `http://127.0.0.1:4190/`. Gói WebGL tải theo nhu cầu khoảng 586 kB, tương đương 151 kB gzip. Vite cảnh báo kích thước gói trên 500 kB.
- Market Heart vượt qua kiểm tra rê đúng bề mặt, giữ trạng thái bung hơn 3 giây, di chuyển chuột, rời và quay lại giữa lúc hội tụ. Các bài kiểm tra bàn phím, chạm, vuốt, pinch mô phỏng, chế độ giảm chuyển động, tắt WebGL, mất và khôi phục WebGL, âm thanh bật/tắt và điều hướng quay lại/tiến tới đều đạt trên Edge.
- Atlas vượt qua kiểm tra nhóm, tìm và mở rộng 19 mục có trạng thái kết nối. Lab render nến, đường giá và khối lượng, kèm nhãn mô phỏng. Terminal giữ bảy canvas, hỗ trợ mở mã ETH, ghi giao dịch mẫu vào Tape và hiển thị nút hủy không khả dụng.
- Ảnh sau nằm tại `%TEMP%\apexcore-noir-v2-qa`. Các ảnh `01` đến `09` ghi nhận trạng thái Heart, Lab, Atlas, cảm ứng, giao diện sáng và WebGL dự phòng. Kiểm tra Home và Terminal ở 1920×1080, 1440×900, 1366×768, 1280×720, 1024×768, 768×1024, 390×844, 360×800, cùng 1152×720 ở hệ số thiết bị 1,25 để mô phỏng không gian hiển thị tại mức zoom 125%. Các trang công khai còn lại được chụp ở 1440 và 390 px.
- Mẫu đo cục bộ ghi nhận 60 callback RAF/giây, LCP khoảng 60 ms, CLS khoảng 0,0011 và hai tác vụ trên 50 ms trong mẫu đầu. Sau 10 vòng điều hướng, theo dõi 11 context WebGL được tạo và thu hồi, cùng một AudioContext. Các số này chỉ áp dụng cho mẫu Edge headless trên máy phát triển. Chưa đo INP, hiệu năng GPU trên thiết bị thật hoặc kiểm tra chuyển sang tab ẩn ở trình duyệt có cửa sổ.
- `go test ./cmd/api-server` và `go build` thành công. Bản Go phục vụ Home, đăng nhập và Terminal trên loopback. Các đường dẫn quản trị và điều khiển/đặt lệnh cũ trả 404. Backend kiểm thử hiện chưa cung cấp API đăng nhập/đăng ký cho form công khai.

## Noir Quantum V3

- Thay cơ chế chuyển canvas theo section bằng một cảnh WebGL dùng chung và đường camera điều khiển bằng cuộn tự nhiên. Origin, Pulse, Market Worlds, Signal Lab, Workspace và Convergence có vị trí trong cùng không gian.
- Tích hợp Market Heart dạng phiến cong, mạng thị trường và các phòng kính. Các tuyến dữ liệu đi qua từng cảnh và gặp nhau ở monogram ApexCore. Lưu các poster render từ hình học của dự án để hỗ trợ cấu hình thiếu WebGL và giảm chuyển động.
- Sửa vùng nền dưới chữ làm tràn ngang 2 px ở viewport 360 px. Đưa đăng ký vào menu hẹp và giữ cả hai nút tài khoản trên thanh điều hướng rộng. Chuẩn hóa vào thẳng chapter từ URL và hành vi về đầu trang.
- Build và kiểm tra browser cục bộ đạt các trường hợp liệt kê trong hồ sơ V3. Ảnh, số đo và phần cần nghiệm thu trên phần cứng ở cùng hồ sơ.

[Thiết kế và kiểm tra V3](NOIR_QUANTUM_V3.md)
