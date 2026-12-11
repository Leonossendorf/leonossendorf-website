/* handwerk-planerbau.js: Station „planerbau“ (Helfer S, Neubau Schauraum 09.12.2026; S2/S3 10.12.; P5 10.12. spät). Ohne three.js.
   P5 (Leon R1, R2, R5): links fragt der Planer GENAU die Felder ab, die in „So kommt eine Anfrage bei dir an“ auf dem Blatt stehen
   (Daten je Gewerk als JSON aus st_planerbau.py, Quelle g["felder"] in st_gewerke.py), mit denselben Namen in derselben Reihenfolge,
   eingestellt auf die Antworten des Beispielkunden. Eingaben aus dem Rahmen: Stück = HW.zaehler (Plus/Minus), Längen und Flächen =
   HW.zollstock (Name, große Zahl, Schieber), offene Antworten = HW.typisch (typische Werte, „Ich möchte beraten werden“, Freitext),
   feste Antworten = HW.wahlen (mit „Meine Empfehlung“, wo es eine gibt). Fotos: eigene Bilder bleiben auf dem Gerät, nur der Name kommt aufs Blatt.
   Rechts dasselbe Blatt wie in „nutzen“: jede Änderung steht sofort darin (kurz hervorgehoben). Nichts scrollt von selbst.
   Gewähltes Gewerk: html[data-hw-gewerk] und Ereignis 'hw-gewerk' (bauplan.md Abschnitt 4); eigene Quelle 'planerbau'. */
(function () {
  'use strict';
  var QUELLE = 'planerbau', AUSSCHNITT = 'Beispiel-Ausschnitt', BILD = '/assets/img/handwerk/', NB = ' ';
  var KLAMMER = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M11.5 4.5 6 10a1.6 1.6 0 0 0 2.3 2.3l5-5a3 3 0 0 0-4.3-4.3l-5.3 5.3a4.4 4.4 0 0 0 6.2 6.2L14 10.4"/></svg>';
  var GLEICH = { solar: 'elektro', strom: 'elektro', fassade: 'maler', farbe: 'maler', dachstuhl: 'zimmerer', zimmerei: 'zimmerer', holzbau: 'carport',
    terrasse: 'boden', heizung: 'bad', sanitaer: 'bad', tueren: 'fenster', tuer: 'fenster', fliese: 'fliesen', galabau: 'garten', schreiner: 'tischler',
    metallbau: 'metall', geruestbau: 'geruest', schornsteinfeger: 'schornstein', maurer: 'bau', notdienst: 'schaden', fehlt: 'anderes' };

  HW.station('planerbau', function (el, HW) {
    var esc = HW.esc;
    var liste = JSON.parse(el.querySelector('[data-hw-pb-daten]').textContent), nach = {};
    liste.forEach(function (g) {
      nach[g.id] = g;
      // P7, 11.12. (Leon S3): Termine und Eingang passend zum heutigen Tag ({termin:2}, {eingang:0} aus st_gewerke.py)
      g.zeit = g.zeit.map(HW.datumText);
      g.felder.forEach(function (f) { if (typeof f.wert === 'string') f.wert = HW.datumText(f.wert); });
    });
    var planerEl = el.querySelector('[data-hw-pb-planer]'), blattEl = el.querySelector('[data-hw-pb-blatt]');
    var wahl = el.querySelector('[data-hw-pb-wahl]');
    var g = nach[el.getAttribute('data-hw-pb-start')] || liste[0];
    var werte = [], uhrF = {}, gemeldet = false;

    function kennung(id) { id = String(id || '').toLowerCase(); if (nach[id]) return id; return GLEICH[id] && nach[GLEICH[id]] ? GLEICH[id] : null; }

    /* ---------- Schreibweise der Antworten (genau wie st_gewerke.wert_text) ---------- */
    function de(x, n) { return (+x).toFixed(n).replace('.', ','); }
    function nk(t) { return t.schritt < 1 ? 2 : 0; }
    function maszText(t, w) { return de(w, nk(t)) + (t.einheit === '°' ? '' : NB) + t.einheit; }
    function fotoTitel(f, w) { var n = w.extra.length; return n ? f.titel + ' und ' + n + (n === 1 ? ' eigenes Foto' : ' eigene Fotos') : f.titel; }
    function wertText(f, w) {
      if (f.art === 'mass') return f.teile.length === 1 ? maszText(f.teile[0], w[0]) : f.teile.map(function (t, k) { return t.name + ' ' + maszText(t, w[k]); }).join(' · ');
      if (f.art === 'zahl') return w + NB + (w === 1 ? f.eins : f.einheit);
      if (f.art === 'fotos') return fotoTitel(f, w);
      return w || '';
    }
    function start(f) {
      if (f.art === 'mass') return f.teile.map(function (t) { return t.wert; });
      if (f.art === 'fotos') return { extra: [] };
      return f.wert;
    }

    /* ---------- Blatt (dieselben Zeilen wie in „nutzen“, st_nutzen.zeilen) ---------- */
    function skizze(b, l) {   // wie st_nutzen.skizze
      var lang = Math.max(b, l), kurz = Math.min(b, l), f = Math.min(150 / lang, 78 / kurz), w = lang * f, h = kurz * f, x0 = 14, y0 = 24, x1 = x0 + w, y1 = y0 + h;
      var fl = de(b * l, 1).replace(',0', '') + ' m²';
      function n(x) { return x.toFixed(1); }
      return '<svg class="hw-nz-skizze" viewBox="0 0 ' + Math.round(x1 + 62) + ' ' + Math.round(y1 + 8) + '" role="img" aria-label="Skizze: ' + de(lang, 2) + ' mal ' + de(kurz, 2) + ' Meter, ' + fl + '">' +
        '<rect x="' + n(x0) + '" y="' + n(y0) + '" width="' + n(w) + '" height="' + n(h) + '" class="hw-nz-sk-raum"/>' +
        '<path class="hw-nz-sk-mass" d="M' + n(x0) + ' 12H' + n(x1) + 'M' + n(x0) + ' 7v10M' + n(x1) + ' 7v10M' + n(x1 + 14) + ' ' + n(y0) + 'V' + n(y1) + 'M' + n(x1 + 9) + ' ' + n(y0) + 'h10M' + n(x1 + 9) + ' ' + n(y1) + 'h10"/>' +
        '<text x="' + n((x0 + x1) / 2) + '" y="8" text-anchor="middle" class="hw-nz-sk-zahl">' + de(lang, 2) + ' m</text>' +
        '<text x="' + n(x1 + 22) + '" y="' + n((y0 + y1) / 2 + 4) + '" class="hw-nz-sk-zahl">' + de(kurz, 2) + ' m</text>' +
        '<text x="' + n((x0 + x1) / 2) + '" y="' + n((y0 + y1) / 2 + 4) + '" text-anchor="middle" class="hw-nz-sk-flaeche">' + fl + '</text></svg>';
    }
    function wertHtml(f, w) {
      if (f.art === 'fotos') {
        var bild = '';
        if (f.foto) bild = '<span class="hw-nz-foto"><img src="' + BILD + esc(f.foto[0]) + '" alt="' + esc(f.foto[1]) + '" width="360" height="240" loading="lazy" decoding="async">' +
          (f.ring ? '<span class="hw-nz-ring" style="left:' + Math.round(f.ring[0] * 100) + '%;top:' + Math.round(f.ring[1] * 100) + '%" aria-hidden="true"></span>' : '') + '</span>';
        var li = f.liste.concat(w.extra).map(function (x) { return '<li>' + KLAMMER + esc(x) + '</li>'; }).join('');
        return bild + '<span class="hw-nz-anhang"><b>' + esc(fotoTitel(f, w)) + '</b><ul class="hw-anhaenge">' + li + '</ul></span>';
      }
      var t = esc(wertText(f, w));
      if (!t) return '<span class="hw-pb-leer">kommt mit der Antwort</span>';
      if (f.art === 'mass' && f.skizze && f.teile.length >= 2) t += skizze(w[0], w[1]);
      return t;
    }
    function zeileHtml(f, i) {
      var kl = f.art === 'fotos' ? ' hw-nz-z-anhang' : (f.skizze ? ' hw-nz-z-skizze' : '');
      return '<div class="hw-nz-z' + kl + ' hw-pb-z" style="--hw-nz-i:' + i + '" data-hw-pb-z="' + i + '"><dt>' + esc(f.zeile) + '</dt><dd>' + wertHtml(f, werte[i]) + '</dd></div>';
    }
    function zeigeBlatt() {
      blattEl.innerHTML = '<header class="hw-nz-blatt-kopf"><div><p class="hw-nz-art">Neue Anfrage über deine Website</p><h3 class="hw-nz-titel">' + esc(g.planer) + '</h3>' +
        '<p class="hw-nz-kunde">' + esc(g.kunde) + ', ' + esc(g.ort) + '</p></div>' +
        '<p class="hw-nz-zeit hw-ziffern">' + esc(g.zeit[0]) + '<br>' + esc(g.zeit[1]) + '</p></header>' +
        '<dl class="hw-nz-zeilen">' + g.felder.map(zeileHtml).join('') + '</dl>' +
        '<footer class="hw-nz-fuss"><p><b data-hw-pb-stand></b><small data-hw-pb-stand2></small></p></footer>';
      zeigeStand();
    }
    function da() { var n = 0; g.felder.forEach(function (f, i) { if (f.art === 'fotos' || wertText(f, werte[i])) n++; }); return n; }
    function zeigeStand() {
      var n = g.felder.length, d = da(), b = blattEl.querySelector('[data-hw-pb-stand]'), s2 = blattEl.querySelector('[data-hw-pb-stand2]');
      if (!b) return;
      b.textContent = d >= n ? 'Alle ' + n + ' Angaben da' : d + ' von ' + n + ' Angaben da';
      s2.textContent = d >= n ? 'Nichts mehr nachzufragen.' : '';
      blattEl.classList.toggle('hw-pb-voll', d >= n);
    }
    function leuchte(i) {
      var z = blattEl.querySelector('[data-hw-pb-z="' + i + '"]'); if (!z || HW.ruhig()) return;
      z.classList.remove('hw-pb-frisch'); void z.offsetWidth; z.classList.add('hw-pb-frisch');
      clearTimeout(uhrF[i]); uhrF[i] = setTimeout(function () { z.classList.remove('hw-pb-frisch'); }, 1200);
    }
    function setze(i, w, fest) {
      werte[i] = w;
      var f = g.felder[i], z = blattEl.querySelector('[data-hw-pb-z="' + i + '"] dd');
      if (z) z.innerHTML = wertHtml(f, w);
      if (fest !== false) leuchte(i);
      if (f.worum) { var bsp = planerEl.querySelector('[data-hw-pb-bsp="' + i + '"]'); if (bsp) bsp.hidden = !w || w === f.wert; }
      zeigeStand();
      if (!gemeldet && fest !== false) { gemeldet = true; HW.ereignis('Planerbau: Antwort geändert', g.id, el); }
    }

    /* ---------- links: der Planer (Bausteine aus dem Rahmen) ---------- */
    function div(ort) { var d = document.createElement('div'); ort.appendChild(d); return d; }
    function baueFeld(f, i, ort) {
      if (f.art === 'wahl') {
        var opts = f.wahl.map(function (t) { return { wert: t, text: t }; });
        ort.innerHTML = HW.wahlen({ optionen: opts, wert: werte[i], vorschlag: f.vor ? f.wahl[f.vor[0]] : null, begruendung: f.vor ? f.vor[1] : '', kopf: 'hw-pb-f' + i, name: 'hw-pb-w' + i });
        HW.wahlBinden(ort.querySelector('.hw-wahlen'), opts, function (w) { setze(i, w, true); });
      } else if (f.art === 'typisch') {
        HW.typisch(div(ort), { name: f.zeile, optionen: f.wahl, beraten: f.beraten, wert: werte[i], kopf: 'hw-pb-f' + i }, function (w, info) { setze(i, w, info.fertig); });
      } else if (f.art === 'mass') {
        f.teile.forEach(function (t, k) {
          HW.zollstock(div(ort), { name: t.name, min: t.min, max: t.max, schritt: t.schritt, wert: werte[i][k], einheit: t.einheit, nachkomma: nk(t) },
            function (w, info) { var a = werte[i].slice(); a[k] = w; setze(i, a, info.fertig); });
        });
      } else if (f.art === 'zahl') {
        HW.zaehler(div(ort), { name: f.zeile, min: f.min, max: f.max, wert: werte[i], einheit: f.einheit, einheitEins: f.eins }, function (w) { setze(i, w, true); });
      } else if (f.art === 'fotos') {
        ort.innerHTML = '<ul class="hw-anhaenge hw-pb-anhaenge"></ul><label class="hw-knopf hw-pb-foto-knopf"><input type="file" accept="image/*" multiple data-hw-pb-foto="' + i + '">Fotos hinzufügen</label>';
        zeigeFotos(i);
      }
    }
    function zeigeFotos(i) {
      var ul = planerEl.querySelector('[data-hw-pb-f="' + i + '"] .hw-pb-anhaenge'); if (!ul) return;
      var f = g.felder[i];
      ul.innerHTML = f.liste.concat(werte[i].extra).map(function (x) { return '<li>' + KLAMMER + esc(x) + '</li>'; }).join('');
    }
    function zeigePlaner() {
      var s = '<p class="hw-pb-planer-kopf">' + esc(g.planer) + ' <span>' + AUSSCHNITT + '</span></p>';
      g.felder.forEach(function (f, i) {
        var ein = f.art === 'zahl' || (f.art === 'mass' && f.teile.length === 1);   // Schieber und Zähler tragen den Namen selbst
        s += '<div class="hw-pb-f hw-pb-f-' + f.art + (ein ? ' hw-pb-f-ein' : '') + '" data-hw-pb-f="' + i + '">' +
          '<p class="hw-pb-frage" id="hw-pb-f' + i + '">' + esc(f.zeile) + '</p><div class="hw-pb-feld"></div>' +
          (f.worum ? '<p class="hw-pb-bsp" data-hw-pb-bsp="' + i + '" hidden>Dafür stellt dein Planer eigene Fragen. Das Beispiel zeigt: ' + esc(f.wert) + '.</p>' : '') + '</div>';
      });
      planerEl.innerHTML = s;
      g.felder.forEach(function (f, i) { baueFeld(f, i, planerEl.querySelector('[data-hw-pb-f="' + i + '"] .hw-pb-feld')); });
    }
    function setzeGewerk(id, immer) {
      if (!nach[id] || (g.id === id && !immer)) return;
      g = nach[id]; werte = g.felder.map(start);
      if (wahl && wahl.value !== id) wahl.value = id;
      zeigePlaner(); zeigeBlatt();
    }

    planerEl.addEventListener('change', function (e) {
      var t = e.target; if (!t.hasAttribute || !t.hasAttribute('data-hw-pb-foto')) return;
      var i = +t.getAttribute('data-hw-pb-foto'), neu = Array.prototype.map.call(t.files || [], function (x) { return x.name; });
      if (!neu.length) return;
      werte[i] = { extra: werte[i].extra.concat(neu) };
      t.value = '';
      zeigeFotos(i); setze(i, werte[i], true);
    });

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

    var schon = kennung(document.documentElement.dataset.hwGewerk);
    setzeGewerk(schon || g.id, true);
  });
})();
