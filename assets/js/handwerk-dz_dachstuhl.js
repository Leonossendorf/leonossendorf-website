/* handwerk-dz_dachstuhl.js: Schritt 1 der Unterseite Dachdecker und Zimmerer, EIN Dachstuhl-Planer für Maße und Planungsdatei
   (Helfer C 09.12., zusammengelegt von Helfer D2 am 10.12.2026; früher zwei Stationen „Planungsdatei“ und „Dachstuhl“).
   Leon 10.12., Punkt 19: „Wieso überhaupt gibt es den gleichen Konfi 2 mal?“ Jetzt:
   - Frage 01 „Womit planst du?“: Maße eingeben (vorausgewählt) oder Planungsdatei hochladen.
   - Planungsdatei: beim ersten Wählen ist die Beispieldatei sofort geladen (nichts muss erst angeklickt werden); eigene Datei per Knopf
     oder Ablegen auf der Station. HWLeser liest im Browser, nichts wird gesendet. Die Hölzer erscheinen als Linie und werden in
     Baureihenfolge zu Holz. Aus der Datei geschätzte Hausmaße füllen DIESELBEN Felder Breite, Länge, Neigung.
   - Ein Maß ändern: der Dachstuhl wird nach diesen Maßen gerechnet (HWHolz.dachstuhl). „Wieder die Datei zeigen“ holt die Hölzer zurück.
   - EINE Preisrechnung preis(kennzahlen) für Datei und Maße. Die Beispieldatei ist genau der Dachstuhl, den der Planer für 8,00 × 10,00 m
     und 38° rechnet: gleiche Maße, gleicher Preis. Hat eine Datei mehr oder weniger Hölzer oder Bearbeitungen als der einfache
     Dachstuhl mit ihren Maßen, sagt das Blatt, dass sie darum mehr oder weniger kostet.
   Fragen und Blatt baut HW.fuehrung (Format P2, 10.12.). Die drei Maße teilt die Station über HW.haus mit Dachrechner, Dachfenster
   und Dachaufbau (in beide Richtungen). Der Anker #hw-dz_upload (Werkbank) schaltet auf „Planungsdatei“.
   Öffentlich: HW.dachstuhlPlaner = { datei(text, name) -> Promise, masse({breite, laenge, neigung}), modus(wert), el }.
   Braucht: data-hw-braucht="holz leser dz_weg". */
(function () {
  'use strict';

  var NBSP = ' ';
  /* Höhe des grauen Hauskörpers unter der Decke in mm (ein Geschoss, nur als Sockel für den Dachstuhl) */
  var HAUS_HOEHE = 2600;
  var HAUS_FARBE = '#bfc3c5';
  /* Bereich der Felder; Maße aus einer Datei werden darauf begrenzt */
  var BEREICH = { breite: [6, 12], laenge: [6, 14], neigung: [25, 50] };
  var EMPFEHLUNG_NEIGUNG = 38;
  var BEISPIEL_NAME = 'beispiel-dachstuhl.btlx';
  var DATEI = 'dachstuhl.btlx';
  var UNLESBAR = 'Diese Datei kann die Vorschau nicht lesen.';
  var MASS_WORT = { breite: 'Breite', laenge: 'Länge', neigung: 'Neigung' };

  /* DIE Preisrechnung für Datei und Maße. Beispielpreise, netto, frei gewählt und rund. Stammen aus keinem Angebot und keiner
     Preisliste eines Betriebs (bewusst andere Sätze als im Projekt Schophuis). Dein Betrieb hinterlegt die eigenen. */
  var SATZ = {
    vorbereitung: 600,      // Arbeitsvorbereitung: Planung prüfen, Maschine einrichten, pauschal
    holzJeM3: 680,          // Konstruktionsvollholz je m³
    verschnitt: 0.10,       // 10 % mehr Holz für Verschnitt
    zuschnittJeM: 1.8,      // Abbund: je laufendem Meter Zuschnitt
    jeBearbeitung: 4.5,     // Abbund: je Zapfen, Kerve, Bohrung …
    montageJeTeil: 35,      // Aufrichten auf der Baustelle je Holz
    montageMin: 900,        // Aufrichten mindestens
    von: 0.9, bis: 1.15,    // Spanne um die Summe
    runden: 50
  };
  function preis(k) {
    var holz = k.m3 * (1 + SATZ.verschnitt) * SATZ.holzJeM3;
    var abbund = k.lfm * SATZ.zuschnittJeM + (k.bearbSumme || 0) * SATZ.jeBearbeitung;
    var montage = Math.max(SATZ.montageMin, k.teile * SATZ.montageJeTeil);
    var posten = [
      { name: 'Holz', was: HW.zahlText(k.m3, 2) + NBSP + 'm³ und 10' + NBSP + '% Verschnitt', betrag: holz },
      { name: 'Abbund', was: HW.zahlText(k.lfm, 0) + NBSP + 'm Zuschnitt, ' + (k.bearbSumme || 0) + ' Bearbeitungen', betrag: abbund },
      { name: 'Aufrichten', was: k.teile + ' Hölzer auf der Baustelle', betrag: montage },
      { name: 'Arbeitsvorbereitung', was: 'Planung prüfen, Maschine einrichten', betrag: SATZ.vorbereitung }
    ];
    var summe = 0; posten.forEach(function (p) { summe += p.betrag; });
    var r = SATZ.runden;
    return { posten: posten, summe: summe, von: Math.floor(summe * SATZ.von / r) * r, bis: Math.ceil(summe * SATZ.bis / r) * r };
  }

  /* Baureihenfolge beim Einlesen: bekannte Baugruppen zuerst in dieser Folge, sonst von unten nach oben */
  var REIHE = ['Schwellen', 'Fußpfetten', 'Pfosten', 'Stiele', 'Kopfbänder', 'Streben', 'Pfetten', 'Mittelpfetten', 'Firstpfette', 'Zangen', 'Kehlbalken', 'Sparren'];
  /* „Bearbeitungen zeigen“: Holz wird dunkler, je mehr Bearbeitungen ein Teil hat (bleibt im Holzton) */
  var HELL = [243, 230, 204], DUNKEL = [92, 62, 30];
  var BAUART = {
    einfach: 'Eine Firstpfette oben in der Mitte trägt die Sparren.',
    zweifach: 'Zwei Mittelpfetten tragen die Sparren, weil sie sonst zu weit frei liegen würden.',
    dreifach: 'Firstpfette und zwei Mittelpfetten tragen die Sparren, weil das Haus so breit ist.'
  };
  /* Fachwörter der Stückliste in Alltagssprache (Klappe „Was die Teile sind“) */
  var WORT = {
    'Sparren': 'die schrägen Balken, auf denen die Dachhaut liegt',
    'Fußpfette': 'der Balken oben auf der Außenwand, auf dem die Sparren unten aufliegen',
    'Mittelpfette': 'der lange Balken auf halber Höhe, der die Sparren in der Mitte trägt',
    'Firstpfette': 'der Balken ganz oben, auf dem die Sparren zusammenlaufen',
    'Schwelle': 'der unterste Balken, auf dem die Pfosten stehen',
    'Pfosten': 'die senkrechten Stützen unter den Pfetten',
    'Kopfband': 'die kurze Schräge zwischen Pfosten und Pfette, sie macht den Stuhl steif',
    'Zange': 'zwei Bretter quer durchs Dach, die Sparren und Pfosten zusammenhalten',
    'Kehlbalken': 'der waagerechte Balken zwischen zwei Sparren, etwa auf halber Höhe'
  };
  var KLAMMER = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 4.5 5 10a1.8 1.8 0 0 0 2.5 2.5l6-6a3.2 3.2 0 0 0-4.5-4.5l-6 6a4.6 4.6 0 0 0 6.5 6.5L14 10"/></svg>';

  function rang(t) { var g = (t.spec && t.spec.gruppe) || t.gruppe || '', i = REIHE.indexOf(g); return i < 0 ? 99 : i; }
  function mische(a, b, f) {
    var c = a.map(function (x, i) { return Math.round(x + (b[i] - x) * f); });
    return '#' + c.map(function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
  }
  function rund(x, n) { var f = Math.pow(10, n || 0); return Math.round(x * f) / f; }
  function klemme(x, b) { return Math.max(b[0], Math.min(b[1], x)); }

  /* Haus aus der Datei schätzen: Neigung aus den schrägen Hölzern (Sparren), Länge aus den längsten waagerechten Hölzern
     (Pfetten ragen 30 cm über jeden Giebel), Breite aus dem Abstand der beiden untersten langen Hölzer (Fußpfetten mittig
     auf 36,5 cm Wand). Faustwerte wie im Generator HWHolz.dachstuhl. Gibt null zurück, wenn es nicht geht. */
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
    var h = { breite: klemme(roh.breite, BEREICH.breite), laenge: klemme(roh.laenge, BEREICH.laenge), neigung: klemme(roh.neigung, BEREICH.neigung) };
    h.angepasst = h.breite !== roh.breite || h.laenge !== roh.laenge || h.neigung !== roh.neigung;
    return h;
  }

  /* Der Dachstuhl nach Maßen: Pfettendach aus HWHolz, darunter ein grauer Hauskörper (ein Geschoss) */
  function standardModell(h) {
    var B = Math.round(h.breite * 1000), L = Math.round(h.laenge * 1000);
    var m = HWHolz.dachstuhl({ typ: 'pfetten', breite: B, laenge: L, neigung: h.neigung, ueberstand: Math.round((HW.haus.ueberstand || 0.3) * 1000) });
    m.kontext = (m.kontext || []).filter(function (t) { return t.gruppe !== 'Umgebung'; });
    m.kontext.push({ name: 'Haus', gruppe: 'Umgebung', tri: HWHolz.kiste(-B / 2, 0, -HAUS_HOEHE, B / 2, L, 0), m: HWHolz.EINS,
      stoff: 'hauskoerper', farbe: HAUS_FARBE, aussen: true, bestand: true });
    return m;
  }

  HW.station('dz_dachstuhl', function (el, HW) {
    var haus = HW.haus, esc = HW.esc, zahlText = HW.zahlText;
    var werk = el.querySelector('.hw-st-werk'), ansichtEl = el.querySelector('[data-hw-ansicht]');
    var zahl = HW.zahl(el.querySelector('[data-hw-zahl]'));

    /* ---------- Zustand ---------- */
    var z = {
      weg: 'masse',                 // Antwort auf „Womit planst du?“
      h: { breite: haus.breite, laenge: haus.laenge, neigung: haus.neigung },
      datei: null,                  // gelesene Datei: { r, haus, name, format, beispiel, k, std }
      zeigtDatei: false,            // Modell = Hölzer der Datei (sonst: Dachstuhl nach Maßen)
      liest: false, meldung: '', meldungGrund: '',
      modell: null, k: null, zeile: null, bearb: false, zerlegt: false, jetzt: null
    };
    var START = { breite: z.h.breite, laenge: z.h.laenge, neigung: EMPFEHLUNG_NEIGUNG };
    var lauf = 0, bauTimer = [], ladeTimer = 0, hausTimer = 0, eigen = false, ctl = null, massT = 0, ersterStart = true, wartet = {};
    z.h.neigung = haus.neigung;
    z.modell = standardModell(z.h); z.k = HWHolz.kennzahlen(z.modell.teile);

    /* ---------- Bühne ---------- */
    var buehne = HW.buehne(el.querySelector('[data-hw-buehne]'), {
      label: 'Dachstuhl als 3D-Modell', rand: 1.16,
      onWahl: function (info) { waehleZeile(info && info.haupt ? info.zeile : null, 'modell'); }
    }, function (b) {
      b.laden(z.modell, { kamera: 'iso' });
      faerben(b); masse(b);
      if (z.zeile != null) b.markiere(z.zeile);
      if (z.zerlegt) b.explosion(1, { dauer: 0 });
    });
    function faerben(b) {
      if (!z.bearb) { b.setze(null, { farbe: null }); return; }
      var max = 1;
      b.teile.forEach(function (t) { if (t.haupt) max = Math.max(max, (t.spec.bearb || []).length); });
      b.teile.forEach(function (t) { if (t.haupt) b.setze(t.id, { farbe: mische(HELL, DUNKEL, (t.spec.bearb || []).length / max) }); });
    }
    /* Höchstens eine Maßlinie: die des Maßes, an dem gerade gearbeitet wird (nur beim Dachstuhl nach Maßen) */
    function masse(b) {
      var m = z.modell, x = z.h.breite * 500, y = z.h.laenge * 1000, j = z.zeigtDatei ? null : z.jetzt;
      if (j === 'breite') b.masse([{ von: [-x, 0, 0], bis: [x, 0, 0], versatz: [0, -1100, 0], text: HW.meter(z.h.breite) }]);
      else if (j === 'laenge') b.masse([{ von: [-x, 0, 0], bis: [-x, y, 0], versatz: [-1100, 0, 0], text: HW.meter(z.h.laenge) }]);
      else if (j === 'neigung' && m.masse) b.masse([{ von: [0, 0, 0], bis: [0, 0, m.masse.hoehe], versatz: [0, -1100, 0], text: 'First ' + HW.meter(m.masse.hoehe / 1000) }]);
      else b.masse([]);
    }
    function stoppeBau() { bauTimer.forEach(clearTimeout); bauTimer = []; }
    /* Datei: alle Hölzer als Linie, dann in Baureihenfolge zu Holz (höchstens 1,5 s; Bewegung aus: sofort) */
    function baueAuf(b) {
      stoppeBau();
      if (HW.ruhig()) { b.plan(null, false, { dauer: 0 }); return; }
      var reihe = b.teile.filter(function (t) { return t.haupt; }).sort(function (a, c) {
        return (rang(a) - rang(c)) || (Math.round(a.mitte.z / 150) - Math.round(c.mitte.z / 150)) || (a.mitte.x - c.mitte.x) || (a.index - c.index);
      });
      var n = reihe.length, schritte = Math.min(n, 12), je = Math.ceil(n / Math.max(1, schritte)), takt = 1150 / Math.max(1, schritte);
      for (var s = 0; s < schritte; s++) (function (s) {
        var ids = {}; reihe.slice(s * je, (s + 1) * je).forEach(function (t) { ids[t.id] = true; });
        bauTimer.push(setTimeout(function () { buehne.tu(function (bb) { bb.plan(function (spec, id) { return ids[id]; }, false, { dauer: 300 }); }); }, Math.round(s * takt)));
      })(s);
      bauTimer.push(setTimeout(function () { buehne.tu(function (bb) { bb.plan(null, false, { dauer: 0 }); }); }, 1500));
    }
    /* Modell neu auf die Bühne legen. art: 'datei' (mit Aufbau), 'still' (beim Ziehen, ohne Kamerafahrt) */
    function zeigeModell(art) {
      stoppeBau();
      if (art === 'datei') {
        buehne.wecke().then(function () {
          buehne.tu(function (b) { b.laden(z.modell, { kamera: 'iso', fahrt: false }); b.plan(null, true, { dauer: 0 }); faerben(b); masse(b); if (z.zerlegt) b.explosion(1, { dauer: 0 }); baueAuf(b); });
        });
      } else buehne.tu(function (b) { b.laden(z.modell); faerben(b); masse(b); if (z.zeile != null) b.markiere(z.zeile); if (z.zerlegt) b.explosion(1, { dauer: 0 }); });
      zahl.zeige(z.k.teile, z.k.teile === 1 ? 'Holz' : 'Hölzer');
    }
    function nachMassen(sofort) {
      // Beim Ziehen höchstens etwa alle 90 ms ein neuer Dachstuhl (der Generator braucht ein paar Millisekunden)
      if (ladeTimer) { clearTimeout(ladeTimer); ladeTimer = 0; }
      function los() { ladeTimer = 0; z.modell = standardModell(z.h); z.k = HWHolz.kennzahlen(z.modell.teile); zeigeModell('still'); }
      if (sofort) los(); else ladeTimer = setTimeout(los, 90);
    }
    zahl.zeige(z.k.teile, 'Hölzer');

    /* Maße an die anderen Dach-Stationen weitergeben (beim Ziehen gebündelt) */
    function hausMelden(sofort) {
      if (hausTimer) { clearTimeout(hausTimer); hausTimer = 0; }
      function los() { hausTimer = 0; eigen = true; try { haus.setze({ breite: z.h.breite, laenge: z.h.laenge, neigung: z.h.neigung }); } finally { eigen = false; } }
      if (sofort) los(); else hausTimer = setTimeout(los, 250);
    }

    /* ---------- Planungsdatei lesen ---------- */
    function kartenNeu() { if (ctl) ctl.frageNeu('datei'); }
    function zeigeDateiModell() {
      var d = z.datei; if (!d) return;
      z.zeigtDatei = true; z.zeile = null;
      z.modell = d.r.modell; z.k = d.k;
      if (d.haus) {
        z.h = { breite: d.haus.breite, laenge: d.haus.laenge, neigung: d.haus.neigung };
        if (ctl) { ctl.setzeAntwort('breite', z.h.breite); ctl.setzeAntwort('laenge', z.h.laenge); ctl.setzeAntwort('neigung', z.h.neigung); }
        hausMelden(true);
      }
      zeigeModell('datei');
      kartenNeu();
      if (ctl) ctl.erneuern();
    }
    function verarbeite(r, name, beispiel) {
      z.liest = false;
      if (!r || r.art !== 'modell') {
        var grund = 'Ein Modell entsteht aus BTLx, Hundegger BVX oder einem SEMA-Projekt.';
        if (r && r.art === 'beilage') grund = 'Das ist ' + (r.format ? 'eine Datei der Art „' + r.format + '“' : 'eine Beilage') + '. ' + grund;
        else if (r && r.hinweise && r.hinweise[0]) grund = r.hinweise[0];
        if (r && window.HWLeser) HWLeser.freigeben(r);
        z.meldung = UNLESBAR; z.meldungGrund = grund;
        kartenNeu();
        HW.ereignis('Planungsdatei: nicht lesbar', r ? r.code : '', el);
        return r;
      }
      if (z.datei && z.datei.r !== r && window.HWLeser) HWLeser.freigeben(z.datei.r);
      var h = hausAusModell(r.modell), k = HWHolz.kennzahlen(r.modell.teile);
      // Vergleich: der einfache Dachstuhl, den der Planer für dieselben Maße rechnet
      var std = h ? HWHolz.kennzahlen(standardModell(h).teile) : null;
      z.datei = { r: r, haus: h, k: k, std: std, name: name || (r.datei && r.datei.name) || 'planungsdatei.btlx', format: r.format || '', beispiel: !!beispiel };
      z.meldung = ''; z.meldungGrund = '';
      zeigeDateiModell();
      HW.ereignis('Planungsdatei: gelesen', (beispiel ? 'Beispiel ' : '') + (r.format || r.code), el);
      return r;
    }
    function liesText(text, name, beispiel) {
      var nr = ++lauf;
      z.liest = true; z.meldung = ''; kartenNeu();
      return HW.lade(HW.pakete.leser).then(function () {
        if (nr !== lauf) return null;
        var r; try { r = HWLeser.leseText(text, name); } catch (e) { r = null; }
        return verarbeite(r, name, beispiel);
      }, function () { if (nr === lauf) { z.liest = false; z.meldung = 'Die Vorschau für Planungsdateien lässt sich gerade nicht laden.'; z.meldungGrund = 'Lade die Seite bitte neu.'; kartenNeu(); } });
    }
    function liesDatei(datei) {
      if (!datei) return;
      var nr = ++lauf;
      z.liest = true; z.meldung = ''; kartenNeu();
      HW.lade(HW.pakete.leser).then(function () { return HWLeser.lese(datei); }).then(function (r) { if (nr === lauf) verarbeite(r, datei.name, false); },
        function () { if (nr === lauf) { z.liest = false; z.meldung = UNLESBAR; z.meldungGrund = ''; kartenNeu(); } });
    }
    function beispielAdresse() {
      var a = el.getAttribute('data-hw-beispiel');
      if (a) return a;
      // Die Beispieldatei liegt neben der Seite (handwerk_bauen.py kopiert sie in den Ordner der Unterseite)
      return location.pathname.replace(/[^/]*$/, '') + BEISPIEL_NAME;
    }
    function liesBeispiel() {
      var nr = ++lauf;
      z.liest = true; z.meldung = ''; kartenNeu();
      fetch(beispielAdresse(), { credentials: 'same-origin' }).then(function (a) {
        if (!a.ok) throw new Error('Status ' + a.status);
        return a.text();
      }).then(function (text) {
        if (nr !== lauf) return;
        return liesText(text, BEISPIEL_NAME, true);
      }, function () {
        if (nr !== lauf) return;
        z.liest = false; z.meldung = 'Die Beispieldatei lässt sich gerade nicht laden.'; z.meldungGrund = 'Lade die Seite bitte neu.'; kartenNeu();
      });
    }

    /* ---------- Frage „Deine Planungsdatei“ (art: 'frei'): Karte der Datei, Knopf zum Hochladen, Formate ---------- */
    function karteHTML() {
      var d = z.datei, s = '';
      if (z.liest) s += '<p class="hw-st-dz_dachstuhl-karte-leer" role="status">Die Datei wird gelesen.</p>';
      else if (d) {
        var k = d.k;
        s += '<p class="hw-st-dz_dachstuhl-karte-name">' + KLAMMER + '<span>' + esc(d.name) + '</span></p>' +
          '<p class="hw-st-dz_dachstuhl-karte-info">' + (d.beispiel ? 'Beispieldatei · ' : '') + esc(d.format) + ' · ' + k.teile + (k.teile === 1 ? ' Holz' : ' Hölzer') + ' gelesen</p>';
        if (!z.zeigtDatei) s += '<p class="hw-st-dz_dachstuhl-karte-stand">Du hast ein Maß geändert. Der Dachstuhl folgt jetzt deinen Maßen. ' +
          '<button type="button" class="hw-knopf-still" data-hw-zur-datei>Wieder die Datei zeigen</button></p>';
        else if (d.haus) s += '<p class="hw-st-dz_dachstuhl-karte-stand">Die Maße unten stammen aus der Datei' + (d.haus.angepasst ? ' (an den Planer angepasst)' : '') + '. Ändere, was du willst.</p>';
        else s += '<p class="hw-st-dz_dachstuhl-karte-stand">Hausmaße lassen sich aus dieser Datei nicht lesen. Holzliste und Preis kommen aus der Datei.</p>';
      }
      if (z.meldung) s += '<div class="hw-st-dz_dachstuhl-meldung" role="alert"><p><b>' + esc(z.meldung) + '</b></p>' + (z.meldungGrund ? '<p>' + esc(z.meldungGrund) + '</p>' : '') + '</div>';
      return s;
    }
    function baueDatei(ort) {
      var eigeneDa = z.datei && !z.datei.beispiel;
      ort.innerHTML =
        '<div class="hw-st-dz_dachstuhl-karte" data-hw-karte aria-live="polite">' + karteHTML() + '</div>' +
        '<div class="hw-st-dz_dachstuhl-hoch">' +
        '<label class="hw-knopf hw-st-dz_dachstuhl-wahlknopf"><input type="file" class="hw-st-dz_dachstuhl-input" data-hw-datei accept="' +
        esc(window.HWLeser ? HWLeser.ACCEPT : '.btlx,.bvx,.bvx2,.xml,.sem,.zip') + '" aria-describedby="hw-dz-formate">' +
        (eigeneDa ? 'Andere Planungsdatei hochladen' : 'Eigene Planungsdatei hochladen') + '</label>' +
        '<span class="hw-st-dz_dachstuhl-ziehen">oder hierher ziehen</span>' +
        (eigeneDa ? '<button type="button" class="hw-knopf-still" data-hw-beispiel>Beispieldatei laden</button>' : '') + '</div>' +
        '<p class="hw-klein hw-st-dz_dachstuhl-formate" id="hw-dz-formate">Liest BTLx, Hundegger BVX und SEMA-Projekte. Weitere Abbund-Formate werden bei deinem Betrieb eingerichtet. ' +
        'Die Datei bleibt auf deinem Gerät, hochgeladen wird nichts.</p>' +
        '<p class="hw-st-dz_dachstuhl-herunter"><a href="' + esc(beispielAdresse()) + '" download="' + BEISPIEL_NAME + '">Beispieldatei herunterladen</a></p>';
      var input = ort.querySelector('[data-hw-datei]');
      input.addEventListener('change', function () { var d = input.files && input.files[0]; liesDatei(d); input.value = ''; });
    }

    /* ---------- Weg wählen ---------- */
    function setzeWeg(w, vonAussen) {
      if (w !== 'datei') w = 'masse';
      var war = z.weg; z.weg = w;
      if (vonAussen && ctl && ctl.antworten().weg !== w) ctl.setzeAntwort('weg', w);
      if (w === 'datei') {
        if (!z.datei && !z.liest) liesBeispiel();
        else if (z.datei && !z.zeigtDatei && war !== 'datei') zeigeDateiModell();
      } else if (z.zeigtDatei) {
        // Zurück zu „Maße eingeben“: dieselben Maße, Dachstuhl nach Maßen (bei der Beispieldatei: dieselben Hölzer, derselbe Preis)
        z.zeigtDatei = false; z.zeile = null; nachMassen(true);
        if (ctl) ctl.erneuern();
      }
      el.setAttribute('data-hw-weg', w);
    }

    /* ---------- Blatt ---------- */
    function hausText(h) { return zahlText(h.breite, 2) + NBSP + '×' + NBSP + zahlText(h.laenge, 2) + NBSP + 'm, ' + zahlText(h.neigung, 0) + '°'; }
    function quer(r) { return Math.round(Math.min(r.B, r.H)) + NBSP + '×' + NBSP + Math.round(Math.max(r.B, r.H)); }
    function zeichnung() {
      // Giebelansicht: grauer Hauskörper, Sparren mit Überstand, Pfetten im Schnitt, Pfosten, Zangen; Maße Breite, Firsthöhe, Neigung
      var B = z.h.breite, ue = HW.haus.ueberstand || 0.3, a = z.h.neigung * Math.PI / 180, tan = Math.tan(a);
      var mm = z.zeigtDatei ? standardModell(z.h) : z.modell, stuhl = (mm.masse && mm.masse.stuhl) || 'einfach';
      var H = mm.masse.hoehe / 1000, hh = HAUS_HOEHE / 1000 * 0.55;
      var s = 250 / (B + 2 * ue), ox = 14 + (B / 2 + ue) * s, oy = 12 + (H + 0.1) * s;
      function X(x) { return (ox + x * s).toFixed(1); }
      function Y(y) { return (oy - y * s).toFixed(1); }
      var fp = 0.12, zs = function (x) { return fp + (B / 2 - Math.abs(x)) * tan; };
      var g = '<path class="haus" d="M' + X(-B / 2 - 0.18) + ' ' + Y(0) + 'H' + X(B / 2 + 0.18) + 'V' + Y(-hh) + 'M' + X(-B / 2 - 0.18) + ' ' + Y(0) + 'V' + Y(-hh) + '"/>';
      g += '<path class="holz" d="M' + X(-B / 2 - ue) + ' ' + Y(zs(-B / 2 - ue)) + 'L' + X(0) + ' ' + Y(zs(0)) + 'L' + X(B / 2 + ue) + ' ' + Y(zs(B / 2 + ue)) + '"/>';
      function pfette(x, zo) { return '<rect class="pfette" x="' + (ox + x * s - 3.2).toFixed(1) + '" y="' + Y(zo) + '" width="6.4" height="6.4"/>'; }
      g += pfette(-B / 2, fp + 0.02) + pfette(B / 2, fp + 0.02);
      var pf = [];
      if (stuhl === 'einfach' || stuhl === 'dreifach') pf.push(0);
      if (stuhl === 'zweifach' || stuhl === 'dreifach') pf.push(-B / 4, B / 4);
      pf.forEach(function (x) { var zo = zs(x) - 0.12; g += '<path class="pfosten" d="M' + X(x) + ' ' + Y(0.14) + 'V' + (+Y(zo) + 6).toFixed(1) + '"/>' + pfette(x, zo); });
      if (stuhl === 'zweifach' || stuhl === 'dreifach') { var zz = zs(B / 4) - 0.5, xz = B / 2 - (zz - fp) / tan + 0.1; g += '<path class="zange" d="M' + X(-xz) + ' ' + Y(zz) + 'H' + X(xz) + '"/>'; }
      function mass(x1, y1, x2, y2) { return '<path class="mass" d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + 'M' + (x1 - 3.5) + ' ' + (y1 + 3.5) + 'l7 -7M' + (x2 - 3.5) + ' ' + (y2 + 3.5) + 'l7 -7"/>'; }
      var by = +Y(-hh) + 14;
      g += mass(+X(-B / 2), by, +X(B / 2), by) + '<text x="' + X(0) + '" y="' + (by + 14) + '" text-anchor="middle">' + HW.meter(B) + '</text>';
      var rx = +X(B / 2 + ue) + 14;
      g += mass(rx, +Y(0), rx, +Y(H)) + '<text x="' + (rx + 6) + '" y="' + ((+Y(0) + +Y(H)) / 2 + 4).toFixed(1) + '">First ' + HW.meter(H) + '</text>';
      var r = 26, px = +X(-B / 2), py = +Y(fp + 0.02);
      g += '<path class="mass" d="M' + (px + r) + ' ' + py + 'A' + r + ' ' + r + ' 0 0 0 ' + (px + r * Math.cos(a)).toFixed(1) + ' ' + (py - r * Math.sin(a)).toFixed(1) + '"/>' +
        '<text x="' + (px + r + 5) + '" y="' + (py - 4) + '">' + zahlText(z.h.neigung, 0) + '°</text>';
      var w = Math.ceil(rx + 78), hgt = Math.ceil(by + 20);
      return '<svg class="hw-st-dz_dachstuhl-plan" viewBox="0 0 ' + w + ' ' + hgt + '" role="img" aria-label="Giebelansicht mit Maßen: Hausbreite ' +
        HW.meter(B) + ', Dachneigung ' + zahlText(z.h.neigung, 0) + ' Grad, Firsthöhe ' + HW.meter(H) + ' über der Decke">' + g + '</svg>';
    }
    function titel() {
      if (z.zeigtDatei && !(z.datei && z.datei.haus)) return (z.datei.r.modell.name && z.datei.r.modell.name !== z.datei.name) ? z.datei.r.modell.name : 'Deine Planungsdatei';
      return 'Dachstuhl ' + hausText(z.h);
    }
    function vergleichSatz() {
      var d = z.datei; if (!z.zeigtDatei || !d || !d.std) return '';
      var a = d.k, b = d.std;
      var gleich = a.teile === b.teile && (a.bearbSumme || 0) === (b.bearbSumme || 0) && Math.abs(a.m3 - b.m3) < 0.005 && Math.abs(a.lfm - b.lfm) < 0.05;
      if (gleich) return 'Gleiche Maße, gleicher Preis: Wer oben ' + hausText(d.haus) + ' einträgt, bekommt genau diese Hölzer und diesen Preis.';
      var pa = preis(a).summe, pb = preis(b).summe;
      return 'Deine Datei hat ' + a.teile + ' Hölzer und ' + (a.bearbSumme || 0) + ' Bearbeitungen, ein einfacher Dachstuhl mit diesen Maßen ' +
        b.teile + ' Hölzer und ' + (b.bearbSumme || 0) + ' Bearbeitungen. Darum kostet sie ' + (pa >= pb ? 'mehr' : 'weniger') + ' als mit Maßen geplant.';
    }
    function zeileHTML(r, i, wort) {
      var an = z.zeile === i;
      return '<tr data-hw-zeile="' + i + '" tabindex="0" role="button" aria-pressed="' + an + '"' + (an ? ' class="hw-st-dz_dachstuhl-an"' : '') + '>' +
        '<td class="hw-zahlspalte">' + r.anzahl + '</td><td>' + esc(r.name) + '</td><td>' + quer(r) + '</td><td class="hw-zahlspalte">' + HW.meter(r.L / 1000) + '</td></tr>';
    }
    function vornHTML() {
      var m = z.modell, k = z.k, p = preis(k), zeilen = m.zeilen || [];
      var rows = zeilen.map(zeileHTML);
      var kopf = '<thead><tr><th class="hw-zahlspalte">Stück</th><th>Bauteil</th><th>mm</th><th class="hw-zahlspalte">Länge</th></tr></thead>';
      var offen = z.zeile != null && z.zeile >= 6;
      var liste = '<div class="hw-zettel-quer"><table class="hw-liste"><caption class="hw-nurvorlesen">Stückliste</caption>' + kopf + '<tbody>' + rows.slice(0, 6).join('') + '</tbody></table></div>' +
        (rows.length > 6 ? '<details class="hw-alle"' + (offen ? ' open' : '') + '><summary>Alle ' + zeilen.length + ' Bauteile zeigen</summary><div class="hw-zettel-quer"><table class="hw-liste"><tbody>' + rows.slice(6).join('') + '</tbody></table></div></details>' : '');
      var namen = []; zeilen.forEach(function (r) { if (WORT[r.name] && namen.indexOf(r.name) < 0) namen.push(r.name); });
      var woerter = namen.length ? '<details class="hw-alle"><summary>Was die Teile sind</summary><dl class="hw-zeilen hw-woerter">' +
        namen.map(function (n) { return '<div><dt>' + esc(n) + '</dt><dd>' + esc(WORT[n]) + '</dd></div>'; }).join('') + '</dl></details>' : '';
      var d = z.datei, ausDatei = z.zeigtDatei && d, mitHaus = !ausDatei || d.haus;
      var quelle = ausDatei ? 'Aus ' + (d.beispiel ? 'der Beispieldatei ' : 'deiner Datei ') + d.name + (d.format ? ', ' + d.format : '') : 'Nach deinen Maßen geplant';
      var hinweise = ausDatei ? [d.r.modell.formText].concat(d.r.hinweise || []).filter(function (x, i, a) { return x && a.indexOf(x) === i; })
        .map(function (x) { x = String(x).trim(); return /[.!?]$/.test(x) ? x : x + '.'; }) : (m.hinweise || []);
      if (ausDatei && d.r.experimentell) hinweise.push('Dieses Format liest die Vorschau nur nach Näherung. Bitte die Liste prüfen.');
      var stuhl = (!ausDatei && m.masse && m.masse.stuhl) || '';
      var vergleich = vergleichSatz();
      return '<div><p class="hw-zettel-marke">Dein Dachstuhl</p><h3>' + esc(titel()) + '</h3>' +
        '<p class="hw-st-dz_dachstuhl-quelle">' + esc(quelle) + '</p></div>' +
        (mitHaus ? '<div class="hw-zettel-zeichnung">' + zeichnung() + '</div>' : '') +
        (stuhl ? '<p class="hw-klein">Ein Pfettendach: Die Sparren, also die schrägen Hölzer unter der Dachhaut, liegen auf waagerechten Balken, den Pfetten. ' + esc(BAUART[stuhl] || '') + '</p>' : '') +
        '<dl class="hw-zeilen">' +
        (mitHaus ? '<div><dt>Haus</dt><dd>' + zahlText(z.h.breite, 2) + NBSP + '×' + NBSP + HW.meter(z.h.laenge) + ', ' + zahlText(z.h.neigung, 0) + '°</dd></div>' : '') +
        '<div><dt>Holz</dt><dd>' + k.teile + ' Hölzer, ' + zahlText(k.lfm, 0) + NBSP + 'm, ' + zahlText(k.m3, 2) + NBSP + 'm³</dd></div>' +
        '<div><dt>Bearbeitungen</dt><dd>' + (k.bearbSumme || 0) + '</dd></div>' +
        (!ausDatei && m.masse && m.masse.sparren ? '<div><dt>Sparren</dt><dd>' + m.masse.sparren.b + NBSP + '×' + NBSP + m.masse.sparren.h + NBSP + 'mm</dd></div>' : '') +
        '</dl>' +
        '<p class="hw-st-dz_dachstuhl-h4">Stückliste</p>' +
        '<p class="hw-hinweis">Tipp auf eine Zeile, dann leuchtet das Holz im Modell.</p>' + liste + woerter +
        (hinweise.length ? '<p class="hw-hinweis">' + hinweise.map(esc).join(' ') + '</p>' : '') +
        '<p class="hw-st-dz_dachstuhl-h4">Richtpreis</p>' +
        '<dl class="hw-zeilen hw-st-dz_dachstuhl-posten">' + p.posten.map(function (x) {
          return '<div><dt><b>' + esc(x.name) + '</b><span>' + esc(x.was) + '</span></dt><dd>' + HW.euro(Math.round(x.betrag / 10) * 10) + '</dd></div>';
        }).join('') + '</dl>' +
        '<p class="hw-preis"><span class="hw-preis-name">Richtpreis für Holz, Abbund und Aufrichten, netto</span><span class="hw-preis-wert">' + HW.euroSpanne(p.von, p.bis) + '</span></p>' +
        (vergleich ? '<p class="hw-st-dz_dachstuhl-vergleich">' + esc(vergleich) + '</p>' : '') +
        '<p class="hw-hinweis">Beispielpreise, frei gewählt. Dein Betrieb hinterlegt die eigenen. Holzstärken sind Beispiele, die Statik rechnet der Betrieb.</p>' +
        (!ausDatei ? '<p class="hw-st-dz_dachstuhl-laden"><button type="button" class="hw-knopf-still" data-hw-dz-btlx>Als Planungsdatei herunterladen (BTLx)</button>' +
          '<span class="hw-klein" data-hw-dz-meldung role="status"></span></p>' : '');
    }
    function hintenHTML() {
      var k = z.k, p = preis(k), d = z.datei, ausDatei = z.zeigtDatei && d;
      var anh = ausDatei ? [d.name, 'stueckliste.csv', 'modell-vorschau.png'] : [DATEI, 'stueckliste.csv'];
      return '<dl class="hw-zeilen">' +
        (ausDatei ? '<div><dt>Von</dt><dd>Zimmerei Beispiel, Jan Muster</dd></div><div><dt>Wunsch</dt><dd>Lohnabbund nach unserer Datei</dd></div>'
          : '<div><dt>Von</dt><dd>Mara Beispiel, Neubau in 48431 Rheine</dd></div><div><dt>Wunsch</dt><dd>' + esc(titel()) + ', Pfettendach</dd></div>') +
        '<div><dt>Holz</dt><dd>' + k.teile + ' Hölzer, ' + zahlText(k.m3, 2) + NBSP + 'm³, ' + (k.bearbSumme || 0) + ' Bearbeitungen</dd></div>' +
        '<div><dt>Richtpreis</dt><dd>' + HW.euroSpanne(p.von, p.bis) + '</dd></div>' +
        (ausDatei ? '<div><dt>Wunschtermin</dt><dd>in drei Wochen</dd></div>' : '<div><dt>Rückruf</dt><dd>werktags ab 17 Uhr</dd></div>') + '</dl>' +
        '<ul class="hw-anhaenge">' + anh.map(function (a) { return '<li>' + KLAMMER + esc(a) + '</li>'; }).join('') + '</ul>';
    }

    /* ---------- Die Führung: Fragen untereinander, Blatt darunter ---------- */
    ctl = HW.fuehrung(el, {
      satz: false,
      fragen: [
        { id: 'weg', art: 'wahl', frage: 'Womit planst du?', zwei: !(window.matchMedia && matchMedia('(max-width: 520px)').matches), start: 'masse',
          optionen: [{ wert: 'masse', text: 'Maße eingeben', info: 'Breite, Länge und Dachneigung' },
                     { wert: 'datei', text: 'Planungsdatei hochladen', info: 'Für Betriebe, die bei dir zuschneiden lassen' }] },
        { id: 'datei', art: 'frei', frage: 'Deine Planungsdatei', sichtbar: function (a) { return a.weg === 'datei'; },
          baue: function (ort) { baueDatei(ort); } },
        { id: 'breite', art: 'mass', frage: 'Wie breit ist das Haus?',
          zoll: { name: 'Breite', min: BEREICH.breite[0], max: BEREICH.breite[1], schritt: 0.01, wert: START.breite, einheit: 'm', nachkomma: 2, knopf: 0.1 },
          hinweis: 'Gemessen außen, von Wand zu Wand an der Giebelseite.' },
        { id: 'laenge', art: 'mass', frage: 'Wie lang ist das Haus?',
          zoll: { name: 'Länge', min: BEREICH.laenge[0], max: BEREICH.laenge[1], schritt: 0.01, wert: START.laenge, einheit: 'm', nachkomma: 2, knopf: 0.1 },
          hinweis: 'Gemessen außen, an der Seite, an der später die Regenrinne hängt.' },
        { id: 'neigung', art: 'mass', frage: 'Wie steil soll das Dach sein?',
          zoll: { name: 'Dachneigung', min: BEREICH.neigung[0], max: BEREICH.neigung[1], schritt: 1, wert: START.neigung, einheit: '°', nachkomma: 0, knopf: 1, teilung: 1 },
          vorschlag: 'Steil genug für Ziegel und für ein Zimmer unterm Dach.' }
      ],
      beiStart: function (a) {
        z.weg = a.weg; z.zeigtDatei = false; z.zeile = null;
        el.setAttribute('data-hw-weg', z.weg);
        if (ersterStart) {
          // Erster Aufbau: die Felder zeigen das Haus, wie es gerade ist (es kann schon in einer anderen Station geändert sein)
          ersterStart = false;
          ['breite', 'laenge', 'neigung'].forEach(function (id) { if (a[id] !== z.h[id]) ctl ? ctl.setzeAntwort(id, z.h[id]) : (wartet[id] = z.h[id]); });
          nachMassen(true);
          return;
        }
        // „Alles zurück auf meine Empfehlung“: Maße-Weg, Startmaße, Dachstuhl nach Maßen
        z.h = { breite: a.breite, laenge: a.laenge, neigung: a.neigung };
        nachMassen(true); hausMelden(true);
      },
      beiFrage: function (id) {
        z.jetzt = id;
        if (massT) clearTimeout(massT);
        buehne.tu(masse);
      },
      beiAntwort: function (id, wert, a, info) {
        if (id === 'weg') { setzeWeg(wert); return; }
        if (id === 'datei') return;
        if (!(id in z.h) || z.h[id] === wert) return;
        z.h[id] = wert; z.jetzt = id;
        var warDatei = z.zeigtDatei;
        z.zeigtDatei = false; if (warDatei) z.zeile = null;
        nachMassen(info.fest);
        hausMelden(info.fest);
        if (warDatei) kartenNeu();
        // Die Maßlinie verschwindet kurz nach dem Loslassen
        if (massT) clearTimeout(massT);
        if (info.fest) massT = setTimeout(function () { z.jetzt = null; buehne.tu(masse); }, 2200);
      },
      zettel: function () {
        return { vorn: vornHTML(), hinten: hintenHTML(), eingang: z.zeigtDatei ? 'Freitag, 6:45 Uhr' : 'Dienstag, 20:48 Uhr' };
      }
    });

    // Der erste Aufbau läuft in einer Mikroaufgabe; ctl ist dann gesetzt. Sonst hier nachholen.
    Object.keys(wartet).forEach(function (id) { ctl.setzeAntwort(id, wartet[id]); });

    /* Haus wurde in einer anderen Station geändert: Felder und Dachstuhl nachziehen */
    haus.beiAenderung(function (h) {
      if (eigen) return;
      if (h.breite === z.h.breite && h.laenge === z.h.laenge && h.neigung === z.h.neigung) return;
      z.h = { breite: h.breite, laenge: h.laenge, neigung: h.neigung };
      ['breite', 'laenge', 'neigung'].forEach(function (id) { if (ctl.antworten()[id] !== z.h[id]) ctl.setzeAntwort(id, z.h[id]); });
      var warDatei = z.zeigtDatei;
      z.zeigtDatei = false; if (warDatei) { z.zeile = null; kartenNeu(); }
      nachMassen(true);
      ctl.erneuern();
    });

    /* ---------- Bedienung ---------- */
    function waehleZeile(i, von) {
      z.zeile = i == null ? null : i;
      Array.prototype.forEach.call(el.querySelectorAll('tr[data-hw-zeile]'), function (tr) {
        var an = z.zeile != null && +tr.getAttribute('data-hw-zeile') === z.zeile;
        tr.classList.toggle('hw-st-dz_dachstuhl-an', an); tr.setAttribute('aria-pressed', String(an));
        if (an) { var d = tr.closest('details'); if (d && !d.open) d.open = true; }
      });
      if (von !== 'modell') buehne.tu(function (b) { b.waehle(null, { still: true }); });
      buehne.tu(function (b) { b.markiere(z.zeile); });
    }
    function btlx() { return HWHolz.alsBTLx(z.modell, { firma: 'Beispiel', programm: 'Dachstuhl-Planer (Beispiel)' }); }
    function herunterladen() {
      var url = URL.createObjectURL(new Blob([btlx()], { type: 'application/xml' }));
      var a = document.createElement('a'); a.href = url; a.download = DATEI; a.hidden = true;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      var p = el.querySelector('[data-hw-dz-meldung]'); if (p) p.textContent = ' Die Datei ' + DATEI + ' liegt jetzt in deinen Downloads.';
      HW.ereignis('Dachstuhl: Datei geladen', titel(), el);
    }
    el.addEventListener('click', function (e) {
      var k = e.target.closest('button,tr[data-hw-zeile]'); if (!k || !el.contains(k)) return;
      if (k.matches('tr[data-hw-zeile]')) { var i = +k.getAttribute('data-hw-zeile'); waehleZeile(z.zeile === i ? null : i, 'liste'); return; }
      if (k.hasAttribute('data-hw-bearb')) {
        z.bearb = !z.bearb; k.setAttribute('aria-pressed', String(z.bearb)); k.textContent = z.bearb ? 'Holzfarbe zeigen' : 'Bearbeitungen zeigen';
        buehne.tu(faerben);
      } else if (k.hasAttribute('data-hw-zerlegen')) {
        z.zerlegt = !z.zerlegt; k.setAttribute('aria-pressed', String(z.zerlegt)); k.textContent = z.zerlegt ? 'Zusammensetzen' : 'Zerlegen';
        buehne.tu(function (b) { b.explosion(z.zerlegt ? 1 : 0); });
      } else if (k.hasAttribute('data-hw-zur-datei')) zeigeDateiModell();
      else if (k.hasAttribute('data-hw-beispiel')) liesBeispiel();
      else if (k.hasAttribute('data-hw-dz-btlx')) herunterladen();
    });
    el.addEventListener('keydown', function (e) {
      var tr = e.target.closest && e.target.closest('tr[data-hw-zeile]');
      if (tr && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tr.click(); }
    });

    /* Ziehen und Ablegen: auf die ganze Station (sonst würde der Browser die Datei öffnen). Schaltet auf „Planungsdatei“. */
    var ziel = 0;
    function istDatei(e) { var t = e.dataTransfer && e.dataTransfer.types; return t && Array.prototype.indexOf.call(t, 'Files') >= 0; }
    el.addEventListener('dragenter', function (e) { if (!istDatei(e)) return; e.preventDefault(); ziel++; el.setAttribute('data-hw-ziehen', ''); });
    el.addEventListener('dragover', function (e) { if (!istDatei(e)) return; e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; });
    el.addEventListener('dragleave', function (e) { if (!istDatei(e)) return; ziel = Math.max(0, ziel - 1); if (!ziel) el.removeAttribute('data-hw-ziehen'); });
    el.addEventListener('drop', function (e) {
      if (!istDatei(e)) return;
      e.preventDefault(); ziel = 0; el.removeAttribute('data-hw-ziehen');
      var d = e.dataTransfer.files && e.dataTransfer.files[0];
      if (!d) return;
      lauf++;                               // ein laufendes Laden der Beispieldatei zählt nicht mehr
      z.weg = 'datei'; ctl.setzeAntwort('weg', 'datei'); el.setAttribute('data-hw-weg', 'datei');
      liesDatei(d);
    });

    /* Verweise auf #hw-dz_upload (Einstieg, Vorteile, Referenz) öffnen den Planer auf „Planungsdatei“ */
    function zurDatei() { setzeWeg('datei', true); }
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href$="#hw-dz_upload"]');
      if (a) setTimeout(zurDatei, 0);
    });
    window.addEventListener('hashchange', function () { if (location.hash === '#hw-dz_upload') zurDatei(); });
    if (location.hash === '#hw-dz_upload') Promise.resolve().then(zurDatei);

    el.setAttribute('data-hw-weg', 'masse');
    if (ansichtEl) ansichtEl.hidden = false;
    HW.dachstuhlPlaner = {
      datei: function (text, name) { lauf++; z.weg = 'datei'; ctl.setzeAntwort('weg', 'datei'); el.setAttribute('data-hw-weg', 'datei'); return liesText(String(text || ''), name || DATEI, false); },
      masse: function (o) { ['breite', 'laenge', 'neigung'].forEach(function (id) { if (o && o[id] != null) { z.h[id] = +o[id]; ctl.setzeAntwort(id, +o[id]); } }); z.zeigtDatei = false; nachMassen(true); hausMelden(true); ctl.erneuern(); },
      modus: function (w) { setzeWeg(w, true); },
      preis: preis, hausAusModell: hausAusModell,
      zustand: function () { var p = preis(z.k); return { weg: z.weg, zeigtDatei: z.zeigtDatei, haus: { breite: z.h.breite, laenge: z.h.laenge, neigung: z.h.neigung }, teile: z.k.teile, bearb: z.k.bearbSumme, von: p.von, bis: p.bis, summe: p.summe, datei: z.datei ? z.datei.name : null }; },
      el: el
    };
    return HW.lade(HW.pakete.leser);
  });
})();
