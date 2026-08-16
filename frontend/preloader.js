(function () {
  const LOGO_URL =
    'https://www.theadmissionsolution.in/wp-content/uploads/2025/06/admission-solution-logo.png';
  const MIN_DISPLAY_MS = 500;
  const MAX_WAIT_MS = 10000;
  const startedAt = Date.now();

  function createPreloader() {
    if (document.getElementById('site-preloader')) return;

    const preloader = document.createElement('div');
    preloader.id = 'site-preloader';
    preloader.className = 'site-preloader';
    preloader.setAttribute('role', 'status');
    preloader.setAttribute('aria-live', 'polite');
    preloader.setAttribute('aria-label', 'Loading website');

    preloader.innerHTML = `
      <div class="site-preloader-inner">
        <img src="${LOGO_URL}" alt="The Admission Solution" class="site-preloader-logo" width="160" height="auto">
        <div class="site-preloader-spinner" aria-hidden="true"></div>
        <p class="site-preloader-text">Loading...</p>
      </div>
    `;

    document.documentElement.classList.add('preloader-active');
    document.body.insertBefore(preloader, document.body.firstChild);
  }

  function hidePreloader() {
    const preloader = document.getElementById('site-preloader');
    if (!preloader || preloader.classList.contains('site-preloader--hide')) return;

    preloader.classList.add('site-preloader--hide');
    document.documentElement.classList.remove('preloader-active');
    document.documentElement.classList.add('preloader-done');

    window.setTimeout(() => {
      preloader.remove();
    }, 500);
  }

  function scheduleHide() {
    const elapsed = Date.now() - startedAt;
    const delay = Math.max(0, MIN_DISPLAY_MS - elapsed);
    window.setTimeout(hidePreloader, delay);
  }

  function init() {
    createPreloader();

    if (document.readyState === 'complete') {
      scheduleHide();
    } else {
      window.addEventListener('load', scheduleHide, { once: true });
    }

    window.setTimeout(hidePreloader, MAX_WAIT_MS);
  }

  if (document.body) {
    init();
  } else {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  }
})();
