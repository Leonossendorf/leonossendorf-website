/* handwerk-gewerke.js: Station „gewerke“ (Helfer S, Neubau Schauraum 09.12.2026). Ohne three.js.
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
    var text = el.querySelector('.hw-gw-antwort-text');
    var marke = el.querySelector('[data-hw-gw-marke]'), satz = el.querySelector('[data-hw-gw-satz]');
    var weiter = el.querySelector('[data-hw-gw-weiter]'), nennen = el.querySelector('[data-hw-gw-nennen]');
    var aktuell = null;

    function knopf(id) { for (var i = 0; i < knoepfe.length; i++) if (knoepfe[i].getAttribute('data-hw-gewerk') === id) return knoepfe[i]; return null; }
    function kennung(id) { id = String(id || '').toLowerCase(); if (knopf(id)) return id; return GLEICH[id] && knopf(GLEICH[id]) ? GLEICH[id] : null; }

    function zeige(id, bewegt) {
      var k = knopf(id); if (!k) return;
      aktuell = id;
      knoepfe.forEach(function (b) { b.setAttribute('aria-pressed', b === k ? 'true' : 'false'); });
      feld.setAttribute('data-hw-gw-gewaehlt', id);
      if (id === 'dach' || id === 'zimmerer') feld.setAttribute('data-hw-gw-dz', ''); else feld.removeAttribute('data-hw-gw-dz');
      var fuer = k.getAttribute('data-hw-gw-fuer'), fragt = k.getAttribute('data-hw-gw-fragt'), haus = k.getAttribute('data-hw-gw-haus');
      if (id === 'anderes') {
        marke.textContent = 'Dein Gewerk fehlt in der Liste';
        satz.innerHTML = 'Dann baue ich die Website trotzdem für dich: mit den Fragen, die <b>du</b> deinen Kunden stellst. Schreib mir kurz, was du machst.';
      } else {
        marke.textContent = haus ? 'Oben am Haus: ' + haus : 'Dein Gewerk';
        satz.innerHTML = 'Für <b>' + HW.esc(fuer) + '</b> baue ich die Website, die deine Kunden nach ' + HW.esc(fragt) + ' fragt.';
      }
      nennen.hidden = id !== 'anderes';
      weiter.firstChild.nodeValue = id === 'anderes' ? 'So kann die Anfrage aussehen ' : 'So kommt die Anfrage bei dir an ';
      if (bewegt && !HW.ruhig()) {
        text.classList.remove('hw-gw-neu'); void text.offsetWidth; text.classList.add('hw-gw-neu');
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
