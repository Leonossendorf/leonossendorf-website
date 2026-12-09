/* handwerk-planerbau.js: Station „planerbau“ (Helfer S, Neubau Schauraum 09.12.2026). Ohne three.js.
   Zeigt bedienbar, wie aus den Telefonfragen des Betriebs ein Planer wird:
     1 Telefonfrage (Liste links, antippbar)  ->  2 Planer-Frage mit Antworten (Kasten)  ->  3 Zeile im hellen Blatt (die Anfrage)
   Antippen einer Antwort trägt sie sofort ins Blatt ein und geht nach einem Moment von selbst zur nächsten Frage
   (mit der Tastatur: Antwort wählen, dann „Weiter“). Die Daten je Gewerk stehen als JSON im HTML (aus st_planerbau.py).
   Gewähltes Gewerk: html[data-hw-gewerk] und Ereignis 'hw-gewerk' (bauplan.md Abschnitt 4). Diese Station setzt selbst kein Gewerk. */
(function () {
  'use strict';
  var GLEICH = { solar: 'elektro', strom: 'elektro', fassade: 'maler', farbe: 'maler', dachstuhl: 'zimmerer', zimmerei: 'zimmerer', holzbau: 'carport',
    terrasse: 'boden', heizung: 'bad', sanitaer: 'bad', tueren: 'fenster', tuer: 'fenster', fliese: 'fliesen', galabau: 'garten', schreiner: 'tischler',
    metallbau: 'metall', geruestbau: 'geruest', schornsteinfeger: 'schornstein', maurer: 'bau', notdienst: 'schaden', fehlt: 'anderes' };

  HW.station('planerbau', function (el, HW) {
    var esc = HW.esc;
    var roh = el.querySelector('[data-hw-pb-daten]');
    var liste = JSON.parse(roh.textContent), nach = {};
    liste.forEach(function (g) { nach[g.id] = g; });
    var telEl = el.querySelector('[data-hw-pb-tel]'), planerEl = el.querySelector('[data-hw-pb-planer]'), blattEl = el.querySelector('[data-hw-pb-blatt]');
    var nameEl = el.querySelector('[data-hw-pb-gewerk]');
    var g = nach[el.getAttribute('data-hw-pb-start')] || liste[0];
    var i = 0, antwort = [], uhr = 0, uhrF = 0, zeiger = 0, tasten = false;

    function kennung(id) { id = String(id || '').toLowerCase(); if (nach[id]) return id; return GLEICH[id] && nach[GLEICH[id]] ? GLEICH[id] : null; }
    function anzahl() { return g.fragen.length + 1; }
    function fertig() { for (var k = 0; k < g.fragen.length; k++) if (antwort[k] == null) return false; return true; }
    function da() { var n = 1; antwort.forEach(function (a) { if (a != null) n++; }); return n; }

    /* ---------- 1 Telefon */
    function zeigeTel() {
      var s = '<li class="hw-pb-tf hw-pb-tf-fertig"><span class="hw-pb-tf-zeichen" aria-hidden="true"></span><span class="hw-pb-tf-text">„' + esc(g.mass.tel) +
        '“<small>schon beantwortet, steht im Blatt</small></span></li>';
      g.fragen.forEach(function (f, k) {
        var jetzt = k === i && !(fertig() && i >= g.fragen.length), ok = antwort[k] != null;
        s += '<li><button type="button" class="hw-pb-tf' + (jetzt ? ' hw-pb-tf-jetzt' : '') + (ok ? ' hw-pb-tf-fertig' : '') + '" data-hw-pb-geh="' + k + '"' + (jetzt ? ' aria-current="step"' : '') + '>' +
          '<span class="hw-pb-tf-zeichen" aria-hidden="true"></span><span class="hw-pb-tf-text">„' + esc(f.tel) + '“' +
          (ok ? '<span class="hw-nurvorlesen"> (beantwortet)</span>' : '') + '</span></button></li>';
      });
      telEl.innerHTML = s;
    }

    /* ---------- 2 Planer */
    function fortschritt(nr) {   // nr = Nummer der laufenden Frage (2 bis n), n + 1 = alles fertig
      var n = anzahl(), f = '';
      for (var k = 1; k <= n; k++) f += '<span class="hw-fortschritt-feld" data-hw-stand="' + (k < nr ? 'fertig' : k === nr ? 'jetzt' : 'offen') + '"></span>';
      return '<div class="hw-fortschritt"><div class="hw-fortschritt-linie" aria-hidden="true">' + f + '</div></div>';
    }
    function zeigeFrage(fokus) {
      var f = g.fragen[i], n = anzahl(), rest = n - i - 2, s = '', gew = antwort[i];
      f.wahl.forEach(function (w, j) {
        var vor = f.vor && f.vor[0] === j, an = gew === j;
        s += '<label class="hw-wahl' + (an ? ' hw-wahl-an' : '') + (vor ? ' hw-wahl-mitvorschlag' : '') + '"><input type="radio" name="hw-pb-' + g.id + '-' + i + '" value="' + j + '"' + (an ? ' checked' : '') + '>' +
          '<span class="hw-wahl-punkt" aria-hidden="true"></span><span class="hw-wahl-text"><span class="hw-wahl-name">' + esc(w) + '</span>' +
          (vor ? '<span class="hw-wahl-vorschlag">Mein Vorschlag</span><span class="hw-wahl-grund">' + esc(f.vor[1]) + '</span>' : '') + '</span></label>';
      });
      planerEl.innerHTML = '<p class="hw-pb-planer-kopf"><span>' + esc(g.planer) + '</span><span class="hw-ziffern">Frage ' + (i + 2) + ' von ' + n + '</span></p>' +
        fortschritt(i + 2) +
        '<h3 class="hw-pb-frage" id="hw-pb-frage" tabindex="-1">' + esc(f.frage) + '</h3>' +
        '<div class="hw-wahlen" role="radiogroup" aria-labelledby="hw-pb-frage">' + s + '</div>' +
        '<p class="hw-pb-echo" data-hw-pb-echo role="status">' + echoText() + '</p>' +
        '<div class="hw-pb-fuss"><button type="button" class="hw-knopf hw-knopf-haupt hw-pb-weiter" data-hw-pb-weiter' + (gew == null || !tasten ? ' hidden' : '') + '>' + (rest > 0 ? 'Weiter' : 'Fertig') + '</button>' +
        '<span class="hw-ziffern hw-pb-rest">' + (rest > 0 ? 'noch ' + rest + (rest === 1 ? ' Frage' : ' Fragen') : 'letzte Frage') + '</span></div>';
      if (fokus) { var h = planerEl.querySelector('.hw-pb-frage'); try { h.focus({ preventScroll: true }); } catch (e) {} }
    }
    function echoText() {
      var f = g.fragen[i];
      if (antwort[i] == null) return 'Tippe eine Antwort an. Sie landet sofort in der Anfrage.';
      return 'In der Anfrage steht jetzt: <b>' + esc(f.zeile) + ': ' + esc(f.wahl[antwort[i]]) + '</b>';
    }
    function zeigeFertig(fokus) {
      var n = anzahl();
      planerEl.innerHTML = '<p class="hw-pb-planer-kopf"><span>' + esc(g.planer) + '</span><span class="hw-ziffern">' + n + ' von ' + n + '</span></p>' +
        fortschritt(n + 1) +
        '<h3 class="hw-pb-frage" id="hw-pb-frage" tabindex="-1">Fertig. Die Anfrage ist bei dir.</h3>' +
        '<p class="hw-pb-fertig">Dein Kunde hat nur angetippt, nichts geschrieben. Du hast alles, was du am Telefon gefragt hättest.</p>' +
        '<p class="hw-pb-fertig hw-pb-fertig-leise">Dein Planer hat so viele Fragen, wie du brauchst. Maße stellt dein Kunde mit einem Regler ein, Fotos lädt er direkt hoch.</p>' +
        '<div class="hw-pb-fuss"><button type="button" class="hw-knopf" data-hw-pb-neu>Noch einmal</button>' +
        '<a class="hw-knopf-still" href="#hw-bausatz">Zu den vier Planern</a></div>';
      if (fokus) { var h = planerEl.querySelector('.hw-pb-frage'); try { h.focus({ preventScroll: true }); } catch (e) {} }
    }

    /* ---------- 3 Blatt */
    function zeigeBlatt() {
      var z = '<div class="hw-nz-z"><dt>Kunde</dt><dd>Familie Beispiel, Gronau</dd></div>' +
        '<div class="hw-nz-z"><dt>' + esc(g.mass.zeile) + '</dt><dd>' + esc(g.mass.wert) + '</dd></div>';
      g.fragen.forEach(function (f, k) {
        z += '<div class="hw-nz-z hw-pb-z" data-hw-pb-z="' + k + '"><dt>' + esc(f.zeile) + '</dt><dd>' +
          (antwort[k] == null ? '<span class="hw-pb-leer">kommt mit der Antwort</span>' : esc(f.wahl[antwort[k]])) + '</dd></div>';
      });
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
      s2.textContent = d >= n ? 'Nichts mehr nachzufragen.' : 'Mit jeder Antwort füllt sich die Anfrage.';
      blattEl.classList.toggle('hw-pb-voll', d >= n);
    }
    function trageEin(k) {
      var z = blattEl.querySelector('[data-hw-pb-z="' + k + '"]'); if (!z) return;
      z.querySelector('dd').textContent = g.fragen[k].wahl[antwort[k]];
      z.classList.remove('hw-pb-frisch'); void z.offsetWidth; z.classList.add('hw-pb-frisch');
      clearTimeout(uhrF); uhrF = setTimeout(function () { z.classList.remove('hw-pb-frisch'); }, 1400);
      zeigeStand();
    }

    /* ---------- Ablauf */
    function gehe(k, fokus) {
      clearTimeout(uhr);
      i = Math.max(0, Math.min(g.fragen.length, k));
      if (i >= g.fragen.length) zeigeFertig(fokus); else zeigeFrage(fokus);
      zeigeTel();
    }
    function weiter(fokus) {
      // nächste offene Frage; sind alle beantwortet: fertig
      for (var k = i + 1; k < g.fragen.length; k++) if (antwort[k] == null) return gehe(k, fokus);
      for (k = 0; k < g.fragen.length; k++) if (antwort[k] == null) return gehe(k, fokus);
      gehe(g.fragen.length, fokus);
    }
    function setzeGewerk(id) {
      if (!nach[id] || (g && g.id === id)) return;
      clearTimeout(uhr); tasten = false;
      g = nach[id]; i = 0; antwort = [];
      if (nameEl) nameEl.textContent = g.name;
      zeigeTel(); zeigeFrage(false); zeigeBlatt();
    }

    planerEl.addEventListener('change', function (e) {
      var r = e.target; if (!r || r.type !== 'radio') return;
      antwort[i] = +r.value;
      Array.prototype.forEach.call(planerEl.querySelectorAll('.hw-wahl'), function (l) { l.classList.toggle('hw-wahl-an', l.contains(r)); });
      var echo = planerEl.querySelector('[data-hw-pb-echo]'); if (echo) echo.innerHTML = echoText();
      trageEin(i); zeigeTel();
      /* Mit Finger oder Maus angetippt: nach einem Moment von selbst zur nächsten Frage (kein „Weiter“ nötig).
         Mit der Tastatur gewählt (Pfeiltasten wechseln die Antwort sofort): die Frage bleibt stehen, „Weiter“ erscheint. */
      clearTimeout(uhr);
      tasten = Date.now() - zeiger > 900;
      var w = planerEl.querySelector('[data-hw-pb-weiter]');
      if (tasten) { if (w) w.hidden = false; return; }
      var hier = i;
      uhr = setTimeout(function () { if (i === hier && antwort[hier] != null) { weiter(false); if (fertig()) HW.ereignis('Planerbau: durchgeklickt', g.id, el); } }, HW.ruhig() ? 450 : 950);
    });
    planerEl.addEventListener('pointerdown', function () { zeiger = Date.now(); });
    planerEl.addEventListener('keydown', function () { zeiger = 0; });
    planerEl.addEventListener('click', function (e) {
      var t = e.target;
      if (t.closest('[data-hw-pb-weiter]')) { if (antwort[i] != null) weiter(true); return; }
      if (t.closest('[data-hw-pb-neu]')) { antwort = []; i = 0; zeigeBlatt(); gehe(0, true); HW.ereignis('Planerbau: noch einmal', g.id, el); return; }
    });
    telEl.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-hw-pb-geh]') : null; if (!b) return;
      gehe(+b.getAttribute('data-hw-pb-geh'), true);
    });

    document.addEventListener('hw-gewerk', function (e) {
      var id = kennung((e.detail || {}).id);
      if (id) setzeGewerk(id);
    });

    var schon = kennung(document.documentElement.dataset.hwGewerk);
    if (schon && schon !== g.id) setzeGewerk(schon);
    else { zeigeTel(); zeigeFrage(false); zeigeBlatt(); }
  });
})();
