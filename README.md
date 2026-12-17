# ApexCore Exchange · Noir Quantum V3

Trang chủ theo một hành trình WebGL từ Market Heart qua Market Worlds, Signal Lab và ba không gian làm việc tới monogram ApexCore. Cuộn trang để di chuyển camera. Rê chuột lên trái tim, chạm trực tiếp hoặc nhấn Enter khi mô hình có focus để tách các phiến. Khi tắt chuyển động hoặc không có WebGL, trang dùng các poster WebP render từ cảnh của dự án. Trading Terminal Quantum chạy ở `/trade.html`. Giá mẫu, số dư và bản ghi Tape được đánh dấu mô phỏng.

## Chạy trên Windows

Tại thư mục dự án, mở PowerShell và chạy:

```powershell
npm.cmd ci
npm.cmd run dev
```

Có thể bỏ qua bước cài nếu `node_modules` đã sẵn sàng. Mở địa chỉ Vite in ra. Các đường dẫn chính là `/#/home`, `/#/markets`, `/#/atlas`, `/#/wallet`, `/login.html`, `/register.html` và `/trade.html`.

Để kiểm tra bản build nhiều trang:

```powershell
npm.cmd run build
npm.cmd run preview -- --host 127.0.0.1
```

Nếu dùng API server Go, chạy build frontend trước để Go phục vụ `frontend/dist`. Từ thư mục `backend` có thể chạy `go test ./cmd/api-server`. Để chạy nội bộ, đặt `$env:APEXCORE_LISTEN_ADDR = '127.0.0.1:5000'` rồi chạy `go run ./cmd/api-server`. Các API phiên tài khoản chưa được đăng ký trong API server hiện tại. Form báo khi dịch vụ không khả dụng.

[Thiết kế và kiểm thử V3](docs/NOIR_QUANTUM_V3.md) · [Kiểm tra phạm vi và API](docs/APEXCORE_AUDIT.md) · [Nhật ký triển khai](docs/APEXCORE_REFACTOR_LOG.md) · [Nguồn tài sản](docs/ASSET_LICENSES.md)
