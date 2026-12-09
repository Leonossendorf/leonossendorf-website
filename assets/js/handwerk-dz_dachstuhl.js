/* handwerk-dz_dachstuhl.js: Schritt 2 der Unterseite Dachdecker und Zimmerer, der Dachstuhl-Konfigurator (Schauraum: Helfer C, 09.12.2026).
   Neu 09.12.: HW.dachstuhlPlaner.oeffne({ breite, laenge, neigung, quelle }) übernimmt die Maße aus Schritt 1 (Planungsdatei), zeigt das Band
   „Aus Schritt 1 übernommen“ und startet den Planer mit diesen Maßen. Wartet schon ein Auftrag (HW.dachstuhlWartet), weil Schritt 1 schneller
   war als dieses Skript, wird er beim Start ausgeführt. Im Zettel: „In Schritt 1 als Datei ansehen“ (statt „In Station 1 öffnen“).
   Ablauf: Schaustand (fertiger Dachstuhl in Holz auf dem grauen Hauskörper, Zahl „… Holzteile“) -> „Selbst planen“ -> alles Holz wird
   blaue Risslinie -> Frage 1 Breite, Frage 2 Länge, Frage 3 Dachneigung (je Zollstock). Jede Antwort macht ihr Teil zu Holz:
   Breite die Fußpfetten, Länge Pfosten, Pfetten, Kopfbänder und Zangen, Neigung die Sparren. „Ergebnis zeigen“: der Dachstuhl richtet
   sich einmal aus dem Grundriss auf (bei „Bewegung aus“ steht er sofort). Zettel mit Giebelzeichnung, Stückliste, Beispiel-Richtpreis,
   Download als BTLx und „In Schritt 1 als Datei ansehen“.
   Die drei Maße teilt die Station über HW.haus mit Dachrechner, Dachfenster und Dachaufbau (Änderungen wirken in beide Richtungen).
   Braucht: data-hw-braucht="holz" (three.js, HW3D, HWHolz); den Rahmen (HW.fuehrung, HW.zollstock, HW.zahl, HW.buehne, HW.haus) lädt der Kern. */
(function () {
  'use strict';

  /* Startwerte der Fragen (gleich den Startwerten von HW.haus) */
  var START = { breite: 9, laenge: 11, neigung: 38 };
  /* Höhe des grauen Hauskörpers unter der Decke in mm (ein Geschoss, nur als Sockel für den Dachstuhl) */
  var HAUS_HOEHE = 2600;
  /* etwas dunkler als der Stoff „hauskoerper“, damit der Körper im Licht grau bleibt und das Holz davor steht */
  var HAUS_FARBE = '#bfc3c5';
  /* Frage -> Baugruppen im Modell, die mit der Antwort zu Holz werden */
  var TEILE = { breite: ['Schwellen'], laenge: ['Pfosten', 'Kopfbänder', 'Pfetten', 'Zangen'], neigung: ['Sparren', 'Kehlbalken'] };
  /* Beispielsätze dieser Station (frei gewählt, netto; aus keinem Angebot und keiner Preisliste eines Betriebs) */
  var SAETZE = { planung: 420, holzJeM3: 640, verschnitt: 0.1, zuschnittJeM: 2.2, jeBearbeitung: 4, spanne: 0.15, runden: 100 };
  var DATEI = 'dachstuhl.btlx';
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

  /* Das Modell: Pfettendach aus HWHolz, darunter statt Decke und Putzhaus ein grauer Hauskörper (ein Geschoss) */
  function baueModell(z) {
    var B = Math.round(z.breite * 1000), L = Math.round(z.laenge * 1000);
    var m = HWHolz.dachstuhl({ typ: 'pfetten', breite: B, laenge: L, neigung: z.neigung, ueberstand: Math.round((HW.haus.ueberstand || 0.3) * 1000) });
    m.kontext = (m.kontext || []).filter(function (t) { return t.gruppe !== 'Umgebung'; });
    m.kontext.push({ name: 'Haus', gruppe: 'Umgebung', tri: HWHolz.kiste(-B / 2, 0, -HAUS_HOEHE, B / 2, L, 0), m: HWHolz.EINS,
      stoff: 'hauskoerper', farbe: HAUS_FARBE, aussen: true, bestand: true });
    return m;
  }

  HW.station('dz_dachstuhl', function (el, HW) {
    var haus = HW.haus;
    var z = { breite: haus.breite, laenge: haus.laenge, neigung: haus.neigung };
    var offen = {}, jetzt = null, gestartet = false, sync = false, hausTimer = 0, ctl = null, uebernahme = null;
    var band = el.querySelector('[data-hw-dz-band]'), bandText = el.querySelector('[data-hw-dz-band-text]');
    var zahl = HW.zahl(el.querySelector('[data-hw-zahl]'));
    var m = baueModell(z);

    function farben(b, dauer) {
      Object.keys(TEILE).forEach(function (id) { TEILE[id].forEach(function (g) { b.plan(g, !!offen[id], { dauer: dauer }); }); });
    }
    /* Höchstens eine Maßlinie: die der aktuellen Frage */
    function masse(b) {
      var x = z.breite * 500, y = z.laenge * 1000;
      if (jetzt === 'breite') b.masse([{ von: [-x, 0, 0], bis: [x, 0, 0], versatz: [0, -1100, 0], text: HW.meter(z.breite) }]);
      else if (jetzt === 'laenge') b.masse([{ von: [-x, 0, 0], bis: [-x, y, 0], versatz: [-1100, 0, 0], text: HW.meter(z.laenge) }]);
      else if (jetzt === 'neigung') b.masse([{ von: [0, 0, 0], bis: [0, 0, m.masse.hoehe], versatz: [0, -1100, 0], text: 'First ' + HW.meter(m.masse.hoehe / 1000) }]);
      else b.masse([]);
    }
    var buehne = HW.buehne(el.querySelector('[data-hw-buehne]'), { label: 'Dachstuhl als 3D-Modell', rand: 1.16 }, function (b) {
      b.laden(m, { kamera: 'iso' }); farben(b, 0); masse(b);
    });
    function neuLaden() {
      m = baueModell(z);
      buehne.tu(function (b) { b.laden(m); farben(b, 0); masse(b); });
    }
    function teileZahl() { zahl.zeige(HWHolz.kennzahlen(m.teile).teile, 'Holzteile'); }
    function frageZahl(id) {
      if (id === 'breite') zahl.zeige(z.breite, 'm breit', 2);
      else if (id === 'laenge') zahl.zeige(z.laenge, 'm lang', 2);
      else if (id === 'neigung') zahl.zeige(HW.zahlText(z.neigung, 0) + '°', 'Dachneigung');
    }
    teileZahl();

    /* Maße an die anderen Dach-Stationen weitergeben (beim Ziehen gebündelt, bei „Weiter“ sofort) */
    function hausMelden(sofort) {
      if (hausTimer) { clearTimeout(hausTimer); hausTimer = 0; }
      if (sofort) { haus.setze({ breite: z.breite, laenge: z.laenge, neigung: z.neigung }); return; }
      hausTimer = setTimeout(function () { hausTimer = 0; haus.setze({ breite: z.breite, laenge: z.laenge, neigung: z.neigung }); }, 250);
    }

    ctl = HW.fuehrung(el, {
      fragen: [
        { id: 'breite', art: 'mass', frage: 'Wie breit ist das Haus?',
          zoll: { name: 'Breite', min: 6, max: 12, schritt: 0.01, wert: START.breite, einheit: 'm', nachkomma: 2, knopf: 0.1 },
          hinweis: 'Gemessen außen, von Wand zu Wand an der Giebelseite.' },
        { id: 'laenge', art: 'mass', frage: 'Wie lang ist das Haus?',
          zoll: { name: 'Länge', min: 6, max: 14, schritt: 0.01, wert: START.laenge, einheit: 'm', nachkomma: 2, knopf: 0.1 },
          hinweis: 'Gemessen außen, an der Seite, an der später die Regenrinne hängt.' },
        { id: 'neigung', art: 'mass', frage: 'Wie steil soll das Dach sein?',
          zoll: { name: 'Dachneigung', min: 25, max: 50, schritt: 1, wert: START.neigung, einheit: '°', nachkomma: 0, knopf: 1, teilung: 1 },
          vorschlag: 'Steil genug für Ziegel und für ein Zimmer unterm Dach.' }
      ],
      beiStart: function (a) {
        // „Neu planen“ beginnt mit den Startwerten; das erste „Selbst planen“ übernimmt das Haus, wie es gerade ist
        if (gestartet) { haus.setze({ breite: a.breite, laenge: a.laenge, neigung: a.neigung }); zeigeBand(null); }
        gestartet = true;
        z.breite = haus.breite; z.laenge = haus.laenge; z.neigung = haus.neigung;
        offen = { breite: true, laenge: true, neigung: true }; jetzt = null;
        neuLaden();
        buehne.tu(function (b) { farben(b, 300); });
      },
      beiFrage: function (id, a) {
        jetzt = id;
        // Haus wurde inzwischen in einer anderen Station geändert: Zollstock still nachziehen (das Teil bleibt dabei offen)
        if (a[id] !== z[id] && ctl && ctl.zoll()) { sync = true; ctl.zoll().setze(z[id], false); sync = false; }
        buehne.tu(function (b) { farben(b, 0); masse(b); });
        frageZahl(id);
      },
      beiAntwort: function (id, wert, a, info) {
        var vorher = offen[id], anders = z[id] !== wert;
        z[id] = wert;
        if (!sync) offen[id] = false;
        if (anders) neuLaden();
        if (vorher && !offen[id]) buehne.tu(function (b) { TEILE[id].forEach(function (g) { b.plan(g, true, { dauer: 0 }); b.plan(g, false); }); });
        frageZahl(id);
        buehne.tu(masse);
        if (!sync && (anders || info.fest)) hausMelden(!!info.fest);
      },
      zettel: function () {
        jetzt = null; offen = {};
        // Der Moment: aus dem Grundriss richtet sich der Dachstuhl auf (Bewegung aus: steht sofort)
        buehne.tu(function (b) { farben(b, 0); masse(b); b.aufbau(); });
        teileZahl();
        return { vorn: '<div data-hw-dz-vorn>' + vornHTML() + '</div>', hinten: '<div data-hw-dz-hinten>' + hintenHTML() + '</div>' };
      }
    });

    /* Haus wurde in einer anderen Station geändert */
    haus.beiAenderung(function (h) {
      if (h.breite === z.breite && h.laenge === z.laenge && h.neigung === z.neigung) return;
      z.breite = h.breite; z.laenge = h.laenge; z.neigung = h.neigung;
      neuLaden();
      var schritt = ctl.schritt();
      if (schritt === 'frage') {
        var id = el.getAttribute('data-hw-frage'), zs = ctl.zoll();
        if (zs && id && zs.wert() !== z[id]) { sync = true; zs.setze(z[id], false); sync = false; }
        frageZahl(id);
      } else if (schritt === 'zettel') {
        var v = el.querySelector('[data-hw-dz-vorn]'), r = el.querySelector('[data-hw-dz-hinten]');
        if (v) v.innerHTML = vornHTML();
        if (r) r.innerHTML = hintenHTML();
        teileZahl();
      } else teileZahl();
    });

    /* ---------- Zettel ---------- */
    function zeichnung() {
      // Giebelansicht: grauer Hauskörper, Sparren mit Überstand, Pfetten im Schnitt, Pfosten, Zangen; Maße Breite und Firsthöhe, Neigung
      var B = z.breite, ue = HW.haus.ueberstand || 0.3, a = z.neigung * Math.PI / 180, tan = Math.tan(a), stuhl = (m.masse && m.masse.stuhl) || 'einfach';
      var H = m.masse.hoehe / 1000, hh = HAUS_HOEHE / 1000 * 0.55;           // Haus nur angeschnitten
      var s = 250 / (B + 2 * ue), ox = 14 + (B / 2 + ue) * s, oy = 12 + (H + 0.1) * s;
      function X(x) { return (ox + x * s).toFixed(1); }
      function Y(y) { return (oy - y * s).toFixed(1); }
      var fp = 0.12, zs = function (x) { return fp + (B / 2 - Math.abs(x)) * tan; };   // Oberkante Sparren ungefähr
      var g = '<path class="haus" d="M' + X(-B / 2 - 0.18) + ' ' + Y(0) + 'H' + X(B / 2 + 0.18) + 'V' + Y(-hh) + 'M' + X(-B / 2 - 0.18) + ' ' + Y(0) + 'V' + Y(-hh) + '"/>';
      g += '<path class="holz" d="M' + X(-B / 2 - ue) + ' ' + Y(zs(-B / 2 - ue)) + 'L' + X(0) + ' ' + Y(zs(0)) + 'L' + X(B / 2 + ue) + ' ' + Y(zs(B / 2 + ue)) + '"/>';
      function pfette(x, zo) { return '<rect class="pfette" x="' + (ox + x * s - 3.2).toFixed(1) + '" y="' + Y(zo) + '" width="6.4" height="6.4"/>'; }
      g += pfette(-B / 2, fp + 0.02) + pfette(B / 2 - 0.0, fp + 0.02);
      var pf = [];
      if (stuhl === 'einfach' || stuhl === 'dreifach') pf.push(0);
      if (stuhl === 'zweifach' || stuhl === 'dreifach') pf.push(-B / 4, B / 4);
      pf.forEach(function (x) {
        var zo = zs(x) - 0.12;
        g += '<path class="pfosten" d="M' + X(x) + ' ' + Y(0.14) + 'V' + (+Y(zo) + 6).toFixed(1) + '"/>' + pfette(x, zo);
      });
      if (stuhl === 'zweifach' || stuhl === 'dreifach') {
        var zz = zs(B / 4) - 0.5, xz = B / 2 - (zz - fp) / tan + 0.1;
        g += '<path class="zange" d="M' + X(-xz) + ' ' + Y(zz) + 'H' + X(xz) + '"/>';
      }
      function mass(x1, y1, x2, y2) { return '<path class="mass" d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + 'M' + (x1 - 3.5) + ' ' + (y1 + 3.5) + 'l7 -7M' + (x2 - 3.5) + ' ' + (y2 + 3.5) + 'l7 -7"/>'; }
      var by = +Y(-hh) + 14;
      g += mass(+X(-B / 2), by, +X(B / 2), by) + '<text x="' + X(0) + '" y="' + (by + 14) + '" text-anchor="middle">' + HW.meter(B) + '</text>';
      var rx = +X(B / 2 + ue) + 14;
      g += mass(rx, +Y(0), rx, +Y(H)) + '<text x="' + (rx + 6) + '" y="' + ((+Y(0) + +Y(H)) / 2 + 4).toFixed(1) + '">First ' + HW.meter(H) + '</text>';
      // Neigung: kleiner Bogen an der linken Traufe
      var r = 26, px = +X(-B / 2), py = +Y(fp + 0.02);
      g += '<path class="mass" d="M' + (px + r) + ' ' + py + 'A' + r + ' ' + r + ' 0 0 0 ' + (px + r * Math.cos(a)).toFixed(1) + ' ' + (py - r * Math.sin(a)).toFixed(1) + '"/>' +
        '<text x="' + (px + r + 5) + '" y="' + (py - 4) + '">' + HW.zahlText(z.neigung, 0) + '°</text>';
      var w = Math.ceil(rx + 78), h = Math.ceil(by + 20);
      return '<svg class="hw-st-dz_dachstuhl-plan" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Giebelansicht mit Maßen: Hausbreite ' +
        HW.meter(B) + ', Dachneigung ' + HW.zahlText(z.neigung, 0) + ' Grad, Firsthöhe ' + HW.meter(H) + ' über der Decke">' + g + '</svg>';
    }
    function titel() { return 'Dachstuhl ' + HW.zahlText(z.breite, 2) + ' × ' + HW.meter(z.laenge) + ', ' + HW.zahlText(z.neigung, 0) + '°'; }
    function vornHTML() {
      var k = HWHolz.kennzahlen(m.teile), p = HWHolz.preis(m, SAETZE), stuhl = (m.masse && m.masse.stuhl) || 'einfach';
      var zeilen = m.zeilen.map(function (r) {
        return '<tr><td class="hw-zahlspalte">' + r.anzahl + '</td><td>' + HW.esc(r.name) + '</td><td>' + Math.min(r.B, r.H) + ' × ' + Math.max(r.B, r.H) + '</td><td class="hw-zahlspalte">' + HW.meter(r.L / 1000) + '</td></tr>';
      });
      var kopf = '<thead><tr><th class="hw-zahlspalte">Stück</th><th>Teil</th><th>mm</th><th class="hw-zahlspalte">Länge</th></tr></thead>';
      var liste = '<table class="hw-liste"><caption class="hw-nurvorlesen">Stückliste</caption>' + kopf + '<tbody>' + zeilen.slice(0, 6).join('') + '</tbody></table>' +
        (zeilen.length > 6 ? '<details class="hw-alle"><summary>Alle Teile zeigen</summary><table class="hw-liste"><tbody>' + zeilen.slice(6).join('') + '</tbody></table></details>' : '');
      var hinweise = (m.hinweise || []).map(function (t) { return '<p class="hw-hinweis">' + HW.esc(t) + '</p>'; }).join('');
      var namen = []; m.zeilen.forEach(function (r) { if (WORT[r.name] && namen.indexOf(r.name) < 0) namen.push(r.name); });
      var woerter = namen.length ? '<details class="hw-alle"><summary>Was die Teile sind</summary><dl class="hw-zeilen hw-woerter">' +
        namen.map(function (n) { return '<div><dt>' + HW.esc(n) + '</dt><dd>' + HW.esc(WORT[n]) + '</dd></div>'; }).join('') + '</dl></details>' : '';
      return '<div><p class="hw-zettel-marke">Dein Ergebnis</p><h3>' + HW.esc(titel()) + '</h3></div>' +
        '<div class="hw-zettel-zeichnung">' + zeichnung() + '</div>' +
        '<p class="hw-klein">Ein Pfettendach: Die Sparren, also die schrägen Hölzer unter der Dachhaut, liegen auf waagerechten Balken, den Pfetten. ' + HW.esc(BAUART[stuhl] || '') + '</p>' +
        '<dl class="hw-zeilen"><div><dt>Haus</dt><dd>' + HW.zahlText(z.breite, 2) + ' × ' + HW.meter(z.laenge) + '</dd></div>' +
        '<div><dt>Dachneigung</dt><dd>' + HW.zahlText(z.neigung, 0) + '°</dd></div>' +
        '<div><dt>Sparren</dt><dd>' + m.masse.sparren.b + ' × ' + m.masse.sparren.h + ' mm</dd></div>' +
        '<div><dt>Holz</dt><dd>' + k.teile + ' Teile, ' + HW.zahlText(k.lfm, 0) + ' m, ' + HW.zahlText(k.m3, 2) + ' m³</dd></div></dl>' +
        liste + woerter + hinweise +
        '<p class="hw-preis"><span class="hw-preis-name">Richtpreis für Holz, Zuschnitt und Planung, netto</span><span class="hw-preis-wert">' + HW.euroSpanne(p.von, p.bis) + '</span></p>' +
        '<p class="hw-hinweis">Beispielpreise. Dein Betrieb hinterlegt die eigenen. Holzstärken sind Beispiele. Die Statik rechnet der Betrieb.</p>' +
        '<div class="hw-st-dz_dachstuhl-datei">' +
        '<p class="hw-st-dz_dachstuhl-datei-titel">Dein Dachstuhl als Planungsdatei</p>' +
        '<p class="hw-klein">Im offenen Format BTLx, das Abbund-Programme lesen: Maße und Lage jedes Holzes, die Bearbeitungen nur als Notiz. In Schritt 1 siehst du sie so, wie ein anderer Betrieb sie hochladen würde.</p>' +
        '<div class="hw-knoepfe"><button type="button" class="hw-knopf" data-hw-dz-station1>In Schritt 1 als Datei ansehen</button>' +
        '<button type="button" class="hw-knopf-still" data-hw-dz-btlx>Herunterladen (BTLx)</button></div>' +
        '<p class="hw-klein" data-hw-dz-meldung role="status"></p></div>';
    }
    function hintenHTML() {
      var k = HWHolz.kennzahlen(m.teile), p = HWHolz.preis(m, SAETZE);
      return '<dl class="hw-zeilen"><div><dt>Von</dt><dd>Mara Beispiel, Neubau in 48431 Rheine</dd></div>' +
        '<div><dt>Wunsch</dt><dd>' + HW.esc(titel()) + ', Pfettendach</dd></div>' +
        '<div><dt>Holz</dt><dd>' + k.teile + ' Teile, ' + HW.zahlText(k.m3, 2) + ' m³</dd></div>' +
        '<div><dt>Richtpreis</dt><dd>' + HW.euroSpanne(p.von, p.bis) + '</dd></div>' +
        '<div><dt>Rückruf</dt><dd>werktags ab 17 Uhr</dd></div></dl>' +
        '<ul class="hw-anhaenge"><li>' + KLAMMER + DATEI + '</li><li>' + KLAMMER + 'stueckliste.csv</li></ul>';
    }

    /* ---------- Datei herunterladen und in Station 1 öffnen ---------- */
    function btlx() { return HWHolz.alsBTLx(m, { firma: 'Beispiel', programm: 'Dachstuhl-Planer (Beispiel)' }); }
    function meldung(t) { var p = el.querySelector('[data-hw-dz-meldung]'); if (p) p.textContent = t; }
    function herunterladen() {
      var url = URL.createObjectURL(new Blob([btlx()], { type: 'application/xml' }));
      var a = document.createElement('a'); a.href = url; a.download = DATEI; a.hidden = true;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      meldung('Die Datei ' + DATEI + ' liegt jetzt in deinen Downloads.');
      HW.ereignis('Dachstuhl: Datei geladen', titel(), el);
    }
    function inStation1() {
      var text = btlx(), ziel = document.getElementById('hw-dz_upload');
      function oeffne() { var p = window.HW && window.HW.planungsdatei; if (p && typeof p.oeffne === 'function') { p.oeffne(text, DATEI); return true; } return false; }
      HW.ereignis('Dachstuhl: in Schritt 1', titel(), el);
      if (ziel) {
        ziel.scrollIntoView({ block: 'start', behavior: HW.ruhig() ? 'auto' : 'smooth' });
        var h = ziel.querySelector('h2');
        if (h) { if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1'); try { h.focus({ preventScroll: true }); } catch (e) {} }
      }
      if (oeffne() || !ziel) return;
      if (HW.wecke) { try { HW.wecke(ziel); } catch (e) {} }
      var n = 0, t = setInterval(function () { if (oeffne() || ++n > 30) clearInterval(t); }, 200);
    }
    el.addEventListener('click', function (e) {
      var zu1 = e.target.closest('[data-hw-dz-zu1]');
      if (zu1) {
        var st1 = document.getElementById('hw-dz_upload'); if (!st1) return;
        e.preventDefault();
        st1.scrollIntoView({ block: 'start', behavior: HW.ruhig() ? 'auto' : 'smooth' });
        HW.ereignis('Dachstuhl: zu Schritt 1', '', el);
        return;
      }
      var k = e.target.closest('[data-hw-dz-btlx],[data-hw-dz-station1]'); if (!k || !el.contains(k)) return;
      if (k.hasAttribute('data-hw-dz-btlx')) herunterladen(); else inStation1();
    });

    /* ---------- Schritt 1 -> Schritt 2: Maße aus der Planungsdatei übernehmen und weiterplanen ---------- */
    function zeigeBand(o) {
      uebernahme = o;
      if (!band) return;
      if (!o) { band.hidden = true; return; }
      var t = (o.quelle ? o.quelle : 'Planungsdatei') + (o.breite ? ': Haus ' + HW.zahlText(o.breite, 2) + ' × ' + HW.meter(o.laenge) + ', ' + HW.zahlText(o.neigung, 0) + '°. Ändere, was du willst.' : '. Trag die Maße hier ein.');
      bandText.textContent = t;
      band.hidden = false;
    }
    function oeffne(o) {
      o = o || {};
      if (o.breite && o.laenge && o.neigung) haus.setze({ breite: o.breite, laenge: o.laenge, neigung: o.neigung });
      zeigeBand(o);
      gestartet = false;            // der Start übernimmt das Haus, wie es jetzt ist
      if (ctl.schritt() === 'schau') { var los = el.querySelector('[data-hw-los]'); if (los) los.click(); }
      else ctl.neu();
      var ziel = band && !band.hidden ? band : el;
      setTimeout(function () { ziel.scrollIntoView({ block: 'start', behavior: HW.ruhig() ? 'auto' : 'smooth' }); }, 30);
      HW.ereignis('Dachstuhl: aus Schritt 1', o.quelle || '', el);
    }
    HW.dachstuhlPlaner = { oeffne: oeffne, el: el };
    if (HW.dachstuhlWartet) { var w = HW.dachstuhlWartet; HW.dachstuhlWartet = null; setTimeout(function () { oeffne(w); }, 0); }
  });
})();
