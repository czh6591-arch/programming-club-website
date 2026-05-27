/* ============================================
   PROJECTS MODULE — 项目筛选/排序/弹窗
   ============================================ */
var ProjectsModule = (function () {
  var currentFilter = 'all';
  var currentSort = 'latest';

  function init() {
    bindFilters();
    bindSort();
    renderProjects();
  }

  function bindFilters() {
    document.getElementById('filterTags').addEventListener('click', function (e) {
      var btn = e.target.closest('.filter-tag');
      if (!btn) return;
      document.querySelectorAll('.filter-tag').forEach(function (t) { t.classList.remove('active'); });
      btn.classList.add('active');
      currentFilter = btn.dataset.tag;
      renderProjects();
    });
  }

  function bindSort() {
    document.querySelectorAll('.sort-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.sort-btn').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        currentSort = btn.dataset.sort;
        renderProjects();
      });
    });
  }

  function getFiltered() {
    var filtered = AppData.projects.slice();
    if (currentFilter !== 'all') {
      filtered = filtered.filter(function (p) { return p.tags.indexOf(currentFilter) !== -1; });
    }
    if (currentSort === 'latest') {
      filtered.sort(function (a, b) { return b.date.localeCompare(a.date); });
    } else {
      filtered.sort(function (a, b) { return b.stars - a.stars; });
    }
    return filtered;
  }

  function renderProjects() {
    var grid = document.getElementById('projectsGrid');
    var filtered = getFiltered();

    grid.innerHTML = filtered.map(function (p) {
      return '<div class="project-card" data-id="' + p.id + '">' +
        '<div class="project-cover">' +
          '<div class="project-cover-bg" style="background: ' + p.cover + '">' + p.icon + '</div>' +
        '</div>' +
        '<div class="project-body">' +
          '<div class="project-tags">' +
            p.tags.map(function (t) { return '<span class="project-tag" data-tag="' + t + '">' + t + '</span>'; }).join('') +
          '</div>' +
          '<h3 class="project-title">' + p.title + '</h3>' +
          '<p class="project-desc">' + p.desc + '</p>' +
          '<div class="project-footer">' +
            '<div class="project-meta">' +
              '<span>⭐ ' + p.stars + '</span>' +
              '<span>📅 ' + p.date + '</span>' +
            '</div>' +
            '<div class="project-avatars">' +
              p.members.slice(0, 3).map(function (m) {
                return '<div class="project-avatar" style="background: var(--accent-primary); color: #fff;">' + m.charAt(0) + '</div>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');

    grid.querySelectorAll('.project-card').forEach(function (card) {
      card.addEventListener('click', function () {
        openProjectModal(parseInt(card.dataset.id));
      });
    });

    if (typeof AnimationsModule !== 'undefined') {
      AnimationsModule.animateProjectCards();
    }
  }

  function openProjectModal(id) {
    var project = AppData.projects.find(function (p) { return p.id === id; });
    if (!project) return;

    var modal = document.getElementById('projectModal');
    var body = document.getElementById('modalBody');

    body.innerHTML =
      '<div class="modal-cover" style="background: ' + project.cover + '">' + project.icon + '</div>' +
      '<div class="project-tags">' +
        project.tags.map(function (t) { return '<span class="project-tag" data-tag="' + t + '">' + t + '</span>'; }).join('') +
      '</div>' +
      '<h2>' + project.title + '</h2>' +
      '<p class="modal-desc">' + project.desc + '</p>' +
      '<div class="modal-info">' +
        '<div class="modal-info-item"><h4>状态</h4><p>' + project.status + '</p></div>' +
        '<div class="modal-info-item"><h4>发布时间</h4><p>' + project.date + '</p></div>' +
        '<div class="modal-info-item"><h4>Star 数</h4><p>⭐ ' + project.stars + '</p></div>' +
        '<div class="modal-info-item"><h4>团队成员</h4><p>' + project.members.join('、') + '</p></div>' +
      '</div>' +
      '<div class="modal-tech-stack">' +
        '<h4>技术栈</h4>' +
        '<div class="tech-tags">' +
          project.tech.map(function (t) { return '<span class="tech-tag">' + t + '</span>'; }).join('') +
        '</div>' +
      '</div>';

    modal.classList.add('active');

    var closeBtn = document.getElementById('modalClose');
    function closeHandler() {
      modal.classList.remove('active');
      closeBtn.removeEventListener('click', closeHandler);
    }
    closeBtn.addEventListener('click', closeHandler);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) modal.classList.remove('active');
    });
  }

  function searchProjects(query) {
    var q = query.toLowerCase();
    return AppData.projects.filter(function (p) {
      return p.title.toLowerCase().indexOf(q) !== -1 ||
        p.desc.toLowerCase().indexOf(q) !== -1 ||
        p.tags.some(function (t) { return t.toLowerCase().indexOf(q) !== -1; }) ||
        p.tech.some(function (t) { return t.toLowerCase().indexOf(q) !== -1; });
    }).map(function (p) {
      return {
        type: 'project',
        id: p.id,
        title: p.title,
        subtitle: p.tags.join(' · ') + ' — ' + p.date,
        action: function () { openProjectModal(p.id); }
      };
    });
  }

  return { init: init, searchProjects: searchProjects };
})();
