import { copy, icon } from './noir-ui.js';

const metals = 'https://www.cmegroup.com/markets/metals';
const venues = [
  ['crypto','venue','BN','Binance','https://www.binance.com/en'],
  ['crypto','venue','CB','Coinbase Exchange','https://exchange.coinbase.com/'],
  ['crypto','venue','KR','Kraken','https://www.kraken.com/'],
  ['crypto','venue','OK','OKX','https://www.okx.com/'],
  ['crypto','venue','BY','Bybit','https://www.bybit.com/en/'],
  ['crypto','venue','KC','KuCoin','https://www.kucoin.com/'],
  ['equities','venue','NY','NYSE','https://www.nyse.com/trade'],
  ['equities','venue','NQ','Nasdaq','https://www.nasdaq.com/products/north-american-markets/nasdaq-stock-market'],
  ['equities','venue','EN','Euronext','https://www.euronext.com/en'],
  ['equities','venue','HS','HOSE','https://www.hsx.vn/'],
  ['equities','venue','HN','HNX','https://www.gov.hnx.vn/vi-vn/hoi-dap.html'],
  ['equities','venue','TSE','Tokyo Stock Exchange','https://www.jpx.co.jp/english/markets/equities/summary/index.html'],
  ['forex','instrument','FX','EUR/USD','https://www.cmegroup.com/markets/fx.html'],
  ['forex','instrument','FX','USD/JPY','https://www.cmegroup.com/markets/fx.html'],
  ['commodities','instrument','AU',['Vàng','Gold'],metals],
  ['commodities','instrument','AG',['Bạc','Silver'],metals],
  ['commodities','instrument','WTI',['Dầu WTI','WTI crude oil'],'https://www.cmegroup.com/markets/energy/crude-oil/light-sweet-crude.html'],
  ['derivatives','venue','CME','CME Group','https://www.cmegroup.com/'],
  ['derivatives','venue','ICE','ICE Futures','https://www.ice.com/about/exchanges-clearing']
];

export function atlasMarkup(full = false) {
  const categories = [
    ['all',copy('Tất cả','All')],['crypto','Crypto'],['equities',copy('Cổ phiếu','Equities')],['forex','Forex'],
    ['commodities',copy('Hàng hóa','Commodities')],['derivatives',copy('Phái sinh','Derivatives')]
  ];
  return `<div class="surface atlas-panel" data-atlas data-full="${full}">
    <div class="surface-heading"><strong>Market Atlas</strong><span class="data-status">${copy('Danh bạ tham khảo','Reference directory')}</span></div>
    <div class="atlas-controls">
      <div class="tabs" role="group" aria-label="${copy('Nhóm thị trường','Market category')}">${categories.map(([category,name])=>
        `<button type="button" data-atlas-category="${category}" aria-pressed="${category==='all'}">${name}</button>`).join('')}</div>
      <div class="atlas-search">
        <label class="search-field">${icon('search',17)}<input data-atlas-search type="search" placeholder="${copy('Tìm trong danh bạ…','Search the directory…')}" aria-label="${copy('Tìm trong danh bạ','Search the directory')}"></label>
        <select class="field" aria-label="${copy('Sắp xếp danh bạ','Sort directory')}" data-atlas-order>
          <option value="featured">${copy('Theo danh mục','By category')}</option><option value="name">A–Z</option>
        </select>
      </div>
    </div>
    <div class="atlas-list"></div>
    <div class="atlas-footer">
      <p aria-live="polite" data-atlas-summary></p>
      ${full ? `<button class="button outline" type="button" data-atlas-next>${copy('Xem thêm','Show more')}</button>` :
      `<a class="text-link" href="#/atlas">${copy('Xem toàn bộ danh bạ','View full directory')} ${icon('arrow',17)}</a>`}
    </div>
  </div>`;
}

export function mountAtlas(panel) {
  const full = panel.dataset.full === 'true';
  const results = panel.querySelector('.atlas-list');
  const summary = panel.querySelector('[data-atlas-summary]');
  const input = panel.querySelector('[data-atlas-search]');
  const sort = panel.querySelector('[data-atlas-order]');
  const next = panel.querySelector('[data-atlas-next]');
  const categories = [...panel.querySelectorAll('[data-atlas-category]')];
  let category = 'all';
  let limit = full ? 9 : 6;
  function render() {
    const term = input.value.trim().toLocaleLowerCase();
    const translated = venues.map(row=>{
      const [group, type, initials, name, url] = row;
      const display = Array.isArray(name) ? copy(...name) : name;
      return { group,type,initials,display,url };
    });
    const items=translated.filter(item=>
      (category==='all'||item.group===category) &&
      `${item.display} ${item.group} ${item.initials}`.toLocaleLowerCase().includes(term)
    );
    if(sort.value==='name') items.sort((a,b)=>a.display.localeCompare(b.display,document.documentElement.lang));
    results.innerHTML = items.slice(0,limit).map(({type,initials,display,url})=>`<a class="atlas-entry" href="${url}" target="_blank" rel="noopener noreferrer">
      <span class="asset-id">${initials}</span><span><b>${display}</b>
        <small>${type==='venue' ? copy('Sàn tham khảo','Venue reference') : copy('Công cụ tham khảo','Instrument reference')}</small>
        <small class="atlas-status">${copy('Chưa kết nối','Not connected')}</small>
      </span>${icon('external',15)}</a>`).join('') || `<p class="table-empty">${copy('Không tìm thấy mục phù hợp.','No matching entries.')}</p>`;
    summary.textContent=copy(`Hiện ${Math.min(limit,items.length)} / ${items.length} mục`, `Showing ${Math.min(limit,items.length)} of ${items.length}`);
    if(next) next.hidden=items.length<=limit;
  }
  for(const button of categories) button.addEventListener('click',()=>{
    category=button.dataset.atlasCategory;
    limit=full?9:6;
    for(const sibling of categories) sibling.setAttribute('aria-pressed',String(sibling===button));
    render();
  });
  input.addEventListener('input',()=>{limit=full?9:6;render();});
  sort.addEventListener('change',render);
  next?.addEventListener('click',()=>{limit+=9;render();});
  render();
}

