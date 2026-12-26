// ===== Shahabuddin Bashir Ahmad — Portfolio JS =====
(function () {
  'use strict';

  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile menu
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', function () {
    var open = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open);
  });
  navLinks.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { navLinks.classList.remove('open'); });
  });

  // Reveal on scroll
  var revealObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { revealObs.observe(el); });

  // Animated counters
  function animateCount(el) {
    var target = parseFloat(el.dataset.count);
    var decimals = parseInt(el.dataset.decimals || '0', 10);
    var suffix = el.dataset.suffix || '';
    var dur = 1600, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var countObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { animateCount(e.target); countObs.unobserve(e.target); }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat-num').forEach(function (el) { countObs.observe(el); });

  // Skill bars + percentages
  var skillObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var card = e.target;
      var bar = card.querySelector('.bar span');
      var pctEl = card.querySelector('.skill-pct');
      var pct = parseInt(card.querySelector('.skill-pct').dataset.pct, 10);
      if (bar) bar.style.width = pct + '%';
      if (pctEl) {
        var start = null;
        function step(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / 1400, 1);
          pctEl.textContent = Math.round(pct * (1 - Math.pow(1 - p, 3))) + '%';
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      }
      skillObs.unobserve(card);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('.skill-card').forEach(function (el) { skillObs.observe(el); });

  // Active nav link on scroll
  var sections = ['home', 'about', 'skills', 'experience', 'services', 'education', 'contact'];
  var navAnchors = navLinks.querySelectorAll('a');
  window.addEventListener('scroll', function () {
    var pos = window.scrollY + 140;
    var current = 'home';
    sections.forEach(function (id) {
      var s = document.getElementById(id);
      if (s && s.offsetTop <= pos) current = id;
    });
    navAnchors.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
    document.getElementById('toTop').classList.toggle('show', window.scrollY > 500);
  }, { passive: true });

  // Back to top
  document.getElementById('toTop').addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Toast helper
  var toast = document.getElementById('toast');
  var toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2600);
  }

  // Copy email
  document.getElementById('copyEmail').addEventListener('click', function () {
    var email = 'Shahabuddin341054@gmail.com';
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).then(function () { showToast('✅ Email copied: ' + email); });
    } else {
      showToast(email);
    }
  });

  // Print
  document.getElementById('printBtn').addEventListener('click', function () { window.print(); });

  // Contact form -> mailto
  document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('fName').value.trim();
    var email = document.getElementById('fEmail').value.trim();
    var subject = document.getElementById('fSubject').value.trim() || 'Electrical Technician Opportunity';
    var message = document.getElementById('fMessage').value.trim();
    var body = 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message;
    window.location.href = 'mailto:Shahabuddin341054@gmail.com?subject=' +
      encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    showToast('✉ Opening your email app...');
  });
})();
