/* Konzept A „Druckraster“ (Pünktchen-Konzepte, Runde 3). Lumen 29.11.2026. Läuft nach punkte-kern.js (window.PK).
   Die Punkte wirken als feines Druckraster (Halbton) wie in einem hochwertigen Magazin: geordnet, ruhig, dunkelblau auf Papier.
   Raster nur in Bildfeldern: Rand von Leons Foto (Hero und Schluss) und die Platte bei Betriebsarten und Ablauf.
   Zweimal verlassen die Punkte die Ordnung: am Anfang schreiben sie aus dem Hero-Raster das Logo (Markenmoment), am Ende Leons „lo“.

   Technik
   - Sechseck-Raster in ganzen Gerätepixeln (Abstand 6 px, Handy 5 px), am Seitengitter ausgerichtet, damit alle Felder wie ein Instrument wirken.
   - Flächentreu: Radius = rMax · √Ton, rMax = 0,46 × Abstand (Punkte berühren sich nie), Punkte unter 0,5 px fallen weg.
   - Tonwert je Zelle; gezeichnet wird nur, wenn sich eine der 56 Stufen ändert, dann alles in einem Pfad (beginPath, je Zelle arc, ein fill).
   - Wechsel als ausgelöste diagonale Welle (45°, von oben links) vom aktuellen Stand aus (Schnappschuss), jeder Punkt wächst in 380 ms
     mit cubic-bezier(.22,1,.36,1) und etwa 6 % Überschwingen. Alles läuft nach Zeit, nicht nach Bildrate.
   - In Ruhe schläft die Schleife (requestAnimationFrame nur, solange sich etwas bewegt). Verdeckter Tab: Zeit wird angehalten.
   - Einmaliges je Besuch (sessionStorage über PK.einmal): Logo-Flug, Druck des Hero-Rands, erster Druck der Platte, Unterschrift, Pfeil.
   - „Bewegung aus“ / „Große Schrift“: alles steht sofort fertig da. Neuladen mitten auf der Seite: alles sofort im richtigen Zustand.
   Prüfrunde 30.11. (Lumen): Foto ohne grauen Schleier (Umriss-Maske pk-a-leon.webp, Foto selbst unverändert), Raster unten weich
   gerundet, Unterschrift als gleichmäßiger Punktstich, Dunkelkammer ohne leere Platte, Pfeil weicht dem Foto aus (sonst von oben),
   Logo ohne Wegblinken (siehe punkte_a.py und punkte-a.css).
   Nachbesserung 30.11. (Gegenprüfungen): Markenmoment am Anfang (Punkte fliegen vom Rasterrand ins Logo), Schritt 01 zeigt ohne echte
   Wahl ein Gespräch, am Handy wechselt die Platte erst, wenn das Scrollen ruht, Schritt 03 mit echtem Foto als Halbton.
   Browser-Prüfung 30.11.: Markenmoment kommt jetzt auf allen Breiten (geprüft wird gegen die echten Textzeilen, nicht gegen ganze Blöcke;
   vorher fiel er bei 1024, 1280 und 1366 px still aus). Unterschrift neu: Die Punkte fließen als feiner Strom aus dem Rasterrand des
   Schluss-Fotos (am Handy aus einem kleinen runden Rasterfleck oben rechts im Feld) zur Feder, ohne Balken, ohne Knoten, ohne Haken.
   Am Computer wählt nur eine wirklich bewegte Maus (Zeilen, die beim Scrollen unter der ruhenden Maus durchlaufen, wechseln die Platte
   nicht mehr). Aufbau beim Laden verteilt (sichtbare Felder zuerst, Unterschrift erst in der Nähe des Schlusses, in einer Pause). */
(function () {
  'use strict';
  var PK = window.PK;
  if (!PK || !document.querySelector('.pk-a')) return;
  var html = document.documentElement, klemme = PK.klemme, TAU = Math.PI * 2;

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
  /* Flug der Unterschrift-Punkte: lösen sich etwas langsamer und werden zum Ziel hin schneller; sie bremsen vor dem Ziel nicht ab,
     sonst stauen sie sich an der Feder zu dunklen Knoten (Geschwindigkeit am Start 0,63, am Ziel 1,38 des Mittels) */
  function anflug(u) { return (u + .6 * u * u) / 1.6; }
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

  /* ---------------------------------------------------------------- Logo: bis zum Markenmoment verborgen
     Das kleine Skript am Anfang des Inhalts (punkte_a.py) verbirgt das Logo beim ersten Aufruf mit Bewegung (Klasse pa-wartet) und hat eine
     Sicherung nach 3 s (window.paLogoT). Hier übernimmt A: Läuft kein Markenmoment, ist das Logo sofort da; sonst schreiben es die Punkte aus
     dem Hero-Raster, und danach blendet das Logo-Bild weich über. PK.kopfLogo (schreibt aus dem Nichts) nutzt A nicht mehr. */
  var marke = document.querySelector('.kopf .marke'), logoImg = PK.logoBild ? PK.logoBild() : null, flug = null, logoSicher = 0;
  var logoPlan = !!(marke && logoImg && marke.classList.contains('pa-wartet') && !PK.still() && PK.einmal('logo', true));
  function logoFrei(weich) {
    if (!marke || !marke.classList.contains('pa-wartet')) return;
    if (weich && logoImg) { logoImg.style.transition = 'opacity .45s'; setTimeout(function () { logoImg.style.transition = ''; }, 650); }
    marke.classList.remove('pa-wartet');
  }
  function logoFertig() { clearTimeout(logoSicher); if (logoPlan) { logoPlan = false; PK.einmal('logo'); } logoFrei(true); }
  if (logoPlan) {
    clearTimeout(window.paLogoT);
    /* Sicherung: Ist das Hero-Foto bis dahin nicht geladen, kommt das Logo ohne Flug */
    logoSicher = setTimeout(function () { if (!flug) logoFertig(); }, 2600);
  } else logoFrei(false);

  /* ---------------------------------------------------------------- Rasterfeld */
  var STUFEN = 56, alle = [];
  function Raster(canvas, art) {
    this.c = canvas; this.art = art; this.n = 0; this.motiv = null; this.ziel = null; this.wert = null; this.stufe = null; this.minus = null;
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
    this.wert = new Float32Array(n); this.stufe = new Uint8Array(n).fill(255); this.cache = {}; this.zwang = true; this.gang = null; this.minus = null;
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
    if (z && !z.vorlaeufig) this.cache[key] = z;   /* vorläufig = Entwurf ohne sein Foto (noch nicht geladen): nicht merken */
    return z;
  };
  function familie(k) { return k && k.indexOf('sym:') === 0 ? 's' : 'e'; }
  /* neues Motiv: Welle vom aktuellen Stand aus. Zeichen ↔ Entwurf: das alte Bild sinkt diagonal weg, und kurz dahinter entsteht das neue
     (zum Entwurf wie ein Foto in der Dunkelkammer: dunkle Teile zuerst, alles in einer breiten Welle). Beide Wellen laufen versetzt
     hintereinander, die Platte ist also nie ganz leer; je Punkt gilt der größere Wert (kein Überblenden zweier Bilder in einer Zelle).
     kurz: kürzere Welle (Handy, Wahl per Scrollen: 400 ms Durchlauf, 240 ms je Punkt), damit beim Lesen der Liste kein Mischbild stehen bleibt. */
  Raster.prototype.setze = function (key, sofort, kurz) {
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
    if (familie(alt) === familie(key)) this.gang = [{ art: 'welle', von: von, nach: z, t0: t, sweep: kurz ? 400 : 700, dauer: kurz ? 240 : 380 }];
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
    this.minus = null;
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
    var w = this.wert, st = this.stufe, rt = this.rt, neu = this.zwang, mi = this.minus && this.minus.length === n ? this.minus : null, i, q;
    for (i = 0; i < n; i++) { q = Math.round((mi ? w[i] - mi[i] : w[i]) * STUFEN); q = q < 0 ? 0 : q > 63 ? 63 : q; if (q !== st[i]) { st[i] = q; neu = true; } }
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
  /* Eigene Zeichen von A (300 × 300 wie PK.Z). „Gespräch“ steht bei Schritt 01 („Du erzählst mir von deinem Betrieb.“), solange niemand
     wirklich eine Art gewählt hat (am Handy also immer): zwei Sprechblasen, die hintere heller, die vordere kräftig, Papier dazwischen.
     Deutlich anders als die Psychotherapie (eine einzelne Blase mit drei Punkten). */
  function blase(k, x, y, w, h, r, links) {
    var R = x + w, B = y + h;
    k.beginPath(); k.moveTo(x + r, y); k.lineTo(R - r, y); k.quadraticCurveTo(R, y, R, y + r); k.lineTo(R, B - r); k.quadraticCurveTo(R, B, R - r, B);
    if (links) { k.lineTo(x + 76, B); k.lineTo(x + 20, B + 48); k.lineTo(x + 40, B); }   /* Zipfel nach unten links */
    else { k.lineTo(R - 40, B); k.lineTo(R - 20, B + 48); k.lineTo(R - 76, B); }         /* Zipfel nach unten rechts */
    k.lineTo(x + r, B); k.quadraticCurveTo(x, B, x, B - r); k.lineTo(x, y + r); k.quadraticCurveTo(x, y, x + r, y); k.closePath();
  }
  var EIGENE = {
    gespraech: function (k) {
      k.save(); k.lineJoin = 'round';
      k.globalAlpha = .5; blase(k, 20, 36, 184, 116, 34, true); k.fill(); k.globalAlpha = 1;
      k.globalCompositeOperation = 'destination-out'; k.lineWidth = 30; blase(k, 112, 118, 166, 112, 34, false); k.fill(); k.stroke();
      k.globalCompositeOperation = 'source-over'; blase(k, 112, 118, 166, 112, 34, false); k.fill();
      k.restore();
    }
  };
  function tonMotiv(R, key) {
    var w = Math.max(8, Math.round(R.W)), h = Math.max(8, Math.round(R.H)), k = hilfe(w, h), feld = null;
    if (key.indexOf('sym:') === 0) {
      /* Silhouette weiß zeichnen, dann mit einem leichten Verlauf von oben (dunkel) nach unten (heller) einfärben: wirkt gedruckt und plastisch */
      var f = EIGENE[key.slice(4)] || PK.Z[key.slice(4)]; if (!f) return null;
      var sc = Math.min(w, h) * .80 / 300, ox = (w - 300 * sc) / 2, oy = (h - 300 * sc) / 2;
      k.setTransform(sc, 0, 0, sc, ox, oy); k.fillStyle = k.strokeStyle = '#fff'; k.lineCap = k.lineJoin = 'round';
      f(k);
      k.setTransform(1, 0, 0, 1, 0, 0); k.globalAlpha = 1; k.globalCompositeOperation = 'source-in';
      var gr = k.createLinearGradient(0, oy + 30 * sc, 0, oy + 270 * sc); gr.addColorStop(0, grau(.95)); gr.addColorStop(1, grau(.62));
      k.fillStyle = gr; k.fillRect(0, 0, w, h); k.globalCompositeOperation = 'source-over';
    } else {
      k.fillStyle = '#000'; k.fillRect(0, 0, w, h);
      feld = skizze(k, w, h, key === 'fertig');
      k.setTransform(1, 0, 0, 1, 0, 0); k.globalCompositeOperation = 'source-over';
    }
    var dat = k.getImageData(0, 0, w, h).data;
    var T = R.abtasten(dat, w, h, function (p, o) { return p[o] * p[o + 3] / 65025; });
    if (key === 'fertig') {
      if (entwurfFoto && entwurfFoto.complete && entwurfFoto.naturalWidth) mitFoto(R, T, w, h, feld);
      else { fotoLaden(); T.vorlaeufig = true; }
    }
    return T;
  }
  /* Schritt 03: Im Bildfeld des fertigen Entwurfs steht ein echtes Foto als Halbton (Ausschnitt aus der Referenz Engelshove,
     pk-a-entwurf-foto.webp, Graustufen), abgetastet wie das Hero-Foto: dunkle Stellen = große Punkte, Himmel = Papier. */
  var entwurfFoto = null;
  function fotoLaden() {
    if (entwurfFoto) return;
    entwurfFoto = new Image(); entwurfFoto.decoding = 'async';
    entwurfFoto.onload = function () {
      if (!platte || !platte.n) return;
      delete platte.cache.fertig;
      if (platte.motiv !== 'fertig') return;
      var alt = platte.ziel, z = platte.zielFuer('fertig'); if (!z) return;
      platte.ziel = z;
      if (platte.gang) platte.gang.forEach(function (a) { if (a.nach === alt) a.nach = z; });   /* läuft die Welle noch, endet sie gleich beim Foto */
      else if (!platte.warten) { platte.wert.set(z); platte.zwang = true; }
      wecken();
    };
    entwurfFoto.src = '/assets/img/pk-a-entwurf-foto.webp';
  }
  function mitFoto(R, T, w, h, f) {
    if (!f) return;
    var k = hilfe(w, h), b = entwurfFoto, s = Math.max(f.w / b.naturalWidth, f.h / b.naturalHeight), bw = b.naturalWidth * s, bh = b.naturalHeight * s, dat;
    k.fillStyle = '#fff'; k.fillRect(0, 0, w, h);
    k.save(); PK.rund(k, f.x, f.y, f.w, f.h, f.r); k.clip();
    k.imageSmoothingEnabled = true; k.imageSmoothingQuality = 'high';
    try { k.drawImage(b, f.x + (f.w - bw) / 2, f.y + (f.h - bh) / 2, bw, bh); dat = k.getImageData(0, 0, w, h).data; } catch (e) { k.restore(); return; }
    k.restore();
    var P = R.abtasten(dat, w, h, function (p, o) { return 1 - p[o] / 255; });
    for (var i = 0; i < R.n; i++) { var t = P[i] > .02 ? .9 * Math.pow(P[i], 1.1) : 0; if (t > T[i]) T[i] = t; }
  }
  /* Website-Skizze wie PK.Z (rahmen, leiste, ueberschrift, text, knopf, bild), mit Halbton-Verläufen in den Flächen.
     Grauwert = Tonwert; „lighten“ nimmt je Bildpunkt den dunkelsten Ton. fertig = sichtbar weiter als der Rohentwurf: kräftige Überschrift,
     Wörter statt Balken, Menü, zweiter Knopf, Fußzeile und ein echtes Foto im Bildfeld (siehe mitFoto). Rückgabe: das Bildfeld in Pixeln. */
  function skizze(k, w, h, fertig) {
    var sc = Math.min(w * .92 / 260, h * .9 / 210), rund = PK.rund, ox = w / 2 - 150 * sc, oy = h / 2 - 150 * sc;
    k.setTransform(sc, 0, 0, sc, ox, oy);
    k.globalCompositeOperation = 'lighten'; k.lineCap = k.lineJoin = 'round';
    function ton(t) { k.fillStyle = grau(t); }
    k.save(); rund(k, 20, 45, 260, 210, 18); k.clip();
    var g1 = k.createLinearGradient(20, 0, 280, 0); g1.addColorStop(0, grau(.22)); g1.addColorStop(1, grau(.08));
    k.fillStyle = g1; k.fillRect(20, 45, 260, 42);
    k.restore();
    k.lineWidth = 7; k.strokeStyle = grau(.88); rund(k, 20, 45, 260, 210, 18); k.stroke();
    ton(.85); k.fillRect(20, 85, 260, 6);
    ton(.9); [40, 62, 84].forEach(function (x) { k.beginPath(); k.arc(x, 66, 6, 0, TAU); k.fill(); });
    if (fertig) { ton(1); k.fillRect(45, 108, 80, 24); k.fillRect(131, 108, 46, 24); } else { ton(.92); k.fillRect(45, 112, 130, 18); }
    ton(.58);
    if (fertig) {
      [[45, 30], [80, 36], [121, 14]].forEach(function (s) { k.fillRect(s[0], 145, s[1], 8); });
      [[45, 22], [72, 44], [121, 34]].forEach(function (s) { k.fillRect(s[0], 163, s[1], 8); });
    } else { k.fillRect(45, 145, 90, 8); k.fillRect(45, 163, 110, 8); }
    ton(.95); rund(k, 45, 192, 76, 28, 14); k.fill();
    if (fertig) {
      /* Bildfeld: feiner Rahmen, das Foto setzt mitFoto ein */
      k.lineWidth = 2.5; k.strokeStyle = grau(.45); rund(k, 195, 112, 62, 108, 10); k.stroke();
      k.lineWidth = 3.5; k.strokeStyle = grau(.74); rund(k, 129, 193.75, 56, 24.5, 12.25); k.stroke();
      ton(.6); k.fillRect(170, 63, 22, 6); k.fillRect(198, 63, 22, 6); k.fillRect(226, 63, 30, 6);
      ton(.42); k.fillRect(45, 234, 210, 4);
    } else {
      k.save(); rund(k, 195, 112, 62, 108, 10); k.clip();
      var g2 = k.createLinearGradient(0, 112, 0, 220); g2.addColorStop(0, grau(.32)); g2.addColorStop(1, grau(.82));
      k.fillStyle = g2; k.fillRect(195, 112, 62, 108);
      k.restore();
    }
    return { x: ox + 195 * sc, y: oy + 112 * sc, w: 62 * sc, h: 108 * sc, r: 10 * sc };
  }

  /* ---------------------------------------------------------------- Unterschrift: Punkte verlassen das Raster und schreiben das lo
     Prüfrunde 30.11. (Browser): Die Punkte kommen aus dem Druckraster und fließen als ein feiner, ruhiger Strom zur Feder.
     - Quelle am Computer: der Rasterrand von Leons Schluss-Foto daneben, auf Höhe des lo. Die Stelle wird dabei kurz heller und füllt sich
       danach wieder; das Foto selbst bleibt unverändert. So wird aus dem gedruckten Bild die Handschrift, wie am Anfang beim Logo.
       Am Handy (dort steht das Foto über dem Text) oder wenn der Weg dorthin nicht frei ist: ein kleiner runder Rasterfleck oben rechts im
       Feld, auf leerem Papier. Er prägt sich beim Auslösen ein und löst sich mit dem Schreiben ganz auf. Kein Balken, kein Streifen.
     - Der Strom ist eine einzige, leicht nach oben gewölbte Bahn von der Quelle zur Feder. Die Punkte gleiten gleichmäßig darauf entlang
       und bremsen nicht ab, es staut sich also nichts zu Knoten. Nur jeder dritte Punkt fliegt sichtbar, die übrigen erscheinen an der Feder:
       Der Strom bleibt ein feiner Faden statt einer dunklen Linie.
     - Die Feder folgt dem Stiftweg des Logos (PK.WEG) in Schreibrichtung; wo der Stift absetzt, gleitet sie weich hinüber.
     - Fliegende Punkte über schon Geschriebenem werden nicht gezeichnet (sie laufen „unter“ der Tinte durch).
     - Endbild unverändert: Punktstich-lo (Mindestabstand statt Zufall: keine Klumpen, keine Löcher), aus dem Logo fein vergrößert abgetastet. */
  var SPRUNG = 25;   // wie im Kern (PK.WEG): zwischen dem o und dem Schwung setzt der Stift ab
  var wegTeile = null;
  function wegLaengen() {
    if (wegTeile) return wegTeile;
    var W = PK.WEG, ges = 0, i; wegTeile = [];
    for (i = 0; i < W.length - 1; i++) { var L = i === SPRUNG ? 0 : Math.hypot(W[i + 1][0] - W[i][0], W[i + 1][1] - W[i][1]); wegTeile.push([ges, L]); ges += L; }
    wegTeile.ges = ges;
    return wegTeile;
  }
  function schreibStelle(x, y) {
    /* Stelle eines Punkts (in Logo-Pixeln 199 × 160) in Schreibrichtung 0…1: nächster Abschnitt des Stiftwegs, wie PK.ladeLo */
    var W = PK.WEG, T = wegLaengen(), i, best = 1e9, t = 0;
    for (i = 0; i < W.length - 1; i++) {
      if (i === SPRUNG) continue;
      var a = W[i], e = W[i + 1], dx = e[0] - a[0], dy = e[1] - a[1], q = klemme(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy)), ex = a[0] + dx * q - x, ey = a[1] + dy * q - y, dd = ex * ex + ey * ey;
      if (dd < best) { best = dd; t = (T[i][0] + T[i][1] * q) / T.ges; }
    }
    return t;
  }
  /* Punkt des Stiftwegs (Logo-Pixel) an der Schreibstelle w (0…1); am Absetzen springt er (geglättet wird in Unterschrift.feder) */
  function stiftBei(w) {
    var W = PK.WEG, T = wegLaengen(), z = klemme(w) * T.ges, i;
    for (i = 0; i < W.length - 1; i++) {
      if (i === SPRUNG) continue;
      if (z <= T[i][0] + T[i][1] || i === W.length - 2) { var q = T[i][1] ? klemme((z - T[i][0]) / T[i][1]) : 0; return [W[i][0] + (W[i + 1][0] - W[i][0]) * q, W[i][1] + (W[i + 1][1] - W[i][1]) * q]; }
    }
    return [W[W.length - 1][0], W[W.length - 1][1]];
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
      /* Deckung am Rand: Index begrenzen (sonst NaN für die wenigen Punkte, die die Streuung über den Bildrand schiebt) */
      P.push([x, y, dat[(Math.min(bh - 1, y | 0) * bw + Math.min(bw - 1, x | 0)) * 4 + 3] / 255]);
    }
    return P;
  }
  /* Sperrflächen für Bahnen: die echten Textzeilen (nicht ganze Blöcke, damit z. B. rechts neben einer kurzen Zeile Platz bleibt) und
     ganze Blöcke (Knöpfe), je mit Rand, in Seitenkoordinaten */
  function sperrFlaechen(zeilenSel, blockSel, rand) {
    var px = window.pageXOffset, py = window.pageYOffset, aus = [];
    function dazu(b) { if (b.width > 1 && b.height > 1) aus.push([b.left + px - rand, b.top + py - rand, b.right + px + rand, b.bottom + py + rand]); }
    if (zeilenSel) [].forEach.call(document.querySelectorAll(zeilenSel), function (el) { var r = document.createRange(); r.selectNodeContents(el); [].forEach.call(r.getClientRects(), dazu); });
    if (blockSel) [].forEach.call(document.querySelectorAll(blockSel), function (el) { dazu(el.getBoundingClientRect()); });
    return aus;
  }
  function imRechteck(x, y, L) { for (var s = 0; s < L.length; s++) { var r = L[s]; if (x > r[0] && x < r[2] && y > r[1] && y < r[3]) return true; } return false; }
  /* Ellipse um Kopf, Haare und Hals eines Fotos (etwas größer als die Foto-Zone), in Seitenkoordinaten */
  function gesicht(fotoCanvas) {
    var b = fotoCanvas.getBoundingClientRect(), px = window.pageXOffset, py = window.pageYOffset;
    return [b.left + px + VIG.cx * b.width, b.top + py + VIG.cy * b.height, VIG.rx * b.width * 1.12, VIG.ry * b.height * 1.12];
  }
  function imGesicht(x, y, e) { var fx = (x - e[0]) / e[2], fy = (y - e[1]) / e[3]; return fx * fx + fy * fy < 1; }

  function Unterschrift(box) {
    this.box = box; this.c = box.querySelector('canvas'); this.c._pa = this; this.sichtbar = true; this.zwang = true;
    this.zustand = (PK.still() || !PK.einmal('unterschrift', true)) ? 'fertig' : 'warten';
    this.bild = null; this.n = 0; this.start = 0; this.danach = null; this.gebaut = false; this.Q = null; this.cv = null;
  }
  /* Endbild in Gerätepixeln des Felds: Punktstich-lo, Punkte geordnet in Schreibrichtung (wp). Kein Flug hier: der wird beim Auslösen geplant. */
  Unterschrift.prototype.bau = function () {
    if (this.zustand === 'laeuft') this.beenden();   /* Größe geändert mitten im Schreiben: sofort fertig */
    var c = this.c, w = c.clientWidth, h = c.clientHeight;
    if (!w || !h || !this.bild) { this.n = 0; return; }
    var d = DPR, m = masse(d), rz = m.rz, Wd = Math.round(w * d), Hd = Math.round(h * d), b = c.getBoundingClientRect(), zf = zufall(20261129), i;
    c.width = Wd; c.height = Hd; this.g = c.getContext('2d'); this.farbe = getComputedStyle(c).color; this.Wd = Wd; this.Hd = Hd; this.d = d;
    /* Platz des lo wie bisher (das Endbild bleibt gleich): unter einem gedachten Streifen von vier Reihen, linksbündig mit kleinem Einzug,
       unten auf der Namenslinie */
    var T = Math.round((b.top + window.pageYOffset) * d), j0 = Math.ceil(T / rz), oy = j0 * rz - T;
    var oben = oy + 4 * rz + m.rmax + Math.round(22 * d), unten = Math.round(4 * d), hoehe = Math.max(10, Hd - oben - unten);
    var sLo = Math.min(Wd * .94, hoehe * 199 / 160), x0 = Math.round(Wd * .03), y0 = Hd - unten - sLo * 160 / 199;
    var S = stippel(this.bild, sLo, d, zf), f199 = 199 / sLo, fein = stichAbstand(sLo, d) / 2.9;
    for (i = 0; i < S.length; i++) S[i].push(schreibStelle(S[i][0] * f199, S[i][1] * f199) + (zf() - .5) * .004);
    S.sort(function (p, q) { return p[3] - q[3]; });
    var N = S.length;
    this.n = N; this.x0 = x0; this.y0 = y0; this.sLo = sLo;
    if (!N) return;
    var tx = this.tx = new Float32Array(N), ty = this.ty = new Float32Array(N), rr = this.r = new Float32Array(N), wp = this.wp = new Float32Array(N);
    for (i = 0; i < N; i++) {
      tx[i] = x0 + S[i][0]; ty[i] = y0 + S[i][1]; wp[i] = klemme(S[i][3]);
      zf(); zf(); zf(); zf();   /* (dieselbe Folge von Zufallszahlen wie bisher: Punktgrößen und damit das Endbild bleiben gleich) */
      /* innen etwas kräftiger, am Rand der Linie feiner: der Strich bekommt eine weiche, gedruckte Kante */
      rr[i] = d * fein * (.88 + .36 * glatt(.4, .95, S[i][2]) + .06 * zf());
    }
    /* Raster für „schon geschrieben“ (deckt fliegende Punkte ab) */
    this.mg = Math.max(2, Math.round(3 * d)); this.mw = Math.ceil(Wd / this.mg) + 2; this.mh = Math.ceil(Hd / this.mg) + 2; this.maske = new Uint8Array(this.mw * this.mh);
    this.zwang = true;
  };
  /* Quelle am Computer: Zellen am linken Rasterrand des Schluss-Fotos, auf Höhe der Mitte des lo (Seitenkoordinaten, CSS-Pixel) */
  function quelleFoto(lx, ly, loW, loH) {
    var R = schluss;
    if (!R || !R.n || !R.ziel || stapel()) return null;
    var rb = R.c.getBoundingClientRect(), px = window.pageXOffset, py = window.pageYOffset, yMid = ly + loH * .5, best = -1, bx = 1e9, i, k;
    if (!rb.width || rb.left + px < lx + loW + 40) return null;
    for (i = 0; i < R.n; i++) {
      if (R.ziel[i] < .3) continue;
      var X = rb.left + px + R.x[i] / R.d, Y = rb.top + py + R.y[i] / R.d;
      if (Math.abs(Y - yMid) > loH * .3) continue;
      if (X < bx) { bx = X; best = i; }
    }
    if (best < 0) return null;
    var ax = R.x[best], ay = R.y[best], kand = [];
    for (i = 0; i < R.n; i++) if (R.ziel[i] > .22) kand.push(i);
    kand.sort(function (a, b) { return Math.hypot(R.x[a] - ax, R.y[a] - ay) - Math.hypot(R.x[b] - ax, R.y[b] - ay); });
    var K = Math.min(36, kand.length), Q = { art: 'foto', R: R, zellen: [], zx: [], zy: [], zr: [], zt: [], x: 0, y: 0 };
    for (k = 0; k < K; k++) {
      i = kand[k]; Q.zellen.push(i); Q.zx.push(rb.left + px + R.x[i] / R.d); Q.zy.push(rb.top + py + R.y[i] / R.d);
      Q.zr.push(R.rt[Math.min(63, Math.round(R.ziel[i] * STUFEN))] / R.d); Q.zt.push(0);
      Q.x += Q.zx[k] / K; Q.y += Q.zy[k] / K;
    }
    return K >= 8 ? Q : null;
  }
  /* Quelle sonst: kleiner runder Rasterfleck oben rechts im Feld (leeres Papier über dem o), am Seitengitter, zur Mitte hin kräftiger */
  function quelleFleck(lx, ly, loW, d) {
    var m = masse(d), cxp = lx + loW * 171 / 199, cyp = ly + loW * 36 / 199, Rw = 3.4 * m.s, CX = cxp * d, CY = cyp * d, j, k;
    var Q = { art: 'fleck', R: null, zellen: null, zx: [], zy: [], zr: [], zt: [], x: cxp, y: cyp };
    for (j = Math.floor((CY - Rw) / m.rz); j * m.rz <= CY + Rw; j++) {
      var y = j * m.rz, vs = (j & 1) ? m.halb : 0;
      for (k = Math.floor((CX - Rw - vs) / m.s); k * m.s + vs <= CX + Rw; k++) {
        var x = k * m.s + vs, dd = Math.hypot(x - CX, y - CY) / Rw;
        if (dd >= 1) continue;
        var r = m.rmax * Math.sqrt(.6 * Math.pow(1 - dd * dd, .9));
        if (r < .5 * d) continue;
        Q.zx.push(x / d); Q.zy.push(y / d); Q.zr.push(r / d); Q.zt.push(dd);
      }
    }
    return Q;
  }
  /* Bahn von der Quelle (sx, sy) zur Feder (ex, ey): Kontrollpunkt in der Mitte, leicht nach oben gewölbt; dazu die Normale */
  function bahn(sx, sy, ex, ey) {
    var dx = ex - sx, dy = ey - sy, L = Math.hypot(dx, dy) || 1, nx = dy / L, ny = -dx / L;
    if (ny > 0 || (ny > -.2 && nx < 0)) { nx = -nx; ny = -ny; }
    return [(sx + ex) / 2 + nx * L * .16, (sy + ey) / 2 + ny * L * .16, nx, ny];
  }
  /* Stift (Seitenkoordinaten) zur Zeit el: in Schreibrichtung, so wie die Punkte ankommen (gleichmäßig je Punkt) */
  Unterschrift.prototype.stiftZeit = function (el) {
    var N = this.n, q = (el - this.Ta) / this.Dw * N, w, i;
    if (q <= 0) w = this.wp[0]; else if (q >= N - 1) w = this.wp[N - 1]; else { i = q | 0; w = this.wp[i] + (this.wp[i + 1] - this.wp[i]) * (q - i); }
    var s = stiftBei(w); return [this.lx + s[0] * this.loW / 199, this.ly + s[1] * this.loW / 199];
  };
  /* Feder = Stift über 40 ms gemittelt: gleitet weich über die Stelle, an der der Stift absetzt */
  Unterschrift.prototype.feder = function (el) {
    var sx = 0, sy = 0, k, p;
    for (k = 0; k < 6; k++) { p = this.stiftZeit(el - 8 * k); sx += p[0]; sy += p[1]; }
    return [sx / 6, sy / 6];
  };
  /* Beim Auslösen: Quelle wählen, Weg prüfen, Zeiten festlegen, Flugfläche anlegen (Seitenkoordinaten, scrollt mit) */
  Unterschrift.prototype.plane = function () {
    var d = this.d, N = this.n, cb = this.c.getBoundingClientRect(), px = window.pageXOffset, py = window.pageYOffset, i, k;
    var fx = cb.left + px, fy = cb.top + py, loW = this.sLo / d, loH = loW * 160 / 199, lx = fx + this.x0 / d, ly = fy + this.y0 / d;
    this.fx = fx; this.fy = fy; this.lx = lx; this.ly = ly; this.loW = loW;
    var Q = quelleFoto(lx, ly, loW, loH);
    if (Q) {
      /* Weg frei? Für Federstellen entlang des ganzen lo: nie über Text (Überschrift, Satz, Name, Knopf) und nie übers Gesicht */
      var sperr = sperrFlaechen('.pa-schluss h2, .pa-schluss-satz, .pa-schluss .pk-sign-name', '.pa-cta .knopf', 10), ell = gesicht(Q.R.c), frei = true;
      for (k = 0; k <= 20 && frei; k++) {
        var s = stiftBei(k / 20), ex = lx + s[0] * loW / 199, ey = ly + s[1] * loW / 199, B = bahn(Q.x, Q.y, ex, ey);
        for (var p = .04; p < .97 && frei; p += .04) {
          var mp = 1 - p, x = mp * mp * Q.x + 2 * mp * p * B[0] + p * p * ex, y = mp * mp * Q.y + 2 * mp * p * B[1] + p * p * ey;
          if (imRechteck(x, y, sperr) || imGesicht(x, y, ell)) frei = false;
        }
      }
      if (!frei) Q = null;
    }
    if (!Q) Q = quelleFleck(lx, ly, loW, d);
    this.Q = Q;
    if (Q.R) Q.R.minus = new Float32Array(Q.R.n);
    /* Zeiten: Quelle bereit (Foto: Stelle wird heller; Fleck: prägt sich ein), dann fließt der Strom; die Feder schreibt in 1,5 s */
    var dist = Math.hypot(lx + loW / 2 - Q.x, ly + loH / 2 - Q.y), F = Math.max(300, Math.min(480, 250 + .3 * dist)), Tq = Q.art === 'fleck' ? 190 : 140;
    this.F = F; this.Dw = 1500; this.Ta = Tq + F; this.ende = this.Ta + this.Dw + 90; this.abLetzt = this.Ta + this.Dw * (N - 1) / N - F;
    /* Jeder dritte Punkt fliegt sichtbar, reihum aus den Zellen der Quelle (gemischt), mit kleiner Abweichung quer zur Bahn */
    var zf = zufall(20261202), K = Q.zx.length, perm = [];
    for (k = 0; k < K; k++) perm.push(k);
    for (k = K - 1; k > 0; k--) { var j = Math.floor(zf() * (k + 1)), t = perm[k]; perm[k] = perm[j]; perm[j] = t; }
    this.fz = new Int16Array(N); this.fj = new Float32Array(N); this.fax = new Float32Array(N); this.fay = new Float32Array(N);
    for (i = 0; i < N; i++) {
      if (i % 3) { this.fz[i] = -1; continue; }
      this.fz[i] = perm[(i / 3 | 0) % K]; this.fj[i] = glocke(zf);
      /* wo die Feder steht, wenn dieser Punkt ankommt: Von dort ist es nur ein kleiner Schritt quer zum Strich bis zum Ziel
         (bezogen auf die Feder von jetzt würde das Ende des Stroms zu künftigen Stellen ausschlagen und einen Haken bilden) */
      var fa = this.feder(this.Ta + this.Dw * i / N); this.fax[i] = fa[0]; this.fay[i] = fa[1];
    }
    /* Flugfläche: umfasst Quelle, Feld und alle Bahnen (abgetastet), mit Rand; nie breiter als die Seite */
    var x0 = Math.min(fx, Q.x) - 14, y0 = Math.min(fy, Q.y) - 14, x1 = Math.max(fx + this.Wd / d, Q.x) + 14, y1 = Math.max(fy + this.Hd / d, Q.y) + 14;
    for (k = 0; k < K; k++) { x0 = Math.min(x0, Q.zx[k] - 8); x1 = Math.max(x1, Q.zx[k] + 8); y0 = Math.min(y0, Q.zy[k] - 8); y1 = Math.max(y1, Q.zy[k] + 8); }
    for (k = 0; k <= 24; k++) {
      var s2 = stiftBei(k / 24), e2x = lx + s2[0] * loW / 199, e2y = ly + s2[1] * loW / 199, B2 = bahn(Q.x, Q.y, e2x, e2y);
      for (var p2 = 0; p2 <= 1; p2 += .1) { var m2 = 1 - p2, bx = m2 * m2 * Q.x + 2 * m2 * p2 * B2[0] + p2 * p2 * e2x, by = m2 * m2 * Q.y + 2 * m2 * p2 * B2[1] + p2 * p2 * e2y; x0 = Math.min(x0, bx - 10); x1 = Math.max(x1, bx + 10); y0 = Math.min(y0, by - 10); y1 = Math.max(y1, by + 10); }
    }
    x0 = Math.max(0, Math.floor(x0)); y0 = Math.max(0, Math.floor(y0)); x1 = Math.min(document.documentElement.clientWidth, Math.ceil(x1)); y1 = Math.ceil(y1);
    var cv = this.cv = document.createElement('canvas');
    cv.className = 'pa-flug'; cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:absolute;left:' + x0 + 'px;top:' + y0 + 'px;width:' + (x1 - x0) + 'px;height:' + (y1 - y0) + 'px;z-index:31;pointer-events:none';
    cv.width = Math.round((x1 - x0) * d); cv.height = Math.round((y1 - y0) * d);
    document.body.appendChild(cv);
    this.og = cv.getContext('2d'); this.og.setTransform(d, 0, 0, d, -x0 * d, -y0 * d); this.ofarbe = this.farbe;
    this.breite = window.innerWidth;
  };
  Unterschrift.prototype.los = function () {
    if (this.zustand !== 'warten' || !this.n) return;
    if (PK.still()) { this.beenden(); return; }
    PK.einmal('unterschrift');
    this.plane();
    this.zustand = 'laeuft'; this.start = zeit(); wecken();
  };
  /* Quelle für dieses Bild (vor dem Zeichnen der Raster aufgerufen): Foto-Stelle kurz heller, danach füllt sie sich wieder */
  Unterschrift.prototype.quelle = function (el) {
    var Q = this.Q; if (!Q || !Q.R) return;
    var R = Q.R; if (!R.minus || R.minus.length !== R.n) return;
    var b = glatt(-60, 120, el) * (1 - glatt(this.abLetzt, this.abLetzt + 260, el));
    for (var k = 0; k < Q.zellen.length; k++) R.minus[Q.zellen[k]] = R.ziel[Q.zellen[k]] * .55 * b;
    R.zwang = true;
  };
  Unterschrift.prototype.beenden = function () {
    this.zustand = 'fertig'; this.zwang = true;
    if (this.cv) { if (this.cv.parentNode) this.cv.parentNode.removeChild(this.cv); this.cv = null; this.og = null; }
    if (this.Q && this.Q.R) { this.Q.R.minus = null; this.Q.R.zwang = true; }
    this.Q = null;
    this.zeichne();
    var f = this.danach; this.danach = null; if (f) f();
  };
  Unterschrift.prototype.tick = function (t) {
    if (this.zustand !== 'laeuft') { if (this.zwang) this.zeichne(); return false; }
    if (!this.n || !this.Q) { this.beenden(); return false; }
    var el = t - this.start;
    if (el >= this.ende) { this.beenden(); return false; }
    if (!this.sichtbar) return true;
    var N = this.n, d = this.d, g = this.g, M = this.maske, G = this.mg, gw = this.mw, gh = this.mh, Ta = this.Ta, Dw = this.Dw, F = this.F, Q = this.Q, i, r, gx, gy;
    /* gelandete Punkte (Tinte) im Feld; wer ohne sichtbaren Flug ankommt, wächst an der Feder in 70 ms auf */
    var nL = Math.max(0, Math.min(N, Math.floor((el - Ta) * N / Dw) + 1));
    g.clearRect(0, 0, this.Wd, this.Hd); g.fillStyle = this.farbe; g.beginPath(); M.fill(0);
    for (i = 0; i < nL; i++) {
      r = this.r[i];
      if (this.fz[i] < 0) { var alter = el - (Ta + Dw * i / N); if (alter < 70) r *= .35 + .65 * sanft(alter / 70); }
      g.moveTo(this.tx[i] + r, this.ty[i]); g.arc(this.tx[i], this.ty[i], r, 0, TAU);
      gx = (this.tx[i] / G) | 0; gy = (this.ty[i] / G) | 0;
      for (var yy = Math.max(0, gy - 1); yy <= Math.min(gh - 1, gy + 1); yy++) for (var xx = Math.max(0, gx - 1); xx <= Math.min(gw - 1, gx + 1); xx++) M[yy * gw + xx] = 1;
    }
    g.fill();
    /* Flugfläche: Rasterfleck (falls Quelle) und der Strom */
    var o = this.og; if (!o) return true;
    o.save(); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, this.cv.width, this.cv.height); o.restore();
    o.fillStyle = this.ofarbe;
    if (Q.art === 'fleck') {
      /* prägt sich von der Mitte aus ein (ca. 200 ms) und löst sich mit den Abflügen ganz auf */
      var rest = 1 - glatt(Ta + Dw * .2, this.abLetzt + 30, el);
      o.beginPath();
      for (var z = 0; z < Q.zx.length; z++) {
        r = Q.zr[z] * wachsen((el - Q.zt[z] * 80) / 150) * Math.sqrt(rest);
        if (r > .25) { o.moveTo(Q.zx[z] + r, Q.zy[z]); o.arc(Q.zx[z], Q.zy[z], r, 0, TAU); }
      }
      o.fill();
    }
    var C = this.feder(el), B = bahn(Q.x, Q.y, C[0], C[1]), fx = this.fx, fy = this.fy;
    o.beginPath();
    for (i = 0; i < N; i += 3) {
      var cz = this.fz[i]; if (cz < 0) continue;
      var Ai = Ta + Dw * i / N, Li = Ai - F; if (el < Li || el >= Ai) continue;
      /* auf der gemeinsamen Bahn; der Start (eigene Zelle der Quelle) läuft schnell in die Bahn ein, am Ende ein kleiner Schritt quer zum Ziel */
      var p = (el - Li) / F, mp = 1 - p, w3 = mp * mp * mp, sx = Q.zx[cz] - Q.x, sy = Q.zy[cz] - Q.y;
      var hx = sanft((p - .72) / .28), sj = this.fj[i] * 2.4 * Math.sin(Math.PI * p);
      var x = mp * mp * Q.x + 2 * mp * p * B[0] + p * p * C[0] + sx * w3 + (fx + this.tx[i] / d - this.fax[i]) * hx + B[2] * sj;
      var y = mp * mp * Q.y + 2 * mp * p * B[1] + p * p * C[1] + sy * w3 + (fy + this.ty[i] / d - this.fay[i]) * hx + B[3] * sj;
      gx = (((x - fx) * d) / G) | 0; gy = (((y - fy) * d) / G) | 0;
      if (x >= fx && y >= fy && gx < gw && gy < gh && M[gy * gw + gx]) continue;   /* unter der Tinte */
      var rf = this.r[i] / d, r0 = Q.zr[cz] || rf;
      r = r0 + (rf * .7 - r0) * sanft(p / .18); r += (rf - r) * sanft((p - .85) / .15);
      if (r > .25) { o.moveTo(x + r, y); o.arc(x, y, r, 0, TAU); }
    }
    o.globalAlpha = .85; o.fill(); o.globalAlpha = 1;
    return true;
  };
  Unterschrift.prototype.zeichne = function () {
    if (!this.n || !this.g) return;
    if (this.zustand === 'laeuft') { this.zwang = true; wecken(); return; }
    if (!this.sichtbar) { this.zwang = true; return; }
    this.zwang = false;
    var g = this.g, i, r; g.clearRect(0, 0, this.Wd, this.Hd);
    if (this.zustand !== 'fertig') return;   /* vor dem Auslösen bleibt das Feld leer */
    g.fillStyle = this.farbe; g.beginPath();
    for (i = 0; i < this.n; i++) { r = this.r[i]; g.moveTo(this.tx[i] + r, this.ty[i]); g.arc(this.tx[i], this.ty[i], r, 0, TAU); }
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

  /* ---------------------------------------------------------------- Markenmoment beim ersten Besuch (Leon: „direkt mit meiner Punktwolke als Marke
     auftreten“). Während sich der Rasterrand des Hero-Fotos einprägt, lösen sich oben links an seinem Rand Punkte (die Stelle wird dabei kurz
     heller und füllt sich wieder), fliegen als schmales Band in einem ruhigen, gerichteten Bogen über die freie Fläche über der Oberzeile
     nach oben links ins Logo und schreiben dort das lo in Schreibrichtung. Dann blendet das Logo-Bild weich über, und alles steht still.
     Nie über das Gesicht und nie über Text: Der Bogen wird vorher gegen die Ellipse um Kopf und Hals und gegen die Textzeilen geprüft;
     passt er nicht, kommt das Logo ohne Flug. Am Handy steigt das Band am linken Rand neben dem Foto auf. Etwa 1,2 s, einmal je Besuch. */
  function Flug(R, welle) {
    this.R = R; this.welle = welle; this.zustand = 'laden'; this.c = null; this.g = null; this.n = 0; this.start = 0; this.breite = window.innerWidth;
    var self = this;
    this.notfall = setTimeout(function () { if (self.zustand === 'laden') self.ende(); }, 1500);
    PK.ladeLo(function (lo) { if (self.zustand === 'laden') self.bau(lo); });
  }
  Flug.prototype.ende = function () {
    if (this.zustand === 'aus') return;
    var c = this.c, R = this.R;
    this.zustand = 'aus'; clearTimeout(this.notfall);
    if (R.minus) { R.minus = null; R.zwang = true; R.zeichne(); }
    logoFertig();
    if (c) { c.style.transition = 'opacity .45s'; c.style.opacity = '0'; setTimeout(function () { if (c.parentNode) c.parentNode.removeChild(c); }, 520); }
  };
  Flug.prototype.bau = function (lo) {
    var R = this.R, w = this.welle, rb = logoImg.getBoundingClientRect(), cb = R.c.getBoundingClientRect(), px = window.pageXOffset, py = window.pageYOffset;
    if (!rb.width || !cb.width || !R.n || !R.ziel || !lo || !lo.length) { this.ende(); return; }
    var hand = mqStapel.matches, i, k, n, jetzt = zeit();
    /* Quelle: der oberste linke sichtbare Rasterpunkt (dort beginnt die Welle) und die Punkte gleich um ihn herum: eine kleine, geschlossene Stelle
       am oberen linken Rand des Rasters (keine lose Wolke) */
    var kand = [], anker = -1, ak = 1e9;
    for (i = 0; i < R.n; i++) if (R.ziel[i] > .25) { kand.push(i); if (R.x[i] + R.y[i] < ak) { ak = R.x[i] + R.y[i]; anker = i; } }
    if (kand.length < 12) { this.ende(); return; }
    kand.sort(function (a, b) { return Math.hypot(R.x[a] - R.x[anker], R.y[a] - R.y[anker]) - Math.hypot(R.x[b] - R.x[anker], R.y[b] - R.y[anker]); });
    var K = Math.min(kand.length, hand ? 44 : 60), q = kand.slice(0, K), qx = [], qy = [], qr = [], P0x = 0, P0y = 0, T0 = jetzt + 140;
    for (k = 0; k < K; k++) {
      i = q[k]; qx.push(cb.left + px + R.x[i] / R.d); qy.push(cb.top + py + R.y[i] / R.d); qr.push(R.rt[Math.min(63, Math.round(R.ziel[i] * STUFEN))] / R.d);
      P0x += qx[k] / K; P0y += qy[k] / K;
      if (w) T0 = Math.max(T0, w.t0 + R.phi[i] * w.sweep + .5 * w.dauer);   /* erst lösen, wenn die Stelle eingeprägt ist */
    }
    /* Ziel: das Logo in der Kopfleiste (Punkte des lo in Schreibrichtung, wie PK.ladeLo sie liefert) */
    var cx = rb.left + px + rb.width / 2, cy = rb.top + py + rb.height / 2, sl = rb.width, dx = P0x - cx, dy = P0y - cy;
    /* Sperrflächen: Gesicht (Ellipse um Kopf, Haare und Hals, etwas größer), die echten Textzeilen (Name im Kopf, Oberzeile, H1, Unterzeile)
       und die Knöpfe, je mit 12 px Abstand. Prüfrunde 30.11.: vorher zählten die ganzen Blöcke; rechts neben der kurzen Oberzeile war damit
       „besetzt“, und bei 1024, 1280 und 1366 px kam gar kein Flug. */
    var ell = gesicht(R.c), ex = ell[0], ey = ell[1], erx = ell[2], ery = ell[3];
    var sperr = sperrFlaechen('.kopf .marke span, .pa-held-text > :not(.knopfzeile)', '.pa-held-text .knopfzeile > *', 12);
    function punkt(P, t) {
      var m = 1 - t, b0 = m * m * m, b1 = 3 * m * m * t, b2 = 3 * m * t * t, b3 = t * t * t;
      return [b0 * P[0] + b1 * P[2] + b2 * P[4] + b3 * P[6], b0 * P[1] + b1 * P[3] + b2 * P[5] + b3 * P[7]];
    }
    function frei(P) {
      for (var j = 1; j < 48; j++) {
        var p = punkt(P, j / 48), fx = (p[0] - ex) / erx, fy = (p[1] - ey) / ery;
        if (fx * fx + fy * fy < 1) return false;
        if (j > 3 && j < 45) for (var s = 0; s < sperr.length; s++) { var r = sperr[s]; if (p[0] > r[0] && p[0] < r[2] && p[1] > r[1] && p[1] < r[3]) return false; }
      }
      return true;
    }
    var P = null, wahlen = [];
    if (hand) wahlen.push([P0x, P0y, P0x - 8, P0y - dy * .45, cx - 12, cy + dy * .32, cx, cy], [P0x, P0y, P0x - 4, P0y - dy * .6, cx - 22, cy + dy * .25, cx, cy]);
    else {
      /* über die freie Fläche zwischen Kopfleiste und Oberzeile; am Ende steigt das Band von unten ins Logo (nicht quer unter dem Namen
         entlang). Erst die ruhigsten Bögen, dann engere; der erste freie gilt. */
      var kopf = document.querySelector('.kopf'), ku = kopf ? kopf.getBoundingClientRect().bottom + py : cy + 24, to = 1e9;
      [].forEach.call(document.querySelectorAll('.pa-held-text > *'), function (el) { var r = el.getBoundingClientRect(); if (r.height) to = Math.min(to, r.top + py); });
      if (to > 1e8) to = P0y - 80;
      [.5, .4, .6, .3].forEach(function (f) {
        var yF = ku + (to - ku) * f, hoch = P0y - yF;
        wahlen.push([P0x, P0y, P0x - dx * .08, yF - hoch * .12, cx + Math.min(70, dx * .12), yF + 4, cx, cy],
          [P0x, P0y, P0x - dx * .16, yF - hoch * .04, cx + Math.min(46, dx * .08), yF + 10, cx, cy],
          [P0x, P0y, P0x - dx * .06, yF - hoch * .12, cx + dx * .36, yF, cx, cy]);
      });
    }
    for (k = 0; k < wahlen.length && !P; k++) if (frei(wahlen[k])) P = wahlen[k];
    if (!P) { this.ende(); return; }
    /* Länge des Bogens → Flugdauer (ruhig, nicht hektisch) */
    var len = 0, alt = punkt(P, 0);
    for (k = 1; k <= 32; k++) { var nb = punkt(P, k / 32); len += Math.hypot(nb[0] - alt[0], nb[1] - alt[1]); alt = nb; }
    this.F = Math.min(760, Math.max(480, 420 + .3 * len)); this.Dw = 420;
    /* Punkte: Ziel im lo (in Schreibrichtung), Start an einer der Quellstellen (reihum gemischt: je Stelle ein Abflug etwa alle 50 ms) */
    var N = hand ? 340 : 480, zf = zufall(20261201), perm = [];
    for (k = 0; k < K; k++) perm.push(k);
    for (k = K - 1; k > 0; k--) { var j = Math.floor(zf() * (k + 1)), tmp = perm[k]; perm[k] = perm[j]; perm[j] = tmp; }
    var sx = new Float32Array(N), sy = new Float32Array(N), tx = new Float32Array(N), ty = new Float32Array(N), rs = new Float32Array(N), wp = new Float32Array(N), jt = new Float32Array(N);
    var x0 = Math.min(cx - sl, P0x), y0 = Math.min(cy - sl, P0y), x1 = Math.max(cx + sl, P0x), y1 = Math.max(cy + sl, P0y);
    for (n = 0; n < N; n++) {
      var e = lo[Math.min(lo.length - 1, Math.floor((n + zf()) / N * lo.length))], c = perm[n % K];
      sx[n] = qx[c] + (zf() - .5) * 2; sy[n] = qy[c] + (zf() - .5) * 2; rs[n] = qr[c] * (.7 + .2 * zf());
      tx[n] = cx + (e[0] + (zf() - .5) / 199) * sl; ty[n] = cy + (e[1] + (zf() - .5) / 199) * sl; wp[n] = e[2]; jt[n] = glocke(zf) * (hand ? 2.4 : 3.4);
      x0 = Math.min(x0, sx[n], tx[n]); y0 = Math.min(y0, sy[n], ty[n]); x1 = Math.max(x1, sx[n], tx[n]); y1 = Math.max(y1, sy[n], ty[n]);
    }
    for (k = 0; k <= 32; k++) { var pb = punkt(P, k / 32); x0 = Math.min(x0, pb[0]); y0 = Math.min(y0, pb[1]); x1 = Math.max(x1, pb[0]); y1 = Math.max(y1, pb[1]); }
    x0 = Math.floor(x0 - 16); y0 = Math.floor(Math.max(0, y0 - 16)); x1 = Math.ceil(x1 + 16); y1 = Math.ceil(y1 + 16);
    /* alles relativ zur eigenen Fläche (CSS-Pixel; gezeichnet mit dem Faktor der Pixeldichte) */
    for (n = 0; n < N; n++) { sx[n] -= x0; sy[n] -= y0; tx[n] -= x0; ty[n] -= y0; }
    this.P = [P[0] - x0, P[1] - y0, P[2] - x0, P[3] - y0, P[4] - x0, P[5] - y0, P[6] - x0, P[7] - y0];
    this.sx = sx; this.sy = sy; this.tx = tx; this.ty = ty; this.rs = rs; this.wp = wp; this.jt = jt; this.n = N; this.q = q; this.K = K; this.rz = .62;
    var d = DPR, cv = this.c = document.createElement('canvas'); this.W = x1 - x0; this.H = y1 - y0;
    cv.className = 'pa-flug'; cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:absolute;left:' + x0 + 'px;top:' + y0 + 'px;width:' + this.W + 'px;height:' + this.H + 'px;z-index:31;pointer-events:none';
    cv.width = Math.round(this.W * d); cv.height = Math.round(this.H * d);
    document.body.appendChild(cv);
    this.g = cv.getContext('2d'); this.g.setTransform(d, 0, 0, d, 0, 0); this.farbe = getComputedStyle(marke).color;
    R.minus = new Float32Array(R.n);
    clearTimeout(this.notfall);
    logoPlan = false; PK.einmal('logo');   /* ab hier zählt der Moment als gesehen (Neuladen spielt ihn nicht noch einmal) */
    this.start = T0; this.zustand = 'laeuft'; wecken();
  };
  Flug.prototype.tick = function (t) {
    if (this.zustand !== 'laeuft') return false;
    var el = t - this.start, R = this.R, k, n;
    /* Der Rasterrand gibt Punkte ab: die Stelle wird kurz heller und füllt sich danach wieder */
    if (R.minus && R.minus.length === R.n) {
      var b = glatt(-80, 60, el) * (1 - glatt(this.Dw, this.Dw + 320, el));
      for (k = 0; k < this.K; k++) R.minus[this.q[k]] = R.ziel[this.q[k]] * .5 * b;
      R.zwang = true;
    }
    if (el >= this.Dw + this.F + 90) { this.ende(); return false; }
    var g = this.g, F = this.F, Dw = this.Dw, P = this.P, rz = this.rz;
    g.clearRect(0, 0, this.W, this.H); g.fillStyle = this.farbe; g.beginPath();
    for (n = 0; n < this.n; n++) {
      var a = el - Dw * this.wp[n]; if (a <= 0) continue;
      var u = a / F, x, y, r;
      if (u >= 1) { x = this.tx[n]; y = this.ty[n]; r = rz; }
      else {
        var e = .75 * u + .25 * u * u * (3 - 2 * u), m = 1 - e, b0 = m * m * m, b1 = 3 * m * m * e, b2 = 3 * m * e * e, b3 = e * e * e;
        var ax = 3 * (m * m * (P[2] - P[0]) + 2 * m * e * (P[4] - P[2]) + e * e * (P[6] - P[4])), ay = 3 * (m * m * (P[3] - P[1]) + 2 * m * e * (P[5] - P[3]) + e * e * (P[7] - P[5]));
        var al = Math.sqrt(ax * ax + ay * ay) || 1, sj = this.jt[n] * Math.sin(Math.PI * e), sm = e * e * (3 - 2 * e);
        /* Mittellinie des Bands, dazu die eigene Start- und Zielabweichung (am Anfang und Ende), dazwischen schmal gebündelt */
        x = b0 * P[0] + b1 * P[2] + b2 * P[4] + b3 * P[6] + (this.sx[n] - P[0]) * b0 + (this.tx[n] - P[6]) * b3 - ay / al * sj;
        y = b0 * P[1] + b1 * P[3] + b2 * P[5] + b3 * P[7] + (this.sy[n] - P[1]) * b0 + (this.ty[n] - P[7]) * b3 + ax / al * sj;
        r = (this.rs[n] * (1 - sm) + rz * sm) * Math.min(1, a / 40);
      }
      if (r > .2) { g.moveTo(x + r, y); g.arc(x, y, r, 0, TAU); }
    }
    g.fill();
    return true;
  };

  /* ---------------------------------------------------------------- eine gemeinsame Schleife, die nur läuft, solange sich etwas bewegt */
  var laeuft = false, sign = null, pfeil = null;
  function wecken() { if (!laeuft) { laeuft = true; requestAnimationFrame(schleife); } }
  function schleife(t) {
    var weiter = false, i;
    if (flug && flug.tick(t)) weiter = true;   /* zuerst: setzt die hellere Stelle am Rasterrand für dieses Bild */
    if (sign && sign.zustand === 'laeuft') sign.quelle(t - sign.start);   /* ebenso die Stelle am Schluss-Foto, aus der die Unterschrift kommt */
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
  /* Hero: Das Foto ist sofort da. Beim ersten Besuch druckt sich der Rasterrand einmal mit einer Welle ein; sie beginnt gleich am sichtbaren
     Raster (oben links am Pulli), nicht erst nach dem leeren Teil um den Kopf. Von dort startet der Markenmoment. */
  if (held) held.beiBereit = function () {
    var welle = null, sieht = imBild(this.c);
    if (!PK.still() && PK.einmal('druck-held', true) && sieht) {
      PK.einmal('druck-held');
      var phiMin = 1;
      for (var i = 0; i < this.n; i++) if (this.ziel[i] > .05 && this.phi[i] < phiMin) phiMin = this.phi[i];
      welle = { art: 'welle', von: null, nach: this.ziel, t0: zeit() + 90 - phiMin * 850, sweep: 850, dauer: 380 };
      this.wert.fill(0); this.gang = [welle]; wecken();
    }
    if (logoPlan && !flug) {
      if (sieht && !PK.still()) { clearTimeout(logoSicher); flug = new Flug(this, welle); }
      else logoFertig();
    }
  };
  if (!held && logoPlan) logoFertig();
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
    /* Gebaut wird erst, wenn der Schluss in die Nähe kommt (pruefen): Das Abtasten kostet Zeit und soll das Laden oben nicht bremsen */
    loBild.onload = function () { sign.bild = loBild; planePruefen(); };
    loBild.src = loQuelle ? loQuelle.getAttribute('src') : '/assets/img/lo-navy.webp';
  }
  if (knopf && textSpalte) {
    pfeil = new Pfeil(knopf, textSpalte, document.querySelector('.pa-bild-schluss'));
    pfeil.platz();
    if (!sign || sign.zustand === 'fertig') { PK.einmal('pfeil'); pfeil.zustand = 'fertig'; }
  }
  /* Pfeil kurz nach der Unterschrift; mit „Bewegung aus“ (auch mitten im Schreiben eingeschaltet) sofort fertig */
  if (sign) sign.danach = function () {
    function los() { if (pfeil) { pfeil.bau(); pfeil.los(); } }
    if (PK.still()) los(); else setTimeout(los, 220);
  };

  /* ---------------------------------------------------------------- Wahl der Betriebsart und Schritte des Ablaufs
     wahl = die hervorgehobene Zeile (am Computer per Zeigen oder Tastatur, am Handy die Zeile in der Lesezeile).
     gewaehlt = nur eine echte Wahl: Zeigen mit bewegter Maus oder Tastaturfokus. Nur sie erscheint bei Schritt 01 („Du erzählst mir von
     deinem Betrieb.“); ohne echte Wahl (am Handy also immer) steht dort das Gespräch. Zeilen, die beim Scrollen unter der stillstehenden
     Maus durchlaufen, zählen nicht als Wahl. */
  var zeilen = [].slice.call(document.querySelectorAll('.pa-arten a')), stufen = [].slice.call(document.querySelectorAll('.pa-schritte li'));
  var wahl = 'praxis', gewaehlt = null, schritt = 0, passiert = stufen.map(function () { return false; }), kandidat = null, wahlTimer = 0, anfang = true;
  function motivJetzt() { return schritt >= 3 ? 'fertig' : schritt === 2 ? 'entwurf' : schritt === 1 ? 'sym:' + (gewaehlt || 'gespraech') : 'sym:' + wahl; }
  function markiere() { zeilen.forEach(function (a) { a.classList.toggle('an', a.getAttribute('data-form') === wahl); }); }
  function waehle(form, echt, kurz) {
    if (!form) return;
    var vorher = motivJetzt();
    if (echt) gewaehlt = form;
    if (form !== wahl) { wahl = form; markiere(); }
    if (platte && motivJetzt() !== vorher) platte.setze(motivJetzt(), false, kurz);
  }
  /* Computer: Zeigen (kurz verweilen) oder Tastaturfokus. Kein automatischer Wechsel.
     Prüfrunde 30.11.: Nur eine wirklich bewegte Maus wählt. Laufen beim Scrollen mit dem Mausrad Zeilen unter der ruhenden Maus durch,
     bleibt die Platte, wie sie ist (vorher wechselte sie dabei Zeile für Zeile). Bewegt man die Maus danach in einer Zeile, gilt sie. */
  var mausZeit = -1e9, mausX = NaN, mausY = NaN;
  window.addEventListener('pointermove', function (e) {
    if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    if (e.clientX !== mausX || e.clientY !== mausY) { mausX = e.clientX; mausY = e.clientY; mausZeit = zeit(); }
  }, { passive: true, capture: true });
  var zeigeZeile = null;
  zeilen.forEach(function (a) {
    function zeigen(e) {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      if (zeit() - mausZeit > 120) return;   /* die Maus ruht: Zeile kam nur durchs Scrollen darunter */
      var f = a.getAttribute('data-form');
      if ((f === wahl && f === gewaehlt) || zeigeZeile === a) return;   /* schon gewählt oder gleich dran */
      clearTimeout(wahlTimer); kandidat = null; zeigeZeile = a;
      wahlTimer = setTimeout(function () { zeigeZeile = null; waehle(f, true); }, 70);
    }
    a.addEventListener('pointerenter', zeigen);
    a.addEventListener('pointermove', zeigen);
    a.addEventListener('pointerleave', function () { if (zeigeZeile === a) { clearTimeout(wahlTimer); zeigeZeile = null; } });
    a.addEventListener('focus', function () { clearTimeout(wahlTimer); kandidat = null; zeigeZeile = null; waehle(a.getAttribute('data-form'), true); });
  });
  markiere();

  function signBauen() { if (!sign || sign.gebaut || !sign.bild) return; sign.gebaut = true; sign.bau(); sign.zeichne(); planePruefen(); }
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
    /* Handy (ohne Maus): die Zeile, die der Lesezeile am nächsten ist, wählt; mit etwas Spielraum. Gewechselt wird erst, wenn das Scrollen
       etwa 250 ms ruht (jedes Scrollen setzt die Frist neu), dann mit der kurzen Welle: Beim Lesen der Liste steht oben nie ein Mischbild. */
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
      clearTimeout(wahlTimer); kandidat = neu;
      if (neu) wahlTimer = setTimeout(function () { kandidat = null; waehle(neu, false, true); }, 250);
    }
    /* Unterschrift: erst bauen, wenn der Schluss in die Nähe kommt (in einer Pause, nicht mitten im Scrollen); ist das Feld schon fast zu sehen,
       sofort. Schreiben, sobald das Feld gut zu sehen ist. */
    if (sign && sign.bild && !sign.gebaut) {
      var sn = sign.c.getBoundingClientRect();
      if (sn.height && sn.top < vh * 1.2 && sn.bottom > -vh) signBauen();
      else if (sn.height && sn.top < vh * 3 && sn.bottom > -vh * 2 && !sign.bauPlan) {
        sign.bauPlan = true;
        if (window.requestIdleCallback) requestIdleCallback(signBauen, { timeout: 400 }); else setTimeout(signBauen, 60);
      }
    }
    if (sign && sign.zustand === 'warten' && sign.n) {
      var sb = sign.c.getBoundingClientRect();
      if (sb.height && sb.top + sb.height * .5 < vh * .76 && sb.bottom > 0) sign.los();
    }
    anfang = false;
  }

  /* ---------------------------------------------------------------- Größe, Sichtbarkeit, Schalter, verdeckter Tab */
  var bauGeplant = false;
  function planeBau() {
    if (bauGeplant) return; bauGeplant = true;
    requestAnimationFrame(function () {
      bauGeplant = false;
      /* Prüfrunde 30.11.: Beim Laden kostete der Aufbau aller Felder in einem Bild über 30 ms. Sichtbare Felder kommen sofort, Felder außerhalb
         des Fensters nur, solange in diesem Bild noch Zeit ist, sonst im nächsten. */
      var t0 = zeit(), rest = false;
      alle.forEach(function (r) {
        if (!r.neuBauen) return;
        if (zeit() - t0 > 6 && !imBild(r.c)) { rest = true; return; }
        r.neuBauen = false; r.bau();
      });
      if (sign && sign.neuBauen) { sign.neuBauen = false; if (sign.gebaut) { sign.bau(); sign.zeichne(); } }
      if (pfeil && pfeil.neuBauen) { pfeil.neuBauen = false; if (pfeil.zustand !== 'warten') { pfeil.bau(); pfeil.zeichne(); } else pfeil.platz(); }
      pruefen(); wecken();
      if (rest) planeBau();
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
    /* Markenmoment: Ändert sich die Breite, steht das Logo sofort fertig da (die iOS-Leiste ändert nur die Höhe) */
    if (flug && flug.zustand !== 'aus' && window.innerWidth !== flug.breite) flug.ende();
    /* ebenso die Unterschrift: Die Flugfläche liegt in Seitenkoordinaten, bei neuer Breite stimmt sie nicht mehr */
    if (sign && sign.zustand === 'laeuft' && window.innerWidth !== sign.breite) sign.beenden();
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
      if (flug) flug.ende(); else if (logoPlan) logoFertig();
      alle.forEach(function (r) { r.fertig(); });
      if (sign && sign.zustand === 'laeuft') sign.beenden();
      if (pfeil && pfeil.zustand === 'laeuft') { pfeil.zustand = 'fertig'; pfeil.zwang = true; }
    }
    if (kon !== warKontrast) {
      alle.forEach(function (r) { if (r.g) { r.farbe = getComputedStyle(r.c).color; r.zwang = true; } });
      [sign, pfeil].forEach(function (o) { if (o && o.g) { o.farbe = getComputedStyle(o.c).color; o.zwang = true; } });
      if (sign && sign.og) sign.ofarbe = sign.farbe;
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
    if (flug && flug.zustand === 'laeuft') flug.start += dt;
    wecken();
  });
  /* Schrift geladen: § neu abtasten, Pfeil neu ausrichten; danach die übrigen Motive in Ruhe vorrechnen (und das Foto für Schritt 03 laden) */
  function vorrechnen() {
    if (!platte) return;
    fotoLaden();
    var liste = ['sym:psychotherapie', 'sym:physio', 'sym:kanzlei', 'sym:handwerk', 'sym:restaurant', 'sym:sonstiges', 'sym:gespraech', 'entwurf', 'fertig', 'sym:praxis'], i = 0, versuche = 0;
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
