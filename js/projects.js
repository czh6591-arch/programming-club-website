// ========================================
// Projects Module - Render, filter, sort, and modal
// ========================================

import { projectsData } from './data.js';

let currentFilter = 'all';
let currentSort = 'newest';

export function initProjects() {
    renderProjects();
    initFilterTags();
    initSortButtons();
    initModal();
}

function getFilteredSortedProjects() {
    let filtered = currentFilter === 'all'
        ? [...projectsData]
        : projectsData.filter(p => p.tags.includes(currentFilter));

    if (currentSort === 'newest') {
        filtered.sort((a, b) => b.timestamp - a.timestamp);
    } else {
        filtered.sort((a, b) => b.likes - a.likes);
    }

    return filtered;
}

function renderProjects() {
    const grid = document.getElementById('projectsGrid');
    const projects = getFilteredSortedProjects();

    if (projects.length === 0) {
        grid.innerHTML = `
            <div class="no-results">
                <div class="no-results-icon">🔍</div>
                <p>暂无匹配的项目</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = projects.map((project, index) => `
        <div class="project-card" data-id="${project.id}" style="animation-delay: ${index * 0.05}s">
            <div class="project-card-image">
                <span class="project-status ${project.status}">${getStatusText(project.status)}</span>
                ${project.icon}
            </div>
            <div class="project-card-body">
                <div class="project-card-tags">
                    ${project.tags.map(tag => `<span class="project-tag" data-tag="${tag}">${getTagLabel(tag)}</span>`).join('')}
                </div>
                <h3 class="project-card-title">${project.title}</h3>
                <p class="project-card-desc">${project.description}</p>
            </div>
            <div class="project-card-footer">
                <span class="project-card-date">📅 ${project.date}</span>
                <span class="project-card-likes">❤️ ${project.likes}</span>
            </div>
        </div>
    `).join('');

    // Add click listeners
    grid.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = parseInt(card.dataset.id);
            openProjectModal(id);
        });
    });
}

function getStatusText(status) {
    const map = { active: '进行中', completed: '已完成', planning: '筹备中' };
    return map[status] || status;
}

function getTagLabel(tag) {
    const map = { ai: 'AI', web: 'Web', game: 'Game', data: 'Data' };
    return map[tag] || tag;
}

function initFilterTags() {
    const tags = document.querySelectorAll('.filter-tag');
    tags.forEach(tag => {
        tag.addEventListener('click', () => {
            tags.forEach(t => t.classList.remove('active'));
            tag.classList.add('active');
            currentFilter = tag.dataset.tag;
            renderProjects();
        });
    });
}

function initSortButtons() {
    const buttons = document.querySelectorAll('.sort-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentSort = btn.dataset.sort;
            renderProjects();
        });
    });
}

function initModal() {
    const modal = document.getElementById('projectModal');
    const closeBtn = document.getElementById('modalClose');

    closeBtn.addEventListener('click', closeProjectModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeProjectModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeProjectModal();
    });
}

function openProjectModal(id) {
    const project = projectsData.find(p => p.id === id);
    if (!project) return;

    const modal = document.getElementById('projectModal');
    const body = document.getElementById('modalBody');

    body.innerHTML = `
        <div class="modal-project-header">
            <div class="modal-project-icon">${project.icon}</div>
            <div class="modal-project-info">
                <h3>${project.title}</h3>
                <p>📅 ${project.date} · ❤️ ${project.likes} 关注</p>
            </div>
        </div>
        <div class="modal-project-tags">
            ${project.tags.map(tag => `<span class="project-tag" data-tag="${tag}">${getTagLabel(tag)}</span>`).join('')}
            <span class="project-status ${project.status}" style="position:static">${getStatusText(project.status)}</span>
        </div>
        <div class="modal-project-desc">${project.fullDescription}</div>
        <div class="modal-project-tech">
            <h4>🛠 技术栈</h4>
            <div class="modal-tech-list">
                ${project.tech.map(t => `<span class="modal-tech-item">${t}</span>`).join('')}
            </div>
        </div>
        <div class="modal-project-features">
            <h4>✨ 核心功能</h4>
            <ul class="modal-features-list">
                ${project.features.map(f => `<li>${f}</li>`).join('')}
            </ul>
        </div>
    `;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('open');
    document.body.style.overflow = '';
}

// Export for search module
export function getProjectsData() {
    return projectsData;
}
