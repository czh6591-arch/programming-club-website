import { projects, members } from './data.js';

export function initSearch() {
  const toggle = document.getElementById('searchToggle');
  const panel = document.getElementById('searchPanel');
  const input = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');

  toggle.addEventListener('click', () => {
    const isActive = panel.classList.contains('active');
    panel.classList.toggle('active');
    if (!isActive) {
      setTimeout(() => input.focus(), 300);
    } else {
      input.value = '';
      results.innerHTML = '';
    }
  });

  // 点击面板外部关闭
  document.addEventListener('click', e => {
    if (!panel.contains(e.target) && !toggle.contains(e.target)) {
      panel.classList.remove('active');
    }
  });

  // ESC 关闭
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      panel.classList.remove('active');
    }
  });

  // 实时搜索
  let debounceTimer;
  input.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const q = input.value.trim().toLowerCase();
      if (!q) { results.innerHTML = ''; return; }
      const matched = [];

      projects.forEach(p => {
        if (p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.tags.some(t => t.toLowerCase().includes(q))) {
          matched.push({ type: 'project', name: p.name, desc: p.desc, id: p.id });
        }
      });

      members.forEach(m => {
        if (m.name.toLowerCase().includes(q) || m.role.toLowerCase().includes(q) || m.skills.some(s => s.toLowerCase().includes(q))) {
          matched.push({ type: 'member', name: m.name, desc: m.role + ' · ' + m.skills.slice(0, 3).join(', '), id: m.id });
        }
      });

      if (matched.length === 0) {
        results.innerHTML = '<div class="search-empty">没有找到相关结果</div>';
      } else {
        results.innerHTML = matched.map(item => `
          <div class="search-result-item" data-type="${item.type}" data-id="${item.id}">
            <span class="search-result-type">${item.type === 'project' ? '项目' : '成员'}</span>
            <div>
              <div class="search-result-name">${item.name}</div>
              <div style="font-size:0.8rem;color:var(--text-muted)">${item.desc}</div>
            </div>
          </div>
        `).join('');
      }
    }, 200);
  });

  // 点击搜索结果跳转
  results.addEventListener('click', e => {
    const item = e.target.closest('.search-result-item');
    if (!item) return;
    const type = item.getAttribute('data-type');
    const id = item.getAttribute('data-id');

    panel.classList.remove('active');
    input.value = '';
    results.innerHTML = '';

    if (type === 'project') {
      // 触发项目卡片点击
      const card = document.querySelector(`.project-card[data-id="${id}"]`);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => card.click(), 500);
      }
    } else {
      const wrapper = document.querySelector(`.member-card[data-id="${id}"]`);
      if (wrapper) {
        wrapper.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  });
}
