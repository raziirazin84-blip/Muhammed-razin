(function () {
  'use strict';

  // Footer / hero year
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Navbar: background on scroll + back-to-top button
  var nav = document.getElementById('siteNav');
  var toTop = document.getElementById('toTop');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    nav.classList.toggle('scrolled', y > 30);
    toTop.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Close mobile menu after clicking a link
  var menu = document.getElementById('navMenu');
  document.querySelectorAll('#navMenu .nav-link, #navMenu .btn').forEach(function (a) {
    a.addEventListener('click', function () {
      if (menu.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  // Scroll-spy for active nav link
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
  var sections = links.map(function (l) { return document.querySelector(l.getAttribute('href')); });
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (l) {
            l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { if (s) spy.observe(s); });

    // Reveal on scroll
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el, i) {
      el.style.setProperty('--d', (i % 3) * 0.08 + 's');
      revealObs.observe(el);
    });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  // Image preview modal (projects & certificates)
  var modalEl = document.getElementById('previewModal');
  var modal = new bootstrap.Modal(modalEl);
  var img = document.getElementById('previewImg');
  var title = document.getElementById('previewTitle');
  document.querySelectorAll('[data-preview]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      img.src = btn.getAttribute('data-preview');
      img.alt = btn.getAttribute('data-caption') || 'Preview';
      title.textContent = btn.getAttribute('data-caption') || 'Preview';
      modal.show();
    });
  });

  // Contact form -> opens the visitor's email app (works on static hosting)
  var form = document.getElementById('contactForm');
  var status = document.getElementById('formStatus');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var fields = ['cName', 'cEmail', 'cMessage'].map(function (id) { return document.getElementById(id); });
    var ok = true;
    fields.forEach(function (f) {
      var valid = f.value.trim() !== '' && (f.type !== 'email' || /^\S+@\S+\.\S+$/.test(f.value));
      f.classList.toggle('is-invalid', !valid);
      if (!valid) ok = false;
    });
    if (!ok) { status.textContent = 'Please fill in the highlighted fields.'; return; }
    var subject = document.getElementById('cSubject').value.trim() || 'Portfolio enquiry from ' + fields[0].value.trim();
    var body = fields[2].value.trim() + '\n\n— ' + fields[0].value.trim() + ' (' + fields[1].value.trim() + ')';
    window.location.href = 'mailto:raziirazin84@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    status.textContent = 'Opening your email app...';
    form.reset();
  });
  form.addEventListener('input', function (e) { e.target.classList.remove('is-invalid'); });
})();
