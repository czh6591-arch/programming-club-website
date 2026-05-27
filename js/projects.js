import { projects } from './data.js';

let currentFilter = 'all';
let currentSort = 'newest';

export function initProjects() {
  renderProjects();
  initFilters();
  initSort();
  initModal();
}

function getFilteredSorted() {
  let list = [...projects];
  if (currentFilter !== 'all') {
    list = list.filter(p => p.tags.includes(currentFilter));
  }
  if (currentSort === 'newest') {
    list.sort((a, b) => b.date.localeCompare(a.date));
  } else {
    list.sort((a, b) => b.stars - a.stars);
  }
  return list;
}

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  const list = getFilteredSorted();
  grid.innerHTML = list.map(p => `
    <div class="project-card reveal-scale" data-id="${p.id}">
      <div class="project-cover">
        <img class="project-cover-img" src="${p.cover}" alt="${p.name}" loading="lazy" />
        <div class="project-cover-overlay"></div>
        <div class="project-tags">
          ${p.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
        </div>
      </div>
      <div class="project-info">
        <div class="project-name">${p.name}</div>
        <div class="project-desc">${p.desc}</div>
        <div class="project-meta">
          <span class="project-meta-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            ${p.stars}
          </span>
          <span class="project-meta-item">${p.author}</span>
          <span class="project-meta-item">${p.date}</span>
        </div>
      </div>
    </div>
  `).join('');

  // 重新绑定入场动画
  requestAnimationFrame(() => {
    import('./scroll.js').then(m => m.initScrollAnimations());
  });
}

function initFilters() {
  const tabs = document.querySelector('.filter-tabs');
  tabs.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    tabs.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.getAttribute('data-filter');
    renderProjects();
  });
}

function initSort() {
  const select = document.getElementById('sortSelect');
  select.addEventListener('change', () => {
    currentSort = select.value;
    renderProjects();
  });
}

function initModal() {
  const overlay = document.getElementById('projectModal');
  const body = document.getElementById('modalBody');
  const close = document.getElementById('modalClose');

  // 使用事件委托
  document.getElementById('projectsGrid').addEventListener('click', e => {
    const card = e.target.closest('.project-card');
    if (!card) return;
    const id = parseInt(card.getAttribute('data-id'));
    const project = projects.find(p => p.id === id);
    if (!project) return;
    body.innerHTML = `
      <img class="modal-cover" src="${project.cover}" alt="${project.name}" />
      <div class="modal-title">${project.name}</div>
      <div class="modal-tags">
        ${project.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
      </div>
      <div class="modal-desc">${project.detail}</div>
      <div class="modal-meta">
        <span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style="vertical-align:middle"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          ${project.stars}
        </span>
        <span>作者: ${project.author}</span>
        <span>${project.date}</span>
      </div>
    `;
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  close.addEventListener('click', closeModal);
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) closeModal();
  });

  function closeModal() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}
