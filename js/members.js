/* ============================================
   MEMBERS MODULE — 成员卡片3D交互/翻转
   ============================================ */
var MembersModule = (function () {
  function init() {
    renderMembers();
  }

  function renderMembers() {
    var grid = document.getElementById('membersGrid');

    grid.innerHTML = AppData.members.map(function (m) {
      return '<div class="member-card-wrapper animate-on-scroll" data-animation="fade-up" data-member-id="' + m.id + '">' +
        '<div class="member-card">' +
          '<div class="member-card-face member-front">' +
            '<div class="member-avatar">' +
              '<div class="member-avatar-inner" style="background: ' + m.color + '; color: #fff;">' + m.avatar + '</div>' +
            '</div>' +
            '<h3 class="member-name">' + m.name + '</h3>' +
            '<p class="member-role">' + m.role + '</p>' +
            '<p class="member-bio">' + m.bio + '</p>' +
            '<p class="member-flip-hint">点击查看详情 →</p>' +
          '</div>' +
          '<div class="member-card-face member-back">' +
            '<h4>技能标签</h4>' +
            '<div class="member-skills">' +
              m.skills.map(function (s) { return '<span class="skill-tag">' + s + '</span>'; }).join('') +
            '</div>' +
            '<div class="member-contributions">' +
              '<h4>主要贡献</h4>' +
              m.contributions.map(function (c) { return '<div class="contribution-item">' + c + '</div>'; }).join('') +
            '</div>' +
            '<p class="member-back-footer">点击翻回正面</p>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');

    grid.querySelectorAll('.member-card-wrapper').forEach(function (wrapper) {
      var card = wrapper.querySelector('.member-card');

      wrapper.addEventListener('click', function () {
        card.classList.toggle('flipped');
      });

      wrapper.addEventListener('mousemove', function (e) {
        if (card.classList.contains('flipped')) return;
        var rect = wrapper.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var centerX = rect.width / 2;
        var centerY = rect.height / 2;
        var rotateX = (y - centerY) / centerY * -10;
        var rotateY = (x - centerX) / centerX * 10;
        card.style.transform = 'rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg)';
      });

      wrapper.addEventListener('mouseleave', function () {
        if (!card.classList.contains('flipped')) {
          card.style.transform = 'rotateX(0) rotateY(0)';
        }
      });
    });
  }

  function searchMembers(query) {
    var q = query.toLowerCase();
    return AppData.members.filter(function (m) {
      return m.name.toLowerCase().indexOf(q) !== -1 ||
        m.role.toLowerCase().indexOf(q) !== -1 ||
        m.skills.some(function (s) { return s.toLowerCase().indexOf(q) !== -1; });
    }).map(function (m) {
      return {
        type: 'member',
        id: m.id,
        title: m.name,
        subtitle: m.role,
        action: function () {
          var el = document.querySelector('[data-member-id="' + m.id + '"]');
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            var face = el.querySelector('.member-card-face');
            face.style.boxShadow = 'var(--shadow-glow)';
            setTimeout(function () { face.style.boxShadow = ''; }, 1500);
          }
        }
      };
    });
  }

  return { init: init, searchMembers: searchMembers };
})();
