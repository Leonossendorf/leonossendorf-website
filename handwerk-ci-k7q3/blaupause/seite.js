/* Blaupause: verdrahtet Hero, Menü und die Beispiel-Station. Dädalus-Mock 09.12.2026 */
(function () {
  'use strict';
  var $ = function (s, w) { return (w || document).querySelector(s); };

  /* Blattrand mit Feldeinteilung (wie auf echten Plänen) */
  document.querySelectorAll('.rahmen').forEach(function (r) {
    var h = '', i;
    for (i = 1; i <= 8; i++) h += '<i class="o" style="left:' + (i * 12.5 - 6.25) + '%">' + i + '</i>';
    for (i = 0; i < 5; i++) h += '<i class="l" style="top:' + (i * 20 + 10) + '%">' + 'ABCDE'[i] + '</i>';
    r.innerHTML = h;
  });

  /* Menü */
  var mk = $('.menue'), lade = $('#lade');
  if (mk) {
    mk.addEventListener('click', function () { var auf = lade.hidden; lade.hidden = !auf; mk.setAttribute('aria-expanded', auf); mk.setAttribute('aria-label', auf ? 'Menü schließen' : 'Menü öffnen'); });
    lade.addEventListener('click', function (e) { if (e.target.closest('a')) { lade.hidden = true; mk.setAttribute('aria-expanded', false); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { lade.hidden = true; mk.setAttribute('aria-expanded', false); } });
  }

  if (!window.THREE || !window.BP || !BP.buehne) return;

  /* Hero */
  var hero = $('#hero'), platz = $('#bp-hero');
  if (hero && platz) {
    var dz = hero.hasAttribute('data-dz');
    var B = BP.buehne(platz, {
      lupe: true, zeiger: hero, modell: BP.haus({ dz: dz }), label: 'Bauplan eines Hauses mit Carport. In der Lupe ist das fertige Haus zu sehen.',
      az: dz ? -30 : 38, el: dz ? 38 : 24, fov: 24,
      sicht: function (W, H) { return W / H > 1.15 ? (dz ? 33 : 36.5) * Math.max(1, 1.45 / (W / H)) : (dz ? 19 : 21.5); },
      versatz: function (W, H) { return W / H > 1.15 ? [dz ? 0.17 : 0.18, dz ? -0.035 : -0.02] : [0, dz ? 0.08 : 0.062]; },
      radius: function (W, H) { return W / H > 1.15 ? Math.max(120, Math.min(200, W * 0.126)) : Math.min(100, W * 0.25); },
      onAnsicht: function (az) { var e = $('#st-ansicht'); if (e) e.textContent = Math.round(az) + '°'; },
      onZustand: function (z) {
        var e = $('#st-stand'); if (e) e.textContent = z === 'gebaut' ? 'gebaut' : 'Plan';
        $('#bauen span').textContent = z === 'gebaut' ? 'Zurück zum Plan' : (dz ? 'Eindecken' : 'Bauen');
      }
    });
    if (B) {
      $('#bauen').addEventListener('click', function () { B.bauen(); });
      hero.querySelectorAll('[data-dreh]').forEach(function (k) { k.addEventListener('click', function () { B.dreh(+k.getAttribute('data-dreh')); }); });
      window.BPHero = B;
    }
  }

  /* Station: Carport-Planer. Die Auswahl baut das Modell wirklich um, die Maßkette misst mit. */
  var sp = $('#bp-station');
  if (sp) {
    var breite = 4;
    var S = BP.buehne(sp, {
      modell: BP.carport({ breite: breite }), label: 'Carport als 3D-Modell, drehbar', az: 34, el: 17, fov: 24,
      sicht: function (W, H) { return W > 500 ? (8.6 + breite * 0.95) * Math.max(1, 1.25 / (W / H)) : 7.4 + breite * 0.85; },
      versatz: function (W, H) { return W > 500 ? [-0.03, 0.0] : [0, 0.17]; }, eigendrehung: 0.05
    });
    if (S) {
      var zeige = function () { $('#z-teile').textContent = S.holzteile; $('#z-breite').textContent = BP.de(breite) + ' m'; };
      zeige();
      var hin = $('#st-hinweis');
      $('.knopf.weiter').addEventListener('click', function () { hin.hidden = false; $('#st-schritt').textContent = 'Frage 2 von 5'; });
      $('.zurueck').addEventListener('click', function () { hin.hidden = true; $('#st-schritt').textContent = 'Frage 1 von 5'; });
      document.querySelectorAll('input[name=breite]').forEach(function (r) {
        r.addEventListener('change', function () { breite = +r.value; S.laden(BP.carport({ breite: breite })); zeige(); });
      });
    }
  }
})();
