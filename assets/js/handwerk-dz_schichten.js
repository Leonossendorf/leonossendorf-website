/* handwerk-dz_schichten.js: Schritt 5 der Unterseite Dachdecker und Zimmerer (08.12.2026).
   Teil 1: Hausecke mit gedämmtem Steildach in 3D. Der Schaustand steht halb aufgeschnitten (Stufe 4 von 7): Links liegen alle sieben
   Schichten als Treppe frei, rechts ist das Dach noch gedeckt, darunter Wand mit Fenster, Traufe, Rinne und Fallrohr.
   Der Zollstock „Aufschneiden“ (1 bis 7) schließt das Dach Stufe für Stufe (1 = zu) oder schneidet es weiter auf (7 = ganz offen).
   Tipp auf eine Schicht (im Modell oder in der Liste): rote Kante an dieser Schicht, ein Satz Erklärung, ihre Dicke als große Zahl.
   Teil 2: Dach-Check, sechs Ja/Nein-Fragen über HW.fuehrung. Jede Frage zeigt mit roter Kante, wo man hinschaut. Drei Ergebnisse,
   Zettel mit Schnitt-Skizze und Wende zur Anfrage, wie sie im Betrieb ankommt.
   Fachlich: Reihenfolge außen nach innen nach BauNetz Wissen „Steildach mit Zwischensparrendämmung“. Dicken und Abstände sind
   Beispielwerte (Lattung 30 × 50 mm, Sparren 100/200 mm im Abstand 62,5 cm, Gipsplatte 12,5 mm, Lattweite 33 cm).
   Die Schwellen im Dach-Check (25 Jahre, zwei Jahre) sind Faustregeln ohne Quelle und auf dem Zettel so benannt.
   Braucht: data-hw-braucht="3d" (HW.buehne lädt three.js und HW3D selbst); rahmen lädt der Kern. */
(function () {
  'use strict';
  var HW = window.HW;
  if (!HW) return;

  /* ---------- Die sieben Schichten, von außen nach innen. Index 7 ist Dachrinne mit Fallrohr (antippbar, keine Schicht). ---------- */
  var LAGEN = [
    { id: 'Ziegel', name: 'Dachziegel', zahl: 20, einheit: 'mm Dachziegel', dicke: '20 mm',
      satz: 'Die Haut, die du von unten siehst: Jeder Ziegel hängt oben an einer Latte und liegt unten auf dem Ziegel darunter, so läuft der Regen über alle hinweg.' },
    { id: 'Traglattung', name: 'Traglattung', zahl: 30, einheit: 'mm Traglatte', dicke: '30 mm',
      satz: 'Latten quer über dem Dach, an denen die Ziegel hängen. Ihr Abstand passt genau zum Ziegel: Jede Reihe liegt ein Stück über der Reihe darunter.' },
    { id: 'Konterlattung', name: 'Konterlattung', zahl: 30, einheit: 'mm Konterlatte', dicke: '30 mm',
      satz: 'Latten längs auf den Sparren. Sie halten Abstand, damit unter den Ziegeln Luft durchzieht und alles abtrocknet.' },
    { id: 'Unterdeckbahn', name: 'Unterdeckbahn', zahl: '< 1', einheit: 'mm Bahn', dicke: 'unter 1 mm',
      satz: 'Eine Bahn wie ein zweites Dach: Drückt der Sturm Regen unter die Ziegel, läuft er hier nach unten ab.' },
    { id: 'Sparren', name: 'Sparren und Dämmung', zahl: 200, einheit: 'mm Sparren und Dämmung', dicke: '200 mm',
      satz: 'Die Sparren sind die schrägen Balken, die das Dach tragen. Dazwischen liegt die Dämmung und hält die Wärme im Haus.' },
    { id: 'Luftdicht', name: 'Dampfbremse', zahl: '< 1', einheit: 'mm Folie', dicke: 'unter 1 mm',
      satz: 'Eine Folie auf der warmen Seite der Dämmung. Sie bremst die feuchte Luft aus dem Zimmer, damit die Dämmung trocken bleibt.' },
    { id: 'Innen', name: 'Innenverkleidung', zahl: 12.5, einheit: 'mm Gipsplatte', dicke: '12,5 mm',
      satz: 'Gipsplatten, meist an einer schmalen Lattung befestigt: die Decke, die du im Zimmer unterm Dach siehst.' }
  ];
  var RINNE = { id: 'Rinne', name: 'Dachrinne und Fallrohr', satz: 'Die Dachrinne fängt das Wasser am unteren Dachrand auf. Das Fallrohr leitet es an der Wand nach unten ab.' };
  function wahlInfo(i) { return i === 7 ? RINNE : LAGEN[i]; }
  function wahlIndex(gruppe) { if (gruppe === 'Rinne') return 7; for (var i = 0; i < LAGEN.length; i++) if (LAGEN[i].id === gruppe) return i; return -1; }

  /* ---------- Das Modell (mm, Z oben, X entlang der Traufe, Y ins Haus). Schräg: u = X, v die Dachfläche hinauf, w senkrecht dazu. ---------- */
  var BREITE = 3350;                                   // Stück Dach entlang der Traufe, rechts bündig mit dem Giebel
  var WAND_H = 1800, WAND_D = 365;                     // Außenwand an der Traufe bis unter die Fußpfette, Wanddicke
  var LATTWEITE = 330, REIHEN = 8;                     // Abstand der Traglatten = sichtbare Länge eines Ziegels (Beispiel)
  var ZL = 420, ZB = 300, ZD = 20;                     // Ziegel: Länge, Breite (Deckbreite), Dicke (Beispiel)
  var ACHSEN = [125, 750, 1375, 2000, 2625, 3250];     // Sparren-Mitten, Abstand 62,5 cm wie die Breite gängiger Dämmplatten (Beispiel), der letzte liegt auf dem Giebel
  var FENSTER = { x: 1350, b: 900, z: 380, h: 850, r: 70 };    // Fenster in der Außenwand (links, Breite, Unterkante, Höhe, Rahmen)
  var FALLROHR = 3060;                                 // Fallrohr kurz vor der Hausecke
  /* Treppe: Für jede Stufe des Zollstocks (1 bis 7) und jede Schicht (0 = Ziegel außen bis 6 = Gipsplatte innen) steht hier,
     ab welcher Stelle entlang der Traufe (mm) die Schicht noch liegt; links davon ist sie weggeschnitten.
     1 = geschlossen, 2 = drei Schichten offen, 3 = fünf, 4 = alle sieben auf der halben Breite (Start), 5 bis 7 = immer breiter.
     Die Grenzen liegen so, dass jede Stufe der Konterlattung und der Traglattung eine Konterlatte zeigt (die Traglatten liegen
     sichtbar auf ihr) und jede Stufe von Sparren und Dämmung einen ganzen Sparren. Kein Schnitt teilt eine Latte oder einen Sparren. */
  var STUFEN = [null,
    [0, 0, 0, 0, 0, 0, 0],
    [950, 450, 0, 0, 0, 0, 0],
    [1500, 1050, 650, 450, 0, 0, 0],
    [2150, 1600, 1250, 900, 560, 280, 0],
    [2350, 1750, 1300, 950, 600, 300, 0],
    [2550, 1850, 1300, 1100, 660, 330, 0],
    [2850, 2300, 1900, 1500, 690, 345, 0]];
  var START = 4;
  var AB = [1, 2, 2, 3, 3, 4, 4];                      // ab dieser Stufe liegt die Schicht oben frei
  function grenzen(stufen) {                           // Schnittstellen je Schicht für diese Stufen (dort werden die Teile geteilt)
    return [0, 1, 2, 3, 4, 5, 6].map(function (l) {
      var g = [0];
      stufen.forEach(function (st) { if (g.indexOf(STUFEN[st][l]) < 0) g.push(STUFEN[st][l]); });
      return g.sort(function (x, y) { return x - y; }).concat([1e9]);
    });
  }
  function sichtbar(t, stufe) { return t.a0 >= STUFEN[stufe][t.lage] - 0.5; }

  function zufall(seed) { var x = seed; return function () { x = (x * 16807 + 11) % 2147483647; return (x % 100000) / 100000; }; }
  function hex2(v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? '0' : '') + v.toString(16); }
  function ziegelFarbe(z) { var f = 0.92 + z * 0.15; return '#' + hex2(168 * f) + hex2(69 * f) + hex2(46 * f); }   // Tonziegel #a8452e, leicht gestreut

  function modell(o) {
    o = o || {};
    var neig = Math.max(15, Math.min(60, o.neigung || 38)), ue = o.ueberstand != null ? o.ueberstand : 300;
    var stufe = Math.max(1, Math.min(7, Math.round(o.stufe || START)));
    var GRENZEN = grenzen((o.teilen || []).concat([stufe]));   // nur die nötigen Schnitte: keine Nähte in ganzen Flächen
    var a = neig * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), t = Math.tan(a);
    var Zu = WAND_H + 140 + (-ue - 150) * t;           // Unterkante Sparren an der Traufe (Sparren liegt auf der Fußpfette)
    var vp = (290 + ue) / c;                           // ab hier innen (Innenkante der Fußpfette)
    var sd = ZD / ZL, cd = Math.sqrt(1 - sd * sd);     // Ziegel liegt unten auf dem Ziegel darunter: leicht gekippt
    var fuss0 = -60, Lv = fuss0 + (REIHEN - 1) * LATTWEITE + ZL * cd + 1;
    var innenEnde = BREITE - WAND_D;
    function P(u, v, w) { return [u, -ue + v * c - w * s, Zu + v * s + w * c]; }
    function mS(u, v, w) { var p = P(u, v, w); return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, p[0], p[1], p[2], 1]; }
    var Y = [0, cd * c + sd * s, cd * s - sd * c], Z = [0, sd * c - cd * s, sd * s + cd * c];
    function mZ(u, v, w) { var p = P(u, v, w); return [1, 0, 0, 0, Y[0], Y[1], Y[2], 0, Z[0], Z[1], Z[2], 0, p[0], p[1], p[2], 1]; }

    var teile = [], nr = 0;
    function dazu(l, a0, sp) {
      sp.id = 'L' + l + '-' + (nr++); sp.gruppe = LAGEN[l].id; if (!sp.name) sp.name = LAGEN[l].name;
      sp.lage = l; sp.a0 = a0; sp.sichtbar = sichtbar(sp, stufe); teile.push(sp);
    }
    function streifen(l, u0, u1, f) {   // teilt [u0, u1] an den Schnittstellen der Schicht l (gerade, saubere Schnittkante)
      var g = GRENZEN[l];
      for (var k = 0; k + 1 < g.length; k++) { var a0 = Math.max(u0, g[k]), a1 = Math.min(u1, g[k + 1]); if (a1 - a0 > 0.5) f(a0, a1); }
    }
    function lage(l, u0, u1, v0, v1, w0, w1, stoff, extra) {
      streifen(l, u0, u1, function (a0, a1) {
        var sp = { form: 'quader', mass: [a1 - a0, v1 - v0, w1 - w0], m: mS(a0, v0, w0), stoff: stoff };
        if (extra) for (var x in extra) sp[x] = extra[x];
        dazu(l, a0, sp);
      });
    }
    // 7 Innenverkleidung, 6 Dampfbremse: nur innen (ab der Fußpfette), bis zur Innenseite des Giebels
    lage(6, 0, innenEnde, vp, Lv, -14.5, -2, 'gipskarton', { name: 'Gipsplatte' });
    lage(5, 0, innenEnde, vp, Lv, -2, 0, 'folie', { farbe: '#8fb0c2', name: 'Dampfbremse' });
    // 5 Sparren (bis in den Überstand) und Dämmung voll zwischen den Sparren (nur innen)
    ACHSEN.forEach(function (x) { lage(4, x - 50, x + 50, 0, Lv, 0, 200, 'holz', { name: 'Sparren' }); });
    var frei = [0]; ACHSEN.forEach(function (x) { frei.push(x - 50, x + 50); });
    for (var q = 0; q + 1 < frei.length; q += 2) {
      var d1 = Math.min(frei[q + 1], innenEnde);
      if (d1 - frei[q] > 1) lage(4, frei[q], d1, vp, Lv, 0, 200, 'daemmung', { name: 'Dämmung', farbe: '#ece0a3' });
    }
    // 4 Unterdeckbahn, 3 Konterlatten auf den Sparren, 2 Traglatten mit Traufbohle
    lage(3, 0, BREITE, 0, Lv, 200, 202, 'bahn');
    ACHSEN.forEach(function (x) { lage(2, x - 25, x + 25, 0, Lv, 202, 232, 'holz', { name: 'Konterlatte' }); });
    lage(1, 0, BREITE, 0, 90, 232, 232 + 40, 'holz', { name: 'Traufbohle' });
    for (var r = 0; r < REIHEN; r++) {
      var vh = fuss0 + r * LATTWEITE + ZL * cd;
      lage(1, 0, BREITE, vh - 55, vh - 5, 232, 262, 'holz', { name: 'Traglatte' });
    }
    // 1 Dachziegel: Reihe für Reihe, Kopf auf der Latte, Fuß auf dem Ziegel darunter; am Ortgang 3 cm Überstand
    var rnd = zufall(11);
    for (r = 0; r < REIHEN; r++) {
      var vf = fuss0 + r * LATTWEITE;
      for (var j = 0; ; j++) {
        var re = BREITE + 30 - ZB * j - 3, li = Math.max(0, BREITE + 30 - ZB * (j + 1) + 3);
        if (re <= 0) break;
        (function (farbe, vf) {
          streifen(0, li, re, function (a0, a1) {
            dazu(0, a0, { form: 'quader', mass: [a1 - a0, ZL, ZD], m: mZ(a0, vf, 262 + ZL * sd), stoff: 'tonziegel', farbe: farbe, name: 'Dachziegel' });
          });
        })(ziegelFarbe(rnd()), vf);
      }
    }
    // Dachrinne (halbrund, Zink) unter dem Fuß der ersten Ziegelreihe
    var fuss = P(0, fuss0, 262 + ZL * sd), yc = fuss[1] + 25, zc = fuss[2] - 80, rp = [], k2, w2;
    for (k2 = 0; k2 <= 14; k2++) { w2 = Math.PI + Math.PI * k2 / 14; rp.push([70 * Math.cos(w2), 70 * Math.sin(w2)]); }
    for (k2 = 14; k2 >= 0; k2--) { w2 = Math.PI + Math.PI * k2 / 14; rp.push([65 * Math.cos(w2), 65 * Math.sin(w2)]); }
    teile.push({ id: 'rinne', form: 'profil', punkte: rp, laenge: BREITE + 40, m: [0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, -20, yc, zc, 1],
      stoff: 'zink', gruppe: 'Rinne', name: 'Dachrinne' });
    // Fallrohr: aus der Rinne kurz senkrecht, im Bogen zur Wand, dann an der Wand hinunter (rund, Zink)
    function rohr(id, von, bis) {
      var d = [bis[0] - von[0], bis[1] - von[1], bis[2] - von[2]], L = Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]);
      var Zr = [d[0] / L, d[1] / L, d[2] / L], Xr = [1, 0, 0];
      var Yr = [Zr[1] * Xr[2] - Zr[2] * Xr[1], Zr[2] * Xr[0] - Zr[0] * Xr[2], Zr[0] * Xr[1] - Zr[1] * Xr[0]], pk = [];
      for (var i = 0; i < 16; i++) { var wi = i / 16 * 2 * Math.PI; pk.push([45 * Math.cos(wi), 45 * Math.sin(wi)]); }
      teile.push({ id: id, form: 'profil', punkte: pk, laenge: L, m: [Xr[0], Xr[1], Xr[2], 0, Yr[0], Yr[1], Yr[2], 0, Zr[0], Zr[1], Zr[2], 0, von[0], von[1], von[2], 1],
        stoff: 'zink', gruppe: 'Rinne', name: 'Fallrohr' });
    }
    var yw = -70, z1 = zc - 30, z2 = zc - 190, z3 = z2 - (yw - yc);
    rohr('fallrohr-oben', [FALLROHR, yc, z1], [FALLROHR, yc, z2 - 30]);
    rohr('fallrohr-bogen', [FALLROHR, yc, z2], [FALLROHR, yw, z3]);
    rohr('fallrohr', [FALLROHR, yw, z3 + 30], [FALLROHR, yw, 0]);

    // Umgebung: Außenwand an der Traufe mit Fenster, Fußpfette, Giebelwand (rechts) bis unter den letzten Sparren
    var yEnde = -ue + Lv * c, F = FENSTER;
    var kontext = [
      { id: 'wand', form: 'quader', mass: [BREITE, WAND_D, WAND_H], pos: [0, 0, 0], stoff: 'hauskoerper', gruppe: 'Umgebung', name: 'Außenwand' },
      { id: 'pfette', form: 'quader', mass: [innenEnde, 140, 140], pos: [0, 150, WAND_H], stoff: 'holz', gruppe: 'Umgebung', name: 'Fußpfette' },
      { id: 'giebel', form: 'platte', dicke: WAND_D, stoff: 'hauskoerper', gruppe: 'Umgebung', name: 'Giebelwand',
        punkte: [[0, WAND_H], [WAND_D, WAND_H], [WAND_D, 0], [yEnde, 0], [yEnde, Zu + (yEnde + ue) * t], [0, Zu + ue * t]],
        m: [0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, innenEnde, 0, 0, 1] }
    ];
    function vorWand(id, x0, x1, y0, y1, z0, z1_, stoff, name) {
      var k = HW3D.quader([x0, y0, z0], [x1, y1, z1_], { id: id, stoff: stoff, gruppe: 'Umgebung', name: name }); kontext.push(k);
    }
    if (window.HW3D && HW3D.quader) {
      vorWand('fenster-rahmen', F.x - F.r, F.x + F.b + F.r, -20, 5, F.z - F.r, F.z + F.h + F.r, 'rahmen', 'Fensterrahmen');
      vorWand('fenster-glas', F.x, F.x + F.b, -32, -10, F.z, F.z + F.h, 'bahn', 'Fenster');
      vorWand('fenster-pfosten', F.x + F.b / 2 - 30, F.x + F.b / 2 + 30, -40, -10, F.z, F.z + F.h, 'rahmen', 'Fensterrahmen');
      vorWand('fensterbank', F.x - F.r - 30, F.x + F.b + F.r + 30, -75, 0, F.z - F.r - 30, F.z - F.r, 'aluminium', 'Fensterbank');
    }
    return { name: 'Gedämmtes Steildach, ' + neig + '°, an der Hausecke aufgeschnitten', teile: teile, kontext: kontext, boden: 0 };
  }
  HW.schichtenModell = modell;   // für das Standbild-Werkzeug: HW.schichtenModell({ stufe: 4 })

  /* ---------- Dach-Check (Du-Form). teil = was im Modell rot umrandet wird. ---------- */
  var FRAGEN = [
    { id: 'alter', frage: 'Ist dein Dach älter als 25 Jahre?', hinweis: 'Mit den Jahren werden Bahnen, Fugen und Anschlüsse spröde.', kurz: 'Älter als 25 Jahre', teil: null },
    { id: 'ziegel', frage: 'Siehst du Moos, verrutschte oder kaputte Ziegel?', hinweis: 'Moos hält Feuchte fest, und durch jede Lücke kommt Regen.', kurz: 'Moos oder kaputte Ziegel', teil: 'Ziegel', ort: 'ziegel' },
    { id: 'rinne', frage: 'Läuft die Rinne bei Regen über?', hinweis: 'Meist ist sie dann verstopft, und das Wasser läuft an der Wand herunter.', kurz: 'Rinne läuft über', teil: 'Rinne', ort: 'rinne' },
    { id: 'kontrolle', frage: 'Liegt die letzte Kontrolle länger als zwei Jahre zurück?', hinweis: 'Kleine Schäden sieht man von unten kaum.', kurz: 'Kontrolle zuletzt vor über zwei Jahren', teil: null },
    { id: 'flecken', frage: 'Gibt es Flecken an Decke oder Wand unterm Dach?', hinweis: 'Flecken zeigen oft, dass schon Wasser eindringt.', kurz: 'Flecken unterm Dach', teil: 'Innen', ort: 'decke', eilig: true },
    { id: 'sturm', frage: 'Hat ein Sturm sichtbar etwas beschädigt?', hinweis: 'Lose Teile können beim nächsten Wind herunterfallen.', kurz: 'Sturmschaden', teil: 'Ziegel', ort: 'ziegel', eilig: true }
  ];
  var ERGEBNIS = [
    { wort: 'Alles in Ordnung.', text: 'Im Moment deutet nichts auf einen Schaden hin. Eine Durchsicht ab und zu hält dein Dach lange dicht.', anliegen: 'Wartung', eile: 'hat Zeit' },
    { wort: 'Lass das bitte ansehen.', text: 'Das sind typische Zeichen, dass dein Dach Pflege braucht. Eine Kontrolle jetzt kostet weniger als ein Schaden später.', knopf: 'Kontrolle anfragen', anliegen: 'Kontrolle', eile: 'in den nächsten Wochen' },
    { wort: 'Melde dich gleich.', text: 'Wo Wasser eindringt oder Teile lose sind, wird der Schaden mit jedem Regen größer. Steig bitte nicht selbst aufs Dach.', knopf: 'Schaden melden', anliegen: 'Schaden', eile: 'eilig' }
  ];
  function auswerten(a) {
    var ja = [], eilig = false;
    FRAGEN.forEach(function (f) { if (a[f.id] === true) { ja.push(f); if (f.eilig) eilig = true; } });
    return { ja: ja, stufe: eilig ? 2 : (ja.length ? 1 : 0) };
  }

  if (typeof HW.station !== 'function') return;
  HW.station('dz_schichten', function (el, HW) {
    var pult = el.querySelector('.hw-pult'), SCHAU = pult.innerHTML;
    var zahl = HW.zahl(el.querySelector('[data-hw-zahl]'));
    var haus = HW.haus || { neigung: 38, ueberstand: 0.3 };
    var z = { stufe: START, wahl: -1, modus: 'aufbau', marken: [] };
    var zoll = null, fuehrung = null, tween = null;

    function mod(stufe, teilen) {
      return modell({ neigung: haus.neigung, ueberstand: Math.round(haus.ueberstand * 1000), stufe: stufe || z.stufe, teilen: teilen });
    }
    /* Neu laden, ohne den Blick des Besuchers zu verlieren (Drehung und Abstand bleiben) */
    function lade(b, m) { var bl = b.blick(); b.laden(m, { fahrt: false }); if (bl) b.blick(bl); marken(b); }

    /* Rote Kanten: im Aufbau die gewählte Schicht, im Dach-Check die Stelle der Frage bzw. alle Stellen mit „Ja“ */
    function marken(b) {
      b.gewaehlt(null, false);
      var liste = z.modus === 'aufbau' ? (z.wahl >= 0 ? [wahlInfo(z.wahl).id] : []) : z.marken;
      liste.forEach(function (g) { b.gewaehlt(g, true); });
    }
    function getippt(info, b) {
      if (b) b.waehle(null, { still: true });          // keine rote Füllung, nur die rote Kante über marken()
      if (!info || z.modus !== 'aufbau') return;
      var i = wahlIndex(info.gruppe);
      if (i >= 0) waehle(i, 'tippen');
    }
    var buehne = HW.buehne(el.querySelector('[data-hw-buehne]'),
      { label: 'Ecke eines Hauses mit gedämmtem Steildach, zur Hälfte aufgeschnitten', grundriss: false, rand: 1.0, onWahl: getippt },
      function (b) { if (tween) tween.stopp(); b.laden(mod(), { kamera: 'iso' }); marken(b); });

    /* Aufschneiden oder schließen: Für den Übergang wird das Modell an den Schnittstellen beider Stufen geteilt; Teile, die
       verschwinden, blenden aus, neue blenden ein (260 ms). Danach kommt das Modell nur mit den Schnitten der neuen Stufe,
       damit in den ganzen Flächen keine Nähte stehen. Bewegung aus: sofort die neue Stufe. */
    function umschalten(b, alt, neu) {
      if (tween) tween.stopp();
      if (HW.ruhig()) { lade(b, mod(neu)); return; }
      lade(b, mod(alt, [alt, neu]));
      var weg = function (t) { return t.lage != null && sichtbar(t, alt) && !sichtbar(t, neu); };
      var her = function (t) { return t.lage != null && !sichtbar(t, alt) && sichtbar(t, neu); };
      b.setze(her, { deckkraft: 0 }); b.zeige(her, true);
      var t0 = performance.now(), raf = 0, aus = false, tw;
      function stopp() { aus = true; if (raf) cancelAnimationFrame(raf); raf = 0; if (tween === tw) tween = null; }
      function ende() { if (aus) return; stopp(); lade(b, mod(neu)); }
      tween = tw = { stopp: stopp, ende: ende };
      raf = requestAnimationFrame(function takt(t) {
        if (aus) return;
        var p = Math.min(1, Math.max(0, (t - t0) / 260));
        b.setze(weg, { deckkraft: 1 - p }); b.setze(her, { deckkraft: p });
        if (p < 1) raf = requestAnimationFrame(takt); else { raf = 0; ende(); }
      });
    }
    function oeffne(stufe, quelle) {
      stufe = Math.max(1, Math.min(7, Math.round(stufe)));
      if (stufe === z.stufe) return false;
      var alt = z.stufe; z.stufe = stufe;
      buehne.tu(function (b) { umschalten(b, alt, stufe); });
      if (zoll && quelle !== 'zoll') zoll.setze(stufe);
      return true;
    }

    /* Teil 1: Erklärung, Liste, große Zahl */
    function ueberblick() {
      if (z.stufe <= 1) return '<p class="hw-st-dz_schichten-ename">Das Dach ist zu.</p><p>Zieh am Zollstock, dann geht es Schicht für Schicht auf.</p>';
      if (z.stufe < START) return '<p class="hw-st-dz_schichten-ename">Sieben Schichten.</p><p>Zieh weiter, dann siehst du alle. Oder tipp auf eine Schicht.</p>';
      return '<p class="hw-st-dz_schichten-ename">Sieben Schichten, von außen nach innen.</p><p>Tipp auf eine Schicht, dann steht hier, wofür sie da ist.</p>';
    }
    function zeigeWahl() {
      var erkl = pult.querySelector('[data-hw-dz_schichten-erkl]');
      if (erkl) {
        if (z.wahl < 0) erkl.innerHTML = ueberblick();
        else erkl.innerHTML = '<p class="hw-st-dz_schichten-ename">' + (z.wahl < 7 ? '<span class="hw-ziffern">' + (z.wahl + 1) + '</span> ' : '') +
          HW.esc(wahlInfo(z.wahl).name) + '</p><p>' + HW.esc(wahlInfo(z.wahl).satz) + '</p>';
      }
      Array.prototype.forEach.call(pult.querySelectorAll('[data-hw-dz_schichten-lage]'), function (k) {
        k.setAttribute('aria-pressed', +k.getAttribute('data-hw-dz_schichten-lage') === z.wahl ? 'true' : 'false');
      });
      if (z.modus !== 'aufbau') return;
      if (z.wahl >= 0 && z.wahl < 7) zahl.zeige(LAGEN[z.wahl].zahl, LAGEN[z.wahl].einheit, z.wahl === 6 ? 1 : 0);
      else if (z.wahl === 7) zahl.leer();
      else zahl.zeige(7, 'Schichten', 0);
    }
    function waehle(i, quelle) {
      z.wahl = i;
      if (i >= 0 && i < 7 && AB[i] > z.stufe) oeffne(AB[i], quelle);   // eine verdeckte Schicht in der Liste gewählt: bis zu ihr aufschneiden
      buehne.tu(marken);
      zeigeWahl();
    }
    function teil1() {
      z.modus = 'aufbau'; z.marken = [];
      var ort = pult.querySelector('[data-hw-dz_schichten-zoll]');
      zoll = ort ? HW.zollstock(ort, { name: 'Aufschneiden', min: 1, max: 7, schritt: 1, wert: z.stufe, einheit: 'von 7', nachkomma: 0, knopf: 1, teilung: 0.1 },
        function (w, info) {
          if (oeffne(w, 'zoll') || info.fertig) {
            if (z.wahl >= 0 && z.wahl < 7 && AB[z.wahl] > z.stufe) z.wahl = -1;   // gewählte Schicht ist wieder zugedeckt
            buehne.tu(marken); zeigeWahl();
          }
          if (info.fertig) HW.ereignis('Dachaufbau: aufgeschnitten', w + ' von 7', el);
        }) : null;
      zeigeWahl();
      buehne.tu(marken);
    }
    pult.addEventListener('click', function (e) {
      var k = e.target.closest('[data-hw-dz_schichten-lage]');
      if (k && pult.contains(k)) { waehle(+k.getAttribute('data-hw-dz_schichten-lage'), 'liste'); return; }
      if (e.target.closest('[data-hw-dz_schichten-aufbau]')) zumAufbau();
    });
    function zumAufbau() {
      pult.innerHTML = SCHAU;
      el.setAttribute('data-hw-schritt', 'schau'); el.removeAttribute('data-hw-frage');
      teil1();
      var h = pult.querySelector('[data-hw-dz_schichten-teil1] h3');
      if (h) { try { h.focus({ preventScroll: true }); } catch (x) { h.focus(); } }
      var r = el.querySelector('.hw-st-werk').getBoundingClientRect();
      if (r.top < -2 || r.top > window.innerHeight * 0.5) window.scrollTo({ top: window.scrollY + r.top, behavior: HW.ruhig() ? 'auto' : 'smooth' });
    }

    /* ---------- Teil 2: Dach-Check ---------- */
    function frageVon(id) { for (var i = 0; i < FRAGEN.length; i++) if (FRAGEN[i].id === id) return FRAGEN[i]; return null; }
    fuehrung = HW.fuehrung(el, {
      fragen: FRAGEN.map(function (f) { return { id: f.id, art: 'janein', frage: f.frage, hinweis: f.hinweis }; }),
      beiStart: function () {
        z.modus = 'check'; z.marken = []; zoll = null;
        if (tween) tween.ende();
        zahl.leer();
        buehne.tu(marken);
      },
      beiFrage: function (id) {
        var f = frageVon(id);
        z.marken = f && f.teil ? [f.teil] : [];
        buehne.tu(marken);
        if (id === FRAGEN[0].id) {   // von Frage 1 zurück zum Aufbau
          var reihe = pult.querySelector('.hw-frage-knoepfe');
          if (reihe && !reihe.querySelector('[data-hw-dz_schichten-aufbau]')) reihe.insertAdjacentHTML('afterbegin', '<button type="button" class="hw-knopf-still" data-hw-dz_schichten-aufbau>Zurück</button>');
        }
      },
      zettel: function (a) {
        var e = auswerten(a);
        z.marken = []; e.ja.forEach(function (f) { if (f.teil && z.marken.indexOf(f.teil) < 0) z.marken.push(f.teil); });
        buehne.tu(marken);
        HW.ereignis('Dach-Check: Ergebnis', ERGEBNIS[e.stufe].wort, el);
        return zettel(a, e);
      },
      beiZettel: function (seite) {
        if (seite !== 'vorn') return;
        var reihe = pult.querySelector('.hw-zettel-vorn .hw-zettel-knoepfe');
        if (!reihe) return;
        var std = reihe.querySelector('[data-hw-wende]');
        if (std && pult.querySelector('.hw-zettel-vorn [data-hw-dz_schichten-tat]')) std.style.display = 'none';
        if (!reihe.querySelector('[data-hw-dz_schichten-aufbau]')) reihe.insertAdjacentHTML('beforeend', '<button type="button" class="hw-knopf-still" data-hw-dz_schichten-aufbau>Zum Dachaufbau</button>');
      }
    });

    /* Zettel: Ergebnis, Skizze mit Markierungen, Antworten, Knopf des Kunden; hinten die Anfrage, wie sie ankommt */
    function skizze(e) {
      // Schnitt durch die Traufe wie auf einer Werkzeichnung: Kniestock, Sparren mit Dämmung (Wellenlinie), Bahn, Latten, Ziegel, Rinne
      var neig = Math.max(20, Math.min(55, Math.round(haus.neigung || 38))), a = neig * Math.PI / 180, si = Math.sin(a), co = Math.cos(a), tn = si / co;
      var E = [80, 150], BODEN = 198, L = Math.min(250, 108 / si, 236 / co), d = [co, -si], nv = [-si, -co];
      function pt(f, o) { return [E[0] + f * L * d[0] + o * nv[0], E[1] + f * L * d[1] + o * nv[1]]; }
      function xy(p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }
      function yU(x) { return (E[1] - (x - E[0]) * tn).toFixed(1); }
      function band(f0, f1, o0, o1, kl) { return '<path class="' + kl + '" d="M' + xy(pt(f0, o0)) + 'L' + xy(pt(f1, o0)) + 'L' + xy(pt(f1, o1)) + 'L' + xy(pt(f0, o1)) + 'Z"/>'; }
      function strich(f0, f1, o, kl) { return '<path class="' + kl + '" d="M' + xy(pt(f0, o)) + 'L' + xy(pt(f1, o)) + '"/>'; }
      var g = '', f, k, wx0 = E[0] + 24, wx1 = wx0 + 16, fw = (wx1 + 2 - E[0]) / (L * co);
      g += '<path class="linie" d="M12 ' + BODEN + 'H' + wx0 + 'M' + wx1 + ' ' + BODEN + 'H330"/>';
      g += '<path class="wand" d="M' + wx0 + ' ' + BODEN + 'V' + yU(wx0) + 'L' + wx1 + ' ' + yU(wx1) + 'V' + BODEN + 'Z"/>';
      g += strich(fw, 1, 0.8, 'fein');                                              // Gipsplatte
      g += strich(0, 1, 2.5, 'linie') + strich(0, 1, 19, 'linie');                  // Sparren
      var welle = 'M' + xy(pt(fw, 4.5));
      for (f = fw, k = 0; f < 1 - 5 / L; f += 5 / L, k++) welle += 'L' + xy(pt(f + 5 / L, k % 2 ? 4.5 : 17));
      g += '<path class="daemm" d="' + welle + '"/>';                               // Dämmung (Wellenlinie wie auf Plänen)
      g += strich(0, 1, 20.2, 'bahn');                                              // Unterdeckbahn
      g += band(0, 1, 20.9, 23.4, 'latte');                                         // Konterlatte (längs)
      for (f = 0.035; f < 0.985; f += 15 / L) g += band(f, f + 4.5 / L, 23.4, 26.6, 'latte');   // Traglatten im Schnitt
      var zg = '';
      for (f = -0.03; f < 0.97; f += 15 / L) zg += 'M' + xy(pt(f, 31)) + 'L' + xy(pt(f + 19 / L, 26.9));
      g += '<path class="ziegel" d="' + zg + '"/>';                                 // Ziegel, jeder liegt auf dem nächsten
      g += '<path class="linie" d="M' + xy(pt(0, 2.5)) + 'L' + xy(pt(0, 19)) + 'M' + xy(pt(1, 0.8)) + 'L' + xy(pt(1, 31)) + '"/>';
      var fu = pt(-0.03, 31), G = [fu[0] - 2, fu[1] + 14];
      g += '<path class="linie" d="M' + (G[0] - 8).toFixed(1) + ' ' + (G[1] - 1).toFixed(1) + 'a8 8 0 0 0 16 0"/>';   // Rinne
      // Dachneigung als blaue Maßangabe innen unter dem Dach
      var A = pt(0.8, 0), r = 30;
      g += '<path class="mass" d="M' + xy(A) + 'h' + (r + 14) + 'M' + (A[0] + r).toFixed(1) + ' ' + A[1].toFixed(1) + 'A' + r + ' ' + r + ' 0 0 0 ' + (A[0] + r * co).toFixed(1) + ' ' + (A[1] - r * si).toFixed(1) + '"/>';
      g += '<text class="mass-text" x="' + (A[0] + (r + 6) * Math.cos(a / 2) + 2).toFixed(1) + '" y="' + (A[1] + 14).toFixed(1) + '">' + neig + '°</text>';
      // Markierungen der Fragen mit „Ja“
      var orte = {
        ziegel: { p: pt(0.6, 29), t: pt(0.6, 52), anker: 'middle', text: 'Ziegel' },
        rinne: { p: G, t: [G[0] - 15, G[1] + 4], anker: 'end', text: 'Rinne' },
        decke: { p: pt(0.38, -10), t: pt(0.38, -33), anker: 'middle', text: 'Decke' }
      }, da = {}, namen = [];
      e.ja.forEach(function (q) { if (q.ort && !da[q.ort]) { da[q.ort] = 1; namen.push(orte[q.ort].text); } });
      Object.keys(da).forEach(function (q) {
        var o = orte[q];
        g += '<circle class="marke" cx="' + o.p[0].toFixed(1) + '" cy="' + o.p[1].toFixed(1) + '" r="12"/>';
        g += '<text class="marke-text" text-anchor="' + o.anker + '" x="' + o.t[0].toFixed(1) + '" y="' + (o.t[1] + 4).toFixed(1) + '">' + o.text + '</text>';
      });
      return '<svg class="hw-st-dz_schichten-skizze" viewBox="0 0 340 210" role="img" aria-label="Schnitt durch die Traufe mit Dachneigung ' + neig + ' Grad' +
        (namen.length ? '. Markiert: ' + namen.join(', ') : ', nichts markiert') + '.">' + g + '</svg>';
    }
    function zettel(a, e) {
      var erg = ERGEBNIS[e.stufe];
      var zeilen = FRAGEN.map(function (f) { return '<div><dt>' + HW.esc(f.kurz) + '</dt><dd>' + (a[f.id] ? 'Ja' : 'Nein') + '</dd></div>'; }).join('');
      var vorn =
        '<div><p class="hw-zettel-marke">Dein Ergebnis</p><h3>' + HW.esc(erg.wort) + '</h3></div>' +
        '<p class="hw-st-dz_schichten-ergtext">' + HW.esc(erg.text) + '</p>' +
        '<div class="hw-zettel-zeichnung">' + skizze(e) + '</div>' +
        '<dl class="hw-zeilen">' + zeilen + '</dl>' +
        (erg.knopf ? '<div class="hw-st-dz_schichten-tat" data-hw-dz_schichten-tat><button type="button" class="hw-knopf" data-hw-wende>' + HW.esc(erg.knopf) + '</button>' +
          '<p class="hw-hinweis">So sieht dein Kunde den Knopf. Tipp ihn an, dann siehst du, was bei dir ankommt.</p></div>' : '') +
        '<p class="hw-hinweis">25 Jahre und zwei Jahre sind Faustregeln. Fragen und Grenzen legt dein Betrieb fest.</p>';
      var hinten =
        '<dl class="hw-zeilen"><div><dt>Von</dt><dd>Jana Beispiel, 48485 Neuenkirchen</dd></div>' +
        '<div><dt>Anliegen</dt><dd>' + HW.esc(erg.anliegen) + '</dd></div>' +
        '<div><dt>Dach-Check</dt><dd>' + e.ja.length + ' von 6 Fragen mit Ja</dd></div>' +
        '<div><dt>Auffällig</dt><dd>' + (e.ja.length ? HW.esc(e.ja.map(function (f) { return f.kurz; }).join(', ')) : 'nichts') + '</dd></div>' +
        '<div><dt>Wie eilig</dt><dd>' + HW.esc(erg.eile) + '</dd></div>' +
        '<div><dt>Rückruf</dt><dd>werktags ab 17 Uhr</dd></div></dl>';
      return { vorn: vorn, hinten: hinten };
    }

    /* Das gemeinsame Haus der Seite: neue Dachneigung, neues Modell */
    if (HW.haus && HW.haus.beiAenderung) HW.haus.beiAenderung(function (h, geaendert) {
      if (!geaendert.neigung && !geaendert.ueberstand) return;
      buehne.tu(function (b) { if (tween) tween.stopp(); b.laden(mod()); marken(b); });   // neue Größe: Abstand passt sich an
    });

    teil1();
  });
})();
