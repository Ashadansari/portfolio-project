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

document.querySelectorAll('.dicom-journey').forEach((figure) => {
  const tabs = Array.from(figure.querySelectorAll('[data-dicom-tab]'));
  const panel = figure.querySelector('.dicom-panel');
  const panelTitle = figure.querySelector('.dicom-window-title');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let switchTimer;

  const views = {
    configuration: {
      title: 'DICOM / Association',
      content: `<div class="dicom-panel-content">
        <p class="dicom-center-label">CYPHER CREEK MEDICAL CENTRE</p>
        <div class="dicom-association">
          <div class="dicom-node"><i class="fa-solid fa-display" aria-hidden="true"></i><strong>X-ray console</strong><span>Calling AE</span></div>
          <div class="dicom-connection" aria-label="DICOM association connection"><span class="dicom-connection-line"></span><i class="fa-solid fa-arrow-right" aria-hidden="true"></i><span class="dicom-connection-pulse" aria-hidden="true"></span></div>
          <div class="dicom-node"><i class="fa-solid fa-server" aria-hidden="true"></i><strong>PACS server</strong><span>Called AE</span></div>
        </div>
        <dl class="dicom-facts">
          <div><dt>Calling AE Title</dt><dd>[REDACTED]</dd></div>
          <div><dt>Called AE Title</dt><dd>[REDACTED]</dd></div>
          <div><dt>Service</dt><dd>DICOM · TCP 11112</dd></div>
        </dl>
        <p class="dicom-status dicom-status-success"><span aria-hidden="true">●</span> Association accepted</p>
        <p class="dicom-caption">The configuration screenshot recovered from PeakBook revealed the AE Titles required to establish the DICOM association.</p>
      </div>`
    },
    metadata: {
      title: 'DICOM / Metadata inspector',
      content: `<div class="dicom-panel-content">
        <dl class="dicom-file-facts">
          <div><dt>File</dt><dd>probe.dcm</dd></div>
          <div><dt>Object type</dt><dd>Secondary Capture</dd></div>
          <div><dt>Operation</dt><dd>C-STORE</dd></div>
        </dl>
        <div class="dicom-metadata-field">
          <code>(0008,0080)</code>
          <strong>InstitutionName</strong>
          <span>Security finding · Unsafe metadata processing</span>
        </div>
        <p class="dicom-explanation">The receiving application processed untrusted metadata as part of a shell command.</p>
        <p class="dicom-status dicom-status-warning"><span aria-hidden="true">●</span> Command injection vulnerability identified</p>
        <p class="dicom-caption">The investigation revealed a vulnerability in the receiving service’s handling of DICOM metadata.</p>
      </div>`
    },
    initial: {
      title: 'Investigation / Initial access',
      content: `<div class="dicom-panel-content">
        <ol class="dicom-timeline">
          <li><span class="dicom-check" aria-hidden="true">✓</span><div><strong>DICOM association established</strong><p>The target accepted the connection.</p></div></li>
          <li><span class="dicom-check" aria-hidden="true">✓</span><div><strong>C-STORE request accepted</strong><p>The receiving service confirmed successful object storage.</p></div></li>
          <li><span class="dicom-check" aria-hidden="true">✓</span><div><strong>Command execution confirmed</strong><p>The callback receiver confirmed execution under the DICOM service account.</p></div></li>
          <li><span class="dicom-check" aria-hidden="true">✓</span><div><strong>User flag captured</strong><p>The first challenge flag was successfully recovered.</p></div></li>
        </ol>
        <p class="dicom-caption">The callback provided evidence of command execution beyond the successful storage response.</p>
      </div>`
    },
    root: {
      title: 'Linux / Privilege escalation',
      content: `<div class="dicom-panel-content">
        <dl class="dicom-root-facts">
          <div><dt>Initial privilege</dt><dd>DICOM service user</dd></div>
          <div><dt>Scheduled task</dt><dd>Archive backup</dd></div>
          <div><dt>Execution interval</dt><dd>Every 5 minutes</dd></div>
          <div><dt>Security finding</dt><dd>Unsafe tar wildcard</dd></div>
          <div><dt>Final privilege</dt><dd class="dicom-root-value">root</dd></div>
        </dl>
        <div class="dicom-flag-grid">
          <div class="dicom-flag-card"><strong>User flag</strong><span class="dicom-flag-captured">✓ Captured</span><code>[REDACTED]</code></div>
          <div class="dicom-flag-card"><strong>root.txt</strong><span class="dicom-flag-captured">✓ Captured</span><code>[REDACTED]</code></div>
        </div>
        <div class="dicom-complete"><strong><span aria-hidden="true">✓</span> SQ3 completed</strong><span>Root access confirmed. Both challenge flags successfully recovered.</span></div>
        <p class="dicom-caption">The investigation concluded with successful privilege escalation from the DICOM service account to root. All flag values remain redacted.</p>
      </div>`
    }
  };

  const selectTab = (tab, moveFocus = false) => {
    const view = views[tab.dataset.dicomTab];
    if (!view) return;
    const selected = figure.dataset.activeTab === tab.dataset.dicomTab;

    tabs.forEach((button) => {
      const isSelected = button === tab;
      button.setAttribute('aria-selected', String(isSelected));
      button.tabIndex = isSelected ? 0 : -1;
    });
    if (moveFocus) tab.focus({ preventScroll: true });
    if (selected) return;

    figure.dataset.activeTab = tab.dataset.dicomTab;
    panel.classList.add('is-switching');
    window.clearTimeout(switchTimer);
    switchTimer = window.setTimeout(() => {
      panelTitle.textContent = view.title;
      panel.setAttribute('aria-labelledby', tab.id);
      panel.innerHTML = view.content;
      window.requestAnimationFrame(() => panel.classList.remove('is-switching'));
    }, reducedMotion ? 0 : 90);
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (event) => {
      let nextIndex;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = tabs.length - 1;
      else return;
      event.preventDefault();
      selectTab(tabs[nextIndex], true);
    });
  });
});
