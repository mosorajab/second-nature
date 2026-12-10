(() => {
  const root = document.documentElement;
  const storageKey = 'sn-theme';
  let preference;
  try { preference = localStorage.getItem(storageKey); } catch {}
  let toggle;
  let themeColor;

  function applyTheme(theme) {
    const light = theme === 'light';
    root.dataset.theme = light ? 'light' : 'dark';
    if (themeColor) themeColor.content = light ? '#faf9f7' : '#000000';
    if (toggle) {
      const label = light ? 'Switch to dark mode' : 'Switch to light mode';
      toggle.setAttribute('aria-label', label);
      toggle.title = label;
    }
    document.dispatchEvent(new Event('sn-theme-change'));
  }

  applyTheme(preference);

  document.addEventListener('DOMContentLoaded', () => {
    toggle = document.querySelector('.theme-toggle');
    themeColor = document.querySelector('meta[name="theme-color"]');
    if (!toggle) return;
    applyTheme(root.dataset.theme);
    toggle.hidden = false;
    toggle.addEventListener('click', event => {
      const next = root.dataset.theme === 'light' ? 'dark' : 'light';
      applyTheme(next);
      if (event.detail > 0 && (event.pointerType === 'touch' || matchMedia('(hover: none)').matches)) {
        toggle.blur();
      }
      try { localStorage.setItem(storageKey, next); } catch {}
    });
    window.addEventListener('storage', event => {
      if (event.key === storageKey || event.key === null) applyTheme(event.newValue);
    });
  }, { once: true });
})();
