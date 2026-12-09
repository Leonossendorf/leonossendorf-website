/* handwerk-nutzen.js: Station „nutzen“ (Helfer S, Neubau Schauraum 09.12.2026; S2 10.12.; S3 10.12. abends). Ohne three.js.
   Je Gewerk steht ein fertiger „Fall“ im HTML (aus st_nutzen.py): Telefonat, dieselbe Anfrage auf der Website (Handy, grobe Schätzung),
   das helle Blatt und drei Vorteile.
   Gewechselt wird über die Wand in „gewerke“ (Ereignis) oder die kleine Auswahl „Beispiel für [Gewerk]“ hier.
   Dieses Skript zeigt den Fall des gewählten Gewerks. Das alte Blatt geht, das neue wird aufgelegt (bei „Bewegung aus“ ohne Bewegung).
   Gewähltes Gewerk (bauplan.md Abschnitt 4): html[data-hw-gewerk] und Ereignis 'hw-gewerk' { id, quelle }. Eigene Quelle: 'nutzen'. */
(function () {
  'use strict';
  var QUELLE = 'nutzen';
  var GLEICH = { solar: 'elektro', strom: 'elektro', fassade: 'maler', farbe: 'maler', dachstuhl: 'zimmerer', zimmerei: 'zimmerer', holzbau: 'carport',
    terrasse: 'boden', heizung: 'bad', sanitaer: 'bad', tueren: 'fenster', tuer: 'fenster', fliese: 'fliesen', galabau: 'garten', schreiner: 'tischler',
    metallbau: 'metall', geruestbau: 'geruest', schornsteinfeger: 'schornstein', maurer: 'bau', notdienst: 'schaden', fehlt: 'anderes' };

  HW.station('nutzen', function (el, HW) {
    var wahl = el.querySelector('[data-hw-nz-wahl]');
    var faelle = {};
    Array.prototype.forEach.call(el.querySelectorAll('[data-hw-nz-fall]'), function (f) { faelle[f.getAttribute('data-hw-nz-fall')] = f; });
    var wunsch = el.querySelector('[data-hw-nz-wunsch]');
    var aktuell = el.getAttribute('data-hw-nz-start');
    var uhr = 0, uhr2 = 0;

    function kennung(id) { id = String(id || '').toLowerCase(); if (faelle[id]) return id; return GLEICH[id] && faelle[GLEICH[id]] ? GLEICH[id] : null; }
    function name(id) { var o = wahl && wahl.querySelector('option[value="' + id + '"]'); return o ? o.textContent : ''; }

    function zeige(id, bewegt) {
      if (!faelle[id]) return;
      if (wahl && wahl.value !== id) wahl.value = id;
      if (wunsch) wunsch.setAttribute('data-hw-wunsch', wunsch.getAttribute('data-hw-nz-wunsch') + (id !== 'anderes' ? ' Mein Gewerk: ' + name(id) + '.' : ''));
      if (id === aktuell) return;
      var alt = faelle[aktuell], neu = faelle[id];
      aktuell = id;
      clearTimeout(uhr); clearTimeout(uhr2);
      Object.keys(faelle).forEach(function (n) { faelle[n].classList.remove('hw-nz-neu', 'hw-nz-geht'); if (faelle[n] !== alt && faelle[n] !== neu) faelle[n].hidden = true; });
      function auflegen() {
        if (alt) { alt.hidden = true; alt.classList.remove('hw-nz-geht'); }
        neu.hidden = false;
        if (bewegt && !HW.ruhig()) {
          neu.classList.add('hw-nz-neu');
          uhr2 = setTimeout(function () { neu.classList.remove('hw-nz-neu'); }, 1400);
        }
      }
      if (bewegt && !HW.ruhig() && alt && !alt.hidden) { alt.classList.add('hw-nz-geht'); uhr = setTimeout(auflegen, 160); }
      else auflegen();
    }

    if (wahl) wahl.addEventListener('change', function () {
      var id = wahl.value;
      zeige(id, true);
      document.documentElement.dataset.hwGewerk = id;
      document.dispatchEvent(new CustomEvent('hw-gewerk', { detail: { id: id, quelle: QUELLE } }));
      HW.ereignis('Nutzen: Gewerk', id, el);
    });

    document.addEventListener('hw-gewerk', function (e) {
      var d = e.detail || {};
      if (d.quelle === QUELLE) return;
      var id = kennung(d.id);
      if (id) zeige(id, true);
    });

    var schon = kennung(document.documentElement.dataset.hwGewerk);
    if (schon) zeige(schon, false);
  });
})();
