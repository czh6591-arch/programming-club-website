/**
 * 主入口模块 - 初始化所有子模块
 */

import { initNavigation } from './nav.js';
import { initTheme } from './theme.js';
import { setSearchData, initSearch } from './search.js';
import { initHero } from './hero.js';
import { initProjects } from './projects.js';
import { initMembers } from './members.js';
import { initTimeline } from './timeline.js';

// DOM 加载完成后初始化
document.addEventListener('DOMContentLoaded', async () => {
  // 基础模块（同步）
  initNavigation();
  initTheme();
  initHero();
  initScrollReveal();

  // 数据驱动模块（异步加载 JSON）
  const [projects, members] = await Promise.all([
    initProjects(),
    initMembers()
  ]);

  // 搜索模块需要数据
  setSearchData(projects || [], members || []);
  initSearch();

  // 时间轴
  await initTimeline();

  // 联系表单
  initContactForm();
});

/**
 * 滚动揭示动画 - 为 .reveal / .reveal-left / .reveal-right 类添加 IntersectionObserver
 */
function initScrollReveal() {
  const revealSelectors = ['.reveal', '.reveal-left', '.reveal-right', '.reveal-scale'];

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -30px 0px' }
  );

  revealSelectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      observer.observe(el);
    });
  });
}

/**
 * 联系表单简单处理
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    if (btn) {
      btn.textContent = '✓ 已发送！';
      btn.style.background = 'linear-gradient(135deg, #22c55e, #06b6d4)';
      setTimeout(() => {
        btn.textContent = '发送消息';
        btn.style.background = '';
        form.reset();
      }, 2500);
    }
  });
}
