/* handwerk-dz_weg.js: gemeinsame Leiste der vier Dach-Schritte (Unterseite Dachdecker und Zimmerer, Helfer C 09.12., D2 10.12.2026).
   Geladen über data-hw-braucht="… dz_weg" an jeder Dach-Station (der Kern lädt es genau einmal).
   Tut nur zwei Dinge: schreibt das gemeinsame Haus (HW.haus) in jede Leiste ([data-hw-dz-haus]) und hält es aktuell;
   ein Klick auf einen Schritt oder „Weiter“ scrollt weich (bei „Bewegung aus“ sofort). Kein eigener Scroll-Listener. */
(function () {
  'use strict';
  if (!window.HW || HW.dzWeg) return;
  HW.dzWeg = true;

  function text() { return HW.haus && HW.haus.text ? HW.haus.text() : ''; }
  function schreibe() {
    var t = text(); if (!t) return;
    Array.prototype.forEach.call(document.querySelectorAll('[data-hw-dz-haus]'), function (b) { if (b.textContent !== t) b.textContent = t; });
  }
  schreibe();
  if (HW.haus && HW.haus.beiAenderung) HW.haus.beiAenderung(schreibe);

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.hw-dz-weg-schritt, a.hw-dz-weiter');
    if (!a) return;
    var id = (a.getAttribute('href') || '').slice(1), ziel = id && document.getElementById(id);
    if (!ziel) return;
    e.preventDefault();
    (HW.springe ? HW.springe(ziel) : ziel.scrollIntoView({ block: 'start' }));
    if (history.replaceState) history.replaceState(null, '', '#' + id);
    var h = ziel.querySelector('h2');
    if (h) { if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1'); try { h.focus({ preventScroll: true }); } catch (x) {} }
    if (HW.ereignis) HW.ereignis('Dach: Schritt', id, ziel);
  });
})();
