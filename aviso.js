/* Aviso de cierre del 1.º de enero — Restaurante Don Luis
   La franja sale del 20 de diciembre al 1.º de enero (hora de Costa Rica) y se quita sola el 2.
   También corrige el "Abierto ahora" el 1.º de enero y la noche del 31.
   Para probar otra fecha: ?aviso=1-1 (mes-día), con hora opcional: ?aviso=12-31-22 */
(function () {
  var p = {};
  new Intl.DateTimeFormat('en-US', { timeZone: 'America/Costa_Rica', month: 'numeric', day: 'numeric', hour: 'numeric', hourCycle: 'h23' })
    .formatToParts(new Date()).forEach(function (x) { p[x.type] = +x.value; });
  var prueba = /[?&]aviso=(\d+)-(\d+)(?:-(\d+))?/.exec(location.search);
  if (prueba) { p.month = +prueba[1]; p.day = +prueba[2]; if (prueba[3]) p.hour = +prueba[3]; }

  var esUno = p.month === 1 && p.day === 1;
  if (!esUno && !(p.month === 12 && p.day >= 20)) return;
  var en = (document.documentElement.lang || '').indexOf('en') === 0;

  var titulo, resto;
  if (en) {
    titulo = esUno ? 'We are closed today, January 1.' : 'We will be closed on January 1.';
    resto = esUno ? 'We reopen tomorrow, January 2, at our regular hours. Happy New Year!'
                  : 'We reopen on January 2 at our regular hours.';
  } else {
    titulo = esUno ? 'Hoy, 1.º de enero, estamos cerrados.' : 'El 1.º de enero estaremos cerrados.';
    resto = esUno ? 'Mañana, 2 de enero, abrimos con normalidad. ¡Feliz año nuevo!'
                  : 'El 2 de enero abrimos con normalidad.';
  }

  var css = document.createElement('style');
  css.textContent = '.aviso-cierre{background:#672F32;color:#faf6ef;text-align:center;padding:.75rem 1.2rem;' +
    'font-size:.95rem;font-weight:500;line-height:1.45}.aviso-cierre strong{color:#f2d776;font-weight:600}';
  document.head.appendChild(css);
  var caja = document.createElement('div');
  caja.className = 'aviso-cierre';
  caja.setAttribute('role', 'note');
  var fuerte = document.createElement('strong');
  fuerte.textContent = titulo;
  caja.appendChild(fuerte);
  caja.appendChild(document.createTextNode(' ' + resto));
  document.body.insertBefore(caja, document.body.firstChild);

  /* Estado en vivo: el 1.º está cerrado todo el día; la noche del 31 ya no "abre mañana" */
  var estado = document.getElementById('estado'), txt = document.getElementById('estado-txt');
  if (estado && txt && (esUno || (p.month === 12 && p.day === 31 && p.hour >= 21))) {
    estado.classList.remove('abierto');
    estado.classList.add('cerrado');
    txt.textContent = en ? (esUno ? 'Closed today · opens tomorrow, January 2' : 'Closed now · opens January 2')
                         : (esUno ? 'Hoy cerrado · abre mañana, 2 de enero' : 'Cerrado ahora · abre el 2 de enero');
    estado.hidden = false;
  }
})();
