/* Blaupause: malt das Papier (Wolken wie bei echten Lichtpausen, Radierspuren, Korn) einmal beim Laden. */
(function () {
  'use strict';
  function zufall(seed) { var s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  var r = zufall(19), G = 64, gitter = new Float32Array(G * G);
  for (var i = 0; i < G * G; i++) gitter[i] = r();
  function wert(x, y) {
    var xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
    var a = gitter[(xi & 63) + ((yi & 63) << 6)], b = gitter[((xi + 1) & 63) + ((yi & 63) << 6)], c = gitter[(xi & 63) + (((yi + 1) & 63) << 6)], d = gitter[((xi + 1) & 63) + (((yi + 1) & 63) << 6)];
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  }
  function fbm(x, y) { return 0.5 * wert(x, y) + 0.25 * wert(x * 2.1 + 7, y * 2.1 + 3) + 0.125 * wert(x * 4.3 + 1, y * 4.3 + 9) + 0.0625 * wert(x * 8.7, y * 8.7); }
  try {
    var W = 800, H = 500, c = document.createElement('canvas'); c.width = W; c.height = H;
    var g = c.getContext('2d'), d = g.createImageData(W, H), a = d.data;
    var tief = [9, 33, 92], blau = [23, 71, 158], licht = [44, 104, 204];
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
      var n = fbm(x / 170, y / 150), m = fbm(x / 46 + 20, y / 40 + 11), v = (n - 0.47) * 2.4 + (m - 0.47) * 0.5;
      var dx = (x / W - 0.5) * 2, dy = (y / H - 0.5) * 2; v -= (dx * dx * dx * dx + dy * dy * dy * dy) * 0.42;
      var f = v > 0 ? licht : tief, t = Math.min(1, Math.abs(v)) * (v > 0 ? 0.62 : 0.72), o = (y * W + x) * 4;
      a[o] = blau[0] + (f[0] - blau[0]) * t; a[o + 1] = blau[1] + (f[1] - blau[1]) * t; a[o + 2] = blau[2] + (f[2] - blau[2]) * t; a[o + 3] = 255;
    }
    g.putImageData(d, 0, 0);
    /* Radierspuren: helle, verwischte Schlieren */
    g.filter = 'blur(5px)';
    [[150, 380, 150, 26, -0.12], [560, 96, 120, 18, 0.2], [690, 400, 90, 20, -0.3]].forEach(function (s) {
      g.save(); g.translate(s[0], s[1]); g.rotate(s[4]);
      for (var k = 0; k < 9; k++) { g.fillStyle = 'rgba(214,228,250,' + (0.025 + r() * 0.035) + ')'; g.beginPath(); g.ellipse((r() - 0.5) * 30, (r() - 0.5) * s[3], s[2] * (0.5 + r() * 0.5), 3 + r() * 6, (r() - 0.5) * 0.2, 0, 7); g.fill(); }
      g.restore();
    });
    g.filter = 'none';
    /* Staub und kleine Lichtpunkte */
    for (var k = 0; k < 260; k++) { g.fillStyle = 'rgba(235,242,255,' + (0.05 + r() * 0.16) + ')'; g.fillRect(r() * W, r() * H, 0.6 + r() * 1.2, 0.6 + r() * 1.2); }
    document.documentElement.style.setProperty('--wolken', 'url(' + c.toDataURL('image/jpeg', 0.86) + ')');
    var K = 220, k2 = document.createElement('canvas'); k2.width = k2.height = K; var g2 = k2.getContext('2d'), d2 = g2.createImageData(K, K), a2 = d2.data;
    for (var q = 0; q < K * K * 4; q += 4) { var z = 128 + (r() - 0.5) * 34 + (r() - 0.5) * 22; a2[q] = a2[q + 1] = a2[q + 2] = z; a2[q + 3] = 255; }
    g2.putImageData(d2, 0, 0);
    document.documentElement.style.setProperty('--korn', 'url(' + k2.toDataURL('image/png') + ')');
  } catch (e) { /* ohne Leinwand bleibt der schlichte Verlauf aus der CSS */ }
})();
