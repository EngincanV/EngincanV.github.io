// Light and dark switch, and closing the phone menu. The pages work without this file.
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

  // Phone menu: close it after a choice, on Escape and on a tap outside.
  const menu = document.querySelector('.menu');
  menu.addEventListener('click', e => { if (e.target.closest('a')) menu.open = false; });
  document.addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    menu.querySelector('summary').focus();
  });
})();
