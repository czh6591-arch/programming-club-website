// ========================================
// Members Module - 3D tilt effect & card flip
// ========================================

import { membersData } from './data.js';

export function initMembers() {
    renderMembers();
}

function renderMembers() {
    const grid = document.getElementById('membersGrid');

    grid.innerHTML = membersData.map(member => `
        <div class="member-card-container" data-id="${member.id}">
            <div class="member-card-tilt">
                <div class="member-card">
                    <div class="member-card-front">
                        <div class="member-avatar">${member.avatar}</div>
                        <h3 class="member-name">${member.name}</h3>
                        <p class="member-role">${member.role}</p>
                        <p class="member-bio">${member.bio}</p>
                        <p class="member-flip-hint">点击翻转查看详情 →</p>
                    </div>
                    <div class="member-card-back">
                        <h4>🛠 技能</h4>
                        <div class="member-skills">
                            ${member.skills.map(s => `<span class="member-skill-tag">${s}</span>`).join('')}
                        </div>
                        <h4>📋 贡献</h4>
                        <ul class="member-contributions">
                            ${member.contributions.map(c => `<li>${c}</li>`).join('')}
                        </ul>
                        <p class="member-flip-hint">点击翻转回正面</p>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    // Initialize interactions for each card
    grid.querySelectorAll('.member-card-container').forEach(container => {
        const tilt = container.querySelector('.member-card-tilt');
        const card = container.querySelector('.member-card');

        // 3D tilt on mouse move — applied to outer tilt wrapper only
        container.addEventListener('mousemove', (e) => {
            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -8;
            const rotateY = ((x - centerX) / centerX) * 8;
            tilt.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        // Reset tilt on mouse leave
        container.addEventListener('mouseleave', () => {
            tilt.style.transform = 'rotateX(0) rotateY(0)';
        });

        // Flip on click — toggles class on inner card only
        container.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
    });
}

// Export for search module
export function getMembersData() {
    return membersData;
}
