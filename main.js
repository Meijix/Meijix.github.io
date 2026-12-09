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
      window.dispatchEvent(new Event('resize'));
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

  /* ---------- la línea de tiempo de la trayectoria ----------
     Escribe --crecer entre 0 y 1 según cuánto se ha recorrido de la
     figura; el CSS lo reparte entre el trazo de la flecha y la aparición
     de cada hito. Termina de dibujarse cuando la figura llega al centro
     de la pantalla, no cuando sale: si no, nunca se vería completa. */
  var ruta = document.getElementById('rutaFig');
  if (ruta) {
    if (reduceMotion) {
      ruta.style.setProperty('--crecer', '1');
    } else {
      var pintarRuta = function () {
        var caja = ruta.getBoundingClientRect();
        var alto = window.innerHeight || document.documentElement.clientHeight;
        var recorrido = (alto - caja.top) / (alto * 0.55 + caja.height * 0.45);
        var t = Math.max(0, Math.min(1, recorrido));
        ruta.style.setProperty('--crecer', t.toFixed(3));
      };

      var pendiente = false;
      var alDesplazar = function () {
        if (pendiente) { return; }
        pendiente = true;
        window.requestAnimationFrame(function () { pendiente = false; pintarRuta(); });
      };
      window.addEventListener('scroll', alDesplazar, { passive: true });
      window.addEventListener('resize', alDesplazar, { passive: true });
      pintarRuta();
    }
  }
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


  /* ============================================================
     Fondos vivos: el complejo simplicial de la portada y el campo
     de glifos del pie. Los dos se dibujan en un <canvas>, se pausan
     cuando salen de la pantalla y, con movimiento reducido, quedan
     como una imagen quieta.
     ============================================================ */
  var GLIFOS = ['□', '◇', '¬', '∧', '∨', '→', '⊢', '⊨', 'φ', 'ψ', 'Kₐ', 'B_b', 'K_c'];

  function lienzo(canvas, alDibujar) {
    var ctx = canvas.getContext('2d');
    var estado = { w: 0, h: 0, raton: null, visible: true, t0: performance.now() };
    function medir() {
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      estado.w = canvas.clientWidth; estado.h = canvas.clientHeight;
      canvas.width = Math.round(estado.w * dpr); canvas.height = Math.round(estado.h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (estado.alMedir) { estado.alMedir(); }
      if (reduceMotion) { alDibujar(ctx, estado, 4); }
    }
    var zona = canvas.parentNode;
    zona.addEventListener('pointermove', function (e) {
      var r = canvas.getBoundingClientRect();
      estado.raton = { x: e.clientX - r.left, y: e.clientY - r.top };
    });
    zona.addEventListener('pointerleave', function () { estado.raton = null; });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { estado.visible = es[0].isIntersecting; }).observe(canvas);
    }
    window.addEventListener('resize', medir);
    estado.iniciar = function () {
      medir();
      if (reduceMotion) { return; }
      (function cuadro(ahora) {
        if (estado.visible) { alDibujar(ctx, estado, (ahora - estado.t0) / 1000); }
        window.requestAnimationFrame(cuadro);
      })(performance.now());
    };
    return estado;
  }

  /* ---------- el complejo simplicial vivo ---------- */
  var malla = document.getElementById('malla');
  if (malla) {
    var V = [], T = [];
    var letras = document.querySelectorAll('.nombre, .entrada, .etiqueta, .afiliacion, .busca');
    var em = lienzo(malla, function (x, e, t) {
      var w = e.w, h = e.h;
      /* Los colores salen de las variables del tema: la portada se invierte en oscuro. */
      var cs = window.getComputedStyle(malla), col = function (n) { return cs.getPropertyValue(n).trim(); };
      var cLinea = col('--malla-linea'), cVert = col('--malla-vertice'), cVec = col('--malla-vecino'),
          cSel = col('--malla-sel'), cTenue = col('--malla-tenue'), cTexto = col('--malla-texto'), cGlifo = col('--malla-glifo');
      x.clearRect(0, 0, w, h);
      /* Sin ratón, un punto pasea por la mitad derecha. */
      var M = e.raton || { x: w * 0.72 + Math.cos(t * 0.45) * w * 0.16, y: h * 0.48 + Math.sin(t * 0.7) * h * 0.22 };
      var i, v, k;
      for (i = 0; i < V.length; i++) {
        v = V[i];
        var X = v.bx + Math.sin(t * 0.6 + v.ph) * 6, Y = v.by + Math.cos(t * 0.5 + v.ph) * 6;
        var dx = X - M.x, dy = Y - M.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
        if (d < 170) { var f = (1 - d / 170) * 24; X += dx / d * f; Y += dy / d * f; }
        v.x = X; v.y = Y; v.d = d;
      }
      /* El triángulo que contiene al cursor. */
      var sel = -1;
      for (k = 0; k < T.length && sel < 0; k++) {
        if (dentro(M, V[T[k][0]], V[T[k][1]], V[T[k][2]])) { sel = k; }
      }
      /* Detrás del nombre el lima no se leería: ahí el triángulo va en lavanda. */
      var base = malla.getBoundingClientRect(), bajoTexto = false;
      for (i = 0; i < letras.length && !bajoTexto; i++) {
        var r = letras[i].getBoundingClientRect();
        bajoTexto = M.x > r.left - base.left - 24 && M.x < r.right - base.left + 24 && M.y > r.top - base.top - 24 && M.y < r.bottom - base.top + 24;
      }
      var vec = sel >= 0 ? T[sel] : [];
      for (k = 0; k < T.length; k++) {
        var tri = T[k], comp = 0;
        for (i = 0; i < 3; i++) { if (vec.indexOf(tri[i]) >= 0) { comp++; } }
        if (k === sel || comp === 2) {
          x.fillStyle = k === sel ? (bajoTexto ? cTenue : cSel) : cVec;
          x.beginPath(); x.moveTo(V[tri[0]].x, V[tri[0]].y); x.lineTo(V[tri[1]].x, V[tri[1]].y); x.lineTo(V[tri[2]].x, V[tri[2]].y); x.fill();
        }
      }
      x.strokeStyle = cLinea; x.lineWidth = 1; x.beginPath();
      for (k = 0; k < T.length; k++) {
        x.moveTo(V[T[k][0]].x, V[T[k][0]].y); x.lineTo(V[T[k][1]].x, V[T[k][1]].y); x.lineTo(V[T[k][2]].x, V[T[k][2]].y); x.closePath();
      }
      x.stroke();
      /* Los vértices; los cercanos al cursor se rotulan con fórmulas. */
      x.font = '12px "JetBrains Mono", monospace';
      for (i = 0; i < V.length; i++) {
        v = V[i];
        x.fillStyle = cVert;
        x.beginPath(); x.arc(v.x, v.y, 1.8, 0, 6.3); x.fill();
        if (v.d < 190 && vec.indexOf(i) < 0) {
          x.fillStyle = 'rgba(' + cGlifo + ',' + (0.85 * (1 - v.d / 190)).toFixed(2) + ')';
          x.fillText(v.g, v.x + 6, v.y - 5);
        }
      }
      if (sel >= 0 && !bajoTexto) {
        x.font = 'italic 16px Fraunces, Georgia, serif'; x.fillStyle = cTexto;
        for (i = 0; i < 3; i++) { x.fillText('abc'.charAt(i), V[vec[i]].x + 7, V[vec[i]].y - 7); }
      }
    });
    em.alMedir = function () {
      var sp = em.w < 640 ? 64 : 82, cols = Math.ceil(em.w / sp) + 2, rows = Math.ceil(em.h / sp) + 2, i, j;
      V = []; T = [];
      for (j = 0; j < rows; j++) {
        for (i = 0; i < cols; i++) {
          var r1 = azar(i * 12.99 + j * 78.23), r2 = azar(i * 39.3 + j * 11.1);
          V.push({ bx: (i - 0.5) * sp + (r1 - 0.5) * sp * 0.7, by: (j - 0.5) * sp + (r2 - 0.5) * sp * 0.7,
                   ph: r1 * 6.28, x: 0, y: 0, d: 1e4, g: GLIFOS[Math.floor(r2 * GLIFOS.length)] });
        }
      }
      for (j = 0; j < rows - 1; j++) {
        for (i = 0; i < cols - 1; i++) {
          var a = j * cols + i, b = a + 1, c = a + cols, d = c + 1;
          if ((i + j) % 2) { T.push([a, b, d], [a, d, c]); } else { T.push([a, b, c], [b, d, c]); }
        }
      }
    };
    em.iniciar();
  }

  function azar(s) { var v = Math.sin(s) * 43758.5453; return v - Math.floor(v); }
  function dentro(p, a, b, c) {
    function s(u, v, w) { return (u.x - w.x) * (v.y - w.y) - (v.x - w.x) * (u.y - w.y); }
    var d1 = s(p, a, b), d2 = s(p, b, c), d3 = s(p, c, a);
    return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
  }

  /* ---------- el campo de glifos de la cabecera y del pie ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('canvas.glifos'), function (glifos) {
    var C = [], cel = 24;
    var eg = lienzo(glifos, function (x, e, t) {
      var w = e.w, h = e.h;
      x.clearRect(0, 0, w, h);
      var gs = window.getComputedStyle(glifos), gBase = gs.getPropertyValue('--g-base').trim() || '243, 236, 223',
          gCerca = gs.getPropertyValue('--g-cerca').trim() || '201, 184, 255', gTema = gs.getPropertyValue('--g-tema').trim() || '204, 255, 58';
      x.font = '13px "JetBrains Mono", monospace'; x.textAlign = 'center'; x.textBaseline = 'middle';
      var M = e.raton || { x: w * 0.75 + Math.cos(t * 0.4) * w * 0.15, y: h * 0.5 + Math.sin(t * 0.6) * h * 0.3 };
      for (var i = 0; i < C.length; i++) {
        var c = C[i], px = c.i * cel + cel / 2, py = c.j * cel + cel / 2;
        var ola = Math.sin(px * 0.006 - py * 0.004 - t * 1.2);
        var d = Math.sqrt((px - M.x) * (px - M.x) + (py - M.y) * (py - M.y)), cerca = Math.max(0, 1 - d / 150);
        if (cerca > 0.15 && Math.random() < 0.15) { c.ch = GLIFOS[Math.floor(Math.random() * 10)]; }
        else if (cerca < 0.05 && Math.random() < 0.01) { c.ch = '·'; }
        var al = Math.max(0.07 + Math.max(0, ola - 0.75) * 0.5, cerca * 0.9);
        x.fillStyle = 'rgba(' + (cerca > 0.55 ? gTema : cerca > 0 ? gCerca : gBase) + ',' + al + ')';
        x.fillText(c.ch, px, py);
      }
    });
    eg.alMedir = function () {
      C = [];
      var cols = Math.ceil(eg.w / cel), rows = Math.ceil(eg.h / cel);
      for (var j = 0; j < rows; j++) { for (var i = 0; i < cols; i++) { C.push({ i: i, j: j, ch: azar(i * 7.7 + j * 3.1) < 0.1 ? GLIFOS[Math.floor(azar(i + j * 9.3) * 10)] : '·' }); } }
    };
    eg.iniciar();
  });

  /* ---------- figuras animadas ----------
     Las animaciones van en SMIL dentro de cada SVG. Aquí sólo se pausan
     fuera de pantalla y se reanudan al entrar; con movimiento reducido se
     quedan quietas en el instante más legible (data-quieto, en segundos). */
  Array.prototype.forEach.call(document.querySelectorAll('svg.dia-viva'), function (svg) {
    if (!svg.pauseAnimations) { return; }
    if (reduceMotion) {
      svg.pauseAnimations();
      svg.setCurrentTime(parseFloat(svg.getAttribute('data-quieto')) || 0);
      return;
    }
    svg.pauseAnimations();
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { svg.unpauseAnimations(); } else { svg.pauseAnimations(); }
      }, { threshold: 0.2 }).observe(svg);
    } else {
      svg.unpauseAnimations();
    }
  });

  /* ---------- el trazo lima se dibuja detrás de «Mejía» ---------- */
  var marcas = document.querySelectorAll('.marca-anim');
  window.setTimeout(function () {
    Array.prototype.forEach.call(marcas, function (el) { el.classList.add('marcada'); });
  }, reduceMotion ? 0 : 450);

  /* ---------- la etiqueta de la portada se descifra al cargar ---------- */
  if (!reduceMotion) {
    Array.prototype.forEach.call(document.querySelectorAll('.portada .etiqueta'), function (el) {
      var fin = el.textContent, n = 0;
      var id = window.setInterval(function () {
        n++;
        el.textContent = fin.split('').map(function (ch, i) {
          return (i < n || ch === ' ') ? ch : GLIFOS[Math.floor(Math.random() * 10)];
        }).join('');
        if (n > fin.length) { window.clearInterval(id); }
      }, 26);
    });
  }

  /* Le dice al script del <head> que todo quedó cableado, para que no
     dispare su red de seguridad a los 4 segundos. */
  root.setAttribute('data-js', 'listo');
})();
