/* ============================================================
   Sitio personal — Natalia Edith Mejía Bautista
   Sin dependencias: idioma, tema, navegación activa y reveals.
   ============================================================ */
(function () {
  'use strict';

  var root = document.documentElement;
  var STORE_LANG = 'nm-lang';
  var STORE_THEME = 'nm-theme';

  /* ---------- almacenamiento tolerante (modo privado) ---------- */
  function write(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* no-op */ }
  }

  /* ---------- idioma ---------- */
  /* El script en <head> ya fijó data-lang antes del primer pintado;
     `persist` sólo es verdadero cuando el cambio lo hace la persona. */
  function setLang(lang, persist) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    document.title = lang === 'en'
      ? 'Natalia Edith Mejía Bautista — Mathematician'
      : 'Natalia Edith Mejía Bautista — Matemática';
    if (persist) { write(STORE_LANG, lang); }
  }

  setLang(root.getAttribute('data-lang') === 'en' ? 'en' : 'es', false);

  var langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', function () {
      setLang(root.getAttribute('data-lang') === 'es' ? 'en' : 'es', true);
      stampDate();
    });
  }

  /* ---------- tema ---------- */
  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    write(STORE_THEME, theme);
  }

  var themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  }

  /* ---------- fecha de la portada y año del pie, al modo de \today ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) { yearEl.textContent = String(new Date().getFullYear()); }

  var todayEl = document.getElementById('today');
  function stampDate() {
    if (!todayEl) { return; }
    var lang = root.getAttribute('data-lang') === 'en' ? 'en-GB' : 'es-MX';
    try {
      todayEl.textContent = new Date().toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric' });
    } catch (e) {
      todayEl.textContent = String(new Date().getFullYear());
    }
  }
  stampDate();

  /* ---------- sombra del encabezado al desplazar ---------- */
  var header = document.getElementById('siteHeader');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- sección activa en la navegación ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        navLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (section) { spy.observe(section); });
  }

  /* ---------- aparición progresiva de bloques ---------- */
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealables = document.querySelectorAll(
    '.section-title, .figura, .cuadro, .profile-text, .statement, .card, .pub, .talks li, ' +
    '.project, .tl-item, .awards li, .schools li, .skill-group, .contact-grid'
  );

  if (reduceMotion || !('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(revealables, function (el) { el.classList.add('is-visible'); });
  } else {
    var revealer = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .06 });

    Array.prototype.forEach.call(revealables, function (el) { revealer.observe(el); });
  }
})();
