/* ============================================
   THEME MODULE — 深色/浅色主题切换
   ============================================ */
var ThemeModule = (function () {
  function init() {
    var toggle = document.getElementById('themeToggle');
    var saved = localStorage.getItem('codex-theme');
    if (saved) {
      document.documentElement.setAttribute('data-theme', saved);
    }
    toggle.addEventListener('click', function () {
      document.body.classList.add('theme-transitioning');
      var current = document.documentElement.getAttribute('data-theme');
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('codex-theme', next);
      setTimeout(function () {
        document.body.classList.remove('theme-transitioning');
      }, 500);
    });
  }
  return { init: init };
})();
