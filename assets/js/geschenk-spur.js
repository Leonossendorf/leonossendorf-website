/* Geschenk-Seiten für Engelshove: Anschluss an die Lichtwerk-Spur (23.12.2026)
   Seiten: /lichtwerk/engelshove/ („Zwei Linien“) und /lichtwerk/engelshove-licht/ („Ein Licht“).
   Die Spur selbst (lichtwerk-spur.js, dieselbe wie bei Krumme und Dücker) bleibt unverändert. Sie erkennt Stationen, Start, Ton und Bühne an
   Merkmalen der Lichtwerk-Seiten. Diese Datei gibt den Geschenk-Seiten genau diese Merkmale, mehr nicht. Sie sendet selbst nichts und speichert nichts.
   Einbinden VOR der Spur, beide mit defer:
     <script src="/assets/js/geschenk-spur.js" defer></script><script src="/assets/js/lichtwerk-spur.js" defer></script>
   Voraussetzung in der Seite: <main data-lw-kunde="…">, die Sätze als <section data-zeit="von,bis">, der Startknopf mit data-zl-start oder data-el-start.
   Auswertung: /statistik/, Bereich „Lichtwerk-Einladungen“ (die Seite erscheint dort unter ihrem Ordnernamen).
   Zuordnen: einen Zusatz an den Link hängen, zum Beispiel ?k=jochen. Er steht in der Auswertung und in der Melde-Mail als Kürzel. */
(function () {
  'use strict';
  var doc = document, html = doc.documentElement, haupt = doc.querySelector('main[data-lw-kunde]');
  if (!haupt) return;
  var d3 = /(^|\s)(zl|el)-3d(\s|$)/.test(html.className);
  if (d3) html.classList.add('lw-3d');                         /* ohne 3D stehen die Sätze untereinander: Dann misst die Spur selbst, welcher in der Bildmitte steht */

  /* Stationen: jeder Satz ist eine. Der Name ist seine Nummer und der Anfang seines Textes, damit er in der Auswertung lesbar ist. */
  var saetze = [].slice.call(haupt.querySelectorAll('section[data-zeit]'));
  saetze.forEach(function (s, i) {
    s.classList.add('lw-st');
    if (!s.getAttribute('data-lw-ort')) s.setAttribute('data-lw-ort', (i < 9 ? '0' : '') + (i + 1) + ' ' + (s.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 44));
  });

  /* Start: das Antippen am Anfang (startet Bild und Ton) */
  var start = doc.querySelector('[data-zl-start],[data-el-start]');
  if (start) start.setAttribute('data-lw-los', '');

  function takt() {
    if (d3) {
      for (var i = 0; i < saetze.length; i++) {
        var st = getComputedStyle(saetze[i]), da = st.visibility !== 'hidden' && parseFloat(st.opacity) > .5;
        if (da !== saetze[i].classList.contains('lw-da')) saetze[i].classList.toggle('lw-da', da);
      }
    }
    /* die 3D-Bühne zeigt ihr erstes Bild. Nicht schon im ersten Durchgang melden: Die Spur startet erst nach dieser Datei und würde es sonst nicht als Schritt sehen. */
    if (laeuft && !html.classList.contains('lw-bereit') && /(^|\s)(zl|el)-bereit(\s|$)/.test(html.className)) html.classList.add('lw-bereit');
    var KW = window.KW, ton = false;
    try { ton = !!(KW && KW.laeuft && !(KW.stumm && KW.stumm())); } catch (e) {}
    if (ton !== html.classList.contains('lw-ton-an')) html.classList.toggle('lw-ton-an', ton);
  }
  var laeuft = false;
  takt();
  laeuft = true;
  setInterval(takt, 250);
})();
