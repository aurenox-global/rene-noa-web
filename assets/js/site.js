/* RENÉ NOA — interacciones */
(function () {
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ONLY = new URLSearchParams(location.search).get('only');
  if (ONLY && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
    var st = document.createElement('style');
    st.textContent = '.hero,.marquee,.contact,.footer{display:none!important}main>section{display:none!important}#' + ONLY + '{display:block!important;padding-top:90px}';
    document.head.appendChild(st);
  }
  document.getElementById('year').textContent = new Date().getFullYear();

  /* apertura */
  var opening = $('#opening');
  var seen = sessionStorage.getItem('noa-opened');
  function finishOpening() {
    document.documentElement.classList.add('is-ready');
    document.body.classList.remove('is-locked');
  }
  if (reduce || seen) {
    opening.classList.add('is-hidden');
    finishOpening();
  } else {
    document.body.classList.add('is-locked');
    setTimeout(function () { opening.classList.add('is-done'); }, 1250);
    setTimeout(function () {
      opening.classList.add('is-hidden');
      finishOpening();
      sessionStorage.setItem('noa-opened', '1');
    }, 2500);
  }

  /* nav */
  var nav = $('#nav');

  var lastY = 0, ticking = false;
  function onScrollNav() {
    var y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 30);
    if (y > 420 && y > lastY + 6) nav.classList.add('is-hidden');
    else if (y < lastY - 6 || y < 200) nav.classList.remove('is-hidden');
    lastY = y;
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { requestAnimationFrame(onScrollNav); ticking = true; }
  }, { passive: true });
  onScrollNav();

  /* menú */
  var menu = $('#menu');
  var openBtn = $('#menuOpen');
  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    openBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('is-locked', open);
  }
  openBtn.addEventListener('click', function () { setMenu(true); });
  $('#menuClose').addEventListener('click', function () { setMenu(false); });
  $$('#menu a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  /* reveal */
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      e.target.classList.remove('will-reveal');
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }) : null;

  function observe(el, delay) {
    if (!el) return;
    if (!io) { el.classList.add('is-in'); return; }
    if (delay) el.style.setProperty('--d', delay + 's');
    io.observe(el);
  }

  // Las secciones nunca arrancan ocultas: la animación se aplica solo
  // a lo que está por debajo de la pantalla y el usuario va a descubrir.
  var primed = false;
  function primeReveals() {
    if (primed || !io) return;
    primed = true;
    var vh = window.innerHeight || 0;
    $$('[data-reveal]:not(.is-in)').forEach(function (el) {
      if (el.classList.contains('will-reveal')) return;
      if (el.getBoundingClientRect().top > vh * 0.95) {
        el.classList.add('will-reveal');
        io.observe(el);
      }
    });
  }
  window.addEventListener('scroll', primeReveals, { passive: true, once: true });
  setTimeout(primeReveals, 1200);

  function revealInView() {
    var vh = window.innerHeight || 0;
    $$('[data-reveal]:not(.is-in)').forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.95 && r.bottom > 0) el.classList.add('is-in');
    });
  }
  window.addEventListener('scroll', revealInView, { passive: true });
  window.addEventListener('hashchange', function () { setTimeout(revealInView, 60); });
  setTimeout(function () {
    $$('[data-reveal]:not(.is-in)').forEach(function (el) { el.classList.add('is-in'); });
  }, 3500);

  /* parallax */
  var px = $$('[data-parallax]');
  function onParallax() {
    var vh = window.innerHeight;
    px.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var speed = parseFloat(el.dataset.parallax) || 0.1;
      var off = (r.top + r.height / 2 - vh / 2) * -speed;
      el.style.setProperty('transform', 'translate3d(0,' + off.toFixed(2) + 'px,0)');
    });
    var aboutImg = $('#aboutImg');
    if (aboutImg) {
      var ra = aboutImg.getBoundingClientRect();
      if (ra.bottom > 0 && ra.top < vh) {
        var p = ra.top / vh;
        aboutImg.style.transform = 'scale(1.15) translate3d(0,' + (p * 26).toFixed(2) + 'px,0)';
      }
    }
    var tl = $('#timeline');
    var bar = $('#timelineBar');
    if (tl && bar) {
      var rt = tl.getBoundingClientRect();
      var total = rt.height;
      var passed = Math.min(Math.max(-rt.top + vh * 0.55, 0), total);
      bar.style.transform = 'scaleY(' + (passed / total).toFixed(4) + ')';
    }
  }
  if (!reduce) {
    var raf = null;
    window.addEventListener('scroll', function () {
      if (raf) return;
      raf = requestAnimationFrame(function () { onParallax(); raf = null; });
    }, { passive: true });
    onParallax();
  }

  /* datos */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }

  var savedLang = '';
  try { savedLang = localStorage.getItem('lang') || ''; } catch (e) {}
  var LANG = (new URLSearchParams(location.search).get('lang') || savedLang || 'es');
  if (LANG !== 'en') LANG = 'es';
  var SITE = null;

  function tr(key) {
    var d = (window.I18N && I18N[LANG]) || {};
    var base = (window.I18N && I18N.es) || {};
    return (d[key] != null ? d[key] : base[key]) || '';
  }

  function applyStatic() {
    document.documentElement.lang = LANG;
    $$('[data-i18n]').forEach(function (el) {
      var v = tr(el.getAttribute('data-i18n'));
      if (v) el.innerHTML = v;
    });
    $$('[data-set-lang]').forEach(function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-set-lang') === LANG);
    });
    document.title = LANG === 'en' ? 'René Alejandro Noa — Sculptor' : 'René Alejandro Noa — Escultor';
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', tr('meta.desc'));
  }

  function setLang(l) {
    LANG = l === 'en' ? 'en' : 'es';
    try { localStorage.setItem('lang', LANG); } catch (e) {}
    applyStatic();
    if (SITE) {
      renderWorks(SITE); renderBio(SITE); renderTimeline(SITE); renderExpos(SITE); renderPress(SITE);
    }
    if (document.body.classList.contains('is-locked')) setMenu(false);
    var u = new URL(location.href);
    if (LANG === 'es') u.searchParams.delete('lang'); else u.searchParams.set('lang', 'en');
    history.replaceState(null, '', u.toString());
  }

  $$('[data-set-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-set-lang')); });
  });
  applyStatic();

  fetch('data/artista.json?v=20261212e')
    .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
    .then(function (data) {
      SITE = data;
      applyStatic();
      renderWorks(data);
      renderGallery(data);
      renderSocial(data);
      renderBio(data);
      renderTimeline(data);
      renderExpos(data);
      renderPress(data);
      renderContact(data);
      onParallax();
      var to = new URLSearchParams(location.search).get('to');
      if (to) {
        var target = document.getElementById(to);
        if (target) setTimeout(function () {
          window.scrollTo(0, target.getBoundingClientRect().top + window.scrollY - 70);
        }, 700);
      }
    })
    .catch(function (err) {
      console.warn('No se pudo cargar data/artista.json', err);
      $('#works').innerHTML = '<p class="eyebrow">Contenido no disponible. Sirve el sitio desde un servidor local o GitHub Pages.</p>';
    });

  function renderWorks(data) {
    var box = $('#works');
    var works = (data.works || []).filter(function (w) { return w.image && !w.hidden; }).slice(0, 10);
    var spans = [7, 5, 5, 7, 7, 5, 5, 7, 6, 6];
    box.innerHTML = works.map(function (w, i) {
      var shape = w.shape === 'wide' ? ' work--wide' : '';
      return '<article class="work' + shape + '" data-reveal style="--span:' + (spans[i] || 6) + ';--ar:' + (w.ratio || 0.8) + ';--d:' + (i * 0.07).toFixed(2) + 's">' +
        '<div class="work__media">' +
          '<span class="work__no">' + String(i + 1).padStart(2, '0') + '</span>' +
          '<img src="' + esc(w.image) + '" alt="' + esc(w.alt || w.title) + '" loading="lazy" decoding="async">' +
        '</div>' +
        '<div class="work__cap">' +
          '<div><h3>' + esc(LANG === 'en' && w.title_en ? w.title_en : w.title) + '</h3>' +
          '<p>' + esc(LANG === 'en' && w.technique_en ? w.technique_en : (w.technique || '')) + (w.detail ? ' · ' + esc(LANG === 'en' && w.detail_en ? w.detail_en : w.detail) : '') + '</p></div>' +
          '<span class="work__year">' + (w.year ? esc(w.year) : '') + '</span>' +
        '</div>' +
      '</article>';
    }).join('');
    $$('.work', box).forEach(function (el, i) { observe(el, (i % 3) * 0.07); });
  }

  function renderBio(data) {
    var box = $('#bio');
    var bio = (LANG === 'en' && data.artist.longBio_en) ? data.artist.longBio_en : (data.artist.longBio || []);
    box.innerHTML = bio.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
    $$('p', box).forEach(function (p, i) {
      p.setAttribute('data-reveal', '');
      p.style.setProperty('--d', (i * 0.05) + 's');
      observe(p);
    });
  }

  function renderTimeline(data) {
    var box = $('#timeline');
    box.innerHTML = '<div class="timeline__bar" id="timelineBar"></div>' + (data.timeline || []).map(function (t) {
      return '<div class="tl" data-reveal>' +
        '<span class="tl__year">' + esc(t.year) + '</span>' +
        '<p class="tl__text">' + esc(LANG === 'en' && t.text_en ? t.text_en : t.text) + '</p>' +
      '</div>';
    }).join('');
    $$('.tl', box).forEach(function (el, i) { observe(el, Math.min(i * 0.03, 0.24)); });
  }

  function renderExpos(data) {
    var box = $('#expos');
    var items = (data.exhibitions || []).slice().sort(function (a, b) { return (b.year || 0) - (a.year || 0); });
    box.innerHTML = items.map(function (e) {
      return '<article class="expo" data-reveal>' +
        '<span class="expo__year">' + (e.year || '—') + '</span>' +
        '<span class="expo__title">' + esc(LANG === 'en' && e.title_en ? e.title_en : e.title) + '</span>' +
        '<span class="expo__venue">' + esc(e.venue) + (e.city ? ', ' + esc(e.city) : '') + '</span>' +
        '<span class="expo__type">' + esc(LANG === 'en' && e.type_en ? e.type_en : e.type) + '</span>' +
      '</article>';
    }).join('');
    $$('.expo', box).forEach(function (el, i) { observe(el, Math.min(i * 0.04, 0.2)); });
  }

  function renderPress(data) {
    var box = $('#press');
    box.innerHTML = (data.press || []).map(function (p) {
      return '<a href="' + esc(p.url) + '" target="_blank" rel="noopener" data-reveal>' +
        '<span><h3>' + esc(LANG === 'en' && p.title_en ? p.title_en : p.title) + '</h3>' +
        '<p>' + esc(p.outlet) + (p.author ? ' · ' + esc(p.author) : '') + '</p></span>' +
        '<small>' + esc(p.date) + '</small>' +
      '</a>';
    }).join('');
    $$('a', box).forEach(function (el, i) { observe(el, Math.min(i * 0.03, 0.18)); });
  }

  function renderGallery(data) {
    var box = $('#gallery');
    var items = (data.gallery || []);
    if (!box || !items.length) return;
    box.innerHTML = items.map(function (g, i) {
      return '<button class="gallery__item" data-i="' + i + '" aria-label="Ampliar imagen ' + (i + 1) + '">' +
        '<img src="' + esc(g.file) + '" alt="' + esc(g.alt || 'Escultura de René Alejandro Noa') + '" loading="lazy" decoding="async">' +
      '</button>';
    }).join('');

    var lb = $('#lightbox'), img = $('#lbImg'), cap = $('#lbCap'), cnt = $('#lbCount');
    var idx = 0, open = false;

    function show(i) {
      idx = (i + items.length) % items.length;
      img.src = items[idx].file;
      img.alt = items[idx].alt || 'Escultura de René Alejandro Noa';
      cap.textContent = 'René Alejandro Noa · ' + String(idx + 1).padStart(2, '0');
      cnt.textContent = (idx + 1) + ' / ' + items.length;
    }
    function openLb(i) {
      show(i); open = true;
      lb.classList.add('is-open');
      lb.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-locked');
    }
    function closeLb() {
      open = false;
      lb.classList.remove('is-open');
      lb.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-locked');
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('.gallery__item');
      if (b) openLb(parseInt(b.dataset.i, 10) || 0);
    });
    $('#lbClose').addEventListener('click', closeLb);
    $('#lbPrev').addEventListener('click', function () { show(idx - 1); });
    $('#lbNext').addEventListener('click', function () { show(idx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', function (e) {
      if (!open) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
    var sx = 0;
    lb.addEventListener('touchstart', function (e) { sx = e.changedTouches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 55) show(idx + (dx < 0 ? 1 : -1));
    }, { passive: true });
    var lbp = new URLSearchParams(location.search).get('lb');
    if (lbp && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
      setTimeout(function () { openLb(parseInt(lbp, 10) || 0); }, 700);
    }
  }

  function renderSocial(data) {
    var c = (data.site && data.site.contact) || {};
    if (c.instagram) {
      var ig = $('[data-instagram]');
      if (ig) { ig.href = c.instagram; ig.hidden = false; }
    }
    if (c.facebook) {
      var fb = $('[data-facebook]');
      if (fb) { fb.href = c.facebook; fb.hidden = false; }
    }
  }

  function renderContact(data) {
    var link = $('[data-contact]');
    var email = data.site && data.site.contact ? data.site.contact.email : null;
    if (email && link) {
      link.href = 'mailto:' + email;
      link.textContent = 'Escribir';
      link.hidden = false;
    }
  }

  /* anchors */
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id.length < 2) return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      var y = el.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    });
  });
})();
