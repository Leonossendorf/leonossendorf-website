/* handwerk-dz_upload.js: Schritt 1 „Datei“ der Unterseite Dachdecker und Zimmerer (Neubau Schauraum, Helfer C, 09.12.2026).
   Ablauf: Schaustand = Beispiel-Dachstuhl als Linienzeichnung. „Datei auswählen“ (oder ablegen, ganze Fläche klickbar) oder
   „Beispieldatei laden“ (lädt sie direkt, ohne Download) -> HWLeser liest im Browser (BTLx, Hundegger BVX, SEMA-Projekt; nichts wird
   gesendet) -> die Hölzer erscheinen als Linie und werden in Baureihenfolge zu Holz (höchstens 1,5 s, Bewegung aus: sofort).
   Ergebnis: drei Zahlen, „Bearbeitungen zeigen“, „Zerlegen“, ein helles Blatt mit Stückliste („12 verschiedene Bauteile, zusammen
   64 Hölzer“, Knopf „Alle 12 Bauteile zeigen“), grober Kostenvoranschlag (Beispielpreise: Holz, Abbund, Montage, Arbeitsvorbereitung)
   und Wende zur Anfrage. Darunter groß Schritt 2: „Im Dachstuhl-Planer weiterplanen“ (Breite, Länge, Neigung aus der Datei geschätzt,
   an HW.dachstuhlPlaner.oeffne übergeben, sonst nur HW.haus gesetzt und hingesprungen).
   Öffentlich: HW.planungsdatei.oeffne(text, dateiname) -> Promise(Ergebnis) (die Station Dachstuhl öffnet ihre Datei hier).
   Braucht: data-hw-braucht="holz leser dz_weg". */
(function () {
  'use strict';

  var NBSP = ' ';
  var UNLESBAR = 'Diese Datei kann die Vorschau nicht lesen. Probier die Beispieldatei.';
  /* Baureihenfolge: bekannte Baugruppen zuerst in dieser Folge, sonst von unten nach oben */
  var REIHE = ['Schwellen', 'Fußpfetten', 'Pfosten', 'Stiele', 'Kopfbänder', 'Streben', 'Pfetten', 'Mittelpfetten', 'Firstpfette', 'Zangen', 'Kehlbalken', 'Sparren'];
  /* „Bearbeitungen zeigen“: Holz wird dunkler, je mehr Bearbeitungen ein Teil hat (bleibt im Holzton) */
  var HELL = [243, 230, 204], DUNKEL = [92, 62, 30];
  var BUEROKLAMMER = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 4.5 5 10a1.8 1.8 0 0 0 2.5 2.5l6-6a3.2 3.2 0 0 0-4.5-4.5l-6 6a4.6 4.6 0 0 0 6.5 6.5L14 10"/></svg>';
  var SICHTBAR = 8;   // so viele Bauteile stehen sofort in der Stückliste, der Rest hinter „Alle … Bauteile zeigen“
  /* Beispielpreise für den groben Kostenvoranschlag, netto, frei gewählt und rund. Stammen aus keinem Angebot und keiner Preisliste
     eines Betriebs (bewusst andere Sätze als im Projekt Schophuis). Dein Betrieb hinterlegt die eigenen. */
  var SATZ = {
    vorbereitung: 600,      // Arbeitsvorbereitung: Datei prüfen, Maschine einrichten, pauschal
    holzJeM3: 680,          // Konstruktionsvollholz je m³
    verschnitt: 0.10,       // 10 % mehr Holz für Verschnitt
    zuschnittJeM: 1.8,      // Abbund: je laufendem Meter Zuschnitt
    jeBearbeitung: 4.5,     // Abbund: je Zapfen, Kerve, Bohrung …
    montageJeTeil: 35,      // Montage: Aufrichten auf der Baustelle je Holz
    montageMin: 900,        // Montage mindestens
    von: 0.9, bis: 1.15,    // Spanne um die Summe
    runden: 50
  };
  /* Bereich des Dachstuhl-Planers (Schritt 2): Maße aus der Datei werden darauf begrenzt */
  var PLANER = { breite: [6, 12], laenge: [6, 14], neigung: [25, 50] };

  function rang(t) {
    var g = (t.spec && t.spec.gruppe) || t.gruppe || '', i = REIHE.indexOf(g);
    return i < 0 ? 99 : i;
  }
  function mische(farbeA, farbeB, f) {
    var c = farbeA.map(function (a, i) { return Math.round(a + (farbeB[i] - a) * f); });
    return '#' + c.map(function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
  }
  function rund(x, n) { var f = Math.pow(10, n || 0); return Math.round(x * f) / f; }
  function klemme(x, b) { return Math.max(b[0], Math.min(b[1], x)); }

  /* Haus aus der Datei schätzen: Neigung aus den schrägen Hölzern (Sparren), Länge aus den längsten waagerechten Hölzern
     (Pfetten ragen bei den Beispielmodellen 30 cm über jeden Giebel), Breite aus dem Abstand der beiden untersten langen Hölzer
     (Fußpfetten mittig auf 36,5 cm Wand). Faustwerte ohne Quelle, wie im Dachstuhl-Planer. Gibt null zurück, wenn es nicht geht. */
  function hausAusModell(m) {
    var schraeg = [], waag = [], maxW = 0;
    (m.teile || []).forEach(function (t) {
      var M = t.m; if (!M || !(t.L > 0)) return;
      var X = [M[0], M[1], M[2]], Y = [M[4], M[5], M[6]], Z = [M[8], M[9], M[10]];
      var lx = Math.sqrt(X[0] * X[0] + X[1] * X[1] + X[2] * X[2]) || 1;
      var steig = Math.asin(Math.min(1, Math.abs(X[2]) / lx)) * 180 / Math.PI;
      var mitte = [0, 1, 2].map(function (k) { return M[12 + k] + X[k] / lx * t.L / 2 + Y[k] * (t.H || 0) / 2 + Z[k] * (t.B || 0) / 2; });
      if (steig >= 12 && steig <= 70 && t.L > 2000) schraeg.push(steig);
      else if (steig < 3) { waag.push({ L: t.L, X: X, m: mitte }); if (t.L > maxW) maxW = t.L; }
    });
    if (schraeg.length < 4 || !waag.length || maxW < 4000) return null;
    schraeg.sort(function (a, b) { return a - b; });
    var neigung = Math.round(schraeg[Math.floor(schraeg.length / 2)]);
    var lang = waag.filter(function (w) { return w.L >= maxW * 0.6; });
    var ax = Math.abs(lang[0].X[0]) > Math.abs(lang[0].X[1]) ? 0 : 1, quer = 1 - ax;
    lang = lang.filter(function (w) { return Math.abs(w.X[ax]) > 0.9; });
    if (lang.length < 2) return null;
    var tief = Math.min.apply(null, lang.map(function (w) { return w.m[2]; }));
    var unten = lang.filter(function (w) { return w.m[2] < tief + 150; }).map(function (w) { return w.m[quer]; });
    var d = unten.length >= 2 ? Math.max.apply(null, unten) - Math.min.apply(null, unten) : 0;
    if (d < 3000) return null;
    var roh = { breite: rund((d + 365) / 1000, 2), laenge: rund((maxW - 600) / 1000, 2), neigung: neigung };
    var h = { breite: klemme(roh.breite, PLANER.breite), laenge: klemme(roh.laenge, PLANER.laenge), neigung: klemme(roh.neigung, PLANER.neigung) };
    h.angepasst = h.breite !== roh.breite || h.laenge !== roh.laenge || h.neigung !== roh.neigung;
    return h;
  }

  /* Grober Kostenvoranschlag aus den Zahlen der Datei */
  function voranschlag(k) {
    var holz = k.m3 * (1 + SATZ.verschnitt) * SATZ.holzJeM3;
    var abbund = k.lfm * SATZ.zuschnittJeM + (k.bearbSumme || 0) * SATZ.jeBearbeitung;
    var montage = Math.max(SATZ.montageMin, k.teile * SATZ.montageJeTeil);
    var posten = [
      { name: 'Holz', was: HW.zahlText(k.m3, 2) + NBSP + 'm³ und 10' + NBSP + '% Verschnitt', betrag: holz },
      { name: 'Abbund', was: HW.zahlText(k.lfm, 0) + NBSP + 'm zuschneiden, ' + (k.bearbSumme || 0) + ' Bearbeitungen', betrag: abbund },
      { name: 'Montage', was: k.teile + ' Hölzer aufrichten', betrag: montage },
      { name: 'Arbeitsvorbereitung', was: 'Datei prüfen, Maschine einrichten', betrag: SATZ.vorbereitung }
    ];
    var summe = 0; posten.forEach(function (p) { summe += p.betrag; });
    var r = SATZ.runden;
    return { posten: posten, summe: summe, von: Math.floor(summe * SATZ.von / r) * r, bis: Math.ceil(summe * SATZ.bis / r) * r };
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
      modell: HWHolz.dachstuhl({ typ: 'pfetten', breite: 8000, laenge: 10000, neigung: 38, umgebung: false }),   // Schaustand: Beispiel als Linie
      leer: true, bearb: false, zerlegt: false, zeile: null, haus: null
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

    /* ---------- Bühne: Linie -> Holz in Baureihenfolge ---------- */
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
      z.haus = hausAusModell(r.modell);
      zeigeErgebnis(r);
      buehne.wecke().then(function () {
        buehne.tu(function (b) {
          b.laden(z.modell, { kamera: 'iso', fahrt: false });
          b.plan(null, true, { dauer: 0 });
          baueAuf(b);
        });
      });
      zahl.zeige(r.kennzahlen.teile, r.kennzahlen.teile === 1 ? 'Holz' : 'Hölzer');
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
    /* Die ganze Ablagefläche ist klickbar (nicht nur der Knopf) */
    feldEl.addEventListener('click', function (e) { if (e.target.closest('label,input,a')) return; input.click(); });

    /* Ziehen und Ablegen: auf die ganze Station. Sonst würde der Browser die Datei öffnen. */
    var ziel = 0;
    function istDatei(e) { var t = e.dataTransfer && e.dataTransfer.types; return t && Array.prototype.indexOf.call(t, 'Files') >= 0; }
    el.addEventListener('dragenter', function (e) { if (!istDatei(e)) return; e.preventDefault(); ziel++; el.setAttribute('data-hw-ziehen', ''); });
    el.addEventListener('dragover', function (e) { if (!istDatei(e)) return; e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; });
    el.addEventListener('dragleave', function (e) { if (!istDatei(e)) return; ziel = Math.max(0, ziel - 1); if (!ziel) el.removeAttribute('data-hw-ziehen'); });
    el.addEventListener('drop', function (e) {
      if (!istDatei(e)) return;
      e.preventDefault(); ziel = 0; el.removeAttribute('data-hw-ziehen');
      var d = e.dataTransfer.files && e.dataTransfer.files[0];
      if (d) liesDatei(d);
    });

    /* ---------- Ergebnis im Pult ---------- */
    function bearbText(liste) {
      if (!liste || !liste.length) return '';
      var n = {}, folge = [];
      liste.forEach(function (b) { var d = HWHolz.bearbeitungDe(b); if (!(d in n)) { n[d] = 0; folge.push(d); } n[d]++; });
      return folge.map(function (d) { return n[d] + '×' + NBSP + d; }).join(', ');
    }
    function quer(r) { return Math.round(Math.min(r.B, r.H)) + NBSP + '×' + NBSP + Math.round(Math.max(r.B, r.H)); }
    function meterText(x, n) { return zahlText(x, n) + NBSP + 'm'; }
    function zeileHTML(r, i) {
      var b = bearbText(r.bearb);
      return '<tr data-hw-zeile="' + i + '" tabindex="0" role="button" aria-pressed="false"' + (i >= SICHTBAR ? ' data-hw-mehr hidden' : '') + '>' +
        '<td class="hw-zahlspalte">' + r.anzahl + '</td><td><span class="hw-st-dz_upload-teil">' + esc(r.name) + '</span>' +
        '<span class="hw-st-dz_upload-quer">' + quer(r) + NBSP + 'mm</span>' +
        '<span class="hw-st-dz_upload-bearb">' + (b ? esc(b) : 'ohne Bearbeitung') + '</span></td>' +
        '<td class="hw-st-dz_upload-mm">' + quer(r) + '</td><td class="hw-zahlspalte">' + meterText(r.L / 1000, 2) + '</td></tr>';
    }
    function hausText(h) { return zahlText(h.breite, 2) + NBSP + '×' + NBSP + zahlText(h.laenge, 2) + NBSP + 'm, ' + h.neigung + '°'; }
    function zeigeErgebnis(r) {
      var k = r.kennzahlen, m = r.modell, zeilen = m.zeilen || [], name = (r.datei && r.datei.name) || 'planungsdatei.btlx';
      var titel = m.name && m.name !== name ? m.name : 'Deine Planungsdatei', v = voranschlag(k);
      var reihen = zeilen.map(zeileHTML), mehr = Math.max(0, zeilen.length - SICHTBAR);
      var liste =
        '<div class="hw-st-dz_upload-liste-kopf"><h4 class="hw-st-dz_upload-h4">Stückliste</h4>' +
        '<p class="hw-st-dz_upload-summe"><b>' + zeilen.length + (zeilen.length === 1 ? ' Bauteil' : ' verschiedene Bauteile') + '</b>, zusammen ' + k.teile + (k.teile === 1 ? ' Holz' : ' Hölzer') + '</p>' +
        '<p class="hw-hinweis">Jede Zeile ist ein Bauteil, die Zahl links sagt, wie oft es vorkommt. Tipp auf eine Zeile, dann leuchtet das Holz im Modell.</p></div>' +
        '<table class="hw-liste hw-st-dz_upload-liste"><caption class="hw-nurvorlesen">Stückliste</caption>' +
        '<colgroup><col class="hw-st-dz_upload-c1"><col><col class="hw-st-dz_upload-c3"><col class="hw-st-dz_upload-c4"></colgroup>' +
        '<thead><tr><th class="hw-zahlspalte">Stück</th><th>Bauteil</th><th class="hw-st-dz_upload-mm">mm</th><th class="hw-zahlspalte">Länge</th></tr></thead>' +
        '<tbody>' + reihen.join('') + '</tbody></table>' +
        (mehr ? '<button type="button" class="hw-knopf-still hw-st-dz_upload-mehr" data-hw-mehr-knopf aria-expanded="false">Alle ' + zeilen.length + ' Bauteile zeigen (noch ' + mehr + ')</button>' : '');
      var hinweise = [m.formText].concat(r.hinweise || []).filter(function (x, i, a) { return x && a.indexOf(x) === i; })
        .map(function (x) { x = String(x).trim(); return /[.!?]$/.test(x) ? x : x + '.'; });
      if (r.experimentell) hinweise.push('Dieses Format liest die Vorschau nur nach Näherung. Bitte die Liste prüfen.');
      var kosten =
        '<div class="hw-st-dz_upload-kosten"><h4 class="hw-st-dz_upload-h4">Grober Kostenvoranschlag</h4>' +
        '<dl class="hw-zeilen hw-st-dz_upload-posten">' + v.posten.map(function (p) {
          return '<div><dt><b>' + esc(p.name) + '</b><span>' + esc(p.was) + '</span></dt><dd>' + HW.euro(Math.round(p.betrag / 10) * 10) + '</dd></div>';
        }).join('') + '</dl>' +
        '<p class="hw-preis"><span class="hw-preis-name">Ungefähr, netto</span><span class="hw-preis-wert">' + HW.euroSpanne(v.von, v.bis) + '</span></p>' +
        '<p class="hw-hinweis">Beispielpreise, frei gewählt. Dein Betrieb hinterlegt die eigenen. Den festen Preis nennt das Angebot.</p></div>';
      var vorn =
        '<div><p class="hw-zettel-marke">Aus deiner Datei gelesen</p><h3 tabindex="-1">' + esc(titel) + '</h3>' +
        '<p class="hw-st-dz_upload-datei">' + esc(name) + ' · ' + esc(r.format || '') + '</p></div>' +
        '<dl class="hw-zeilen">' +
        '<div><dt>Hölzer</dt><dd>' + k.teile + '</dd></div>' +
        '<div><dt>Holz, laufende Meter</dt><dd>' + meterText(k.lfm, 1) + '</dd></div>' +
        '<div><dt>Holzmenge</dt><dd>' + zahlText(k.m3, 2) + NBSP + 'm³</dd></div>' +
        '<div><dt>Bearbeitungen</dt><dd>' + (k.bearbSumme || 0) + '</dd></div>' +
        '<div><dt>Längstes Holz</dt><dd>' + meterText(k.maxL / 1000, 2) + '</dd></div></dl>' +
        '<div class="hw-st-dz_upload-stueck">' + liste + '</div>' + kosten +
        (hinweise.length ? '<p class="hw-hinweis">' + hinweise.map(esc).join(' ') + '</p>' : '');
      var hinten =
        '<dl class="hw-zeilen"><div><dt>Von</dt><dd>Zimmerei Beispiel, Jan Muster</dd></div>' +
        '<div><dt>Wunsch</dt><dd>Lohnabbund nach unserer Datei</dd></div>' +
        '<div><dt>Aus der Datei</dt><dd>' + k.teile + ' Hölzer, ' + meterText(k.lfm, 1) + ', ' + zahlText(k.m3, 2) + NBSP + 'm³</dd></div>' +
        '<div><dt>Bearbeitungen</dt><dd>' + (k.bearbSumme || 0) + '</dd></div>' +
        '<div><dt>Grober Preis</dt><dd>' + HW.euroSpanne(v.von, v.bis) + '</dd></div>' +
        '<div><dt>Wunschtermin</dt><dd>in drei Wochen</dd></div></dl>' +
        '<ul class="hw-anhaenge"><li>' + BUEROKLAMMER + esc(name) + '</li><li>' + BUEROKLAMMER + 'stueckliste.csv</li><li>' + BUEROKLAMMER + 'modell-vorschau.png</li></ul>';
      var h = z.haus;
      var schritt2 =
        '<div class="hw-st-dz_upload-schritt2">' +
        '<p class="hw-st-dz_upload-schritt2-satz"><span class="hw-st-dz_upload-schritt2-nr">Schritt 2</span>' +
        (h ? 'Mit dieser Datei weiterplanen: Haus ' + esc(hausText(h)) + (h.angepasst ? ' (an den Planer angepasst)' : '') + ' wird übernommen.'
          : 'Im Dachstuhl-Planer weiterplanen. Die Maße trägst du dort selbst ein.') + '</p>' +
        '<button type="button" class="hw-knopf-haupt hw-st-dz_upload-weiter" data-hw-weiterplanen>Im Dachstuhl-Planer weiterplanen <span class="pfeil" aria-hidden="true">↓</span></button></div>';
      /* Derselbe Weg noch einmal oben, direkt unter den Kennzahlen: groß und eindeutig (Leon 09.12.: „muss klarer herausstechen“) */
      var schritt2Oben =
        '<button type="button" class="hw-knopf-haupt hw-st-dz_upload-weiter hw-st-dz_upload-oben" data-hw-weiterplanen>' +
        '<span class="hw-st-dz_upload-oben-text"><span class="hw-st-dz_upload-oben-nr">Schritt 2</span>' +
        '<span class="hw-st-dz_upload-oben-titel">Im Dachstuhl-Planer weiterplanen</span>' +
        '<span class="hw-st-dz_upload-oben-satz">' + (h ? 'Haus ' + esc(hausText(h)) + ' aus der Datei wird übernommen.' : 'Die Maße trägst du dort selbst ein.') + '</span></span>' +
        '<span class="pfeil" aria-hidden="true">↓</span></button>';
      ergebnisEl.innerHTML =
        '<div class="hw-st-dz_upload-zahlen" aria-label="Aus der Datei gelesen"><p class="hw-nurvorlesen">' + k.teile + ' Hölzer</p>' +
        '<p><span class="hw-st-dz_upload-wert">' + zahlText(k.lfm, 1) + '</span><span class="hw-st-dz_upload-einheit">m Holz</span></p>' +
        '<p><span class="hw-st-dz_upload-wert">' + zahlText(k.m3, 2) + '</span><span class="hw-st-dz_upload-einheit">m³</span></p>' +
        '<p><span class="hw-st-dz_upload-wert">ab ' + HW.zahlText(v.von, 0) + '</span><span class="hw-st-dz_upload-einheit">€, grob</span></p></div>' +
        schritt2Oben +
        '<div class="hw-knoepfe hw-st-dz_upload-steuer" data-hw-steuer>' +
        '<button type="button" class="hw-knopf" data-hw-bearb aria-pressed="false">Bearbeitungen zeigen</button>' +
        '<button type="button" class="hw-knopf" data-hw-zerlegen aria-pressed="false">Zerlegen</button></div>' +
        '<div class="hw-st-dz_upload-legende" data-hw-legende hidden></div>' +
        '<p class="hw-st-dz_upload-wahl" data-hw-wahl aria-live="polite"></p>' +
        '<div class="hw-zettel" data-hw-seite="vorn"><div class="hw-zettel-blatt">' +
        '<section class="hw-zettel-seite hw-zettel-vorn" aria-label="Aus deiner Datei gelesen">' + vorn +
        '<div class="hw-zettel-knoepfe"><button type="button" class="hw-knopf" data-hw-wende>So kommt die Anfrage bei dir an</button>' +
        '<button type="button" class="hw-knopf-still" data-hw-andere>Andere Datei lesen</button></div></section>' +
        '<section class="hw-zettel-seite hw-zettel-hinten" aria-label="Die Anfrage, wie sie bei dir ankommt" inert>' +
        '<div class="hw-anfrage-kopf"><h3 class="hw-anfrage-titel" tabindex="-1">Neue Anfrage über deine Website</h3><p class="hw-anfrage-eingang">Eingang: Freitag, 6:45 Uhr</p></div>' +
        hinten + '<p class="hw-hinweis">Beispiel mit erfundenen Angaben. Gesendet wird nichts.</p>' +
        '<div class="hw-zettel-knoepfe"><button type="button" class="hw-knopf-still" data-hw-vorn>Zurück zum Ergebnis</button></div></section></div></div>' +
        schritt2;
      ergebnisEl._zeilen = zeilen;
      ablage.hidden = true; ergebnisEl.hidden = false;
      el.setAttribute('data-hw-schritt', 'datei');
      if (buehne.ohne3d) ergebnisEl.querySelector('[data-hw-steuer]').hidden = true;
      var h3 = ergebnisEl.querySelector('.hw-zettel-vorn h3');
      try { h3.focus({ preventScroll: true }); } catch (e) { h3.focus(); }
      sichtbar();
    }
    function sichtbar() {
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
      z.bearb = false; z.zerlegt = false; z.zeile = null; z.haus = null;
      ergebnisEl.hidden = true; ergebnisEl.innerHTML = ''; ablage.hidden = false; versteckeMeldung();
      el.setAttribute('data-hw-schritt', 'schau');
      buehne.tu(function (b) { b.markiere(null); b.waehle(null, { still: true }); faerben(b); if (b.explosionsGrad) b.explosion(0, { dauer: 0 }); });
      var k = el.querySelector('.hw-st-dz_upload-wahl-knopf');
      try { input.focus({ preventScroll: true }); } catch (e) { if (k) k.focus(); }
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
        if (an && tr.hidden) zeigeAlle(true);
      });
      if (von !== 'modell') buehne.tu(function (b) { b.waehle(null, { still: true }); });
      buehne.tu(function (b) { b.markiere(z.zeile); });
      if (info) {
        var r = z.zeile != null ? zeilen[z.zeile] : null;
        info.innerHTML = r ? '<b>Gewählt:</b> ' + esc(r.name) + ', ' + quer(r) + NBSP + 'mm, ' + meterText(r.L / 1000, 2) + ', ' + r.anzahl + NBSP + 'Stück' +
          ' <button type="button" class="hw-knopf-still" data-hw-abwaehlen>Auswahl aufheben</button>' : '';
      }
    }
    function zeigeAlle(an) {
      var k = ergebnisEl.querySelector('[data-hw-mehr-knopf]'), n = (ergebnisEl._zeilen || []).length;
      Array.prototype.forEach.call(ergebnisEl.querySelectorAll('tr[data-hw-mehr]'), function (tr) { tr.hidden = !an; });
      if (k) { k.setAttribute('aria-expanded', String(an)); k.textContent = an ? 'Nur die ersten ' + SICHTBAR + ' Bauteile zeigen' : 'Alle ' + n + ' Bauteile zeigen (noch ' + (n - SICHTBAR) + ')'; }
    }
    function legende() {
      var l = ergebnisEl.querySelector('[data-hw-legende]');
      if (!l) return;
      if (!z.bearb || !letztes) { l.hidden = true; l.innerHTML = ''; return; }
      var teile = letztes.modell.teile || [], zaehl = {}, max = 1;
      teile.forEach(function (t) { var n = (t.bearb || []).length; zaehl[n] = (zaehl[n] || 0) + 1; max = Math.max(max, n); });
      var stufen = Object.keys(zaehl).map(Number).sort(function (a, b) { return a - b; });
      l.innerHTML = '<p class="hw-klein">Je dunkler das Holz, desto mehr Bearbeitungen. Bearbeitungen sind zum Beispiel Zapfen, Kerven (Kerben für das Auflager) und Bohrungen.</p><ul>' +
        stufen.map(function (n) {
          return '<li><span class="hw-st-dz_upload-farbe" style="background:' + mische(HELL, DUNKEL, n / max) + '"></span>' +
            n + (n === 1 ? ' Bearbeitung' : ' Bearbeitungen') + ': ' + zaehl[n] + (zaehl[n] === 1 ? ' Holz' : ' Hölzer') + '</li>';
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
    /* Schritt 2: Maße an den Dachstuhl-Planer geben und hinspringen */
    function weiterplanen() {
      var h = z.haus, name = letztes && letztes.datei ? letztes.datei.name : 'Planungsdatei';
      var ziel = document.getElementById('hw-dz_dachstuhl');
      HW.ereignis('Planungsdatei: weiterplanen', h ? hausText(h) : '', el);
      var p = HW.dachstuhlPlaner;
      if (p && typeof p.oeffne === 'function') { p.oeffne(h ? { breite: h.breite, laenge: h.laenge, neigung: h.neigung, quelle: name } : { quelle: name }); return; }
      if (h && HW.haus) HW.haus.setze({ breite: h.breite, laenge: h.laenge, neigung: h.neigung });
      if (ziel) {
        HW.dachstuhlWartet = h ? { breite: h.breite, laenge: h.laenge, neigung: h.neigung, quelle: name } : { quelle: name };
        ziel.scrollIntoView({ block: 'start', behavior: HW.ruhig() ? 'auto' : 'smooth' });
        if (HW.wecke) { try { HW.wecke(ziel); } catch (e) {} }
      }
    }

    pult.addEventListener('click', function (e) {
      var k = e.target.closest('button,tr[data-hw-zeile]'); if (!k || !pult.contains(k)) return;
      if (k.matches('tr[data-hw-zeile]')) { var i = +k.getAttribute('data-hw-zeile'); waehleZeile(z.zeile === i ? null : i, 'liste'); return; }
      if (k.hasAttribute('data-hw-bearb')) {
        z.bearb = !z.bearb; k.setAttribute('aria-pressed', String(z.bearb)); k.textContent = z.bearb ? 'Holzfarbe zeigen' : 'Bearbeitungen zeigen';
        buehne.tu(faerben); legende();
      } else if (k.hasAttribute('data-hw-zerlegen')) {
        z.zerlegt = !z.zerlegt; k.setAttribute('aria-pressed', String(z.zerlegt)); k.textContent = z.zerlegt ? 'Zusammensetzen' : 'Zerlegen';
        buehne.tu(function (b) { b.explosion(z.zerlegt ? 1 : 0); });
      } else if (k.hasAttribute('data-hw-mehr-knopf')) zeigeAlle(k.getAttribute('aria-expanded') !== 'true');
      else if (k.hasAttribute('data-hw-wende')) wende('hinten');
      else if (k.hasAttribute('data-hw-vorn')) wende('vorn');
      else if (k.hasAttribute('data-hw-andere')) zurueckZurAblage();
      else if (k.hasAttribute('data-hw-abwaehlen')) waehleZeile(null, 'liste');
      else if (k.hasAttribute('data-hw-weiterplanen')) weiterplanen();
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
      hausAusModell: hausAusModell,
      el: el
    };
    return HW.lade(HW.pakete.leser);
  });
})();
