/* handwerk-gewerke.js: Station „gewerke“ (Helfer S, Neubau Schauraum 09.12.2026; ruhiger neu 10.12., S2). Ohne three.js.
   Der Besucher tippt sein Gewerk an. Die Wahl gilt für die ganze Seite (bauplan.md Abschnitt 4):
     document.documentElement.dataset.hwGewerk = id
     document.dispatchEvent(new CustomEvent('hw-gewerk', { detail: { id: id, quelle: 'gewerke' } }))
   Kommt die Wahl von woanders (Hero: Thema am Haus, Station nutzen), wird sie hier übernommen. Eigene Ereignisse werden ignoriert.
   Die Texte je Gewerk stehen als data-Attribute an den Knöpfen (aus st_gewerke.py), hier steht kein Inhalt doppelt. */
(function () {
  'use strict';
  var QUELLE = 'gewerke';
  /* andere Namen, die ein Hero-Thema tragen könnte, auf unsere Kennungen */
  var GLEICH = { solar: 'elektro', strom: 'elektro', fassade: 'maler', farbe: 'maler', dachstuhl: 'zimmerer', zimmerei: 'zimmerer', holzbau: 'carport',
    terrasse: 'boden', heizung: 'bad', sanitaer: 'bad', tueren: 'fenster', tuer: 'fenster', fliese: 'fliesen', galabau: 'garten', schreiner: 'tischler',
    metallbau: 'metall', geruestbau: 'geruest', schornsteinfeger: 'schornstein', maurer: 'bau', notdienst: 'schaden', fehlt: 'anderes' };

  HW.station('gewerke', function (el, HW) {
    var feld = el.querySelector('[data-hw-gw]');
    var knoepfe = Array.prototype.slice.call(el.querySelectorAll('[data-hw-gewerk]'));
    var antwort = el.querySelector('[data-hw-gw-antwort]'), satz = el.querySelector('[data-hw-gw-satz]');
    var nennen = el.querySelector('[data-hw-gw-nennen]');
    var aktuell = null;

    function knopf(id) { for (var i = 0; i < knoepfe.length; i++) if (knoepfe[i].getAttribute('data-hw-gewerk') === id) return knoepfe[i]; return null; }
    function kennung(id) { id = String(id || '').toLowerCase(); if (knopf(id)) return id; return GLEICH[id] && knopf(GLEICH[id]) ? GLEICH[id] : null; }

    /* Eine Zeile Rückmeldung (10.12.): positiv, kurz. Nur Dach/Zimmerer und „Anderes Gewerk“ bekommen einen Knopf. */
    function zeige(id, bewegt) {
      var k = knopf(id); if (!k) return;
      aktuell = id;
      knoepfe.forEach(function (b) { b.setAttribute('aria-pressed', b === k ? 'true' : 'false'); });
      feld.setAttribute('data-hw-gw-gewaehlt', id);
      var dz = id === 'dach' || id === 'zimmerer';
      if (dz) feld.setAttribute('data-hw-gw-dz', ''); else feld.removeAttribute('data-hw-gw-dz');
      var fuer = HW.esc(k.getAttribute('data-hw-gw-fuer'));
      // Leon R4 (10.12. spät): kein Satz, der nur sagt, was man ohnehin sieht. Rückmeldung nur, wo es einen Weg gibt (Dach und Holz, anderes Gewerk).
      if (id === 'anderes') satz.innerHTML = 'Auch für <b>dein Gewerk</b> baue ich die passende Website. Schreib mir kurz, was du machst.';
      else if (dz) satz.innerHTML = 'Für <b>' + fuer + '</b> gibt es eine eigene Seite mit Beispielen rund um Dach und Holz.';
      else satz.textContent = '';
      antwort.hidden = !dz && id !== 'anderes';
      nennen.hidden = id !== 'anderes';
      if (bewegt && !HW.ruhig()) {
        antwort.classList.remove('hw-gw-neu'); void antwort.offsetWidth; antwort.classList.add('hw-gw-neu');
      }
    }

    function waehle(id) {
      zeige(id, true);
      document.documentElement.dataset.hwGewerk = id;
      document.dispatchEvent(new CustomEvent('hw-gewerk', { detail: { id: id, quelle: QUELLE } }));
      HW.ereignis('Gewerk gewählt', id, el);
    }

    el.addEventListener('click', function (e) {
      var k = e.target.closest ? e.target.closest('[data-hw-gewerk]') : null;
      if (!k || !el.contains(k)) return;
      waehle(k.getAttribute('data-hw-gewerk'));
    });

    document.addEventListener('hw-gewerk', function (e) {
      var d = e.detail || {};
      if (d.quelle === QUELLE) return;
      var id = kennung(d.id);
      if (id && id !== aktuell) zeige(id, true);
    });

    // schon oben im Hero gewählt? Dann übernehmen (ohne Bewegung)
    var schon = kennung(document.documentElement.dataset.hwGewerk);
    if (schon) zeige(schon, false);
  });
})();
