/* Weißmodell: Hausmodell, Licht, Kamera und Themen (three.js r128). Selbst geschrieben, 09.12.2026. */
window.WM = (function () {
'use strict';
var T = THREE;
function lin(h) { return new T.Color(h).convertSRGBToLinear(); }
function klemm(v, a, b) { return Math.max(a, Math.min(b, v)); }
function glatt(t) { return t * t * (3 - 2 * t); }
function aus3(t) { return 1 - Math.pow(1 - t, 3); }
function stueck(p, a, b) { return klemm((p - a) / (b - a), 0, 1); }
function zufall(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* ---------- Maße des Hauses (Meter) ---------- */
var A = 40 * Math.PI / 180, TAN = Math.tan(A), COS = Math.cos(A), SIN = Math.sin(A);
var WD = 0.36, YB = 0.30, YDU = 2.95, YDO = 3.15, YK = 3.55, YF = 7.11, UEB = 0.6, L = (4 + UEB) / COS;
var WEISS = 0xf7f6f3;

/* ---------- Stoffe: weiß, und auf Wunsch weich zum echten Material ---------- */
function stoff(o) {
  o = o || {};
  var m = new T.MeshStandardMaterial({ color: lin(o.farbe != null ? o.farbe : WEISS), roughness: o.rau != null ? o.rau : 0.93, metalness: 0, map: o.map || null, side: o.seite || T.FrontSide });
  if (o.glas) { m.transparent = true; m.opacity = o.glas; }
  var a = o.achse || [0, 1, 0, 0, 1], k = 1 / (a[4] - a[3]);
  var u = { uMix: { value: o.fest ? 1 : 0 }, uWeiss: { value: lin(o.weiss != null ? o.weiss : WEISS) }, uAchse: { value: new T.Vector4(a[0] * k, a[1] * k, a[2] * k, -a[3] * k) }, uWeich: { value: o.weich || 0.22 } };
  m.userData.u = u;
  m.onBeforeCompile = function (sh) {
    sh.uniforms.uMix = u.uMix; sh.uniforms.uWeiss = u.uWeiss; sh.uniforms.uAchse = u.uAchse; sh.uniforms.uWeich = u.uWeich;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvec4 wp_ = vec4( transformed, 1.0 );\n#ifdef USE_INSTANCING\nwp_ = instanceMatrix * wp_;\n#endif\nvWPos = ( modelMatrix * wp_ ).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uMix; uniform vec3 uWeiss; uniform vec4 uAchse; uniform float uWeich; varying vec3 vWPos;')
      .replace('#include <color_fragment>', '#include <color_fragment>\nfloat t_ = clamp( dot( vWPos, uAchse.xyz ) + uAchse.w, 0.0, 1.0 );\nfloat m_ = smoothstep( 0.0, 1.0, ( uMix * ( 1.0 + uWeich ) - t_ ) / uWeich );\ndiffuseColor.rgb = mix( uWeiss, diffuseColor.rgb, m_ );\ndiffuseColor.a = mix( 1.0, diffuseColor.a, m_ );')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix( 0.95, roughnessFactor, m_ );');
  };
  return m;
}
function mix(m, v) { m.userData.u.uMix.value = v; }

/* ---------- gezeichnete Oberflächen ---------- */
function leinwand(w, h, fn, rx, ry) {
  var c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h);
  var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8;
  if (rx) t.repeat.set(rx, ry); return t;
}
function holzbild(grund, dunkel, hell, saat) {
  return leinwand(512, 256, function (g, w, h) {
    var r = zufall(saat); g.fillStyle = grund; g.fillRect(0, 0, w, h);
    for (var i = 0; i < 150; i++) { var y = r() * h, d = 0.6 + r() * 2.2; g.globalAlpha = 0.05 + r() * 0.13; g.strokeStyle = r() < 0.62 ? dunkel : hell; g.lineWidth = d; g.beginPath(); g.moveTo(0, y); var yy = y; for (var x = 0; x <= w; x += 64) { yy = y + (r() - 0.5) * 5; g.lineTo(x, yy); } g.lineTo(w, y); g.stroke(); }
    g.globalAlpha = 1;
  }, 1 / 1.6, 1 / 0.5);
}
function rasterbild(bw, bh, grund, fuge, fb, saat, versatz) {
  return leinwand(256, 256, function (g, w, h) {
    var r = zufall(saat || 3); g.fillStyle = fuge; g.fillRect(0, 0, w, h);
    var nx = versatz ? 2 : 1, ny = versatz ? 2 : 1, cw = w / nx, ch = h / ny;
    for (var j = 0; j < ny; j++) for (var i = -1; i < nx + 1; i++) {
      var x = i * cw + (versatz && j % 2 ? cw / 2 : 0), y = j * ch;
      g.fillStyle = grund; g.fillRect(x + fb, y + fb, cw - 2 * fb, ch - 2 * fb);
      g.globalAlpha = 0.10 * r(); g.fillStyle = r() < 0.5 ? '#000' : '#fff'; g.fillRect(x + fb, y + fb, cw - 2 * fb, ch - 2 * fb); g.globalAlpha = 1;
    }
  }, 1 / (bw * (versatz ? 2 : 1)), 1 / (bh * (versatz ? 2 : 1)));
}
function pvbild() {
  var t = leinwand(256, 420, function (g, w, h) {
    g.fillStyle = '#c9cdd0'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#131c2b'; g.fillRect(5, 5, w - 10, h - 10);
    var nx = 6, ny = 10, cw = (w - 14) / nx, ch = (h - 14) / ny;
    for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) {
      var x = 7 + i * cw, y = 7 + j * ch, v = g.createLinearGradient(x, y, x + cw, y + ch); v.addColorStop(0, '#1c2c46'); v.addColorStop(1, '#152238');
      g.fillStyle = v; g.fillRect(x + 1, y + 1, cw - 2, ch - 2);
      g.strokeStyle = 'rgba(160,175,195,0.20)'; g.lineWidth = 1; for (var k = 1; k < 4; k++) { g.beginPath(); g.moveTo(x + cw * k / 4, y + 1); g.lineTo(x + cw * k / 4, y + ch - 1); g.stroke(); }
    }
  });
  t.wrapS = t.wrapT = T.ClampToEdgeWrapping; return t;
}
function putzbild() {
  return leinwand(256, 256, function (g, w, h) {
    var r = zufall(11); g.fillStyle = '#e0cfae'; g.fillRect(0, 0, w, h);
    for (var i = 0; i < 2600; i++) { g.globalAlpha = 0.05 + r() * 0.07; g.fillStyle = r() < 0.5 ? '#7d6a48' : '#fff6e2'; g.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); }
    g.globalAlpha = 1;
  }, 1 / 1.2, 1 / 1.2);
}

var S = {};
function baueStoffe() {
  S.w = new T.MeshStandardMaterial({ color: lin(WEISS), roughness: 0.95, metalness: 0 });
  S.w2 = new T.MeshStandardMaterial({ color: lin(WEISS), roughness: 0.95, metalness: 0, side: T.DoubleSide });
  S.platte = new T.MeshStandardMaterial({ color: lin(0xecebe7), roughness: 1, metalness: 0 });
  S.wand = stoff({ farbe: 0xffffff, map: putzbild(), achse: [0, 1, 0, 0.2, 7.3], weich: 0.16 });
  S.sockel = stoff({ farbe: 0x8d8983, weiss: 0xefede9, achse: [0, 1, 0, 0, 0.6] });
  S.rahmen = stoff({ farbe: 0x3a3e41, rau: 0.6 });
  S.glas = stoff({ farbe: 0x9fbcc4, weiss: 0xe2e2df, glas: 0.36, rau: 0.06 });
  S.tuer = stoff({ farbe: 0xffffff, map: holzbild('#9b7750', '#5e4226', '#c7a57c', 5), rau: 0.7 });
  S.griff = stoff({ farbe: 0xb9bcbe, rau: 0.35 });
  S.ziegel = stoff({ farbe: 0xa9593f, rau: 0.82, achse: [0, 1, 0, 3.05, 7.35], weich: 0.2 });
  S.first = stoff({ farbe: 0x9a4f38, rau: 0.82, achse: [0, 1, 0, 3.05, 7.6], weich: 0.2, seite: T.DoubleSide });
  S.kamin = stoff({ farbe: 0xffffff, map: rasterbild(0.25, 0.085, '#9a5a44', '#cfc6b9', 5, 7, true), achse: [0, 1, 0, 5.8, 8.4] });
  S.rinne = stoff({ farbe: 0xa4aaad, rau: 0.45, seite: T.DoubleSide });
  S.stuhl = stoff({ farbe: 0xffffff, map: holzbild('#cfa873', '#8f6a3c', '#ecd2a6', 1), rau: 0.8, achse: [-1, 0, 0, -5.6, 5.6], weich: 0.3 });
  S.carport = stoff({ farbe: 0xffffff, map: holzbild('#c9a26d', '#8a6638', '#e7cd9f', 2), rau: 0.8 });
  S.terrasse = stoff({ farbe: 0xffffff, map: holzbild('#b0845a', '#6d4c2c', '#d2ad84', 3), rau: 0.8 });
  S.pflaster = stoff({ farbe: 0xffffff, map: rasterbild(0.2, 0.1, '#aaa59c', '#8a857d', 4, 9, true), achse: [0, 0, -1, -9.6, 1.7], weich: 0.25 });
  S.parkett = stoff({ farbe: 0xffffff, map: holzbild('#bd9562', '#7d5b32', '#dcbd8e', 4), rau: 0.55 });
  S.bodenfliese = stoff({ farbe: 0xb9b3a7, rau: 0.4 });
  S.badwand = stoff({ farbe: 0xffffff, map: rasterbild(0.30, 0.60, '#c5d2cc', '#eef1ee', 4, 12, false), rau: 0.3, achse: [0, 1, 0, 0.3, 2.5], weich: 0.25 });
  S.badboden = stoff({ farbe: 0xffffff, map: rasterbild(0.6, 0.3, '#9aa0a2', '#c4c7c7', 3, 13, true), rau: 0.45, achse: [0, 0, -1, -3.7, -0.5], weich: 0.3 });
  S.moebel = stoff({ farbe: 0xffffff, map: holzbild('#b38c5f', '#76552f', '#d4b488', 6), rau: 0.6 });
  S.kupfer = stoff({ farbe: 0xb8734b, rau: 0.4 });
  S.chrom = stoff({ farbe: 0xb5babd, rau: 0.3 });
  S.spiegel = stoff({ farbe: 0xb9ccd3, rau: 0.05 });
  S.pv = new T.MeshStandardMaterial({ color: 0xffffff, map: pvbild(), roughness: 0.25, metalness: 0 });
  S.alu = new T.MeshStandardMaterial({ color: lin(0xb3b7ba), roughness: 0.5, metalness: 0 });
  S.mauer = new T.MeshStandardMaterial({ color: 0xffffff, map: rasterbild(0.25, 0.085, '#a05f47', '#d2c9bc', 5, 21, true), roughness: 0.9 });
  S.daemm = new T.MeshStandardMaterial({ color: lin(0xdcc67e), roughness: 1 });
  S.armier = new T.MeshStandardMaterial({ color: lin(0x9d9b96), roughness: 1 });
  S.putz = new T.MeshStandardMaterial({ color: 0xffffff, map: S.wand.map, roughness: 0.95 });
  S.bahn = stoff({ farbe: 0x3f4347, weiss: 0xf7f6f3 });
  S.schadenziegel = stoff({ farbe: 0xa9593f, rau: 0.82 });
  S.lampe = new T.MeshStandardMaterial({ color: lin(WEISS), roughness: 0.6, emissive: new T.Color(0, 0, 0) });
  S.wallbox = stoff({ farbe: 0x2f3336, rau: 0.5 });
  S.kabel = stoff({ farbe: 0x1f2224, rau: 0.6 });
}

/* ---------- Bauhelfer ---------- */
function uvMeter(g, w, h, d, laengs) {
  var uv = g.attributes.uv, f = [[d, h, 'z', 'y'], [d, h, 'z', 'y'], [w, d, 'x', 'z'], [w, d, 'x', 'z'], [w, h, 'x', 'y'], [w, h, 'x', 'y']];
  for (var i = 0; i < 24; i++) { var a = f[i >> 2], x = uv.getX(i) * a[0], y = uv.getY(i) * a[1]; if (laengs && a[3] === laengs) uv.setXY(i, y, x); else uv.setXY(i, x, y); }
}
function kasten(w, h, d, mat, x, y, z, eltern, laengs) {
  var g = new T.BoxGeometry(w, h, d); uvMeter(g, w, h, d, laengs);
  var m = new T.Mesh(g, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; if (eltern) eltern.add(m); return m;
}
function quader(x0, x1, y0, y1, z0, z1, mat, eltern, laengs) { return kasten(Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0), mat, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, eltern, laengs); }
var _auf = new T.Vector3(0, 1, 0);
function rohr(p1, p2, r, mat, eltern, r2, seg) {
  var d = new T.Vector3().subVectors(p2, p1), l = d.length();
  var m = new T.Mesh(new T.CylinderGeometry(r2 != null ? r2 : r, r, l, seg || 10), mat);
  m.position.copy(p1).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(_auf, d.normalize()); m.castShadow = true; m.receiveShadow = true; if (eltern) eltern.add(m); return m;
}
function V(x, y, z) { return new T.Vector3(x, y, z); }
function wandform(umriss, loecher, tiefe) {
  var s = new T.Shape(); umriss.forEach(function (p, i) { if (i) s.lineTo(p[0], p[1]); else s.moveTo(p[0], p[1]); }); s.closePath();
  (loecher || []).forEach(function (l) { var p = new T.Path(); p.moveTo(l[0], l[2]); p.lineTo(l[0], l[3]); p.lineTo(l[1], l[3]); p.lineTo(l[1], l[2]); p.closePath(); s.holes.push(p); });
  var g = new T.ExtrudeGeometry(s, { depth: tiefe || WD, bevelEnabled: false }); g.translate(0, 0, -(tiefe || WD)); return g;
}
function netz(g, mat, eltern) { var m = new T.Mesh(g, mat); m.castShadow = true; m.receiveShadow = true; if (eltern) eltern.add(m); return m; }

/* Fenster in Wand-Koordinaten: u entlang der Wand, v hoch, z nach außen (Außenfläche bei z = 0) */
var alleFluegel = [];
function fenster(g, u0, u1, v0, v1, o) {
  o = o || {};
  var w = u1 - u0, h = v1 - v0, f = new T.Group(); f.position.set((u0 + u1) / 2, (v0 + v1) / 2, 0); g.add(f);
  var zr = -0.14, rb = 0.06, rt = 0.075, zm = zr - rt / 2;
  kasten(w, rb, rt, S.rahmen, 0, h / 2 - rb / 2, zm, f); kasten(w, rb, rt, S.rahmen, 0, -h / 2 + rb / 2, zm, f);
  kasten(rb, h - 2 * rb, rt, S.rahmen, -w / 2 + rb / 2, 0, zm, f); kasten(rb, h - 2 * rb, rt, S.rahmen, w / 2 - rb / 2, 0, zm, f);
  var n = o.fluegel || 1, iw = (w - 2 * rb) / n, ih = h - 2 * rb, fb = 0.05, ft = 0.055, liste = [];
  for (var i = 0; i < n; i++) {
    var links = i < n / 2, fl = new T.Group(), dir = links ? 1 : -1;
    fl.position.set(-w / 2 + rb + (links ? i : i + 1) * iw, 0, zr - 0.03); f.add(fl);
    kasten(iw - 0.004, fb, ft, S.rahmen, dir * iw / 2, ih / 2 - fb / 2, 0, fl); kasten(iw - 0.004, fb, ft, S.rahmen, dir * iw / 2, -ih / 2 + fb / 2, 0, fl);
    kasten(fb, ih - 2 * fb, ft, S.rahmen, dir * (fb / 2 + 0.002), 0, 0, fl); kasten(fb, ih - 2 * fb, ft, S.rahmen, dir * (iw - fb / 2 - 0.002), 0, 0, fl);
    var gl = kasten(iw - 2 * fb, ih - 2 * fb, 0.014, S.glas, dir * iw / 2, 0, 0, fl); gl.castShadow = false;
    kasten(0.022, 0.11, 0.03, S.griff, dir * (iw - fb / 2), -0.05, -0.045, fl);
    fl.userData.dir = dir; liste.push(fl); if (o.auf) alleFluegel.push(fl);
  }
  if (!o.boden) kasten(w + 0.12, 0.03, 0.21, S.w, 0, -h / 2 - 0.015, -0.055, f);
  else kasten(w, 0.04, 0.3, S.w, 0, -h / 2 - 0.02, -0.11, f);
  return liste;
}

/* ---------- das Modell ---------- */
var B = {};   // bewegliche Teile
function baueModell(szene) {
  var haus = new T.Group(); szene.add(haus);

  /* Grundplatte mit Fase */
  quader(-11.2, 10.8, -0.5, 0, -6.8, 9.6, S.platte, haus);
  quader(-11.32, 10.92, -0.62, -0.5, -6.92, 9.72, S.platte, haus);

  /* Sockel, Bodenplatte, Decke */
  quader(-5.025, 5.025, 0, 0.45, 3.99, 4.025, S.sockel, haus); quader(-5.025, 5.025, 0, 0.45, -4.025, -3.99, S.sockel, haus);
  quader(4.99, 5.025, 0, 0.45, -4.025, 4.025, S.sockel, haus); quader(-5.025, -4.99, 0, 0.45, -4.025, 4.025, S.sockel, haus);
  quader(-4.99, 4.99, 0.02, YB, -3.99, 3.99, S.w, haus);
  quader(-4.64, 4.64, YDU, YDO, -3.64, 3.64, S.w, haus);

  /* Außenwände */
  function wandgruppe(x, z, ry) { var g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = ry; haus.add(g); return g; }
  var gv = wandgruppe(0, 4, 0), gh = wandgruppe(0, -4, Math.PI), go = wandgruppe(5, 0, Math.PI / 2), gw = wandgruppe(-5, 0, -Math.PI / 2);
  function giebel(g, loecher) {
    var yt = YF - 4 * TAN - 0.012;
    netz(wandform([[-4, 0], [4, 0], [4, yt], [0, YF - 0.012], [-4, yt]], loecher), S.wand, g);
  }
  // Ost (u = -z): Fenster Wohnen, Dachgeschoss
  giebel(go, [[-1.3, 0.3, 1.15, 2.45], [-0.6, 0.6, 4.2, 5.5]]);
  fenster(go, -1.3, 0.3, 1.15, 2.45, { fluegel: 2 }); fenster(go, -0.6, 0.6, 4.2, 5.5, { fluegel: 2 });
  // West (u = z)
  giebel(gw, [[-3.0, -2.0, 1.3, 2.3], [-0.6, 0.6, 4.2, 5.5]]);
  fenster(gw, -3.0, -2.0, 1.3, 2.3); fenster(gw, -0.6, 0.6, 4.2, 5.5, { fluegel: 2 });
  // Rückseite (u = -x)
  netz(wandform([[-4.64, 0], [4.64, 0], [4.64, YK], [-4.64, YK]], [[-3.8, -2.2, 1.2, 2.45], [-0.4, 0.8, 1.2, 2.45], [2.6, 3.8, 1.2, 2.45]]), S.wand, gh);
  fenster(gh, -3.8, -2.2, 1.2, 2.45, { fluegel: 2 }); fenster(gh, -0.4, 0.8, 1.2, 2.45); fenster(gh, 2.6, 3.8, 1.2, 2.45);
  // Vorderseite: Band oben fest, unten drei Stücke (Bad, Tür, Wohnen), zwei davon lassen sich absenken
  netz(wandform([[-4.64, YDU], [4.64, YDU], [4.64, YK], [-4.64, YK]], []), S.wand, gv);
  var vBad = new T.Group(), vTuer = new T.Group(), vWohn = new T.Group(); gv.add(vBad, vTuer, vWohn);
  netz(wandform([[-4.64, 0], [-1.81, 0], [-1.81, YDU], [-4.64, YDU]], [[-3.85, -2.85, 1.5, 2.4]]), S.wand, vBad);
  var fBad = fenster(vBad, -3.85, -2.85, 1.5, 2.4);
  netz(wandform([[-1.81, 0], [0.06, 0], [0.06, YDU], [-1.81, YDU]], [[-1.45, -0.35, YB, 2.45]]), S.wand, vTuer);
  netz(wandform([[0.06, 0], [4.64, 0], [4.64, YDU], [0.06, YDU]], [[0.75, 2.55, YB + 0.02, 2.45], [3.05, 4.15, 1.15, 2.45]]), S.wand, vWohn);
  fenster(vWohn, 0.75, 2.55, YB + 0.02, 2.45, { fluegel: 2, boden: true, auf: true });
  fenster(vWohn, 3.05, 4.15, 1.15, 2.45, { auf: true });
  B.vBad = vBad; B.vWohn = vWohn;

  /* Haustür */
  (function () {
    var u0 = -1.45, u1 = -0.35, v0 = YB, v1 = 2.45, w = u1 - u0, h = v1 - v0, f = new T.Group(); f.position.set((u0 + u1) / 2, (v0 + v1) / 2, 0); gv.add(f);
    var zm = -0.14 - 0.04, rb = 0.07;
    kasten(w, rb, 0.08, S.rahmen, 0, h / 2 - rb / 2, zm, f); kasten(rb, h - rb, 0.08, S.rahmen, -w / 2 + rb / 2, -rb / 2, zm, f); kasten(rb, h - rb, 0.08, S.rahmen, w / 2 - rb / 2, -rb / 2, zm, f);
    kasten(w, 0.035, 0.34, S.w, 0, -h / 2 - 0.0175, -0.13, f);
    var bl = new T.Group(); bl.position.set(-w / 2 + rb, 0, zm); f.add(bl);
    var bw = w - 2 * rb, bh = h - rb;
    kasten(bw - 0.006, bh - 0.006, 0.062, S.tuer, bw / 2, -rb / 2, 0, bl, 'y');
    for (var i = 0; i < 4; i++) kasten(bw - 0.44, 0.012, 0.07, S.rahmen, (bw - 0.28) / 2, -0.75 + i * 0.42, 0, bl);
    var gl = kasten(0.14, bh - 0.5, 0.068, S.glas, bw - 0.2, -rb / 2, 0, bl); gl.castShadow = false;
    kasten(0.03, 1.2, 0.03, S.griff, bw - 0.09, -0.05, 0.075, bl); kasten(0.03, 0.03, 0.05, S.griff, bw - 0.09, 0.45, 0.05, bl); kasten(0.03, 0.03, 0.05, S.griff, bw - 0.09, -0.55, 0.05, bl);
    B.tuerblatt = bl;
    // Podest, Stufe, Vordach, Leuchte
    quader(-1.85, 0.05, 0, YB - 0.02, 4.0, 5.2, S.w, haus); quader(-1.85, 0.05, 0, 0.14, 5.2, 5.52, S.w, haus);
    quader(-1.8, 0.0, 2.68, 2.72, 4.0, 5.0, S.w, haus);
    rohr(V(-1.74, 2.72, 4.95), V(-1.74, 3.1, 4.02), 0.012, S.griff, haus); rohr(V(-0.06, 2.72, 4.95), V(-0.06, 3.1, 4.02), 0.012, S.griff, haus);
    B.lampe = kasten(0.1, 0.24, 0.08, S.lampe, -0.14, 2.0, 4.04, haus);
  })();

  /* Innenwände und Einrichtung */
  quader(-0.06, 0.06, YB, YDU, -3.64, -0.6, S.w, haus); quader(-0.06, 0.06, YB, YDU, 0.4, 3.64, S.w, haus); quader(-0.06, 0.06, 2.35, YDU, -0.6, 0.4, S.w, haus);
  quader(-4.64, -1.75, YB, YDU, 0.44, 0.56, S.w, haus);
  quader(-1.87, -1.75, YB, YDU, 0.56, 1.3, S.w, haus); quader(-1.87, -1.75, YB, YDU, 2.2, 3.64, S.w, haus); quader(-1.87, -1.75, 2.35, YDU, 1.3, 2.2, S.w, haus);
  quader(-1.75, -0.06, YB, YDU, -0.9, -0.78, S.w, haus);
  // Wohnen: Sofa, Tisch, Küchenzeile
  var yb = YB + 0.016;
  quader(3.55, 4.5, yb, yb + 0.42, -0.6, 1.9, S.w, haus); quader(4.28, 4.5, yb + 0.42, yb + 0.8, -0.6, 1.9, S.w, haus); quader(3.55, 4.28, yb + 0.42, yb + 0.62, -0.6, -0.4, S.w, haus); quader(3.55, 4.28, yb + 0.42, yb + 0.62, 1.7, 1.9, S.w, haus);
  quader(2.1, 2.9, yb + 0.3, yb + 0.34, 0.1, 1.3, S.w, haus); [[2.16, 0.16], [2.84, 0.16], [2.16, 1.24], [2.84, 1.24]].forEach(function (p) { quader(p[0] - 0.02, p[0] + 0.02, yb, yb + 0.3, p[1] - 0.02, p[1] + 0.02, S.w, haus); });
  quader(0.5, 4.3, yb, yb + 0.9, -3.62, -3.02, S.w, haus); quader(0.46, 4.34, yb + 0.9, yb + 0.94, -3.64, -2.98, S.w, haus);
  quader(1.5, 3.3, yb, yb + 0.9, -2.0, -1.2, S.w, haus); quader(1.44, 3.36, yb + 0.9, yb + 0.94, -2.06, -1.14, S.w, haus);
  quader(0.5, 1.1, yb, yb + 2.1, -3.62, -3.02, S.w, haus);

  /* Wohnboden: Dielen (vorn) und Fliesen (Küche), werden verlegt */
  (function () {
    var r = zufall(42), dielen = [], x0 = 0.07, x1 = 4.63, br = 0.19, z = -1.0, reihe = 0;
    while (z < 3.63) {
      var b = Math.min(br, 3.635 - z), x = x0, erst = 0.35 + r() * 1.0;
      while (x < x1 - 0.01) { var l = Math.min(x === x0 ? erst : 1.45, x1 - x); dielen.push({ x: x + l / 2, z: z + b / 2, l: l - 0.004, b: b - 0.004, reihe: reihe }); x += l; }
      z += br; reihe++;
    }
    var g = new T.BoxGeometry(1, 0.014, 1); uvMeter(g, 1.45, 0.014, 0.19, null);
    var m = new T.InstancedMesh(g, S.parkett, dielen.length); m.receiveShadow = true; m.castShadow = false; m.visible = false; haus.add(m);
    var c = new T.Color(); dielen.forEach(function (d, i) { var v = 0.84 + r() * 0.28; c.setRGB(v, v * (0.97 + r() * 0.05), v * (0.93 + r() * 0.08)); m.setColorAt(i, c); });
    B.dielen = { m: m, liste: dielen, reihen: reihe, y: YB + 0.007 };
    var fl = [], zz = -3.63, j = 0;
    while (zz < -1.0) { var bb = Math.min(0.6, -1.0 - zz), xx = x0, i2 = 0; while (xx < x1 - 0.01) { var ll = Math.min(0.6, x1 - xx); fl.push({ x: xx + ll / 2, z: zz + bb / 2, l: ll - 0.006, b: bb - 0.006, reihe: j + i2 * 0.35 }); xx += 0.6; i2++; } zz += 0.6; j++; }
    var g2 = new T.BoxGeometry(1, 0.014, 1), m2 = new T.InstancedMesh(g2, S.bodenfliese, fl.length); m2.receiveShadow = true; m2.visible = false; haus.add(m2);
    fl.forEach(function (d, i) { var v = 0.93 + r() * 0.12; c.setRGB(v, v, v); m2.setColorAt(i, c); });
    B.fliesen = { m: m2, liste: fl, reihen: j + 3, y: YB + 0.007 };
  })();

  /* Bad */
  (function () {
    var bad = new T.Group(); haus.add(bad);
    var X0 = -4.64, X1 = -1.87, Z0 = 0.56, Z1 = 3.64, y = YB;
    quader(X0, X1, y, y + 0.012, Z0, Z1, S.badboden, bad);
    quader(X0, X1, y, 2.35, Z0, Z0 + 0.012, S.badwand, bad); quader(X0, X0 + 0.012, y, 2.35, Z0, Z1, S.badwand, bad); quader(X1 - 0.012, X1, y, 2.35, Z0, 1.3, S.badwand, bad); quader(X1 - 0.012, X1, y, 2.35, 2.2, Z1, S.badwand, bad);
    // Wanne
    var wx0 = X0 + 0.02, wx1 = X0 + 1.75, wz0 = Z0 + 0.02, wz1 = Z0 + 0.82, wh = y + 0.58;
    quader(wx0, wx1, y, y + 0.12, wz0, wz1, S.w, bad); quader(wx0, wx1, y, wh, wz0, wz0 + 0.07, S.w, bad); quader(wx0, wx1, y, wh, wz1 - 0.07, wz1, S.w, bad); quader(wx0, wx0 + 0.07, y, wh, wz0, wz1, S.w, bad); quader(wx1 - 0.09, wx1, y, wh, wz0, wz1, S.w, bad);
    rohr(V(wx1 - 0.045, wh, wz0 + 0.4), V(wx1 - 0.045, wh + 0.14, wz0 + 0.4), 0.016, S.chrom, bad); rohr(V(wx1 - 0.045, wh + 0.13, wz0 + 0.4), V(wx1 - 0.2, wh + 0.1, wz0 + 0.4), 0.013, S.chrom, bad);
    // Therme mit Kupferrohren
    quader(-2.75, -2.31, 1.55, 2.27, Z0 + 0.012, Z0 + 0.34, S.w, bad);
    [-2.68, -2.58, -2.48, -2.38].forEach(function (x, i) { rohr(V(x, y + 0.012, Z0 + 0.1), V(x, 1.55, Z0 + 0.1), i % 3 === 0 ? 0.014 : 0.011, S.kupfer, bad); });
    // Handtuchheizkörper an der Ostwand
    var hx = X1 - 0.07; rohr(V(hx, y + 0.5, 0.72), V(hx, y + 1.8, 0.72), 0.016, S.chrom, bad); rohr(V(hx, y + 0.5, 1.2), V(hx, y + 1.8, 1.2), 0.016, S.chrom, bad);
    for (var i = 0; i < 12; i++) rohr(V(hx, y + 0.56 + i * 0.105, 0.72), V(hx, y + 0.56 + i * 0.105, 1.2), 0.009, S.chrom, bad);
    // Waschtisch und Spiegel (an der Ostwand, vorn)
    quader(X1 - 0.5, X1 - 0.012, y + 0.42, y + 0.84, 2.3, 3.3, S.moebel, bad, 'z'); quader(X1 - 0.52, X1 - 0.012, y + 0.84, y + 0.9, 2.26, 3.34, S.w, bad);
    quader(X1 - 0.44, X1 - 0.1, y + 0.9, y + 0.905, 2.5, 3.1, S.chrom, bad);
    rohr(V(X1 - 0.08, y + 0.9, 2.8), V(X1 - 0.08, y + 1.04, 2.8), 0.012, S.chrom, bad); rohr(V(X1 - 0.08, y + 1.03, 2.8), V(X1 - 0.2, y + 1.01, 2.8), 0.01, S.chrom, bad);
    quader(X1 - 0.03, X1 - 0.012, y + 1.15, y + 1.95, 2.36, 3.24, S.spiegel, bad);
    // WC an der Westwand
    quader(X0 + 0.012, X0 + 0.16, y, y + 1.1, 1.75, 2.35, S.w, bad);
    quader(X0 + 0.16, X0 + 0.5, y + 0.12, y + 0.4, 1.87, 2.23, S.w, bad);
    var wc = new T.Mesh(new T.CylinderGeometry(0.18, 0.16, 0.28, 20), S.w); wc.position.set(X0 + 0.5, y + 0.26, 2.05); wc.castShadow = true; wc.receiveShadow = true; bad.add(wc);
    quader(X0 + 0.16, X0 + 0.52, y + 0.4, y + 0.425, 1.86, 2.24, S.w, bad);
    quader(X0 + 0.16, X0 + 0.175, y + 0.86, y + 0.98, 1.95, 2.15, S.chrom, bad);
    // Dusche vorn in der Ecke
    quader(X0 + 0.012, X0 + 0.95, y + 0.012, y + 0.05, 2.7, Z1 - 0.01, S.w, bad);
    var gl = quader(X0 + 0.94, X0 + 0.952, y + 0.05, y + 2.0, 2.7, Z1 - 0.01, S.glas, bad); gl.castShadow = false;
    rohr(V(X0 + 0.07, y + 0.9, 3.2), V(X0 + 0.07, y + 2.05, 3.2), 0.012, S.chrom, bad); rohr(V(X0 + 0.07, y + 2.04, 3.2), V(X0 + 0.42, y + 2.04, 3.2), 0.012, S.chrom, bad);
    var kopf = new T.Mesh(new T.CylinderGeometry(0.11, 0.11, 0.015, 20), S.chrom); kopf.position.set(X0 + 0.44, y + 2.02, 3.2); kopf.castShadow = true; bad.add(kopf);
  })();

  /* Dach */
  function inSchraege(y, z) { var dy = y - YF; return { s: -dy * SIN + z * COS, n: dy * COS + z * SIN }; }
  function qs(g, x0, x1, n0, n1, s0, s1, mat, laengs) { return kasten(x1 - x0, n1 - n0, s1 - s0, mat, (x0 + x1) / 2, (n0 + n1) / 2, (s0 + s1) / 2, g, laengs); }
  var zg = (function () {
    var b = 0.294, x0 = -b / 2, x1 = b / 2, s = new T.Shape(); s.moveTo(x0, 0); s.lineTo(x1, 0); s.lineTo(x1, 0.018);
    for (var i = 1; i <= 7; i++) { var a = i / 7 * Math.PI; s.lineTo(x1 - 0.045 + Math.cos(a) * 0.045, 0.018 + Math.sin(a) * 0.022); }
    s.lineTo(x0 + 0.035, 0.018); s.lineTo(x0, 0.03); s.closePath();
    var g = new T.ExtrudeGeometry(s, { depth: 0.40, bevelEnabled: false }); g.translate(0, 0, -0.20); return g;
  })();
  var DELTA = Math.asin(0.03 / 0.345), E = 0.345, REIHEN = 17, SPALTEN = 36;
  var schadenstellen = { '2_5': 1, '2_6': 1, '3_5': 1, '3_6': 1 };
  function schraege(vorn) {
    var g = new T.Group(); g.position.set(0, YF, 0); g.rotation.order = 'YXZ'; g.rotation.y = vorn ? 0 : Math.PI; g.rotation.x = A; haus.add(g);
    var d = new T.Group(); g.add(d);
    qs(d, -5.45, 5.45, 0, 0.035, 0.0, L - 0.01, S.w);
    var r = zufall(vorn ? 5 : 6), n = REIHEN * SPALTEN - (vorn ? 16 : 0), m = new T.InstancedMesh(zg, S.ziegel, n), o = new T.Object3D(), c = new T.Color(), k = 0;
    for (var j = 0; j < REIHEN; j++) for (var i = 0; i < SPALTEN; i++) {
      if (vorn && (schadenstellen[j + '_' + i] || (j >= 7 && j <= 10 && i >= 7 && i <= 9))) continue;
      o.position.set(-5.4 + 0.15 + i * 0.30, 0.04 + 0.2 * Math.sin(DELTA), L - 0.18 - j * E); o.rotation.set(-DELTA, 0, 0); o.updateMatrix(); m.setMatrixAt(k, o.matrix);
      var v = 0.84 + r() * 0.26; c.setRGB(v, v * (0.94 + r() * 0.1), v * (0.9 + r() * 0.14)); m.setColorAt(k, c); k++;
    }
    m.castShadow = true; m.receiveShadow = true; d.add(m);
    qs(d, -5.49, -5.455, -0.17, 0.085, 0, L + 0.015, S.w); qs(d, 5.455, 5.49, -0.17, 0.085, 0, L + 0.015, S.w);
    qs(d, -5.455, 5.455, -0.19, 0, L - 0.028, L, S.w);
    var p = inSchraege(3.215, 4.6 + 0.085), rg = new T.CylinderGeometry(0.075, 0.075, 10.98, 16, 1, true, Math.PI, Math.PI); rg.rotateZ(Math.PI / 2);
    var ri = netz(rg, S.rinne, d); ri.position.set(0, p.n, p.s); ri.rotation.x = -A;
    [-5.49, 5.49].forEach(function (x) { var kp = new T.Mesh(new T.CircleGeometry(0.075, 12, Math.PI, Math.PI), S.rinne); kp.rotation.y = Math.PI / 2; var gk = new T.Group(); gk.position.set(x, p.n, p.s); gk.rotation.x = -A; gk.add(kp); d.add(gk); });
    for (var q = 0; q < 8; q++) { var hk = new T.Group(); hk.position.set(-4.9 + q * 1.4, p.n, p.s); hk.rotation.x = -A; kasten(0.025, 0.012, 0.2, S.rinne, 0, 0.005, -0.06, hk); d.add(hk); }
    // Sparren (bleiben stehen, wenn der Deckel aufgeht)
    var st = new T.Group(); g.add(st);
    for (var a = 0; a < 13; a++) { var x = -4.5 + a * 0.75; qs(st, x - 0.04, x + 0.04, -0.18, 0, 0.07, L - 0.04, S.stuhl, 'z'); }
    qs(st, -5.42, -5.34, -0.16, 0, 0.07, L - 0.04, S.stuhl, 'z'); qs(st, 5.34, 5.42, -0.16, 0, 0.07, L - 0.04, S.stuhl, 'z');
    return { g: g, deckel: d, ziegel: m };
  }
  var dv = schraege(true), dh = schraege(false);
  B.deckel = dv.deckel; B.schraegeVorn = dv.g;

  // First
  (function () {
    var g = new T.CylinderGeometry(0.175, 0.195, 0.43, 16, 1, true, 0, Math.PI); g.rotateZ(Math.PI / 2);
    var n = 27, m = new T.InstancedMesh(g, S.first, n), o = new T.Object3D(), c = new T.Color(), r = zufall(8);
    for (var i = 0; i < n; i++) { o.position.set(-5.3 + i * 0.4075, YF - 0.02, 0); o.rotation.set(0, 0, 0.035); o.updateMatrix(); m.setMatrixAt(i, o.matrix); var v = 0.86 + r() * 0.2; c.setRGB(v, v * 0.97, v * 0.94); m.setColorAt(i, c); }
    m.castShadow = true; m.receiveShadow = true; haus.add(m);
    quader(-5.45, 5.45, YF - 0.02, YF + 0.07, -0.05, 0.05, S.w, haus);
  })();

  // Dachstuhl: Pfetten, Stiele, Zangen
  (function () {
    var yM = YF - 2.0 * TAN - 0.18 / COS, yFp = YF - 0.18 / COS - 0.02;
    quader(-5.3, 5.3, YK, YK + 0.12, 3.70, 3.84, S.stuhl, haus, null); quader(-5.3, 5.3, YK, YK + 0.12, -3.84, -3.70, S.stuhl, haus);
    quader(-5.36, 5.36, yM - 0.2, yM, 1.93, 2.07, S.stuhl, haus); quader(-5.36, 5.36, yM - 0.2, yM, -2.07, -1.93, S.stuhl, haus);
    quader(-5.36, 5.36, yFp - 0.22, yFp, -0.07, 0.07, S.stuhl, haus);
    [-2.3, 2.3].forEach(function (x) {
      quader(x - 0.06, x + 0.06, YDO, yM - 0.2, 1.94, 2.06, S.stuhl, haus, 'y'); quader(x - 0.06, x + 0.06, YDO, yM - 0.2, -2.06, -1.94, S.stuhl, haus, 'y');
      [1, -1].forEach(function (s) { [1, -1].forEach(function (t) { rohrKant(V(x + t * 0.75, yM - 0.2, s * 2.0), V(x + t * 0.06, yM - 0.95, s * 2.0), 0.08, S.stuhl, haus); }); });
    });
    var yZ = yM + 0.25, hz = (YF - 0.18 / COS - yZ - 0.1) / TAN;
    for (var a = 0; a < 13; a++) { var x = -4.5 + a * 0.75; quader(x + 0.04, x + 0.09, yZ, yZ + 0.16, -hz, hz, S.stuhl, haus, 'z'); }
  })();
  function rohrKant(p1, p2, k, mat, eltern) {
    var d = new T.Vector3().subVectors(p2, p1), l = d.length(), g = new T.BoxGeometry(k, l, k); uvMeter(g, k, l, k, 'y');
    var m = new T.Mesh(g, mat); m.position.copy(p1).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(_auf, d.normalize()); m.castShadow = true; m.receiveShadow = true; eltern.add(m); return m;
  }

  // Dachfenster (vorn, links)
  (function () {
    var d = B.deckel, x0 = -3.35, x1 = -2.45, s0 = 2.25, s1 = 3.6;
    qs(d, x0, x1, 0.03, 0.15, s0, s0 + 0.07, S.rahmen); qs(d, x0, x1, 0.03, 0.15, s1 - 0.07, s1, S.rahmen); qs(d, x0, x0 + 0.07, 0.03, 0.15, s0, s1, S.rahmen); qs(d, x1 - 0.07, x1, 0.03, 0.15, s0, s1, S.rahmen);
    var gl = qs(d, x0 + 0.07, x1 - 0.07, 0.115, 0.13, s0 + 0.07, s1 - 0.07, S.glas); gl.castShadow = false;
    qs(d, x0 + 0.07, x1 - 0.07, 0.03, 0.1, s0 + 0.07, s1 - 0.07, S.w);
    qs(d, x0 - 0.06, x1 + 0.06, 0.03, 0.1, s0 - 0.1, s0, S.rinne); qs(d, x0 - 0.06, x1 + 0.06, 0.03, 0.105, s1, s1 + 0.14, S.rinne);
  })();

  // Schadenstelle: vier Ziegel einzeln, darunter die dunkle Bahn
  (function () {
    var d = B.deckel, liste = [];
    Object.keys(schadenstellen).forEach(function (k, idx) {
      var j = +k.split('_')[0], i = +k.split('_')[1], m = netz(zg, S.schadenziegel, d);
      var ruhe = V(-5.4 + 0.15 + i * 0.30, 0.04 + 0.2 * Math.sin(DELTA), L - 0.18 - j * E); m.position.copy(ruhe); m.rotation.x = -DELTA;
      liste.push({ m: m, ruhe: ruhe, idx: idx });
    });
    var bahn = qs(d, -5.4 + 5 * 0.3, -5.4 + 7 * 0.3, 0.036, 0.042, L - 0.18 - 3 * E - 0.2, L - 0.18 - 2 * E + 0.14, S.bahn); bahn.castShadow = false;
    B.schaden = liste; B.DELTA = DELTA;
    B.schadenPunkt = V(-5.4 + 6 * 0.3, 0.1, L - 0.18 - 2.5 * E);
  })();

  // Solarmodule (vorn rechts), legen sich aufs Dach
  (function () {
    var d = B.deckel, liste = [];
    for (var r = 0; r < 2; r++) for (var i = 0; i < 5; i++) {
      var g = new T.Group(), ruhe = V(0.35 + i * 1.08, 0.172, 1.55 + r * 1.78); g.position.copy(ruhe);
      var p = kasten(1.05, 0.03, 1.72, S.pv, 0, 0.012, 0, g); p.geometry.attributes.uv.needsUpdate = true;
      // nur die Oberseite trägt das Zellenbild richtig: UV der Box zurück auf 0..1
      var uv = p.geometry.attributes.uv; for (var q = 8; q < 12; q++) uv.setXY(q, uv.getX(q) / 1.05, uv.getY(q) / 1.72);
      kasten(1.06, 0.035, 1.73, S.alu, 0, -0.012, 0, g);
      kasten(0.04, 0.06, 0.04, S.alu, -0.4, -0.05, -0.6, g); kasten(0.04, 0.06, 0.04, S.alu, 0.4, -0.05, -0.6, g); kasten(0.04, 0.06, 0.04, S.alu, -0.4, -0.05, 0.6, g); kasten(0.04, 0.06, 0.04, S.alu, 0.4, -0.05, 0.6, g);
      g.visible = false; d.add(g); liste.push({ g: g, ruhe: ruhe, i: r * 5 + i });
    }
    B.solar = liste;
  })();

  // Schornstein (hinten)
  quader(1.6, 2.14, 5.7, 7.95, -1.35, -0.81, S.kamin, haus);
  quader(1.54, 2.2, 7.95, 8.01, -1.41, -0.75, S.w, haus);
  [[1.64, -1.31], [2.1, -1.31], [1.64, -0.85], [2.1, -0.85]].forEach(function (p) { quader(p[0] - 0.025, p[0] + 0.025, 8.01, 8.15, p[1] - 0.025, p[1] + 0.025, S.w, haus); });
  quader(1.52, 2.22, 8.15, 8.19, -1.43, -0.73, S.w, haus);
  qs(dh.deckel, -2.22, -1.52, 0.03, 0.17, 1.08 / COS - 0.48, 1.08 / COS + 0.48, S.rinne);

  // Fallrohr vorn rechts
  rohr(V(4.72, 3.2, 4.685), V(4.72, 3.06, 4.685), 0.045, S.rinne, haus); rohr(V(4.72, 3.08, 4.685), V(4.72, 2.68, 4.075), 0.045, S.rinne, haus); rohr(V(4.72, 2.7, 4.075), V(4.72, 0.1, 4.075), 0.045, S.rinne, haus);
  [2.2, 0.7].forEach(function (y) { rohr(V(4.72, y, 4.075), V(4.72, y + 0.04, 4.075), 0.056, S.rinne, haus); kasten(0.03, 0.02, 0.07, S.rinne, 4.72, y + 0.02, 4.035, haus); });

  /* Carport (Westseite) */
  (function () {
    var teile = [], g = new T.Group(); haus.add(g);
    function t(m, stufe) { teile.push({ m: m, ruhe: m.position.clone(), stufe: stufe }); return m; }
    var xs = [-8.55, -5.5], zs = [3.8, 1.25, -1.3];
    xs.forEach(function (x) { zs.forEach(function (z) { t(kasten(0.12, 2.3, 0.12, S.carport, x, 1.18, z, g, 'y'), 0); quader(x - 0.09, x + 0.09, 0, 0.03, z - 0.09, z + 0.09, S.w, haus); }); });
    xs.forEach(function (x) { t(kasten(0.12, 0.2, 5.7, S.carport, x, 2.43, 1.25, g, 'z'), 1); });
    xs.forEach(function (x) { zs.forEach(function (z) { [1, -1].forEach(function (s) { if ((z > 3 && s > 0) || (z < -1 && s < 0)) return; t(rohrKant(V(x, 2.33, z + s * 0.62), V(x, 1.72, z + s * 0.06), 0.08, S.carport, g), 2); }); }); });
    for (var i = 0; i < 9; i++) t(kasten(3.75, 0.16, 0.07, S.carport, -7.025, 2.61, -1.45 + i * 0.675, g, 'x'), 3);
    t(kasten(3.86, 0.04, 5.9, S.carport, -7.025, 2.71, 1.25, g, 'z'), 4);
    t(kasten(3.9, 0.2, 0.025, S.carport, -7.025, 2.66, 4.21, g, 'x'), 5); t(kasten(3.9, 0.2, 0.025, S.carport, -7.025, 2.66, -1.71, g, 'x'), 5);
    t(kasten(0.025, 0.2, 5.95, S.carport, -8.965, 2.66, 1.25, g, 'z'), 5); t(kasten(0.025, 0.2, 5.95, S.carport, -5.085, 2.66, 1.25, g, 'z'), 5);
    B.carport = teile;
    // Wallbox am vorderen Pfosten
    kasten(0.2, 0.3, 0.09, S.wallbox, -5.5, 1.25, 3.905, haus); rohr(V(-5.5, 1.1, 3.93), V(-5.5, 0.75, 3.96), 0.012, S.kabel, haus); rohr(V(-5.5, 0.75, 3.96), V(-5.42, 1.0, 3.95), 0.012, S.kabel, haus);
    // Einfahrt und Weg
    quader(-8.9, -5.15, 0, 0.025, -1.6, 9.6, S.pflaster, haus); quader(-1.5, -0.3, 0, 0.025, 5.52, 9.6, S.pflaster, haus);
  })();

  /* Terrasse vor dem Wohnzimmer */
  (function () {
    var x0 = 0.3, x1 = 4.9, z0 = 4.03, z1 = 7.3, n = Math.round((z1 - z0) / 0.146), teile = [];
    for (var i = 0; i < 5; i++) quader(x0 + 0.1 + i * 1.1, x0 + 0.16 + i * 1.1, 0.03, YB - 0.045, z0, z1 - 0.02, S.w, haus);
    for (var j = 0; j < n; j++) { var m = kasten(x1 - x0, 0.028, 0.14, S.terrasse, (x0 + x1) / 2, YB - 0.031, z0 + 0.073 + j * 0.146, haus, 'x'); teile.push({ m: m, ruhe: m.position.clone(), i: j }); }
    quader(x0, x1, 0.02, YB - 0.05, z1 - 0.02, z1, S.w, haus); quader(x0 - 0.02, x0, 0.02, YB - 0.05, z0, z1, S.w, haus); quader(x1, x1 + 0.02, 0.02, YB - 0.05, z0, z1, S.w, haus);
    quader(1.6, 3.6, 0, 0.14, z1, z1 + 0.32, S.w, haus);
    B.terrasse = teile;
  })();

  /* Fassade: Schichtenmuster am Ostgiebel (vorn) */
  (function () {
    var g = new T.Group(); g.position.set(5, 0, 0); haus.add(g);
    var liste = [];
    function sch(mat, d0, d1, zA, zB, yA, yB) { var m = quader(d0, d1, yA, yB, zA, zB, mat, g); m.visible = false; liste.push({ m: m, x: (d0 + d1) / 2, d: d1 - d0 }); return m; }
    sch(S.mauer, 0.001, 0.02, 1.55, 3.75, 0.55, 2.7);
    sch(S.daemm, 0.02, 0.16, 1.95, 3.75, 0.55, 2.4);
    sch(S.armier, 0.16, 0.172, 2.4, 3.75, 0.55, 2.05);
    sch(S.putz, 0.172, 0.19, 2.85, 3.75, 0.55, 1.65);
    B.schichten = liste;
  })();

  /* Garten: Hecke, Mauer, ein kahler Baum. Hecken und Baum sinken weg, solange ein Thema gewählt ist: dann bleibt die Seite neben dem Haus ruhig. */
  garten.push({ m: quader(10.0, 10.5, 0, 1.15, -6.4, 5.4, S.w, haus), y: 0.575 }, { m: quader(-10.9, 10.5, 0, 1.15, -6.5, -6.0, S.w, haus), y: 0.575 });
  quader(0.4, 10.5, 0, 0.45, 9.0, 9.2, S.w, haus); quader(-5.0, -1.9, 0, 0.45, 9.0, 9.2, S.w, haus); quader(-10.9, -9.2, 0, 0.45, 9.0, 9.2, S.w, haus);
  [[0.4, 9.1], [-1.9, 9.1], [-5.0, 9.1], [-9.2, 9.1]].forEach(function (p) { quader(p[0] - 0.14, p[0] + 0.14, 0, 0.62, p[1] - 0.14, p[1] + 0.14, S.w, haus); });
  function baum(x, z, h, saat) {
    var r = zufall(saat), g = new T.Group(); haus.add(g);
    function ast(p, dir, len, rad, t) {
      var e = p.clone().addScaledVector(dir, len); rohr(p, e, rad, S.w, g, rad * 0.68, 6);
      if (t <= 0) return; var n = t > 2 ? 2 : 3;
      for (var k = 0; k < n; k++) {
        var q = new T.Vector3(r() - 0.5, 0, r() - 0.5).normalize(), ax = new T.Vector3().crossVectors(dir, q).normalize();
        var d = dir.clone().applyAxisAngle(ax, 0.38 + r() * 0.35).applyAxisAngle(dir, k * 2.1 + r()); d.y = Math.abs(d.y) * 0.6 + 0.4; d.normalize();
        ast(e, d, len * (0.66 + r() * 0.14), rad * 0.66, t - 1);
      }
    }
    ast(V(x, 0, z), V(0, 1, 0), h * 0.36, h * 0.022, 4);
    var ring = new T.Mesh(new T.CylinderGeometry(0.55, 0.55, 0.02, 28), S.w); ring.position.set(x, 0.01, z); ring.receiveShadow = true; g.add(ring);
    garten.push({ g: g, x: x, z: z });
  }
  baum(8.3, -4.4, 5.4, 77);
  haus.scale.x = -1;   // gespiegelt: Carport steht rechts (Osten), Terrasse links vorn
  return haus;
}

/* ---------- Bühne: Licht, Kamera, Bild ---------- */
var el, renderer, szene, kamera, sonne, huelle, strahl = new T.Raycaster(), klein = false;
var FOV = 27, D0 = 36, DMIN = 2.6;
var START = { t: V(1.7, 2.4, 1.0), az: 0.60, el: 0.35, d: 36 };
var ist = { t: START.t.clone(), az: START.az, el: START.el, d: START.d }, ziel = { t: START.t.clone(), az: START.az, el: START.el, d: START.d };
var flug = null, brauchtBild = true, brauchtSchatten = true, laeuft = false, letzte = 0, hoerer = [], bedient = false;
var versatz = { x: 0, y: 0, zx: 0, zy: 0 };

function baueHuelle() {
  huelle = new T.Group();
  var m = new T.MeshBasicMaterial();
  function k(x0, x1, y0, y1, z0, z1) { var b = new T.Mesh(new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), m); b.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); huelle.add(b); }
  k(-5, 5, 0, YK, -4, 4); k(-11.2, 10.8, -0.5, 0, -6.8, 9.6); k(-8.97, -5.08, 2.5, 2.75, -1.72, 4.22); k(0.3, 4.9, 0, YB, 4, 7.3); k(-1.85, 0.05, 0, YB, 4, 5.2);
  var s = new T.Shape(); s.moveTo(-4.7, YF - 4.7 * TAN + 0.1); s.lineTo(4.7, YF - 4.7 * TAN + 0.1); s.lineTo(0, YF + 0.12); s.closePath();
  var g = new T.ExtrudeGeometry(s, { depth: 11, bevelEnabled: false }); g.translate(0, 0, -5.5);
  var d = new T.Mesh(g, m); d.rotation.y = Math.PI / 2; huelle.add(d);
  m.side = T.DoubleSide; huelle.scale.x = -1; huelle.updateMatrixWorld(true);
}
function drin(q) {
  var r = 0.7, p = { x: -q.x, y: q.y, z: q.z };
  if (p.y < 0.35) return true;
  if (Math.abs(p.x) < 5 + r && Math.abs(p.z) < 4 + r && p.y < YK + r) return true;
  if (Math.abs(p.x) < 5.5 + r && Math.abs(p.z) < 4.7 + r && p.y > 3.0 && p.y < YF - Math.abs(p.z) * TAN + r * 1.5) return true;
  if (p.x > -9 - r && p.x < -5 && p.z > -1.8 - r && p.z < 4.3 + r && p.y < 2.75 + r) return true;
  return false;
}
var _kp = new T.Vector3();
function kameraOrt(s, aus) { var ce = Math.cos(s.el); return (aus || _kp).set(s.t.x + s.d * ce * Math.sin(s.az), s.t.y + s.d * Math.sin(s.el), s.t.z + s.d * ce * Math.cos(s.az)); }
function begrenze(s) {
  s.el = klemm(s.el, 0.05, 1.38); s.d = klemm(s.d, DMIN, D0);
  var r = klemm((1 - s.d / D0) * 2.4, 0, 1);
  s.t.x = klemm(s.t.x, START.t.x - 9.5 * r, START.t.x + 9.5 * r); s.t.z = klemm(s.t.z, START.t.z - 6.5 * r, START.t.z + 7.5 * r);
  s.t.y = klemm(s.t.y, START.t.y - 2.5 * r, START.t.y + 4.6 * r);
  for (var i = 0; i < 80 && s.d < D0 && drin(kameraOrt(s)); i++) s.d += 0.12;
}
function setzeVersatz() { versatz.zx = klein ? 0 : (aktiv ? -0.225 : -0.205); versatz.zy = klein ? (aktiv ? 0.17 : 0.02) : (aktiv ? 0.11 : 0.07); }
function setzeKamera() {
  kameraOrt(ist, kamera.position); kamera.lookAt(ist.t); kamera.updateMatrixWorld();
}
function groesse() {
  var w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
  klein = w < 900;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, klein ? 1.75 : 2)); renderer.setSize(w, h, false);
  kamera.aspect = w / h;
  var tv = Math.tan(FOV * Math.PI / 360), anteil = klein ? 1.0 : 0.585;
  var alt = D0; D0 = Math.max(5.6 / tv, (klein ? 8.7 : 9.0) / (tv * kamera.aspect * anteil)); START.d = D0;
  if (Math.abs(ist.d - alt) < 0.01 || ist.d > D0) { ist.d = ziel.d = D0; }
  setzeVersatz();
  if (!versatz.gesetzt) { versatz.x = versatz.zx; versatz.y = versatz.zy; versatz.gesetzt = true; }
  kamera.setViewOffset(w, h, versatz.x * w, versatz.y * h, w, h);
  kamera.updateProjectionMatrix(); brauchtBild = true; an();
}

function punktUnter(cx, cy) {
  var r = el.getBoundingClientRect(), v = new T.Vector2((cx - r.left) / r.width * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
  strahl.setFromCamera(v, kamera); var h = strahl.intersectObjects(huelle.children, false);
  if (h.length) return h[0].point.clone();
  return null;
}
function unterbrich() { if (flug) { flug = null; ziel.t.copy(ist.t); ziel.az = ist.az; ziel.el = ist.el; ziel.d = ist.d; } erstesMal(); }
function erstesMal() { vorfuehrungStopp(); if (!bedient) { bedient = true; melde('bedient'); } }
function zoomAuf(p, f) {
  unterbrich();
  var dn = klemm(ziel.d * f, DMIN, D0), k = dn / ziel.d;
  if (p && f < 1) { ziel.t.sub(p).multiplyScalar(k).add(p); }
  ziel.d = dn; begrenze(ziel); an();
}
function fliege(s, dauer) {
  var z = { t: s.t.clone(), az: s.az, el: s.el, d: s.d }; begrenzeFlug(z);
  var daz = z.az - ist.az; daz = Math.atan2(Math.sin(daz), Math.cos(daz));
  flug = { von: { t: ist.t.clone(), az: ist.az, el: ist.el, d: ist.d }, zu: z, daz: daz, t: 0, dauer: dauer || 1.5 }; an();
}
function begrenzeFlug(z) { z.d = klemm(z.d, DMIN, D0); z.el = klemm(z.el, 0.05, 1.38); }

/* ---------- Bedienung ---------- */
function bedienung() {
  var c = renderer.domElement, zieht = null;
  c.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  c.addEventListener('mousedown', function (e) {
    if (e.button !== 0 && e.button !== 2) return;
    zieht = { x: e.clientX, y: e.clientY, schieben: e.button === 2 || e.shiftKey }; unterbrich(); c.classList.add('zieht'); e.preventDefault();
  });
  window.addEventListener('mousemove', function (e) {
    if (!zieht) return; var dx = e.clientX - zieht.x, dy = e.clientY - zieht.y; zieht.x = e.clientX; zieht.y = e.clientY;
    if (zieht.schieben) schiebe(dx, dy); else { ziel.az -= dx * 0.0052; ziel.el += dy * 0.0042; begrenze(ziel); an(); }
  });
  window.addEventListener('mouseup', function () { zieht = null; c.classList.remove('zieht'); });
  c.addEventListener('wheel', function (e) {
    vorfuehrungStopp();
    var rein = e.deltaY < 0;
    if (!rein && ziel.d >= D0 - 0.02) return;                 // ganz draußen: Mausrad scrollt die Seite
    if (rein && (window.scrollY || window.pageYOffset) > 6) return; // Seite ist nicht oben: erst die Seite
    e.preventDefault();
    var dy = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
    zoomAuf(punktUnter(e.clientX, e.clientY), Math.exp(klemm(dy, -160, 160) * 0.0019));
  }, { passive: false });
  c.addEventListener('dblclick', function (e) { e.preventDefault(); nahAuf(e.clientX, e.clientY); });

  // Finger: einer waagerecht dreht (senkrecht scrollt die Seite), zwei zoomen und verschieben, Doppeltipp zoomt
  var f = null, tipp = { t: 0, x: 0, y: 0 };
  function mitte(ts) { return { x: (ts[0].clientX + ts[1].clientX) / 2, y: (ts[0].clientY + ts[1].clientY) / 2, a: Math.hypot(ts[0].clientX - ts[1].clientX, ts[0].clientY - ts[1].clientY) }; }
  c.addEventListener('touchstart', function (e) {
    vorfuehrungStopp();
    if (e.touches.length === 1) { f = { art: 'einer', x: e.touches[0].clientX, y: e.touches[0].clientY, x0: e.touches[0].clientX, y0: e.touches[0].clientY, t0: performance.now(), fest: false }; }
    else if (e.touches.length >= 2) { e.preventDefault(); var m = mitte(e.touches); f = { art: 'zwei', x: m.x, y: m.y, a: m.a }; unterbrich(); }
  }, { passive: false });
  c.addEventListener('touchmove', function (e) {
    if (!f) return;
    if (f.art === 'zwei' && e.touches.length >= 2) {
      e.preventDefault(); var m = mitte(e.touches);
      if (m.a > 10 && f.a > 10) zoomAuf(punktUnter(m.x, m.y), klemm(f.a / m.a, 0.8, 1.25));
      schiebe(m.x - f.x, m.y - f.y); f.x = m.x; f.y = m.y; f.a = m.a; return;
    }
    if (f.art === 'einer' && e.touches.length === 1) {
      var x = e.touches[0].clientX, y = e.touches[0].clientY;
      if (!f.fest) { var ax = Math.abs(x - f.x0), ay = Math.abs(y - f.y0); if (ax < 7 && ay < 7) return; if (ay > ax) { f = null; return; } f.fest = true; unterbrich(); }
      if (e.cancelable) e.preventDefault();
      ziel.az -= (x - f.x) * 0.0075; f.x = x; f.y = y; begrenze(ziel); an();
    }
  }, { passive: false });
  c.addEventListener('touchend', function (e) {
    if (f && f.art === 'einer' && !f.fest && e.changedTouches.length) {
      var t = e.changedTouches[0], jetzt = performance.now();
      if (jetzt - f.t0 < 300) {
        if (jetzt - tipp.t < 340 && Math.hypot(t.clientX - tipp.x, t.clientY - tipp.y) < 36) { e.preventDefault(); nahAuf(t.clientX, t.clientY); tipp.t = 0; }
        else { tipp.t = jetzt; tipp.x = t.clientX; tipp.y = t.clientY; }
      }
    }
    if (e.touches.length === 0) f = null; else if (e.touches.length === 1) f = { art: 'einer', x: e.touches[0].clientX, y: e.touches[0].clientY, x0: e.touches[0].clientX, y0: e.touches[0].clientY, t0: 0, fest: true };
  }, { passive: false });
  c.addEventListener('touchcancel', function () { f = null; });
}
function nahAuf(cx, cy) {
  erstesMal();
  var p = punktUnter(cx, cy); if (!p) return;
  var d = ist.d > DMIN * 1.35 ? Math.max(DMIN, ist.d * 0.45) : D0 * 0.6;
  var z = { t: p, az: ist.az, el: ist.el, d: d }; begrenze(z); fliege(z, 0.7);
}
var _re = new T.Vector3(), _ho = new T.Vector3();
function schiebe(dx, dy) {
  var h = el.clientHeight, m = 2 * ziel.d * Math.tan(FOV * Math.PI / 360) / h;
  _re.setFromMatrixColumn(kamera.matrixWorld, 0); _ho.setFromMatrixColumn(kamera.matrixWorld, 1);
  ziel.t.addScaledVector(_re, -dx * m).addScaledVector(_ho, dy * m); begrenze(ziel); an();
}

/* ---------- Maßketten auf der Platte (treten zurück, solange ein Thema gewählt ist) ---------- */
function baueMasse(haus) {
  var PX = 150, TINTE = 'rgba(30,31,33,0.86)';
  function blatt(c, lx, lz, x, z, ry, y) {
    var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8;
    var g = new T.PlaneGeometry(lx, lz); g.rotateX(-Math.PI / 2);
    var m = new T.Mesh(g, new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); m.position.set(x, y || 0.012, z); m.rotation.y = ry || 0; m.renderOrder = 2; m.material.opacity = masseDeck; m.visible = masseDeck > 0.01; masse.push(m); szene.add(m);
  }
  function kette(pkt, texte) {
    var rand = 0.4, lang = pkt[pkt.length - 1] - pkt[0] + 2 * rand, hoch = 1.0, c = document.createElement('canvas'); c.width = Math.round(lang * PX); c.height = Math.round(hoch * PX);
    var g = c.getContext('2d'), yl = 0.68 * PX; g.strokeStyle = TINTE; g.fillStyle = TINTE; g.lineWidth = 2.2;
    g.beginPath(); g.moveTo((rand - 0.25) * PX, yl); g.lineTo((lang - rand + 0.25) * PX, yl); g.stroke();
    pkt.forEach(function (p) { var x = (p - pkt[0] + rand) * PX; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, yl - 0.3 * PX); g.lineTo(x, yl + 0.22 * PX); g.stroke(); g.lineWidth = 4; g.beginPath(); g.moveTo(x - 0.1 * PX, yl + 0.1 * PX); g.lineTo(x + 0.1 * PX, yl - 0.1 * PX); g.stroke(); });
    g.font = '500 ' + Math.round(0.3 * PX) + 'px "IBM Plex Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    texte.forEach(function (t, i) { g.fillText(t, ((pkt[i] + pkt[i + 1]) / 2 - pkt[0] + rand) * PX, yl - 0.13 * PX); });
    return { c: c, lang: lang, hoch: hoch, mitte: (pkt[0] + pkt[pkt.length - 1]) / 2 };
  }
  var a = kette([-5, 5, 8.9], ['10,00', '3,90']); blatt(a.c, a.lang, a.hoch, a.mitte, 8.65, 0, 0.034);
  var b = kette([-4, 4], ['8,00']); blatt(b.c, b.lang, b.hoch, -8.6, 0, Math.PI / 2);
}
var masse = [], masseDeck = 1, garten = [], gartenDeck = 1;

/* ---------- Themen ---------- */
function sv(x, s, n) { return V(x, YF - s * SIN + n * COS, s * COS + n * SIN); }
var THEMEN = [
  { id: 'dach', name: 'Dach', wer: 'Dachdecker', kunde: 'Dein Kunde gibt Dachform, Fläche und Wunschziegel an.', betrieb: 'Du bekommst die Anfrage mit Maßen, Fotos vom Dach und Wunschtermin.',
    anker: sv(1.4, 0.9, 0.1), sicht: { t: V(0.2, 5.0, 2.2), az: 0.50, el: 0.56, f: 0.80 }, bau: 1 },
  { id: 'dachstuhl', name: 'Dachstuhl und Holzbau', kurz: 'Dachstuhl', wer: 'Zimmerer', kunde: 'Dein Kunde stellt Hausbreite, Dachneigung und Dachform ein und sieht den Dachstuhl sofort.', betrieb: 'Du bekommst die Maße und eine Holzliste als Grundlage für dein Angebot.',
    anker: V(5.42, YF - 1.3 * TAN, 1.3), sicht: { t: V(-1.1, 4.6, 1.4), az: 0.60, el: 0.20, f: 0.90 }, bau: 1 },
  { id: 'fenster', name: 'Fenster und Türen', wer: 'Fensterbauer, Tischler', kunde: 'Dein Kunde wählt Größe, Aufteilung, Farbe und Glas.', betrieb: 'Du bekommst jedes Fenster mit Maß, Ausführung und Foto der Einbaustelle.',
    anker: V(0.9, 1.25, 4.02), sicht: { t: V(-0.6, 1.7, 4.0), az: 0.32, el: 0.14, f: 0.66 }, bau: 1 },
  { id: 'carport', name: 'Carport und Terrasse', kurz: 'Carport', wer: 'Zimmerer, Holzbau', kunde: 'Dein Kunde stellt Breite, Länge und Dach selbst ein.', betrieb: 'Du bekommst die Anfrage mit Maßen, Stückliste und Richtpreis.',
    anker: V(7.4, 2.77, 0.6), sicht: { t: V(1.7, 1.9, 3.4), az: 0.50, el: 0.38, f: 0.96 }, bau: 2.6 },
  { id: 'boden', name: 'Boden und Fliesen', wort: false, wer: 'Bodenleger, Fliesenleger', kunde: 'Dein Kunde gibt den Raum ein und wählt Belag und Verlegemuster.', betrieb: 'Du bekommst Fläche, Verschnitt und Materialmenge fertig ausgerechnet.',
    anker: V(-3.6, 0.8, 4.0), sicht: { t: V(-2.6, 0.8, 2.2), az: 0.12, el: 0.36, f: 0.43 }, bau: 2.6 },
  { id: 'bad', name: 'Bad und Heizung', wort: false, wer: 'Installateur', kunde: 'Dein Kunde beantwortet ein paar einfache Fragen und lädt Fotos von Bad oder Heizung hoch.', betrieb: 'Du weißt vor dem ersten Anruf, was da ist und was gewünscht wird.',
    anker: V(3.35, 1.95, 4.0), sicht: { t: V(0.7, 1.6, 2.8), az: 0.70, el: 0.32, f: 0.80 }, bau: 1 },
  { id: 'solar', name: 'Strom und Solar', kurz: 'Solar', wer: 'Elektriker', kunde: 'Dein Kunde gibt Dachfläche, Ausrichtung und Stromverbrauch an.', betrieb: 'Du bekommst die Anfrage mit Dachmaßen, Foto vom Zählerschrank und Wunschtermin.',
    anker: sv(-3.0, 1.9, 0.2), sicht: { t: V(-2.2, 4.9, 2.3), az: 0.36, el: 0.52, f: 0.60 }, bau: 2.0 },
  { id: 'fassade', name: 'Fassade und Farbe', kurz: 'Fassade', wer: 'Maler, Stuckateur', kunde: 'Dein Kunde gibt Fläche und Untergrund an und sucht den Farbton aus.', betrieb: 'Du bekommst Quadratmeter, Fotos der Wand und den Wunschtermin für die Besichtigung.',
    anker: V(5.0, 4.3, -1.6), tief: 1.15, sicht: { t: V(-4.0, 2.9, 1.6), az: -0.72, el: 0.20, f: 0.78 }, bau: 2.2 },
  { id: 'schaden', name: 'Schaden melden', wort: false, wer: 'für alle Gewerke', kunde: 'Dein Kunde macht ein Foto, zeigt die Stelle und schreibt zwei Sätze dazu.', betrieb: 'Du siehst sofort, wie eilig es ist und was du mitbringen musst.',
    anker: sv(3.6, L - 0.18 - 2.5 * 0.345, 0.12), sicht: { t: V(0.4, 3.9, 3.4), az: 0.62, el: 0.50, f: 0.66 }, bau: 1 }
];
var zust = {}, aktiv = null, vorId = null;
THEMEN.forEach(function (t, i) { t.nr = (i < 9 ? '0' : '') + (i + 1); zust[t.id] = { p: 0, b: 1, ziel: 0, warte: 0 }; });

var _o = new T.Object3D();
function verlege(feld, b, an, p) {
  var m = feld.m; m.visible = p > 0.002; if (!m.visible) return;
  for (var i = 0; i < feld.liste.length; i++) {
    var d = feld.liste[i], k = an ? stueck(b, d.reihe / feld.reihen * 0.82, d.reihe / feld.reihen * 0.82 + 0.14) : 1, e = aus3(k);
    _o.position.set(d.x, feld.y + (1 - e) * 0.4, d.z); _o.scale.set(k > 0 ? d.l : 0.0001, 1, k > 0 ? d.b : 0.0001); _o.rotation.set(0, 0, (1 - e) * 0.25); _o.updateMatrix(); m.setMatrixAt(i, _o.matrix);
  }
  m.instanceMatrix.needsUpdate = true;
}
function wende() {
  function e(id) { return glatt(zust[id].p); }
  var pd = e('dach'), ps = e('dachstuhl'), pf = e('fenster'), pc = e('carport'), pb = e('boden'), pba = e('bad'), pso = e('solar'), pfa = e('fassade'), psc = e('schaden');
  // Dach
  mix(S.ziegel, pd); mix(S.first, pd); mix(S.kamin, stueck(pd, 0.45, 1)); mix(S.rinne, Math.max(stueck(pd, 0, 0.5), pso * 0));
  // Dachstuhl: Deckel klappt am First auf
  B.deckel.rotation.x = -0.52 * glatt(stueck(zust.dachstuhl.p, 0, 0.75)); mix(S.stuhl, stueck(zust.dachstuhl.p, 0.2, 1));
  // Fenster und Türen
  mix(S.rahmen, pf); mix(S.glas, Math.max(pf, pba)); mix(S.tuer, pf); mix(S.griff, pf);
  var w = glatt(stueck(zust.fenster.p, 0.35, 1));
  alleFluegel.forEach(function (fl, i) { fl.rotation.y = fl.userData.dir * w * (i === 2 ? 0.5 : 1.05); });
  B.tuerblatt.rotation.y = 1.2 * w;
  // Carport und Terrasse
  mix(S.carport, pc); mix(S.terrasse, pc); mix(S.pflaster, pc);
  var bc = zust.carport.b, ac = zust.carport.ziel === 1, zaehl = [0, 0, 0, 0, 0, 0];
  B.carport.forEach(function (t) {
    var s0 = 0.03 + t.stufe * 0.15 + (zaehl[t.stufe]++) * 0.012, k = ac ? stueck(bc, s0, s0 + 0.2) : 1, ee = aus3(k);
    t.m.visible = k > 0; t.m.position.y = t.ruhe.y + (1 - ee) * 1.5;
  });
  B.terrasse.forEach(function (t) { var s0 = 0.12 + t.i / B.terrasse.length * 0.68, k = ac ? stueck(bc, s0, s0 + 0.16) : 1, ee = aus3(k); t.m.visible = k > 0; t.m.position.y = t.ruhe.y + (1 - ee) * 0.6; t.m.rotation.x = (1 - ee) * 0.35; });
  // Boden und Fliesen
  var sw = 1 - 0.86 * glatt(stueck(zust.boden.p, 0, 0.55)); B.vWohn.scale.y = sw;
  mix(S.parkett, stueck(pb, 0, 0.6)); mix(S.bodenfliese, stueck(pb, 0, 0.6));
  verlege(B.dielen, zust.boden.b, zust.boden.ziel === 1, pb); verlege(B.fliesen, zust.boden.b * 1.6, zust.boden.ziel === 1, pb);
  // Bad und Heizung
  B.vBad.scale.y = 1 - 0.86 * glatt(stueck(zust.bad.p, 0, 0.55));
  var pw = stueck(zust.bad.p, 0.3, 1); mix(S.badwand, pw); mix(S.badboden, pw); mix(S.moebel, pba); mix(S.kupfer, pba); mix(S.chrom, pba); mix(S.spiegel, pba);
  // Strom und Solar
  var bs = zust.solar.b, as = zust.solar.ziel === 1;
  B.solar.forEach(function (t) {
    var s0 = 0.05 + t.i * 0.07, k = as ? stueck(bs, s0, s0 + 0.28) : 1, ee = aus3(k), sk = (as && bs < 1) ? (k > 0 ? 1 : 0) : pso;
    t.g.visible = pso > 0.002 && sk > 0.002; t.g.position.set(t.ruhe.x, t.ruhe.y + (1 - ee) * 1.7, t.ruhe.z - (1 - ee) * 0.5); t.g.scale.setScalar(Math.max(0.001, sk)); t.g.rotation.x = (1 - ee) * 0.3;
  });
  mix(S.wallbox, pso); mix(S.kabel, pso); S.lampe.emissive.setRGB(1.0 * pso, 0.74 * pso, 0.42 * pso);
  // Fassade und Farbe
  mix(S.wand, pfa); mix(S.sockel, pfa);
  var bf = zust.fassade.b, af = zust.fassade.ziel === 1;
  B.schichten.forEach(function (t, i) {
    var s0 = 0.38 + i * 0.13, k = (af && bf < 1) ? aus3(stueck(bf, s0, s0 + 0.24)) : pfa;
    t.m.visible = k > 0.002; t.m.scale.x = Math.max(0.002, k); t.m.position.x = t.x - t.d / 2 + t.d / 2 * Math.max(0.002, k);
  });
  // Schaden melden: vier Ziegel sind verrutscht
  mix(S.schadenziegel, Math.max(pd, psc)); mix(S.bahn, psc);
  var ver = [[0.02, 0.0, 0.42, 0.0, 0.0, 0.16], [0.14, 0.03, 0.95, 0.25, 0.5, -0.3], [-0.05, 0.02, 0.2, 0.1, -0.22, 0.0], [0.1, 0.05, 1.3, -0.3, 0.9, 0.5]];
  B.schaden.forEach(function (t) { var v = ver[t.idx]; t.m.position.set(t.ruhe.x + v[0] * psc, t.ruhe.y + v[1] * psc, t.ruhe.z + v[2] * psc); t.m.rotation.set(-B.DELTA + v[3] * psc, v[4] * psc, v[5] * psc); });
}

function waehle(id) {
  if (id && !zust[id]) id = null;
  if (id) vorfuehrungStopp();
  aktiv = id;
  THEMEN.forEach(function (t) { var z = zust[t.id]; z.ziel = (t.id === id || t.id === vorId) ? 1 : 0; if (t.id === id) { z.b = 0; z.warte = 0.45; } });
  if (id) { var th = thema(id), s = th.sicht; fliege({ t: s.t, az: s.az, el: s.el, d: D0 * s.f * (klein ? 1.12 : 1) }, 1.5); }
  setzeVersatz();
  melde('thema'); an();
}
/* Vorschau beim Überfahren: das Bauteil zeigt kurz sein Material, ohne Kamerafahrt */
function zeige(id) {
  if (id && !zust[id]) id = null; if (id === vorId) return; vorId = id;
  THEMEN.forEach(function (t) { zust[t.id].ziel = (t.id === aktiv || t.id === vorId) ? 1 : 0; }); melde('zeigt'); an();
}
function vorschau(id) { if (id) vorfuehrungStopp(); zeige(id); }

/* Vorführung im Ruhezustand: reihum bekommt ein Thema kurz sein Material, ohne Kamerafahrt. Endet bei der ersten Bedienung. */
var vf = { an: false, i: -1, uhr: 0, phase: 'warte', bis: 0, id: null };
function vorfuehrungStart() {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  vf.an = true; vf.phase = 'warte'; vf.bis = performance.now() + 1500; vf.uhr = setInterval(vfTakt, 150);
}
function vfTakt() {   // Takt nach dem Zustand, nicht nach der Uhr allein: auch ein langsamer Rechner zeigt jedes Material ganz
  if (!vf.an) return; var jetzt = performance.now();
  if (vf.phase === 'warte') {
    if (jetzt < vf.bis || document.hidden || aktiv || (window.scrollY || window.pageYOffset || 0) > el.clientHeight * 0.55) return;
    vf.i = (vf.i + 1) % THEMEN.length; vf.id = THEMEN[vf.i].id; zeige(vf.id); vf.phase = 'ein';
  } else if (vf.phase === 'ein') { if (zust[vf.id].p >= 1) { vf.phase = 'steht'; vf.bis = jetzt + 1300; } }
  else if (vf.phase === 'steht') { if (jetzt >= vf.bis) { zeige(null); vf.phase = 'aus'; } }
  else if (zust[vf.id].p <= 0) { vf.phase = 'warte'; vf.bis = jetzt + 1100; }
}
function vorfuehrungStopp() { if (!vf.an) return; vf.an = false; clearInterval(vf.uhr); zeige(null); }
function thema(id) { for (var i = 0; i < THEMEN.length; i++) if (THEMEN[i].id === id) return THEMEN[i]; return null; }
function ganz() { waehle(null); fliege(START, 1.3); erstesMal(); }

/* ---------- Bildschleife: zeichnet nur, wenn sich etwas bewegt ---------- */
function an() { if (!laeuft) { laeuft = true; letzte = performance.now(); requestAnimationFrame(bild); } }
function bild(jetzt) {
  var dt = Math.min(0.05, Math.max(0.001, (jetzt - letzte) / 1000)); letzte = jetzt; var bewegt = false;
  if (flug) {
    flug.t = Math.min(1, flug.t + dt / flug.dauer); var k = flug.t < 0.5 ? 4 * flug.t * flug.t * flug.t : 1 - Math.pow(-2 * flug.t + 2, 3) / 2;
    ist.t.lerpVectors(flug.von.t, flug.zu.t, k); ist.az = flug.von.az + flug.daz * k; ist.el = flug.von.el + (flug.zu.el - flug.von.el) * k;
    ist.d = Math.exp(Math.log(flug.von.d) + (Math.log(flug.zu.d) - Math.log(flug.von.d)) * k);
    ziel.t.copy(ist.t); ziel.az = ist.az; ziel.el = ist.el; ziel.d = ist.d; if (flug.t >= 1) flug = null; bewegt = true;
  } else {
    var a = 1 - Math.exp(-dt * 12), rest = ist.t.distanceTo(ziel.t) + Math.abs(ziel.az - ist.az) * 5 + Math.abs(ziel.el - ist.el) * 5 + Math.abs(ziel.d - ist.d);
    if (rest > 0.002) { ist.t.lerp(ziel.t, a); ist.az += (ziel.az - ist.az) * a; ist.el += (ziel.el - ist.el) * a; ist.d += (ziel.d - ist.d) * a; bewegt = true; }
    else if (rest > 0) { ist.t.copy(ziel.t); ist.az = ziel.az; ist.el = ziel.el; ist.d = ziel.d; brauchtBild = true; }
  }
  if (Math.abs(versatz.zy - versatz.y) > 0.0005 || Math.abs(versatz.zx - versatz.x) > 0.0005) {
    var av = 1 - Math.exp(-dt * 5); versatz.y += (versatz.zy - versatz.y) * av; versatz.x += (versatz.zx - versatz.x) * av;
    kamera.setViewOffset(el.clientWidth, el.clientHeight, versatz.x * el.clientWidth, versatz.y * el.clientHeight, el.clientWidth, el.clientHeight); kamera.updateProjectionMatrix(); bewegt = true;
  }
  var mz = aktiv ? 0 : 1;
  if (masseDeck !== mz) { masseDeck += (mz - masseDeck) * (1 - Math.exp(-dt * 7)); if (Math.abs(masseDeck - mz) < 0.006) masseDeck = mz; masse.forEach(function (m) { m.material.opacity = masseDeck; m.visible = masseDeck > 0.01; }); bewegt = true; }
  if (gartenDeck !== mz) {
    gartenDeck += (mz - gartenDeck) * (1 - Math.exp(-dt * 4.5)); if (Math.abs(gartenDeck - mz) < 0.004) gartenDeck = mz;
    var gs = gartenDeck * gartenDeck * (3 - 2 * gartenDeck);
    garten.forEach(function (o) {
      if (o.m) { o.m.scale.y = Math.max(gs, 0.001); o.m.position.y = o.y * gs; o.m.visible = gs > 0.004; }
      else { o.g.scale.setScalar(Math.max(gs, 0.001)); o.g.position.set(o.x * (1 - gs), 0, o.z * (1 - gs)); o.g.visible = gs > 0.004; }
    });
    brauchtSchatten = true; bewegt = true;
  }
  var th = false;
  THEMEN.forEach(function (t) {
    var z = zust[t.id];
    if (z.p !== z.ziel) { var v = dt / (z.ziel ? (t.id === aktiv ? 1.5 : (vf.an ? 1.1 : 0.8)) : (vf.an ? 0.95 : 0.75)); z.p = z.ziel ? Math.min(1, z.p + v) : Math.max(0, z.p - v); th = true; }
    if (z.ziel === 1 && z.b < 1) { if (z.warte > 0) z.warte -= dt; else z.b = Math.min(1, z.b + dt / t.bau); th = true; }
  });
  if (th) { wende(); brauchtSchatten = true; bewegt = true; }
  if (bewegt || brauchtBild) {
    setzeKamera();
    if (brauchtSchatten) { renderer.shadowMap.needsUpdate = true; brauchtSchatten = false; }
    renderer.render(szene, kamera); brauchtBild = false; bilder++; melde('bild');
  }
  if (bewegt) { brauchtBild = true; requestAnimationFrame(bild); } else laeuft = false;
}
var bilder = 0;
function melde(was) { hoerer.forEach(function (h) { if (h.was === was) h.fn(); }); }

/* ---------- Punkte fürs Beschriften ---------- */
var _v = new T.Vector3(), _r = new T.Vector3();
function aufSchirm(p) {
  _v.copy(p).project(kamera); return { x: (_v.x * 0.5 + 0.5) * el.clientWidth, y: (-_v.y * 0.5 + 0.5) * el.clientHeight, vorn: _v.z < 1 };
}
function anker() {
  return THEMEN.map(function (t) {
    var s = aufSchirm(t.anker); _r.subVectors(t.anker, kamera.position); var d = _r.length(); _r.normalize();
    strahl.set(kamera.position, _r); strahl.far = d - (t.tief || 0.45); var h = strahl.intersectObjects(huelle.children, false); strahl.far = Infinity;
    return { id: t.id, x: s.x, y: s.y, vorn: s.vorn, verdeckt: h.length > 0 };
  });
}

function start(element) {
  el = element; baueStoffe();
  renderer = new T.WebGLRenderer({ canvas: el.querySelector('canvas'), antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.outputEncoding = T.sRGBEncoding; renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  klein = el.clientWidth < 900;
  szene = new T.Scene(); kamera = new T.PerspectiveCamera(FOV, 1, 0.6, 180);
  szene.add(new T.HemisphereLight(new T.Color(0.42, 0.44, 0.47), new T.Color(0.35, 0.325, 0.30), 1));
  sonne = new T.DirectionalLight(new T.Color(1, 0.968, 0.915), 0.72); sonne.position.set(-15.5, 22.5, 17.5); sonne.target.position.set(0, 1, 1); szene.add(sonne, sonne.target);
  sonne.castShadow = true; var sm = klein ? 2048 : 4096; sonne.shadow.mapSize.set(sm, sm);
  var sc = sonne.shadow.camera; sc.left = -16; sc.right = 16; sc.top = 15; sc.bottom = -14; sc.near = 4; sc.far = 80; sc.updateProjectionMatrix();
  sonne.shadow.bias = -0.0005; sonne.shadow.normalBias = 0.028; sonne.shadow.radius = klein ? 1.6 : 2.4;
  var auf = new T.DirectionalLight(new T.Color(0.9, 0.94, 1), 0.12); auf.position.set(16, 7, 8); szene.add(auf);
  var tisch = new T.Mesh(new T.PlaneGeometry(160, 160), new T.ShadowMaterial({ opacity: 0.26 })); tisch.rotation.x = -Math.PI / 2; tisch.position.y = -0.62; tisch.receiveShadow = true; szene.add(tisch);
  var haus = baueModell(szene); baueHuelle(); wende();
  if (document.fonts && document.fonts.load) document.fonts.load('500 40px "IBM Plex Mono"').then(function () { baueMasse(haus); brauchtBild = true; an(); }, function () { baueMasse(haus); brauchtBild = true; an(); });
  else baueMasse(haus);
  bedienung(); groesse();
  if (window.ResizeObserver) new ResizeObserver(groesse).observe(el); else window.addEventListener('resize', groesse);
  ist.d = ziel.d = D0; an(); vorfuehrungStart();
}
return {
  start: start, themen: THEMEN, waehle: waehle, ganz: ganz, vorschau: vorschau, zeigt: function () { return vorId; }, stoppVorfuehrung: vorfuehrungStopp,
  schirm: function (p) { var q = aufSchirm(new T.Vector3(p[0], p[1], p[2])); return [q.x, q.y]; },
  punktUnter: function (cx, cy) { var p = punktUnter(cx, cy); return p ? [p.x, p.y, p.z] : null; }, meterPx: function () { return el.clientHeight / (2 * D0 * Math.tan(FOV * Math.PI / 360)); }, anker: anker, aufSchirm: aufSchirm,
  zoom: function (f) { zoomAuf(null, f); },
  beim: function (was, fn) { hoerer.push({ was: was, fn: fn }); },
  aktiv: function () { return aktiv; },
  sieh: function (o) { flug = null; ist.t.set(o.t[0], o.t[1], o.t[2]); ist.az = o.az; ist.el = o.el; ist.d = o.d; ziel.t.copy(ist.t); ziel.az = ist.az; ziel.el = ist.el; ziel.d = ist.d; brauchtBild = true; an(); },
  schadenPunkt: function () { B.deckel.updateMatrixWorld(true); return aufSchirm(B.deckel.localToWorld(B.schadenPunkt.clone())); },
  zustand: function () { return { d: +ist.d.toFixed(3), zielD: +ziel.d.toFixed(3), D0: +D0.toFixed(3), az: +ist.az.toFixed(3), el: +ist.el.toFixed(3), t: [+ist.t.x.toFixed(2), +ist.t.y.toFixed(2), +ist.t.z.toFixed(2)], aktiv: aktiv, laeuft: laeuft, bilder: bilder, vf: vf.an, vfPhase: vf.an ? vf.phase : null, zeigt: vorId, versatz: [+versatz.x.toFixed(3), +versatz.y.toFixed(3)], kamera: [+kamera.position.x.toFixed(2), +kamera.position.y.toFixed(2), +kamera.position.z.toFixed(2)], innen: drin(kamera.position), p: aktiv ? +zust[aktiv].p.toFixed(2) : 0, klein: klein }; }
};
})();
