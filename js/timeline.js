// ========================================
// Timeline Module - Render, animate, expand/collapse
// ========================================

import { timelineData } from './data.js';

export function initTimeline() {
    renderTimeline();
    initTimelineControls();
    initTimelineAnimations();
}

function renderTimeline() {
    const container = document.getElementById('timelineContainer');

    container.innerHTML = timelineData.map((item, index) => `
        <div class="timeline-item" data-index="${index}">
            <div class="timeline-dot"></div>
            <div class="timeline-card">
                <div class="timeline-date">${item.date}</div>
                <h3 class="timeline-title">${item.title}</h3>
                <p class="timeline-desc">${item.description}</p>
                <div class="timeline-detail" id="timelineDetail${item.id}">
                    <p>${item.detail}</p>
                </div>
                <span class="timeline-toggle" data-target="${item.id}">展开详情 ▾</span>
            </div>
        </div>
    `).join('');

    // Toggle expand/collapse for individual items
    container.querySelectorAll('.timeline-toggle').forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const targetId = toggle.dataset.target;
            const detail = document.getElementById(`timelineDetail${targetId}`);
            const isExpanded = detail.classList.contains('expanded');
            detail.classList.toggle('expanded');
            toggle.textContent = isExpanded ? '展开详情 ▾' : '收起详情 ▴';
        });
    });
}

function initTimelineControls() {
    // Create controls container
    const section = document.querySelector('.timeline-section .container');
    const timeline = document.getElementById('timelineContainer');
    const controls = document.createElement('div');
    controls.className = 'timeline-controls';
    controls.innerHTML = `<button class="timeline-expand-btn" id="timelineExpandAll">展开全部</button>`;
    section.insertBefore(controls, timeline);

    const btn = document.getElementById('timelineExpandAll');
    let allExpanded = false;

    btn.addEventListener('click', () => {
        allExpanded = !allExpanded;
        const details = document.querySelectorAll('.timeline-detail');
        const toggles = document.querySelectorAll('.timeline-toggle');

        details.forEach(detail => {
            if (allExpanded) {
                detail.classList.add('expanded');
            } else {
                detail.classList.remove('expanded');
            }
        });

        toggles.forEach(toggle => {
            toggle.textContent = allExpanded ? '收起详情 ▴' : '展开详情 ▾';
        });

        btn.textContent = allExpanded ? '收起全部' : '展开全部';
    });
}

function initTimelineAnimations() {
    const items = document.querySelectorAll('.timeline-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const index = parseInt(entry.target.dataset.index);
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    });

    items.forEach(item => observer.observe(item));
}
