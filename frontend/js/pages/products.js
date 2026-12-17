import { copy, icon, title, tradeLink } from '../noir-ui.js';

const pages = {
  buy: {
    name: ['Mua Crypto', 'Buy crypto'],
    introduction: ['Tra cứu tài sản và đơn vị yết giá trước khi vào buồng lái.', 'Review market prices and quote currencies before opening the terminal.'],
    status: ['Mua bằng tiền thật chưa khả dụng.', 'Purchases with real money are unavailable.']
  },
  futures: {
    name: ['Phái sinh', 'Futures'],
    introduction: ['Quan sát các chế độ phân tích và mô phỏng trong Trading Terminal.', 'Explore analytics and simulation modes in the Trading Terminal.'],
    status: ['Chế độ Futures riêng chưa khả dụng. Bạn có thể mở buồng lái để xem các panel phân tích mô phỏng.', 'A dedicated Futures mode is unavailable. The Terminal is available for simulated analytics.']
  },
  earn: {
    name: ['Earn', 'Earn'],
    introduction: ['Thông tin về các tính năng lợi suất của ApexCore.', 'Information about yield features at ApexCore.'],
    status: ['Sản phẩm gửi và staking chưa mở. Có thể tiếp tục tìm hiểu tài sản ở Thị trường.', 'Deposits and staking are unavailable. You can explore assets on Markets.']
  },
  square: {
    name: ['Square', 'Square'],
    introduction: ['Tài liệu ngắn để làm quen với công cụ của ApexCore.', 'A short guide to the ApexCore workspace.'],
    status: ['Tại Thị trường, chọn nhóm tài sản và so sánh giá theo đơn vị yết giá. Tại Terminal, dùng các panel Torus, biểu đồ nến và Tape để thao tác thử.', 'Use Markets to filter assets and compare quote currencies. In Terminal, explore Torus, candles and Tape in simulation.']
  }
};

export class ProductPage {
  constructor(id) { this.id = id; }
  mount(container) {
    const page = pages[this.id];
    title(...page.name);
    const futures = this.id === 'futures';
    container.innerHTML = `<section class="page wrap">
      <header class="page-header"><h1>${copy(...page.name)}</h1><p>${copy(...page.introduction)}</p></header>
      <article class="surface detail-card"><h3>${copy('Trạng thái', 'Availability')}</h3>
        <p>${copy(...page.status)}</p><div class="actions">
          ${futures ? `<a class="button primary" href="${tradeLink()}">${copy('Mở Terminal', 'Open Terminal')} ${icon('external', 17)}</a>` : ''}
          <a class="button ${futures ? 'outline' : 'primary'}" href="#/markets">${copy('Khám phá thị trường', 'Explore markets')} ${icon('arrow', 17)}</a>
        </div>
      </article></section>`;
  }
}

