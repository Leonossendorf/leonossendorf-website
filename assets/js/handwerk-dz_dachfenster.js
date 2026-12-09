/* handwerk-dz_dachfenster.js: Schritt 4 der Unterseite Dachdecker und Zimmerer, „Dachfenster oder Gaube, Frage für Frage.“
   09.12. (Helfer C): dritte Option „Dachgaube bauen“ öffnet den Gauben-Planer (handwerk-dz_gaube.js) an derselben Stelle.
   Grundlage: ein Dachfenster-Planer aus einem Kundenprojekt (mit Erlaubnis übernommen und umgebaut):
   Typenschild-Erkennung, Einbauhöhen, Vorschlag aus Raumgröße und Dach. Neu: Du-Form, Rahmen der Seite (HW.fuehrung, HW.zahl),
   Werkzeichnung als SVG in der Bühne (ohne three.js; Schnitt mit Schraffuren, Linienstärken wie im Bauplan, Maße blau),
   eigene Beispielpreise, Neigung aus dem gemeinsamen Haus (HW.haus).
   Die Dachdeckung aus dem Dachrechner (Station 3) übernimmt der Weg „Neu“ nicht: Dafür gibt es noch keinen gemeinsamen Wert (HW.haus kennt nur Maße).
   Ablauf: Schaustand (Dachzimmer 16 m², zwei Fenster in Material) -> „Selbst planen“ -> Frage 1 „Was hast du vor?“
     Austausch: Typenschild -> Anzahl -> Deckung -> Öffnen -> Zubehör -> Zettel   (Bild: Blick von innen aufs Fenster)
     Neu:       Raumgröße -> Wand unter der Schräge -> Mein Vorschlag -> Öffnen -> Zubehör -> Zettel   (Bild: Schnitt durch das Dach)
   Offene Teile stehen als blaue Linie da, jede Antwort macht ihr Teil zu Material.
   Zahlen und ihre Herkunft:
   - Einbauhöhen (Oberkante etwa 2,00 m, Unterkante etwa 90 cm, Tabelle Neigung x Fensterlänge): Herstellerempfehlung, laut dem übernommenen
     Skript VELUX Dokument 7063 (ohne Link). Zwischen 30, 40 und 50 Grad rechne ich geradlinig dazwischen (eigene Näherung).
   - Fensterfläche etwa ein Achtel der Raumfläche: § 46 Abs. 2 BauO NRW (amtlich: recht.nrw.de, Fassung ab 01.09.2026).
     Der Planer nimmt das Rahmenaußenmaß statt des Rohbaumaßes, also nur als Richtwert.
   - Sparren auswechseln ab 78 cm Breite: Faustregel ohne Quelle (übernommenes Skript nach VELUX Dokument 7011, ohne Link).
   - Typenschild-Generationen und alte Größen: aus dem übernommenen Skript (nach VELUX-Austausch-Berater und FAKRO-Tabelle, ohne Link).
   - Preise: eigene, runde Beispielwerte (PREIS unten). Keine Herstellerlistenpreise, kein Wert aus dem übernommenen Skript.
   - Schichtdicken der Zeichnung (SCHICHT): Beispielmaße, ohne Quelle. */
(function () {
  'use strict';

  /* ---------- Größen (Rahmenaußenmaß in cm) mit der Kennung vom Typenschild ---------- */
  var GROESSEN = [
    ['CK02', 55, 78], ['CK04', 55, 98], ['CK06', 55, 118], ['FK04', 66, 98], ['FK06', 66, 118], ['FK08', 66, 140],
    ['MK04', 78, 98], ['MK06', 78, 118], ['MK08', 78, 140], ['MK10', 78, 160], ['PK06', 94, 118], ['PK08', 94, 140], ['PK10', 94, 160],
    ['SK06', 114, 118], ['SK08', 114, 140], ['SK10', 114, 160], ['UK04', 134, 98], ['UK08', 134, 140], ['UK10', 134, 160]
  ];
  /* Unterkante in cm, wenn die Oberkante bei 2,00 m liegt (Zeile = Dachneigung, Spalte = Fensterlänge) */
  var LAENGEN = [78, 98, 118, 140, 160];
  var UNTERKANTE = { 30: [151, 141, 131, 120, 110], 40: [141, 128, 115, 101, 88], 50: [133, 117, 102, 85, 70] };
  var OBEN = 2.0, UNTEN_GRIFF_OBEN = 0.9, WECHSEL_AB = 78;

  /* Beispielpreise, netto, frei gewählt. Dein Betrieb hinterlegt die eigenen. */
  var PREIS = {
    fensterGrund: 345, fensterJeM2: 570,          // Fenster in Holz, 2-fach-Glas: Grundbetrag plus je m² Rahmenfläche
    dreifach: 135,                               // Aufpreis 3-fach-Glas je Fenster
    oeffnen: { oben: 0, unten: 245, elektro: 455, solar: 515 },
    einbau: 465,                                 // je Fenster: Ausbau bzw. Öffnung, Einbau, dichter Anschluss, Innenverkleidung
    wechsel: 385,                                // je Fenster: Sparren auswechseln (nur neu und ab 78 cm Breite)
    rollladen: 415, verdunkelung: 115, insekten: 135,
    von: 0.92, bis: 1.14                         // Spanne um die Summe
  };

  /* Alte Größen vor 1991 (Code -> Rahmen etwa in cm) und Bauarten */
  var ALT = { '021': [54, 83], '023': [54, 103], '033': [64, 103], '035': [64, 123], '043': [74, 103], '045': [74, 123], '047': [74, 143], '065': [94, 124], '067': [94, 144], '085': [114, 124], '087': [114, 144], '107': [134, 144] };
  var TYPEN = { GGL: ['Schwingfenster', 'Holz', 0], GGU: ['Schwingfenster', 'Kunststoff', 0], GPL: ['Klapp-Schwing-Fenster', 'Holz', 1], GPU: ['Klapp-Schwing-Fenster', 'Kunststoff', 1],
    GHL: ['Klapp-Schwing-Fenster', 'Holz', 1], GHU: ['Klapp-Schwing-Fenster', 'Kunststoff', 1], VL: ['Schwingfenster', '', 0], VU: ['Schwingfenster', '', 0], VK: ['Klapp-Schwing-Fenster', '', 1], VKU: ['Klapp-Schwing-Fenster', '', 1] };

  var BAUO = 'https://recht.nrw.de/lrgv/gesetz/01092026-landesbauordnung-2018-bauo-nrw-2018/';
  var NB = ' ';

  /* ---------- kleine Linienzeichnungen für die Auswahl (48 x 36) ---------- */
  var B = {
    austausch: '<svg viewBox="0 0 48 36"><path d="M4 31 30 5M10 27l12-12 7 7-12 12zM34 10h10M39 5v10"/></svg>',
    neu: '<svg viewBox="0 0 48 36"><path d="M4 31 30 5M10 27l12-12 7 7-12 12zM36 10h8M40 6v8"/><path d="M3 33h42"/></svg>',
    pfannen: '<svg viewBox="0 0 48 36"><path d="M4 22q5-7 10 0t10 0 10 0 10 0M4 30q5-7 10 0t10 0 10 0 10 0"/></svg>',
    biber: '<svg viewBox="0 0 48 36"><path d="M6 12v8a4 4 0 0 0 8 0v-8M16 12v8a4 4 0 0 0 8 0v-8M26 12v8a4 4 0 0 0 8 0v-8M36 12v8a4 4 0 0 0 8 0v-8M4 12h42"/></svg>',
    schiefer: '<svg viewBox="0 0 48 36"><path d="M5 14h12l-3 9H5zM19 14h12l-3 9h-9zM33 14h11l-3 9h-8zM5 25h12l-3 8H5zM19 25h12l-3 8h-9z"/></svg>',
    blech: '<svg viewBox="0 0 48 36"><path d="M4 28h40M10 28V14M20 28V14M30 28V14M40 28V14"/></svg>',
    unklar: '<svg viewBox="0 0 48 36"><path d="M18 13a6 6 0 1 1 8 6c-2 1-2 2-2 5M24 29v1"/></svg>',
    wie: '<svg viewBox="0 0 48 36"><rect x="12" y="4" width="24" height="28"/><path d="M17 10h14"/><path d="M8 18l-4 4 4 4"/></svg>',
    oben: '<svg viewBox="0 0 48 36"><rect x="12" y="4" width="24" height="28"/><path d="M17 9h14"/></svg>',
    unten: '<svg viewBox="0 0 48 36"><rect x="12" y="4" width="24" height="28"/><path d="M21 28h6"/></svg>',
    elektro: '<svg viewBox="0 0 48 36"><rect x="12" y="8" width="24" height="24"/><rect x="18" y="3" width="12" height="5"/><path d="M41 12l-3 6h4l-3 6"/></svg>',
    solar: '<svg viewBox="0 0 48 36"><rect x="12" y="8" width="24" height="24"/><rect x="18" y="3" width="12" height="5"/><circle cx="41" cy="9" r="3"/><path d="M41 2v2M41 14v2M34 9h2M46 9h2"/></svg>',
    rollladen: '<svg viewBox="0 0 48 36"><rect x="12" y="6" width="24" height="26"/><path d="M12 10h24M12 14h24M12 18h24"/></svg>',
    verdunkelung: '<svg viewBox="0 0 48 36"><rect x="12" y="4" width="24" height="28"/><path d="M14 6h20v14H14z"/></svg>',
    insekten: '<svg viewBox="0 0 48 36"><rect x="12" y="4" width="24" height="28"/><path d="M18 4v28M24 4v28M30 4v28M12 11h24M12 18h24M12 25h24"/></svg>',
    dreifach: '<svg viewBox="0 0 48 36"><path d="M16 4v28M24 4v28M32 4v28"/></svg>'
  };
  function bildWand(k) {
    var y = 33 - k * 16;
    return '<svg viewBox="0 0 48 36"><path d="M3 33h42M8 33V' + y.toFixed(1) + 'L' + (8 + (y - 2) * 0.95).toFixed(1) + ' 2"/><circle cx="38" cy="12" r="2.4"/><path d="M38 15v10M38 25l-2.5 8M38 25l2.5 8M34.5 18h7"/></svg>';
  }

  var DECKUNG = [
    { wert: 'pfannen', text: 'Dachziegel oder Dachstein', kurz: 'Dachziegel oder Dachstein', farbe: '#a8452e' },
    { wert: 'biber', text: 'Biberschwanz', kurz: 'Biberschwanz', farbe: '#b0573b' },
    { wert: 'schiefer', text: 'Schiefer', kurz: 'Schiefer', farbe: '#4a5560' },
    { wert: 'blech', text: 'Blech', kurz: 'Blech', farbe: '#8d979e' },
    { wert: 'unklar', text: 'Weiß ich nicht', kurz: 'noch offen', farbe: '#a8452e' }
  ];
  var OEFFNEN = [
    { wert: 'wie', text: 'Wie bisher', nur: 'austausch' },
    { wert: 'oben', text: 'Griff oben', klein: 'Dreht in der Mitte' },
    { wert: 'unten', text: 'Griff unten', klein: 'Klappt weit nach außen' },
    { wert: 'elektro', text: 'Elektrisch', klein: 'Per Schalter, schließt bei Regen' },
    { wert: 'solar', text: 'Solar', klein: 'Wie elektrisch, ohne neues Kabel' }
  ];
  var EXTRAS = [
    { wert: 'rollladen', text: 'Rollladen außen', klein: 'Hält im Sommer die Hitze draußen' },
    { wert: 'verdunkelung', text: 'Verdunkelung innen', klein: 'Für Schlaf- und Kinderzimmer' },
    { wert: 'insekten', text: 'Insektenschutz', klein: 'Lüften ohne Mücken' },
    { wert: 'dreifach', text: '3-fach-Glas', klein: 'Hält im Winter mehr Wärme drin' }
  ];
  var WAENDE = [
    { wert: 0.3, text: 'Keine oder niedrig', klein: 'bis etwa 50 cm' },
    { wert: 1.0, text: 'Etwa hüfthoch', klein: 'um 1 m' },
    { wert: 1.4, text: 'Schulterhoch', klein: 'um 1,40 m' }
  ];
  function finde(liste, w) { for (var i = 0; i < liste.length; i++) if (liste[i].wert === w) return liste[i]; return liste[0]; }
  function gr(code) { for (var i = 0; i < GROESSEN.length; i++) if (GROESSEN[i][0] === code) return GROESSEN[i]; return GROESSEN[7]; }
  function grBH(b, h) { for (var i = 0; i < GROESSEN.length; i++) if (GROESSEN[i][1] === b && GROESSEN[i][2] === h) return GROESSEN[i]; return null; }

  /* ---------- Rechnen ---------- */
  function ukTab(L, neigung) {
    var n = Math.max(30, Math.min(50, neigung)), j = LAENGEN.indexOf(L), r0 = n < 40 ? 30 : 40, t = (n - r0) / 10;
    return (UNTERKANTE[r0][j] * (1 - t) + UNTERKANTE[r0 + 10][j] * t) / 100;
  }
  /* Wo sitzt das Fenster im Raum? hu = Unterkante, ho = Oberkante (m über Boden) */
  function lage(code, neigung, knie, anzahl) {
    var g = gr(code), uk = ukTab(g[2], neigung), hu = Math.max(uk, knie + 0.05);
    return { hu: hu, ho: OBEN + (hu - uk), flaeche: (anzahl || 1) * g[1] * g[2] / 1e4 };
  }
  function bedienRat(l) { return l.hu <= 1.05 && l.ho <= 2.1 ? 'oben' : (l.hu <= 1.35 ? 'unten' : 'elektro'); }
  /* Vorschlag: erst die Länge aus dem Dach, dann Breite und Anzahl aus dem Raum (etwa ein Achtel der Raumfläche) */
  function vorschlag(raum, neigung, knie) {
    var best = null, wahl = null;
    [98, 118, 140, 160].forEach(function (L) {
      var g = grBH(78, L), l = lage(g[0], neigung, knie, 1), note = Math.abs(l.hu - UNTEN_GRIFF_OBEN) + 2 * (l.ho - OBEN);
      if (!best || note < best.note - 1e-9) best = { L: L, note: note };
    });
    var ziel = raum / 8;
    [1, 2, 3, 4].forEach(function (n) {
      [78, 94, 114, 134].forEach(function (b) {
        var g = grBH(b, best.L); if (!g) return;
        var f = n * b * best.L / 1e4, reicht = f >= ziel - 0.001;
        var note = reicht ? (n - 1) * 0.5 + (f - ziel) + (b >= 134 ? 0.9 : (b >= 114 ? 0.35 : (b >= 94 ? 0.2 : 0))) : 10 + (ziel - f);
        if (!wahl || note < wahl.note) wahl = { code: g[0], n: n, note: note };
      });
    });
    return wahl;
  }

  /* ---------- Typenschild lesen (vier Generationen: seit 2013 „GGL MK08“, etwa 2001 bis 2013 „GGL M08“, 1991 bis 2000 „GGL 308“, vor 1991 „VK 065“) ---------- */
  function leseSchild(t) {
    var u = String(t || '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ');
    u = u.replace(/\b(G[A-Z]{2}|VKU|VL|VU|VK)(?=[0-9]|[CFMPSU]K?[0-9]{2}\b)/g, '$1 ').trim();
    var w = u ? u.split(/\s+/) : [], r = { typ: '', bau: null, code: '', alt: '', zeit: '', roh: '', fremd: '' }, i, m, j;
    for (i = 0; i < w.length; i++) if (TYPEN[w[i]]) { r.typ = w[i]; r.bau = TYPEN[w[i]]; break; }
    if (!r.typ) for (i = 0; i < w.length; i++) if (/^(G[A-Z]{2}|V[A-Z]{1,2})$/.test(w[i])) { r.typ = w[i]; break; }
    for (i = 0; i < w.length; i++) {
      var c = '';
      if ((m = /^([CFMPSU])K(\d\d)$/.exec(w[i]))) { c = m[1] + 'K' + m[2]; r.zeit = 'ab 2013'; }
      else if ((m = /^([CFMPSU])(\d\d)$/.exec(w[i]))) { c = m[1] + 'K' + m[2]; r.zeit = 'etwa 2001 bis 2013'; }
      else if ((m = /^([123468])(0[2468]|10)$/.exec(w[i]))) { c = { 1: 'C', 2: 'F', 3: 'M', 4: 'P', 6: 'S', 8: 'U' }[m[1]] + 'K' + m[2]; r.zeit = '1991 bis 2000'; }
      else if (ALT[w[i]]) { r.alt = w[i]; r.zeit = 'vor 1991'; r.roh = w[i]; break; }
      if (c) { for (j = 0; j < GROESSEN.length; j++) if (GROESSEN[j][0] === c) { r.code = c; r.roh = w[i]; } if (r.code) break; r.zeit = ''; r.fremd = w[i]; }
    }
    return r;
  }
  /* Was der Planer dazu sagt. Herstellername nur als Angabe, welches Schild erkannt wurde. */
  function schildText(r, roh) {
    var esc = HW.esc, name = [r.typ, r.roh].filter(Boolean).join(' ');
    var bau = r.bau ? r.bau[0] + (r.bau[1] ? ' aus ' + r.bau[1] : '') : '';
    var klapp = !!(r.bau && r.bau[2]), g, t;
    if (r.code) {
      g = gr(r.code);
      t = '<b>Erkannt: Velux-Typenschild ' + esc(name) + ', gebaut ' + r.zeit + '.</b> ' + (bau ? bau + ', ' : '') + g[1] + ' × ' + g[2] + NB + 'cm' +
        (r.roh !== r.code ? ', heute Größe <b>' + r.code + '</b>' : '') + '. Ein neues Fenster passt in die alte Öffnung.';
      return { html: t, ersatz: 'Größe ' + r.code + ', ' + (klapp ? 'Klapp-Schwing-Fenster' : 'Schwingfenster') + (r.zeit === '1991 bis 2000' ? ', Verkleidung innen wird angepasst' : ''), klapp: klapp, code: r.code, zeit: r.zeit };
    }
    if (r.alt) {
      g = ALT[r.alt];
      t = '<b>Erkannt: Velux-Typenschild ' + esc(name) + ', gebaut ' + r.zeit + '.</b> ' + (bau ? bau + ', ' : '') + 'Rahmen etwa ' + g[0] + ' × ' + g[1] + NB + 'cm. Diese Größe gibt es heute nicht mehr. Dafür gibt es eigene Austauschfenster, die in die alte Öffnung passen.';
      return { html: t, ersatz: 'Austauschfenster in alter Größe, etwa ' + g[0] + ' × ' + g[1] + NB + 'cm', klapp: klapp, alt: g, zeit: r.zeit };
    }
    if (r.fremd) return { html: '<b>Erkannt: ' + (bau ? esc(bau) + ', ' : '') + 'Größe ' + esc(r.fremd) + '.</b> Eine seltene Größe. Was heute dazu passt, schlägt der Betrieb nach.', ersatz: '', klapp: klapp };
    if (r.bau) return { html: '<b>Erkannt: ' + esc(bau) + ' (' + esc(r.typ) + ').</b> Die Größe steht direkt dahinter, zum Beispiel MK06, M06, 306 oder 045.', ersatz: '', klapp: klapp };
    return { html: roh.length > 3 ? 'Diesen Code kennt die Vorschau nicht. Der Betrieb schlägt ihn nach. Du kannst einfach weitergehen.' : '', ersatz: '', klapp: false };
  }

  /* ---------- Preis (Beispiel) ---------- */
  function rund5(x) { return Math.round(x / 5) * 5; }
  function rund10(x) { return Math.round(x / 10) * 10; }
  function fensterPreis(code) { var g = gr(code); return rund5(PREIS.fensterGrund + PREIS.fensterJeM2 * g[1] * g[2] / 1e4); }

  /* ---------- Werkzeichnung: Werkzeuge (Meter rein, Pixel raus) ---------- */
  var NS = 'http://www.w3.org/2000/svg', LICHT = 0;
  /* Schichten des Dachs in Metern, von innen nach außen gemessen (t): Gipsplatte, Dämmung zwischen den Sparren, Unterdeckbahn,
     Konterlatte, Traglatte, Ziegel. Rahmen des Fensters von rI bis rA. Beispielmaße, so wie sie in vielen Dächern liegen. */
  var SCHICHT = { gips: 0.015, daemm: 0.215, bahn: 0.222, konter: 0.252, latte: 0.292, rI: 0.09, rA: 0.31 };
  function f1(x) { return (Math.round(x * 10) / 10).toString(); }
  /* Konvexes Vieleck auf die Halbebene a·x + b·h + c <= 0 beschneiden */
  function schneide(p, a, b, c) {
    var r = [], i, n = p.length;
    for (i = 0; i < n; i++) {
      var P = p[i], Q = p[(i + 1) % n], sp = a * P[0] + b * P[1] + c, sq = a * Q[0] + b * Q[1] + c;
      if (sp <= 0) r.push(P);
      if ((sp < 0 && sq > 0) || (sp > 0 && sq < 0)) { var t = sp / (sp - sq); r.push([P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]); }
    }
    return r;
  }
  /* Strecke auf dieselbe Halbebene kappen ([a, b, c]); null, wenn nichts bleibt */
  function kappe(s, e) {
    var P = s[0], Q = s[1], sp = e[0] * P[0] + e[1] * P[1] + e[2], sq = e[0] * Q[0] + e[1] * Q[1] + e[2];
    if (sp > 0 && sq > 0) return null;
    if (sp <= 0 && sq <= 0) return s;
    var t = sp / (sp - sq), M = [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
    return sp <= 0 ? [P, M] : [M, Q];
  }
  /* Schraffur: parallele Linien (Winkel in Grad, Abstand in m) in einem konvexen Vieleck */
  function schraffur(p, winkel, abstand) {
    if (!p || p.length < 3) return [];
    var w = winkel * Math.PI / 180, nx = -Math.sin(w), nh = Math.cos(w), s = p.map(function (q) { return q[0] * nx + q[1] * nh; });
    var lo = Math.min.apply(null, s), hi = Math.max.apply(null, s), out = [], kk, i;
    for (kk = lo + abstand / 2; kk < hi; kk += abstand) {
      var pk = [];
      for (i = 0; i < p.length; i++) {
        var j = (i + 1) % p.length, u = s[i] - kk, v = s[j] - kk;
        if ((u <= 0 && v > 0) || (u > 0 && v <= 0)) { var t = u / (u - v); pk.push([p[i][0] + (p[j][0] - p[i][0]) * t, p[i][1] + (p[j][1] - p[i][1]) * t]); }
      }
      if (pk.length >= 2) out.push([pk[0], pk[1]]);
    }
    return out;
  }
  /* Strecke gegen Rechteck [x0, h0, x1, h1] (Liang-Barsky) */
  function trifftStrecke(p, q, r) {
    var t0 = 0, t1 = 1, dx = q[0] - p[0], dh = q[1] - p[1], P = [-dx, dx, -dh, dh], Q = [p[0] - r[0], r[2] - p[0], p[1] - r[1], r[3] - p[1]], i, t;
    for (i = 0; i < 4; i++) {
      if (P[i] === 0) { if (Q[i] < 0) return false; continue; }
      t = Q[i] / P[i];
      if (P[i] < 0) { if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; }
    }
    return true;
  }
  /* Bruchlinie: gerade Linie mit Zacke in der Mitte, 4 px über das Bauteil hinaus */
  function bruch(p, q, px) {
    var dx = q[0] - p[0], dh = q[1] - p[1], len = Math.sqrt(dx * dx + dh * dh) || 1, ux = dx / len, uh = dh / len, nx = -uh, nh = ux;
    var ue = 4 * px, zz = Math.min(7 * px, len * 0.18), mx = (p[0] + q[0]) / 2, mh = (p[1] + q[1]) / 2;
    return [[p[0] - ux * ue, p[1] - uh * ue], [mx - ux * zz, mh - uh * zz], [mx - ux * zz * 0.3 + nx * zz, mh - uh * zz * 0.3 + nh * zz],
      [mx + ux * zz * 0.3 - nx * zz, mh + uh * zz * 0.3 - nh * zz], [mx + ux * zz, mh + uh * zz], [q[0] + ux * ue, q[1] + uh * ue]];
  }
  /* Senkrechte Maßlinie mit schrägen Endstrichen, Zahl links oder rechts daneben */
  function massSenk(B, x, h1, h2, text, w, links, px) {
    B.zug([[x, h1], [x, h2]], 'hw-df-mass');
    B.linien([[[x - 4 * px, h1 - 4 * px], [x + 4 * px, h1 + 4 * px]], [[x - 4 * px, h2 - 4 * px], [x + 4 * px, h2 + 4 * px]]], 'hw-df-mass', true);
    B.text(links ? x - 7 * px : x + 7 * px, (h1 + h2) / 2 - 5 * px, text, 'hw-df-masszahl', links ? 'end' : 'start', w, 14);
  }

  /* Ein Blatt sammelt Teile in Metern und gibt sie als SVG aus (m = Pixel je Meter). b = Umriss [xmin, hmin, xmax, hmax] in Metern. */
  function Blatt(m) { this.m = m; this.t = []; this.b = [Infinity, Infinity, -Infinity, -Infinity]; this.v = []; this.label = ''; }
  Blatt.prototype.mit = function (q) { var b = this.b; if (q[0] < b[0]) b[0] = q[0]; if (q[1] < b[1]) b[1] = q[1]; if (q[0] > b[2]) b[2] = q[0]; if (q[1] > b[3]) b[3] = q[1]; };
  Blatt.prototype.flaeche = function (p, c, extra) {
    if (!p || p.length < 3) return this;
    for (var i = 0; i < p.length; i++) this.mit(p[i]);
    this.t.push({ f: p, c: c, x: extra || '' }); return this;
  };
  Blatt.prototype.linien = function (segs, c, mit) {
    if (!segs || !segs.length) return this;
    if (mit) for (var i = 0; i < segs.length; i++) for (var j = 0; j < segs[i].length; j++) this.mit(segs[i][j]);
    this.t.push({ l: segs, c: c }); return this;
  };
  Blatt.prototype.zug = function (p, c) { return this.linien([p], c, true); };
  Blatt.prototype.text = function (x, h, s, c, anker, breite, schrift) {
    var w = breite / this.m, fh = schrift / this.m, x0 = anker === 'end' ? x - w : (anker === 'middle' ? x - w / 2 : x);
    this.mit([x0, h - 0.26 * fh]); this.mit([x0 + w, h + 0.76 * fh]);
    this.t.push({ s: s, p: [x, h], c: c, a: anker || 'start', box: [x0, h - 0.26 * fh, x0 + w, h + 0.76 * fh] }); return this;
  };
  Blatt.prototype.kreis = function (x, h, r, c) { this.mit([x - r, h - r]); this.mit([x + r, h + r]); this.t.push({ k: [x, h, r], c: c }); return this; };
  Blatt.prototype.roh = function (fn, ecken) { ecken.forEach(this.mit, this); this.t.push({ roh: fn, box: [ecken[0][0], ecken[0][1], ecken[1][0], ecken[1][1]] }); return this; };
  Blatt.prototype.verlauf = function (id, von, bis) { this.v.push({ id: id, von: von, bis: bis }); return this; };
  /* Liegt schon etwas in diesem Rechteck (plus Rand)? Für Beschriftungen, die nur bei freiem Platz erscheinen. */
  Blatt.prototype.trifft = function (r, rand) {
    var q = [r[0] - rand, r[1] - rand, r[2] + rand, r[3] + rand], i, j, e, z;
    function box(b) { return b[0] <= q[2] && b[2] >= q[0] && b[1] <= q[3] && b[3] >= q[1]; }
    for (i = 0; i < this.t.length; i++) {
      e = this.t[i];
      if (e.f) { for (j = 0; j < e.f.length; j++) if (trifftStrecke(e.f[j], e.f[(j + 1) % e.f.length], q)) return true; }
      else if (e.l) { for (j = 0; j < e.l.length; j++) for (z = 0; z + 1 < e.l[j].length; z++) if (trifftStrecke(e.l[j][z], e.l[j][z + 1], q)) return true; }
      else if (e.k) { if (box([e.k[0] - e.k[2], e.k[1] - e.k[2], e.k[0] + e.k[2], e.k[1] + e.k[2]])) return true; }
      else if (e.box && box(e.box)) return true;
    }
    return false;
  };
  Blatt.prototype.svg = function (ox, oy, kopf) {
    var m = this.m;
    function X(q) { return f1(ox + q[0] * m); }
    function Y(q) { return f1(oy - q[1] * m); }
    function pt(q) { return X(q) + ',' + Y(q); }
    var s = [kopf];
    if (this.v.length) s.push('<defs>' + this.v.map(function (v) {
      return '<linearGradient id="' + v.id + '" gradientUnits="userSpaceOnUse" x1="' + X(v.von) + '" y1="' + Y(v.von) + '" x2="' + X(v.bis) + '" y2="' + Y(v.bis) + '">' +
        '<stop offset="0" stop-color="#fff1dc" stop-opacity=".95"/><stop offset=".55" stop-color="#fff1dc" stop-opacity=".55"/><stop offset="1" stop-color="#fff1dc" stop-opacity=".18"/></linearGradient>';
    }).join('') + '</defs>');
    this.t.forEach(function (e) {
      if (e.f) s.push('<polygon class="' + e.c + '"' + e.x + ' points="' + e.f.map(pt).join(' ') + '"/>');
      else if (e.l) s.push('<path class="' + e.c + '" d="' + e.l.map(function (z) { return 'M' + z.map(pt).join('L'); }).join('') + '"/>');
      else if (e.k) s.push('<circle class="' + e.c + '" cx="' + X(e.k) + '" cy="' + Y(e.k) + '" r="' + f1(e.k[2] * m) + '"/>');
      else if (e.s != null) s.push('<text class="' + e.c + '" x="' + X(e.p) + '" y="' + Y(e.p) + '"' + (e.a !== 'start' ? ' text-anchor="' + e.a + '"' : '') + '>' +
        String(e.s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</text>');
      else if (e.roh) s.push(e.roh(X, Y, m));
    });
    s.push('</svg>');
    return s.join('');
  };

  /* ================================================================== Station */
  HW.station('dz_dachfenster', function (el, HW) {
    var esc = HW.esc, haus = HW.haus, zahl = HW.zahl(el.querySelector('[data-hw-zahl]'));
    var bildEl = el.querySelector('[data-hw-df-bild]');
    var SCHAU = { vorhaben: 'neu', raum: 16, knie: 0.3, deckung: 'pfannen', oeffnen: null, extras: {}, anzahl: 0, code: '', eigen: false };
    var z, offen = {}, jetzt = 'schau', schild = null, vorher = {};
    function neuerZustand(v) {
      return { vorhaben: v.vorhaben, raum: v.raum, knie: v.knie, deckung: v.deckung, oeffnen: v.oeffnen, oeffnenEigen: false,
        extras: {}, anzahl: v.anzahl || 1, code: v.code || '', groesse: 'MK06', bekannt: false, eigen: false, ersatz: '', klapp: false, zeit: '' };
    }
    z = neuerZustand(SCHAU);
    function neigung() { return haus.neigung; }

    /* Größe und Anzahl: im Weg „neu“ aus dem Vorschlag (außer selbst gewählt) */
    function vorschlagJetzt() { return vorschlag(z.raum, neigung(), z.knie); }
    function richten() {
      if (z.vorhaben === 'neu' && !z.eigen) { var v = vorschlagJetzt(); z.groesse = v.code; z.anzahl = v.n; z.bekannt = true; }
    }
    function bauart() {
      if (z.oeffnen && z.oeffnen !== 'wie') return z.oeffnen;
      if (z.vorhaben === 'austausch') return z.klapp ? 'unten' : 'oben';
      return bedienRat(lage(z.groesse, neigung(), z.knie, z.anzahl));
    }

    /* ================================================================== Zeichnen
       Beide Zeichnungen (Schnitt durch das Dach, Blick von innen) entstehen für die echte Größe ihrer Fläche (viewBox in Pixeln).
       So bleiben Linien und Schrift auf jedem Gerät gleich: Schnittkante 1,6 px, Kante 0,8 px, Schraffur 0,6 px, Maße 1,25 px blau,
       Maßzahl 14 px. Der Maßstab wird so gewählt, dass die ganze Zeichnung samt Beschriftung in die Fläche passt. Die viewBox ist der
       Umriss der Zeichnung (preserveAspectRatio meet): Nichts wird beschnitten, auch nicht vor dem Neuzeichnen nach einer Größenänderung.
       Unten bleibt Platz für die große Zahl (CSS). Das Dach endet an Bruchlinien wie in einer Werkzeichnung. */
    var buehneEl = el.querySelector('[data-hw-buehne]');
    function k(teil, stoff) { return offen[teil] ? 'hw-df-plan' : stoff + (vorher[teil] ? ' hw-df-wird' : ''); }

    /* Schriftbreite messen (für Platz und Abstände), mit Zwischenspeicher. Ohne Messung: Schätzwert, nicht gespeichert. */
    var messEl = null, messText = null, messen = {};
    function miss(t, klasse) {
      var key = klasse + '|' + t, w = 0;
      if (messen[key] != null) return messen[key];
      try {
        if (!messEl) {
          messEl = document.createElementNS(NS, 'svg'); messEl.setAttribute('aria-hidden', 'true'); messEl.setAttribute('class', 'hw-df-mess');
          messText = document.createElementNS(NS, 'text'); messEl.appendChild(messText); buehneEl.appendChild(messEl);
        }
        messText.setAttribute('class', klasse); messText.textContent = t; w = messText.getComputedTextLength();
      } catch (e) { w = 0; }
      if (w > 0) return (messen[key] = Math.ceil(w) + 1);
      return Math.ceil(String(t).length * (klasse === 'hw-df-titel' ? 7.2 : 7.8));
    }

    /* Zeichnung einpassen: bau(m) liefert ein Blatt für m Pixel je Meter. Texte sind fest in Pixeln, darum einige Runden. */
    function einpassen(bau, bw, bh, mitte) {
      var R = 6, m = Math.max(20, Math.min(bw, bh * 1.4) / 5), b = null, W = 1, H = 1, f = 0, i;
      for (i = 0; i < 12; i++) {
        b = bau(m);
        W = Math.max(1, (b.b[2] - b.b[0]) * m); H = Math.max(1, (b.b[3] - b.b[1]) * m);
        f = Math.min((bw - 2 * R) / W, (bh - 2 * R) / H);
        if (f >= 0.999 && f < 1.01) break;
        m *= f < 1 ? Math.min(f, 0.995) : f * 0.999;
      }
      var vw = W + 2 * R, vh = H + 2 * R;
      return b.svg(R - b.b[0] * m, R + b.b[3] * m,
        '<svg class="hw-df-svg" viewBox="0 0 ' + f1(vw) + ' ' + f1(vh) + '" preserveAspectRatio="xMid' + (mitte ? 'YMid' : 'YMax') + ' meet" xmlns="' + NS + '" role="img" aria-label="' + esc(b.label || '') + '">');
    }
    function flaecheMessen() {
      var w = bildEl.clientWidth, h = bildEl.clientHeight;
      return (w < 60 || h < 60) ? { w: 480, h: 350 } : { w: w, h: h };
    }
    function zettelMessen() {
      var p = el.querySelector('[data-hw-pult]'), w = p ? p.clientWidth : 0;
      return { w: Math.max(280, Math.min(w || 420, 576) - 40), h: 220 };
    }

    /* ---------- Schnitt durch das Dach (Weg „neu“ und Schaustand). Meter: x nach rechts ab Innenseite der Wand, h nach oben ab Fußboden. ---------- */
    function schnittBlatt(m, o) {
      o = o || {};
      var B = new Blatt(m), px = 1 / m, ng = neigung();
      var a = ng * Math.PI / 180, sin = Math.sin(a), cos = Math.cos(a), tan = Math.tan(a), kn = z.knie;
      var g = gr(z.groesse), L = g[2] / 100, l = lage(z.groesse, ng, kn, z.anzahl), T = SCHICHT;
      function innen(d) { return [d * cos, kn + d * sin]; }
      function aus(d, t) { return [d * cos - sin * t, kn + d * sin + cos * t]; }
      function band(da, db, ta, tb) { return [aus(da, ta), aus(db, ta), aus(db, tb), aus(da, tb)]; }
      function zickzack(da, db) {                                             // Dämmstoff-Zeichen: Zickzack über die ganze Dicke
        var schritt = Math.max(0.07, 6 * px), ta = T.gips + 0.014, tb = T.daemm - 0.014, r = [], d = da, hoch = false, p = aus(d, ta), q;
        while (d < db - 1e-6) { d = Math.min(d + schritt, db); hoch = !hoch; q = aus(d, hoch ? tb : ta); r.push([p, q]); p = q; }
        return r;
      }
      /* Fenster: obere Innenecke des Rahmens in Höhe ho (dort sitzt die waagerechte Leibung), Rahmen L lang entlang der Schräge.
         Die untere Leibung steht senkrecht und trifft die Innenseite etwa in Höhe hu. */
      var d1 = (l.ho - kn - T.rI * cos) / sin, d0 = d1 - L;
      var A = aus(d1, T.rI), Bu = aus(d0, T.rI);
      var dH1 = (A[1] - kn) / sin, H1 = innen(dH1), dV1 = Bu[0] / cos, V1 = innen(dV1);
      var xp = Math.max(0.75, (1.95 - kn) / tan + 0.45);                       // Mensch: dort, wo er aufrecht steht
      var dStart = Math.max(-0.42 / cos, -kn / sin);                          // links: knapp über die Wand hinaus, nie unter den Boden
      var dEnd = Math.max(d1 + 0.75, (xp + 0.35) / cos, dH1 + 0.35);          // oben: über Fenster und Mensch hinaus
      var zeigeWand = jetzt === 'wand' || (offen.fenster && !offen.wand), zeigeHoehen = !zeigeWand && !offen.fenster;
      var tHu = HW.meter(l.hu), tHo = HW.meter(l.ho), wHu = miss(tHu, 'hw-df-masszahl'), wHo = miss(tHo, 'hw-df-masszahl');
      var xD1 = Math.max(xp + 0.28 + 4 * px, H1[0] + 0.2), xD2 = xD1 + (wHu + 20) * px;
      var xR = Math.max(xD2 + 0.3, xp + 0.6, V1[0] + 1.2), xW = -0.3;           // rechtes Ende der Decke (Bruchlinie), Außenseite der Wand
      var deck = finde(DECKUNG, z.deckung), dk = ' style="--hw-df-deck:' + deck.farbe + '"';
      B.label = 'Schnitt durch das Dach mit ' + HW.zahlText(ng, 0) + ' Grad Neigung: Fenster ' + g[1] + ' mal ' + g[2] + ' Zentimeter, unten ' + tHu + ', oben ' + tHo + ' über dem Boden, daneben ein Mensch mit 1,75 m';

      /* Leibung seitlich (in Ansicht, hinter dem Schnitt) und Licht, das durchs Fenster auf den Boden fällt */
      if (!offen.fenster) {
        B.flaeche([Bu, A, H1, V1], 'hw-df-seite' + (vorher.fenster ? ' hw-df-wird' : ''));
        var st = Math.tan(50 * Math.PI / 180), FA = [A[0] + A[1] / st, 0], FB = [Bu[0] + Bu[1] / st, 0];
        var lp = schneide([Bu, A, FA, FB], 1, 0, -xR);
        if (lp.length > 2) {
          var id = 'hw-df-l' + (++LICHT);
          B.verlauf(id, [(A[0] + Bu[0]) / 2, (A[1] + Bu[1]) / 2], [(FA[0] + FB[0]) / 2, 0]);
          B.flaeche(lp, 'hw-df-licht' + (vorher.fenster ? ' hw-df-wird' : ''), ' style="fill:url(#' + id + ')"');
        }
      }
      /* Decke mit Estrich und Kniestock-Wand (geschnitten) */
      var decke = [[xW, -0.26], [xR, -0.26], [xR, -0.06], [xW, -0.06]], estrich = [[0, -0.06], [xR, -0.06], [xR, 0], [0, 0]];
      // Wand endet waagerecht unter der Fußpfette (Krone), innen läuft sie bis unter die Dachschräge
      var pM0 = -0.15, krone = kn + pM0 * tan - 0.14;
      var wand = krone > 0.02 ? schneide([[xW, -0.06], [0, -0.06], [0, kn], [pM0 + 0.07, kn + (pM0 + 0.07) * tan], [pM0 + 0.07, krone], [xW, krone]], -tan, 1, -kn)
        : schneide([[xW, -0.06], [0, -0.06], [0, kn], [xW, kn]], -tan, 1, -kn);
      B.flaeche(decke, k('raum', 'hw-df-beton')); B.flaeche(estrich, k('raum', 'hw-df-estrich'));
      B.flaeche(wand, k('wand', 'hw-df-mauer'));
      if (!offen.wand) B.linien(schraffur(wand, 45, Math.max(0.035, 5 * px)), 'hw-df-schraff-mauer');

      /* Dach, Schicht für Schicht, am Fenster unterbrochen */
      var dk1 = d0 - 0.01, dk2 = d1 + 0.01;
      B.flaeche(band(0, dV1, 0, T.gips), 'hw-df-gips'); B.flaeche(band(dH1, dEnd, 0, T.gips), 'hw-df-gips');
      var unten = [1, 0, -(Bu[0] - 0.018)], oben = [0, -1, A[1] + 0.018];                  // Dämmung endet an den Leibungen
      var dDaemm = Math.max(dStart, xW / cos);                                  // Dämmung endet an der Wandaußenkante (nicht im Überstand)
      [[band(dDaemm, d0 + 0.4, T.gips, T.daemm), unten, dDaemm, d0 + 0.4], [band(d1 - 0.4, dEnd, T.gips, T.daemm), oben, d1 - 0.4, dEnd]].forEach(function (s) {
        var p = schneide(s[0], s[1][0], s[1][1], s[1][2]);
        B.flaeche(p, 'hw-df-daemm');
        B.linien(zickzack(s[2], s[3]).map(function (q) { return kappe(q, s[1]); }).filter(Boolean), 'hw-df-schraff-daemm');
      });
      function holz(p, kreuz) { B.flaeche(p, 'hw-df-holz'); if (kreuz) B.linien([[p[0], p[2]], [p[1], p[3]]], 'hw-df-schraff-holz'); }
      var dw = (Bu[0] - 0.018 + T.gips * sin) / cos - 0.09, dw2 = (A[1] + 0.018 - kn - T.gips * cos) / sin + 0.01;
      holz(band(dw, dw + 0.08, T.gips, T.daemm), true); holz(band(dw2, dw2 + 0.08, T.gips, T.daemm), true);     // Wechsel (Holz im Schnitt)
      [[dStart, dk1], [dk2, dEnd]].forEach(function (s) {
        B.flaeche(band(s[0], s[1], T.daemm, T.bahn), 'hw-df-bahn');
        B.flaeche(band(s[0], s[1], T.bahn, T.konter), 'hw-df-konter');
      });
      /* Traglatten (Holz im Schnitt) und Ziegel. Fester Raster ab der Wand, damit nichts wandert. */
      var LA = 0.33, kreuzLatte = 0.04 * m >= 7;
      function latten(sa, sb) {
        for (var i = Math.ceil((sa + 0.03) / LA); i * LA - 0.02 + 0.05 <= sb - 0.01; i++) holz(band(i * LA - 0.02, i * LA + 0.03, T.konter, T.latte), kreuzLatte);
      }
      function ziegel(sa, sb) {
        for (var i = Math.ceil((sa - 0.03) / LA); i * LA - 0.02 - 0.36 < sb; i++) {
          var dO = i * LA + 0.03, dU = dO - 0.41, da = Math.max(dU, sa), db = Math.min(dO, sb);
          if (db - da < 0.02) continue;
          var tu = function (d) { return T.latte + 0.026 * (dO - d) / 0.41; }, to = function (d) { return tu(d) + 0.026 + 0.006 * (dO - d) / 0.41; };
          B.flaeche([aus(da, tu(da)), aus(db, tu(db)), aus(db, to(db)), aus(da, to(da))], k('deckung', 'hw-df-deck'), dk);
        }
      }
      latten(dStart, d0 - 0.1); ziegel(dStart, d0 - 0.02);
      /* Eindeckrahmen oben (unter den Ziegeln), dann die Ziegel darüber */
      B.flaeche([aus(d1 - 0.03, T.rA), aus(d1 + 0.22, T.latte + 0.004), aus(d1 + 0.22, T.latte + 0.012), aus(d1 - 0.03, T.rA + 0.012)], k('fenster', 'hw-df-blech'));
      latten(d1 + 0.12, dEnd); ziegel(d1 + 0.02, dEnd);
      /* Leibungen innen (geschnitten): unten senkrecht, oben waagerecht */
      if (!offen.fenster) {
        var w = vorher.fenster ? ' hw-df-wird' : '';
        B.flaeche([Bu, V1, [Bu[0] - 0.018, kn + (Bu[0] - 0.018) * tan], [Bu[0] - 0.018, Bu[1]]], 'hw-df-futter' + w);
        B.flaeche([A, H1, [(A[1] + 0.018 - kn) / tan, A[1] + 0.018], [A[0], A[1] + 0.018]], 'hw-df-futter' + w);
      }
      /* Fenster: Rahmen geschnitten, Glas mit Scheiben, Blech unten auf den Ziegeln */
      B.flaeche(band(d0, d1, T.rI, T.rA), k('fenster', 'hw-df-rahmen'));
      B.flaeche(band(d0 + 0.055, d1 - 0.055, 0.2, 0.27), k('fenster', 'hw-df-glas'));
      if (!offen.fenster) B.linien((z.extras.dreifach ? [0.212, 0.235, 0.258] : [0.218, 0.252]).map(function (t) { return [aus(d0 + 0.055, t), aus(d1 - 0.055, t)]; }), 'hw-df-scheibe');
      B.flaeche([aus(d0 + 0.035, T.rA + 0.008), aus(d0 - 0.24, T.latte + 0.062), aus(d0 - 0.24, T.latte + 0.072), aus(d0 + 0.035, T.rA + 0.018)], k('fenster', 'hw-df-blech'));
      B.flaeche(band(d0 - 0.004, d0 + 0.035, T.rI + 0.05, T.rA + 0.012), k('fenster', 'hw-df-blech'));
      B.flaeche(band(d1 - 0.035, d1 + 0.004, T.rI + 0.05, T.rA + 0.012), k('fenster', 'hw-df-blech'));
      var ba = bauart();
      if (z.oeffnen || jetzt === 'schau') {
        if (ba === 'oben') B.flaeche(band(d1 - 0.13, d1 - 0.02, 0.05, 0.09), k('oeffnen', 'hw-df-griff'));
        else if (ba === 'unten') B.flaeche(band(d0 + 0.02, d0 + 0.14, 0.05, 0.09), k('oeffnen', 'hw-df-griff'));
        else {
          B.flaeche(band(d1 - 0.22, d1 - 0.02, 0.04, 0.09), k('oeffnen', 'hw-df-motor'));
          if (ba === 'solar') B.flaeche(band(d1 + 0.03, d1 + 0.2, T.rA + 0.05, T.rA + 0.08), k('oeffnen', 'hw-df-motor'));
        }
      }
      if (z.extras.rollladen) B.flaeche(band(d1 - 0.04, d1 + 0.13, T.rA + 0.012, T.rA + 0.1), k('dazu', 'hw-df-rolladen'));
      if (z.extras.verdunkelung) B.zug([aus(d0 + 0.07, 0.115), aus(d1 - 0.07, 0.115)], k('dazu', 'hw-df-rollo'));
      if (z.extras.insekten) B.zug([aus(d0 + 0.07, 0.1), aus(d1 - 0.07, 0.1)], k('dazu', 'hw-df-netz'));
      /* Fußpfette auf der Wand (Holz im Schnitt), Kerve: das Dach liegt darauf */
      var pM = -0.15, pTop = kn + pM * tan;
      if (pTop - 0.14 > 0.02) holz([[pM - 0.07, pTop - 0.14], [pM + 0.07, pTop - 0.14], [pM + 0.07, pTop], [pM - 0.07, pTop]], true);
      /* Schnittkanten kräftig: Innenseite des Dachs, Fußboden, Decke */
      B.linien([[innen(0), V1], [H1, innen(dEnd)]], 'hw-df-kontur');
      if (!offen.raum) B.linien([[[0, 0], [xR, 0]], [[xW, -0.06], [xW, -0.26], [xR, -0.26]]], 'hw-df-kontur');
      /* Bruchlinien: hier geht das Bauteil weiter, die Zeichnung zeigt einen Ausschnitt */
      B.linien([bruch(aus(dStart, -0.005), aus(dStart, 0.36), px), bruch(aus(dEnd, -0.005), aus(dEnd, 0.36), px), bruch([xR, -0.265], [xR, 0.005], px)], 'hw-df-bruch', true);

      /* Mensch, Maße. Hilfslinien liegen hinter dem Menschen, Maßlinien und Zahlen davor. */
      if (zeigeHoehen) B.linien([[[V1[0] + 3 * px, l.hu], [xD1 + 5 * px, l.hu]], [[H1[0] + 3 * px, l.ho], [xD2 + 5 * px, l.ho]]], 'hw-df-hilfe');
      B.roh(function (X, Y, mm) {
        var s = 1.75 * mm / 178;                                         // Figur 1,75 m wie auf Seite 1
        return '<g class="hw-df-person" transform="translate(' + X([xp, 0]) + ',' + Y([xp, 0]) + ') scale(' + s.toFixed(4) + ')"><circle cx="0" cy="-164" r="12.5"/>' +
          '<path d="M-18 -147Q0 -153 18 -147L21 -86 13 -86 11 0 2 0 0 -80 -2 0 -11 0 -13 -86 -21 -86Z"/></g>';
      }, [[xp - 0.22, 0], [xp + 0.22, 1.8]]);
      if (zeigeHoehen) { massSenk(B, xD1, 0, l.hu, tHu, wHu, false, px); massSenk(B, xD2, 0, l.ho, tHo, wHo, false, px); }
      B.mit([xD2 + (8 + wHo) * px, 0]);                                    // Platz der Maßzahl immer frei: kein Springen zwischen den Fragen
      if (zeigeWand) {
        if (kn > 0.05) { var tk = HW.meter(kn); massSenk(B, 0.14, 0, kn, tk, miss(tk, 'hw-df-masszahl'), false, px); }
      } else {
        /* Dachneigung aus Schritt 2: Bogen zwischen Waagerechter und Schräge */
        var R = Math.max(0.3, 26 * px), bog = [], i;
        for (i = 0; i <= 18; i++) bog.push([R * Math.cos(a * i / 18), kn + R * Math.sin(a * i / 18)]);
        B.zug([[3 * px, kn], [R + 8 * px, kn]], 'hw-df-hilfe');
        B.zug(bog, 'hw-df-mass');
        var tn = HW.zahlText(ng, 0) + '°', rw = R + 6 * px;
        B.text(rw * Math.cos(a / 2), kn + rw * Math.sin(a / 2) - 5 * px, tn, 'hw-df-masszahl', 'start', miss(tn, 'hw-df-masszahl'), 14);
      }
      /* Titel oben links, nur wenn dort Platz ist (sonst lieber weglassen als überdecken) */
      if (!o.klein) {
        var tt = 'Schnitt durch das Dach, maßstäblich', tw = miss(tt, 'hw-df-titel'), box = [B.b[0], B.b[3] - 15 * px, B.b[0] + (tw + 2) * px, B.b[3]];
        if (!B.trifft(box, 8 * px)) B.text(box[0], B.b[3] - 11 * px, tt, 'hw-df-titel', 'start', tw, 13);
      }
      return B;
    }

    /* ---------- Blick von innen auf die Dachschräge (Weg „Austausch“). Meter: x nach rechts, h nach oben ab Unterkante Rahmen. ---------- */
    function ansichtBlatt(m, o) {
      o = o || {};
      var B = new Blatt(m), px = 1 / m;
      var g = gr(z.groesse), n = z.anzahl || 1, bb = g[1] / 100, hh = g[2] / 100, lu = 0.34;
      if (z.alt) { bb = z.alt[0] / 100; hh = z.alt[1] / 100; }
      var ges = n * bb + (n - 1) * lu, unbekannt = !z.bekannt && !z.alt, plan = offen.fenster || unbekannt, ba = bauart();
      var rl = 0.42, rr = 0.42, ru = 0.34, ro = Math.max(0.34, 38 * px), i;
      B.label = 'Blick von innen auf ' + (n > 1 ? n + ' Dachfenster' : 'das Dachfenster') + (unbekannt ? ', Größe noch offen' : ', Rahmen ' + Math.round(bb * 100) + ' mal ' + Math.round(hh * 100) + ' Zentimeter');
      function rechteck(x0, h0, x1, h1) { return [[x0, h0], [x1, h0], [x1, h1], [x0, h1]]; }
      /* Dachschräge mit Verkleidung (ruhige Fläche), dahinter die Sparren als verdeckte Kanten */
      B.flaeche(rechteck(-rl, -ru, ges + rr, hh + ro), 'hw-df-flaeche');
      var sp = [-0.15], s = [];
      for (i = 0; i < n - 1; i++) sp.push(i * (bb + lu) + bb + (lu - 0.08) / 2);
      sp.push((n - 1) * (bb + lu) + bb + 0.07);
      sp.forEach(function (x) { s.push([[x, -ru], [x, hh + ro]], [[x + 0.08, -ru], [x + 0.08, hh + ro]]); });
      B.linien(s, 'hw-df-verdeckt');
      var w = vorher.fenster ? ' hw-df-wird' : '';
      for (i = 0; i < n; i++) {
        var x0 = i * (bb + lu), x1 = x0 + bb, oL = x0 - 0.06, oR = x1 + 0.06, oU = -0.15, oO = hh + 0.05, r = 0.065;
        if (plan) {
          B.flaeche(rechteck(oL, oU, oR, oO), 'hw-df-plan'); B.flaeche(rechteck(x0, 0, x1, hh), 'hw-df-plan'); B.flaeche(rechteck(x0 + r, r, x1 - r, hh - r), 'hw-df-plan');
        } else {
          /* Leibung in Untersicht: oben dunkler, unten heller, so bekommt die Öffnung Tiefe */
          B.flaeche([[oL, oO], [oR, oO], [x1, hh], [x0, hh]], 'hw-df-leib-o' + w);
          B.flaeche([[x0, 0], [x1, 0], [oR, oU], [oL, oU]], 'hw-df-leib-u' + w);
          B.flaeche([[oL, oU], [x0, 0], [x0, hh], [oL, oO]], 'hw-df-leib-s' + w);
          B.flaeche([[x1, 0], [oR, oU], [oR, oO], [x1, hh]], 'hw-df-leib-s' + w);
          B.flaeche(rechteck(x0, 0, x1, hh), 'hw-df-rahmen-a' + w);
          B.flaeche(rechteck(x0 + r, r, x1 - r, hh - r), 'hw-df-glas2' + w);
          var gb = bb - 2 * r, gh = hh - 2 * r;
          B.flaeche([[x0 + r, r + gh * 0.36], [x0 + r + gb * 0.5, hh - r], [x0 + r + gb * 0.78, hh - r], [x0 + r, r + gh * 0.1]], 'hw-df-spiegel' + w);
        }
        if (z.extras.rollladen) B.flaeche(rechteck(x0 + r, hh - r - (hh - 2 * r) * 0.3, x1 - r, hh - r), k('dazu', 'hw-df-rolladen-innen'));
        if (z.extras.verdunkelung) B.flaeche(rechteck(x0 + r, hh - r - (hh - 2 * r) * 0.45, x1 - r, hh - r), k('dazu', 'hw-df-rollo-innen'));
        if (z.extras.insekten) B.flaeche(rechteck(x0 + r + 3 * px, r + 3 * px, x1 - r - 3 * px, hh - r - 3 * px), k('dazu', 'hw-df-netz-innen'));
        if (z.oeffnen || jetzt === 'schau') {
          if (ba === 'oben') B.flaeche(rechteck(x0 + bb * 0.2, hh - 0.05, x0 + bb * 0.8, hh - 0.015), k('oeffnen', 'hw-df-griff'));
          else if (ba === 'unten') B.flaeche(rechteck(x0 + bb / 2 - 0.1, 0.015, x0 + bb / 2 + 0.1, 0.05), k('oeffnen', 'hw-df-griff'));
          else B.flaeche(rechteck(x0 + bb * 0.3, hh + 0.008, x0 + bb * 0.7, hh + 0.05), k('oeffnen', 'hw-df-motor'));
        }
      }
      /* Typenschild: Ring am Flügel oben rechts, Satz darüber */
      if (jetzt === 'schild') {
        var mx = bb - 0.13, mh = hh - 0.035, rk = 12 * px, tm = 'Hier sitzt das Typenschild', wm = miss(tm, 'hw-df-marke-text'), hb = hh + 0.05 + 18 * px;
        B.flaeche(rechteck(mx - 0.03, mh - 0.01, mx + 0.03, mh + 0.01), 'hw-df-schild');
        B.kreis(mx, mh, rk, 'hw-df-marke');
        B.zug([[mx, mh + rk], [mx, hb - 4 * px]], 'hw-df-marke');
        B.text(mx + 16 * px, hb, tm, 'hw-df-marke-text', 'end', wm, 14);
      }
      /* Maße: Breite unter dem ersten Fenster, Höhe links */
      var bt = unbekannt ? '? cm' : Math.round(bb * 100) + NB + 'cm', ht = unbekannt ? '? cm' : Math.round(hh * 100) + NB + 'cm';
      var hD = -ru - 16 * px, xD = -rl - 16 * px;
      B.linien([[[0, -0.02], [0, hD - 5 * px]], [[bb, -0.02], [bb, hD - 5 * px]], [[-0.02, 0], [xD - 5 * px, 0]], [[-0.02, hh], [xD - 5 * px, hh]]], 'hw-df-hilfe');
      B.zug([[0, hD], [bb, hD]], 'hw-df-mass');
      B.linien([[[-4 * px, hD - 4 * px], [4 * px, hD + 4 * px]], [[bb - 4 * px, hD - 4 * px], [bb + 4 * px, hD + 4 * px]]], 'hw-df-mass', true);
      B.text(bb / 2, hD - 18 * px, bt, 'hw-df-masszahl', 'middle', miss(bt, 'hw-df-masszahl'), 14);
      massSenk(B, xD, 0, hh, ht, miss(ht, 'hw-df-masszahl'), true, px);
      if (n > 1) { var tz = n + ' Fenster gleicher Größe'; B.text(ges + rr, hD - 38 * px, tz, 'hw-df-masszahl', 'end', miss(tz, 'hw-df-masszahl'), 14); }
      if (!o.klein) { var tt = 'Blick von innen auf die Dachschräge'; B.text(B.b[0], B.b[3] + 12 * px, tt, 'hw-df-titel', 'start', miss(tt, 'hw-df-titel'), 13); }
      return B;
    }
    function schnitt(bw, bh, o) { return einpassen(function (m) { return schnittBlatt(m, o); }, bw, bh, false); }
    function ansicht(bw, bh, o) { return einpassen(function (m) { return ansichtBlatt(m, o); }, bw, bh, true); }

    /* ---------- Bühne neu zeichnen (auch bei jeder Größenänderung der Fläche) ---------- */
    var gemessen = '';
    function zeichne() {
      richten();
      var f = flaecheMessen();
      gemessen = Math.round(f.w) + 'x' + Math.round(f.h);
      bildEl.innerHTML = (z.vorhaben === 'austausch' && jetzt !== 'schau') ? ansicht(f.w, f.h) : schnitt(f.w, f.h);
      vorher = {};
    }
    function nachGroesse() {
      var f = flaecheMessen();
      if (Math.round(f.w) + 'x' + Math.round(f.h) !== gemessen) zeichne();
    }
    if (window.ResizeObserver) { var rq = 0; new ResizeObserver(function () { cancelAnimationFrame(rq); rq = requestAnimationFrame(nachGroesse); }).observe(bildEl); }
    else window.addEventListener('resize', nachGroesse, { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { messen = {}; zeichne(); });
    function wird(teil) { if (offen[teil]) { offen[teil] = false; vorher[teil] = true; } }

    /* ---------- Große Zahl je Frage ---------- */
    function zahlZeigen() {
      var g = gr(z.groesse), l = lage(z.groesse, neigung(), z.knie, z.anzahl);
      if (jetzt === 'schau') return zahl.zeige(g[1] + ' × ' + g[2], 'cm, ' + z.anzahl + ' Fenster');
      if (jetzt === 'vorhaben') return zahl.zeige(neigung(), '° Dachneigung', 0);
      if (jetzt === 'schild') return z.bekannt ? zahl.zeige(g[1] + ' × ' + g[2], 'cm Rahmen') : (z.alt ? zahl.zeige(z.alt[0] + ' × ' + z.alt[1], 'cm, alte Größe') : zahl.leer());
      if (jetzt === 'anzahl') return zahl.zeige(z.anzahl, z.anzahl > 1 ? 'Fenster' : 'Fenster');
      if (jetzt === 'deckung') return zahl.leer();
      if (jetzt === 'raum') return zahl.zeige(z.raum, 'm² Raum', 0);
      if (jetzt === 'wand') return zahl.zeige(z.knie, 'm Wand', 2);
      if (jetzt === 'vorschlag') return zahl.zeige(l.flaeche, 'm² Fensterfläche', 1);
      if (jetzt === 'oeffnen') {
        if (z.vorhaben !== 'neu') return zahl.leer();
        var b = bauart();
        return b === 'oben' ? zahl.zeige(l.ho, 'm Griffhöhe', 2) : (b === 'unten' ? zahl.zeige(l.hu, 'm Griffhöhe', 2) : zahl.zeige('Schalter', 'statt Griff'));
      }
      if (jetzt === 'dazu') { var n = Object.keys(z.extras).filter(function (x) { return z.extras[x]; }).length; return n ? zahl.zeige(n, n === 1 ? 'Zubehörteil gewählt' : 'Zubehörteile gewählt') : zahl.leer(); }
      if (jetzt === 'zettel') {
        var p = preis();
        return p ? zahl.zeige('ab ' + HW.zahlText(p.von, 0), '€ Richtpreis, netto') : zahl.leer();
      }
    }

    /* ---------- Preis ---------- */
    function preis() {
      if (z.vorhaben === 'austausch' && !z.bekannt) return null;
      var n = z.anzahl, ba = bauart(), zl = [], fp = fensterPreis(z.groesse);
      zl.push([n + ' × Fenster ' + gr(z.groesse)[1] + ' × ' + gr(z.groesse)[2] + NB + 'cm', fp * n]);
      if (z.extras.dreifach) zl.push([n + ' × 3-fach-Glas', PREIS.dreifach * n]);
      if (PREIS.oeffnen[ba]) zl.push([n + ' × ' + finde(OEFFNEN, ba).text, PREIS.oeffnen[ba] * n]);
      ['rollladen', 'verdunkelung', 'insekten'].forEach(function (x) { if (z.extras[x]) zl.push([n + ' × ' + finde(EXTRAS, x).text, PREIS[x] * n]); });
      zl.push([n + ' × Einbau mit Anschluss ans Dach', PREIS.einbau * n]);
      if (z.vorhaben === 'neu' && gr(z.groesse)[1] >= WECHSEL_AB) zl.push([n + ' × Sparren auswechseln', PREIS.wechsel * n]);
      var sum = 0; zl.forEach(function (x) { sum += x[1]; });
      return { zeilen: zl, summe: sum, von: Math.floor(sum * PREIS.von / 100) * 100, bis: Math.ceil(sum * PREIS.bis / 100) * 100 };   // auf 100 € gerundet wie die anderen Stationen
    }

    /* ---------- Auswahl-Felder für die freien Fragen (gleiches Aussehen wie HW.fuehrung) ---------- */
    var zaehler = 0;
    function wahlenHTML(feld, liste, wert, vor, o) {
      o = o || {}; zaehler++;
      var h3 = feld.closest('.hw-frage').querySelector('h3'), nm = 'hw-df-w' + zaehler, typ = o.mehr ? 'checkbox' : 'radio';
      var s = '<div class="hw-wahlen' + (o.zwei ? ' hw-wahlen-zwei' : '') + ' hw-df-wahlen' + (o.mehr ? ' hw-df-mehr' : '') + '" role="' + (o.mehr ? 'group' : 'radiogroup') + '" aria-labelledby="' + h3.id + '">';
      liste.forEach(function (x, i) {
        var an = o.mehr ? !!wert[x.wert] : wert === x.wert;
        s += '<label class="hw-wahl' + (an ? ' hw-wahl-an' : '') + '"><input type="' + typ + '" name="' + nm + '" value="' + i + '"' + (an ? ' checked' : '') + '>' +
          (o.bild ? '<span class="hw-wahl-bild" aria-hidden="true">' + o.bild(x) + '</span>' : '') +
          (o.mehr ? '<span class="hw-df-haken" aria-hidden="true"></span>' : '') +
          '<span class="hw-wahl-text">' + esc(x.text) + (x.klein ? '<small>' + esc(x.klein) + '</small>' : '') + '</span>' +
          (vor != null && vor === x.wert ? '<span class="hw-wahl-vorschlag">Mein Vorschlag</span>' : '') + '</label>';
      });
      return s + '</div>';
    }
    function hoere(feld, liste, fn, mehr) {
      feld.addEventListener('change', function (e) {
        var r = e.target; if (!r.matches('input[type=radio],input[type=checkbox]') || !feld.contains(r)) return;
        var x = liste[+r.value]; if (!x) return;
        if (!mehr) Array.prototype.forEach.call(r.closest('.hw-df-wahlen').querySelectorAll('.hw-wahl'), function (l) { l.classList.toggle('hw-wahl-an', l.contains(r)); });
        else r.closest('.hw-wahl').classList.toggle('hw-wahl-an', r.checked);
        fn(x.wert, r.checked);
      });
    }
    function satz(text, b) { return '<p class="hw-vorschlag">' + (b ? '<b>' + esc(b) + '</b> ' : '') + '<span>' + text + '</span></p>'; }

    /* ---------- Die Fragen. Frage 1 fest, Fragen 2 bis 6 je nach Vorhaben. ---------- */
    var WEGE = {
      austausch: [
        { id: 'schild', frage: 'Was steht auf dem Typenschild?', baue: baueSchild },
        { id: 'anzahl', frage: 'Wie viele Fenster sollen getauscht werden?', baue: baueAnzahl },
        { id: 'deckung', frage: 'Womit ist dein Dach gedeckt?', baue: baueDeckung },
        { id: 'oeffnen', frage: 'Wie soll es aufgehen?', baue: baueOeffnen },
        { id: 'dazu', frage: 'Was darf dazu?', baue: baueDazu }
      ],
      neu: [
        { id: 'raum', frage: 'Wie groß ist der Raum?', baue: baueRaum },
        { id: 'wand', frage: 'Wie hoch ist die gerade Wand unter der Schräge?', baue: baueWand },
        { id: 'vorschlag', frage: 'Mein Vorschlag', baue: baueVorschlag },
        { id: 'oeffnen', frage: 'Wie soll es aufgehen?', baue: baueOeffnen },
        { id: 'dazu', frage: 'Was darf dazu?', baue: baueDazu }
      ]
    };
    var slots = [1, 2, 3, 4, 5].map(function (i) { return { id: 's' + i, art: 'frei', frage: '', optionen: [], baue: function () {} }; });
    function wegSetzen(v) {
      WEGE[v].forEach(function (q, i) {
        var sl = slots[i];
        sl.frage = q.frage; sl.teil = q.id;
        sl.baue = function (feld, wert, setze) { jetzt = q.id; q.baue(feld, setze); };
      });
    }
    wegSetzen('neu');

    function baueSchild(feld, setze) {
      feld.innerHTML = '<div class="hw-df-code"><label class="hw-df-code-name" for="hw-df-code">Code vom Schild</label>' +
        '<input class="hw-zahlenfeld hw-df-code-feld" id="hw-df-code" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="z. B. GGL 306" value="' + esc(z.code) + '">' +
        '<button type="button" class="hw-knopf-still" data-hw-df-beispiel>Beispiel: GGL 306</button></div>' +
        '<p class="hw-df-erkannt" aria-live="polite"></p>' +
        '<details class="hw-alle hw-df-ohne"><summary>Kein Schild gefunden? Größe wählen</summary><div class="hw-df-kacheln" role="group" aria-label="Größe des Rahmens in Zentimetern">' +
        GROESSEN.map(function (g) {
          return '<button type="button" aria-pressed="' + (z.bekannt && z.groesse === g[0] ? 'true' : 'false') + '" data-hw-df-code="' + g[0] + '"><svg viewBox="0 0 40 46" aria-hidden="true"><rect x="' + f1(20 - g[1] / 134 * 15) + '" y="' + f1(44 - g[2] / 160 * 40) + '" width="' + f1(g[1] / 134 * 30) + '" height="' + f1(g[2] / 160 * 40) + '"/></svg>' + g[1] + ' × ' + g[2] + '</button>';
        }).join('') + '</div></details>';
      var inp = feld.querySelector('input'), out = feld.querySelector('.hw-df-erkannt');
      function lies(aus) {
        var t = inp.value.trim(), r = leseSchild(t), x = schildText(r, t), war = z.bekannt;
        z.code = t; z.klapp = x.klapp; z.ersatz = x.ersatz; z.zeit = x.zeit || ''; z.alt = x.alt || null;
        if (x.code) { z.groesse = x.code; z.bekannt = true; }
        else if (aus !== 'kachel') z.bekannt = false;
        out.innerHTML = x.html || (t ? '' : 'Das Schild sitzt oben am Flügel. Die rote Marke im Bild zeigt, wo.');
        if ((z.bekannt || z.alt) && !war) wird('fenster');
        if (!z.bekannt && !z.alt) offen.fenster = true;
        Array.prototype.forEach.call(feld.querySelectorAll('[data-hw-df-code]'), function (b) { b.setAttribute('aria-pressed', z.bekannt && !x.code && b.getAttribute('data-hw-df-code') === z.groesse ? 'true' : 'false'); });
        zeichne(); zahlZeigen(); setze({ code: z.code, groesse: z.bekannt ? z.groesse : '' });
      }
      inp.addEventListener('input', function () { lies('feld'); });
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); var w = el.querySelector('[data-hw-weiter]'); if (w) w.click(); } });
      feld.querySelector('[data-hw-df-beispiel]').addEventListener('click', function () {
        inp.value = 'GGL 306'; lies('feld'); HW.ereignis('Dachfenster: Beispielschild', 'GGL 306', el);
      });
      feld.querySelector('.hw-df-kacheln').addEventListener('click', function (e) {
        var b = e.target.closest('[data-hw-df-code]'); if (!b) return;
        inp.value = ''; z.alt = null; var war = z.bekannt;
        z.groesse = b.getAttribute('data-hw-df-code'); z.bekannt = true; z.code = ''; z.klapp = false; z.ersatz = '';
        if (!war) wird('fenster');
        out.innerHTML = '<b>Gewählt: ' + gr(z.groesse)[1] + ' × ' + gr(z.groesse)[2] + NB + 'cm.</b> Beim Aufmaß misst der Betrieb nach.';
        Array.prototype.forEach.call(feld.querySelectorAll('[data-hw-df-code]'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        zeichne(); zahlZeigen(); setze({ code: '', groesse: z.groesse });
      });
      lies('start');
    }
    function baueAnzahl(feld, setze) {
      var L = [1, 2, 3, 4].map(function (n) { return { wert: n, text: n === 1 ? '1 Fenster' : n + ' Fenster' }; });
      feld.innerHTML = wahlenHTML(feld, L, z.anzahl, null, { zwei: true }) + satz('Alle in derselben Größe. Haben sie verschiedene Größen, schreib es später in die Anfrage.');
      hoere(feld, L, function (w) { z.anzahl = w; wird('anzahl'); zeichne(); zahlZeigen(); setze(w); });
      zeichne(); zahlZeigen(); setze(z.anzahl);
    }
    function baueDeckung(feld, setze) {
      feld.innerHTML = wahlenHTML(feld, DECKUNG, z.deckung, null, { zwei: true, bild: function (x) { return B[x.wert]; } }) +
        satz('Davon hängt ab, mit welchem Blechrahmen das Fenster dicht ans Dach kommt.');
      hoere(feld, DECKUNG, function (w) { z.deckung = w; zeichne(); setze(w); });
      zeichne(); zahlZeigen(); setze(z.deckung);
    }
    function oeffnenListe() { return OEFFNEN.filter(function (x) { return !x.nur || x.nur === z.vorhaben; }); }
    function oeffnenRat() {
      if (z.vorhaben === 'austausch') return { wert: 'wie', text: 'Dann bleibt alles, wie du es kennst. Kommst du schlecht an den Griff, lohnt sich elektrisch.' };
      var l = lage(z.groesse, neigung(), z.knie, z.anzahl), r = bedienRat(l);
      if (r === 'oben') return { wert: r, text: 'Dein Fenster endet oben bei ' + HW.meter(l.ho) + '. Den Griff dort erreichst du bequem im Stehen.' };
      if (r === 'unten') return { wert: r, text: 'Dein Fenster beginnt erst bei ' + HW.meter(l.hu) + '. Dort unten liegt ein Griff gut in der Hand.' };
      return { wert: r, text: 'Dein Fenster sitzt hoch, unten ' + HW.meter(l.hu) + ', oben ' + HW.meter(l.ho) + '. Von Hand kommst du schlecht dran.' };
    }
    function baueOeffnen(feld, setze) {
      var L = oeffnenListe(), rat = oeffnenRat();
      if (!z.oeffnenEigen || !z.oeffnen || (z.oeffnen === 'wie' && z.vorhaben !== 'austausch')) { z.oeffnen = rat.wert; z.oeffnenEigen = false; }
      feld.innerHTML = wahlenHTML(feld, L, z.oeffnen, rat.wert, { zwei: true, bild: function (x) { return B[x.wert]; } }) + satz(esc(rat.text), 'Mein Vorschlag.');
      hoere(feld, L, function (w) { z.oeffnen = w; z.oeffnenEigen = true; zeichne(); zahlZeigen(); setze(w); });
      wird('oeffnen'); zeichne(); zahlZeigen(); setze(z.oeffnen);
    }
    function baueDazu(feld, setze) {
      feld.innerHTML = wahlenHTML(feld, EXTRAS, z.extras, null, { zwei: true, mehr: true, bild: function (x) { return B[x.wert]; } }) +
        satz('Du kannst mehrere wählen oder keins.');
      hoere(feld, EXTRAS, function (w, an) { if (an) z.extras[w] = true; else delete z.extras[w]; wird('dazu'); zeichne(); zahlZeigen(); setze(Object.keys(z.extras).join(',') || 'nichts'); }, true);
      zeichne(); zahlZeigen(); setze(Object.keys(z.extras).join(',') || 'nichts');
    }
    function baueRaum(feld, setze) {
      var d = document.createElement('div'); feld.appendChild(d);
      HW.zollstock(d, { name: 'Raumgröße', min: 6, max: 40, schritt: 1, wert: z.raum, einheit: 'm²', nachkomma: 0, knopf: 1, teilung: 1 }, function (w, info) {
        z.raum = w; if (info.fertig) wird('raum'); zeichne(); zahlZeigen(); setze(w);
      });
      feld.insertAdjacentHTML('beforeend', satz('Ein Kinderzimmer hat oft 12 bis 16 m², ein Wohnraum 20 bis 30 m².'));
      zeichne(); zahlZeigen(); setze(z.raum);
    }
    function baueWand(feld, setze) {
      feld.innerHTML = wahlenHTML(feld, WAENDE, z.knie, null, { bild: function (x) { return bildWand(x.wert); } }) +
        satz('Tiefer als diese Wand kann das Fenster nicht beginnen.');
      hoere(feld, WAENDE, function (w) { z.knie = w; wird('wand'); zeichne(); zahlZeigen(); setze(w); });
      wird('raum'); zeichne(); zahlZeigen(); setze(z.knie);
    }
    function vorschlagSaetze() {
      var l = lage(z.groesse, neigung(), z.knie, z.anzahl), g = gr(z.groesse), w = [], ziel = z.raum / 8;
      var hoehen = 'Oben ' + HW.meter(l.ho) + ', unten ' + HW.meter(l.hu);
      if (l.ho <= 2.1 && l.hu <= 1.05) w.push(hoehen + ': So siehst du im Stehen und im Sitzen hinaus.');
      else if (l.ho <= 2.1) w.push(hoehen + ': Im Stehen siehst du hinaus, im Sitzen vor allem Himmel.');
      else w.push(hoehen + ': Die Wand unter der Schräge ist hoch, deshalb sitzt das Fenster höher.');
      if (l.flaeche >= ziel - 0.001) w.push('Zusammen ' + HW.zahlText(l.flaeche, 1) + ' m² Fenster, passend zu ' + z.raum + ' m² Raum.');
      else w.push('Für ' + z.raum + ' m² Raum wären etwa ' + HW.zahlText(ziel, 1) + ' m² Fenster gut, gewählt sind ' + HW.zahlText(l.flaeche, 1) + ' m².');
      var tipp = [];
      if (l.hu > 1.35) tipp.push('Für Ausblick im Sitzen passt hier eine Gaube besser, also ein kleiner Dachaufbau mit senkrechtem Fenster.');
      if (neigung() < 30 || neigung() > 50) tipp.push('Bei dieser Dachneigung misst der Betrieb die Höhen genau nach.');
      var woher = ['Die Dachneigung kommt aus Schritt 2: ' + HW.zahlText(neigung(), 0) + '°.',
        'Höhe im Raum: Als Faustregel endet ein Dachfenster oben bei etwa 2,00 m und beginnt unten bei etwa 90 cm. So steht es in Einbauhilfen der Hersteller.'];
      if (g[1] >= WECHSEL_AB) woher.push('Ab etwa ' + WECHSEL_AB + ' cm Breite muss meist ein Sparren ausgewechselt werden: Ein Dachbalken wird ausgeschnitten und oben und unten mit Querbalken abgefangen (Faustregel). Das ist im Richtpreis schon drin.');
      return { saetze: w, tipps: tipp, woher: woher };
    }
    function baueVorschlag(feld, setze) {
      function inhalt() {
        var g = gr(z.groesse), v = vorschlagSaetze();
        return '<p class="hw-df-empf"><span class="hw-df-empf-marke">' + (z.eigen ? 'Deine Wahl' : 'Passt zu deinem Dach') + '</span>' +
          (z.anzahl > 1 ? z.anzahl + ' Fenster, je ' : '1 Fenster, ') + g[1] + ' × ' + g[2] + NB + 'cm</p>' +
          satz(esc(v.saetze.join(' '))) +
          (v.tipps.length ? '<p class="hw-df-tipp">' + esc(v.tipps.join(' ')) + '</p>' : '') +
          '<details class="hw-alle hw-df-woher"><summary>Woher kommen die Zahlen?</summary>' + v.woher.map(function (t) { return '<p class="hw-df-tipp">' + esc(t) + '</p>'; }).join('') +
          '<p class="hw-df-tipp">Fensterfläche: Als Richtwert nimmt der Planer ein Achtel der Raumfläche. So nennt es die Bauordnung NRW für Aufenthaltsräume, beim Umbau gibt es dort Ausnahmen (<a href="' + BAUO + '" target="_blank" rel="noopener">§ 46 BauO NRW<span class="hw-nurvorlesen"> (öffnet in neuem Tab)</span></a>). Ob es bei dir genau passt, prüft der Betrieb vor Ort.</p></details>';
      }
      feld.innerHTML = '<div class="hw-df-vorschlag">' + inhalt() + '</div>' +
        '<details class="hw-alle hw-df-eigen"' + (z.eigen ? ' open' : '') + '><summary>Lieber selbst wählen</summary>' +
        '<div class="hw-df-kacheln" role="group" aria-label="Größe des Rahmens in Zentimetern">' + GROESSEN.map(function (g) {
          return '<button type="button" aria-pressed="' + (z.groesse === g[0] ? 'true' : 'false') + '" data-hw-df-code="' + g[0] + '"><svg viewBox="0 0 40 46" aria-hidden="true"><rect x="' + f1(20 - g[1] / 134 * 15) + '" y="' + f1(44 - g[2] / 160 * 40) + '" width="' + f1(g[1] / 134 * 30) + '" height="' + f1(g[2] / 160 * 40) + '"/></svg>' + g[1] + ' × ' + g[2] + '</button>';
        }).join('') + '</div>' +
        '<div class="hw-df-anzahl"><span>Anzahl</span><button type="button" class="hw-zoll-schritt" data-hw-df-n="-1" aria-label="Ein Fenster weniger"><svg viewBox="0 0 18 18"><path d="M3 9h12"/></svg></button>' +
        '<output class="hw-df-n" aria-live="polite">' + z.anzahl + '</output><button type="button" class="hw-zoll-schritt" data-hw-df-n="1" aria-label="Ein Fenster mehr"><svg viewBox="0 0 18 18"><path d="M3 9h12M9 3v12"/></svg></button></div>' +
        '<button type="button" class="hw-knopf-still" data-hw-df-zurueck' + (z.eigen ? '' : ' hidden') + '>Zurück zu meinem Vorschlag</button></details>';
      var box = feld.querySelector('.hw-df-vorschlag');
      function neu() {
        richten(); box.innerHTML = inhalt();
        feld.querySelector('.hw-df-n').textContent = z.anzahl;
        feld.querySelector('[data-hw-df-zurueck]').hidden = !z.eigen;
        Array.prototype.forEach.call(feld.querySelectorAll('[data-hw-df-code]'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-hw-df-code') === z.groesse ? 'true' : 'false'); });
        zeichne(); zahlZeigen(); setze(z.groesse + 'x' + z.anzahl);
      }
      feld.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || !feld.contains(b)) return;
        if (b.hasAttribute('data-hw-df-code')) { z.eigen = true; z.groesse = b.getAttribute('data-hw-df-code'); }
        else if (b.hasAttribute('data-hw-df-n')) { z.eigen = true; z.anzahl = Math.max(1, Math.min(4, z.anzahl + (+b.getAttribute('data-hw-df-n')))); }
        else if (b.hasAttribute('data-hw-df-zurueck')) { z.eigen = false; }
        else return;
        neu();
      });
      wird('fenster'); wird('wand'); neu();
    }

    /* ---------- Zettel ---------- */
    function extrasText() {
      var t = EXTRAS.filter(function (x) { return z.extras[x.wert]; }).map(function (x) { return x.text; });
      return t.length ? t.join(', ') : 'nichts dazu';
    }
    function groesseText() {
      var g = gr(z.groesse);
      if (z.vorhaben === 'austausch' && !z.bekannt) return z.alt ? 'etwa ' + z.alt[0] + ' × ' + z.alt[1] + NB + 'cm, alte Größe' : 'misst der Betrieb vor Ort';
      return g[1] + ' × ' + g[2] + NB + 'cm (' + g[0] + ')';
    }
    function titel() {
      var g = gr(z.groesse), n = z.anzahl;
      if (z.vorhaben === 'austausch') return (n > 1 ? n + ' Dachfenster tauschen' : 'Dachfenster tauschen') + (z.bekannt ? ', ' + g[1] + ' × ' + g[2] + NB + 'cm' : '');
      return (n > 1 ? n + ' neue Dachfenster, je ' : 'Neues Dachfenster, ') + g[1] + ' × ' + g[2] + NB + 'cm';
    }
    function zettel() {
      richten();
      var neu = z.vorhaben === 'neu', l = lage(z.groesse, neigung(), z.knie, z.anzahl), p = preis();
      var zeilen = [['Vorhaben', neu ? 'Neues Fenster einbauen' : 'Altes Fenster austauschen'], ['Größe', groesseText()], ['Anzahl', z.anzahl + ' Fenster']];
      if (neu) {
        zeilen.push(['Im Raum', 'unten ' + HW.meter(l.hu) + ', oben ' + HW.meter(l.ho)]);
        zeilen.push(['Raum', z.raum + ' m², Wand ' + finde(WAENDE, z.knie).klein]);
        zeilen.push(['Dach', HW.zahlText(neigung(), 0) + '° aus Schritt 2']);
      } else {
        if (z.code) zeilen.push(['Typenschild', z.code + (z.zeit ? ', gebaut ' + z.zeit : '')]);
        if (z.ersatz) zeilen.push(['Ersatz', z.ersatz]);
        zeilen.push(['Dach', finde(DECKUNG, z.deckung).kurz]);
      }
      zeilen.push(['Öffnen', finde(OEFFNEN, z.oeffnen || bauart()).text + (z.oeffnen === 'wie' ? ' (' + finde(OEFFNEN, bauart()).text + ')' : '')]);
      zeilen.push(['Zubehör', extrasText()]);
      var dl = '<dl class="hw-zeilen">' + zeilen.map(function (x) { return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl>';
      var pr;
      if (p) {
        pr = '<table class="hw-liste"><thead><tr><th>Posten</th><th class="hw-zahlspalte">Beispiel</th></tr></thead><tbody>' +
          p.zeilen.map(function (x) { return '<tr><td>' + esc(x[0]) + '</td><td class="hw-zahlspalte">' + HW.euro(x[1]) + '</td></tr>'; }).join('') + '</tbody></table>' +
          '<p class="hw-preis"><span class="hw-preis-name">Richtpreis mit Einbau, netto</span><span class="hw-preis-wert">' + HW.euroSpanne(p.von, p.bis) + '</span></p>' +
          '<p class="hw-hinweis">Beispielpreise. Dein Betrieb hinterlegt die eigenen. Den festen Preis nennt er nach dem Aufmaß.</p>';
      } else {
        pr = '<p class="hw-preis"><span class="hw-preis-name">Richtpreis</span><span class="hw-preis-wert hw-df-ohnepreis">nach dem Aufmaß</span></p>' +
          '<p class="hw-hinweis">Ohne Größe rechnet die Website keinen Preis. Mit Typenschild oder gewählter Größe steht er hier sofort.</p>';
      }
      var zm = zettelMessen(), zeich = neu ? schnitt(zm.w, zm.h, { klein: true }) : ansicht(zm.w, zm.h, { klein: true });
      var vorn = '<div><p class="hw-zettel-marke">Dein Ergebnis</p><h3>' + esc(titel()) + '</h3></div>' +
        '<div class="hw-zettel-zeichnung hw-df-zeichnung">' + zeich + '</div>' + dl + pr;
      var clip = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 4.5 5 10a1.8 1.8 0 0 0 2.5 2.5l6-6a3.2 3.2 0 0 0-4.5-4.5l-6 6a4.6 4.6 0 0 0 6.5 6.5L14 10"/></svg>';
      var hinten = '<dl class="hw-zeilen"><div><dt>Von</dt><dd>Nina Beispiel, 48429 Rheine</dd></div>' +
        '<div><dt>Wunsch</dt><dd>' + esc(titel()) + '</dd></div>' +
        (neu ? '<div><dt>Im Raum</dt><dd>unten ' + HW.meter(l.hu) + ', oben ' + HW.meter(l.ho) + '</dd></div>' : (z.code ? '<div><dt>Typenschild</dt><dd>' + esc(z.code) + '</dd></div>' : '')) +
        '<div><dt>Zubehör</dt><dd>' + esc(extrasText()) + '</dd></div>' +
        '<div><dt>Richtpreis</dt><dd>' + (p ? HW.euroSpanne(p.von, p.bis) : 'nach dem Aufmaß') + '</dd></div>' +
        '<div><dt>Rückruf</dt><dd>werktags ab 17 Uhr</dd></div></dl>' +
        '<ul class="hw-anhaenge"><li>' + clip + (neu ? 'dachfenster-schnitt.pdf' : 'dachfenster-ansicht.pdf') + '</li><li>' + clip + (neu ? 'foto-dachzimmer.jpg' : 'foto-typenschild.jpg') + '</li></ul>';
      return { vorn: vorn, hinten: hinten };
    }

    /* ---------- Führung ---------- */
    var VORHABEN = [{ wert: 'austausch', text: 'Altes Fenster austauschen', bild: B.austausch }, { wert: 'neu', text: 'Neues Fenster einbauen', bild: B.neu },
      { wert: 'gaube', text: 'Dachgaube bauen', bild: '<svg viewBox="0 0 48 36"><path d="M3 31 24 8l21 23"/><path d="M14 22v-7l15 3v4"/><path d="M17 17h7v4h-7z"/></svg>' }];
    var fuehrung = HW.fuehrung(el, {
      fragen: [{ id: 'vorhaben', art: 'wahl', frage: 'Was hast du vor?', optionen: VORHABEN, start: 'neu' }].concat(slots),
      /* „Dachgaube bauen“ führt nicht zu Frage 2, sondern öffnet den Gauben-Planer (siehe unten) */
      beiStart: function (a) {
        var v = a.vorhaben || 'neu';
        z = neuerZustand({ vorhaben: v, raum: 16, knie: 0.3, deckung: 'pfannen', oeffnen: null, anzahl: 1 });
        wegSetzen(v);
        offen = { raum: true, wand: true, fenster: true, deckung: v === 'austausch', oeffnen: true, dazu: true, anzahl: true };
        jetzt = 'vorhaben'; zeichne(); zahlZeigen();
      },
      beiFrage: function (id, a) {
        if (id === 'vorhaben') { jetzt = 'vorhaben'; zeichne(); zahlZeigen(); gaubeKnopf(a.vorhaben === 'gaube'); }
      },
      beiAntwort: function (id, wert, a, info) {
        if (id === 'vorhaben') gaubeKnopf(wert === 'gaube');
        if (id === 'vorhaben' && wert === 'gaube') return;
        if (id === 'vorhaben' && wert && wert !== z.vorhaben) {
          z = neuerZustand({ vorhaben: wert, raum: z.raum, knie: z.knie, deckung: z.deckung, oeffnen: null, anzahl: 1 });
          wegSetzen(wert);
          offen = { raum: true, wand: true, fenster: true, deckung: wert === 'austausch', oeffnen: true, dazu: true, anzahl: true };
          zeichne(); zahlZeigen();
        }
        if (info.fest && id !== 'vorhaben') {
          var sl = slots.filter(function (s) { return s.id === id; })[0];
          if (sl && sl.teil === 'deckung') wird('deckung');
          if (sl && sl.teil === 'dazu') wird('dazu');
        }
        if (info.fest && id === 'vorhaben') HW.ereignis('Dachfenster: Vorhaben', z.vorhaben, el);
      },
      zettel: function () {
        jetzt = 'zettel'; Object.keys(offen).forEach(function (t) { wird(t); });
        zeichne(); zahlZeigen();
        HW.ereignis('Dachfenster: Ergebnis', z.vorhaben + ' ' + z.groesse + ' x' + z.anzahl, el);
        return zettel();
      }
    });

    /* „Neu planen“ und Neigung aus Schritt 2: Bühne nachziehen */
    haus.beiAenderung(function () {
      zeichne(); zahlZeigen();
      var feld = el.querySelector('.hw-frage-feld'); if (!feld || !fuehrung) return;
      if (jetzt === 'vorschlag' || jetzt === 'wand' || jetzt === 'oeffnen') fuehrung.frage(slots.map(function (s) { return s.teil; }).indexOf(jetzt) + 1);
    });

    /* ---------- Dachgaube: dritte Option öffnet den Gauben-Planer an derselben Stelle ---------- */
    var dfWerk = el.querySelector('[data-hw-df-werk]'), gaubeEl = el.querySelector('[data-hw-gaube]'), gaube = null, dfPult = dfWerk.querySelector('.hw-pult');
    function gaubeKnopf(an) {
      var w = dfPult.querySelector('[data-hw-weiter]'); if (!w) return;
      w.textContent = an ? 'Gauben-Planer öffnen' : 'Weiter';
    }
    function spiegeln() {   // Zustand des Gauben-Planers an die Station geben (basis.css steuert damit Bühne und festen Knopf am Handy)
      if (gaubeEl.hidden) return;
      ['data-hw-schritt', 'data-hw-frage'].forEach(function (a) { var v = gaubeEl.getAttribute(a); if (v == null) el.removeAttribute(a); else el.setAttribute(a, v); });
    }
    if (window.MutationObserver) new MutationObserver(spiegeln).observe(gaubeEl, { attributes: true, attributeFilter: ['data-hw-schritt', 'data-hw-frage'] });
    function oeffneGaube() {
      dfWerk.hidden = true; gaubeEl.hidden = false; el.setAttribute('data-hw-df-modus', 'gaube');
      if (!gaube && HW.dzGaube) gaube = HW.dzGaube(gaubeEl, { station: el });
      if (!gaube) return;
      if (gaubeEl.getAttribute('data-hw-schritt') === 'schau') gaube.start();
      spiegeln();
      var h = gaubeEl.querySelector('.hw-st-dz_dachfenster-gaube-kopf');
      h.scrollIntoView({ block: 'start', behavior: HW.ruhig() ? 'auto' : 'smooth' });
      var t = gaubeEl.querySelector('.hw-st-dz_dachfenster-gaube-titel');
      try { t.focus({ preventScroll: true }); } catch (e) {}
      HW.ereignis('Dachfenster: Gaube geöffnet', '', el);
    }
    function schliesseGaube() {
      gaubeEl.hidden = true; dfWerk.hidden = false; el.removeAttribute('data-hw-df-modus');
      fuehrung.frage(0);
      dfWerk.scrollIntoView({ block: 'start', behavior: HW.ruhig() ? 'auto' : 'smooth' });
    }
    dfPult.addEventListener('click', function (e) {
      var k = e.target.closest('[data-hw-weiter]'); if (!k) return;
      if (el.getAttribute('data-hw-frage') === 'vorhaben' && fuehrung.antworten().vorhaben === 'gaube') { e.stopImmediatePropagation(); e.preventDefault(); oeffneGaube(); }
    }, true);
    gaubeEl.querySelector('[data-hw-gaube-zu]').addEventListener('click', schliesseGaube);

    /* Schaustand: fertiges Beispiel in Material */
    jetzt = 'schau'; z = neuerZustand(SCHAU); offen = {}; zeichne(); zahlZeigen();
  });
})();
