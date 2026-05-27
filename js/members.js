import { members } from './data.js';

export function initMembers() {
  renderMembers();
}

function renderMembers() {
  const grid = document.getElementById('membersGrid');
  grid.innerHTML = members.map(m => `
    <div class="member-card-wrapper reveal-scale">
      <div class="member-card" data-id="${m.id}">
        <div class="member-front">
          <div class="member-avatar">${m.avatar}</div>
          <div class="member-name">${m.name}</div>
          <div class="member-role">${m.role}</div>
          <div class="member-bio">${m.bio}</div>
          <div class="member-flip-hint">点击翻转</div>
        </div>
        <div class="member-back">
          <h4>技能 & 贡献</h4>
          <div class="skill-list">
            ${m.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
          </div>
          <div class="contribution">${m.contribution}</div>
        </div>
      </div>
    </div>
  `).join('');

  // 3D 倾斜 + 翻转
  initCardEffects();
}

function initCardEffects() {
  const wrappers = document.querySelectorAll('.member-card-wrapper');

  wrappers.forEach(wrapper => {
    const card = wrapper.querySelector('.member-card');
    let isFlipped = false;

    // 3D 倾斜 (hover)
    wrapper.addEventListener('mousemove', e => {
      if (isFlipped) return;
      const rect = wrapper.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;
      card.style.transition = 'transform 0.1s ease-out';
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    wrapper.addEventListener('mouseleave', () => {
      if (isFlipped) return;
      card.style.transition = 'transform 0.6s cubic-bezier(0.4,0,0.2,1)';
      card.style.transform = 'perspective(800px) rotateX(0) rotateY(0)';
    });

    // 点击翻转
    card.addEventListener('click', () => {
      isFlipped = !isFlipped;
      if (isFlipped) {
        card.style.transition = 'transform 0.6s cubic-bezier(0.4,0,0.2,1)';
        card.style.transform = 'perspective(800px) rotateY(180deg)';
      } else {
        card.style.transition = 'transform 0.6s cubic-bezier(0.4,0,0.2,1)';
        card.style.transform = 'perspective(800px) rotateX(0) rotateY(0)';
      }
    });
  });
}
