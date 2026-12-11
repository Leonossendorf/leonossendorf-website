/* handwerk-dz_haus.js: das Haus der Dach-Seite als gemeinsamer Baustein (Nachbesserer N1, 09.12.2026).
   Geladen über data-hw-braucht="… dz_haus" (Dachrechner, Dachfenster-Station mit Gauben-Planer). Stellt HW.dzHaus bereit.
   Leon zum alten Haus: „Das Haus ist billo und nichtmal drehbar.“ Darum hier ein Haus auf Schauraum-Niveau, ganz aus Maßen gebaut:
   echte Proportionen (Traufe 3,60 m, Erdgeschoss 45 cm über Gelände), Sockel, Putzwände mit Laibungen, Fenster mit Blendrahmen,
   Flügeln, Glas und Fensterbank, Haustür mit Rahmen, Stoßgriff, Vordach und Stufen, Terrassentür hinten, Dachüberstand mit
   Ortgangbrett, Traufkasten und Untersicht, Regenrinne mit Fallrohr, Schornstein mit Anschlussblech, Deckung Reihe für Reihe
   (Tonziegel, Dachstein, Schiefer, Zink mit Stehfalz), Firstziegel bzw. Firstblech, Ortgangziegel, Kiesstreifen und Weg.
   Oberflächen wie im Hero (handwerk-schau-modell.js): Canvas-Texturen mit Bump, einmal erzeugt und von allen Bühnen geteilt.

   Aufbau: Alle Körper sind HW3D-Körper mit eigenen Dreiecken (tri), je Stoff zusammengefasst (wenige Zeichenaufrufe).
   Nach dem Laden setzt HW.dzHaus.veredle(b) Oberflächen, Normalen (rund bei Rinne, Rohr, First) und Texturkoordinaten in Metern.
   Planzustand (b.plan), Ein- und Ausblenden und Maße der Bühne funktionieren unverändert.

   HW.dzHaus.hausNeu({breite, laenge, neigung, ueberstand})  eigenes Haus einer Station (Meter, Grad), mit sparrenlaenge, dachflaeche, setze(), text()
   HW.dzHaus.masse(h, o)              Grundmaße G aus einem Haus (Meter, Grad) und o.deckung ('ton', 'dachstein', 'schiefer', 'zink')
   HW.dzHaus.huelle(G, o)             Körper des Hauses ohne Deckung (Kontext, Gruppe 'Haus')
   HW.dzHaus.deckung(G, o)            Deckung beider Seiten, First, Ortgang; o.reihen: true = einzelne Reihen mit ids (Dachrechner)
   HW.dzHaus.dachfenster(G, sg, x, y) Dachfenster mit Eindeckrahmen auf der Dachseite sg (−1 vorn, +1 hinten), x längs, y entlang der Fläche
   HW.dzHaus.dachrechner(h, deckung)  Modell des Dachrechners (Haus, Reihen, Dämmung, Sparren)
   HW.dzHaus.Netz, .fenster, .kiste … Bausteine für eigene Körper (Gaube)
   HW.dzHaus.laden(b, modell, o)      b.laden() und danach veredle(b). Immer statt b.laden() benutzen. */
(function () {
  'use strict';
  if (!window.HW || HW.dzHaus) return;
  var EINS = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  var HANDY = !!(window.matchMedia && window.matchMedia('(max-width: 860px), (pointer: coarse)').matches);
  var RUND = HANDY ? 10 : 16;
  var RAD = Math.PI / 180;

  /* ---------- Vektoren ---------- */
  function add(a, b, f) { f = f == null ? 1 : f; return [a[0] + b[0] * f, a[1] + b[1] * f, a[2] + b[2] * f]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function mul(a, f) { return [a[0] * f, a[1] * f, a[2] * f]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function kreuz(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { var l = Math.sqrt(dot(a, a)) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  /* Rahmen: Ursprung O, Achsen X, Y, Z (Einheitsvektoren). Punkt in Rahmenkoordinaten -> Modell */
  function R(O, X, Y, Z) { return { O: O, X: X, Y: Y, Z: Z }; }
  function P(F, x, y, z) { return [F.O[0] + F.X[0] * x + F.Y[0] * y + F.Z[0] * z, F.O[1] + F.X[1] * x + F.Y[1] * y + F.Z[1] * z, F.O[2] + F.X[2] * x + F.Y[2] * y + F.Z[2] * z]; }
  var WELT = R([0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]);
  function ankerVon(F, x, y, z) { return { anker: P(F, x || 0, y || 0, z || 0), achsen: [F.X, F.Y, F.Z] }; }

  /* ---------- Netz: sammelt Dreiecke mit Normalen und Texturkoordinaten (Meter) ---------- */
  function Netz() { this.p = []; this.n = []; this.u = []; }
  /* Texturkoordinaten einer ebenen Fläche: die zwei Achsen von A, die am wenigsten zur Normalen zeigen; in Metern ab A.anker */
  function uvAchsen(n, A) {
    var ax = A ? A.achsen : WELT_ACHSEN, d = [Math.abs(dot(n, ax[0])), Math.abs(dot(n, ax[1])), Math.abs(dot(n, ax[2]))];
    var k = d[0] >= d[1] && d[0] >= d[2] ? 0 : (d[1] >= d[2] ? 1 : 2);
    return k === 0 ? [ax[1], ax[2]] : k === 1 ? [ax[0], ax[2]] : [ax[0], ax[1]];
  }
  var WELT_ACHSEN = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  function uvPunkt(p, ach, A) { var o = A ? A.anker : [0, 0, 0], q = sub(p, o); return [dot(q, ach[0]) / 1000, dot(q, ach[1]) / 1000]; }
  Netz.prototype.drei = function (a, b, c, na, nb, nc, ua, ub, uc) {
    var f = kreuz(sub(b, a), sub(c, a)), m = add(add(na, nb), nc), t;
    if (dot(f, f) < 1e-9) return;
    if (dot(f, m) < 0) { t = b; b = c; c = t; t = nb; nb = nc; nc = t; t = ub; ub = uc; uc = t; }
    this.p.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    this.n.push(na[0], na[1], na[2], nb[0], nb[1], nb[2], nc[0], nc[1], nc[2]);
    this.u.push(ua[0], ua[1], ub[0], ub[1], uc[0], uc[1]);
  };
  /* ebene Fläche (konvex, Punkte im Umlauf) mit Normalenrichtung hinweis */
  Netz.prototype.flaeche = function (pts, hinweis, A) {
    var n = norm(kreuz(sub(pts[1], pts[0]), sub(pts[2], pts[0])));
    if (pts.length > 3 && dot(n, n) < 0.5) n = norm(kreuz(sub(pts[2], pts[0]), sub(pts[3], pts[0])));
    if (hinweis && dot(n, hinweis) < 0) n = mul(n, -1);
    var ach = uvAchsen(n, A), uv = pts.map(function (p) { return uvPunkt(p, ach, A); });
    for (var i = 1; i < pts.length - 1; i++) this.drei(pts[0], pts[i], pts[i + 1], n, n, n, uv[0], uv[i], uv[i + 1]);
    return this;
  };
  /* Prisma: konvexes Vieleck pts [[x, y], …] in der X/Y-Ebene von F, von z0 bis z1 entlang F.Z */
  Netz.prototype.prisma = function (F, pts, z0, z1, A) {
    if (z1 < z0) { var t = z0; z0 = z1; z1 = t; }
    if (z1 - z0 < 0.01 || pts.length < 3) return this;
    var unten = pts.map(function (q) { return P(F, q[0], q[1], z0); }), oben = pts.map(function (q) { return P(F, q[0], q[1], z1); });
    var cx = 0, cy = 0; pts.forEach(function (q) { cx += q[0]; cy += q[1]; }); cx /= pts.length; cy /= pts.length;
    var mitte = P(F, cx, cy, (z0 + z1) / 2);
    this.flaeche(unten, mul(F.Z, -1), A).flaeche(oben, F.Z, A);
    for (var i = 0; i < pts.length; i++) {
      var j = (i + 1) % pts.length, a = unten[i], b = unten[j], c = oben[j], d = oben[i];
      var aus = sub(mul(add(a, c), 0.5), mitte);
      this.flaeche([a, b, c, d], aus, A);
    }
    return this;
  };
  Netz.prototype.kiste = function (F, x0, x1, y0, y1, z0, z1, A) {
    if (x1 < x0) { var t = x0; x0 = x1; x1 = t; }
    if (y1 < y0) { t = y0; y0 = y1; y1 = t; }
    if (x1 - x0 < 0.01 || y1 - y0 < 0.01) return this;
    return this.prisma(F, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1, A);
  };
  /* Keil: Grundfläche x0..x1 × y0..y1 in F, unten z0, oben bei y0 zA und bei y1 zB (Dachreihe: unten dicker) */
  Netz.prototype.keil = function (F, x0, x1, y0, y1, z0, zA, zB, A) {
    var G = R(F.O, F.Y, F.Z, F.X);
    return this.prisma(G, [[y0, z0], [y1, z0], [y1, zB], [y0, zA]], x0, x1, A);
  };
  /* Zylinder von a nach b, Radius r (r1 am Ende), runde Normalen; kappen: Deckel an beiden Enden */
  Netz.prototype.zylinder = function (a, b, r, o) {
    o = o || {};
    var seg = o.seg || RUND, r1 = o.r1 != null ? o.r1 : r, d = sub(b, a), len = Math.sqrt(dot(d, d)); if (len < 0.01) return this;
    var w = mul(d, 1 / len), h = Math.abs(w[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], e1 = norm(kreuz(w, h)), e2 = kreuz(w, e1), i;
    var ring = [];
    for (i = 0; i <= seg; i++) { var t = i / seg * Math.PI * 2, n = add(mul(e1, Math.cos(t)), e2, Math.sin(t)); ring.push(n); }
    for (i = 0; i < seg; i++) {
      var n0 = ring[i], n1 = ring[i + 1], u0 = i / seg * 2 * Math.PI * r / 1000, u1 = (i + 1) / seg * 2 * Math.PI * r / 1000;
      var A0 = add(a, n0, r), A1 = add(a, n1, r), B0 = add(b, n0, r1), B1 = add(b, n1, r1);
      this.drei(A0, A1, B1, n0, n1, n1, [u0, 0], [u1, 0], [u1, len / 1000]);
      this.drei(A0, B1, B0, n0, n1, n0, [u0, 0], [u1, len / 1000], [u0, len / 1000]);
    }
    if (o.kappen) {
      var self = this;
      [[a, r, mul(w, -1)], [b, r1, w]].forEach(function (k) {
        for (i = 0; i < seg; i++) {
          var p0 = add(k[0], ring[i], k[1]), p1 = add(k[0], ring[i + 1], k[1]);
          self.drei(k[0], p0, p1, k[2], k[2], k[2], [0, 0], [ring[i][0] * k[1] / 1000, ring[i][1] * k[1] / 1000], [ring[i + 1][0] * k[1] / 1000, ring[i + 1][1] * k[1] / 1000]);
        }
      });
    }
    return this;
  };
  /* Zug: Querschnitt (Liste [y, z, ny, nz] in F.Y/F.Z) entlang F.X von x0 bis x1; profB: anderer Querschnitt am Ende (gleiche Länge) */
  Netz.prototype.zug = function (F, prof, x0, x1, profB) {
    profB = profB || prof;
    var v = 0;
    for (var i = 0; i < prof.length - 1; i++) {
      var a = prof[i], b = prof[i + 1], c = profB[i], d = profB[i + 1];
      var dv = Math.sqrt(Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2)) / 1000;
      var A0 = P(F, x0, a[0], a[1]), A1 = P(F, x0, b[0], b[1]), B0 = P(F, x1, c[0], c[1]), B1 = P(F, x1, d[0], d[1]);
      var na = norm(add(mul(F.Y, a[2]), F.Z, a[3])), nb = norm(add(mul(F.Y, b[2]), F.Z, b[3]));
      this.drei(A0, A1, B1, na, nb, nb, [x0 / 1000, v], [x0 / 1000, v + dv], [x1 / 1000, v + dv]);
      this.drei(A0, B1, B0, na, nb, na, [x0 / 1000, v], [x1 / 1000, v + dv], [x1 / 1000, v]);
      v += dv;
    }
    return this;
  };
  Netz.prototype.leer = function () { return !this.p.length; };
  Netz.prototype.koerper = function (extra) {
    var k = { tri: new Float32Array(this.p), dzNor: new Float32Array(this.n), dzUV: new Float32Array(this.u), m: EINS, aussen: true, kanten: false, waehlbar: false };
    for (var x in extra) k[x] = extra[x];
    return k;
  };
  /* Sammlung: je Schlüssel (Stoff, Gruppe) ein Netz; liste() macht daraus Körper */
  function Sammlung(grund) { this.n = {}; this.ord = []; this.grund = grund || {}; }
  Sammlung.prototype.netz = function (stoff, extra) {
    var e = extra || {}, key = stoff + '|' + (e.gruppe || '') + '|' + (e.id || '') + '|' + (e.name || '');
    if (!this.n[key]) { this.n[key] = { netz: new Netz(), stoff: stoff, extra: e }; this.ord.push(key); }
    return this.n[key].netz;
  };
  Sammlung.prototype.liste = function () {
    var self = this, out = [];
    this.ord.forEach(function (k) {
      var e = self.n[k]; if (e.netz.leer()) return;
      var x = {}, q; for (q in self.grund) x[q] = self.grund[q]; for (q in e.extra) x[q] = e.extra[q];
      x.stoff = e.stoff; if (!x.name) x.name = NAMEN[e.stoff] || 'Haus';
      out.push(e.netz.koerper(x));
    });
    return out;
  };
  var NAMEN = { dzPutz: 'Außenwand', dzSockel: 'Sockel', dzRahmen: 'Rahmen', dzGlas: 'Glas', dzAlu: 'Fensterbank', dzStahl: 'Griff', dzTuer: 'Haustür',
    dzBeton: 'Stufen', dzKies: 'Kiesstreifen', dzPflaster: 'Weg', dzUntersicht: 'Untersicht', dzKlinker: 'Schornstein', dzKappe: 'Abdeckung',
    dzZink: 'Zink', dzTon: 'Tonziegel', dzDachstein: 'Dachstein', dzSchiefer: 'Schiefer', dzDaemm: 'Dämmung', dzLaerche: 'Lärchenholz', dzZinkWand: 'Zink', dzSchieferWand: 'Schiefer' };

  /* ---------- Deckungen ---------- */
  /* R: sichtbare Länge einer Reihe (mm), D: Höhe über Sparren (Latten und Stein), stufe: Reihe unten dicker. Faustmaße, ohne Quelle. */
  var DECK = {
    ton: { stoff: 'dzTon', R: 340, D: 70, stufe: 30, first: 'rund', ortgang: 'ziegel' },
    dachstein: { stoff: 'dzDachstein', R: 345, D: 72, stufe: 34, first: 'rund', ortgang: 'ziegel' },
    schiefer: { stoff: 'dzSchiefer', R: 220, D: 55, stufe: 11, first: 'kappe', kappe: 'dzRahmen', ortgang: 'blech', blech: 'dzRahmen' },
    zink: { stoff: 'dzZink', R: 0, D: 45, stufe: 0, naht: 520, first: 'kappe', kappe: 'dzZink', ortgang: 'blech', blech: 'dzZink' }
  };

  /* ---------- Grundmaße ---------- */
  function masse(h, o) {
    o = o || {};
    var B = h.breite * 1000, L = h.laenge * 1000, ue = (h.ueberstand != null ? h.ueberstand : 0.3) * 1000, a = h.neigung * RAD;
    var G = { B: B, L: L, ue: ue, a: a, c: Math.cos(a), s: Math.sin(a), ta: Math.tan(a), Hw: 3600, zf: 450, T: 365, dE: 250, Lr: L + 2 * ue };
    G.deck = DECK[o.deckung] || DECK.ton; G.D = G.deck.D; G.stufe = G.deck.stufe;
    G.zE = G.Hw + G.dE - ue * G.ta;                // Oberkante Sparren an der Traufe (Spitze des Überstands)
    G.zR = G.Hw + G.dE + B / 2 * G.ta;             // Oberkante Sparren am First
    G.S = (B / 2 + ue) / G.c;                      // Länge der Dachfläche von der Traufe bis zum First
    G.Z0 = G.Hw + G.dE + (G.D + G.stufe / 2) / G.c;
    G.oben = function (y) { return G.Z0 + (B / 2 - Math.abs(y)) * G.ta; };          // Oberfläche der Deckung
    G.wandOben = function (y) { return G.Hw + (B / 2 - Math.abs(y)) * G.ta; };       // Oberkante Giebelwand (unter den Sparren)
    G.seite = function (sg) {
      return R([sg > 0 ? G.Lr / 2 : -G.Lr / 2, sg * (B / 2 + ue), G.zE], sg > 0 ? [-1, 0, 0] : [1, 0, 0], [0, -sg * G.c, G.s], [0, sg * G.s, G.c]);
    };
    G.lokal = function (F, p) { var q = sub(p, F.O); return [dot(q, F.X), dot(q, F.Y), dot(q, F.Z)]; };
    return G;
  }

  /* ---------- Fenster und Türen in einer Wand ----------
     W: Wandrahmen (X entlang der Wand, Y nach oben, Z nach außen; Außenfläche bei z = 0). o: u0, u1, z0, z1 (Rahmenaußenmaß),
     fluegel (Anzahl), tief (Vorderkante Blendrahmen hinter der Außenfläche), bank (Fensterbank außen), art 'fenster' | 'tuer' | 'terrasse',
     S: Sammlung, extra: Gruppe usw. */
  function fenster(S, W, o) {
    var ex = o.extra || {}, rah = S.netz('dzRahmen', ex), gl = S.netz('dzGlas', ex), al = S.netz(o.bankStoff || 'dzAlu', ex);
    var u0 = o.u0, u1 = o.u1, z0 = o.z0, z1 = o.z1, t = o.tief == null ? 95 : o.tief, bt = o.rahmenTiefe || 78, bw = o.rahmen || 68;
    var tuer = o.art === 'tuer' || o.art === 'terrasse';
    // Blendrahmen
    rah.kiste(W, u0, u1, z1 - bw, z1, -t - bt, -t);
    rah.kiste(W, u0, u0 + bw, z0 + (tuer ? 0 : bw), z1 - bw, -t - bt, -t).kiste(W, u1 - bw, u1, z0 + (tuer ? 0 : bw), z1 - bw, -t - bt, -t);
    if (!tuer) rah.kiste(W, u0, u1, z0, z0 + bw, -t - bt, -t);
    else al.kiste(W, u0 + bw, u1 - bw, z0, z0 + 22, -t - bt, -t + 25);   // Schwelle
    if (o.art === 'tuer') return;   // Türblatt macht tuerBlatt()
    // Flügel (Rahmen 62 mm, etwas hinter der Vorderkante) und Glas
    var n = Math.max(1, o.fluegel || 1), fw = 60, iu0 = u0 + bw - 14, iu1 = u1 - bw + 14, iz0 = (tuer ? z0 + 22 : z0 + bw - 14), iz1 = z1 - bw + 14, b = (iu1 - iu0) / n;
    var f0 = -t - 62, f1 = -t - 6;
    for (var i = 0; i < n; i++) {
      var a0 = iu0 + i * b, a1 = a0 + b;
      rah.kiste(W, a0, a1, iz0, iz0 + fw + (tuer ? 40 : 0), f0, f1).kiste(W, a0, a1, iz1 - fw, iz1, f0, f1);
      rah.kiste(W, a0, a0 + fw, iz0 + fw, iz1 - fw, f0, f1).kiste(W, a1 - fw, a1, iz0 + fw, iz1 - fw, f0, f1);
      gl.kiste(W, a0 + fw - 4, a1 - fw + 4, iz0 + fw + (tuer ? 40 : 0) - 4, iz1 - fw + 4, -t - 38, -t - 32);
    }
    // Fensterbank außen mit Tropfkante
    if (o.bank !== false && !tuer) {
      var vor = o.bankVor == null ? 45 : o.bankVor;
      al.kiste(W, u0 - 22, u1 + 22, z0 - 30, z0, -t - bt + 10, vor);
      al.kiste(W, u0 - 22, u1 + 22, z0 - 62, z0 - 30, vor - 10, vor);
    }
  }
  /* Haustür: Blatt aus Holz mit Glasstreifen und Stoßgriff, dazu Vordach, Leuchte und zwei Stufen */
  function haustuer(S, W, u0, u1, z0, z1) {
    var holz = S.netz('dzTuer'), rah = S.netz('dzRahmen'), gl = S.netz('dzGlas'), st = S.netz('dzStahl'), be = S.netz('dzBeton');
    var t = 95, bw = 80;
    fenster(S, W, { u0: u0, u1: u1, z0: z0, z1: z1, art: 'tuer', rahmen: bw });
    var a0 = u0 + bw, a1 = u1 - bw, b0 = z0 + 22, b1 = z1 - bw;
    var A = ankerVon(W, 0, 0, 0);
    A = { anker: A.anker, achsen: [W.X, W.Y, W.Z] };
    holz.kiste(W, a0, a1, b0, b1, -t - 68, -t - 10, A);
    // drei feine Fugen quer
    [0.3, 0.52, 0.74].forEach(function (f) { var zz = b0 + (b1 - b0) * f; rah.kiste(W, a0 + 1, a1 - 1, zz - 4, zz + 4, -t - 12, -t - 8); });
    // Glasstreifen an der Bandseite
    var gs0 = a0 + 110, gs1 = gs0 + 130;
    rah.kiste(W, gs0 - 14, gs1 + 14, b0 + 260, b1 - 260, -t - 14, -t - 6);
    gl.kiste(W, gs0, gs1, b0 + 274, b1 - 274, -t - 12, -t - 4);
    // Stoßgriff (Edelstahl) mit zwei Haltern
    var gx = a1 - 120, gz0 = b0 + 520, gz1 = b0 + 1700;
    st.kiste(W, gx - 14, gx + 14, gz0, gz1, -t + 30, -t + 58);
    st.kiste(W, gx - 9, gx + 9, gz0 + 120, gz0 + 150, -t - 10, -t + 30).kiste(W, gx - 9, gx + 9, gz1 - 150, gz1 - 120, -t - 10, -t + 30);
    // Vordach (dunkle Platte mit Kante)
    rah.kiste(W, u0 - 420, u1 + 420, z1 + 230, z1 + 300, 0, 1150);
    rah.kiste(W, u0 - 420, u1 + 420, z1 + 175, z1 + 230, 1110, 1150);
    // Wandleuchte
    var lu = u1 + 300, lz = z0 + 1850;
    rah.kiste(W, lu - 40, lu + 40, lz + 60, lz + 140, 0, 30);
    rah.zylinder(P(W, lu, lz, 95), P(W, lu, lz + 240, 95), 42, { kappen: true });
    // Podest mit zwei Stufen
    be.kiste(W, u0 - 380, u1 + 380, 0, z0 / 2, 0, 1250).kiste(W, u0 - 380, u1 + 380, z0 / 2, z0, 0, 900);
  }

  /* ---------- Wand mit Öffnungen ----------
     Wand in W (X entlang, Y hoch, Z nach außen), Dicke T nach innen. Fläche u von uA bis uB, unten(u) und oben(u) stückweise gerade
     mit Knicken bei knicke[]. oeff: [{ u0, u1, z0, z1 }]. Zerlegt in senkrechte Streifen aus Prismen (Laibungen entstehen von selbst). */
  function wand(netz, W, uA, uB, unten, oben, knicke, oeff, T) {
    var xs = [uA, uB].concat(knicke || []);
    oeff.forEach(function (o) { xs.push(Math.max(uA, o.u0), Math.min(uB, o.u1)); });
    xs = xs.filter(function (x) { return x >= uA - 0.01 && x <= uB + 0.01; }).sort(function (a, b) { return a - b; });
    for (var i = 0; i < xs.length - 1; i++) {
      var a = xs[i], b = xs[i + 1]; if (b - a < 0.5) continue;
      var m = (a + b) / 2, lo = unten(m), hiA = oben(a + 0.001), hiB = oben(b - 0.001);
      var drin = oeff.filter(function (o) { return o.u0 <= a + 0.01 && o.u1 >= b - 0.01; }).sort(function (p, q) { return p.z0 - q.z0; });
      var cur = lo;
      drin.forEach(function (o) {
        if (o.z0 > cur + 0.5) netz.prisma(W, [[a, cur], [b, cur], [b, o.z0], [a, o.z0]], -T, 0);
        cur = Math.max(cur, o.z1);
      });
      if (Math.min(hiA, hiB) > cur + 0.5) netz.prisma(W, [[a, cur], [b, cur], [b, hiB], [a, hiA]], -T, 0);
      else if (Math.max(hiA, hiB) > cur + 0.5) {   // Ende der Dachschräge über einer Öffnung (sollte nicht vorkommen)
        netz.prisma(W, [[a, cur], [b, cur], [b, Math.max(hiB, cur)], [a, Math.max(hiA, cur)]], -T, 0);
      }
    }
  }
  /* Plätze für n gleich breite Fenster in einem Abschnitt [s0, s1]: mindestens 1,30 m Wand dazwischen */
  function plaetze(s0, s1, w) {
    var len = s1 - s0; if (len < w) return [];
    var n = Math.max(0, Math.floor((len + 1300) / (w + 1300))), out = [];
    for (var i = 0; i < n; i++) out.push(s0 + len * (i + 0.5) / n);
    return out;
  }

  /* ---------- Das Haus ohne Deckung ---------- */
  function huelle(G, o) {
    o = o || {};
    var S = new Sammlung({ gruppe: 'Haus', waehlbar: false });
    var B = G.B, L = G.L, T = G.T, Hw = G.Hw, zf = G.zf, ta = G.ta;
    var putz = S.netz('dzPutz'), sock = S.netz('dzSockel');
    var fz0 = zf + 900, fz1 = zf + 2250, FW = 1250;
    // Wandrahmen: vorn (y = −B/2), hinten, Giebel links (x = −L/2), Giebel rechts
    var Wv = R([0, -B / 2, 0], [1, 0, 0], [0, 0, 1], [0, -1, 0]), Wh = R([0, B / 2, 0], [-1, 0, 0], [0, 0, 1], [0, 1, 0]);
    var Wl = R([-L / 2, 0, 0], [0, -1, 0], [0, 0, 1], [-1, 0, 0]), Wr = R([L / 2, 0, 0], [0, 1, 0], [0, 0, 1], [1, 0, 0]);
    // Vorn: Haustür und Fenster
    var ud = Math.max(-L / 2 + 1300, -0.1 * L), oeffV = [{ u0: ud - 560, u1: ud + 560, z0: zf, z1: zf + 2250 }];
    var fV = plaetze(-L / 2 + 650, ud - 560 - 450, FW).concat(plaetze(ud + 560 + 450, L / 2 - 650, FW));
    fV.forEach(function (u) { oeffV.push({ u0: u - FW / 2, u1: u + FW / 2, z0: fz0 - 30, z1: fz1 }); });
    // Hinten: Terrassentür und Fenster
    var ut = Math.min(L / 2 - 1600, 0.08 * L), oeffH = [{ u0: ut - 1050, u1: ut + 1050, z0: zf, z1: zf + 2250 }];
    var fH = plaetze(-L / 2 + 650, ut - 1050 - 450, FW).concat(plaetze(ut + 1050 + 450, L / 2 - 650, FW));
    fH.forEach(function (u) { oeffH.push({ u0: u - FW / 2, u1: u + FW / 2, z0: fz0 - 30, z1: fz1 }); });
    // Giebel: zwei Fenster unten, oben zwei, eins oder keins (je nachdem, was unter die Schräge passt)
    var gU = [], gO = [], ob0 = zf + 2750 + 850;
    [-B / 4, B / 4].forEach(function (u) { if (Math.abs(u) + FW / 2 < B / 2 - T - 300) gU.push(u); });
    function passt(uc, w, z1) { return z1 + 420 <= G.wandOben(Math.abs(uc) + w / 2); }
    var ow = 1000, oh = 1200;
    if (passt(B * 0.15, ow, ob0 + oh) && B * 0.15 - ow / 2 > 250) gO = [{ u: -B * 0.15, w: ow, h: oh }, { u: B * 0.15, w: ow, h: oh }];
    else if (passt(0, 1250, ob0 + oh)) gO = [{ u: 0, w: 1250, h: oh }];
    else if (passt(0, 900, ob0 + 900)) gO = [{ u: 0, w: 900, h: 900 }];
    function giebelOeff() {
      var l = gU.map(function (u) { return { u0: u - FW / 2, u1: u + FW / 2, z0: fz0 - 30, z1: fz1 }; });
      gO.forEach(function (g) { l.push({ u0: g.u - g.w / 2, u1: g.u + g.w / 2, z0: ob0 - 30, z1: ob0 + g.h }); });
      return l;
    }
    var oeffG = giebelOeff();
    // Wände
    function eben() { return Hw; }
    wand(putz, Wv, -L / 2, L / 2, function () { return 0; }, eben, [], oeffV, T);
    wand(putz, Wh, -L / 2, L / 2, function () { return 0; }, eben, [], oeffH, T);
    [Wl, Wr].forEach(function (W) {
      wand(putz, W, -B / 2, B / 2, function (u) { return Math.abs(u) > B / 2 - T ? Hw : 0; }, function (u) { return G.wandOben(u); },
        [0, -B / 2 + T, B / 2 - T], oeffG, T);
    });
    // Sockel (Spritzwasserbereich, dunkler Putz, 18 mm vor der Wand)
    var sh = zf - 10;
    sock.kiste(Wv, -L / 2 - 18, L / 2 + 18, 0, sh, 0, 18).kiste(Wh, -L / 2 - 18, L / 2 + 18, 0, sh, 0, 18);
    sock.kiste(Wl, -B / 2, B / 2, 0, sh, 0, 18).kiste(Wr, -B / 2, B / 2, 0, sh, 0, 18);
    // Fenster und Türen
    fV.forEach(function (u) { fenster(S, Wv, { u0: u - FW / 2, u1: u + FW / 2, z0: fz0, z1: fz1, fluegel: 2 }); });
    fH.forEach(function (u) { fenster(S, Wh, { u0: u - FW / 2, u1: u + FW / 2, z0: fz0, z1: fz1, fluegel: 2 }); });
    fenster(S, Wh, { u0: ut - 1050, u1: ut + 1050, z0: zf, z1: zf + 2250, fluegel: 2, art: 'terrasse' });
    S.netz('dzBeton').kiste(Wh, ut - 1300, ut + 1300, 0, zf - 30, 0, 600);
    [Wl, Wr].forEach(function (W) {
      gU.forEach(function (u) { fenster(S, W, { u0: u - FW / 2, u1: u + FW / 2, z0: fz0, z1: fz1, fluegel: 2 }); });
      gO.forEach(function (g) { fenster(S, W, { u0: g.u - g.w / 2, u1: g.u + g.w / 2, z0: ob0, z1: ob0 + g.h, fluegel: g.w >= 1000 ? 2 : 1 }); });
    });
    haustuer(S, Wv, ud - 560, ud + 560, zf, zf + 2250);
    // Traufe, Ortgang, Untersicht, Rinne, Fallrohr je Dachseite
    traufe(S, G);
    schornstein(S, G, o);
    // Kiesstreifen ums Haus und Weg zur Tür (zählen nicht zum Bildausschnitt)
    var kies = S.netz('dzKies', { ohneRahmen: true, name: 'Kiesstreifen' }), weg = S.netz('dzPflaster', { ohneRahmen: true, name: 'Weg' }), kb = 320;
    kies.kiste(WELT, -L / 2 - 18 - kb, L / 2 + 18 + kb, -B / 2 - 18 - kb, -B / 2 - 18, 0, 28).kiste(WELT, -L / 2 - 18 - kb, L / 2 + 18 + kb, B / 2 + 18, B / 2 + 18 + kb, 0, 28);
    kies.kiste(WELT, -L / 2 - 18 - kb, -L / 2 - 18, -B / 2 - 18, B / 2 + 18, 0, 28).kiste(WELT, L / 2 + 18, L / 2 + 18 + kb, -B / 2 - 18, B / 2 + 18, 0, 28);
    weg.kiste(WELT, ud - 750, ud + 750, -B / 2 - 1250 - 2600, -B / 2 - 1250, 0, 24);
    return S.liste();
  }

  /* Traufe (Traufbrett, Untersicht, Rinne, Fallrohr), Ortgang (Ortgangbrett, Untersicht), Abschluss des Traufkastens */
  function traufe(S, G) {
    var rah = S.netz('dzRahmen'), unt = S.netz('dzUntersicht'), zi = S.netz('dzZink', { name: 'Regenrinne' }), B = G.B, Lr = G.Lr, ue = G.ue, c = G.c, ta = G.ta;
    [-1, 1].forEach(function (sg) {
      var ye = sg * (B / 2 + ue), zE = G.zE, F = G.seite(sg), yw = sg * B / 2;
      var zu = zE - 265;                                          // Unterkante Traufkasten
      // Traufbrett (senkrecht), Untersicht (waagerecht)
      rah.kiste(WELT, -Lr / 2 - 25, Lr / 2 + 25, ye, ye + sg * 26, zu, zE + 28);
      unt.kiste(WELT, -Lr / 2, Lr / 2, yw, ye, zu, zu + 22, { anker: [0, 0, 0], achsen: WELT_ACHSEN });
      // Ortgang beider Giebel: Brett und Untersicht entlang der Dachfläche
      [[-25, 0, -25, G.ue], [G.Lr, G.Lr + 25, G.Lr - G.ue, G.Lr + 25]].forEach(function (q) {
        rah.kiste(F, q[0], q[1], -30, G.S + 30, -245, G.D - 8);
        unt.kiste(F, q[2], q[3], 0, G.S, -235, -205, ankerVon(F));
      });
      // Abschluss des Traufkastens an beiden Enden (bis unter die Untersicht der Schräge)
      var Wk = R([0, 0, 0], [0, 1, 0], [0, 0, 1], [1, 0, 0]);
      [-Lr / 2 - 25, Lr / 2].forEach(function (x0) {
        var y0 = yw, y1 = ye + sg * 26, z0 = zu, zo = function (y) { return G.Hw + G.dE + (B / 2 - Math.abs(y)) * ta - 240 / c; };
        rah.prisma(R([x0, 0, 0], [0, 1, 0], [0, 0, 1], [1, 0, 0]), [[y0, z0], [y1, z0], [y1, zo(y1) + 10], [y0, zo(y0) + 10]], 0, 25);
      });
      void Wk;
      // Rinne: halbrund 2 × 80 mm, Wulst vorn, Böden an den Enden
      var Rr = 78, yc = ye + sg * (26 + Rr + 6), zc = zE - 30;
      var FR = R([-Lr / 2 - 60, yc, zc], [1, 0, 0], [0, sg, 0], [0, 0, 1]);
      var aussen = [], innen = [], k, th;
      for (k = 0; k <= 12; k++) { th = Math.PI * k / 12; aussen.push([Rr * Math.cos(th), -Rr * Math.sin(th), Math.cos(th), -Math.sin(th)]); }
      for (k = 12; k >= 0; k--) { th = Math.PI * k / 12; innen.push([(Rr - 4) * Math.cos(th), -(Rr - 4) * Math.sin(th), -Math.cos(th), Math.sin(th)]); }
      zi.zug(FR, aussen, 0, Lr + 120).zug(FR, innen, 0, Lr + 120);
      zi.zylinder(P(FR, 0, Rr + 6, 4), P(FR, Lr + 120, Rr + 6, 4), 11, { seg: 8 });
      var boden = []; for (k = 0; k <= 12; k++) { th = Math.PI * k / 12; boden.push([Rr * Math.cos(th), -Rr * Math.sin(th)]); }
      var FB = R(FR.O, FR.Y, FR.Z, FR.X);
      zi.prisma(FB, boden, 0, 4).prisma(FB, boden, Lr + 116, Lr + 120);
      // Fallrohr an einer Ecke: Stutzen, Bogen zur Wand, Standrohr, Schellen
      var xf = sg < 0 ? G.L / 2 - 260 : -G.L / 2 + 260, rr = 50, yW = sg * (B / 2 + 18 + rr + 30);
      var p0 = [xf, yc, zc - Rr + 10], p1 = [xf, yc, zc - Rr - 120], d = Math.abs(yc - yW), p2 = [xf, yW, p1[2] - d * 0.9], p3 = [xf, yW, 380], p4 = [xf, yW, 0];
      zi.zylinder(p0, p1, rr).zylinder(p1, p2, rr).zylinder(p2, p3, rr);
      zi.zylinder(add(p1, [0, 0, 40]), add(p1, [0, 0, -40]), rr + 4).zylinder(add(p2, [0, 0, 50]), add(p2, [0, 0, -50]), rr + 4);
      rah.zylinder(add(p3, [0, 0, 60]), p4, rr + 6, { kappen: true });
      [1300, 2600].forEach(function (zs) {
        if (zs > p2[2] - 200) return;
        rah.zylinder([xf, yW, zs - 18], [xf, yW, zs + 18], rr + 7);
        rah.kiste(WELT, xf - 10, xf + 10, sg * B / 2, yW - sg * (rr + 4), zs - 12, zs + 12);
      });
    });
  }

  /* Schornstein auf der hinteren Dachseite mit Abdeckplatte, Abgasrohr und Anschlussblech */
  function schornstein(S, G, o) {
    if (o && o.schornstein === false) return;
    var kl = S.netz('dzKlinker'), ka = S.netz('dzKappe'), st = S.netz('dzStahl'), zi = S.netz('dzZink', { name: 'Anschlussblech' });
    var xs = -0.22 * G.L, ys = G.B * 0.19, a = 270, zt = G.oben(0) + 520;
    kl.kiste(WELT, xs - a, xs + a, ys - a, ys + a, G.Hw, zt);
    ka.kiste(WELT, xs - a - 45, xs + a + 45, ys - a - 45, ys + a + 45, zt, zt + 70);
    st.zylinder([xs + 60, ys, zt + 70], [xs + 60, ys, zt + 290], 75, { kappen: true });
    // Anschlussblech auf der Deckung: Kehle oben, Schürze unten, Seiten
    var F = G.seite(1), q = [G.lokal(F, [xs - a, ys - a, 0]), G.lokal(F, [xs + a, ys + a, 0]), G.lokal(F, [xs - a, ys + a, 0]), G.lokal(F, [xs + a, ys - a, 0])];
    // Lokale Koordinaten in der Dachebene (y aus der Projektion der waagerechten Lage)
    var xl0 = Math.min(q[0][0], q[1][0]), xl1 = Math.max(q[0][0], q[1][0]);
    var yl = function (y) { return (G.B / 2 + G.ue - y) / G.c; };
    var y0 = Math.min(yl(ys - a), yl(ys + a)), y1 = Math.max(yl(ys - a), yl(ys + a)), zb = G.D + G.stufe + 2, A = ankerVon(F);
    zi.kiste(F, xl0 - 120, xl1 + 120, y0 - 170, y0, zb, zb + 6, A).kiste(F, xl0 - 120, xl1 + 120, y1, y1 + 220, zb, zb + 6, A);
    zi.kiste(F, xl0 - 120, xl0, y0, y1, zb, zb + 6, A).kiste(F, xl1, xl1 + 120, y0, y1, zb, zb + 6, A);
    // Blech am Schornstein hoch (Kappleiste)
    var zr = function (y) { return G.oben(y); }, ya = ys - a - 6, yb = ys + a + 6;
    zi.prisma(R([0, 0, 0], [0, 1, 0], [0, 0, 1], [1, 0, 0]), [[ya, zr(ya) - 40], [yb, zr(yb) - 40], [yb, zr(yb) + 160], [ya, zr(ya) + 160]], xs - a - 6, xs + a + 6);
  }

  /* ---------- Deckung ----------
     o.reihen: true = je Dachseite einzelne Reihen-Körper 'reihe-l-i' / 'reihe-r-i' (für den Dachrechner), sonst ein Körper je Seite.
     o.gruppe (Standard 'Deckung'), o.kontext: Körper ohne ids. Rückgabe { teile: [...], reihen: N } */
  function deckung(G, o) {
    o = o || {};
    var d = G.deck, gruppe = o.gruppe || 'Deckung', out = [], N = 0, Lr = G.Lr, S0 = -40, Sl = G.S + 5;
    [-1, 1].forEach(function (sg) {
      var F = G.seite(sg), seite = sg < 0 ? 'l' : 'r', A = ankerVon(F, 0, S0, 0), ys = [];
      // Reihen: Grenzen entlang der Fläche
      if (d.R) { for (var y = S0; y < Sl - 1; y += d.R) ys.push(y); }
      else { for (y = S0; y < Sl - 1; y += 1000) ys.push(y); }
      ys.push(Sl);
      var nKurs = ys.length - 1, nReihen = o.reihen ? Math.max(4, Math.round(G.S / 1000)) : 1, k = Math.ceil(nKurs / nReihen);
      nReihen = Math.ceil(nKurs / k); N = nReihen;
      for (var r = 0; r < nReihen; r++) {
        var nz = new Netz();
        for (var j = r * k; j < Math.min(nKurs, (r + 1) * k); j++) {
          var a = ys[j], b = ys[j + 1];
          if (d.R) nz.keil(F, 0, Lr, a, b, 0, d.D + d.stufe, d.D, A);
          else {
            nz.kiste(F, 0, Lr, a, b, 0, d.D, A);
            for (var x = d.naht / 2; x < Lr - 20; x += d.naht) nz.kiste(F, x - 7, x + 7, a, b, d.D, d.D + 26, A);
          }
        }
        var ex = { gruppe: gruppe, name: 'Deckung', stoff: d.stoff };
        if (o.reihen) ex.id = 'reihe-' + seite + '-' + r;
        out.push(nz.koerper(ex));
      }
      // Ortgang beider Giebel
      var og = new Netz(), st = d.ortgang === 'ziegel' ? d.stoff : d.blech, top = d.D + d.stufe;
      [[-1, 0], [1, Lr]].forEach(function (q) {
        var s = q[0], x0 = q[1];
        if (d.ortgang === 'ziegel') {
          og.kiste(F, x0 - s * 145, x0 + s * 46, S0, Sl, top, top + 24, A);
          og.kiste(F, x0 + s * 26, x0 + s * 46, S0, Sl, d.D - 72, top, A);
        } else {
          og.kiste(F, x0 - s * 60, x0 + s * 32, S0, Sl, top + (d.R ? 0 : 0), top + 30, A);
          og.kiste(F, x0 + s * 26, x0 + s * 32, S0, Sl, d.D - 82, top, A);
        }
      });
      out.push(og.koerper({ gruppe: gruppe, name: 'First', stoff: st, id: o.reihen ? 'ortgang-' + seite : undefined }));
    });
    // First
    var fn = new Netz(), fst = d.first === 'rund' ? d.stoff : d.kappe, zTop = G.zR + d.D / G.c, x0 = -Lr / 2 - 25, x1 = Lr / 2 + 25;
    if (d.first === 'rund') {
      var r = 128, zc = zTop + 22, th0 = 0;
      // Winkel, an dem der Bogen auf der Deckung aufsitzt
      var lo = -80 * RAD, hi = 0;
      for (var it = 0; it < 30; it++) { var m = (lo + hi) / 2, f = zc + r * Math.sin(m) - (zTop - r * Math.cos(m) * G.ta); if (f > 0) hi = m; else lo = m; }
      th0 = (lo + hi) / 2;
      var seg = 12, len = 400, prof = function (rr) {
        var p = []; for (var i = 0; i <= seg; i++) { var t = th0 + (Math.PI - 2 * th0) * i / seg; p.push([rr * Math.cos(t), rr * Math.sin(t), Math.cos(t), Math.sin(t)]); } return p;
      };
      var FF = function (x) { return R([x, 0, zc], [1, 0, 0], [0, 1, 0], [0, 0, 1]); };
      for (var xs = x0; xs < x1 - 1; xs += len - 30) {
        var xe = Math.min(x1, xs + len), Fx = FF(0);
        fn.zug(Fx, prof(r), xs, xe, prof(r + 7));
        // Kante am dicken Ende
        var pa = prof(r + 7), pb = prof(r - 9), ring = [];
        for (var i = 0; i < pa.length - 1; i++) fn.flaeche([P(Fx, xe, pa[i][0], pa[i][1]), P(Fx, xe, pa[i + 1][0], pa[i + 1][1]), P(Fx, xe, pb[i + 1][0], pb[i + 1][1]), P(Fx, xe, pb[i][0], pb[i][1])], [1, 0, 0]);
        void ring;
      }
      // Endscheiben
      var sch = prof(r).map(function (p) { return [p[0], p[1]]; });
      var FS = R([0, 0, zc], [0, 1, 0], [0, 0, 1], [1, 0, 0]);
      fn.prisma(FS, sch, x0 - 12, x0).prisma(FS, sch, x1, x1 + 12);
    } else {
      var w = 190, t0 = zTop + d.stufe + 4;
      [-1, 1].forEach(function (s) {
        var FS2 = R([0, 0, 0], [0, 1, 0], [0, 0, 1], [1, 0, 0]);
        fn.prisma(FS2, [[0, t0 + 4], [s * w, t0 - w * G.ta], [s * w, t0 - w * G.ta + 7], [0, t0 + 11]].map(function (p) { return p; }), x0, x1);
      });
      fn.zylinder([x0, 0, t0 + 14], [x1, 0, t0 + 14], 20, { seg: 10, kappen: true });
    }
    out.push(fn.koerper({ gruppe: gruppe, name: 'First', stoff: fst, id: o.reihen ? 'first' : undefined }));
    if (!o.reihen) out.forEach(function (k) { delete k.id; });
    return { teile: out, reihen: N };
  }

  /* Dachfenster mit Eindeckrahmen auf Dachseite sg, x entlang der Traufe (Modell), y entlang der Fläche ab der Traufe (mm) */
  function dachfenster(S, G, sg, xm, yl, bw, bh) {
    bw = bw || 780; bh = bh || 1180;
    var F = G.seite(sg), A = ankerVon(F), x0 = sg < 0 ? xm + G.Lr / 2 - bw / 2 : G.Lr / 2 - xm - bw / 2, x1 = x0 + bw, y0 = yl, y1 = yl + bh;
    var rah = S.netz('dzRahmen', { name: 'Dachfenster' }), gl = S.netz('dzGlas', { name: 'Dachfenster' }), top = G.D + G.stufe;
    // Eindeckrahmen: Schürze unten auf der Deckung, Seitenteile, Kragen oben
    rah.kiste(F, x0 - 70, x1 + 70, y0 - 190, y0, top + 2, top + 9, A);
    rah.kiste(F, x0 - 70, x0, y0, y1 + 80, top - 10, top + 30, A).kiste(F, x1, x1 + 70, y0, y1 + 80, top - 10, top + 30, A);
    rah.kiste(F, x0 - 70, x1 + 70, y1, y1 + 140, top - 10, top + 26, A);
    // Blendrahmen mit Abdeckung, Flügel, Glas
    rah.kiste(F, x0, x1, y0, y0 + 75, top - 20, top + 118, A).kiste(F, x0, x1, y1 - 95, y1, top - 20, top + 128, A);
    rah.kiste(F, x0, x0 + 62, y0 + 75, y1 - 95, top - 20, top + 122, A).kiste(F, x1 - 62, x1, y0 + 75, y1 - 95, top - 20, top + 122, A);
    gl.kiste(F, x0 + 62, x1 - 62, y0 + 75, y1 - 95, top + 96, top + 104, A);
  }

  /* ---------- Modell des Dachrechners ---------- */
  function dachrechner(h, art) {
    var G = masse(h, { deckung: art }), kontext = huelle(G), dk = deckung(G, { reihen: true }), teile = dk.teile.slice();
    var B = G.B, L = G.L, ue = G.ue, c = G.c, s = G.s;
    [-1, 1].forEach(function (sg) {
      var F = G.seite(sg), seite = sg < 0 ? 'l' : 'r', nz = new Netz();
      // Dämmung zwischen den Sparren, nur über dem Haus
      nz.kiste(F, ue, ue + L, ue / c, G.S - 20, -195, -6, ankerVon(F));
      teile.push(nz.koerper({ id: 'daemmung-' + seite, name: 'Dämmung', gruppe: 'Dämmung', stoff: 'dzDaemm' }));
      // Sparren 80/200, höchstens 80 cm Abstand
      if (window.HWHolz) {
        var n = Math.max(2, Math.ceil((L - 120) / 800) + 1);
        for (var k = 0; k < n; k++) {
          var x = -L / 2 + 60 + k * (L - 120) / (n - 1);
          var p0 = add([x, sg * (B / 2 + ue), G.zE], F.Z, -100), p1 = add([x, 0, G.zR], F.Z, -100);
          var sp = HWHolz.balken('Sparren', p0, p1, 80, 200, { gruppe: 'Sparren', hoch: F.Z });
          sp.id = 'sparren-' + seite + '-' + k; sp.waehlbar = false; sp.kanten = false; teile.push(sp);
        }
      }
      void s;
    });
    var Lr = G.Lr, z = G.D + G.stufe;
    return { name: 'Haus mit Satteldach', teile: teile, kontext: kontext, reihen: dk.reihen,
      punkte: { traufeL: [-Lr / 2, -(B / 2 + ue), G.zE + z], traufeR: [Lr / 2, -(B / 2 + ue), G.zE + z], firstL: [-Lr / 2, 0, G.zR + z] } };
  }

  /* ================================================================== Oberflächen (einmal je Seite) */
  function zufall(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function lw(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function rauschKachel(n, seed, lo, hi) {
    var c = lw(n, n), x = c.getContext('2d'), d = x.createImageData(n, n), r = zufall(seed), i, v;
    for (i = 0; i < n * n; i++) { v = lo + (hi - lo) * r(); d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255; }
    x.putImageData(d, 0, 0); return c;
  }
  function schichte(x, W, H, kachel, k, alpha, modus) { x.save(); x.globalAlpha = alpha; if (modus) x.globalCompositeOperation = modus; x.scale(k, k); x.fillStyle = x.createPattern(kachel, 'repeat'); x.fillRect(0, 0, W / k + 1, H / k + 1); x.restore(); }
  function kornBild(W, seed, fein, grob) {
    var c = lw(W, W), x = c.getContext('2d'); x.fillStyle = '#808080'; x.fillRect(0, 0, W, W);
    schichte(x, W, W, rauschKachel(Math.max(4, W / 16), seed + 3, 40, 215), 16, grob);
    schichte(x, W, W, rauschKachel(W / 4, seed + 2, 30, 225), 4, (fein + grob) / 2);
    schichte(x, W, W, rauschKachel(W / 2, seed + 1, 20, 235), 2, fein);
    schichte(x, W, W, rauschKachel(W, seed, 0, 255), 1, fein);
    return c;
  }
  function getoent(farbe, korn, staerke, w, h) {
    var c = lw(w || korn.width, h || korn.height), x = c.getContext('2d'); x.fillStyle = farbe; x.fillRect(0, 0, c.width, c.height);
    x.globalAlpha = staerke; x.globalCompositeOperation = 'soft-light'; x.drawImage(korn, 0, 0, c.width, c.height); return c;
  }
  /* Deckung: 4 Steine nebeneinander, 2 Reihen hoch (v = 0 ist die untere Kante der unteren Reihe). art 'ton' | 'stein' | 'schiefer' */
  function deckBild(art, W, bump) {
    var H = W, c = lw(W, H), x = c.getContext('2d'), r = zufall(art === 'ton' ? 911 : art === 'stein' ? 512 : 77), b = W / 4, rh = H / 2, i, j, g;
    x.fillStyle = bump ? '#202020' : '#808080'; x.fillRect(0, 0, W, H);
    for (j = 0; j < 2; j++) {
      var y0 = j === 0 ? rh : 0, vers = art === 'schiefer' && j === 1 ? b / 2 : 0;
      for (i = -1; i < 5; i++) {
        var x0 = i * b + vers, ton = 0.9 + r() * 0.1, wa = r();
        if (art === 'schiefer') {
          // Rechteck mit Bogenschnitt unten rechts, feine Schichtung, Fugen dunkel
          var v = bump ? 150 + r() * 60 : 200 + r() * 50;
          x.fillStyle = 'rgb(' + Math.round(v) + ',' + Math.round(v) + ',' + Math.round(v * (bump ? 1 : 1.02)) + ')';
          x.beginPath(); x.moveTo(x0 + 2, y0); x.lineTo(x0 + b - 2, y0); x.lineTo(x0 + b - 2, y0 + rh * 0.62);
          x.quadraticCurveTo(x0 + b - 2, y0 + rh - 3, x0 + b * 0.55, y0 + rh - 3); x.lineTo(x0 + 2, y0 + rh - 3); x.closePath(); x.fill();
          if (!bump) for (var s = 0; s < 6; s++) { x.fillStyle = 'rgba(' + (r() < 0.5 ? '0,0,0' : '255,255,255') + ',' + (0.03 + r() * 0.05) + ')'; x.fillRect(x0 + 2, y0 + r() * rh, b - 4, 1 + r() * 3); }
          g = x.createLinearGradient(0, y0, 0, y0 + rh); g.addColorStop(0, 'rgba(0,0,0,' + (bump ? 0.5 : 0.35) + ')'); g.addColorStop(0.3, 'rgba(0,0,0,0)'); g.addColorStop(0.95, 'rgba(255,255,255,' + (bump ? 0.15 : 0.05) + ')'); g.addColorStop(1, 'rgba(0,0,0,.4)');
          x.fillStyle = g; x.fillRect(x0, y0, b, rh);
          continue;
        }
        g = x.createLinearGradient(x0, 0, x0 + b, 0);
        if (art === 'ton') {
          if (bump) { g.addColorStop(0, '#000'); g.addColorStop(0.04, '#5a5a5a'); g.addColorStop(0.2, '#484848'); g.addColorStop(0.52, '#3c3c3c'); g.addColorStop(0.68, '#5a5a5a'); g.addColorStop(0.8, '#e4e4e4'); g.addColorStop(0.88, '#fff'); g.addColorStop(0.96, '#8a8a8a'); g.addColorStop(1, '#000'); }
          else {
            var t = Math.round(225 * ton), tr = Math.round(t * (1.0 + (wa - 0.5) * 0.05)), tb = Math.round(t * (0.98 - (wa - 0.5) * 0.06));
            g.addColorStop(0, 'rgb(' + Math.round(tr * 0.72) + ',' + Math.round(t * 0.72) + ',' + Math.round(tb * 0.72) + ')');
            g.addColorStop(0.05, 'rgb(' + tr + ',' + t + ',' + tb + ')'); g.addColorStop(0.55, 'rgb(' + Math.round(tr * 0.93) + ',' + Math.round(t * 0.93) + ',' + Math.round(tb * 0.93) + ')');
            g.addColorStop(0.8, 'rgb(' + Math.min(255, Math.round(tr * 1.08)) + ',' + Math.min(255, Math.round(t * 1.08)) + ',' + Math.min(255, Math.round(tb * 1.08)) + ')');
            g.addColorStop(0.95, 'rgb(' + Math.round(tr * 0.85) + ',' + Math.round(t * 0.85) + ',' + Math.round(tb * 0.85) + ')');
            g.addColorStop(1, 'rgb(' + Math.round(tr * 0.7) + ',' + Math.round(t * 0.7) + ',' + Math.round(tb * 0.7) + ')');
          }
        } else {   // Dachstein: zwei flache Wellen je Stein
          for (var q = 0; q <= 16; q++) {
            var f = q / 16, w = 0.5 + 0.5 * Math.cos(f * Math.PI * 4), kk = bump ? Math.round(70 + w * 150) : Math.round((200 + w * 40) * ton);
            if (q === 0 || q === 16) kk = bump ? 0 : Math.round(kk * 0.55);
            g.addColorStop(f, 'rgb(' + kk + ',' + kk + ',' + kk + ')');
          }
        }
        x.fillStyle = g; x.fillRect(x0, y0, b, rh);
      }
      // oben (unter der nächsten Reihe) dunkler, unten Kante
      g = x.createLinearGradient(0, y0, 0, y0 + rh);
      if (bump) { g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(0.2, 'rgba(0,0,0,0)'); g.addColorStop(0.92, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.7)'); }
      else { g.addColorStop(0, 'rgba(0,0,0,.3)'); g.addColorStop(0.16, 'rgba(0,0,0,0)'); g.addColorStop(0.88, 'rgba(255,255,255,0)'); g.addColorStop(0.95, 'rgba(255,255,255,.1)'); g.addColorStop(1, 'rgba(0,0,0,.22)'); }
      if (art !== 'schiefer') { x.fillStyle = g; x.fillRect(0, y0, W, rh); }
    }
    x.globalAlpha = bump ? 0.18 : (art === 'stein' ? 0.45 : 0.3); x.globalCompositeOperation = bump ? 'source-over' : 'soft-light';
    x.drawImage(kornBild(W, art === 'stein' ? 61 : 77, 0.55, 0.35), 0, 0, W, H);
    return c;
  }
  function zinkBild(W, naht, bump) {
    var c = lw(W, W), x = c.getContext('2d'), r = zufall(5), i;
    x.fillStyle = bump ? '#808080' : '#dcdcdc'; x.fillRect(0, 0, W, W);
    for (i = 0; i < 140; i++) { x.fillStyle = 'rgba(' + (r() < 0.5 ? '0,0,0' : '255,255,255') + ',' + (0.015 + r() * 0.04) + ')'; x.fillRect(r() * W, 0, 1 + r() * 5, W); }
    if (naht) {
      var g = x.createLinearGradient(0, 0, W * 0.06, 0);
      g.addColorStop(0, bump ? '#fff' : 'rgba(255,255,255,.5)'); g.addColorStop(0.35, bump ? '#ddd' : 'rgba(255,255,255,.2)'); g.addColorStop(0.6, bump ? '#555' : 'rgba(0,0,0,.25)'); g.addColorStop(1, bump ? '#808080' : 'rgba(0,0,0,0)');
      x.fillStyle = g; x.fillRect(0, 0, W * 0.06, W);
    }
    x.globalAlpha = 0.25; x.globalCompositeOperation = 'soft-light'; x.drawImage(kornBild(W, 91, 0.6, 0.15), 0, 0);
    return c;
  }
  function holzBild(W, H, seed, quer) {   // Maserung entlang x; quer: um 90° gedreht (Maserung senkrecht)
    var c = lw(W, H), x = c.getContext('2d'), r = zufall(seed), i, y, x0, len, k;
    x.fillStyle = '#d8c6ad'; x.fillRect(0, 0, W, H);
    var LW = quer ? H : W, LH = quer ? W : H;
    if (quer) { x.save(); x.translate(W, 0); x.rotate(Math.PI / 2); }
    for (i = 0; i < 8; i++) { x.fillStyle = 'rgba(' + (r() < 0.5 ? '120,80,40' : '255,235,200') + ',' + (0.04 + r() * 0.05) + ')'; y = r() * LH; x.fillRect(0, y, LW, 6 + r() * 20); }
    for (i = 0; i < 420; i++) {
      y = r() * LH; x0 = r() * LW; len = LW * (0.15 + r() * 0.7); var amp = 0.6 + r() * 2.2, ph = r() * 6.28, f = 2 + r() * 5;
      x.strokeStyle = 'rgba(' + (r() < 0.8 ? '96,70,44' : '250,230,196') + ',' + (0.05 + r() * 0.18) + ')'; x.lineWidth = 0.5 + r() * 1.5;
      for (k = -1; k <= 1; k++) { x.beginPath(); for (var s = 0; s <= 16; s++) { var px = x0 + k * LW + len * s / 16, py = y + Math.sin(ph + s / 16 * f) * amp; if (s) x.lineTo(px, py); else x.moveTo(px, py); } x.stroke(); }
    }
    if (quer) x.restore();
    return c;
  }
  function bretterBild(W, n, seed, hell) {   // waagerechte Bretter (n je Kachel) mit Schattenfuge
    var c = lw(W, W), x = c.getContext('2d'), h = W / n, i;
    x.drawImage(holzBild(W, W, seed, false), 0, 0);
    for (i = 0; i < n; i++) {
      var y = i * h, g = x.createLinearGradient(0, y, 0, y + h);
      g.addColorStop(0, 'rgba(0,0,0,' + (hell ? 0.25 : 0.5) + ')'); g.addColorStop(0.06, 'rgba(0,0,0,0)'); g.addColorStop(0.85, 'rgba(255,255,255,.05)'); g.addColorStop(1, 'rgba(0,0,0,.12)');
      x.fillStyle = g; x.fillRect(0, y, W, h);
    }
    return c;
  }
  function steinBild(o) {
    var c = lw(o.W, o.H), x = c.getContext('2d'), r = zufall(o.seed || 5), bw = o.W / o.nx, bh = o.H / o.ny, i, j;
    x.fillStyle = o.bump ? '#262626' : o.fugeFarbe; x.fillRect(0, 0, o.W, o.H);
    for (j = 0; j < o.ny; j++) for (i = -1; i < o.nx; i++) {
      var x0 = (i + (j % 2 ? 0.5 : 0)) * bw + o.fuge / 2, y0 = j * bh + o.fuge / 2, w = bw - o.fuge, h = bh - o.fuge, k = r();
      if (o.bump) { var v = 170 + Math.round(k * 70); x.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; }
      else x.fillStyle = o.farben[Math.floor(k * o.farben.length) % o.farben.length];
      x.fillRect(x0, y0, w, h);
      if (!o.bump) { x.fillStyle = 'rgba(255,255,255,.06)'; x.fillRect(x0, y0, w, 1.5); x.fillStyle = 'rgba(0,0,0,.12)'; x.fillRect(x0, y0 + h - 1.5, w, 1.5); }
    }
    x.globalAlpha = o.bump ? 0.22 : (o.korn || 0.4); x.globalCompositeOperation = o.bump ? 'source-over' : 'soft-light';
    x.drawImage(kornBild(256, 31, 0.5, 0.4), 0, 0, o.W, o.H);
    return c;
  }
  function kiesBild(W, bump) {
    var c = lw(W, W), x = c.getContext('2d'), r = zufall(19), i;
    x.fillStyle = bump ? '#303030' : '#9a978f'; x.fillRect(0, 0, W, W);
    for (i = 0; i < W * W / 40; i++) {
      var px = r() * W, py = r() * W, rr = 1.5 + r() * 3.5 * W / 512, v = bump ? 120 + r() * 135 : 120 + r() * 110;
      x.fillStyle = 'rgb(' + Math.round(v) + ',' + Math.round(v * 0.98) + ',' + Math.round(v * 0.94) + ')';
      x.beginPath(); x.ellipse(px, py, rr, rr * (0.6 + r() * 0.4), r() * 3, 0, 6.3); x.fill();
    }
    return c;
  }

  var TEX = null;
  function texturen() {
    if (TEX) return TEX;
    var T = THREE, W = HANDY ? 256 : 512;
    function tex(c, su, sv, farbig) { var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(1 / su, 1 / (sv || su)); t.anisotropy = 4; if (farbig) t.encoding = T.sRGBEncoding; return t; }
    function paar(farbe, bump, su, sv, bs) { return { map: farbe ? tex(farbe, su, sv, true) : null, bump: bump ? tex(bump, su, sv) : null, bs: bs }; }
    var putzK = kornBild(W, 31, 0.16, 0.36), fein = kornBild(W, 23, 0.7, 0.12), grob = kornBild(W, 11, 0.55, 0.45);
    var tonC = deckBild('ton', W, false), tonB = deckBild('ton', W, true);
    var steinC = deckBild('stein', W, false), steinB = deckBild('stein', W, true);
    var schC = deckBild('schiefer', W, false), schB = deckBild('schiefer', W, true);
    var feinPaar = { map: null, bump: tex(fein, 0.5), bs: 0.0012 };
    TEX = {
      dzPutz: paar(getoent('#f4f2ee', putzK, 0.24), putzK, 0.9, 0.9, 0.0034),
      dzSockel: paar(getoent('#dededb', grob, 0.6), grob, 0.75, 0.75, 0.006),
      dzTon: paar(tonC, tonB, 1.2, DECK.ton.R * 2 / 1000, 0.022),
      dzDachstein: paar(steinC, steinB, 1.2, DECK.dachstein.R * 2 / 1000, 0.026),
      dzSchiefer: paar(schC, schB, 1.2, DECK.schiefer.R * 2 / 1000, 0.012),
      dzSchieferWand: paar(schC, schB, 0.9, 0.33, 0.01),
      dzZink: paar(zinkBild(W, false, false), zinkBild(W, false, true), 0.52, 1.6, 0.0012),
      dzZinkWand: paar(zinkBild(W, true, false), zinkBild(W, true, true), 0.43, 1.2, 0.004),
      dzTuer: paar(holzBild(W, W, 3, true), null, 0.9, 1.6, 0),
      dzLaerche: paar(bretterBild(W, 5, 8, false), bretterBild(W, 5, 8, false), 1.4, 0.7, 0.004),
      dzUntersicht: paar(bretterBild(W, 6, 12, true), null, 1.2, 0.6, 0),
      dzKlinker: paar(steinBild({ W: W, H: W / 2, nx: 4, ny: 8, fuge: W / 100, seed: 9, fugeFarbe: '#8f8a82', farben: ['#5d4a44', '#66504a', '#54433f', '#6c564e', '#4f403d'] }),
        steinBild({ W: W, H: W / 2, nx: 4, ny: 8, fuge: W / 100, seed: 9, bump: 1 }), 1.0, 0.648, 0.01),
      dzPflaster: paar(steinBild({ W: W, H: W, nx: 6, ny: 12, fuge: W / 170, seed: 5, fugeFarbe: '#4d4b47', farben: ['#8f8d88', '#86847f', '#99968f', '#7e7c78', '#8a8780'] }),
        steinBild({ W: W, H: W, nx: 6, ny: 12, fuge: W / 170, seed: 5, bump: 1 }), 1.2, 1.2, 0.01),
      dzKies: paar(kiesBild(W, false), kiesBild(W, true), 0.6, 0.6, 0.012),
      dzBeton: paar(getoent('#e6e4df', grob, 0.4), grob, 0.9, 0.9, 0.003),
      dzDaemm: paar(null, grob, 0.6, 0.6, 0.012),
      dzKappe: feinPaar, dzRahmen: feinPaar, dzAlu: feinPaar, dzStahl: { map: null, bump: null, bs: 0 }, dzGlas: { map: null, bump: null, bs: 0 }
    };
    return TEX;
  }
  /* Stoffe für HW3D (Farbe ist die mittlere Farbe; die Textur bringt Korn, Fugen und Schattierung). Gedämpfte, natürliche Töne. */
  var STOFFE = {
    dzPutz: { farbe: '#ebe5d9', rauheit: 0.96 },
    dzSockel: { farbe: '#56585a', rauheit: 0.93 },
    dzTon: { farbe: '#76402f', rauheit: 0.82 },
    dzDachstein: { farbe: '#3f4246', rauheit: 0.82 },
    dzSchiefer: { farbe: '#3c4248', rauheit: 0.62 },
    dzSchieferWand: { farbe: '#3c4248', rauheit: 0.62 },
    dzZink: { farbe: '#7d858a', rauheit: 0.48, metall: 0.4 },
    dzZinkWand: { farbe: '#7d858a', rauheit: 0.48, metall: 0.4 },
    dzRahmen: { farbe: '#2d3033', rauheit: 0.55, metall: 0.12 },
    dzGlas: { farbe: '#1c2328', rauheit: 0.07, metall: 0.25 },
    dzAlu: { farbe: '#a3a7aa', rauheit: 0.42, metall: 0.45 },
    dzStahl: { farbe: '#c6c9cb', rauheit: 0.3, metall: 0.7 },
    dzTuer: { farbe: '#8c6a4c', rauheit: 0.62 },
    dzLaerche: { farbe: '#8c7358', rauheit: 0.8 },
    dzUntersicht: { farbe: '#cdb796', rauheit: 0.8 },
    dzKlinker: { farbe: '#ffffff', rauheit: 0.9 },
    dzKappe: { farbe: '#3a3c3f', rauheit: 0.8 },
    dzBeton: { farbe: '#a19f99', rauheit: 0.93 },
    dzKies: { farbe: '#8f8c86', rauheit: 0.98 },
    dzPflaster: { farbe: '#ffffff', rauheit: 0.94 },
    dzDaemm: { farbe: '#c9b583', rauheit: 1 }
  };
  function registriere() {
    if (!window.HW3D || registriere.fertig) return;
    for (var k in STOFFE) { var s = STOFFE[k], x = {}; for (var q in s) x[q] = s[q]; x.kanten = false; HW3D.STOFFE[k] = x; }
    registriere.fertig = true;
  }
  /* Nach dem Laden: Normalen und Texturkoordinaten aus den Körpern, Oberflächen setzen */
  function veredle(b) {
    if (!b || b.ohne3d || !b.teile || !window.THREE) return b;
    var tx = texturen();
    b.teile.forEach(function (t) {
      var sp = t.spec, g = t.form && t.form.g;
      if (!g) return;
      if (sp.dzUV && !g.userData.dz) {
        var uv = g.attributes.uv, nr = g.attributes.normal, co = g.attributes.color;
        if (uv && uv.array.length === sp.dzUV.length) { uv.array.set(sp.dzUV); uv.needsUpdate = true; }
        if (nr && nr.array.length === sp.dzNor.length) { nr.array.set(sp.dzNor); nr.needsUpdate = true; }
        if (co) { co.array.fill(1); co.needsUpdate = true; }
        g.userData.dz = true;
      }
      var x = tx[t.stoff]; if (!x || !t.mat || !t.mat.isMeshStandardMaterial) return;
      t.mat.map = x.map; t.mat.bumpMap = x.bump; t.mat.bumpScale = x.bs || 1; t.mat.needsUpdate = true;
    });
    return b.anfordern();
  }
  function laden(b, modell, o) { registriere(); b.laden(modell, o); return veredle(b); }

  /* Ein eigenes Haus je Station (D5, 10.12. spät: kein gemeinsames Haus mehr über allen Planern). Meter und Grad, wie früher HW.haus:
     Sparrenlänge s = (breite / 2 + ueberstand) / cos(neigung), Dachfläche = 2 · s · (laenge + 2 · ueberstand). */
  function hausNeu(o) {
    var h = { breite: 9, laenge: 11, neigung: 38, ueberstand: 0.3 };
    function rechne() {
      var a = h.neigung * RAD;
      h.sparrenlaenge = (h.breite / 2 + h.ueberstand) / Math.cos(a);
      h.dachflaeche = 2 * h.sparrenlaenge * (h.laenge + 2 * h.ueberstand);
      h.firsthoehe = h.breite / 2 * Math.tan(a);
    }
    h.setze = function (x) { ['breite', 'laenge', 'neigung', 'ueberstand'].forEach(function (k) { if (x && x[k] != null && isFinite(+x[k])) h[k] = +x[k]; }); rechne(); return h; };
    h.text = function () { return HW.zahlText(h.breite, 2) + ' × ' + HW.zahlText(h.laenge, 2) + ' m, ' + HW.zahlText(h.neigung, 0) + '°'; };
    h.beiAenderung = function () { return function () { }; };   // für alte Aufrufer: dieses Haus ändert nur seine eigene Station
    return h.setze(o || {});
  }

  /* Grundstück um das Haus (H6, 10.12. spät, Leon R16 „9“): Rasen auf der Modellplatte, der Weg zur Haustür läuft bis zur Straße,
     hinten eine Terrasse vor der Terrassentür, Hecken an der Grenze. h = Haus der Station (Meter). Für die Option umgebung der Bühne. */
  function grundstueck(h) {
    var L = h.laenge * 1000, B = h.breite * 1000, ud = Math.max(-L / 2 + 1300, -0.1 * L), ut = Math.min(L / 2 - 1600, 0.08 * L), vy = -B / 2 - 1250 - 2600;
    var x0 = -L / 2 - 4200, x1 = L / 2 + 3400, y1 = B / 2 + 5200;
    return { boden: 0, platte: [x0, vy - 300, x1, y1],
      flaechen: [{ art: 'pflaster', r: [ud - 750, vy - 300, ud + 750, vy + 60], kante: [0, 1, 0, 1] },
        { art: 'platten', r: [-ut - 2300, B / 2 + 20, -ut + 2300, B / 2 + 3300], kante: [0, 1, 1, 1] }],
      hecke: [{ r: [x0 + 300, y1 - 1000, x1 - 300, y1 - 300], hoehe: 1300 }] };
  }
  HW.dzHaus = {
    grundstueck: grundstueck, masse: masse, huelle: huelle, deckung: deckung, dachrechner: dachrechner,
    dachfenster: function (G, sg, x, y, bw, bh) { var S = new Sammlung({ gruppe: 'Haus', waehlbar: false }); dachfenster(S, G, sg, x, y, bw, bh); return S.liste(); },
    fenster: fenster, wand: wand, Netz: Netz, Sammlung: Sammlung, R: R, P: P, WELT: WELT, ankerVon: ankerVon,
    registriere: registriere, veredle: veredle, laden: laden, hausNeu: hausNeu, texturen: texturen, DECK: DECK, STOFFE: STOFFE, handy: HANDY
  };
})();
