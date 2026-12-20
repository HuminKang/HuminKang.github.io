(() => {
  const root = document.documentElement;
  const languageButtons = document.querySelectorAll('[data-language]');
  const themeButton = document.querySelector('[data-theme-toggle]');

  function readPreference(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function savePreference(key, value) {
    try { localStorage.setItem(key, value); } catch { /* Private browsing may block storage. */ }
  }

  function setLanguage(language) {
    const selected = language === 'en' ? 'en' : 'ko';
    root.lang = selected;
    languageButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === selected)));
    document.querySelectorAll('[data-ko][data-en]').forEach(element => {
      element.textContent = element.dataset[selected];
    });
    document.querySelector('.brand').setAttribute('aria-label', selected === 'ko' ? 'Humin Kang 홈' : 'Humin Kang home');
    document.querySelector('.languages').setAttribute('aria-label', selected === 'ko' ? '언어 선택' : 'Select language');
    savePreference('humin-language', selected);
    setTheme(root.dataset.theme === 'light' ? 'light' : 'dark');
  }

  function setTheme(theme) {
    const selected = theme === 'light' ? 'light' : 'dark';
    root.dataset.theme = selected;
    themeButton.setAttribute('aria-pressed', String(selected === 'light'));
    themeButton.setAttribute('aria-label', root.lang === 'ko'
      ? (selected === 'light' ? '어두운 배경으로 전환' : '밝은 배경으로 전환')
      : (selected === 'light' ? 'Switch to dark background' : 'Switch to light background'));
    savePreference('humin-theme', selected);
  }

  languageButtons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language)));
  themeButton.addEventListener('click', () => setTheme(root.dataset.theme === 'light' ? 'dark' : 'light'));
  setTheme(readPreference('humin-theme'));
  setLanguage(readPreference('humin-language'));
})();
