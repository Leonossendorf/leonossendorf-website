/* Konzept A „Druckraster“ (Pünktchen-Konzepte, Runde 3). Lumen 29.11.2026. Läuft nach punkte-kern.js (window.PK).
   Die Punkte wirken als feines Druckraster (Halbton) wie in einem hochwertigen Magazin: geordnet, ruhig, dunkelblau auf Papier.
   Raster nur in Bildfeldern: Rand von Leons Foto (Hero und Schluss) und die Platte bei Betriebsarten und Ablauf.
   Erst ganz am Ende verlassen die Punkte die Ordnung: Sie lösen sich aus einem Rasterstreifen und schreiben Leons „lo“.

   Technik
   - Sechseck-Raster in ganzen Gerätepixeln (Abstand 6 px, Handy 5 px), am Seitengitter ausgerichtet, damit alle Felder wie ein Instrument wirken.
   - Flächentreu: Radius = rMax · √Ton, rMax = 0,46 × Abstand (Punkte berühren sich nie), Punkte unter 0,5 px fallen weg.
   - Tonwert je Zelle; gezeichnet wird nur, wenn sich eine der 56 Stufen ändert, dann alles in einem Pfad (beginPath, je Zelle arc, ein fill).
   - Wechsel als ausgelöste diagonale Welle (45°, von oben links) vom aktuellen Stand aus (Schnappschuss), jeder Punkt wächst in 380 ms
     mit cubic-bezier(.22,1,.36,1) und etwa 6 % Überschwingen. Alles läuft nach Zeit, nicht nach Bildrate.
   - In Ruhe schläft die Schleife (requestAnimationFrame nur, solange sich etwas bewegt). Verdeckter Tab: Zeit wird angehalten.
   - Einmaliges je Besuch (sessionStorage über PK.einmal): Druck des Hero-Rands, erster Druck der Platte, Unterschrift, Pfeil.
   - „Bewegung aus“ / „Große Schrift“: alles steht sofort fertig da. Neuladen mitten auf der Seite: alles sofort im richtigen Zustand.
   Prüfrunde 30.11. (Lumen): Foto ohne grauen Schleier (Umriss-Maske pk-a-leon.webp, Foto selbst unverändert), Raster unten weich
   gerundet, Unterschrift als gleichmäßiger Punktstich, Dunkelkammer ohne leere Platte, Pfeil weicht dem Foto aus (sonst von oben),
   Logo ohne Wegblinken (siehe punkte_a.py und punkte-a.css). */
(function () {
  'use strict';
  var PK = window.PK;
  if (!PK || !document.querySelector('.pk-a')) return;
  var html = document.documentElement, klemme = PK.klemme, TAU = Math.PI * 2;
  PK.kopfLogo();
  /* Das Logo war bis hierher verborgen (Skript am Anfang des Inhalts). Baut der Kern es nicht auf, sofort zeigen;
     sonst zeigt der Kern es am Ende des Aufbaus selbst wieder (Inline-Deckkraft 1). */
  var marke = document.querySelector('.kopf .marke');
  if (marke && !marke.querySelector('.pk-logo')) marke.classList.remove('pa-wartet');

  /* ---------------------------------------------------------------- kleine Hilfen */
  function glatt(a, b, x) { var t = klemme((x - a) / (b - a)); return t * t * (3 - 2 * t); }
  function zeit() { return performance.now(); }
  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  var mqStapel = matchMedia('(max-width: 860px)'), mqMaus = matchMedia('(hover: hover) and (pointer: fine)');
  function stapel() { return mqStapel.matches || html.classList.contains('gross-schrift'); }
  function abstand() { return window.innerWidth < 700 ? 5 : 6; }
  /* fester Zufall, damit ein Neuaufbau (Größenänderung) gleich aussieht */
  function zufall(saat) {
    var a = saat >>> 0;
    return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function glocke(z) { return (z() + z() + z() - 1.5) / 1.5; }
  function streu(x, y) { var h = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453; return h - Math.floor(h); }
  /* cubic-bezier(.22,1,.36,1) als Tabelle */
  var AUS = (function () {
    var N = 240, xs = new Float32Array(N + 1), ys = new Float32Array(N + 1), T = new Float32Array(257), i, j = 0;
    for (i = 0; i <= N; i++) { var s = i / N, m = 1 - s; xs[i] = 3 * m * m * s * .22 + 3 * m * s * s * .36 + s * s * s; ys[i] = 3 * m * m * s + 3 * m * s * s + s * s * s; }
    for (i = 0; i <= 256; i++) {
      var x = i / 256; while (j < N - 1 && xs[j + 1] < x) j++;
      var f = xs[j + 1] > xs[j] ? klemme((x - xs[j]) / (xs[j + 1] - xs[j])) : 0; T[i] = ys[j] + (ys[j + 1] - ys[j]) * f;
    }
    return function (u) { if (u <= 0) return 0; if (u >= 1) return 1; var p = u * 256, k = p | 0; return T[k] + (T[k + 1] - T[k]) * (p - k); };
  })();
  /* Wachsen mit etwa 6 % Überschwingen, endet genau bei 1 */
  function wachsen(u) { if (u <= 0) return 0; if (u >= 1) return 1; return AUS(u) + (u > .25 ? .06 * Math.sin(Math.PI * (u - .25) / .75) : 0); }
  function sanft(u) { return u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u); }
  /* Flug der Unterschrift-Punkte: sanft lösen, zügig ankommen (bremst nicht ganz ab, sonst klumpen die Punkte an der Feder) */
  function flug(u) { return .55 * u + .45 * u * u * (3 - 2 * u); }
  function grau(t) { var v = Math.round(klemme(t) * 255); return 'rgb(' + v + ',' + v + ',' + v + ')'; }
  /* ein Hilfs-Canvas zum Auslesen (getImageData nur hier, nie im laufenden Bild) */
  var hilfC = null, hilfG = null;
  function hilfe(w, h) {
    if (!hilfC) { hilfC = document.createElement('canvas'); hilfG = hilfC.getContext('2d', { willReadFrequently: true }); }
    if (hilfC.width !== w || hilfC.height !== h) { hilfC.width = w; hilfC.height = h; }
    hilfG.setTransform(1, 0, 0, 1, 0, 0); hilfG.globalCompositeOperation = 'source-over'; hilfG.globalAlpha = 1; hilfG.clearRect(0, 0, w, h);
    return hilfG;
  }
  /* Raster-Maße in Gerätepixeln: Abstand s, Reihenabstand rz (Sechseck), größter Radius */
  function masse(d) {
    var s = Math.max(3, Math.round(abstand() * d)), rz = Math.max(3, Math.round(s * .8660254)), halb = Math.floor(s / 2);
    var dmin = Math.min(s, Math.sqrt(halb * halb + rz * rz), Math.sqrt((s - halb) * (s - halb) + rz * rz));
    return { s: s, rz: rz, halb: halb, rmax: Math.min(.46 * s, .47 * dmin) };
  }

  /* ---------------------------------------------------------------- Rasterfeld */
  var STUFEN = 56, alle = [];
  function Raster(canvas, art) {
    this.c = canvas; this.art = art; this.n = 0; this.motiv = null; this.ziel = null; this.wert = null; this.stufe = null;
    this.gang = null; this.cache = {}; this.sichtbar = true; this.zwang = true; this.warten = false; this.bereit = false;
    canvas._pa = this; alle.push(this);
  }
  Raster.prototype.bau = function () {
    var c = this.c, w = c.clientWidth, h = c.clientHeight;
    if (!w || !h) { this.n = 0; return; }
    var d = DPR, m = masse(d), s = m.s, rz = m.rz, Wd = Math.round(w * d), Hd = Math.round(h * d), b = c.getBoundingClientRect();
    /* am Seitengitter ausrichten: Spalten und Reihen liegen auf ganzen Vielfachen des Abstands, gemessen ab dem Seitenanfang */
    var L = Math.round((b.left + window.pageXOffset) * d), T = Math.round((b.top + window.pageYOffset) * d), j0 = Math.ceil(T / rz), oy = j0 * rz - T;
    var xs = [], ys = [], j, x, y;
    for (j = 0, y = oy; y < Hd; j++, y += rz) {
      var vs = ((j0 + j) & 1) ? m.halb : 0;
      for (x = (((vs - L) % s) + s) % s; x < Wd; x += s) { xs.push(x); ys.push(y); }
    }
    var n = xs.length, i;
    this.W = w; this.H = h; this.Wd = Wd; this.Hd = Hd; this.d = d; this.s = s; this.rz = rz; this.n = n;
    this.x = new Float32Array(xs); this.y = new Float32Array(ys); this.phi = new Float32Array(n);
    /* Reihenfolge der diagonalen Welle (45°, oben links zuerst), leicht gestreut */
    var maxPhi = 0;
    for (i = 0; i < n; i++) { var p = (xs[i] + ys[i]) / (Wd + Hd) + (streu(xs[i] + L, ys[i] + T) - .5) * .05; this.phi[i] = p; if (p > maxPhi) maxPhi = p; }
    this.maxPhi = maxPhi;
    this.rt = new Float32Array(64);
    for (var q = 0; q < 64; q++) { var r = m.rmax * Math.sqrt(q / STUFEN); this.rt[q] = r >= .5 * d ? r : 0; }
    c.width = Wd; c.height = Hd; this.g = c.getContext('2d'); this.farbe = getComputedStyle(c).color;
    this.wert = new Float32Array(n); this.stufe = new Uint8Array(n).fill(255); this.cache = {}; this.zwang = true; this.gang = null;
    if (this.motiv) { this.ziel = this.zielFuer(this.motiv); if (this.ziel && !this.warten) this.wert.set(this.ziel); }
    this.bereitPruefen();   /* vor dem Zeichnen: Beim ersten Besuch setzt der Druck die Werte auf 0, sonst blitzt das fertige Bild kurz auf */
    this.zeichne();
  };
  Raster.prototype.bereitPruefen = function () {
    if (this.bereit || !this.n || !this.ziel) return;
    this.bereit = true;
    if (this.beiBereit) this.beiBereit();
  };
  /* Mittelwert von 4 × 4 Proben je Zelle aus einem Bild (RGBA), das die Fläche in CSS-Pixeln abdeckt */
  Raster.prototype.abtasten = function (p, bw, bh, f) {
    var n = this.n, out = new Float32Array(n), sx = bw / this.Wd, sy = bh / this.Hd, hx = this.s * .42 / 1.5, hy = this.rz * .42 / 1.5, i, a, b;
    for (i = 0; i < n; i++) {
      var sum = 0, k = 0, cx = this.x[i], cy = this.y[i];
      for (a = -1.5; a <= 1.5; a++) for (b = -1.5; b <= 1.5; b++) {
        var px = Math.floor((cx + a * hx) * sx), py = Math.floor((cy + b * hy) * sy);
        if (px < 0 || py < 0 || px >= bw || py >= bh) continue;
        sum += f(p, (py * bw + px) * 4); k++;
      }
      out[i] = k ? sum / k : 0;
    }
    return out;
  };
  Raster.prototype.zielFuer = function (key) {
    if (!this.n) return null;
    if (this.cache[key]) return this.cache[key];
    var z = key === 'foto' ? tonFoto(this) : tonMotiv(this, key);
    if (z) this.cache[key] = z;
    return z;
  };
  function familie(k) { return k && k.indexOf('sym:') === 0 ? 's' : 'e'; }
  /* neues Motiv: Welle vom aktuellen Stand aus. Zeichen ↔ Entwurf: das alte Bild sinkt diagonal weg, und kurz dahinter entsteht das neue
     (zum Entwurf wie ein Foto in der Dunkelkammer: dunkle Teile zuerst, alles in einer breiten Welle). Beide Wellen laufen versetzt
     hintereinander, die Platte ist also nie ganz leer; je Punkt gilt der größere Wert (kein Überblenden zweier Bilder in einer Zelle). */
  Raster.prototype.setze = function (key, sofort) {
    var alt = this.motiv;
    if (key === alt && !sofort) return;
    this.motiv = key;
    if (!this.n) return;
    var z = this.zielFuer(key);
    if (!z) return;
    this.ziel = z;
    if (this.warten) return;
    if (sofort || !alt || PK.still()) { this.gang = null; this.wert.set(z); this.zwang = true; wecken(); return; }
    var von = new Float32Array(this.wert), t = zeit();
    if (familie(alt) === familie(key)) this.gang = [{ art: 'welle', von: von, nach: z, t0: t, sweep: 700, dauer: 380 }];
    else {
      var e = familie(key) === 'e';
      this.gang = [{ art: 'tausch', von: von, nach: z, t0: t, s1: 260, d1: 240, verz: 110, neu: e ? 'entwickeln' : 'welle', sweep: e ? 420 : 700, dauer: e ? 820 : 380 }];
    }
    wecken();
  };
  Raster.prototype.fertig = function () {
    this.warten = false;
    if (this.gang) this.gang = null;
    if (this.ziel && this.wert) this.wert.set(this.ziel);
    this.zwang = true;
  };
  Raster.prototype.tick = function (t) {
    if (!this.n) return false;
    var g = this.gang;
    if (!g) { if (this.zwang) this.zeichne(); return false; }
    var a = g[0], el = t - a.t0, n = this.n, w = this.wert, phi = this.phi, i, u, v0, z, s0;
    if (el >= 0) {
      if (a.art === 'welle') for (i = 0; i < n; i++) { u = (el - phi[i] * a.sweep) / a.dauer; v0 = a.von ? a.von[i] : 0; w[i] = v0 + (a.nach[i] - v0) * wachsen(u); }
      else if (a.art === 'tausch') {
        var e2 = el - a.verz, entw = a.neu === 'entwickeln', alt, neu;
        for (i = 0; i < n; i++) {
          alt = a.von[i] * (1 - sanft((el - phi[i] * a.s1) / a.d1));
          z = a.nach[i];
          if (z <= 0 || e2 <= 0) neu = 0;
          else if (entw) { u = klemme((e2 - phi[i] * a.sweep) / a.dauer); s0 = (1 - z) * .55; neu = z * sanft((u - s0) / (1 - s0)); }
          else neu = z * wachsen((e2 - phi[i] * a.sweep) / a.dauer);
          w[i] = alt > neu ? alt : neu;
        }
      }
    }
    if (el >= (a.verz || 0) + a.sweep * this.maxPhi + a.dauer) {
      g.shift();
      if (a.nach) w.set(a.nach); else w.fill(0);
      if (!g.length) this.gang = null;
    }
    this.zeichne();
    return true;
  };
  Raster.prototype.zeichne = function () {
    var n = this.n; if (!n || !this.g) return;
    var w = this.wert, st = this.stufe, rt = this.rt, neu = this.zwang, i, q;
    for (i = 0; i < n; i++) { q = Math.round(w[i] * STUFEN); q = q < 0 ? 0 : q > 63 ? 63 : q; if (q !== st[i]) { st[i] = q; neu = true; } }
    if (!neu) return;
    if (!this.sichtbar) { this.zwang = true; return; }
    this.zwang = false;
    var g = this.g, x = this.x, y = this.y;
    g.clearRect(0, 0, this.Wd, this.Hd); g.fillStyle = this.farbe; g.beginPath();
    for (i = 0; i < n; i++) { var r = rt[st[i]]; if (r) { g.moveTo(x[i] + r, y[i]); g.arc(x[i], y[i], r, 0, TAU); } }
    g.fill();
  };

  /* ---------------------------------------------------------------- Tonwerte: Foto mit Rasterrand
     Ellipse in Fotokoordinaten (dieselben Werte wie die CSS-Maske in punkte-a.css): Kopf, Haare und Hals liegen ganz innen (q < 0,95)
     und bleiben echtes Foto. Außerhalb wird die Helligkeit des Fotos zum Tonwert, dicht am Foto am kräftigsten,
     nach außen und unten läuft das Raster weich gerundet ins Papier aus. Der helle Hintergrund ergibt keine Punkte, der Pulli höchstens 80 %. */
  var VIG = { cx: 610 / 1080, cy: 455 / 1350, rx: 262 / 1080, ry: 470 / 1350, q0: .97, q1: 1.36, oben: .055 };
  function tonFoto(R) {
    var b = R.bild;
    if (!b || !b.complete || !b.naturalWidth) return null;
    var w = Math.max(8, Math.round(R.W)), h = Math.max(8, Math.round(R.H)), g = hilfe(w, h), dat;
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    try { g.drawImage(b, 0, 0, w, h); dat = g.getImageData(0, 0, w, h).data; } catch (e) { return null; }
    var lum = R.abtasten(dat, w, h, function (p, o) { return (p[o] * .299 + p[o + 1] * .587 + p[o + 2] * .114) / 255; });
    var n = R.n, T = new Float32Array(n);
    for (var i = 0; i < n; i++) {
      var u = R.x[i] / R.Wd, v = R.y[i] / R.Hd, qx = (u - VIG.cx) / VIG.rx, qy = (v - VIG.cy) / VIG.ry, q = Math.sqrt(qx * qx + qy * qy);
      var m = (1 - glatt(VIG.q0, VIG.q1, q)) * glatt(0, VIG.oben, v);
      if (m > .995) continue;
      var t = Math.min(.80, Math.pow(klemme((1 - lum[i] - .30) / .50), .85));
      if (t <= 0) continue;
      var ox = (u - .55) / .55, oyy = (v - .45) / .55, nah = 1 - glatt(1.15, 2.15, q),
        rand = glatt(0, .14, u) * glatt(0, .14, 1 - u) * glatt(0, .30, 1 - v) * glatt(0, .04, v) * (1 - glatt(.92, 1.2, Math.sqrt(ox * ox + oyy * oyy)));   // unten weich gerundet
      T[i] = t * (.30 + .70 * nah) * (1 - m) * rand;
    }
    return T;
  }

  /* ---------------------------------------------------------------- Tonwerte: Zeichen der Betriebsarten und Website-Entwurf */
  function tonMotiv(R, key) {
    var w = Math.max(8, Math.round(R.W)), h = Math.max(8, Math.round(R.H)), k = hilfe(w, h);
    if (key.indexOf('sym:') === 0) {
      /* Silhouette weiß zeichnen, dann mit einem leichten Verlauf von oben (dunkel) nach unten (heller) einfärben: wirkt gedruckt und plastisch */
      var f = PK.Z[key.slice(4)]; if (!f) return null;
      var sc = Math.min(w, h) * .80 / 300, ox = (w - 300 * sc) / 2, oy = (h - 300 * sc) / 2;
      k.setTransform(sc, 0, 0, sc, ox, oy); k.fillStyle = k.strokeStyle = '#fff'; k.lineCap = k.lineJoin = 'round';
      f(k);
      k.setTransform(1, 0, 0, 1, 0, 0); k.globalAlpha = 1; k.globalCompositeOperation = 'source-in';
      var gr = k.createLinearGradient(0, oy + 30 * sc, 0, oy + 270 * sc); gr.addColorStop(0, grau(.95)); gr.addColorStop(1, grau(.62));
      k.fillStyle = gr; k.fillRect(0, 0, w, h); k.globalCompositeOperation = 'source-over';
    } else {
      k.fillStyle = '#000'; k.fillRect(0, 0, w, h);
      skizze(k, w, h, key === 'fertig');
      k.setTransform(1, 0, 0, 1, 0, 0); k.globalCompositeOperation = 'source-over';
    }
    var dat = k.getImageData(0, 0, w, h).data;
    return R.abtasten(dat, w, h, function (p, o) { return p[o] * p[o + 3] / 65025; });
  }
  /* Website-Skizze wie PK.Z (rahmen, leiste, ueberschrift, text, knopf, bild), mit Halbton-Verläufen in den Flächen.
     Grauwert = Tonwert; „lighten“ nimmt je Bildpunkt den dunkelsten Ton. fertig = mehr Einzelheiten (Wörter statt Balken, Menü,
     zweiter Knopf, Porträt im Bild, Fußzeile). */
  function skizze(k, w, h, fertig) {
    var sc = Math.min(w * .92 / 260, h * .9 / 210), rund = PK.rund;
    k.setTransform(sc, 0, 0, sc, w / 2 - 150 * sc, h / 2 - 150 * sc);
    k.globalCompositeOperation = 'lighten'; k.lineCap = k.lineJoin = 'round';
    function ton(t) { k.fillStyle = grau(t); }
    k.save(); rund(k, 20, 45, 260, 210, 18); k.clip();
    var g1 = k.createLinearGradient(20, 0, 280, 0); g1.addColorStop(0, grau(.22)); g1.addColorStop(1, grau(.08));
    k.fillStyle = g1; k.fillRect(20, 45, 260, 42);
    k.restore();
    k.lineWidth = 7; k.strokeStyle = grau(.88); rund(k, 20, 45, 260, 210, 18); k.stroke();
    ton(.85); k.fillRect(20, 85, 260, 6);
    ton(.9); [40, 62, 84].forEach(function (x) { k.beginPath(); k.arc(x, 66, 6, 0, TAU); k.fill(); });
    ton(.92); if (fertig) { k.fillRect(45, 112, 78, 18); k.fillRect(129, 112, 46, 18); } else k.fillRect(45, 112, 130, 18);
    ton(.58);
    if (fertig) {
      [[45, 30], [80, 36], [121, 14]].forEach(function (s) { k.fillRect(s[0], 145, s[1], 8); });
      [[45, 22], [72, 44], [121, 34]].forEach(function (s) { k.fillRect(s[0], 163, s[1], 8); });
    } else { k.fillRect(45, 145, 90, 8); k.fillRect(45, 163, 110, 8); }
    ton(.95); rund(k, 45, 192, 76, 28, 14); k.fill();
    k.save(); rund(k, 195, 112, 62, 108, 10); k.clip();
    var g2 = k.createLinearGradient(0, 112, 0, 220);
    if (fertig) { g2.addColorStop(0, grau(.16)); g2.addColorStop(1, grau(.4)); } else { g2.addColorStop(0, grau(.32)); g2.addColorStop(1, grau(.82)); }
    k.fillStyle = g2; k.fillRect(195, 112, 62, 108);
    if (fertig) {
      var g3 = k.createLinearGradient(0, 138, 0, 220); g3.addColorStop(0, grau(.92)); g3.addColorStop(1, grau(.7)); k.fillStyle = g3;
      k.beginPath(); k.arc(226, 152, 14, 0, TAU); k.fill();
      k.beginPath(); k.ellipse(226, 213, 28, 34, 0, 0, TAU); k.fill();
    }
    k.restore();
    if (fertig) {
      k.lineWidth = 3.5; k.strokeStyle = grau(.74); rund(k, 129, 193.75, 56, 24.5, 12.25); k.stroke();
      ton(.6); k.fillRect(170, 63, 22, 6); k.fillRect(198, 63, 22, 6); k.fillRect(226, 63, 30, 6);
      ton(.42); k.fillRect(45, 234, 210, 4);
    }
  }

  /* ---------------------------------------------------------------- Unterschrift: Punkte verlassen das Raster und schreiben das lo
     Oben im Feld steht ein Rasterstreifen (vier Reihen, am Seitengitter). Beim ersten Besuch lösen sich die Punkte von links nach rechts
     daraus und fliegen auf leicht gebogenen Bahnen auf die Linie der Initialen, in Schreibrichtung. Der Streifen löst sich dabei auf,
     das lo bleibt stehen.
     Die Punkte des lo liegen gleichmäßig wie in einem Punktstich (Mindestabstand statt Zufall: keine Klumpen, keine Löcher),
     die Form wird aus dem Logo fein vergrößert abgetastet (auch der dünne Ansatz des Schwungs am o). */
  var SPRUNG = 25;   // wie im Kern (PK.WEG): zwischen dem o und dem Schwung setzt der Stift ab
  var wegTeile = null;
  function schreibStelle(x, y) {
    /* Stelle eines Punkts (in Logo-Pixeln 199 × 160) in Schreibrichtung 0…1: nächster Abschnitt des Stiftwegs, wie PK.ladeLo */
    var W = PK.WEG, i;
    if (!wegTeile) {
      var ges = 0; wegTeile = [];
      for (i = 0; i < W.length - 1; i++) { var L = i === SPRUNG ? 0 : Math.hypot(W[i + 1][0] - W[i][0], W[i + 1][1] - W[i][1]); wegTeile.push([ges, L]); ges += L; }
      wegTeile.ges = ges;
    }
    var best = 1e9, t = 0;
    for (i = 0; i < W.length - 1; i++) {
      if (i === SPRUNG) continue;
      var a = W[i], e = W[i + 1], dx = e[0] - a[0], dy = e[1] - a[1], q = klemme(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy)), ex = a[0] + dx * q - x, ey = a[1] + dy * q - y, dd = ex * ex + ey * ey;
      if (dd < best) { best = dd; t = (wegTeile[i][0] + wegTeile[i][1] * q) / wegTeile.ges; }
    }
    return t;
  }
  /* Punktstich: Form des lo in der Zielgröße abtasten, dann Punkte mit Mindestabstand setzen (Kandidaten in zufälliger Reihenfolge).
     Abstand 2,9 px bei großem lo, bei kleinem (Handy) enger bis 2,3 px, damit der Strich gleich satt wirkt.
     Rückgabe: Liste [x, y, deckung] in Gerätepixeln, bezogen auf die linke obere Ecke des lo. */
  function stichAbstand(sLo, d) { return Math.max(2.3, Math.min(2.9, sLo / d / 150)); }
  function stippel(bild, sLo, d, zf) {
    var bw = Math.max(8, Math.ceil(sLo)), bh = Math.max(8, Math.ceil(sLo * 160 / 199)), g = hilfe(bw, bh), dat;
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    try { g.drawImage(bild, 0, 0, bw, bh); dat = g.getImageData(0, 0, bw, bh).data; } catch (e) { return []; }
    var abst = stichAbstand(sLo, d) * d, ab2 = abst * abst, z = abst / Math.SQRT2, gw = Math.ceil(bw / z) + 5, gh = Math.ceil(bh / z) + 5, gitter = new Int32Array(gw * gh).fill(-1);
    var kand = [], x, y, i, schritt = Math.max(1, Math.round(d));
    for (y = 0; y < bh; y += schritt) for (x = 0; x < bw; x += schritt) if (dat[(y * bw + x) * 4 + 3] > 105) kand.push(x + zf() * schritt, y + zf() * schritt);
    for (i = kand.length / 2 - 1; i > 0; i--) { var j = Math.floor(zf() * (i + 1)), tx = kand[2 * i], ty = kand[2 * i + 1]; kand[2 * i] = kand[2 * j]; kand[2 * i + 1] = kand[2 * j + 1]; kand[2 * j] = tx; kand[2 * j + 1] = ty; }
    var P = [];
    for (i = 0; i < kand.length; i += 2) {
      x = kand[i]; y = kand[i + 1];
      var gx = Math.floor(x / z) + 2, gy = Math.floor(y / z) + 2, frei = true;
      for (var yy = gy - 2; yy <= gy + 2 && frei; yy++) for (var xx = gx - 2; xx <= gx + 2; xx++) {
        var k = gitter[yy * gw + xx]; if (k < 0) continue;
        var ddx = P[k][0] - x, ddy = P[k][1] - y; if (ddx * ddx + ddy * ddy < ab2) { frei = false; break; }
      }
      if (!frei) continue;
      gitter[gy * gw + gx] = P.length;
      P.push([x, y, dat[((y | 0) * bw + (x | 0)) * 4 + 3] / 255]);
    }
    return P;
  }
  function Unterschrift(box) {
    this.box = box; this.c = box.querySelector('canvas'); this.c._pa = this; this.sichtbar = true; this.zwang = true;
    this.zustand = (PK.still() || !PK.einmal('unterschrift', true)) ? 'fertig' : 'warten';
    this.bild = null; this.n = 0; this.start = 0; this.danach = null;
  }
  Unterschrift.prototype.bau = function () {
    var c = this.c, w = c.clientWidth, h = c.clientHeight;
    if (!w || !h || !this.bild) { this.n = 0; return; }
    var d = DPR, m = masse(d), s = m.s, rz = m.rz, Wd = Math.round(w * d), Hd = Math.round(h * d), b = c.getBoundingClientRect(), zf = zufall(20261129), i, j, x;
    c.width = Wd; c.height = Hd; this.g = c.getContext('2d'); this.farbe = getComputedStyle(c).color; this.Wd = Wd; this.Hd = Hd; this.d = d;
    var L = Math.round((b.left + window.pageXOffset) * d), T = Math.round((b.top + window.pageYOffset) * d), j0 = Math.ceil(T / rz), oy = j0 * rz - T;
    /* Rasterstreifen: vier Reihen, an den Enden weich auslaufend, Punkte sortiert von links nach rechts */
    var Z = [];
    for (j = 1; j <= 4; j++) {
      var y = oy + j * rz, vs = ((j0 + j) & 1) ? m.halb : 0;
      for (x = (((vs - L) % s) + s) % s; x < Wd; x += s) {
        var u = x / Wd, r = m.rmax * Math.sqrt(.66 * glatt(0, .16, u) * glatt(0, .16, 1 - u));
        if (r >= .5 * d) Z.push([x, y, r]);
      }
    }
    Z.sort(function (p, q) { return p[0] - q[0] || p[1] - q[1]; });
    var nz = Z.length;
    this.nz = nz; this.zx = new Float32Array(nz); this.zy = new Float32Array(nz); this.zr = new Float32Array(nz); this.anz = new Uint16Array(nz); this.weg = new Uint16Array(nz);
    for (i = 0; i < nz; i++) { this.zx[i] = Z[i][0]; this.zy[i] = Z[i][1]; this.zr[i] = Z[i][2]; }
    /* Platz des lo: unter dem Streifen, linksbündig mit kleinem Einzug, unten auf der Namenslinie */
    var oben = oy + 4 * rz + m.rmax + Math.round(22 * d), unten = Math.round(4 * d), hoehe = Math.max(10, Hd - oben - unten);
    var sLo = Math.min(Wd * .94, hoehe * 199 / 160), x0 = Math.round(Wd * .03), y0 = Hd - unten - sLo * 160 / 199;
    /* Punktstich in der Zielgröße, geordnet in Schreibrichtung */
    var S = stippel(this.bild, sLo, d, zf), f199 = 199 / sLo, fein = stichAbstand(sLo, d) / 2.9;
    for (i = 0; i < S.length; i++) S[i].push(schreibStelle(S[i][0] * f199, S[i][1] * f199) + (zf() - .5) * .004);
    S.sort(function (p, q) { return p[3] - q[3]; });
    var N = S.length;
    if (!N) { this.n = 0; return; }
    this.n = N;
    var sx = this.sx = new Float32Array(N), sy = this.sy = new Float32Array(N), tx = this.tx = new Float32Array(N), ty = this.ty = new Float32Array(N);
    var kx = this.kx = new Float32Array(N), ky = this.ky = new Float32Array(N), L0 = this.L = new Float32Array(N), F = this.F = new Float32Array(N);
    var rr = this.r = new Float32Array(N), zelle = this.zelle = new Uint16Array(N), maxD = 1, ende = 0;
    for (i = 0; i < N; i++) {
      tx[i] = x0 + S[i][0]; ty[i] = y0 + S[i][1];
      var zi = nz ? Math.min(nz - 1, Math.floor(i * nz / N)) : 0, zc = nz ? Z[zi] : [Wd / 2, 0, 0];
      zelle[i] = zi; if (nz) this.anz[zi]++;
      sx[i] = zc[0] + (zf() - .5) * s; sy[i] = zc[1] + (zf() - .5) * s;
      /* leicht gebogene Bahn (Bogen nach innen ins Feld), alle in dieselbe Richtung: ein zusammenhängendes Band vom Streifen zur Feder;
         die Biegung streut etwas, damit das Band locker bleibt und sich an Anfang und Feder nicht zu Knoten verdichtet */
      var dx = tx[i] - sx[i], dy = ty[i] - sy[i], dist = Math.sqrt(dx * dx + dy * dy) || 1, biege = dist * (.08 + .14 * zf());
      kx[i] = (sx[i] + tx[i]) / 2 + dy / dist * biege; ky[i] = (sy[i] + ty[i]) / 2 - dx / dist * biege;
      F[i] = dist; if (dist > maxD) maxD = dist;
      L0[i] = Math.max(0, 1500 * i / N + (zf() - .5) * 40);
      /* innen etwas kräftiger, am Rand der Linie feiner: der Strich bekommt eine weiche, gedruckte Kante */
      rr[i] = d * fein * (.88 + .36 * glatt(.4, .95, S[i][2]) + .06 * zf());
    }
    for (i = 0; i < N; i++) { F[i] = 420 + 200 * F[i] / maxD; if (L0[i] + F[i] > ende) ende = L0[i] + F[i]; }
    this.ende = ende; this.zwang = true;
  };
  Unterschrift.prototype.los = function () {
    if (this.zustand !== 'warten') return;
    if (PK.still()) { this.beenden(); return; }
    PK.einmal('unterschrift');
    this.zustand = 'laeuft'; this.start = zeit(); wecken();
  };
  Unterschrift.prototype.beenden = function () {
    this.zustand = 'fertig'; this.zwang = true; this.zeichne();
    var f = this.danach; this.danach = null; if (f) f();
  };
  Unterschrift.prototype.tick = function (t) {
    if (this.zustand !== 'laeuft') { if (this.zwang) this.zeichne(); return false; }
    if (!this.n) return false;
    var el = t - this.start;
    if (el >= this.ende) { this.beenden(); return false; }
    if (!this.sichtbar) return true;
    var N = this.n, g = this.g, d = this.d, weg = this.weg, i, r;
    weg.fill(0); for (i = 0; i < N; i++) if (this.L[i] <= el) weg[this.zelle[i]]++;
    g.clearRect(0, 0, this.Wd, this.Hd); g.fillStyle = this.farbe; g.beginPath();
    for (i = 0; i < this.nz; i++) {
      var rest = this.anz[i] ? 1 - weg[i] / this.anz[i] : 1; if (rest <= 0) continue;
      r = this.zr[i] * Math.sqrt(rest); if (r < .5 * d) continue;
      g.moveTo(this.zx[i] + r, this.zy[i]); g.arc(this.zx[i], this.zy[i], r, 0, TAU);
    }
    for (i = 0; i < N; i++) {
      var a = el - this.L[i]; if (a < 0) continue;
      var u = a / this.F[i], x, y; r = this.r[i];
      if (u >= 1) { x = this.tx[i]; y = this.ty[i]; }
      else { var p = flug(u), m = 1 - p; x = m * m * this.sx[i] + 2 * m * p * this.kx[i] + p * p * this.tx[i]; y = m * m * this.sy[i] + 2 * m * p * this.ky[i] + p * p * this.ty[i]; }
      g.moveTo(x + r, y); g.arc(x, y, r, 0, TAU);
    }
    g.fill();
    return true;
  };
  Unterschrift.prototype.zeichne = function () {
    if (!this.n || !this.g) return;
    if (this.zustand === 'laeuft') { this.zwang = true; wecken(); return; }
    if (!this.sichtbar) { this.zwang = true; return; }
    this.zwang = false;
    var g = this.g, i, r; g.clearRect(0, 0, this.Wd, this.Hd); g.fillStyle = this.farbe; g.beginPath();
    if (this.zustand === 'fertig') for (i = 0; i < this.n; i++) { r = this.r[i]; g.moveTo(this.tx[i] + r, this.ty[i]); g.arc(this.tx[i], this.ty[i], r, 0, TAU); }
    else for (i = 0; i < this.nz; i++) { r = this.zr[i]; g.moveTo(this.zx[i] + r, this.zy[i]); g.arc(this.zx[i], this.zy[i], r, 0, TAU); }
    g.fill();
  };

  /* ---------------------------------------------------------------- Pfeil auf den Knopf
     Gleiche Linienführung und Zeitablauf wie PK.pfeil im Kern, aber mit runden Punkten (wie das Raster) auf einer eigenen
     kleinen Fläche im Abschnitt (scrollt mit, schläft, sobald der Pfeil steht). Eigener Nachbau, weil PK.pfeil nur den Fensterrand
     kennt: Bei 1024 px läge sein Pfeil rechts auf Leons Foto. Hier weicht er dem Foto aus und kommt dann von oben. */
  function Pfeil(knopf, huelle, foto) {
    this.k = knopf; this.h = huelle; this.foto = foto; this.c = document.createElement('canvas'); this.c.className = 'pa-pfeil'; this.c.setAttribute('aria-hidden', 'true');
    huelle.appendChild(this.c); this.c._pa = this; this.sichtbar = true; this.zwang = true; this.zustand = 'warten'; this.start = 0; this.n = 0; this.rechts = true;
  }
  /* Wohin kommt der Pfeil? Rechts neben den Knopf, wenn bis zum Foto (oder zum Fensterrand) genug Platz ist; sonst von oben.
     Für „von oben“ bekommt die Knopfzeile mehr Abstand nach oben (CSS .pa-oben), damit der Pfeil nicht an die Namenslinie stößt.
     Wird beim Aufbau und bei echten Größenänderungen entschieden, nicht erst beim Zeichnen (sonst springt der Knopf). */
  Pfeil.prototype.platz = function () {
    var kb = this.k.getBoundingClientRect();
    if (!kb.width) return;
    var grenze = html.clientWidth - 12;
    if (this.foto) {
      var fb = this.foto.getBoundingClientRect();
      if (fb.width && fb.left > kb.left + kb.width * .5 && fb.top < kb.bottom + 60 && fb.bottom > kb.top - 120) grenze = Math.min(grenze, fb.left - 20);
    }
    var rechts = grenze - kb.right >= 170;
    if (rechts !== this.rechts || !this.geprueft) { this.rechts = rechts; this.geprueft = true; this.k.parentNode.classList.toggle('pa-oben', !rechts); }
  };
  Pfeil.prototype.bau = function () {
    this.platz();
    var hb = this.h.getBoundingClientRect(), kb = this.k.getBoundingClientRect();
    if (!kb.width || !hb.width) { this.n = 0; return; }
    var rl = kb.left - hb.left, rr = kb.right - hb.left, rt = kb.top - hb.top, rw = kb.width, my = rt + kb.height / 2, tip, p0, cp, h1, h2, n, s, e;
    if (this.rechts) { tip = [rr + 16, my]; p0 = [rr + 132, rt - 44]; cp = [rr + 138, my + 24]; h1 = [tip[0] + 23, tip[1] - 15]; h2 = [tip[0] + 22, tip[1] + 16]; }
    else { tip = [rl + rw * .5, rt - 12]; p0 = [rl + rw * .84, rt - 76]; cp = [rl + rw * .44, rt - 80]; h1 = [tip[0] - 16, tip[1] - 16]; h2 = [tip[0] + 15, tip[1] - 18]; }
    var P = [];
    for (n = 0; n <= 20; n++) { s = n / 20; e = 1 - s; P.push([e * e * p0[0] + 2 * e * s * cp[0] + s * s * tip[0], e * e * p0[1] + 2 * e * s * cp[1] + s * s * tip[1], n ? 1 : 0]); }
    P.push([h1[0], h1[1], 0], [tip[0], tip[1], 1], [h2[0], h2[1], 1]);
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    P.forEach(function (p) { if (p[0] < x0) x0 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[0] > x1) x1 = p[0]; if (p[1] > y1) y1 = p[1]; });
    x0 = Math.floor(x0 - 18); y0 = Math.floor(y0 - 18); x1 = Math.ceil(x1 + 18); y1 = Math.ceil(y1 + 18);
    var d = DPR, c = this.c, wc = x1 - x0, hc = y1 - y0;
    c.style.left = x0 + 'px'; c.style.top = y0 + 'px'; c.style.width = wc + 'px'; c.style.height = hc + 'px';
    c.width = Math.round(wc * d); c.height = Math.round(hc * d); this.g = c.getContext('2d'); this.farbe = getComputedStyle(c).color;
    this.Wd = c.width; this.Hd = c.height; this.d = d;
    var cum = [0]; for (n = 1; n < P.length; n++) cum.push(cum[n - 1] + (P[n][2] ? Math.hypot(P[n][0] - P[n - 1][0], P[n][1] - P[n - 1][1]) : 0));
    var ges = cum[P.length - 1], zf = zufall(1129), N = 300;
    this.n = N; this.px = new Float32Array(N); this.py = new Float32Array(N); this.ox = new Float32Array(N); this.oy = new Float32Array(N); this.u = new Float32Array(N);
    for (n = 0; n < N; n++) {
      var u = n / N, z = u * ges, k = 1;
      while (k < P.length - 1 && (!P[k][2] || cum[k] < z)) k++;
      var a = P[k - 1], bb = P[k], f = (z - cum[k - 1]) / ((cum[k] - cum[k - 1]) || 1);
      this.px[n] = (a[0] + (bb[0] - a[0]) * f + glocke(zf) * 1.7 - x0) * d; this.py[n] = (a[1] + (bb[1] - a[1]) * f + glocke(zf) * 1.7 - y0) * d;
      this.u[n] = u; this.ox[n] = (zf() - .5) * 12 * d; this.oy[n] = (zf() - .7) * 12 * d;
    }
    this.dauer = 380 + ges * 1.3; this.r = 1.05 * d; this.zwang = true;
  };
  Pfeil.prototype.los = function () {
    if (this.zustand !== 'warten') return;
    if (PK.still() || !PK.einmal('pfeil')) { this.zustand = 'fertig'; this.zwang = true; this.zeichne(); return; }
    this.zustand = 'laeuft'; this.start = zeit(); wecken();
  };
  Pfeil.prototype.tick = function (t) {
    if (this.zustand !== 'laeuft') { if (this.zwang) this.zeichne(); return false; }
    if (!this.n) return false;
    var p = (t - this.start) / this.dauer;
    if (p > 1 + 200 / this.dauer) { this.zustand = 'fertig'; this.zwang = true; this.zeichne(); return false; }
    if (!this.sichtbar) return true;
    var g = this.g; g.clearRect(0, 0, this.Wd, this.Hd); g.fillStyle = this.farbe; g.beginPath();
    for (var n = 0; n < this.n; n++) {
      var k = klemme((p - this.u[n]) * this.dauer / 200); if (k <= 0) continue;
      var e = 1 - (1 - k) * (1 - k), x = this.px[n] + this.ox[n] * (1 - e), y = this.py[n] + this.oy[n] * (1 - e), r = this.r * (.45 + .55 * e);
      g.moveTo(x + r, y); g.arc(x, y, r, 0, TAU);
    }
    g.fill();
    return true;
  };
  Pfeil.prototype.zeichne = function () {
    if (!this.n || !this.g) return;
    if (this.zustand === 'laeuft') { wecken(); return; }
    if (!this.sichtbar) { this.zwang = true; return; }
    this.zwang = false;
    var g = this.g; g.clearRect(0, 0, this.Wd, this.Hd);
    if (this.zustand !== 'fertig') return;
    g.fillStyle = this.farbe; g.beginPath();
    for (var n = 0; n < this.n; n++) { g.moveTo(this.px[n] + this.r, this.py[n]); g.arc(this.px[n], this.py[n], this.r, 0, TAU); }
    g.fill();
  };

  /* ---------------------------------------------------------------- eine gemeinsame Schleife, die nur läuft, solange sich etwas bewegt */
  var laeuft = false, sign = null, pfeil = null;
  function wecken() { if (!laeuft) { laeuft = true; requestAnimationFrame(schleife); } }
  function schleife(t) {
    var weiter = false, i;
    for (i = 0; i < alle.length; i++) if (alle[i].tick(t)) weiter = true;
    if (sign && sign.tick(t)) weiter = true;
    if (pfeil && pfeil.tick(t)) weiter = true;
    if (weiter) requestAnimationFrame(schleife); else laeuft = false;
  }

  /* ---------------------------------------------------------------- Felder anlegen */
  function fotoFeld(fig) {
    if (!fig) return null;
    var r = new Raster(fig.querySelector('canvas'), 'foto');
    r.bild = fig.querySelector('img'); r.motiv = 'foto';
    function geladen() {
      if (!r.n) return;
      r.cache = {}; var z = r.zielFuer('foto'); if (!z) return;
      r.ziel = z; if (!r.gang && !r.warten) r.wert.set(z); r.zwang = true; r.bereitPruefen(); wecken();
    }
    if (r.bild.complete && r.bild.naturalWidth) setTimeout(geladen, 0); else r.bild.addEventListener('load', geladen);
    return r;
  }
  function imBild(el) { var b = el.getBoundingClientRect(); return b.bottom > 0 && b.top < window.innerHeight && b.width > 0; }
  var held = fotoFeld(document.querySelector('[data-druck="held"]')), schluss = fotoFeld(document.querySelector('[data-druck="schluss"]'));
  /* Hero: Das Foto ist sofort da. Beim ersten Besuch druckt sich nur der Rasterrand einmal mit einer Welle ein. */
  if (held) held.beiBereit = function () {
    if (PK.still() || !PK.einmal('druck-held', true) || !imBild(this.c)) return;
    PK.einmal('druck-held');
    this.wert.fill(0); this.gang = [{ art: 'welle', von: null, nach: this.ziel, t0: zeit() + 120, sweep: 700, dauer: 380 }]; wecken();
  };
  var platteEl = document.querySelector('.pa-platte'), platte = null;
  if (platteEl) {
    platte = new Raster(platteEl.querySelector('canvas'), 'platte');
    platte.motiv = 'sym:praxis';
    platte.warten = !PK.still() && PK.einmal('druck-platte', true);   /* erster Druck, sobald die Platte zu sehen ist */
    platte.beiBereit = function () { if (this.imBlick) druckPlatte(); };
  }
  function druckPlatte() {
    if (!platte || !platte.warten || !platte.n || !platte.ziel) return;
    platte.warten = false;
    if (PK.still()) { platte.fertig(); wecken(); return; }
    PK.einmal('druck-platte');
    platte.wert.fill(0); platte.gang = [{ art: 'welle', von: null, nach: platte.ziel, t0: zeit() + 40, sweep: 700, dauer: 380 }]; wecken();
  }
  var signBox = document.querySelector('.pa-sign'), knopf = document.querySelector('.pa-cta .knopf'), textSpalte = document.querySelector('.pa-schluss-text');
  if (signBox) {
    sign = new Unterschrift(signBox);
    /* die Form des lo kommt aus dem Logo-Bild selbst (fein vergrößert abgetastet) */
    var loBild = new Image(), loQuelle = signBox.querySelector('.pa-sign-bild');
    loBild.onload = function () { sign.bild = loBild; sign.bau(); sign.zeichne(); if (sign.zustand === 'laeuft') wecken(); planePruefen(); };
    loBild.src = loQuelle ? loQuelle.getAttribute('src') : '/assets/img/lo-navy.webp';
  }
  if (knopf && textSpalte) {
    pfeil = new Pfeil(knopf, textSpalte, document.querySelector('.pa-bild-schluss'));
    pfeil.platz();
    if (!sign || sign.zustand === 'fertig') { PK.einmal('pfeil'); pfeil.zustand = 'fertig'; }
  }
  if (sign) sign.danach = function () { setTimeout(function () { if (pfeil) { pfeil.bau(); pfeil.los(); } }, 220); };

  /* ---------------------------------------------------------------- Wahl der Betriebsart und Schritte des Ablaufs */
  var zeilen = [].slice.call(document.querySelectorAll('.pa-arten a')), stufen = [].slice.call(document.querySelectorAll('.pa-schritte li'));
  var wahl = 'praxis', schritt = 0, passiert = stufen.map(function () { return false; }), kandidat = null, wahlTimer = 0, anfang = true;
  function motivJetzt() { return schritt >= 3 ? 'fertig' : schritt === 2 ? 'entwurf' : 'sym:' + wahl; }
  function markiere() { zeilen.forEach(function (a) { a.classList.toggle('an', a.getAttribute('data-form') === wahl); }); }
  function waehle(form) {
    if (!form || form === wahl) return;
    wahl = form; markiere();
    if (platte) platte.setze(motivJetzt());
  }
  /* Computer: Zeigen (kurz verweilen) oder Tastaturfokus. Kein automatischer Wechsel. */
  zeilen.forEach(function (a) {
    a.addEventListener('pointerenter', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      clearTimeout(wahlTimer); kandidat = null;
      wahlTimer = setTimeout(function () { waehle(a.getAttribute('data-form')); }, 70);
    });
    a.addEventListener('pointerleave', function () { clearTimeout(wahlTimer); });
    a.addEventListener('focus', function () { clearTimeout(wahlTimer); kandidat = null; waehle(a.getAttribute('data-form')); });
  });
  markiere();

  var geplant = false, letztesY = window.pageYOffset;
  /* Neuladen mitten auf der Seite: Der Browser stellt die alte Stelle wieder her, teils mit weichem Scrollen von oben her.
     Bis zur ersten eigenen Eingabe (höchstens 1,5 s nach dem Laden) gilt jeder Zustand sofort, ohne Wellen. */
  var ladeZeit = zeit(), beruehrt = false;
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(function (n) { window.addEventListener(n, function () { beruehrt = true; }, { passive: true, capture: true }); });
  function planePruefen() { if (!geplant) { geplant = true; requestAnimationFrame(pruefen); } }
  function pruefen() {
    geplant = false;
    var vh = window.innerHeight, st = stapel(), i, yJetzt = window.pageYOffset;
    /* Sprünge (Neuladen mitten auf der Seite, Pos1/Ende, wiederhergestellte Position): Zustand sofort, ohne Übergang */
    var sofort = anfang || Math.abs(yJetzt - letztesY) > vh * 1.5 || (!beruehrt && zeit() - ladeZeit < 1500);
    letztesY = yJetzt;
    /* Lesezeile: am Computer etwas über der Mitte; untereinander (Handy) die Mitte des freien Bereichs unter der Platte */
    var oben = 0;
    if (st && platteEl) { var pb = platteEl.getBoundingClientRect(); oben = Math.max(0, Math.min(vh * .6, pb.bottom)); }
    var linie = st ? oben + (vh - oben) * .42 : vh * .56, zurueck = vh * .08;
    /* Schritte: ausgelöst an Schwellen mit Hysterese (vor bei der Lesezeile, zurück erst 8 % tiefer) */
    var s = 0;
    for (i = 0; i < stufen.length; i++) {
      var top = stufen[i].getBoundingClientRect().top;
      if (!passiert[i] && top < linie) passiert[i] = true; else if (passiert[i] && top > linie + zurueck) passiert[i] = false;
      if (passiert[i]) s = i + 1;
    }
    if (s !== schritt) { schritt = s; if (platte) platte.setze(motivJetzt(), sofort); }
    else if (anfang && platte) platte.setze(motivJetzt(), true);
    /* Handy (ohne Maus): die Zeile, die der Lesezeile am nächsten ist, wählt; mit kurzer Verzögerung und etwas Spielraum */
    if (!mqMaus.matches && zeilen.length) {
      var lz = st ? linie : vh * .5, best = null, bd = 1e9, aktD = 1e9;
      zeilen.forEach(function (a) {
        var r = a.getBoundingClientRect(), dd = Math.abs((r.top + r.bottom) / 2 - lz);
        if (dd < bd) { bd = dd; best = a; }
        if (a.getAttribute('data-form') === wahl) aktD = dd;
      });
      var r0 = zeilen[0].getBoundingClientRect(), r1 = zeilen[zeilen.length - 1].getBoundingClientRect(), neu = null;
      if (best && lz > r0.top - 20 && lz < r1.bottom + 20 && aktD - bd > 12) neu = best.getAttribute('data-form');
      if (sofort && neu) { wahl = neu; markiere(); if (platte) platte.setze(motivJetzt(), true); neu = null; }
      if (neu !== kandidat) {
        kandidat = neu; clearTimeout(wahlTimer);
        if (neu) wahlTimer = setTimeout(function () { kandidat = null; waehle(neu); }, 110);
      }
    }
    /* Unterschrift: sobald das Feld gut zu sehen ist */
    if (sign && sign.zustand === 'warten') {
      var sb = sign.c.getBoundingClientRect();
      if (sb.height && sb.top + sb.height * .5 < vh * .8 && sb.bottom > 0) sign.los();
    }
    anfang = false;
  }

  /* ---------------------------------------------------------------- Größe, Sichtbarkeit, Schalter, verdeckter Tab */
  var bauGeplant = false;
  function planeBau() {
    if (bauGeplant) return; bauGeplant = true;
    requestAnimationFrame(function () {
      bauGeplant = false;
      alle.forEach(function (r) { if (r.neuBauen) { r.neuBauen = false; r.bau(); } });
      if (sign && sign.neuBauen) { sign.neuBauen = false; sign.bau(); sign.zeichne(); }
      if (pfeil && pfeil.neuBauen) { pfeil.neuBauen = false; if (pfeil.zustand !== 'warten') { pfeil.bau(); pfeil.zeichne(); } else pfeil.platz(); }
      pruefen(); wecken();
    });
  }
  function allesNeu() { alle.forEach(function (r) { r.neuBauen = true; }); if (sign) sign.neuBauen = true; if (pfeil) pfeil.neuBauen = true; planeBau(); }
  if ('ResizeObserver' in window) {
    /* nur echte Größenänderungen der Flächen (Breite oder Höhe in CSS-Pixeln); die iOS-Werkzeugleiste ändert svh nicht */
    var ro = new ResizeObserver(function (es) {
      es.forEach(function (e) {
        var o = e.target._pa || e.target._paPfeil; if (!o) return;
        var w = Math.round(e.contentRect.width), h = Math.round(e.contentRect.height);
        if (w === o.roW && h === o.roH) return;
        o.roW = w; o.roH = h; o.neuBauen = true;
      });
      planeBau();
    });
    alle.forEach(function (r) { ro.observe(r.c); });
    if (sign) ro.observe(sign.c);
    if (pfeil) { textSpalte._paPfeil = pfeil; ro.observe(textSpalte); }
  } else { allesNeu(); }
  window.addEventListener('resize', function () {
    var d = Math.min(window.devicePixelRatio || 1, 2);
    if (d !== DPR) { DPR = d; allesNeu(); }
    planePruefen();
  });
  window.addEventListener('scroll', planePruefen, { passive: true });
  window.addEventListener('pageshow', function (e) { if (e.persisted) { planePruefen(); wecken(); } });
  if ('IntersectionObserver' in window) {
    var sichtIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) { var o = e.target._pa; if (!o) return; o.sichtbar = e.isIntersecting; if (o.sichtbar && o.zwang) { o.zeichne(); wecken(); } });
    }, { rootMargin: '200px 0px' });
    alle.forEach(function (r) { sichtIO.observe(r.c); });
    if (sign) sichtIO.observe(sign.c);
    if (pfeil) sichtIO.observe(pfeil.c);
    if (platteEl) new IntersectionObserver(function (es) {
      es.forEach(function (e) { platte.imBlick = e.isIntersecting && e.intersectionRatio >= .35; if (platte.imBlick) druckPlatte(); });
    }, { threshold: [0, .35] }).observe(platteEl);   /* erst drucken, wenn gut ein Drittel der Platte zu sehen ist, sonst läuft der Druck unbemerkt */
  } else if (platte) { platte.imBlick = true; }
  /* „Bewegung aus“ und „Große Schrift“ während des Besuchs: alles sofort fertig. „Starker Kontrast“: Farben neu lesen. */
  var warStill = PK.still(), warKontrast = html.classList.contains('kontrast');
  new MutationObserver(function () {
    var still = PK.still(), kon = html.classList.contains('kontrast');
    if (still && !warStill) {
      alle.forEach(function (r) { r.fertig(); });
      if (sign && sign.zustand === 'laeuft') sign.beenden();
      if (pfeil && pfeil.zustand === 'laeuft') { pfeil.zustand = 'fertig'; pfeil.zwang = true; }
    }
    if (kon !== warKontrast) {
      alle.forEach(function (r) { if (r.g) { r.farbe = getComputedStyle(r.c).color; r.zwang = true; } });
      [sign, pfeil].forEach(function (o) { if (o && o.g) { o.farbe = getComputedStyle(o.c).color; o.zwang = true; } });
    }
    warStill = still; warKontrast = kon;
    planePruefen(); wecken();
  }).observe(html, { attributes: true, attributeFilter: ['class'] });
  /* Verdeckter Tab: Uhr anhalten, damit nichts im Hintergrund „fertig springt“ */
  var verdecktSeit = 0;
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { verdecktSeit = zeit(); return; }
    if (!verdecktSeit) return;
    var dt = zeit() - verdecktSeit; verdecktSeit = 0;
    alle.forEach(function (r) { if (r.gang) r.gang.forEach(function (a) { a.t0 += dt; }); });
    if (sign && sign.zustand === 'laeuft') sign.start += dt;
    if (pfeil && pfeil.zustand === 'laeuft') pfeil.start += dt;
    wecken();
  });
  /* Schrift geladen: § neu abtasten, Pfeil neu ausrichten; danach die übrigen Motive in Ruhe vorrechnen */
  function vorrechnen() {
    if (!platte) return;
    var liste = ['sym:psychotherapie', 'sym:physio', 'sym:kanzlei', 'sym:handwerk', 'sym:restaurant', 'sym:sonstiges', 'entwurf', 'fertig', 'sym:praxis'], i = 0, versuche = 0;
    var spaeter = window.requestIdleCallback || function (f) { return setTimeout(function () { f({ timeRemaining: function () { return 10; } }); }, 120); };
    function weiter(frist) {
      if (!platte.n) { if (++versuche < 20) spaeter(weiter); return; }
      while (i < liste.length && frist.timeRemaining() > 6) { platte.zielFuer(liste[i]); i++; }
      if (i < liste.length) spaeter(weiter);
    }
    spaeter(weiter);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () {
    if (platte && platte.n) {
      platte.cache = {};
      if (platte.motiv === 'sym:kanzlei' && !platte.gang) { var z = platte.zielFuer('sym:kanzlei'); if (z) { platte.ziel = z; if (!platte.warten) platte.wert.set(z); platte.zwang = true; } }
    }
    if (pfeil) { if (pfeil.zustand !== 'warten') { pfeil.bau(); pfeil.zwang = true; } else pfeil.platz(); }
    vorrechnen(); planePruefen(); wecken();
  }); else vorrechnen();

  pruefen();
})();
