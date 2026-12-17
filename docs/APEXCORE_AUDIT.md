# Kiểm tra ApexCore · Noir Quantum V3

## Điểm vào

- Các lệnh npm ở thư mục gốc dùng Vite với `frontend/`. Bản build hiện có Trang chủ ứng dụng, Terminal, Đăng nhập và Đăng ký, cùng worker riêng của Terminal. API server Go ưu tiên thư mục build `frontend/dist`.
- Kiểm tra baseline bằng build Vite, ảnh Edge của Trang chủ và Terminal ở 1440×900 và 390×844, và cấu hình tại workspace. Workspace hiện không có metadata Git. Bản sao trước khi sửa nằm trong thư mục `%TEMP%\apexcore-noir-baseline-20261217-063839`.
- `backend/frontend` và ứng dụng Next.js trong `marketing` là các cây riêng. Luồng được thiết kế lại và kiểm thử dùng `frontend/`.

## Dữ liệu và API

| Khu vực | Trạng thái trong bản chạy |
| --- | --- |
| Thị trường | Bộ giá mẫu, định dạng theo VND, USD và USDT. Đường nhỏ minh họa từ biên độ mẫu. Chỉ có nút mở biểu đồ với các cặp Terminal hỗ trợ. |
| Market Atlas | 19 mục tham khảo thuộc Crypto, cổ phiếu, Forex, hàng hóa và phái sinh. Mục sở giao dịch và mục công cụ có nhãn riêng. Nguồn chính thức được liệt kê trong hồ sơ tài sản. Chưa có adapter kết nối các mục này. |
| Signal Lab | Dãy nến, đường xu hướng và cột khối lượng dựng bằng Three.js từ chuỗi minh họa cố định. Lab nằm trong cùng hệ tọa độ với Heart, Atlas, Workspace và Convergence. Một canvas WebGL chạy trên Home. |
| Ví và sản phẩm | Danh mục mẫu, không có nghiệp vụ chuyển tiền. Trang Earn hiển thị tình trạng khả dụng. |
| Đăng nhập, đăng ký, hồ sơ | Frontend cần phản hồi phiên từ API. API server tại workspace chưa đăng ký các route tài khoản này. Các phiên giả cũ bị loại ở frontend. |
| Terminal | Các panel và Canvas Quantum giữ nguyên thứ tự. Nút Mua/Bán ghi bản mẫu vào Tape. Phím tắt mặc định tắt và cần bật chủ động. Các nút hủy và nạp tiền chưa khả dụng. |
| Admin và endpoint đặt lệnh cũ | Đã ngắt khỏi định tuyến của API server công khai. Vite bỏ admin khỏi build và chặn truy cập trang HTML này trong dev/preview. |
| Cấu hình PostgreSQL | Hai bản Compose đọc mật khẩu từ môi trường. Chủ sở hữu cần xoay vòng mật khẩu cũ nếu từng sử dụng hoặc công khai. |

Luồng phiên thật, phân quyền production và môi trường Docker chưa được xác nhận end-to-end.
