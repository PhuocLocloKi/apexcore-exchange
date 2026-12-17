export function applyPreferences() {
  const root = document.documentElement;
  root.lang = localStorage.getItem('apex_language') === 'en' ? 'en' : 'vi';
  root.dataset.theme = localStorage.getItem('apex_theme') === 'light' ? 'light' : 'dark';
  root.dataset.motion = localStorage.getItem('apex_motion') === 'off' ? 'off' : 'system';
}

