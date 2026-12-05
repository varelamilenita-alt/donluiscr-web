/* Decoración de Navidad — Restaurante Don Luis
   Se muestra solo del 1 de diciembre al 2 de enero (hora de Costa Rica) y se apaga sola.
   Para verla fuera de temporada: agregar ?navidad=1 a la dirección. */
(function () {
  var p = {};
  new Intl.DateTimeFormat('en-US', { timeZone: 'America/Costa_Rica', month: 'numeric', day: 'numeric' })
    .formatToParts(new Date()).forEach(function (x) { p[x.type] = +x.value; });
  var forzar = /[?&]navidad=1\b/.test(location.search);
  var temporada = p.month === 12 || (p.month === 1 && p.day <= 2);
  if (!temporada && !forzar) return;

  var ORO = '#d9ab4e', ORO_CL = '#f2d776', VINO = '#672F32', BOSQUE = '#394238';
  var NS = 'http://www.w3.org/2000/svg';
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var css = document.createElement('style');
  css.textContent =
    '.nav-guirnalda{position:absolute;left:0;right:0;top:100%;height:46px;pointer-events:none;overflow:visible}' +
    '.nav-guirnalda svg{display:block;width:100%;height:46px;overflow:visible}' +
    '.nav-brillo{animation:navBrillo 3.6s ease-in-out infinite}' +
    '@keyframes navBrillo{0%,100%{opacity:.35}50%{opacity:1}}' +
    '.nav-estrellas{position:absolute;inset:0;pointer-events:none;z-index:1}' +
    '.nav-estrellas svg{position:absolute;overflow:visible}' +
    '@media (prefers-reduced-motion: reduce){.nav-brillo{animation:none;opacity:.8}}';
  document.head.appendChild(css);

  function el(tag, attrs) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }
  function estrella(cx, cy, r, color) {
    var a = r * 0.28;
    return el('path', {
      d: 'M' + cx + ' ' + (cy - r) + ' L' + (cx + a) + ' ' + (cy - a) + ' L' + (cx + r) + ' ' + cy +
         ' L' + (cx + a) + ' ' + (cy + a) + ' L' + cx + ' ' + (cy + r) + ' L' + (cx - a) + ' ' + (cy + a) +
         ' L' + (cx - r) + ' ' + cy + ' L' + (cx - a) + ' ' + (cy - a) + 'Z',
      fill: color
    });
  }

  /* 1. Guirnalda: un hilo dorado en curvas que cuelga del encabezado, con esferas pequeñas */
  var header = document.querySelector('header');
  if (header) {
    var caja = document.createElement('div');
    caja.className = 'nav-guirnalda';
    caja.setAttribute('aria-hidden', 'true');
    header.appendChild(caja);

    var dibujar = function () {
      var W = header.clientWidth, paso = W < 700 ? 92 : 132, caida = W < 700 ? 9 : 12;
      var n = Math.max(3, Math.round(W / paso)); paso = W / n;
      var svg = el('svg', { viewBox: '0 0 ' + W + ' 46', 'aria-hidden': 'true', focusable: 'false' });
      var d = 'M0 1';
      for (var i = 0; i < n; i++) d += ' Q' + (i * paso + paso / 2) + ' ' + (1 + caida * 2) + ' ' + ((i + 1) * paso) + ' 1';
      svg.appendChild(el('path', { d: d, fill: 'none', stroke: ORO, 'stroke-width': '1', opacity: '.75' }));
      var colores = [ORO, VINO, BOSQUE];
      for (var j = 0; j < n; j++) {
        var x = j * paso + paso / 2, y = 1 + caida, largo = (j % 3 === 1) ? 13 : 8;
        svg.appendChild(el('line', { x1: x, y1: y, x2: x, y2: y + largo, stroke: ORO, 'stroke-width': '.8', opacity: '.7' }));
        if (j % 4 === 2) {
          var s = estrella(x, y + largo + 5, 5.5, ORO);
          if (!quieto) { s.setAttribute('class', 'nav-brillo'); s.style.animationDelay = (j * 0.7) + 's'; }
          svg.appendChild(s);
        } else {
          var c = colores[j % 3], cy = y + largo + 4.5;
          svg.appendChild(el('circle', { cx: x, cy: cy, r: 4.5, fill: c, stroke: c === ORO ? ORO_CL : ORO, 'stroke-width': '1' }));
          svg.appendChild(el('circle', { cx: x - 1.4, cy: cy - 1.5, r: 1.2, fill: '#fff', opacity: '.55' }));
        }
        /* lucecitas doradas a lo largo del hilo */
        var lx = j * paso + paso * 0.22, ly = 1 + caida * 2 * 0.22 * (1 - 0.22) * 2;
        var luz = el('circle', { cx: lx, cy: ly, r: 1.6, fill: ORO_CL });
        if (!quieto) { luz.setAttribute('class', 'nav-brillo'); luz.style.animationDelay = (j * 0.45) + 's'; }
        svg.appendChild(luz);
      }
      caja.innerHTML = '';
      caja.appendChild(svg);
    };
    dibujar();
    var t; addEventListener('resize', function () { clearTimeout(t); t = setTimeout(dibujar, 150); });
  }

  /* 2. Unas pocas estrellitas doradas que titilan en la portada oscura */
  var portada = document.querySelector('.hero, .portada');
  if (portada) {
    var capa = document.createElement('div');
    capa.className = 'nav-estrellas';
    capa.setAttribute('aria-hidden', 'true');
    var puntos = [[6, 7, 4.5], [21, 4, 3], [93, 7, 4.5], [85, 15, 3], [71, 4, 3.5], [96, 28, 3]];
    puntos.forEach(function (q, i) {
      var tam = q[2] * 2 + 4;
      var svg = el('svg', { width: tam, height: tam, viewBox: '0 0 ' + tam + ' ' + tam });
      svg.style.left = q[0] + '%'; svg.style.top = q[1] + '%';
      var s = estrella(tam / 2, tam / 2, q[2], ORO_CL);
      if (!quieto) { s.setAttribute('class', 'nav-brillo'); s.style.animationDelay = (i * 0.6) + 's'; }
      svg.appendChild(s);
      capa.appendChild(svg);
    });
    portada.appendChild(capa);
  }

  /* 3. El trineo de Santa: cruza volando por arriba de la foto de portada (solo en la página de inicio) */
  var hero = document.querySelector('.hero');
  if (hero) {
    var css2 = document.createElement('style');
    css2.textContent =
      '.nav-trineo{position:absolute;left:0;top:clamp(52px,9%,90px);width:clamp(200px,30vw,330px);z-index:2;pointer-events:none;' +
        'transform:translateX(-110%);animation:navVuelo 30s linear 1.5s infinite}' +
      '.nav-trineo svg{display:block;width:100%;height:auto;animation:navBote 1.6s ease-in-out infinite alternate;' +
        'filter:drop-shadow(0 1px 2px rgba(0,0,0,.7)) drop-shadow(0 0 6px rgba(242,215,118,.35))}' +
      '@keyframes navVuelo{0%{transform:translateX(-110%) translateY(10px)}45%{transform:translateX(calc(100vw + 10%)) translateY(-14px)}100%{transform:translateX(calc(100vw + 10%)) translateY(-14px)}}' +
      '@keyframes navBote{from{transform:translateY(0)}to{transform:translateY(-5px)}}' +
      '@media (prefers-reduced-motion: reduce){.nav-trineo{animation:none;transform:none;left:auto;right:4%;width:200px}.nav-trineo svg{animation:none}}';
    document.head.appendChild(css2);
    var vuela = document.createElement('div');
    vuela.className = 'nav-trineo';
    vuela.setAttribute('aria-hidden', 'true');
    vuela.innerHTML = '<svg viewBox="28 -12 268 92" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M118 52 Q150 40 186 42 Q212 42 234 34" fill="none" stroke="#f2d776" stroke-width="1.1"/><g transform="translate(170,30)"><path d="M6 17 L-1 22 L-5 20 M9 18 L3 25 L-1 24" fill="none" stroke="#6e4326" stroke-width="2"/><path d="M26 17 L33 23 L37 22 M23 18 L29 25 L33 25" fill="none" stroke="#6e4326" stroke-width="2"/><path d="M1.5 12 L-3 9" stroke="#6e4326" stroke-width="2.2"/><ellipse cx="16" cy="14" rx="15" ry="6.2" fill="#c58f5e" stroke="#f2d776" stroke-width=".7"/><path d="M27 11 L34 2 L38 3 L33 13 Z" fill="#c58f5e"/><ellipse cx="38" cy="2.5" rx="5" ry="3" transform="rotate(-15 38 2.5)" fill="#c58f5e" stroke="#f2d776" stroke-width=".6"/><path d="M35 0 L32 -8 M33.3 -4 L29 -6 M36.5 -0.5 L37 -9 M36.8 -5 L40 -8" fill="none" stroke="#f2d776" stroke-width="1.2"/><path d="M24 8 Q28 9 31 6" fill="none" stroke="#c0392f" stroke-width="1.6"/></g><g transform="translate(224,20)"><path d="M6 17 L-1 22 L-5 20 M9 18 L3 25 L-1 24" fill="none" stroke="#6e4326" stroke-width="2"/><path d="M26 17 L33 23 L37 22 M23 18 L29 25 L33 25" fill="none" stroke="#6e4326" stroke-width="2"/><path d="M1.5 12 L-3 9" stroke="#6e4326" stroke-width="2.2"/><ellipse cx="16" cy="14" rx="15" ry="6.2" fill="#c58f5e" stroke="#f2d776" stroke-width=".7"/><path d="M27 11 L34 2 L38 3 L33 13 Z" fill="#c58f5e"/><ellipse cx="38" cy="2.5" rx="5" ry="3" transform="rotate(-15 38 2.5)" fill="#c58f5e" stroke="#f2d776" stroke-width=".6"/><circle cx="44" cy="1.6" r="2" fill="#e5483b"/><path d="M35 0 L32 -8 M33.3 -4 L29 -6 M36.5 -0.5 L37 -9 M36.8 -5 L40 -8" fill="none" stroke="#f2d776" stroke-width="1.2"/><path d="M24 8 Q28 9 31 6" fill="none" stroke="#c0392f" stroke-width="1.6"/></g><path d="M40 74 L120 74 Q132 74 134 64" fill="none" stroke="#f2d776" stroke-width="2.4"/><path d="M40 74 Q30 74 32 66" fill="none" stroke="#f2d776" stroke-width="2.4"/><path d="M58 74 L60 66 M104 74 L102 66" fill="none" stroke="#f2d776" stroke-width="1.8"/><path d="M50 40 Q44 22 58 20 Q72 20 68 40 Z" fill="#4d6b4a" stroke="#f2d776" stroke-width=".8"/><path d="M56 21 L60 15 L63 21" fill="none" stroke="#f2d776" stroke-width="1.4"/><path d="M76 58 L74 38 Q76 30 86 30 Q96 30 98 40 L100 58 Z" fill="#c8302c"/><path d="M75 46 L99 46" stroke="#2a2420" stroke-width="3"/><rect x="84" y="44" width="5" height="4" fill="none" stroke="#f2d776" stroke-width="1"/><path d="M95 40 Q106 40 114 44" fill="none" stroke="#c8302c" stroke-width="3"/><circle cx="115" cy="44.5" r="2" fill="#fbf4e6"/><circle cx="88" cy="24" r="6.3" fill="#f1c9a5"/><path d="M82 25 Q84 36 89 35 Q95 34 94.5 25 Q90 28 82 25 Z" fill="#fbf4e6"/><path d="M82 20 Q86 9 98 12 Q101 13 100 17 L94 18 Z" fill="#c8302c"/><path d="M81.5 20.5 Q88 17.5 94.5 18.5" fill="none" stroke="#fbf4e6" stroke-width="2.4"/><circle cx="101" cy="16" r="2.4" fill="#fbf4e6"/><path d="M46 66 L118 66 Q128 64 128 52 Q128 46 122 46 Q118 47 119 52 L112 58 L58 58 L50 40 L44 40 Z" fill="#7d2a31" stroke="#f2d776" stroke-width="1.2"/><path d="M60 62 L108 62" stroke="#f2d776" stroke-width=".8" opacity=".7"/></svg>';
    hero.appendChild(vuela);
  }

  /* 4. Toques en el resto de la página: acebo junto a los títulos pequeños, estrellitas en las
        secciones oscuras y un "Felices fiestas" en el pie */
  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  var css3 = document.createElement('style');
  css3.textContent =
    '.nav-acebo{display:inline-block;width:2.6em;height:1.7em;vertical-align:-.45em;margin-right:.5em}' +
    '.nav-estrellas-sec{position:absolute;inset:0;pointer-events:none;z-index:1;overflow:hidden}' +
    '.nav-estrellas-sec svg{position:absolute;overflow:visible}' +
    '.nav-fiestas{display:flex;flex-direction:column;align-items:center;gap:.5rem;color:' + ORO_CL + ';' +
      'font-size:.78rem;font-weight:600;letter-spacing:.24em;text-transform:uppercase}' +
    '.nav-fiestas svg{width:40px;height:51px}';
  document.head.appendChild(css3);

  var acebo = '<svg class="nav-acebo" viewBox="0 0 32 21" aria-hidden="true" focusable="false">' +
    '<path d="M15 12 C11 4 4 3 1 6 C4 7 3 10 6 10 C5 13 9 14 10 12 C11 14 14 14 15 12 Z" fill="#4d6b4a" stroke="#2f4430" stroke-width=".6"/>' +
    '<path d="M17 12 C21 4 28 3 31 6 C28 7 29 10 26 10 C27 13 23 14 22 12 C21 14 18 14 17 12 Z" fill="#4d6b4a" stroke="#2f4430" stroke-width=".6"/>' +
    '<circle cx="13.5" cy="14.5" r="2.6" fill="#c8302c"/><circle cx="18.5" cy="14.5" r="2.6" fill="#c8302c"/>' +
    '<circle cx="16" cy="18" r="2.6" fill="#b02a27"/><circle cx="12.8" cy="13.7" r=".8" fill="#fff" opacity=".6"/></svg>';
  document.querySelectorAll('.eyebrow, .eyebrow-sec').forEach(function (e) {
    if (e.closest('.hero') || e.querySelector('.nav-acebo')) return;
    e.insertAdjacentHTML('afterbegin', acebo);
  });

  document.querySelectorAll('section.oscuro, section.con-fondo, .franja, .cierre, .cita').forEach(function (sec, k) {
    if (sec.classList.contains('hero')) return;
    if (getComputedStyle(sec).position === 'static') sec.style.position = 'relative';
    var capa = document.createElement('div');
    capa.className = 'nav-estrellas-sec';
    capa.setAttribute('aria-hidden', 'true');
    [[3, 10, 5.5], [96, 8, 6], [92, 30, 4], [6, 82, 4.5]].forEach(function (q, i) {
      var tam = q[2] * 2 + 4, svg = el('svg', { width: tam, height: tam, viewBox: '0 0 ' + tam + ' ' + tam });
      svg.style.left = q[0] + '%'; svg.style.top = q[1] + '%';
      var s = estrella(tam / 2, tam / 2, q[2], ORO_CL);
      if (!quieto) { s.setAttribute('class', 'nav-brillo'); s.style.animationDelay = ((i + k) * 0.7) + 's'; }
      svg.appendChild(s); capa.appendChild(svg);
    });
    sec.appendChild(capa);
  });

  var pie = document.querySelector('footer .pie');
  if (pie) {
    pie.insertAdjacentHTML('afterbegin',
      '<div class="nav-fiestas"><svg viewBox="0 0 30 38" aria-hidden="true" focusable="false">' +
      '<path d="M15 4 L24 17 H19 L27 28 H3 L11 17 H6 Z" fill="none" stroke="' + ORO + '" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<path d="M13 28 H17 V33 H13 Z" fill="' + ORO + '"/>' +
      '<circle cx="12" cy="20" r="1.5" fill="#c8302c"/><circle cx="18" cy="23" r="1.5" fill="' + ORO_CL + '"/><circle cx="15" cy="13" r="1.3" fill="#c8302c"/>' +
      '</svg><span>' + (en ? 'Happy holidays!' : '¡Felices fiestas!') + '</span></div>');
    var est = estrella(15, 3, 3.2, ORO_CL);
    if (!quieto) est.setAttribute('class', 'nav-brillo');
    pie.querySelector('.nav-fiestas svg').appendChild(est);
  }
})();