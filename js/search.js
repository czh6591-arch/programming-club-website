/* ============================================
   SEARCH MODULE — 实时搜索项目和成员
   ============================================ */
var SearchModule = (function () {
  function init() {
    var input = document.getElementById('searchInput');
    var resultsContainer = document.getElementById('searchResults');

    input.addEventListener('input', function () {
      var query = input.value.trim();
      if (query.length < 1) {
        resultsContainer.classList.remove('active');
        return;
      }

      var projectResults = ProjectsModule.searchProjects(query);
      var memberResults = MembersModule.searchMembers(query);
      var all = projectResults.concat(memberResults);

      if (all.length === 0) {
        resultsContainer.innerHTML = '<div class="search-no-result">未找到相关结果</div>';
      } else {
        resultsContainer.innerHTML = all.map(function (item) {
          return '<div class="search-result-item" data-type="' + item.type + '" data-id="' + item.id + '">' +
            '<span class="search-result-type ' + item.type + '">' + (item.type === 'project' ? '项目' : '成员') + '</span>' +
            '<div class="search-result-info">' +
              '<h4>' + highlightMatch(item.title, query) + '</h4>' +
              '<p>' + highlightMatch(item.subtitle, query) + '</p>' +
            '</div>' +
          '</div>';
        }).join('');

        resultsContainer.querySelectorAll('.search-result-item').forEach(function (el, i) {
          el.addEventListener('click', function () {
            all[i].action();
            resultsContainer.classList.remove('active');
            input.value = '';
          });
        });
      }

      resultsContainer.classList.add('active');
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.nav-search')) {
        resultsContainer.classList.remove('active');
      }
    });

    input.addEventListener('focus', function () {
      if (input.value.trim().length > 0) {
        resultsContainer.classList.add('active');
      }
    });
  }

  function highlightMatch(text, query) {
    if (!query) return text;
    var escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    var regex = new RegExp('(' + escaped + ')', 'gi');
    return text.replace(regex, '<strong style="color: var(--accent-primary)">$1</strong>');
  }

  return { init: init };
})();
