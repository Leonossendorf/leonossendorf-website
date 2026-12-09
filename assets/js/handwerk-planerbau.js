/* handwerk-planerbau.js: Station „planerbau“ (Helfer S, Neubau Schauraum 09.12.2026; aufgeräumt 10.12., S2). Ohne three.js.
   Links der Planer des gewählten Gewerks: alle Fragen untereinander, Maße schon im Feld, „Meine Empfehlung“ vorausgewählt.
   Rechts das helle Blatt: jede Antwort steht sofort darin (kurz hervorgehoben). Kein „Weiter“, kein „Selbst planen“.
   Die Daten je Gewerk stehen als JSON im HTML (aus st_planerbau.py); das Startbeispiel steht schon fertig im HTML, dieses Skript baut beim Wechsel
   dasselbe HTML neu. Gewähltes Gewerk: html[data-hw-gewerk] und Ereignis 'hw-gewerk' (bauplan.md Abschnitt 4); eigene Quelle 'planerbau'. */
(function () {
  'use strict';
  var QUELLE = 'planerbau';
  var EMPFEHLUNG = 'Meine Empfehlung';
  var GLEICH = { solar: 'elektro', strom: 'elektro', fassade: 'maler', farbe: 'maler', dachstuhl: 'zimmerer', zimmerei: 'zimmerer', holzbau: 'carport',
    terrasse: 'boden', heizung: 'bad', sanitaer: 'bad', tueren: 'fenster', tuer: 'fenster', fliese: 'fliesen', galabau: 'garten', schreiner: 'tischler',
    metallbau: 'metall', geruestbau: 'geruest', schornsteinfeger: 'schornstein', maurer: 'bau', notdienst: 'schaden', fehlt: 'anderes' };

  HW.station('planerbau', function (el, HW) {
    var esc = HW.esc;
    var liste = JSON.parse(el.querySelector('[data-hw-pb-daten]').textContent), nach = {};
    liste.forEach(function (g) { nach[g.id] = g; });
    var planerEl = el.querySelector('[data-hw-pb-planer]'), blattEl = el.querySelector('[data-hw-pb-blatt]');
    var wahl = el.querySelector('[data-hw-pb-wahl]');
    var g = nach[el.getAttribute('data-hw-pb-start')] || liste[0];
    var antwort = [], uhrF = {}, gemeldet = false;

    function kennung(id) { id = String(id || '').toLowerCase(); if (nach[id]) return id; return GLEICH[id] && nach[GLEICH[id]] ? GLEICH[id] : null; }
    function anzahl() { return g.fragen.length + 1; }
    function da() { var n = 1; g.fragen.forEach(function (f, k) { if (antwort[k] != null) n++; }); return n; }
    function vorbelegen() { antwort = g.fragen.map(function (f) { return f.vor ? f.vor[0] : null; }); }

    /* ---------- links: der Planer */
    function zeigePlaner() {
      var s = '<p class="hw-pb-planer-kopf">' + esc(g.planer) + '</p>' +
        '<div class="hw-pb-f"><label class="hw-pb-frage" for="hw-pb-mass">' + esc(g.mass.tel) + '</label>' +
        '<input class="hw-pb-mass" id="hw-pb-mass" type="text" value="' + esc(g.mass.wert) + '" autocomplete="off" data-hw-pb-mass></div>';
      g.fragen.forEach(function (f, i) {
        var w = '';
        f.wahl.forEach(function (t, j) {
          var an = antwort[i] === j, vor = f.vor && f.vor[0] === j;
          w += '<label class="hw-wahl' + (an ? ' hw-wahl-an' : '') + '"><input type="radio" name="hw-pb-' + i + '" value="' + j + '"' + (an ? ' checked' : '') + '>' +
            '<span class="hw-wahl-punkt" aria-hidden="true"></span><span class="hw-wahl-text"><span class="hw-wahl-name">' + esc(t) + '</span>' +
            (vor ? '<span class="hw-wahl-vorschlag">' + EMPFEHLUNG + '</span><span class="hw-wahl-grund">' + esc(f.vor[1]) + '</span>' : '') + '</span></label>';
        });
        s += '<div class="hw-pb-f"><p class="hw-pb-frage" id="hw-pb-f' + i + '">' + esc(f.frage) + '</p>' +
          '<div class="hw-wahlen" role="radiogroup" aria-labelledby="hw-pb-f' + i + '">' + w + '</div></div>';
      });
      planerEl.innerHTML = s;
    }

    /* ---------- rechts: das Blatt */
    function wert(k) { return antwort[k] == null ? '<span class="hw-pb-leer">kommt mit der Antwort</span>' : esc(g.fragen[k].wahl[antwort[k]]); }
    function zeigeBlatt() {
      var z = '<div class="hw-nz-z"><dt>Kunde</dt><dd>Familie Beispiel, Gronau</dd></div>' +
        '<div class="hw-nz-z hw-pb-z" data-hw-pb-z="m"><dt>' + esc(g.mass.zeile) + '</dt><dd>' + esc(g.mass.wert) + '</dd></div>';
      g.fragen.forEach(function (f, k) { z += '<div class="hw-nz-z hw-pb-z" data-hw-pb-z="' + k + '"><dt>' + esc(f.zeile) + '</dt><dd>' + wert(k) + '</dd></div>'; });
      blattEl.innerHTML = '<header class="hw-nz-blatt-kopf"><div><p class="hw-nz-art">Neue Anfrage über deine Website</p><h3 class="hw-nz-titel">' + esc(g.planer) + '</h3></div>' +
        '<p class="hw-nz-zeit hw-ziffern">' + esc(g.zeit[0]) + '<br>' + esc(g.zeit[1]) + '</p></header>' +
        '<dl class="hw-nz-zeilen">' + z + '</dl>' +
        '<footer class="hw-nz-fuss"><p><b data-hw-pb-stand></b><small data-hw-pb-stand2></small></p></footer>';
      zeigeStand();
    }
    function zeigeStand() {
      var n = anzahl(), d = da(), b = blattEl.querySelector('[data-hw-pb-stand]'), s2 = blattEl.querySelector('[data-hw-pb-stand2]');
      if (!b) return;
      b.textContent = d >= n ? 'Alle ' + n + ' Angaben da' : d + ' von ' + n + ' Angaben da';
      s2.textContent = d >= n ? 'Nichts mehr nachzufragen.' : 'Jede Antwort steht sofort in der Anfrage.';
      blattEl.classList.toggle('hw-pb-voll', d >= n);
    }
    function leuchte(k) {
      var z = blattEl.querySelector('[data-hw-pb-z="' + k + '"]'); if (!z || HW.ruhig()) return z;
      z.classList.remove('hw-pb-frisch'); void z.offsetWidth; z.classList.add('hw-pb-frisch');
      clearTimeout(uhrF[k]); uhrF[k] = setTimeout(function () { z.classList.remove('hw-pb-frisch'); }, 1200);
      return z;
    }

    function setzeGewerk(id) {
      if (!nach[id] || g.id === id) return;
      g = nach[id]; vorbelegen();
      if (wahl && wahl.value !== id) wahl.value = id;
      zeigePlaner(); zeigeBlatt();
    }

    planerEl.addEventListener('change', function (e) {
      var r = e.target; if (!r || r.type !== 'radio') return;
      var k = +r.name.replace('hw-pb-', ''), j = +r.value;
      antwort[k] = j;
      Array.prototype.forEach.call(r.closest('.hw-wahlen').querySelectorAll('.hw-wahl'), function (l) { l.classList.toggle('hw-wahl-an', l.contains(r)); });
      var z = blattEl.querySelector('[data-hw-pb-z="' + k + '"]');
      if (z) z.querySelector('dd').textContent = g.fragen[k].wahl[j];
      leuchte(k); zeigeStand();
      if (!gemeldet && da() >= anzahl()) { gemeldet = true; HW.ereignis('Planerbau: alles beantwortet', g.id, el); }
    });
    planerEl.addEventListener('input', function (e) {
      if (!e.target.hasAttribute('data-hw-pb-mass')) return;
      var z = blattEl.querySelector('[data-hw-pb-z="m"]');
      if (z) z.querySelector('dd').textContent = e.target.value.trim() || '–';
    });
    planerEl.addEventListener('change', function (e) { if (e.target.hasAttribute && e.target.hasAttribute('data-hw-pb-mass')) leuchte('m'); });

    if (wahl) wahl.addEventListener('change', function () {
      var id = wahl.value;
      setzeGewerk(id);
      document.documentElement.dataset.hwGewerk = id;
      document.dispatchEvent(new CustomEvent('hw-gewerk', { detail: { id: id, quelle: QUELLE } }));
      HW.ereignis('Planerbau: Gewerk', id, el);
    });
    document.addEventListener('hw-gewerk', function (e) {
      var d = e.detail || {};
      if (d.quelle === QUELLE) return;
      var id = kennung(d.id);
      if (id) setzeGewerk(id);
    });

    vorbelegen();
    var schon = kennung(document.documentElement.dataset.hwGewerk);
    if (schon && schon !== g.id) setzeGewerk(schon);
  });
})();
