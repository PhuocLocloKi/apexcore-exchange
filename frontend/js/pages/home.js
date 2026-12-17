import { SYMBOLS } from '../config.js';
import { atlasMarkup, mountAtlas } from '../market-atlas.js';
import { changeText, copy, demo, direction, icon, money, sparkline, title, tradeLink } from '../noir-ui.js';
import { playSound } from '../noir-audio.js';

const pulse = ['BTC_USDT', 'ETH_USDT', 'SOL_USDT'].map(id => SYMBOLS.find(item => item.id === id));
const stage = (name, extra = '') => `<div class="world-stage ${name}-stage" data-shot="${name}" ${extra}><div class="world-poster" aria-hidden="true"></div></div>`;

export class HomePage {
  mount(container) {
    title('Nhìn thị trường theo cách khác', 'See markets differently');
    const workspace = [
      ['markets', '#/markets', copy('Khám phá thị trường', 'Explore markets'), copy('Lọc và so sánh các nhóm tài sản.', 'Filter and compare asset classes.')],
      ['trade', tradeLink(), copy('Giao dịch mô phỏng', 'Trade in simulation'), copy('Quan sát khớp lệnh và thanh khoản mô phỏng.', 'Observe simulated executions and liquidity.')],
      ['wallet', '#/wallet', copy('Quản lý danh mục', 'Manage a portfolio'), copy('Xem phân bổ của một danh mục mẫu.', 'Review the allocation of a sample portfolio.')]
    ];
    container.innerHTML = `<div class="market-world">
      <div class="world-backdrop" aria-hidden="true"></div>
      <section class="hero" id="origin">
        <div class="wrap hero-grid">
          <div class="hero-copy world-copy">
            <p class="eyebrow"><span></span> ApexCore Exchange</p>
            <h1>${copy('Nhìn thị trường<br><em>theo cách khác.</em>', 'See markets<br><em>differently.</em>')}</h1>
            <p>${copy('So sánh tài sản, đọc tín hiệu và thực hành giao dịch trong môi trường mô phỏng.', 'Compare assets, read signals and practise trading in a simulated environment.')}</p>
            <div class="actions">
              <a class="button primary" href="#/markets">${copy('Khám phá thị trường', 'Explore markets')}${icon('arrow', 18)}</a>
              <a class="button outline" href="${tradeLink()}">${copy('Giao dịch thử', 'Try the terminal')}${icon('external', 17)}</a>
            </div>
          </div>
          <figure class="heart-figure">
            ${stage('heart', `role="img" aria-label="Market Heart" data-interactive-label="${copy('Market Heart 3D. Nhấn Enter hoặc phím cách để tách các phiến.', '3D Market Heart. Press Enter or Space to separate the plates.')}"`)}
            <figcaption><span>Market Heart</span><span>${copy('Minh họa thị trường', 'Visual simulation')}</span></figcaption>
          </figure>
        </div>
      </section>
      <section class="wrap pulse-story" id="pulse">
        <div class="pulse-grid">
          <div class="world-copy">
            <h2>${copy('Nhịp đập thị trường', 'The market pulse')}</h2>
            <p class="section-copy">${copy('Theo dõi biến động của các tài sản trong bản mô phỏng.', 'Follow asset movements in the simulation.')}</p>
          </div>
          ${stage('pulse', 'aria-hidden="true"')}
        </div>
        <div class="hero-pulse">
          <div class="pulse-source">${demo()}</div>
          ${pulse.map(item => `<a class="pulse-item" href="${tradeLink(item.id)}"><span class="pulse-info"><b>${item.symbol}<small>/${item.quote}</small></b><strong>${money(item)}</strong></span><span class="pulse-chart ${direction(item)}">${sparkline(item)}<span>${changeText(item)}</span></span></a>`).join('')}
        </div>
      </section>
      <section class="wrap story market-story" id="market-worlds">
        <div class="world-copy">
          <h2>${copy('Từ tín hiệu<br>đến góc nhìn.', 'From signals<br>to perspective.')}</h2>
          <p class="section-copy">${copy('Tìm sàn và công cụ theo nhóm thị trường trong Market Atlas.', 'Find venues and instruments by market in the Market Atlas.')}</p>
          <a class="text-link" href="#/markets">${copy('Xem bảng giá mô phỏng', 'View demo market prices')} ${icon('arrow', 18)}</a>
          ${stage('atlas', 'aria-hidden="true"')}
        </div>
        ${atlasMarkup()}
      </section>
      <section class="wrap story lab-story" id="signal-lab">
        <div class="world-copy">
          <p class="eyebrow">Signal Lab</p>
          <h2>${copy('Quan sát tín hiệu<br>ở nhiều lớp.', 'See signals<br>in layers.')}</h2>
          <p class="section-copy">${copy('Quan sát nến, đường xu hướng và khối lượng trên các lớp kính 3D.', 'View candles, a trend line and volume across layers of 3D glass.')}</p>
          <a class="button outline" href="${tradeLink()}">${copy('Mở Trading Terminal', 'Open Trading Terminal')} ${icon('external', 17)}</a>
        </div>
        <figure class="lab-figure">
          ${stage('lab', `role="img" aria-label="${copy('Minh họa nến, xu hướng và khối lượng', 'Illustrative candles, trend and volume')}"`)}
          <figcaption>${copy('OHLC và khối lượng mô phỏng', 'Simulated OHLC and volume')}</figcaption>
        </figure>
      </section>
      <section class="wrap platform" id="workspace">
        <h2>${copy('Không gian ApexCore', 'The ApexCore workspace')}</h2>
        ${workspace.map(([name, href, label, info]) => `<a class="platform-card" href="${href}" data-workspace="${name}">
          <div class="world-copy"><h3>${label}</h3><p>${info}</p><span class="workspace-arrow">${icon('arrow', 22)}</span></div>
          ${stage(name, 'aria-hidden="true"')}
        </a>`).join('')}
      </section>
      <section class="wrap convergence" id="convergence" aria-label="ApexCore">
        ${stage('mark', 'aria-hidden="true"')}
        <a class="text-link" href="#/home/origin">${copy('Về đầu trang', 'Back to top')}</a>
      </section>
    </div>`;

    mountAtlas(container.querySelector('[data-atlas]'));
    const world = container.querySelector('.market-world');
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    this.abort = new AbortController();
    const { signal } = this.abort;
    world.querySelector('.convergence a').addEventListener('click', () => {
      if (location.hash === '#/home/origin') window.scrollTo(0,0);
    }, { signal });
    const sync = async () => {
      this.dispose?.();
      this.dispose = null;
      if (document.documentElement.dataset.motion === 'off' || preference.matches || navigator.connection?.saveData) return;
      try {
        const { mountMarketScenes } = await import('../../src/engines/market-home-scene.js');
        if (signal.aborted || preference.matches || this.dispose) return;
        this.dispose = mountMarketScenes(world, playSound);
      } catch (error) {
        if (!signal.aborted) console.warn('Market world could not initialize.', error);
      }
    };
    preference.addEventListener('change', sync, { signal });
    sync();
  }

  unmount() {
    this.abort?.abort();
    this.dispose?.();
    this.dispose = null;
  }
}
