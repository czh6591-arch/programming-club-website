/**
 * 成员展示模块 - 3D 倾斜 + 翻转交互
 */

import { loadJSON } from './utils.js';

export async function initMembers() {
  const members = await loadJSON('./data/members.json');
  const grid = document.getElementById('members-grid');
  if (!grid) return [];

  renderMembers(members, grid);
  return members;
}

function renderMembers(members, grid) {
  grid.innerHTML = members.map(m => `
    <div class="member-card reveal" data-id="${m.id}">
      <div class="member-card-inner">
        <!-- Front -->
        <div class="member-card-front">
          <div class="member-avatar">
            <img src="${m.avatar}" alt="${m.name}"
                 onerror="this.src='https://via.placeholder.com/100/1a1a2e/8b5cf6?text=${encodeURIComponent(m.name[0])}'">
          </div>
          <h3>${m.name}</h3>
          <div class="member-role">${m.role}</div>
          <p class="member-bio">${m.bio}</p>
        </div>
        <!-- Back -->
        <div class="member-card-back">
          <h4>${m.name}</h4>
          <div class="back-section">
            <div class="back-section-title">技能</div>
            <div class="member-skills">
              ${m.skills.map(s => `<span class="member-skill">${s}</span>`).join('')}
            </div>
          </div>
          <div class="back-section">
            <div class="back-section-title">贡献</div>
            <ul class="member-contributions">
              ${m.contributions.map(c => `<li>${c}</li>`).join('')}
            </ul>
          </div>
          <div class="member-back-links">
            <a href="${m.github}" target="_blank">GitHub ↗</a>
            <a href="mailto:${m.email}">Email ↗</a>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  // 绑定 3D 倾斜 + 翻转事件
  grid.querySelectorAll('.member-card').forEach(card => {
    const inner = card.querySelector('.member-card-inner');

    // 3D 倾斜效果 —— 内联 transform 同时叠加翻转角度，避免与 CSS 类冲突
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const tiltX = ((y - centerY) / centerY) * -10;
      const tiltY = ((x - centerX) / centerX) * 10;

      if (card.classList.contains('flipped')) {
        // 翻转状态下叠加小幅倾斜，营造 3D 立体感
        inner.style.transform = `rotateY(${180 + tiltY}deg) rotateX(${tiltX}deg)`;
      } else {
        inner.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      // 鼠标离开：仅保留翻转角度（或回正）
      inner.style.transform = card.classList.contains('flipped') ? 'rotateY(180deg)' : '';
    });

    // 点击翻转 —— 始终通过内联 transform 驱动，避免被 hover 内联样式覆盖
    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
      inner.style.transform = card.classList.contains('flipped') ? 'rotateY(180deg)' : '';
    });
  });

  // 成员卡片是动态渲染的，需手动触发入场动画（ScrollReveal 初始化时元素尚未存在）
  requestAnimationFrame(() => {
    grid.querySelectorAll('.reveal').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 80);
    });
  });
}
