/* Gemeinsame Bausteine der Pünktchen-Konzepte (interne Testseiten /entwurf-punkte-…/), Lumen 28.11.2026, Runde 3.
   window.PK bietet:
     still()                 true bei „Bewegung aus“ oder „Große Schrift“
     klemme, weich, glocke   kleine Rechenhilfen
     leinwand(c, w, h)       Canvas scharf für das Gerät einrichten, gibt den 2D-Kontext zurück
     ladeLo(cb)              die Initialen „lo“ als Punktliste [x, y, t] (x, y um 0 zentriert in Logo-Breiten, t = Stelle in Schreibrichtung 0…1)
     punkte(zeichne, stufe)  Form aus einer Zeichenfunktion (300 × 300) als Punktliste [x, y, stufe] (x, y von -0.5 bis 0.5)
     misch(liste)            Liste zufällig mischen
     Z                       Zeichenfunktionen der Formen (Website-Stufen, Symbole der Betriebsarten, „0 €“)
     schriftBereit(cb)       ruft cb, sobald die Schrift „Instrument Serif“ geladen ist (für § und „0 €“)
     schreiber(canvas, opt)  Punkte schreiben die Initialen einmal in Schreibrichtung; sie bleiben stehen
     kopfLogo()              das Logo in der Kopfleiste baut sich beim Laden einmal aus Punkten auf
     pfeil(knopf, opt)       ein von Hand gezogener Pfeil aus Punkten zeigt auf einen Knopf; einmal gezeichnet, bleibt er
     einmal(name)            true nur beim ersten Mal je Seite und Besuch (sessionStorage); Logo, Unterschrift (opt.einmal) und Pfeil nutzen das
   Farben kommen immer aus CSS (color des jeweiligen Elements). */
(function () {
  'use strict';
  var html = document.documentElement, PK = window.PK = {};
  PK.still = function () { return html.classList.contains('ruhig') || html.classList.contains('gross-schrift'); };
  PK.klemme = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  PK.weich = function (v) { return v * v * (3 - 2 * v); };
  PK.glocke = function () { return (Math.random() + Math.random() + Math.random() - 1.5) / 1.5; };
  PK.handy = window.innerWidth < 700;
  PK.feineMaus = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
  PK.leinwand = function (c, w, h) {
    var d = Math.min(window.devicePixelRatio || 1, 2); c.width = Math.round(w * d); c.height = Math.round(h * d);
    var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return g;
  };
  var klemme = PK.klemme;
  /* einmal(name): true beim ersten Mal in diesem Besuch (je Seite), danach false. Leon: nichts darf beim Wiederkommen neu starten. */
  PK.einmal = function (name, nurPruefen) {
    var k = 'pk:' + location.pathname + ':' + name;
    try { if (sessionStorage.getItem(k)) return false; if (!nurPruefen) sessionStorage.setItem(k, '1'); } catch (e) {}
    return true;
  };

  /* ---------------------------------------------------------------- die Initialen „lo“ in Schreibrichtung
     WEG ist der Linienzug, den der Stift im Logo (199 × 160 Bildpunkte) nimmt; SPRUNG = Stift abgesetzt (zwischen l und o). */
  var WEG = [[2, 146], [25, 134], [47, 116], [72, 78], [98, 40], [111, 14], [104, 3], [86, 12], [68, 38], [52, 65], [40, 95], [31, 122], [35, 143], [50, 152], [66, 147], [82, 130],
    [97, 108], [115, 93], [135, 90], [150, 100], [153, 118], [143, 138], [122, 151], [104, 147], [94, 130], [100, 110], [156, 108], [172, 113], [186, 108], [197, 100]], SPRUNG = 25;
  PK.WEG = WEG;
  var LO = null, loWart = [];
  PK.ladeLo = function (cb) {
    if (LO) { cb(LO); return; }
    loWart.push(cb); if (loWart.length > 1) return;
    var b = new Image();
    b.onload = function () {
      var c = document.createElement('canvas'); c.width = 199; c.height = 160;
      var g = c.getContext('2d'); g.drawImage(b, 0, 0, 199, 160);
      var d = g.getImageData(0, 0, 199, 160).data, l = [], seg = [], ges = 0, i;
      for (i = 0; i < WEG.length - 1; i++) { var L = i === SPRUNG ? 0 : Math.hypot(WEG[i + 1][0] - WEG[i][0], WEG[i + 1][1] - WEG[i][1]); seg.push([ges, L]); ges += L; }
      for (var y = 0; y < 160; y++) for (var x = 0; x < 199; x++) if (d[(y * 199 + x) * 4 + 3] > 110) {
        var best = 1e9, t = 0;
        for (i = 0; i < seg.length; i++) {
          if (i === SPRUNG) continue;
          var a = WEG[i], e = WEG[i + 1], dx = e[0] - a[0], dy = e[1] - a[1], q = klemme(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy)), ex = a[0] + dx * q - x, ey = a[1] + dy * q - y, dd = ex * ex + ey * ey;
          if (dd < best) { best = dd; t = (seg[i][0] + seg[i][1] * q) / ges; }
        }
        l.push([x / 199 - .5, (y - 80) / 199, t]);
      }
      l.sort(function (p, q) { return p[2] - q[2]; });
      LO = l; loWart.forEach(function (f) { f(l); });
    };
    b.src = '/assets/img/lo-weiss.webp';
  };

  /* ---------------------------------------------------------------- Formen */
  PK.punkte = function (zeichne, stufe, fein) {
    var f = fein || 1, m = 300 * f, o = document.createElement('canvas'); o.width = o.height = m;
    var k = o.getContext('2d'); k.scale(f, f); k.fillStyle = k.strokeStyle = '#fff'; k.lineCap = k.lineJoin = 'round';
    zeichne(k);
    var d = k.getImageData(0, 0, m, m).data, l = [];
    for (var y = 0; y < m; y += 2) for (var x = 0; x < m; x += 2) if (d[(y * m + x) * 4 + 3] > 120) l.push([x / m - .5, y / m - .5, stufe || 0]);
    return l.length ? l : [[0, 0, stufe || 0]];
  };
  PK.misch = function (l) { for (var n = l.length - 1; n > 0; n--) { var j = Math.random() * (n + 1) | 0, t = l[n]; l[n] = l[j]; l[j] = t; } return l; };
  function rund(k, a, b, w, h, r) { k.beginPath(); if (k.roundRect) k.roundRect(a, b, w, h, r); else k.rect(a, b, w, h); }
  PK.rund = rund;
  var SERIF = '"Instrument Serif", Georgia, serif';
  function zeichen(z, px, dy) { return function (k) { k.font = '400 ' + px + 'px ' + SERIF; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(z, 150, 150 + dy); }; }
  /* Alle Zeichenfunktionen arbeiten auf einer Fläche von 300 × 300. */
  PK.Z = {
    /* Website-Skizze in sechs Stufen */
    rahmen: function (k) { k.lineWidth = 7; rund(k, 20, 45, 260, 210, 18); k.stroke(); },
    leiste: function (k) { k.fillRect(20, 85, 260, 6); [40, 62, 84].forEach(function (x) { k.beginPath(); k.arc(x, 66, 6, 0, 7); k.fill(); }); },
    ueberschrift: function (k) { k.fillRect(45, 112, 130, 18); },
    text: function (k) { k.fillRect(45, 145, 90, 8); k.fillRect(45, 163, 110, 8); },
    knopf: function (k) { rund(k, 45, 192, 76, 28, 14); k.fill(); },
    bild: function (k) { rund(k, 195, 112, 62, 108, 10); k.fill(); },
    /* Betriebsarten */
    praxis: function (k) { rund(k, 112, 40, 76, 220, 18); k.fill(); rund(k, 40, 112, 220, 76, 18); k.fill(); },
    psychotherapie: function (k) {
      rund(k, 30, 50, 240, 150, 34); k.fill(); k.beginPath(); k.moveTo(80, 195); k.lineTo(70, 255); k.lineTo(140, 198); k.fill();
      k.globalCompositeOperation = 'destination-out'; [100, 150, 200].forEach(function (x) { k.beginPath(); k.arc(x, 125, 13, 0, 7); k.fill(); }); k.globalCompositeOperation = 'source-over';
    },
    kanzlei: zeichen('\u00a7', 290, 6),
    handwerk: function (k) { k.save(); k.translate(150, 158); k.rotate(.72); k.scale(.84, .84); rund(k, -17, -70, 34, 205, 10); k.fill(); rund(k, -88, -128, 176, 66, 12); k.fill(); k.fillRect(-116, -110, 30, 30); k.restore(); },
    restaurant: function (k) {
      [70, 94, 118].forEach(function (x) { rund(k, x, 30, 12, 92, 6); k.fill(); }); rund(k, 70, 104, 60, 40, 18); k.fill(); rund(k, 91, 130, 18, 142, 9); k.fill();
      k.beginPath(); k.moveTo(196, 28); k.quadraticCurveTo(246, 80, 232, 168); k.lineTo(196, 168); k.closePath(); k.fill(); rund(k, 196, 160, 20, 112, 9); k.fill();
    },
    /* „Etwas anderes“: Rakete, schräg nach oben rechts (Aufbruch: „Los geht's“) */
    rakete: function (k) {
      k.save(); k.translate(150, 152); k.rotate(.62);
      k.beginPath(); k.moveTo(0, -122); k.bezierCurveTo(44, -86, 46, -20, 38, 52); k.lineTo(-38, 52); k.bezierCurveTo(-46, -20, -44, -86, 0, -122); k.closePath(); k.fill();
      k.beginPath(); k.moveTo(-36, 8); k.lineTo(-74, 64); k.lineTo(-36, 50); k.closePath(); k.fill();
      k.beginPath(); k.moveTo(36, 8); k.lineTo(74, 64); k.lineTo(36, 50); k.closePath(); k.fill();
      k.beginPath(); k.moveTo(-22, 62); k.quadraticCurveTo(0, 128, 22, 62); k.closePath(); k.fill();
      k.globalCompositeOperation = 'destination-out'; k.beginPath(); k.arc(0, -42, 15, 0, 7); k.fill(); k.fillRect(-40, 52, 80, 6);
      k.restore(); k.globalCompositeOperation = 'source-over';
    },
    /* Alternative für „Etwas anderes“: Glühbirne (deine Idee) */
    idee: function (k) {
      k.beginPath(); k.arc(150, 118, 78, Math.PI * .78, Math.PI * 2.22); k.lineTo(180, 214); k.lineTo(120, 214); k.closePath(); k.fill();
      rund(k, 118, 222, 64, 12, 6); k.fill(); rund(k, 122, 240, 56, 12, 6); k.fill(); rund(k, 132, 258, 36, 10, 5); k.fill();
      k.lineWidth = 9; [[-1.9, 120], [-1.2, 122], [-.5, 120], [-2.6, 118], [.2, 118]].forEach(function (s) { var a = s[0], r = s[1]; k.beginPath(); k.moveTo(150 + Math.cos(a) * r, 118 + Math.sin(a) * r); k.lineTo(150 + Math.cos(a) * (r + 22), 118 + Math.sin(a) * (r + 22)); k.stroke(); });
      k.globalCompositeOperation = 'destination-out'; k.lineWidth = 7; k.beginPath(); k.moveTo(134, 212); k.lineTo(134, 160); k.lineTo(150, 176); k.lineTo(166, 160); k.lineTo(166, 212); k.stroke(); k.globalCompositeOperation = 'source-over';
    },
    null: zeichen('0 \u20ac', 190, 10),
    /* Physio: ein Mensch in Bewegung (Arme hoch, Schritt), als kräftige Linie */
    physio: function (k) {
      k.lineWidth = 22; k.lineCap = k.lineJoin = 'round';
      k.beginPath(); k.arc(150, 50, 25, 0, 7); k.fill();
      k.beginPath(); k.moveTo(150, 96); k.quadraticCurveTo(156, 140, 150, 176); k.stroke();
      k.beginPath(); k.moveTo(96, 46); k.quadraticCurveTo(118, 96, 150, 104); k.quadraticCurveTo(182, 96, 204, 46); k.stroke();
      k.beginPath(); k.moveTo(150, 176); k.lineTo(112, 214); k.lineTo(124, 262); k.stroke();
      k.beginPath(); k.moveTo(150, 176); k.lineTo(190, 260); k.stroke();
    },
    /* „Etwas anderes“: Handschlag als Linienzeichnung („wir schaffen das zusammen“).
       Linienführung nach dem Symbol „handshake“ aus Lucide (lucide.dev, ISC-Lizenz), auf 300 × 300 vergrößert. */
    handschlag: function (k) {
      if (typeof Path2D === 'undefined') return;
      k.save(); k.translate(6, 12); k.scale(12, 12); k.lineWidth = 1.9; k.lineCap = k.lineJoin = 'round';
      ['m11 17 2 2a1 1 0 1 0 3-3', 'm14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4',
        'm21 3 1 11h-2', 'M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3', 'M3 4h8'].forEach(function (d) { k.stroke(new Path2D(d)); });
      k.restore();
    }
  };
  PK.Z.sonstiges = PK.Z.handschlag;
  PK.schriftBereit = function (cb) { cb(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(cb); };

  /* ---------------------------------------------------------------- Schreiber: die Unterschrift „lo“ aus Punkten
     opt: n (Punktzahl, sonst aus der Größe), rand (Abstand zum Rand), dauer (ms), punkt (Größe), streu (wie weit die Punkte anfliegen),
          atem (leichtes Atmen), radius + kraft (Maus schiebt Punkte weg), alpha, danach (wird einmal gerufen, wenn fertig geschrieben)
     Rückgabe: sichtbar(true) schreibt beim ersten Mal und läuft danach nur weiter; sichtbar(false) hält an, ohne etwas zu löschen. */
  PK.schreiber = function (c, opt) {
    var g, W = 0, H = 0, P = [], lo = null, start = 0, an = false, lauf = false, fertig = false, maus = { x: -999, y: -999 }, punkt = 1.8, ton = '#10213a', regung = 0,
      ende = 1 + 300 / opt.dauer;   // ab hier steht jeder Punkt voll und fest
    /* Lumen 30.11.: neu vermessen nur bei echter Größenänderung (die iOS-Leiste ändert nichts); neue Punkte stehen sofort an ihrem Platz
       (vorher flogen sie nach jedem resize sichtbar aus der Ecke oben links an). */
    function mass() {
      var r = c.getBoundingClientRect(); if (!r.width || !lo) return;
      if (P.length && Math.abs(r.width - W) < 1 && Math.abs(r.height - H) < 1) return;
      W = r.width; H = r.height;
      g = PK.leinwand(c, W, H); ton = getComputedStyle(c).color;
      var s = Math.min(W - opt.rand * 2, (H - opt.rand * 2) * 199 / 160), n = opt.n || Math.max(600, Math.min(9500, Math.round(s * s / 62)));
      punkt = opt.punkt || (s > 560 ? 2.3 : 1.8); P = [];
      for (var i = 0; i < n; i++) {
        var q = lo[Math.min(lo.length - 1, (i + Math.random()) / n * lo.length | 0)], hx = W / 2 + (q[0] + (Math.random() - .5) / 199) * s, hy = H / 2 + (q[1] + (Math.random() - .5) / 199) * s;
        P.push({ u: q[2], hx: hx, hy: hy, x: hx, y: hy, ox: (Math.random() - .5) * opt.streu, oy: (Math.random() - .7) * opt.streu, w: Math.random() * 6.28 });
      }
      wecke();
    }
    function wecke() { if (an && !lauf && g && start) { lauf = true; requestAnimationFrame(bild); } }
    /* Die Schleife schläft, sobald alles steht: ohne Atmen und Maus gleich nach dem Schreiben, sonst 4 s nach der letzten Regung.
       Eine Maus in der Nähe weckt sie wieder. */
    function bild(jetzt) {
      if (!an || !g) { lauf = false; return; }
      g.clearRect(0, 0, W, H);
      var ruhig = PK.still(), p = ruhig ? 9 : (jetzt - start) / opt.dauer, zeit = jetzt / 1000, grund = opt.alpha || 1;
      g.fillStyle = ton; g.globalAlpha = grund;
      for (var i = 0; i < P.length; i++) {
        var q = P[i], k = klemme((p - q.u) * opt.dauer / 260);
        if (k <= 0) continue;
        var e = 1 - (1 - k) * (1 - k), atem = ruhig ? 0 : opt.atem, tx = q.hx + q.ox * (1 - e) + Math.cos(q.w + zeit) * atem, ty = q.hy + q.oy * (1 - e) + Math.sin(q.w * 2 + zeit * 1.2) * atem;
        if (!ruhig && opt.radius) { var dx = tx - maus.x, dy = ty - maus.y, d = dx * dx + dy * dy; if (d < opt.radius) { var f = (1 - d / opt.radius) * opt.kraft / Math.sqrt(d + 1); tx += dx * f; ty += dy * f; } }
        if (k < 1 || ruhig) { q.x = tx; q.y = ty; g.globalAlpha = grund * k; } else { q.x += (tx - q.x) * .16; q.y += (ty - q.y) * .16; }
        g.fillRect(q.x, q.y, punkt, punkt);
        if (k < 1) g.globalAlpha = grund;
      }
      g.globalAlpha = 1;
      if (!fertig && p > 1.25) { fertig = true; regung = jetzt; if (opt.danach) opt.danach(); }
      if (p > ende && (ruhig || (!opt.atem && !opt.radius) || jetzt - regung > 4000)) { lauf = false; return; }
      requestAnimationFrame(bild);
    }
    PK.ladeLo(function (l) { lo = l; mass(); if (opt.bereit) opt.bereit(); });
    window.addEventListener('resize', mass);
    if (opt.radius) window.addEventListener('pointermove', function (e) {
      if (!an || !W) return;
      var r = c.getBoundingClientRect(), nah = Math.sqrt(opt.radius) + 40;
      maus.x = e.clientX - r.left; maus.y = e.clientY - r.top;
      if (maus.x > -nah && maus.x < W + nah && maus.y > -nah && maus.y < H + nah) { regung = performance.now(); wecke(); }
    }, { passive: true });
    return {
      sichtbar: function (v) {
        if (!v) { an = false; lauf = false; return; }
        an = true;
        if (!P.length) mass();
        if (!start) { start = (opt.einmal && !PK.einmal(opt.einmal)) ? -1e7 : performance.now(); regung = performance.now(); }
        wecke();
      },
      halt: function () { an = false; lauf = false; if (g) g.clearRect(0, 0, W, H); },
      fertig: function () { return fertig; }
    };
  };

  /* ---------------------------------------------------------------- Logo in der Kopfleiste: baut sich einmal aus Punkten auf */
  PK.logoBild = function () { return [].filter.call(document.querySelectorAll('.kopf .marke img'), function (b) { return b.offsetWidth > 0; })[0]; };
  PK.kopfLogo = function (opt) {
    opt = opt || {};
    var b = PK.logoBild(), wartet = document.querySelector('.kopf .marke.pk-wartet');
    function frei() { if (wartet) wartet.classList.remove('pk-wartet'); }   /* Logo war vom ersten Bild an verborgen (LOGO_WARTET) */
    if (!b || PK.still() || !PK.einmal('logo')) { frei(); if (opt.danach) opt.danach(); return; }
    var marke = b.parentNode, cv = document.createElement('canvas'), kopf;
    cv.className = 'pk-logo'; cv.setAttribute('aria-hidden', 'true');
    /* Lumen 30.11.: Lage aus den echten Rahmen messen, nachdem die Marke Bezugsrahmen ist (vorher zählte der Innenabstand der Kopfleiste
       doppelt: die Punkte schrieben das lo rund 60 px zu weit rechts und 25 px zu tief, dann sprang das Logo) */
    var ms = getComputedStyle(marke);
    if (ms.position === 'static') marke.style.position = 'relative';
    var rb = b.getBoundingClientRect(), rm = marke.getBoundingClientRect(),
      links = rb.left - rm.left - (parseFloat(ms.borderLeftWidth) || 0) - 8, oben = rb.top - rm.top - (parseFloat(ms.borderTopWidth) || 0) - 8;
    cv.style.cssText = 'position:absolute;pointer-events:none;left:' + links + 'px;top:' + oben + 'px;width:' + (rb.width + 16) + 'px;height:' + (rb.height + 16) + 'px;color:' + ms.color;
    marke.appendChild(cv);
    kopf = PK.schreiber(cv, { n: 640, rand: 8, dauer: opt.dauer || 1000, punkt: 1.25, streu: 14, atem: 0,
      bereit: function () { b.style.opacity = 0; frei(); setTimeout(function () { kopf.sichtbar(true); }, opt.warte || 350); },
      danach: function () { b.style.transition = cv.style.transition = 'opacity .45s'; b.style.opacity = 1; cv.style.opacity = 0; setTimeout(function () { kopf.halt(); cv.remove(); b.style.transition = ''; if (opt.danach) opt.danach(); }, 500); } });
  };

  /* ---------------------------------------------------------------- Pfeil aus Punkten auf einen Knopf
     Wie mit dem Stift gezogen: ein Bogen von oben rechts, dann die Spitze. pfeil(knopf).los() zeichnet ihn einmal; er bleibt stehen.
     Farbe = CSS color von opt.farbeVon (sonst Elternelement des Knopfs).
     Lumen 30.11.: Jeder Pfeil hat eine eigene kleine Fläche im Dokument (scrollt mit der Seite mit). Ist er fertig gezeichnet, schläft sie;
     neu gelegt wird nur, wenn sich die Seite in der Größe ändert. Vorher lag eine feste Fläche über dem ganzen Fenster und zeichnete in jedem Bild neu. */
  var pfeile = [], pfeilPlan = 0;
  function pfeileNeu() { if (pfeilPlan) return; pfeilPlan = requestAnimationFrame(function () { pfeilPlan = 0; pfeile.forEach(function (f) { f(); }); }); }
  window.addEventListener('resize', pfeileNeu);
  window.addEventListener('load', pfeileNeu);
  if (window.ResizeObserver) new ResizeObserver(pfeileNeu).observe(document.documentElement);
  PK.pfeil = function (knopf, opt) {
    opt = opt || {};
    var P = [], start = 0, dauer = 0, farbe = getComputedStyle(opt.farbeVon || knopf.parentNode).color, tx = 0, ty = 0,
      c = null, g = null, o = null, bw = 0, bh = 0, lauf = false, lage = '';
    function geo(r, W) {
      var L = [], s, e, n, my = r.top + r.height / 2, tip, p0, cp, h1, h2;
      if (r.right + 160 < W) { tip = [r.right + 16, my]; p0 = [r.right + 132, r.top - 44]; cp = [r.right + 138, my + 24]; h1 = [tip[0] + 23, tip[1] - 15]; h2 = [tip[0] + 22, tip[1] + 16]; }
      else { tip = [r.left + r.width * .5, r.top - 12]; p0 = [r.left + r.width * .84, r.top - 76]; cp = [r.left + r.width * .44, r.top - 80]; h1 = [tip[0] - 16, tip[1] - 16]; h2 = [tip[0] + 15, tip[1] - 18]; }
      for (n = 0; n <= 20; n++) { s = n / 20; e = 1 - s; L.push([e * e * p0[0] + 2 * e * s * cp[0] + s * s * tip[0], e * e * p0[1] + 2 * e * s * cp[1] + s * s * tip[1], n ? 1 : 0]); }
      L.push([h1[0], h1[1], 0], [tip[0], tip[1], 1], [h2[0], h2[1], 1]);
      var cum = [0]; for (n = 1; n < L.length; n++) cum.push(cum[n - 1] + (L[n][2] ? Math.hypot(L[n][0] - L[n - 1][0], L[n][1] - L[n - 1][1]) : 0));
      return { L: L, cum: cum, ges: cum[L.length - 1] };
    }
    function ort(o, q) {
      var z = q.u * o.ges, L = o.L, n = 1;
      while (n < L.length - 1 && (!L[n][2] || o.cum[n] < z)) n++;
      var a = L[n - 1], b = L[n], t = (z - o.cum[n - 1]) / ((o.cum[n] - o.cum[n - 1]) || 1);
      tx = a[0] + (b[0] - a[0]) * t + q.j1 * 1.7; ty = a[1] + (b[1] - a[1]) * t + q.j2 * 1.7;
    }
    /* Fläche an den Knopf legen: so groß wie der Pfeil plus Rand, in Dokument-Koordinaten. false, solange der Knopf nicht zu sehen ist. */
    function lege() {
      var r = knopf.getBoundingClientRect(), W = document.documentElement.clientWidth;
      if (!r.width) return false;
      var jetzt = Math.round(r.left + window.pageXOffset) + ',' + Math.round(r.top + window.pageYOffset) + ',' + Math.round(r.width) + ',' + Math.round(r.height) + ',' + W;
      if (jetzt === lage && g) return true;
      lage = jetzt;
      var neu = geo(r, W), x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, i;
      for (i = 0; i < neu.L.length; i++) { x0 = Math.min(x0, neu.L[i][0]); y0 = Math.min(y0, neu.L[i][1]); x1 = Math.max(x1, neu.L[i][0]); y1 = Math.max(y1, neu.L[i][1]); }
      x0 = Math.floor(x0 - 24); y0 = Math.floor(y0 - 24); x1 = Math.ceil(x1 + 24); y1 = Math.ceil(y1 + 24);
      for (i = 0; i < neu.L.length; i++) { neu.L[i][0] -= x0; neu.L[i][1] -= y0; }
      o = neu;
      if (!c) { c = document.createElement('canvas'); c.className = 'pk-pfeil'; c.setAttribute('aria-hidden', 'true'); c.style.cssText = 'position:absolute;left:0;top:0;z-index:25;pointer-events:none'; document.body.appendChild(c); }
      c.style.left = '0px'; c.style.top = '0px';
      var n = c.getBoundingClientRect();   // Ursprung des umgebenden Blocks
      c.style.left = (x0 - n.left) + 'px'; c.style.top = (y0 - n.top) + 'px';
      if (x1 - x0 !== bw || y1 - y0 !== bh || !g) { bw = x1 - x0; bh = y1 - y0; c.style.width = bw + 'px'; c.style.height = bh + 'px'; g = PK.leinwand(c, bw, bh); }
      return true;
    }
    function male(jetzt) {
      if (!P.length) { var anz = 300; dauer = 380 + o.ges * 1.3; for (var m = 0; m < anz; m++) P.push({ u: m / anz, j1: PK.glocke(), j2: PK.glocke(), ox: (Math.random() - .5) * 12, oy: (Math.random() - .7) * 12 }); }
      var p = PK.still() ? 9 : (jetzt - start) / dauer, ruht = p > 1.4, n, q;
      g.clearRect(0, 0, bw, bh); g.fillStyle = farbe;
      for (n = 0; n < P.length; n++) {
        q = P[n]; ort(o, q);
        if (ruht) { g.fillRect(tx, ty, 2, 2); continue; }
        var k = klemme((p - q.u) * dauer / 200);
        if (k <= 0) continue;
        var e = 1 - (1 - k) * (1 - k);
        g.globalAlpha = k; g.fillRect(tx + q.ox * (1 - e), ty + q.oy * (1 - e), 2, 2);
      }
      g.globalAlpha = 1;
      return ruht;
    }
    function bild(jetzt) {
      if (!lege()) { lauf = false; return; }   // während des Zeichnens folgt der Pfeil dem Knopf, falls der sich noch bewegt
      if (male(jetzt)) { lauf = false; return; }
      requestAnimationFrame(bild);
    }
    function wecke() { if (start && !lauf && lege()) { lauf = true; requestAnimationFrame(bild); } }
    pfeile.push(function () { if (!start || lauf) return; var vor = lage; if (lege() && lage !== vor) wecke(); });   // läuft er noch, folgt er von selbst
    return {
      los: function () { if (!start) { start = (opt.einmal && !PK.einmal(opt.einmal)) ? -1e7 : performance.now(); wecke(); } },
      farbe: function (f) { farbe = f; if (!lauf) { lage = ''; wecke(); } }
    };
  };
})();
