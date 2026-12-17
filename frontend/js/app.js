import { Auth } from './auth.js';
import { brand, copy, icon, tradeLink } from './noir-ui.js';
import { initRouter } from './router.js';
import { applyPreferences } from './noir-preferences.js';
import { playSound, setVolume, soundEnabled, toggleSound, volume } from './noir-audio.js';

applyPreferences();
const header = document.getElementById('site-header');
const footer = document.getElementById('site-footer');
const view = document.getElementById('app-router-view');
const offlineNote = document.getElementById('offline-note');
let activeRoute;
let router;
let closeOutsideMenu = () => {};
let moveNavLight = () => {};

const routes = () => [
  ['home', copy('Trang chủ', 'Home')], ['markets', copy('Thị trường', 'Markets')],
  ['wallet', copy('Danh mục', 'Portfolio')]
];

const products = () => [
  ['buy', copy('Mua Crypto', 'Buy crypto'), copy('Tài sản và khả năng mua', 'Assets and availability')],
  ['futures', copy('Phái sinh', 'Futures'), copy('Mô phỏng phái sinh', 'Futures in simulation')],
  ['earn', 'Earn', copy('Trạng thái sản phẩm lợi suất', 'Yield products and availability')],
  ['square', 'Square', copy('Hướng dẫn sử dụng', 'Workspace guide')]
];

function updateOffline() {
  offlineNote.hidden = navigator.onLine;
  offlineNote.textContent = copy('Đang ngoại tuyến. Các dịch vụ tài khoản cần kết nối mạng.', 'You are offline. Account services need a network connection.');
}

function updateActive(route) {
  activeRoute = route;
  for (const link of header.querySelectorAll('[data-route]')) {
    if (link.dataset.route === (route === 'atlas' ? 'markets' : route)) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  moveNavLight();
}

function shell() {
  updateOffline();
  const navLinks = routes().map(([id, label]) => `<a href="#/${id}" data-route="${id}">${label}</a>`).join('');
  const productLinks = products().map(([id, label, description]) => `<a href="#/${id}" data-route="${id}"><b>${label}</b><small>${description}</small></a>`).join('');
  const sign = Auth.isLoggedIn()
    ? `<a class="button outline" href="#/profile">${copy('Hồ sơ', 'Profile')}</a>`
    : `<a class="button signin-link" href="login.html">${copy('Đăng nhập', 'Sign in')}</a><a class="button primary signup-link" href="register.html">${copy('Đăng ký', 'Register')} ${icon('arrow',15)}</a>`;
  header.innerHTML = `
    <div class="wrap header-row">
      ${brand()}
      <nav class="site-nav" aria-label="${copy('Điều hướng chính', 'Primary navigation')}">
        <span class="nav-light" aria-hidden="true"></span>${navLinks}<a href="${tradeLink()}">Terminal ${icon('external', 13)}</a>
        <div class="menu-anchor"><button class="button" type="button" id="product-trigger" aria-expanded="false" aria-controls="product-menu">${copy('Sản phẩm', 'Products')} ${icon('chevron', 14)}</button>
          <div class="popover" id="product-menu" hidden>${productLinks}</div></div>
      </nav>
      <div class="header-actions">
        <button type="button" class="icon-button search-button" data-market-search aria-label="${copy('Tìm tài sản', 'Search assets')}">${icon('search')}</button>
        <button type="button" class="icon-button settings-button" data-open-settings aria-label="${copy('Cài đặt', 'Settings')}">${icon('settings')}</button>
        ${sign}
        <button type="button" class="icon-button mobile-nav-button" id="open-drawer" aria-label="${copy('Mở menu', 'Open menu')}">${icon('menu')}</button>
      </div>
    </div>
    <dialog class="drawer" id="mobile-drawer" aria-labelledby="drawer-title">
      <header><h2 id="drawer-title">ApexCore</h2><button class="icon-button" type="button" data-close aria-label="${copy('Đóng', 'Close')}">${icon('close')}</button></header>
      <nav>${navLinks}<a href="${tradeLink()}">Trading Terminal</a>${productLinks}
        ${Auth.isLoggedIn() ? `<a href="#/profile">${copy('Hồ sơ', 'Profile')}</a>` :
          `<a href="login.html">${copy('Đăng nhập', 'Sign in')}</a><a href="register.html">${copy('Đăng ký', 'Register')}</a>`}
      </nav>
      <button class="button outline" type="button" data-open-settings>${icon('settings')} ${copy('Cài đặt', 'Settings')}</button>
    </dialog>
    <dialog id="preferences" aria-labelledby="preferences-title">
      <header><h2 id="preferences-title">${copy('Cài đặt', 'Settings')}</h2><button class="icon-button" type="button" data-close aria-label="${copy('Đóng', 'Close')}">${icon('close')}</button></header>
      <div class="fields">
        <label>${copy('Giao diện', 'Appearance')}<select class="field" data-setting="theme"><option value="dark">Noir Quantum</option><option value="light">${copy('Sáng', 'Light')}</option></select></label>
        <label>${copy('Ngôn ngữ', 'Language')}<select class="field" data-setting="language"><option value="vi">Tiếng Việt</option><option value="en">English</option></select></label>
        <label>${copy('Hiệu ứng', 'Motion')}<select class="field" data-setting="motion"><option value="system">${copy('Theo hệ thống', 'System default')}</option><option value="off">${copy('Tắt hiệu ứng', 'Turn off motion')}</option></select></label>
        <button class="button outline" type="button" id="sound-toggle" aria-pressed="${String(soundEnabled())}">${icon('audio')} <span>${soundEnabled() ? copy('Tắt âm thanh', 'Mute audio') : copy('Bật âm thanh', 'Enable audio')}</span></button>
        <label>${copy('Âm lượng', 'Volume')}<input type="range" min="0" max="1" step=".01" value="${volume()}" id="sound-volume"></label>
      </div>
    </dialog>`;
  footer.innerHTML = `<div class="wrap footer-row">${brand()}<span>${copy('Nền tảng khám phá và giao dịch mô phỏng.', 'A platform for market exploration and simulated trading.')}</span>
    <nav aria-label="${copy('Liên kết cuối trang', 'Footer links')}"><a href="#/markets">${copy('Thị trường', 'Markets')}</a><a href="#/square">${copy('Hướng dẫn', 'Guide')}</a>
      <button class="button" type="button" data-open-settings>${copy('Cài đặt', 'Settings')}</button></nav></div>`;
  updateActive(activeRoute);

  const nav = header.querySelector('.site-nav');
  const light = nav.querySelector('.nav-light');
  moveNavLight = (element = nav.querySelector(':scope > [aria-current="page"]')) => {
    if (!element && nav.querySelector('.popover [aria-current="page"]')) element = nav.querySelector('#product-trigger');
    const base = nav.getBoundingClientRect();
    const target = element?.getBoundingClientRect();
    light.style.opacity = target?.width ? '1' : '0';
    if (target?.width) light.style.transform = `translateX(${target.left-base.left}px) scaleX(${target.width})`;
  };
  nav.addEventListener('pointerover',event=>{
    const element=event.target.closest('.site-nav > a, #product-trigger');
    if(event.pointerType==='mouse'&&element) moveNavLight(element);
  });
  nav.addEventListener('pointerleave',()=>moveNavLight());
  nav.addEventListener('focusin',event=>{
    const element=event.target.closest('.site-nav > a, #product-trigger');
    if(element) moveNavLight(element);
  });
  nav.addEventListener('focusout',event=>{
    if(!nav.contains(event.relatedTarget)) moveNavLight();
  });
  moveNavLight();

  const drawer = header.querySelector('#mobile-drawer');
  const prefs = header.querySelector('#preferences');
  const trigger = header.querySelector('#product-trigger');
  const menu = header.querySelector('#product-menu');
  const anchor = trigger.parentElement;
  let restoreFocus;
  const showMenu = open => {
    menu.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
  };
  closeOutsideMenu = target => {
    if (!anchor.contains(target)) showMenu(false);
  };
  trigger.onclick = () => {
    const next = menu.hidden;
    showMenu(next);
    if (next) playSound('menu');
  };
  anchor.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      showMenu(false);
      trigger.focus();
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      showMenu(true);
      const links=[...menu.querySelectorAll('a')];
      const index=links.indexOf(document.activeElement);
      const next=index<0 ? (event.key==='ArrowDown'?0:links.length-1) :
        (index+(event.key==='ArrowDown'?1:links.length-1))%links.length;
      links[next]?.focus();
    }
  });
  anchor.addEventListener('focusout', event => {
    if (!anchor.contains(event.relatedTarget)) showMenu(false);
  });
  header.onclick = event => {
    if (!anchor.contains(event.target) || event.target.closest('.popover a')) showMenu(false);
  };
  header.querySelector('#open-drawer').onclick = () => drawer.showModal();
  drawer.querySelectorAll('a').forEach(link => link.onclick = () => drawer.close());
  header.querySelectorAll('dialog').forEach(dialog => {
    dialog.querySelector('[data-close]').onclick = () => dialog.close();
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
  });
  prefs.addEventListener('close', () => restoreFocus?.focus());
  document.querySelectorAll('[data-open-settings]').forEach(button => button.onclick = () => {
    restoreFocus = drawer.open ? header.querySelector('#open-drawer') : button;
    if (drawer.open) drawer.close();
    prefs.showModal();
    playSound('menu');
  });
  for (const select of prefs.querySelectorAll('[data-setting]')) {
    const key = select.dataset.setting;
    select.value = ({ theme: document.documentElement.dataset.theme, language: document.documentElement.lang,
      motion: document.documentElement.dataset.motion })[key];
    select.onchange = () => {
      localStorage.setItem(`apex_${key}`, select.value);
      applyPreferences();
      if (key === 'language') {
        prefs.close();
        shell();
        router.refresh();
        const desktopSettings = header.querySelector('.settings-button');
        const invoker = desktopSettings.getClientRects().length ? desktopSettings : footer.querySelector('[data-open-settings]');
        invoker.focus();
        invoker.click();
        header.querySelector('[data-setting="language"]').focus();
      } else if (key === 'motion') {
        router.refresh();
      }
    };
  }
  header.querySelector('#sound-toggle').onclick = async event => {
    const button = event.currentTarget;
    if (button.disabled) return;
    button.disabled = true;
    await toggleSound();
    button.disabled = false;
    const enabled = soundEnabled();
    button.setAttribute('aria-pressed', String(enabled));
    button.querySelector('span').textContent = enabled ? copy('Tắt âm thanh', 'Mute audio') : copy('Bật âm thanh', 'Enable audio');
  };
  header.querySelector('#sound-volume').oninput = event => setVolume(Number(event.target.value));
  header.querySelector('[data-market-search]').onclick = () => {
    if (activeRoute === 'markets') view.querySelector('input').focus();
    else {
      window.addEventListener('hashchange', () => view.querySelector('input')?.focus(), { once: true });
      location.hash = '#/markets';
    }
  };
}

shell();
router = initRouter(view, updateActive);
Auth.onUserChange(shell);
Auth.checkSession();
window.addEventListener('online', updateOffline);
window.addEventListener('offline', updateOffline);
window.addEventListener('resize',()=>moveNavLight(),{passive:true});
document.addEventListener('pointerdown', event => closeOutsideMenu(event.target));
let lastHover = 0;
document.addEventListener('pointerover', event => {
  const control = event.target.closest('a.button, .icon-button, .platform-card');
  if (event.pointerType !== 'mouse' || !control || control.contains(event.relatedTarget) || performance.now() - lastHover < 160) return;
  playSound('hover');
  lastHover = performance.now();
});
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  view.focus();
});
let buttonFrame=0;
header.addEventListener('pointermove',event=>{
  const button=event.target.closest('.signin-link,.signup-link');
  if(!button||event.pointerType!=='mouse') return;
  cancelAnimationFrame(buttonFrame);
  buttonFrame=requestAnimationFrame(()=>{
    const bounds=button.getBoundingClientRect();
    button.style.setProperty('--button-x',`${event.clientX-bounds.left}px`);
    button.style.setProperty('--button-y',`${event.clientY-bounds.top}px`);
  });
},{passive:true});

