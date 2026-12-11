/* handwerk-fenster.js: Station Fenster (Fenster-Konfigurator), Stations-Bauer von Dädalus, 08.12.2026; Neubau Schauraum Helfer B, 09.12.2026.
   Neu 09.12. (Leon): Klick aufs Fenster im 3D: zu -> gekippt -> ganz auf -> zu. Planer neu gedacht, eine Frage nach der anderen:
   Maße (oder „weiß ich nicht genau“), Aufteilung, Öffnen, Rahmen und Farbe innen/außen, Verglasung, Sicherheit, Rollladen, Einbau,
   Anzahl, Aufmaß-Termin (echte kleine Terminwahl). Daneben das helle Anfrage-Blatt, das sich mit jeder Antwort füllt, mit Beispielpreis.
   Ablauf (P2, 10.12.): sofort startklar, alle Fragen untereinander in Gruppen, meine Empfehlung vorausgewählt; Modell, große Zahl und Blatt folgen jeder Änderung.
   „Kippen“, „Öffnen“, „Schließen“ in der Bühne: Griff dreht, Flügel bewegt sich um seine echten Bänder (HW3D bewege).
   Zettel: Ansicht von innen als Zeichnung mit Maßketten und Öffnungssymbolen (Spitze des Dreiecks zeigt zum Griff), Auswahl, ohne Preis.
   Umgebung: Wandausschnitt von innen (36,5 cm, Laibung, Fensterbank innen und außen), Stück Dielenboden mit Sockelleiste,
   daneben eine flache Maßstabsfigur von 1,75 m (wie die Figur im Dachfenster-Schnitt der Unterseite).
   Fachgrundlage: karte/ideen-gewerke.md Teil A. Rahmenbreiten, Flügelgrenzen, Kippwinkel, Brüstung sind ANNAHMEN (dort A5).
   Modell: mm, Z oben, X Breite, Y Tiefe; der Raum liegt bei kleinem Y (Ansicht von innen = von -Y).
   Braucht: data-hw-braucht="3d". Für das Standbild-Werkzeug: HW.fensterModell(z) und HW.fensterStellung(b, m, ziel). */
(function () {
  'use strict';

  /* ---------------------------------------------------------------- Annahmen (Werte für Modell und Zeichnung)
     Sichtbare Breiten in mm, Ansicht von innen, „je nach System“ (Mittel aus den Belegen in ideen-gewerke.md A5). */
  var PROFIL = {
    kunststoff: { name: 'Kunststoff', farbText: 'innen und außen weiß', rahmen: 70, fluegel: 48, pfosten: 84, stulp: 130, tiefe: 82, stoff: 'rahmen', farbe: null },
    kunststoffanthrazit: { name: 'Kunststoff', farbText: 'innen weiß, außen anthrazit', rahmen: 70, fluegel: 48, pfosten: 84, stulp: 130, tiefe: 82, stoff: 'rahmen', farbe: null, alu: '#3b4045', aluStoff: 'rahmen' },
    holz: { name: 'Holz', farbText: 'Kiefer lasiert, innen und außen', rahmen: 62, fluegel: 50, pfosten: 90, stulp: 130, tiefe: 78, stoff: 'holz', farbe: '#c99560' },
    holzalu: { name: 'Holz mit Aluminium', farbText: 'innen Kiefer, außen Aluminium anthrazit', rahmen: 60, fluegel: 46, pfosten: 90, stulp: 130, tiefe: 80, stoff: 'holz', farbe: '#c99560', alu: '#3e4449' }
  };
  var KIPP = 7;               // Grad, um die Unterkante (Annahme: übliche Beschläge kippen etwa 10 bis 15 cm weit)
  var DREH = 85;              // Grad, Öffnungswinkel beim Drehen
  var STURZ = 2300;           // Oberkante der Öffnung über dem Boden (Faustregel); die Brüstung ergibt sich daraus
  var SCHAU = { b: 1.2, h: 1.4, teilung: 'zwei', art: 'dk', material: 'kunststoff' };
  var START = 'zu';           // P3, 10.12. abends: das Fenster steht zu und kippt einmal von selbst, sobald es ins Bild kommt (zeigt ohne Text, dass es echt aufgeht)
  var BLICK = { richtung: [0.5, 1, 0.3] };      // H6, 11.12.: von außen auf die Fassade
  var NAH = 0.95;
  var OBEN_SCHMAL = 330;      // mm Luft über der Wand auf schmalen Bühnen (Handy); dort rückt das Bild auch etwas weiter nach rechts             // Kamera näher als Standard (1,08): das Fenster ist das Hauptmotiv
  /* Umgebung: Wandausschnitt von innen. Farben bewusst warm und hell, Schnittflächen etwas dunkler (wie im Architektenmodell). */
  var WAND = { innen: -215, aussen: 150, putz: 15, ueber: 130, links: 2600, rechts: 1900, boden: 470, platz: 820, estrich: 70, diele: 16 };
  var FARBE = { putz: '#ddd8d0', schnitt: '#c9bfb0', bank: '#d6d1c8', diele: '#c7b090', estrich: '#c4c1bb', leiste: '#f3f2ee', figur: '#50545a', blech: '#b7bdc1', sockel: '#7a766f' };
  var FIGUR = { hoehe: 1750, dicke: 16, abstand: 470, vorWand: 340 };   // Figur rechts neben der Öffnung, 34 cm vor der Wand
  var TEILE = { groesse: ['Rahmen'], teilung: ['Teilung'], art: ['Flügel'], material: ['Glas'], rollladen: ['Rollladen'] };

  function begrenze(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function q(von, bis, extra) { extra = extra || {}; if (extra.waehlbar == null) extra.waehlbar = false; return HW3D.quader(von, bis, extra); }

  /* Rahmen aus vier Profilen mit Gehrung (wie HW3D.rahmen, aber mit eigenem Querschnitt). punkte: [x nach innen, y Tiefe ab o.y] */
  function rahmenAus(o) {
    var x = o.x, y = o.y, z = o.z, b = o.breite, h = o.hoehe, id = o.id;
    function stab(n, urs, xa, za, lang) {
      var s = { id: id + '-' + n, name: o.name, form: 'profil', punkte: o.punkte, laenge: lang, gehrung: [45, 45], stoff: o.stoff, gruppe: o.gruppe, waehlbar: !!o.waehlbar,
        m: [xa[0], xa[1], xa[2], 0, 0, 1, 0, 0, za[0], za[1], za[2], 0, urs[0], urs[1], urs[2], 1] };
      if (o.farbe) s.farbe = o.farbe;
      if (o.an != null) s.gelenk = { an: o.an };
      return s;
    }
    return [stab('unten', [x + b, y, z], [0, 0, 1], [-1, 0, 0], b), stab('oben', [x, y, z + h], [0, 0, -1], [1, 0, 0], b),
      stab('links', [x, y, z], [1, 0, 0], [0, 0, 1], h), stab('rechts', [x + b, y, z + h], [-1, 0, 0], [0, 0, -1], h)];
  }

  /* ---------------------------------------------------------------- Aufteilung (gemeinsam für 3D und Zeichnung)
     Felder: { x0, x1, z0, z1, art: 'DK'|'D'|'K'|'F', band: 'L'|'R'|'U', rolle: 'haupt'|'stulp'|'oberlicht' } in mm, Modell-Koordinaten. */
  function aufteilen(z) {
    var P = PROFIL[z.material] || PROFIL.kunststoff, B = Math.round(z.b * 1000), H = Math.round(z.h * 1000), r = P.rahmen;
    var br = Math.max(0, STURZ - H), x0 = -B / 2, z0 = br;
    var ix0 = x0 + r, ix1 = x0 + B - r, iz0 = z0 + r, iz1 = z0 + H - r, lz1 = iz1;
    var a = { B: B, H: H, x0: x0, z0: z0, br: br, P: P, felder: [], staebe: [], stulp: null, oberlicht: 0 };
    var fest = z.art === 'fest', kipp = z.art === 'k';
    if (z.teilung === 'oberlicht') {
      var k = P.pfosten, ol = begrenze(Math.round(H * 0.36 / 10) * 10, 400, 650), oh = ol - k / 2 - r, kz0 = iz1 - oh - k;
      a.staebe.push({ x0: ix0, x1: ix1, z0: kz0, z1: kz0 + k, art: 'kaempfer' });
      a.felder.push({ x0: ix0, x1: ix1, z0: kz0 + k, z1: iz1, art: fest ? 'F' : 'K', band: 'U', rolle: 'oberlicht' });
      lz1 = kz0; a.oberlicht = ol;
    }
    if (z.teilung === 'eins') {
      a.felder.push({ x0: ix0, x1: ix1, z0: iz0, z1: lz1, art: fest ? 'F' : (kipp ? 'K' : 'DK'), band: kipp ? 'U' : 'L', rolle: 'haupt' });
    } else if (!fest && !kipp) {
      a.stulp = { x: 0 };
      a.felder.push({ x0: ix0, x1: 0, z0: iz0, z1: lz1, art: 'D', band: 'L', rolle: 'stulp' });
      a.felder.push({ x0: 0, x1: ix1, z0: iz0, z1: lz1, art: 'DK', band: 'R', rolle: 'haupt' });
    } else {
      var p = P.pfosten;
      a.staebe.push({ x0: -p / 2, x1: p / 2, z0: iz0, z1: lz1, art: 'pfosten' });
      a.felder.push({ x0: ix0, x1: -p / 2, z0: iz0, z1: lz1, art: fest ? 'F' : 'K', band: 'U', rolle: 'haupt' });
      a.felder.push({ x0: p / 2, x1: ix1, z0: iz0, z1: lz1, art: fest ? 'F' : 'K', band: 'U', rolle: 'haupt' });
    }
    return a;
  }

  /* Breite des breitesten Flügels, der in den Raum aufgeht (m); 0 = nur feste Felder. Reichweite in den Raum (m) */
  function fluegelBreite(a) {
    var m = 0, k = 0;
    a.felder.forEach(function (f) {
      if (f.art === 'F') return;
      if (f.rolle === 'oberlicht') k = Math.max(k, (f.x1 - f.x0) / 1000);
      else m = Math.max(m, (f.x1 - f.x0) / 1000);
    });
    return m || k;
  }
  function reichweite(a) {
    var m = 0;
    a.felder.forEach(function (f) {
      if (f.art === 'D' || f.art === 'DK') m = Math.max(m, (f.x1 - f.x0) / 1000);
      else if (f.art === 'K') m = Math.max(m, (f.z1 - f.z0) / 1000 * Math.sin(KIPP * Math.PI / 180));
    });
    return m;
  }

  /* ---------------------------------------------------------------- Maßstabsfigur 1,75 m
     Wie Architekten sie nutzen: ein klarer, flacher Umriss eines stehenden Menschen (Kopf, Schultern, Arme am Körper, zwei Beine),
     16 mm dick, ruhiges Dunkelgrau, ohne Kanten und Gesicht. Gleiche Form wie die Figur im Dachfenster-Schnitt der Unterseite. */
  function figurUmriss() {
    var H = FIGUR.hoehe, r = 101, cz = H - r, hals = 40, jz = cz - Math.sqrt(r * r - hals * hals), a0 = Math.atan2(jz - cz, hals), n = 30, i;
    var rechts = [[10, 760], [24, 0], [116, 0], [120, 60], [136, 830], [142, 840], [194, 840], [208, 845], [216, 858], [218, 880], [212, 1300],
      [210, 1385], [204, 1414], [192, 1440], [172, 1460], [140, 1476], [95, 1487], [hals, 1492]];
    var p = [[0, 790]].concat(rechts);
    for (i = 0; i <= n; i++) { var w = a0 + (Math.PI - 2 * a0) * i / n; p.push([Math.cos(w) * r, cz + Math.sin(w) * r]); }   // Kopf über oben
    for (i = rechts.length - 1; i >= 0; i--) p.push([-rechts[i][0], rechts[i][1]]);                                          // linke Hälfte
    return p.map(function (q) { return [Math.round(q[0] * 10) / 10, Math.round(q[1] * 10) / 10]; });
  }
  var UMRISS = null;
  function figur(x, y) {
    UMRISS = UMRISS || figurUmriss();
    var d = FIGUR.dicke;
    return { id: 'figur', name: 'Figur 1,75 m', form: 'platte', punkte: UMRISS, dicke: d, stoff: 'bestand', farbe: FARBE.figur, kanten: false,
      gruppe: 'Umgebung', waehlbar: false, m: [1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, x, y + d / 2, 0, 1] };
  }

  /* ---------------------------------------------------------------- Stück Hausfassade (H6, 11.12., Leon R16 „9“: „Man soll sich das gut vorstellen können“)
     Blick von außen auf ein Stück echter Fassade: Putz bis zur Traufe, dunkler Sockel, Fensterbank außen, Traufkasten, Rinne und Ziegel,
     davor Kiesstreifen und Pflaster (baut das Umfeld der Bühne, siehe umgebung unten). Innen Laibung, Fensterbank, Dielen (durchs Glas zu sehen).
     Die Fassade läuft über den Bildausschnitt hinaus (ohneRahmen): das Fenster bleibt groß im Bild, die Wand wirkt nicht wie eine Scheibe. */
  function umgebung(a, T, schmal) {
    var P = a.P, B = a.B, H = a.H, x0 = a.x0, z0 = a.z0, W = WAND, yi = W.innen, ya = W.aussen, pz = W.putz, k = [];
    var oben = schmal ? OBEN_SCHMAL : 0, platz = W.platz + (schmal ? 300 : 0);
    var wl = x0 - W.links, wr = x0 + B + W.rechts, Hw = Math.max(STURZ, z0 + H) + W.ueber, D = W.diele, E = W.estrich, yv = yi - W.boden;
    var HT = Math.max(Hw + 250, 2750);   // Traufe über dem Boden
    function kq(id, von, bis, extra) { var o = { id: id, gruppe: 'Umgebung', waehlbar: false, ohneRahmen: true }; for (var key in extra) o[key] = extra[key]; return HW3D.quader(von, bis, o); }
    // Fassade: eine Platte mit Öffnung bis unter die Traufe; die Laibung (Innenseite der Öffnung) ist verputzt
    var umriss = z0 > 0 ? [[wl, -40], [wr, -40], [wr, HT], [wl, HT]] : [[wl, -40], [x0, -40], [x0, H], [x0 + B, H], [x0 + B, -40], [wr, -40], [wr, HT], [wl, HT]];
    k.push({ id: 'wand', name: 'Wand', form: 'platte', punkte: umriss, loecher: z0 > 0 ? [[[x0, z0], [x0, z0 + H], [x0 + B, z0 + H], [x0 + B, z0]]] : [],
      dicke: ya - yi, stoff: 'putz', farbe: FARBE.putz, gruppe: 'Umgebung', waehlbar: false, ohneRahmen: true, m: [1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, ya, 0, 1] });
    // Schnittflächen an den Seiten (Mauerwerk etwas dunkler); oben deckt der Traufkasten
    k.push(kq('schnitt-links', [wl - 2, yi + pz, -40], [wl, ya - pz, HT], { stoff: 'putz', farbe: FARBE.schnitt, kanten: false }));
    k.push(kq('schnitt-rechts', [wr, yi + pz, -40], [wr + 2, ya - pz, HT], { stoff: 'putz', farbe: FARBE.schnitt, kanten: false }));
    // Sockel außen (dunkler Putz, steht 2 cm vor), Traufkasten, Rinne und die erste Ziegelfläche
    if (z0 > 0) k.push(kq('sockel', [wl, ya, -40], [wr, ya + 20, Math.min(330, z0 - 120)], { name: 'Sockel', stoff: 'putz', farbe: FARBE.sockel, kanten: false }));
    k.push(kq('traufkasten', [wl, yi, HT], [wr, ya + 450, HT + 190], { name: 'Traufkasten', stoff: 'putz', farbe: FARBE.leiste }));
    k.push(kq('rinne', [wl, ya + 450, HT + 50], [wr, ya + 560, HT + 165], { name: 'Dachrinne', stoff: 'zink', farbe: FARBE.blech }));
    k.push({ id: 'dach', name: 'Dach', form: 'dach', mass: [wr - wl, 1500], muster: 'ziegel', dicke: 40, stoff: 'dachstein', farbe: '#56575a', gruppe: 'Umgebung', waehlbar: false, ohneRahmen: true,
      pos: [wr, ya + 450, HT + 190], dreh: [38, 0, 180] });
    if (z0 > 0) {
      // Fensterbank innen (Naturstein, steht 3,5 cm vor), außen ein Aluminiumblech
      k.push(kq('bank-innen', [x0 - 40, yi - 35, z0 - 26], [x0 + B + 40, 0, z0 + 4], { name: 'Fensterbank innen', stoff: 'stein', farbe: FARBE.bank }));
      k.push(kq('bank-aussen', [x0 - 25, T + (P.alu ? 12 : 0), z0 - 22], [x0 + B + 25, ya + 45, z0 + 2], { name: 'Fensterbank außen', stoff: 'aluminium', farbe: FARBE.blech }));
    }
    // Innen: Estrich und Dielen bis zur Wand, Sockelleiste (durchs Glas zu sehen)
    k.push(kq('estrich', [wl, yv, -D - E], [wr, yi, -D], { name: 'Estrich', stoff: 'beton', farbe: FARBE.estrich }));
    var db = 186, n = Math.ceil((wr - wl) / db);
    for (var i = 0; i < n; i++) k.push(kq('diele' + i, [wl + i * db, yv, -D], [Math.min(wr, wl + (i + 1) * db), yi, 0], { name: 'Diele', stoff: 'holz', farbe: FARBE.diele }));
    var leiste = { name: 'Sockelleiste', stoff: 'rahmen', farbe: FARBE.leiste };
    if (z0 > 0) k.push(kq('leiste', [wl, yi - 14, 0], [wr, yi, 62], leiste));
    else { k.push(kq('leiste', [wl, yi - 14, 0], [x0, yi, 62], leiste)); k.push(kq('leiste-r', [x0 + B, yi - 14, 0], [wr, yi, 62], leiste)); }   // bodentief: Leiste endet an der Öffnung
    // Figur draußen vor der Fassade, im Bild rechts neben dem Fenster
    k.push(figur(x0 - FIGUR.abstand, ya + FIGUR.vorWand));
    // Unsichtbare Platzhalter für den Bildausschnitt (zählen mit): im Bild links Luft für die große Zahl, oben die Traufe
    k.push(kq('platz', [x0 + B + platz + 480, ya + 600, 0], [x0 + B + platz + 490, ya + 610, 10], { sichtbar: false, schatten: false, kanten: false, ohneRahmen: false }));
    k.push(kq('platz-oben', [x0, ya, HT + 200 + oben - 10], [x0 + 10, ya + 10, HT + 200 + oben], { sichtbar: false, schatten: false, kanten: false, ohneRahmen: false }));
    return { kontext: k, boden: 0 };
  }

  /* ---------------------------------------------------------------- Das Modell */
  function fensterModell(z, schmal) {
    var a = aufteilen(z), P = a.P, T = P.tiefe, B = a.B, H = a.H, x0 = a.x0, z0 = a.z0, teile = [], kontext = [], fluegel = [];
    var ys0 = -14, ys1 = T - 22, D = ys1 - ys0, f = P.fluegel, gd = 36, gy = (ys0 + ys1) / 2 - gd / 2;
    var mat = { stoff: P.stoff, farbe: P.farbe || undefined };
    function m(extra) { var o = {}; for (var k in mat) if (mat[k] != null) o[k] = mat[k]; for (k in extra) o[k] = extra[k]; return o; }

    // Blendrahmen (mit kleiner Fase zur Glasseite), bei Holz-Alu außen die Aluminium-Schale
    teile = teile.concat(rahmenAus(m({ id: 'blend', name: 'Blendrahmen', gruppe: 'Rahmen', x: x0, y: 0, z: z0, breite: B, hoehe: H,
      punkte: [[0, 0], [P.rahmen - 5, 0], [P.rahmen, 5], [P.rahmen, T], [0, T]] })));
    if (P.alu) teile = teile.concat(rahmenAus({ id: 'blend-alu', name: 'Aluminium-Schale', gruppe: 'Rahmen', stoff: P.aluStoff || 'aluminium', farbe: P.alu, x: x0, y: T, z: z0, breite: B, hoehe: H,
      punkte: [[-4, 0], [P.rahmen + 6, 0], [P.rahmen + 6, 12], [-4, 12]] }));
    // Pfosten und Kämpfer
    a.staebe.forEach(function (s, i) {
      var name = s.art === 'pfosten' ? 'Mittelpfosten' : 'Kämpfer';
      teile.push(q([s.x0, 0, s.z0], [s.x1, T, s.z1], m({ id: 'stab' + i, name: name, gruppe: 'Teilung' })));
      if (P.alu) teile.push(q([s.x0 - 4, T, s.z0], [s.x1 + 4, T + 12, s.z1], { id: 'stab' + i + '-alu', name: name, gruppe: 'Teilung', stoff: 'aluminium', farbe: P.alu }));
    });
    // Felder: Flügel mit Glas, Griff, Bändern oder festes Glas mit Glasleiste
    a.felder.forEach(function (fe, i) {
      var id = 'fl' + i, w = fe.x1 - fe.x0, h = fe.z1 - fe.z0;
      if (fe.art === 'F') {
        teile.push(q([fe.x0 - 10, T / 2 - gd / 2, fe.z0 - 10], [fe.x1 + 10, T / 2 + gd / 2, fe.z1 + 10], { id: id + '-glas', name: 'Glas', gruppe: 'Glas', stoff: 'glas' }));
        teile = teile.concat(rahmenAus(m({ id: id + '-leiste', name: 'Glasleiste', gruppe: 'Rahmen', x: fe.x0, y: T / 2 - gd / 2 - 16, z: fe.z0, breite: w, hoehe: h,
          punkte: [[0, 0], [18, 4], [18, 16], [0, 16]] })));
        return;
      }
      var dreh = fe.band === 'L' ? { punkt: [fe.x0, ys0, fe.z0], winkel: -DREH } : { punkt: [fe.x1, ys0, fe.z0], winkel: DREH };
      var kipp = { punkt: [fe.x0, ys0, fe.z0], winkel: KIPP };
      // Glas trägt das Gelenk, Flügelrahmen, Griff und Stulpleiste hängen daran
      teile.push(q([fe.x0 + f - 12, gy, fe.z0 + f - 12], [fe.x1 - f + 12, gy + gd, fe.z1 - f + 12], { id: id, name: 'Glas', gruppe: 'Glas', stoff: 'glas', waehlbar: true,
        gelenk: { punkt: dreh.punkt, achse: [0, 0, 1] } }));
      teile = teile.concat(rahmenAus(m({ id: id + '-rahmen', name: 'Flügelrahmen', gruppe: 'Flügel', x: fe.x0, y: ys0, z: fe.z0, breite: w, hoehe: h, an: id, waehlbar: true,
        punkte: [[0, 0], [f - 12, 0], [f - 12, 8], [f, 8], [f, D], [0, D]] })));
      if (P.alu) teile = teile.concat(rahmenAus({ id: id + '-alu', name: 'Aluminium-Schale', gruppe: 'Flügel', stoff: P.aluStoff || 'aluminium', farbe: P.alu, x: fe.x0, y: ys1, z: fe.z0, breite: w, hoehe: h, an: id,
        punkte: [[2, 0], [f, 0], [f, 10], [2, 10]] }));
      var info = { id: id, art: fe.art, band: fe.band, rolle: fe.rolle, dreh: dreh, kipp: kipp, griff: null, griffAuf: 0, griffKipp: 0 };
      // Stulpleiste auf dem passiven Flügel (deckt die Fuge in der Mitte)
      if (fe.rolle === 'stulp') teile.push(q([fe.x1 - (P.stulp - 2 * f), ys0 - 10, fe.z0 + 4], [fe.x1, ys0, fe.z1 - 4], m({ id: id + '-stulp', name: 'Stulpleiste', gruppe: 'Teilung', gelenk: { an: id } })));
      // Griff: Rosette und Hebel. Zu = Hebel nach unten, Drehen = waagerecht zum Band, Kippen = nach oben
      if (fe.rolle !== 'stulp' && fe.rolle !== 'oberlicht') {
        var gx, gz;
        if (fe.art === 'K') { gx = (fe.x0 + fe.x1) / 2; gz = fe.z1 - f / 2 - 60; info.griffKipp = 90; }
        else { gx = fe.band === 'L' ? fe.x1 - f / 2 : fe.x0 + f / 2; gz = fe.z0 + Math.min(h / 2, 1050); info.griffAuf = fe.band === 'L' ? 90 : -90; info.griffKipp = fe.band === 'L' ? 180 : -180; }
        teile.push(q([gx - 15, ys0 - 12, gz - 38], [gx + 15, ys0, gz + 38], { id: id + '-rosette', name: 'Griff', gruppe: 'Flügel', stoff: 'aluminium', farbe: '#c9ced2', gelenk: { an: id } }));
        teile.push(q([gx - 11, ys0 - 32, gz - 128], [gx + 11, ys0 - 12, gz + 11], { id: id + '-griff', name: 'Griff', gruppe: 'Flügel', stoff: 'aluminium', farbe: '#c9ced2',
          gelenk: { punkt: [gx, ys0, gz], achse: [0, 1, 0], an: id } }));
        info.griff = id + '-griff';
      }
      // Bänder (Scharniere) am Blendrahmen: Dreh-Flügel an der Bandseite oben und unten, Kipp-Flügel unten
      var bs = { stoff: 'aluminium', farbe: '#c9ced2', gruppe: 'Flügel', name: 'Band' };
      if (fe.art === 'K') {
        [fe.x0 + 40, fe.x1 - 110].forEach(function (bx, j) { teile.push(q([bx, ys0 - 8, fe.z0 - 16], [bx + 70, ys0 + 6, fe.z0 + 2], mische({ id: id + '-band' + j }, bs))); });
      } else {
        var kx = fe.band === 'L' ? fe.x0 - 14 : fe.x1;
        [fe.z0 + 36, fe.z1 - 106].forEach(function (bz, j) { teile.push(q([kx, ys0 - 10, bz], [kx + 14, ys0 + 4, bz + 70], mische({ id: id + '-band' + j }, bs))); });
      }
      fluegel.push(info);
    });

    // Rollladen (außen): Kasten über der Öffnung, Panzer aus Lamellen zu einem Drittel herunter, Führungsschienen seitlich
    if (z.rollladen && z.rollladen !== 'keiner') {
      var ra = { stoff: 'aluminium', farbe: '#8d9399', gruppe: 'Rollladen', waehlbar: false, name: 'Rollladen' }, ry = WAND.aussen + 6, lam = 39, unten = z0 + H - Math.round(H * 0.34);
      teile.push(q([x0 - 40, WAND.aussen, z0 + H], [x0 + B + 40, WAND.aussen + 170, z0 + H + 200], mische({ id: 'rl-kasten', name: 'Rollladenkasten', farbe: '#6f757b' }, ra)));
      for (var lz = z0 + H, li = 0; lz - lam > unten; lz -= lam, li++) teile.push(q([x0 + 12, ry, lz - lam + 3], [x0 + B - 12, ry + 14, lz], mische({ id: 'rl-' + li }, ra)));
      teile.push(q([x0 - 8, ry - 4, z0], [x0 + 22, ry + 30, z0 + H], mische({ id: 'rl-schiene-l', name: 'Führungsschiene' }, ra)));
      teile.push(q([x0 + B - 22, ry - 4, z0], [x0 + B + 8, ry + 30, z0 + H], mische({ id: 'rl-schiene-r', name: 'Führungsschiene' }, ra)));
    }
    // Wandausschnitt von innen, Fensterbänke, Boden mit Sockelleiste, daneben die Figur
    var u = umgebung(a, T, !!schmal);
    kontext = kontext.concat(u.kontext);

    return { name: 'Fenster ' + HW_meter(z.b) + ' × ' + HW_meter(z.h), teile: teile, kontext: kontext, aufteilung: a, fluegel: fluegel, boden: u.boden };
  }
  function mische(a, b) { for (var k in b) a[k] = b[k]; return a; }
  function HW_meter(x) { return (window.HW && HW.meter) ? HW.meter(x) : String(x).replace('.', ',') + ' m'; }

  /* Flügel und Griffe in eine Stellung bringen: 'zu' | 'kipp' | 'auf'. dauer 0 = sofort. Gibt ein Promise zurück. */
  function setzeFluegel(b, info, ziel, dauer) {
    var p = [];
    if (info.griff) p.push(b.bewege(info.griff, { winkel: ziel === 'auf' ? info.griffAuf : (ziel === 'kipp' ? info.griffKipp : 0), dauer: dauer }));
    var dreht = info.art === 'D' || info.art === 'DK', kippt = info.art === 'K' || info.art === 'DK';
    if (ziel === 'kipp' && kippt) p.push(b.bewege(info.id, { achse: [1, 0, 0], punkt: info.kipp.punkt, winkel: info.kipp.winkel, dauer: dauer }));
    else if (ziel === 'auf' && dreht) p.push(b.bewege(info.id, { achse: [0, 0, 1], punkt: info.dreh.punkt, winkel: info.dreh.winkel, dauer: dauer }));
    else p.push(b.bewege(info.id, { winkel: 0, dauer: dauer }));
    return Promise.all(p);
  }
  function stellungSofort(b, mod, ziel) { (mod.fluegel || []).forEach(function (f) { setzeFluegel(b, f, ziel, 0); }); }

  if (!window.HW) return;
  HW.fensterModell = fensterModell;
  HW.fensterStellung = stellungSofort;
  if (!HW.station) return;

  /* ---------------------------------------------------------------- Zeichnungen der Auswahl (P2, 10.12.): technische Strichzeichnungen aus HW.riss */
  var Z = HW.riss.bild;
  var TEILUNG = [{ wert: 'eins', text: 'Ein Flügel', info: 'Eine große Glasfläche, ein Griff.', bild: Z.fensterTeilung('eins') },
    { wert: 'zwei', text: 'Zwei Flügel', info: 'In der Mitte ohne Pfosten, ganz offen ein freier Blick.', bild: Z.fensterTeilung('zwei') },
    { wert: 'oberlicht', text: 'Zwei Flügel mit Oberlicht', info: 'Oben ein Kippflügel zum Lüften.', bild: Z.fensterTeilung('oberlicht') }];
  var ART = [{ wert: 'dk', text: 'Drehen und Kippen', info: 'Ganz öffnen oder nur kippen.', bild: Z.fensterArt('dk') },
    { wert: 'k', text: 'Nur Kippen', info: 'Griff oben, gut für Bad und Keller.', bild: Z.fensterArt('k') },
    { wert: 'fest', text: 'Fest verglast', info: 'Geht nicht auf, lässt viel Licht herein.', bild: Z.fensterArt('fest') }];
  var MATERIAL = [
    { wert: 'kunststoff', text: 'Kunststoff, weiß', info: 'Innen und außen weiß.', bild: Z.profil('kunststoff') },
    { wert: 'kunststoffanthrazit', text: 'Kunststoff, außen anthrazit', info: 'Innen weiß, außen dunkelgrau.', bild: Z.profil('kunststoffanthrazit') },
    { wert: 'holz', text: 'Holz', info: 'Kiefer, lasiert. Warm und natürlich.', bild: Z.profil('holz') },
    { wert: 'holzalu', text: 'Holz mit Aluminium', info: 'Innen Holz, außen Aluminium anthrazit.', bild: Z.profil('holzalu') }];
  var GLAS = [
    { wert: 'zwei', text: 'Zweifach-Glas', info: 'Zwei Scheiben. Für Keller und Nebenräume.', bild: Z.glas('zwei') },
    { wert: 'drei', text: 'Dreifach-Glas', info: 'Drei Scheiben. Heute der übliche Standard.', bild: Z.glas('drei') },
    { wert: 'schall', text: 'Dreifach mit Schallschutz', info: 'Außen Verbundglas. Für Fenster zur Straße.', bild: Z.glas('schall') }];
  var SICHER = [
    { wert: 'normal', text: 'Normale Beschläge', info: 'Verriegelt rundum, wie bei jedem neuen Fenster.', bild: Z.beschlag('normal') },
    { wert: 'rc2', text: 'Einbruchhemmend (RC2)', info: 'Abschließbarer Griff, Pilzkopfzapfen, stärkeres Glas.', bild: Z.beschlag('rc2') }];
  var ROLL = [
    { wert: 'keiner', text: 'Kein Rollladen', bild: Z.rollladen('keiner') },
    { wert: 'gurt', text: 'Rollladen mit Gurt', info: 'Klassisch, von Hand.', bild: Z.rollladen('gurt') },
    { wert: 'motor', text: 'Rollladen mit Motor', info: 'Per Schalter, Handy oder Zeitschaltuhr.', bild: Z.rollladen('motor') }];
  var EINBAU = [
    { wert: 'liefern', text: 'Nur liefern', info: 'Du baust selbst ein.', bild: Z.einbau('liefern') },
    { wert: 'einbau', text: 'Liefern und einbauen', info: 'Mit dichtem Anschluss an die Wand.', bild: Z.einbau('einbau') },
    { wert: 'komplett', text: 'Altes raus, neues rein', info: 'Ausbau, Einbau und Entsorgung.', bild: Z.einbau('komplett') }];
  var VOR_ZWEI = 'Zwei schmale Flügel gehen leicht auf und ragen beim Öffnen nur halb so weit in den Raum.';
  var VOR_EINS = 'Bei dieser Breite ist ein Flügel ideal: leicht zu öffnen und mit viel freier Glasfläche.';
  var KURZTAG = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'], TAGNAME = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  var ZEITEN = ['8:00', '10:00', '13:00', '15:30'];
  function werktage(n) {
    var h = new Date(), d = new Date(h.getFullYear(), h.getMonth(), h.getDate() + 1), r = [];
    while (r.length < n) {
      var md = (d.getMonth() + 1) + '-' + d.getDate();
      if (d.getDay() !== 0 && d.getDay() !== 6 && ['12-24', '12-25', '12-26', '12-31', '1-1'].indexOf(md) < 0) r.push(new Date(d));
      d.setDate(d.getDate() + 1);
    }
    return r;
  }
  function belegt(i, j) { return (i * 3 + j) % 4 === 2; }
  /* Beispielpreise je Fenster (frei gewählt, netto, gerundet). Kein Fenster-Planer bei Schophuis, also keine Verwechslung. */
  var PREIS = { jeM2: { kunststoff: 360, kunststoffanthrazit: 420, holz: 590, holzalu: 760 }, teilung: { eins: 0, zwei: 140, oberlicht: 260 },
    art: { dk: 0, k: -40, fest: -110 }, glasJeM2: { zwei: -45, drei: 0, schall: 85 }, rc2: 190, rollladen: { keiner: 0, gurt: 290, motor: 540 }, rollJeM: 110,
    einbau: { liefern: 60, einbau: 190, komplett: 260 } };
  function name(liste, w) { for (var i = 0; i < liste.length; i++) if (liste[i].wert === w) return liste[i].text; return ''; }

  HW.station('fenster', function (el, HW) {
    var START_Z = { b: SCHAU.b, h: SCHAU.h, unbekannt: false, teilung: SCHAU.teilung, art: SCHAU.art, material: 'kunststoffanthrazit', glas: 'drei', sicher: 'rc2', rollladen: 'keiner', einbau: 'komplett', anzahl: 1, termin: null };
    var z = {}; for (var k0 in START_Z) z[k0] = START_Z[k0];
    var offen = {}, jetzt = null, stellung = START, zug = 0, teilungSelbst = false, automatik = false, gefragt = false;
    var zahl = HW.zahl(el.querySelector('[data-hw-zahl]'));
    var griffe = el.querySelector('[data-hw-fenster-griffe]');
    var schmal = window.matchMedia && window.matchMedia('(max-width: 860px)').matches;
    var tage = HW.termine(5);   // P7, 11.12. (Leon S3): ab übermorgen, nie in der Vergangenheit
    var mod = fensterModell(z, schmal);

    function farben(b) {   // P2, 10.12.: alles ist gleich in Material (Empfehlung vorausgewählt), nichts mehr „offen“
      Object.keys(TEILE).forEach(function (id) { TEILE[id].forEach(function (g) { b.plan(g, false, { dauer: 0 }); }); });
    }
    /* Maßlinien (fein, Kalkweiß): Breite und Höhe der Öffnung, daneben die Größe der Figur. Nur im Schaustand, bei der Größe und am Ende. */
    function masse(b) {
      var a = mod.aufteilung, x0 = a.x0, x1 = a.x0 + a.B, z0 = a.z0, z1 = a.z0 + a.H, y = WAND.aussen + 25, fx = x0 - FIGUR.abstand, fy = WAND.aussen + FIGUR.vorWand;
      if (jetzt === null || jetzt === 'groesse') b.masse([
        { von: [x0, y, z0], bis: [x1, y, z0], versatz: [0, 0, z0 > 300 ? -190 : 150 + a.H] },
        { von: [x1, y, z0], bis: [x1, y, z1], versatz: [230, 0, 0] },
        { von: [fx, fy, 0], bis: [fx, fy, FIGUR.hoehe], text: '1,75 m', versatz: [-300, 0, 0] }
      ]);
      else b.masse([]);
    }
    /* Klick aufs Fenster im 3D: zu -> gekippt -> ganz auf -> zu (je nachdem, was das Fenster kann) */
    function naechsteStellung() {
      var reihe = ['zu', 'kipp', 'auf'].filter(kannStellung);
      if (reihe.length < 2) return;
      stelle(reihe[(reihe.indexOf(stellung) + 1) % reihe.length], true);
    }
    var buehne = HW.buehne(el.querySelector('[data-hw-buehne]'), {
      label: 'Fenster als 3D-Modell in einer Wand, daneben eine Figur mit 1,75 m. Ein Klick aufs Fenster öffnet es.', grundriss: false, sichtfeld: 26, rand: NAH,
      /* Umfeld (H6): die Fassade steht auf der Modellplatte, davor Kiesstreifen, Pflaster und Rasen */
      umgebung: function (k, m) {
        var x0 = mod.aufteilung.x0 - WAND.links, x1 = mod.aufteilung.x0 + mod.aufteilung.B + WAND.rechts, y0 = WAND.innen - WAND.boden, ya = WAND.aussen;
        return { boden: 0, platte: [x0, y0, x1, ya + 2700], dicke: 200, blick: [k.x0, k.y0, -40, k.x1, ya + 1100, k.z1],
          flaechen: [{ art: 'kies', r: [x0, ya, x1, ya + 380] }, { art: 'pflaster', r: [x0, ya + 380, x1, ya + 1500], kante: [0, 0, 1, 0] }] };
      },
      onWahl: function (info, b) { if (!info) return; b.waehle(null, { still: true }); naechsteStellung(); }
    }, function (b) {
      b.laden(mod, { kamera: BLICK }); farben(b, 0); masse(b); stellungSofort(b, mod, stellung);
      griffKnoepfe();
    });
    function neuLaden() {
      mod = fensterModell(z, schmal);
      if (!kannStellung(stellung)) stellung = 'zu';
      buehne.tu(function (b) { b.laden(mod); farben(b, 0); masse(b); stellungSofort(b, mod, stellung); });
      griffKnoepfe();
    }

    /* ---------- Kippen, Öffnen, Schließen (Knöpfe an der Bühne, dazu Klick aufs Fenster) ---------- */
    function kannStellung(s) {
      if (s === 'zu') return true;
      return mod.fluegel.some(function (f) { return s === 'kipp' ? (f.art === 'K' || f.art === 'DK') : (f.art === 'D' || f.art === 'DK'); });
    }
    function griffKnoepfe() {
      if (!griffe) return;
      if (!buehne.b || buehne.ohne3d) { griffe.hidden = true; return; }
      var s = '';
      if (!mod.fluegel.length) s = '<p class="hw-st-fenster-fest">Fest verglast. Dieses Fenster geht nicht auf.</p>';
      else {
        s = '<div class="hw-b-chips" role="group" aria-label="Fenster bewegen">';
        [['zu', 'Zu'], ['kipp', 'Gekippt'], ['auf', 'Ganz auf']].forEach(function (k) {
          if (!kannStellung(k[0])) return;
          s += '<button type="button" class="hw-b-chip" data-hw-fenster-stellung="' + k[0] + '" aria-pressed="' + (stellung === k[0]) + '">' + k[1] + '</button>';
        });
        s += '</div>';
      }
      griffe.innerHTML = s; griffe.hidden = false;
    }
    function stelle(ziel, perKlick, vonSelbst) {
      if (!kannStellung(ziel) || ziel === stellung) return;
      var vorher = stellung, mein = ++zug; stellung = ziel; if (perKlick) gefragt = true; griffKnoepfe();
      if (!vonSelbst) { gefragt = true; HW.ereignis('Fenster: ' + (ziel === 'auf' ? 'Öffnen' : ziel === 'kipp' ? 'Kippen' : 'Schließen'), perKlick ? 'Klick im Modell' : 'Knopf', el); }
      if (!buehne.b) { buehne.wecke(); return; }
      buehne.tu(function (b) {
        var F = mod.fluegel, ruhig = HW.ruhig();
        if (ruhig) { stellungSofort(b, mod, ziel); return; }
        // 1. erst zu (aus der alten Achse zurück), 2. Griff drehen, 3. in die neue Stellung
        var zu = vorher === 'zu' ? Promise.resolve() : Promise.all(F.map(function (f) { return b.bewege(f.id, { winkel: 0, dauer: 520 }); }));
        zu.then(function () {
          if (mein !== zug) return;
          return Promise.all(F.map(function (f) { return f.griff ? b.bewege(f.griff, { winkel: ziel === 'auf' ? f.griffAuf : (ziel === 'kipp' ? f.griffKipp : 0), dauer: 300 }) : null; }));
        }).then(function () {
          if (mein !== zug || ziel === 'zu') return;
          F.forEach(function (f) {
            var spaeter = ziel === 'auf' && f.rolle === 'stulp';
            setTimeout(function () {
              if (mein !== zug) return;
              var dreht = f.art === 'D' || f.art === 'DK', kippt = f.art === 'K' || f.art === 'DK';
              if (ziel === 'kipp' && kippt) b.bewege(f.id, { achse: [1, 0, 0], punkt: f.kipp.punkt, winkel: f.kipp.winkel, dauer: 650 });
              else if (ziel === 'auf' && dreht) b.bewege(f.id, { achse: [0, 0, 1], punkt: f.dreh.punkt, winkel: f.dreh.winkel, dauer: 900 });
            }, spaeter ? 380 : 0);
          });
        });
      });
    }
    /* Einmal von selbst kippen, sobald das Fenster gut im Bild ist (nur mit lebendem Modell, nicht bei „Bewegung aus“, nicht nach eigener Bedienung) */
    var buehneEl = el.querySelector('[data-hw-buehne]'), vorgefuehrt = false;
    if (window.IntersectionObserver && buehneEl) new IntersectionObserver(function (e, beob) {
      if (vorgefuehrt || !e[e.length - 1].isIntersecting) return;
      vorgefuehrt = true; beob.disconnect();
      if (HW.ruhig()) return;
      buehne.wecke().then(function () {
        setTimeout(function () { if (!gefragt && stellung === 'zu' && buehne.b) stelle('kipp', false, true); }, 700);
      }, function () {});
    }, { threshold: 0.6 }).observe(buehneEl);
    if (griffe) griffe.addEventListener('click', function (e) {
      var k = e.target.closest('[data-hw-fenster-stellung]'); if (!k) return;
      stelle(k.getAttribute('data-hw-fenster-stellung'));
    });

    /* ---------- Beispielpreis ---------- */
    function preis() {
      var P = PREIS, fl = Math.max(1, z.b * z.h), e = 0;
      e += fl * (P.jeM2[z.material] || 400) + P.teilung[z.teilung] + P.art[z.art] + fl * P.glasJeM2[z.glas];
      if (z.sicher === 'rc2') e += P.rc2;
      if (z.rollladen !== 'keiner') e += P.rollladen[z.rollladen] + z.b * P.rollJeM;
      e += P.einbau[z.einbau];
      e = Math.round(e / 10) * 10;
      return { je: e, gesamt: e * z.anzahl };
    }

    function terminText(t) { if (!t) return ''; var d = tage[t.tag]; return TAGNAME[d.getDay()] + ', ' + d.getDate() + '.' + (d.getMonth() + 1) + '., ' + ZEITEN[t.zeit] + '\u00a0Uhr'; }
    function groesseText() { return z.unbekannt ? 'misst der Betrieb beim Termin' : HW.zahlText(z.b, 2) + ' × ' + HW.meter(z.h); }

    /* ---------- Zahlen ---------- */
    function flaeche() { zahl.zeige(z.b * z.h, 'm² Fenster', 2); }
    function zahlZu(id) {   // große Zahl: der Beispielpreis; nur bei der Größe die Fensterfläche
      if (id === 'groesse') { if (z.unbekannt) zahl.zeige('?', 'Maße beim Termin'); else flaeche(); }
      else zahl.preis(preis().gesamt);   // P7 (Leon S5): ca. … € inkl. MwSt.
    }
    function flaecheOderPreis() { zahlZu(jetzt); }

    /* ---------- Frage 1: Maße oder „weiß ich nicht genau“ (eigene Zollstöcke im Feld) ---------- */
    function baueGroesse(feld, wert, setze) {
      wert = wert || { b: z.b, h: z.h, unbekannt: false };
      feld.innerHTML = '<div class="hw-st-fenster-zoll" data-hw-fe-zb></div><div class="hw-st-fenster-zoll" data-hw-fe-zh></div>' +
        '<button type="button" class="hw-b-chip hw-st-fenster-unbekannt" data-hw-fe-unbekannt aria-pressed="' + !!wert.unbekannt + '">Weiß ich nicht genau</button>';
      var cur = { b: wert.b, h: wert.h, unbekannt: !!wert.unbekannt }, knopf = feld.querySelector('[data-hw-fe-unbekannt]');
      function melde(fest) { feld.classList.toggle('hw-st-fenster-unklar', cur.unbekannt); knopf.setAttribute('aria-pressed', String(cur.unbekannt)); setze({ b: cur.b, h: cur.h, unbekannt: cur.unbekannt }, fest !== false); }
      var zb = HW.zollstock(feld.querySelector('[data-hw-fe-zb]'), { name: 'Breite', min: 0.6, max: 2.4, schritt: 0.01, wert: cur.b, einheit: 'm', nachkomma: 2 }, function (w, info) { cur.b = w; cur.unbekannt = false; melde(info.fertig); });
      var zh = HW.zollstock(feld.querySelector('[data-hw-fe-zh]'), { name: 'Höhe', min: 0.6, max: 2.4, schritt: 0.01, wert: cur.h, einheit: 'm', nachkomma: 2 }, function (w, info) { cur.h = w; cur.unbekannt = false; melde(info.fertig); });
      knopf.addEventListener('click', function () {
        cur.unbekannt = !cur.unbekannt;
        if (cur.unbekannt) { cur.b = 1.2; cur.h = 1.4; zb.setze(1.2); zh.setze(1.4); }
        melde();
      });
      feld.classList.toggle('hw-st-fenster-unklar', cur.unbekannt);
    }
    /* ---------- Letzte Frage: Aufmaß-Termin buchen ---------- */
    function baueTermin(feld, wert, setze) {
      var t = wert ? { tag: wert.tag, zeit: wert.zeit } : { tag: null, zeit: null };
      function male() {
        feld.innerHTML = '<p class="hw-st-fenster-label" id="hw-fe-tag">Tag</p><div class="hw-b-chips" role="group" aria-labelledby="hw-fe-tag">' +
          tage.map(function (d, i) { return '<button type="button" class="hw-b-chip hw-st-fenster-tag" data-hw-fe-tag="' + i + '" aria-pressed="' + (t.tag === i) + '" aria-label="' + TAGNAME[d.getDay()] + ', ' + d.getDate() + '.' + (d.getMonth() + 1) + '."><span>' + KURZTAG[d.getDay()] + '</span><b>' + d.getDate() + '.' + (d.getMonth() + 1) + '.</b></button>'; }).join('') +
          '</div><p class="hw-st-fenster-label" id="hw-fe-zeit">Uhrzeit</p><div class="hw-b-chips" role="group" aria-labelledby="hw-fe-zeit">' +
          ZEITEN.map(function (zt, j) { var weg = t.tag == null || belegt(t.tag, j); return '<button type="button" class="hw-b-chip hw-st-fenster-zeit" data-hw-fe-zeit="' + j + '" aria-pressed="' + (t.zeit === j) + '"' + (weg ? ' disabled' : '') + '>' + zt + (t.tag != null && belegt(t.tag, j) ? '<small>belegt</small>' : '') + '</button>'; }).join('') +
          '</div><p class="hw-st-fenster-gebucht">Beispielzeiten. Auf deiner Seite stehen hier die freien Zeiten aus deinem Kalender.</p>';
      }
      male();
      feld.addEventListener('click', function (e) {
        var a = e.target.closest('[data-hw-fe-tag]'), b = e.target.closest('[data-hw-fe-zeit]'), fokusSel;
        if (a) { t.tag = +a.getAttribute('data-hw-fe-tag'); if (t.zeit != null && belegt(t.tag, t.zeit)) t.zeit = null; fokusSel = '[data-hw-fe-tag="' + t.tag + '"]'; }
        else if (b && !b.disabled) { t.zeit = +b.getAttribute('data-hw-fe-zeit'); fokusSel = '[data-hw-fe-zeit="' + t.zeit + '"]'; }
        else return;
        male();
        var f = feld.querySelector(fokusSel); if (f) f.focus({ preventScroll: true });
        setze(t.tag != null && t.zeit != null ? { tag: t.tag, zeit: t.zeit } : null);
      });
    }

    /* ---------- Führung: alle Fragen untereinander, in vier Gruppen (P2, 10.12.) ---------- */
    var FRAGEN = [
      { id: 'groesse', gruppe: 'Maße', art: 'frei', frage: 'Wie groß ist das Fenster?', kurz: 'Größe', start: { b: 1.2, h: 1.4, unbekannt: false }, baue: baueGroesse,
        anzeige: function (w) { return !w ? '' : (w.unbekannt ? 'misst der Betrieb' : HW.zahlText(w.b, 2) + ' × ' + HW.meter(w.h)); } },
      // P5, 10.12. spät (Leon R6, R11, Regel 2): keine vorgetäuschte Menge, die Anzahl ist exakt (Minus/Plus, Tippen erlaubt) und startet bei einem Fenster
      { id: 'anzahl', gruppe: 'Maße', art: 'zahl', frage: 'Wie viele Fenster in dieser Art?', kurz: 'Anzahl', zahl: { name: 'Anzahl', min: 1, max: 40, wert: 1, einheit: 'Fenster' } },
      { id: 'teilung', gruppe: 'Aussehen', art: 'wahl', frage: 'Wie soll es aufgeteilt sein?', kurz: 'Aufteilung', optionen: TEILUNG, vorschlag: 'zwei', begruendung: VOR_ZWEI },
      { id: 'art', gruppe: 'Aussehen', art: 'wahl', frage: 'Wie soll es aufgehen?', kurz: 'Öffnen', optionen: ART, vorschlag: 'dk', begruendung: 'Zum Lüften kippen, zum Putzen ganz öffnen.' },
      { id: 'material', gruppe: 'Aussehen', art: 'wahl', frage: 'Welcher Rahmen, welche Farbe?', kurz: 'Rahmen', optionen: MATERIAL, vorschlag: 'kunststoffanthrazit', begruendung: 'Pflegeleicht, und außen passt Anthrazit zu fast jeder Fassade.' },
      { id: 'glas', gruppe: 'Ausstattung', art: 'wahl', frage: 'Welches Glas?', kurz: 'Glas', optionen: GLAS, vorschlag: 'drei', begruendung: 'Hält die Wärme am besten im Raum.' },
      { id: 'sicher', gruppe: 'Ausstattung', art: 'wahl', frage: 'Wie sicher soll es sein?', kurz: 'Sicherheit', optionen: SICHER, vorschlag: 'rc2', begruendung: 'Gut im Erdgeschoss: Von außen lässt es sich kaum aufhebeln.' },
      { id: 'rollladen', gruppe: 'Ausstattung', art: 'wahl', frage: 'Soll ein Rollladen davor?', kurz: 'Rollladen', optionen: ROLL, start: 'keiner' },
      { id: 'einbau', gruppe: 'Einbau und Termin', art: 'wahl', frage: 'Was soll der Betrieb machen?', kurz: 'Einbau', optionen: EINBAU, vorschlag: 'komplett', begruendung: 'Alles an einem Tag, die Reste nimmt der Betrieb mit.' },
      { id: 'termin', gruppe: 'Einbau und Termin', art: 'frei', frage: 'Wann soll der Betrieb zum Aufmaß kommen?', kurz: 'Aufmaß', start: { tag: 0, zeit: 0 }, baue: baueTermin,
        anzeige: function (w) { if (!w || w.tag == null || w.zeit == null) return 'noch offen'; var d = tage[w.tag]; return KURZTAG[d.getDay()] + ', ' + d.getDate() + '.' + (d.getMonth() + 1) + '., ' + ZEITEN[w.zeit] + '\u00a0Uhr'; } }
    ];
    function frage(id) { for (var i = 0; i < FRAGEN.length; i++) if (FRAGEN[i].id === id) return FRAGEN[i]; return null; }
    /* Die Empfehlung zur Aufteilung hängt von der Breite ab. Hat der Besucher die Aufteilung noch nicht selbst gewählt, wandert die Wahl mit. */
    function vorschlagTeilung(b) {
      var zwei = b >= 1.2 - 1e-9, f = frage('teilung'), neu = zwei ? 'zwei' : 'eins';
      if (f.vorschlag === neu) return false;
      f.vorschlag = neu; f.begruendung = zwei ? VOR_ZWEI : VOR_EINS;
      return true;
    }
    var fuehrung = HW.fuehrung(el, {
      fragen: FRAGEN,
      beiStart: function (a) {
        vorschlagTeilung(a.groesse.b); teilungSelbst = false;
        z.b = a.groesse.b; z.h = a.groesse.h; z.unbekannt = false;
        ['teilung', 'art', 'material', 'glas', 'sicher', 'rollladen', 'einbau', 'anzahl'].forEach(function (k) { z[k] = a[k]; });
        z.termin = a.termin;
        jetzt = null; stellung = START; zug++;
        neuLaden(); zahlZu(null);
      },
      beiFrage: function (id) {
        jetzt = id;
        buehne.tu(function (b) { masse(b); });
        zahlZu(id);
      },
      beiAntwort: function (id, wert, a, info) {
        if (id === 'groesse') {
          z.b = wert.b; z.h = wert.h; z.unbekannt = !!wert.unbekannt;
          if (vorschlagTeilung(wert.b) && fuehrung) {
            if (!teilungSelbst) { z.teilung = frage('teilung').vorschlag; fuehrung.setzeAntwort('teilung', z.teilung); }
            fuehrung.frageNeu('teilung');
          }
        }
        else if (id === 'termin') z.termin = wert;
        else z[id] = wert;
        if (id === 'teilung') teilungSelbst = true;
        if (TEILE[id] || id === 'groesse' || id === 'teilung') neuLaden();
        zahlZu(id);
        if (info.fest) HW.ereignis('Fenster: ' + id, id === 'groesse' ? (wert.unbekannt ? 'unbekannt' : HW.zahlText(wert.b, 2) + ' x ' + HW.zahlText(wert.h, 2)) : (id === 'termin' ? 'gebucht' : String(wert)), el);
      },
      zettel: function () { return zettel(); }
    });
    zahlZu(null);

    /* ---------- Zettel: Ansicht von innen ---------- */
    function zeichnung() {
      var a = mod.aufteilung, B = a.B, H = a.H, P = a.P, s = Math.min(230 / B, 230 / H), ox = 12, oy = 10, W = B * s, Hd = H * s;
      function X(x) { return +(ox + (x - a.x0) * s).toFixed(1); }
      function Y(zz) { return +(oy + (a.z0 + H - zz) * s).toFixed(1); }
      function re(x0, z0, x1, z1, k) { return '<rect class="' + k + '" x="' + X(x0) + '" y="' + Y(z1) + '" width="' + (X(x1) - X(x0)).toFixed(1) + '" height="' + (Y(z0) - Y(z1)).toFixed(1) + '"/>'; }
      var g = re(a.x0, a.z0, a.x0 + B, a.z0 + H, 'rahmen') + re(a.x0 + P.rahmen, a.z0 + P.rahmen, a.x0 + B - P.rahmen, a.z0 + H - P.rahmen, 'fein');
      a.staebe.forEach(function (st) { g += re(st.x0, st.z0, st.x1, st.z1, 'stab'); });
      a.felder.forEach(function (fe) {
        var f = fe.art === 'F' ? 18 : P.fluegel, gx0 = X(fe.x0 + f), gx1 = X(fe.x1 - f), gy0 = Y(fe.z1 - f), gy1 = Y(fe.z0 + f), my = ((gy0 + gy1) / 2).toFixed(1), mx = ((gx0 + gx1) / 2).toFixed(1);
        if (fe.art !== 'F') g += re(fe.x0, fe.z0, fe.x1, fe.z1, 'fein');
        g += '<rect class="glas" x="' + gx0 + '" y="' + gy0 + '" width="' + (gx1 - gx0).toFixed(1) + '" height="' + (gy1 - gy0).toFixed(1) + '"/>';
        var d = '';
        if (fe.art === 'D' || fe.art === 'DK') d += fe.band === 'L' ? 'M' + gx0 + ' ' + gy0 + 'L' + gx1 + ' ' + my + 'L' + gx0 + ' ' + gy1 : 'M' + gx1 + ' ' + gy0 + 'L' + gx0 + ' ' + my + 'L' + gx1 + ' ' + gy1;
        if (fe.art === 'K' || fe.art === 'DK') d += 'M' + gx0 + ' ' + gy1 + 'L' + mx + ' ' + gy0 + 'L' + gx1 + ' ' + gy1;
        if (d) g += '<path class="symbol" d="' + d + '"/>';
        if (fe.rolle === 'haupt' && fe.art !== 'F') {
          var hx = fe.art === 'K' ? (X(fe.x0) + X(fe.x1)) / 2 : (fe.band === 'L' ? X(fe.x1 - f / 2) : X(fe.x0 + f / 2)), hy = fe.art === 'K' ? Y(fe.z1 - f / 2) : Y(fe.z0 + Math.min((fe.z1 - fe.z0) / 2, 1050));
          g += '<rect class="griff" x="' + (hx - 1.6).toFixed(1) + '" y="' + (hy - 1.6).toFixed(1) + '" width="3.2" height="9"/>';
        }
      });
      if (a.stulp) { var sf = a.felder.filter(function (fe) { return fe.rolle === 'stulp'; })[0]; g += '<path class="stulp" d="M' + X(0) + ' ' + Y(sf.z1) + 'V' + Y(sf.z0) + '"/>'; }
      // Maßketten: unten (Teilmaße, dann gesamt), rechts (Teilmaße, dann gesamt)
      function mass(x1, y1, x2, y2) { return '<path class="mass" d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + 'M' + (x1 - 3.5) + ' ' + (y1 + 3.5) + 'l7 -7M' + (x2 - 3.5) + ' ' + (y2 + 3.5) + 'l7 -7"/>'; }
      function mt(mm) { return HW.meter(mm / 1000, Math.round(mm) % 10 ? 3 : 2); }
      function txt(x, y, t, dreh) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle"' + (dreh ? ' transform="rotate(-90 ' + x + ' ' + y + ')"' : '') + '>' + t + '</text>'; }
      var unten = Y(a.z0) + 16, rechts = X(a.x0 + B) + 16, stufe = 30;
      if (a.felder.filter(function (fe) { return fe.rolle !== 'oberlicht'; }).length > 1) {
        g += mass(X(a.x0), unten, X(0), unten) + mass(X(0), unten, X(a.x0 + B), unten);
        g += txt((X(a.x0) + X(0)) / 2, unten + 15, mt(B / 2)) + txt((X(0) + X(a.x0 + B)) / 2, unten + 15, mt(B / 2));
        unten += stufe;
      }
      g += mass(X(a.x0), unten, X(a.x0 + B), unten) + txt((X(a.x0) + X(a.x0 + B)) / 2, unten + 15, HW.meter(B / 1000));
      if (a.oberlicht) {
        var zk = a.z0 + H - a.oberlicht;
        g += mass(rechts, Y(a.z0 + H), rechts, Y(zk)) + mass(rechts, Y(zk), rechts, Y(a.z0));
        g += txt(rechts + 13, (Y(a.z0 + H) + Y(zk)) / 2, mt(a.oberlicht), true) + txt(rechts + 13, (Y(zk) + Y(a.z0)) / 2, mt(H - a.oberlicht), true);
        rechts += stufe;
      }
      g += mass(rechts, Y(a.z0 + H), rechts, Y(a.z0)) + txt(rechts + 13, (Y(a.z0 + H) + Y(a.z0)) / 2, HW.meter(H / 1000), true);
      return '<svg class="hw-st-fenster-ansicht" viewBox="0 0 ' + Math.ceil(rechts + 20) + ' ' + Math.ceil(unten + 20) + '" role="img" aria-label="Ansicht von innen mit Maßen: ' +
        HW.meter(B / 1000) + ' breit, ' + HW.meter(H / 1000) + ' hoch, ' + HW.esc(teilungText()) + ', ' + HW.esc(name(ART, z.art)) + '">' + g + '</svg>';
    }
    function teilungText() {
      var a = mod.aufteilung;
      if (z.teilung === 'eins') return 'ein Flügel';
      var t = a.stulp ? 'zwei Flügel, in der Mitte ohne Pfosten (Stulp)' : 'zwei Felder mit Mittelpfosten';
      return z.teilung === 'oberlicht' ? t + ', oben ein Oberlicht' : t;
    }
    function oeffnenText() {
      if (z.art === 'fest') return 'fest verglast, geht nicht auf';
      if (z.art === 'k') return z.teilung === 'eins' ? 'nur kippen, Griff oben' : 'alle Flügel kippen, Griff oben';
      if (z.teilung === 'eins') return 'drehen und kippen, Scharniere links (DIN links)';
      return 'rechts drehen und kippen, links drehen' + (z.teilung === 'oberlicht' ? ', Oberlicht kippt' : '');
    }
    function zettel() {
      var a = mod.aufteilung, P = a.P, p = preis(), titel = z.anzahl + ' Fenster ' + (z.unbekannt ? '(Maße beim Termin)' : HW.zahlText(z.b, 2) + ' × ' + HW.meter(z.h));
      var sicht = P.rahmen + (a.felder.some(function (f) { return f.art !== 'F'; }) ? P.fluegel : 0);
      // Regel 5 (P5, 10.12. spät): dieselben Namen wie die Zeilen im Planer, in derselben Reihenfolge
      var auswahl = '<dl class="hw-zeilen">' +
        '<div><dt>Größe</dt><dd>' + HW.esc(groesseText()) + '</dd></div>' +
        '<div><dt>Anzahl</dt><dd>' + z.anzahl + ' Fenster</dd></div>' +
        '<div><dt>Aufteilung</dt><dd>' + HW.esc(teilungText()) + '</dd></div>' +
        '<div><dt>Öffnen</dt><dd>' + HW.esc(oeffnenText()) + '</dd></div>' +
        '<div><dt>Rahmen</dt><dd>' + HW.esc(P.name + ', ' + P.farbText) + '</dd></div>' +
        '<div><dt>Glas</dt><dd>' + HW.esc(name(GLAS, z.glas)) + '</dd></div>' +
        '<div><dt>Sicherheit</dt><dd>' + HW.esc(name(SICHER, z.sicher)) + '</dd></div>' +
        '<div><dt>Rollladen</dt><dd>' + HW.esc(name(ROLL, z.rollladen)) + '</dd></div>' +
        '<div><dt>Einbau</dt><dd>' + HW.esc(name(EINBAU, z.einbau)) + '</dd></div>' +
        '<div><dt>Aufmaß</dt><dd>' + HW.esc(z.termin ? 'gebucht: ' + terminText(z.termin) : 'noch kein Termin') + '</dd></div>' +
        '</dl>';
      var vorn =
        '<div><p class="hw-zettel-marke">Dein Ergebnis</p><h3>' + HW.esc(titel) + '</h3></div>' +
        '<div class="hw-zettel-zeichnung">' + zeichnung() + '</div>' +
        '<p class="hw-hinweis">Ansicht von innen.</p>' +
        auswahl +
        HW.kva(p.gesamt) +
        (z.anzahl > 1 ? '<p class="hw-hinweis">' + z.anzahl + ' Fenster, je Fenster ' + HW.kvaText(p.je) + '.</p>' : '') +
        (z.teilung === 'eins' && z.art !== 'fest' && z.b > 1.6 ? '<p class="hw-hinweis"><b>Hinweis:</b> So breit geht ein einzelner Flügel kaum auf. Der Betrieb teilt ihn in zwei Flügel.</p>' : '') +
        '<details class="hw-alle"><summary>Mehr dazu</summary>' +
        '<p class="hw-hinweis">Die Spitze des Dreiecks zeigt zum Griff.' + (a.stulp ? ' Gestrichelt: Hier treffen sich die beiden Flügel ohne Pfosten.' : '') + '</p>' +
        '<p class="hw-hinweis">Gerechnet mit frei gewählten Sätzen, dein Betrieb hinterlegt die eigenen. Rahmen von innen etwa ' + sicht + ' mm breit, je nach Profil. Übliche Beschläge tragen Flügel bis etwa 1,60 m Breite.</p>' +
        '<p class="hw-hinweis hw-st-fenster-gesetz"><b>Gut zu wissen:</b> Wird bei einem Wohnhaus ein altes Fenster getauscht, darf das neue meist höchstens einen Uw-Wert von 1,3 W/(m²·K) haben. ' +
        'Der Uw-Wert sagt, wie viel Wärme durch das ganze Fenster verloren geht. Kleiner ist besser. ' +
        'Quelle: <a href="https://www.gesetze-im-internet.de/geg/anlage_7.html" target="_blank" rel="noopener">Gebäudeenergiegesetz (GEG), § 48 und Anlage 7<span class="hw-nurvorlesen"> (öffnet in neuem Tab)</span></a>.</p></details>';
      var clip = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 4.5 5 10a1.8 1.8 0 0 0 2.5 2.5l6-6a3.2 3.2 0 0 0-4.5-4.5l-6 6a4.6 4.6 0 0 0 6.5 6.5L14 10"/></svg>';
      var hinten =
        '<dl class="hw-zeilen"><div><dt>Von</dt><dd>Mia Beispiel, 48485 Neuenkirchen</dd></div>' +
        '<div><dt>Wunsch</dt><dd>' + HW.esc(titel) + '</dd></div></dl>' + auswahl.replace('<dl class="hw-zeilen">', '<dl class="hw-zeilen">') +
        '<dl class="hw-zeilen"><div><dt>' + HW.KVA + '</dt><dd>' + HW.kvaText(p.gesamt) + ' inkl. MwSt.</dd></div></dl>' +
        '<ul class="hw-anhaenge"><li>' + clip + 'fenster-ansicht.pdf</li><li>' + clip + 'altes-fenster.jpg</li></ul>';
      return { vorn: vorn, hinten: hinten, eingang: 'Mittwoch, 22:05 Uhr' };
    }
  });
})();
