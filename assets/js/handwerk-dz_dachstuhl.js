/* handwerk-dz_dachstuhl.js: Station „Dachstuhl-Planer“ (Unterseite Dachdecker und Zimmerer).
   Helfer C 09.12., D2/D3 10.12., D5 10.12.2026 spät (wieder eine eigene Station, kein Teil eines Riesen-Planers).
   Leon 10.12. spät: „Es fehlt der Wow-Effekt: hier kann der Kunde einfach schieben.“ (R15) · „Nach Datei-Laden plötzlich abgespeckter
   Dachstuhl ohne Bauteile.“ (R12) · „Infos nur dort, wo sie nötig sind.“ (R14)
   - Maße mit drei Schiebern (Breite, Länge, Neigung): Das Modell wächst beim Schieben mit (höchstens alle 70 ms neu gerechnet),
     die große Zahl zeigt kurz das geschobene Maß, eine Maßlinie steht am Modell. Danach wieder der Richtpreis.
   - ODER Planungsdatei (Knopf, Ablegen auf der Station, „Beispieldatei laden“): HWLeser liest im Browser, nichts wird gesendet.
     Die Hölzer erscheinen als Linie und werden in Baureihenfolge zu Holz. Die aus der Datei geschätzten Hausmaße stehen danach in
     denselben Schiebern und bleiben änderbar. Wer ein Maß ändert, bekommt den Dachstuhl nach Maßen, „Wieder die Datei zeigen“ holt
     die Hölzer zurück. Stückliste, Bauteile in Alltagssprache und Richtpreis stehen immer auf dem Blatt, auch mit Datei.
   - Dazu, was ein Angebot braucht: Dachüberstand (Schieber), Bauart, Holz (tönt das Modell), Leistung, Zeitpunkt.
   - EINE Preisrechnung preis(kennzahlen, {holz, leistung}) für Datei und Maße. Die Beispieldatei ist genau der Dachstuhl, den der
     Planer für 8,00 × 10,00 m und 38° rechnet (Pfettendach): gleiche Maße, gleicher Preis.
   - Ein Link auf #hw-dz_upload (Einstieg, Vorteile) lädt die Beispieldatei.
   Fragen und Blatt baut HW.fuehrung (Rahmen). Öffentlich: HW.dachstuhlPlaner = { datei(text, name), dateiObjekt(file), beispiel(),
   masse({breite, laenge, neigung}), modus(wert), zustand(), preis, hausAusModell, ctl, el }.
   Braucht: data-hw-braucht="holz leser". */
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
  var ACCEPT = '.btlx,.bvx,.bvx2,.xml,.sem,.zip';
  var DATEI = 'dachstuhl.btlx';
  var UNLESBAR = 'Diese Datei kann die Vorschau nicht lesen.';
  var MASS_WORT = { breite: 'Breite', laenge: 'Länge', neigung: 'Neigung' };
  var HOLZ_KURZ = { kvh: 'KVH Fichte', bsh: 'Brettschichtholz', douglasie: 'Douglasie' };

  /* DIE Preisrechnung für Datei und Maße. Beispielpreise, netto, frei gewählt und rund. Stammen aus keinem Angebot und keiner
     Preisliste eines Betriebs (bewusst andere Sätze als im Projekt Schophuis). Dein Betrieb hinterlegt die eigenen. */
  var SATZ = {
    vorbereitung: 600,      // Arbeitsvorbereitung: Planung prüfen, Maschine einrichten, pauschal
    holzJeM3: { kvh: 680, bsh: 860, douglasie: 790 },   // je m³: Konstruktionsvollholz Fichte, Brettschichtholz, Douglasie
    lieferung: 380,         // nur abbinden und liefern: Lieferung pauschal statt Aufrichten
    verschnitt: 0.10,       // 10 % mehr Holz für Verschnitt
    zuschnittJeM: 1.8,      // Abbund: je laufendem Meter Zuschnitt
    jeBearbeitung: 4.5,     // Abbund: je Zapfen, Kerve, Bohrung …
    montageJeTeil: 35,      // Aufrichten auf der Baustelle je Holz
    montageMin: 900,        // Aufrichten mindestens
    von: 0.9, bis: 1.15,    // Spanne um die Summe
    runden: 50
  };
  /* o.holz ('kvh', 'bsh', 'douglasie'), o.leistung ('aufrichten', 'liefern', 'beraten'). Ohne o: KVH Fichte, mit Aufrichten. */
  function preis(k, o) {
    o = o || {};
    var hj = SATZ.holzJeM3[o.holz] || SATZ.holzJeM3.kvh;
    var holz = k.m3 * (1 + SATZ.verschnitt) * hj;
    var abbund = k.lfm * SATZ.zuschnittJeM + (k.bearbSumme || 0) * SATZ.jeBearbeitung;
    var montage = Math.max(SATZ.montageMin, k.teile * SATZ.montageJeTeil);
    var posten = [
      { name: 'Holz', was: HW.zahlText(k.m3, 2) + NBSP + 'm³ ' + (HOLZ_KURZ[o.holz] || HOLZ_KURZ.kvh) + ' und 10' + NBSP + '% Verschnitt', betrag: holz },
      { name: 'Abbund', was: HW.zahlText(k.lfm, 0) + NBSP + 'm Zuschnitt, ' + (k.bearbSumme || 0) + ' Bearbeitungen', betrag: abbund },
      o.leistung === 'liefern' ? { name: 'Lieferung', was: 'abgebunden auf die Baustelle', betrag: SATZ.lieferung }
        : { name: 'Aufrichten', was: k.teile + ' Hölzer auf der Baustelle', betrag: montage },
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
    dreifach: 'Firstpfette und zwei Mittelpfetten tragen die Sparren, weil das Haus so breit ist.',
    kehl: 'Ein Kehlbalkendach: Je zwei Sparren stützen sich oben gegenseitig, ein waagerechter Kehlbalken hält sie zusammen. Der Dachraum bleibt frei von Pfosten.'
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
  function standardModell(h, typ) {
    var B = Math.round(h.breite * 1000), L = Math.round(h.laenge * 1000);
    var m = HWHolz.dachstuhl({ typ: typ === 'kehl' ? 'kehl' : 'pfetten', breite: B, laenge: L, neigung: h.neigung, ueberstand: Math.round((h.ueberstand != null ? h.ueberstand : 0.3) * 1000) });
    m.kontext = (m.kontext || []).filter(function (t) { return t.gruppe !== 'Umgebung'; });
    m.kontext.push({ name: 'Haus', gruppe: 'Umgebung', tri: HWHolz.kiste(-B / 2, 0, -HAUS_HOEHE, B / 2, L, 0), m: HWHolz.EINS,
      stoff: 'hauskoerper', farbe: HAUS_FARBE, aussen: true, bestand: true });
    return m;
  }


  /* Holzarten: Tönung der Hölzer im Modell (KVH Fichte = Holzton der Bühne) */
  var HOLZ_FARBE = { kvh: null, bsh: '#e3c896', douglasie: '#bf7f52' };
  var ZEIT = { bald: 'So bald wie möglich', monate: 'In den nächsten Monaten', jahr: 'Nächstes Jahr' };
  var LEISTUNG = { aufrichten: 'Abbinden und aufrichten', liefern: 'Nur abbinden und liefern', beraten: 'Ich möchte beraten werden' };

  HW.station('dz_dachstuhl', function (el, HW) {
    var esc = HW.esc, zahlText = HW.zahlText;
    var ansichtEl = el.querySelector('[data-hw-ansicht]');
    var zahl = HW.zahl(el.querySelector('[data-hw-zahl]'));
    var werk = el.querySelector('.hw-st-werk') || el;

    /* ---------- Zustand (nur diese Station; kein gemeinsames Haus mehr, D5) ---------- */
    var START = { breite: 9, laenge: 11, neigung: 38, ueberstand: 0.3 };
    var RAHMEN = { breite: 11, laenge: 13, neigung: 45, ueberstand: 0.5 };   // danach richtet sich die Kamera einmal aus
    var z = {
      bauart: 'pfetten', holz: 'kvh', leistung: 'aufrichten', zeit: '',
      h: { breite: START.breite, laenge: START.laenge, neigung: START.neigung, ueberstand: START.ueberstand },
      datei: null,                  // gelesene Datei: { r, haus, name, format, beispiel, k, std }
      zeigtDatei: false,            // Modell = Hölzer der Datei (sonst: Dachstuhl nach Maßen)
      liest: false, meldung: '', meldungGrund: '',
      modell: null, k: null, zeile: null, bearb: false, zerlegt: false, jetzt: null
    };
    var lauf = 0, bauTimer = [], ladeTimer = 0, ladeZuletzt = 0, ctl = null, massT = 0, karteEl = null;
    z.modell = standardModell(z.h, z.bauart); z.k = HWHolz.kennzahlen(z.modell.teile);
    function pr() { return preis(z.k, { holz: z.holz, leistung: z.leistung }); }

    /* ---------- Bühne ---------- */
    var buehne = HW.buehne(el.querySelector('[data-hw-buehne]'), {
      label: 'Dachstuhl als 3D-Modell', rand: 1.16,
      /* Umfeld (H6): der Dachstuhl sitzt auf einem Haus mit Fenstern und Haustür, darum Rasen, Weg und hinten eine Hecke (der graue Hauskörper entfällt) */
      umgebung: function (k, m) {
        var h = null; (m.kontext || []).forEach(function (t) { if (t.name === 'Haus' && t.tri) { var a = t.tri, i, r = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (i = 0; i < a.length; i += 3) { r[0] = Math.min(r[0], a[i]); r[1] = Math.min(r[1], a[i + 1]); r[2] = Math.min(r[2], a[i + 2]); r[3] = Math.max(r[3], a[i]); r[4] = Math.max(r[4], a[i + 1]); r[5] = Math.max(r[5], a[i + 2]); } h = r; } });
        if (!h) h = [k.x0 + 300, k.y0 + 300, -HAUS_HOEHE, k.x1 - 300, k.y1 - 300, 0];
        var boden = h[2] - 400, mx = (h[0] + h[3]) / 2;
        return { weg: ['Haus'], boden: boden, haus: { r: [h[0], h[1], h[3], h[4]], ohneDach: true, wandOben: h[5], sockel: 400, tuer: { seite: 'vorn', bei: (h[3] - h[0]) * 0.36 }, ausblenden: false },
          flaechen: [{ art: 'kies', r: [h[0] - 300, h[1] - 300, h[3] + 300, h[4] + 300] }, { art: 'pflaster', r: [h[0] + (h[3] - h[0]) * 0.36 - 700, h[1] - 3800, h[0] + (h[3] - h[0]) * 0.36 + 700, h[1] - 300], kante: [0, 1, 0, 1] }],
          hecke: [{ r: [h[0] - 3400, h[4] + 1900, h[3] + 2400, h[4] + 2600], hoehe: 1300 }],
          platte: [h[0] - 4000, h[1] - 3800, h[3] + 3000, h[4] + 3000], blick: [k.x0 - 600, k.y0 - 1500, boden, k.x1 + 600, k.y1 + 600, k.z1] };
      },
      onWahl: function (info) { waehleZeile(info && info.haupt ? info.zeile : null, 'modell'); }
    }, function (b) {
      // Kamera einmal so, dass auch das größte Haus ins Bild passt; danach bleibt sie stehen und das Modell wächst beim Schieben sichtbar mit
      b.laden(standardModell(RAHMEN, 'pfetten'), { kamera: 'iso' });
      lege(b, z.modell);
      faerben(b); masse(b);
      if (z.zeile != null) b.markiere(z.zeile);
      if (z.zerlegt) b.explosion(1, { dauer: 0 });
    });
    /* Modell tauschen, ohne dass sich die Kamera bewegt (Leon R15: „Kamera ruhig, keine Sprünge“) */
    function lege(b, m) { var bl = b.blick(); b.laden(m, { fahrt: false }); if (bl) b.blick(bl); }
    function faerben(b) {
      if (z.bearb) {
        var max = 1;
        b.teile.forEach(function (t) { if (t.haupt) max = Math.max(max, (t.spec.bearb || []).length); });
        b.teile.forEach(function (t) { if (t.haupt) b.setze(t.id, { farbe: mische(HELL, DUNKEL, (t.spec.bearb || []).length / max) }); });
        return;
      }
      var f = HOLZ_FARBE[z.holz] || null;
      if (!f) { b.setze(null, { farbe: null }); return; }
      b.teile.forEach(function (t) { if (t.haupt) b.setze(t.id, { farbe: f }); });
    }
    /* Höchstens eine Maßlinie: die des Maßes, das gerade geschoben wird (nur beim Dachstuhl nach Maßen) */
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
    /* Modell neu auf die Bühne legen. art: 'datei' (mit Aufbau), sonst bleibt der Blick, wie er ist (keine Kamerafahrt) */
    function zeigeModell(art) {
      stoppeBau();
      if (art === 'datei') {
        buehne.wecke().then(function () {
          buehne.tu(function (b) { lege(b, z.modell); b.plan(null, true, { dauer: 0 }); faerben(b); masse(b); if (z.zerlegt) b.explosion(1, { dauer: 0 }); baueAuf(b); });
        });
      } else buehne.tu(function (b) { lege(b, z.modell); faerben(b); masse(b); if (z.zeile != null) b.markiere(z.zeile); if (z.zerlegt) b.explosion(1, { dauer: 0 }); });
      zahlZeigen();
    }
    /* Beim Schieben wächst das Modell mit: höchstens alle 70 ms neu gerechnet, beim Loslassen sofort */
    function nachMassen(sofort) {
      if (ladeTimer) { clearTimeout(ladeTimer); ladeTimer = 0; }
      function los() { ladeTimer = 0; ladeZuletzt = Date.now(); z.modell = standardModell(z.h, z.bauart); z.k = HWHolz.kennzahlen(z.modell.teile); zeigeModell('still'); }
      var warte = 70 - (Date.now() - ladeZuletzt);
      if (sofort || warte <= 0) los(); else ladeTimer = setTimeout(los, warte);
    }
    /* Große Zahl: der Richtpreis; beim Schieben eines Maßes kurz dessen Wert */
    function zahlZeigen() {
      var j = z.zeigtDatei ? null : z.jetzt;
      if (j === 'breite' || j === 'laenge') { zahl.zeige(z.h[j], 'm ' + MASS_WORT[j], 2); return; }
      if (j === 'neigung') { zahl.zeige(z.h.neigung, '° Neigung', 0); return; }
      if (j === 'ueberstand') { zahl.zeige(z.h.ueberstand, 'm Dachüberstand', 2); return; }
      var p = pr(); zahl.preis([p.von, p.bis]);   // P7, 11.12. (Leon S5): ca. … € inkl. MwSt.
    }
    function massEnde() {   // nach dem Schieben: Maßlinie und Zahl noch kurz stehen lassen, dann wieder der Preis
      if (massT) clearTimeout(massT);
      massT = setTimeout(function () { z.jetzt = null; buehne.tu(masse); zahlZeigen(); }, 1600);
    }

    /* ---------- Planungsdatei lesen ---------- */
    function karteNeu() {
      if (karteEl && karteEl.isConnected) karteEl.innerHTML = karteHTML();
      el.toggleAttribute('data-hw-dz-mitdatei', !!z.datei || z.liest || !!z.meldung);
    }
    function hausText(h) { return zahlText(h.breite, 2) + NBSP + '×' + NBSP + zahlText(h.laenge, 2) + NBSP + 'm, ' + zahlText(h.neigung, 0) + '°'; }
    function masseAntwort() { return { breite: z.h.breite, laenge: z.h.laenge, neigung: z.h.neigung }; }
    function antwortenNeu() {
      if (!ctl) return;
      vorher = masseAntwort();
      ctl.setzeAntworten({ masse: masseAntwort(), bauart: z.bauart, datei: z.datei ? z.datei.name : null });
    }
    function zeigeDateiModell() {
      var d = z.datei; if (!d) return;
      z.zeigtDatei = true; z.zeile = null; z.jetzt = null;
      z.bauart = 'pfetten';
      z.modell = d.r.modell; z.k = d.k;
      if (d.haus) { z.h.breite = d.haus.breite; z.h.laenge = d.haus.laenge; z.h.neigung = d.haus.neigung; }
      zeigeModell('datei');
      karteNeu();
      antwortenNeu();   // die gelesenen Maße stehen in den Schiebern und bleiben änderbar
    }
    function verarbeite(r, name, beispiel) {
      z.liest = false;
      if (!r || r.art !== 'modell') {
        var grund = 'Ein Modell entsteht aus BTLx, Hundegger BVX oder einem SEMA-Projekt.';
        if (r && r.art === 'beilage') grund = 'Das ist ' + (r.format ? 'eine Datei der Art „' + r.format + '“' : 'eine Beilage') + '. ' + grund;
        else if (r && r.hinweise && r.hinweise[0]) grund = r.hinweise[0];
        if (r && window.HWLeser) HWLeser.freigeben(r);
        z.meldung = UNLESBAR; z.meldungGrund = grund;
        karteNeu(); zeilenNeu();
        HW.ereignis('Planungsdatei: nicht lesbar', r ? r.code : '', el);
        return r;
      }
      if (z.datei && z.datei.r !== r && window.HWLeser) HWLeser.freigeben(z.datei.r);
      var h = hausAusModell(r.modell), k = HWHolz.kennzahlen(r.modell.teile);
      // Vergleich: der einfache Dachstuhl (Pfettendach), den der Planer für dieselben Maße rechnet
      var std = h ? HWHolz.kennzahlen(standardModell({ breite: h.breite, laenge: h.laenge, neigung: h.neigung, ueberstand: z.h.ueberstand }, 'pfetten').teile) : null;
      z.datei = { r: r, haus: h, k: k, std: std, name: name || (r.datei && r.datei.name) || 'planungsdatei.btlx', format: r.format || '', beispiel: !!beispiel };
      z.meldung = ''; z.meldungGrund = '';
      zeigeDateiModell();
      HW.ereignis('Planungsdatei: gelesen', (beispiel ? 'Beispiel ' : '') + (r.format || r.code), el);
      return r;
    }
    function zeilenNeu() { if (ctl) ctl.setzeAntwort('datei', z.datei ? z.datei.name : null, true); }
    function fehlerLesen(meldung, grund) { z.liest = false; z.meldung = meldung; z.meldungGrund = grund || ''; karteNeu(); zeilenNeu(); }
    function liesText(text, name, beispiel) {
      var nr = ++lauf;
      z.liest = true; z.meldung = ''; karteNeu(); zeilenNeu();
      return HW.lade(HW.pakete.leser).then(function () {
        if (nr !== lauf) return null;
        var r; try { r = HWLeser.leseText(text, name); } catch (e) { r = null; }
        return verarbeite(r, name, beispiel);
      }, function () { if (nr === lauf) fehlerLesen('Die Vorschau für Planungsdateien lässt sich gerade nicht laden.', 'Lade die Seite bitte neu.'); });
    }
    function liesDatei(datei) {
      if (!datei) return Promise.resolve(null);
      var nr = ++lauf;
      z.liest = true; z.meldung = ''; karteNeu(); zeilenNeu();
      return HW.lade(HW.pakete.leser).then(function () { return HWLeser.lese(datei); }).then(function (r) { if (nr === lauf) return verarbeite(r, datei.name, false); },
        function () { if (nr === lauf) fehlerLesen(UNLESBAR, ''); });
    }
    function beispielAdresse() {
      var a = el.getAttribute('data-hw-beispiel');
      if (a) return a;
      return location.pathname.replace(/[^/]*$/, '') + BEISPIEL_NAME;
    }
    function liesBeispiel() {
      var nr = ++lauf;
      z.liest = true; z.meldung = ''; karteNeu(); zeilenNeu();
      return fetch(beispielAdresse(), { credentials: 'same-origin' }).then(function (a) {
        if (!a.ok) throw new Error('Status ' + a.status);
        return a.text();
      }).then(function (text) {
        if (nr !== lauf) return null;
        return liesText(text, BEISPIEL_NAME, true);
      }, function () {
        if (nr !== lauf) return;
        fehlerLesen('Die Beispieldatei lässt sich gerade nicht laden.', 'Lade die Seite bitte neu.');
      });
    }
    function dateiWeg(still) {
      lauf++;
      if (z.datei && window.HWLeser) HWLeser.freigeben(z.datei.r);
      z.datei = null; z.liest = false; z.meldung = '';
      if (z.zeigtDatei) { z.zeigtDatei = false; z.zeile = null; nachMassen(true); }
      karteNeu();
      if (!still && ctl) ctl.setzeAntwort('datei', null);
    }
    /* Nach Maßen weiter (ein Maß, der Überstand oder die Bauart wurde geändert): die Datei bleibt geladen, „Wieder die Datei zeigen“ holt sie zurück */
    function vonDateiWeg() { if (!z.zeigtDatei) return; z.zeigtDatei = false; z.zeile = null; karteNeu(); }

    /* Karte der Datei in der Frage „Planungsdatei“: Name, was gelesen wurde, ein Satz zum Stand, kleine Knöpfe */
    function karteHTML() {
      var d = z.datei, s = '';
      if (z.liest) return '<p class="hw-dz-karte-satz" role="status">Die Datei wird gelesen.</p>';
      if (z.meldung) return '<p class="hw-dz-karte-meldung" role="alert"><b>' + esc(z.meldung) + '</b> ' + (z.meldungGrund ? esc(z.meldungGrund) : '') + '</p>';
      if (!d) return '';
      var k = d.k;
      s += '<p class="hw-dz-karte-name">' + KLAMMER + '<span>' + esc(d.name) + '</span><span class="hw-dz-karte-info">' + (d.beispiel ? 'Beispieldatei, ' : '') +
        esc(d.format) + ', ' + k.teile + (k.teile === 1 ? ' Holz' : ' Hölzer') + '</span></p>';
      if (!z.zeigtDatei) s += '<p class="hw-dz-karte-satz">Der Dachstuhl folgt jetzt deinen Maßen.</p>' +
        '<button type="button" class="hw-knopf-still" data-hw-zur-datei>Wieder die Datei zeigen</button>';
      else if (d.haus) s += '<p class="hw-dz-karte-satz">Maße aus der Datei' + (d.haus.angepasst ? ' (an den Planer angepasst)' : '') + ', weiter änderbar.</p>';
      else s += '<p class="hw-dz-karte-satz">Hausmaße stehen nicht in der Datei. Holzliste und Preis kommen aus der Datei.</p>';
      s += '<button type="button" class="hw-knopf-still" data-hw-datei-weg>Datei entfernen</button>';
      return s;
    }
    function baueDatei(feld) {
      feld.innerHTML = '<div class="hw-dz-datei">' +
        '<label class="hw-knopf hw-dz-hoch"><input type="file" class="hw-dz-hoch-input" data-hw-dz-datei accept="' + ACCEPT + '">' +
        '<span class="hw-dz-hoch-text">Planungsdatei hochladen<span class="hw-dz-hoch-formate">BTLx, Hundegger BVX, SEMA</span></span></label>' +
        '<button type="button" class="hw-knopf-still hw-dz-beispiel" data-hw-dz-beispiel>Beispieldatei laden</button></div>' +
        '<div class="hw-dz-karte" data-hw-dz-karte aria-live="polite"></div>';
      karteEl = feld.querySelector('[data-hw-dz-karte]');
      karteNeu();
      var input = feld.querySelector('[data-hw-dz-datei]');
      input.addEventListener('change', function () { var f = input.files && input.files[0]; input.value = ''; if (f) { liesDatei(f); HW.ereignis('Dachstuhl: Planungsdatei', 'eigene', el); } });
      feld.addEventListener('click', function (e) {
        if (e.target.closest('[data-hw-dz-beispiel]')) { liesBeispiel(); HW.ereignis('Dachstuhl: Planungsdatei', 'Beispiel', el); }
        else if (e.target.closest('[data-hw-zur-datei]')) zeigeDateiModell();
        else if (e.target.closest('[data-hw-datei-weg]')) dateiWeg();
      });
    }
    /* Datei auf das Modell oder die Fragen ziehen */
    var ziehe = 0;
    function istDatei(e) { var t = e.dataTransfer && e.dataTransfer.types; return t && Array.prototype.indexOf.call(t, 'Files') >= 0; }
    werk.addEventListener('dragenter', function (e) { if (!istDatei(e)) return; e.preventDefault(); ziehe++; el.setAttribute('data-hw-ziehen', ''); });
    werk.addEventListener('dragover', function (e) { if (!istDatei(e)) return; e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; });
    werk.addEventListener('dragleave', function (e) { if (!istDatei(e)) return; ziehe = Math.max(0, ziehe - 1); if (!ziehe) el.removeAttribute('data-hw-ziehen'); });
    werk.addEventListener('drop', function (e) {
      if (!istDatei(e)) return;
      e.preventDefault(); ziehe = 0; el.removeAttribute('data-hw-ziehen');
      var f = e.dataTransfer.files && e.dataTransfer.files[0]; if (f) { liesDatei(f); HW.ereignis('Dachstuhl: Planungsdatei', 'abgelegt', el); }
    });

    /* ---------- Blatt ---------- */
    function zeichnung() {
      // Giebelansicht: grauer Hauskörper, Sparren mit Überstand, Pfetten im Schnitt, Pfosten, Zangen bzw. Kehlbalken; Maße Breite, Firsthöhe, Neigung
      var B = z.h.breite, ue = z.h.ueberstand, a = z.h.neigung * Math.PI / 180, tan = Math.tan(a);
      var mm = z.zeigtDatei ? standardModell(z.h, 'pfetten') : z.modell, stuhl = (mm.masse && mm.masse.stuhl) || (z.bauart === 'kehl' ? 'kehl' : 'einfach');
      var H = (mm.masse && mm.masse.hoehe ? mm.masse.hoehe : B / 2 * tan * 1000) / 1000, hh = HAUS_HOEHE / 1000 * 0.55;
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
      if (stuhl === 'kehl') { var zk = fp + (H - fp) * 0.55, xk = B / 2 - (zk - fp) / tan; g += '<path class="zange" d="M' + X(-xk) + ' ' + Y(zk) + 'H' + X(xk) + '"/>'; }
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
      return (z.zeigtDatei ? 'Dachstuhl ' : (z.bauart === 'kehl' ? 'Kehlbalkendach ' : 'Pfettendach ')) + hausText(z.h);
    }
    function vergleichSatz() {
      var d = z.datei; if (!z.zeigtDatei || !d || !d.std) return '';
      var a = d.k, b = d.std;
      var gleich = a.teile === b.teile && (a.bearbSumme || 0) === (b.bearbSumme || 0) && Math.abs(a.m3 - b.m3) < 0.005 && Math.abs(a.lfm - b.lfm) < 0.05;
      if (gleich) return 'Gleiche Maße, gleicher Preis: Wer ' + hausText(d.haus) + ' schiebt, bekommt genau diese Hölzer und diesen Preis.';
      var o = { holz: z.holz, leistung: z.leistung }, pa = preis(a, o).summe, pb = preis(b, o).summe;
      return 'Deine Datei hat ' + a.teile + ' Hölzer und ' + (a.bearbSumme || 0) + ' Bearbeitungen, ein einfacher Dachstuhl mit diesen Maßen ' +
        b.teile + ' Hölzer und ' + (b.bearbSumme || 0) + ' Bearbeitungen. Darum kostet sie ' + (pa >= pb ? 'mehr' : 'weniger') + ' als mit Maßen geplant.';
    }
    function quer(r) { return Math.round(Math.min(r.B, r.H)) + NBSP + '×' + NBSP + Math.round(Math.max(r.B, r.H)); }
    function zeileHTML(r, i) {
      var an = z.zeile === i;
      return '<tr data-hw-zeile="' + i + '" tabindex="0" role="button" aria-pressed="' + an + '"' + (an ? ' class="hw-st-dz_dachstuhl-an"' : '') + '>' +
        '<td class="hw-zahlspalte">' + r.anzahl + '</td><td>' + esc(r.name) + '</td><td>' + quer(r) + '</td><td class="hw-zahlspalte">' + HW.meter(r.L / 1000) + '</td></tr>';
    }
    /* Die Felder des Planers in seiner Reihenfolge und mit seinen Wörtern (Leon R1, Regel 5): Blatt und Anfrage zeigen genau diese */
    function felder() {
      return [
        ['Maße', hausText(z.h)],
        ['Planungsdatei', z.datei ? z.datei.name + (z.zeigtDatei ? '' : ' (Maße geändert)') : 'keine'],
        ['Dachüberstand', HW.meter(z.h.ueberstand)],
        ['Bauart', z.zeigtDatei ? 'aus der Datei' : (z.bauart === 'kehl' ? 'Kehlbalkendach' : 'Pfettendach')],
        ['Holz', HOLZ_TEXT[z.holz]],
        ['Leistung', LEISTUNG[z.leistung]],
        ['Wann', z.zeit || 'noch offen']
      ];
    }
    function felderHTML() { return felder().map(function (f) { return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join(''); }
    /* Wörter der Stückliste: Namen wie „Sparren“ oder „Fußpfetten“ auf ihren Eintrag in WORT bringen */
    function wortVon(name) {
      var n = String(name || '').trim();
      if (WORT[n]) return n;
      var e = n.replace(/(en|n)$/, '');
      if (WORT[e]) return e;
      for (var w in WORT) if (n.indexOf(w) === 0) return w;
      return null;
    }
    function vornHTML() {
      var m = z.modell, k = z.k, p = pr(), zeilen = m.zeilen || [];
      var rows = zeilen.map(zeileHTML);
      var kopf = '<thead><tr><th class="hw-zahlspalte">Stück</th><th>Bauteil</th><th>mm</th><th class="hw-zahlspalte">Länge</th></tr></thead>';
      var offen = z.zeile != null && z.zeile >= 6;
      var liste = '<div class="hw-zettel-quer"><table class="hw-liste"><caption class="hw-nurvorlesen">Stückliste</caption>' + kopf + '<tbody>' + rows.slice(0, 6).join('') + '</tbody></table></div>' +
        (rows.length > 6 ? '<details class="hw-alle"' + (offen ? ' open' : '') + '><summary>Alle ' + zeilen.length + ' Bauteile zeigen</summary><div class="hw-zettel-quer"><table class="hw-liste"><tbody>' + rows.slice(6).join('') + '</tbody></table></div></details>' : '');
      var namen = []; zeilen.forEach(function (r) { var w = wortVon(r.name); if (w && namen.indexOf(w) < 0) namen.push(w); });
      var d = z.datei, ausDatei = z.zeigtDatei && d, mitHaus = !ausDatei || d.haus;
      var quelle = ausDatei ? 'Aus ' + (d.beispiel ? 'der Beispieldatei ' : 'deiner Datei ') + d.name + (d.format ? ', ' + d.format : '') : 'Nach deinen Maßen geplant';
      var hinweise = ausDatei ? [d.r.modell.formText].concat(d.r.hinweise || []).filter(function (x, i, a) { return x && a.indexOf(x) === i; })
        .map(function (x) { x = String(x).trim(); return /[.!?]$/.test(x) ? x : x + '.'; }) : (m.hinweise || []);
      if (ausDatei && d.r.experimentell) hinweise.push('Dieses Format liest die Vorschau nur nach Näherung. Bitte die Liste prüfen.');
      var stuhl = (!ausDatei && m.masse && m.masse.stuhl) || '';
      var vergleich = vergleichSatz();
      // Bauteile in Alltagssprache stehen IMMER auf dem Blatt (auch mit Datei, Leon R12), Bauart und Hinweise hinter „Mehr dazu“
      var woerter = namen.length ? '<details class="hw-alle hw-dz-woerter"><summary>Was die Bauteile sind</summary><dl class="hw-zeilen hw-woerter">' +
        namen.map(function (n) { return '<div><dt>' + esc(n) + '</dt><dd>' + esc(WORT[n]) + '</dd></div>'; }).join('') + '</dl></details>' : '';
      var mehr = (stuhl && BAUART[stuhl] ? '<p>' + (stuhl === 'kehl' ? '' : 'Ein Pfettendach: Die Sparren, also die schrägen Hölzer unter der Dachhaut, liegen auf waagerechten Balken, den Pfetten. ') + esc(BAUART[stuhl]) + '</p>' : '') +
        (hinweise.length ? '<p class="hw-hinweis">' + hinweise.map(esc).join(' ') + '</p>' : '') +
        '<p class="hw-hinweis">Holzstärken sind Beispiele, die Statik rechnet der Betrieb.</p>';
      return '<div><p class="hw-zettel-marke">Dein Dachstuhl</p><h3>' + esc(titel()) + '</h3>' +
        '<p class="hw-st-dz_dachstuhl-quelle">' + esc(quelle) + '</p></div>' +
        (mitHaus ? '<div class="hw-zettel-zeichnung">' + zeichnung() + '</div>' : '') +
        '<dl class="hw-zeilen">' + felderHTML() + '</dl>' +
        '<p class="hw-st-dz_dachstuhl-h4">Stückliste</p>' +
        '<dl class="hw-zeilen">' +
        '<div><dt>Holz gesamt</dt><dd>' + k.teile + ' Hölzer, ' + zahlText(k.lfm, 0) + NBSP + 'm, ' + zahlText(k.m3, 2) + NBSP + 'm³</dd></div>' +
        '<div><dt>Bearbeitungen</dt><dd>' + (k.bearbSumme || 0) + '</dd></div>' +
        (!ausDatei && m.masse && m.masse.sparren ? '<div><dt>Sparren</dt><dd>' + m.masse.sparren.b + NBSP + '×' + NBSP + m.masse.sparren.h + NBSP + 'mm</dd></div>' : '') +
        '</dl>' + liste + woerter +
        '<p class="hw-st-dz_dachstuhl-h4">Was im Preis steckt</p>' +
        '<dl class="hw-zeilen hw-st-dz_dachstuhl-posten">' + p.posten.map(function (x) {
          return '<div><dt><b>' + esc(x.name) + '</b><span>' + esc(x.was) + '</span></dt><dd>' + HW.euro(HW.brutto(x.betrag)) + '</dd></div>';
        }).join('') + '</dl>' +
        HW.kva([p.von, p.bis]) +
        '<p class="hw-hinweis">' + (z.leistung === 'liefern' ? 'Holz, Abbund und Lieferung' : 'Holz, Abbund und Aufrichten') + ', alle Beträge inkl. MwSt.</p>' +
        (vergleich ? '<p class="hw-st-dz_dachstuhl-vergleich">' + esc(vergleich) + '</p>' : '') +
        '<p class="hw-hinweis">Gerechnet mit frei gewählten Sätzen. Dein Betrieb hinterlegt die eigenen.</p>' +
        '<details class="hw-alle hw-dz-mehr"><summary>Mehr dazu</summary>' + mehr + '</details>' +
        (!ausDatei ? '<p class="hw-st-dz_dachstuhl-laden"><button type="button" class="hw-knopf-still" data-hw-dz-btlx>Als Planungsdatei herunterladen (BTLx)</button>' +
          '<span class="hw-klein" data-hw-dz-meldung role="status"></span></p>' : '');
    }
    function hintenHTML() {
      var k = z.k, p = pr(), d = z.datei, ausDatei = z.zeigtDatei && d;
      var anh = ausDatei ? [d.name, 'stueckliste.csv', 'modell-vorschau.png'] : [DATEI, 'stueckliste.csv'];
      return '<dl class="hw-zeilen">' +
        (ausDatei ? '<div><dt>Von</dt><dd>Zimmerei Beispiel, Jan Muster</dd></div>' : '<div><dt>Von</dt><dd>Mara Beispiel, Neubau in 48431 Rheine</dd></div>') +
        felderHTML() +
        '<div><dt>Holzliste</dt><dd>' + k.teile + ' Hölzer, ' + zahlText(k.m3, 2) + NBSP + 'm³, ' + (k.bearbSumme || 0) + ' Bearbeitungen</dd></div>' +
        '<div><dt>' + HW.KVA + '</dt><dd>' + HW.kvaText([p.von, p.bis]) + ' inkl. MwSt.</dd></div>' +
        '</dl>' +
        '<ul class="hw-anhaenge">' + anh.map(function (a) { return '<li>' + KLAMMER + esc(a) + '</li>'; }).join('') + '</ul>';
    }

    /* ---------- Die Fragen (HW.fuehrung): Maße mit Schiebern, Planungsdatei, Überstand, Bauart, Holz, Leistung, Zeitpunkt ---------- */
    function bild(art) {
      var R = HW.riss; if (!R) return undefined;
      var P = R.p, xl = 22, xr = 98, xm = 60, yd = 60, yf = 18, k = (yd - yf) / (xm - xl), d = 4.2, s = '';
      function y(x) { return yd - (x < xm ? x - xl : xr - x) * k; }
      s += R.r(xl - 4, yd, 7, 14, 'f') + R.r(xr - 3, yd, 7, 14, 'f') + P([[xl - 4, yd], [xr + 4, yd]], false, 'd');
      [[xl - 9, xm], [xm, xr + 9]].forEach(function (q) { s += P([[q[0], y(q[0])], [q[1], y(q[1])], [q[1], y(q[1]) - d], [q[0], y(q[0]) - d]], true, 'f'); });
      s += R.r(xl - 2.5, yd - 5, 5, 5, 'm') + R.r(xr - 2.5, yd - 5, 5, 5, 'm');
      if (art === 'kehl') {
        var yk = yd - (yd - yf) * 0.55, xa = xl + (yd - yk) / k - 1, xb = xr - (yd - yk) / k + 1;
        s += P([[xa, yk], [xb, yk], [xb, yk + 3.2], [xa, yk + 3.2]], true, 'm');
      } else {
        var ya = y(xm);
        s += R.r(xm - 2.6, ya, 5.2, 5.2, 'm') + R.r(xm - 1.4, ya + 5.2, 2.8, yd - ya - 5.2, 'm');
        s += P([[xm - 1.4, ya + 15], [xm - 9, ya + 5.2]], false, 'm') + P([[xm + 1.4, ya + 15], [xm + 9, ya + 5.2]], false, 'm');
      }
      return R.svg(s, art === 'kehl' ? 'Kehlbalkendach im Schnitt' : 'Pfettendach im Schnitt');
    }
    var HOLZ = [
      { wert: 'kvh', text: 'KVH Fichte', info: 'Konstruktionsvollholz: getrocknet, gehobelt, maßhaltig.', grund: 'Der übliche Stoff für Dachstühle: trocken, gerade und gut im Preis.' },
      { wert: 'bsh', text: 'Brettschichtholz', info: 'Verleimte Lamellen, sehr formstabil.', grund: 'Bleibt gerade und reißt kaum, schön für sichtbare Hölzer.' },
      { wert: 'douglasie', text: 'Douglasie', info: 'Rötliches Holz, von Natur aus widerstandsfähig.', grund: 'Warme Farbe und von Natur aus robust.' }
    ];
    var HOLZ_TEXT = {}; HOLZ.forEach(function (o) { HOLZ_TEXT[o.wert] = o.text; });
    var FRAGEN = [
      { id: 'masse', art: 'mass', kurz: 'Maße', frage: 'Wie groß ist das Haus?',
        anzeige: function (w) { return w ? hausText({ breite: w.breite, laenge: w.laenge, neigung: w.neigung }) : ''; },
        zoll: [{ key: 'breite', name: 'Breite', min: BEREICH.breite[0], max: BEREICH.breite[1], schritt: 0.1, wert: START.breite, einheit: 'm', nachkomma: 2 },
               { key: 'laenge', name: 'Länge', min: BEREICH.laenge[0], max: BEREICH.laenge[1], schritt: 0.1, wert: START.laenge, einheit: 'm', nachkomma: 2 },
               { key: 'neigung', name: 'Neigung', min: BEREICH.neigung[0], max: BEREICH.neigung[1], schritt: 1, wert: START.neigung, einheit: '°', nachkomma: 0, teilung: 1 }] },
      { id: 'datei', art: 'frei', kurz: 'Planungsdatei', frage: 'Oder eine Planungsdatei laden (BTLx, Hundegger BVX, SEMA)',
        anzeige: function () { return z.liest ? 'wird gelesen' : (z.datei ? z.datei.name : 'keine'); },
        baue: function (feld) { baueDatei(feld); } },
      { id: 'ueberstand', art: 'mass', kurz: 'Dachüberstand', frage: 'Wie weit soll das Dach überstehen?',
        zoll: { name: 'Dachüberstand', min: 0.1, max: 0.8, schritt: 0.05, wert: START.ueberstand, einheit: 'm', nachkomma: 2 } },
      { id: 'bauart', art: 'wahl', kurz: 'Bauart', frage: 'Welche Bauart soll der Dachstuhl haben?', vorschlag: 'pfetten',
        begruendung: 'Trägt auch breite Häuser und lässt sich gut ausbauen.',
        optionen: [{ wert: 'pfetten', text: 'Pfettendach', info: 'Balken längs tragen die Sparren.', grund: 'Trägt auch breite Häuser und lässt sich gut ausbauen.', bild: bild('pfetten') },
                   { wert: 'kehl', text: 'Kehlbalkendach', info: 'Ohne Pfosten im Dachraum.', grund: 'Der Dachraum bleibt frei von Pfosten, gut für schmale Häuser.', bild: bild('kehl') }] },
      { id: 'holz', art: 'wahl', kurz: 'Holz', frage: 'Aus welchem Holz?', vorschlag: 'kvh', begruendung: HOLZ[0].grund, optionen: HOLZ },
      { id: 'leistung', art: 'wahl', kurz: 'Leistung', frage: 'Was soll der Betrieb machen?', vorschlag: 'aufrichten',
        begruendung: 'Alles aus einer Hand: Der Betrieb haftet für den ganzen Dachstuhl.',
        optionen: [{ wert: 'aufrichten', text: LEISTUNG.aufrichten, info: 'Der Betrieb liefert und stellt den Dachstuhl auf der Baustelle auf.', grund: 'Alles aus einer Hand: Der Betrieb haftet für den ganzen Dachstuhl.' },
                   { wert: 'liefern', text: LEISTUNG.liefern, info: 'Du oder dein Bauteam richtet selbst auf.', grund: 'Spart das Aufrichten, wenn ein eigenes Team da ist.' },
                   { wert: 'beraten', text: LEISTUNG.beraten, info: 'Der Betrieb meldet sich und klärt alles mit dir.', grund: 'Der Kostenvoranschlag gilt mit Aufrichten, den Rest klärt ihr im Gespräch.' }] },
      { id: 'zeit', art: 'typisch', kurz: 'Wann', frage: 'Wann soll der Dachstuhl stehen?', start: '',
        optionen: [ZEIT.bald, ZEIT.monate, ZEIT.jahr], beraten: false, frei: true, platzhalter: 'zum Beispiel im März' }
    ];
    var vorher = { breite: START.breite, laenge: START.laenge, neigung: START.neigung };
    ctl = HW.fuehrung(el, {
      satz: false,
      einstieg: 'masse',
      fragen: FRAGEN,
      beiStart: function (a) {
        z.bauart = a.bauart || 'pfetten'; z.holz = a.holz || 'kvh'; z.leistung = a.leistung || 'aufrichten'; z.zeit = a.zeit || '';
        if (a.masse) { z.h.breite = a.masse.breite; z.h.laenge = a.masse.laenge; z.h.neigung = a.masse.neigung; vorher = masseAntwort(); }
        if (a.ueberstand != null) z.h.ueberstand = a.ueberstand;
        z.jetzt = null;
        if (z.datei && !a.datei) dateiWeg(true);   // „Alles zurück auf meine Empfehlung“: auch die Datei ist weg
        else if (!z.zeigtDatei) nachMassen(true);
        buehne.tu(faerben); zahlZeigen();
      },
      beiAntwort: function (id, wert, a, info) {
        if (id === 'masse') {
          var k = null; ['breite', 'laenge', 'neigung'].forEach(function (x) { if (wert[x] !== vorher[x]) k = x; });
          vorher = { breite: wert.breite, laenge: wert.laenge, neigung: wert.neigung };
          if (!k && !info.fest) return;
          z.h.breite = wert.breite; z.h.laenge = wert.laenge; z.h.neigung = wert.neigung;
          if (k) z.jetzt = k;
          if (massT) clearTimeout(massT);
          vonDateiWeg();
          nachMassen(info.fest);
          if (info.fest) { massEnde(); HW.ereignis('Dachstuhl: Maße', hausText(z.h), el); }
        } else if (id === 'ueberstand') {
          z.h.ueberstand = wert; z.jetzt = 'ueberstand';
          if (massT) clearTimeout(massT);
          vonDateiWeg(); nachMassen(info.fest);
          if (info.fest) massEnde();
        } else if (id === 'bauart') {
          if (wert === z.bauart && !z.zeigtDatei) return;
          z.bauart = wert; z.zeile = null; vonDateiWeg(); nachMassen(true);
          HW.ereignis('Dachstuhl: Bauart', wert, el);
        } else if (id === 'holz') { z.holz = wert; buehne.tu(faerben); zahlZeigen(); HW.ereignis('Dachstuhl: Holz', wert, el); }
        else if (id === 'leistung') { z.leistung = wert; zahlZeigen(); }
        else if (id === 'zeit') z.zeit = wert;
      },
      zettel: function () {
        return { vorn: vornHTML(), hinten: hintenHTML(), eingang: z.zeigtDatei ? 'Freitag, 6:45 Uhr' : 'Dienstag, 20:48 Uhr' };
      }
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
      } else if (k.hasAttribute('data-hw-dz-btlx')) herunterladen();
    });
    el.addEventListener('keydown', function (e) {
      var tr = e.target.closest && e.target.closest('tr[data-hw-zeile]');
      if (tr && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tr.click(); }
    });

    /* Ein Link auf #hw-dz_upload (Einstieg, Vorteile) lädt die Beispieldatei. Die Seite springt dabei nur über den Link selbst (HW.springe). */
    function zumBeispiel() { if (!z.datei && !z.liest) liesBeispiel(); }
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href$="#hw-dz_upload"]'); if (!a) return;
      setTimeout(zumBeispiel, 0);
    });
    if (location.hash === '#hw-dz_upload') setTimeout(zumBeispiel, 0);

    if (ansichtEl) ansichtEl.hidden = false;
    zahlZeigen();
    HW.dachstuhlPlaner = {
      datei: function (text, name) { return liesText(String(text || ''), name || DATEI, false); },
      dateiObjekt: function (f) { return liesDatei(f); },
      beispiel: function () { return liesBeispiel(); },
      masse: function (o) {
        var n = masseAntwort(); ['breite', 'laenge', 'neigung'].forEach(function (id) { if (o && o[id] != null) n[id] = +o[id]; });
        ctl.setzeAntwort('masse', n); z.h.breite = n.breite; z.h.laenge = n.laenge; z.h.neigung = n.neigung; vorher = n;
        vonDateiWeg(); nachMassen(true); ctl.erneuern();
      },
      modus: function (w) {
        if (w === 'datei') { if (!z.datei) return liesBeispiel(); zeigeDateiModell(); }
        else if (z.zeigtDatei) { vonDateiWeg(); nachMassen(true); ctl.erneuern(); }
      },
      preis: preis, hausAusModell: hausAusModell, ctl: ctl,
      zustand: function () { var p = pr(); return { weg: z.zeigtDatei ? 'datei' : 'masse', bauart: z.bauart, holz: z.holz, leistung: z.leistung, zeigtDatei: z.zeigtDatei, haus: { breite: z.h.breite, laenge: z.h.laenge, neigung: z.h.neigung, ueberstand: z.h.ueberstand }, teile: z.k.teile, zeilen: (z.modell.zeilen || []).length, bearb: z.k.bearbSumme, von: p.von, bis: p.bis, summe: p.summe, datei: z.datei ? z.datei.name : null }; },
      el: el
    };
    return HW.lade(HW.pakete.leser);
  });
})();
