import { HomePage } from './pages/home.js';
import { MarketsPage } from './pages/markets.js';
import { WalletPage } from './pages/wallet.js';
import { ProductPage } from './pages/products.js';
import { Auth } from './auth.js';
import { copy, title, tradeLink } from './noir-ui.js';
import { syncAmbient } from './noir-audio.js';
import { atlasMarkup, mountAtlas } from './market-atlas.js';

function directory(container) {
  title('Danh bạ thị trường', 'Market directory');
  container.innerHTML = `<section class="page wrap">
    <header class="page-header"><h1>Market Atlas</h1><p>${copy('Danh bạ nguồn tham khảo theo nhóm thị trường.', 'A reference directory grouped by market.')}</p></header>
    ${atlasMarkup(true)}
  </section>`;
  mountAtlas(container.querySelector('[data-atlas]'));
}

function profile(container) {
  title('Hồ sơ', 'Profile');
  const user = Auth.user;
  container.innerHTML = `<section class="page wrap"><header class="page-header"><h1>${copy('Hồ sơ', 'Profile')}</h1></header>
    <div class="surface detail-card">${user
      ? `<h3 data-name></h3><p data-email></p><button id="profile-logout" class="button outline" type="button">${copy('Đăng xuất', 'Sign out')}</button>`
      : `<h3>${copy('Chưa có phiên đăng nhập', 'No active session')}</h3><p>${copy('Đăng nhập để xem thông tin hồ sơ từ dịch vụ tài khoản.', 'Sign in to view profile information from the account service.')}</p>
        <a class="button primary" href="login.html">${copy('Đăng nhập', 'Sign in')}</a>`}</div></section>`;
  if (user) {
    container.querySelector('[data-name]').textContent = user.full_name || user.name || user.email;
    container.querySelector('[data-email]').textContent = user.email;
    container.querySelector('#profile-logout').onclick = () => Auth.logout();
  }
}

function missing(container) {
  title('Không tìm thấy trang', 'Page not found');
  container.innerHTML = `<section class="page wrap"><header class="page-header"><h1>${copy('Không tìm thấy trang', 'Page not found')}</h1>
    <p>${copy('Đường dẫn này không có trong ApexCore.', 'This address is unavailable on ApexCore.')}</p></header>
    <a class="button primary" href="#/home">${copy('Về trang chủ', 'Back to home')}</a></section>`;
}

export function initRouter(container, onRoute) {
  const pages = new Map([
    ['home', new HomePage()], ['markets', new MarketsPage()], ['wallet', new WalletPage()],
    ['profile', { mount: profile }], ['atlas', { mount: directory }],
    ...['buy', 'futures', 'earn', 'square'].map(id => [id, new ProductPage(id)])
  ]);
  const positions = new Map();
  let view;
  let route;
  let path;
  history.scrollRestoration = 'manual';

  function render({ refresh = false } = {}) {
    if (path) positions.set(path, window.scrollY);
    const nextPath = location.hash || '#/home';
    const [nextRoute, pair] = nextPath.replace(/^#\/?/, '').split('/');
    if (nextRoute === 'trade' || (nextRoute === 'futures' && pair)) {
      location.replace(tradeLink(pair || 'BTC_USDT', nextRoute === 'futures' ? 'futures' : 'spot'));
      return;
    }
    const previousPath = path;
    const previousRoute = route;
    path = nextPath;
    route = nextRoute || 'home';
    if (refresh || previousRoute !== 'home' || route !== 'home') {
      view?.unmount?.();
      view = pages.get(route);
      if (view) view.mount(container);
      else missing(container);
    }

    syncAmbient(route === 'home');
    onRoute(route);
    if (!refresh && previousPath) container.focus({ preventScroll: true });
    const anchor = route === 'home' && pair && document.getElementById(pair);
    if (!refresh && pair === 'origin' && route === 'home') window.scrollTo(0, 0);
    else if (positions.has(path)) window.scrollTo(0, positions.get(path));
    else if (anchor && container.contains(anchor)) anchor.scrollIntoView();
    else window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', () => render());
  Auth.onUserChange(() => {
    if (route === 'profile') render({ refresh: true });
  });
  render();
  return { refresh: () => render({ refresh: true }) };
}

