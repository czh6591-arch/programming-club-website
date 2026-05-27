import { initTheme } from './theme.js';
import { initNavigation } from './navigation.js';
import { initScrollAnimations, initCountUp } from './scroll.js';
import { initProjects } from './projects.js';
import { initMembers } from './members.js';
import { initTimeline } from './timeline.js';
import { initSearch } from './search.js';
import { initParticles } from './particles.js';

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initScrollAnimations();
  initCountUp();
  initProjects();
  initMembers();
  initTimeline();
  initSearch();
  initParticles();

  // 联系表单
  document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    btn.textContent = '已发送!';
    btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
    setTimeout(() => {
      btn.textContent = '发送消息';
      btn.style.background = '';
      e.target.reset();
    }, 2000);
  });
});
