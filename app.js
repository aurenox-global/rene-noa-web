(function () {
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var works = [
    { t: 'Bronce I', y: '', tech: 'Bronce a la cera perdida', img: 'assets/img/obra-nuevas/obra-1.jpg', note: 'Pieza única' },
    { t: 'Bronce II', y: '', tech: 'Bronce a la cera perdida', img: 'assets/img/obra-nuevas/obra-2.jpg', note: 'Pieza única' },
    { t: 'Bronce III', y: '', tech: 'Bronce a la cera perdida', img: 'assets/img/obra-nuevas/obra-3.jpg', note: 'Pieza única' },
    { t: 'Bronce IV', y: '', tech: 'Bronce a la cera perdida', img: 'assets/img/obra-nuevas/obra-4.jpg', note: 'Pieza única' },
    { t: 'Bronce V', y: '', tech: 'Bronce a la cera perdida', img: 'assets/img/obra-nuevas/obra-5.jpg', note: 'Pieza única' },
    { t: 'Bronce VI', y: '', tech: 'Bronce a la cera perdida', img: 'assets/img/obra-nuevas/obra-6.jpg', note: 'Pieza única' },
    { t: 'Bronce VII', y: '', tech: 'Bronce a la cera perdida', img: 'assets/img/obra-nuevas/obra-7.jpg', note: 'Pieza única' }
  ];

  var gallery = ['assets/img/galeria/g145.jpg','assets/img/galeria/g129.jpg','assets/img/galeria/g101.jpg','assets/img/galeria/g141.jpg','assets/img/galeria/g008.jpg','assets/img/galeria/g130.jpg','assets/img/galeria/g007.jpg','assets/img/galeria/g131.jpg'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); }

  // rail
  var rail = $('#rail');
  rail.innerHTML = works.map(function (w, i) {
    return '<article class="card" data-reveal style="--d:' + (i % 4) * 0.06 + 's">' +
      '<div class="card__img"><span class="card__no">' + String(i + 1).padStart(2, '0') + '</span>' +
      '<img src="' + esc(w.img) + '" alt="' + esc(w.t) + '" loading="lazy"></div>' +
      '<h3>' + esc(w.t) + '</h3><p>' + esc(w.tech) + (w.y ? ' · ' + w.y : '') + '</p>' +
      (w.note ? '<small>' + esc(w.note) + '</small>' : '') + '</article>';
  }).join('');

  var cardW = function () { var c = $('.card', rail); return c ? c.getBoundingClientRect().width + 18 : 320; };
  $('#next').addEventListener('click', function () { rail.scrollBy({ left: cardW() * 2, behavior: 'smooth' }); });
  $('#prev').addEventListener('click', function () { rail.scrollBy({ left: -cardW() * 2, behavior: 'smooth' }); });

  // masonry
  var grid = $('#masonry');
  grid.innerHTML = gallery.map(function (g, i) {
    return '<button data-i="' + i + '" aria-label="Ampliar imagen ' + (i + 1) + '"><img src="' + esc(g) + '" alt="Obra de René Alejandro Noa" loading="lazy"></button>';
  }).join('') + '<a class="gallery__more" href="galeria.html"><img src="assets/img/galeria/g032.jpg" alt="" loading="lazy"><span>Ver más</span><small>55 imágenes</small></a>';

  // lightbox
  var lb = $('#lightbox'), lbImg = $('#lbImg'), lbCount = $('#lbCount'), idx = 0, isOpen = false;
  function show(i) {
    idx = (i + gallery.length) % gallery.length;
    lbImg.src = gallery[idx];
    lbCount.textContent = (idx + 1) + ' / ' + gallery.length;
  }
  function openLb(i) { show(i); isOpen = true; lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
  function closeLb() { isOpen = false; lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  grid.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) openLb(parseInt(b.dataset.i, 10) || 0); });
  $('#lbClose').addEventListener('click', closeLb);
  $('#lbPrev').addEventListener('click', function () { show(idx - 1); });
  $('#lbNext').addEventListener('click', function () { show(idx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (!isOpen) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });

  // menu
  var menu = $('#menu');
  function setMenu(open) { menu.classList.toggle('is-open', open); document.body.style.overflow = open ? 'hidden' : ''; }
  $('#burger').addEventListener('click', function () { setMenu(true); });
  $('#menuClose').addEventListener('click', function () { setMenu(false); });
  $$('#menu a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  // nav compact
  var nav = $('#nav');
  function onScrollNav() { nav.classList.toggle('is-compact', window.scrollY > 40); }
  window.addEventListener('scroll', onScrollNav, { passive: true });
  onScrollNav();

  // reveal
  var els = $$('.shop__head, .section__head, .matter__head, .hero__foot, .statement h2, .card, .step, .row, .tl, .expo, .press a, .about__body > *, .faq__list details, .contact h2, .contact .note, .contact__sub, .contact__links, .rail__nav');
  els.forEach(function (el, i) { if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', ''); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('is-in'); });
  }
  // red de seguridad: revela lo que ya está en pantalla sin depender del observer
  function revealInView() {
    var vh = window.innerHeight || 0;
    els.forEach(function (el) {
      if (el.classList.contains('is-in')) return;
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.95 && r.bottom > 0) el.classList.add('is-in');
    });
  }
  window.addEventListener('scroll', revealInView, { passive: true });
  setTimeout(revealInView, 900);
  setTimeout(function () { els.forEach(function (el) { el.classList.add('is-in'); }); }, 7000);

  // parallax
  var px = $$('[data-parallax]');
  function onParallax() {
    var vh = window.innerHeight;
    px.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var sp = parseFloat(el.dataset.parallax) || .08;
      var off = (r.top + r.height / 2 - vh / 2) * -sp;
      el.style.transform = 'translate3d(0,' + off.toFixed(2) + 'px,0)';
    });
  }
  window.addEventListener('scroll', onParallax, { passive: true });
  window.addEventListener('resize', onParallax);
  onParallax();

  // process sticky
  var steps = $$('.step'), figs = $$('.process__media figure');
  function setStep(i) {
    steps.forEach(function (s, k) { s.classList.toggle('is-on', k === i); });
    figs.forEach(function (f, k) { f.classList.toggle('is-on', k === i); });
  }
  if ('IntersectionObserver' in window) {
    var pio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) setStep(parseInt(en.target.dataset.step, 10) || 0);
      });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
    steps.forEach(function (s) { pio.observe(s); });
  }
  setStep(0);

  // parallax suave del collage con el puntero
  var stage = $('.hero__stage');
  var cards = $$('.hero__card');
  if (stage && cards.length && window.matchMedia('(hover:hover)').matches) {
    stage.addEventListener('mousemove', function (e) {
      var cx = (e.clientX / window.innerWidth - .5);
      var cy = (e.clientY / window.innerHeight - .5);
      cards.forEach(function (c, i) {
        var d = (i % 2 ? -1 : 1) * (6 + i * 2);
        c.style.transform = 'translate3d(' + (cx * d).toFixed(1) + 'px,' + (cy * d).toFixed(1) + 'px,0)';
      });
    });
    stage.addEventListener('mouseleave', function () {
      cards.forEach(function (c) { c.style.transform = ''; });
    });
  }

  $('#year').textContent = new Date().getFullYear();
  if (window.applyLang) window.applyLang(window.__LANG);

  var only = new URLSearchParams(location.search).get('only');
  if (only) {
    $$('main > section').forEach(function (s) { if (s.id !== only) s.style.display = 'none'; });
  }

  var to = new URLSearchParams(location.search).get('to');
  if (to) {
    var target = document.getElementById(to);
    if (target) setTimeout(function () { window.scrollTo(0, target.getBoundingClientRect().top + window.scrollY - 80); }, 500);
  }
})();
