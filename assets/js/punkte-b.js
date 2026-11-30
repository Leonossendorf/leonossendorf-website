/* Konzept B „Nach Maß“ der Pünktchen-Konzepte (Runde 3, Lumen 29.11.2026). Läuft nach punkte-kern.js (window.PK).
   Die Seite ist hell und ruhig. Die Punkte leben nur im Browserfenster neben den Betriebsarten und bauen dort eine Website-Miniatur
   der gewählten Art, jeweils mit der Bewegung, die zu diesem Betrieb passt (Tabelle STIL): Praxis ruhig und exakt, Restaurant lebendig.
   Dazu: Logo aus Punkten (PK.kopfLogo), am Schluss die Unterschrift „lo“ (eigener Schreiber, siehe unterschrift()) und der Pfeil (PK.pfeil).

   Teil RECHNEN (ohne Seite, läuft zum Prüfen auch in Node):
     MINI      sieben Website-Miniaturen aus einfachen Bausteinen (Fläche 300 breit, h hoch, h aus dem Seitenverhältnis des Fensters)
     bauForm   Bausteine als sauberes Punktraster wie gedruckt: Flächen im Sechseck-Raster, Linien und Rahmen als Punkte in gleichem
               Abstand, Bildflächen als Halbton (Punktgröße folgt einem Verlauf). Jede Miniatur hat so viele Punkte, wie sie braucht;
               fuelle() bringt sie auf genau N Ziele (übrige Punkte liegen unsichtbar auf vorhandenen).
     Schwarm   Zuordnung Punkt → Ziel (kd = kurze, geordnete Wege; reihen; hoehe; zufall), Bahnen (gerade, Bogen, Winkel, Ast, Wirbel,
               Blende, Zeilen), fester Zeitschritt
     lo        das kleine „lo“ aus Punkten, aus dem beim ersten Besuch die erste Miniatur entsteht (loKern, loPunkte, Schwarm.ausLo)
   Teil SEITE: Fenster (Größe, Auswahl, Zeichnen, Schlafen), Schluss (Unterschrift, Pfeil).
   Lumen 30.11. (Gegenprüfung): Handy-Auswahl nach der Mitte des freien Bereichs, Wechsel erst bei Scroll-Ruhe; ruhige Wechsel für Praxis,
   Therapie und Kanzlei; erster Aufbau aus dem lo; Pfeil am Handy früher.
   Grundsätze: jeder Wechsel startet beim aktuellen Stand, nichts startet neu, im Ruhezustand steht immer eine fertige Miniatur,
   gezeichnet wird nur, solange sich etwas bewegt. „Bewegung aus“ / „Große Schrift“: alles steht sofort fertig da. */
(function () {
  'use strict';
  /* RECHNEN-START */
  var A_VOLL = .9, A_LICHT = .66, A_BILD = .8, SCHRITT = 1000 / 60;
  function klemme(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  /* kleiner Zufallsgenerator mit Startwert: dieselbe Miniatur sieht bei jedem Aufbau gleich aus */
  function zufall(saat) {
    var a = saat >>> 0;
    return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  /* ---------------------------------------------------------------- Bausteine
     F gefülltes Rechteck (r = Rundung, auch [oben links, oben rechts, unten rechts, unten links]), U Rahmen (s = Strichstärke),
     K Kreis, KR Kreisring, LI Linie (ab = eigener Punktabstand), ZE Schriftzeichen (nur das § der Kanzlei).
     p: ton 1 = voll (Text, Knöpfe, Linien), 2 = licht (Bildflächen: weiteres Raster, Halbton nach verlauf: senk, diag, rand, mitte);
        z = Reihe (Wellen), eb + via = Baum, frei = hält Abstand zu den Bausteinen davor (Beschriftung in getönter Fläche). */
  function teil(o, p) { o.ton = 1; o.z = 0; o.eb = 0; if (p) for (var k in p) o[k] = p[k]; return o; }
  function F(x, y, w, h, r, p) { return teil({ t: 'f', x: x, y: y, w: w, h: h, r: r || 0 }, p); }
  function U(x, y, w, h, r, s, p) { return teil({ t: 'u', x: x, y: y, w: w, h: h, r: r || 0, s: s }, p); }
  function K(cx, cy, r, p) { return teil({ t: 'k', x: cx - r, y: cy - r, w: 2 * r, h: 2 * r, cx: cx, cy: cy, r: r }, p); }
  function KR(cx, cy, r, s, p) { return teil({ t: 'kr', x: cx - r, y: cy - r, w: 2 * r, h: 2 * r, cx: cx, cy: cy, r: r, s: s }, p); }
  function LI(x1, y1, x2, y2, s, p) { return teil({ t: 'l', x: Math.min(x1, x2) - s / 2, y: Math.min(y1, y2) - s / 2, w: Math.abs(x2 - x1) + s, h: Math.abs(y2 - y1) + s, x1: x1, y1: y1, x2: x2, y2: y2, s: s }, p); }
  /* HK obere Hälfte eines Kreises (Schultern im Porträt) */
  function HK(cx, cy, r, p) { return teil({ t: 'h', x: cx - r, y: cy - r, w: 2 * r, h: r, cx: cx, cy: cy, r: r }, p); }
  function ZE(ch, cx, cy, gr, p) { return teil({ t: 'z', x: cx - gr * .5, y: cy - gr * .62, w: gr, h: gr * 1.24, cx: cx, cy: cy, gr: gr, ch: ch }, p); }
  /* Kreuz (Praxis-Zeichen) als eine Fläche, damit das Raster durchgeht */
  function KZ(cx, cy, gr, dicke, p) { var a = F(cx - dicke / 2, cy - gr / 2, dicke, gr, 1.2), b = F(cx - gr / 2, cy - dicke / 2, gr, dicke, 1.2); return teil({ t: 'v', x: cx - gr / 2, y: cy - gr / 2, w: gr, h: gr, teile: [a, b] }, p); }
  /* Menü oben rechts: n kurze Zeilen, rechtsbündig bis ende */
  function menue(L, n, ende) { var b = [18, 22, 18], x = ende || 284, i; for (i = n - 1; i >= 0; i--) { x -= b[i]; L.push(F(x, 16.6, b[i], 3.6, 1.8)); x -= 9; } }

  /* ---------------------------------------------------------------- Die sieben Miniaturen (nur Formen, keine Texte, keine Namen) */
  var MINI = {
    /* Kopfzeile mit Kreuz, großer runder Termin-Knopf, Sprechzeiten in zwei Spalten, drei runde Team-Bilder */
    praxis: function (h) {
      var L = [], y = 46 + (h - 207) * .2, ty = h - 41 - (h - 207) * .12, tr = 18 + (h - 207) * .03, i;
      L.push(KZ(23.5, 19.5, 17, 6.2), F(39, 17.2, 40, 3.6, 1.8)); menue(L, 3);
      L.push(F(16, y, 120, 10, 2.5), F(16, y + 15, 88, 10, 2.5));
      L.push(F(16, y + 33, 112, 3.6, 1.8), F(16, y + 41, 94, 3.6, 1.8));
      L.push(F(16, y + 55, 84, 24, 12));
      L.push(U(166, y - 10, 118, 82, 8, 1.2), F(176, y, 50, 5.4, 2.7));
      for (i = 0; i < 5; i++) L.push(F(176, y + 15 + i * 11, 24, 3.6, 1.8), F(212, y + 15 + i * 11, i === 4 ? 34 : 62, 3.6, 1.8));
      /* Lumen 30.11.: die Team-Fotos als kleine Porträts (Kopf und Schultern satt, heller Bildgrund mit Abstand drumherum);
         vorher ein Halbton-Verlauf, der wie eine Kugel wirkte */
      [60, 150, 240].forEach(function (cx) {
        L.push(K(cx, ty - tr * .22, tr * .3), HK(cx, ty + tr * .74, tr * .6),
          K(cx, ty, tr, { ton: 2, frei: 1 }), F(cx - 15, ty + tr + 6, 30, 3.6, 1.8));
      });
      return L;
    },
    /* großes, weich gerundetes Bild (Bogen), wenige kurze Textzeilen, ein ruhiger Knopf (nur Umriss) */
    psychotherapie: function (h) {
      var L = [], y = 36 + (h - 52) / 2 - 43;
      L.push(K(22, 19, 6), F(34, 17.2, 46, 3.6, 1.8)); menue(L, 2);
      L.push(F(164, 36, 120, h - 52, [60, 60, 14, 14], { ton: 2, verlauf: 'senk' }));
      L.push(F(16, y, 112, 8.5, 2.2), F(16, y + 13, 80, 8.5, 2.2));
      L.push(F(16, y + 32, 120, 3.6, 1.8), F(16, y + 40, 108, 3.6, 1.8), F(16, y + 48, 74, 3.6, 1.8));
      L.push(U(16, y + 63, 80, 22, 11, 1.4), F(32, y + 72.2, 48, 3.6, 1.8));
      return L;
    },
    /* Kopfzeile, Kursplan als Raster aus Zellen (belegt = getönt mit Kursname, frei = Umriss), ein Knopf */
    physio: function (h) {
      var L = [], gy = 74 + Math.max(0, h - 230) * .25, ch = Math.min(34, (h - 54 - gy) / 3), cw = 49.6, muster = ['10101', '01101', '10010'], i, j, x, y;
      L.push(K(21, 19, 5.5), F(32, 17.2, 44, 3.6, 1.8)); menue(L, 2, 236); L.push(F(246, 12.5, 38, 13, 6.5));
      L.push(F(16, 37, 132, 9, 2.2, { z: 1 }), F(16, 52, 98, 3.6, 1.8, { z: 1 }));
      for (j = 0; j < 5; j++) L.push(F(16 + j * (cw + 5), gy - 9.5, 18, 3.4, 1.7, { z: 2 }));
      for (i = 0; i < 3; i++) for (j = 0; j < 5; j++) {
        x = 16 + j * (cw + 5); y = gy + i * (ch + 5);
        if (muster[i][j] === '1') L.push(F(x + 6, y + 6, 26, 3.6, 1.8, { z: 3 + i }), F(x, y, cw, ch, 4, { ton: 2, z: 3 + i, frei: 1 }));   /* zuerst der Kursname, dann die Tönung drumherum */
        else L.push(U(x, y, cw, ch, 4, 1.3, { z: 3 + i }));
      }
      L.push(F(16, h - 33, 80, 20, 10, { z: 6 }));
      return L;
    },
    /* Kopfzeile mit §, zwei strenge Textspalten (Blocksatz mit Absätzen), schmale Seitenleiste */
    kanzlei: function (h) {
      var L = [], b = h - 18, n = 0, y, i, m1, m2;
      L.push(ZE('§', 23, 19.5, 27), F(38, 17, 56, 4, 1)); menue(L, 3); L.push(LI(16, 33.5, 284, 33.5, 1));
      L.push(F(16, 44, 150, 9, 1.2));
      for (y = 62; y + 3.4 <= b; y += 8, n++) {
        m1 = n % 6; m2 = (n + 3) % 6;
        if (m1 !== 5) L.push(F(16, y, m1 === 4 ? 64 : 108, 3.4, .8));
        if (m2 !== 5) L.push(F(136, y, m2 === 4 ? 70 : 108, 3.4, .8));
      }
      L.push(LI(256, 44, 256, b, 1));
      for (i = 0; i < 6; i++) L.push(F(263, 46 + i * 12 + (i > 2 ? 10 : 0), i % 3 === 2 ? 14 : 21, 3.4, .8));
      return L;
    },
    /* großes Projektfoto, daneben ein Anfrageformular mit drei Feldern und Knopf */
    handwerk: function (h) {
      var L = [];
      L.push(F(16, 12.5, 13, 13, 2), F(35, 17.2, 50, 3.6, 1)); menue(L, 3);
      L.push(F(16, 36, 164, h - 54, 5, { ton: 2, verlauf: 'diag' }));
      L.push(F(194, 37, 70, 7, 1.5), F(194, 50, 84, 3.6, 1.5));
      [[62, 17], [85, 17], [108, Math.max(24, h - 160)]].forEach(function (f, i) {
        L.push(U(194, f[0], 90, f[1], 3, 1.6), F(201, f[0] + 6.8, i === 2 ? 44 : 30, 3.4, 1.5, { ton: 2 }));
      });
      L.push(F(194, h - 38, 90, 20, 3));
      return L;
    },
    /* großer runder Teller, Speisekarte mit Punkten bis zum Preis, Reservieren-Knopf */
    restaurant: function (h) {
      var L = [], R = Math.min(68, (h - 54) / 2), cy = 36 + (h - 50) / 2, nw = [46, 58, 40, 52, 44, 56], i, y;
      L.push(KR(22, 19, 6.5, 1.8), F(35, 17.2, 46, 3.6, 1.8)); menue(L, 3);
      L.push(KR(88, cy, R, 3.6), K(88, cy, R - 12, { ton: 2, verlauf: 'mitte' }));
      L.push(F(176, 39, 58, 7, 1.5));
      for (i = 0; i < 6 && (y = 58 + i * 14) < h - 52; i++) {
        L.push(F(176, y, nw[i], 3.6, 1.8), F(266, y, 18, 3.6, 1.8));
        L.push(LI(176 + nw[i] + 6, y + 1.8, 261, y + 1.8, 1.2, { ab: 4.6 }));
      }
      L.push(F(176, h - 36, 84, 20, 10));
      return L;
    },
    /* Etwas anderes: Seitenplan als Baum, oben ein Kasten, darunter drei, darunter weitere, sauber verzweigt */
    sonstiges: function (h) {
      var L = [], y0 = Math.max(12, h * .09), y2 = h - Math.max(12, h * .09) - 19, y1 = (y0 + 26 + y2) / 2 - 12,
        m1 = (y0 + 26 + y1) / 2, m2 = (y1 + 24 + y2) / 2, wurzel = [150, y0 + 26],
        aeste = [[51, [30, 72]], [150, [114, 150, 186]], [249, [228, 270]]];
      L.push(U(110, y0, 80, 26, 5, 2), F(124, y0 + 8.2, 52, 3.6, 1.8), F(124, y0 + 15, 34, 3, 1.5));
      L.push(LI(150, y0 + 26, 150, m1, 1.6, { eb: 1, via: wurzel }), LI(51, m1, 249, m1, 1.6, { eb: 1, via: wurzel }));
      aeste.forEach(function (a) {
        var cx = a[0], unten = [cx, y1 + 24], k = a[1];
        L.push(LI(cx, m1, cx, y1, 1.6, { eb: 1, via: wurzel }), U(cx - 34, y1, 68, 24, 4.5, 1.8, { eb: 1, via: wurzel }),
          F(cx - 24, y1 + 7.4, 42, 3.4, 1.7, { eb: 1, via: wurzel }), F(cx - 24, y1 + 13.6, 26, 3, 1.5, { eb: 1, via: wurzel }));
        L.push(LI(cx, y1 + 24, cx, m2, 1.5, { eb: 2, via: unten }), LI(k[0], m2, k[k.length - 1], m2, 1.5, { eb: 2, via: unten }));
        k.forEach(function (x) { L.push(LI(x, m2, x, y2, 1.5, { eb: 2, via: unten }), U(x - 15, y2, 30, 19, 3.5, 1.6, { eb: 2, via: unten }), F(x - 8, y2 + 8, 16, 3, 1.5, { eb: 2, via: unten })); });
      });
      return L;
    }
  };

  /* ---------------------------------------------------------------- Abstand zum Rand eines Bausteins (negativ = innen) */
  function abstand(e, x, y) {
    var hw, hh, dx, dy, r, qx, qy, vx, vy, q;
    if (e.t === 'v') return Math.min(abstand(e.teile[0], x, y), abstand(e.teile[1], x, y));
    if (e.t === 'k' || e.t === 'kr') return Math.sqrt((x - e.cx) * (x - e.cx) + (y - e.cy) * (y - e.cy)) - e.r;
    if (e.t === 'h') return Math.max(Math.sqrt((x - e.cx) * (x - e.cx) + (y - e.cy) * (y - e.cy)) - e.r, y - e.cy);
    if (e.t === 'l') {
      vx = e.x2 - e.x1; vy = e.y2 - e.y1; q = klemme(((x - e.x1) * vx + (y - e.y1) * vy) / (vx * vx + vy * vy || 1));
      dx = x - e.x1 - vx * q; dy = y - e.y1 - vy * q; return Math.sqrt(dx * dx + dy * dy) - e.s / 2;
    }
    hw = e.w / 2; hh = e.h / 2; dx = x - e.x - hw; dy = y - e.y - hh; r = e.r;
    if (typeof r !== 'number') r = dx < 0 ? (dy < 0 ? r[0] : r[3]) : (dy < 0 ? r[1] : r[2]);
    r = Math.min(r, hw, hh); qx = Math.abs(dx) - hw + r; qy = Math.abs(dy) - hh + r;
    return Math.sqrt(Math.max(qx, 0) * Math.max(qx, 0) + Math.max(qy, 0) * Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
  }
  /* wie nah ein Punkt an einem Baustein liegt (für frei): bei Rahmen und Ringen zählt nur der Strich */
  function naehe(e, x, y) {
    if (e.t === 'u' || e.t === 'kr') return Math.abs(abstand(e, x, y) + e.s / 2) - e.s / 2;
    if (e.t === 'z') return (x > e.x && x < e.x + e.w && y > e.y && y < e.y + e.h) ? -1 : 9;
    return abstand(e, x, y);
  }
  /* ohne Schrift (nur beim Prüfen außerhalb des Browsers): grobe Ersatzform für das § */
  function drinZ(e, x, y) {
    var a = Math.abs(Math.sqrt((x - e.cx) * (x - e.cx) + (y - e.cy + e.gr * .17) * (y - e.cy + e.gr * .17)) - e.gr * .17),
      b = Math.abs(Math.sqrt((x - e.cx) * (x - e.cx) + (y - e.cy - e.gr * .17) * (y - e.cy - e.gr * .17)) - e.gr * .17);
    return Math.min(a, b) < 1.4;
  }

  /* ---------------------------------------------------------------- Punktraster je Baustein */
  /* Fläche: Sechseck-Raster mit Abstand q, am Baustein ausgerichtet (mittig, gleicher Rand ringsum) */
  function raster(e, q, nimm, maske) {
    var dy = q * .866, ins = Math.min(q * .3, e.h * .22, e.w * .22), nR = Math.max(1, Math.floor((e.h - 2 * ins) / dy + 1e-6) + 1),
      nC = Math.max(1, Math.floor((e.w - 2 * ins) / q + 1e-6) + 1), rand = -ins * .5, j, i, y, x, n, x0, ok;
    for (j = 0; j < nR; j++) {
      y = e.y + e.h / 2 + (j - (nR - 1) / 2) * dy;
      n = (j % 2 && nC > 1) ? nC - 1 : nC;
      x0 = e.x + (e.w - (n - 1) * q) / 2;
      for (i = 0; i < n; i++) {
        x = x0 + i * q;
        ok = maske ? maske(x, y) : e.t === 'z' ? drinZ(e, x, y) : abstand(e, x, y) <= rand;
        if (ok) nimm(x, y);
      }
    }
  }
  /* Kreisfläche: Punkte auf Ringen von außen nach innen (der Rand bleibt rund, das Innere gleichmäßig) */
  function ringe(e, q, nimm) {
    var r = e.r - Math.min(q * .3, e.r * .2), dr = q * .866, k = 0, n, j, w;
    for (; r > q * .45; r -= dr, k++) {
      n = Math.max(3, Math.round(2 * Math.PI * r / q));
      for (j = 0; j < n; j++) { w = -Math.PI / 2 + (j + (k % 2) * .5) * 2 * Math.PI / n; nimm(e.cx + Math.cos(w) * r, e.cy + Math.sin(w) * r); }
    }
    if (r > -q * .2) nimm(e.cx, e.cy);
  }
  /* Rahmen mit Rundung: Punkte in gleichem Abstand entlang der Mittellinie, beginnend oben in der Mitte (symmetrisch) */
  function rahmenPunkte(x, y, w, h, r, ab, nimm) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    var a = w - 2 * r, b = h - 2 * r, q = Math.PI * r / 2, seg = [a, q, b, q, a, q, b, q], L = 2 * a + 2 * b + 4 * q,
      n = Math.max(4, Math.round(L / ab)), k, i, s, t, w0;
    for (k = 0; k < n; k++) {
      s = (k * L / n + a / 2) % L;
      for (i = 0; i < 7 && s > seg[i]; i++) s -= seg[i];
      t = seg[i] ? s / seg[i] : 0;
      if (i === 0) nimm(x + r + a * t, y);
      else if (i === 2) nimm(x + w, y + r + b * t);
      else if (i === 4) nimm(x + w - r - a * t, y + h);
      else if (i === 6) nimm(x, y + h - r - b * t);
      else {
        w0 = (i === 1 ? -.5 : i === 3 ? 0 : i === 5 ? .5 : 1) * Math.PI + t * Math.PI / 2;
        nimm((i === 1 || i === 3 ? x + w - r : x + r) + Math.cos(w0) * r, (i === 1 || i === 7 ? y + r : y + h - r) + Math.sin(w0) * r);
      }
    }
  }
  /* Striche (Rahmen, Ring, Linie): eine oder mehrere Punktlinien, je nach Strichstärke */
  function strich(e, p, nimm) {
    var ab = e.ab || p * .82, nL = Math.max(1, Math.round(e.s / (p * .95))), l, d, n, k, L, r, nx, ny, w;
    for (l = 0; l < nL; l++) {
      d = nL > 1 ? (l / (nL - 1) - .5) * (e.s - p * .45) : 0;
      if (e.t === 'l') {
        L = Math.sqrt((e.x2 - e.x1) * (e.x2 - e.x1) + (e.y2 - e.y1) * (e.y2 - e.y1)) || 1; n = Math.max(1, Math.round(L / ab));
        nx = -(e.y2 - e.y1) / L * d; ny = (e.x2 - e.x1) / L * d;
        for (k = 0; k <= n; k++) nimm(e.x1 + (e.x2 - e.x1) * k / n + nx, e.y1 + (e.y2 - e.y1) * k / n + ny);
      } else if (e.t === 'kr') {
        r = e.r - e.s / 2 + d; n = Math.max(6, Math.round(2 * Math.PI * r / ab));
        for (k = 0; k < n; k++) { w = -Math.PI / 2 + 2 * Math.PI * k / n; nimm(e.cx + Math.cos(w) * r, e.cy + Math.sin(w) * r); }
      } else rahmenPunkte(e.x + e.s / 2 - d, e.y + e.s / 2 - d, e.w - e.s + 2 * d, e.h - e.s + 2 * d, (typeof e.r === 'number' ? e.r : e.r[0]) - e.s / 2 + d, ab, nimm);
    }
  }
  /* Halbton: Punktgröße einer Bildfläche folgt einem ruhigen Verlauf (wirkt wie ein gedrucktes Foto) */
  function groesse(e, x, y) {
    if (e.ton !== 2) return 1;
    var v = .45;
    if (e.verlauf === 'senk') v = (y - e.y) / e.h;
    else if (e.verlauf === 'diag') v = (x - e.x) / e.w * .45 + (y - e.y) / e.h * .55;
    else if (e.verlauf === 'rand') v = Math.min(1, Math.sqrt((x - e.cx) * (x - e.cx) + (y - e.cy) * (y - e.cy)) / e.r) * 1.15 - .1;
    else if (e.verlauf === 'mitte') v = 1 - Math.min(1, Math.sqrt((x - e.cx) * (x - e.cx) + (y - e.cy) * (y - e.cy)) / e.r);
    v = klemme(v);
    return e.verlauf ? .36 + .92 * v * v * (3 - 2 * v) : .9;
  }
  /* eine Miniatur als Punktraster; p = Rasterabstand in Einheiten, licht = wie viel weiter das Raster der Bildflächen ist.
     Punkte verschiedener Bausteine halten Abstand (keine Klumpen). */
  function bauForm(art, h, p, glyphe, licht) {
    var L = MINI[art](h), X = [], Y = [], E = [], G = [], zelle = p * .55, gw = Math.ceil(300 / zelle) + 3, gh = Math.ceil(h / zelle) + 3,
      raum = {}, mind = (p * .55) * (p * .55), i, e, neu, k, frei;
    function nah(x, y) {
      var cx = Math.floor(x / zelle) + 1, cy = Math.floor(y / zelle) + 1, a, b, l, j, dx, dy;
      for (b = cy - 1; b <= cy + 1; b++) for (a = cx - 1; a <= cx + 1; a++) {
        l = raum[b * gw + a]; if (!l) continue;
        for (j = 0; j < l.length; j++) { dx = X[l[j]] - x; dy = Y[l[j]] - y; if (dx * dx + dy * dy < mind) return true; }
      }
      return false;
    }
    for (i = 0; i < L.length; i++) {
      e = L[i]; neu = [];
      frei = e.frei ? L.slice(0, i).filter(function (o) { return o.x < e.x + e.w + p && o.x + o.w > e.x - p && o.y < e.y + e.h + p && o.y + o.h > e.y - p; }) : null;
      var nimm = function (x, y) {
        if (x < .5 || y < .5 || x > 299.5 || y > h - .5 || nah(x, y)) return;
        if (frei) for (var j = 0; j < frei.length; j++) if (naehe(frei[j], x, y) < p * .75) return;
        neu.push([x, y]);
      };
      if (e.t === 'u' || e.t === 'kr' || e.t === 'l') strich(e, p, nimm);
      else if (e.t === 'z') raster(e, p * .5, nimm, glyphe ? glyphe(e) : null);
      else if (e.t === 'k') ringe(e, e.ton === 2 ? p * (licht || 1.55) * .9 : p, nimm);
      else raster(e, e.ton === 2 ? p * (licht || 1.55) : p, nimm, null);
      if (!neu.length) neu.push([e.x + e.w / 2, e.y + e.h / 2]);
      for (k = 0; k < neu.length; k++) {
        var c = (Math.floor(neu[k][1] / zelle) + 1) * gw + Math.floor(neu[k][0] / zelle) + 1;
        (raum[c] || (raum[c] = [])).push(X.length);
        X.push(neu[k][0]); Y.push(neu[k][1]); E.push(i); G.push(groesse(e, neu[k][0], neu[k][1]));
      }
    }
    return { n: X.length, x: Float32Array.from(X), y: Float32Array.from(Y), el: Int16Array.from(E), g: Float32Array.from(G), L: L, h: h, gh: gh };
  }
  /* auf genau N Ziele bringen: die übrigen Punkte liegen gleichmäßig verteilt unsichtbar auf vorhandenen (verschmelzen beim Ankommen) */
  function fuelle(f, N) {
    var o = { n: N, x: new Float32Array(N), y: new Float32Array(N), el: new Int16Array(N), g: new Float32Array(N), weg: new Uint8Array(N), L: f.L, h: f.h }, k, j, C = f.n;
    for (k = 0; k < N; k++) {
      if (C >= N) j = Math.floor(k * C / N);
      else if (k < C) j = k;
      else { j = Math.floor((k - C) * C / (N - C)) % C; o.weg[k] = 1; }
      o.x[k] = f.x[j]; o.y[k] = f.y[j]; o.el[k] = f.el[j]; o.g[k] = f.g[j];
    }
    return o;
  }

  /* ---------------------------------------------------------------- Ordnungen */
  /* Sortieren über gepackte Schlüssel (Wert und Nummer in einer Zahl): schnell, weil der Browser ohne Vergleichsfunktion sortiert */
  var SCHL = new Float64Array(16384);
  function sortiere(A, a, b, w) {
    var m = b - a, j, t;
    if (m < 2) return;
    for (j = 0; j < m; j++) SCHL[j] = Math.round((w[A[a + j]] + 4096) * 16) * 16384 + A[a + j];
    t = SCHL.subarray(0, m); t.sort();
    for (j = 0; j < m; j++) A[a + j] = t[j] % 16384;
  }
  function ordne(n, k) { var o = new Int32Array(n), i; for (i = 0; i < n; i++) o[i] = i; sortiere(o, 0, n, k); return o; }
  /* Ziele in Bildpunkten, dazu alles, was die Bewegungen brauchen (Reihe, Ebene, Abzweig, Ordnung) */
  function zielPx(f, sg, ox, oy) {
    var n = f.n, z = { n: n, x: new Float32Array(n), y: new Float32Array(n), a: new Float32Array(n), g: new Float32Array(n), oben: new Float32Array(n),
        zug: new Float32Array(n), ebene: new Uint8Array(n), hat: new Uint8Array(n), vx: new Float32Array(n), vy: new Float32Array(n), el: f.el, L: f.L },
      rk = new Float64Array(n), i, e, vor = null, r;
    for (i = 0; i < n; i++) {
      e = f.L[f.el[i]];
      z.x[i] = ox + f.x[i] * sg; z.y[i] = oy + f.y[i] * sg; z.a[i] = f.weg[i] ? 0 : e.ton === 2 ? (e.verlauf ? A_BILD : A_LICHT) : A_VOLL; z.g[i] = f.g[i];
      z.oben[i] = oy + e.y * sg; z.zug[i] = e.z; z.ebene[i] = e.eb;
      if (e.via) { z.hat[i] = 1; z.vx[i] = ox + e.via[0] * sg; z.vy[i] = oy + e.via[1] * sg; }
      rk[i] = Math.round(e.y + e.h / 2) * 4096 + z.x[i];
    }
    z.rOrd = ordne(n, rk); z.rGr = [0]; z.rSenk = [];
    for (i = 0; i < n; i++) { r = Math.floor(rk[z.rOrd[i]] / 4096); if (vor !== null && r !== vor) z.rGr.push(i); vor = r; }
    z.rGr.push(n);
    /* senkrechte Gruppen (z. B. die Linie der Seitenleiste) werden von oben nach unten belegt, nicht von links nach rechts.
       Lumen 30.11.: dazu je Ziel die Nummer seiner Zeile (grp) und seine Stelle darin von 0 bis 1 (q, links nach rechts bzw. oben nach unten),
       damit die Kanzlei Zeile für Zeile einlaufen kann */
    z.grp = new Uint16Array(n); z.q = new Float32Array(n); z.nGr = z.rGr.length - 1;
    for (i = 0; i + 1 < z.rGr.length; i++) {
      var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, j, t, senk;
      for (j = z.rGr[i]; j < z.rGr[i + 1]; j++) { t = z.rOrd[j]; x0 = Math.min(x0, z.x[t]); x1 = Math.max(x1, z.x[t]); y0 = Math.min(y0, z.y[t]); y1 = Math.max(y1, z.y[t]); }
      senk = y1 - y0 > x1 - x0; z.rSenk.push(senk);
      for (j = z.rGr[i]; j < z.rGr[i + 1]; j++) {
        t = z.rOrd[j]; z.grp[t] = i;
        z.q[t] = senk ? (y1 > y0 ? (z.y[t] - y0) / (y1 - y0) : 0) : (x1 > x0 ? (z.x[t] - x0) / (x1 - x0) : 0);
      }
    }
    return z;
  }
  /* kd: beide Punktmengen immer wieder an derselben Stelle in zwei gleich große Hälften teilen (links/rechts bzw. oben/unten).
     So fliegt jeder Punkt in die passende Gegend: kurze, geordnete Wege ohne Durcheinander und ohne Klumpen. */
  function kdTeil(S, T, a, b, sx, sy, tx, ty, zu) {
    var m = b - a, j, t, x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, k;
    if (m <= 0) return;
    if (m === 1) { zu[S[a]] = T[a]; return; }
    for (j = a; j < b; j++) { t = T[j]; if (tx[t] < x0) x0 = tx[t]; if (tx[t] > x1) x1 = tx[t]; if (ty[t] < y0) y0 = ty[t]; if (ty[t] > y1) y1 = ty[t]; }
    if (x1 - x0 >= y1 - y0) { sortiere(S, a, b, sx); sortiere(T, a, b, tx); } else { sortiere(S, a, b, sy); sortiere(T, a, b, ty); }
    if (m <= 12) { for (j = a; j < b; j++) zu[S[j]] = T[j]; return; }   /* kleine Gruppen: der Reihe nach */
    k = a + (m >> 1);
    kdTeil(S, T, a, k, sx, sy, tx, ty, zu); kdTeil(S, T, k, b, sx, sy, tx, ty, zu);
  }
  function kdZuordnung(n, sx, sy, tx, ty, zu) {
    var S = new Int32Array(n), T = new Int32Array(n), i;
    for (i = 0; i < n; i++) S[i] = T[i] = i;
    kdTeil(S, T, 0, n, sx, sy, tx, ty, zu);
    return zu;
  }
  /* Bausteine, die sich berühren oder ineinander liegen (Kasten mit seinen Zeilen, Porträt mit Kreis und Bildunterschrift, die Zeilen eines
     Textblocks; Lücke höchstens m Einheiten), gehören zusammen und gleiten gemeinsam. Ergebnis je Baustein die Nummer seiner Gruppe. */
  function gruppen(z, m) {
    if (z.gr) return z.gr;
    var L = z.L, n = L.length, v = [], i, j, a, b;
    for (i = 0; i < n; i++) v.push(i);
    function wurzel(k) { while (v[k] !== k) k = v[k] = v[v[k]]; return k; }
    for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) {
      a = L[i]; b = L[j];
      if (a.x - m < b.x + b.w && b.x - m < a.x + a.w && a.y - m < b.y + b.h && b.y - m < a.y + a.h) v[wurzel(i)] = wurzel(j);
    }
    z.gr = new Int16Array(n); for (i = 0; i < n; i++) z.gr[i] = wurzel(i);
    return z.gr;
  }
  /* bausteine (Lumen 30.11., Praxis): wie kd, aber die Ziele werden nie mitten durch einen Baustein geteilt. Jeder Baustein (Zeile, Knopf,
     Kasten, Bild) bekommt eine zusammenhängende Gruppe von Punkten aus der Gegend, die seiner Lage entspricht, und innerhalb des Bausteins
     eine geordnete Zuteilung. So gleitet jeder Baustein als Ganzes an seinen Platz, statt unterwegs zu zerreißen. */
  function bausteinZuordnung(n, sx, sy, z, zu) {
    var S = new Int32Array(n), T = new Int32Array(n), gr = {}, bl = [], i, e, q;
    for (i = 0; i < n; i++) { S[i] = i; e = z.el[i]; (gr[e] || (gr[e] = bl[bl.push({ l: [], x: 0, y: 0 }) - 1])).l.push(i); }
    bl.forEach(function (b) { for (q = 0; q < b.l.length; q++) { b.x += z.x[b.l[q]]; b.y += z.y[b.l[q]]; } b.x /= b.l.length; b.y /= b.l.length; });
    (function teile(bs, a, b) {
      var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, waag, k, m, summe = 0, ziel = (b - a) / 2, best = 1e9, cnt = 0, c = 0;
      if (bs.length === 1) { for (q = 0; q < bs[0].l.length; q++) T[a + q] = bs[0].l[q]; kdTeil(S, T, a, b, sx, sy, z.x, z.y, zu); return; }
      bs.forEach(function (o) { x0 = Math.min(x0, o.x); x1 = Math.max(x1, o.x); y0 = Math.min(y0, o.y); y1 = Math.max(y1, o.y); });
      waag = x1 - x0 >= y1 - y0;
      bs.sort(function (p, r) { return waag ? p.x - r.x || p.y - r.y : p.y - r.y || p.x - r.x; });
      /* Schnitt zwischen zwei Bausteinen, möglichst nah an der Hälfte der Punkte */
      for (k = 1; k < bs.length; k++) { summe += bs[k - 1].l.length; if (Math.abs(summe - ziel) < best) { best = Math.abs(summe - ziel); m = k; cnt = summe; } }
      sortiere(S, a, b, waag ? sx : sy);
      c = a + cnt;
      teile(bs.slice(0, m), a, c); teile(bs.slice(m), c, b);
    })(bl, 0, n);
    return zu;
  }
  /* Welcher Punkt fliegt zu welchem Ziel? kd = kurze, geordnete Wege; bausteine = wie kd, aber bausteinweise; reihen = Zeile für Zeile von
     links nach rechts; gleich = Punkt i zu Ziel i (wenn nichts fliegt); zufall = quer durcheinander */
  function zuordnen(art, s, z, rnd) {
    var n = s.n, zu = new Int32Array(n), i, j, t, k, q, ip, tg;
    if (art === 'gleich' || art === 'zufall') {
      for (i = 0; i < n; i++) zu[i] = i;
      if (art === 'zufall') for (i = n - 1; i > 0; i--) { j = rnd() * (i + 1) | 0; t = zu[i]; zu[i] = zu[j]; zu[j] = t; }
      return zu;
    }
    if (art === 'bausteine') return bausteinZuordnung(n, s.X, s.Y, z, zu);
    if (art === 'reihen') {
      ip = ordne(n, s.Y); tg = Int32Array.from(z.rOrd);
      for (k = 0; k + 1 < z.rGr.length; k++) {
        var a = z.rGr[k], b = z.rGr[k + 1];
        if (z.rSenk[k]) { sortiere(ip, a, b, s.Y); sortiere(tg, a, b, z.y); } else sortiere(ip, a, b, s.X);
        for (q = a; q < b; q++) zu[ip[q]] = tg[q];
      }
      return zu;
    }
    return kdZuordnung(n, s.X, s.Y, z.x, z.y, zu);
  }

  /* ---------------------------------------------------------------- Kurven und Bewegungen je Betriebsart */
  function kubisch(x1, y1, x2, y2) {   /* wie cubic-bezier() in CSS, als Tabelle */
    var T = new Float32Array(201), i, k, t, lo, hi, m;
    function bx(t) { m = 1 - t; return 3 * m * m * t * x1 + 3 * m * t * t * x2 + t * t * t; }
    function by(t) { m = 1 - t; return 3 * m * m * t * y1 + 3 * m * t * t * y2 + t * t * t; }
    for (i = 0; i <= 200; i++) { lo = 0; hi = 1; for (k = 0; k < 28; k++) { t = (lo + hi) / 2; if (bx(t) < i / 200) lo = t; else hi = t; } T[i] = by((lo + hi) / 2); }
    T[0] = 0; T[200] = 1;
    return function (u) { if (u <= 0) return 0; if (u >= 1) return 1; var f = u * 200, j = f | 0; return T[j] + (T[j + 1] - T[j]) * (f - j); };
  }
  var KURVE = {
    ruhig: kubisch(.65, 0, .35, 1),       /* ruhig und exakt, ohne Nachfedern */
    leise: kubisch(.3, 0, .1, 1),         /* weich anfangen, lange ausklingen */
    knick: kubisch(.45, 0, .55, 1),       /* Kanzlei: erst in die Zeile … */
    gerade: kubisch(.22, .6, .2, 1),      /* … dann waagerecht hinein, ohne Überschwingen */
    mittel: kubisch(.45, 0, .25, 1),
    aus: function (u) { return 1 - (1 - u) * (1 - u) * (1 - u); },
    weich: function (u) { return u * u * (3 - 2 * u); },
    feder: function (u) { return 1 - Math.exp(-7.5 * u) * Math.cos(7.854 * u); },   /* rhythmisch, leicht nachfedernd (ca. 5 %) */
    fest: function (u) { var v = u - 1; return 1 + 2 * v * v * v + v * v; }          /* kräftig, fester Stopp mit kleinem Überschwingen (ca. 4 %) */
  };
  /* Die Bewegung je Betriebsart. dauer je Punkt in ms; verzug: oben (von oben nach unten), mitte (von der Mitte aus), reihe/ebene (Takt je Reihe
     oder Baumebene), zufall; bahn: gerade, bogen, winkel (erst senkrecht, dann waagerecht), ast (über den Abzweig im Baum), wirbel (Feder + Strudel),
     blende (die alte Form blendet am Ort aus, die neue erscheint an ihrem Ziel und gleitet glitt Bildpunkte weich hinein; von oben nach unten),
     zeilen (erst ausblenden, dann laufen die Zeilen nacheinander waagerecht ein, jede von links nach rechts);
     zu: Zuordnung der Punkte (bausteine: jeder Baustein gleitet als Ganzes); maus: [Radius px, Stärke].
     Bei blende und zeilen: aus = Ausblenden in ms, start = frühestes Erscheinen, streu = Versatz über die Höhe bzw. über alle Zeilen,
     fege = Versatz innerhalb einer Zeile, ein = wie schnell ein Punkt aufblendet, kurve = Kurve des Gleitens (sonst sanft auslaufend),
     glitt = Gleitweg in Bildpunkten, block = statt glitt: jeder Baustein gleitet als Ganzes aus der Richtung, aus der seine Punkte kommen
     (höchstens block Bildpunkte weit, alle Punkte eines Bausteins gleich). geist = ms: Die Punkte verlassen das alte Bild sofort;
     die Seite blendet stattdessen das alte Bild als Ganzes in dieser Zeit aus (siehe fenster(): geistMachen). So überblenden alt und neu
     wirklich ineinander, ohne leeren Moment (ein Punkt kann nicht zugleich am alten Ort aus- und am neuen einblenden).
     Lumen 30.11.: Die ruhigen Arten wechseln wirklich ruhig. Praxis gleitet als Ganzes (kurze gerade Wege, ohne Streuung, ohne Nachfedern),
     Therapie und Kanzlei fliegen gar nicht mehr quer durchs Fenster. Sichtbare Flüge haben nur Physio, Handwerk, Restaurant und Etwas anderes. */
  var STIL = {
    praxis:         { dauer: 1100, bahn: 'blende', zu: 'bausteine', geist: 380, aus: 1, start: 0, streu: 0, zittern: 0, kurve: 'ruhig', ein: 2.6, block: 36 },
    psychotherapie: { dauer: 700,  bahn: 'blende', zu: 'gleich', geist: 420, aus: 1, start: 60, streu: 420, zittern: 60, glitt: 3, ein: 2.4 },
    physio:         { dauer: 620,  takt: 95,   verzug: 'reihe',  kurve: 'feder',  bahn: 'gerade', zu: 'reihen', maus: [80, 9] },
    /* Lumen 30.11. (Browserprüfung): Kanzlei wie eine Seite, die Zeile für Zeile neu gesetzt wird. Eine gerade Kante wandert von oben nach
       unten und nimmt das alte Bild weg (wisch = so viele ms vor der Zeile), darüber laufen die neuen Zeilen waagerecht ein. Vorher blendete erst
       alles aus und das Fenster stand gut 0,1 s leer (wirkte wie ein Flackern); so gibt es weder ein leeres Fenster noch ein Mischbild. */
    kanzlei:        { dauer: 300,  bahn: 'zeilen', zu: 'gleich', geist: 1, wisch: 70, aus: 1, start: 110, streu: 640, fege: 150, glitt: 14 },
    handwerk:       { dauer: 600,  streu: 90,  verzug: 'zufall', kurve: 'fest',   bahn: 'gerade', zu: 'kd', maus: [70, 8] },
    restaurant:     { dauer: 950,  streu: 200, verzug: 'mitte',  kurve: 'weich',  bahn: 'wirbel', zu: 'kd', feder: [.055, .8], dreh: 2.1, wirbel: [4, 8], maus: [118, 2.2] },
    sonstiges:      { dauer: 700,  takt: 250,  verzug: 'ebene',  kurve: 'mittel', bahn: 'ast',    zu: 'reihen', ast: .45, maus: [70, 6] },
    /* erster Aufbau aus dem kleinen lo (siehe ausLo): ruhige Praxis-Bewegung, gerade Bahnen, von oben nach unten; die Punkte, die das lo
       nicht zeigt, werden erst unterwegs sichtbar (aAb), damit das lo vorher nicht zu einem Klumpen wird */
    aufbau:         { dauer: 850,  streu: 420, verzug: 'oben',   kurve: 'ruhig',  bahn: 'gerade', aAb: .1, aTempo: 1.8 }
  };

  /* ---------------------------------------------------------------- Das kleine „lo“ (Lumen 30.11.)
     Die Initialen aus PK.ladeLo als Punkte in der Punktsprache der Miniaturen. loKern sortiert die Bildpunkte einmal so, dass die Mitte des
     Strichs zuerst kommt (Abstand zum Rand, Chamfer 3-4); loPunkte wählt daraus Punkte mit Mindestabstand ab (Bildpunkte) für eine Breite in
     Bildpunkten. Dünne Stellen werden so eine saubere Punktlinie, dicke Stellen zwei. Ergebnis in Schreibrichtung, um die Mitte des lo. */
  function loKern(lo) {
    var BW = 199, BH = 160, m = new Int32Array(BW * BH), i, x, y, k, v, idx = [], c = [];
    for (i = 0; i < lo.length; i++) { x = Math.round(lo[i][0] * 199 + 99.5); y = Math.round(lo[i][1] * 199 + 80); if (x >= 0 && y >= 0 && x < BW && y < BH) m[y * BW + x] = 1e6; }
    for (y = 0; y < BH; y++) for (x = 0; x < BW; x++) {
      k = y * BW + x; if (!m[k]) continue; v = m[k];
      if (x > 0) v = Math.min(v, m[k - 1] + 3);
      if (y > 0) { v = Math.min(v, m[k - BW] + 3); if (x > 0) v = Math.min(v, m[k - BW - 1] + 4); if (x < BW - 1) v = Math.min(v, m[k - BW + 1] + 4); }
      m[k] = v;
    }
    for (y = BH - 1; y >= 0; y--) for (x = BW - 1; x >= 0; x--) {
      k = y * BW + x; if (!m[k]) continue; v = m[k];
      if (x < BW - 1) v = Math.min(v, m[k + 1] + 3);
      if (y < BH - 1) { v = Math.min(v, m[k + BW] + 3); if (x < BW - 1) v = Math.min(v, m[k + BW + 1] + 4); if (x > 0) v = Math.min(v, m[k + BW - 1] + 4); }
      m[k] = v;
    }
    for (i = 0; i < lo.length; i++) {
      x = Math.round(lo[i][0] * 199 + 99.5); y = Math.round(lo[i][1] * 199 + 80);
      c.push(x >= 0 && y >= 0 && x < BW && y < BH ? m[y * BW + x] : 0); idx.push(i);
    }
    idx.sort(function (a, b) { return c[b] - c[a] || lo[a][2] - lo[b][2]; });
    return { x: idx.map(function (i) { return lo[i][0]; }), y: idx.map(function (i) { return lo[i][1]; }), t: idx.map(function (i) { return lo[i][2]; }) };
  }
  function loPunkte(kern, breite, ab) {
    var raum = {}, mind = ab * ab * .92, X = [], Y = [], T = [], i, j, x, y, cx, cy, a, b, l, ok, o;
    for (i = 0; i < kern.x.length; i++) {
      x = kern.x[i] * breite; y = kern.y[i] * breite; cx = Math.floor(x / ab); cy = Math.floor(y / ab); ok = true;
      for (b = cy - 1; b <= cy + 1 && ok; b++) for (a = cx - 1; a <= cx + 1 && ok; a++) {
        l = raum[a + ',' + b]; if (!l) continue;
        for (j = 0; j < l.length; j++) if ((X[l[j]] - x) * (X[l[j]] - x) + (Y[l[j]] - y) * (Y[l[j]] - y) < mind) { ok = false; break; }
      }
      if (!ok) continue;
      (raum[cx + ',' + cy] || (raum[cx + ',' + cy] = [])).push(X.length); X.push(x); Y.push(y); T.push(kern.t[i]);
    }
    o = X.map(function (v, k) { return k; }).sort(function (a, b) { return T[a] - T[b]; });
    return { x: o.map(function (k) { return X[k]; }), y: o.map(function (k) { return Y[k]; }) };
  }

  /* ---------------------------------------------------------------- Der Schwarm: N Punkte, Zustand in Float32Arrays */
  var FELDER = ['X', 'Y', 'FX', 'FY', 'TX', 'TY', 'CX', 'CY', 'D', 'DA', 'OX', 'OY', 'VX', 'VY', 'LX', 'LY', 'A', 'AF', 'AT', 'G', 'GF', 'GT', 'S', 'W', 'R'];
  function Schwarm(n, punkt, rnd) {
    var s = this, i;
    s.n = n; FELDER.forEach(function (k) { s[k] = new Float32Array(n); });
    for (i = 0; i < n; i++) { s.S[i] = punkt * (.94 + .12 * rnd()); s.W[i] = rnd() * 6.2832; s.R[i] = rnd(); s.G[i] = s.GF[i] = s.GT[i] = 1; }
    s.uhr = 0; s.T0 = 0; s.ende = 0; s.akku = 0; s.dt = SCHRITT; s.stil = null; s.weite = 60;
  }
  /* sofort fertig hinstellen (Bewegung aus, neue Größe, Wechsel außerhalb des Bildes). Die Verzüge liegen weit zurück, damit jede Bahn
     (auch Ausblenden und Einlaufen) sofort als beendet gilt, falls die Schleife danach noch einmal rechnet. */
  Schwarm.prototype.setze = function (z, st) {
    var s = this, i;
    for (i = 0; i < s.n; i++) {
      s.X[i] = s.FX[i] = s.TX[i] = s.LX[i] = s.CX[i] = z.x[i]; s.Y[i] = s.FY[i] = s.TY[i] = s.LY[i] = s.CY[i] = z.y[i];
      s.A[i] = s.AF[i] = s.AT[i] = z.a[i]; s.G[i] = s.GF[i] = s.GT[i] = z.g[i]; s.OX[i] = s.OY[i] = s.VX[i] = s.VY[i] = 0; s.D[i] = s.DA[i] = -1e7;
    }
    s.stil = st; s.T0 = s.uhr; s.ende = 0; s.akku = 0;
  };
  /* Wechsel zu neuen Zielen: startet immer beim aktuellen Stand (auch mitten in einem Flug oder einer Überblendung) */
  Schwarm.prototype.wechsel = function (z, st, W, H, rnd) {
    var s = this, n = s.n, zu = zuordnen(st.zu, s, z, rnd), diag = .5 * Math.sqrt(W * W + H * H), maxD = 0, ruhig = st.bahn === 'blende' || st.bahn === 'zeilen',
      i, j, d, da, mx, my, e, L, nE = 0, bvx = null, bvy = null, bn, gr = null;
    /* Praxis: je Gruppe von Bausteinen eine gemeinsame Verschiebung (Mittel der Wege ihrer Punkte, auf block Bildpunkte gekürzt und so,
       dass die Gruppe ganz im Fenster bleibt) */
    if (st.block) {
      gr = gruppen(z, 11); nE = gr.length;
      bvx = new Float32Array(nE); bvy = new Float32Array(nE); bn = new Float32Array(nE);
      var x0 = new Float32Array(nE).fill(1e9), x1 = new Float32Array(nE).fill(-1e9), y0 = new Float32Array(nE).fill(1e9), y1 = new Float32Array(nE).fill(-1e9);
      for (i = 0; i < n; i++) {
        j = zu[i]; e = gr[z.el[j]]; bvx[e] += s.X[i] - z.x[j]; bvy[e] += s.Y[i] - z.y[j]; bn[e]++;
        if (z.x[j] < x0[e]) x0[e] = z.x[j]; if (z.x[j] > x1[e]) x1[e] = z.x[j]; if (z.y[j] < y0[e]) y0[e] = z.y[j]; if (z.y[j] > y1[e]) y1[e] = z.y[j];
      }
      for (e = 0; e < nE; e++) if (bn[e]) {
        bvx[e] /= bn[e]; bvy[e] /= bn[e]; L = Math.sqrt(bvx[e] * bvx[e] + bvy[e] * bvy[e]);
        if (L > st.block) { bvx[e] *= st.block / L; bvy[e] *= st.block / L; }
        bvx[e] = Math.max(4 - x0[e], Math.min(W - 4 - x1[e], bvx[e])); bvy[e] = Math.max(4 - y0[e], Math.min(H - 4 - y1[e], bvy[e]));
      }
    }
    for (i = 0; i < n; i++) {
      j = zu[i];
      s.FX[i] = s.X[i]; s.FY[i] = s.Y[i]; s.AF[i] = s.A[i]; s.GF[i] = s.G[i];
      s.TX[i] = z.x[j]; s.TY[i] = z.y[j]; s.AT[i] = z.a[j]; s.GT[i] = z.g[j];
      if (ruhig) {
        /* Praxis, Therapie, Kanzlei: nichts fliegt quer durchs Fenster. Mit geist (Praxis, Therapie) verlassen die Punkte das alte Bild sofort,
           die Seite blendet es als Ganzes aus, und die neue Form erscheint schon dabei an ihrem Ziel (Therapie von oben nach unten, Praxis alle
           Bausteine zugleich). Ohne geist (Kanzlei) blendet erst die alte Form am Ort aus, dann laufen die Zeilen ein, jede von links nach
           rechts. Ein Punkt erscheint erst, wenn er an seinem alten Ort ausgeblendet ist; unsichtbare Punkte haben nichts auszublenden. */
        da = s.AF[i] < .02 || st.geist ? -1e7 : st.bahn === 'blende' ? klemme(s.FY[i] / H) * (st.ausStreu || 0) : 0;
        if (st.bahn === 'blende') d = st.start + klemme(z.y[j] / H) * st.streu + rnd() * st.zittern;
        else if (st.wisch) d = st.start + klemme(z.y[j] / H) * st.streu + z.q[j] * st.fege;   /* im Takt der wandernden Kante */
        else d = st.start + (z.nGr > 1 ? z.grp[j] / (z.nGr - 1) : 0) * st.streu + z.q[j] * st.fege;
        d = Math.max(d, da + st.aus);
        s.DA[i] = da;
        /* von hier gleitet der Punkt in sein Ziel: Praxis der ganze Baustein gemeinsam, Therapie wenige Bildpunkte von oben,
           Kanzlei waagerecht von links */
        if (bvx) { s.CX[i] = s.TX[i] + bvx[gr[z.el[j]]]; s.CY[i] = s.TY[i] + bvy[gr[z.el[j]]]; }
        else { s.CX[i] = s.TX[i] - (st.bahn === 'zeilen' ? st.glitt : 0); s.CY[i] = s.TY[i] - (st.bahn === 'blende' ? st.glitt : 0); }
      } else {
        if (st.verzug === 'oben') d = z.oben[j] / H * st.streu;
        else if (st.verzug === 'mitte') d = klemme(Math.sqrt((z.x[j] - W / 2) * (z.x[j] - W / 2) + (z.y[j] - H / 2) * (z.y[j] - H / 2)) / diag) * st.streu;
        else if (st.verzug === 'reihe') d = z.zug[j] * st.takt;
        else if (st.verzug === 'ebene') d = z.ebene[j] * st.takt;
        else d = rnd() * st.streu;
        if (st.zittern) d += rnd() * st.zittern;
        s.DA[i] = 0;
        mx = (s.FX[i] + s.TX[i]) / 2; my = (s.FY[i] + s.TY[i]) / 2;
        if (st.bahn === 'bogen') { s.CX[i] = mx - (s.TY[i] - s.FY[i]) * st.bogen; s.CY[i] = my + (s.TX[i] - s.FX[i]) * st.bogen; }
        else if (st.bahn === 'ast' && z.hat[j]) { s.CX[i] = mx + (z.vx[j] - mx) * st.ast; s.CY[i] = my + (z.vy[j] - my) * st.ast; }
        else { s.CX[i] = mx; s.CY[i] = my; }
      }
      s.D[i] = d; if (d > maxD) maxD = d;
      /* in die Feder (Restaurant) mit dem bisherigen Schwung hinein, sonst aus der Ruhe */
      if (st.feder) { s.VX[i] = (s.X[i] - s.LX[i]) * SCHRITT / s.dt; s.VY[i] = (s.Y[i] - s.LY[i]) * SCHRITT / s.dt; } else s.VX[i] = s.VY[i] = 0;
      s.OX[i] = s.OY[i] = 0;
    }
    s.stil = st; s.T0 = s.uhr; s.ende = maxD + st.dauer; s.akku = 0; s.weite = .62 * Math.max(W, H); s.MX = W / 2; s.MY = H / 2;
  };
  /* Erster Aufbau (Lumen 30.11.): aus dem kleinen lo in der Fenstermitte (mx, my; Punkte lx, ly in Schreibrichtung) fließen die Punkte auf
     geraden Bahnen in die Miniatur, von oben nach unten. Die Ziele werden von oben nach unten den Stellen des lo in Schreibrichtung zugeteilt:
     Das lo löst sich in Schreibrichtung auf, während die Website von oben nach unten entsteht. Von jeder Stelle ist genau ein Punkt sichtbar
     (das ruhende lo); die übrigen liegen unsichtbar darauf und werden erst unterwegs sichtbar. Ohne Uhr gerufen ist das der Ruhezustand „lo“. */
  Schwarm.prototype.ausLo = function (z, st, lx, ly, mx, my, H) {
    var s = this, n = s.n, M = lx.length, key = new Float64Array(n), ord, r, i, k, kv = -1, d, maxD = 0;
    for (i = 0; i < n; i++) key[i] = Math.round(z.oben[i]) * 4096 + Math.max(0, Math.min(4095, z.x[i]));
    ord = ordne(n, key);
    for (r = n - 1; r >= 0; r--) {   /* rückwärts: der zuletzt startende Punkt jeder Stelle ist der sichtbare */
      i = ord[r]; k = Math.min(M - 1, Math.floor(r * M / n));
      s.X[i] = s.LX[i] = s.FX[i] = mx + lx[k]; s.Y[i] = s.LY[i] = s.FY[i] = my + ly[k];
      s.A[i] = s.AF[i] = k !== kv ? A_VOLL : 0; kv = k;
      s.G[i] = s.GF[i] = 1;
      s.TX[i] = z.x[i]; s.TY[i] = z.y[i]; s.AT[i] = z.a[i]; s.GT[i] = z.g[i];
      d = z.oben[i] / H * st.streu; s.D[i] = d; s.DA[i] = 0; if (d > maxD) maxD = d;
      s.CX[i] = (s.FX[i] + s.TX[i]) / 2; s.CY[i] = (s.FY[i] + s.TY[i]) / 2;
      s.VX[i] = s.VY[i] = s.OX[i] = s.OY[i] = 0;
    }
    s.stil = st; s.T0 = s.uhr; s.ende = maxD + st.dauer; s.akku = 0; s.MX = mx; s.MY = my;
  };
  /* ein Bild weiter; gibt zurück, ob sich noch etwas bewegt. Feste Rechenschritte von 1/60 s (höchstens 3 je Bild). */
  Schwarm.prototype.schritt = function (dt, maus) {
    var s = this, k = 0;
    if (!s.stil) return false;
    s.uhr += dt; s.dt = dt || SCHRITT; s.akku += dt;
    while (s.akku >= SCHRITT && k < 3) { s.akku -= SCHRITT; k++; }
    if (k === 3) s.akku = 0;
    s.LX.set(s.X); s.LY.set(s.Y);
    return s.stil.feder ? s.federn(s.uhr - s.T0, k, maus) : s.gleiten(s.uhr - s.T0, k, maus);
  };
  /* Bahnen als reine Funktion der Zeit (exakt, auf jedem Bildschirm gleich schnell); die Maus schiebt nur, wo der Stil es erlaubt */
  Schwarm.prototype.gleiten = function (t, k, maus) {
    var s = this, st = s.stil, n = s.n, kurve = KURVE[st.kurve], dauer = st.dauer, bahn = st.bahn, kn = st.knick || .3, aT = st.aTempo || 1, aAb = st.aAb || 0,
      ruhig = bahn === 'blende' || bahn === 'zeilen', aus = st.aus || 1, ein = st.ein || 1.7, gl = kurve || KURVE.aus,
      mr = st.maus ? st.maus[0] : 0, mk = st.maus ? st.maus[1] : 0, an = !!(mr && maus && maus.an), glatt = 1 - Math.pow(.8, k), rest = 0, bl = st.blass || 0,
      i, u, e, v, bx, by, fx, fy, tx, ty, dx, dy, d, f, zx, zy;
    for (i = 0; i < n; i++) {
      u = (t - s.D[i]) / dauer; fx = s.FX[i]; fy = s.FY[i]; tx = s.TX[i]; ty = s.TY[i];
      if (ruhig) {
        if (u <= 0) {          /* die alte Form blendet am Ort aus */
          v = klemme((t - s.DA[i]) / aus); bx = fx; by = fy;
          s.A[i] = s.AF[i] * (1 - v * v * (3 - 2 * v)); s.G[i] = s.GF[i];
        } else if (u >= 1) { bx = tx; by = ty; s.A[i] = s.AT[i]; s.G[i] = s.GT[i]; }
        else {                 /* die neue Form erscheint an ihrem Ziel und gleitet die letzten Bildpunkte weich hinein */
          e = gl(u); bx = s.CX[i] + (tx - s.CX[i]) * e; by = s.CY[i] + (ty - s.CY[i]) * e;
          v = klemme(u * ein); s.A[i] = s.AT[i] * v * v * (3 - 2 * v); s.G[i] = s.GT[i];
        }
      } else {
        if (u <= 0) { bx = fx; by = fy; e = 0; }
        else if (u >= 1) { bx = tx; by = ty; e = 1; }
        else if (bahn === 'winkel') {
          if (u < kn) { v = KURVE.knick(u / kn); bx = fx; by = fy + (ty - fy) * v; }
          else { v = kurve((u - kn) / (1 - kn)); bx = fx + (tx - fx) * v; by = ty; }
          e = u;
        } else {
          e = kurve(u);
          if (bahn === 'bogen' || bahn === 'ast') { v = 1 - e; bx = v * v * fx + 2 * v * e * s.CX[i] + e * e * tx; by = v * v * fy + 2 * v * e * s.CY[i] + e * e * ty; }
          else { bx = fx + (tx - fx) * e; by = fy + (ty - fy) * e; }
        }
        v = klemme((e - aAb) * aT); s.A[i] = s.AF[i] + (s.AT[i] - s.AF[i]) * v; s.G[i] = s.GF[i] + (s.GT[i] - s.GF[i]) * klemme(e);
        if (bl && u > 0 && u < 1) s.A[i] *= 1 - bl * 4 * u * (1 - u);
      }
      if (mr && (an || s.OX[i] !== 0 || s.OY[i] !== 0)) {
        zx = zy = 0;
        if (an) { dx = bx - maus.x; dy = by - maus.y; d = dx * dx + dy * dy; if (d < mr * mr) { d = Math.sqrt(d) || 1; f = 1 - d / mr; f = f * f * mk / d; zx = dx * f; zy = dy * f; } }
        s.OX[i] += (zx - s.OX[i]) * glatt; s.OY[i] += (zy - s.OY[i]) * glatt;
        d = Math.abs(zx - s.OX[i]) + Math.abs(zy - s.OY[i]);
        if (d < .03) { s.OX[i] = zx; s.OY[i] = zy; } else if (d > rest) rest = d;
      }
      s.X[i] = bx + s.OX[i]; s.Y[i] = by + s.OY[i];
    }
    return t < s.ende || rest > 0;
  };
  /* Restaurant: Verwirbelung mit Feder wie in Runde 1 (Hülle 4t(1−t)), aber als ein zusammenhängender Strudel um die Fenstermitte
     (innen dreht es stärker als außen) statt einer losen Wolke; dazu ein wenig eigene Bewegung je Punkt. Die Maus schiebt Punkte deutlich weg. */
  Schwarm.prototype.federn = function (t, k, maus) {
    var s = this, st = s.stil, n = s.n, dauer = st.dauer, kk = st.feder[0], dd = st.feder[1], mr2 = st.maus[0] * st.maus[0], mk = st.maus[1],
      an = !!(maus && maus.an), RW = s.weite, MX = s.MX, MY = s.MY, dreh = st.dreh || 0, w1 = st.wirbel[0], w2 = st.wirbel[1],
      bew = 0, fern = 0, ph = t * .0016, i, q, u, e, hk, zx, zy, dx, dy, d, f, wi, co, si, ww;
    for (q = 0; q < k; q++) {
      for (i = 0; i < n; i++) {
        u = klemme((t - s.D[i]) / dauer); e = u * u * (3 - 2 * u); hk = 4 * u * (1 - u);
        zx = s.FX[i] + (s.TX[i] - s.FX[i]) * e; zy = s.FY[i] + (s.TY[i] - s.FY[i]) * e;
        if (hk > 0) {
          dx = zx - MX; dy = zy - MY; d = Math.sqrt(dx * dx + dy * dy) / RW;
          if (d < 1) { wi = dreh * hk * (1 - d) * (1 - d); co = Math.cos(wi); si = Math.sin(wi); zx = MX + dx * co - dy * si; zy = MY + dx * si + dy * co; }
          ww = hk * (w1 + s.R[i] * w2); zx += Math.cos(s.W[i] + ph) * ww; zy += Math.sin(s.W[i] + ph) * ww;
        }
        if (an) { dx = s.X[i] - maus.x; dy = s.Y[i] - maus.y; d = dx * dx + dy * dy; if (d < mr2) { f = (1 - d / mr2) * mk / Math.sqrt(d + 1); s.VX[i] += dx * f; s.VY[i] += dy * f; } }
        s.VX[i] = (s.VX[i] + (zx - s.X[i]) * kk) * dd; s.VY[i] = (s.VY[i] + (zy - s.Y[i]) * kk) * dd;
        s.X[i] += s.VX[i]; s.Y[i] += s.VY[i];
        if (q === k - 1) {
          d = Math.abs(s.VX[i]) + Math.abs(s.VY[i]); if (d > bew) bew = d;
          d = Math.abs(s.X[i] - s.TX[i]) + Math.abs(s.Y[i] - s.TY[i]); if (d > fern) fern = d;
          s.A[i] = s.AF[i] + (s.AT[i] - s.AF[i]) * e; s.G[i] = s.GF[i] + (s.GT[i] - s.GF[i]) * e;
        }
      }
    }
    /* Ruhe: alles steht (mit Maus im Fenster: im Gleichgewicht), oder so nah am Ziel, dass Einrasten unsichtbar ist */
    if (k && t >= s.ende && bew < .05 && (an || fern < .4)) {
      if (!an) for (i = 0; i < n; i++) { s.X[i] = s.TX[i]; s.Y[i] = s.TY[i]; s.VX[i] = s.VY[i] = 0; }
      return false;
    }
    return true;
  };
  /* RECHNEN-ENDE */

  /* ================================================================ SEITE */
  var PK = window.PK;
  if (!PK) return;
  var html = document.documentElement, main = document.querySelector('.pk-b'), beimUmschalten = [];
  PK.kopfLogo();
  if (!main) return;
  /* „Bewegung aus“ oder „Große Schrift“ können jederzeit umgeschaltet werden */
  if ('MutationObserver' in window) new MutationObserver(function () { beimUmschalten.forEach(function (f) { f(); }); }).observe(html, { attributes: true, attributeFilter: ['class'] });
  function spaeter(f) { return (window.requestIdleCallback || function (g) { return setTimeout(g, 60); })(f); }

  /* ---------------------------------------------------------------- Das Fenster mit den Website-Miniaturen */
  function fenster() {
    var flaeche = main.querySelector('.pk-b-flaeche'), cv = flaeche && flaeche.querySelector('canvas'), liste = main.querySelector('.pk-b-wege'),
      rechts = main.querySelector('.pk-b-rechts'), zeilen = liste ? [].slice.call(liste.querySelectorAll('a[data-form]')) : [], satz = main.querySelector('.pk-b-satz-text'),
      buehne = main.querySelector('.pk-b-buehne'), einleitung = main.querySelector('.pk-b-kopf p');
    if (!cv || !zeilen.length) return;
    var g = null, W = 0, H = 0, N = 0, hD = 207, sg = 1, ox = 0, oy = 0, p = 2, licht = 1.55, schwarm = null, formen = {}, ziele = {}, glyphen = {},
      art = 'praxis', markiert = 'praxis', eingeflogen = false, laeuft = false, zuletzt = 0, farbe = '#10213a', maus = { x: -1e4, y: -1e4, an: false },
      rnd = zufall(20261129), satzT = 0, satzZiel = '', schwebeT = 0, groesseT = 0, ruheT = 0, mitteBald = false, STUFE = [.08, .36, .7, 2], DECK = [.24, .55, .9],
      loK = null, loX = null, loY = null, loWarte = false, loNot = 0, stapel = false, klebt = false, klebOben = 0, luftB = -1, beginn = performance.now(),
      geist = null, geistT0 = 0, geistDauer = 400, geistWisch = null, zeiger = { x: -1, y: -1, neu: false }, schwebeZiel = null, blassAn = false;

    /* das § der Kanzlei mit der echten Schrift rastern */
    function glyphe(e) {
      var key = [e.ch, e.gr, e.x, e.y].join();
      if (glyphen[key]) return glyphen[key];
      var f = 6, cw = Math.ceil(e.w * f), ch = Math.ceil(e.h * f), c = document.createElement('canvas'), k, d;
      c.width = cw; c.height = ch; k = c.getContext('2d', { willReadFrequently: true });
      k.fillStyle = '#fff'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.font = '400 ' + (e.gr * f) + 'px "Instrument Serif", Georgia, serif';
      k.fillText(e.ch, cw / 2, ch / 2 + e.gr * f * .05);
      d = k.getImageData(0, 0, cw, ch).data;
      return (glyphen[key] = function (x, y) { var px = Math.floor((x - e.x) * f), py = Math.floor((y - e.y) * f); return px >= 0 && py >= 0 && px < cw && py < ch && d[(py * cw + px) * 4 + 3] > 110; });
    }
    function ziel(a) {
      if (!ziele[a]) ziele[a] = zielPx(fuelle(formen[a], N), sg, ox, oy);
      return ziele[a];
    }
    /* Größe messen und alle Miniaturen als Punktraster anlegen (kostet wenige Millisekunden, geschieht in Ruhezeiten) */
    function messen() {
      var r = flaeche.getBoundingClientRect(), w = Math.round(r.width), h = Math.round(r.height), handy, groesser, n = 0, a;
      if (w < 60 || h < 60) return false;
      if (w === W && h === H && schwarm) return true;
      W = w; H = h; g = PK.leinwand(cv, W, H); farbe = getComputedStyle(cv).color || '#10213a'; geist = null;
      /* Zeichenfläche 300 breit; sehr flache oder sehr hohe Fenster bekommen die Miniatur mittig */
      hD = Math.min(300, Math.max(185, Math.round(H * 300 / W))); sg = Math.min(W / 300, H / hD); ox = (W - 300 * sg) / 2; oy = (H - hD * sg) / 2;
      /* Rasterabstand in Bildpunkten; sehr große Fenster (Große Schrift über die ganze Breite) bekommen ein gröberes Raster statt mehr Punkte */
      handy = W < 480; groesser = Math.max(1, W / 640); p = (handy ? 3.7 : 4.3) * groesser / sg; licht = handy ? 1.8 : 1.55;
      formen = {}; ziele = {};
      for (a in MINI) { formen[a] = bauForm(a, hD, p, glyphe, licht); if (formen[a].n > n) n = formen[a].n; }
      N = Math.min(12000, Math.ceil(n * 1.04) + 8);
      schwarm = new Schwarm(N, (handy ? 2.2 : 2.55) * Math.pow(groesser, .85), zufall(4242));
      loLegen();
      return true;
    }
    /* das kleine lo für diese Fenstergröße: wenig größer als das Logo oben (Computer 68, Handy 52 Bildpunkte breit), gleiche Punkte wie die Miniatur */
    function loLegen() {
      if (!loK || !W) return;
      var l = loPunkte(loK, Math.round(Math.max(52, Math.min(68, W * .115))), W < 480 ? 3.1 : 3.4);
      loX = l.x; loY = l.y;
    }
    /* Praxis und Therapie: das Bild, wie es gerade steht, als Ganzes ausblenden (die Punkte erscheinen derweil schon am neuen Ort) */
    function geistMachen(dauer, wisch) {
      if (!g || !W) return;
      var c = geist || document.createElement('canvas');
      c.width = cv.width; c.height = cv.height;   /* leert zugleich */
      c.getContext('2d').drawImage(cv, 0, 0);
      geist = c; geistT0 = performance.now(); geistDauer = dauer; geistWisch = wisch || null;
    }
    /* Kanzlei: das alte Bild nur unterhalb der wandernden Kante, mit einem schmalen weichen Saum */
    var SAUM = [.12, .34, .6, .84];
    function wischMalen(tt) {
      var st = geistWisch, yW = H * klemme((tt - st.start + st.wisch) / st.streu), f = geist.width / W, b = 7, k, y0, h;
      if (yW >= H) { geist = null; return; }
      for (k = 0; k <= SAUM.length; k++) {
        y0 = yW + k * b; h = k < SAUM.length ? b : H - y0;
        if (h <= 0 || y0 >= H) break;
        g.globalAlpha = k < SAUM.length ? SAUM[k] : 1;
        g.drawImage(geist, 0, Math.round(y0 * f), geist.width, Math.max(1, Math.round(h * f)), 0, y0, W, h);
      }
    }
    function male() {
      if (!g || !schwarm) return;
      var s = schwarm, n = s.n, X = s.X, Y = s.Y, A = s.A, S = s.S, G = s.G, i, b, a, r;
      g.clearRect(0, 0, W, H);
      if (geist) {
        if (geistWisch) wischMalen(performance.now() - geistT0);
        else {
          a = 1 - PK.weich(klemme((performance.now() - geistT0) / geistDauer));
          if (a > .004) { g.globalAlpha = a; g.drawImage(geist, 0, 0, W, H); } else geist = null;
        }
      }
      g.fillStyle = farbe;
      for (b = 0; b < 3; b++) {
        g.globalAlpha = DECK[b]; g.beginPath();
        for (i = 0; i < n; i++) { a = A[i]; if (a < STUFE[b] || a >= STUFE[b + 1]) continue; r = S[i] * G[i] * .5; g.moveTo(X[i] + r, Y[i]); g.arc(X[i], Y[i], r, 0, 6.2832); }
        g.fill();
      }
      g.globalAlpha = 1;
    }
    function fertigZeigen() { if (schwarm && eingeflogen && W) { geist = null; schwarm.setze(ziel(art), STIL[art]); male(); } }
    /* Was das Fenster vor dem ersten Aufbau zeigt: beim ersten Besuch ruht in der Fenstermitte das kleine lo; beim Wiederkommen und bei
       „Bewegung aus“ steht gleich die fertige Miniatur da. */
    function ersterStand() {
      if (eingeflogen || !schwarm) return;
      if (PK.still() || !PK.einmal('fenster', true)) { eingeflogen = true; fertigZeigen(); return; }
      if (loX) { schwarm.ausLo(ziel(art), STIL.aufbau, loX, loY, W / 2, H / 2, H); male(); }
    }
    /* nur rechnen und zeichnen, solange sich etwas bewegt; sonst schläft die Schleife */
    function rahmen(jetzt) {
      var dt = Math.min(50, Math.max(0, jetzt - zuletzt)), weiter;
      zuletzt = jetzt;
      if (PK.still()) { laeuft = false; fertigZeigen(); return; }
      weiter = schwarm.schritt(dt, maus);
      male();
      if (geist) weiter = true;   /* das alte Bild blendet noch aus */
      if (!weiter && schwarm.stil === STIL.aufbau) schwarm.stil = STIL[art];
      if (weiter) requestAnimationFrame(rahmen); else laeuft = false;
    }
    function wecken() { if (laeuft || !schwarm || !eingeflogen) return; laeuft = true; zuletzt = performance.now(); requestAnimationFrame(rahmen); }

    /* Erster Aufbau beim ersten Hineinscrollen (einmal je Besuch): das lo fließt in der ruhigen Praxis-Bewegung in die Miniatur,
       „aus meiner Handschrift wird deine Website“. Danach, beim Wiederkommen und bei „Bewegung aus“ steht die Miniatur sofort da. */
    function einfliegen(versuch) {
      if (eingeflogen) return;
      if (!messen()) { if ((versuch || 0) < 30) requestAnimationFrame(function () { einfliegen((versuch || 0) + 1); }); return; }
      if (PK.still() || !PK.einmal('fenster', true)) { ersterStand(); return; }
      if (!loX) {   /* das lo lädt noch (wenige Kilobyte): kurz warten, sonst die Miniatur gleich fertig zeigen, nie ein leeres Fenster */
        loWarte = true;
        if (!loNot) loNot = setTimeout(function () { if (!eingeflogen) { eingeflogen = true; fertigZeigen(); } }, 1200);
        return;
      }
      PK.einmal('fenster'); eingeflogen = true; loWarte = false; clearTimeout(loNot);
      schwarm.ausLo(ziel(art), STIL.aufbau, loX, loY, W / 2, H / 2, H); wecken();
    }
    function sichtbar() { var r = flaeche.getBoundingClientRect(); return r.bottom > 0 && r.top < window.innerHeight; }
    /* Wechsel zu einer Betriebsart, beginnt beim aktuellen Stand. Außerhalb des Bildes und gleich nach dem Laden (der Browser stellt beim
       Neuladen die Scrollstelle wieder her) steht die neue Miniatur ohne Bewegung fertig da. */
    function waehle(a) {
      if (!a || !MINI[a]) return;
      clearTimeout(ruheT); ruheT = 0;
      if (a !== markiert) { markiert = a; markiere(); }
      if (a === art) return;
      art = a; sagen();
      /* ruht noch das lo: der erste Aufbau beginnt jetzt (wer zeigt, will etwas sehen) und führt gleich zur gewählten Art; ist das Fenster nicht
         im Bild, bleibt das lo und der Aufbau kommt beim Hineinscrollen */
      if (!eingeflogen) { if (schwarm && sichtbar()) einfliegen(); return; }
      if (!schwarm) return;
      var z = ziel(a);
      if (PK.still() || !sichtbar() || (!laeuft && performance.now() - beginn < 1500)) { geist = null; schwarm.setze(z, STIL[a]); male(); return; }
      if (STIL[a].geist) geistMachen(STIL[a].geist, STIL[a].wisch ? STIL[a] : null);
      schwarm.wechsel(z, STIL[a], W, H, rnd); wecken();
    }
    function markiere() { zeilen.forEach(function (z) { z.classList.toggle('gewaehlt', z.getAttribute('data-form') === markiert); }); }
    /* Leons Satz wechselt mit dem Fenster: kurz aus- und wieder einblenden, nie länger leer (kommt ein Wechsel dazwischen, nimmt er den neuesten Satz) */
    function sagen(sofort) {
      var zeile = zeilen.filter(function (z) { return z.getAttribute('data-form') === art; })[0], text = zeile && zeile.getAttribute('data-satz');
      if (!satz || !text) return;
      satzZiel = text;
      if (sofort || PK.still()) { clearTimeout(satzT); satzT = 0; satz.textContent = text; satz.classList.remove('weg'); return; }
      if (satzT || satz.textContent === text) return;
      satz.classList.add('weg');
      satzT = setTimeout(function () { satzT = 0; satz.textContent = satzZiel; satz.classList.remove('weg'); }, 170);
    }

    /* Auswahl am Computer: Zeigen (kurz verweilen) oder Tastatur; der Wechsel beginnt sofort.
       Lumen 30.11. (Browserprüfung): Es zählt nur echtes Zeigen, also eine Zeile, über der sich die Maus bewegt. Dreht man am Mausrad, schieben
       sich die Zeilen unter dem ruhenden Zeiger durch; vorher wechselte dabei jede Zeile, und das Fenster lief beim Lesen durch halbe Zustände. */
    function zeigen() { return PK.feineMaus && window.innerWidth > 860; }
    window.addEventListener('pointermove', function (e) {
      zeiger.neu = e.clientX !== zeiger.x || e.clientY !== zeiger.y; zeiger.x = e.clientX; zeiger.y = e.clientY;
    }, { capture: true, passive: true });
    zeilen.forEach(function (z) {
      var a = z.getAttribute('data-form');
      z.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse' || !zeigen() || !zeiger.neu || schwebeZiel === a) return;
        clearTimeout(schwebeT); schwebeZiel = a;
        schwebeT = setTimeout(function () { schwebeZiel = null; waehle(a); }, 70);
      }, { passive: true });
      z.addEventListener('pointerleave', function () { if (schwebeZiel === a) { clearTimeout(schwebeT); schwebeZiel = null; } });
      z.addEventListener('focus', function () { waehle(a); });
    });

    /* Auswahl am Handy und Tablet (Lumen 30.11.): gewählt ist die Zeile, deren Mitte der Mitte des freien Bereichs am nächsten liegt, also
       zwischen der Unterkante des klebenden Fensterblocks und der Unterkante des Bildschirms (stehen Fenster und Liste nebeneinander: der ganze
       Bildschirm). Solange das Fenster noch nicht oben angekommen ist, bleibt die Praxis gewählt. Die Zeile wird sofort hervorgehoben; die
       Punkte wechseln erst, wenn das Scrollen ruht (scrollend oder 220 ms ohne scroll), und dann genau einmal zur zuletzt gewählten Zeile. */
    function lage() {
      if (!rechts) return;
      var rr = rechts.getBoundingClientRect(), lr = liste.getBoundingClientRect(), cs = getComputedStyle(rechts);
      stapel = lr.left < rr.right && rr.left < lr.right;
      klebt = cs.position === 'sticky'; klebOben = parseFloat(cs.top);
      if (!isFinite(klebOben)) klebOben = stapel ? 0 : Math.max(20, window.innerHeight / 2 - 264);
      blasse();
    }
    function mitteWahl() {
      if (zeigen() || !rechts) return null;
      var vh = window.innerHeight, lr = liste.getBoundingClientRect(), rr = rechts.getBoundingClientRect(), mitte, best = null, bd = 1e9, akt = 1e9;
      if (lr.bottom < 0) return null;                                              /* Liste schon vorbei: die Wahl bleibt */
      if (lr.top > vh || rr.top > (klebt ? klebOben : 0) + 2) return 'praxis';     /* Fenster noch nicht oben angekommen */
      mitte = ((stapel ? Math.max(0, rr.bottom) : 0) + vh) / 2;
      zeilen.forEach(function (z) {
        var r = z.getBoundingClientRect(), d = Math.abs((r.top + r.bottom) / 2 - mitte);
        if (z.getAttribute('data-form') === markiert) akt = d;
        if (d < bd) { bd = d; best = z; }
      });
      if (!best) return null;
      return akt - bd < 12 ? markiert : best.getAttribute('data-form');            /* kleiner Puffer an der Grenze zweier Zeilen */
    }
    function vormerken(a) { if (a && a !== markiert) { markiert = a; markiere(); } }
    function ruhe() {
      clearTimeout(ruheT); ruheT = 0;
      if (zeigen()) return;
      vormerken(mitteWahl());
      if (markiert !== art) waehle(markiert);
    }
    /* Handy und Tablet (Lumen 30.11., Browserprüfung): Was unter den klebenden Fensterblock läuft, verschwindet sauber. Jede Zeile der Liste
       blendet als Ganzes aus, bevor sie die Kante erreicht (nie eine Unterzeile ohne Überschrift unter Leons Satz). Die Einleitung verblasst
       Zeile für Zeile über einen weichen Saum an der Kante (CSS-Maske, --pk-b-k = Lage der Kante im Absatz), der Rest bleibt lesbar. */
    function blasse() {
      var rr = rechts && rechts.getBoundingClientRect(), r, o, s, kante;
      /* nur, solange der Block wirklich oben klebt (vorher liegt nichts unter ihm, die Einleitung steht direkt darunter im Fluss) */
      if (!rr || !stapel || !klebt || rr.top > klebOben + 1) {
        if (blassAn) { blassAn = false; zeilen.forEach(function (e) { e.style.opacity = ''; }); if (einleitung) einleitung.style.removeProperty('--pk-b-k'); }
        return;
      }
      blassAn = true; kante = rr.bottom;
      zeilen.forEach(function (e) {
        r = e.getBoundingClientRect(); o = klemme((r.top - kante) / 40); s = o >= 1 ? '' : String(Math.round(o * 1000) / 1000);
        if (e.style.opacity !== s) e.style.opacity = s;
      });
      if (einleitung) {
        r = einleitung.getBoundingClientRect(); s = Math.round(Math.max(-200, Math.min(r.height + 60, kante - r.top))) + 'px';
        if (einleitung.style.getPropertyValue('--pk-b-k') !== s) einleitung.style.setProperty('--pk-b-k', s);
      }
    }
    window.addEventListener('scroll', function () {
      if (!mitteBald) { mitteBald = true; requestAnimationFrame(function () { mitteBald = false; blasse(); if (!zeigen()) vormerken(mitteWahl()); }); }
      if (zeigen()) return;
      clearTimeout(ruheT); ruheT = setTimeout(ruhe, 220);
    }, { passive: true });
    if ('onscrollend' in window) window.addEventListener('scrollend', function () { if (ruheT) ruhe(); });
    /* Damit am Handy auch 01 in die Mitte des freien Bereichs kommt, steht zwischen klebendem Fenster und Liste die Einleitung (punkte-b.css).
       Reicht dieser Weg nicht (große Tablets), kommt darüber etwas Luft dazu (--pk-b-luft). Gemessen nur bei neuer Breite, nie beim Scrollen. */
    function luftMessen(neu) {
      if (!buehne || !einleitung || !rechts) return;
      if (!neu && window.innerWidth === luftB) return;
      luftB = window.innerWidth;
      buehne.style.removeProperty('--pk-b-luft');
      if (!stapel || !klebt || zeigen()) return;
      var rh = rechts.getBoundingClientRect().height, er = einleitung.getBoundingClientRect(), z1 = zeilen[0].getBoundingClientRect(),
        weg = z1.top - er.top + (parseFloat(getComputedStyle(einleitung).marginTop) || 0), frei = window.innerHeight - klebOben - rh,
        luft = Math.round(frei / 2 - z1.height - weg + 16);
      if (luft > 0) buehne.style.setProperty('--pk-b-luft', luft + 'px');
    }

    /* Maus (nur echte Maus, nie beim Wischen): schiebt Punkte weg, wenn der Stil es vorsieht */
    if (PK.feineMaus) {
      window.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse' || !eingeflogen || !schwarm) return;
        var r = flaeche.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, nah = x > -24 && y > -24 && x < r.width + 24 && y < r.height + 24;
        if (!nah && !maus.an) return;
        maus.x = x; maus.y = y; maus.an = nah;
        if (schwarm.stil && schwarm.stil.maus && !PK.still()) wecken();
      }, { passive: true });
      document.documentElement.addEventListener('pointerleave', function () { if (maus.an) { maus.an = false; wecken(); } });
    }

    /* Größe: nur bei echter Änderung neu aufbauen; die gewählte Miniatur (vor dem ersten Aufbau das lo) steht dann sofort fertig da */
    function neuMessen() {
      var w0 = W, h0 = H; lage(); luftMessen();
      if (messen() && (W !== w0 || H !== h0)) { if (eingeflogen) fertigZeigen(); else ersterStand(); vorrechnen(); }
    }
    if ('ResizeObserver' in window) new ResizeObserver(function () { clearTimeout(groesseT); groesseT = setTimeout(neuMessen, 120); }).observe(rechts || flaeche);
    else window.addEventListener('resize', function () { clearTimeout(groesseT); groesseT = setTimeout(neuMessen, 120); });
    /* „Bewegung aus“ oder „Große Schrift“ eingeschaltet: sofort alles fertig, auch wenn vorher noch das lo ruhte (es kommt nicht wieder) */
    beimUmschalten.push(function () {
      lage(); luftMessen(true);
      if (!PK.still()) return;
      clearTimeout(satzT); satzT = 0;
      if (satz) { if (satzZiel) satz.textContent = satzZiel; satz.classList.remove('weg'); }
      if (schwarm && W) { eingeflogen = true; fertigZeigen(); }
    });
    /* sobald die Schrift da ist: das § mit der echten Schrift (gilt ab dem nächsten Wechsel; was gerade steht, springt nicht um), Luft neu messen */
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () {
      glyphen = {};
      if (W && formen.kanzlei) { formen.kanzlei = bauForm('kanzlei', hD, p, glyphe, licht); if (art !== 'kanzlei' || !eingeflogen) delete ziele.kanzlei; }
      lage(); luftMessen(true);
    });

    /* Punktraster und Ziele schon in Ruhe anlegen, damit beim ersten Aufbau und beim ersten Wechsel nichts stockt */
    function vorrechnen() {
      var offen = Object.keys(MINI).filter(function (a) { return !ziele[a]; });
      if (offen.length && W) spaeter(function () { if (W && formen[offen[0]] && !ziele[offen[0]]) ziel(offen[0]); vorrechnen(); });
    }

    /* Start: Lage messen, die Zeile wählen, die gerade passt (Neuladen mitten auf der Seite), Leons Satz dazu, ohne Bewegung */
    lage(); luftMessen(true);
    (function () { var a = mitteWahl(); if (a) art = markiert = a; })();
    markiere(); sagen(true);
    /* das lo nur laden, wenn es gebraucht wird (erster Besuch mit Bewegung) */
    if (!PK.still() && PK.einmal('fenster', true)) PK.ladeLo(function (l) { loK = loKern(l); loLegen(); ersterStand(); if (loWarte) einfliegen(); });
    spaeter(function () { if (!W) messen(); ersterStand(); vorrechnen(); });
    /* Der erste Aufbau beginnt, sobald das ruhende lo (Fenstermitte) in die oberen 60 % des Bildschirms gekommen ist.
       Lumen 30.11. (Browserprüfung): vorher ab zwei Dritteln des Fensters; dann stand das lo noch ganz unten am Bildschirmrand und war kaum zu
       sehen, bevor es zerfloss. Jetzt sieht man das Fenster mit dem lo, und die Website entsteht mitten im Blick. Zeigt man vorher auf eine
       Zeile, beginnt der Aufbau gleich (siehe waehle). */
    var mitte = document.createElement('i');
    mitte.className = 'pk-b-mitte'; mitte.setAttribute('aria-hidden', 'true'); flaeche.appendChild(mitte);
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); einfliegen(); } });
      }, { rootMargin: '0px 0px -40% 0px' });
      io.observe(mitte);
    } else einfliegen();
  }

  /* ---------------------------------------------------------------- Die Unterschrift „lo“ am Schluss
     Wie PK.schreiber, aber: neu aufgebaut wird nur bei echter Größenänderung (die iOS-Leiste ändert nichts), danach stehen die Punkte sofort
     an ihrem Platz (kein Anflug aus der Ecke), Glätten unabhängig von der Bildrate, und nach dem Schreiben schläft die Schleife, wenn keine
     Maus in der Nähe ist. Bei „Bewegung aus“ einmal fertig gezeichnet. */
  function unterschrift(c, opt) {
    var g = null, W = 0, H = 0, P = [], lo = null, start = 0, lauf = false, sicht = false, fertig = false, bald = false, maus = { x: -1e4, y: -1e4 },
      punkt = 1.9, ton = '#f3f5f8', zuletzt = 0, regung = 0, api;
    function mass() {
      var r = c.getBoundingClientRect(), w = Math.round(r.width), h = Math.round(r.height), s, n, i, q, rr = zufall(4711);
      if (!w || !h || !lo || (w === W && h === H && P.length)) return;
      W = w; H = h; g = PK.leinwand(c, W, H); ton = getComputedStyle(c).color;
      s = Math.min(W - opt.rand * 2, (H - opt.rand * 2) * 199 / 160); n = Math.max(600, Math.min(9500, Math.round(s * s / 62)));
      punkt = s > 560 ? 2.3 : s > 380 ? 2.05 : 1.85; P = [];
      for (i = 0; i < n; i++) {
        q = lo[Math.min(lo.length - 1, (i + rr()) / n * lo.length | 0)];
        P.push({ u: q[2], hx: W / 2 + (q[0] + (rr() - .5) / 199) * s, hy: H / 2 + (q[1] + (rr() - .5) / 199) * s, x: 0, y: 0, da: false,
          ox: (rr() - .5) * opt.streu, oy: (rr() - .7) * opt.streu, w: rr() * 6.2832 });
      }
      if (start) male(performance.now(), SCHRITT);
    }
    function male(jetzt, dt) {
      if (!g) return;
      var ruhig = PK.still(), p = ruhig ? 9 : (jetzt - start) / opt.dauer, zeit = jetzt / 1000, glatt = 1 - Math.pow(.84, dt / SCHRITT),
        atem = ruhig ? 0 : opt.atem, rad = opt.radius || 0, i, q, k, e, tx, ty, dx, dy, d, f;
      g.clearRect(0, 0, W, H); g.fillStyle = ton;
      for (i = 0; i < P.length; i++) {
        q = P[i]; k = klemme((p - q.u) * opt.dauer / 260);
        if (k <= 0) continue;
        e = 1 - (1 - k) * (1 - k);
        tx = q.hx + q.ox * (1 - e) + Math.cos(q.w + zeit) * atem; ty = q.hy + q.oy * (1 - e) + Math.sin(q.w * 2 + zeit * 1.2) * atem;
        if (rad && !ruhig && maus.x > -1e3) { dx = tx - maus.x; dy = ty - maus.y; d = dx * dx + dy * dy; if (d < rad * rad) { f = (1 - d / (rad * rad)) * opt.kraft / Math.sqrt(d + 1); tx += dx * f; ty += dy * f; } }
        if (k < 1 || ruhig || !q.da) { q.x = tx; q.y = ty; q.da = true; } else { q.x += (tx - q.x) * glatt; q.y += (ty - q.y) * glatt; }
        if (k < 1) g.globalAlpha = k;
        g.fillRect(q.x, q.y, punkt, punkt);
        if (k < 1) g.globalAlpha = 1;
      }
      /* opt.bald: einmal, sobald die Unterschrift zu baldAb geschrieben ist (Handy: dann kommt schon der Pfeil) */
      if (!bald && opt.bald && p >= opt.baldAb) { bald = true; opt.bald(); }
      if (!fertig && p > 1.25) { fertig = true; regung = jetzt; if (opt.danach) opt.danach(); }
    }
    function bild(jetzt) {
      if (!lauf) return;
      var dt = Math.min(50, Math.max(0, jetzt - zuletzt));
      zuletzt = jetzt; male(jetzt, dt);
      if (PK.still() || (fertig && jetzt - regung > 4000)) { lauf = false; return; }   /* ruht: das Bild bleibt genau so stehen */
      requestAnimationFrame(bild);
    }
    function wach() { if (lauf || !sicht || !lo || !g) return; lauf = true; zuletzt = performance.now(); requestAnimationFrame(bild); }
    if (opt.radius) window.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse' || !sicht || !g) return;
      var r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, rad = opt.radius,
        nah = x > -rad && y > -rad && x < r.width + rad && y < r.height + rad;
      if (!nah && maus.x < -1e3) return;
      maus.x = nah ? x : -1e4; maus.y = y; regung = performance.now(); wach();
    }, { passive: true });
    if (opt.radius) document.documentElement.addEventListener('pointerleave', function () { if (maus.x > -1e3) { maus.x = -1e4; regung = performance.now(); wach(); } });
    if ('ResizeObserver' in window) new ResizeObserver(function () { mass(); }).observe(c);
    else window.addEventListener('resize', mass);
    api = {
      sichtbar: function (an) {
        sicht = an;
        if (!an) { lauf = false; return; }
        if (!lo) return;
        if (!P.length) mass();
        if (!start) start = (opt.einmal && !PK.einmal(opt.einmal)) ? -1e7 : performance.now();
        regung = performance.now(); wach();
      },
      begonnen: function () { return !!start; }
    };
    PK.ladeLo(function (l) { lo = l; mass(); if (sicht) api.sichtbar(true); });
    beimUmschalten.push(function () { if (PK.still() && start && g) male(performance.now(), SCHRITT); });
    return api;
  }

  /* ---------------------------------------------------------------- Schluss: Unterschrift, danach der Pfeil auf den Knopf; beides bleibt stehen */
  function schluss() {
    var feld = main.querySelector('.pk-b-sign canvas'), cta = main.querySelector('.pk-b-cta'), knopf = cta && cta.querySelector('.knopf'), pfeil = null, sign,
      handy = window.matchMedia ? matchMedia('(max-width:860px)').matches : window.innerWidth <= 860;
    if (!feld) return;
    function pfeilLos() { if (pfeil || !knopf) return; pfeil = PK.pfeil(knopf, { einmal: 'pfeil', farbeVon: cta }); pfeil.los(); }
    /* Handy (Lumen 30.11.): Der Pfeil zeigt dort von oben auf den Knopf, in die Lücke über ihm. Damit sie nicht lange leer steht, schreibt die
       Unterschrift schneller (1,6 s) und der Pfeil beginnt, wenn sie zu etwa 80 % geschrieben ist. Am Computer kommt der Pfeil danach. */
    sign = unterschrift(feld, { rand: 16, dauer: handy ? 1600 : 2400, streu: 34, atem: .6, radius: PK.feineMaus ? 85 : 0, kraft: 10, einmal: 'unterschrift',
      bald: handy ? pfeilLos : null, baldAb: .8,
      danach: function () { setTimeout(pfeilLos, PK.still() ? 0 : 200); } });
    if (!('IntersectionObserver' in window)) { sign.sichtbar(true); return; }
    /* schreibt, sobald ein knappes Drittel zu sehen ist; ruht nur, wenn sie ganz aus dem Bild ist (nie halb geschrieben angehalten) */
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) sign.sichtbar(false);
        else if (e.intersectionRatio >= .3 || sign.begonnen()) sign.sichtbar(true);
      });
    }, { threshold: [0, .05, .3] }).observe(feld);
  }

  fenster();
  schluss();
})();
