/**
 * 搜索模块 - 全局搜索项目与成员
 */

import { debounce } from './utils.js';

let projectsData = [];
let membersData = [];

export function setSearchData(projects, members) {
  projectsData = projects;
  membersData = members;
}

export function initSearch() {
  const searchToggle = document.querySelector('.search-toggle');
  const searchOverlay = document.querySelector('.search-overlay');
  const searchInput = document.querySelector('.search-input');
  const searchResults = document.querySelector('.search-results');
  const searchOverlayBg = searchOverlay;

  // 打开搜索
  searchToggle?.addEventListener('click', () => {
    searchOverlay.classList.add('active');
    setTimeout(() => searchInput?.focus(), 100);
  });

  // 点击遮罩关闭
  searchOverlay?.addEventListener('click', (e) => {
    if (e.target === searchOverlay) {
      closeSearch();
    }
  });

  // ESC 关闭
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSearch();
  });

  // 实时搜索
  const doSearch = debounce(() => {
    const query = searchInput.value.trim().toLowerCase();
    if (!query) {
      searchResults.innerHTML = '<div class="search-empty">输入关键词搜索项目或成员</div>';
      return;
    }

    const results = [];

    // 搜索项目
    const matchedProjects = projectsData.filter(p =>
      p.title.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.tags.some(t => t.toLowerCase().includes(query))
    );

    matchedProjects.forEach(p => {
      results.push({
        type: 'project',
        title: p.title,
        desc: p.description.slice(0, 50) + '...',
        icon: '📁',
        data: p
      });
    });

    // 搜索成员
    const matchedMembers = membersData.filter(m =>
      m.name.toLowerCase().includes(query) ||
      m.role.toLowerCase().includes(query) ||
      m.skills.some(s => s.toLowerCase().includes(query))
    );

    matchedMembers.forEach(m => {
      results.push({
        type: 'member',
        title: m.name,
        desc: `${m.role} · ${m.bio.slice(0, 30)}...`,
        icon: '👤',
        data: m
      });
    });

    renderResults(results, searchResults);
  }, 200);

  searchInput?.addEventListener('input', doSearch);
}

function closeSearch() {
  const overlay = document.querySelector('.search-overlay');
  overlay?.classList.remove('active');
  const input = document.querySelector('.search-input');
  if (input) input.value = '';
}

function renderResults(results, container) {
  if (results.length === 0) {
    container.innerHTML = '<div class="search-empty">未找到相关结果</div>';
    return;
  }

  container.innerHTML = results.map(r => `
    <div class="search-result-item" data-type="${r.type}">
      <div class="result-icon">${r.icon}</div>
      <div class="result-info">
        <h4>${r.title}</h4>
        <p>${r.desc}</p>
      </div>
    </div>
  `).join('');

  // 点击结果跳转
  container.querySelectorAll('.search-result-item').forEach(item => {
    item.addEventListener('click', () => {
      const type = item.dataset.type;
      const sectionId = type === 'project' ? 'projects' : 'members';
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      closeSearch();
    });
  });
}
