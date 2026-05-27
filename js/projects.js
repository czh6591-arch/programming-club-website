/**
 * 项目展示模块 - 筛选、排序、详情弹窗
 */

import { loadJSON, formatDate } from './utils.js';

let allProjects = [];
let currentFilter = 'all';
let currentSort = 'newest';

export async function initProjects() {
  allProjects = await loadJSON('./data/projects.json');
  const grid = document.getElementById('projects-grid');
  if (!grid) return [];

  renderProjects(allProjects, grid);
  initFilters(grid);
  initModal();

  return allProjects;
}

function renderProjects(projects, grid) {
  let filtered = [...projects];

  // 筛选
  if (currentFilter !== 'all') {
    filtered = filtered.filter(p => p.tags.includes(currentFilter));
  }

  // 排序
  if (currentSort === 'newest') {
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  } else if (currentSort === 'popular') {
    filtered.sort((a, b) => b.popularity - a.popularity);
  }

  grid.innerHTML = filtered.map(p => `
    <div class="project-card reveal-scale" data-id="${p.id}">
      <div class="project-card-image-wrapper">
        <img class="project-card-image" src="${p.image}" alt="${p.title}" loading="lazy"
             onerror="this.src='https://via.placeholder.com/600x400/1a1a2e/8b5cf6?text=${encodeURIComponent(p.title)}'">
        <div class="project-card-tags">
          ${p.tags.map(t => `<span class="project-card-tag ${t.toLowerCase()}">${t}</span>`).join('')}
        </div>
      </div>
      <div class="project-card-body">
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <div class="project-card-meta">
          <span>${formatDate(p.date)}</span>
          <span class="popularity">🔥 ${p.popularity}</span>
        </div>
      </div>
    </div>
  `).join('');

  // 重新触发入场动画
  requestAnimationFrame(() => {
    grid.querySelectorAll('.reveal-scale').forEach(el => {
      el.classList.add('visible');
    });
  });
}

function initFilters(grid) {
  const filterTags = document.querySelectorAll('.filter-tag');
  const sortSelect = document.querySelector('.sort-select');

  filterTags.forEach(tag => {
    tag.addEventListener('click', () => {
      filterTags.forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
      currentFilter = tag.dataset.filter;
      renderProjects(allProjects, grid);
    });
  });

  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      currentSort = sortSelect.value;
      renderProjects(allProjects, grid);
    });
  }
}

function initModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = modal?.querySelector('.modal-close');
  const projectsGrid = document.getElementById('projects-grid');

  projectsGrid?.addEventListener('click', (e) => {
    const card = e.target.closest('.project-card');
    if (!card) return;

    const id = parseInt(card.dataset.id);
    const project = allProjects.find(p => p.id === id);
    if (!project) return;

    openModal(project, modal);
  });

  closeBtn?.addEventListener('click', () => closeModal(modal));
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal(modal);
  });
}

function openModal(project, modal) {
  const modalImg = modal.querySelector('.modal-header img');
  const modalTitle = modal.querySelector('.modal-body h2');
  const modalTags = modal.querySelector('.modal-tags');
  const modalDesc = modal.querySelector('.modal-desc');
  const modalTech = modal.querySelector('.modal-tech-stack');
  const modalTeam = modal.querySelector('.modal-team-members');
  const modalLink = modal.querySelector('.modal-link');

  if (modalImg) modalImg.src = project.image;
  if (modalTitle) modalTitle.textContent = project.title;
  if (modalTags) {
    modalTags.innerHTML = project.tags.map(t =>
      `<span class="project-card-tag ${t.toLowerCase()}">${t}</span>`
    ).join('');
  }
  if (modalDesc) modalDesc.textContent = project.detail || project.description;
  if (modalTech) {
    modalTech.innerHTML = project.techStack.map(t => `<span>${t}</span>`).join('');
  }
  if (modalTeam) {
    modalTeam.innerHTML = project.team.map(t => `<span>${t}</span>`).join('');
  }
  if (modalLink) modalLink.href = project.github || '#';

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}
