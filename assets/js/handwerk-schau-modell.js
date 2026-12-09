/* handwerk-schau-modell.js: Schauraum, das Haus als Schnittmodell (three.js r128). Für beide Heros (Seite 1 und Dachdecker/Zimmerer).
   Alles selbst gebaut: Texturen aus Canvas, keine fremden Dateien. Aufruf: HWSchau.modell({ aniso, handy }).
   Rückgabe: wurzel, anim (je Thema eine Funktion t 0..1), zone(punkt, objekt) (welches Bauteil liegt unter dem Zeiger), YR, hangPunkt.
   Helfer H, Neubau 09.12.2026, aus dem gewählten Entwurf ci-schau/modell.js. */
(function () {
  'use strict';
  var T = THREE, GRAD = Math.PI / 180;
  var HWSchau = window.HWSchau = window.HWSchau || {};
  var NEIG = 40 * GRAD, TAN = Math.tan(NEIG), COS = Math.cos(NEIG), SIN = Math.sin(NEIG);
  var TRAUFE_Z = 4.55, LS = TRAUFE_Z / COS;                 // Sparrenlänge Traufe bis First
  function YR(z) { return 4.62 + (4 - Math.abs(z)) * TAN; }  // Oberkante Sparren
  var SPARREN_X = [-5.31, -4.6, -3.8, -3.0, -2.2, -1.4, -0.6, 0.2, 1.0, 1.8, 2.6, 3.4, 4.2, 4.96];

  function C(h) { return new T.Color(h).convertSRGBToLinear(); }
  function zufall(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function klemm(v, a, b) { return v < a ? a : v > b ? b : v; }
  function weich(t) { t = klemm(t, 0, 1); return t * t * (3 - 2 * t); }
  function aus(t) { t = klemm(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
  function v2(p) { return new T.Vector2(p[0], p[1]); }
  function re(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
  function schieb(x, y, z) { return new T.Matrix4().makeTranslation(x, y, z); }
  function drehY(a) { return new T.Matrix4().makeRotationY(a); }
  function drehX(a) { return new T.Matrix4().makeRotationX(a); }
  function mal() { var m = new T.Matrix4(); for (var i = 0; i < arguments.length; i++) m.multiply(arguments[i]); return m; }
  function basis(X, Y, Z, O) { var m = new T.Matrix4().makeBasis(new T.Vector3().fromArray(X), new T.Vector3().fromArray(Y), new T.Vector3().fromArray(Z)); if (O) m.setPosition(O[0], O[1], O[2]); return m; }

  /* ---------- Texturen ---------- */
  function lw(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function rauschKachel(n, seed, lo, hi) {
    var c = lw(n, n), x = c.getContext('2d'), d = x.createImageData(n, n), r = zufall(seed), i, v;
    for (i = 0; i < n * n; i++) { v = lo + (hi - lo) * r(); d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255; }
    x.putImageData(d, 0, 0); return c;
  }
  function schichte(x, W, H, kachel, k, alpha, modus) { x.save(); x.globalAlpha = alpha; if (modus) x.globalCompositeOperation = modus; x.scale(k, k); x.fillStyle = x.createPattern(kachel, 'repeat'); x.fillRect(0, 0, W / k + 1, H / k + 1); x.restore(); }
  function kornBild(W, seed, fein, grob) {   // graues Rauschen in mehreren Größen, nahtlos kachelbar
    var c = lw(W, W), x = c.getContext('2d'); x.fillStyle = '#808080'; x.fillRect(0, 0, W, W);
    schichte(x, W, W, rauschKachel(W / 16, seed + 3, 40, 215), 16, grob);
    schichte(x, W, W, rauschKachel(W / 4, seed + 2, 30, 225), 4, (fein + grob) / 2);
    schichte(x, W, W, rauschKachel(W / 2, seed + 1, 20, 235), 2, fein);
    schichte(x, W, W, rauschKachel(W, seed, 0, 255), 1, fein);
    return c;
  }
  function getoent(farbe, korn, staerke) {   // Farbfläche mit leichtem Korn
    var W = korn.width, c = lw(W, W), x = c.getContext('2d'); x.fillStyle = farbe; x.fillRect(0, 0, W, W);
    x.globalAlpha = staerke; x.globalCompositeOperation = 'soft-light'; x.drawImage(korn, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; return c;
  }
  function holzBild(W, H, seed, brett) {
    var c = lw(W, H), x = c.getContext('2d'), r = zufall(seed), i, y, x0, len, k;
    var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#c6ab89'); g.addColorStop(0.5, '#ceb492'); g.addColorStop(1, '#c1a683'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    for (i = 0; i < 9; i++) { x.fillStyle = 'rgba(' + (r() < 0.5 ? '120,80,40' : '255,235,200') + ',' + (0.04 + r() * 0.05) + ')'; y = r() * H; x.fillRect(0, y, W, 6 + r() * 26); }
    for (i = 0; i < 520; i++) {
      y = r() * H; x0 = r() * W; len = W * (0.15 + r() * 0.7); var amp = 0.6 + r() * 2.2, ph = r() * 6.28, f = 2 + r() * 5;
      x.strokeStyle = 'rgba(' + (r() < 0.8 ? '104,78,50' : '250,230,196') + ',' + (0.05 + r() * 0.2) + ')'; x.lineWidth = 0.5 + r() * 1.7;
      for (k = -1; k <= 1; k++) { x.beginPath(); for (var s = 0; s <= 16; s++) { var px = x0 + k * W + len * s / 16, py = y + Math.sin(ph + s / 16 * f) * amp; if (s) x.lineTo(px, py); else x.moveTo(px, py); } x.stroke(); }
    }
    for (i = 0; i < 2; i++) {   // zwei kleine Äste
      var ax = r() * W, ay = H * (0.25 + r() * 0.5), ra = 5 + r() * 6;
      for (k = 5; k >= 1; k--) { x.strokeStyle = 'rgba(92,56,26,' + (0.1 + 0.07 * (5 - k)) + ')'; x.lineWidth = 1.2; x.beginPath(); x.ellipse(ax, ay, ra * k * 0.55, ra * k * 0.3, 0, 0, 6.3); x.stroke(); }
      x.fillStyle = 'rgba(84,50,24,.55)'; x.beginPath(); x.ellipse(ax, ay, ra * 0.5, ra * 0.3, 0, 0, 6.3); x.fill();
    }
    if (brett) { x.fillStyle = 'rgba(38,24,10,.7)'; x.fillRect(0, 0, W, 2.5); x.fillRect(0, H - 2.5, W, 2.5); x.fillStyle = 'rgba(255,240,215,.2)'; x.fillRect(0, 2.5, W, 1.5); }
    return c;
  }
  function ziegelBild(bump) {   // vier Ziegel nebeneinander, eine Reihe hoch; v = 0 ist die untere Kante
    var W = 512, H = 192, c = lw(W, H), x = c.getContext('2d'), r = zufall(911), i, b = W / 4, g;
    for (i = 0; i < 4; i++) {
      var x0 = i * b;
      if (bump) {
        g = x.createLinearGradient(x0, 0, x0 + b, 0);
        g.addColorStop(0, '#000'); g.addColorStop(0.035, '#5a5a5a'); g.addColorStop(0.2, '#444'); g.addColorStop(0.5, '#3c3c3c'); g.addColorStop(0.66, '#565656'); g.addColorStop(0.8, '#e8e8e8'); g.addColorStop(0.88, '#fff'); g.addColorStop(0.965, '#909090'); g.addColorStop(1, '#000');
        x.fillStyle = g; x.fillRect(x0, 0, b, H);
      } else {
        var h = 54 + r() * 7; x.fillStyle = 'rgb(' + Math.round(h - 1) + ',' + Math.round(h + 2) + ',' + Math.round(h + 9) + ')'; x.fillRect(x0, 0, b, H);
        g = x.createLinearGradient(x0, 0, x0 + b, 0); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(0.04, 'rgba(0,0,0,0)'); g.addColorStop(0.6, 'rgba(0,0,0,.06)'); g.addColorStop(0.8, 'rgba(255,255,255,.07)'); g.addColorStop(0.96, 'rgba(0,0,0,.1)'); g.addColorStop(1, 'rgba(0,0,0,.5)');
        x.fillStyle = g; x.fillRect(x0, 0, b, H);
      }
    }
    g = x.createLinearGradient(0, 0, 0, H);   // oben (unter der nächsten Reihe) dunkler, unten die Kante
    if (bump) { g.addColorStop(0, 'rgba(0,0,0,.35)'); g.addColorStop(0.2, 'rgba(0,0,0,0)'); g.addColorStop(0.93, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.6)'); }
    else { g.addColorStop(0, 'rgba(0,0,0,.4)'); g.addColorStop(0.16, 'rgba(0,0,0,0)'); g.addColorStop(0.9, 'rgba(255,255,255,0)'); g.addColorStop(0.97, 'rgba(255,255,255,.1)'); g.addColorStop(1, 'rgba(0,0,0,.25)'); }
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    if (!bump) { x.globalAlpha = 0.25; x.globalCompositeOperation = 'soft-light'; x.drawImage(kornBild(512, 77, 0.5, 0.3), 0, 0, W, H); }
    return c;
  }
  function steinBild(o) {   // Läuferverband: Pflaster, Klinker, Mauerwerk, Fliesen
    var c = lw(o.W, o.H), x = c.getContext('2d'), r = zufall(o.seed || 5), bw = o.W / o.nx, bh = o.H / o.ny, i, j;
    x.fillStyle = o.bump ? '#262626' : o.fugeFarbe; x.fillRect(0, 0, o.W, o.H);
    for (j = 0; j < o.ny; j++) for (i = -1; i < o.nx; i++) {
      var x0 = (i + (j % 2 ? 0.5 : 0)) * bw + o.fuge / 2, y0 = j * bh + o.fuge / 2, w = bw - o.fuge, h = bh - o.fuge, k = r();
      if (o.bump) { var v = 170 + Math.round(k * 70); x.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; }
      else x.fillStyle = o.farben[Math.floor(k * o.farben.length) % o.farben.length];
      x.fillRect(x0, y0, w, h);
      if (!o.bump) { x.fillStyle = 'rgba(255,255,255,.06)'; x.fillRect(x0, y0, w, 1.5); x.fillStyle = 'rgba(0,0,0,.12)'; x.fillRect(x0, y0 + h - 1.5, w, 1.5); }
    }
    if (!o.bump) { x.globalAlpha = o.korn || 0.4; x.globalCompositeOperation = 'soft-light'; x.drawImage(kornBild(512, 31, 0.5, 0.4), 0, 0, o.W, o.H); }
    else { x.globalAlpha = 0.22; x.drawImage(kornBild(512, 32, 0.6, 0.2), 0, 0, o.W, o.H); }
    return c;
  }
  function solarBild() {
    var W = 256, H = 384, c = lw(W, H), x = c.getContext('2d'), i, j, nx = 6, ny = 10, bw = W / nx, bh = H / ny;
    x.fillStyle = '#0b0e13'; x.fillRect(0, 0, W, H);
    for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
      var g = x.createLinearGradient(i * bw, j * bh, (i + 1) * bw, (j + 1) * bh); g.addColorStop(0, '#19212e'); g.addColorStop(1, '#111822');
      x.fillStyle = g; x.fillRect(i * bw + 1.5, j * bh + 1.5, bw - 3, bh - 3);
      x.fillStyle = 'rgba(170,180,195,.3)'; x.fillRect(i * bw + bw * 0.33, j * bh + 1.5, 0.8, bh - 3); x.fillRect(i * bw + bw * 0.66, j * bh + 1.5, 0.8, bh - 3);
    }
    return c;
  }
  function gitterBild() {
    var W = 256, c = lw(W, W), x = c.getContext('2d'), i; x.fillStyle = '#8b9296'; x.fillRect(0, 0, W, W);
    x.strokeStyle = 'rgba(40,46,52,.55)'; x.lineWidth = 1.4; for (i = 0; i <= 16; i++) { x.beginPath(); x.moveTo(i * 16, 0); x.lineTo(i * 16, W); x.moveTo(0, i * 16); x.lineTo(W, i * 16); x.stroke(); }
    x.globalAlpha = 0.5; x.globalCompositeOperation = 'soft-light'; x.drawImage(kornBild(256, 41, 0.6, 0.3), 0, 0); return c;
  }
  function fleckBild(W, H, seed, n, nachLinks) {   // Wasserläufer am Putz unter der losen Rinne
    var c = lw(W, H), x = c.getContext('2d'), r = zufall(seed), i, g;
    g = x.createLinearGradient(0, 0, 0, H * 0.7); g.addColorStop(0, 'rgba(60,62,54,.34)'); g.addColorStop(1, 'rgba(60,62,54,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    for (i = 0; i < n; i++) { var px = r() * W, len = H * (0.35 + r() * 0.65), w = 4 + r() * 16, al = (0.22 + r() * 0.3) * (nachLinks ? 1 - 0.75 * px / W : 1); g = x.createLinearGradient(0, 0, 0, len); g.addColorStop(0, 'rgba(52,56,46,' + al + ')'); g.addColorStop(1, 'rgba(52,56,46,0)'); x.fillStyle = g; x.fillRect(px - w / 2, 0, w, len); }
    if (nachLinks) { g = x.createLinearGradient(W * 0.45, 0, W, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)'); x.globalCompositeOperation = 'destination-out'; x.fillStyle = g; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over'; }
    return c;
  }
  function schildBild(text) {
    var W = 2048, H = 128, c = lw(W, H), x = c.getContext('2d'); x.clearRect(0, 0, W, H);
    x.fillStyle = 'rgba(242,238,230,.92)'; x.font = '500 54px "Archivo", sans-serif'; x.textBaseline = 'middle';
    var cx = 8; for (var i = 0; i < text.length; i++) { x.fillText(text[i], cx, H / 2 + 4); cx += x.measureText(text[i]).width + 10; }
    return c;
  }

  /* ---------- Geometrie-Helfer ---------- */
  var rnd = zufall(7341);
  function uvM(g, faser, vers) {   // UV in Metern, je Fläche nach der Normalen; faser (0 x, 1 y, 2 z) = Richtung der Maserung (Textur-U)
    var p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv, i, ou = vers ? rnd() * 7 : 0, ov = vers ? rnd() * 3 : 0;
    for (i = 0; i < p.count; i++) {
      var ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i)), P = [p.getX(i), p.getY(i), p.getZ(i)];
      var a = ax >= ay && ax >= az ? 0 : (ay >= az ? 1 : 2), b = a === 0 ? 2 : 0, c = a === 1 ? 2 : 1;
      if (faser != null && faser === c) { var t = b; b = c; c = t; }
      uv.setXY(i, P[b] + ou, P[c] + ov);
    }
    return g;
  }
  function anwenden(g, m) {
    g.applyMatrix4(m);
    if (m.determinant() < 0) {   // gespiegelt: Dreiecke umdrehen
      if (g.index) { var ix = g.index.array, i; for (i = 0; i < ix.length; i += 3) { var t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; } }
      else ['position', 'normal', 'uv'].forEach(function (nm) { var a = g.attributes[nm], s = a.itemSize, arr = a.array, k, j, tmp; for (k = 0; k + 2 < a.count; k += 3) for (j = 0; j < s; j++) { tmp = arr[(k + 1) * s + j]; arr[(k + 1) * s + j] = arr[(k + 2) * s + j]; arr[(k + 2) * s + j] = tmp; } });
    }
    return g;
  }
  function Q(x0, x1, y0, y1, z0, z1, faser, vers) { var g = new T.BoxGeometry(Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0)); uvM(g, faser, vers); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return g; }
  function stab(a, b, h, d, auf) {   // Balken von a nach b, Maserung längs
    var A = new T.Vector3().fromArray(a), B = new T.Vector3().fromArray(b), X = B.clone().sub(A), len = X.length(); X.normalize();
    var U = new T.Vector3().fromArray(auf || [0, 1, 0]), Z = new T.Vector3().crossVectors(X, U).normalize(), Y = new T.Vector3().crossVectors(Z, X);
    var g = new T.BoxGeometry(len, h, d); uvM(g, 0, true);
    g.applyMatrix4(new T.Matrix4().makeBasis(X, Y, Z).setPosition(A.add(B).multiplyScalar(0.5))); return g;
  }
  function rohr(pts, r, seg, rad) { var k = new T.CatmullRomCurve3(pts.map(function (p) { return new T.Vector3().fromArray(p); }), false, 'catmullrom', 0.08); return new T.TubeGeometry(k, seg || 40, r, rad || 10, false); }
  function zyl(r0, r1, h, x, y, z, seg) { var g = new T.CylinderGeometry(r0, r1, h, seg || 20); g.translate(x, y + h / 2, z); return g; }
  function extr(pts, loecher, tiefe) { var s = new T.Shape(pts.map(v2)); (loecher || []).forEach(function (l) { s.holes.push(new T.Path(l.map(v2))); }); return new T.ExtrudeGeometry(s, { depth: tiefe, bevelEnabled: false, curveSegments: 6 }); }
  function wandXY(pts, loecher, z0, z1) { var g = extr(pts, loecher, Math.abs(z1 - z0)); uvM(g); g.translate(0, 0, Math.min(z0, z1)); return g; }          // Form in (x, y), dick in z
  var M_GIEBEL = basis([0, 0, -1], [0, 1, 0], [1, 0, 0]);                                                                                                // Form in (z, y), dick in x
  function nz(l) { return l.map(function (p) { return [-p[0], p[1]]; }); }
  function wandZY(pts, loecher, x0, x1) { var g = extr(nz(pts), (loecher || []).map(nz), Math.abs(x1 - x0)); anwenden(g, M_GIEBEL); uvM(g); g.translate(Math.min(x0, x1), 0, 0); return g; }
  var M_LIEGEND = basis([1, 0, 0], [0, 0, -1], [0, 1, 0]);                                                                                               // Form in (x, −z), dick in y
  var M_PRISMA = basis([0, 1, 0], [0, 0, 1], [1, 0, 0]);                                                                                                 // Querschnitt in (s, n), lang in u
  function prisma(pts, u0, u1) { var g = extr(pts, null, u1 - u0); anwenden(g, M_PRISMA); g.translate(u0, 0, 0); return g; }
  function verschmelze(gs) {
    var n = 0, teile = gs.map(function (g) { var q = g.index ? g.toNonIndexed() : g; n += q.attributes.position.count; return q; });
    var pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), o = 0;
    teile.forEach(function (q) { var c = q.attributes.position.count; pos.set(q.attributes.position.array.subarray(0, c * 3), o * 3); nor.set(q.attributes.normal.array.subarray(0, c * 3), o * 3); uv.set(q.attributes.uv.array.subarray(0, c * 2), o * 2); o += c; });
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(nor, 3)); g.setAttribute('uv', new T.BufferAttribute(uv, 2)); return g;
  }

  HWSchau.modell = function (opt) {
    opt = opt || {};
    var aniso = opt.aniso || 4, handy = !!opt.handy, TX = handy ? 256 : 512;
    var M = {}, alleMat = [], hautMat = [];
    function tex(c, groesseU, groesseV, farbe) { var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(1 / groesseU, 1 / (groesseV || groesseU)); t.anisotropy = aniso; if (farbe) t.encoding = T.sRGBEncoding; return t; }
    function mat(name, o) { var m = new T.MeshStandardMaterial(o); m.name = name; M[name] = m; alleMat.push(m); return m; }
    function alsHaut(name, von, mehr) { var m = M[von].clone(); m.name = name; if (mehr) m.setValues(mehr); M[name] = m; alleMat.push(m); hautMat.push(m); return m; }

    var korn = kornBild(TX, 11, 0.55, 0.35), kornT = tex(korn, 1.1), kornFein = tex(kornBild(TX, 23, 0.7, 0.12), 0.6);
    var putzKorn = kornBild(TX, 31, 0.14, 0.34), putzB = tex(putzKorn, 0.9), putzT = tex(getoent('#dfdacf', putzKorn, 0.2), 0.9, 0.9, true);
    var holzC = holzBild(1024, 256, 3, false), holzT = tex(holzC, 1.7, 0.42, true), holzB = tex(holzC, 1.7, 0.42);
    var brettC = holzBild(1024, 128, 8, true), brettT = tex(brettC, 1.9, 0.145, true), brettB = tex(brettC, 1.9, 0.145);
    var ziegelT = tex(ziegelBild(false), 1, 1, true), ziegelB = tex(ziegelBild(true), 1, 1);
    var pfl = { W: 512, H: 512, nx: 8, ny: 16, fuge: 3, seed: 5, fugeFarbe: '#4d4b47', farben: ['#8f8d88', '#86847f', '#99968f', '#7e7c78', '#8a8780'] };
    var pflT = tex(steinBild(pfl), 1.6, 1.6, true), pflB = tex(steinBild(Object.assign({ bump: 1 }, pfl)), 1.6, 1.6);
    var kli = { W: 512, H: 256, nx: 4, ny: 8, fuge: 5, seed: 9, fugeFarbe: '#8f8a82', farben: ['#5d4a44', '#66504a', '#54433f', '#6c564e', '#4f403d'] };
    var kliT = tex(steinBild(kli), 1.0, 0.648, true), kliB = tex(steinBild(Object.assign({ bump: 1 }, kli)), 1.0, 0.648);
    var mau = { W: 512, H: 256, nx: 2, ny: 2, fuge: 4, seed: 4, fugeFarbe: '#9c958a', farben: ['#b4886c', '#ad8266', '#b98d72'], korn: 0.6 };
    var mauT = tex(steinBild(mau), 1.0, 0.5, true), mauB = tex(steinBild(Object.assign({ bump: 1 }, mau)), 1.0, 0.5);
    var fli = { W: 512, H: 512, nx: 2, ny: 2, fuge: 3, seed: 2, fugeFarbe: '#77746e', farben: ['#b9b5ad', '#b4b0a8', '#bdb9b1'], korn: 0.25 };
    var fliT = tex(steinBild(fli), 1.2, 1.2, true), fliB = tex(steinBild(Object.assign({ bump: 1 }, fli)), 1.2, 1.2);
    var rasenT = tex(getoent('#4b5142', kornBild(TX, 51, 0.9, 0.5), 0.75), 1.4, 1.4, true), rasenB = tex(kornBild(TX, 52, 0.9, 0.2), 1.4);

    mat('putz', { color: 0xffffff, map: putzT, bumpMap: putzB, bumpScale: 0.0032, roughness: 0.96 });
    mat('innen', { color: C('#dcd8cf'), bumpMap: kornFein, bumpScale: 0.002, roughness: 0.93 });
    mat('sockel', { color: C('#8a8782'), bumpMap: kornT, bumpScale: 0.008, roughness: 0.9, map: tex(getoent('#b9b6ae', korn, 0.9), 1.1, 1.1, true) });
    mat('beton', { color: C('#8f8d88'), bumpMap: kornT, bumpScale: 0.004, roughness: 0.92 });
    mat('estrich', { color: C('#a7a49d'), bumpMap: kornFein, bumpScale: 0.002, roughness: 0.9 });
    mat('mauer', { color: 0xffffff, map: mauT, bumpMap: mauB, bumpScale: 0.006, roughness: 0.95 });
    mat('daemm', { color: C('#a39a7a'), bumpMap: kornT, bumpScale: 0.012, roughness: 1 });
    mat('gewebe', { color: 0xffffff, map: tex(gitterBild(), 0.32, 0.32, true), roughness: 0.9 });
    mat('holz', { color: 0xffffff, map: holzT, bumpMap: holzB, bumpScale: 0.0035, roughness: 0.78 });
    mat('eiche', { color: C('#cbb698'), map: holzT, bumpMap: holzB, bumpScale: 0.002, roughness: 0.62 });
    mat('tuer', { color: C('#a78c70'), map: holzT, bumpMap: holzB, bumpScale: 0.002, roughness: 0.6 });
    mat('terrasse', { color: C('#8d7b6c'), map: brettT, bumpMap: brettB, bumpScale: 0.004, roughness: 0.8 });
    mat('schalung', { color: C('#f1e6d6'), map: brettT, bumpMap: brettB, bumpScale: 0.003, roughness: 0.82 });
    mat('ziegel', { color: 0xffffff, map: ziegelT, bumpMap: ziegelB, bumpScale: 0.035, roughness: 0.74, metalness: 0.02 });
    mat('ziegelGlatt', { color: C('#55585d'), roughness: 0.74, bumpMap: kornFein, bumpScale: 0.002 });
    mat('klinker', { color: 0xffffff, map: kliT, bumpMap: kliB, bumpScale: 0.01, roughness: 0.9 });
    mat('pflaster', { color: 0xffffff, map: pflT, bumpMap: pflB, bumpScale: 0.012, roughness: 0.93 });
    mat('fliese', { color: 0xffffff, map: fliT, bumpMap: fliB, bumpScale: 0.003, roughness: 0.45 });
    mat('rasen', { color: 0xffffff, map: rasenT, bumpMap: rasenB, bumpScale: 0.02, roughness: 1 });
    mat('hecke', { color: C('#7a8070'), map: rasenT, bumpMap: rasenB, bumpScale: 0.06, roughness: 1 });
    mat('kies', { color: C('#a9a69f'), bumpMap: rasenB, bumpScale: 0.03, roughness: 1 });
    mat('erde', { color: C('#2a2927'), bumpMap: kornT, bumpScale: 0.004, roughness: 0.85 });
    mat('zink', { color: C('#aeb4b8'), metalness: 0.6, roughness: 0.46, side: T.DoubleSide, envMapIntensity: 1.8 });
    mat('stahl', { color: C('#cfd1d3'), metalness: 0.8, roughness: 0.3, envMapIntensity: 2 });
    mat('kupfer', { color: C('#cf8052'), metalness: 0.75, roughness: 0.32, envMapIntensity: 2 });
    mat('blech', { color: C('#6f747a'), metalness: 0.45, roughness: 0.5, envMapIntensity: 1.5 });
    mat('alu', { color: C('#9a9ea3'), metalness: 0.6, roughness: 0.5, envMapIntensity: 1.6 });
    mat('rahmen', { color: C('#33363a'), metalness: 0.15, roughness: 0.55 });
    mat('glas', { color: C('#8fa2ab'), metalness: 0, roughness: 0.04, transparent: true, opacity: 0.26, envMapIntensity: 2.4, depthWrite: false }).userData.keinSchatten = true;
    mat('glasKlar', { color: C('#cfdadc'), metalness: 0, roughness: 0.03, transparent: true, opacity: 0.2, envMapIntensity: 1.4, depthWrite: false, side: T.DoubleSide }).userData.keinSchatten = true;
    mat('spiegel', { color: C('#aab6bd'), metalness: 0.55, roughness: 0.06, envMapIntensity: 3 });
    mat('front', { color: C('#d5d2ca'), roughness: 0.5 });
    mat('stoff', { color: C('#8b8780'), bumpMap: kornFein, bumpScale: 0.004, roughness: 1 });
    mat('stoffHell', { color: C('#d6d1c6'), bumpMap: kornFein, bumpScale: 0.003, roughness: 1 });
    mat('schirm', { color: C('#e9dfcc'), roughness: 0.9, emissive: C('#ffdcae'), emissiveIntensity: 0.3 });
    mat('keramik', { color: C('#f2f0ea'), roughness: 0.18, metalness: 0 });
    mat('wandfliese', { color: 0xffffff, roughness: 0.22 });
    mat('bahnDunkel', { color: C('#2e3033'), roughness: 0.7, bumpMap: kornFein, bumpScale: 0.002 });
    mat('solar', { color: 0xffffff, map: (function () { var t = new T.CanvasTexture(solarBild()); t.encoding = T.sRGBEncoding; t.anisotropy = aniso; return t; })(), roughness: 0.12, metalness: 0.3 });
    mat('sockelplatte', { color: C('#1c1d1f'), roughness: 0.58, metalness: 0, bumpMap: kornFein, bumpScale: 0.0015 });
    mat('boden', { color: C('#17181a'), roughness: 0.82, bumpMap: kornT, bumpScale: 0.004 });
    // Dachhaut: eigene Materialien, weil sie sich beim Thema Dachstuhl auflöst
    alsHaut('hZiegel', 'ziegel'); alsHaut('hGlatt', 'ziegelGlatt'); alsHaut('hSchalung', 'schalung'); alsHaut('hLatte', 'holz'); alsHaut('hBahn', 'bahnDunkel', { color: C('#3b4046') });
    alsHaut('hDaemm', 'daemm'); alsHaut('hDecke', 'innen'); alsHaut('hZink', 'zink'); alsHaut('hRahmen', 'rahmen'); alsHaut('hGlas', 'glas'); alsHaut('hSolar', 'solar'); alsHaut('hAlu', 'alu');

    function Sammler() { this.e = {}; }
    Sammler.prototype.rein = function (m, g, mx) { if (mx) anwenden(g, mx); (this.e[m] || (this.e[m] = [])).push(g); return this; };
    Sammler.prototype.fertig = function (eltern, o) {
      var self = this, out = []; o = o || {};
      Object.keys(this.e).forEach(function (k) { var me = new T.Mesh(verschmelze(self.e[k]), M[k]); me.castShadow = o.schatten !== false && !M[k].userData.keinSchatten; me.receiveShadow = true; if (M[k].transparent) me.renderOrder = 2; eltern.add(me); out.push(me); });
      this.e = {}; return out;
    };
    function netz(m, g, eltern, schatten) { var me = new T.Mesh(g, M[m]); me.castShadow = schatten !== false && !M[m].userData.keinSchatten; me.receiveShadow = true; if (M[m].transparent) me.renderOrder = 2; if (eltern) eltern.add(me); return me; }

    var wurzel = new T.Group(), haus = new T.Group(); wurzel.add(haus);
    var S = new Sammler();          // alles Feste am Haus
    var anim = {}, teile = {};

    /* ---------- Sockelplatte, Grundstück ---------- */
    (function () {
      var G = new Sammler();
      var sh = new T.Shape(), bx = 8.3, bz = 8.1, rr = 0.12; sh.moveTo(-bx + rr, -bz); sh.lineTo(bx - rr, -bz); sh.quadraticCurveTo(bx, -bz, bx, -bz + rr); sh.lineTo(bx, bz - rr); sh.quadraticCurveTo(bx, bz, bx - rr, bz); sh.lineTo(-bx + rr, bz); sh.quadraticCurveTo(-bx, bz, -bx, bz - rr); sh.lineTo(-bx, -bz + rr); sh.quadraticCurveTo(-bx, -bz, -bx + rr, -bz);
      var pg = new T.ExtrudeGeometry(sh, { depth: 0.62, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 3, curveSegments: 6 });
      anwenden(pg, M_LIEGEND); uvM(pg); pg.translate(-2.6, -0.92, 1.2); G.rein('sockelplatte', pg);
      G.rein('erde', Q(-10.2, 5, -0.25, -0.004, -6.2, 8.6)).rein('rasen', Q(-10.2, 5, -0.004, 0.02, -6.2, 8.6));
      var pflaster = [[-9.5, -2.6], [-5.3, -2.6], [-5.3, 4.02], [-1.55, 4.02], [-1.55, 8.6], [-9.5, 8.6]];
      var pf = extr(pflaster.map(function (p) { return [p[0], -p[1]]; }), null, 0.039); anwenden(pf, M_LIEGEND); uvM(pf); pf.translate(0, -0.004, 0); G.rein('pflaster', pf);
      G.rein('kies', Q(-5, 5, -0.004, 0.028, -4.45, -4.0)).rein('kies', Q(-1.55, 1.42, -0.004, 0.028, 4.0, 4.4));
      G.rein('beton', Q(-9.56, -9.5, -0.004, 0.06, -2.6, 8.6)).rein('beton', Q(-1.55, -1.49, -0.004, 0.06, 4.4, 8.6));   // Randsteine
      G.rein('hecke', Q(-10.0, 4.4, 0.02, 1.25, -6.05, -5.5)).rein('hecke', Q(-10.05, -9.62, 0.02, 1.25, -5.5, -3.0));
      G.fertig(wurzel);
      var st = new T.CanvasTexture(schildBild('Einfamilienhaus · Schnittmodell · M 1:50')); st.anisotropy = aniso; teile.schildTex = st;
      var sch = new T.Mesh(new T.PlaneGeometry(5.6, 0.35), new T.MeshBasicMaterial({ map: st, transparent: true, opacity: 0.42, depthWrite: false, fog: false }));
      sch.rotation.x = -Math.PI / 2; sch.position.set(2.4, -0.243, 8.93); wurzel.add(sch); teile.schild = sch;
    })();

    /* ---------- Fenster und Türen ---------- */
    var oeffner = [], auszug = [];
    function rahmenQuader(B, w, h, pr, z0, z1, m) { B.rein(m, Q(-w / 2, w / 2, 0, pr, z0, z1)).rein(m, Q(-w / 2, w / 2, h - pr, h, z0, z1)).rein(m, Q(-w / 2, -w / 2 + pr, pr, h - pr, z0, z1)).rein(m, Q(w / 2 - pr, w / 2, pr, h - pr, z0, z1)); }
    function laibung(m, w, h, bank) {   // Putz in der Öffnung, damit man dort keine Wandschichten sieht
      [['putz', -0.2, 0], ['innen', -0.437, -0.2]].forEach(function (L) { S.rein(L[0], Q(-w / 2, -w / 2 + 0.01, 0, h, L[1], L[2]), m).rein(L[0], Q(w / 2 - 0.01, w / 2, 0, h, L[1], L[2]), m).rein(L[0], Q(-w / 2, w / 2, h - 0.01, h, L[1], L[2]), m); });
      if (bank) S.rein('eiche', Q(-w / 2, w / 2, 0, 0.022, -0.47, -0.2, 0), m);
    }
    function fluegel(fw, fh, mR, mG) {   // Ursprung: Mitte unten
      var g = new T.Group(), B = new Sammler(); rahmenQuader(B, fw, fh, 0.062, -0.035, 0.035, mR); B.rein(mG, Q(-fw / 2 + 0.05, fw / 2 - 0.05, 0.05, fh - 0.05, -0.008, 0.008)); B.fertig(g); return g;
    }
    function fenster(m, w, h, o) {   // m: Ursprung unten Mitte der Öffnung, außen bündig, z nach außen
      o = o || {}; var g = new T.Group(); g.userData.zone = 'fenster'; g.applyMatrix4(m); haus.add(g); laibung(m, w, h, true); auszug.push({ g: g, p: g.position.clone(), n: new T.Vector3(0, 0, 1).applyQuaternion(g.quaternion), reihe: o.reihe || 0 });
      var B = new Sammler(); rahmenQuader(B, w, h, 0.06, -0.205, -0.125, 'rahmen');
      B.rein('zink', Q(-w / 2, w / 2, 0, 0.02, -0.125, 0.0)).rein('zink', Q(-w / 2 - 0.035, w / 2 + 0.035, -0.014, 0.02, 0, 0.045));
      var n = o.fluegel || 1, fw = (w - 0.11) / n, fh = h - 0.11, i;
      if (n === 2) B.rein('rahmen', Q(-0.012, 0.012, 0.055, h - 0.055, -0.19, -0.12));
      B.fertig(g);
      for (i = 0; i < n; i++) {
        var links = n === 1 ? !o.rechts : i === 0, piv = new T.Group(), f = fluegel(fw, fh, 'rahmen', 'glas'), cx = -w / 2 + 0.055 + fw * (i + 0.5);
        if (o.kipp) { piv.position.set(cx, 0.055, -0.165); } else { piv.position.set(links ? cx - fw / 2 : cx + fw / 2, 0.055, -0.165); f.position.x = links ? fw / 2 : -fw / 2; }
        piv.add(f); g.add(piv);
        oeffner.push({ g: piv, achse: o.kipp ? 'x' : 'y', winkel: o.kipp ? -0.2 : (links ? 1 : -1) * (o.winkel || 1.15), reihe: o.reihe || 0 });
      }
      return g;
    }

    /* ---------- Wände ---------- */
    var Lf = { w1: re(-4.45, 1.55, -3.55, 2.65), tuer: re(-3.15, 0.35, -2.05, 2.62), w2: re(-1.4, 1.25, 0.2, 2.65), tt: re(1.75, 0.35, 4.35, 2.67) }, FELD = re(0.5, 0.55, 1.5, 2.85);
    var Lb = { b1: re(-3.4, 1.25, -2.2, 2.65), b2: re(0.4, 1.25, 1.6, 2.65), b3: re(3.9, 1.7, 4.6, 2.5) };
    var wandF = re(-4.99, 0.35, 5, 4.35), lf = [Lf.w1, Lf.tuer, Lf.w2, Lf.tt], lb = [Lb.b1, Lb.b2, Lb.b3];
    S.rein('innen', wandXY(wandF, lf, 3.565, 3.58)).rein('mauer', wandXY(wandF, lf, 3.58, 3.84)).rein('daemm', wandXY(wandF, lf.concat([FELD]), 3.84, 3.976)).rein('putz', wandXY(wandF, lf.concat([FELD]), 3.976, 4.0));
    S.rein('innen', wandXY(wandF, lb, -3.58, -3.565)).rein('mauer', wandXY(wandF, lb, -3.84, -3.58)).rein('daemm', wandXY(wandF, lb, -3.976, -3.84)).rein('putz', wandXY(wandF, lb, -4.0, -3.976));
    S.rein('sockel', Q(-5, 5, 0, 0.35, 3.58, 3.985)).rein('sockel', Q(-5, 5, 0, 0.35, -3.985, -3.58)).rein('sockel', Q(-4.985, -4.58, 0, 0.35, -3.58, 3.58));
    var giebel = [[-4, 0.35], [4, 0.35], [4, 4.61], [0, 4.61 + 4 * TAN], [-4, 4.61]], giebelI = [[-3.58, 0.35], [3.58, 0.35], [3.58, 4.35], [0, 4.33 + 4 * TAN], [-3.58, 4.35]];
    var lg = [re(-2.3, 1.25, -1.1, 2.65), re(-0.7, 4.55, 0.7, 5.95)];
    S.rein('putz', wandZY(giebel, lg, -5.0, -4.976)).rein('daemm', wandZY(giebel, lg, -4.976, -4.84)).rein('mauer', wandZY(giebelI, lg, -4.84, -4.6)).rein('innen', wandZY(giebelI, lg, -4.6, -4.585));
    // Decken und Böden
    S.rein('beton', Q(-4.6, 5, 0.1, 0.35, -3.58, 3.58)).rein('estrich', Q(-4.585, 5, 0.35, 0.41, -3.565, 3.565)).rein('fliese', Q(-4.585, -1.82, 0.41, 0.422, -3.565, 3.565)).rein('fliese', Q(3.3, 5, 0.41, 0.422, -3.565, -2.4));
    S.rein('beton', Q(-4.6, 5, 3.0, 3.22, -3.58, 3.58)).rein('estrich', Q(-4.585, 5, 3.22, 3.28, -3.565, 3.565)).rein('fliese', Q(1.28, 5, 3.28, 3.292, -3.565, 3.565)).rein('eiche', Q(-4.585, 1.16, 3.28, 3.295, -3.565, 3.565, 0));
    // Innenwände
    S.rein('innen', wandZY(re(-3.565, 0.41, 3.565, 3.0), [re(0.5, 0.41, 1.5, 2.5)], -1.82, -1.7));
    S.rein('innen', Q(3.2, 3.3, 0.41, 3.0, -3.565, -2.3)).rein('innen', wandXY(re(3.3, 0.41, 5, 3.0), null, -2.4, -2.3));
    function yDecke(z) { return YR(z) - 0.226 / COS - 0.01; }
    S.rein('innen', wandZY([[-3.565, 3.28], [3.565, 3.28], [3.565, yDecke(3.565)], [1.48, 6.42], [-1.48, 6.42], [-3.565, yDecke(3.565)]], [re(2.0, 3.28, 2.9, 5.2)], 1.16, 1.28));

    function vorn(x, y) { return schieb(x, y, 4.0); }
    function hinten(x, y) { return mal(schieb(x, y, -4.0), drehY(Math.PI)); }
    function links(z, y) { return mal(schieb(-5, y, z), drehY(-Math.PI / 2)); }
    fenster(vorn(-4.0, 1.55), 0.9, 1.1, { kipp: true, reihe: 2 });
    fenster(vorn(-0.6, 1.25), 1.6, 1.4, { fluegel: 2, reihe: 0 });
    fenster(hinten(-2.8, 1.25), 1.2, 1.4, { reihe: 3 }); fenster(hinten(1.0, 1.25), 1.2, 1.4, { reihe: 3, rechts: true }); fenster(hinten(4.25, 1.7), 0.7, 0.8, { kipp: true, reihe: 3 });
    fenster(links(-1.7, 1.25), 1.2, 1.4, { reihe: 3 }); fenster(links(0, 4.55), 1.4, 1.4, { fluegel: 2, reihe: 3 });
    // Haustür mit Vordach, Stufen, Lampe, Zählerkasten
    (function () {
      var g = new T.Group(); g.userData.zone = 'fenster'; g.position.set(-2.6, 0.35, 4.0); haus.add(g); var B = new Sammler(), w = 1.1, h = 2.27; laibung(vorn(-2.6, 0.35), w, h, false);
      var ein = new T.Group(), E = new Sammler(); g.add(ein); rahmenQuader(E, w, h, 0.07, -0.21, -0.12, 'rahmen'); E.fertig(ein); auszug.push({ g: ein, p: new T.Vector3(), n: new T.Vector3(0, 0, 1), reihe: 1 });
      B.rein('sockel', Q(-w / 2, w / 2, -0.01, 0.03, -0.21, 0.02));
      B.rein('sockel', Q(-0.8, 0.8, -0.35, -0.175, 0.0, 0.75)).rein('sockel', Q(-0.8, 0.8, -0.175, -0.005, 0.0, 0.38));
      B.rein('rahmen', Q(-0.72, 0.72, 2.46, 2.49, 0.0, 0.78)).rein('rahmen', Q(-0.66, -0.64, 2.34, 2.46, 0.0, 0.42)).rein('rahmen', Q(0.64, 0.66, 2.34, 2.46, 0.0, 0.42));
      B.rein('rahmen', zyl(0.045, 0.045, 0.26, 0.85, 1.55, 0.06, 16)).rein('rahmen', Q(0.82, 0.88, 1.64, 1.7, 0, 0.06));
      B.rein('alu', Q(1.0, 1.4, 0.15, 0.62, 0.0, 0.1));
      B.fertig(g);
      var piv = new T.Group(); piv.position.set(-w / 2 + 0.07, 0.03, -0.165); ein.add(piv); var D = new Sammler(), bw = w - 0.14, bh = h - 0.1;
      D.rein('tuer', Q(0, bw, 0, bh, -0.03, 0.03, 1, true)).rein('glas', Q(bw - 0.3, bw - 0.16, 0.35, bh - 0.35, -0.034, 0.034)).rein('stahl', zyl(0.014, 0.014, 1.3, bw - 0.09, 0.45, 0.085, 10)).rein('stahl', Q(bw - 0.1, bw - 0.08, 0.6, 0.62, 0.03, 0.085)).rein('stahl', Q(bw - 0.1, bw - 0.08, 1.6, 1.62, 0.03, 0.085));
      D.fertig(piv); oeffner.push({ g: piv, achse: 'y', winkel: 1.2, reihe: 1 });
    })();
    // Terrassentür: links schiebt, rechts fest
    (function () {
      var g = new T.Group(); g.userData.zone = 'fenster'; g.position.set(3.05, 0.35, 4.0); haus.add(g); var B = new Sammler(), w = 2.6, h = 2.32; laibung(vorn(3.05, 0.35), w, h, false);
      rahmenQuader(B, w, h, 0.07, -0.26, -0.11, 'rahmen'); B.fertig(g); auszug.push({ g: g, p: g.position.clone(), n: new T.Vector3(0, 0, 1), reihe: 1 });
      var fest = fluegel(1.27, 2.2, 'rahmen', 'glas'); fest.position.set(0.615, 0.06, -0.15); g.add(fest);
      var lose = fluegel(1.27, 2.2, 'rahmen', 'glas'); lose.position.set(-0.615, 0.06, -0.225); g.add(lose);
      var gr = netz('stahl', Q(0.5, 0.53, 0.9, 1.25, 0.035, 0.07), lose); gr.castShadow = false;
      oeffner.push({ g: lose, schiebe: 1.12, x0: -0.615, reihe: 1 });
    })();
    anim.fenster = function (t) {
      auszug.forEach(function (a) { var d = 0.85 * weich(t * 2.6 - a.reihe * 0.2); a.g.position.set(a.p.x + a.n.x * d, a.p.y + a.n.y * d, a.p.z + a.n.z * d); });
      oeffner.forEach(function (o) { var p = weich(t * 2.6 - 0.8 - o.reihe * 0.2); if (o.schiebe) o.g.position.x = o.x0 + o.schiebe * p; else o.g.rotation[o.achse] = o.winkel * (o.achse === 'y' ? 0.6 : 1) * p; });
      if (teile.dachfenster) teile.dachfenster.rotation.x = -0.5 * weich(t * 2.6 - 1.0);
    };

    /* ---------- Fassade: Feld mit Schichten ---------- */
    (function () {
      var fx0 = FELD[0][0], fx1 = FELD[1][0], fy0 = FELD[0][1], fy1 = FELD[2][1];
      var a = netz('daemm', Q(fx0, fx1, fy0, fy1, 3.84, 3.972), haus), b = netz('gewebe', Q(fx0, fx1, fy0, fy1, 3.972, 3.978), haus, false), c = netz('putz', Q(fx0, fx1, fy0, fy1, 3.978, 4.0), haus);
      b.visible = false; a.userData.zone = b.userData.zone = c.userData.zone = 'fassade';
      anim.fassade = function (t) { var p = weich(t * 1.25), q = weich(t * 1.25 - 0.12), r = weich(t * 1.25 - 0.25); c.position.z = 1.5 * p; b.position.z = 1.0 * q; a.position.z = 0.5 * r; b.visible = t > 0.02; };
    })();

    /* ---------- Dach ---------- */
    var M_VORN = basis([1, 0, 0], [0, SIN, -COS], [0, COS, SIN], [0, YR(TRAUFE_Z), TRAUFE_Z]);
    var hangV = new T.Group(), hangH = new T.Group(); hangV.applyMatrix4(M_VORN); hangH.applyMatrix4(mal(drehY(Math.PI), M_VORN)); haus.add(hangV, hangH);
    var sparren = [], hautGruppen = [], reihen = [], lagen = {}, module = [], schienen;
    var REIHEN = 17, DECK = 0.34, ZN = 0.088;
    function ziegelReihe(u0, u1, i) {
      var s0 = i === 0 ? -0.06 : i * DECK - 0.03, s1 = i * DECK + 0.36; if (i === REIHEN - 1) s1 = Math.min(s1, LS - 0.09);
      var g = prisma([[s0, ZN + 0.031], [s1, ZN + 0.002], [s1, ZN + 0.03], [s0, ZN + 0.059]], u0, u1), p = g.attributes.position, uv = g.attributes.uv, k;
      for (k = 0; k < p.count; k++) uv.setXY(k, (p.getX(k) - 5.0) / 1.2, (p.getY(k) - s0) / (s1 - s0));
      return g;
    }
    function ohne(u0, u1, a, b) { var r = []; if (a > u0) r.push([u0, Math.min(a, u1)]); if (b < u1) r.push([Math.max(b, u0), u1]); return r.filter(function (x) { return x[1] - x[0] > 0.01; }); }
    function hang(G, istVorn) {
      var sg = istVorn ? 1 : -1, u0 = istVorn ? -5.35 : -5.0, u1 = istVorn ? 5.0 : 5.35, ux = SPARREN_X.map(function (x) { return x * sg; }).sort(function (a, b) { return a - b; });
      var DF = istVorn ? { u0: 0.24, u1: 0.96, s0: 2.5, s1: 3.72 } : null, R0 = istVorn ? 2.2 : u1;   // Dachfenster; ab R0 liegt vorn das Feld mit den losen Lagen
      var fest = new T.Group(), hautG = new T.Group(); G.add(fest, hautG); hautGruppen.push(hautG); fest.userData.zone = 'dachstuhl'; hautG.userData.zone = 'dach';
      ux.forEach(function (u) { var g = new T.BoxGeometry(0.08, LS - 0.05, 0.2); uvM(g, 1, true); g.translate(u, (LS - 0.05) / 2 + 0.05, -0.1); sparren.push({ m: netz('holz', g, fest), x: u * sg }); });
      var F = new Sammler(); F.rein('holz', Q(u0 + 0.05, u1, 0.7, 0.722, -0.2, 0, 0, true)).rein('holz', Q(u0, u1, 0.028, 0.05, -0.21, 0.0, 0, true)); F.fertig(fest);
      var H = new Sammler(), j;
      for (j = 0; j < ux.length - 1; j++) {   // Dämmung zwischen den Sparren
        var a = ux[j] + 0.04, b = ux[j + 1] - 0.04; if (b - a < 0.1 || Math.max(Math.abs(a), Math.abs(b)) > 5.2) continue;
        if (DF && a < DF.u1 && b > DF.u0) { H.rein('hDaemm', Q(a, b, 0.73, DF.s0 - 0.05, -0.2, -0.02)); H.rein('hDaemm', Q(a, b, DF.s1 + 0.05, LS - 0.12, -0.2, -0.02)); } else H.rein('hDaemm', Q(a, b, 0.73, LS - 0.12, -0.2, -0.02));
      }
      var iu0 = istVorn ? -4.58 : -5.0, iu1 = istVorn ? 5.0 : 4.58;
      var gi = extr(re(iu0, 0.95, iu1, LS - 0.27), DF ? [re(DF.u0, DF.s0, DF.u1, DF.s1)] : null, 0.024); uvM(gi); gi.translate(0, 0, -0.226); H.rein('hDecke', gi);
      function lage(uA, uB, n0, n1, m, B) { var g = extr(re(uA, 0, uB, LS - 0.01), DF && uA < DF.u0 && uB > DF.u1 ? [re(DF.u0 - 0.03, DF.s0 - 0.03, DF.u1 + 0.03, DF.s1 + 0.03)] : null, n1 - n0); uvM(g, 0); g.translate(0, 0, n0); B.rein(m, g); }
      function latten(uA, uB, B) {
        ux.forEach(function (u) { if (u < uA - 0.01 || u > uB + 0.01) return; var c0 = Math.max(uA, u - 0.025), c1 = Math.min(uB, u + 0.025); if (c1 - c0 < 0.02) return; if (DF && u > DF.u0 - 0.1 && u < DF.u1 + 0.1) { B.rein('hLatte', Q(c0, c1, 0.02, DF.s0 - 0.05, 0.027, 0.057, 1, true)); B.rein('hLatte', Q(c0, c1, DF.s1 + 0.05, LS - 0.04, 0.027, 0.057, 1, true)); } else B.rein('hLatte', Q(c0, c1, 0.02, LS - 0.04, 0.027, 0.057, 1, true)); });
        for (var i = 0; i < REIHEN; i++) { var s = Math.min(i * DECK + 0.3, LS - 0.08), iv = DF && s > DF.s0 - 0.06 && s < DF.s1 + 0.06 ? ohne(uA, uB, DF.u0 - 0.04, DF.u1 + 0.04) : [[uA, uB]]; iv.forEach(function (q) { B.rein('hLatte', Q(q[0], q[1], s - 0.025, s + 0.025, 0.057, 0.087, 0, true)); }); }
      }
      function ziegel(uA, uB, B, einzeln) {
        for (var i = 0; i < REIHEN; i++) { var sA = i * DECK - 0.03, sB = i * DECK + 0.36, iv = DF && sB > DF.s0 - 0.02 && sA < DF.s1 + 0.02 ? ohne(uA, uB, DF.u0 - 0.06, DF.u1 + 0.06) : [[uA, uB]];
          if (einzeln) reihen.push(netz('hZiegel', ziegelReihe(uA, uB, i), einzeln)); else iv.forEach(function (q) { B.rein('hZiegel', ziegelReihe(q[0], q[1], i)); }); }
      }
      lage(u0, R0, 0, 0.022, 'hSchalung', H); lage(u0, R0, 0.022, 0.027, 'hBahn', H); latten(u0, R0, H); ziegel(u0 + (istVorn ? 0.03 : 0), R0 - (istVorn ? 0 : 0.03), H);
      H.rein('hZink', Q(u0, u1, -0.02, 0.16, 0.027, 0.031));                                   // Traufblech
      var ov = istVorn ? u0 : u1;                                                              // Ortgang: Windbrett und Ortgangziegel
      H.rein('hSchalung', Q(ov - 0.012, ov + 0.012, 0.0, LS, -0.2, 0.12, 1, true)).rein('hGlatt', Q(ov - (istVorn ? 0.035 : 0.07), ov + (istVorn ? 0.07 : 0.035), -0.04, LS - 0.02, 0.1, 0.17));
      H.fertig(hautG);
      if (!istVorn) return;
      // Feld mit losen Lagen (Thema Dach)
      var gS = new T.Group(), gB = new T.Group(), gL = new T.Group(), gZ = new T.Group(); hautG.add(gS, gB, gL, gZ); gS.userData.zone = gB.userData.zone = gL.userData.zone = gZ.userData.zone = 'lagen';
      var B1 = new Sammler(); lage(R0, u1, 0, 0.022, 'hSchalung', B1); B1.fertig(gS);
      var B2 = new Sammler(); lage(R0, u1, 0.022, 0.027, 'hBahn', B2); B2.fertig(gB);
      var B3 = new Sammler(); latten(R0, u1, B3); B3.fertig(gL);
      ziegel(R0, u1, null, gZ); lagen = { schalung: gS, bahn: gB, latten: gL, ziegel: gZ };
      // Dachfenster
      var df = new T.Group(); df.userData.zone = 'dachfenster'; hautG.add(df); var D = new Sammler(), a0 = DF.u0 - 0.05, a1 = DF.u1 + 0.05, b0 = DF.s0 - 0.05, b1 = DF.s1 + 0.05;
      D.rein('hRahmen', Q(a0, a1, b0, b0 + 0.07, -0.2, 0.17)).rein('hRahmen', Q(a0, a1, b1 - 0.07, b1, -0.2, 0.17)).rein('hRahmen', Q(a0, a0 + 0.07, b0 + 0.07, b1 - 0.07, -0.2, 0.17)).rein('hRahmen', Q(a1 - 0.07, a1, b0 + 0.07, b1 - 0.07, -0.2, 0.17));
      D.rein('hZink', Q(a0 - 0.09, a1 + 0.09, b0 - 0.16, b0, 0.1, 0.13)).rein('hZink', Q(a0 - 0.09, a0, b0, b1 + 0.09, 0.12, 0.15)).rein('hZink', Q(a1, a1 + 0.09, b0, b1 + 0.09, 0.12, 0.15)).rein('hZink', Q(a0 - 0.09, a1 + 0.09, b1, b1 + 0.09, 0.12, 0.15));
      D.fertig(df);
      var piv = new T.Group(); piv.position.set((DF.u0 + DF.u1) / 2, (DF.s0 + DF.s1) / 2, 0.15); df.add(piv); var W = new Sammler(), hw = (DF.u1 - DF.u0) / 2 + 0.01, hh = (DF.s1 - DF.s0) / 2 + 0.01;
      W.rein('hRahmen', Q(-hw, hw, -hh, -hh + 0.07, -0.03, 0.035)).rein('hRahmen', Q(-hw, hw, hh - 0.07, hh, -0.03, 0.035)).rein('hRahmen', Q(-hw, -hw + 0.07, -hh, hh, -0.03, 0.035)).rein('hRahmen', Q(hw - 0.07, hw, -hh, hh, -0.03, 0.035)).rein('hGlas', Q(-hw + 0.06, hw - 0.06, -hh + 0.06, hh - 0.06, -0.006, 0.006));
      W.fertig(piv); teile.dachfenster = piv;
      // Solar: Schienen und sechs Module
      var sol = new T.Group(); sol.userData.zone = 'solar'; hautG.add(sol); schienen = new T.Group(); sol.add(schienen); var R = new Sammler();
      [1.55, 2.5, 3.3, 4.25].forEach(function (s) { R.rein('hAlu', Q(-4.62, -1.0, s - 0.02, s + 0.02, 0.135, 0.175)); }); R.fertig(schienen);
      for (var r = 0; r < 2; r++) for (var c = 0; c < 3; c++) {
        var mo = new T.Group(), Mo = new Sammler();
        Mo.rein('hAlu', Q(0, 1.134, 0, 1.722, 0, 0.032)); var gl = new T.BoxGeometry(1.134 - 0.03, 1.722 - 0.03, 0.006), uv = gl.attributes.uv, p = gl.attributes.position; for (var k = 0; k < p.count; k++) uv.setXY(k, p.getX(k) / 1.104 + 0.5, p.getY(k) / 1.692 + 0.5); gl.translate(0.567, 0.861, 0.033); Mo.rein('hSolar', gl);
        Mo.fertig(mo); mo.position.set(-4.52 + c * 1.155, 1.13 + r * 1.75, 0.177); mo.userData.z0 = 0.177; mo.userData.i = r * 3 + c; sol.add(mo); module.push(mo);
      }
      teile.solar = sol; sol.visible = false;
    }
    hang(hangV, true); hang(hangH, false);
    // First, Pfetten, Zangen
    var first = new T.Group(); first.userData.zone = 'dach'; haus.add(first); hautGruppen.push(first);
    (function () {
      var B = new Sammler(), yF = YR(0) + 0.085, x;
      for (x = -5.36; x < 4.99; x += 0.4) { var len = Math.min(0.43, 5.0 - x), g = new T.CylinderGeometry(0.135, 0.15, len, 12, 1, true, 0, Math.PI); g.rotateZ(Math.PI / 2); g.translate(x + len / 2, yF, 0); B.rein('hGlatt', g); }
      B.rein('hLatte', Q(-5.3, 5.0, YR(0) + 0.0, YR(0) + 0.09, -0.02, 0.02, 0, true));
      B.fertig(first);
    })();
    S.rein('holz', Q(-4.6, 5.0, YR(0) - 0.52, YR(0) - 0.27, -0.07, 0.07, 0, true));                                                  // Firstpfette
    S.rein('holz', Q(-4.6, 5.0, 4.35, 4.5, 3.62, 3.8, 0, true)).rein('holz', Q(-4.6, 5.0, 4.35, 4.5, -3.8, -3.62, 0, true));       // Fußpfetten
    SPARREN_X.forEach(function (x, j) { if (j === 0) return; var e = j === SPARREN_X.length - 1 ? -1 : 1; S.rein('holz', Q(x + 0.04 * e, x + 0.085 * e, 6.42, 6.58, -1.75, 1.75, 2, true)); if (e > 0) S.rein('holz', Q(x - 0.085, x - 0.04, 6.42, 6.58, -1.75, 1.75, 2, true)); });
    S.rein('holz', Q(1.14, 1.3, YR(0) - 2.4, YR(0) - 0.52, -0.07, 0.07, 1, true));                                                   // Pfosten unter dem First

    anim.dach = function (t) {
      reihen.forEach(function (me, i) { me.position.z = 2.0 * weich(t * 1.7 - i * 0.03); });
      lagen.latten.position.z = 1.35 * weich(t * 1.7 - 0.2); lagen.bahn.position.z = 0.8 * weich(t * 1.7 - 0.32); lagen.schalung.position.z = 0.4 * weich(t * 1.7 - 0.44);
    };
    var hautWeg = { dachstuhl: 0, datei: 0 };   // zwei Themen blenden die Dachhaut aus: es gilt der größere Wert
    function hautSetzen() {
      var weg = Math.max(hautWeg.dachstuhl, hautWeg.datei), o = 1 - weg, an = o < 0.999;
      hautMat.forEach(function (m) { var ba = m.userData.basis; if (ba == null) { ba = m.userData.basis = m.opacity; m.userData.transp = m.transparent; } m.transparent = an || m.userData.transp; m.opacity = ba * o; m.depthWrite = an ? o > 0.5 : !m.userData.transp; });
      hautGruppen.forEach(function (g, i) { g.visible = o > 0.004; if (i < 2) g.position.z = 0.9 * weg; else g.position.y = 0.9 * weg; });
    }
    anim.dachstuhl = function (t) {
      hautWeg.dachstuhl = weich(t * 2.4); hautSetzen();
      sparren.forEach(function (s) { var q = (t - 0.3) / 0.7 * 1.9 - (s.x + 5.4) * 0.085, b = q > 0 && q < 1 ? Math.sin(Math.PI * q) : 0; s.m.position.z = 0.22 * b; });
    };
    /* Thema Planungsdatei (Seite Dachdecker und Zimmerer): Die Dachhaut geht weg, die Sparren stehen erst nur als feine Linien da
       (wie in der Zeichnung) und werden dann der Reihe nach zu Holz. */
    var rissMat = new T.LineBasicMaterial({ color: C('#f1ede4'), transparent: true, opacity: 0, depthWrite: false, fog: false }), risse = [];
    sparren.forEach(function (s) { var l = new T.LineSegments(new T.EdgesGeometry(s.m.geometry), rissMat); l.visible = false; l.userData.zone = 'dachstuhl'; s.m.parent.add(l); s.riss = l; risse.push(l); });
    var sparrenReihe = sparren.slice().sort(function (a, b) { return a.x - b.x; });
    anim.datei = function (t) {
      hautWeg.datei = weich(t * 3.2); hautSetzen();
      var an = t > 0.003, N = sparrenReihe.length;
      rissMat.opacity = 0.9 * weich(t * 5) * (1 - 0.55 * weich(t * 3 - 2));
      sparrenReihe.forEach(function (s, i) { var da = !an || t > 0.3 + 0.62 * (i / N); s.m.visible = da; s.riss.visible = an; });
    };
    /* Thema Dach berechnen: zwei feine Maßlinien an Traufe und Ortgang der vorderen Dachfläche */
    var massMat = new T.LineBasicMaterial({ color: C('#f1ede4'), transparent: true, opacity: 0, depthWrite: false, depthTest: false, fog: false }), massLinien;
    (function () {
      var p = [], a = -5.35, b = 5.0, n = 0.32, s0 = -0.42, u1 = 5.42;
      function strich(x0, y0, x1, y1) { p.push(x0, y0, n, x1, y1, n); }
      strich(a, s0, b, s0); strich(a, s0 - 0.16, a, s0 + 0.16); strich(b, s0 - 0.16, b, s0 + 0.16);            // Traufe
      strich(u1, 0, u1, LS); strich(u1 - 0.16, 0, u1 + 0.16, 0); strich(u1 - 0.16, LS, u1 + 0.16, LS);       // Ortgang (Sparrenlänge)
      var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
      massLinien = new T.LineSegments(g, massMat); massLinien.visible = false; massLinien.renderOrder = 5; hangV.add(massLinien);
    })();
    anim.rechner = function (t) { massLinien.visible = t > 0.003; massMat.opacity = 0.95 * weich(t * 1.6 - 0.35); };
    anim.dachfenster = function (t) { if (teile.dachfenster) teile.dachfenster.rotation.x = -0.62 * weich(t * 1.5 - 0.25); };
    anim.solar = function (t) {
      var sol = teile.solar; sol.visible = t > 0.002; schienen.position.z = 0.5 * (1 - aus(t * 3));
      module.forEach(function (m) { var q = t * 1.5 - 0.2 - m.userData.i * 0.11, p = aus(q / 0.5); m.visible = q > 0; m.position.z = m.userData.z0 + 2.2 * (1 - p); });
    };

    /* ---------- Schornstein, Rinnen, Fallrohre ---------- */
    (function () {
      var cx = -1.8, cz = -1.0, w = 0.56, yd = YR(cz);
      S.rein('innen', Q(cx - w / 2, cx + w / 2, 0.41, yd - 0.3, cz - w / 2, cz + w / 2));
      S.rein('klinker', Q(cx - w / 2, cx + w / 2, yd - 0.3, 8.95, cz - w / 2, cz + w / 2)).rein('beton', Q(cx - w / 2 - 0.07, cx + w / 2 + 0.07, 8.95, 9.02, cz - w / 2 - 0.07, cz + w / 2 + 0.07));
      S.rein('zink', Q(cx - 0.16, cx + 0.16, 9.02, 9.1, cz - 0.16, cz + 0.16)).rein('zink', Q(cx - 0.24, cx + 0.24, 9.1, 9.125, cz - 0.24, cz + 0.24));
      var kr = new T.Group(); kr.applyMatrix4(mal(schieb(cx, yd + 0.2, cz), drehX(-NEIG))); haus.add(kr); var B = new Sammler(), a = w / 2 + 0.012, b = a + 0.11;
      B.rein('zink', Q(-b, b, -0.02, 0.0, -b - 0.1, b + 0.25)).rein('zink', Q(-a, a, 0, 0.22, -a - 0.14, -a + 0.05)).rein('zink', Q(-a, a, 0, 0.3, a - 0.05, a + 0.2)).rein('zink', Q(-a, -a + 0.012, 0, 0.3, -a - 0.14, a + 0.2)).rein('zink', Q(a - 0.012, a, 0, 0.3, -a - 0.14, a + 0.2));
      B.fertig(kr);
    })();
    function rinne(B, x0, x1, z, y, aussen, kappe) {
      var len = x1 - x0, r = 0.078, g = new T.CylinderGeometry(r, r, len, 14, 1, true, 0, Math.PI); g.rotateZ(-Math.PI / 2); g.translate((x0 + x1) / 2, y, z); B.rein('zink', g);
      var w = new T.CylinderGeometry(0.012, 0.012, len, 8); w.rotateZ(-Math.PI / 2); w.translate((x0 + x1) / 2, y + 0.004, z + aussen * r); B.rein('zink', w);
      if (kappe != null) { var k = new T.CircleGeometry(r, 12, Math.PI, Math.PI); k.rotateY(Math.PI / 2); k.translate(kappe, y, z); B.rein('zink', k); }
      for (var x = x0 + 0.3; x < x1; x += 0.8) B.rein('zink', Q(x - 0.012, x + 0.012, y - r - 0.006, y - r + 0.004, z - r, z + r));
    }
    var yRin = YR(TRAUFE_Z) - 0.03, zRin = TRAUFE_Z + 0.075;
    rinne(S, -4.2, 5.0, zRin, yRin, 1, null); rinne(S, -5.36, 5.0, -zRin, yRin, -1, -5.36);
    function fallrohr(B, x, sg, yU) { var z = sg * zRin, zw = sg * 4.07; B.rein('zink', rohr([[x, yRin - 0.06, z], [x, yRin - 0.2, z], [x, yRin - 0.36, z - sg * 0.12], [x, yRin - 0.58, zw + sg * 0.1], [x, yRin - 0.74, zw], [x, yRin - 0.95, zw], [x, yU, zw]], 0.043, 46, 10)); B.rein('zink', zyl(0.05, 0.05, 0.035, x, yRin - 1.0, zw, 12)); }
    fallrohr(S, 4.6, -1, 0.3); fallrohr(S, -4.75, -1, 0.3); S.rein('zink', zyl(0.05, 0.05, 0.035, 4.6, 1.2, -4.07, 12)).rein('zink', zyl(0.05, 0.05, 0.035, -4.75, 1.2, -4.07, 12));
    // vorn links: der Schaden. Rinne hängt, Fallrohr ist abgerissen, Wasserfleck am Putz
    (function () {
      var x = -4.75, B = new Sammler(); fallrohr(B, x, 1, yRin - 1.12); B.fertig(haus).forEach(function (me) { me.userData.zone = 'schaden'; });
      var lose = new T.Group(); lose.userData.zone = 'schaden'; lose.position.set(x, 0.32, 4.07); haus.add(lose); var L = new Sammler(); L.rein('zink', zyl(0.043, 0.043, 2.62, 0, 0, 0, 12)).rein('zink', zyl(0.05, 0.05, 0.035, 0, 1.2, 0, 12)); L.fertig(lose); lose.rotation.set(0.3, 0, -0.13);
      var hg = new T.Group(); hg.userData.zone = 'schaden'; hg.position.set(-4.2, yRin, zRin); haus.add(hg); var Hh = new Sammler(); rinne(Hh, -1.16, 0, 0, 0, 1, -1.16); Hh.fertig(hg); hg.rotation.set(0.22, 0, 0.5);
      function fleck(bild, b, h, x, y) { var t = new T.CanvasTexture(bild); t.encoding = T.sRGBEncoding; var fm = new T.MeshStandardMaterial({ map: t, transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 }); var fl = new T.Mesh(new T.PlaneGeometry(b, h), fm); fl.position.set(x, y, 4.003); fl.receiveShadow = true; fl.renderOrder = 1; fl.userData.zone = 'schaden'; haus.add(fl); alleMat.push(fm); }
      fleck(fleckBild(256, 256, 19, 44, true), 1.9, 1.42, -4.03, 3.39);   // über dem Fenster, läuft nach rechts aus
      fleck(fleckBild(64, 256, 23, 12, false), 0.5, 2.3, -4.73, 1.53);     // schmaler Streifen neben dem Fenster bis zum Sockel
      anim.schaden = function (t, zeit) { var k = t * Math.sin(zeit * 2.1); lose.rotation.set(0.3 + 0.014 * k, 0, -0.13 + 0.02 * k); hg.rotation.z = 0.5 + 0.016 * t * Math.sin(zeit * 1.6 + 1); };
    })();

    /* ---------- Innen: Wohnraum, Technik, Bad ---------- */
    S.rein('eiche', Q(-1.69, -1.24, 0.5, 1.2, -2.9, -0.5, 2, true)).rein('rahmen', Q(-1.66, -1.27, 0.425, 0.5, -2.85, -0.55));      // Sideboard
    S.rein('front', Q(-1.66, 0.25, 0.5, 1.27, -3.56, -2.96)).rein('rahmen', Q(-1.62, 0.25, 0.425, 0.5, -3.52, -3.0)).rein('eiche', Q(-1.68, 0.27, 1.27, 1.31, -3.56, -2.94, 0, true)).rein('stahl', Q(-0.9, -0.3, 1.31, 1.315, -3.45, -3.05));   // Küchenzeile
    [-1.02, -0.38].forEach(function (x) { S.rein('rahmen', Q(x - 0.003, x + 0.003, 0.52, 1.25, -2.962, -2.955)); });
    S.rein('eiche', Q(1.2, 3.1, 1.15, 1.19, -0.55, 0.4, 0, true)); [[1.27, -0.48], [3.03, -0.48], [1.27, 0.33], [3.03, 0.33]].forEach(function (q) { S.rein('rahmen', Q(q[0] - 0.025, q[0] + 0.025, 0.425, 1.15, q[1] - 0.025, q[1] + 0.025)); });   // Esstisch
    S.rein('keramik', Q(-1.25, 0.05, 0.6, 1.12, 3.46, 3.53)).rein('stahl', Q(-1.2, -1.17, 0.45, 0.6, 3.48, 3.51));                 // Heizkörper
    S.rein('keramik', zyl(0.33, 0.33, 1.65, 4.25, 0.47, -3.0, 28)).rein('alu', zyl(0.34, 0.34, 0.05, 4.25, 0.422, -3.0, 28)).rein('rahmen', Q(4.1, 4.4, 1.3, 1.5, -2.69, -2.66));  // Speicher
    S.rein('keramik', Q(3.45, 3.95, 1.4, 2.25, -3.56, -3.26)).rein('rahmen', Q(3.6, 3.8, 1.55, 1.7, -3.255, -3.25));               // Therme
    (function () {   // Wohnraum: Sofa, Couchtisch, Stehlampe, Regal; Küche: Griffe, Oberschränke, Kochfeld
      var f0 = 0.428, i;
      S.rein('stoff', Q(2.5, 4.7, f0 + 0.1, f0 + 0.36, 1.05, 1.95)).rein('stoff', Q(2.5, 4.7, f0 + 0.1, f0 + 0.8, 0.95, 1.17)).rein('stoff', Q(2.5, 2.68, f0 + 0.1, f0 + 0.58, 1.17, 1.95)).rein('stoff', Q(4.52, 4.7, f0 + 0.1, f0 + 0.58, 1.17, 1.95));
      [2.69, 3.305, 3.92].forEach(function (x) { S.rein('stoff', Q(x + 0.006, x + 0.594, f0 + 0.36, f0 + 0.47, 1.19, 1.94)).rein('stoff', Q(x + 0.006, x + 0.594, f0 + 0.47, f0 + 0.84, 1.17, 1.34)); });
      [[2.56, 1.02], [4.64, 1.02], [2.56, 1.88], [4.64, 1.88]].forEach(function (q) { S.rein('rahmen', Q(q[0] - 0.025, q[0] + 0.025, f0, f0 + 0.1, q[1] - 0.025, q[1] + 0.025)); });
      S.rein('eiche', Q(3.1, 4.05, f0 + 0.34, f0 + 0.375, 2.5, 3.0, 0, true)); [[3.14, 2.54], [4.01, 2.54], [3.14, 2.96], [4.01, 2.96]].forEach(function (q) { S.rein('rahmen', Q(q[0] - 0.015, q[0] + 0.015, f0, f0 + 0.34, q[1] - 0.015, q[1] + 0.015)); });
      S.rein('rahmen', zyl(0.15, 0.15, 0.018, 2.22, f0, 1.1, 24)).rein('rahmen', zyl(0.011, 0.011, 1.42, 2.22, f0, 1.1, 8)).rein('schirm', zyl(0.14, 0.19, 0.27, 2.22, f0 + 1.36, 1.1, 28));
      S.rein('eiche', Q(-1.69, -1.675, f0, f0 + 1.9, 1.8, 3.2, 1)).rein('eiche', Q(-1.69, -1.37, f0, f0 + 1.9, 1.8, 1.826, 1)).rein('eiche', Q(-1.69, -1.37, f0, f0 + 1.9, 3.174, 3.2, 1));
      [0.06, 0.5, 0.95, 1.4, 1.875].forEach(function (h) { S.rein('eiche', Q(-1.675, -1.37, f0 + h, f0 + h + 0.025, 1.826, 3.174, 2)); });
      [['stoffHell', 0.085, 0.3, 1.9, 2.45], ['rahmen', 0.085, 0.3, 2.55, 3.1], ['rahmen', 0.525, 0.26, 1.9, 2.5], ['stoffHell', 0.525, 0.22, 2.52, 2.8], ['front', 0.975, 0.23, 1.9, 2.16], ['terrasse', 0.975, 0.27, 2.3, 3.1], ['stoff', 1.425, 0.25, 1.95, 2.6], ['tuer', 1.425, 0.16, 2.8, 3.1]].forEach(function (b) { S.rein(b[0], Q(-1.64, -1.43, f0 + b[1], f0 + b[1] + b[2], b[3], b[4])); });
      [[-1.66, -1.02], [-1.02, -0.38], [-0.38, 0.25]].forEach(function (k) { S.rein('stahl', Q(k[0] + 0.12, k[1] - 0.12, 1.17, 1.184, -2.957, -2.935)).rein('stahl', Q(k[0] + 0.12, k[1] - 0.12, 1.935, 1.949, -3.217, -3.195)); });
      S.rein('front', Q(-1.66, 0.25, 1.9, 2.55, -3.56, -3.22)); [-1.02, -0.38].forEach(function (x) { S.rein('rahmen', Q(x - 0.003, x + 0.003, 1.91, 2.54, -3.222, -3.215)); });
      S.rein('rahmen', Q(-1.56, -1.06, 1.31, 1.316, -3.48, -3.06));
      // Bad: WC an der Vorwand, Badematte
      var y0 = 3.292, wc = new T.CylinderGeometry(0.19, 0.15, 0.3, 24); wc.scale(1.45, 1, 1); wc.translate(1.72, y0 + 0.27, -0.4); var dk = new T.CylinderGeometry(0.195, 0.195, 0.025, 24); dk.scale(1.45, 1, 1); dk.translate(1.72, y0 + 0.432, -0.4);
      S.rein('innen', Q(1.29, 1.45, y0, y0 + 1.15, -0.85, 0.05)).rein('keramik', wc).rein('keramik', dk).rein('stahl', Q(1.45, 1.458, y0 + 0.95, y0 + 1.07, -0.5, -0.3)).rein('stoffHell', Q(2.15, 3.05, y0, y0 + 0.012, -2.62, -2.05));
      // Zimmer unter dem Dach: Bett, Nachttisch, Kommode
      var y1 = 3.296;
      S.rein('rahmen', Q(-4.4, -2.5, y1, y1 + 0.1, -0.7, 0.7)).rein('eiche', Q(-4.52, -2.4, y1 + 0.1, y1 + 0.3, -0.82, 0.82, 0)).rein('eiche', Q(-4.575, -4.52, y1, y1 + 0.95, -0.86, 0.86, 2, true));
      S.rein('stoffHell', Q(-4.5, -2.43, y1 + 0.3, y1 + 0.5, -0.79, 0.79)).rein('stoff', Q(-3.75, -2.42, y1 + 0.5, y1 + 0.56, -0.8, 0.8)).rein('stoffHell', Q(-4.44, -3.96, y1 + 0.5, y1 + 0.62, -0.7, -0.08)).rein('stoffHell', Q(-4.44, -3.96, y1 + 0.5, y1 + 0.62, 0.08, 0.7));
      S.rein('eiche', Q(-4.56, -4.16, y1, y1 + 0.45, 1.0, 1.4, 0, true));
      S.rein('rahmen', Q(0.7, 1.12, y1, y1 + 0.06, -2.96, -1.54)).rein('eiche', Q(0.66, 1.14, y1 + 0.06, y1 + 0.86, -3.0, -1.5, 2, true)); [0.33, 0.6].forEach(function (h) { S.rein('rahmen', Q(0.654, 0.66, y1 + h, y1 + h + 0.006, -2.98, -1.52)); });
    })();
    (function () {
      var y0 = 3.292;
      var wa = extr([[0, 0], [1.75, 0], [1.75, 0.78], [0, 0.78]], [[[0.07, 0.07], [1.68, 0.07], [1.68, 0.71], [0.07, 0.71]]], 0.5); anwenden(wa, M_LIEGEND); uvM(wa); wa.translate(2.0, y0 + 0.08, -2.74);   // Wanne
      S.rein('keramik', wa).rein('keramik', Q(2.0, 3.75, y0, y0 + 0.1, -3.52, -2.74)).rein('stahl', zyl(0.016, 0.016, 0.16, 2.12, y0 + 0.58, -3.13, 8));
      S.rein('eiche', Q(1.29, 1.77, y0 + 0.32, y0 + 0.72, 0.25, 1.45, 2, true)).rein('keramik', Q(1.29, 1.8, y0 + 0.72, y0 + 0.78, 0.22, 1.48)).rein('stahl', zyl(0.014, 0.014, 0.2, 1.4, y0 + 0.78, 0.85, 8)).rein('spiegel', Q(1.292, 1.302, y0 + 1.1, y0 + 1.85, 0.35, 1.35));
      S.rein('keramik', Q(1.29, 2.25, y0, y0 + 0.05, 2.55, 3.55)).rein('glasKlar', Q(1.29, 2.25, y0 + 0.05, y0 + 1.95, 2.55, 2.562)).rein('stahl', zyl(0.012, 0.012, 1.25, 1.4, y0 + 0.15, 3.45, 8));
      S.rein('stahl', zyl(0.016, 0.016, 1.3, 1.31, y0 + 0.5, -1.6, 8)).rein('stahl', zyl(0.016, 0.016, 1.3, 1.31, y0 + 0.5, -1.05, 8));   // Handtuchheizkörper
      for (var i = 0; i < 9; i++) S.rein('stahl', Q(1.3, 1.325, y0 + 0.56 + i * 0.145, y0 + 0.58 + i * 0.145, -1.6, -1.05));
    })();
    // Wandfliesen (einzeln, werden beim Thema Bad gesetzt) und Kupferrohre
    var wandfliesen, wfListe = [], rohre = [], ROHR_SEG = 90;
    (function () {
      var y0 = 3.292, fw = 0.6, fh = 0.3, r, c;
      for (r = 0; r < 12; r++) for (c = 0; c < 11; c++) { var z0 = -3.5 + c * fw, yA = y0 + r * fh, yB = yA + fh, zMax = Math.max(Math.abs(z0), Math.abs(z0 + fw)); if (z0 + fw > 3.56 || yB > yDecke(zMax) - 0.02) continue; if (z0 + fw > 2.0 && z0 < 2.9 && yA < 5.2) continue; wfListe.push([z0 + fw / 2, yA + fh / 2, r]); }
      var g = new T.BoxGeometry(0.012, fh - 0.006, fw - 0.006); wandfliesen = new T.InstancedMesh(g, M.wandfliese, wfListe.length); wandfliesen.receiveShadow = true; wandfliesen.castShadow = false; wandfliesen.userData.zone = 'bad'; haus.add(wandfliesen);
      var rr = zufall(77), col = new T.Color(); wfListe.forEach(function (f, i) { var v = 0.84 + rr() * 0.08; col.setRGB(v, v * 0.99, v * 0.965); wandfliesen.setColorAt(i, col); });
      function strang(pts) { var g = rohr(pts, 0.021, ROHR_SEG, 8), me = netz('kupfer', g, haus); me.userData.zone = 'bad'; rohre.push(me); }
      strang([[4.25, 2.12, -3.0], [4.25, 2.45, -3.0], [4.5, 2.7, -3.3], [4.82, 2.85, -3.48], [4.82, 3.9, -3.48], [4.78, 4.08, -3.5], [4.5, 4.1, -3.5], [1.6, 4.1, -3.5], [1.4, 4.1, -3.44], [1.34, 4.1, -3.2], [1.34, 4.1, -1.75], [1.33, 4.0, -1.62], [1.33, 3.85, -1.6]]);
      strang([[4.12, 2.12, -3.0], [4.12, 2.4, -3.0], [4.4, 2.62, -3.3], [4.7, 2.78, -3.48], [4.7, 3.8, -3.48], [4.66, 3.96, -3.5], [4.4, 3.98, -3.5], [1.65, 3.98, -3.5], [1.46, 3.98, -3.42], [1.4, 3.98, -3.2], [1.4, 3.98, -1.2], [1.34, 3.9, -1.07], [1.33, 3.85, -1.05]]);
      strang([[3.7, 2.25, -3.41], [3.7, 2.7, -3.41], [3.7, 2.9, -3.5], [3.7, 3.72, -3.5], [3.68, 3.86, -3.5], [3.5, 3.88, -3.5], [2.3, 3.88, -3.5], [2.14, 3.88, -3.4], [2.12, 3.88, -3.2]]);
    })();
    var m4 = new T.Matrix4();
    anim.bad = function (t) {
      var N = wfListe.length, i;
      for (i = 0; i < N; i++) { var f = wfListe[i], p = aus((t * 1.45 - 0.25 - i / N * 0.75) / 0.22), s = p <= 0 ? 0 : 1; m4.makeScale(s, s, s); m4.setPosition(1.286 + 0.45 * (1 - p), f[1], f[0]); wandfliesen.setMatrixAt(i, m4); }
      wandfliesen.instanceMatrix.needsUpdate = true;
      rohre.forEach(function (r, k) { var p = klemm(t * 2.2 - k * 0.25, 0, 1); r.geometry.setDrawRange(0, Math.floor(p * ROHR_SEG) * 8 * 6); r.visible = p > 0; });
    };
    // Parkett im Wohnraum
    var parkett, pkListe = [];
    (function () {
      var bw = 0.18, bl = 1.5, xA = -1.7, xB = 5.0, zA = -3.565, zB = 3.565, z, rr = zufall(5);
      for (z = zA; z < zB - 0.001; z += bw) { var x = xA - rr() * bl * 0.8; while (x < xB) { var a = Math.max(x, xA), b = Math.min(x + bl, xB), zz1 = Math.min(z + bw, zB); if (b - a > 0.05) { if (!(b > 3.2 && z < -2.3)) pkListe.push([a, b, z, zz1]); else if (a < 3.2) pkListe.push([a, 3.2, z, zz1]); } x += bl; } }
      var g = new T.BoxGeometry(1, 0.016, 1); uvM(g, 0); var uv = g.attributes.uv, p = g.attributes.position; for (var k = 0; k < p.count; k++) uv.setXY(k, uv.getX(k) * 1.45, uv.getY(k) * 0.18);
      parkett = new T.InstancedMesh(g, M.eiche, pkListe.length); parkett.receiveShadow = true; parkett.castShadow = false; parkett.userData.zone = 'boden'; haus.add(parkett);
      var col = new T.Color(); pkListe.forEach(function (f, i) { var v = 0.8 + rr() * 0.2; col.setRGB(v, v * (0.95 + rr() * 0.05), v * (0.88 + rr() * 0.08)); parkett.setColorAt(i, col); });
    })();
    var e4 = new T.Euler(), q4 = new T.Quaternion(), p4 = new T.Vector3(), s4 = new T.Vector3();
    function parkettSetzen(t) {
      var N = pkListe.length, i;
      for (i = 0; i < N; i++) { var f = pkListe[i], p = aus((t * 1.3 - i / N) / 0.16), w = 1 - p, da = p > 0; s4.set(da ? f[1] - f[0] - 0.003 : 0, da ? 1 : 0, da ? f[3] - f[2] - 0.003 : 0); p4.set((f[0] + f[1]) / 2 + 0.25 * w, 0.418 + 0.35 * w, (f[2] + f[3]) / 2 + 0.1 * w); e4.set(0, 0, 0.35 * w); q4.setFromEuler(e4); m4.compose(p4, q4, s4); parkett.setMatrixAt(i, m4); }
      parkett.instanceMatrix.needsUpdate = true;
    }

    /* ---------- Terrasse ---------- */
    var dielen = [];
    (function () {
      var x0 = 1.45, x1 = 4.78, z0 = 4.02, z1 = 7.22, B = new Sammler(), x, z, i = 0, lager = new T.Group(); lager.userData.zone = 'boden'; wurzel.add(lager);
      for (x = x0 + 0.1; x < x1; x += 0.52) B.rein('holz', Q(x - 0.03, x + 0.03, 0.2, 0.29, z0 + 0.02, z1 - 0.02, 2, true));
      for (x = x0 + 0.1; x < x1; x += 0.52) for (z = z0 + 0.2; z < z1; z += 0.9) B.rein('beton', Q(x - 0.1, x + 0.1, 0.02, 0.2, z - 0.1, z + 0.1));
      B.fertig(lager);
      for (z = z0; z < z1 - 0.05; z += 0.146, i++) { var me = netz('terrasse', Q(x0, x1, 0.29, 0.316, z + 0.003, z + 0.143, 0, true), wurzel); me.userData.i = i; me.userData.zone = 'boden'; dielen.push(me); }
      var bl = netz('terrasse', Q(x0, x1, 0.14, 0.29, z1 - 0.004, z1 + 0.02, 0, true), wurzel); bl.userData.i = i; bl.userData.zone = 'boden'; dielen.push(bl);
    })();
    anim.boden = function (t) {
      parkettSetzen(t);
      var N = dielen.length; dielen.forEach(function (d) { var q = t * 1.3 - 0.1 - d.userData.i / N * 0.9, p = aus(q / 0.14); d.visible = q > 0; d.position.y = 0.6 * (1 - p); });
    };

    /* ---------- Carport ---------- */
    var cpTeile = [];
    (function () {
      var g = new T.Group(); g.userData.zone = 'carport'; wurzel.add(g); var xA = -8.45, xB = -5.42, zs = [-2.0, 0.9, 3.75], n = 0;
      function teil(bauen, stufe) { var gr = new T.Group(), B = new Sammler(); bauen(B); B.fertig(gr); gr.userData.stufe = stufe; gr.userData.n = n++; g.add(gr); cpTeile.push(gr); }
      [xA, xB].forEach(function (x) { zs.forEach(function (z) { teil(function (B) { B.rein('holz', Q(x - 0.06, x + 0.06, 0.12, 2.3, z - 0.06, z + 0.06, 1, true)).rein('zink', Q(x - 0.075, x + 0.075, 0.035, 0.12, z - 0.075, z + 0.075)).rein('zink', Q(x - 0.065, x + 0.065, 0.12, 0.3, z - 0.066, z - 0.06)).rein('zink', Q(x - 0.065, x + 0.065, 0.12, 0.3, z + 0.06, z + 0.066)); }, 0); }); });
      [xA, xB].forEach(function (x) { teil(function (B) { B.rein('holz', Q(x - 0.06, x + 0.06, 2.3, 2.5, -2.32, 4.05, 2, true)); }, 1); });
      [xA, xB].forEach(function (x) { zs.forEach(function (z, k) { teil(function (B) { if (k < 2) B.rein('holz', stab([x, 1.7, z + 0.04], [x, 2.34, z + 0.68], 0.08, 0.08, [1, 0, 0])); if (k > 0) B.rein('holz', stab([x, 1.7, z - 0.04], [x, 2.34, z - 0.68], 0.08, 0.08, [1, 0, 0])); }, 2); }); });
      for (var z = -2.24; z < 4.0; z += 0.69) (function (z) { teil(function (B) { B.rein('holz', Q(-8.72, -5.2, 2.5, 2.64, z - 0.04, z + 0.04, 0, true)); }, 3); })(z);
      teil(function (B) { B.rein('schalung', Q(-8.76, -5.16, 2.64, 2.662, -2.36, 4.09, 2)).rein('blech', Q(-8.76, -5.16, 2.662, 2.668, -2.36, 4.09)); for (var x = -8.7; x < -5.2; x += 0.25) B.rein('blech', Q(x - 0.022, x + 0.022, 2.668, 2.698, -2.36, 4.09)); }, 4);
      teil(function (B) { B.rein('holz', Q(-8.785, -8.76, 2.5, 2.7, -2.385, 4.115, 2, true)).rein('holz', Q(-5.16, -5.135, 2.5, 2.7, -2.385, 4.115, 2, true)).rein('holz', Q(-8.76, -5.16, 2.5, 2.7, 4.09, 4.115, 0, true)).rein('holz', Q(-8.76, -5.16, 2.5, 2.7, -2.385, -2.36, 0, true)); B.rein('zink', Q(-8.8, -5.12, 2.7, 2.712, -2.4, -2.33)).rein('zink', Q(-8.8, -5.12, 2.7, 2.712, 4.06, 4.13)).rein('zink', Q(-8.8, -8.73, 2.7, 2.712, -2.4, 4.13)).rein('zink', Q(-5.19, -5.12, 2.7, 2.712, -2.4, 4.13)); }, 5);
      var W = new Sammler(); W.rein('rahmen', Q(-5.1, -5.0, 1.05, 1.5, 2.2, 2.5)).rein('rahmen', rohr([[-5.05, 1.1, 2.35], [-5.1, 0.85, 2.35], [-5.1, 0.8, 2.2], [-5.08, 1.2, 2.1]], 0.015, 20, 6)); W.fertig(haus).forEach(function (me) { me.userData.zone = 'strom'; });   // Wallbox an der Giebelwand
    })();
    anim.carport = function (t) {
      var start = [0, 0.2, 0.3, 0.42, 0.72, 0.8], dauer = [0.2, 0.1, 0.12, 0.3, 0.08, 0.08], zahl = [6, 2, 6, 10, 1, 1], lauf = [0, 0, 0, 0, 0, 0];
      cpTeile.forEach(function (g) { var s = g.userData.stufe, k = lauf[s]++, q = t - start[s] - dauer[s] * k / zahl[s], p = aus(q / 0.12); g.visible = q > 0; g.position.y = 1.6 * (1 - p); });
    };

    S.fertig(haus);
    // Ruhelage: alles steht
    anim.boden(1); anim.bad(1); anim.carport(1); anim.fenster(0); anim.fassade(0); anim.dach(0); anim.solar(0); anim.datei(0); anim.rechner(0);

    /* ---------- Welches Bauteil liegt an einem Punkt? ----------
       Erst die Kennzeichnung der Gruppe (userData.zone), sonst der Ort. Rückgabe: Name der Zone, 'haus' (am Haus, aber ohne eigenes Thema)
       oder null (neben dem Haus: Rasen, Pflaster, Sockelplatte, Hecke). */
    function inFeld(a, b, felder, luft) { for (var i = 0; i < felder.length; i++) { var f = felder[i]; if (a > f[0][0] - luft && a < f[1][0] + luft && b > f[0][1] - luft && b < f[2][1] + luft) return true; } return false; }
    function zoneOrt(p) {
      var x = p.x, y = p.y, z = p.z;
      if (x < -5.03 || x > 5.45 || Math.abs(z) > 4.9 || y < 0.06) return null;
      if (x > 4.93 && y > 4.3) return 'dachstuhl';                                   // Schnitt am offenen Giebel: Sparren, Pfetten
      if (y > YR(z) - 0.32) return 'dach';                                           // Schornstein, Rinne, First
      if (y >= 6.38 || (y > 4.3 && y < 4.56 && Math.abs(z) > 3.55)) return 'dachstuhl';   // Zangen, Fußpfetten
      if (x < -4.57) return inFeld(z, y, lg, 0.06) ? 'fenster' : 'fassade';          // Giebelwand links
      if (z > 3.57 && y < 4.62) return inFeld(x, y, lf, 0.06) ? 'fenster' : 'fassade';   // Wand vorn
      if (z < -3.57 && y < 4.62) return inFeld(x, y, lb, 0.06) ? 'fenster' : 'fassade';                 // Wand hinten
      if (x > 4.96) { if (Math.abs(z) > 3.55) return 'fassade'; return y < 0.45 ? 'boden' : 'haus'; }   // Schnittfläche rechts: Wandschichten
      if (y > 3.2) return x > 1.16 ? 'bad' : 'haus';                                 // oben: Bad
      if (x > 3.15 && z < -2.25) return 'bad';                                       // Technikraum: Speicher, Therme
      if (x > -1.75) return 'boden';                                                 // Wohnraum
      return 'haus';
    }
    function zone(punkt, objekt) {
      var o = objekt, z = null;
      while (o) { if (o.userData && o.userData.zone) { z = o.userData.zone; break; } o = o.parent; }
      if (!z) return zoneOrt(punkt);
      if (z === 'dach' && punkt.z > 0) {   // Feld, auf dem beim Thema Solar die Module liegen
        var s = (TRAUFE_Z - punkt.z) / COS; if (punkt.x > -4.66 && punkt.x < -0.96 && s > 1.05 && s < 4.7) return 'solarfeld';
      }
      return z;
    }

    var hilf = new T.Vector3();
    return {
      wurzel: wurzel, haus: haus, anim: anim, materialien: alleMat, M: M, teile: teile, YR: YR, zone: zone,
      masse: { neigung: 40, traufe: 10.35, sparren: LS, flaeche: 2 * 10.35 * LS },
      hangPunkt: function (u, s, n) { hangV.updateMatrixWorld(); return hilf.set(u, s, n).applyMatrix4(hangV.matrixWorld).toArray(); },
      schildNeu: function () { var t = teile.schildTex; t.image = schildBild('Einfamilienhaus · Schnittmodell · M 1:50'); t.needsUpdate = true; }
    };
  };
})();
