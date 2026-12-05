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
    var puntos = [[8, 14, 5], [22, 9, 3.5], [91, 12, 4.5], [78, 22, 3], [64, 8, 3.5], [95, 38, 3]];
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
})();
