/**
 * 时间轴模块 - 滚动动画 + 展开折叠
 */

import { loadJSON, formatDate } from './utils.js';

export async function initTimeline() {
  const timelineItems = await loadJSON('./data/timeline.json');
  const container = document.getElementById('timeline-items');
  if (!container) return;

  renderTimeline(timelineItems, container);
  initScrollAnimation();
  initToggle();
}

function renderTimeline(items, container) {
  const visibleCount = 4;

  container.innerHTML = items.map((item, index) => {
    const isHidden = index >= visibleCount;
    return `
      <div class="timeline-item ${isHidden ? 'hidden-item' : ''}" data-index="${index}">
        <div class="timeline-dot"></div>
        <div class="timeline-date">${formatDate(item.date)}</div>
        <div class="timeline-card">
          <span class="timeline-type-badge ${item.type}">${getTypeLabel(item.type)}</span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </div>
      </div>
    `;
  }).join('');
}

function getTypeLabel(type) {
  const labels = {
    competition: '竞赛',
    lecture: '讲座',
    workshop: '工作坊',
    activity: '活动'
  };
  return labels[type] || type;
}

function initScrollAnimation() {
  const items = document.querySelectorAll('.timeline-item:not(.hidden-item)');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
  );

  items.forEach(item => observer.observe(item));

  // 时间轴线进度
  const timeline = document.querySelector('.timeline-container');
  const progressBar = document.querySelector('.timeline-line-progress');

  if (timeline && progressBar) {
    window.addEventListener('scroll', () => {
      const rect = timeline.getBoundingClientRect();
      const timelineTop = rect.top;
      const timelineHeight = rect.height;
      const windowHeight = window.innerHeight;

      if (timelineTop < windowHeight && timelineTop + timelineHeight > 0) {
        const progress = Math.min(
          Math.max((windowHeight - timelineTop) / (timelineHeight + windowHeight), 0),
          1
        );
        progressBar.style.height = `${progress * 100}%`;
      }
    }, { passive: true });
  }
}

function initToggle() {
  const toggleBtn = document.querySelector('.timeline-toggle');
  if (!toggleBtn) return;

  let expanded = false;

  toggleBtn.addEventListener('click', () => {
    expanded = !expanded;
    const hiddenItems = document.querySelectorAll('.timeline-item.hidden-item');

    hiddenItems.forEach(item => {
      if (expanded) {
        item.classList.add('show');
        // 延迟触发 visible 动画
        setTimeout(() => item.classList.add('visible'), 50);
      } else {
        item.classList.remove('show', 'visible');
      }
    });

    toggleBtn.textContent = expanded ? '收起历史活动 ▲' : '查看更多历史活动 ▼';
  });
}
