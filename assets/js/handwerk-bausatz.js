/* handwerk-bausatz.js: Station Bausatz (Stations-Bauer, 08.12.2026; Neubau Schauraum Helfer B, 09.12.2026).
   Neu 09.12. (Leon): Beispielpreis „alles aus einer Hand“ (Holz, Abbund, Dach, Fundamente, Lieferung, Aufbau, Planung) mit Aufschlüsselung,
   eigene runde Beispielsätze (PREIS unten, nicht HWHolz.BEISPIEL_SAETZE und nichts von Schophuis). Seite 1 fragt zusätzlich das Dach.
   Neben dem Planer das helle Anfrage-Blatt (.hw-b-blatt), das sich mit jeder Antwort füllt (Schaustand: fertiges Beispiel).
   Seite 1: Carport. Seite 2 (data-hw-bausatz-seite="dz"): vorweg „Was soll es werden?“ mit Terrassendach, Gartenhaus, Dachgaube.
   Ablauf: Schaustand (fertiges Beispiel in Material) -> „Selbst planen“ -> alles wird helle Risslinie -> je Frage ein Maß.
   Jede Antwort macht ihre Bauteile zu Holz, die große Zahl zeigt den Wert der Frage. Beim Ziehen wächst das Modell;
   kommt ein Holz dazu (z. B. ein Sparren), leuchtet es kurz als Risslinie auf und wird Holz.
   „Zerlegen“ (Schaustand und Ergebnis) hebt die Baugruppen geordnet in Ebenen und schreibt die Nummern der Stückliste daran.
   Modelle aus HWHolz, Stückliste aus HWHolz.gruppieren (steckt in m.zeilen), Richtpreis aus HWHolz.preis mit HWHolz.BEISPIEL_SAETZE.
   Braucht: data-hw-braucht="holz". Rahmen (HW.zollstock, HW.fuehrung, HW.zahl, HW.buehne) lädt der Kern. */
(function () {
  'use strict';

  /* ---------- Bauarten: Fragen, Startwerte, welche Baugruppen zu welcher Frage gehören ---------- */
  var BILD = {
    terrassendach: '<svg viewBox="0 0 48 36"><path d="M5 4v28M5 9l36 7M37 15v17M2 32h44"/></svg>',
    gartenhaus: '<svg viewBox="0 0 48 36"><path d="M9 32V17L24 6l15 11v15zM20 32V22h8v10M3 32h42"/></svg>',
    dachgaube: '<svg viewBox="0 0 48 36"><path d="M3 33h42M6 33V22h36v11M3 22 12 8h24l9 14M19 16v-6h10v6M17 10h14M22 15v-3h4v3"/></svg>'
  };
  var ART = {
    carport: {
      name: 'Carport', datei: 'carport',
      kamera: 'iso',
      fragen: {
        b: { frage: 'Wie breit soll die Einfahrt sein?', zoll: { name: 'Breite', min: 2.7, max: 6.5, schritt: 0.05, wert: 3, einheit: 'm', nachkomma: 2 },
          vorschlag: 'Platz für ein Auto, und die Türen gehen noch auf.', zahl: 'm Einfahrt', zeile: 'Einfahrt' },
        t: { frage: 'Wie lang soll es werden?', zoll: { name: 'Länge', min: 4, max: 10, schritt: 0.05, wert: 6, einheit: 'm', nachkomma: 2 },
          vorschlag: 'Dann steht auch ein langes Auto im Trockenen.', zahl: 'm lang', zeile: 'Länge' },
        h: { frage: 'Wie hoch soll die Durchfahrt sein?', zoll: { name: 'Höhe', min: 2, max: 2.8, schritt: 0.05, wert: 2.3, einheit: 'm', nachkomma: 2 },
          vorschlag: 'Das reicht auch mit Dachbox.', zahl: 'm Durchfahrt', zeile: 'Durchfahrt' }
      },
      teile: { b: ['Sparren'], t: ['Pfetten'], h: ['Pfosten', 'Kopfbänder'] },
      waechst: 't',
      modell: function (z, dach) { return HWHolz.carport({ breite: mm(z.b), tiefe: mm(z.t), hoehe: mm(z.h), dach: dach ? (z.dach === 'blech' ? true : z.dach) : false }); },
      dach: 'Trapezblech'
    },
    terrassendach: {
      name: 'Terrassendach', datei: 'terrassendach', text: 'Terrassen\u00addach', bild: BILD.terrassendach,
      kamera: { richtung: [-0.62, 1, 0.5] },
      fragen: {
        b: { frage: 'Wie breit soll es an der Hauswand sein?', zoll: { name: 'Breite', min: 3, max: 8, schritt: 0.05, wert: 4, einheit: 'm', nachkomma: 2 },
          vorschlag: 'Dann passen ein Tisch und sechs Stühle darunter.', zahl: 'm an der Wand', zeile: 'Breite an der Wand' },
        t: { frage: 'Wie tief soll es werden?', zoll: { name: 'Tiefe', min: 2, max: 4.5, schritt: 0.05, wert: 3, einheit: 'm', nachkomma: 2 },
          vorschlag: 'Dann bleibt der Tisch auch bei schrägem Regen trocken.', zahl: 'm tief', zeile: 'Tiefe' },
        h: { frage: 'Wie hoch soll der Durchgang vorn sein?', zoll: { name: 'Höhe', min: 2.1, max: 2.7, schritt: 0.05, wert: 2.2, einheit: 'm', nachkomma: 2 },
          vorschlag: 'Darunter gehst du aufrecht durch, und das Dach bleibt nah am Haus.', zahl: 'm Durchgang', zeile: 'Durchgang vorn' }
      },
      teile: { b: ['Sparren'], t: ['Pfetten'], h: ['Pfosten', 'Kopfbänder'] },
      waechst: 'b',
      modell: function (z, dach) { return HWHolz.terrassendach({ breite: mm(z.b), tiefe: mm(z.t), hoehe: mm(z.h), dach: dach ? true : false }); },
      dach: 'Glas (Beispiel)'
    },
    gartenhaus: {
      name: 'Gartenhaus', datei: 'gartenhaus', text: 'Gartenhaus', bild: BILD.gartenhaus,
      kamera: 'iso',
      fragen: {
        b: { frage: 'Wie breit soll es werden?', zoll: { name: 'Breite', min: 2, max: 5, schritt: 0.05, wert: 3, einheit: 'm', nachkomma: 2 },
          vorschlag: 'Breit genug für Rasenmäher, Fahrräder und ein Regal.', zahl: 'm breit', zeile: 'Breite' },
        t: { frage: 'Wie tief soll es werden?', zoll: { name: 'Tiefe', min: 2, max: 8, schritt: 0.05, wert: 4, einheit: 'm', nachkomma: 2 },
          vorschlag: 'Dann bleibt hinter der Tür noch Platz zum Arbeiten.', zahl: 'm tief', zeile: 'Tiefe' },
        h: { frage: 'Wie hoch sollen die Wände sein?', zoll: { name: 'Wandhöhe', min: 2, max: 2.6, schritt: 0.05, wert: 2.2, einheit: 'm', nachkomma: 2 },
          vorschlag: 'Darunter stehst du bequem, und das Haus wirkt im Garten nicht zu groß.', zahl: 'm Wandhöhe', zeile: 'Wandhöhe' }
      },
      teile: { b: ['Giebel vorn', 'Giebel hinten'], t: ['Wand links', 'Wand rechts', 'Bund', 'First'], h: ['Sparren'] },
      waechst: 't',
      modell: function (z, dach) { return HWHolz.gartenhaus({ breite: mm(z.b), tiefe: mm(z.t), hoehe: mm(z.h), dach: dach ? true : false }); },
      dach: 'Schiefer (Beispiel)'
    },
    dachgaube: {
      name: 'Dachgaube', datei: 'dachgaube', text: 'Dachgaube', bild: BILD.dachgaube,
      kamera: 'iso',
      fragen: {
        b: { frage: 'Wie breit soll die Gaube werden?', zoll: { name: 'Breite', min: 1.5, max: 6, schritt: 0.05, wert: 3, einheit: 'm', nachkomma: 2 },
          vorschlag: 'Dann passen zwei Fenster nebeneinander hinein.', zahl: 'm breit', zeile: 'Breite' },
        t: { frage: 'Wie steil ist dein Dach heute?', zoll: { name: 'Dachneigung', min: 30, max: 60, schritt: 1, wert: 45, einheit: '°', nachkomma: 0 },
          hinweis: 'Das steht meist in den Bauplänen. Sonst misst der Betrieb beim Termin vor Ort nach.', zahl: '° Dachneigung', zeile: 'Dachneigung heute' },
        h: { frage: 'Wie hoch soll die Front werden?', zoll: { name: 'Höhe', min: 1, max: 2, schritt: 0.05, wert: 1.4, einheit: 'm', nachkomma: 2 },
          vorschlag: 'Hoch genug für ein Fenster, durch das du stehend hinaussiehst.', zahl: 'm Front', zeile: 'Höhe der Front' }
      },
      teile: { b: ['Wechsel', 'Front'], t: ['Wangen'], h: ['Sparren'] },
      waechst: 'b',
      modell: function (z) { return HWHolz.dachgaube({ art: 'schlepp', breite: mm(z.b), neigung: Math.round(z.t), hoehe: mm(z.h) }); },
      dach: ''
    }
  };
  var DZ_ARTEN = ['terrassendach', 'gartenhaus', 'dachgaube'];
  /* Dach des Carports (nur Seite 1). „Mein Vorschlag“: Trapezblech, positiv begründet, fest an der Option (Rahmen). */
  var DACH = [
    { wert: 'trapez', text: 'Trapezblech', info: 'Gewellte Stahlbleche, leicht und robust.', bild: '<svg viewBox="0 0 48 36"><path d="M3 21h4l3-6h5l3 6h5l3-6h5l3 6h5l3-6h4M3 25h42v5H3z"/></svg>' },
    { wert: 'blech', text: 'Stehfalzblech', info: 'Glatte Bahnen mit hochgefalzten Rändern, sehr edel.', bild: '<svg viewBox="0 0 48 36"><path d="M3 21h42M9 21v-6M19 21v-6M29 21v-6M39 21v-6M3 25h42v5H3z"/></svg>' },
    { wert: 'bahn', text: 'Dachbahn mit Begrünung', info: 'Kunststoffbahn, darauf kann ein Gründach wachsen.', bild: '<svg viewBox="0 0 48 36"><path d="M3 17h42v4H3zM8 17c1-4 3-4 4 0M18 17c1-4 3-4 4 0M28 17c1-4 3-4 4 0M38 17c1-4 3-4 4 0M3 25h42v5H3z"/></svg>' }
  ];
  var DACH_GRUND = 'Hält Jahrzehnte, ist in einem Tag montiert und das günstigste Dach, das ganz dicht bleibt.';
  function dachName(w) { for (var i = 0; i < DACH.length; i++) if (DACH[i].wert === w) return DACH[i].text; return ''; }

  /* ---------- Beispielpreis „alles aus einer Hand“ (frei gewählte runde Beispielsätze, netto) ----------
     Bewusst NICHT HWHolz.BEISPIEL_SAETZE und keine Werte aus dem Projekt Schophuis. Dein Betrieb hinterlegt die eigenen. */
  var PREIS = {
    holzJeM3: 980, verschnitt: 0.1, abbundJeM: 3.5, jeVerbindung: 4,
    dachJeM2: { trapez: 42, blech: 88, bahn: 74, glas: 165, schiefer: 96 }, rinne: 180, wandanschluss: 220,
    fundament: 165, lieferung: 190, stundensatz: 58, planung: 240,
    gartenhaus: { wandJeM2: 48, tuer: 480, bodenJeM2: 75 },
    dachgaube: { oeffnen: 1900, fenster: 1100, gerust: 650, wangeJeM2: 120 }
  };
  /* Alltagswörter für die Teile der Stückliste */
  var WORT = {
    'Pfosten': 'die senkrechten Stützen',
    'Pfette': 'der lange Balken, der auf den Pfosten liegt',
    'Wandpfette': 'der Balken, der an die Hauswand geschraubt wird',
    'Sparren': 'die Balken, auf denen das Dach liegt',
    'Kopfband': 'die kurze Schräge, die das Gerüst steif macht',
    'Schwelle': 'der unterste Balken einer Wand',
    'Rähm': 'der oberste Balken einer Wand',
    'Ständer': 'die senkrechten Hölzer einer Wand',
    'Eckständer': 'die Ständer an den Ecken',
    'Strebe': 'die Schräge in der Wand, die sie steif macht',
    'Firstpfette': 'der Balken ganz oben, auf dem die Sparren zusammenlaufen',
    'Bundbalken': 'der Querbalken, der die Firstpfette in der Mitte stützt',
    'Wechsel unten': 'der Querbalken, der unten die Öffnung im Dach abfängt',
    'Wechsel oben': 'der Querbalken, der oben die Öffnung im Dach abfängt',
    'Wangenschwelle': 'der unterste Balken der Seitenwand der Gaube',
    'Wangenrähm': 'der oberste Balken der Seitenwand der Gaube',
    'Gaubensparren': 'die Balken des neuen Gaubendachs',
    'Fußpfette': 'der Balken oben auf der Außenwand, auf dem die Sparren unten aufliegen',
    'Mittelpfette': 'der lange Balken auf halber Höhe, der die Sparren in der Mitte trägt',
    'Zange': 'zwei Bretter quer durchs Dach, die Sparren und Pfosten zusammenhalten',
    'Kehlbalken': 'der waagerechte Balken zwischen zwei Sparren, etwa auf halber Höhe'
  };
  var NB = ' ';
  function mm(m) { return Math.round(m * 1000); }
  function kopie(o) { var r = {}; for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) r[k] = o[k]; return r; }

  HW.station('bausatz', function (el, HW) {
    var dz = el.getAttribute('data-hw-bausatz-seite') === 'dz';
    var art = dz ? 'terrassendach' : 'carport';
    function A() { return ART[art]; }
    function start(name) { var f = ART[name].fragen; return { b: f.b.zoll.wert, t: f.t.zoll.wert, h: f.h.zoll.wert, dach: 'trapez' }; }
    var z = start(art);
    var offen = {}, jetzt = null, dach = true, zerlegt = false, schritt = 'schau';
    var zahl = HW.zahl(el.querySelector('[data-hw-zahl]'));
    var knopfZerlegen = el.querySelector('[data-hw-bausatz-zerlegen]');
    var ohne3d = !(window.HW3D && HW3D.kannWebGL());   // ohne 3D bleibt das Standbild, Zerlegen gibt es dann nicht
    var m = A().modell(z, dach), fuehrung = null, abgleich = false;

    /* ---------- Bühne ---------- */
    function farben(b, dauer) {
      var t = A().teile;
      Object.keys(t).forEach(function (id) { t[id].forEach(function (g) { b.plan(g, !!offen[id], { dauer: dauer }); }); });
      b.zeige('Eindeckung', dach && !zerlegt);
    }
    function idVon(teil) { return 't' + m.teile.indexOf(teil); }
    function masse(b) {
      var x = m.masse, liste = [], txt = [];
      if (art === 'carport') {
        var Bx = x.breite, Ty = x.tiefe, pf = x.pfosten.b, ax = Bx / 2 + pf / 2;
        if (jetzt === 'b') liste.push({ von: [-Bx / 2, 0, 0], bis: [Bx / 2, 0, 0], versatz: [0, -900, 0], text: HW.meter(z.b) });
        if (jetzt === 't') liste.push({ von: [-ax - pf / 2, 0, 0], bis: [-ax - pf / 2, Ty, 0], versatz: [-900, 0, 0], text: HW.meter(z.t) });
        if (jetzt === 'h') liste.push({ von: [ax + pf / 2, 0, 0], bis: [ax + pf / 2, 0, x.hoehe], versatz: [350, -500, 0], text: HW.meter(z.h) });
      } else if (art === 'terrassendach') {
        var B2 = x.breite, T2 = x.tiefe;
        if (jetzt === 'b') liste.push({ von: [-B2 / 2, T2, 0], bis: [B2 / 2, T2, 0], versatz: [0, 900, 0], text: HW.meter(z.b) });
        if (jetzt === 't') liste.push({ von: [-B2 / 2, 0, 0], bis: [-B2 / 2, T2, 0], versatz: [-900, 0, 0], text: HW.meter(z.t) });
        if (jetzt === 'h') liste.push({ von: [B2 / 2, T2, 0], bis: [B2 / 2, T2, x.hoehe], versatz: [350, 500, 0], text: HW.meter(z.h) });
      } else if (art === 'gartenhaus') {
        var B3 = x.breite, T3 = x.tiefe;
        if (jetzt === 'b') liste.push({ von: [-B3 / 2, 0, 0], bis: [B3 / 2, 0, 0], versatz: [0, -900, 0], text: HW.meter(z.b) });
        if (jetzt === 't') liste.push({ von: [-B3 / 2, 0, 0], bis: [-B3 / 2, T3, 0], versatz: [-900, 0, 0], text: HW.meter(z.t) });
        if (jetzt === 'h') liste.push({ von: [B3 / 2, 0, 0], bis: [B3 / 2, 0, x.hoehe], versatz: [350, -500, 0], text: HW.meter(z.h) });
      } else if (art === 'dachgaube') {
        var B4 = x.breite, tan = Math.tan(x.neigung * Math.PI / 180), yF = 1300, zF = yF * tan;
        if (jetzt === 'b') liste.push({ von: [-B4 / 2, yF, zF], bis: [B4 / 2, yF, zF], versatz: [0, -700, -500], text: HW.meter(z.b) });
        if (jetzt === 'h') liste.push({ von: [B4 / 2 + 50, yF, zF], bis: [B4 / 2 + 50, yF, zF + x.hoehe], versatz: [450, -350, 0], text: HW.meter(z.h) });
        if (jetzt === 't') txt.push({ text: 'Dach ' + Math.round(z.t) + '°', punkt: [B4 / 2 + 1500, 500, 500 * tan + 150] });
      }
      if (zerlegt) txt = nummern();
      else if (jetzt && jetzt === A().waechst && art !== 'dachgaube') {
        var sp = m.teile.filter(function (t) { return t.gruppe === 'Sparren'; });
        if (sp.length) txt.push({ text: sp.length + ' Sparren', teil: idVon(sp[sp.length - 1]), versatz: [0, -22] });
      }
      b.masse(liste); b.beschrifte(txt);
    }
    /* Beim Zerlegen: an jede Baugruppe die Nummern ihrer Zeilen in der Stückliste */
    function nummern() {
      var out = [];
      (m.gruppen || []).forEach(function (g) {
        var teile = m.teile.filter(function (t) { return t.gruppe === g.id; });
        if (!teile.length) return;
        var nr = [];
        teile.forEach(function (t) { var n = t.zeile + 1; if (nr.indexOf(n) < 0) nr.push(n); });
        nr.sort(function (a, b) { return a - b; });
        var mitte = teile[Math.floor(teile.length / 2)];
        out.push({ text: 'Nr.' + NB + nr.join(', ') + ' ' + (g.name || g.id), teil: idVon(mitte), klasse: 'hw-st-bausatz-nr' });
      });
      return out;
    }
    function kamera() { return A().kamera; }
    var buehne = HW.buehne(el.querySelector('[data-hw-buehne]'), { label: (dz ? 'Bausatz' : 'Carport') + ' als 3D-Modell' }, function (b) {
      b.laden(m, { kamera: kamera(), fahrt: false });
      farben(b, 0);
      if (zerlegt) b.explosion(1, { dauer: 0 });
      masse(b);
    });
    function neuLaden(neueArt) {
      var alt = m;
      m = A().modell(z, dach);
      buehne.tu(function (b) {
        b.laden(m, neueArt ? { kamera: kamera() } : undefined);
        farben(b, 0);
        if (!neueArt) aufleuchten(b, alt);
        masse(b);
      });
    }
    /* Kommt beim Ziehen ein Holz dazu, leuchtet es kurz als Risslinie auf und wird dann Holz (nur bei Gruppen, die schon Material sind) */
    function aufleuchten(b, alt) {
      var vorher = {}, t = A().teile, zuFrage = {};
      Object.keys(t).forEach(function (id) { t[id].forEach(function (g) { zuFrage[g] = id; }); });
      alt.teile.forEach(function (x) { vorher[x.gruppe] = (vorher[x.gruppe] || 0) + 1; });
      var jetztZahl = {};
      m.teile.forEach(function (x) { jetztZahl[x.gruppe] = (jetztZahl[x.gruppe] || 0) + 1; });
      Object.keys(jetztZahl).forEach(function (g) {
        var mehr = jetztZahl[g] - (vorher[g] || 0);
        if (mehr <= 0 || (zuFrage[g] && offen[zuFrage[g]])) return;
        var neu = m.teile.filter(function (x) { return x.gruppe === g; }).slice(-mehr);
        var wer = function (spec) { return neu.indexOf(spec) >= 0; };
        b.plan(wer, true, { dauer: 0 });
        b.plan(wer, false, { dauer: 600 });
      });
    }
    function teileZahl() { zahl.zeige(HWHolz.kennzahlen(m.teile).teile, 'Holzteile'); }
    teileZahl();

    /* ---------- Zerlegen ---------- */
    function knopfZeigen() {
      if (!knopfZerlegen) return;
      knopfZerlegen.hidden = ohne3d || !(schritt === 'schau' || schritt === 'zettel');
      knopfZerlegen.textContent = zerlegt ? 'Zusammensetzen' : 'Zerlegen';
      knopfZerlegen.setAttribute('aria-pressed', zerlegt ? 'true' : 'false');
    }
    function zerlegen(an, still) {
      zerlegt = !!an;
      buehne.tu(function (b) {
        b.zeige('Eindeckung', dach && !zerlegt);
        b.explosion(zerlegt ? 1 : 0, still ? { dauer: 0 } : {});
        masse(b);
      });
      knopfZeigen();
    }
    if (knopfZerlegen) {
      knopfZerlegen.addEventListener('click', function () {
        buehne.wecke().then(function () { zerlegen(!zerlegt); }, function () {});
        if (zerlegt === false) HW.ereignis('Bausatz: Zerlegen', A().name, el);
      });
      knopfZeigen();
    }

    /* ---------- Beispielpreis „alles aus einer Hand“ ---------- */
    function anzahl(gruppe) { return m.teile.filter(function (t) { return t.gruppe === gruppe; }).length; }
    function preis() {
      var k = HWHolz.kennzahlen(m.teile), P = PREIS, x = m.masse || {}, po = [];
      function rund(v) { return Math.round(v / 10) * 10; }
      po.push({ name: 'Holz', text: HW.zahlText(k.m3, 2) + ' m³ Bauholz, mit Verschnitt', betrag: rund(k.m3 * (1 + P.verschnitt) * P.holzJeM3) });
      po.push({ name: 'Abbund', text: 'Zuschnitt und ' + (k.bearbSumme || 0) + ' Verbindungen, maschinell', betrag: rund(k.lfm * P.abbundJeM + (k.bearbSumme || 0) * P.jeVerbindung) });
      var pfosten = anzahl('Pfosten'), stunden;
      if (art === 'carport' || art === 'terrassendach') {
        var fl = art === 'carport' ? (x.aussenBreite || mm(z.b) + 600) * (x.aussenTiefe || mm(z.t) + 400) / 1e6 : (mm(z.b) + 300) * (mm(z.t) + 200) / 1e6;
        var sorte = art === 'carport' ? (z.dach || 'trapez') : 'glas';
        po.push({ name: 'Dach', text: HW.zahlText(fl, 1) + ' m² ' + (art === 'carport' ? dachName(sorte) : 'Glas') + (art === 'carport' ? ', mit Rinne und Fallrohr' : ', mit Wandanschluss'),
          betrag: rund(fl * P.dachJeM2[sorte] + (art === 'carport' ? P.rinne : P.wandanschluss)) });
        po.push({ name: 'Fundamente', text: pfosten + ' Punktfundamente mit Pfostenträgern', betrag: pfosten * P.fundament });
        stunden = 8 + m.teile.length * 0.4;
      } else if (art === 'gartenhaus') {
        var B = mm(z.b), T = mm(z.t), H = mm(z.h), nei = 25 * Math.PI / 180, dfl = (B + 600) * (T + 600) / Math.cos(nei) / 1e6;
        var wfl = (2 * (B + T) * H + B * B / 2 * Math.tan(nei)) / 1e6, gfl = B * T / 1e6;
        po.push({ name: 'Dach', text: HW.zahlText(dfl, 1) + ' m² Schiefer mit Schalung', betrag: rund(dfl * P.dachJeM2.schiefer) });
        po.push({ name: 'Wände und Tür', text: HW.zahlText(wfl, 1) + ' m² Holzschalung, eine Tür', betrag: rund(wfl * P.gartenhaus.wandJeM2 + P.gartenhaus.tuer) });
        po.push({ name: 'Fundament', text: HW.zahlText(gfl, 1) + ' m² Bodenplatte', betrag: rund(gfl * P.gartenhaus.bodenJeM2) });
        stunden = 16 + m.teile.length * 0.45;
      } else {
        var Bg = mm(z.b), Hf = mm(z.h), tief = (x.tiefe || 2500), wange = 2 * (Hf * tief / 2) / 1e6, gfl2 = (Bg + 400) * (tief + 300) / 1e6;
        po.push({ name: 'Dach öffnen', text: 'Altes Dach abdecken, Sparren auswechseln, Anschlüsse', betrag: P.dachgaube.oeffnen });
        po.push({ name: 'Gaubendach', text: HW.zahlText(gfl2, 1) + ' m² Eindeckung', betrag: rund(gfl2 * P.dachJeM2.schiefer) });
        po.push({ name: 'Wangen und Fenster', text: HW.zahlText(wange, 1) + ' m² Verkleidung, ein Fenster', betrag: rund(wange * P.dachgaube.wangeJeM2 + P.dachgaube.fenster) });
        po.push({ name: 'Gerüst', text: 'Stellen und Abbauen', betrag: P.dachgaube.gerust });
        stunden = 24 + m.teile.length * 0.5;
      }
      po.push({ name: 'Lieferung', text: 'Alles auf einmal, bis 30 km', betrag: P.lieferung });
      po.push({ name: 'Aufbau', text: 'Zwei Leute, etwa ' + Math.round(stunden / 2) + ' Stunden', betrag: rund(stunden * P.stundensatz) });
      po.push({ name: 'Planung', text: 'Zeichnung und Statik', betrag: P.planung });
      var summe = po.reduce(function (n, p) { return n + p.betrag; }, 0);
      return { posten: po, summe: summe, rund: Math.round(summe / 100) * 100 };
    }
    function postenHTML(p) {
      return '<table><tbody>' + p.posten.map(function (x) {
        return '<tr><td>' + HW.esc(x.name) + '<small>' + HW.esc(x.text) + '</small></td><td>' + HW.euro(x.betrag) + '</td></tr>';
      }).join('') + '</tbody></table>';
    }

    /* ---------- Das helle Anfrage-Blatt neben dem Planer: füllt sich mit jeder Antwort ---------- */
    var blatt = el.querySelector('[data-hw-bs-blatt]'), offenAnzeige = {};
    function leuchte(x) {
      if (!x || HW.ruhig()) return;
      x.classList.remove('hw-b-neu'); void x.offsetWidth; x.classList.add('hw-b-neu');
      setTimeout(function () { x.classList.remove('hw-b-neu'); }, 1100);
    }
    function blattZeilen() {
      var f = A().fragen, r = [];
      r.push(['von', 'Von', dz ? 'Petra Beispiel, 49479 Ibbenbüren' : 'Ben Beispiel, 48477 Hörstel', false]);
      r.push(['wunsch', 'Wunsch', titel(), false]);
      ['b', 't', 'h'].forEach(function (key) { r.push([key, f[key].zeile, offenAnzeige[key] ? '' : wert(key), true]); });
      if (art === 'carport') r.push(['dach', 'Dach', offenAnzeige.dach ? '' : dachName(z.dach), false]);
      else if (A().dach) r.push(['dach', 'Dach', A().dach, false]);
      var k = HWHolz.kennzahlen(m.teile);
      r.push(['holz', 'Holz', k.teile + ' Teile, ' + HW.zahlText(k.m3, 2) + NB + 'm³', true]);
      return r;
    }
    var vorher = {};
    function blattZeigen(still) {
      if (!blatt) return;
      var dl = blatt.querySelector('[data-hw-bs-zeilen]'), p = preis();
      dl.innerHTML = blattZeilen().map(function (r) {
        return '<div data-hw-bs-z="' + r[0] + '"' + (r[2] ? '' : ' class="hw-b-offen"') + '><dt>' + HW.esc(r[1]) + '</dt><dd' + (r[3] ? ' class="hw-b-ziffern"' : '') + '>' + HW.esc(r[2] || 'noch offen') + '</dd></div>';
      }).join('');
      blatt.querySelector('[data-hw-bs-titel]').textContent = titel();
      var pw = blatt.querySelector('[data-hw-bs-preis]');
      pw.textContent = HW.euro(p.rund);
      blatt.querySelector('[data-hw-bs-posten]').innerHTML = postenHTML(p);
      if (!still) {
        blattZeilen().forEach(function (r) { if (vorher[r[0]] !== undefined && vorher[r[0]] !== r[2]) leuchte(dl.querySelector('[data-hw-bs-z="' + r[0] + '"]')); });
        if (vorher.preis !== undefined && vorher.preis !== p.rund) leuchte(blatt.querySelector('.hw-b-preis'));
      }
      if (still === true && Object.keys(vorher).length) return;   // beim Ziehen nicht merken: beim Loslassen leuchtet, was sich geändert hat
      vorher = {}; blattZeilen().forEach(function (r) { vorher[r[0]] = r[2]; }); vorher.preis = p.rund;
    }

    /* ---------- Fragen ---------- */
    function massFrage(key) {
      var q = A().fragen[key], f = { id: key, art: 'mass', frage: q.frage, zoll: kopie(q.zoll) };
      if (q.vorschlag) f.vorschlag = q.vorschlag; else f.hinweis = q.hinweis;
      return f;
    }
    var fragen = [massFrage('b'), massFrage('t'), massFrage('h')];
    if (!dz) fragen.push({ id: 'dach', art: 'wahl', frage: 'Womit soll das Dach gedeckt werden?', optionen: DACH, vorschlag: 'trapez', begruendung: DACH_GRUND });
    if (dz) fragen.unshift({
      id: 'art', art: 'wahl', frage: 'Was soll es werden?',
      optionen: DZ_ARTEN.map(function (a) { return { wert: a, text: ART[a].text, bild: ART[a].bild }; }),
      vorschlag: 'terrassendach', begruendung: 'Mit drei Maßen fertig geplant, und an der Hauswand sofort ein trockener Platz draußen.'
    });
    /* Die Maß-Fragen folgen der gewählten Bauart: Text, Grenzen und Startwert umschreiben (der Rahmen liest sie erst beim Zeigen) */
    function fragenAnpassen() {
      ['b', 't', 'h'].forEach(function (key) {
        var f = fragen.filter(function (x) { return x.id === key; })[0], n = massFrage(key);
        f.frage = n.frage; f.zoll = n.zoll; f.vorschlag = n.vorschlag; f.hinweis = n.hinweis;
        if (!n.vorschlag) delete f.vorschlag; if (!n.hinweis) delete f.hinweis;
      });
    }
    function artWechsel(neu) {
      if (neu === art || !ART[neu]) return;
      art = neu; z = start(art); offen = { b: true, t: true, h: true }; offenAnzeige = { b: true, t: true, h: true };
      fragenAnpassen();
      neuLaden(true);
      blattZeigen();
    }
    function zahlFrage(id) {
      if (id === 'art') { zahl.leer(); return; }
      if (id === 'dach') { zahl.zeige(preis().rund, '€ Beispielpreis'); return; }
      var q = A().fragen[id];
      zahl.zeige(z[id], q.zahl, q.zoll.nachkomma);
    }

    fuehrung = HW.fuehrung(el, {
      fragen: fragen,
      beiStart: function (a) {
        schritt = 'frage';
        if (zerlegt) zerlegen(false, true);
        var neueArt = dz && a.art && a.art !== art;
        if (dz) { art = a.art || 'terrassendach'; fragenAnpassen(); }
        z = start(art);
        offen = { b: true, t: true, h: true }; jetzt = null; dach = false;
        offenAnzeige = { b: true, t: true, h: true, dach: true };
        neuLaden(neueArt);
        buehne.tu(function (b) { farben(b, 300); });
        knopfZeigen();
        el.removeAttribute('data-hw-bs-fertig');
        blattZeigen(true);
      },
      beiFrage: function (id) {
        schritt = 'frage'; jetzt = id;
        // Passt die gemerkte Antwort nicht mehr (andere Bauart oder Neu planen), den Zollstock auf den eigenen Stand setzen
        if (id !== 'art' && id !== 'dach' && fuehrung) {
          var w = fuehrung.antworten()[id], zs = fuehrung.zoll();
          if (zs && w !== z[id]) { abgleich = true; try { zs.setze(z[id], false); } finally { abgleich = false; } }
        }
        if (id === 'dach' && !dach) { dach = true; neuLaden(false); }
        buehne.tu(function (b) { farben(b, 0); masse(b); });
        zahlFrage(id);
        knopfZeigen();
      },
      beiAntwort: function (id, wert, a, info) {
        if (id === 'art') { artWechsel(wert); if (info.fest) HW.ereignis('Bausatz: Bauart', ART[art].name, el); return; }
        if (id === 'dach') {
          var anders = z.dach !== wert; z.dach = wert; offenAnzeige.dach = false;
          if (anders || !dach) { dach = true; neuLaden(false); }
          zahlFrage(id); blattZeigen();
          if (info.fest) HW.ereignis('Bausatz: Dach', dachName(wert), el);
          return;
        }
        if (abgleich) { z[id] = wert; return; }
        var vorher2 = offen[id];
        z[id] = wert; offen[id] = false; offenAnzeige[id] = false;
        if (!info.fest || vorher2) neuLaden(false);
        if (vorher2) buehne.tu(function (b) { A().teile[id].forEach(function (g) { b.plan(g, true, { dauer: 0 }); b.plan(g, false); }); });
        zahlFrage(id);
        blattZeigen(!info.fest);
        if (info.fest) HW.ereignis('Bausatz: ' + A().fragen[id].zoll.name, A().fragen[id].zoll.einheit === '°' ? Math.round(wert) + '°' : HW.meter(wert), el);
      },
      zettel: function (a) {
        schritt = 'zettel'; jetzt = null; offen = {}; offenAnzeige = {}; dach = !!A().dach;
        m = A().modell(z, dach);
        buehne.tu(function (b) { b.laden(m); farben(b, 0); masse(b); });
        teileZahl();
        knopfZeigen();
        el.setAttribute('data-hw-bs-fertig', '');
        blattZeigen(true);
        return zettel();
      },
      beiZettel: function () {}
    });
    // „Neu planen“ und „Zurück“ zur ersten Frage: Blatt wieder sichtbar (der Rahmen ruft beiStart bzw. beiFrage)
    var beobachter = new MutationObserver(function () { if (el.getAttribute('data-hw-schritt') !== 'zettel') el.removeAttribute('data-hw-bs-fertig'); });
    beobachter.observe(el, { attributes: true, attributeFilter: ['data-hw-schritt'] });
    blattZeigen(true);

    /* ---------- Zettel ---------- */
    /* Draufsicht aus dem Modell: jedes Holz als Umriss von oben, höhere Hölzer decken tiefere ab. Dazu zwei Maßlinien (außen). */
    function huelle(p) {
      p.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
      function kreuz(o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }
      var u = [], o = [], i;
      for (i = 0; i < p.length; i++) { while (u.length >= 2 && kreuz(u[u.length - 2], u[u.length - 1], p[i]) <= 0) u.pop(); u.push(p[i]); }
      for (i = p.length - 1; i >= 0; i--) { while (o.length >= 2 && kreuz(o[o.length - 2], o[o.length - 1], p[i]) <= 0) o.pop(); o.push(p[i]); }
      o.pop(); u.pop(); return u.concat(o);
    }
    function zeichnung() {
      var stuecke = m.teile.map(function (t) {
        var e = t.m, ux = [e[0], e[1], e[2]], vy = [e[4], e[5], e[6]], wz = [e[8], e[9], e[10]], r = [e[12], e[13], e[14]], pk = [], zmax = -1e9;
        [0, t.L].forEach(function (a) { [0, t.H].forEach(function (b) { [0, t.B].forEach(function (c) {
          var x = r[0] + ux[0] * a + vy[0] * b + wz[0] * c, y = r[1] + ux[1] * a + vy[1] * b + wz[1] * c, zz = r[2] + ux[2] * a + vy[2] * b + wz[2] * c;
          pk.push([x, y]); zmax = Math.max(zmax, zz);
        }); }); });
        return { p: huelle(pk), z: zmax, g: t.gruppe };
      });
      var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      // Hochformat drehen: die lange Seite liegt waagerecht, so wird die Zeichnung auf dem Zettel größer
      stuecke.forEach(function (s) { s.p.forEach(function (q) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }); });
      if (y1 - y0 > (x1 - x0) * 1.1) {
        stuecke.forEach(function (s) { s.p = s.p.map(function (q) { return [q[1], -q[0]]; }); });
        x0 = 1e9; x1 = -1e9; y0 = 1e9; y1 = -1e9;
      }
      stuecke.forEach(function (s) { s.p.forEach(function (q) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }); });
      var W = x1 - x0, H = y1 - y0, s = 250 / Math.max(W, H), ox = 34, oy = 6, bw = W * s, bh = H * s;
      function px(q) { return (ox + (q[0] - x0) * s).toFixed(1) + ' ' + (oy + (y1 - q[1]) * s).toFixed(1); }   // Y nach oben im Plan = hinten
      stuecke.sort(function (a, b) { return a.z - b.z; });
      var g = stuecke.map(function (st) { return '<path class="holz" d="M' + st.p.map(px).join('L') + 'Z"/>'; }).join('');
      function mass(xa, ya, xb, yb) { return '<path class="mass" d="M' + xa + ' ' + ya + 'L' + xb + ' ' + yb + 'M' + (xa - 3.5) + ' ' + (ya + 3.5) + 'l7 -7M' + (xb - 3.5) + ' ' + (yb + 3.5) + 'l7 -7"/>'; }
      var by = +(oy + bh + 14).toFixed(1), lx = ox - 14;
      g += mass(ox, by, +(ox + bw).toFixed(1), by) + '<text x="' + (ox + bw / 2).toFixed(1) + '" y="' + (by + 14) + '" text-anchor="middle">' + HW.meter(W / 1000) + '</text>';
      g += mass(lx, oy, lx, +(oy + bh).toFixed(1)) + '<text x="' + (lx - 6) + '" y="' + (oy + bh / 2).toFixed(1) + '" text-anchor="middle" transform="rotate(-90 ' + (lx - 6) + ' ' + (oy + bh / 2).toFixed(1) + ')">' + HW.meter(H / 1000) + '</text>';
      return '<svg class="hw-st-bausatz-plan" viewBox="0 0 ' + Math.ceil(ox + bw + 8) + ' ' + Math.ceil(by + 20) + '" role="img" aria-label="Draufsicht auf das Holzgerüst mit Außenmaßen: ' +
        HW.meter(W / 1000) + ' mal ' + HW.meter(H / 1000) + '">' + g + '</svg>';
    }
    function titel() {
      if (art === 'dachgaube') return 'Dachgaube ' + HW.meter(z.b) + ' breit';
      return A().name + ' ' + HW.zahlText(z.b, 2) + ' × ' + HW.meter(z.t);
    }
    function wert(key) { var q = A().fragen[key]; return q.zoll.einheit === '°' ? Math.round(z[key]) + '°' : HW.meter(z[key]); }
    function zettel() {
      var k = HWHolz.kennzahlen(m.teile), p = preis(), tt = titel();
      var zeilen = m.zeilen.map(function (r, i) {
        return '<tr><td class="hw-zahlspalte">' + (i + 1) + '</td><td class="hw-zahlspalte">' + r.anzahl + '</td><td>' + HW.esc(r.name) + '</td><td>' +
          Math.min(r.B, r.H) + '×<wbr>' + Math.max(r.B, r.H) + '</td><td class="hw-zahlspalte">' + HW.meter(r.L / 1000) + '</td></tr>';
      });
      var kopf = '<thead><tr><th class="hw-zahlspalte">Nr.</th><th class="hw-zahlspalte">Stück</th><th>Teil</th><th>mm</th><th class="hw-zahlspalte">Länge</th></tr></thead>';
      var liste = '<table class="hw-liste">' + kopf + '<tbody>' + zeilen.slice(0, 6).join('') + '</tbody></table>' +
        (zeilen.length > 6 ? '<details class="hw-alle"><summary>Restliche ' + (zeilen.length - 6) + ' Zeilen der Stückliste zeigen</summary><table class="hw-liste">' + kopf + '<tbody>' + zeilen.slice(6).join('') + '</tbody></table></details>' : '');
      var namen = [];
      m.zeilen.forEach(function (r) { if (WORT[r.name] && namen.indexOf(r.name) < 0) namen.push(r.name); });
      var woerter = namen.length ? '<details class="hw-alle"><summary>Was die Teile sind</summary><dl class="hw-zeilen">' +
        namen.map(function (n) { return '<div><dt>' + HW.esc(n) + '</dt><dd>' + HW.esc(WORT[n]) + '</dd></div>'; }).join('') + '</dl></details>' : '';
      var masz = ['b', 't', 'h'].map(function (key) { return '<div><dt>' + HW.esc(A().fragen[key].zeile) + '</dt><dd>' + wert(key) + '</dd></div>'; }).join('');
      var hinweise = (m.hinweise || []).map(function (h) { return '<p class="hw-hinweis">' + HW.esc(h) + '</p>'; }).join('');
      var vorn =
        '<div><p class="hw-zettel-marke">Dein Ergebnis</p><h3>' + HW.esc(tt) + '</h3></div>' +
        '<div class="hw-zettel-zeichnung">' + zeichnung() + '</div>' +
        '<dl class="hw-zeilen">' + masz +
        (art === 'carport' ? '<div><dt>Dach</dt><dd>' + HW.esc(dachName(z.dach)) + '</dd></div>' : (A().dach ? '<div><dt>Dach</dt><dd>' + HW.esc(A().dach) + '</dd></div>' : '')) +
        '<div><dt>Holz</dt><dd>' + k.teile + ' Teile, ' + HW.zahlText(k.lfm, 1) + NB + 'm, ' + HW.zahlText(k.m3, 2) + NB + 'm³</dd></div></dl>' +
        liste + woerter + hinweise +
        '<p class="hw-preis"><span class="hw-preis-name">Beispielpreis, alles aus einer Hand, netto</span><span class="hw-preis-wert">' + HW.euro(p.rund) + '</span></p>' +
        '<details class="hw-alle hw-st-bausatz-posten" open><summary>Was im Preis steckt</summary>' + postenHTML(p) + '</details>' +
        '<p class="hw-hinweis">Beispielpreise mit frei gewählten Sätzen. Dein Betrieb hinterlegt die eigenen. Holzstärken sind Beispiele, die Statik rechnet der Betrieb.</p>';
      var clip = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 4.5 5 10a1.8 1.8 0 0 0 2.5 2.5l6-6a3.2 3.2 0 0 0-4.5-4.5l-6 6a4.6 4.6 0 0 0 6.5 6.5L14 10"/></svg>';
      var hinten =
        '<dl class="hw-zeilen"><div><dt>Von</dt><dd>' + (dz ? 'Petra Beispiel, 49479 Ibbenbüren' : 'Ben Beispiel, 48477 Hörstel') + '</dd></div><div><dt>Wunsch</dt><dd>' + HW.esc(tt) + '</dd></div>' + masz +
        (art === 'carport' ? '<div><dt>Dach</dt><dd>' + HW.esc(dachName(z.dach)) + '</dd></div>' : '') +
        '<div><dt>Holz</dt><dd>' + k.teile + ' Teile, ' + HW.zahlText(k.lfm, 1) + NB + 'm</dd></div><div><dt>Beispielpreis</dt><dd>' + HW.euro(p.rund) + ', alles aus einer Hand</dd></div>' +
        '<div><dt>Rückruf</dt><dd>abends ab 18 Uhr</dd></div></dl>' +
        '<ul class="hw-anhaenge"><li>' + clip + A().datei + '-plan.pdf</li><li>' + clip + 'stueckliste.csv</li></ul>';
      return { vorn: vorn, hinten: hinten };
    }
  });
})();
