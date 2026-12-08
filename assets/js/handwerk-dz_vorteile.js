/* handwerk-dz_vorteile.js: Station „So kommt eine Anfrage bei dir an.“ (Unterseite Dachdecker und Zimmerer, Dädalus-Helfer 08.12.2026)
   Verbindet die fünf Nummern auf dem Zettel mit den fünf Zeilen: Überfahren (Maus), Fokus oder Antippen hebt beide hervor.
   Antippen scrollt nur, wenn das Gegenstück nicht im Bild ist (am Handy liegen Zettel und Zeilen untereinander).
   „Zur Funktion“ zum Dach-Check springt direkt zum zweiten Teil der Station Dachaufbau, falls es ihn gibt.
   Kein 3D, nichts bewegt sich von selbst. Zustand: data-hw-v-aktiv="1…5" an der Station (Gestaltung in css/dz_vorteile.css). */
(function () {
  'use strict';

  HW.station('dz_vorteile', function (el, HW) {
    var aktiv = 0, fein = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    function setze(n) {
      aktiv = n;
      if (n) el.setAttribute('data-hw-v-aktiv', String(n)); else el.removeAttribute('data-hw-v-aktiv');
      Array.prototype.forEach.call(el.querySelectorAll('[data-hw-v-zeig]'), function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-hw-v-zeig') === String(n) ? 'true' : 'false');
      });
    }
    function imBild(x) {
      var r = x.getBoundingClientRect(), h = window.innerHeight || document.documentElement.clientHeight;
      return r.top >= 0 && r.bottom <= h;
    }
    function zeige(x) {
      if (!x || imBild(x)) return;
      x.scrollIntoView({ block: 'center', behavior: HW.ruhig() ? 'auto' : 'smooth' });
    }
    function nummer(t, attr) { var x = t.closest('[' + attr + ']'); return x ? +x.getAttribute(attr) : 0; }

    /* Antippen / Klicken: Nummer auf dem Zettel -> Zeile, Zeile (oder ihre Nummer) -> Stelle auf dem Zettel */
    el.addEventListener('click', function (e) {
      var t = e.target;
      if (t.closest('[data-hw-v-ziel]') || t.closest('[data-hw-wunsch]')) return;
      var n = nummer(t, 'data-hw-v-marke');
      if (n) { setze(n); zeige(el.querySelector('[data-hw-v-zeile="' + n + '"]')); HW.ereignis('Vorteile: Stelle', String(n), el); return; }
      n = nummer(t, 'data-hw-v-zeile') || nummer(t, 'data-hw-v-stelle');
      if (!n) return;
      setze(n);
      if (t.closest('[data-hw-v-zeile]')) zeige(el.querySelector('[data-hw-v-stelle="' + n + '"]'));
    });
    /* Überfahren mit der Maus: Zeile und Stelle heben sich gegenseitig hervor. Beim Verlassen bleibt die zuletzt gewählte stehen. */
    /* Nur echte Mausbewegung zählt: Scrollt die Seite nach einem Klick unter der ruhenden Maus weg, bleibt die Wahl stehen. */
    var mx = -1, my = -1, sperreBis = 0;
    if (fein) {
      el.addEventListener('mousemove', function (e) {
        var bewegt = Math.abs(e.clientX - mx) + Math.abs(e.clientY - my) > 2;
        mx = e.clientX; my = e.clientY;
        if (!bewegt || Date.now() < sperreBis) return;
        var n = nummer(e.target, 'data-hw-v-zeile') || nummer(e.target, 'data-hw-v-stelle');
        if (n && n !== aktiv) setze(n);
      });
      el.addEventListener('click', function () { sperreBis = Date.now() + (HW.ruhig() ? 200 : 900); }, true);
    }
    /* Tastatur: Fokus in einer Zeile oder auf einer Nummer zeigt die Stelle */
    el.addEventListener('focusin', function (e) {
      var n = nummer(e.target, 'data-hw-v-zeile') || nummer(e.target, 'data-hw-v-stelle');
      if (n && n !== aktiv) setze(n);
    });

    /* „Zur Funktion“: normaler Sprung zur Station; beim Dach-Check gleich zum zweiten Teil der Station Dachaufbau */
    el.addEventListener('click', function (e) {
      var a = e.target.closest('[data-hw-v-ziel]');
      if (!a) return;
      var ziel = a.getAttribute('data-hw-v-ziel'), st = document.getElementById('hw-' + ziel);
      HW.ereignis('Vorteile: Zur Funktion', ziel, el);
      if (!st) return;   // Station fehlt: Browser springt normal
      var genau = ziel === 'dz_schichten' ? st.querySelector('.hw-st-dz_schichten-check') : null;
      if (!genau) return;
      e.preventDefault();
      genau.scrollIntoView({ block: 'start', behavior: HW.ruhig() ? 'auto' : 'smooth' });
      if (history.replaceState) history.replaceState(null, '', '#hw-' + ziel);
      var knopf = genau.querySelector('button, a, [tabindex]');
      if (knopf) setTimeout(function () { try { knopf.focus({ preventScroll: true }); } catch (x) { knopf.focus(); } }, HW.ruhig() ? 0 : 400);
    });
  });
})();
