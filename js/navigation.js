export function initNavigation() {
  const navbar = document.getElementById('navbar');
  const links = document.querySelectorAll('.nav-link');
  const hamburger = document.getElementById('hamburger');
  const navLinksEl = document.getElementById('navLinks');
  const sections = document.querySelectorAll('section[id]');

  // 滚动时导航栏阴影
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  // 汉堡菜单
  hamburger.addEventListener('click', () => {
    navLinksEl.classList.toggle('open');
  });

  // 点击链接关闭菜单
  links.forEach(link => {
    link.addEventListener('click', () => {
      navLinksEl.classList.remove('open');
    });
  });

  // IntersectionObserver 高亮当前 section
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(l => {
          l.classList.toggle('active', l.getAttribute('data-section') === id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -40% 0px' });

  sections.forEach(s => observer.observe(s));
}
