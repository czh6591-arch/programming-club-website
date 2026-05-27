// ========================================
// App Entry Point - Initialize all modules
// ========================================

import { initTheme } from './theme.js';
import { initNavbar } from './navbar.js';
import { initProjects } from './projects.js';
import { initMembers } from './members.js';
import { initTimeline } from './timeline.js';
import { initSearch } from './search.js';
import { initScrollAnimations, initParticles, initCounters } from './scroll-animations.js';

// Initialize all modules when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavbar();
    initProjects();
    initMembers();
    initTimeline();
    initSearch();
    initScrollAnimations();
    initParticles();
    initCounters();

    console.log('🚀 CodeX 社团网站已加载完成');
});
