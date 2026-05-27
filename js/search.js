// ========================================
// Search Module - Global search for projects and members
// ========================================

import { getProjectsData } from './projects.js';
import { getMembersData } from './members.js';

export function initSearch() {
    const searchToggle = document.getElementById('searchToggle');
    const searchBar = document.getElementById('searchBar');
    const searchInput = document.getElementById('searchInput');
    const searchClose = document.getElementById('searchClose');
    const searchResults = document.getElementById('searchResults');

    // Toggle search bar
    searchToggle.addEventListener('click', () => {
        searchBar.classList.toggle('open');
        if (searchBar.classList.contains('open')) {
            setTimeout(() => searchInput.focus(), 300);
        }
    });

    searchClose.addEventListener('click', () => {
        searchBar.classList.remove('open');
        searchInput.value = '';
        searchResults.innerHTML = '';
    });

    // Real-time search
    searchInput.addEventListener('input', () => {
        const query = searchInput.value.trim().toLowerCase();
        if (!query) {
            searchResults.innerHTML = '';
            return;
        }

        const results = performSearch(query);
        renderSearchResults(results);
    });

    // Close on Escape
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            searchBar.classList.remove('open');
            searchInput.value = '';
            searchResults.innerHTML = '';
        }
    });
}

function performSearch(query) {
    const results = [];
    const projects = getProjectsData();
    const members = getMembersData();

    // Search projects
    projects.forEach(project => {
        const searchText = `${project.title} ${project.description} ${project.tags.join(' ')}`.toLowerCase();
        if (searchText.includes(query)) {
            results.push({
                type: '项目',
                name: project.title,
                desc: project.description.slice(0, 50) + '...',
                id: project.id,
                category: 'project'
            });
        }
    });

    // Search members
    members.forEach(member => {
        const searchText = `${member.name} ${member.role} ${member.bio} ${member.skills.join(' ')}`.toLowerCase();
        if (searchText.includes(query)) {
            results.push({
                type: '成员',
                name: member.name,
                desc: member.role,
                id: member.id,
                category: 'member'
            });
        }
    });

    return results;
}

function renderSearchResults(results) {
    const container = document.getElementById('searchResults');

    if (results.length === 0) {
        container.innerHTML = '<div class="no-results" style="padding: 20px;"><p>未找到匹配结果</p></div>';
        return;
    }

    container.innerHTML = results.map(result => `
        <div class="search-result-item" data-category="${result.category}" data-id="${result.id}">
            <span class="search-result-type">${result.type}</span>
            <span class="search-result-name">${result.name}</span>
            <span class="search-result-desc">${result.desc}</span>
        </div>
    `).join('');

    // Click to navigate
    container.querySelectorAll('.search-result-item').forEach(item => {
        item.addEventListener('click', () => {
            const category = item.dataset.category;
            const sectionId = category === 'project' ? 'projects' : 'members';
            const targetSection = document.getElementById(sectionId);
            targetSection.scrollIntoView({ behavior: 'smooth' });

            // Close search
            document.getElementById('searchBar').classList.remove('open');
            document.getElementById('searchInput').value = '';
            container.innerHTML = '';

            // Highlight the target card
            highlightCard(category, parseInt(item.dataset.id));
        });
    });
}

function highlightCard(category, id) {
    setTimeout(() => {
        let selector;
        if (category === 'project') {
            selector = `.project-card[data-id="${id}"]`;
        } else {
            selector = `.member-card-container[data-id="${id}"]`;
        }

        const card = document.querySelector(selector);
        if (card) {
            card.style.transition = 'box-shadow 0.3s ease, transform 0.3s ease';
            card.style.boxShadow = '0 0 0 3px var(--accent-primary), 0 0 30px var(--accent-glow)';
            card.style.transform = 'scale(1.03)';

            setTimeout(() => {
                card.style.boxShadow = '';
                card.style.transform = '';
            }, 2000);
        }
    }, 600);
}
