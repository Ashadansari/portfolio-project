const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');

function setTheme(theme) {
  document.body.dataset.theme = theme;
  const switchTo = theme === 'dark' ? 'light' : 'dark';
  themeToggle.setAttribute('aria-label', `Switch to ${switchTo} theme`);
  themeToggle.setAttribute('title', `Switch to ${switchTo} theme`);
  themeIcon.className = `fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`;
}

const savedTheme = document.documentElement.dataset.theme;
if (savedTheme === 'light' || savedTheme === 'dark') setTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const nextTheme = document.body.dataset.theme === 'light' ? 'dark' : 'light';
  setTheme(nextTheme);
  try { localStorage.setItem('portfolio-theme', nextTheme); } catch (error) { /* Theme remains active for this page. */ }
});
