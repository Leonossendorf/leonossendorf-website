/* /vereine/ (Lumen, 27.12.2026): Greenkeeper-App zum Ausprobieren und der Film des Golfclubs. */
(function () {
  'use strict';
  var html = document.documentElement;
  function ruhig() { return html.classList.contains('ruhig') || html.classList.contains('gross-schrift') || (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches); }

  /* Schalter in der App stellen die Leiste auf der Website um. Ist der Platz zu, sind Cart, Trolley und Bag gesperrt. */
  [].slice.call(document.querySelectorAll('[data-gk-demo]')).forEach(function (d) {
    var schalter = [].slice.call(d.querySelectorAll('[data-gk]')), stand = d.querySelector('[data-gk-stand]');
    function an(name) { return d.querySelector('[data-gk="' + name + '"]').getAttribute('aria-checked') === 'true'; }
    function zeichne(geaendert) {
      var platz = an('platz');
      schalter.forEach(function (s) {
        var name = s.getAttribute('data-gk'), gesperrt = !platz && name !== 'platz' && name !== 'range', frei = an(name) && !gesperrt;
        s.disabled = gesperrt; s.classList.toggle('zu', gesperrt);
        var m = d.querySelector('[data-gk-zeigt="' + name + '"]'); if (!m) return;
        var vorher = m.classList.contains('gk-frei');
        m.classList.toggle('gk-frei', frei);
        if (name === 'platz') m.querySelector('b').textContent = frei ? 'Platz offen' : 'Platz zu';
        if (geaendert && vorher !== frei) { m.classList.remove('neu'); void m.offsetWidth; m.classList.add('neu'); }
      });
      if (geaendert && stand) stand.textContent = 'Zuletzt geändert: gerade eben';
    }
    schalter.forEach(function (s) {
      s.addEventListener('click', function () {
        s.setAttribute('aria-checked', s.getAttribute('aria-checked') === 'true' ? 'false' : 'true'); zeichne(true);
        if (window.lzMerke) window.lzMerke('Platzstatus ' + s.getAttribute('data-gk'));
      });
    });
    zeichne(false);
  });

  /* Film: lädt erst, wenn die Seite fertig ist und er zu sehen ist; steht bei „Bewegung aus“. */
  var v = document.querySelector('video[data-vs-film]');
  if (v && 'IntersectionObserver' in window) {
    v.addEventListener('playing', function () { v.classList.add('laeuft'); });
    var start = function () {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting && !ruhig()) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
          else v.pause();
        });
      }, { threshold: .35 }).observe(v);
    };
    /* erst nach der ersten Regung des Besuchers (Zeiger, Scrollen, Taste): So bremst der Film den Seitenaufbau nicht. */
    var los = false, ev = ['pointermove', 'pointerdown', 'touchstart', 'scroll', 'keydown'];
    var einmal = function () { if (los) return; los = true; ev.forEach(function (n) { window.removeEventListener(n, einmal); }); start(); };
    ev.forEach(function (n) { window.addEventListener(n, einmal, { passive: true }); });
  }
})();
