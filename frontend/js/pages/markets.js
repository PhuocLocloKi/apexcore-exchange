import { SYMBOLS } from '../config.js';
import { changeText, copy, demo, direction, icon, money, sparkline, supportedPairs, title, tradeLink } from '../noir-ui.js';

const categories = () => [
  ['all', copy('Tất cả', 'All')], ['crypto', 'Crypto'],
  ['stocks', copy('Cổ phiếu', 'Equities')], ['forex', copy('Ngoại hối & hàng hóa', 'FX & commodities')]
];

export class MarketsPage {
  constructor() {
    this.filter = 'all';
    this.sort = 'symbol';
    this.order = 1;
    this.query = '';
  }

  mount(container) {
    title('Thị trường', 'Markets');
    this.container = container;
    const featured = ['BTC_USDT', 'ETH_USDT', 'SOL_USDT'].map(id => SYMBOLS.find(item => item.id === id));
    container.innerHTML = `
      <section class="page wrap markets-container">
        <header class="page-header">${demo()}<h1>${copy('Thị trường', 'Markets')}</h1>
          <p>${copy('Theo dõi giá và biến động của tiền mã hóa, cổ phiếu, ngoại hối và hàng hóa.', 'Follow prices and movements across crypto, equities, FX and commodities.')}</p>
          <a class="text-link" href="#/atlas">Market Atlas ${icon('arrow',16)}</a>
        </header>
        <div class="metric-grid">${featured.map(item => `<a href="${tradeLink(item.id)}" class="metric surface">
          <div class="row"><b>${item.name}</b><span class="${direction(item)}">${changeText(item)}</span></div>
          <strong>${money(item)}</strong><span class="${direction(item)}">${sparkline(item)}</span></a>`).join('')}</div>
        <div class="surface">
          <div class="toolbar">
            <div class="tabs" role="group" aria-label="${copy('Nhóm tài sản', 'Asset class')}">
              ${categories().map(([category, label]) => `<button type="button" class="mfilter-btn" data-cat="${category}" aria-pressed="${String(category === this.filter)}">${label}</button>`).join('')}
            </div>
            <label class="search-field">${icon('search', 18)}<input id="markets-table-search" type="search" placeholder="${copy('Tìm tài sản…', 'Search assets…')}" aria-label="${copy('Tìm tài sản', 'Search assets')}"></label>
          </div>
          <div class="table-scroll" tabindex="0" role="region" aria-label="${copy('Bảng giá', 'Market prices')}">
            <table class="noir-table"><thead><tr>
              <th scope="col"><button type="button" data-sort="symbol">${copy('Tài sản', 'Asset')}</button></th>
              <th scope="col"><button type="button" data-sort="price">${copy('Giá', 'Price')}</button></th>
              <th scope="col"><button type="button" data-sort="change24h">24h %</button></th>
              <th scope="col">${copy('Cao 24h', '24h high')}</th><th scope="col">${copy('Thấp 24h', '24h low')}</th>
              <th scope="col">${copy('Khối lượng 24h', '24h volume')}</th>
              <th scope="col">${copy('Minh họa', 'Illustration')}</th><th scope="col"><span class="visually-hidden">${copy('Giao dịch', 'Trade')}</span></th>
            </tr></thead><tbody></tbody></table>
          </div>
          <p class="table-note">${copy('Nguồn: dữ liệu mẫu ApexCore. Giá được xếp theo từng đơn vị yết giá. Đường nhỏ minh họa giá và biên độ 24h.', 'Source: ApexCore sample data. Price is sorted within each quote currency. Mini charts illustrate price and daily range.')}</p>
          <p class="visually-hidden" role="status"></p>
        </div>
      </section>`;
    const input = container.querySelector('input');
    input.value = this.query;
    input.addEventListener('input', () => {
      this.query = input.value;
      clearTimeout(this.timer);
      this.timer = setTimeout(() => this.renderRows(), 120);
    });
    container.querySelectorAll('[data-cat]').forEach(button => button.addEventListener('click', () => {
      this.filter = button.dataset.cat;
      container.querySelectorAll('[data-cat]').forEach(option => option.setAttribute('aria-pressed', String(option === button)));
      this.renderRows();
    }));
    container.querySelectorAll('[data-sort]').forEach(button => button.addEventListener('click', () => {
      this.order = this.sort === button.dataset.sort ? -this.order : 1;
      this.sort = button.dataset.sort;
      this.renderRows();
    }));
    this.renderRows();
  }

  renderRows() {
    const query = this.query.trim().toLocaleLowerCase();
    const items = SYMBOLS.filter(item =>
      (this.filter === 'all' || item.category === this.filter) &&
      `${item.symbol} ${item.name} ${item.quote}`.toLocaleLowerCase().includes(query)
    ).sort((a, b) => {
      if (this.sort === 'symbol') return this.order * a.symbol.localeCompare(b.symbol);
      if (this.sort === 'price' && a.quote !== b.quote) return a.quote.localeCompare(b.quote);
      return this.order * (a[this.sort] - b[this.sort]);
    });

    this.container.querySelectorAll('[data-sort]').forEach(button => {
      if (button.dataset.sort === this.sort) button.parentElement.setAttribute('aria-sort', this.order === 1 ? 'ascending' : 'descending');
      else button.parentElement.removeAttribute('aria-sort');
    });
    this.container.querySelector('tbody').innerHTML = items.map(item => `<tr>
      <td><div class="asset-word"><span class="asset-id">${item.symbol.split('/')[0].slice(0, 3)}</span>
        <span><strong>${item.symbol.split('/')[0]}/${item.quote}</strong><small>${item.name}</small></span></div></td>
      <td><strong>${money(item)}</strong></td><td class="${direction(item)}">${changeText(item)}</td>
      <td>${money(item, item.high24h)}</td><td>${money(item, item.low24h)}</td><td>${item.volume24h}</td>
      <td class="${direction(item)}">${sparkline(item)}</td>
      <td>${supportedPairs.has(item.id)
        ? `<a class="button outline" href="${tradeLink(item.id)}">${copy('Giao dịch thử', 'Try trading')} ${icon('external', 14)}</a>`
        : `<span class="muted">${copy('Chưa hỗ trợ', 'Unavailable')}</span>`}</td>
    </tr>`).join('') || `<tr><td colspan="8" class="table-empty">${copy('Không tìm thấy tài sản phù hợp.', 'No matching assets.')}</td></tr>`;
    this.container.querySelector('[role="status"]').textContent = copy(`${items.length} tài sản`, `${items.length} assets`);
  }

  unmount() { clearTimeout(this.timer); }
}

