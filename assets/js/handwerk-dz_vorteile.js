/* handwerk-dz_vorteile.js: „Mehr fertige Anfragen. Weniger Leergespräche.“ (Unterseite Dachdecker und Zimmerer, Neubau Schauraum, Helfer C, 09.12.2026)
   Fünf Punkte am Anfrage-Blatt. Antippen eines Punkts (oder der Stelle) öffnet genau dessen Erklärung direkt daneben (Computer: rechts neben
   dem Blatt auf gleicher Höhe, Handy: unter der Stelle). Zu Beginn ist Punkt 1 offen, die übrigen Punkte pulsieren dreimal sanft
   (nicht bei „Bewegung aus“). Tastatur: Tab erreicht die Punkte, Enter/Leertaste öffnet. Kein 3D, kein Scroll-Listener.
   Ohne Skript (data-hw-v-js="aus") stehen alle Erklärungen unter ihren Stellen. */
(function () {
  'use strict';

  HW.station('dz_vorteile', function (el, HW) {
    var aktiv = 0;
    function setze(n, nutzer) {
      if (n === aktiv) return;
      aktiv = n;
      Array.prototype.forEach.call(el.querySelectorAll('[data-hw-v-stelle]'), function (s) {
        var an = +s.getAttribute('data-hw-v-stelle') === n;
        s.classList.toggle('hw-v-an', an);
        var m = s.querySelector('[data-hw-v-marke]'); if (m) m.setAttribute('aria-expanded', String(an));
      });
      if (!nutzer) return;
      el.setAttribute('data-hw-v-tipp', '');
      HW.ereignis('Vorteile: Punkt', String(n), el);
      // Handy: die Erklärung steht unter der Stelle; ist sie nicht ganz im Bild, sanft nachrücken
      var notiz = el.querySelector('[data-hw-v-notiz="' + n + '"]');
      if (notiz && window.matchMedia && matchMedia('(max-width: 999.98px)').matches) {
        setTimeout(function () {
          var r = notiz.getBoundingClientRect(), h = window.innerHeight;
          if (r.bottom > h - 16 || r.top < 0) notiz.scrollIntoView({ block: 'nearest', behavior: HW.ruhig() ? 'auto' : 'smooth' });
        }, 30);
      }
    }
    el.setAttribute('data-hw-v-js', 'an');
    setze(1, false);

    el.addEventListener('click', function (e) {
      var t = e.target;
      if (t.closest('a')) {
        var a = t.closest('.hw-st-dz_vorteile-zu');
        if (a) {
          var id = (a.getAttribute('href') || '').slice(1), st = document.getElementById(id);
          HW.ereignis('Vorteile: Ausprobieren', id, el);
          if (st) { e.preventDefault(); st.scrollIntoView({ block: 'start', behavior: HW.ruhig() ? 'auto' : 'smooth' }); if (history.replaceState) history.replaceState(null, '', '#' + id); }
        }
        return;
      }
      var s = t.closest('[data-hw-v-stelle]');
      if (s && el.contains(s) && !t.closest('.hw-st-dz_vorteile-notiz')) setze(+s.getAttribute('data-hw-v-stelle'), true);
    });
    /* Maus über einer Stelle zeigt die Erklärung (nur mit Maus; Antippen reicht am Handy) */
    if (window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches) {
      el.addEventListener('mouseover', function (e) {
        var s = e.target.closest && e.target.closest('[data-hw-v-stelle]');
        if (s && el.contains(s) && !e.target.closest('.hw-st-dz_vorteile-notiz')) setze(+s.getAttribute('data-hw-v-stelle'), true);
      });
    }
    el.addEventListener('focusin', function (e) {
      var m = e.target.closest && e.target.closest('[data-hw-v-marke]');
      if (m) setze(+m.getAttribute('data-hw-v-marke'), true);
    });
  });
})();
