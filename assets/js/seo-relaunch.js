/* /website-ueberarbeiten/ (tools/seo_relaunch.py): Schieber vorher/nachher und das Adressfeld im Einstieg.
   Ohne JavaScript bleibt alles lesbar: Der Schieber steht in der Mitte, statt des Adressfelds gibt es einen Knopf zum Formular. */
(function () {
  'use strict';
  var html = document.documentElement;
  function ruhig() { return html.classList.contains('ruhig') || (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches); }

  /* ---------- Schieber: Ziehen mit Maus oder Finger direkt auf dem Bild, Tastatur über den Regler.
     Es wird nur verschoben (transform), höchstens einmal pro Bild neu gezeichnet. ---------- */
  [].slice.call(document.querySelectorAll('[data-rl-schieber]')).forEach(function (s) {
    var regler = s.querySelector('input[type=range]'), gezeigt = false, ziel = +regler.value, wartet = false, zieht = null;
    function setze(v) {
      ziel = Math.max(0, Math.min(100, v));
      if (wartet) return; wartet = true;
      requestAnimationFrame(function () { wartet = false; s.style.setProperty('--pos', ziel.toFixed(2) + '%'); regler.value = ziel; });
    }
    function ausZeiger(e) { var r = s.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; }
    regler.addEventListener('input', function () { gezeigt = true; setze(+regler.value); });
    s.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      gezeigt = true; zieht = e.pointerId;
      if (e.pointerType === 'mouse') { e.preventDefault(); setze(ausZeiger(e)); s.setPointerCapture(e.pointerId); s.classList.add('zieht'); }
    });
    s.addEventListener('pointermove', function (e) {
      if (zieht !== e.pointerId) return;
      if (e.pointerType !== 'mouse' && !s.hasPointerCapture(e.pointerId)) { s.setPointerCapture(e.pointerId); s.classList.add('zieht'); }
      setze(ausZeiger(e));
    });
    function los(e) { if (zieht === e.pointerId) { zieht = null; s.classList.remove('zieht'); } }
    s.addEventListener('pointerup', los); s.addEventListener('pointercancel', los);
    /* Einmal ruhig vorführen, sobald der Schieber zu sehen ist: erst fast nur vorher, dann zur Mitte */
    if ('IntersectionObserver' in window && !ruhig()) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting || gezeigt) return;
          io.disconnect();
          var start = performance.now() + 500, von = 94, bis = 42;
          (function schritt(t) {
            if (gezeigt) return;
            var p = Math.max(0, Math.min(1, (t - start) / 1800)), w = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2, v = von + (bis - von) * w;
            s.style.setProperty('--pos', v.toFixed(2) + '%'); regler.value = v;
            if (p < 1) requestAnimationFrame(schritt);
          })(performance.now());
        });
      }, { threshold: .5 });
      io.observe(s);
    }
  });

  /* ---------- Adressfeld: trägt die Adresse ins Formular unten ein und springt dorthin ---------- */
  [].slice.call(document.querySelectorAll('[data-rl-adresse]')).forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var adr = (f.querySelector('input').value || '').trim(), ziel = document.getElementById('anfrage');
      var nachricht = document.getElementById('f1-nachricht');
      if (adr && nachricht && nachricht.value.indexOf(adr) < 0) {
        nachricht.value = 'Meine jetzige Website: ' + adr + (nachricht.value ? '\n' + nachricht.value : '');
      }
      if (!ziel) return;
      ziel.scrollIntoView({ behavior: ruhig() ? 'auto' : 'smooth', block: 'start' });
      var name = document.getElementById('f1-name');
      if (name) setTimeout(function () { name.focus({ preventScroll: true }); }, ruhig() ? 0 : 700);
    });
  });
})();
