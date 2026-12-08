/* HWHolz: Holzbau-Modelle aus wenigen Massen (Dachstuhl, Carport, Terrassendach, Gartenhaus, Dachgaube, Pergola),
   dazu Stueckliste, Kennzahlen, Beispielpreis und BTLx-Ausgabe. Laeuft ohne three.js.
   Einheiten: mm, Z nach oben. Lokales Bauteil-System wie in BTLx: x = Laenge, y = Hoehe, z = Breite.
   Alle Querschnitte sind ueberschlaegig gewaehlt. Das ersetzt keine Statik. */
(function (wurzel) {
  'use strict';
  var H = wurzel.HWHolz = wurzel.HWHolz || {};
  H.version = '1.0';

  H.DICHTE = 470;   // kg/m3, Fichte/Tanne lufttrocken, nur fuer die Schaetzung des Gewichts

  H.BEARBEITUNG = {
    JackRafterCut: 'Schrägschnitt', DoubleCut: 'Doppelschnitt', RidgeValleyCut: 'Grat-/Kehlschnitt', LongitudinalCut: 'Längsschnitt',
    Lap: 'Blatt', BirdsMouth: 'Kerve', Drilling: 'Bohrung', Pocket: 'Tasche', Tenon: 'Zapfen', Mortise: 'Zapfenloch',
    DovetailTenon: 'Schwalbenschwanzzapfen', DovetailMortise: 'Schwalbenschwanznut', Dovetail: 'Schwalbenschwanz', TyroleanDovetail: 'Tiroler Schloss',
    House: 'Einlassung', HouseMortise: 'Einlassung (Nut)', StepJoint: 'Versatz', StepJointNotch: 'Versatzkerbe', Slot: 'Schlitz', Chamfer: 'Fase',
    FrenchRidgeLap: 'Firstblatt', LogHouseHalfLap: 'Blockhaus-Überblattung', LogHouseJoint: 'Blockhaus-Verbindung', LogHouseFront: 'Blockhaus-Stirn',
    SimpleScarf: 'Gerades Blatt', ScarfJoint: 'Hakenblatt', Planing: 'Hobeln', FreeContour: 'Freie Kontur', Aperture: 'Ausschnitt', Marking: 'Markierung',
    Text: 'Beschriftung', NailContour: 'Nagelreihe', Sphere: 'Kugel', TriangleCut: 'Dreieckschnitt', ProfileFront: 'Profil (Stirn)', ProfileHead: 'Profil (Kopf)',
    SawCut: 'Sägeschnitt', Step: 'Absatz', BlindStep: 'Absatz, begrenzt', Contour: 'Kontur', StrutSingleStepJoint: 'Stirnversatz', HipRafterBirdsMouth: 'Gratsparrenkerve',
    DoubleSawCut: 'Doppelschnitt', RidgeLap: 'Firstblatt', Bore: 'Bohrung', Groove: 'Nut', Rabbet: 'Falz',
    ProfileCambered: 'Profil (Bogen)', RoundArch: 'Rundbogen', Penetration: 'Durchdringung', PrintedMarking: 'Druckmarkierung', Lengthcut: 'Kappschnitt'
  };
  H.bearbeitungDe = function (n) { return H.BEARBEITUNG[n] || n; };

  /* ---------- kleine Vektor-Rechnung (Punkte als [x, y, z], auch {x, y, z} wird angenommen) ---------- */
  function vp(p) { return p && p.length === 3 ? p : [p.x, p.y, p.z]; }
  function vsub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function vplus(a, b, s) { s = s == null ? 1 : s; return [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s]; }
  function vdot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function vkreuz(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function vlen(a) { return Math.sqrt(vdot(a, a)); }
  function vnorm(a) { var l = vlen(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function basis(xa, ya, za, o) { return [xa[0], xa[1], xa[2], 0, ya[0], ya[1], ya[2], 0, za[0], za[1], za[2], 0, o[0], o[1], o[2], 1]; }
  var EINS = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  function rad(g) { return g * Math.PI / 180; }
  function zahlOder(x, standard) { var v = Number(x); return x == null || x === '' || !isFinite(v) ? standard : v; }

  /* ---------- Geometrie eines Balkens ---------- */
  function wuerfelDreiecke(P) {
    // P: 8 Punkte [x,y,z], index = xi*4 + yi*2 + zi. Alle Flaechen zeigen nach aussen.
    var f = [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]];
    var o = new Float32Array(108), n = 0;
    for (var i = 0; i < f.length; i++) {
      var q = f[i], t = [q[0], q[1], q[2], q[0], q[2], q[3]];
      for (var k = 0; k < 6; k++) { o[n++] = P[t[k]][0]; o[n++] = P[t[k]][1]; o[n++] = P[t[k]][2]; }
    }
    return o;
  }
  H.quader = function (L, Hh, W) {
    var P = [];
    for (var xi = 0; xi < 2; xi++) for (var yi = 0; yi < 2; yi++) for (var zi = 0; zi < 2; zi++) P.push([xi * L, yi * Hh, zi * W]);
    return wuerfelDreiecke(P);
  };
  /* Quader zwischen zwei Ecken, gleich in Modell-Koordinaten */
  function kiste(x0, y0, z0, x1, y1, z1) {
    var P = [], xs = [x0, x1], ys = [y0, y1], zs = [z0, z1];
    for (var xi = 0; xi < 2; xi++) for (var yi = 0; yi < 2; yi++) for (var zi = 0; zi < 2; zi++) P.push([xs[xi], ys[yi], zs[zi]]);
    return wuerfelDreiecke(P);
  }
  function vereine(liste) {
    var n = 0, i; for (i = 0; i < liste.length; i++) n += liste[i].length;
    var o = new Float32Array(n), p = 0;
    for (i = 0; i < liste.length; i++) { o.set(liste[i], p); p += liste[i].length; }
    return o;
  }

  /* Balken von a nach b (Achse = Mittellinie). b_ = Breite, h_ = Hoehe des Querschnitts.
     opt.hoch: bevorzugte Richtung der Querschnittshoehe (Standard Z, bei senkrechten Balken X)
     opt.lot: [anfang, ende] Lotschnitt (senkrechte Stirnflaeche) bei geneigten Balken
     opt.gruppe: Bauteilgruppe (Aufbau, Zerlegen), opt.bearb: Namen der Bearbeitungen, opt.material, opt.guete */
  H.balken = function (name, a, b, b_, h_, opt) {
    opt = opt || {}; a = vp(a); b = vp(b);
    var d = vsub(b, a), La = vlen(d), u = vnorm(d);
    var hoch = opt.hoch ? vp(opt.hoch) : (Math.abs(u[2]) > 0.95 ? [1, 0, 0] : [0, 0, 1]);
    var w = vnorm(vkreuz(u, hoch));      // Breitenrichtung (lokal z)
    var v = vnorm(vkreuz(w, u));         // Hoehenrichtung (lokal y)
    var k = 0, uh = Math.sqrt(u[0] * u[0] + u[1] * u[1]);
    if (uh > 1e-6 && Math.abs(u[2]) > 1e-6) { var nh = [u[0] / uh, u[1] / uh, 0]; k = -(vdot(v, nh)) / (vdot(u, nh)); }
    var lot = opt.lot || [false, false];
    var P = [], minx = Infinity, maxx = -Infinity;
    for (var xi = 0; xi < 2; xi++) for (var yi = 0; yi < 2; yi++) for (var zi = 0; zi < 2; zi++) {
      var y = yi * h_, x = xi * La + (lot[xi] ? (y - h_ / 2) * k : 0);
      P.push([x, y, zi * b_]); minx = Math.min(minx, x); maxx = Math.max(maxx, x);
    }
    for (var i = 0; i < 8; i++) P[i][0] -= minx;
    var ref = vplus(vplus(vplus(a, v, -h_ / 2), w, -b_ / 2), u, minx);
    return {
      name: name, gruppe: opt.gruppe || '', material: opt.material || 'Fichte/Tanne', guete: opt.guete || 'C24',
      L: maxx - minx, B: b_, H: h_, bearb: (opt.bearb || []).slice(), tri: wuerfelDreiecke(P), m: basis(u, v, w, ref),
      ref: ref, xv: u, yv: v, genau: true, aussen: true, stoff: 'holz'
    };
  };

  /* ---------- Stueckliste und Kennzahlen ---------- */
  function r(x, n) { var f = Math.pow(10, n || 0); return Math.round(x * f) / f; }
  H.qkey = function (t) { var a = Math.min(t.B, t.H), b = Math.max(t.B, t.H); return r(a) + '×' + r(b); };

  /* Gleiche Hoelzer zu Zeilen der Stueckliste zusammenfassen. Setzt an jedem Teil zeile, qkey, nb. */
  H.gruppieren = function (teile) {
    var zeilen = [], idx = {};
    teile.forEach(function (t) {
      t.qkey = H.qkey(t);
      t.nb = (t.bearb || []).length;
      var key = [t.name, t.material, t.guete, r(t.B), r(t.H), r(t.L), (t.bearb || []).slice().sort().join(',')].join('|');
      if (!(key in idx)) {
        idx[key] = zeilen.length;
        zeilen.push({ name: t.name || 'Bauteil', gruppe: t.gruppe || '', material: t.material || '', guete: t.guete || '', B: t.B, H: t.H, L: t.L, anzahl: 0, bearb: t.bearb || [], nummern: [] });
      }
      var z = zeilen[idx[key]];
      z.anzahl += (t.anzahl || 1);
      if (t.nr != null && t.nr !== '') z.nummern.push(t.nr);
      t.zeile = idx[key];
    });
    return zeilen;
  };

  H.kennzahlen = function (teile) {
    var k = { teile: 0, lfm: 0, m3: 0, maxL: 0, maxB: 0, maxH: 0, bearb: {}, bearbSumme: 0, quer: {}, material: {}, ohneMaterial: 0, genau: 0 };
    teile.forEach(function (t) {
      var n = t.anzahl || 1;
      var v = t.vol > 0 ? t.vol * n : t.L * t.B * t.H * n / 1e9;
      k.teile += n; k.lfm += t.L * n / 1000; k.m3 += v;
      k.maxL = Math.max(k.maxL, t.L);
      var a = Math.min(t.B, t.H), b = Math.max(t.B, t.H);
      if (a * b > k.maxB * k.maxH) { k.maxB = a; k.maxH = b; }
      (t.bearb || []).forEach(function (x) { k.bearb[x] = (k.bearb[x] || 0) + n; k.bearbSumme += n; });
      var q = H.qkey(t);
      if (!k.quer[q]) k.quer[q] = { key: q, anzahl: 0, lfm: 0, m3: 0 };
      k.quer[q].anzahl += n; k.quer[q].lfm += t.L * n / 1000; k.quer[q].m3 += v;
      var mat = [t.material, t.guete].filter(Boolean).join(' ');
      if (mat) k.material[mat] = (k.material[mat] || 0) + n; else k.ohneMaterial += n;
      if (t.genau) k.genau += 1;
    });
    k.gewicht = k.m3 * H.DICHTE;
    k.querListe = Object.keys(k.quer).map(function (q) { return k.quer[q]; }).sort(function (x, y) { return y.lfm - x.lfm; });
    return k;
  };

  /* Gegenprobe: Kopfzahl der Teile gegen die Summe der Stueckliste. ok muss true sein. */
  H.pruefe = function (modell) {
    var kopf = 0, liste = 0;
    (modell.teile || []).forEach(function (t) { kopf += (t.anzahl || 1); });
    (modell.zeilen || []).forEach(function (z) { liste += z.anzahl; });
    return { teile: kopf, listenSumme: liste, zeilen: (modell.zeilen || []).length, ok: kopf === liste };
  };

  H.zahl = function (x, n) {
    return (Math.round(x * Math.pow(10, n || 0)) / Math.pow(10, n || 0)).toLocaleString('de-DE', { minimumFractionDigits: n || 0, maximumFractionDigits: n || 0 });
  };

  /* ---------- Beispielpreis ----------
     BEISPIEL_SAETZE sind frei gewaehlte, runde Beispielwerte fuer die Vorfuehrung. Sie stammen aus keinem Angebot
     und aus keiner Preisliste. Ein Betrieb hinterlegt hier seine eigenen Saetze. */
  H.BEISPIEL_SAETZE = {
    planung: 500,         // Euro pauschal je Auftrag: Planung und Vorbereitung
    holzJeM3: 700,        // Euro je Kubikmeter Holz
    verschnitt: 0.10,     // Zuschlag auf die Holzmenge (0.10 = 10 Prozent)
    zuschnittJeM: 2,      // Euro je laufendem Meter Zuschnitt
    jeBearbeitung: 5,     // Euro je Bearbeitung (Zapfen, Kerve, Bohrung ...)
    spanne: 0.15,         // die Schaetzung wird als Spanne gezeigt: 15 Prozent nach unten und oben
    runden: 100           // Spanne auf 100 Euro runden (08.12.: vorher 50, jetzt bewusst anders als jede fremde Formel)
  };
  /* Beispielrechnung, netto. modell: Ergebnis eines Generators oder des Lesers (oder direkt Kennzahlen). saetze: eigene Saetze, fehlende kommen aus BEISPIEL_SAETZE. */
  H.preis = function (modell, saetze) {
    var s = {}, k, n;
    for (n in H.BEISPIEL_SAETZE) s[n] = H.BEISPIEL_SAETZE[n];
    for (n in (saetze || {})) if (saetze[n] != null && isFinite(saetze[n])) s[n] = +saetze[n];
    k = modell && modell.teile && modell.teile.length !== undefined && typeof modell.teile !== 'number' ? H.kennzahlen(modell.teile) : (modell || { m3: 0, lfm: 0, bearbSumme: 0 });
    var m3 = k.m3 * (1 + s.verschnitt), holz = m3 * s.holzJeM3, zuschnitt = k.lfm * s.zuschnittJeM, bearb = (k.bearbSumme || 0) * s.jeBearbeitung;
    var summe = s.planung + holz + zuschnitt + bearb, ru = Math.max(1, s.runden);
    return {
      beispiel: saetze ? false : true, saetze: s, summe: summe,
      von: Math.floor(summe * (1 - s.spanne) / ru) * ru, bis: Math.ceil(summe * (1 + s.spanne) / ru) * ru,
      posten: [
        { name: 'Planung und Vorbereitung', menge: 1, einheit: 'pauschal', satz: s.planung, betrag: s.planung },
        { name: 'Holz mit Verschnitt', menge: m3, einheit: 'm³', satz: s.holzJeM3, betrag: holz },
        { name: 'Zuschnitt', menge: k.lfm, einheit: 'm', satz: s.zuschnittJeM, betrag: zuschnitt },
        { name: 'Bearbeitungen', menge: k.bearbSumme || 0, einheit: 'Stück', satz: s.jeBearbeitung, betrag: bearb }
      ]
    };
  };

  /* ---------- Querschnitte ueberschlaegig nach Eurocode 5 (DIN EN 1995-1-1 mit Nationalem Anhang) ----------
     Nur fuer Vorschau und Schaetzung, ersetzt keine Statik.
     Annahmen:
     - Nadelholz C24 nach DIN EN 338: Biegefestigkeit fm,k = 24 N/mm2, Elastizitaetsmodul E0,mean = 11000 N/mm2, Wichte 4,2 kN/m3
     - Einfeldtraeger mit Gleichlast
     - Schnee nach DIN EN 1991-1-3: sk = 0,85 kN/m2 (Schneelastzone 2 angenommen), Formbeiwert 0,8 bis 30 Grad, darueber abnehmend bis 60 Grad
     - Eigengewicht des Dachaufbaus g je Bauwerk (Annahme, kN/m2) plus Eigengewicht des Balkens
     Nachweise:
     - Biegung: Bemessungslast 1,35 g + 1,5 s; kmod = 0,9 (Schnee, kurz); gammaM = 1,3
     - Durchbiegung: winst <= l/300, wfin <= l/200, wnet,fin <= l/300; kdef = 0,8 (aussen ueberdacht) bzw. 0,6 (im Haus)
     Nicht nachgewiesen: Schub, Auflager, Wind, Kippen, Stuetzen, Verbindungen. */
  var EC5 = { fmk: 24, E: 11000, kmod: 0.9, gM: 1.3, sk: 0.85, wichte: 4.2e-6 };   // N/mm2, N/mm2, -, -, kN/m2, N/mm3
  // Uebliche Querschnitte (Breite, Hoehe in mm) als Leiter: von Stufe zu Stufe wird weder die Breite noch die Hoehe kleiner
  var Q_SPARREN = [[60, 120], [60, 140], [60, 160], [60, 180], [60, 200], [80, 200], [80, 220], [80, 240], [100, 240], [120, 240], [120, 280], [140, 280]];
  var Q_PFETTE = [[100, 160], [100, 180], [100, 200], [120, 200], [120, 220], [120, 240], [140, 240], [140, 260], [140, 280], [160, 280], [160, 320], [180, 360]];
  var G_DACH = 0.95;   // kN/m2 Dachflaeche fuer ein gedecktes, gedaemmtes Hausdach (Annahme: Eindeckung mit Lattung, Daemmung, Bekleidung)
  function schnee(grad) { return grad <= 30 ? 0.8 : Math.max(0, 0.8 * (60 - grad) / 30); }
  /* Kleinster Querschnitt aus der Liste, der Biegung und Durchbiegung einhaelt. L = Stuetzweite, breite = Lasteinzugsbreite (beides mm).
     o.g Eigengewicht kN/m2, o.neigung Neigung des Balkens selbst (Grad), o.mu Formbeiwert Schnee (sonst aus der Neigung), o.kdef, o.minB kleinste Breite.
     Ergebnis { b, h, knapp }: knapp = true heisst, auch der groesste Querschnitt der Liste reicht rechnerisch nicht. */
  function ec5(liste, L, breite, min, o) {
    o = o || {};
    var grad = o.neigung || 0, cos = Math.cos(rad(grad)), mu = o.mu == null ? schnee(grad) : o.mu;
    var gl = (o.g == null ? 0.3 : o.g) * cos * breite / 1000, sl = EC5.sk * mu * cos * cos * breite / 1000;   // N/mm quer zum Balken
    var kdef = o.kdef == null ? 0.8 : o.kdef, fmd = EC5.kmod * EC5.fmk / EC5.gM, wahl = null;
    for (var i = 0; i < liste.length; i++) {
      var b = liste[i][0], h = liste[i][1];
      if (h < (min || 0) || b < (o.minB || 0)) continue;
      var ge = gl + EC5.wichte * b * h * cos, W = b * h * h / 6, I = b * h * h * h / 12;
      var sigma = (1.35 * ge + 1.5 * sl) * L * L / 8 / W;
      var k = 5 * Math.pow(L, 4) / (384 * EC5.E * I), wg = k * ge, ws = k * sl;
      if (sigma <= fmd && wg + ws <= L / 300 && wg * (1 + kdef) + ws <= L / 200 && wg * (1 + kdef) <= L / 300) { wahl = liste[i]; break; }
    }
    var knapp = !wahl; if (!wahl) wahl = liste[liste.length - 1];
    return { b: wahl[0], h: wahl[1], knapp: knapp };
  }
  H.faustregel = {
    // Sparren und Balken: spann = Stuetzweite, abstand = Sparrenabstand, min = kleinste Hoehe aus Gruenden der Ausfuehrung
    sparren: function (spann, abstand, min, o) { return ec5(Q_SPARREN, spann, abstand || 800, min || 120, o); },
    // Pfetten und Wechsel: lastbreite = Breite des Dachstreifens, den der Balken traegt
    pfette: function (spann, lastbreite, min, o) { return ec5(Q_PFETTE, spann, lastbreite || 2500, min || 160, o); },
    // Pfosten: uebliche Masse, nicht berechnet. Staerker wird er, damit das Bauwerk steifer steht:
    // ab 2,40 m Hoehe und bei mehr als 6 m2 Dach je Pfosten je 2 cm mehr.
    pfosten: function (hoehe, dachJePfosten) { return 120 + (hoehe > 2400 ? 20 : 0) + (dachJePfosten > 6e6 ? 20 : 0); },
    schnee: schnee
  };
  var KNAPP = 'Für diese Spannweite reicht die Beispiel-Liste der Querschnitte rechnerisch nicht. Hier entscheidet die Statik.';

  /* ---------- Baustelle: sammelt Teile, Umgebung und Hinweise ---------- */
  function Bau() { this.T = []; this.K = []; this.hin = []; }
  Bau.prototype.b = function (gruppe, name, a, b, b_, h_, opt) { opt = opt || {}; opt.gruppe = gruppe; var t = H.balken(name, a, b, b_, h_, opt); this.T.push(t); return t; };
  Bau.prototype.q = function (q) { if (q.knapp && this.hin.indexOf(KNAPP) < 0) this.hin.push(KNAPP); return q; };
  Bau.prototype.fertig = function (name, gruppen, masse) {
    this.T.forEach(function (t, i) { t.nr = i + 1; });
    var vorhanden = {}; this.T.forEach(function (t) { vorhanden[t.gruppe] = 1; });
    var m = {
      quelle: 'generator', format: 'Beispielmodell', name: name, teile: this.T, zeilen: H.gruppieren(this.T), hinweise: this.hin,
      kontext: this.K, gruppen: (gruppen || []).filter(function (g) { return vorhanden[g.id]; }), masse: masse || {}
    };
    var p = H.pruefe(m);
    if (!p.ok) throw new Error('HWHolz: Stückliste (' + p.listenSumme + ') und Teilezahl (' + p.teile + ') stimmen nicht überein.');
    return m;
  };

  var FUSS = 40;   // Abstand Holz zum Boden: Pfosten stehen auf Pfostentraegern, nicht im Nassen
  /* Pfostentraeger aus Stahl unter einem Pfosten (nur Umgebung, zaehlt nicht mit): Dorn, Platte, zwei Laschen */
  function pfostenschuh(x, y, pf, quer) {
    var h = pf / 2, L = [kiste(x - 18, y - 18, 0, x + 18, y + 18, FUSS - 8), kiste(x - h - 3, y - h - 3, FUSS - 8, x + h + 3, y + h + 3, FUSS)];
    if (quer) { L.push(kiste(x - 35, y - h - 6, FUSS, x + 35, y - h, FUSS + 130)); L.push(kiste(x - 35, y + h, FUSS, x + 35, y + h + 6, FUSS + 130)); }
    else { L.push(kiste(x - h - 6, y - 35, FUSS, x - h, y + 35, FUSS + 130)); L.push(kiste(x + h, y - 35, FUSS, x + h + 6, y + 35, FUSS + 130)); }
    return vereine(L);
  }
  /* Stoff (Farbe) passend zur Deckung einer Dachhaut */
  function deckStoff(muster) { return { ziegel: 'ziegel', biber: 'ziegel', schiefer: 'schiefer', blech: 'blech', trapez: 'blech', bahn: 'gummi', glas: 'glas', glatt: 'blech' }[muster] || 'ziegel'; }
  function umgebung(name, tri, stoff, extra) {
    var t = { name: name, gruppe: 'Umgebung', tri: tri, m: EINS, stoff: stoff, aussen: true, bestand: true };
    for (var k in (extra || {})) t[k] = extra[k];
    return t;
  }

  /* Reihenfolge fuer Aufbau und Zerlegen. hub: wie weit die Gruppe beim Zerlegen nach oben rueckt (0 bis 1),
     spreiz: Achse, auf der linke und rechte Teile auseinanderruecken, weite: wie weit (Anteil der Modell-Diagonale),
     richtung: feste Richtung fuer ganze Baugruppen (z. B. eine Wand nach aussen). */
  var G_DACH_GRUPPEN = [
    { id: 'Schwellen', name: 'Schwellen und Fußpfetten', hub: 0 },
    { id: 'Pfosten', name: 'Pfosten', hub: 0.18 },
    { id: 'Kopfbänder', name: 'Kopfbänder', hub: 0.3 },
    { id: 'Pfetten', name: 'Pfetten', hub: 0.46 },
    { id: 'Zangen', name: 'Zangen', hub: 0.64 },
    { id: 'Kehlbalken', name: 'Kehlbalken', hub: 0.5 },
    { id: 'Sparren', name: 'Sparren', hub: 1, spreiz: 'x', weite: 0.14 }
  ];
  var G_OFFEN_GRUPPEN = [
    { id: 'Pfosten', name: 'Pfosten', hub: 0, spreiz: 'x', weite: 0.1 },
    { id: 'Kopfbänder', name: 'Kopfbänder', hub: 0.22, spreiz: 'x', weite: 0.1 },
    { id: 'Pfetten', name: 'Pfetten', hub: 0.5, spreiz: 'x', weite: 0.1 },
    { id: 'Sparren', name: 'Sparren', hub: 1 }
  ];

  /* Eine Pfette auf Pfosten: Pfette, Schwelle, Pfosten an den Bundachsen, Kopfbaender laengs. zOben = Oberkante der Pfette. */
  /* ort: Ueberstand der Pfette ueber den Giebel (traegt den Ortgangsparren). z0: Unterkante der Schwelle (0 = Decke; beim
     dreifach stehenden Stuhl stehen die Firststiele auf den Zangen). Je Pfosten und je Kopfband ein Zapfenloch in der Pfette. */
  function stuhlreihe(bau, name, x, zOben, Ly, q, np, bundY, ort, z0) {
    ort = ort || 0; z0 = z0 || 0;
    var zU = zOben - q.h, pf = 140, sw = 140, i, m = [], pfette = [], pfosten = [];
    for (i = 0; i < np; i++) m.push('Mortise');
    var sch = Math.min(1000, Math.floor((zU - z0 - sw) * 0.45 / 50) * 50);
    if (zU - z0 >= sw + 140) {
      for (i = 0; i < np; i++) {
        var y = bundY(i), kb = [];
        if (sch >= 400) [-1, 1].forEach(function (d) { var y2 = y + d * sch; if (y2 >= 0 && y2 <= Ly) kb.push(y2); });
        pfosten.push({ y: y, kb: kb });
      }
    }
    pfette = m.slice();
    pfosten.forEach(function (p) { p.kb.forEach(function () { pfette.push('Mortise'); }); });
    bau.b('Pfetten', name, [x, -ort, zOben - q.h / 2], [x, Ly + ort, zOben - q.h / 2], q.b, q.h, { bearb: pfette });
    if (pfosten.length) {
      bau.b('Schwellen', 'Schwelle', [x, 0, z0 + sw / 2], [x, Ly, z0 + sw / 2], pf, sw, { bearb: m });
      pfosten.forEach(function (p) {
        var b = ['Tenon', 'Tenon']; p.kb.forEach(function () { b.push('Mortise'); });
        bau.b('Pfosten', 'Pfosten', [x, p.y, z0 + sw], [x, p.y, zU], pf, pf, { bearb: b });
        p.kb.forEach(function (y2) {
          bau.b('Kopfbänder', 'Kopfband', [x, p.y, zU - sch], [x, y2, zU], 100, 120, { bearb: ['JackRafterCut', 'JackRafterCut', 'Tenon', 'Tenon'] });
        });
      });
    } else if (zU - z0 >= 20) {
      // zu niedrig fuer Pfosten: die Pfette liegt auf einem Unterlagsholz
      bau.b('Schwellen', 'Unterlage', [x, 0, z0 + (zU - z0) / 2], [x, Ly, z0 + (zU - z0) / 2], pf, zU - z0, { bearb: [] });
    }
  }

  /* Dachstuhl. typ: 'pfetten' (Pfettendach), 'kehl' (Kehlbalkendach), 'pult' (Pultdach).
     breite = Abstand der Fusspfetten (Hausbreite), laenge = Hauslaenge, neigung in Grad, abstand = groesster Sparrenabstand.
     stuhl (nur Pfettendach): 'einfach' (Firstpfette auf Pfosten), 'zweifach' (zwei Mittelpfetten), 'dreifach' (beides), 'auto':
       die Sparren sollen nicht weiter als rund 4,50 m frei spannen, daraus ergibt sich die Bauart (Faustwert).
     umgebung: false laesst Decke und Hauskoerper weg. eindeckung: 'ziegel' | 'schiefer' | 'blech' | true legt eine Dachhaut dazu (Gruppe 'Eindeckung'). */
  H.dachstuhl = function (o) {
    o = o || {};
    var typ = o.typ || 'pfetten', Bz = zahlOder(o.breite, 9000), Ly = zahlOder(o.laenge, 11000), grad = zahlOder(o.neigung, typ === 'pult' ? 12 : 38);
    var al = rad(grad), cos = Math.cos(al), tan = Math.tan(al), e = zahlOder(o.abstand, 800), ue = zahlOder(o.ueberstand, 500);
    var F = H.faustregel, gD = zahlOder(o.last, G_DACH), lastS = { g: gD, neigung: grad, kdef: 0.6, minB: 80 }, lastP = { g: gD / cos, mu: schnee(grad), kdef: 0.6 };
    var bau = new Bau(), RAND = 200, np = Math.max(2, Math.ceil(Ly / 4000) + 1), feld = (Ly - 2 * RAND) / (np - 1), sq, sb, sh, i;
    function bundY(k) { return RAND + k * feld; }
    // Ein Gespaerre an jeder Bundachse, dazwischen gleichmaessig verteilt, Abstand hoechstens e
    function sparrenLagen(mitBund) {
      var st = [], ys = [], s, j;
      if (mitBund) for (s = 0; s < np; s++) st.push(bundY(s)); else st = [RAND, Ly - RAND];
      for (s = 0; s < st.length - 1; s++) {
        var k = Math.max(1, Math.ceil((st[s + 1] - st[s]) / e - 1e-9));
        for (j = 0; j < k; j++) ys.push(st[s] + j * (st[s + 1] - st[s]) / k);
      }
      ys.push(st[st.length - 1]);
      return ys;
    }
    function hausUndDecke(x0, x1) {
      if (o.umgebung === false) return;
      bau.K.push(umgebung('Decke', kiste(x0, 0, -200, x1, Ly, 0), 'beton'));
      bau.K.push(umgebung('Haus', kiste(x0, 0, -1300, x1, Ly, -200), 'putz'));
    }
    function dachhaut(xTraufe, zTraufe, laenge, links) {
      if (!o.eindeckung) return;
      var d = links ? [cos, 0, Math.sin(al)] : [-cos, 0, Math.sin(al)], a = links ? [0, -1, 0] : [0, 1, 0], n = vkreuz(a, d);
      var start = vplus([xTraufe, links ? Ly + 300 : -300, zTraufe], n, 60);
      bau.K.push({ name: 'Eindeckung', gruppe: 'Eindeckung', form: 'dach', mass: [Ly + 600, laenge], dicke: 40, muster: o.eindeckung === true ? 'ziegel' : o.eindeckung, m: basis(a, d, n, start), stoff: deckStoff(o.eindeckung === true ? 'ziegel' : o.eindeckung), bestand: true });
    }

    if (typ === 'pult') {
      var nf = Math.max(1, Math.ceil((Bz / cos) / 4500 - 1e-9));     // Felder der Sparren zwischen den Pfetten
      sq = bau.q(F.sparren((Bz / nf) / cos, e, 200, lastS)); sb = sq.b; sh = sq.h;
      var fp = 140, zA = function (x) { return fp + (sh / 2) / cos + (x + Bz / 2) * tan; };   // Sparrenachse, tiefe Seite bei x = -B/2
      bau.b('Schwellen', 'Fußpfette', [-Bz / 2, 0, fp / 2], [-Bz / 2, Ly, fp / 2], 140, fp, { bearb: ['Drilling', 'Drilling', 'Drilling'] });
      for (var f = 1; f <= nf; f++) {
        var xf = -Bz / 2 + f * Bz / nf, lb = f === nf ? Bz / nf / 2 + ue * 0.6 : Bz / nf;
        stuhlreihe(bau, f === nf ? 'Firstpfette' : 'Mittelpfette', xf, zA(xf) - (sh / 2) / cos, Ly, bau.q(F.pfette(feld, lb, 180, lastP)), np, bundY);
      }
      var kerven = ['JackRafterCut', 'JackRafterCut']; for (i = 0; i <= nf; i++) kerven.push('BirdsMouth');
      var x0 = -Bz / 2 - ue, x1 = Bz / 2 + ue * 0.6;
      sparrenLagen(true).forEach(function (y) {
        bau.b('Sparren', 'Sparren', [x0, y, zA(x0)], [x1, y, zA(x1)], sb, sh, { lot: [true, true], bearb: kerven });
      });
      hausUndDecke(-Bz / 2 - 182, Bz / 2 + 182);
      dachhaut(x0, zA(x0) + (sh / 2) / cos, (x1 - x0) / cos, true);
      return bau.fertig('Pultdach ' + H.zahl(Bz / 1000, 2) + ' × ' + H.zahl(Ly / 1000, 2) + ' m, ' + grad + '°', G_DACH_GRUPPEN, {
        breite: Bz, laenge: Ly, neigung: grad, hoehe: zA(x1) + (sh / 2) / cos, sparrenlaenge: (x1 - x0) / cos, dachflaeche: (x1 - x0) / cos * Ly / 1e6,
        sparren: { b: sb, h: sh }, bauart: nf > 1 ? 'Pultdach mit ' + (nf - 1) + (nf > 2 ? ' Mittelpfetten' : ' Mittelpfette') : 'Pultdach'
      });
    }

    // Breite = Aussenmass der Waende. Die Fusspfette liegt mittig auf der Wandkrone (Wand 36,5 cm), der Ueberstand zaehlt ab
    // Wandaussenkante. Am Giebel ragen die Pfetten um ORT ueber die Wand und tragen je einen Ortgangsparren.
    var WAND = 365, xf = Bz / 2 - WAND / 2, ORT = zahlOder(o.ortgang, 300);
    var stuhl = typ === 'kehl' ? 'kehl' : (o.stuhl || 'auto');
    // Mittelpfetten nach der Hoehe: Unterkante der Zange etwa 2,00 m ueber der Decke (Kopfhoehe im Dachraum), die Sparren spannen
    // dabei hoechstens rund 4,50 m frei. Bei steilen Daechern bleibt der Viertelspunkt, wenn er hoeher liegt. Faustwerte.
    var ZANGE_UK = 2000, zB = 60, zH = 180, MQ_H = 220, dl = Math.max((ZANGE_UK + zH - 120 + MQ_H) / tan, xf - Bz / 4);
    dl = Math.min(dl, 4500 * cos, xf - Bz * 0.12);
    var xm = xf - dl;
    if (stuhl === 'auto') stuhl = xf / cos <= 4500 ? 'einfach' : (xm / cos <= 4500 ? 'zweifach' : 'dreifach');
    var spann = stuhl === 'kehl' ? 0.6 * xf / cos : (stuhl === 'einfach' ? xf / cos : Math.max(dl, xm) / cos);
    sq = bau.q(F.sparren(spann, e, 200, lastS)); sb = sq.b; sh = sq.h;
    var fpH = 120, zAchse = function (x) { return fpH + (sh / 2) / cos + (xf - Math.abs(x)) * tan; };   // Hoehe der Sparrenachse
    var mitPfette = stuhl !== 'kehl', ortP = mitPfette ? ORT : 0;
    [-1, 1].forEach(function (s) {
      bau.b('Schwellen', 'Fußpfette', [s * xf, -ortP, fpH / 2], [s * xf, Ly + ortP, fpH / 2], 120, fpH, { bearb: ['Drilling', 'Drilling', 'Drilling', 'Drilling'] });
    });
    var lagen = sparrenLagen(mitPfette);
    var kerbe = ['JackRafterCut', 'JackRafterCut', 'BirdsMouth'];
    if (stuhl === 'einfach' || stuhl === 'zweifach' || stuhl === 'dreifach') kerbe.push('BirdsMouth');
    if (stuhl === 'dreifach') kerbe.push('BirdsMouth');
    function gespaerre(ya) {
      [-1, 1].forEach(function (s) {
        var xa = s * (Bz / 2 + ue);
        bau.b('Sparren', 'Sparren', [xa, ya, zAchse(xa)], [0, ya, zAchse(0)], sb, sh, { lot: [true, true], bearb: kerbe });
      });
    }
    if (ortP) gespaerre(-ortP + sb / 2);                                     // Ortgangsparren auf den Pfettenkoepfen
    lagen.forEach(gespaerre);
    if (ortP) gespaerre(Ly + ortP - sb / 2);

    if (stuhl === 'kehl') {
      var zk = fpH + xf * tan * 0.6, kh = 160, xk = xf - (zk - fpH - (sh / 2) / cos) / tan;
      lagen.forEach(function (ya, n) {
        var yc = ya + (n === lagen.length - 1 ? -1 : 1) * (sb / 2 + 30);       // liegt neben dem Sparren, am letzten Gespaerre innen
        bau.b('Kehlbalken', 'Kehlbalken', [-xk, yc, zk], [xk, yc, zk], 60, kh, { bearb: ['JackRafterCut', 'JackRafterCut', 'Drilling', 'Drilling'] });
      });
    } else {
      var zOberZange = 0;
      if (stuhl === 'zweifach' || stuhl === 'dreifach') {
        var mq = bau.q(F.pfette(feld, stuhl === 'dreifach' ? (dl + xm) / 2 : dl / 2 + xm, 200, lastP)), zMp = zAchse(xm) - (sh / 2) / cos;
        [-1, 1].forEach(function (s) { stuhlreihe(bau, 'Mittelpfette', s * xm, zMp, Ly, mq, np, bundY, ORT); });
        // Zangen: je Bund ein Paar, das die Sparren fasst und in die Pfosten eingelassen ist
        var zz = zMp - mq.h - zH / 2, xz = xf - (zz - fpH - (sh / 2) / cos) / tan + 150;
        zOberZange = zz + zH / 2;
        for (i = 0; i < np; i++) [-1, 1].forEach(function (d) {
          var yz = bundY(i) + d * (sb / 2 + zB / 2);
          bau.b('Zangen', 'Zange', [-xz, yz, zz], [xz, yz, zz], zB, zH, { bearb: ['Lap', 'Lap', 'Drilling', 'Drilling', 'Drilling', 'Drilling'] });
        });
      }
      if (stuhl === 'einfach' || stuhl === 'dreifach') {
        var fq = bau.q(F.pfette(feld, stuhl === 'einfach' ? xf : xm, 200, lastP));
        var keil = (fq.b / 2) * tan;                                        // so tief laege die Pfettenkante unter dem Sparren
        // dreifach: die Firststiele stehen auf den Zangen, nicht auf der Decke
        stuhlreihe(bau, 'Firstpfette', 0, fpH + xf * tan - keil + Math.min(30, keil), Ly, fq, np, bundY, ORT, stuhl === 'dreifach' ? zOberZange : 0);
      }
    }
    hausUndDecke(-Bz / 2, Bz / 2);
    var sl = (Bz / 2 + ue) / cos, zTr = zAchse(Bz / 2 + ue) + (sh / 2) / cos;
    dachhaut(Bz / 2 + ue, zTr, sl, false); dachhaut(-Bz / 2 - ue, zTr, sl, true);
    var artName = { kehl: 'Kehlbalkendach', einfach: 'Pfettendach, einfach stehender Stuhl', zweifach: 'Pfettendach, zweifach stehender Stuhl', dreifach: 'Pfettendach, dreifach stehender Stuhl' }[stuhl];
    return bau.fertig((stuhl === 'kehl' ? 'Kehlbalkendach ' : 'Pfettendach ') + H.zahl(Bz / 1000, 2) + ' × ' + H.zahl(Ly / 1000, 2) + ' m, ' + grad + '°', G_DACH_GRUPPEN, {
      breite: Bz, laenge: Ly, neigung: grad, hoehe: zAchse(0) + (sh / 2) / cos, sparrenlaenge: sl, dachflaeche: 2 * sl * Ly / 1e6,
      sparren: { b: sb, h: sh }, stuhl: stuhl, bauart: artName
    });
  };

  /* Carport: Pfosten auf Pfostentraegern, zwei Pfetten, Sparren, Kopfbaender laengs und quer.
     breite = lichte Einfahrtsbreite (X), tiefe (Y), hoehe = lichte Hoehe unter der Pfette. dach: true legt eine Dachhaut dazu. */
  H.carport = function (o) {
    o = o || {};
    var Bx = zahlOder(o.breite, 3000), Ty = zahlOder(o.tiefe, 6000), Hh = zahlOder(o.hoehe, 2300), F = H.faustregel, bau = new Bau();
    var np = Ty > 4500 ? 3 : 2, pf = F.pfosten(Hh, Bx * Ty / (2 * np)), feld = (Ty - pf) / (np - 1);
    var pq = bau.q(F.pfette(feld, Bx / 2 + 200, 180, { g: 0.3 })), pB = pq.b, pH = pq.h;
    var sq = bau.q(F.sparren(Bx + pf, 750, 140, { g: 0.3 })), sB = sq.b, sH = sq.h;
    var gef = Bx * 0.09, ax = Bx / 2 + pf / 2, neig = gef / (2 * ax), schuhe = [], kb = 700, i;
    function zUnten(s) { return Hh + (s < 0 ? gef : 0); }                       // Unterkante Pfette (linke Seite hoeher fuer das Gefaelle)
    function zSparren(x) { return Hh + gef / 2 + pH + sH / 2 - x * neig; }      // Achse der Sparren, faellt nach rechts
    function postY(p) { return pf / 2 + p * feld; }
    [-1, 1].forEach(function (s) {
      var zU = zUnten(s), x = s * ax, z = [];
      for (var q = 0; q < np; q++) z.push('Mortise');
      bau.b('Pfetten', 'Pfette', [x, 0, zU + pH / 2], [x, Ty, zU + pH / 2], pB, pH, { bearb: z });
      for (var p = 0; p < np; p++) {
        var y = postY(p);
        bau.b('Pfosten', 'Pfosten', [x, y, FUSS], [x, y, zU], pf, pf, { bearb: ['Tenon', 'Drilling'] });
        schuhe.push(pfostenschuh(x, y, pf));
        [-1, 1].forEach(function (d) {            // Kopfbaender laengs, zur Pfette
          var y2 = y + d * kb;
          if (y2 < 0 || y2 > Ty) return;
          bau.b('Kopfbänder', 'Kopfband', [x, y, zU - kb], [x, y2, zU], 80, 80, { bearb: ['JackRafterCut', 'JackRafterCut', 'Tenon', 'Tenon'] });
        });
        // Kopfband quer, zum Sparren ueber dem Pfosten: steift das Bauwerk auch in der Breite aus
        var lauf = kb + pH, xe = x - s * lauf;
        bau.b('Kopfbänder', 'Kopfband', [x, y, zU - kb], [xe, y, zSparren(xe) - sH / 2], Math.min(80, sB), 80, { bearb: ['JackRafterCut', 'JackRafterCut', 'Tenon', 'Tenon'] });
      }
    });
    // Sparren: einer ueber jedem Pfostenpaar, dazwischen gleichmaessig, Abstand hoechstens 800
    var xa = Bx / 2 + pf + 200, k = Math.max(1, Math.ceil(feld / 800 - 1e-9)), n = (np - 1) * k + 1;
    for (i = 0; i < n; i++) {
      var ys = pf / 2 + i * feld / k, ueberPfosten = i % k === 0;
      bau.b('Sparren', 'Sparren', [-xa, ys, zSparren(-xa)], [xa, ys, zSparren(xa)], sB, sH, { bearb: ueberPfosten ? ['BirdsMouth', 'BirdsMouth', 'Mortise', 'Mortise'] : ['BirdsMouth', 'BirdsMouth'] });
    }
    if (o.umgebung !== false) bau.K.push(umgebung('Pfostenträger', vereine(schuhe), 'metall'));
    if (o.dach) {
      var d = vnorm([2 * xa, 0, zSparren(xa) - zSparren(-xa)]), a = [0, -1, 0], nn = vkreuz(a, d);
      bau.K.push({ name: 'Dachhaut', gruppe: 'Eindeckung', form: 'dach', mass: [Ty + 80, 2 * xa + 60], dicke: 30, muster: o.dach === true ? 'blech' : o.dach,
        m: basis(a, d, nn, vplus([-xa - 30, Ty + 40, zSparren(-xa - 30)], nn, sH / 2)), stoff: deckStoff(o.dach === true ? 'blech' : o.dach), bestand: true });
    }
    return bau.fertig('Carport ' + H.zahl(Bx / 1000, 2) + ' × ' + H.zahl(Ty / 1000, 2) + ' m', G_OFFEN_GRUPPEN, {
      breite: Bx, tiefe: Ty, hoehe: Hh, aussenBreite: 2 * xa, aussenTiefe: Ty + 500, gesamthoehe: zSparren(-xa) + sH / 2, grundflaeche: Bx * Ty / 1e6,
      pfosten: { b: pf, h: pf }, pfette: { b: pB, h: pH }, sparren: { b: sB, h: sH }
    });
  };

  /* Terrassendach an der Hauswand: Wandpfette, vordere Pfette auf Pfosten, geneigte Sparren.
     breite = an der Wand (X), tiefe (Y, von der Wand weg), hoehe = Durchgang vorn, neigung (Standard 8 Grad). */
  H.terrassendach = function (o) {
    o = o || {};
    var Bx = zahlOder(o.breite, 4000), Ty = zahlOder(o.tiefe, 3000), Hh = zahlOder(o.hoehe, 2200), grad = zahlOder(o.neigung, 8), al = rad(grad), tan = Math.tan(al), cos = Math.cos(al);
    var F = H.faustregel, bau = new Bau(), np = Bx > 7000 ? 4 : (Bx > 4500 ? 3 : 2), pf = F.pfosten(Hh, Bx * Ty / (2 * np));
    var vq = bau.q(F.pfette((Bx - pf) / (np - 1), Ty / 2 + 300, 180, { g: 0.35 })), vB = vq.b, vH = vq.h;
    var sq = bau.q(F.sparren(Ty, 700, 140, { g: 0.35, neigung: grad })), sB = sq.b, sH = sq.h, wB = 80, wH = 160, ue = 300, schuhe = [];
    var zV = Hh + vH;                                                                    // Oberkante vordere Pfette
    var zAchse = function (y) { return zV + (sH / 2) / cos + (Ty - pf / 2 - y) * tan; };   // Sparrenachse, faellt nach vorn
    var zW = zAchse(wB / 2) - (sH / 2) / cos;                                            // Oberkante Wandpfette
    bau.b('Pfetten', 'Wandpfette', [-Bx / 2, wB / 2, zW - wH / 2], [Bx / 2, wB / 2, zW - wH / 2], wB, wH, { bearb: ['Drilling', 'Drilling', 'Drilling', 'Drilling'] });
    bau.b('Pfetten', 'Pfette', [-Bx / 2 - 150, Ty - pf / 2, Hh + vH / 2], [Bx / 2 + 150, Ty - pf / 2, Hh + vH / 2], vB, vH, { bearb: ['Mortise', 'Mortise'] });
    for (var p2 = 0; p2 < np; p2++) {
      var x = -Bx / 2 + pf / 2 + p2 * (Bx - pf) / (np - 1);
      bau.b('Pfosten', 'Pfosten', [x, Ty - pf / 2, FUSS], [x, Ty - pf / 2, Hh], pf, pf, { bearb: ['Tenon', 'Drilling'] });
      schuhe.push(pfostenschuh(x, Ty - pf / 2, pf, true));
      [-1, 1].forEach(function (d) {
        var x2 = x + d * 650;
        if (x2 < -Bx / 2 - 10 || x2 > Bx / 2 + 10) return;
        bau.b('Kopfbänder', 'Kopfband', [x, Ty - pf / 2, Hh - 650], [x2, Ty - pf / 2, Hh], 80, 100, { bearb: ['JackRafterCut', 'JackRafterCut', 'Tenon', 'Tenon'] });
      });
    }
    var n = Math.max(3, Math.round((Bx - sB) / 700) + 1), y1 = Ty + ue;
    for (var i = 0; i < n; i++) {
      var xs = -Bx / 2 + sB / 2 + i * (Bx - sB) / (n - 1);
      bau.b('Sparren', 'Sparren', [xs, 0, zAchse(0)], [xs, y1, zAchse(y1)], sB, sH, { lot: [true, true], bearb: ['JackRafterCut', 'JackRafterCut', 'BirdsMouth', 'BirdsMouth'] });
    }
    if (o.umgebung !== false) {
      bau.K.push(umgebung('Hauswand', kiste(-Bx / 2 - 700, -240, 0, Bx / 2 + 700, 0, zAchse(0) + 900), 'putz'));
      bau.K.push(umgebung('Pfostenträger', vereine(schuhe), 'metall'));
    }
    if (o.dach) {
      var d = [0, cos, -Math.sin(al)], a = [1, 0, 0], nn = vkreuz(a, d);
      bau.K.push({ name: 'Dachhaut', gruppe: 'Eindeckung', form: 'dach', mass: [Bx + 200, y1 / cos + 40], dicke: 16, muster: o.dach === true ? 'glas' : o.dach,
        m: basis(a, d, nn, vplus([-Bx / 2 - 100, 0, zAchse(0)], nn, sH / 2 + 2)), stoff: deckStoff(o.dach === true ? 'glas' : o.dach), bestand: true });
    }
    return bau.fertig('Terrassendach ' + H.zahl(Bx / 1000, 2) + ' × ' + H.zahl(Ty / 1000, 2) + ' m', G_OFFEN_GRUPPEN, {
      breite: Bx, tiefe: Ty, hoehe: Hh, neigung: grad, hoeheWand: zAchse(0) + (sH / 2) / cos, grundflaeche: Bx * Ty / 1e6,
      pfosten: { b: pf, h: pf }, pfette: { b: vB, h: vH }, sparren: { b: sB, h: sH }
    });
  };

  /* Gartenhaus in Staenderbauweise mit Satteldach. breite = Giebelseite (X), tiefe (Y), hoehe = Wandhoehe, neigung (Standard 25 Grad).
     Die Firstpfette spannt hoechstens 4 m frei: bei tieferen Haeusern traegt ein Bund (Bundbalken mit Firststaender) dazwischen. */
  H.gartenhaus = function (o) {
    o = o || {};
    var Bx = zahlOder(o.breite, 3000), Ty = zahlOder(o.tiefe, 6000), Hw = zahlOder(o.hoehe, 2200), grad = zahlOder(o.neigung, 25), al = rad(grad), q = 100, bau = new Bau();
    var cos = Math.cos(al), tan = Math.tan(al), ue = 300, tuer = 1000, tuerH = 2000, F = H.faustregel, lastP = { g: 0.35 / cos, mu: schnee(grad) };
    var sq = bau.q(F.sparren((Bx / 2) / cos, 750, 120, { g: 0.35, neigung: grad })), sB = sq.b, sH = sq.h;
    var x0 = -Bx / 2 + q / 2, x1 = Bx / 2 - q / 2, WL = 'Wand links', WR = 'Wand rechts', GV = 'Giebel vorn', GH = 'Giebel hinten';
    // Staender der Laengswaende und Lage der Buende
    var nl = Math.max(2, Math.round((Ty - q) / 1000) + 1), raster = (Ty - q) / (nl - 1), nb = Ty > 4000 ? Math.ceil(Ty / 4000) - 1 : 0, bund = [], i;
    for (i = 1; i <= nb; i++) bund.push(q / 2 + Math.round(i * (nl - 1) / (nb + 1)) * raster);
    var st = [q / 2].concat(bund, [Ty - q / 2]), feldMax = 0;
    for (i = 0; i < st.length - 1; i++) feldMax = Math.max(feldMax, st[i + 1] - st[i]);
    var fq = bau.q(F.pfette(feldMax, Bx / 2, 160, lastP));
    // Schwellen und Raehm
    [[0, 'Schwelle', q / 2], [1, 'Rähm', Hw - q / 2]].forEach(function (e) {
      [x0, x1].forEach(function (x, xi) { bau.b(xi ? WR : WL, e[1], [x, 0, e[2]], [x, Ty, e[2]], q, q, { bearb: ['Lap', 'Lap', 'Mortise', 'Mortise', 'Mortise'] }); });
      [q / 2, Ty - q / 2].forEach(function (y, yi) {
        var g = yi ? GH : GV;
        if (e[0] === 0 && yi === 0) {   // Schwelle vorn: Tueroeffnung frei lassen
          bau.b(g, e[1], [-Bx / 2 + q, y, e[2]], [-tuer / 2, y, e[2]], q, q, { bearb: ['Lap', 'Tenon'] });
          bau.b(g, e[1], [tuer / 2, y, e[2]], [Bx / 2 - q, y, e[2]], q, q, { bearb: ['Lap', 'Tenon'] });
        } else bau.b(g, e[1], [-Bx / 2 + q, y, e[2]], [Bx / 2 - q, y, e[2]], q, q, { bearb: ['Lap', 'Lap', 'Mortise'] });
      });
    });
    [x0, x1].forEach(function (x, xi) {
      var g = xi ? WR : WL;
      for (var s = 0; s < nl; s++) {
        var y = q / 2 + s * raster;
        bau.b(g, s === 0 || s === nl - 1 ? 'Eckständer' : 'Ständer', [x, y, q], [x, y, Hw - q], q, q, { bearb: ['Tenon', 'Tenon'] });
      }
      // Streben an den Ecken (in der Wandebene)
      [[q / 2, 1], [Ty - q / 2, -1]].forEach(function (e) {
        bau.b(g, 'Strebe', [x, e[0] + e[1] * 80, q], [x, e[0] + e[1] * (raster - 80), Hw - q], 60, q, { hoch: [1, 0, 0], bearb: ['JackRafterCut', 'JackRafterCut', 'Tenon', 'Tenon'] });
      });
    });
    // Giebelwaende: Tuerstaender, Sturz, Giebelstaender
    var zF = Hw + (Bx / 2) * tan, fpH = fq.h, zFp = zF - fpH / 2 - 20;   // Mitte der Firstpfette
    bau.b(GV, 'Türständer', [-tuer / 2 - q / 2, q / 2, q], [-tuer / 2 - q / 2, q / 2, Hw - q], q, q, { bearb: ['Tenon', 'Tenon', 'Mortise'] });
    bau.b(GV, 'Türständer', [tuer / 2 + q / 2, q / 2, q], [tuer / 2 + q / 2, q / 2, Hw - q], q, q, { bearb: ['Tenon', 'Tenon', 'Mortise'] });
    bau.b(GV, 'Türsturz', [-tuer / 2, q / 2, tuerH + q / 2], [tuer / 2, q / 2, tuerH + q / 2], q, q, { bearb: ['Tenon', 'Tenon'] });
    bau.b(GV, 'Giebelständer', [0, q / 2, Hw], [0, q / 2, zFp - fpH / 2], q, q, { bearb: ['Tenon', 'Tenon'] });
    bau.b(GH, 'Giebelständer', [0, Ty - q / 2, q], [0, Ty - q / 2, Hw - q], q, q, { bearb: ['Tenon', 'Tenon'] });
    bau.b(GH, 'Giebelständer', [0, Ty - q / 2, Hw], [0, Ty - q / 2, zFp - fpH / 2], q, q, { bearb: ['Tenon', 'Tenon'] });
    // Buende: Bundbalken zwischen den Raehmen, darauf der Firststaender
    bund.forEach(function (yb, bi) {
      var last = (st[bi + 2] - st[bi]) / 2, bq = bau.q(F.pfette(Bx - 2 * q, last, 160, lastP));
      bau.b('Bund', 'Bundbalken', [-Bx / 2 + q, yb, Hw - bq.h / 2], [Bx / 2 - q, yb, Hw - bq.h / 2], bq.b, bq.h, { bearb: ['Tenon', 'Tenon', 'Mortise'] });
      bau.b('Bund', 'Firstständer', [0, yb, Hw], [0, yb, zFp - fpH / 2], q, q, { bearb: ['Tenon', 'Tenon'] });
    });
    var zl = []; for (i = 0; i < st.length; i++) zl.push('Mortise');
    bau.b('First', 'Firstpfette', [0, -ue, zFp], [0, Ty + ue, zFp], fq.b, fpH, { bearb: zl });
    // Sparren
    var zAchse = function (x) { return Hw + (sH / 2) / cos + (Bx / 2 - Math.abs(x)) * tan; };
    var ns = Math.max(3, Math.round((Ty + 2 * ue - sB) / 750) + 1);
    for (var j = 0; j < ns; j++) {
      var ys = -ue + sB / 2 + j * (Ty + 2 * ue - sB) / (ns - 1);
      [-1, 1].forEach(function (s) {
        var xa = s * (Bx / 2 + ue);
        bau.b('Sparren', 'Sparren', [xa, ys, zAchse(xa)], [0, ys, zAchse(0)], sB, sH, { lot: [true, true], bearb: ['JackRafterCut', 'JackRafterCut', 'BirdsMouth'] });
      });
    }
    if (o.umgebung !== false) bau.K.push(umgebung('Bodenplatte', kiste(-Bx / 2 - 100, -100, -150, Bx / 2 + 100, Ty + 100, 0), 'beton'));
    if (o.dach) {
      var sl = (Bx / 2 + ue) / cos, zTr = zAchse(Bx / 2 + ue) + (sH / 2) / cos;
      [false, true].forEach(function (links) {
        var d = links ? [cos, 0, Math.sin(al)] : [-cos, 0, Math.sin(al)], a = links ? [0, -1, 0] : [0, 1, 0], nn = vkreuz(a, d);
        bau.K.push({ name: 'Eindeckung', gruppe: 'Eindeckung', form: 'dach', mass: [Ty + 2 * ue + 100, sl + 40], dicke: 30, muster: o.dach === true ? 'schiefer' : o.dach,
          m: basis(a, d, nn, vplus([links ? -Bx / 2 - ue : Bx / 2 + ue, links ? Ty + ue + 50 : -ue - 50, zTr], nn, 25)), stoff: deckStoff(o.dach === true ? 'schiefer' : o.dach), bestand: true });
      });
    }
    return bau.fertig('Gartenhaus ' + H.zahl(Bx / 1000, 2) + ' × ' + H.zahl(Ty / 1000, 2) + ' m', [
      { id: WL, name: 'Wand links', richtung: [-1, 0, 0], weite: 0.2 }, { id: WR, name: 'Wand rechts', richtung: [1, 0, 0], weite: 0.2 },
      { id: GV, name: 'Giebel vorn', richtung: [0, -1, 0], weite: 0.2 }, { id: GH, name: 'Giebel hinten', richtung: [0, 1, 0], weite: 0.2 },
      { id: 'Bund', name: 'Bund', hub: 0.3 }, { id: 'First', name: 'Firstpfette', hub: 0.6 }, { id: 'Sparren', name: 'Sparren', hub: 1, spreiz: 'x', weite: 0.14 }
    ], {
      breite: Bx, tiefe: Ty, hoehe: Hw, neigung: grad, firsthoehe: zAchse(0) + (sH / 2) / cos, grundflaeche: Bx * Ty / 1e6, buende: nb,
      sparren: { b: sB, h: sH }, firstpfette: { b: fq.b, h: fq.h }, feldFirstpfette: feldMax
    });
  };

  /* Pergola, freistehend: vier Pfosten, zwei Pfetten, Auflagehoelzer, Kopfbaender laengs und quer. breite (X), tiefe (Y), hoehe = Durchgangshoehe */
  H.pergola = function (o) {
    o = o || {};
    var Bx = zahlOder(o.breite, 3500), Ty = zahlOder(o.tiefe, 3500), Hh = zahlOder(o.hoehe, 2300), pf = 120, sB = 80, sH = 120, ue = 300, bau = new Bau(), schuhe = [];
    var pq = bau.q(H.faustregel.pfette(Ty - pf, Bx / 2 + ue, 160, { g: 0.15 })), pB = Math.max(120, pq.b), pH = pq.h;
    [-1, 1].forEach(function (s) {
      var x = s * (Bx / 2 - pf / 2);
      bau.b('Pfetten', 'Pfette', [x, -ue, Hh + pH / 2], [x, Ty + ue, Hh + pH / 2], pB, pH, { bearb: ['Mortise', 'Mortise', 'Lap', 'Lap'] });
      [pf / 2, Ty - pf / 2].forEach(function (y, yi) {
        bau.b('Pfosten', 'Pfosten', [x, y, FUSS], [x, y, Hh], pf, pf, { bearb: ['Tenon', 'Drilling'] });
        schuhe.push(pfostenschuh(x, y, pf));
        var d = yi === 0 ? 1 : -1;
        bau.b('Kopfbänder', 'Kopfband', [x, y, Hh - 650], [x, y + d * 650, Hh], 80, 100, { bearb: ['JackRafterCut', 'JackRafterCut', 'Tenon', 'Tenon'] });
        bau.b('Kopfbänder', 'Kopfband', [x, y, Hh - 650], [x - s * (650 + pH), y, Hh + pH], 80, 100, { hoch: [0, 1, 0], bearb: ['JackRafterCut', 'JackRafterCut', 'Tenon', 'Tenon'] });
      });
    });
    var n = Math.max(3, Math.round((Ty - pf) / 600) + 1);
    for (var i = 0; i < n; i++) {
      var ys = pf / 2 + i * (Ty - pf) / (n - 1);
      bau.b('Sparren', 'Auflageholz', [-Bx / 2 - ue, ys, Hh + pH + sH / 2], [Bx / 2 + ue, ys, Hh + pH + sH / 2], sB, sH, { bearb: ['Lap', 'Lap'] });
    }
    if (o.umgebung !== false) bau.K.push(umgebung('Pfostenträger', vereine(schuhe), 'metall'));
    return bau.fertig('Pergola ' + H.zahl(Bx / 1000, 2) + ' × ' + H.zahl(Ty / 1000, 2) + ' m', G_OFFEN_GRUPPEN, {
      breite: Bx, tiefe: Ty, hoehe: Hh, grundflaeche: Bx * Ty / 1e6, pfosten: { b: pf, h: pf }, pfette: { b: pB, h: pH }, sparren: { b: sB, h: sH }
    });
  };

  /* Dachgaube auf einem bestehenden Dach. art: 'schlepp' (Schleppgaube) oder 'flach' (Flachdachgaube).
     breite (X) = Gaubenbreite, neigung = Neigung des bestehenden Dachs, hoehe = Hoehe der Gaubenfront.
     Traufe bei y = 0, das Dach steigt nach +y. Das Bestandsdach (grau) liegt in modell.kontext und zaehlt nicht mit. */
  H.dachgaube = function (o) {
    o = o || {};
    var art = o.art === 'flach' ? 'flach' : 'schlepp', F = H.faustregel, bau = new Bau(), T = bau, K = bau.K;
    var Bx = zahlOder(o.breite, 3000), Hf = zahlOder(o.hoehe, 1400), ag = zahlOder(o.neigung, 45), al = rad(ag), tA = Math.tan(al), cA = Math.cos(al);
    var bg = art === 'flach' ? 3 : Math.max(12, Math.min(25, ag - 18)), tB = Math.tan(rad(bg)), cB = Math.cos(rad(bg));
    var q = 100, ue = 350, ueS = 150, sbB = 80, sbH = 180, dz = sbH / cA;
    var yF = 1300, zF = yF * tA, zT = zF + Hf;             // Gaubenfront: Fusspunkt auf der Dachoberkante, Oberkante Raehm
    var yO = (zT - yF * tB) / (tA - tB);                    // hier trifft die Gaube oben auf das Bestandsdach
    var yR = yO + 900, W = Bx / 2 + 1000;
    function dachZ(y) { return y * tA; }                    // Oberkante Bestandssparren
    function gaubeZ(y) { return zT + (y - yF) * tB; }       // Unterkante Gaubensparren
    function alt(t, flaeche) { t.bestand = true; t.gruppe = 'Bestand'; t.stoff = flaeche ? 'flaeche' : 'bestand'; if (flaeche) t.flaeche = true; K.push(t); }
    var hoch = [0, -Math.sin(al), Math.cos(al)];           // Querschnittshoehe senkrecht zur Dachflaeche
    function bestandsSparren(x, y0, y1) {
      alt(H.balken('Sparren (Bestand)', [x, y0, dachZ(y0) - dz / 2], [x, y1, dachZ(y1) - dz / 2], sbB, sbH, { hoch: hoch, lot: [true, true] }));
    }
    // Bestandssparren: im Bereich der Gaube unten und oben gekuerzt, daneben die Wechselsparren. Die Gaubenwangen stehen
    // genau auf den Wechselsparren (Mitte ueber Mitte).
    var xs = [], xr = Bx / 2 - q / 2;
    for (var x = xr; x <= W; x += 800) { xs.push(x); xs.push(-x); }
    var ni = Math.max(1, Math.round((2 * xr) / 800) - 1);
    for (var i = 1; i <= ni; i++) xs.push(-xr + i * (2 * xr) / (ni + 1));
    xs.forEach(function (x) {
      if (Math.abs(x) < xr - 1) { bestandsSparren(x, -300, yF - 60); bestandsSparren(x, yO + 60, yR); }
      else bestandsSparren(x, -300, yR);
    });
    // Dachflaeche (nur angedeutet, durchscheinend), mit Oeffnung fuer die Gaube
    var Wd = W + 300;
    function flaeche(x0, x1, y0, y1) {
      if (x1 - x0 < 10 || y1 - y0 < 10) return;
      var xm = (x0 + x1) / 2, d = 45 / 2 / cA;
      alt(H.balken('Dachfläche (Bestand)', [xm, y0, dachZ(y0) + d], [xm, y1, dachZ(y1) + d], x1 - x0, 45, { hoch: hoch, lot: [true, true] }), true);
    }
    flaeche(-Wd, -Bx / 2, -300, yR); flaeche(Bx / 2, Wd, -300, yR);
    flaeche(-Bx / 2, Bx / 2, -300, yF); flaeche(-Bx / 2, Bx / 2, yO, yR);

    // Neu: Wechsel zwischen den Wechselsparren, unten unter der Front und oben am Anschluss
    var wq = bau.q(F.pfette(2 * xr, 1500, 160, { g: 1.0, kdef: 0.6 }));
    [[yF, 'Wechsel unten'], [yO, 'Wechsel oben']].forEach(function (e) {
      T.b('Wechsel', e[1], [-xr + sbB / 2, e[0], dachZ(e[0]) - dz / 2], [xr - sbB / 2, e[0], dachZ(e[0]) - dz / 2], wq.b, Math.min(wq.h, sbH), { bearb: ['House', 'House', 'Drilling', 'Drilling'] });
    });
    // Gaubenfront: Schwelle, Raehm, Staender (Oeffnungen fuer Fenster bleiben frei)
    var yW = yF + q / 2;
    T.b('Front', 'Schwelle', [-Bx / 2, yW, zF + q / 2], [Bx / 2, yW, zF + q / 2], q, q, { bearb: ['Lap', 'Lap', 'Mortise', 'Mortise', 'Drilling', 'Drilling'] });
    T.b('Front', 'Rähm', [-Bx / 2, yW, zT - q / 2], [Bx / 2, yW, zT - q / 2], q, q, { bearb: ['Lap', 'Lap', 'Mortise', 'Mortise'] });
    var nf = Math.max(2, Math.ceil((Bx - q) / 1300) + 1);
    for (var f = 0; f < nf; f++) {
      var xf = -Bx / 2 + q / 2 + f * (Bx - q) / (nf - 1);
      T.b('Front', f === 0 || f === nf - 1 ? 'Eckständer' : 'Fensterständer', [xf, yW, zF + q], [xf, yW, zT - q], q, q, { bearb: ['Tenon', 'Tenon'] });
    }
    // Gaubenwangen: Schwelle auf dem Dach, Raehm unter den Gaubensparren, Staender dazwischen
    var yA = yF + q, yE = yO - 80;
    [-1, 1].forEach(function (s) {
      var xw = s * xr;
      T.b('Wangen', 'Wangenschwelle', [xw, yA, dachZ(yA) + q / 2 / cA], [xw, yE, dachZ(yE) + q / 2 / cA], q, q, { hoch: hoch, lot: [true, true], bearb: ['JackRafterCut', 'JackRafterCut', 'Mortise', 'Mortise'] });
      T.b('Wangen', 'Wangenrähm', [xw, yA, gaubeZ(yA) - q / 2 / cB], [xw, yE, gaubeZ(yE) - q / 2 / cB], q, q, { lot: [true, true], bearb: ['JackRafterCut', 'JackRafterCut', 'Mortise', 'Mortise'] });
      for (var y = yA + 550; y < yE - 150; y += 625) {
        var z0 = dachZ(y) + q / cA, z1 = gaubeZ(y) - q / cB;
        if (z1 - z0 > 120) T.b('Wangen', 'Wangenständer', [xw, y, z0], [xw, y, z1], q, 60, { hoch: [0, 1, 0], bearb: ['JackRafterCut', 'JackRafterCut'] });
      }
    });
    // Gaubensparren (Schleppgaube) bzw. Gaubenbalken (Flachdachgaube)
    var sq = bau.q(F.sparren((yO - yF + ue) / cB, 650, 140, { g: 1.0, kdef: 0.6, neigung: bg })), n = Math.max(3, Math.round((Bx + 2 * ueS - sq.b) / 650) + 1);
    for (var j = 0; j < n; j++) {
      var xg = -Bx / 2 - ueS + sq.b / 2 + j * (Bx + 2 * ueS - sq.b) / (n - 1), y0 = yF - ue, y1 = yO, off = sq.h / 2 / cB;
      T.b('Sparren', art === 'flach' ? 'Gaubenbalken' : 'Gaubensparren', [xg, y0, gaubeZ(y0) + off], [xg, y1, gaubeZ(y1) + off], sq.b, sq.h, { lot: [true, false], bearb: ['JackRafterCut', 'JackRafterCut', 'BirdsMouth', 'BirdsMouth'] });
    }
    var m = bau.fertig((art === 'flach' ? 'Flachdachgaube ' : 'Schleppgaube ') + H.zahl(Bx / 1000, 2) + ' m breit, Dach ' + ag + '°', [
      { id: 'Wechsel', name: 'Wechsel', hub: 0 }, { id: 'Front', name: 'Gaubenfront', richtung: [0, -0.8, 0.6], weite: 0.2 },
      { id: 'Wangen', name: 'Gaubenwangen', hub: 0.25, spreiz: 'x', weite: 0.16 }, { id: 'Sparren', name: art === 'flach' ? 'Gaubenbalken' : 'Gaubensparren', hub: 1 }
    ], { breite: Bx, neigung: ag, hoehe: Hf, art: art, neigungGaube: bg, tiefe: yO - yF, sparren: { b: sq.b, h: sq.h }, wechsel: { b: wq.b, h: Math.min(wq.h, sbH) } });
    m.gaube = { art: art, neigungGaube: bg, tiefe: yO - yF, frontHoehe: Hf };
    return m;
  };

  /* Alle Modelle unter einem Namen: HWHolz.modell('carport', { breite: 3000 }) */
  H.MODELLE = { dachstuhl: 'Dachstuhl', carport: 'Carport', terrassendach: 'Terrassendach', gartenhaus: 'Gartenhaus', dachgaube: 'Dachgaube', pergola: 'Pergola' };
  H.modell = function (typ, o) {
    if (!H.MODELLE[typ] || typeof H[typ] !== 'function') throw new Error('HWHolz: Modell „' + typ + '“ gibt es nicht.');
    return H[typ](o);
  };

  /* ---------- BTLx schreiben ----------
     Schreibt je Holz ein <Part> mit Massen, Lage (Transformation) und genauer Form (Shape). Bearbeitungen stehen NICHT als
     Maschinen-Bearbeitung in der Datei, weil sie hier nur benannt und nicht bemasst sind: unvollstaendige Bearbeitungen waeren
     ungueltig. Ihre Namen stehen als Notiz je Bauteil (UserAttribute "Bearbeitungen"), der Leser HWLeser zeigt sie wieder an.
     opt.datum 'JJJJ-MM-TT' (Standard heute), opt.programm, opt.firma, opt.bearbeitungen: 'notiz' (Standard) oder 'keine', opt.version (Standard '2.3.1'). */
  function f3(x) { var s = (Math.round(x * 1000) / 1000).toFixed(3).replace(/\.?0+$/, ''); return s === '-0' ? '0' : s; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function guid(i) { var h = ('00000000' + (i + 1).toString(16)).slice(-8); return h + '-0000-4000-8000-' + ('000000000000' + (i * 7919 + 13).toString(16)).slice(-12); }
  H.alsBTLx = function (modell, opt) {
    opt = opt || {};
    var z = [], datum = opt.datum || new Date().toISOString().slice(0, 10), notiz = opt.bearbeitungen !== 'keine';
    z.push('<?xml version="1.0" encoding="UTF-8"?>');
    z.push('<!-- Beispieldatei zum Ausprobieren. Jedes Holz mit Massen, Lage und Form. Bearbeitungen wie Zapfen, Kerven und Bohrungen sind nur als Notiz genannt und nicht bemasst. Nicht fuer die Abbundmaschine gedacht. -->');
    z.push('<BTLx xmlns="https://www.design2machine.com" Version="' + esc(opt.version || '2.3.1') + '" Language="de">');
    z.push('  <FileHistory><InitialExportProgram CompanyName="' + esc(opt.firma || 'Beispiel') + '" ProgramName="' + esc(opt.programm || 'Beispiel-Generator') + '" ProgramVersion="' + esc(H.version) + '" Date="' + esc(datum) + '" Time="12:00:00" Comment="Beispieldatei"/></FileHistory>');
    z.push('  <Project Name="' + esc(modell.name || 'Beispiel') + '" Comment="Beispielmodell, Querschnitte nur überschlägig gewählt">');
    z.push('    <Parts>');
    (modell.teile || []).forEach(function (t, i) {
      var m = t.m || EINS, ref = t.ref || [m[12], m[13], m[14]], xv = t.xv || [m[0], m[1], m[2]], yv = t.yv || [m[4], m[5], m[6]];
      var a = ' SingleMemberNumber="' + (i + 1) + '" OrderNumber="' + (i + 1) + '" Designation="' + esc(t.name || 'Bauteil') + '"';
      if (t.gruppe) a += ' Group="' + esc(t.gruppe) + '"';
      if (t.material) a += ' Material="' + esc(t.material) + '"';
      if (t.guete) a += ' TimberGrade="' + esc(t.guete) + '"';
      a += ' Count="1" Length="' + f3(t.L) + '" Height="' + f3(t.H) + '" Width="' + f3(t.B) + '" Weight="' + f3(t.L * t.B * t.H / 1e9 * H.DICHTE) + '"';
      z.push('      <Part' + a + '>');
      z.push('        <Transformations><Transformation GUID="{' + guid(i) + '}"><Position>');
      z.push('          <ReferencePoint X="' + f3(ref[0]) + '" Y="' + f3(ref[1]) + '" Z="' + f3(ref[2]) + '"/>');
      z.push('          <XVector X="' + f6(xv[0]) + '" Y="' + f6(xv[1]) + '" Z="' + f6(xv[2]) + '"/>');
      z.push('          <YVector X="' + f6(yv[0]) + '" Y="' + f6(yv[1]) + '" Z="' + f6(yv[2]) + '"/>');
      z.push('        </Position></Transformation></Transformations>');
      if (notiz && t.bearb && t.bearb.length) z.push('        <UserAttributes><UserAttribute Name="Bearbeitungen" Value="' + esc(t.bearb.join(',')) + '"/></UserAttributes>');
      z.push('        <GrainDirection X="1" Y="0" Z="0" Align="no"/><ReferenceSide Side="1" Align="no"/>');
      if (t.tri && t.tri.length) {
        // gleiche Eckpunkte nur einmal schreiben
        var pts = [], idx = [], wo = {};
        for (var k = 0; k < t.tri.length; k += 3) {
          var key = f3(t.tri[k]) + ' ' + f3(t.tri[k + 1]) + ' ' + f3(t.tri[k + 2]);
          if (!(key in wo)) { wo[key] = pts.length; pts.push(key); }
          idx.push(wo[key]);
          if (k % 9 === 6) idx.push(-1);
        }
        z.push('        <Shape><IndexedFaceSet convex="true" coordIndex="' + idx.join(' ') + '"><Coordinate point="' + pts.join(' ') + '"/></IndexedFaceSet></Shape>');
      }
      z.push('      </Part>');
    });
    z.push('    </Parts>');
    z.push('  </Project>');
    z.push('</BTLx>');
    return z.join('\n') + '\n';
  };
  function f6(x) { var s = (Math.round(x * 1e6) / 1e6).toFixed(6).replace(/\.?0+$/, ''); return s === '-0' ? '0' : s; }

  /* Hilfen, die auch der Leser und die Stationen brauchen */
  H.kiste = kiste; H.vereine = vereine; H.EINS = EINS;

  if (typeof module !== 'undefined' && module.exports) module.exports = H;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
