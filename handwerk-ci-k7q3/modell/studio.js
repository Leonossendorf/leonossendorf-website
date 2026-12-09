/* CI-Vorschlag „Modellbau“: Fotostudio für das Architekturmodell (three.js r128). Dädalus / modell, 09.12.2026
   Eigener Aufbau: weiches Flächenlicht (gebackener Schatten auf der Matte), Umgebungsverdeckung, Umgebungslicht, Tonwertkurve. */
(function () {
  'use strict';
  var T = window.THREE;
  var GRAD = Math.PI / 180;
  var NEIG = 40 * GRAD, S = Math.tan(NEIG), CO = Math.cos(NEIG), SI = Math.sin(NEIG);

  function C(h) { return new T.Color(h).convertSRGBToLinear(); }
  function leinwand(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function zufall(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function re(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
  function basis(X, Y, Z, O) { return new T.Matrix4().makeBasis(new T.Vector3().fromArray(X), new T.Vector3().fromArray(Y), new T.Vector3().fromArray(Z)).setPosition(O[0], O[1], O[2]); }
  function schieb(x, y, z) { return new T.Matrix4().makeTranslation(x, y, z); }
  function drehY(a) { return new T.Matrix4().makeRotationY(a); }
  function mal() { var m = new T.Matrix4(); for (var i = 0; i < arguments.length; i++) m.multiply(arguments[i]); return m; }

  /* ---------------- Texturen (alle selbst gezeichnet) ---------------- */
  function texPapier() {
    var c = leinwand(512, 512), x = c.getContext('2d'), r = zufall(7), i;
    var img = x.createImageData(512, 512), d = img.data;
    for (i = 0; i < d.length; i += 4) { var v = 128 + (r() - 0.5) * 40; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
    x.putImageData(img, 0, 0);
    for (i = 0; i < 1400; i++) {
      x.strokeStyle = 'rgba(' + (r() < 0.5 ? '255,255,255' : '0,0,0') + ',' + (0.04 + r() * 0.07) + ')'; x.lineWidth = 0.6 + r();
      var px = r() * 512, py = r() * 512, a = r() * 6.28, l = 4 + r() * 16; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke();
    }
    var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(0.45, 0.45); return t;
  }
  function texKante() {   // Schnittkante: Deckpapier, Kern aus Schaum/Pappe, Deckpapier
    var c = leinwand(16, 128), x = c.getContext('2d'), r = zufall(3), i;
    x.fillStyle = '#d9d0bc'; x.fillRect(0, 0, 16, 128);
    for (i = 0; i < 128; i += 2) { x.fillStyle = 'rgba(' + (r() < 0.5 ? '120,105,80' : '255,250,235') + ',' + (0.05 + r() * 0.1) + ')'; x.fillRect(0, i, 16, 2); }
    x.fillStyle = '#f6f3ea'; x.fillRect(0, 0, 16, 9); x.fillRect(0, 119, 16, 9);
    x.fillStyle = 'rgba(110,98,78,0.55)'; x.fillRect(0, 9, 16, 2); x.fillRect(0, 117, 16, 2);
    var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.wrapS = t.wrapT = T.RepeatWrapping; return t;
  }
  function texBirke() {
    var c = leinwand(1024, 256), x = c.getContext('2d'), r = zufall(11), i;
    x.fillStyle = '#e4c896'; x.fillRect(0, 0, 1024, 256);
    for (i = 0; i < 260; i++) {
      var y = r() * 256, hell = r() < 0.45;
      x.strokeStyle = hell ? 'rgba(250,232,196,' + (0.15 + r() * 0.3) + ')' : 'rgba(168,124,66,' + (0.1 + r() * 0.3) + ')'; x.lineWidth = 0.5 + r() * 2.2;
      x.beginPath(); x.moveTo(0, y); var yy = y; for (var px = 0; px <= 1024; px += 64) { yy += (r() - 0.5) * 5; x.lineTo(px, yy); } x.stroke();
    }
    for (i = 0; i < 500; i++) { x.fillStyle = 'rgba(140,98,50,' + (0.1 + r() * 0.25) + ')'; x.fillRect(r() * 1024, r() * 256, 3 + r() * 14, 0.8); }
    var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(1 / 3.2, 1 / 0.55); return t;
  }
  function texDach(farbig) {    // geprägte Ziegelreihen: zwei Reihen, im Verband versetzt
    var c = leinwand(128, 128), x = c.getContext('2d'), r, k;
    for (r = 0; r < 2; r++) {
      var g = x.createLinearGradient(0, r * 64, 0, r * 64 + 64);
      if (farbig) { g.addColorStop(0, '#8d8d8d'); g.addColorStop(0.1, '#ffffff'); g.addColorStop(0.8, '#e2e2e2'); g.addColorStop(1, '#a9a9a9'); }
      else { g.addColorStop(0, '#3a3a3a'); g.addColorStop(0.1, '#c4c4c4'); g.addColorStop(0.85, '#909090'); g.addColorStop(1, '#2c2c2c'); }
      x.fillStyle = g; x.fillRect(0, r * 64, 128, 64);
      x.fillStyle = farbig ? 'rgba(0,0,0,0.28)' : 'rgba(0,0,0,0.7)';
      for (k = 0; k < 2; k++) x.fillRect(k * 64 + r * 32 - 1, r * 64, 2.4, 64);
    }
    var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(1 / 0.56, 1 / 0.66); if (farbig) t.encoding = T.sRGBEncoding; return t;
  }
  function texMatte(B, H, px) {
    var c = leinwand(Math.round(B * px), Math.round(H * px)), x = c.getContext('2d'), r = zufall(5), i, w = c.width, h = c.height;
    x.fillStyle = '#1d5a45'; x.fillRect(0, 0, w, h);
    for (i = 0; i < 26000; i++) { x.fillStyle = 'rgba(' + (r() < 0.5 ? '255,255,255' : '0,0,0') + ',' + (0.015 + r() * 0.03) + ')'; x.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); }
    var rand = 2.5, li = 'rgba(176,226,190,';
    function linie(x0, y0, x1, y1, br, al) { x.strokeStyle = li + al + ')'; x.lineWidth = br; x.beginPath(); x.moveTo(x0 * px, y0 * px); x.lineTo(x1 * px, y1 * px); x.stroke(); }
    var n;
    for (n = 0; n * 0.5 <= B - 2 * rand + 0.01; n++) { var gx = rand + n * 0.5, st = n % 10 === 0 ? 2 : n % 5 === 0 ? 1 : 0; linie(gx, rand, gx, H - rand, [px / 60, px / 38, px / 26][st], [0.24, 0.42, 0.6][st]); }
    for (n = 0; n * 0.5 <= H - 2 * rand + 0.01; n++) { var gy = H - rand - n * 0.5, st2 = n % 10 === 0 ? 2 : n % 5 === 0 ? 1 : 0; linie(rand, gy, B - rand, gy, [px / 60, px / 38, px / 26][st2], [0.24, 0.42, 0.6][st2]); }
    x.strokeStyle = li + '0.75)'; x.lineWidth = px / 16; x.strokeRect(rand * px, rand * px, (B - 2 * rand) * px, (H - 2 * rand) * px);
    // Winkellinien aus der Ecke vorn rechts (30, 45, 60 Grad) und Kreisbögen, wie auf einer echten Matte
    x.save(); x.beginPath(); x.rect(rand * px, rand * px, (B - 2 * rand) * px, (H - 2 * rand) * px); x.clip();
    [30, 45, 60].forEach(function (g) { var a = g * GRAD; linie(B - rand, H - rand, B - rand - Math.cos(a) * 90, H - rand - Math.sin(a) * 90, px / 40, 0.3); });
    [5, 10, 15].forEach(function (rr) { x.strokeStyle = li + '0.28)'; x.lineWidth = px / 40; x.beginPath(); x.arc((B - rand) * px, (H - rand) * px, rr * px, Math.PI, Math.PI * 1.5); x.stroke(); });
    x.restore();
    // Maßzahlen am Rand: 1 Kästchen = 1 cm am Modell = 50 cm am Haus
    x.fillStyle = li + '0.9)'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = '600 ' + Math.round(px * 0.95) + 'px "Barlow Condensed", "Arial Narrow", sans-serif';
    for (n = 0; n * 2.5 <= B - 2 * rand + 0.01; n++) { var zx = B - rand - n * 2.5; x.fillText(String(n * 5), zx * px, (H - rand + 1.05) * px); x.fillText(String(n * 5), zx * px, (rand - 1.0) * px); linie(zx, H - rand, zx, H - rand + 0.4, px / 26, 0.8); }
    for (n = 0; n * 2.5 <= H - 2 * rand + 0.01; n++) { var zy = H - rand - n * 2.5; x.fillText(String(n * 5), (B - rand + 1.15) * px, zy * px); x.fillText(String(n * 5), (rand - 1.15) * px, zy * px); linie(B - rand, zy, B - rand + 0.4, zy, px / 26, 0.8); }
    x.textAlign = 'right'; x.font = '700 ' + Math.round(px * 1.5) + 'px "Barlow Condensed", "Arial Narrow", sans-serif';
    x.fillText('M 1:50', (B - rand - 5.6) * px, (H - rand - 1.3) * px);
    x.font = '600 ' + Math.round(px * 0.62) + 'px "Barlow Condensed", "Arial Narrow", sans-serif'; x.fillStyle = li + '0.7)';
    x.fillText('1 Kästchen = 50 cm am Haus', (B - rand - 5.6) * px, (H - rand - 0.45) * px);
    var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; return t;
  }
  function texLineal() {
    var c = leinwand(2048, 200), x = c.getContext('2d'), r = zufall(9), i;
    var g = x.createLinearGradient(0, 0, 0, 200); g.addColorStop(0, '#d9dde0'); g.addColorStop(0.5, '#c3c8cc'); g.addColorStop(1, '#b3b9be'); x.fillStyle = g; x.fillRect(0, 0, 2048, 200);
    for (i = 0; i < 700; i++) { x.fillStyle = 'rgba(' + (r() < 0.5 ? '255,255,255' : '60,70,80') + ',' + (0.04 + r() * 0.08) + ')'; x.fillRect(0, r() * 200, 2048, 0.7 + r()); }
    x.fillStyle = '#1d2226'; x.textAlign = 'center'; x.textBaseline = 'top'; x.font = '700 52px "Barlow Condensed", "Arial Narrow", sans-serif';
    var cm = 2048 / 30.6, x0 = cm * 0.3;
    for (i = 0; i <= 300; i++) { var lx = x0 + i * cm / 10, lang = i % 10 === 0 ? 62 : i % 5 === 0 ? 44 : 28; x.fillRect(lx - 1.2, 200 - lang, 2.4, lang); if (i % 20 === 0) x.fillRect(lx - 1.2, 0, 2.4, 30); }
    for (i = 1; i <= 30; i++) x.fillText(String(i), x0 + i * cm, 72);
    x.textAlign = 'left'; x.font = '600 30px "Barlow Condensed", "Arial Narrow", sans-serif'; x.fillText('M 1:50   ·   STAHL   ·   30 cm', x0 + cm * 0.4, 22);
    var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; return t;
  }

  /* ---------------- Sammelbau: viele Körper, wenige Zeichenaufrufe ---------------- */
  function Bau() { this.eimer = {}; this.zahl = {}; }
  Bau.prototype.rein = function (teil, mat, geo, m) {
    var g = geo.index ? geo.toNonIndexed() : geo, self = this;
    if (m) g.applyMatrix4(m);
    var P = g.attributes.position.array, N = g.attributes.normal.array, U = g.attributes.uv.array;
    function bereich(name, start, count) {
      var k = teil + '|' + name, e = self.eimer[k] || (self.eimer[k] = { p: [], n: [], u: [], teil: teil, mat: name });
      for (var i = start; i < start + count; i++) { e.p.push(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]); e.n.push(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]); e.u.push(U[i * 2], U[i * 2 + 1]); }
    }
    if (Array.isArray(mat)) g.groups.forEach(function (gr) { bereich(mat[gr.materialIndex], gr.start, gr.count); });
    else bereich(mat, 0, g.attributes.position.count);
    g.dispose(); if (g !== geo) geo.dispose();
  };
  Bau.prototype.zaehle = function (name) { this.zahl[name] = (this.zahl[name] || 0) + 1; };
  /* Platte aus Karton: Deckflächen weiß, Rand als Schnittkante */
  function platte(pts, loecher, dicke) {
    var sh = new T.Shape(pts.map(function (p) { return new T.Vector2(p[0], p[1]); }));
    (loecher || []).forEach(function (l) { sh.holes.push(new T.Path(l.map(function (p) { return new T.Vector2(p[0], p[1]); }))); });
    return platteForm(sh, dicke);
  }
  function platteForm(sh, dicke) {
    var g = new T.ExtrudeGeometry(sh, { depth: dicke, bevelEnabled: false, curveSegments: 10 });
    var gr = g.groups[1], uv = g.attributes.uv, pos = g.attributes.position;
    for (var i = gr.start; i < gr.start + gr.count; i++) uv.setY(i, pos.getZ(i) / dicke);
    return g;
  }
  var KARTON = ['karton', 'kante'];
  function kasten(bau, teil, mat, w, h, d, x, y, z, m) { var g = new T.BoxGeometry(w, h, d); g.translate(x, y, z); bau.rein(teil, mat, g, m); }
  var holzZufall = zufall(21);
  function holzGeo(len, h, d) {   // Faser läuft entlang der lokalen X-Achse
    var g = new T.BoxGeometry(len, h, d), uv = g.attributes.uv, o1 = holzZufall() * 7, o2 = holzZufall() * 3;
    var mass = [[d, h], [d, h], [len, d], [len, d], [len, h], [len, h]];
    for (var i = 0; i < 24; i++) { var f = mass[Math.floor(i / 4)]; uv.setXY(i, uv.getX(i) * f[0] + o1, uv.getY(i) * f[1] + o2); }
    return g;
  }
  function stab(bau, teil, a, b, h, d, mat, auf) {
    var A = new T.Vector3().fromArray(a), B = new T.Vector3().fromArray(b), X = B.clone().sub(A), len = X.length(); X.normalize();
    var U = auf ? new T.Vector3().fromArray(auf) : new T.Vector3(0, 1, 0); if (Math.abs(X.dot(U)) > 0.99) U.set(0, 0, 1);
    var Z = new T.Vector3().crossVectors(X, U).normalize(), Y = new T.Vector3().crossVectors(Z, X).normalize();
    var m = new T.Matrix4().makeBasis(X, Y, Z).setPosition(A.add(B).multiplyScalar(0.5));
    bau.rein(teil, mat || 'birke', holzGeo(len, h, d), m);
  }
  function rohr(bau, teil, a, b, r, mat, seg) {
    var A = new T.Vector3().fromArray(a), B = new T.Vector3().fromArray(b), d = B.clone().sub(A), len = d.length();
    var g = new T.CylinderGeometry(r, r, len, seg || 14);
    var q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
    bau.rein(teil, mat, g, new T.Matrix4().compose(A.add(B).multiplyScalar(0.5), q, new T.Vector3(1, 1, 1)));
  }

  /* ---------------- Fenster ---------------- */
  var RB = 0.07, RZ = -0.17;   // Blendrahmen-Breite, Lage hinter der Außenfläche
  function fluegel(bau, teil, m, fw, fh, griffRechts) {
    var s = 0.055, d = 0.06;
    kasten(bau, teil, 'rahmen', fw, s, d, fw / 2, s / 2, 0, m); kasten(bau, teil, 'rahmen', fw, s, d, fw / 2, fh - s / 2, 0, m);
    kasten(bau, teil, 'rahmen', s, fh - 2 * s, d, s / 2, fh / 2, 0, m); kasten(bau, teil, 'rahmen', s, fh - 2 * s, d, fw - s / 2, fh / 2, 0, m);
    kasten(bau, teil, 'glas', fw - 2 * s, fh - 2 * s, 0.016, fw / 2, fh / 2, 0, m);
    if (griffRechts !== null) kasten(bau, teil, 'zink', 0.026, 0.13, 0.03, griffRechts ? fw - s / 2 : s / 2, fh / 2, -d / 2 - 0.015, m);
  }
  function fenster(bau, teil, m, w, h, o) {   // Ursprung: unten Mitte des Lochs, außen bündig; x nach rechts, z nach außen
    o = o || {}; var n = o.felder || 1, frei = o.frei || [];
    kasten(bau, teil, 'rahmen', w, RB, 0.08, 0, RB / 2, RZ, m); kasten(bau, teil, 'rahmen', w, RB, 0.08, 0, h - RB / 2, RZ, m);
    kasten(bau, teil, 'rahmen', RB, h - 2 * RB, 0.08, -w / 2 + RB / 2, h / 2, RZ, m); kasten(bau, teil, 'rahmen', RB, h - 2 * RB, 0.08, w / 2 - RB / 2, h / 2, RZ, m);
    var fw = (w - 2 * RB) / n, fh = h - 2 * RB;
    for (var i = 0; i < n; i++) if (frei.indexOf(i) < 0) fluegel(bau, teil, mal(m, schieb(-w / 2 + RB + i * fw, RB, RZ)), fw, fh, o.tuer ? i === 0 : i % 2 === 0);
    if (!o.tuer) kasten(bau, teil, 'zink', w + 0.12, 0.035, 0.26, 0, -0.018, -0.05, m);   // Fensterbank außen
    return { fw: fw, fh: fh };
  }

  /* ---------------- Carport (wird beim Verbreitern neu gebaut) ---------------- */
  function bauCarport(bau, teil, w, L) {   // lokal: Hauswand bei x = 0, Carport nach -x; vorn z = 0, hinten z = -L
    var hP = 2.3, xa = -w + 0.12, xi = -0.14, n = 0, i;
    [xa, xi].forEach(function (x) {
      [-0.12, -L / 2, -L + 0.12].forEach(function (z) { stab(bau, teil, [x, 0, z], [x, hP, z], 0.14, 0.14, 'birke', [0, 0, 1]); n++; });
      stab(bau, teil, [x, hP + 0.1, 0.25], [x, hP + 0.1, -L - 0.25], 0.2, 0.14); n++;
    });
    [-0.12, -L / 2, -L + 0.12].forEach(function (z, k) {   // Kopfbänder außen
      if (k < 2) { stab(bau, teil, [xa, hP - 0.62, z - 0.07], [xa, hP + 0.02, z - 0.7], 0.09, 0.09); n++; }
      if (k > 0) { stab(bau, teil, [xa, hP - 0.62, z + 0.07], [xa, hP + 0.02, z + 0.7], 0.09, 0.09); n++; }
    });
    var ns = Math.round(L / 0.72) + 1;
    for (i = 0; i < ns; i++) { var z = 0.12 - i * (L + 0.24) / (ns - 1); stab(bau, teil, [-w - 0.22, hP + 0.28, z], [0, hP + 0.28, z], 0.16, 0.08); n++; }
    // Dachhaut aus mattem Acryl, vorn eine Blende aus Karton
    kasten(bau, teil, 'acryl', w + 0.3, 0.035, L + 0.5, -w / 2 - 0.15, hP + 0.385, -L / 2, null);
    bau.rein(teil, KARTON, platte(re(-w - 0.3, hP + 0.16, 0, hP + 0.44), null, 0.06), schieb(0, 0, 0.19));
    return n;
  }
  function autoForm() {
    var sh = new T.Shape(); sh.moveTo(0, 0.36); sh.lineTo(0, 0.76); sh.lineTo(0.22, 0.86); sh.lineTo(1.02, 0.94); sh.lineTo(1.55, 1.42); sh.lineTo(3.0, 1.44); sh.lineTo(3.62, 0.98); sh.lineTo(4.14, 0.9); sh.lineTo(4.2, 0.62); sh.lineTo(4.2, 0.36);
    sh.lineTo(3.73, 0.36); sh.absarc(3.35, 0.36, 0.38, 0, Math.PI, false); sh.lineTo(1.23, 0.36); sh.absarc(0.85, 0.36, 0.38, 0, Math.PI, false); sh.lineTo(0, 0.36);
    return sh;
  }
  function bauAuto(bau, teil) {   // lokal: Länge entlang -z, Breite x 0..1.7
    var m = basis([0, 0, -1], [0, 1, 0], [1, 0, 0], [0, 0, 0]);
    bau.rein(teil, KARTON, platteForm(autoForm(), 1.7), m);
    [0.85, 3.35].forEach(function (l) { [[-0.02, 0.2], [1.5, 1.72]].forEach(function (b) { rohr(bau, teil, [b[0], 0.33, -l], [b[1], 0.33, -l], 0.33, 'rahmen', 22); }); });
  }

  /* ---------------- Das Haus ---------------- */
  function yo(z) { return 4.35 + (4 - Math.abs(z)) * S; }       // Oberkante Sparren
  function bauHaus(bau, o) {
    o = o || {}; var dz = !!o.dz;
    var t = 0.3, i;
    // Außenwände: Giebel links über die ganze Breite, vorn und hinten dazwischen (so zeigt die Ecke die Schnittkante)
    bau.rein('fest', KARTON, platte([[-4, 0], [4, 0], [4, yo(4) + 0.02], [0, yo(0) + 0.02], [-4, yo(4) + 0.02]], [re(-0.75, 4.3, 0.75, 5.65), re(2.1, 1.0, 3.1, 2.3)], t), basis([0, 0, -1], [0, 1, 0], [1, 0, 0], [-5, 0, 0]));
    bau.rein('fest', KARTON, platte([[-4.7, 0], [-2.7, 0], [-2.7, 2.25], [-1.6, 2.25], [-1.6, 0], [2.3, 0], [2.3, 2.3], [4.4, 2.3], [4.4, 0], [5, 0], [5, 4], [-4.7, 4]], [re(-4.25, 1.0, -3.35, 2.3), re(-0.6, 0.9, 1.5, 2.3)], t), schieb(0, 0, 4 - t));
    bau.rein('fest', KARTON, platte(re(-4.7, 0, 5, 4), [re(-3.8, 1.0, -2.6, 2.3), re(-0.9, 1.0, 0.3, 2.3), re(2.5, 1.0, 3.9, 2.3)], t), schieb(0, 0, -4));
    // Böden
    var flach = basis([1, 0, 0], [0, 0, -1], [0, 1, 0], [0, 0, 0]);
    bau.rein('fest', KARTON, platte(re(-4.7, -3.7, 5, 3.7), null, 0.1), flach);
    bau.rein('fest', KARTON, platte(re(-4.7, -3.7, 5, 3.7), [re(2.12, -1.3, 3.16, 2.9)], 0.25), mal(schieb(0, 2.75, 0), flach));
    // Innenwände Erdgeschoss
    bau.rein('fest', KARTON, platte([[-3.7, 0.1], [-2.9, 0.1], [-2.9, 2.2], [-1.9, 2.2], [-1.9, 0.1], [3.7, 0.1], [3.7, 2.75], [-3.7, 2.75]], null, 0.15), basis([0, 0, -1], [0, 1, 0], [1, 0, 0], [1.9, 0, 0]));
    bau.rein('fest', KARTON, platte([[-4.7, 0.1], [-1.4, 0.1], [-1.4, 2.2], [-0.5, 2.2], [-0.5, 0.1], [1.9, 0.1], [1.9, 2.75], [-4.7, 2.75]], null, 0.15), schieb(0, 0, -0.6));
    // Treppe: gestufte Wange aus Karton, 15 Stufen
    var tr = [[-1.3, 0.1]], st = 2.9 / 15;
    for (i = 0; i < 15; i++) { tr.push([-1.3 + i * 0.26, 0.1 + (i + 1) * st]); tr.push([-1.3 + (i + 1) * 0.26, 0.1 + (i + 1) * st]); }
    tr.push([-1.3 + 15 * 0.26, 2.72]); tr.push([-0.95, 0.1]);
    bau.rein('fest', KARTON, platte(tr, null, 1.0), basis([0, 0, -1], [0, 1, 0], [1, 0, 0], [2.14, 0, 0]));
    // Innenwand Dachgeschoss
    bau.rein('fest', KARTON, platte([[-3.7, 3.0], [0.6, 3.0], [0.6, 5.0], [1.5, 5.0], [1.5, 3.0], [3.7, 3.0], [3.7, 4.3], [2.3, 5.36], [-2.3, 5.36], [-3.7, 4.3]], null, 0.15), basis([0, 0, -1], [0, 1, 0], [1, 0, 0], [-0.7, 0, 0]));
    // Möbel als kleine Kartonkörper: Sofa, Tisch, Bett
    bau.rein('fest', KARTON, platte(re(3.35, 0, 4.85, 0.42), null, 0.8), schieb(0, 0.1, -3.55));
    bau.rein('fest', KARTON, platte(re(3.35, 0, 4.85, 0.8), null, 0.2), schieb(0, 0.1, -3.68));
    stab(bau, 'fest', [3.7, 0.5, -1.5], [4.6, 0.5, -1.5], 0.05, 0.9); stab(bau, 'fest', [3.75, 0.1, -1.5], [3.75, 0.48, -1.5], 0.07, 0.07, 'birke', [0, 0, 1]); stab(bau, 'fest', [4.55, 0.1, -1.5], [4.55, 0.48, -1.5], 0.07, 0.07, 'birke', [0, 0, 1]);
    bau.rein('fest', KARTON, platte(re(2.2, 0, 4.2, 0.4), null, 1.5), schieb(0, 3.0, 1.9));
    stab(bau, 'fest', [2.2, 3.35, 2.65], [2.2, 3.9, 2.65], 0.08, 1.5, 'birke', [1, 0, 0]);
    // Fenster und Türen
    fenster(bau, 'fest', schieb(-3.8, 1.0, 4), 0.9, 1.3);
    var gross = fenster(bau, 'fest', schieb(0.45, 0.9, 4), 2.1, 1.4, { felder: 2, frei: [0, 1] });
    fenster(bau, 'fest', schieb(3.35, 0.1, 4), 2.1, 2.2, { felder: 2, tuer: true });
    var hint = basis([-1, 0, 0], [0, 1, 0], [0, 0, -1], [0, 0, -4]);
    fenster(bau, 'fest', mal(hint, schieb(3.2, 1.0, 0)), 1.2, 1.3, { felder: 2 }); fenster(bau, 'fest', mal(hint, schieb(0.3, 1.0, 0)), 1.2, 1.3, { felder: 2 }); fenster(bau, 'fest', mal(hint, schieb(-3.2, 1.0, 0)), 1.4, 1.3, { felder: 2 });
    var links = basis([0, 0, 1], [0, 1, 0], [-1, 0, 0], [-5, 0, 0]);
    fenster(bau, 'fest', mal(links, schieb(0, 4.3, 0)), 1.5, 1.35, { felder: 2 }); fenster(bau, 'fest', mal(links, schieb(-2.6, 1.0, 0)), 1.0, 1.3);
    // bewegliche Flügel am großen Fenster: links Drehflügel, rechts Kippflügel
    fluegel(bau, 'flL', null, gross.fw, gross.fh, true);
    fluegel(bau, 'flR', null, gross.fw, gross.fh, false);
    // Haustür: Rahmen, Blatt aus Birke (einen Spalt offen), Stufe, Vordach
    var tm = schieb(-2.15, 0.1, 4);
    kasten(bau, 'fest', 'rahmen', 1.1, 0.07, 0.08, 0, 2.115, RZ, tm); kasten(bau, 'fest', 'rahmen', 0.07, 2.08, 0.08, -0.515, 1.04, RZ, tm); kasten(bau, 'fest', 'rahmen', 0.07, 2.08, 0.08, 0.515, 1.04, RZ, tm);
    var blatt = mal(tm, schieb(-0.48, 0, RZ), drehY(0.5));
    bau.rein('fest', 'birke', holzGeo(2.06, 0.96, 0.05), mal(blatt, schieb(0.48, 1.03, 0), new T.Matrix4().makeRotationZ(Math.PI / 2)));
    kasten(bau, 'fest', 'glas', 0.22, 1.2, 0.06, 0.72, 1.15, 0, blatt); kasten(bau, 'fest', 'zink', 0.04, 0.3, 0.05, 0.86, 1.05, 0.05, blatt);
    bau.rein('fest', KARTON, platte(re(-2.95, -4.95, -1.35, -4.0), null, 0.1), flach);
    bau.rein('fest', KARTON, platte(re(-3.0, -5.1, -1.3, -3.95), null, 0.07), mal(schieb(0, 2.52, 0), flach));
    stab(bau, 'fest', [-2.9, 0.1, 4.9], [-2.9, 2.52, 4.9], 0.07, 0.07, 'birke', [0, 0, 1]); stab(bau, 'fest', [-1.4, 0.1, 4.9], [-1.4, 2.52, 4.9], 0.07, 0.07, 'birke', [0, 0, 1]);

    /* Dachstuhl aus Birke (bleibt stehen, wenn die Dachhaut abhebt) */
    var nS = [0, CO, SI];
    var sx = []; for (i = 0; i < 13; i++) sx.push(-4.5 + i * 9.4 / 12);
    sx.forEach(function (x, nr) {
      var st = dz ? 'sp' + nr : 'fest';
      [1, -1].forEach(function (v) {
        stab(bau, st, [x, yo(4.5) - CO * 0.1, v * (4.5 - SI * 0.1)], [x, yo(0.02) - CO * 0.1, v * (0.02 - SI * 0.1)], 0.2, 0.09, 'birke', [0, CO, v * SI]); bau.zaehle('holz');
      });
      stab(bau, st, [x + 0.09, 5.46, -2.25], [x + 0.09, 5.46, 2.25], 0.16, 0.07); bau.zaehle('holz');
    });
    stab(bau, 'fest', [-4.7, yo(0) - 0.37, 0], [5, yo(0) - 0.37, 0], 0.2, 0.14); bau.zaehle('holz');
    [2.0, -2.0].forEach(function (z) {
      stab(bau, 'fest', [-4.7, 5.63, z], [5, 5.63, z], 0.18, 0.14); bau.zaehle('holz');
      [-2.6, 1.3, 4.92].forEach(function (x, k) {
        stab(bau, 'fest', [x, 3.0, z], [x, 5.54, z], 0.14, 0.14, 'birke', [1, 0, 0]); bau.zaehle('holz');
        if (k < 2) { stab(bau, 'fest', [x + 0.07, 4.85, z], [x + 0.75, 5.5, z], 0.09, 0.09); bau.zaehle('holz'); }
        stab(bau, 'fest', [x - 0.07, 4.85, z], [x - 0.75, 5.5, z], 0.09, 0.09); bau.zaehle('holz');
      });
    });
    [3.85, -3.85].forEach(function (z) { stab(bau, 'fest', [-4.7, 4.1, z], [5, 4.1, z], 0.2, 0.22); bau.zaehle('holz'); });

    /* Dachhaut: Latten und Dachkarton, hebt als Ganzes ab. Vorn ist sie am Schnitt zurückgenommen (Schichten sichtbar). */
    var eZ = 4.62, eY = yo(eZ), Ls = eZ / CO;   // Traufe, Sparrenlänge bis First
    var LT = dz ? 'latten' : 'dach', kx = dz ? -1.3 : 4.15, fx = dz ? -3.4 : -1.4, lx = dz ? 1.9 : 4.72;   // Ende Dachkarton vorn, Mitte Dachfenster, Ende Latten vorn
    for (i = 0; i < 17; i++) {
      var sl = 0.12 + i * (Ls - 0.24) / 16, zl = eZ - sl * CO, yl = eY + sl * SI;
      if (dz && sl > 2.3 && sl < 3.7) { stab(bau, LT, [-5.3, yl + CO * 0.02, zl + SI * 0.02], [fx - 0.52, yl + CO * 0.02, zl + SI * 0.02], 0.04, 0.06, 'birke', nS); stab(bau, LT, [fx + 0.52, yl + CO * 0.02, zl + SI * 0.02], [lx, yl + CO * 0.02, zl + SI * 0.02], 0.04, 0.06, 'birke', nS); }
      else stab(bau, LT, [-5.3, yl + CO * 0.02, zl + SI * 0.02], [lx, yl + CO * 0.02, zl + SI * 0.02], 0.04, 0.06, 'birke', nS);
      stab(bau, LT, [-5.3, yl + CO * 0.02, -zl - SI * 0.02], [5.0, yl + CO * 0.02, -zl - SI * 0.02], 0.04, 0.06, 'birke', [0, CO, -SI]);
    }
    var DK = ['dachkarton', 'kante'];
    if (dz) bau.rein('bahn', 'bahn', platte(re(-5.3, 0, 3.45, Ls), [re(fx - 0.5, 2.3, fx + 0.5, 3.7)], 0.018), basis([1, 0, 0], [0, SI, -CO], [0, CO, SI], [0, eY - CO * 0.012, eZ - SI * 0.012]));
    bau.rein('dach', DK, platte(re(-5.45, 0, kx, Ls + 0.02), [re(fx - 0.5, 2.3, fx + 0.5, 3.7)], 0.09), basis([1, 0, 0], [0, SI, -CO], [0, CO, SI], [0, eY + CO * 0.04, eZ + SI * 0.04]));
    bau.rein('dach', DK, platte(re(-5.0, 0, 5.45, Ls + 0.02), null, 0.09), basis([-1, 0, 0], [0, SI, CO], [0, CO, -SI], [0, eY + CO * 0.04, -eZ - SI * 0.04]));
    // Firstkappe aus gefaltetem Karton
    bau.rein('dach', KARTON, platte(re(-kx, 0, 5.47, 0.32), null, 0.035), basis([-1, 0, 0], [0, -SI, CO], [0, CO, SI], [0, yo(0) + 0.17, 0]));
    bau.rein('dach', KARTON, platte(re(-5.47, 0, 5.0, 0.32), null, 0.035), basis([1, 0, 0], [0, -SI, -CO], [0, CO, -SI], [0, yo(0) + 0.17, 0]));
    // Dachfenster in der Aussparung
    var df = basis([1, 0, 0], [0, SI, -CO], [0, CO, SI], [fx, eY + CO * 0.04 + 2.3 * SI, eZ + SI * 0.04 - 2.3 * CO]);
    kasten(bau, 'dach', 'rahmen', 1.0, 0.09, 0.16, 0, 0.045, 0.06, df); kasten(bau, 'dach', 'rahmen', 1.0, 0.09, 0.16, 0, 1.355, 0.06, df);
    kasten(bau, 'dach', 'rahmen', 0.09, 1.22, 0.16, -0.455, 0.7, 0.06, df); kasten(bau, 'dach', 'rahmen', 0.09, 1.22, 0.16, 0.455, 0.7, 0.06, df);
    if (dz) {   // Flügel zum Aufklappen, Ursprung am oberen Band
      kasten(bau, 'dfl', 'rahmen', 0.8, 0.06, 0.07, 0, -0.03, 0, null); kasten(bau, 'dfl', 'rahmen', 0.8, 0.06, 0.07, 0, -1.19, 0, null);
      kasten(bau, 'dfl', 'rahmen', 0.06, 1.1, 0.07, -0.37, -0.61, 0, null); kasten(bau, 'dfl', 'rahmen', 0.06, 1.1, 0.07, 0.37, -0.61, 0, null);
      kasten(bau, 'dfl', 'glas', 0.68, 1.1, 0.02, 0, -0.61, 0, null); kasten(bau, 'dfl', 'zink', 0.3, 0.03, 0.05, 0, -1.19, -0.06, null);
    } else kasten(bau, 'dach', 'glas', 0.82, 1.22, 0.02, 0, 0.7, 0.1, df);
    // Schornstein (hinten), sitzt an der Dachhaut
    bau.rein('dach', KARTON, platte(re(-2.9, 1.3, -2.3, 1.9), null, 2.2), mal(schieb(0, 6.1, 0), flach));
    bau.rein('dach', KARTON, platte(re(-3.0, 1.2, -2.2, 2.0), null, 0.09), mal(schieb(0, 8.3, 0), flach));

    /* Rinne aus Zink: vorn und hinten, vorn rechts hängt ein Stück lose (das ist der Schaden) */
    function rinne(teil, x0, x1, z, y) {
      var g = new T.CylinderGeometry(0.1, 0.1, x1 - x0, 14, 1, true, Math.PI, Math.PI); g.rotateZ(Math.PI / 2); g.translate((x0 + x1) / 2, y, z); bau.rein(teil, 'zinkrinne', g, null);
    }
    rinne('fest', -5.45, 2.4, eZ + 0.09, eY + 0.0); rinne('fest', -5.0, 5.45, -eZ - 0.09, eY + 0.0);
    rinne('rinne', 0, 1.75, 0, 0);
    if (!dz) [[3.5, 0.55, 0.5], [3.05, 0.2, -0.35], [3.85, 1.1, 0.9]].forEach(function (z) {   // drei verrutschte Ziegel über der losen Rinne
      var zm = mal(basis([1, 0, 0], [0, SI, -CO], [0, CO, SI], [z[0], eY + CO * 0.14 + z[1] * SI, eZ + SI * 0.14 - z[1] * CO]), new T.Matrix4().makeRotationZ(z[2]));
      bau.rein('fest', DK, platte(re(-0.26, -0.2, 0.26, 0.2), null, 0.05), zm);
    });
    rohr(bau, 'fest', [-4.85, 0, 4.09], [-4.85, 3.2, 4.09], 0.055, 'zink'); rohr(bau, 'fest', [-4.85, 3.17, 4.09], [-4.85, 3.72, eZ + 0.09], 0.055, 'zink');

    /* Terrasse aus Birkenleisten */
    for (i = 0; i < 20; i++) stab(bau, 'fest', [1.7, 0.13, 4.1 + i * 0.158], [5.0, 0.13, 4.1 + i * 0.158], 0.05, 0.14);
    stab(bau, 'fest', [1.9, 0.05, 4.05], [1.9, 0.05, 7.25], 0.1, 0.1); stab(bau, 'fest', [3.4, 0.05, 4.05], [3.4, 0.05, 7.25], 0.1, 0.1); stab(bau, 'fest', [4.9, 0.05, 4.05], [4.9, 0.05, 7.25], 0.1, 0.1);

    /* Bäume: Birkenkugeln auf Rundstäben, wie im Architekturmodell */
    (o.baeume || [[8.0, -4.2, 1.15, 2.1], [9.7, -1.4, 0.8, 1.4]]).forEach(function (b) {
      rohr(bau, 'fest', [b[0], 0, b[1]], [b[0], b[3] + 0.3, b[1]], 0.07, 'birke', 10);
      var g = new T.SphereGeometry(b[2], 40, 28); g.rotateZ(0.5); g.translate(b[0], b[3] + b[2], b[1]); var uv = g.attributes.uv; for (var k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * 6, uv.getY(k) * 1.6); bau.rein('fest', 'birke', g, null);
    });
    return { dachfenster: mal(df, schieb(0, 1.31, 0.07)) };
  }

  /* ---------------- Werkstatt-Dinge auf der Matte ---------------- */
  function bauWerkstatt(bau, o) {
    var flach = basis([1, 0, 0], [0, 0, -1], [0, 1, 0], [0, 0, 0]);
    // Stahllineal 30 cm (am Haus 15 m)
    var lg = new T.BoxGeometry(15.3, 0.05, 1.5), luv = lg.attributes.uv; for (var i = 0; i < 24; i++) if (Math.floor(i / 4) !== 2) luv.setXY(i, 0.01, 0.5);
    bau.rein('fest', 'lineal', lg, mal(schieb(o.lineal[0], 0.026, o.lineal[1]), drehY(o.lineal[2])));
    // Cutter: gelber Griff, schwarzer Schieber, Klinge
    var cm = mal(schieb(o.cutter[0], 0, o.cutter[1]), drehY(o.cutter[2]));
    var sh = new T.Shape(); sh.moveTo(-3.2, -0.42); sh.lineTo(2.6, -0.42); sh.lineTo(3.3, 0.1); sh.lineTo(3.3, 0.42); sh.lineTo(-3.2, 0.42); sh.absarc(-3.2, 0, 0.42, Math.PI / 2, Math.PI * 1.5, false);
    var cg = new T.ExtrudeGeometry(sh, { depth: 0.34, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 3, curveSegments: 12 }); bau.rein('fest', 'gelb', cg, mal(cm, schieb(0, 0.07, 0), flach));
    kasten(bau, 'fest', 'schwarz', 1.1, 0.16, 0.5, -0.6, 0.5, 0, cm); kasten(bau, 'fest', 'schwarz', 0.9, 0.1, 0.86, -3.0, 0.24, 0, cm);
    var kl = new T.Shape(); kl.moveTo(3.2, -0.36); kl.lineTo(4.5, -0.36); kl.lineTo(5.1, 0.3); kl.lineTo(3.2, 0.3);
    bau.rein('fest', 'stahl', new T.ExtrudeGeometry(kl, { depth: 0.03, bevelEnabled: false }), mal(cm, schieb(0, 0.2, 0), flach));
    // Bleistift: grauer Sechskant, gespitztes Holz, Graphit
    var bm = mal(schieb(o.stift[0], 0.19, o.stift[1]), drehY(o.stift[2]), new T.Matrix4().makeRotationZ(-Math.PI / 2));
    var k1 = new T.CylinderGeometry(0.19, 0.19, 7.2, 6); bau.rein('fest', 'stiftlack', k1, bm);
    var k2 = new T.CylinderGeometry(0.06, 0.19, 0.75, 18); k2.translate(0, 3.975, 0); bau.rein('fest', 'birke', k2, bm);
    var k3 = new T.CylinderGeometry(0.004, 0.06, 0.24, 12); k3.translate(0, 4.47, 0); bau.rein('fest', 'schwarz', k3, bm);
    var k4 = new T.CylinderGeometry(0.2, 0.2, 0.5, 18); k4.translate(0, -3.85, 0); bau.rein('fest', 'zink', k4, bm);
    // Verschnitt: der herausgeschnittene rechte Giebel liegt neben dem Modell, dazu zwei Fensterausschnitte
    if (o.giebel) bau.rein('fest', KARTON, platte([[-4, 0], [4, 0], [4, yo(4)], [0, yo(0)], [-4, yo(4)]], [re(-0.75, 4.3, 0.75, 5.65), re(-2.9, 1.0, -1.9, 2.3), re(1.2, 1.0, 2.6, 2.3)], 0.3), mal(schieb(o.giebel[0], 0, o.giebel[1]), drehY(o.giebel[2]), flach));
    (o.schnipsel || []).forEach(function (s) { bau.rein('fest', KARTON, platte(re(0, 0, s[3], s[4]), null, 0.3), mal(schieb(s[0], 0, s[1]), drehY(s[2]), flach)); });
  }

  /* ---------------- Studio ---------------- */
  function studio(platz, o) {
    o = o || {};
    var canvas = document.createElement('canvas'); canvas.setAttribute('tabindex', '0'); canvas.setAttribute('aria-label', o.label || 'Architekturmodell zum Drehen'); platz.appendChild(canvas);
    var renderer;
    try { renderer = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: false, powerPreference: 'high-performance' }); } catch (e) { platz.classList.add('ohne3d'); return null; }
    var mobil = window.matchMedia('(max-width: 760px)').matches;
    var ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.outputEncoding = T.sRGBEncoding; renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = o.belichtung || 1.0;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false; renderer.autoClear = false;
    var hinter = C(o.hintergrund || '#0d1211');
    var szene = new T.Scene();
    var kamera = new T.PerspectiveCamera(22, 1, 5, 600); kamera.layers.enable(1); kamera.layers.enable(2);

    /* Umgebungslicht: ein kleines Fotostudio mit Lichtwanne oben, daraus das Umgebungsbild */
    (function () {
      var pm = new T.PMREMGenerator(renderer), es = new T.Scene();
      es.add(new T.Mesh(new T.BoxGeometry(80, 50, 80), new T.MeshBasicMaterial({ color: new T.Color(0.1, 0.11, 0.105), side: T.BackSide })));
      function wanne(w, h, x, y, z, st, warm) { var m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(st, st * (warm || 0.98), st * (warm ? warm * 0.94 : 0.95)), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); es.add(m); }
      wanne(44, 44, 0, 24.5, 0, 1.7); wanne(30, 18, -10, 10, 36, 1.5, 0.97); wanne(26, 18, 38, 9, 10, 0.95); wanne(24, 12, -20, 9, -38, 0.8);
      var bd = new T.Mesh(new T.PlaneGeometry(80, 80), new T.MeshBasicMaterial({ color: new T.Color(0.035, 0.1, 0.07) })); bd.rotation.x = -Math.PI / 2; bd.position.y = -24.5; es.add(bd);
      szene.environment = pm.fromScene(es, 0.04).texture; pm.dispose();
    })();

    var hauptPos = new T.Vector3().fromArray(o.licht || [-9, 33, 21]);
    var haupt = new T.DirectionalLight(C('#fff1df'), o.hauptlicht || 1.25); haupt.position.copy(hauptPos); haupt.castShadow = true;
    var sm = mobil ? 1024 : 2048; haupt.shadow.mapSize.set(sm, sm); var sc = haupt.shadow.camera; sc.left = -22; sc.right = 22; sc.top = 22; sc.bottom = -22; sc.near = 10; sc.far = 90; haupt.shadow.bias = -0.0006; haupt.shadow.normalBias = 0.035;
    szene.add(haupt); szene.add(haupt.target);
    var auf = new T.DirectionalLight(C('#dfeaff'), 0.18); auf.position.set(26, 14, 16); szene.add(auf);
    var kante = new T.DirectionalLight(C('#ffffff'), 0.28); kante.position.set(-14, 18, -30); szene.add(kante);

    /* Werkstoffe */
    var papier = texPapier(), maxAniso = renderer.capabilities.getMaxAnisotropy();
    var birkeTex = texBirke(); birkeTex.anisotropy = maxAniso;
    var dachTex = texDach(false), dachBild = texDach(true); dachTex.anisotropy = dachBild.anisotropy = maxAniso;
    var M = {
      karton: new T.MeshStandardMaterial({ color: C('#f1ede3'), roughness: 0.94, bumpMap: papier, bumpScale: 0.004 }),
      kante: new T.MeshStandardMaterial({ color: C('#ffffff'), map: texKante(), roughness: 0.96 }),
      dachkarton: new T.MeshStandardMaterial({ color: C(o.dachfarbe || '#6a6e72'), roughness: 0.86, bumpMap: dachTex, bumpScale: 0.03, map: dachBild }),
      birke: new T.MeshStandardMaterial({ color: C('#ffffff'), map: birkeTex, roughness: 0.72 }),
      glas: new T.MeshStandardMaterial({ color: C('#bfe0ea'), roughness: 0.06, metalness: 0.1, transparent: true, opacity: 0.3, envMapIntensity: 2.2, depthWrite: false }),
      acryl: new T.MeshStandardMaterial({ color: C('#eaf3f1'), roughness: 0.35, transparent: true, opacity: 0.42, envMapIntensity: 1.4, depthWrite: false }),
      rahmen: new T.MeshStandardMaterial({ color: C('#32373a'), roughness: 0.55 }),
      zink: new T.MeshStandardMaterial({ color: C('#c9ced1'), roughness: 0.36, metalness: 0.9 }),
      zinkrinne: new T.MeshStandardMaterial({ color: C('#c9ced1'), roughness: 0.36, metalness: 0.9, side: T.DoubleSide }),
      stahl: new T.MeshStandardMaterial({ color: C('#d5dadd'), roughness: 0.28, metalness: 1 }),
      lineal: new T.MeshStandardMaterial({ color: C('#ffffff'), map: texLineal(), roughness: 0.34, metalness: 0.85 }),
      gelb: new T.MeshStandardMaterial({ color: C('#ffc400'), roughness: 0.42 }),
      schwarz: new T.MeshStandardMaterial({ color: C('#17191a'), roughness: 0.5 }),
      stiftlack: new T.MeshStandardMaterial({ color: C('#3a3e42'), roughness: 0.35 }),
      bahn: new T.MeshStandardMaterial({ color: C('#8fb4c9'), roughness: 0.6, side: T.DoubleSide })
    };
    M.lineal.map.anisotropy = maxAniso;

    /* Matte und Tisch */
    var mt = o.matte || { x0: -44, x1: 16, z0: -30, z1: 15 }, mB = mt.x1 - mt.x0, mH = mt.z1 - mt.z0;
    var mpx = Math.min(renderer.capabilities.maxTextureSize, o.matteMax || (mobil ? 2048 : 4096)) / mB;
    var matteMat = new T.MeshStandardMaterial({ color: C('#ffffff'), roughness: 0.78, envMapIntensity: 0.55 });
    var matteRand = new T.MeshStandardMaterial({ color: C('#123a2c'), roughness: 0.8 });
    function matteZeichnen() { var tx = texMatte(mB, mH, mpx); tx.anisotropy = maxAniso; tx.repeat.set(1 / mB, 1 / mH); tx.offset.set(-mt.x0 / mB, mt.z1 / mH); if (matteMat.map) matteMat.map.dispose(); matteMat.map = tx; matteMat.needsUpdate = true; muss = true; }
    (function () {
      var rr = 1.6, sh = new T.Shape(), x0 = mt.x0, x1 = mt.x1, y0 = -mt.z1, y1 = -mt.z0;
      sh.moveTo(x0 + rr, y0); sh.lineTo(x1 - rr, y0); sh.absarc(x1 - rr, y0 + rr, rr, -Math.PI / 2, 0, false); sh.lineTo(x1, y1 - rr); sh.absarc(x1 - rr, y1 - rr, rr, 0, Math.PI / 2, false);
      sh.lineTo(x0 + rr, y1); sh.absarc(x0 + rr, y1 - rr, rr, Math.PI / 2, Math.PI, false); sh.lineTo(x0, y0 + rr); sh.absarc(x0 + rr, y0 + rr, rr, Math.PI, Math.PI * 1.5, false);
      var g = new T.ExtrudeGeometry(sh, { depth: 0.16, bevelEnabled: false, curveSegments: 12 });
      var me = new T.Mesh(g, [matteMat, matteRand]); me.rotation.x = -Math.PI / 2; me.position.y = -0.16; me.layers.set(2); szene.add(me);
      var tisch = new T.Mesh(new T.PlaneGeometry(900, 900), new T.MeshStandardMaterial({ color: C(o.tisch || '#141817'), roughness: 0.82, envMapIntensity: 0.5 })); tisch.rotation.x = -Math.PI / 2; tisch.position.y = -0.16; tisch.layers.set(2); szene.add(tisch);
    })();

    /* Gebackener weicher Schatten auf Matte und Tisch (Flächenlicht aus vielen Richtungen) */
    var sB = 68, sH = 52, sMx = o.schattenMitte ? o.schattenMitte[0] : -3, sMz = o.schattenMitte ? o.schattenMitte[1] : -3, sPx = mobil ? 1024 : 2048;
    function ziel(w, h, tiefe) { return new T.WebGLRenderTarget(w, h, { minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: !!tiefe, stencilBuffer: false }); }
    var rtEin = ziel(sPx, Math.round(sPx * sH / sB)), rtAkku = ziel(sPx, Math.round(sPx * sH / sB)), rtWeich = ziel(sPx, Math.round(sPx * sH / sB));
    var camOben = new T.OrthographicCamera(-sB / 2, sB / 2, sH / 2, -sH / 2, 1, 200); camOben.position.set(sMx, 100, sMz); camOben.up.set(0, 0, -1); camOben.lookAt(sMx, 0, sMz); camOben.updateMatrixWorld();
    var matWeiss = new T.MeshBasicMaterial({ color: 0xffffff, depthTest: false, depthWrite: false, side: T.DoubleSide }); matWeiss.toneMapped = false;
    var vsVoll = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';
    var qCam = new T.Camera(), qGeo = new T.PlaneGeometry(2, 2);
    function quad(mat) { var s = new T.Scene(), m = new T.Mesh(qGeo, mat); m.frustumCulled = false; s.add(m); return s; }
    var matPlus = new T.ShaderMaterial({ uniforms: { t: { value: null }, f: { value: 1 } }, vertexShader: vsVoll, fragmentShader: 'uniform sampler2D t; uniform float f; varying vec2 vUv; void main(){ gl_FragColor=vec4(texture2D(t,vUv).rgb*f,1.); }', blending: T.AdditiveBlending, depthTest: false, depthWrite: false, transparent: true });
    var matGauss = new T.ShaderMaterial({ uniforms: { t: { value: null }, d: { value: new T.Vector2() } }, vertexShader: vsVoll, depthTest: false, depthWrite: false,
      fragmentShader: 'uniform sampler2D t; uniform vec2 d; varying vec2 vUv; void main(){ vec3 c=texture2D(t,vUv).rgb*0.227; c+=(texture2D(t,vUv+d*1.385).rgb+texture2D(t,vUv-d*1.385).rgb)*0.316; c+=(texture2D(t,vUv+d*3.231).rgb+texture2D(t,vUv-d*3.231).rgb)*0.0703; gl_FragColor=vec4(c,1.); }' });
    var szPlus = quad(matPlus), szGauss = quad(matGauss);
    var schattenFlaeche = new T.Mesh(new T.PlaneGeometry(sB, sH), new T.MeshBasicMaterial({ color: 0x000000, transparent: true, alphaMap: rtAkku.texture, opacity: o.schattenStaerke || 0.74, depthWrite: false }));
    schattenFlaeche.rotation.x = -Math.PI / 2; schattenFlaeche.position.set(sMx, 0.012, sMz); schattenFlaeche.layers.set(2); schattenFlaeche.renderOrder = 2; szene.add(schattenFlaeche);
    var lichtRadius = o.lichtRadius || 3.4;
    function backe(n) {
      var i, L = new T.Vector3(), e = szene.matrix.elements;
      szene.overrideMaterial = matWeiss; szene.matrixAutoUpdate = false; camOben.layers.set(0);
      renderer.setClearColor(0x000000, 1); renderer.setRenderTarget(rtAkku); renderer.clear();
      matPlus.uniforms.t.value = rtEin.texture; matPlus.uniforms.f.value = 1 / n;
      for (i = 0; i < n; i++) {
        var rr = Math.sqrt((i + 0.5) / n) * lichtRadius, a = i * 2.39996;
        L.set(-(hauptPos.x + Math.cos(a) * rr), -hauptPos.y, -(hauptPos.z + Math.sin(a) * rr));
        szene.matrix.identity(); e[4] = -L.x / L.y; e[6] = -L.z / L.y; szene.updateMatrixWorld(true);
        renderer.setRenderTarget(rtEin); renderer.clear(); renderer.render(szene, camOben);
        renderer.setRenderTarget(rtAkku); renderer.render(szPlus, qCam);
      }
      szene.matrix.identity(); szene.updateMatrixWorld(true); szene.matrixAutoUpdate = true; szene.overrideMaterial = null;
      // leicht weichzeichnen, damit die einzelnen Lichtproben nicht als Stufen sichtbar sind
      matGauss.uniforms.t.value = rtAkku.texture; matGauss.uniforms.d.value.set(1 / rtAkku.width, 0); renderer.setRenderTarget(rtWeich); renderer.render(szGauss, qCam);
      matGauss.uniforms.t.value = rtWeich.texture; matGauss.uniforms.d.value.set(0, 1 / rtAkku.height); renderer.setRenderTarget(rtAkku); renderer.render(szGauss, qCam);
      renderer.setRenderTarget(null);
    }

    /* Umgebungsverdeckung aus dem Tiefenbild, als Multiplikation über das fertige Bild gelegt */
    var aoAn = !!(renderer.capabilities.isWebGL2 || renderer.extensions.get('WEBGL_depth_texture')) && o.ao !== false;
    var rtTiefe, rtAO, rtAO2, matTiefe = new T.MeshBasicMaterial({ colorWrite: false }), matAO, matAOWeich, matAOAuf, szAO, szAOWeich, szAOAuf;
    if (aoAn) {
      rtTiefe = new T.WebGLRenderTarget(4, 4, { minFilter: T.NearestFilter, magFilter: T.NearestFilter, stencilBuffer: false });
      rtTiefe.depthTexture = new T.DepthTexture(4, 4); rtTiefe.depthTexture.type = T.UnsignedIntType;
      rtAO = ziel(4, 4); rtAO2 = ziel(4, 4);
      var gemeinsam = 'precision highp float; uniform sampler2D tD; uniform vec2 px; uniform mat4 pI; uniform float nah; uniform float fern; varying vec2 vUv;' +
        'vec3 vp(vec2 uv){ float d=texture2D(tD,uv).x; vec4 c=pI*vec4(uv*2.-1.,d*2.-1.,1.); return c.xyz/c.w; }' +
        'float lin(float d){ return 2.*nah*fern/(fern+nah-(d*2.-1.)*(fern-nah)); }';
      matAO = new T.ShaderMaterial({ uniforms: { tD: { value: rtTiefe.depthTexture }, px: { value: new T.Vector2() }, pI: { value: new T.Matrix4() }, pS: { value: new T.Vector2() }, rad: { value: o.aoRadius || 0.75 }, nah: { value: 1 }, fern: { value: 100 } },
        vertexShader: vsVoll, depthTest: false, depthWrite: false, extensions: { derivatives: true },
        fragmentShader: gemeinsam + 'uniform vec2 pS; uniform float rad;' +
          'float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(0.06711056,0.00583715)))); }' +
          'void main(){ float d0=texture2D(tD,vUv).x; if(d0>=0.99999){ gl_FragColor=vec4(1.); return; } vec3 p=vp(vUv);' +
          ' vec3 r=vp(vUv+vec2(px.x,0.)), l=vp(vUv-vec2(px.x,0.)), u=vp(vUv+vec2(0.,px.y)), dn=vp(vUv-vec2(0.,px.y));' +
          ' vec3 dx=abs(r.z-p.z)<abs(p.z-l.z)?r-p:p-l; vec3 dy=abs(u.z-p.z)<abs(p.z-dn.z)?u-p:p-dn; vec3 n=normalize(cross(dx,dy));' +
          ' float a0=ign(gl_FragCoord.xy)*6.2831853; vec2 sr=pS*rad/(-p.z); float occ=0.; float bias=0.02+0.0012*(-p.z);' +
          ' for(int i=0;i<14;i++){ float f=(float(i)+.5)/14.; float a=a0+float(i)*2.39996; vec2 o=vec2(cos(a),sin(a))*sqrt(f)*sr; vec3 v=vp(vUv+o)-p; float vv=dot(v,v);' +
          '  occ+=max(0.,dot(v,n)-bias)/(vv+0.02)*(1.-smoothstep(rad*rad*0.6,rad*rad*2.2,vv)); }' +
          ' float ao=clamp(1.-occ*rad*0.2,0.12,1.); gl_FragColor=vec4(ao,ao,ao,1.); }' });
      matAOWeich = new T.ShaderMaterial({ uniforms: { tD: { value: rtTiefe.depthTexture }, t: { value: null }, d: { value: new T.Vector2() }, px: { value: new T.Vector2() }, pI: { value: new T.Matrix4() }, nah: { value: 1 }, fern: { value: 100 } },
        vertexShader: vsVoll, depthTest: false, depthWrite: false,
        fragmentShader: gemeinsam + 'uniform sampler2D t; uniform vec2 d;' +
          'void main(){ float z0=lin(texture2D(tD,vUv).x); float s=texture2D(t,vUv).r*0.26, w=0.26;' +
          ' for(int i=1;i<=4;i++){ float g=i==1?0.22:i==2?0.15:i==3?0.09:0.05; for(int k=-1;k<=1;k+=2){ vec2 q=vUv+d*float(i*k); float wz=g*max(0.,1.-abs(lin(texture2D(tD,q).x)-z0)*2.5); s+=texture2D(t,q).r*wz; w+=wz; } }' +
          ' gl_FragColor=vec4(vec3(s/w),1.); }' });
      matAOAuf = new T.ShaderMaterial({ uniforms: { t: { value: null }, k: { value: o.aoStaerke || 1.0 } }, vertexShader: vsVoll, depthTest: false, depthWrite: false, transparent: true,
        blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.DstColorFactor, blendDst: T.ZeroFactor,
        fragmentShader: 'uniform sampler2D t; uniform float k; varying vec2 vUv; void main(){ float a=pow(texture2D(t,vUv).r,k); gl_FragColor=vec4(vec3(a)*vec3(1.,0.995,0.985)+vec3(0.,0.004,0.012)*(1.-a),1.); }' });
      szAO = quad(matAO); szAOWeich = quad(matAOWeich); szAOAuf = quad(matAOAuf);
    }

    /* Kamera */
    var B = 1, H = 1, abstand = 60, mitte = [0.5, 0.5];
    var blick = { az: o.az === undefined ? 0.56 : o.az, el: o.el === undefined ? 0.44 : o.el, nah: 1, ziel: new T.Vector3().fromArray(o.ziel || [0, 2.6, 0]) };
    var start = { az: blick.az, el: blick.el, nah: 1, ziel: blick.ziel.clone() };
    var flug = null, muss = true, laeuft = true, sichtbar = true, angefasst = false, zeit0 = performance.now();
    function sichtRechnen() {
      var a = B / H, s = o.sicht ? o.sicht(B, H) : { breite: a > 1 ? 36 : 23, hfov: a > 1 ? 34 : 20, mitte: [0.5, 0.5] };
      var hf = s.hfov * GRAD; kamera.fov = 2 * Math.atan(Math.tan(hf / 2) / a) / GRAD; abstand = s.breite / 2 / Math.tan(hf / 2); mitte = s.mitte;
    }
    function kameraSetzen(azPlus) {
      var d = abstand * blick.nah, ce = Math.cos(blick.el), az = blick.az + (azPlus || 0);
      kamera.position.set(blick.ziel.x + d * Math.sin(az) * ce, blick.ziel.y + d * Math.sin(blick.el), blick.ziel.z + d * Math.cos(az) * ce); kamera.lookAt(blick.ziel);
      kamera.near = Math.max(3, d * 0.3); kamera.far = d * 3 + 200; kamera.aspect = B / H;
      kamera.setViewOffset(B, H, (0.5 - mitte[0]) * B, (0.5 - mitte[1]) * H, B, H); kamera.updateMatrixWorld();
    }
    function groesse() {
      var w = platz.clientWidth, h = platz.clientHeight; if (!w || !h) return; B = w; H = h;
      renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
      if (aoAn) { var aw = Math.round(w * Math.min(dpr, 1.5) * (mobil ? 0.75 : 1)), ah = Math.round(h * Math.min(dpr, 1.5) * (mobil ? 0.75 : 1)); rtTiefe.setSize(aw, ah); rtAO.setSize(aw, ah); rtAO2.setSize(aw, ah); matAO.uniforms.px.value.set(1 / aw, 1 / ah); }
      sichtRechnen(); muss = true;
    }

    /* Werte mit Federung (Dach hebt ab, Fenster schwingt auf …) */
    var werte = {}, laeufe = [];
    function wert(name, fn, start) { werte[name] = { v: start || 0, z: start || 0, g: 0, fn: fn }; }
    function setze(name, z) { var w = werte[name]; if (!w) return; w.z = z; if (ruhig) { w.v = z; w.g = 0; w.fn(z); schattenNeu = 2; } muss = true; }
    var schattenNeu = 2;   // 2 = fein backen, 1 = grob (während der Fahrt)

    /* Fähnchen: Nadel und Kopf sind 3D, das Fähnchen selbst ist ein echter Knopf darüber */
    var nadeln = [], ebene = o.fahnen || null, kopfGeo = new T.SphereGeometry(0.3, 28, 20);
    function nadel(n) {
      var g = new T.Group(), a = new T.Vector3().fromArray(n.fuss), b = new T.Vector3().fromArray(n.kopf), d = b.clone().sub(a), len = d.length();
      var st = new T.Mesh(new T.CylinderGeometry(0.035, 0.02, len, 8), M.stahl); st.position.copy(a).add(b).multiplyScalar(0.5); st.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); st.castShadow = true; g.add(st);
      var kopf = new T.Mesh(kopfGeo, new T.MeshStandardMaterial({ color: C(n.farbe), emissive: C(n.farbe), emissiveIntensity: 0.6, roughness: 0.2, envMapIntensity: 1.3 })); kopf.position.copy(b); kopf.castShadow = true; g.add(kopf);
      g.traverse(function (x) { x.userData.nadel = true; });
      (n.eltern || szene).add(g);
      var el = null;
      if (ebene) {
        el = document.createElement('button'); el.type = 'button'; el.className = 'fahne'; el.style.setProperty('--f', n.farbe); el.setAttribute('data-nadel', n.id); el.setAttribute('aria-pressed', 'false');
        el.innerHTML = '<span class="fahne-tuch">' + (mobil && n.kurz ? n.kurz : n.name) + '</span>'; el.setAttribute('aria-label', n.name); ebene.appendChild(el);
        el.addEventListener('click', function () { if (o.beiNadel) o.beiNadel(n.id); });
      }
      var e = { id: n.id, kopf: kopf, el: el, gruppe: g, v: new T.Vector3() }; nadeln.push(e); return e;
    }
    function fahnenSetzen() {
      for (var i = 0; i < nadeln.length; i++) {
        var n = nadeln[i]; if (!n.el) continue;
        n.kopf.getWorldPosition(n.v); n.v.project(kamera);
        var x = (n.v.x * 0.5 + 0.5) * B, y = (-n.v.y * 0.5 + 0.5) * H;
        n.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
        n.x = x; n.y = y;
      }
      var jetzt = performance.now();
      if (nadeln.length && jetzt - verdecktZeit > 140) {   // steckt ein Fähnchen gerade hinter dem Modell? Dann tritt es zurück
        verdecktZeit = jetzt; var hind = [];
        szene.traverseVisible(function (x) { if (x.isMesh && !x.isInstancedMesh && (x.layers.mask & 1) && !x.userData.nadel) hind.push(x); });
        for (i = 0; i < nadeln.length; i++) {
          n = nadeln[i]; if (!n.el) continue;
          n.kopf.getWorldPosition(n.v); strahlR.copy(n.v).sub(kamera.position); var weit = strahlR.length(); strahl.set(kamera.position, strahlR.normalize()); strahl.far = weit - 0.45;
          var hinten = strahl.intersectObjects(hind, false).length > 0;
          if (hinten !== n.hinten) { n.hinten = hinten; n.el.classList.toggle('hinten', hinten); }
        }
      }
    }
    var verdecktZeit = 0, strahl = new T.Raycaster(), strahlR = new T.Vector3();

    /* Zeichnen */
    var pIinv = new T.Matrix4();
    function zeichne() {
      if (schattenNeu) { backe(schattenNeu === 2 ? (mobil ? 20 : 44) : (mobil ? 6 : 12)); renderer.shadowMap.needsUpdate = true; schattenNeu = 0; }
      kamera.layers.enableAll(); renderer.setRenderTarget(null); renderer.setClearColor(hinter, 1); renderer.clear(); renderer.render(szene, kamera);
      if (aoAn) {
        kamera.layers.set(0); kamera.layers.enable(2); szene.overrideMaterial = matTiefe; var sa = renderer.shadowMap.needsUpdate; schattenFlaeche.visible = false;
        renderer.setRenderTarget(rtTiefe); renderer.clear(); renderer.render(szene, kamera); szene.overrideMaterial = null; renderer.shadowMap.needsUpdate = sa; schattenFlaeche.visible = true; kamera.layers.enableAll();
        pIinv.copy(kamera.projectionMatrix).invert();
        matAO.uniforms.pI.value.copy(pIinv); matAO.uniforms.pS.value.set(kamera.projectionMatrix.elements[0] * 0.5, kamera.projectionMatrix.elements[5] * 0.5);
        matAO.uniforms.nah.value = matAOWeich.uniforms.nah.value = kamera.near; matAO.uniforms.fern.value = matAOWeich.uniforms.fern.value = kamera.far;
        renderer.setRenderTarget(rtAO); renderer.render(szAO, qCam);
        matAOWeich.uniforms.t.value = rtAO.texture; matAOWeich.uniforms.d.value.set(1 / rtAO.width, 0); renderer.setRenderTarget(rtAO2); renderer.render(szAOWeich, qCam);
        matAOWeich.uniforms.t.value = rtAO2.texture; matAOWeich.uniforms.d.value.set(0, 1 / rtAO.height); renderer.setRenderTarget(rtAO); renderer.render(szAOWeich, qCam);
        matAOAuf.uniforms.t.value = rtAO.texture; renderer.setRenderTarget(null); renderer.render(szAOAuf, qCam);
      }
      fahnenSetzen(); if (o.nachBild) o.nachBild(api);
    }
    var letzte = performance.now(), dreh = { vx: 0, vy: 0, zieht: false }, id = 0;
    function bild(jetzt) {
      id = requestAnimationFrame(bild);
      var dt = Math.min(0.05, (jetzt - letzte) / 1000); letzte = jetzt;
      if (!sichtbar) return;
      var bewegt = false, k, w;
      for (k in werte) {
        w = werte[k]; if (Math.abs(w.z - w.v) > 0.0006 || Math.abs(w.g) > 0.0006) {
          var kraft = (w.z - w.v) * 46 - w.g * 12.5; w.g += kraft * dt; w.v += w.g * dt; w.fn(w.v); bewegt = true; w.aktiv = true;
        } else if (w.aktiv) { w.v = w.z; w.g = 0; w.fn(w.v); w.aktiv = false; schattenNeu = 2; muss = true; }
      }
      for (k = laeufe.length - 1; k >= 0; k--) { var lf = laeufe[k], lp = Math.min(1, (jetzt - lf.t0) / lf.dauer); lf.fn(lp); bewegt = true; if (lp >= 1) { laeufe.splice(k, 1); schattenNeu = 2; } }
      if (bewegt) { schattenNeu = Math.max(schattenNeu, 1); muss = true; }
      if (flug) {
        flug.t = Math.min(1, flug.t + dt / flug.dauer); var e = flug.t < 0.5 ? 4 * flug.t * flug.t * flug.t : 1 - Math.pow(-2 * flug.t + 2, 3) / 2;
        blick.az = flug.von.az + (flug.nach.az - flug.von.az) * e; blick.el = flug.von.el + (flug.nach.el - flug.von.el) * e; blick.nah = flug.von.nah + (flug.nach.nah - flug.von.nah) * e;
        blick.ziel.lerpVectors(flug.von.ziel, flug.nach.ziel, e); if (flug.t >= 1) flug = null; muss = true;
      }
      if (!dreh.zieht && (Math.abs(dreh.vx) > 0.0002 || Math.abs(dreh.vy) > 0.0002)) { blick.az += dreh.vx; blick.el = Math.max(0.2, Math.min(1.25, blick.el + dreh.vy)); dreh.vx *= 0.92; dreh.vy *= 0.88; muss = true; }
      var wiegen = 0;
      if (!angefasst && !ruhig && o.wiegen !== false) { wiegen = Math.sin((jetzt - zeit0) / 1000 * 0.42) * 0.11; muss = true; }
      if (!muss) return; muss = false;
      kameraSetzen(wiegen); zeichne();
    }

    /* Drehen mit Maus oder Finger (senkrechtes Wischen blättert am Handy die Seite) */
    canvas.style.touchAction = 'pan-y';
    var zg = { x: 0, y: 0, weg: 0, id: null, maus: true };
    canvas.addEventListener('pointerdown', function (e) { zg.x = e.clientX; zg.y = e.clientY; zg.weg = 0; zg.id = e.pointerId; zg.maus = e.pointerType === 'mouse'; dreh.zieht = true; dreh.vx = dreh.vy = 0; try { canvas.setPointerCapture(e.pointerId); } catch (x) { } platz.classList.add('zieht'); });
    canvas.addEventListener('pointermove', function (e) {
      if (!dreh.zieht || e.pointerId !== zg.id) return; var dx = e.clientX - zg.x, dy = e.clientY - zg.y; zg.x = e.clientX; zg.y = e.clientY; zg.weg += Math.abs(dx) + Math.abs(dy);
      if (zg.weg > 4 && !angefasst) { angefasst = true; flug = null; if (o.beiAnfassen) o.beiAnfassen(); }
      if (flug) flug = null;
      dreh.vx = -dx * 0.0062; blick.az += dreh.vx; if (zg.maus) { dreh.vy = dy * 0.004; blick.el = Math.max(0.2, Math.min(1.25, blick.el + dreh.vy)); } muss = true;
    });
    function los(e) {
      if (!dreh.zieht) return; dreh.zieht = false; platz.classList.remove('zieht');
      if (zg.weg < 6 && e.type === 'pointerup') {   // Tipp: liegt ein Nadelkopf in der Nähe?
        var r = canvas.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top, best = null, bd = 34;
        nadeln.forEach(function (n) { var d = Math.hypot(n.x - px, n.y - py); if (d < bd) { bd = d; best = n; } });
        if (best && o.beiNadel) o.beiNadel(best.id);
      }
    }
    canvas.addEventListener('pointerup', los); canvas.addEventListener('pointercancel', los);
    canvas.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { blick.az += e.key === 'ArrowLeft' ? 0.12 : -0.12; angefasst = true; muss = true; e.preventDefault(); } });
    if (window.ResizeObserver) new ResizeObserver(groesse).observe(platz); else window.addEventListener('resize', groesse);
    if (window.IntersectionObserver) new IntersectionObserver(function (es) { sichtbar = es[0].isIntersecting; if (sichtbar) muss = true; }, { rootMargin: '120px' }).observe(platz);

    var api = {
      szene: szene, kamera: kamera, M: M, renderer: renderer, mobil: mobil, blick: blick, werte: werte,
      bau: function () { return new Bau(); },
      fertig: function (bau, eltern) {   // macht aus dem Sammelbau wenige Netze, je Teil eine Gruppe
        var gruppen = {}, k;
        for (k in bau.eimer) {
          var e = bau.eimer[k], g = new T.BufferGeometry();
          g.setAttribute('position', new T.Float32BufferAttribute(e.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(e.n, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(e.u, 2));
          var me = new T.Mesh(g, M[e.mat]), durch = e.mat === 'glas' || e.mat === 'acryl';
          me.castShadow = !durch; me.receiveShadow = true; if (durch) { me.layers.set(1); me.renderOrder = 3; }
          if (!gruppen[e.teil]) { gruppen[e.teil] = new T.Group(); (eltern || szene).add(gruppen[e.teil]); }
          gruppen[e.teil].add(me);
        }
        muss = true; schattenNeu = Math.max(schattenNeu, 1); return gruppen;
      },
      leere: function (gruppe) { while (gruppe.children.length) { var c = gruppe.children.pop(); c.geometry.dispose(); } },
      nadel: nadel, wert: wert, setze: setze,
      fliege: function (z, dauer) {
        var nach = { az: z.az === undefined ? blick.az : z.az, el: z.el === undefined ? blick.el : z.el, nah: z.nah || 1, ziel: z.ziel ? new T.Vector3().fromArray(z.ziel) : start.ziel.clone() };
        var d = nach.az - blick.az; d = ((d + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; nach.az = blick.az + d;
        angefasst = true; dreh.vx = dreh.vy = 0;
        if (ruhig) { blick.az = nach.az; blick.el = nach.el; blick.nah = nach.nah; blick.ziel.copy(nach.ziel); muss = true; return; }
        flug = { t: 0, dauer: dauer || 1.25, von: { az: blick.az, el: blick.el, nah: blick.nah, ziel: blick.ziel.clone() }, nach: nach }; muss = true;
      },
      heim: function () { api.fliege({ az: start.az, el: start.el, nah: 1, ziel: start.ziel.toArray() }); },
      sichtNeu: function () { sichtRechnen(); muss = true; },
      laufe: function (dauer, fn) { if (ruhig) { fn(1); schattenNeu = 2; muss = true; return; } laeufe.push({ t0: performance.now(), dauer: dauer * 1000, fn: fn }); muss = true; },
      stoppeLaeufe: function () { laeufe.length = 0; },
      neu: function () { muss = true; }, schatten: function () { schattenNeu = 2; muss = true; },
      matteNeu: matteZeichnen,
      projiziere: function (p) { var v = new T.Vector3(p[0], p[1], p[2]).project(kamera); return [(v.x * 0.5 + 0.5) * B, (-v.y * 0.5 + 0.5) * H]; },
      stopp: function () { cancelAnimationFrame(id); renderer.dispose(); }
    };
    matteZeichnen(); groesse(); kameraSetzen();
    id = requestAnimationFrame(bild);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { matteZeichnen(); M.lineal.map.dispose(); M.lineal.map = texLineal(); M.lineal.map.anisotropy = maxAniso; M.lineal.needsUpdate = true; muss = true; });
    return api;
  }

  window.Modellbau = { studio: studio, bauHaus: bauHaus, bauCarport: bauCarport, bauAuto: bauAuto, bauWerkstatt: bauWerkstatt, yo: yo, C: C, S: S, CO: CO, SI: SI, holzGeo: holzGeo, platte: platte, basis: basis, KARTON: KARTON, re: re };
})();
