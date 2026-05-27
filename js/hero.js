/**
 * Hero 模块 - 首屏动效与数字计数器
 */

export function initHero() {
  // 数字计数动画
  const statNumbers = document.querySelectorAll('.stat-number');
  if (statNumbers.length === 0) return;

  const animateCount = (el) => {
    const target = parseInt(el.dataset.target);
    if (isNaN(target)) return;
    const duration = 2000;
    const start = performance.now();
    const suffix = el.dataset.suffix || '';

    const update = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };

    requestAnimationFrame(update);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach(el => observer.observe(el));

  // 鼠标视差效果
  const hero = document.querySelector('.hero');
  const orbs = document.querySelectorAll('.gradient-orb');

  hero?.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    orbs.forEach((orb, i) => {
      const factor = (i + 1) * 15;
      orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  });
}
