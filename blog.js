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

document.querySelectorAll('.vault-demo').forEach((figure) => {
  const stateButtons = Array.from(figure.querySelectorAll('[data-vault-state]'));
  const responseValue = figure.querySelector('.vault-response-value');
  const browserResult = figure.querySelector('.vault-result-value');
  const caption = figure.querySelector('.vault-caption');
  const states = {
    'without-session': {
      response: '302 Found',
      result: 'Redirected to /',
      caption: 'The player is sent back to the homepage.'
    },
    'winning-session': {
      response: '200 OK',
      result: 'Vault page opened',
      caption: 'The server recognizes the winning session and opens the vault.'
    }
  };

  stateButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const state = button.dataset.vaultState;
      const values = states[state];
      if (!values) return;

      figure.dataset.state = state;
      stateButtons.forEach((stateButton) => {
        stateButton.setAttribute('aria-pressed', String(stateButton === button));
      });
      responseValue.textContent = values.response;
      browserResult.textContent = values.result;
      caption.textContent = values.caption;
    });
  });
});

document.querySelectorAll('.yeti-demo').forEach((figure) => {
  const viewButtons = Array.from(figure.querySelectorAll('[data-yeti-view]'));
  const viewPanels = Array.from(figure.querySelectorAll('[data-yeti-panel]'));

  viewButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedView = button.dataset.yetiView;
      const selectedPanel = viewPanels.find((panel) => panel.dataset.yetiPanel === selectedView);
      if (!selectedPanel) return;

      figure.dataset.activeView = selectedView;
      viewButtons.forEach((viewButton) => {
        viewButton.setAttribute('aria-pressed', String(viewButton === button));
      });
      viewPanels.forEach((panel) => {
        panel.hidden = panel !== selectedPanel;
      });
      button.focus({ preventScroll: true });
    });
  });
});
