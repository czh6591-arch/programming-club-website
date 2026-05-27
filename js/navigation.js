/* ============================================
   NAVIGATION MODULE — 导航栏滚动高亮 + 移动端菜单
   ============================================ */
var NavigationModule = (function () {
  function init() {
    var navbar = document.getElementById('navbar');
    var navLinks = document.querySelectorAll('.nav-link');
    var sections = document.querySelectorAll('section[id]');
    var menuBtn = document.getElementById('menuBtn');
    var navLinksContainer = document.getElementById('navLinks');

    function highlightCurrent() {
      var current = '';
      sections.forEach(function (section) {
        var top = section.offsetTop - 120;
        if (window.scrollY >= top) {
          current = section.getAttribute('id');
        }
      });
      navLinks.forEach(function (link) {
        link.classList.toggle('active', link.getAttribute('data-section') === current);
      });
    }

    window.addEventListener('scroll', function () {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
      highlightCurrent();
    });

    menuBtn.addEventListener('click', function () {
      menuBtn.classList.toggle('active');
      navLinksContainer.classList.toggle('mobile-open');
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        menuBtn.classList.remove('active');
        navLinksContainer.classList.remove('mobile-open');
      });
    });

    highlightCurrent();
  }
  return { init: init };
})();
