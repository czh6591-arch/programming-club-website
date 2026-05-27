import { events } from './data.js';

let historyExpanded = false;

export function initTimeline() {
  renderTimeline();
  initTimelineObserver();
  initToggleHistory();
}

function renderTimeline() {
  const container = document.getElementById('timelineContainer');
  container.innerHTML = events.map(ev => `
    <div class="timeline-item ${ev.isHistory ? 'history' : ''} reveal" data-history="${ev.isHistory}">
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="timeline-date">${ev.date}</div>
        <div class="timeline-title">${ev.title}</div>
        <div class="timeline-desc">${ev.desc}</div>
      </div>
    </div>
  `).join('');
}

function initTimelineObserver() {
  const items = document.querySelectorAll('.timeline-item:not(.history)');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -80px 0px' });

  items.forEach(item => observer.observe(item));
}

function initToggleHistory() {
  const btn = document.getElementById('toggleHistory');
  btn.addEventListener('click', () => {
    historyExpanded = !historyExpanded;
    btn.textContent = historyExpanded ? '折叠历史活动' : '展开历史活动';
    const historyItems = document.querySelectorAll('.timeline-item.history');
    historyItems.forEach(item => {
      if (historyExpanded) {
        item.classList.add('expanded');
        // 触发可见动画
        setTimeout(() => item.classList.add('visible'), 100);
      } else {
        item.classList.remove('expanded', 'visible');
      }
    });
  });
}
