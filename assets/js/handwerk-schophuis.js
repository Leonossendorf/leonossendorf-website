/* handwerk-schophuis.js: Station „Referenz Schophuis“ (Stations-Bauer von Dädalus, 08.12.2026). Konzept: karte/konzept.md Abschnitt 7.
   Gehört zu tools/handwerk/st_schophuis.py und css/schophuis.css.

   Zwei Teile:
   1. Das Richtfest (nur Seite 1, data-shp-art="richtfest", braucht „holz“): Der Dachstuhl des Hauses 9,00 x 11,00 m (dasselbe Haus
      wie auf der Unterseite, aus HWHolz.dachstuhl) liegt als sortierter Holzstapel neben dem Umriss des Hauses. Kommt die Bühne ins
      Bild, richtet er sich EINMAL in Baureihenfolge auf. Danach führt der Zollstock „Vom Stapel bis zum First“: Jede Stufe ist ein
      Holz. Die Zahl der Hölzer N kommt aus dem Modell (HWHolz.kennzahlen) und steht nirgends fest im Text.
      Bewegung aus: sofort der Endzustand. Ohne WebGL: Standbild des fertigen Dachstuhls, die Zahl „N von N. Richtfest.“, kein Zollstock.
      Technik: Jedes Holz bekommt über b.bewege(id, { achse, punkt, winkel, schub, dauer: 0 }) seine Lage zwischen Stapel und Platz.
      Der ganze Zustand (k je Holz, 0 = im Stapel, 1 = eingebaut) lebt hier; aufbauen() legt ihn jederzeit auf eine frische Bühne.
      Das Haus, die Stellplätze der Stapel und je Holz ein Umriss an seinem Platz stehen als blaue Risslinie (b.plan) da: noch offen.
      Den Bildausschnitt rechnet rahmen() selbst (eine unsichtbare Platte, alle echten Teile ohneRahmen), siehe dort.
   2. Die Wege in den Entwurf (Seite 1 und 2): vier Links. Am Computer öffnen sie ein Vollbild-Fenster (dialog); die echte Seite wird
      erst beim Klick als iframe eingesetzt (vorher keine Verbindung zu schophuis.leonossendorf.de). Escape, „Zurück zu Leon“ und die
      Zurück-Taste des Browsers schließen. Am Handy und ohne dialog bleiben es normale Links in einem neuen Tab.
      Am Computer wechselt das Bildschirmfoto im Browserrahmen mit der Maus über den Knöpfen; die Adresse in der Leiste wechselt mit (data-shp-adr).

   Reihenfolge beim Aufrichten (Faustregel ohne Quelle, übliche Richtfolge beim Pfettendach): Fußpfetten, Schwellen, je Stuhlreihe
   Pfosten, Kopfbänder und Pfette, dann je Bund die beiden Bundsparren mit ihren Zangen, zuletzt die übrigen Sparren von Giebel zu Giebel. */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ Werte */
  var HAUS = { breite: 9000, laenge: 11000, neigung: 38, ueberstand: 300 };   // mm und Grad, wie HW.haus auf der Unterseite
  var WAND = 2600, DECKE = 200;            // Hauskörper unter dem Dachstuhl; z = 0 ist die Oberkante der Decke
  var RICHTUNG = [-1, -0.55, 0.45];        // Blick von links vorn, der First läuft quer (wie das Haus der Unterseite)
  var LAGER = 12, SPALT = 30;              // Dicke der Platzmarke unter jedem Stapel, Luft zwischen den Hölzern
  var HOF = 1300, GASSE = 600, VORN = -5000;   // Abstand des Lagerplatzes zur Wand, Gasse zwischen den Stapeln, vorderes Ende der Stapel (y)
  var SICHT = 28;                          // Sichtfeld der Kamera in Grad (wie HW3D-Standard; hier fest, weil der Bildausschnitt damit rechnet)
  var LUFT = 16, RECHTS = 44, ZAHL_PLATZ = 76;   // px: Luft um das Modell; am Computer rechts mehr (die Bühne reicht bis an den Fensterrand);
                                           // am Handy Platz unten für die große Zahl in der Bühne
  var FLUG = 760, TAKT = 82;               // ms: Dauer eines Fluges; Abstand zweier Hölzer beim Aufrichten von selbst
  var OHNE3D = 'Dein Gerät zeigt hier ein Bild statt des Modells.';
  var UMRISS = true;                       // jedes Holz hat an seinem Platz einen blauen Umriss, bis es dort liegt
  var STAPEL = [                           // sortierte Stapel: welche Hölzer, wie viele nebeneinander
    { key: 'lang', arten: ['fuss', 'schwelle', 'pfette'], spalten: 6 },
    { key: 'sparren', arten: ['sparren'], spalten: 8 },
    { key: 'zangen', arten: ['zange', 'kehl'], spalten: 4 },
    { key: 'pfosten', arten: ['pfosten'], spalten: 4 },
    { key: 'kopf', arten: ['kopf', 'rest'], spalten: 6 }
  ];

  /* ------------------------------------------------------------------ kleine Rechenhilfen */
  function S(k, a, b) { var t = (k - a) / (b - a); t = t < 0 ? 0 : (t > 1 ? 1 : t); return t * t * (3 - 2 * t); }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function kreuz(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function mal(a, f) { return [a[0] * f, a[1] * f, a[2] * f]; }
  function eins(a) { var l = Math.sqrt(dot(a, a)) || 1; return mal(a, 1 / l); }
  /* Vektor o um die Achse a (Länge 1) drehen, w im Bogenmaß */
  function dreh(o, a, w) {
    var c = Math.cos(w), sn = Math.sin(w), x = kreuz(a, o), q = dot(a, o) * (1 - c);
    return [o[0] * c + x[0] * sn + a[0] * q, o[1] * c + x[1] * sn + a[1] * q, o[2] * c + x[2] * sn + a[2] * q];
  }

  /* Drehmatrix (3 Zeilen) aus Achse (Länge 1) und Winkel im Bogenmaß */
  function matrix(a, w) {
    var c = Math.cos(w), sn = Math.sin(w), t = 1 - c, x = a[0], y = a[1], z = a[2];
    return [[t * x * x + c, t * x * y - sn * z, t * x * z + sn * y], [t * x * y + sn * z, t * y * y + c, t * y * z - sn * x], [t * x * z - sn * y, t * y * z + sn * x, t * z * z + c]];
  }
  function malM(A, Bm) {
    var C = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], i, j, k;
    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) for (k = 0; k < 3; k++) C[i][j] += A[i][k] * Bm[k][j];
    return C;
  }
  /* Achse und Winkel (Grad) einer Drehmatrix */
  function achseWinkel(D) {
    var c = Math.max(-1, Math.min(1, (D[0][0] + D[1][1] + D[2][2] - 1) / 2)), w = Math.acos(c);
    if (w < 1e-4) return { achse: [0, 0, 1], grad: 0, w: 0 };
    var a = [D[2][1] - D[1][2], D[0][2] - D[2][0], D[1][0] - D[0][1]], l = Math.sqrt(dot(a, a));
    if (l < 1e-4) {   // halbe Drehung: Achse aus der Diagonale
      a = [Math.sqrt(Math.max(0, (D[0][0] + 1) / 2)), Math.sqrt(Math.max(0, (D[1][1] + 1) / 2)), Math.sqrt(Math.max(0, (D[2][2] + 1) / 2))];
      if (D[0][1] < 0) a[1] = -a[1];
      if (D[0][2] < 0) a[2] = -a[2];
      l = Math.sqrt(dot(a, a)) || 1;
    }
    return { achse: mal(a, 1 / l), grad: w * 180 / Math.PI, w: w };
  }
  /* Drehung, die die Achsen Ra (drei Vektoren) in die Achsen Rb bringt */
  function drehung(Ra, Rb) {
    var D = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], i, j, k;
    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) for (k = 0; k < 3; k++) D[i][j] += Rb[k][i] * Ra[k][j];
    return achseWinkel(D);
  }

  /* ------------------------------------------------------------------ Bauplan: Modell, Reihenfolge, Stapel, Flugbahnen */
  function bauplan() {
    var B = HAUS.breite, Ly = HAUS.laenge, zG = -(WAND + DECKE), xW = -(B / 2);   // Breite = Außenmaß der Wände
    var m = HWHolz.dachstuhl({ typ: 'pfetten', breite: B, laenge: Ly, neigung: HAUS.neigung, ueberstand: HAUS.ueberstand, umgebung: false });
    var N = HWHolz.kennzahlen(m.teile).teile;
    if (N !== m.teile.length) N = m.teile.length;

    // 1. jedes Holz vermessen: Mitte und Achsen am Platz, Maße, Art
    var H = m.teile.map(function (t, nr) {
      var tri = t.tri, mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity], j, a;
      for (j = 0; j < tri.length; j += 3) for (a = 0; a < 3; a++) { if (tri[j + a] < mn[a]) mn[a] = tri[j + a]; if (tri[j + a] > mx[a]) mx[a] = tri[j + a]; }
      var M = t.m, X = [M[0], M[1], M[2]], Y = [M[4], M[5], M[6]], Z = [M[8], M[9], M[10]];
      var lc = [(mn[0] + mx[0]) / 2, (mn[1] + mx[1]) / 2, (mn[2] + mx[2]) / 2], s = [mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]];
      var cf = [M[12] + X[0] * lc[0] + Y[0] * lc[1] + Z[0] * lc[2], M[13] + X[1] * lc[0] + Y[1] * lc[1] + Z[1] * lc[2], M[14] + X[2] * lc[0] + Y[2] * lc[1] + Z[2] * lc[2]];
      var hoch = (Math.abs(X[2]) * s[0] + Math.abs(Y[2]) * s[1] + Math.abs(Z[2]) * s[2]) / 2;
      var art = t.name === 'Fußpfette' ? 'fuss' : ({ 'Schwellen': 'schwelle', 'Pfosten': 'pfosten', 'Kopfbänder': 'kopf', 'Pfetten': 'pfette', 'Sparren': 'sparren', 'Zangen': 'zange', 'Kehlbalken': 'kehl' }[t.gruppe] || 'rest');
      t.id = 'h' + nr; t.waehlbar = false; t.ohneRahmen = true;
      return { nr: nr, id: t.id, art: art, Rf: [X, Y, Z], s: s, cf: cf, oben: cf[2] + hoch, quer: Math.max(s[1], s[2]), dick: Math.min(s[1], s[2]), lang: s[0] };
    });

    // 2. Baureihenfolge
    function nachY(a, b) { return a.cf[1] - b.cf[1]; }
    function nachX(a, b) { return a.cf[0] - b.cf[0]; }
    function von(art, seite) { return H.filter(function (h) { return h.art === art && (seite == null || (seite < 0 ? h.cf[0] < -1 : (seite > 0 ? h.cf[0] > 1 : Math.abs(h.cf[0]) <= 1))); }); }
    var folge = von('fuss').sort(nachX).concat(von('schwelle').sort(nachX));
    [-1, 0, 1].forEach(function (seite) {
      folge = folge.concat(von('pfosten', seite).sort(nachY), von('kopf', seite).sort(nachY), von('pfette', seite));
    });
    // Je Bund (Pfostenachse) die beiden Bundsparren und ihre Zangen; danach die übrigen Sparren paarweise von Giebel zu Giebel
    // (im Bild von links nach rechts, der vordere Giebel steht rechts)
    var paarweise = function (a, b) { return (Math.round(b.cf[1]) - Math.round(a.cf[1])) || (a.cf[0] - b.cf[0]); };
    var bunde = [], sparren = von('sparren'), zangen = von('zange'), drin = {};
    von('pfosten').forEach(function (h) { var y = Math.round(h.cf[1]); if (bunde.indexOf(y) < 0) bunde.push(y); });
    bunde.sort(function (a, b) { return b - a; }).forEach(function (y) {
      var sp = sparren.filter(function (h) { return Math.abs(h.cf[1] - y) < 60; }).sort(paarweise);
      var za = zangen.filter(function (h) { return Math.abs(h.cf[1] - y) < 200; }).sort(nachY);
      sp.concat(za).forEach(function (h) { drin[h.id] = 1; });
      folge = folge.concat(sp, za);
    });
    folge = folge.concat(sparren.filter(function (h) { return !drin[h.id]; }).sort(paarweise));
    folge = folge.concat(von('kehl').sort(nachY), zangen.filter(function (h) { return !drin[h.id]; }), von('rest'));
    folge.forEach(function (h, i) { h.i = i; });

    // 3. Stapel: je Art ein sortierter Stapel auf Lagerhölzern, links vor dem Haus. Was zuerst gebraucht wird, liegt oben.
    var stapel = {}, kontext = [];
    STAPEL.forEach(function (st) {
      var teile = folge.filter(function (h) { return st.arten.indexOf(h.art) >= 0; });
      var p = { teile: teile, n: teile.length, spalten: Math.min(st.spalten, Math.max(1, teile.length)), lang: 0, quer: 0, dick: 0 };
      teile.forEach(function (h) { p.lang = Math.max(p.lang, h.lang); p.quer = Math.max(p.quer, h.quer); p.dick = Math.max(p.dick, h.dick); });
      p.tx = p.quer + SPALT; p.breite = p.spalten * p.tx; p.lagen = Math.ceil(p.n / p.spalten);
      stapel[st.key] = p;
    });
    // Lagerplatz vor der Traufwand, im Bild vorn: Reihe 1 (am Haus) die langen Hölzer, dahinter Pfosten und Kopfbänder;
    // Reihe 2 die Sparren, dahinter die Zangen. Alle Stapel beginnen vorn auf einer Linie.
    var P = stapel;
    P.lang.x0 = xW - HOF; P.lang.y0 = VORN;
    P.pfosten.x0 = P.lang.x0; P.pfosten.y0 = P.lang.y0 + (P.lang.n ? P.lang.lang + 500 : 0);
    P.kopf.x0 = P.lang.x0; P.kopf.y0 = P.pfosten.y0 + (P.pfosten.n ? P.pfosten.lang + 500 : 0);
    P.sparren.x0 = P.lang.x0 - Math.max(P.lang.breite, P.pfosten.breite, P.kopf.breite) - GASSE; P.sparren.y0 = VORN;
    P.zangen.x0 = P.sparren.x0; P.zangen.y0 = P.sparren.y0 + (P.sparren.n ? P.sparren.lang + 500 : 0);
    var ecken = [];   // Ecken der Stapelplätze, für den Bildausschnitt
    Object.keys(P).forEach(function (key) {
      var p = P[key]; if (!p.n) return;
      p.teile.forEach(function (h, j) {
        var q = p.n - 1 - j, lage = Math.floor(q / p.spalten), spalte = q % p.spalten;
        h.cs = [p.x0 - (spalte + 0.5) * p.tx, p.y0 + p.lang / 2, zG + LAGER + lage * p.dick + h.dick / 2];
        // Das Drehen hat zwei Stufen. Stufe B (zuletzt, beim Senken): aus der Waagerechten in die Neigung am Platz.
        // Stufe A (unterwegs): aus der Lage im Stapel in die waagerechte Zwischenlage Ri. So ragt kein langes Holz seitlich hinaus.
        var X = h.Rf[0], Ri = h.Rf, steht = Math.abs(X[2]) > 0.98;
        h.nB = [0, 0, 1]; h.wB = 0;
        if (!steht && Math.abs(X[2]) > 0.02) {
          var xh = eins([X[0], X[1], 0]);
          h.nB = eins(kreuz(X, xh)); h.wB = Math.acos(Math.max(-1, Math.min(1, dot(X, xh))));
          Ri = h.Rf.map(function (ax) { return dreh(ax, h.nB, h.wB); });
        }
        // Lage im Stapel: Länge entlang Y, breite Seite liegt. Von den vier möglichen Lagen die mit der kleinsten Drehung.
        var best = null, flachY = h.s[1] >= h.s[2];
        [1, -1].forEach(function (sy) { [1, -1].forEach(function (sx) {
          var Xs = [0, sy, 0], Qs = [sx, 0, 0], Rs = flachY ? [Xs, Qs, kreuz(Xs, Qs)] : [Xs, kreuz(Qs, Xs), Qs];
          var spur = dot(Rs[0], Ri[0]) + dot(Rs[1], Ri[1]) + dot(Rs[2], Ri[2]);
          if (!best || spur > best.spur) best = { spur: spur, Rs: Rs };
        }); });
        if (steht) { var dB = drehung(h.Rf, best.Rs); h.nB = dB.achse; h.wB = dB.w; h.nA = [0, 0, 1]; h.wA = 0; }   // Pfosten: richten sich erst beim Senken auf
        else { var dA = drehung(Ri, best.Rs); h.nA = dA.achse; h.wA = dA.w; }
        var d0 = achseWinkel(malM(matrix(h.nA, h.wA), matrix(h.nB, h.wB))); h.achse = d0.achse; h.grad = d0.grad;
      });
      // Stellplatz des Stapels als Risslinie auf dem Boden; sie bleibt, wenn der Stapel leer ist
      var xa = p.x0 - p.breite - 85, xb = p.x0 + 85, ya = p.y0 - 120, yb = p.y0 + p.lang + 120;
      kontext.push(HW3D.quader([xa, ya, zG], [xb, yb, zG + LAGER], { id: 'platz-' + key, name: 'Lagerplatz', gruppe: 'Platz', stoff: 'hauskoerper', waehlbar: false, schatten: false, ohneRahmen: true }));
      ecken.push([xa, ya, zG], [xb, ya, zG], [xa, yb, zG], [xb, yb, zG]);
    });

    // 4. Flugbahn je Holz: heben, hinüber, drehen und senken, zuletzt gerade an den Platz (von oben, Kopfbänder von der Seite, vor ihrer Pfette).
    //    Die Zangen liegen seitlich an den Sparren, sie gleiten von oben an ihnen vorbei.
    //    Flughöhe: knapp über allem, was schon steht und im Weg ist. Die Sparren kommen von der offenen Seite (gebaut wird von
    //    hinten nach vorn), ihnen steht nur das Gerüst darunter im Weg; die Zangen müssen über den First.
    var gebaut = 0, unterbau = 0;
    folge.forEach(function (h) {
      var a = [0, 0, 1], vor = 700;
      if (h.art === 'kopf') { a = [h.cf[0] < 0 ? -1 : 1, 0, 0]; vor = 1100; }
      h.pre = [h.cf[0] + a[0] * vor, h.cf[1] + a[1] * vor, h.cf[2] + a[2] * vor];
      h.zTop = Math.max(h.cs[2] + 900, (h.art === 'sparren' ? unterbau : gebaut) + h.dick / 2 + 350, h.pre[2] + 300);
      gebaut = Math.max(gebaut, h.oben); if (h.art !== 'sparren') unterbau = Math.max(unterbau, h.oben);
    });

    // 5. Umgebung: das Haus als Umriss (blaue Risslinie: noch offen) und je Holz ein Umriss an seinem Platz (die Stellplätze: oben bei 3.)
    kontext.push({ id: 'haus-wand', name: 'Haus', gruppe: 'Haus', tri: HWHolz.kiste(xW, 0, zG, -xW, Ly, -DECKE), m: HWHolz.EINS, stoff: 'hauskoerper', aussen: true, waehlbar: false, schatten: false, ohneRahmen: true });
    kontext.push({ id: 'haus-decke', name: 'Decke', gruppe: 'Haus', tri: HWHolz.kiste(xW, 0, -DECKE, -xW, Ly, 0), m: HWHolz.EINS, stoff: 'hauskoerper', aussen: true, waehlbar: false, schatten: false, ohneRahmen: true });
    if (UMRISS) m.teile.forEach(function (t, nr) {
      kontext.push({ id: 'u' + nr, name: t.name, gruppe: 'Umriss', tri: t.tri, m: t.m, stoff: 'holz', aussen: true, waehlbar: false, schatten: false, ohneRahmen: true });
    });

    // 6. Für den Bildausschnitt: alle Punkte, die zu sehen sein müssen (Haus, Lagerplatz, jedes Holz auf seinem ganzen Weg),
    //    als Lage im Bild aus RICHTUNG: u nach rechts, v nach oben, z zur Kamera hin.
    var d = eins(RICHTUNG), r = eins(kreuz([0, 0, 1], d)), ho = kreuz(d, r), uvz = [];
    var g = { u0: Infinity, u1: -Infinity, v0: Infinity, v1: -Infinity }, mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity];
    function punkt(q) {
      var u = dot(q, r), v = dot(q, ho);
      uvz.push(u, v, dot(q, d));
      if (u < g.u0) g.u0 = u; if (u > g.u1) g.u1 = u; if (v < g.v0) g.v0 = v; if (v > g.v1) g.v1 = v;
      for (var a = 0; a < 3; a++) { if (q[a] < mn[a]) mn[a] = q[a]; if (q[a] > mx[a]) mx[a] = q[a]; }
    }
    [xW, -xW].forEach(function (x) { [0, Ly].forEach(function (y) { [zG, 0].forEach(function (z) { punkt([x, y, z]); }); }); });
    ecken.forEach(punkt);
    folge.forEach(function (h) {
      for (var n = 0; n <= 10; n++) {
        var l = lage(h, n / 10), w = l.winkel * Math.PI / 180;
        for (var i = 0; i < 8; i++) {
          var o = [0, 0, 0], a, e;
          for (a = 0; a < 3; a++) { e = (i >> a & 1 ? 0.5 : -0.5) * h.s[a]; o[0] += h.Rf[a][0] * e; o[1] += h.Rf[a][1] * e; o[2] += h.Rf[a][2] * e; }
          if (w) o = dreh(o, l.achse, w);
          punkt([h.cf[0] + o[0] + l.schub[0], h.cf[1] + o[1] + l.schub[1], h.cf[2] + o[2] + l.schub[2]]);
        }
      }
    });
    kontext.push(null);   // Platz für die Rahmen-Platte, siehe rahmen()
    var blick = { d: d, r: r, ho: ho, g: g, uvz: uvz, mitte: [(mn[0] + mx[0]) / 2, (mn[1] + mx[1]) / 2, (mn[2] + mx[2]) / 2], nr: kontext.length - 1 };
    m.kontext = kontext; m.boden = zG;
    return { modell: m, n: N, folge: folge, blick: blick };
  }

  /* Bildausschnitt. HW3D stellt die Kamera so, dass der Quader um alle Teile ins Bild passt; bei schrägem Blick wäre das Modell damit
     nur halb so groß wie möglich. Deshalb zählt für den Ausschnitt nur EINE unsichtbare Platte (alle echten Teile: ohneRahmen).
     Ihre Größe wird so gewählt, dass HW3D (Rechnung wie in _passAbstand, mit rand 1) genau den Abstand findet, bei dem alle Punkte
     aus bauplan() ins Bild passen: mit LUFT am Rand, unten und rechts mit eigenem Rand in px. breite, hoehe: Maße der Bühne in px. */
  function rahmen(B, breite, hoehe, unten, rechts) {
    var d = B.d, r = B.r, ho = B.ho, g = B.g, q = B.uvz, i, th = Math.tan(SICHT * Math.PI / 360), tb = th * breite / hoehe;
    var kU = (1 - 2 * LUFT / breite) * tb, kR = (1 - 2 * (rechts || LUFT) / breite) * tb, kO = (1 - 2 * LUFT / hoehe) * th, kB = (1 - 2 * unten / hoehe) * th, zc = dot(B.mitte, d);
    // Bildmitte (uc, vc) so suchen, dass links und rechts sowie oben und unten gleich viel Abstand nötig ist (nahe Punkte wirken größer)
    var uA = g.u0, uB = g.u1, vA = g.v0, vB = g.v1, uc, vc, L, R, O, U, n, u, v, z;
    for (n = 0; n < 22; n++) {
      uc = (uA + uB) / 2; vc = (vA + vB) / 2; L = R = O = U = 0;
      for (i = 0; i < q.length; i += 3) {
        u = q[i] - uc; v = q[i + 1] - vc; z = q[i + 2] - zc;
        if (u > 0) { if (z + u / kR > R) R = z + u / kR; } else if (z - u / kU > L) L = z - u / kU;
        if (v > 0) { if (z + v / kO > O) O = z + v / kO; } else if (z - v / kB > U) U = z - v / kB;
      }
      if (R > L) uA = uc; else uB = uc;
      if (O > U) vA = vc; else vB = vc;
    }
    var noetig = Math.max(L, R, O, U);
    var du = uc - dot(B.mitte, r), dv = vc - dot(B.mitte, ho);
    var pm = [B.mitte[0] + r[0] * du + ho[0] * dv, B.mitte[1] + r[1] * du + ho[1] * dv, B.mitte[2] + r[2] * du + ho[2] * dv];   // Ziel der Kamera
    var pa = 20, pb = (g.u1 - g.u0) / Math.max(0.05, Math.abs(r[1])), pc = Math.max(100, (g.v1 - g.v0 - pb * Math.abs(ho[1])) / Math.max(0.05, Math.abs(ho[2])));
    var hw = 0, e, ze;
    for (i = 0; i < 8; i++) {
      e = [(i & 1 ? 0.5 : -0.5) * pa, (i & 2 ? 0.5 : -0.5) * pb, (i & 4 ? 0.5 : -0.5) * pc]; ze = dot(e, d);
      hw = Math.max(hw, ze + Math.abs(dot(e, ho)) / th, ze + Math.abs(dot(e, r)) / tb);
    }
    hw = Math.max(hw, Math.sqrt(pa * pa + pb * pb + pc * pc) / 2 / Math.sin(Math.atan(Math.min(th, tb))) * 0.72);
    var f = noetig / hw / 2;
    return HW3D.quader([pm[0] - pa * f, pm[1] - pb * f, pm[2] - pc * f], [pm[0] + pa * f, pm[1] + pb * f, pm[2] + pc * f],
      { id: 'rahmen', gruppe: 'Rahmen', sichtbar: false, waehlbar: false, schatten: false });
  }

  /* Lage eines Holzes bei k (0 = im Stapel, 1 = am Platz): Achse und Winkel der Drehung um die Mitte am Platz, dazu der Schub.
     Unterwegs wird es flach in seine Richtung gedreht (Stufe A), erst beim Senken in seine Neigung (Stufe B). */
  function lage(h, k) {
    if (k >= 1) return { achse: h.achse, winkel: 0, schub: [0, 0, 0] };
    if (k <= 0) return { achse: h.achse, winkel: h.grad, schub: [h.cs[0] - h.cf[0], h.cs[1] - h.cf[1], h.cs[2] - h.cf[2]] };
    var auf = S(k, 0, 0.28), ueber = S(k, 0.1, 0.55), dA = S(k, 0.12, 0.5), dB = S(k, 0.5, 0.82), ab = S(k, 0.5, 0.85), rein = S(k, 0.72, 1);
    var x = h.cs[0] + (h.pre[0] - h.cs[0]) * ueber + (h.cf[0] - h.pre[0]) * rein;
    var y = h.cs[1] + (h.pre[1] - h.cs[1]) * ueber + (h.cf[1] - h.pre[1]) * rein;
    var z = h.cs[2] + (h.zTop - h.cs[2]) * auf - (h.zTop - h.pre[2]) * ab + (h.cf[2] - h.pre[2]) * rein;
    var q = dA >= 1 ? { achse: h.nB, grad: h.wB * (1 - dB) * 180 / Math.PI } : (dB <= 0 && !h.wB ? { achse: h.nA, grad: h.wA * (1 - dA) * 180 / Math.PI }
      : achseWinkel(malM(matrix(h.nA, h.wA * (1 - dA)), matrix(h.nB, h.wB * (1 - dB)))));
    return { achse: q.achse, winkel: q.grad, schub: [x - h.cf[0], y - h.cf[1], z - h.cf[2]] };
  }

  /* ================================================================== Teil 1: das Richtfest */
  function richtfest(el, HW) {
    var buehneEl = el.querySelector('[data-hw-buehne]'), zollEl = el.querySelector('[data-shp-zoll]');
    if (!buehneEl || !zollEl) return;
    var plan = bauplan(), N = plan.n, F = plan.folge;
    var kann3d = !!(window.HW3D && HW3D.kannWebGL());
    var zahlen = [el.querySelector('[data-hw-zahl]'), el.querySelector('[data-shp-zahl]')].filter(Boolean).map(function (z) { return HW.zahl(z); });
    var k = new Float32Array(N), fliegt = new Uint8Array(N), geist = new Uint8Array(N);
    var ziel = 0, modus = 'warten', sichtbar = false, raf = 0, zuletzt = 0, uhr = TAKT, gezaehlt = false, aWert = -1, aText = '';

    function gelandet() { var n = 0; for (var i = 0; i < N; i++) if (k[i] >= 1) n++; return n; }
    function anzeige() {
      var da = gelandet(), wert = modus === 'nutzer' ? ziel : da, fertig = wert >= N && da >= N;
      var text = fertig ? 'von ' + N + '. Richtfest.' : 'von ' + N + ' Hölzern';
      if (wert !== aWert || text !== aText) {
        aWert = wert; aText = text;
        zahlen.forEach(function (z) { z.zeige(String(wert), text); });
        if (fertig) el.setAttribute('data-shp-fertig', ''); else el.removeAttribute('data-shp-fertig');
        // Richtfest: die leeren Stellplätze der Stapel verschwinden mit dem letzten Holz
        if (buehne) buehne.tu(function (b) { plaetze(b, !fertig); });
      }
    }
    function plaetze(b, an) { STAPEL.forEach(function (st) { try { b.zeige('platz-' + st.key, an); } catch (e) {} }); }

    if (!kann3d) {   // ohne WebGL: das Standbild zeigt den fertigen Dachstuhl, der Zollstock hätte nichts zu steuern
      zollEl.hidden = true; modus = 'nutzer'; ziel = N; for (var q = 0; q < N; q++) k[q] = 1;
      anzeige();
      HW.buehne(buehneEl, { label: 'Dachstuhl aus ' + N + ' Hölzern', grundriss: false, ohneText: OHNE3D }, function () {});
      return;
    }
    if (HW.ruhig()) { modus = 'nutzer'; ziel = N; for (var r = 0; r < N; r++) k[r] = 1; }
    else {
      // solange das Aufrichten noch bevorsteht, zeigt das Standbild den Stapel (sonst spränge das Bild vom Ende zum Anfang)
      var bild = buehneEl.querySelector('img.hw-standbild'), stapelBild = el.getAttribute('data-shp-stapel');
      if (bild && stapelBild) { bild.removeAttribute('srcset'); bild.src = stapelBild; }
    }

    var zoll = HW.zollstock(zollEl, { name: 'Vom Stapel bis zum First', min: 0, max: N, schritt: 1, wert: ziel, einheit: 'Hölzer', nachkomma: 0, knopf: 1, teilung: 1 },
      function (w, info) {
        if (info && info.quelle === 'code') return;
        modus = 'nutzer'; ziel = w; anzeige(); los();
        if (!gezaehlt && info && info.fertig) { gezaehlt = true; HW.ereignis('Richtfest: Zollstock', w + ' von ' + N, el); }
      });
    var minus = zollEl.querySelector('[data-hw-zoll="minus"]'), plus = zollEl.querySelector('[data-hw-zoll="plus"]');
    if (minus) minus.setAttribute('aria-label', 'Ein Holz zurück auf den Stapel');
    if (plus) plus.setAttribute('aria-label', 'Ein Holz mehr aufrichten');

    function setzeHolz(b, i) {
      var h = F[i], l = lage(h, k[i]);
      b.bewege(h.id, { achse: l.achse, punkt: h.cf, winkel: l.winkel, schub: l.schub, dauer: 0 });
      if (UMRISS) { var an = k[i] < 0.72 ? 1 : 0; if (an !== geist[i]) { geist[i] = an; b.zeige('u' + h.nr, !!an); } }
    }
    var schmal = window.matchMedia ? window.matchMedia('(max-width: 860px)') : null, seite = 0, warSchmal = false, rt = 0;
    function aufbauen(b) {
      var w = buehneEl.clientWidth || 800, h = buehneEl.clientHeight || 720;
      seite = w / h; warSchmal = !!(schmal && schmal.matches);
      plan.modell.kontext[plan.blick.nr] = rahmen(plan.blick, w, h, warSchmal ? ZAHL_PLATZ : LUFT, warSchmal ? LUFT : RECHTS);
      b.laden(plan.modell, { kamera: { richtung: RICHTUNG }, fahrt: false });
      b.plan('Haus', true, { dauer: 0 }); b.plan('Platz', true, { dauer: 0 });
      if (UMRISS) b.plan('Umriss', true, { dauer: 0 });
      for (var i = 0; i < N; i++) { geist[i] = 1; setzeHolz(b, i); }
      plaetze(b, gelandet() < N);
    }
    var buehne = HW.buehne(buehneEl, { label: 'Dachstuhl aus ' + N + ' Hölzern, daneben der Holzstapel', grundriss: false, ohneText: OHNE3D, sichtfeld: SICHT, rand: 1 }, aufbauen);
    /* Ändert die Bühne ihr Format deutlich (Fenster gezogen, Handy gedreht), wird der Ausschnitt neu gerechnet */
    if (window.ResizeObserver) new ResizeObserver(function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        var w = buehneEl.clientWidth, h = buehneEl.clientHeight;
        if (w < 2 || h < 2 || !seite) return;
        if (Math.abs(w / h / seite - 1) < 0.12 && warSchmal === !!(schmal && schmal.matches)) return;   // kleine Änderungen fängt HW3D selbst ab
        buehne.tu(aufbauen);
      }, 250);
    }).observe(buehneEl);

    /* Ein Bild weiter: Hölzer nacheinander freigeben (hinauf das nächste aus dem Stapel, hinab das zuletzt gebaute), fliegende bewegen */
    function naechstes() {
      var i;
      for (i = 0; i < ziel; i++) if (k[i] < 1 && !fliegt[i]) return i;
      for (i = N - 1; i >= ziel; i--) if (k[i] > 0 && !fliegt[i]) return i;
      return -1;
    }
    function offen() { var n = 0; for (var i = 0; i < N; i++) if (k[i] !== (i < ziel ? 1 : 0)) n++; return n; }
    function schritt(t) {
      raf = 0;
      var dt = zuletzt ? Math.min(64, t - zuletzt) : 16, geaendert = [], i, lebt = false;
      zuletzt = t;
      if (HW.ruhig()) {
        for (i = 0; i < N; i++) { var s0 = i < ziel ? 1 : 0; fliegt[i] = 0; if (k[i] !== s0) { k[i] = s0; geaendert.push(i); } }
      } else {
        var rest = offen(), takt = modus === 'auto' ? TAKT : Math.max(10, Math.min(90, 900 / Math.max(1, rest)));
        uhr += dt;
        while (uhr >= takt) { var j = naechstes(); if (j < 0) { uhr = takt; break; } fliegt[j] = 1; uhr -= takt; }
        for (i = 0; i < N; i++) {
          if (!fliegt[i]) continue;
          var s = i < ziel ? 1 : 0, d = dt / FLUG;
          k[i] = s ? Math.min(1, k[i] + d) : Math.max(0, k[i] - d);
          geaendert.push(i);
          if (k[i] === s) fliegt[i] = 0; else lebt = true;
        }
        if (naechstes() >= 0) lebt = true;
      }
      if (geaendert.length) buehne.tu(function (b) { for (var n = 0; n < geaendert.length; n++) setzeHolz(b, geaendert[n]); });
      if (modus === 'auto') { var da = gelandet(); zoll.setze(da); if (da >= N) modus = 'nutzer'; }
      anzeige();
      if (lebt && sichtbar) raf = requestAnimationFrame(schritt); else zuletzt = 0;
    }
    function los() { if (!raf && (sichtbar || HW.ruhig())) raf = requestAnimationFrame(schritt); }

    /* Einmal von selbst: sobald die Bühne zur Hälfte im Bild ist und das Modell steht */
    function starteVonSelbst() {
      if (modus !== 'warten' || HW.ruhig()) return;
      buehne.wecke().then(function (b) {
        if (!b || buehne.ohne3d || modus !== 'warten') return;
        setTimeout(function () { if (modus !== 'warten') return; modus = 'auto'; ziel = N; uhr = TAKT; los(); }, 450);
      });
    }
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (e) {
        var x = e[e.length - 1];
        sichtbar = x.isIntersecting;
        if (sichtbar && x.intersectionRatio >= 0.5) starteVonSelbst();
        if (sichtbar) los();
      }, { threshold: [0, 0.5] }).observe(buehneEl);
    } else { sichtbar = true; starteVonSelbst(); }

    /* Am Handy verdeckt der feste Knopf „Erstentwurf anfragen“ der Website sonst den Zollstock (schophuis.css blendet ihn so lange aus) */
    if (window.IntersectionObserver) new IntersectionObserver(function (e) {
      if (e[e.length - 1].isIntersecting) el.setAttribute('data-shp-zoll-im-bild', ''); else el.removeAttribute('data-shp-zoll-im-bild');
    }).observe(zollEl);

    HW.beiRuhigWechsel(function (ruhig) {
      if (ruhig && modus !== 'nutzer') { modus = 'nutzer'; ziel = N; zoll.setze(N); }
      los();
    });
    anzeige();
  }

  /* ================================================================== Teil 2: die Wege in den Entwurf */
  function wege(el, HW) {
    var dlg = el.querySelector('[data-shp-fenster]'), links = el.querySelectorAll('a[data-shp-ziel]');
    if (!links.length) return;
    var rahmen = dlg && dlg.querySelector('[data-shp-rahmen]'), laedt = dlg && dlg.querySelector('[data-shp-laedt]'), neu = dlg && dlg.querySelector('[data-shp-neu]');
    var blick = el.querySelector('[data-shp-blick]'), haupt = el.querySelector('a.hw-knopf[data-shp-ziel]');
    var adresse = el.querySelector('.hw-st-schophuis-blick [data-shp-adresse]');
    var mq = window.matchMedia ? window.matchMedia('(min-width: 900px) and (hover: hover) and (pointer: fine)') : null;
    var oeffner = null, warte = 0, gewollt = '', ueberlauf = '';
    function imFenster() { return !!(mq && mq.matches && dlg && dlg.showModal && rahmen); }
    function knopfFuer(ziel) { return dlg ? dlg.querySelector('[data-shp-wechsel="' + ziel + '"]') : null; }

    /* Am Handy läge der feste Knopf „Erstentwurf anfragen“ der Website sonst über den Zeilen-Knöpfen (schophuis.css blendet ihn so lange aus) */
    var rollen = el.querySelector('.hw-st-schophuis-rollen');
    if (rollen && window.IntersectionObserver) new IntersectionObserver(function (e) {
      if (e[e.length - 1].isIntersecting) el.setAttribute('data-shp-wege-im-bild', ''); else el.removeAttribute('data-shp-wege-im-bild');
    }).observe(rollen);

    /* Vorleser erfahren, was der Link tut */
    function hinweise() {
      var t = imFenster() ? ' (öffnet ein Fenster auf dieser Seite)' : ' (öffnet in neuem Tab)';
      Array.prototype.forEach.call(el.querySelectorAll('[data-shp-tab]'), function (s) { s.textContent = s.closest('[data-shp-nurtab], [data-shp-neu]') ? ' (öffnet in neuem Tab)' : t; });
    }
    hinweise();
    if (mq) { if (mq.addEventListener) mq.addEventListener('change', hinweise); else if (mq.addListener) mq.addListener(hinweise); }

    /* Die echte Seite einsetzen: immer ein frischer iframe, erst jetzt entsteht eine Verbindung */
    function zeigeSeite(ziel) {
      var knopf = knopfFuer(ziel); if (!knopf) return;
      var url = knopf.getAttribute('data-shp-url');
      Array.prototype.forEach.call(dlg.querySelectorAll('[data-shp-wechsel]'), function (x) { x.setAttribute('aria-pressed', x === knopf ? 'true' : 'false'); });
      if (neu) neu.href = url;
      var alt = rahmen.querySelector('iframe'); if (alt) alt.remove();
      clearTimeout(warte);
      laedt.textContent = 'Der Entwurf lädt.'; laedt.hidden = false;
      var f = document.createElement('iframe');
      f.className = 'hw-st-schophuis-fseite';
      f.title = 'Entwurf der Website für die Zimmerei Schophuis, ' + knopf.textContent;
      f.setAttribute('referrerpolicy', 'no-referrer');
      f.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-downloads allow-popups');
      f.addEventListener('load', function () { if (!f.parentNode) return; clearTimeout(warte); f.setAttribute('data-shp-da', ''); laedt.hidden = true; });
      f.src = url;
      rahmen.appendChild(f);
      warte = setTimeout(function () { if (f.parentNode && !f.hasAttribute('data-shp-da')) laedt.textContent = 'Der Entwurf braucht gerade länger. Du kannst ihn auch in einem neuen Tab öffnen.'; }, 12000);
    }
    function oeffne(ziel, von) {
      oeffner = von && von.getAttribute('aria-hidden') !== 'true' ? von : haupt;
      zeigeSeite(ziel);
      if (!dlg.open) {
        ueberlauf = document.documentElement.style.overflow;
        document.documentElement.style.overflow = 'hidden';   // die Seite dahinter rollt nicht mit
        dlg.showModal();
        try { history.pushState({ hwSchophuis: 1 }, ''); laenge = history.length; } catch (e) {}
      }
      HW.ereignis('Entwurf Schophuis: Fenster', ziel, el);
    }
    function schliesse() {
      if (dlg.open) dlg.close();
    }
    var laenge = 0;
    function zurueck() {
      schliesse();
      // Seitenwechsel im Fenster legen eigene Einträge an: alle zurücknehmen, dazu den eigenen
      try { var mehr = Math.max(0, history.length - laenge); if (laenge && (mehr || (history.state && history.state.hwSchophuis))) history.go(-(mehr + 1)); } catch (e) {}
      laenge = 0;
    }
    if (dlg) {
      dlg.addEventListener('close', function () {
        clearTimeout(warte);
        var f = rahmen && rahmen.querySelector('iframe'); if (f) f.remove();   // nichts lädt im Hintergrund weiter
        document.documentElement.style.overflow = ueberlauf;
        if (oeffner) { try { oeffner.focus({ preventScroll: true }); } catch (e) { oeffner.focus(); } }
      });
      dlg.addEventListener('cancel', function (e) { e.preventDefault(); zurueck(); });   // Escape
      var zu = dlg.querySelector('[data-shp-zu]'); if (zu) zu.addEventListener('click', zurueck);
      window.addEventListener('popstate', function () { laenge = 0; schliesse(); });      // Zurück-Taste des Browsers
      // Escape im Entwurf: der Entwurf kann {hw: 'zu'} schicken (nur von der eigenen Entwurfs-Adresse angenommen)
      window.addEventListener('message', function (e) {
        if (dlg.open && /^https:\/\/schophuis\.leonossendorf\.de$/.test(e.origin) && e.data && (e.data === 'hw-zu' || e.data.hw === 'zu')) zurueck();
      });
      Array.prototype.forEach.call(dlg.querySelectorAll('[data-shp-wechsel]'), function (x) {
        x.addEventListener('click', function () { var z = x.getAttribute('data-shp-wechsel'); zeigeSeite(z); HW.ereignis('Entwurf Schophuis: Fenster', z, el); });
      });
    }

    /* Großes Bildschirmfoto am Computer: zeigt die Seite des Knopfes, über dem die Maus steht (oder der den Fokus hat) */
    function ladeBild(b) { if (b && !b.getAttribute('src') && b.getAttribute('data-src')) b.src = b.getAttribute('data-src'); }
    function zeigeBild(ziel) {
      if (!blick || ziel === gewollt) return;
      var b = blick.querySelector('[data-shp-bild="' + ziel + '"]'); if (!b) return;
      gewollt = ziel; ladeBild(b);
      function um() {
        if (gewollt !== ziel) return;
        Array.prototype.forEach.call(blick.querySelectorAll('[data-shp-bild]'), function (x) { x.classList.toggle('hw-st-schophuis-an', x === b); });
        blick.setAttribute('data-shp-ziel', ziel);
        if (adresse && b.getAttribute('data-shp-adr')) adresse.textContent = b.getAttribute('data-shp-adr');   // Leiste des Browserrahmens
        var knopf = knopfFuer(ziel); if (knopf) blick.href = knopf.getAttribute('data-shp-url');
      }
      if (b.complete && b.naturalWidth) um(); else b.addEventListener('load', um, { once: true });
    }
    var wahl = el.querySelector('.hw-st-schophuis-wahl');
    if (blick && wahl) wahl.addEventListener('pointerenter', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      Array.prototype.forEach.call(blick.querySelectorAll('[data-shp-bild]'), ladeBild);
    }, { once: true });

    Array.prototype.forEach.call(links, function (a) {
      if (a !== blick) {
        a.addEventListener('pointerenter', function (e) { if (!e.pointerType || e.pointerType === 'mouse') zeigeBild(a.getAttribute('data-shp-ziel')); });
        a.addEventListener('focus', function () { zeigeBild(a.getAttribute('data-shp-ziel')); });
      }
      a.addEventListener('click', function (e) {
        if (e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        var ziel = a.getAttribute('data-shp-ziel');
        if (!imFenster() || a.hasAttribute('data-shp-nurtab')) { HW.ereignis('Entwurf Schophuis: neuer Tab', ziel, el); return; }
        e.preventDefault(); oeffne(ziel, a);
      });
    });
  }

  HW.station('schophuis', function (el, HW) {
    wege(el, HW);
    if (el.getAttribute('data-shp-art') === 'richtfest') richtfest(el, HW);
  });
})();
