/* ============================================
   TIMELINE MODULE — 时间轴动画/展开折叠
   ============================================ */
var TimelineModule = (function () {
  var showHistory = false;

  var typeConfig = {
    event:       { label: '活动', bg: 'var(--tag-web-bg)',  color: 'var(--tag-web-text)' },
    milestone:   { label: '里程碑', bg: 'var(--tag-ai-bg)',  color: 'var(--tag-ai-text)' },
    competition: { label: '赛事', bg: 'var(--tag-game-bg)', color: 'var(--tag-game-text)' },
    award:       { label: '荣誉', bg: 'var(--tag-data-bg)', color: 'var(--tag-data-text)' }
  };

  function init() {
    renderTimeline();
    bindToggle();
  }

  function renderTimeline() {
    var container = document.getElementById('timeline-container');
    container.innerHTML = AppData.timelineEvents.map(function (ev) {
      var cfg = typeConfig[ev.type] || typeConfig.event;
      var historyClass = ev.isHistory ? 'history' : '';
      return '<div class="timeline-item ' + historyClass + '">' +
        '<div class="timeline-dot"></div>' +
        '<div class="timeline-content">' +
          '<div class="timeline-date">' + ev.date + '</div>' +
          '<h3 class="timeline-title">' + ev.title + '</h3>' +
          '<p class="timeline-desc">' + ev.desc + '</p>' +
          '<span class="timeline-badge" style="background: ' + cfg.bg + '; color: ' + cfg.color + ';">' + cfg.label + '</span>' +
        '</div>' +
      '</div>';
    }).join('');

    observeTimeline();
  }

  function bindToggle() {
    var btn = document.getElementById('toggleHistory');
    btn.addEventListener('click', function () {
      showHistory = !showHistory;
      var historyItems = document.querySelectorAll('.timeline-item.history');
      historyItems.forEach(function (item) {
        item.classList.toggle('show', showHistory);
      });
      btn.innerHTML = showHistory
        ? '<svg viewBox="0 0 16 16" width="14" height="14"><path d="M2 8h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg> 折叠历史活动'
        : '<svg viewBox="0 0 16 16" width="14" height="14"><path d="M2 8h12M8 2v12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg> 展开历史活动';
      setTimeout(observeTimeline, 50);
    });
  }

  function observeTimeline() {
    var items = document.querySelectorAll('.timeline-item:not(.history), .timeline-item.history.show');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    items.forEach(function (item) {
      if (!item.classList.contains('visible')) {
        observer.observe(item);
      }
    });
  }

  return { init: init };
})();
