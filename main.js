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

  /* ---------- botones de copiar BibTeX ----------
     El texto del botón vive en atributos data-* porque es la única cadena
     del sitio que no puede duplicarse con data-lang-block: es contenido de
     un botón que además cambia al confirmar. */
  function textoBoton(btn, ok) {
    var lang = root.getAttribute('data-lang') === 'en' ? 'en' : 'es';
    return btn.getAttribute('data-' + lang + (ok ? '-ok' : '')) || '';
  }

  var botones = document.querySelectorAll('[data-copiar]');
  Array.prototype.forEach.call(botones, function (btn) {
    btn.textContent = textoBoton(btn, false);

    btn.addEventListener('click', function () {
      var pre = btn.parentNode.querySelector('pre');
      if (!pre) { return; }
      var texto = pre.textContent;

      var confirmar = function () {
        btn.setAttribute('data-ok', '');
        btn.textContent = textoBoton(btn, true);
        window.setTimeout(function () {
          btn.removeAttribute('data-ok');
          btn.textContent = textoBoton(btn, false);
        }, 1800);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(texto).then(confirmar, function () { seleccionar(pre); });
      } else {
        seleccionar(pre);
      }
    });
  });

  /* Sin API de portapapeles (http, navegador viejo) al menos dejamos el
     bloque seleccionado para que baste con Cmd+C. */
  function seleccionar(pre) {
    try {
      var rango = document.createRange();
      rango.selectNodeContents(pre);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(rango);
    } catch (e) { /* no-op */ }
  }

  /* Los botones también cambian de idioma al pulsar ES/EN. */
  if (langToggle) {
    langToggle.addEventListener('click', function () {
      Array.prototype.forEach.call(botones, function (btn) {
        btn.textContent = textoBoton(btn, btn.hasAttribute('data-ok'));
      });
    });
  }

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

  /* ---------- el alcanfor de la trayectoria ----------
     Escribe --crecer entre 0 y 1 según cuánto de la sección se ha
     recorrido; el CSS reparte ese número entre el trazo de las ramas,
     la escala de las copas y la aparición de las bellotas.
     El árbol termina de crecer cuando la figura llega al centro de la
     pantalla, no cuando sale: si no, nunca se vería completo. */
  var arbol = document.getElementById('arbolFig');
  if (arbol) {
    if (reduceMotion) {
      arbol.style.setProperty('--crecer', '1');
    } else {
      var pintarArbol = function () {
        var caja = arbol.getBoundingClientRect();
        var alto = window.innerHeight || document.documentElement.clientHeight;
        /* 0 cuando la copa asoma por abajo; 1 cuando la figura ya está
           centrada en la pantalla. */
        var recorrido = (alto - caja.top) / (alto * 0.55 + caja.height * 0.45);
        var t = Math.max(0, Math.min(1, recorrido));
        arbol.style.setProperty('--crecer', t.toFixed(3));
      };

      var pendiente = false;
      var alDesplazar = function () {
        if (pendiente) { return; }
        pendiente = true;
        window.requestAnimationFrame(function () { pendiente = false; pintarArbol(); });
      };
      window.addEventListener('scroll', alDesplazar, { passive: true });
      window.addEventListener('resize', alDesplazar, { passive: true });
      pintarArbol();
    }
  }
  var revealables = document.querySelectorAll(
    '.section-title, .figura, .cuadro, .profile-text, .statement, .card, .pub, .talks li, ' +
    '.novedades li, ' +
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

  /* Le dice al script del <head> que todo quedó cableado, para que no
     dispare su red de seguridad a los 4 segundos. */
  root.setAttribute('data-js', 'listo');
})();
