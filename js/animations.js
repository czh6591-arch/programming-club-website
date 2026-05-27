/* ============================================
   ANIMATIONS MODULE — 滚动动画/计数器/粒子背景
   ============================================ */
var AnimationsModule = (function () {

  function initScrollAnimations() {
    var elements = document.querySelectorAll('.animate-on-scroll');

    elements.forEach(function (el) {
      el.classList.add('aos-init');
    });

    // force a reflow so the browser registers the initial hidden state
    // before the observer can immediately reveal in-viewport elements
    document.body.offsetHeight;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var delay = parseInt(entry.target.dataset.delay) || 0;
          setTimeout(function () {
            entry.target.classList.remove('aos-init');
            entry.target.classList.add('aos-done');
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -10px 0px' });

    elements.forEach(function (el) { observer.observe(el); });
  }

  function animateProjectCards() {
    var cards = document.querySelectorAll('.project-card');
    cards.forEach(function (card) { card.classList.add('aos-init'); });

    document.body.offsetHeight;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var idx = Array.prototype.indexOf.call(
            entry.target.parentElement.children,
            entry.target
          );
          setTimeout(function () {
            entry.target.classList.remove('aos-init');
            entry.target.classList.add('aos-done');
          }, idx * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });

    cards.forEach(function (card) { observer.observe(card); });
  }

  function initCounterAnimation() {
    var counters = document.querySelectorAll('.stat-number[data-target]');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function (el) { observer.observe(el); });
  }

  function animateCounter(el) {
    var target = parseInt(el.dataset.target);
    var duration = 1500;
    var start = performance.now();

    function update(now) {
      var elapsed = now - start;
      var progress = Math.min(elapsed / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased);
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  function initParticles() {
    var canvas = document.getElementById('particleCanvas');
    if (!canvas) return;

    var ctx = canvas.getContext('2d');
    var particles = [];
    var animationId = null;

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }

    function createParticles() {
      particles = [];
      var count = Math.floor((canvas.width * canvas.height) / 12000);
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          r: Math.random() * 1.5 + 0.5,
          alpha: Math.random() * 0.5 + 0.2
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      var baseColor = isDark ? '99, 102, 241' : '79, 70, 229';

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + baseColor + ', ' + p.alpha + ')';
        ctx.fill();
      }

      var maxDist = 120;
      for (var i = 0; i < particles.length; i++) {
        for (var j = i + 1; j < particles.length; j++) {
          var dx = particles[i].x - particles[j].x;
          var dy = particles[i].y - particles[j].y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            var alpha = (1 - dist / maxDist) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = 'rgba(' + baseColor + ', ' + alpha + ')';
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(draw);
    }

    resize();
    createParticles();
    draw();

    window.addEventListener('resize', function () {
      resize();
      createParticles();
    });

    var heroSection = document.getElementById('home');
    var obs = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        if (!animationId) draw();
      } else {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
    }, { threshold: 0 });
    obs.observe(heroSection);
  }

  return {
    initScrollAnimations: initScrollAnimations,
    animateProjectCards: animateProjectCards,
    initCounterAnimation: initCounterAnimation,
    initParticles: initParticles
  };
})();
