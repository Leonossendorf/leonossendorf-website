/* handwerk-nutzen.js: Station „nutzen“ (Helfer S, Neubau Schauraum 09.12.2026; S2 10.12.; S3 10.12. abends). Ohne three.js.
   Je Gewerk steht ein fertiger „Fall“ im HTML (aus st_nutzen.py): Telefonat, dieselbe Anfrage auf der Website (Handy, grobe Schätzung),
   das helle Blatt und drei Vorteile.
   Gewechselt wird über die Wand in „gewerke“ (Ereignis) oder die kleine Auswahl „Beispiel für [Gewerk]“ hier.
   Dieses Skript zeigt den Fall des gewählten Gewerks. Das alte Blatt geht, das neue wird aufgelegt (bei „Bewegung aus“ ohne Bewegung).
   Gewähltes Gewerk (bauplan.md Abschnitt 4): html[data-hw-gewerk] und Ereignis 'hw-gewerk' { id, quelle }. Eigene Quelle: 'nutzen'.
   P7, 11.12. (Leon S1): das Handy ist ein echter kleiner Planer. Knöpfe antippen, Schieber schieben, Plus/Minus; die Schätzung
   („Ungefährer Kostenvoranschlag“, brutto mit ca.) rechnet live mit (Faktoren aus st_gewerke.RECHNUNG, JSON im Fall).
   „Anfrage senden“ schreibt genau diese Angaben ins Blatt rechts: ein Punkt fliegt den Pfeil entlang, die geänderten Zeilen leuchten kurz.
   Nichts scrollt. */
(function () {
  'use strict';
  var QUELLE = 'nutzen';
  var GLEICH = { solar: 'elektro', strom: 'elektro', fassade: 'maler', farbe: 'maler', dachstuhl: 'zimmerer', zimmerei: 'zimmerer', holzbau: 'carport',
    terrasse: 'boden', heizung: 'bad', sanitaer: 'bad', tueren: 'fenster', tuer: 'fenster', fliese: 'fliesen', galabau: 'garten', schreiner: 'tischler',
    metallbau: 'metall', geruestbau: 'geruest', schornsteinfeger: 'schornstein', maurer: 'bau', notdienst: 'schaden', fehlt: 'anderes' };

  var NB = '\u00a0';
  var HAKEN = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.4 5 8.8l4.6-5.3"/></svg>';
  function de(x, n) { return (+x).toFixed(n).replace('.', ','); }
  function nk(t) { return t.schritt < 1 ? 2 : 0; }
  function maszText(t, w) { return de(w, nk(t)) + (t.einheit === '°' ? '' : NB) + t.einheit; }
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

  /* Das Handy eines Falls bedienbar machen */
  function handyBinden(fall, HW, el) {
    var h = fall.querySelector('[data-hw-nz-handy]'), dat = fall.querySelector('[data-hw-nz-plan]');
    if (!h || !dat) return;
    var plan; try { plan = JSON.parse(dat.textContent); } catch (e) { return; }
    var werte = {}, start = {}, gesendet = null, uhr = 0;
    function kopie(w) { return Array.isArray(w) ? w.slice() : w; }
    plan.felder.forEach(function (f) { var w = f.art === 'mass' ? f.teile.map(function (t) { return t.wert; }) : f.wert; werte[f.i] = w; start[f.i] = kopie(w); });
    var preisEl = h.querySelector('[data-hw-nz-preis]'), knopf = h.querySelector('[data-hw-nz-senden]'), knopfText = h.querySelector('[data-hw-nz-senden-text]');
    function feld(i) { for (var k = 0; k < plan.felder.length; k++) if (plan.felder[k].i === i) return plan.felder[k]; return null; }
    function feldNach(zeile) { for (var k = 0; k < plan.felder.length; k++) if (plan.felder[k].zeile === zeile) return plan.felder[k]; return null; }
    function netto() {
      var x = plan.preis;
      plan.felder.forEach(function (f) {
        var w = werte[f.i], e;
        if (f.art === 'wahl' || f.art === 'typisch') { var k = plan.k[f.zeile]; if (k && k[w] != null) x *= k[w]; }
        else if (f.art === 'zahl') { e = plan.e[f.zeile]; x *= Math.pow(w / f.wert, e == null ? 0.95 : e); }
        else if (f.art === 'mass') f.teile.forEach(function (t, k) {
          e = plan.e[f.zeile + '.' + t.name];
          if (e == null) e = t.einheit === '°' ? 0 : plan.e[f.zeile];
          if (e == null) e = (t.einheit === 'm²' || k < 2) ? 0.9 : 0.3;
          x *= Math.pow(w[k] / t.wert, e);
        });
      });
      return x;
    }
    function wertText(f, w) {
      if (f.art === 'mass') return f.teile.length === 1 ? maszText(f.teile[0], w[0]) : f.teile.map(function (t, k) { return t.name + ' ' + maszText(t, w[k]); }).join(' · ');
      if (f.art === 'zahl') return w + NB + (w === 1 ? f.eins : f.einheit);
      return String(w);
    }
    function unveraendert() { return JSON.stringify(werte) === JSON.stringify(start); }
    function titel() {
      if (unveraendert() || !plan.t) return plan.titel;
      return plan.t.replace(/\{([^}|.]+)(?:\.([^}|]+))?(?:\|(x|m2))?\}/g, function (alles, zeile, teil, art) {
        var f = feldNach(zeile); if (!f) return '';
        var w = werte[f.i];
        if (f.art === 'mass') {
          if (teil) { for (var k = 0; k < f.teile.length; k++) if (f.teile[k].name === teil) return maszText(f.teile[k], w[k]); return ''; }
          if (art === 'x' && f.teile.length > 1) return de(w[0], nk(f.teile[0])) + ' × ' + maszText(f.teile[1], w[1]);
          if (art === 'm2' && f.teile.length > 1) return de(w[0] * w[1], 1).replace(',0', '') + NB + 'm²';
        }
        return wertText(f, w);
      });
    }
    function knopfStand() {
      var fertig = gesendet !== null && gesendet === JSON.stringify(werte);
      knopf.classList.toggle('hw-nz-gesendet', fertig);
      knopfText.innerHTML = fertig ? HAKEN + '<span>Gesendet<span class="hw-nz-nurhandy">, siehe unten</span></span>' : 'Anfrage senden';
    }
    function neu() { preisEl.textContent = HW.kvaText(netto()); knopfStand(); }
    function zeigeFeld(f) {
      var box = h.querySelector('[data-hw-nz-f="' + f.i + '"]'); if (!box) return;
      var w = werte[f.i];
      if (f.art === 'wahl' || f.art === 'typisch') Array.prototype.forEach.call(box.querySelectorAll('[data-hw-nz-w]'), function (b) {
        var an = b.getAttribute('data-hw-nz-w') === w; b.classList.toggle('hw-nz-hw-an', an); b.setAttribute('aria-pressed', String(an));
      });
      else if (f.art === 'mass') f.teile.forEach(function (t, k) {
        var r = box.querySelector('[data-hw-nz-r="' + k + '"]'), z = box.querySelector('[data-hw-nz-zahl="' + k + '"]');
        if (r) { if (+r.value !== w[k]) r.value = w[k]; r.parentNode.style.setProperty('--hw-nz-p', ((w[k] - t.min) / (t.max - t.min)).toFixed(4)); r.setAttribute('aria-valuetext', maszText(t, w[k])); }
        if (z) z.textContent = maszText(t, w[k]);
      });
      else if (f.art === 'zahl') {
        box.querySelector('[data-hw-nz-zahl]').textContent = w;
        box.querySelector('[data-hw-nz-einheit]').textContent = w === 1 ? f.eins : f.einheit;
        Array.prototype.forEach.call(box.querySelectorAll('[data-hw-nz-plus]'), function (b) { var d = +b.getAttribute('data-hw-nz-plus'); b.disabled = d < 0 ? w <= f.min : w >= f.max; });
      }
    }
    h.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !h.contains(b)) return;
      var box = b.closest('[data-hw-nz-f]'), f = box && feld(+box.getAttribute('data-hw-nz-f'));
      if (b.hasAttribute('data-hw-nz-w') && f) { werte[f.i] = b.getAttribute('data-hw-nz-w'); zeigeFeld(f); neu(); }
      else if (b.hasAttribute('data-hw-nz-plus') && f) { werte[f.i] = Math.min(f.max, Math.max(f.min, werte[f.i] + +b.getAttribute('data-hw-nz-plus'))); zeigeFeld(f); neu(); }
      else if (b.hasAttribute('data-hw-nz-senden')) senden();
    });
    h.addEventListener('input', function (e) {
      var r = e.target; if (!r.hasAttribute || !r.hasAttribute('data-hw-nz-r')) return;
      var box = r.closest('[data-hw-nz-f]'), f = box && feld(+box.getAttribute('data-hw-nz-f')); if (!f) return;
      werte[f.i] = werte[f.i].slice(); werte[f.i][+r.getAttribute('data-hw-nz-r')] = +r.value;
      zeigeFeld(f); neu();
    });
    plan.felder.forEach(zeigeFeld);
    /* Anfrage senden: genau diese Angaben ins Blatt (Zeilen, Titel, Preis im Fuß) und in die Zahl „hat dein Kunde vorher gesehen“ */
    function senden() {
      var blatt = fall.querySelector('.hw-nz-blatt'), ruhig = HW.ruhig(), frisch = [], wurzel = document.documentElement, anker = wurzel.style.overflowAnchor, y = window.scrollY;
      wurzel.style.overflowAnchor = 'none';   // die Zeilen ändern ihre Höhe (Skizze): die Seite soll dabei nicht mitrollen
      plan.felder.forEach(function (f) {
        var dd = blatt && blatt.querySelector('[data-hw-nz-z="' + f.i + '"] dd'); if (!dd) return;
        var w = werte[f.i], html = HW.esc(wertText(f, w));
        if (f.art === 'mass' && f.skizze && f.teile.length >= 2) html += skizze(w[0], w[1]);
        if (dd.innerHTML !== html) { dd.innerHTML = html; frisch.push(dd.parentNode); }
      });
      var t = fall.querySelector('[data-hw-nz-titel]'), tt = titel(); if (t && t.textContent !== tt) { t.textContent = tt; frisch.push(t); }
      var p = HW.kvaText(netto());
      Array.prototype.forEach.call(fall.querySelectorAll('[data-hw-nz-fpreis], [data-hw-nz-vpreis]'), function (x) { if (x.textContent !== p) { x.textContent = p; frisch.push(x.closest('.hw-nz-fuss, li') || x); } });
      gesendet = JSON.stringify(werte); knopfStand();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: 'instant' });
      requestAnimationFrame(function () { wurzel.style.overflowAnchor = anker; });
      HW.ereignis('Nutzen: Anfrage gesendet', fall.getAttribute('data-hw-nz-fall'), el);
      if (ruhig) return;
      clearTimeout(uhr);
      fall.classList.remove('hw-nz-fliegt'); void fall.offsetWidth; fall.classList.add('hw-nz-fliegt');
      Array.prototype.forEach.call(fall.querySelectorAll('.hw-nz-frisch'), function (x) { x.classList.remove('hw-nz-frisch'); });
      setTimeout(function () { frisch.forEach(function (x) { x.classList.remove('hw-nz-frisch'); void x.offsetWidth; x.classList.add('hw-nz-frisch'); }); }, 420);
      uhr = setTimeout(function () { fall.classList.remove('hw-nz-fliegt'); frisch.forEach(function (x) { x.classList.remove('hw-nz-frisch'); }); }, 2200);
    }
  }

  HW.station('nutzen', function (el, HW) {
    var wahl = el.querySelector('[data-hw-nz-wahl]');
    var faelle = {};
    Array.prototype.forEach.call(el.querySelectorAll('[data-hw-nz-fall]'), function (f) { faelle[f.getAttribute('data-hw-nz-fall')] = f; });
    var wunsch = el.querySelector('[data-hw-nz-wunsch]');
    var aktuell = el.getAttribute('data-hw-nz-start');
    var uhr = 0, uhr2 = 0;
    Object.keys(faelle).forEach(function (n) { handyBinden(faelle[n], HW, el); });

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
