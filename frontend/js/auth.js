import { API } from './api.js';

class AuthManager extends EventTarget {
  user = null;

  async checkSession() {
    const token = localStorage.getItem('apex_token');
    if (!token) return;
    // Discard sessions from previous browser-only demo flows.
    if (/^(founder_|simulated_|token_|apple_token_|google_)/.test(token)) {
      this.logout();
      return;
    }
    try {
      const response = await API.getMe();
      if (localStorage.getItem('apex_token') !== token) return;
      const user = response?.user || response;
      if (typeof user?.email !== 'string') return;
      this.user = user;
      this.dispatchEvent(new Event('change'));
    } catch (error) {
      if (error.status === 401 && localStorage.getItem('apex_token') === token) this.logout();
    }
  }

  async loginWithEmail(email, password) {
    const response = await API.login(email, password);
    return this.accept(response);
  }

  async registerWithEmail(fullName, email, password) {
    const response = await API.register(fullName, email, password);
    return this.accept(response);
  }

  accept(response) {
    if (typeof response?.token !== 'string' || !response.token || typeof response.user?.email !== 'string') {
      throw new Error('INVALID_SESSION');
    }
    localStorage.removeItem('apex_user');
    localStorage.setItem('apex_token', response.token);
    this.user = response.user;
    this.dispatchEvent(new Event('change'));
    return this.user;
  }

  logout() {
    this.user = null;
    localStorage.removeItem('apex_token');
    localStorage.removeItem('apex_user');
    this.dispatchEvent(new Event('change'));
  }

  onUserChange(callback) {
    const listener = () => callback(this.user);
    this.addEventListener('change', listener);
    return () => this.removeEventListener('change', listener);
  }

  isLoggedIn() { return this.user !== null; }
}

export const Auth = new AuthManager();

