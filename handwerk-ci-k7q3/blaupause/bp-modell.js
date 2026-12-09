/* Blaupause: Modell (Haus, Carport, Garten) als echte Körper und als Planlinien. Eigenes three.js r128. Dädalus-Mock 09.12.2026 */
(function () {
  'use strict';
  var T = THREE, RAD = Math.PI / 180;
  var BP = window.BP = window.BP || {};

  function zufall(seed) { var s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function M4(x, y, z, rx, ry, rz) {
    var m = new T.Matrix4();
    m.compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx || 0, ry || 0, rz || 0, 'YXZ')), new T.Vector3(1, 1, 1));
    return m;
  }
  BP.M4 = M4;

  /* ---------- Texturen (alle selbst gemalt) ---------- */
  function leinwand(w, h, fn) { var c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); return c; }
  function tex(c, mx, my, farbe) {
    var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(1 / mx, 1 / my); t.anisotropy = 8;
    if (farbe !== false) t.encoding = T.sRGBEncoding; return t;
  }
  function rauschen(g, w, h, staerke, r) {
    var d = g.getImageData(0, 0, w, h), a = d.data;
    for (var i = 0; i < a.length; i += 4) { var n = (r() - 0.5) * staerke; a[i] += n; a[i + 1] += n; a[i + 2] += n; }
    g.putImageData(d, 0, 0);
  }
  function texturen() {
    var r = zufall(7), X = {};
    X.putzB = tex(leinwand(256, 256, function (g, w, h) { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); rauschen(g, w, h, 90, r); }), 0.9, 0.9, false);
    var klinker = function (bump) {
      return leinwand(512, 512, function (g, w, h) {
        g.fillStyle = bump ? '#303030' : '#8b8479'; g.fillRect(0, 0, w, h);
        var pal = ['#8f4a38', '#9b5440', '#7f3f33', '#a65f45', '#6f3a34', '#8a4b3f', '#96503a'];
        var rr = zufall(11), bh = h / 12, bw = w / 4, fu = 5;
        for (var y = 0; y < 12; y++) for (var x = -1; x < 5; x++) {
          var ox = (y % 2) * bw / 2;
          g.fillStyle = bump ? '#' + ['b', 'c', 'd', 'a'][Math.floor(rr() * 4)].repeat(6) : pal[Math.floor(rr() * pal.length)];
          g.fillRect(x * bw + ox + fu / 2, y * bh + fu / 2, bw - fu, bh - fu);
        }
        rauschen(g, w, h, bump ? 40 : 22, rr);
      });
    };
    X.klinker = tex(klinker(false), 1, 1); X.klinkerB = tex(klinker(true), 1, 1, false);
    X.holz = tex(leinwand(1024, 128, function (g, w, h) {
      g.fillStyle = '#c9a06b'; g.fillRect(0, 0, w, h);
      var rr = zufall(3);
      for (var i = 0; i < 420; i++) {
        var y = rr() * h, l = 120 + rr() * 700, x = rr() * w - 100, d = rr();
        g.strokeStyle = d < 0.55 ? 'rgba(122,78,36,' + (0.05 + rr() * 0.16) + ')' : 'rgba(236,204,150,' + (0.05 + rr() * 0.14) + ')';
        g.lineWidth = 0.6 + rr() * 1.8; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + l * 0.3, y + (rr() - 0.5) * 5, x + l * 0.7, y + (rr() - 0.5) * 5, x + l, y + (rr() - 0.5) * 3); g.stroke();
        if (x + l > w) { g.beginPath(); g.moveTo(x - w, y); g.lineTo(x - w + l, y); g.stroke(); }
      }
      for (var k = 0; k < 5; k++) { var kx = rr() * w, ky = rr() * h; g.fillStyle = 'rgba(96,58,26,.35)'; g.beginPath(); g.ellipse(kx, ky, 7 + rr() * 6, 3 + rr() * 2, 0, 0, 7); g.fill(); }
      rauschen(g, w, h, 12, rr);
    }), 2.2, 0.28);
    X.rasen = tex(leinwand(512, 512, function (g, w, h) {
      g.fillStyle = '#6d9247'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,220,.06)'; g.fillRect(0, 0, w / 2, h);
      var rr = zufall(5);
      for (var i = 0; i < 9000; i++) { g.fillStyle = ['rgba(60,96,40,.35)', 'rgba(140,176,86,.3)', 'rgba(84,122,52,.4)', 'rgba(170,190,110,.18)'][Math.floor(rr() * 4)]; g.fillRect(rr() * w, rr() * h, 1 + rr() * 2, 2 + rr() * 5); }
      rauschen(g, w, h, 16, rr);
    }), 1.6, 1.6);
    X.pflaster = tex(leinwand(384, 384, function (g, w, h) {
      g.fillStyle = '#7b7872'; g.fillRect(0, 0, w, h); var rr = zufall(9), pal = ['#aaa69d', '#9e9a92', '#b5b1a8', '#a39f96', '#96928b'], sw = w / 3, sh = h / 6;
      for (var y = 0; y < 6; y++) for (var x = -1; x < 4; x++) { g.fillStyle = pal[Math.floor(rr() * pal.length)]; g.fillRect(x * sw + (y % 2) * sw / 2 + 1.5, y * sh + 1.5, sw - 3, sh - 3); }
      rauschen(g, w, h, 20, rr);
    }), 0.6, 0.6);
    X.sedum = tex(leinwand(256, 256, function (g, w, h) {
      g.fillStyle = '#7b8c4c'; g.fillRect(0, 0, w, h); var rr = zufall(21), pal = ['rgba(140,96,70,.28)', 'rgba(150,164,92,.4)', 'rgba(92,120,66,.5)', 'rgba(176,160,96,.25)', 'rgba(104,128,70,.5)'];
      for (var i = 0; i < 2600; i++) { g.fillStyle = pal[Math.floor(rr() * pal.length)]; g.beginPath(); g.arc(rr() * w, rr() * h, 1 + rr() * 3, 0, 7); g.fill(); }
      rauschen(g, w, h, 26, rr);
    }), 1.4, 1.4);
    X.gruenB = tex(leinwand(128, 128, function (g, w, h) { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); var rr = zufall(31); for (var i = 0; i < 700; i++) { var v = Math.floor(rr() * 255); g.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; g.beginPath(); g.arc(rr() * w, rr() * h, 1 + rr() * 4, 0, 7); g.fill(); } }), 0.5, 0.5, false);
    X.kies = tex(leinwand(128, 128, function (g, w, h) { g.fillStyle = '#b9b4a8'; g.fillRect(0, 0, w, h); rauschen(g, w, h, 70, zufall(41)); }), 0.4, 0.4);
    return X;
  }

  function stoffe() {
    var X = texturen();
    function S(o) { o.vertexColors = true; return new T.MeshStandardMaterial(o); }
    return {
      putz: S({ color: 0xe9e3d6, roughness: 0.96, bumpMap: X.putzB, bumpScale: 0.006 }),
      klinker: S({ map: X.klinker, bumpMap: X.klinkerB, bumpScale: 0.012, roughness: 0.9 }),
      holz: S({ map: X.holz, roughness: 0.72 }),
      ziegel: S({ color: 0xffffff, roughness: 0.66 }),
      zink: S({ color: 0xa4acb0, roughness: 0.38, metalness: 0.85, side: T.DoubleSide }),
      blech: S({ color: 0x3b4046, roughness: 0.5, metalness: 0.55 }),
      rahmen: S({ color: 0x2c3035, roughness: 0.55, metalness: 0.2 }),
      glas: S({ color: 0x1a2733, roughness: 0.05, metalness: 1.0, envMapIntensity: 1.5 }),
      glasWarm: S({ color: 0x1f2a33, roughness: 0.06, metalness: 1.0, envMapIntensity: 1.5 }),
      pv: S({ color: 0x0d1830, roughness: 0.12, metalness: 0.9, envMapIntensity: 1.3 }),
      stein: S({ color: 0xc9c5bb, roughness: 0.85 }),
      rasen: S({ map: X.rasen, roughness: 1 }),
      pflaster: S({ map: X.pflaster, roughness: 0.95 }),
      erde: S({ color: 0x5a4a3a, roughness: 1 }),
      sedum: S({ map: X.sedum, roughness: 1, bumpMap: X.gruenB, bumpScale: 0.03 }),
      kies: S({ map: X.kies, roughness: 1 }),
      hecke: S({ color: 0x3c6b2c, roughness: 1, bumpMap: X.gruenB, bumpScale: 0.02 }),
      laub: S({ color: 0x4a7f32, roughness: 1, bumpMap: X.gruenB, bumpScale: 0.04 }),
      stamm: S({ color: 0x6a5240, roughness: 1 })
    };
  }
  var STOFFE = null;
  BP.stoffe = function () { return STOFFE || (STOFFE = stoffe()); };

  /* ---------- UV ---------- */
  function uvWelt(g) {
    var p = g.attributes.position.array, n = g.attributes.normal.array, c = p.length / 3, u = new Float32Array(c * 2);
    for (var i = 0; i < c; i++) {
      var ax = Math.abs(n[i * 3]), ay = Math.abs(n[i * 3 + 1]), az = Math.abs(n[i * 3 + 2]);
      if (ay >= ax && ay >= az) { u[i * 2] = p[i * 3]; u[i * 2 + 1] = p[i * 3 + 2]; }
      else if (ax >= az) { u[i * 2] = p[i * 3 + 2]; u[i * 2 + 1] = p[i * 3 + 1]; }
      else { u[i * 2] = p[i * 3]; u[i * 2 + 1] = p[i * 3 + 1]; }
    }
    g.setAttribute('uv', new T.BufferAttribute(u, 2));
  }
  function uvHolz(g, achse, r) {
    var a = { x: 0, y: 1, z: 2 }[achse], b = (a + 1) % 3, cc = (a + 2) % 3, ou = r() * 7, ov = r() * 3;
    var p = g.attributes.position.array, n = g.attributes.normal.array, c = p.length / 3, u = new Float32Array(c * 2);
    for (var i = 0; i < c; i++) {
      if (Math.abs(n[i * 3 + a]) > 0.7) { u[i * 2] = p[i * 3 + b] + ou; u[i * 2 + 1] = p[i * 3 + cc] + ov; }
      else if (Math.abs(n[i * 3 + b]) > Math.abs(n[i * 3 + cc])) { u[i * 2] = p[i * 3 + a] + ou; u[i * 2 + 1] = p[i * 3 + cc] + ov; }
      else { u[i * 2] = p[i * 3 + a] + ou; u[i * 2 + 1] = p[i * 3 + b] + ov; }
    }
    g.setAttribute('uv', new T.BufferAttribute(u, 2));
  }

  /* ---------- Sammler: echte Körper, Verdecker und Planlinien in einem Durchgang ---------- */
  var WEISS = [1, 1, 1];
  function Bau(seed) {
    this.buf = {}; this.linien = { k: [], f: [], v: [], m: [], g: [] }; this.verd = []; this.marken = []; this.P = new T.Matrix4();
    this.r = zufall(seed || 1); this.holzteile = 0;
  }
  Bau.prototype.mit = function (M, fn) { var alt = this.P; this.P = alt.clone().multiply(M); fn.call(this); this.P = alt; };
  Bau.prototype.teil = function (geo, stoff, M, o) {
    o = o || {};
    var g = geo.index ? geo.toNonIndexed() : geo;
    if (o.uv === 'holz') uvHolz(g, o.achse || 'y', this.r);
    var W = M ? this.P.clone().multiply(M) : this.P;
    g.applyMatrix4(W);
    if (o.uv !== 'holz' && o.uv !== false) uvWelt(g);
    var Pp = g.attributes.position.array, N = g.attributes.normal.array, U = g.attributes.uv ? g.attributes.uv.array : null, C = g.attributes.color ? g.attributes.color.array : null;
    var b = this.buf[stoff] || (this.buf[stoff] = { p: [], n: [], u: [], c: [] }), f = o.farbe || WEISS, c = Pp.length / 3, i;
    for (i = 0; i < c; i++) {
      b.p.push(Pp[i * 3], Pp[i * 3 + 1], Pp[i * 3 + 2]); b.n.push(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]);
      b.u.push(U ? U[i * 2] : 0, U ? U[i * 2 + 1] : 0);
      if (C) b.c.push(C[i * 3], C[i * 3 + 1], C[i * 3 + 2]); else b.c.push(f[0], f[1], f[2]);
    }
    if (o.linie) {
      var E = new T.EdgesGeometry(g, o.winkel || 28).attributes.position.array, L = this.linien[o.linie];
      for (i = 0; i < E.length; i += 6) {
        if (o.filter && !o.filter(E[i], E[i + 1], E[i + 2], E[i + 3], E[i + 4], E[i + 5])) continue;
        L.push(E[i], E[i + 1], E[i + 2], E[i + 3], E[i + 4], E[i + 5]);
      }
    }
    if (o.verdecker !== false) { var V = this.verd; for (i = 0; i < Pp.length; i++) V.push(Pp[i]); }
    if (o.zaehlt) this.holzteile++;
    return this;
  };
  Bau.prototype.box = function (w, h, d, x, y, z, stoff, o) { o = o || {}; return this.teil(new T.BoxGeometry(w, h, d), stoff, M4(x, y, z, o.rx, o.ry, o.rz), o); };
  Bau.prototype.holz = function (w, h, d, x, y, z, o) {
    o = o || {}; o.uv = 'holz'; if (!o.achse) o.achse = (w >= h && w >= d) ? 'x' : (h >= d ? 'y' : 'z');
    if (o.linie === undefined) o.linie = 'k'; if (o.linie === false) o.linie = null;
    if (!o.farbe) { var t = 0.86 + this.r() * 0.2; o.farbe = [t * (o.ton ? o.ton[0] : 1), t * (o.ton ? o.ton[1] : 1), t * (o.ton ? o.ton[2] : 1)]; }
    if (o.zaehlt === undefined) o.zaehlt = true;
    return this.box(w, h, d, x, y, z, 'holz', o);
  };
  Bau.prototype.platte = function (punkte, loecher, tiefe) {
    var s = new T.Shape(punkte.map(function (p) { return new T.Vector2(p[0], p[1]); }));
    (loecher || []).forEach(function (l) { s.holes.push(new T.Path(l.map(function (p) { return new T.Vector2(p[0], p[1]); }))); });
    return new T.ExtrudeGeometry(s, { depth: tiefe, bevelEnabled: false, curveSegments: 4 });
  };
  Bau.prototype.linie = function (kl, a, b) { var A = new T.Vector3(a[0], a[1], a[2]).applyMatrix4(this.P), B = new T.Vector3(b[0], b[1], b[2]).applyMatrix4(this.P); this.linien[kl].push(A.x, A.y, A.z, B.x, B.y, B.z); };
  Bau.prototype.zug = function (kl, pts, zu) { for (var i = 0; i < pts.length - 1; i++) this.linie(kl, pts[i], pts[i + 1]); if (zu) this.linie(kl, pts[pts.length - 1], pts[0]); };
  Bau.prototype.kreis = function (kl, x, y, z, r, n) { var p = []; n = n || 40; for (var i = 0; i < n; i++) p.push([x + r * Math.cos(i / n * 6.2832), y, z + r * Math.sin(i / n * 6.2832)]); this.zug(kl, p, true); };
  function de(m) { return m.toFixed(2).replace('.', ','); }
  BP.de = de;
  /* Maßkette: misst wirklich von a nach b (Weltpunkte), Linie um "aus" versetzt */
  Bau.prototype.mass = function (a, b, aus, text) {
    var A = new T.Vector3(a[0], a[1], a[2]), B = new T.Vector3(b[0], b[1], b[2]), O = new T.Vector3(aus[0], aus[1], aus[2]);
    var A2 = A.clone().add(O), B2 = B.clone().add(O), d = B.clone().sub(A), l = d.length(); d.normalize();
    var on = O.clone().normalize(), ue = 0.28, lu = 0.25;
    var L = this.linien.m, self = this;
    function seg(p, q) { L.push(p.x, p.y, p.z, q.x, q.y, q.z); }
    seg(A2.clone().addScaledVector(d, -ue), B2.clone().addScaledVector(d, ue));
    seg(A.clone().addScaledVector(on, lu), A2.clone().addScaledVector(on, ue)); seg(B.clone().addScaledVector(on, lu), B2.clone().addScaledVector(on, ue));
    var t = d.clone().add(on).normalize().multiplyScalar(0.24);
    [A2, B2].forEach(function (p) { self.linien.k.push(p.x - t.x, p.y - t.y, p.z - t.z, p.x + t.x, p.y + t.y, p.z + t.z); });
    this.marken.push({ a: A2, b: B2, text: text || de(l), art: 'mass' });
    return l;
  };
  Bau.prototype.marke = function (p, text, art) { this.marken.push({ a: new T.Vector3(p[0], p[1], p[2]), text: text, art: art || 'punkt' }); };
  Bau.prototype.fertig = function () {
    var S = BP.stoffe(), gr = new T.Group(), k;
    for (k in this.buf) {
      var b = this.buf[k], g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(b.n, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(b.u, 2)); g.setAttribute('color', new T.Float32BufferAttribute(b.c, 3));
      var m = new T.Mesh(g, S[k]); m.castShadow = true; m.receiveShadow = true; m.name = k; gr.add(m);
    }
    var vg = new T.BufferGeometry(); vg.setAttribute('position', new T.Float32BufferAttribute(this.verd, 3)); vg.computeVertexNormals();
    return { real: gr, verdecker: vg, linien: this.linien, marken: this.marken, holzteile: this.holzteile };
  };
  BP.Bau = Bau;

  /* ---------- Bauteile ---------- */
  var LAERCHE = [1.0, 0.93, 0.84], EICHE = [0.82, 0.7, 0.56];

  /* Fenster: lokaler Rahmen x nach rechts, y hoch, z nach außen; Ursprung = Außenkante Wand, Unterkante Mitte */
  function fenster(B, M, xc, y0, w, h, o) {
    o = o || {};
    var n = o.fluegel || (w > 1.9 ? 3 : (w > 1.05 ? 2 : 1)), tf = o.tiefe || 0.14, rb = 0.06, i;
    B.mit(M.clone().multiply(M4(xc, y0, 0)), function () {
      var z = -tf - 0.035;
      this.box(rb, h, 0.07, -w / 2 + rb / 2, h / 2, z, 'rahmen', { linie: 'k' }); this.box(rb, h, 0.07, w / 2 - rb / 2, h / 2, z, 'rahmen', { linie: 'k' });
      this.box(w - 2 * rb, rb, 0.07, 0, h - rb / 2, z, 'rahmen', { linie: 'k' }); this.box(w - 2 * rb, rb, 0.07, 0, rb / 2, z, 'rahmen', { linie: 'k' });
      var iw = (w - 2 * rb) / n, ih = h - 2 * rb, fb = 0.05;
      for (i = 0; i < n; i++) {
        var cx = -w / 2 + rb + iw * (i + 0.5), cy = rb + ih / 2;
        this.box(fb, ih, 0.055, cx - iw / 2 + fb / 2, cy, z + 0.012, 'rahmen', { linie: 'f' }); this.box(fb, ih, 0.055, cx + iw / 2 - fb / 2, cy, z + 0.012, 'rahmen', { linie: 'f' });
        this.box(iw - 2 * fb, fb, 0.055, cx, rb + ih - fb / 2, z + 0.012, 'rahmen', { linie: 'f' }); this.box(iw - 2 * fb, fb, 0.055, cx, rb + fb / 2, z + 0.012, 'rahmen', { linie: 'f' });
        this.box(iw - 2 * fb, ih - 2 * fb, 0.012, cx, cy, z - 0.005, (o.warm === 'alle' || (o.warm && i === (o.warmNr || 0))) ? 'glasWarm' : 'glas', { linie: null });
      }
      if (!o.ohneBank) this.box(w + 0.1, 0.035, tf + 0.07, 0, -0.012, -tf / 2 + 0.02, 'stein', { linie: 'k', rx: 0.07 });
    });
  }
  function tuer(B, M, xc, y0, w, h, o) {
    o = o || {};
    var tf = 0.14, rb = 0.07, sw = o.seitenteil || 0;
    B.mit(M.clone().multiply(M4(xc, y0, 0)), function () {
      var z = -tf - 0.035, bw = w - sw;
      this.box(rb, h, 0.08, -w / 2 + rb / 2, h / 2, z, 'rahmen', { linie: 'k' }); this.box(rb, h, 0.08, w / 2 - rb / 2, h / 2, z, 'rahmen', { linie: 'k' });
      this.box(w - 2 * rb, rb, 0.08, 0, h - rb / 2, z, 'rahmen', { linie: 'k' });
      var tw = bw - rb - (sw ? rb / 2 : rb), tx = -w / 2 + rb + tw / 2;
      this.holz(tw, h - rb - 0.02, 0.06, tx, (h - rb) / 2 + 0.01, z + 0.01, { achse: 'y', farbe: [0.8, 0.66, 0.5], zaehlt: false });
      for (var i = 1; i < 5; i++) this.box(0.012, h - rb - 0.3, 0.01, tx - tw / 2 + tw * i / 5, (h - rb) / 2, z + 0.042, 'rahmen', { linie: 'f' });
      this.box(0.03, 0.5, 0.05, tx + tw / 2 - 0.1, 1.15, z + 0.07, 'zink', { linie: 'f' });
      if (sw) { this.box(rb, h - rb, 0.08, -w / 2 + bw, (h - rb) / 2, z, 'rahmen', { linie: 'k' }); this.box(sw - rb * 1.5, h - rb - 0.12, 0.012, w / 2 - rb - (sw - rb * 1.5) / 2, (h - rb) / 2 + 0.02, z, 'glasWarm', {}); }
    });
  }

  /* Ziegelfläche mit echten Wellen und Stufen, in Dach-Koordinaten: x entlang First, y aus der Fläche, z die Fläche hinunter */
  function ziegelflaeche(u0, u1, v0, v1, r) {
    var p = 0.30, len = 0.365, nt = Math.round((u1 - u0) / p), nr = Math.round((v1 - v0) / len), S = 6, A = 0.042, H = 0.046, n0 = 0.265;
    p = (u1 - u0) / nt; len = (v1 - v0) / nr;
    var P = [], N = [], C = [], pal = [[0.45, 0.135, 0.075], [0.43, 0.125, 0.07], [0.47, 0.145, 0.08], [0.41, 0.12, 0.07], [0.46, 0.14, 0.082], [0.49, 0.155, 0.085]];
    function prof(t) { var c = 0.5 + 0.5 * Math.cos(6.2832 * t); return A * c * c; }
    function dprof(t) { var c = 0.5 + 0.5 * Math.cos(6.2832 * t); return A * 2 * c * (-0.5 * 6.2832 * Math.sin(6.2832 * t)) / p; }
    var farben = [];
    for (var a = 0; a < nt * nr; a++) { var f = pal[Math.floor(r() * pal.length)], t = 0.93 + r() * 0.14; farben.push([f[0] * t, f[1] * t, f[2] * t]); }
    function v(x, y, z, nx, ny, nz, col) { P.push(x, y, z); var l = Math.sqrt(nx * nx + ny * ny + nz * nz); N.push(nx / l, ny / l, nz / l); C.push(col[0], col[1], col[2]); }
    for (var rI = 0; rI < nr; rI++) {
      var vt = v0 + rI * len, vb = vt + len;
      for (var j = 0; j < nt * S; j++) {
        var col = farben[rI * nt + Math.floor(j / S)], t0 = (j % S) / S, t1 = t0 + 1 / S, ua = u0 + j * p / S, ub = ua + p / S;
        var ha = prof(t0), hb = prof(t1), da = -dprof(t0), db = -dprof(t1), dv = -H / len;
        v(ua, n0 + ha, vt, da, 1, dv, col); v(ua, n0 + ha + H, vb, da, 1, dv, col); v(ub, n0 + hb + H, vb, db, 1, dv, col);
        v(ua, n0 + ha, vt, da, 1, dv, col); v(ub, n0 + hb + H, vb, db, 1, dv, col); v(ub, n0 + hb, vt, db, 1, dv, col);
        var dk = [col[0] * 0.6, col[1] * 0.6, col[2] * 0.6];
        v(ua, n0 + ha + H, vb, 0, 0.2, 1, dk); v(ua, n0 + ha - 0.01, vb, 0, 0.2, 1, dk); v(ub, n0 + hb - 0.01, vb, 0, 0.2, 1, dk);
        v(ua, n0 + ha + H, vb, 0, 0.2, 1, dk); v(ub, n0 + hb - 0.01, vb, 0, 0.2, 1, dk); v(ub, n0 + hb + H, vb, 0, 0.2, 1, dk);
      }
    }
    var g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3));
    return { geo: g, reihen: nr, len: len };
  }

  /* Carport: x0..x0+B, z0..z0+D */
  function carport(B, x0, z0, Bb, D, o) {
    o = o || {};
    var ph = 2.3, ps = 0.14, xr = [x0 + 0.25, x0 + Bb - 0.25], zr = [z0 + 0.35, z0 + D / 2, z0 + D - 0.35], i, j;
    if (Bb > 5) xr = [x0 + 0.25, x0 + Bb / 2, x0 + Bb - 0.25];
    xr.forEach(function (x) {
      zr.forEach(function (z, zi) {
        B.box(0.16, 0.1, 0.16, x, 0.05, z, 'zink', { linie: 'f' });
        B.holz(ps, ph - 0.1, ps, x, 0.1 + (ph - 0.1) / 2, z, { ton: LAERCHE });
        [-1, 1].forEach(function (s) {
          if ((zi === 0 && s < 0) || (zi === zr.length - 1 && s > 0)) return;
          B.holz(0.1, 0.84, 0.1, x, ph - 0.3, z + s * 0.3, { ton: LAERCHE, rx: s * 45 * RAD });
        });
      });
      B.holz(ps, 0.22, D, x, ph + 0.11, z0 + D / 2, { ton: LAERCHE });
    });
    var ns = Math.round(D / 0.72), ds = (D - 0.16) / ns;
    for (i = 0; i <= ns; i++) B.holz(Bb + 0.4, 0.16, 0.08, x0 + Bb / 2, ph + 0.30, z0 + 0.08 + i * ds, { ton: LAERCHE });
    var yd = ph + 0.38;
    B.holz(Bb + 0.46, 0.028, D + 0.06, x0 + Bb / 2, yd + 0.014, z0 + D / 2, { ton: [0.95, 0.9, 0.82], linie: false, achse: 'z' });
    B.box(Bb + 0.38, 0.05, D - 0.02, x0 + Bb / 2, yd + 0.045, z0 + D / 2, 'kies', { linie: null });
    B.box(Bb + 0.1, 0.07, D - 0.3, x0 + Bb / 2, yd + 0.062, z0 + D / 2, 'sedum', { linie: 'f' });
    var bl = [0.86, 0.8, 0.72];
    B.holz(Bb + 0.52, 0.27, 0.03, x0 + Bb / 2, yd - 0.02, z0 - 0.015, { ton: bl }); B.holz(Bb + 0.52, 0.27, 0.03, x0 + Bb / 2, yd - 0.02, z0 + D + 0.015, { ton: bl });
    B.holz(0.03, 0.27, D + 0.06, x0 - 0.245, yd - 0.02, z0 + D / 2, { ton: bl }); B.holz(0.03, 0.27, D + 0.06, x0 + Bb + 0.245, yd - 0.02, z0 + D / 2, { ton: bl });
    B.box(Bb + 0.56, 0.018, 0.07, x0 + Bb / 2, yd + 0.124, z0 - 0.015, 'blech', { linie: 'f' }); B.box(Bb + 0.56, 0.018, 0.07, x0 + Bb / 2, yd + 0.124, z0 + D + 0.015, 'blech', { linie: 'f' });
    B.box(0.07, 0.018, D + 0.1, x0 - 0.245, yd + 0.124, z0 + D / 2, 'blech', { linie: 'f' }); B.box(0.07, 0.018, D + 0.1, x0 + Bb + 0.245, yd + 0.124, z0 + D / 2, 'blech', { linie: 'f' });
    /* Lamellenwand hinten und halbe Seite */
    var la = [0.9, 0.84, 0.76];
    for (j = 0; j < 20; j++) {
      B.holz(Bb - 0.5 - ps, 0.07, 0.026, x0 + Bb / 2, 0.2 + j * 0.105, zr[0], { ton: la, linie: 'f' });
      if (o.seite !== false) B.holz(0.026, 0.07, zr[1] - zr[0] - ps, xr[xr.length - 1], 0.2 + j * 0.105, (zr[0] + zr[1]) / 2, { ton: la, linie: 'f' });
    }
    return { xr: xr, zr: zr, hoehe: yd + 0.13 };
  }

  function baum(B, x, z, r, h, seed) {
    var rr = zufall(seed);
    B.teil(new T.CylinderGeometry(r * 0.07, r * 0.11, h, 8), 'stamm', M4(x, h / 2, z), { verdecker: false });
    for (var i = 0; i < 7; i++) {
      var g = new T.IcosahedronGeometry(r * (0.5 + rr() * 0.28), 3), p = g.attributes.position.array, col = new Float32Array(p.length), q;
      for (q = 0; q < p.length; q += 3) {
        var s = 1 + 0.09 * Math.sin(p[q] * 5.1 + i) * Math.cos(p[q + 1] * 4.3) + 0.06 * Math.sin(p[q + 2] * 7.7 + i * 2);
        p[q] *= s; p[q + 1] *= s * 0.9; p[q + 2] *= s;
      }
      g.computeVertexNormals();
      var ox = (rr() - 0.5) * r * 1.1, oy = h + r * 0.35 + (rr() - 0.3) * r * 0.7, oz = (rr() - 0.5) * r * 1.1, tt = 0.82 + rr() * 0.3;
      for (q = 0; q < p.length; q += 3) { var hell = 0.6 + 0.32 * Math.max(0, p[q + 1] / r + 0.3); col[q] = tt * hell; col[q + 1] = tt * hell; col[q + 2] = tt * hell * 0.9; }
      g.setAttribute('color', new T.BufferAttribute(col, 3));
      B.teil(g, 'laub', M4(x + ox, oy, z + oz), { verdecker: false });
    }
    B.kreis('f', x, 0.02, z, r * 1.05, 48); B.kreis('f', x, 0.02, z, r * 0.12, 12);
    B.linie('f', [x - r * 0.3, 0.02, z], [x + r * 0.3, 0.02, z]); B.linie('f', [x, 0.02, z - r * 0.3], [x, 0.02, z + r * 0.3]);
  }
  function hecke(B, x, y, z, w, h, d) {
    var g = new T.BoxGeometry(w, h, d, Math.max(2, Math.round(w / 0.3)), Math.max(2, Math.round(h / 0.3)), Math.max(2, Math.round(d / 0.3))).toNonIndexed();
    var p = g.attributes.position.array, col = new Float32Array(p.length);
    for (var q = 0; q < p.length; q += 3) {
      var s = 0.035 * (Math.sin(p[q] * 6.3 + p[q + 1] * 3.1) + Math.sin(p[q + 2] * 5.7 + p[q + 1] * 4.4) + Math.sin((p[q] + p[q + 2]) * 9.1));
      p[q] += Math.sign(p[q]) * (Math.abs(p[q]) > w / 2 - 0.01 ? s : 0); p[q + 1] += (p[q + 1] > h / 2 - 0.01 ? s : 0); p[q + 2] += Math.sign(p[q + 2]) * (Math.abs(p[q + 2]) > d / 2 - 0.01 ? s : 0);
      var t = 0.7 + 0.3 * (p[q + 1] / h + 0.5) + s * 2; col[q] = t; col[q + 1] = t; col[q + 2] = t * 0.92;
    }
    g.computeVertexNormals(); g.setAttribute('color', new T.BufferAttribute(col, 3));
    B.teil(g, 'hecke', M4(x, y + h / 2, z), { verdecker: false });
    var e = new T.EdgesGeometry(new T.BoxGeometry(w, h, d)).attributes.position.array;
    for (var i = 0; i < e.length; i += 6) B.linie('f', [e[i] + x, e[i + 1] + y + h / 2, e[i + 2] + z], [e[i + 3] + x, e[i + 4] + y + h / 2, e[i + 5] + z]);
  }

  /* ---------- Das Haus ---------- */
  BP.haus = function (o) {
    o = o || {};
    var B = new Bau(4), a = 40 * RAD, ta = Math.tan(a), ca = Math.cos(a), i;
    var HL = 5, HT = 4, WH = 3.4, SO = 0.35, WD = 0.3, WT = WH + 0.2 / ca;         // halbe Länge, halbe Tiefe, Wandhöhe, Sockel, Wanddicke, Wandoberkante
    var Yf = WH + HT * ta, UE = 0.6, OG = 0.45, ve = (HT + UE) / ca;               // Sparrenunterkante am First, Überstand Traufe, Ortgang, Sparrenlänge
    var SEITE = { vorn: M4(0, 0, HT), hinten: M4(0, 0, -HT, 0, Math.PI), rechts: M4(HL, 0, 0, 0, Math.PI / 2), links: M4(-HL, 0, 0, 0, -Math.PI / 2) };
    function naht(ax, ay, az, bx, by, bz) { return !(Math.abs(Math.abs(ax) - (HL - WD)) < 0.002 && Math.abs(Math.abs(bx) - (HL - WD)) < 0.002); }

    /* Sockel */
    B.box(HL * 2 - 0.04, SO, HT * 2 - 0.04, 0, SO / 2, 0, 'klinker', { linie: 'k' });

    /* Wände mit Öffnungen */
    function wand(seite, halb, giebel, oeff) {
      var pts = [[-halb, SO], [halb, SO], [halb, WT]];
      if (giebel) pts.push([0, WT + HT * ta]);
      pts.push([-halb, WT]);
      var loecher = oeff.map(function (f) { return [[f.x - f.w / 2, f.y], [f.x + f.w / 2, f.y], [f.x + f.w / 2, f.y + f.h], [f.x - f.w / 2, f.y + f.h]]; });
      B.teil(B.platte(pts, loecher, WD), 'putz', SEITE[seite].clone().multiply(M4(0, 0, -WD)), { linie: 'k', filter: naht });
      oeff.forEach(function (f) { (f.tuer ? tuer : fenster)(B, SEITE[seite], f.x, f.y, f.w, f.h, f); });
    }
    var FV = [{ x: -2.9, y: 1.1, w: 2.3, h: 1.5, warm: true, warmNr: 1 }, { x: 0.25, y: SO, w: 1.55, h: 2.25, tuer: true, seitenteil: 0.45 }, { x: 3.0, y: 1.1, w: 1.5, h: 1.5 }];
    var FH = [{ x: -3.0, y: 1.2, w: 1.4, h: 1.4 }, { x: 0, y: 1.2, w: 1.4, h: 1.4 }, { x: 3.0, y: 1.6, w: 1.0, h: 1.0, fluegel: 1 }];
    var FR = [{ x: 0.9, y: SO, w: 1.0, h: 2.12, tuer: true }, { x: 0, y: 4.25, w: 1.45, h: 1.3 }];
    var FL = [{ x: 0.3, y: SO, w: 2.9, h: 2.25, fluegel: 2, warm: 'alle', ohneBank: true }, { x: 0, y: 4.25, w: 1.45, h: 1.3, warm: true }];
    wand('vorn', HL - WD, false, FV); wand('hinten', HL - WD, false, FH); wand('rechts', HT, true, FR); wand('links', HT, true, FL);

    /* Giebel: senkrechte Lärchenschalung, Fenster ausgespart */
    ['rechts', 'links'].forEach(function (seite) {
      var F = (seite === 'rechts' ? FR : FL)[1];
      B.mit(SEITE[seite], function () {
        var y0 = WH - 0.04, pb = 0.145;
        function yr(x) { return WT + (HT - Math.abs(x)) * ta - 0.015; }
        for (var k = -28; k < 28; k++) {
          var xa = Math.max(-HT + 0.01, k * pb + 0.011), xb = Math.min(HT - 0.01, (k + 1) * pb - 0.011); if (xb - xa < 0.03) continue;
          var t = 0.72 + this.r() * 0.3, col = [t, t * 0.9, t * 0.78], inF = xb > F.x - F.w / 2 - 0.06 && xa < F.x + F.w / 2 + 0.06;
          var stuecke = inF ? [[y0, F.y - 0.07, false], [F.y + F.h + 0.07, null, true]] : [[y0, null, true]];
          for (var q = 0; q < stuecke.length; q++) {
            var st = stuecke[q], pts = st[2] ? [[xa, st[0]], [xb, st[0]], [xb, yr(xb)], [xa, yr(xa)]] : [[xa, st[0]], [xb, st[0]], [xb, st[1]], [xa, st[1]]];
            if (pts[2][1] - pts[1][1] < 0.02 && pts[3][1] - pts[0][1] < 0.02) continue;
            this.teil(this.platte(pts, null, 0.024), 'holz', M4(0, 0, 0.02), { uv: 'holz', achse: 'y', farbe: col, linie: 'f', zaehlt: true });
          }
        }
        this.holz(HT * 2 - 0.02, 0.05, 0.07, 0, y0 - 0.02, 0.035, { ton: LAERCHE });
        var fw = F.w + 0.12, fh = F.h + 0.12;
        this.holz(fw + 0.1, 0.06, 0.07, F.x, F.y - 0.04, 0.035, { ton: LAERCHE }); this.holz(fw + 0.1, 0.06, 0.07, F.x, F.y + F.h + 0.04, 0.035, { ton: LAERCHE });
        this.holz(0.06, fh, 0.07, F.x - F.w / 2 - 0.04, F.y + F.h / 2, 0.035, { ton: LAERCHE }); this.holz(0.06, fh, 0.07, F.x + F.w / 2 + 0.04, F.y + F.h / 2, 0.035, { ton: LAERCHE });
      });
    });

    /* Dach: Sparren, Schalung, Ziegel, Ortgang, Traufe, Rinne */
    var DACH = { 1: M4(0, Yf, 0, a), '-1': M4(0, Yf, 0).multiply(M4(0, 0, 0, 0, Math.PI)).multiply(M4(0, 0, 0, a)) };
    var nSp = 15, uA = -(HL + OG - 0.07), dSp = (2 * (HL + OG - 0.07)) / (nSp - 1), kehlY = Yf - 1.35;
    [1, -1].forEach(function (sd) {
      B.mit(DACH[sd], function () {
        var self = this;
        for (var k = 0; k < nSp; k++) {
          var u = uA + k * dSp;
          this.holz(0.08, 0.2, ve, u, 0.1, ve / 2, { ton: LAERCHE, linie: o.dz ? 'k' : 'f', achse: 'z' });
          this.linie('v', [u, 0.1, 0.05], [u, 0.1, HT / ca]);
        }
        this.holz(2 * (HL + OG), 0.03, ve + 0.01, 0, 0.215, ve / 2, { ton: [0.98, 0.93, 0.86], linie: o.dz ? false : 'k', verdecker: !o.dz, achse: 'x', zaehlt: false });
        this.holz(2 * (HL + OG), 0.23, 0.03, 0, 0.115, ve + 0.015, { ton: LAERCHE, achse: 'x' });
        var zf = ziegelflaeche(-(HL + OG), HL + OG, 0.03, ve + 0.07, this.r);
        this.teil(zf.geo, 'ziegel', null, { uv: false, linie: null, verdecker: false });
        /* Verdecker und Planlinien für die Ziegelfläche: glatte Ebene, Reihen als feine Linien */
        var e = new T.PlaneGeometry(2 * (HL + OG), ve + 0.04); e.rotateX(-Math.PI / 2); e.translate(0, 0.30, (ve + 0.1) / 2);
        var ev = e.toNonIndexed(); ev.applyMatrix4(this.P); var ep = ev.attributes.position.array; if (!o.dz) for (var q = 0; q < ep.length; q++) B.verd.push(ep[q]);
        this.zug(o.dz ? 'g' : 'k', [[-(HL + OG), 0.33, 0.03], [HL + OG, 0.33, 0.03], [HL + OG, 0.33, ve + 0.07], [-(HL + OG), 0.33, ve + 0.07]], true);
        if (!o.dz) for (var rI = 1; rI < zf.reihen; rI++) this.linie('f', [-(HL + OG), 0.325, 0.03 + rI * zf.len], [HL + OG, 0.325, 0.03 + rI * zf.len]);
        [-1, 1].forEach(function (e2) { self.holz(0.03, 0.2, ve + 0.09, e2 * (HL + OG + 0.015), 0.24, (ve + 0.09) / 2, { ton: LAERCHE, achse: 'z' }); });
        this.box(2 * (HL + OG), 0.05, 0.05, 0, 0.255, ve + 0.03, 'blech', { linie: null });
      });
      /* Rinne und Fallrohr */
      var ry = WH - UE * ta + 0.23 * ca - 0.06, rz = sd * (HT + UE + 0.2);
      var rg = new T.CylinderGeometry(0.085, 0.085, 2 * (HL + OG) + 0.06, 14, 1, true, Math.PI, Math.PI); rg.rotateZ(Math.PI / 2);
      B.teil(rg, 'zink', M4(0, ry, rz), { linie: 'k', verdecker: false });
      var fx = sd * -(HL - 0.25);
      B.teil(new T.CylinderGeometry(0.045, 0.045, ry - 0.5, 10), 'zink', M4(fx, (ry - 0.5) / 2 + 0.08, sd * (HT + 0.07)), { linie: 'f', winkel: 60 });
      var kl = Math.sqrt(0.5 * 0.5 + Math.pow(UE + 0.13, 2));
      B.teil(new T.CylinderGeometry(0.045, 0.045, kl, 10), 'zink', M4(fx, ry - 0.3, sd * (HT + 0.07 + (UE + 0.13) / 2), sd * Math.atan2(UE + 0.13, 0.5)), { linie: null });
    });
    if (o.dz) {   /* Seite 2: der Dachstuhl ist im Plan offen zu sehen (Kehlbalken, Pfetten, Stuhlsäulen, Balkenlage) */
      var zp = (Yf - kehlY) / ta + 0.02;
      for (i = 0; i < nSp; i++) { var ud = uA + i * dSp; if (Math.abs(ud) > HL - 0.2) continue; B.holz(0.06, 0.16, 2 * zp + 0.3, ud + 0.07, kehlY - 0.09, 0, { ton: LAERCHE, achse: 'z' }); B.holz(0.08, 0.2, 2 * HT - 0.1, ud, WH - 0.12, 0, { ton: LAERCHE, achse: 'z', linie: 'f' }); }
      [-1, 1].forEach(function (s2) { B.holz(2 * HL - 0.4, 0.2, 0.12, 0, kehlY - 0.27, s2 * zp, { ton: LAERCHE }); [-3.2, 0, 3.2].forEach(function (px) { B.holz(0.12, kehlY - 0.37 - WH, 0.12, px, (kehlY - 0.37 + WH) / 2, s2 * zp, { ton: LAERCHE }); }); });
      B.holz(2 * HL + 0.6, 0.22, 0.12, 0, Yf - 0.17, 0, { ton: LAERCHE });
    }
    /* Kehlbalken und Firstpfette: im Plan gestrichelt zu sehen */
    for (i = 0; i < nSp; i++) { var uk = uA + i * dSp; if (Math.abs(uk) < HL - 0.2) B.linie('v', [uk, kehlY, -(Yf - kehlY) / ta], [uk, kehlY, (Yf - kehlY) / ta]); }
    B.linie('v', [-HL, Yf - 0.1, 0], [HL, Yf - 0.1, 0]);
    /* First */
    var Yt = Yf + 0.30 / ca, nF = 27, lf = (2 * (HL + OG)) / nF;
    for (i = 0; i < nF; i++) {
      var fg = new T.CylinderGeometry(0.125, 0.15, lf + 0.04, 12, 1, false, -Math.PI / 2, Math.PI); fg.rotateZ(-Math.PI / 2);
      var tt = 0.4 + B.r() * 0.1;
      B.teil(fg, 'ziegel', M4(-(HL + OG) + lf * (i + 0.5), Yt - 0.07, 0, -Math.PI / 2), { uv: false, farbe: [tt, tt * 0.32, tt * 0.19], linie: 'f', winkel: 50, verdecker: false });
    }
    B.linie('k', [-(HL + OG), Yt + 0.07, 0], [HL + OG, Yt + 0.07, 0]);
    function yDach(z) { return Yt - Math.abs(z) * ta; }

    /* Schleppgaube vorn */
    (function () {
      var xc = -2.6, w = 2.7, zf = 2.95, hd = 1.32, td = Math.tan(9 * RAD), yb = yDach(zf), L = hd / (ta - td), wd = 0.14;
      var fw = w - 0.5, fh = hd - 0.42, fy = 0.26;
      B.teil(B.platte([[-w / 2, -0.25], [w / 2, -0.25], [w / 2, hd], [-w / 2, hd]], [[[-fw / 2, fy], [fw / 2, fy], [fw / 2, fy + fh], [-fw / 2, fy + fh]]], wd), 'blech', M4(xc, yb, zf - wd), { linie: 'k' });
      fenster(B, M4(xc, yb, zf), 0, fy, fw, fh, { fluegel: 3, tiefe: 0.06, warm: true, warmNr: 0 });
      [xc - w / 2, xc + w / 2 - wd].forEach(function (x) { B.teil(B.platte([[0, -0.3], [L + 0.15, (L + 0.15) * ta - 0.3], [L, L * ta], [0, hd]], null, wd), 'blech', M4(x, yb, zf, 0, Math.PI / 2), { linie: 'k' }); });
      var Ld = (L + 0.42) / Math.cos(9 * RAD), sm = (L - 0.32) / 2;
      B.mit(M4(xc, yb + hd + sm * td + 0.045, zf - sm, 9 * RAD), function () {
        this.box(w + 0.36, 0.08, Ld, 0, 0, 0, 'zink', { linie: 'k' });
        for (var k = -3; k <= 3; k++) this.box(0.025, 0.04, Ld, k * (w + 0.3) / 6.2, 0.055, 0, 'zink', { linie: 'f' });
        this.holz(w + 0.36, 0.1, 0.03, 0, -0.03, Ld / 2 + 0.015, { ton: LAERCHE, zaehlt: false });
      });
    })();
    /* Dachfenster vorn */
    B.mit(DACH[1], function () {
      this.box(1.02, 0.06, 1.5, 2.7, 0.31, 2.75, 'blech', { linie: 'k' }); this.box(0.86, 0.09, 1.34, 2.7, 0.335, 2.75, 'rahmen', { linie: 'f' }); this.box(0.72, 0.02, 1.2, 2.7, 0.385, 2.75, 'glas', {});
    });
    /* Sonnenstrom auf der Rückseite */
    B.mit(DACH[-1], function () {
      for (var k = 0; k < 6; k++) { var u = -3.2 + k * 1.08; this.box(1.04, 0.04, 1.74, u, 0.37, 2.2, 'rahmen', { linie: 'f' }); this.box(0.98, 0.012, 1.68, u, 0.394, 2.2, 'pv', {}); }
    });
    /* Schornstein */
    (function () {
      var x = 3.3, z = -1.15, yu = yDach(1.5) - 0.3, yo = Yt + 0.75;
      B.box(0.62, yo - yu, 0.62, x, (yo + yu) / 2, z, 'klinker', { linie: 'k' }); B.box(0.76, 0.07, 0.76, x, yo + 0.035, z, 'stein', { linie: 'k' });
      B.teil(new T.CylinderGeometry(0.11, 0.11, 0.32, 14), 'zink', M4(x, yo + 0.22, z), { linie: 'f', winkel: 60 });
    })();

    /* Eingang: Stufen und Vordach vom Zimmerer */
    B.box(2.3, 0.175, 1.2, 0.25, 0.0875, HT + 0.6, 'stein', { linie: 'k' }); B.box(1.9, 0.175, 0.7, 0.25, 0.2625, HT + 0.35, 'stein', { linie: 'k' });
    B.mit(M4(0.25, 2.78, HT), function () {
      var self = this;
      [-0.85, 0.85].forEach(function (x) {
        self.holz(0.08, 0.12, 1.05, x, 0.0, 0.525, { ton: LAERCHE }); self.holz(0.08, 0.7, 0.08, x, -0.3, 0.04, { ton: LAERCHE });
        self.holz(0.07, 0.9, 0.07, x, -0.3, 0.36, { ton: LAERCHE, rx: 52 * RAD });
      });
      this.holz(2.0, 0.08, 0.1, 0, 0.1, 1.0, { ton: LAERCHE }); this.holz(2.0, 0.08, 0.1, 0, 0.1, 0.5, { ton: LAERCHE });
      this.box(2.2, 0.035, 1.22, 0, 0.19, 0.57, 'zink', { linie: 'k', rx: 0.06 });
    });

    /* Carport rechts am Giebel */
    var CB = 3.6, CD = 6.0, cz0 = -2.2;
    var cp = carport(B, HL, cz0, CB, CD, {});

    /* Grundstück */
    var G = o.grund || { x0: -8.9, x1: 9.5, z0: -6.5, z1: 8.3 };
    B.box(G.x1 - G.x0, 0.14, G.z1 - G.z0, (G.x0 + G.x1) / 2, -0.071, (G.z0 + G.z1) / 2, 'erde', { verdecker: false });
    var rg2 = new T.PlaneGeometry(G.x1 - G.x0, G.z1 - G.z0); rg2.rotateX(-Math.PI / 2);
    B.teil(rg2, 'rasen', M4((G.x0 + G.x1) / 2, 0.001, (G.z0 + G.z1) / 2), { verdecker: false });
    B.zug('g', [[G.x0, 0.01, G.z0], [G.x1, 0.01, G.z0], [G.x1, 0.01, G.z1], [G.x0, 0.01, G.z1]], true);
    /* Einfahrt, Weg, Terrasse */
    B.box(CB + 0.5, 0.03, G.z1 - cz0 + 0.3, HL + CB / 2, 0.012, (G.z1 + cz0 - 0.3) / 2, 'pflaster', { linie: 'f', verdecker: false });
    for (i = 0; i < 4; i++) B.box(1.1, 0.04, 0.6, 0.25, 0.015, HT + 1.6 + i * 0.75, 'stein', { linie: 'f', verdecker: false });
    for (i = 0; i < 30; i++) B.holz(3.3, 0.03, 0.135, -HL - 1.68, 0.15, -1.6 + i * 0.148, { ton: [0.9, 0.82, 0.72], linie: 'f', achse: 'x' });
    B.box(3.3, 0.13, 4.45, -HL - 1.68, 0.07, 0.55, 'erde', { linie: 'k', verdecker: false });
    /* Hecken, Bäume, Buchs */
    hecke(B, (G.x0 + G.x1) / 2, 0, G.z0 + 0.55, G.x1 - G.x0 - 0.5, 1.35, 0.75);
    hecke(B, G.x0 + 0.55, 0, (G.z0 + G.z1) / 2 + 0.6, 0.75, 1.35, G.z1 - G.z0 - 1.8);
    baum(B, -5.6, -4.4, 1.9, 2.5, 61); baum(B, 7.6, -4.6, 1.4, 2.0, 62); baum(B, -7.0, 6.2, 1.1, 1.6, 63);
    [[-1.2, HT + 0.55, 0.36], [1.75, HT + 0.5, 0.42], [-4.4, HT + 0.5, 0.3]].forEach(function (b, k) {
      var g = new T.IcosahedronGeometry(b[2], 3); g.scale(1, 0.9, 1);
      B.teil(g, 'hecke', M4(b[0], b[2] * 0.8, b[1]), { verdecker: false, farbe: [0.9 + k * 0.06, 1, 0.9] }); B.kreis('f', b[0], 0.02, b[1], b[2], 20);
    });

    /* Maßketten: messen die echten Abmessungen */
    var mz = G.z1 + 1.0, my = 0.0;
    B.mass([-HL, my, HT], [HL, my, HT], [0, 0, mz - HT]); B.mass([HL, my, HT], [HL + CB, my, HT], [0, 0, mz - HT]);
    B.mass([-HL, my, HT], [HL + CB, my, HT], [0, 0, mz - HT + 1.1]);
    B.mass([HL + CB, my, cz0 + CD], [HL + CB, my, cz0], [G.x1 - HL - CB + 1.0, 0, 0]);
    B.mass([-HL, my, HT], [-HL, my, -HT], [G.x0 + HL - 1.0, 0, 0]);
    B.mass([-HL - OG, 0, HT + UE + 0.4], [-HL - OG, Yt + 0.05, HT + UE + 0.4], [-1.3, 0, 0]);
    /* Schnittmarke A–A */
    var sx = -0.9; B.linie('g', [sx, 0.01, G.z0 - 0.6], [sx, 0.01, G.z1 + 0.5]);
    B.linien.k.push(sx, 0.01, G.z1 + 0.5, sx, 0.01, G.z1 - 0.5, sx, 0.01, G.z0 - 0.6, sx, 0.01, G.z0 + 0.4);
    B.linien.k.push(sx, 0.01, G.z1 + 0.5, sx + 0.7, 0.01, G.z1 + 0.5, sx, 0.01, G.z0 - 0.6, sx + 0.7, 0.01, G.z0 - 0.6);
    B.marke([sx + 0.35, 0.01, G.z1 + 1.0], 'A', 'schnitt'); B.marke([sx + 0.35, 0.01, G.z0 - 1.1], 'A', 'schnitt');

    var e = B.fertig(); e.ziel = new T.Vector3(1.2, 2.5, 0.6); e.lupe = new T.Vector3(4.9, 4.0, 2.4); e.start = new T.Vector3(-4.5, 2.2, 4.2);
    if (o.dz) { e.ziel.set(0.6, 3.0, 0.4); e.lupe.set(-0.6, 5.5, 2.3); e.start.set(5.5, 3.5, 3.5); }
    return e;
  };

  /* ---------- Nur der Carport (für die Station) ---------- */
  BP.carport = function (o) {
    var B = new Bau(8), Bb = o.breite || 4, D = o.tiefe || 6;
    var cp = carport(B, -Bb / 2, -D / 2, Bb, D, { seite: true });
    B.box(Bb + 1.6, 0.1, D + 2.2, 0, -0.05, 0.6, 'pflaster', { linie: 'k', verdecker: false });
    B.mass([-Bb / 2, 0, D / 2], [Bb / 2, 0, D / 2], [0, 0, 2.6]);
    B.mass([Bb / 2, 0, D / 2], [Bb / 2, 0, -D / 2], [1.7, 0, 0]);
    B.mass([-Bb / 2 - 0.26, 0, D / 2], [-Bb / 2 - 0.26, cp.hoehe, D / 2], [-0.9, 0, 0]);
    var e = B.fertig(); e.ziel = new T.Vector3(0, 1.25, 0.3);
    return e;
  };
})();
