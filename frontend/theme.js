(function () {
  const STORAGE_KEY = 'theme';
  const saved = localStorage.getItem(STORAGE_KEY) || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  if (saved === 'dark') {
    document.documentElement.classList.add('theme-dark');
  }
})();

function getTheme() {
  return localStorage.getItem('theme') || 'light';
}

function updateThemeToggleIcons(theme) {
  document.querySelectorAll('#darkModeToggle i, #darkModeBtn i, #mobileDarkBtn i').forEach((icon) => {
    icon.classList.remove('fa-moon', 'fa-sun');
    icon.classList.add(theme === 'dark' ? 'fa-sun' : 'fa-moon');
  });
}

function applyTheme(theme) {
  const nextTheme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', nextTheme);
  document.documentElement.classList.toggle('theme-dark', nextTheme === 'dark');
  document.body.classList.toggle('dark-mode', nextTheme === 'dark');
  document.body.classList.toggle('dark', nextTheme === 'dark');
  document.body.classList.toggle('dark-mode-bg', nextTheme === 'dark');
  localStorage.setItem('theme', nextTheme);
  updateThemeToggleIcons(nextTheme);
}

function toggleDarkMode() {
  applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
}

function initTheme() {
  applyTheme(getTheme());
  document.getElementById('darkModeToggle')?.addEventListener('click', toggleDarkMode);
  document.getElementById('darkModeBtn')?.addEventListener('click', toggleDarkMode);
  document.getElementById('mobileDarkBtn')?.addEventListener('click', toggleDarkMode);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTheme);
} else {
  initTheme();
}
