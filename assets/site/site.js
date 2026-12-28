// Light and dark switch. Without this file the page follows the system setting.
(() => {
  const root = document.documentElement;
  const button = document.querySelector('.theme');
  const system = matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => (root.dataset.theme || (system.matches ? 'dark' : 'light')) === 'dark';
  const label = () => {
    const next = isDark() ? 'Switch to light mode' : 'Switch to dark mode';
    button.setAttribute('aria-label', next);
    button.title = next;
  };
  button.hidden = false;
  label();
  button.addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    try { localStorage.setItem('site-theme', root.dataset.theme); } catch { /* private mode */ }
    label();
  });
  system.addEventListener('change', label);
})();
