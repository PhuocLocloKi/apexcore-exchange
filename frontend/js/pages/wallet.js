import { demoPortfolio } from '../demo-portfolio.js';
import { copy, demo, icon, money, title } from '../noir-ui.js';

export class WalletPage {
  mount(container) {
    title('Ví danh mục', 'Portfolio wallet');
    const usd = price => money({ quote: 'USDT', precision: 2 }, price);
    const { allocations, total } = demoPortfolio();
    container.innerHTML = `<section class="page wrap wallet-container">
      <header class="page-header">${demo()}<h1>${copy('Ví danh mục', 'Portfolio wallet')}</h1>
      <p>${copy('Danh mục mẫu tính theo giá mô phỏng. Số liệu chỉ phục vụ minh họa.', 'A sample portfolio valued using demo prices for illustration.')}</p></header>
      <div class="wallet-grid">
        <article class="surface balance"><span class="muted">${copy('Tổng giá trị mô phỏng', 'Simulated portfolio value')}</span>
          <strong data-balance>${usd(total)}</strong>
          <button type="button" class="button outline" data-hide aria-pressed="false">${icon('eye', 18)} <span>${copy('Ẩn số dư', 'Hide balances')}</span></button>
          <div class="actions"><button class="button outline" disabled>${copy('Nạp', 'Deposit')}</button><button class="button outline" disabled>${copy('Rút', 'Withdraw')}</button><button class="button outline" disabled>${copy('Chuyển', 'Transfer')}</button></div>
          <p>${copy('Các thao tác chuyển tiền chưa khả dụng trong môi trường mô phỏng.', 'Money transfers are unavailable in the demo environment.')}</p>
        </article>
        <article class="surface allocation"><h3>${copy('Phân bổ tài sản', 'Asset allocation')}</h3><dl>
          ${allocations.map(holding => { const percent = (100 * holding.value / total).toFixed(1); return `<div><dt>${holding.symbol}</dt>
          <dd><meter min="0" max="100" value="${percent}" aria-label="${holding.symbol}"></meter></dd>
          <dd data-balance>${percent}%</dd></div>`; }).join('')}
        </dl></article>
      </div>
      <div class="surface"><div class="surface-heading"><strong>${copy('Tài sản mẫu', 'Sample assets')}</strong>${demo()}</div>
        <div class="table-scroll" role="region" aria-label="${copy('Tài sản mẫu', 'Sample assets')}" tabindex="0">
          <table><thead><tr><th>${copy('Tài sản', 'Asset')}</th><th>${copy('Số lượng', 'Quantity')}</th><th>${copy('Giá tham chiếu', 'Reference price')}</th><th>${copy('Giá trị', 'Value')}</th></tr></thead><tbody>
          ${allocations.map(holding => `<tr><td><b>${holding.symbol}</b></td><td data-balance>${holding.quantity}</td><td>${usd(holding.price)}</td><td data-balance>${usd(holding.value)}</td></tr>`).join('')}
          </tbody></table>
        </div>
        <p class="table-note">${copy('Lịch sử giao dịch trống trong danh mục mẫu này.', 'This sample portfolio has no transaction history.')}</p>
      </div>
    </section>`;
    const toggle = container.querySelector('[data-hide]');
    const balances = [...container.querySelectorAll('[data-balance]')].map(node => [node, node.textContent]);
    toggle.addEventListener('click', () => {
      const hidden = toggle.getAttribute('aria-pressed') === 'false';
      toggle.setAttribute('aria-pressed', String(hidden));
      toggle.querySelector('span').textContent = hidden ? copy('Hiện số dư', 'Show balances') : copy('Ẩn số dư', 'Hide balances');
      for (const [node, text] of balances) node.textContent = hidden ? '••••' : text;
      container.querySelectorAll('meter').forEach(meter => meter.hidden = hidden);
    });
  }
}

