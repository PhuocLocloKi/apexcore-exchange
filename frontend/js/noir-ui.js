import logo from '../assets/brand/apexcore.svg';

export const copy = (vi, en) => document.documentElement.lang === 'en' ? en : vi;

const paths = {
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  external: '<path d="M6 18 18 6M8 6h10v10"/>',
  markets: '<path d="M4 20V4m0 16h16M8 15l4-5 3 2 5-7"/>',
  trade: '<path d="M6 3v4m0 7v7m6-18v8m0 6v4m6-18v2m0 8v8"/><rect x="4" y="7" width="4" height="7" rx="1"/><rect x="10" y="11" width="4" height="6" rx="1"/><rect x="16" y="5" width="4" height="8" rx="1"/>',
  wallet: '<path d="M19 8V5H6a2 2 0 0 0 0 4h13a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7m17 5h-5v4h5"/>',
  search: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/>',
  settings: '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="var(--surface)"/><circle cx="16" cy="12" r="2" fill="var(--surface)"/><circle cx="10" cy="18" r="2" fill="var(--surface)"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  fold: '<path d="m12 3 9 5v8l-9 5-9-5V8l9-5Zm0 0v18M3 8l18 8M21 8 3 16"/>',
  eye: '<path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',
  audio: '<path d="M4 9h4l4-4v14l-4-4H4V9Zm11 0a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10"/>'
};

export function icon(name, size = 20) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
}

export function brand(href = '#/home') {
  return `<a class="brand" href="${href}" aria-label="ApexCore"><img src="${logo}" width="30" height="30" alt=""><span>APEXCORE</span></a>`;
}

export function title(vi, en) {
  document.title = `${copy(vi, en)} · ApexCore`;
}

export const supportedPairs = new Set(['BTC_USDT', 'ETH_USDT', 'SOL_USDT', 'BNB_USDT']);
export const tradeLink = (id = 'BTC_USDT', mode = 'spot') => `trade.html?symbol=${encodeURIComponent(id)}&mode=${encodeURIComponent(mode)}`;

export function money(item, price = item.price) {
  const digits = { minimumFractionDigits: item.precision, maximumFractionDigits: item.precision };
  const locale = copy('vi-VN', 'en-US');
  return item.quote === 'USDT'
    ? `${new Intl.NumberFormat(locale, digits).format(price)} USDT`
    : new Intl.NumberFormat(locale, { ...digits, style: 'currency', currency: item.quote }).format(price);
}

export function sparkline(item) {
  const previous = item.price - item.changeAmount;
  const start = previous < item.low24h ? item.low24h : previous;
  const values = [start, (start + item.low24h) / 2, item.low24h,
    (item.low24h + item.high24h) / 2, item.high24h,
    (item.price + item.high24h) / 2, item.price];
  const range = Math.max(...values) - Math.min(...values) || 1;
  const points = values.map((value, index) => `${index * 14 + 2},${(28 - 24 * (value - Math.min(...values)) / range).toFixed(1)}`).join(' ');
  return `<svg class="sparkline" viewBox="0 0 88 32" aria-hidden="true"><polyline points="${points}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

export const changeText = item => `${item.change24h > 0 ? '+' : ''}${new Intl.NumberFormat(copy('vi-VN', 'en-US'), { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(item.change24h)}%`;
export const direction = item => item.change24h < 0 ? 'down' : 'up';
export const demo = () => `<span class="data-status">${copy('Dữ liệu mô phỏng', 'Demo data')}</span>`;

