# Tài sản Noir Quantum V3

| Tài sản | Nguồn |
| --- | --- |
| `frontend/assets/brand/apexcore.svg` | Monogram vector vẽ cho dự án ApexCore từ hình học gốc. |
| Các biểu tượng nét trong `frontend/js/noir-ui.js` | Đường nét SVG vẽ trực tiếp cho giao diện này. |
| Market Heart, `market-heart.webp` và `market-pulse.webp` | Phiến kính, kim loại và giấy, cùng ống cong và các biểu tượng tài sản được tạo trong `frontend/src/engines/market-heart.js`. Hai poster render từ mô hình WebGL ở trạng thái lắp và phân mảnh. |
| Signal Lab và `market-lab.webp` | Biểu đồ, kính cong và đế dựng trong `frontend/src/engines/market-lab.js`. Dãy nến và khối lượng là minh họa. |
| Market Worlds, Market Current, Workspace và Convergence | Các cụm nút, quỹ đạo, hình người, ngữ cảnh kiến trúc và monogram dựng trong `frontend/src/engines/market-world-art.js`. Các poster `market-worlds.webp` và `workspace-*.webp` render từ cùng các mô hình đang chạy trong Edge. |
| Vật liệu và môi trường studio | Họa tiết giấy guilloché, vi kết cấu kim loại và kính được tạo trong `frontend/src/engines/market-materials.js`. Bản đồ phản xạ studio được tạo tại chỗ và lọc bằng PMREM. |
| Âm thanh Noir Quantum | Âm tổng hợp tại chỗ bằng Web Audio API trong `frontend/js/noir-audio.js`. |
| Three.js | Thư viện MIT đã có trong dự án. Noir Quantum tải thư viện khi cần dựng cảnh Home. |
| Typography | Phông hệ thống hỗ trợ tiếng Việt. Trình duyệt dùng Inter nếu máy đã cài. |

Ảnh tham chiếu trong brief được dùng để định hướng bố cục, sắc độ và vật liệu. Bản chạy dùng các tài sản liệt kê ở trên.

## Poster WebP của V3

Các poster dưới đây được render từ mô hình trong dự án. Kích thước là số byte của bản nguồn và SHA-256 dùng để xác định đúng tệp.

| Tệp | Byte | SHA-256 |
| --- | ---: | --- |
| `market-heart.webp` | 56.700 | `60fecb91d8d8c4007c4797b69db47374cd39c5de6c448948403aab06a006e5a0` |
| `market-pulse.webp` | 60.108 | `0dd61f417063d9c1b7e197b5c90361e5bc8e77d57d1bf8f46a0d660466a50289` |
| `market-worlds.webp` | 37.764 | `5ecbb8107c07ef27ba5e76a857dc2385db4f738aea5135a94aff22d8c31f10b4` |
| `market-lab.webp` | 45.694 | `ff4eb07de160be406149b9234610ce93f0aa26c6e5900984a41590f4753edcb1` |
| `workspace-markets.webp` | 35.260 | `2598d0f7dd3967f71aacbc78a5598412dcc2b9c502766a35bc8873a12acbaf82d` |
| `workspace-trade.webp` | 22.500 | `8e9ac3f159851edb2e284bac48349b15ec2d081ef298de17e7693310167a4e49` |
| `workspace-allocation.webp` | 22.214 | `de166c635566d7858aac6e0251ea97ab33d04737ad25a4b1438561e84809e7da` |

## Nguồn Market Atlas

Danh bạ kiểm tra ngày 17/12/2026. Chip nhận diện trong danh bạ dùng chữ viết tắt và không mang ý nghĩa chứng thực. Danh mục FX liên kết tới tài liệu sản phẩm của CME, còn phần tổng quan thị trường FX có thể đọc tại BIS.

- Crypto gồm [Binance](https://www.binance.com/en), [Coinbase Exchange](https://exchange.coinbase.com/), [Kraken](https://www.kraken.com/), [OKX](https://www.okx.com/), [Bybit](https://www.bybit.com/en/) và [KuCoin](https://www.kucoin.com/).
- Cổ phiếu gồm [NYSE](https://www.nyse.com/trade), [Nasdaq](https://www.nasdaq.com/products/north-american-markets/nasdaq-stock-market), [Euronext](https://www.euronext.com/en), [HOSE](https://www.hsx.vn/), [HNX](https://www.gov.hnx.vn/vi-vn/hoi-dap.html) và [Tokyo Stock Exchange](https://www.jpx.co.jp/english/markets/equities/summary/index.html).
- Công cụ và phái sinh tham khảo [CME FX](https://www.cmegroup.com/markets/fx), [BIS](https://www.bis.org/media-releases/20250930-global-fx-trading-hits-96-trillion-day-april-2025-and-otc-interest-rate-derivatives-surge-79), [CME Metals](https://www.cmegroup.com/markets/metals), [CME WTI](https://www.cmegroup.com/markets/energy/crude-oil/light-sweet-crude) và [ICE](https://www.ice.com/about/exchanges-clearing).
