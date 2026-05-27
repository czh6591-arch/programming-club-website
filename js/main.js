/* ============================================
   MAIN — 初始化所有模块（带错误隔离）
   ============================================ */
document.addEventListener('DOMContentLoaded', function () {

  function safeInit(name, fn) {
    try { fn(); }
    catch (e) { console.error('[' + name + '] init failed:', e); }
  }

  safeInit('Theme',      ThemeModule.init);
  safeInit('Navigation', NavigationModule.init);
  safeInit('Projects',   ProjectsModule.init);
  safeInit('Members',    MembersModule.init);
  safeInit('Timeline',   TimelineModule.init);
  safeInit('Search',     SearchModule.init);

  safeInit('ScrollAnim', AnimationsModule.initScrollAnimations);
  safeInit('ProjectAnim', AnimationsModule.animateProjectCards);
  safeInit('Counter',    AnimationsModule.initCounterAnimation);
  safeInit('Particles',  AnimationsModule.initParticles);

  safeInit('ContactForm', function () {
    document.getElementById('contactForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = e.target.querySelector('button[type="submit"]');
      var originalHTML = btn.innerHTML;
      btn.innerHTML = '✓ 提交成功！';
      btn.style.background = 'linear-gradient(135deg, #10b981, #06b6d4)';
      setTimeout(function () {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
        e.target.reset();
      }, 2500);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      document.getElementById('projectModal').classList.remove('active');
    }
  });
});
