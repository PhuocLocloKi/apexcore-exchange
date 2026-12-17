# Noir Quantum V3

## Mốc trước khi sửa

Vite dùng `frontend/` và tạo bốn trang HTML. Workspace này có bản sao cục bộ ở `%TEMP%\apexcore-v3-baseline-20261217-113332`. Kiểm tra trước khi sửa trên bản build chạy qua Edge 159. Ở 1440 × 900, mỗi dải sóng chiếm 78 px và Atlas có 124 px padding ở mỗi đầu. Bản V2 chuyển canvas giữa Heart và Lab khi tỷ lệ xuất hiện thay đổi. Các ảnh mốc nằm trong `%TEMP%\apexcore-v3-evidence`.

## Storyboard và nguồn nghiên cứu

| Cảnh | Khung hình đích |
| --- | --- |
| Origin | Góc nhìn 3/4 trên các dải tím, bạc và lõi tối. Mặt sàn neo bóng và ánh phản chiếu |
| Pulse | Mép phiến lùi và xoay dọc theo quỹ đạo rời trái tim. Luồng tím bạc tiếp tục về phía mạng |
| Market Worlds | Các cụm nút và quỹ đạo trong trường sâu. Danh bạ giữ vị trí riêng ở tiền cảnh |
| Signal Lab | Thành kính cong mở từ cùng hướng luồng. Camera nhìn chéo qua nến và chân đế graphite |
| Workspace | Ba tác phẩm nhỏ cho mạng thị trường, giao dịch thử và phân bổ. Trên điện thoại mỗi hình nằm trong vùng riêng cùng liên kết |
| Convergence | Luồng thu hẹp về monogram trước chân trang |

Tài liệu của hai nhóm sáng tạo mô tả kể chuyện bằng 3D thời gian thực, storyboard theo cuộn và CGI. Phân tích độc lập bổ sung cách chuyển các vật thể giữa cảnh. Điểm áp dụng cho ApexCore là một không gian có camera và luồng vật thể chung. Trang tham chiếu trực tiếp hiện chỉ trả trang báo trình duyệt chưa hỗ trợ trong môi trường nghiên cứu. [Bader Rutter](https://baderrutter.com/news/signaling-a-new-era-corn-seed-in-3d) · [Shawn Holpfer](https://www.shawnholpfer.com/pioneer-corn-revolutionized) · [Phân tích của Rick Creates](https://rickcreates.com/design/r/2020-07-08-pioneer-corn-revolutionized).

Chọn dựng thủ tục trong Three.js. Máy kiểm tra chưa có Blender trong PATH. Các proof dùng hình học, vật liệu và camera thật của dự án. Dùng DOM cho nội dung và tương tác tài chính. Không có tệp GLB hay bộ giải mã cần tải theo phương án này.

## Triển khai

- `frontend/js/pages/home.js` giữ sáu chương trong luồng HTML và dùng ba góc camera liên tiếp cho Workspace. `market-home-scene.js` dùng chiều cao thật của các vùng hình ảnh để đổi vị trí cuộn thành tọa độ trên đường Catmull–Rom. Tất cả cảnh cùng một hệ tọa độ. Cuộn ngược trả camera và đối tượng về trạng thái tương ứng.
- Các phiến Heart có tiết diện cong và điểm tách riêng. Raycast dùng thể tích gốc của trái tim. Chuyển động từ chuột, cảm ứng hay bàn phím được cộng vào vị trí phân mảnh theo cuộn.
- Signal Lab dùng các lớp kính cong, thân và râu nến, đường xu hướng và khối lượng được báo rõ là minh họa. Những chapter tiếp theo dựng geometry khi camera đến gần. Canvas dừng khi tab ẩn và được giải phóng khi rời Home.
- Gói WebGL tải riêng. Thiết bị nhỏ hoặc dùng GPU phần mềm giữ ít phiến và hạt hơn, giảm DPR nếu tốc độ khung hình xuống. Poster WebP được render từ mô hình của dự án và dùng trong chế độ tắt chuyển động hoặc WebGL. Markets, Wallet và Auth dùng lại ảnh tĩnh tương ứng.
- Navigation giữ các route công khai hiện có. Các bề mặt Terminal và mã module Quantum dùng cùng tệp build như mốc trước V3.

[Toàn bộ khung cảnh từ bản chạy WebGL](noir-quantum-v3-scenes.jpg)

## Kiểm thử

| Môi trường | Kết quả |
| --- | --- |
| Edge 159 trên Windows, ANGLE SwiftShader, Vite dev | Đã chạy Origin đến Convergence, chụp khung ở từng 10% và mốc camera, kiểm tra cuộn ngược nhanh, hover không click, giữ và hội tụ, bàn phím, chạm, vuốt và pinch bằng cảm ứng mô phỏng, đổi hướng màn hình, mất và khôi phục WebGL, không có WebGL, giảm chuyển động, lọc/tìm/pagination Atlas, và âm thanh bật/tắt. Không ghi nhận lỗi console hoặc HTTP trong luồng này. |
| Ma trận Home và Terminal | 1920×1080, 1440×900, 1366×768, 1280×720, 1024×768, 768×1024, 390×844, 360×800, và 1152×720 với DPR 1,25 để mô phỏng vùng hiển thị của mức zoom 125%. Xác nhận CTA trên màn đầu, không tràn ngang, bảy canvas của Terminal và ranh giới Torus/wave. Giao dịch ETH thử ghi bản mẫu và hủy lệnh hiển thị không khả dụng. |
| Giao diện công khai và preview | Mở đủ Markets, Atlas, Wallet, Login, Register, Profile, Buy, Futures, Earn và Square tại 390 px. Kiểm tra lọc/sắp xếp Markets, ẩn số dư, menu bàn phím và drawer, chế độ sáng, tiếng Anh, link thẳng đến Signal Lab và về đầu trang. Form báo lỗi tài khoản đúng khi API trả 404 chủ động trong phép thử. |
| Mạng chậm và vòng đời | Preview ở 250 ms latency, download 65 KB/s, tải lạnh. CTA và vùng poster có mặt trước khi WebGL sẵn sàng. Đo mười vòng Home → Markets tạo 10 WebGL context và thu hồi đủ 10. Heap JS sau GC trong lần đo tăng từ khoảng 16,7 lên 17,4 MB. |

Trong mẫu chạy dev ở 1440×900 dùng SwiftShader, LCP khoảng 1,03 giây, CLS khoảng 0,0011 và ghi nhận 8 tác vụ dài. Các góc camera ở 1180×810 dùng khoảng 14–118 draw call và 11,6–48,6 nghìn tam giác. Build Vite xuất đủ bốn trang. Cảnh báo chunk WebGL vẫn xuất hiện ở 605 kB thu gọn, tương đương 158 kB gzip. Các poster WebP tổng khoảng 280 kB.

Mô phỏng `visibilitychange` xác nhận renderer ngừng đọc tiến độ khi tab được đánh dấu ẩn và cập nhật ngay theo vị trí mới khi trở lại. Mức vật liệu đầy đủ qua được Origin và Lab khi chạy thử trên SwiftShader.

Ảnh trước và sau tại cùng kích thước nằm trong `%TEMP%\apexcore-v3-evidence` với tiền tố `before-` và `prod-`. Chuỗi `qa-scroll-0.jpg` đến `qa-scroll-10.jpg`, ảnh phân mảnh và `qa-results.json` nằm cùng thư mục.

## Phần chưa nghiệm thu

Chưa có phép đo INP, GPU memory, FPS, hoặc kiểm thử trên máy tính bảng và điện thoại thật. Kiểm tra thị giác tại đây dùng SwiftShader. Chất lượng CGI cần duyệt trên GPU phần cứng theo brief, đặc biệt ánh sáng khi glass transmission bật. API tạo tài khoản và phiên thực chưa được backend hiện tại cung cấp.

## Hoàn tác

Bản sao trước V3 nằm tại `%TEMP%\apexcore-v3-baseline-20261217-113332`. Khôi phục các tệp tương ứng từ bản sao và bỏ các module, poster và tài liệu thêm riêng cho V3. Build lại bằng `npm.cmd run build`.
