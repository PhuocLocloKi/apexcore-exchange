import { Auth } from './auth.js';
import { brand, copy, icon, title } from './noir-ui.js';
import { applyPreferences } from './noir-preferences.js';

applyPreferences();
const registering = document.body.dataset.auth === 'register';
const heading = registering ? copy('Tạo tài khoản', 'Create an account') : copy('Đăng nhập', 'Sign in');
title(heading, heading);
const container = document.querySelector('main');
container.innerHTML = `
  <section class="auth-main">
    ${brand('index.html#/home')}
    <div>
      <h1>${heading}</h1>
      <p class="muted">${registering ? copy('Tạo tài khoản ApexCore bằng email.', 'Create your ApexCore account with email.') : copy('Truy cập hồ sơ ApexCore bằng email.', 'Access your ApexCore profile with email.')}</p>
      <form>
        ${registering ? `<label>${copy('Họ và tên', 'Full name')}<input class="field" type="text" name="name" required maxlength="100" autocomplete="name"></label>` : ''}
        <label>Email<input class="field" type="email" name="email" required autocomplete="email" maxlength="254"></label>
        <label for="account-password">${copy('Mật khẩu', 'Password')}</label>
        <div class="password-field">
          <input class="field" id="account-password" type="password" name="password" required ${registering ? 'minlength="8"' : ''} autocomplete="${registering ? 'new-password' : 'current-password'}">
          <button class="button outline" type="button" id="reveal-password" aria-label="${copy('Hiện mật khẩu', 'Show password')}" aria-pressed="false">${icon('eye', 18)}</button>
        </div>
        <button class="button primary" type="submit">${heading} ${icon('arrow', 18)}</button>
        <p class="form-status" role="status"></p>
      </form>
      <a class="text-link" href="${registering ? 'login.html' : 'register.html'}">${registering ? copy('Đã có tài khoản? Đăng nhập', 'Already registered? Sign in') : copy('Tạo tài khoản', 'Create an account')}</a>
    </div>
    <div class="auth-return"><a class="text-link" href="index.html#/markets">${copy('Khám phá thị trường', 'Explore markets')} ${icon('arrow', 16)}</a></div>
  </section>
  <aside class="auth-art" aria-hidden="true"></aside>`;

const form = container.querySelector('form');
const password = form.elements.password;
const status = form.querySelector('[role="status"]');
const reveal = form.querySelector('#reveal-password');
reveal.addEventListener('click', () => {
  const shown = password.type === 'password';
  password.type = shown ? 'text' : 'password';
  reveal.setAttribute('aria-pressed', String(shown));
  reveal.setAttribute('aria-label', shown ? copy('Ẩn mật khẩu', 'Hide password') : copy('Hiện mật khẩu', 'Show password'));
});
form.addEventListener('submit', async event => {
  event.preventDefault();
  const submit = form.querySelector('[type="submit"]');
  if (submit.disabled) return;
  submit.disabled = true;
  form.setAttribute('aria-busy', 'true');
  status.textContent = copy('Đang gửi yêu cầu…', 'Submitting…');
  const email = form.elements.email.value.trim();
  try {
    if (registering) await Auth.registerWithEmail(form.elements.name.value.trim(), email, password.value);
    else await Auth.loginWithEmail(email, password.value);
    location.assign('index.html#/profile');
  } catch (error) {
    status.textContent = error.status === 401
      ? copy('Email hoặc mật khẩu chưa đúng.', 'The email or password was rejected.')
      : error.status === 400
        ? copy('Thông tin chưa được dịch vụ chấp nhận.', 'The service did not accept these details.')
        : copy('Dịch vụ tài khoản hiện chưa khả dụng. Vui lòng thử lại sau.', 'The account service is unavailable. Please try again later.');
  } finally {
    submit.disabled = false;
    form.removeAttribute('aria-busy');
  }
});

