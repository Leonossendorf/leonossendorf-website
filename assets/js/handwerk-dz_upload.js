/* handwerk-dz_upload.js: Station „Planungsdatei“ der Unterseite Dachdecker und Zimmerer (Highlight, dunkel).
   Ablauf: Schaustand = Beispiel-Dachstuhl als blaue Risslinie. Datei ablegen, wählen oder „Beispieldatei laden“ -> HWLeser liest im Browser
   (BTLx, Hundegger BVX, SEMA-Projekt; nichts wird gesendet) -> die Hölzer stehen als Risslinie da und werden in Baureihenfolge zu Holz
   (höchstens 1,5 s, Bewegung aus: sofort). Zahlen (Teile, Meter Holz, m³) kommen immer aus der gelesenen Datei.
   Danach „Bearbeitungen zeigen“, „Zerlegen“, Zettel mit Stückliste (Zeile antippen markiert im Modell, Bauteil antippen markiert die Zeile)
   und Wende zur Anfrage, wie sie im Betrieb ankommt.
   Öffentlich: HW.planungsdatei.oeffne(text, dateiname) -> Promise(Ergebnis). Scrollt zur Station und liest den Text (z. B. die BTLx aus der Station Dachstuhl).
   Braucht: data-hw-braucht="holz leser". */
(function () {
  'use strict';

  var NBSP = ' ';
  var UNLESBAR = 'Diese Datei kann die Vorschau nicht lesen. Probier die Beispieldatei.';
  /* Baureihenfolge: bekannte Baugruppen zuerst in dieser Folge, sonst von unten nach oben */
  var REIHE = ['Schwellen', 'Fußpfetten', 'Pfosten', 'Stiele', 'Kopfbänder', 'Streben', 'Pfetten', 'Mittelpfetten', 'Firstpfette', 'Zangen', 'Kehlbalken', 'Sparren'];
  /* „Bearbeitungen zeigen“: Holz wird dunkler, je mehr Bearbeitungen ein Teil hat (bleibt im Holzton, kein Rot) */
  var HELL = [243, 230, 204], DUNKEL = [92, 62, 30];
  var BUEROKLAMMER = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 4.5 5 10a1.8 1.8 0 0 0 2.5 2.5l6-6a3.2 3.2 0 0 0-4.5-4.5l-6 6a4.6 4.6 0 0 0 6.5 6.5L14 10"/></svg>';

  function rang(t) {
    var g = (t.spec && t.spec.gruppe) || t.gruppe || '', i = REIHE.indexOf(g);
    return i < 0 ? 99 : i;
  }
  function mische(farbeA, farbeB, f) {
    var c = farbeA.map(function (a, i) { return Math.round(a + (farbeB[i] - a) * f); });
    return '#' + c.map(function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
  }

  HW.station('dz_upload', function (el, HW) {
    var esc = HW.esc, zahlText = HW.zahlText;
    var ablage = el.querySelector('[data-hw-ablage]'), feldEl = el.querySelector('[data-hw-feld]'), input = el.querySelector('[data-hw-datei]');
    var meldung = el.querySelector('[data-hw-meldung]'), ergebnisEl = el.querySelector('[data-hw-ergebnis]');
    var knopfBeispiel = el.querySelector('[data-hw-beispiel]'), quelle = knopfBeispiel.getAttribute('data-hw-quelle');
    var pult = el.querySelector('[data-hw-pult]');
    var zahl = HW.zahl(el.querySelector('[data-hw-zahl]'));
    if (window.HWLeser) input.setAttribute('accept', HWLeser.ACCEPT);

    /* ---------- Zustand (alles, was aufbau() auf eine frische Bühne legen muss) ---------- */
    var z = {
      modell: HWHolz.dachstuhl({ typ: 'pfetten', breite: 8000, laenge: 10000, neigung: 38, umgebung: false }),   // Schaustand: Beispiel als Risslinie
      leer: true,          // noch keine Datei gelesen: alles Plan
      bearb: false, zerlegt: false, zeile: null
    };
    var letztes = null, lauf = 0, bauTimer = [];

    var buehne = HW.buehne(el.querySelector('[data-hw-buehne]'), {
      label: 'Dachstuhl aus der Planungsdatei als 3D-Modell',
      onWahl: function (info) { waehleZeile(info && info.haupt ? info.zeile : null, 'modell'); }
    }, function (b) {
      b.laden(z.modell, { kamera: 'iso' });
      if (z.leer) b.plan(null, true, { dauer: 0 });
      faerben(b);
      if (z.zeile != null) b.markiere(z.zeile);
      if (z.zerlegt) b.explosion(1, { dauer: 0 });
    });

    /* ---------- Bühne: Risslinie -> Holz in Baureihenfolge ---------- */
    function stoppeBau() { bauTimer.forEach(clearTimeout); bauTimer = []; }
    function baueAuf(b) {
      stoppeBau();
      if (HW.ruhig()) { b.plan(null, false, { dauer: 0 }); return; }
      var reihe = b.teile.filter(function (t) { return t.haupt; }).sort(function (a, c) {
        return (rang(a) - rang(c)) || (Math.round(a.mitte.z / 150) - Math.round(c.mitte.z / 150)) || (a.mitte.x - c.mitte.x) || (a.index - c.index);
      });
      var n = reihe.length, schritte = Math.min(n, 12), je = Math.ceil(n / Math.max(1, schritte)), takt = 1150 / Math.max(1, schritte);
      for (var s = 0; s < schritte; s++) (function (s) {
        var ids = {}; reihe.slice(s * je, (s + 1) * je).forEach(function (t) { ids[t.id] = true; });
        bauTimer.push(setTimeout(function () {
          buehne.tu(function (bb) { bb.plan(function (spec, id) { return ids[id]; }, false, { dauer: 300 }); });
        }, Math.round(s * takt)));
      })(s);
      // Sicherheitsnetz: nach 1,5 s ist alles Holz (auch wenn ein Schritt ausfiel)
      bauTimer.push(setTimeout(function () { buehne.tu(function (bb) { bb.plan(null, false, { dauer: 0 }); }); }, 1500));
    }
    function faerben(b) {
      if (!z.bearb) { b.setze(null, { farbe: null }); return; }
      var max = 1;
      b.teile.forEach(function (t) { if (t.haupt) max = Math.max(max, (t.spec.bearb || []).length); });
      b.teile.forEach(function (t) { if (t.haupt) b.setze(t.id, { farbe: mische(HELL, DUNKEL, (t.spec.bearb || []).length / max) }); });
    }

    /* ---------- Lesen ---------- */
    function zeigeMeldung(text, grund) {
      meldung.innerHTML = '<p class="hw-st-dz_upload-meldung-satz">' + esc(text) + '</p>' + (grund ? '<p class="hw-klein">' + esc(grund) + '</p>' : '');
      meldung.hidden = false;
    }
    function versteckeMeldung() { meldung.hidden = true; meldung.innerHTML = ''; }
    function beschaeftigt(an, text) {
      el.toggleAttribute('data-hw-liest', !!an);
      knopfBeispiel.disabled = !!an;
      if (an) { meldung.innerHTML = '<p class="hw-klein">' + esc(text || 'Die Datei wird gelesen.') + '</p>'; meldung.hidden = false; meldung.setAttribute('role', 'status'); }
      else meldung.setAttribute('role', 'alert');
    }
    function verarbeite(r) {
      beschaeftigt(false);
      if (!r || r.art !== 'modell') {
        var grund = '';
        if (r && r.art === 'beilage') grund = 'Das ist ' + (r.format ? 'eine Datei der Art „' + r.format + '“' : 'eine Beilage') + '. Ein 3D-Modell entsteht aus BTLx, Hundegger BVX oder einem SEMA-Projekt.';
        else if (r && r.hinweise && r.hinweise[0]) grund = r.hinweise[0];
        if (r) HWLeser.freigeben(r);
        if (ablage.hidden) zurueckZurAblage(true);
        zeigeMeldung(UNLESBAR, grund);
        HW.ereignis('Planungsdatei: nicht lesbar', r ? r.code : '', el);
        return r;
      }
      if (letztes && letztes !== r) HWLeser.freigeben(letztes);
      letztes = r;
      versteckeMeldung();
      z.modell = r.modell; z.leer = false; z.bearb = false; z.zerlegt = false; z.zeile = null;
      zeigeErgebnis(r);
      buehne.wecke().then(function () {
        buehne.tu(function (b) {
          b.laden(z.modell, { kamera: 'iso', fahrt: false });
          b.plan(null, true, { dauer: 0 });
          baueAuf(b);
        });
      });
      zahl.zeige(r.kennzahlen.teile, r.kennzahlen.teile === 1 ? 'Teil' : 'Teile');
      HW.ereignis('Planungsdatei: gelesen', r.format || r.code, el);
      return r;
    }
    function lies(text, name) {
      var nr = ++lauf;
      return HW.lade(HW.pakete.leser).then(function () {
        if (nr !== lauf) return null;
        var r;
        try { r = HWLeser.leseText(text, name || 'planungsdatei.btlx'); } catch (e) { r = null; }
        return verarbeite(r);
      });
    }
    function liesDatei(datei) {
      if (!datei) return;
      var nr = ++lauf;
      beschaeftigt(true, 'Die Datei wird gelesen.');
      HWLeser.lese(datei).then(function (r) { if (nr === lauf) verarbeite(r); }, function () { if (nr === lauf) { beschaeftigt(false); zeigeMeldung(UNLESBAR, ''); } });
    }
    function liesBeispiel() {
      var nr = ++lauf;
      beschaeftigt(true, 'Die Beispieldatei wird geladen.');
      fetch(quelle, { credentials: 'same-origin' }).then(function (a) {
        if (!a.ok) throw new Error('Status ' + a.status);
        return a.text();
      }).then(function (text) {
        if (nr !== lauf) return;
        var r; try { r = HWLeser.leseText(text, 'beispiel-dachstuhl.btlx'); } catch (e) { r = null; }
        verarbeite(r);
      }, function () {
        if (nr !== lauf) return;
        beschaeftigt(false);
        zeigeMeldung('Die Beispieldatei lässt sich gerade nicht laden. Lade die Seite bitte neu.', '');
      });
    }

    input.addEventListener('change', function () { var d = input.files && input.files[0]; liesDatei(d); input.value = ''; });
    knopfBeispiel.addEventListener('click', liesBeispiel);

    /* Ziehen und Ablegen: auf die Ablage und auf die Bühne. Sonst würde der Browser die Datei öffnen. */
    var ziel = 0;
    function istDatei(e) { var t = e.dataTransfer && e.dataTransfer.types; return t && Array.prototype.indexOf.call(t, 'Files') >= 0; }
    el.addEventListener('dragenter', function (e) { if (!istDatei(e)) return; e.preventDefault(); ziel++; el.setAttribute('data-hw-ziehen', ''); });
    el.addEventListener('dragover', function (e) { if (!istDatei(e)) return; e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; });
    el.addEventListener('dragleave', function (e) { if (!istDatei(e)) return; ziel = Math.max(0, ziel - 1); if (!ziel) el.removeAttribute('data-hw-ziehen'); });
    el.addEventListener('drop', function (e) {
      if (!istDatei(e)) return;
      e.preventDefault(); ziel = 0; el.removeAttribute('data-hw-ziehen');
      var d = e.dataTransfer.files && e.dataTransfer.files[0];
      if (d) { if (!ablage.hidden) feldEl.scrollIntoView({ block: 'nearest' }); liesDatei(d); }
    });

    /* ---------- Ergebnis im Pult: Zahlen, Bedienung, Zettel ---------- */
    function bearbText(liste) {
      if (!liste || !liste.length) return '';
      var n = {}, folge = [];
      liste.forEach(function (b) { var d = HWHolz.bearbeitungDe(b); if (!(d in n)) { n[d] = 0; folge.push(d); } n[d]++; });
      return folge.map(function (d) { return n[d] + '×' + NBSP + d; }).join(', ');
    }
    function quer(r) { return Math.round(Math.min(r.B, r.H)) + ' × ' + Math.round(Math.max(r.B, r.H)); }
    function meterText(x, n) { return zahlText(x, n) + NBSP + 'm'; }
    function zeileHTML(r, i) {
      var b = bearbText(r.bearb);
      return '<tr data-hw-zeile="' + i + '" tabindex="0" role="button" aria-pressed="false"><td class="hw-zahlspalte">' + r.anzahl + '</td><td><span class="hw-st-dz_upload-teil">' + esc(r.name) + '</span>' +
        '<span class="hw-st-dz_upload-quer">' + quer(r) + NBSP + 'mm</span>' +
        (b ? '<span class="hw-st-dz_upload-bearb">' + esc(b) + '</span>' : '<span class="hw-st-dz_upload-bearb">ohne Bearbeitung</span>') +
        '</td><td>' + quer(r) + '</td><td class="hw-zahlspalte">' + meterText(r.L / 1000, 2) + '</td></tr>';
    }
    function zeigeErgebnis(r) {
      var k = r.kennzahlen, m = r.modell, zeilen = m.zeilen || [], name = (r.datei && r.datei.name) || 'planungsdatei.btlx';
      var titel = m.name && m.name !== name ? m.name : 'Deine Planungsdatei';
      var kopf = '<thead><tr><th class="hw-zahlspalte">Stück</th><th>Teil und Bearbeitungen</th><th>mm</th><th class="hw-zahlspalte">Länge</th></tr></thead>';
      var reihen = zeilen.map(zeileHTML);
      var liste = '<table class="hw-liste hw-st-dz_upload-liste">' + kopf + '<tbody>' + reihen.slice(0, 6).join('') + '</tbody></table>' +
        (reihen.length > 6 ? '<details class="hw-alle"><summary>Alle Teile zeigen</summary><table class="hw-liste hw-st-dz_upload-liste"><tbody>' + reihen.slice(6).join('') + '</tbody></table></details>' : '');
      var hinweise = [m.formText].concat(r.hinweise || []).filter(function (x, i, a) { return x && a.indexOf(x) === i; })
        .map(function (x) { x = String(x).trim(); return /[.!?]$/.test(x) ? x : x + '.'; });
      if (r.experimentell) hinweise.push('Dieses Format liest die Vorschau nur nach Näherung. Bitte die Liste prüfen.');
      var vorn =
        '<div><p class="hw-zettel-marke">Aus deiner Datei gelesen</p><h3 tabindex="-1">' + esc(titel) + '</h3>' +
        '<p class="hw-st-dz_upload-datei">' + esc(name) + ' · ' + esc(r.format || '') + '</p></div>' +
        '<dl class="hw-zeilen">' +
        '<div><dt>Teile</dt><dd>' + k.teile + '</dd></div>' +
        '<div><dt>Holz, laufende Meter</dt><dd>' + meterText(k.lfm, 1) + '</dd></div>' +
        '<div><dt>Holzmenge</dt><dd>' + zahlText(k.m3, 2) + NBSP + 'm³</dd></div>' +
        '<div><dt>Bearbeitungen</dt><dd>' + (k.bearbSumme || 0) + '</dd></div>' +
        '<div><dt>Längstes Teil</dt><dd>' + meterText(k.maxL / 1000, 2) + '</dd></div></dl>' +
        '<div><p class="hw-st-dz_upload-listen-titel">Stückliste</p><p class="hw-hinweis">Tipp auf eine Zeile, dann leuchtet das Holz im Modell. Oder tipp ein Holz im Modell an.</p></div>' +
        liste +
        (hinweise.length ? '<p class="hw-hinweis">' + hinweise.map(esc).join(' ') + '</p>' : '');
      var hinten =
        '<dl class="hw-zeilen"><div><dt>Von</dt><dd>Zimmerei Beispiel, Jan Muster</dd></div>' +
        '<div><dt>Wunsch</dt><dd>Lohnabbund nach unserer Datei</dd></div>' +
        '<div><dt>Aus der Datei</dt><dd>' + k.teile + ' Teile, ' + meterText(k.lfm, 1) + ', ' + zahlText(k.m3, 2) + NBSP + 'm³</dd></div>' +
        '<div><dt>Bearbeitungen</dt><dd>' + (k.bearbSumme || 0) + '</dd></div>' +
        '<div><dt>Holz stellt</dt><dd>euer Betrieb</dd></div>' +
        '<div><dt>Wunschtermin</dt><dd>in drei Wochen</dd></div></dl>' +
        '<ul class="hw-anhaenge"><li>' + BUEROKLAMMER + esc(name) + '</li><li>' + BUEROKLAMMER + 'stueckliste.csv</li><li>' + BUEROKLAMMER + 'modell-vorschau.png</li></ul>';
      ergebnisEl.innerHTML =
        '<div class="hw-st-dz_upload-zahlen" aria-label="Aus der Datei gelesen"><p class="hw-nurvorlesen">' + k.teile + ' Teile</p>' +
        '<p><span class="hw-st-dz_upload-wert">' + zahlText(k.lfm, 1) + '</span><span class="hw-st-dz_upload-einheit">m Holz</span></p>' +
        '<p><span class="hw-st-dz_upload-wert">' + zahlText(k.m3, 2) + '</span><span class="hw-st-dz_upload-einheit">m³</span></p></div>' +
        '<div class="hw-knoepfe hw-st-dz_upload-steuer" data-hw-steuer>' +
        '<button type="button" class="hw-knopf" data-hw-bearb>Bearbeitungen zeigen</button>' +
        '<button type="button" class="hw-knopf" data-hw-zerlegen>Zerlegen</button></div>' +
        '<div class="hw-st-dz_upload-legende" data-hw-legende hidden></div>' +
        '<p class="hw-st-dz_upload-wahl" data-hw-wahl aria-live="polite"></p>' +
        '<div class="hw-zettel" data-hw-seite="vorn"><div class="hw-zettel-blatt">' +
        '<section class="hw-zettel-seite hw-zettel-vorn" aria-label="Aus deiner Datei gelesen">' + vorn +
        '<div class="hw-zettel-knoepfe"><button type="button" class="hw-knopf" data-hw-wende>So kommt die Anfrage bei dir an</button>' +
        '<button type="button" class="hw-knopf-still" data-hw-andere>Andere Datei lesen</button></div></section>' +
        '<section class="hw-zettel-seite hw-zettel-hinten" aria-label="Die Anfrage, wie sie bei dir ankommt" inert>' +
        '<div class="hw-anfrage-kopf"><h3 class="hw-anfrage-titel" tabindex="-1">Neue Anfrage über deine Website</h3><p class="hw-anfrage-eingang">Eingang: Freitag, 6:45 Uhr</p></div>' +
        hinten + '<p class="hw-hinweis">Beispiel mit erfundenen Angaben. Gesendet wird nichts.</p>' +
        '<div class="hw-zettel-knoepfe"><button type="button" class="hw-knopf-still" data-hw-vorn>Zurück zum Ergebnis</button></div></section></div></div>';
      ergebnisEl._zeilen = zeilen;
      ablage.hidden = true; ergebnisEl.hidden = false;
      el.setAttribute('data-hw-schritt', 'datei');
      if (buehne.ohne3d) ergebnisEl.querySelector('[data-hw-steuer]').hidden = true;
      var h = ergebnisEl.querySelector('.hw-zettel-vorn h3');
      try { h.focus({ preventScroll: true }); } catch (e) { h.focus(); }
      sichtbar();
    }
    function sichtbar() {
      // Ergebnis ins Bild holen. Am Handy die Werkbank an den oberen Rand (oben Modell, darunter die Zahlen).
      var art = HW.ruhig() ? 'auto' : 'smooth', werk = el.querySelector('.hw-st-werk');
      if (window.matchMedia && matchMedia('(max-width: 860px)').matches) {
        var r = werk.getBoundingClientRect();
        if (Math.abs(r.top) > 2) window.scrollTo({ top: window.scrollY + r.top, behavior: art });
      } else {
        var q = ergebnisEl.getBoundingClientRect();
        if (q.top < 0 || q.top > window.innerHeight * 0.6) window.scrollTo({ top: window.scrollY + werk.getBoundingClientRect().top - 24, behavior: art });
      }
    }
    function zurueckZurAblage(still) {
      stoppeBau();
      if (!still) lauf++;
      if (letztes) { HWLeser.freigeben(letztes); letztes = null; }
      z.bearb = false; z.zerlegt = false; z.zeile = null;
      ergebnisEl.hidden = true; ergebnisEl.innerHTML = ''; ablage.hidden = false; versteckeMeldung();
      el.setAttribute('data-hw-schritt', 'schau');
      buehne.tu(function (b) { b.markiere(null); b.waehle(null, { still: true }); faerben(b); if (b.explosionsGrad) b.explosion(0, { dauer: 0 }); });
      var ziel = input;
      try { ziel.focus({ preventScroll: true }); } catch (e) { ziel.focus(); }
      var r = el.querySelector('.hw-st-werk').getBoundingClientRect();
      if (r.top < 0) window.scrollTo({ top: window.scrollY + r.top - 24, behavior: HW.ruhig() ? 'auto' : 'smooth' });
    }

    function waehleZeile(i, von) {
      z.zeile = i == null ? null : i;
      var zeilen = ergebnisEl._zeilen || [], info = ergebnisEl.querySelector('[data-hw-wahl]');
      Array.prototype.forEach.call(ergebnisEl.querySelectorAll('tr[data-hw-zeile]'), function (tr) {
        var an = z.zeile != null && +tr.getAttribute('data-hw-zeile') === z.zeile;
        tr.classList.toggle('hw-st-dz_upload-an', an);
        tr.setAttribute('aria-pressed', String(an));
        if (an) { var d = tr.closest('details'); if (d) d.open = true; }
      });
      if (von !== 'modell') buehne.tu(function (b) { b.waehle(null, { still: true }); });
      buehne.tu(function (b) { b.markiere(z.zeile); });
      if (info) {
        var r = z.zeile != null ? zeilen[z.zeile] : null;
        info.innerHTML = r ? '<b>Gewählt:</b> ' + esc(r.name) + ', ' + quer(r) + NBSP + 'mm, ' + meterText(r.L / 1000, 2) + ', ' + r.anzahl + NBSP + 'Stück' +
          ' <button type="button" class="hw-knopf-still" data-hw-abwaehlen>Auswahl aufheben</button>' : '';
      }
    }
    function legende() {
      var l = ergebnisEl.querySelector('[data-hw-legende]');
      if (!l) return;
      if (!z.bearb || !letztes) { l.hidden = true; l.innerHTML = ''; return; }
      var teile = letztes.modell.teile || [], zaehl = {}, max = 1;
      teile.forEach(function (t) { var n = (t.bearb || []).length; zaehl[n] = (zaehl[n] || 0) + (t.anzahl || 1); max = Math.max(max, n); });
      var stufen = Object.keys(zaehl).map(Number).sort(function (a, b) { return a - b; });
      l.innerHTML = '<p class="hw-klein">Je dunkler das Holz, desto mehr Bearbeitungen. Bearbeitungen sind zum Beispiel Zapfen, Kerven (Kerben für das Auflager) und Bohrungen.</p><ul>' +
        stufen.map(function (n) {
          return '<li><span class="hw-st-dz_upload-farbe" style="background:' + mische(HELL, DUNKEL, n / max) + '"></span>' +
            n + (n === 1 ? ' Bearbeitung' : ' Bearbeitungen') + ': ' + zaehl[n] + (zaehl[n] === 1 ? ' Teil' : ' Teile') + '</li>';
        }).join('') + '</ul>';
      l.hidden = false;
    }
    function wende(seite) {
      var zt = ergebnisEl.querySelector('.hw-zettel'); if (!zt) return;
      var vorn = zt.querySelector('.hw-zettel-vorn'), hinten = zt.querySelector('.hw-zettel-hinten'), zu = seite === 'hinten' ? hinten : vorn, weg = seite === 'hinten' ? vorn : hinten;
      zt.setAttribute('data-hw-seite', seite);
      zu.removeAttribute('inert'); weg.setAttribute('inert', '');
      var h = zu.querySelector('h3');
      try { h.focus({ preventScroll: true }); } catch (e) { h.focus(); }
      var r = zt.getBoundingClientRect(), oben = (window.matchMedia && matchMedia('(max-width: 860px)').matches) ? el.querySelector('.hw-buehne').getBoundingClientRect().height : 0;
      if (r.top < oben) window.scrollTo({ top: window.scrollY + r.top - oben - 16, behavior: HW.ruhig() ? 'auto' : 'smooth' });
      if (seite === 'hinten') HW.ereignis('Planungsdatei: Anfrage angesehen', '', el);
    }

    pult.addEventListener('click', function (e) {
      var k = e.target.closest('button,tr[data-hw-zeile]'); if (!k || !pult.contains(k)) return;
      if (k.matches('tr[data-hw-zeile]')) { var i = +k.getAttribute('data-hw-zeile'); waehleZeile(z.zeile === i ? null : i, 'liste'); return; }
      if (k.hasAttribute('data-hw-bearb')) {
        z.bearb = !z.bearb; k.classList.toggle('hw-an', z.bearb); k.textContent = z.bearb ? 'Holzfarbe zeigen' : 'Bearbeitungen zeigen';
        buehne.tu(faerben); legende();
      } else if (k.hasAttribute('data-hw-zerlegen')) {
        z.zerlegt = !z.zerlegt; k.classList.toggle('hw-an', z.zerlegt); k.textContent = z.zerlegt ? 'Zusammensetzen' : 'Zerlegen';
        buehne.tu(function (b) { b.explosion(z.zerlegt ? 1 : 0); });
      } else if (k.hasAttribute('data-hw-wende')) wende('hinten');
      else if (k.hasAttribute('data-hw-vorn')) wende('vorn');
      else if (k.hasAttribute('data-hw-andere')) zurueckZurAblage();
      else if (k.hasAttribute('data-hw-abwaehlen')) waehleZeile(null, 'liste');
    });
    pult.addEventListener('keydown', function (e) {
      var tr = e.target.closest && e.target.closest('tr[data-hw-zeile]');
      if (tr && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tr.click(); }
    });
    el.setAttribute('data-hw-schritt', 'schau');
    if (window.IntersectionObserver) new IntersectionObserver(function (e) {
      if (e[e.length - 1].isIntersecting) el.setAttribute('data-hw-im-bild', ''); else el.removeAttribute('data-hw-im-bild');
    }).observe(pult);

    /* ---------- Öffentlich: andere Stationen öffnen ihre Datei hier ---------- */
    HW.planungsdatei = {
      oeffne: function (text, dateiname) {
        var werk = el.querySelector('.hw-st-werk');
        werk.scrollIntoView({ block: 'start', behavior: HW.ruhig() ? 'auto' : 'smooth' });
        return lies(String(text || ''), dateiname || 'dachstuhl.btlx');
      },
      el: el
    };
    return HW.lade(HW.pakete.leser);
  });
})();
