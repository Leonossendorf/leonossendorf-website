/* Klangwerk, Versuch 4 „Hör-Logo“ (/klangwerk/hoerlogo/), Schritt Seite, 13.12.2026.
   Ein weißer Strahl trifft ein Prisma: EIN Schlag, dann lösen sich die Töne, jeder Strahl leuchtet genau mit seinem Ton (KW.zeichneZu).
   Klänge und Zeiten kommen aus /assets/klang/hoerlogo/partitur.json (tools/klangwerk/hoerlogo_musik.py), nichts ist hier abgetippt.
   Prüf-Schnittstelle: window.HL (licht, logos, stand(), spiele(), familie(), laden(), abbruch(), einfrieren). Prüfläufe: tools/klangwerk/hoerlogo_pruefe.py */
(function () {
  'use strict';
  var D = document, W = window, KW = W.KW;
  if (!KW) return;
  var $ = function (s, r) { return (r || D).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || D).querySelectorAll(s)); };
  var ORT = '/assets/klang/hoerlogo/', RUHIG = KW.ruhig, PI2 = Math.PI * 2;
  var cv = $('[data-hl-buehne]'), g = cv && cv.getContext ? cv.getContext('2d') : null;
  var HL = W.HL = { licht: [], logos: [], einfrieren: false, bilder: 0, lange: [], gelaufen: false, getroffen: false, gestartet: false, phase: 'start' };
  if (!g) return;
  var P = null, PLAN = null, puf = {}, RGB = [];
  var klemme = function (x, a, b) { return x < a ? a : x > b ? b : x; };
  function hexRgb(h) { var n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + klemme(a, 0, 1).toFixed(3) + ')'; }
  var WEISS = [255, 255, 255], WARM = [255, 243, 214], TIEFROT = [190, 34, 22];

  /* ---------- Laden ---------- */
  function hole(name) {
    if (Object.prototype.hasOwnProperty.call(puf, name)) return Promise.resolve(puf[name]);
    return KW.lade(ORT + name).then(function (b) { puf[name] = b; return b; }, function () { return null; });
  }
  var partiturP = fetch(ORT + 'partitur.json').then(function (r) { return r.json(); }).then(function (j) {
    P = j; RGB = j.motiv.farben.map(hexRgb); return j;
  });
  var stufe1 = partiturP.then(function (j) { return hole(j.standard); });   /* erster Eindruck: Partitur + c-glas-voll */
  var nachgeladen = false, glasT = null, glasL = null, glasJ = null;
  function ladeRest() {   /* Stufe 2 und 3 aus plan.json, nach dem ersten Logo */
    if (nachgeladen) return; nachgeladen = true;
    fetch(ORT + 'plan.json').then(function (r) { return r.json(); }).then(function (j) {
      PLAN = j;
      var s2 = j.laden[1].dateien, s3 = j.laden[2].dateien.filter(function (n) { return !/^glas/.test(n); });
      return Promise.all(s2.map(hole)).then(function () { return Promise.all(s3.map(hole)); });
    }).then(function () { return fetch(ORT + 'glas.json').then(function (r) { return r.json(); }); }).then(function (j) {
      glasJ = j; baueInstrumente();
    }).catch(function () {});
  }
  function baueInstrumente() {
    if (!glasJ || glasT || !KW.laeuft) return;
    glasT = KW.instrument({ name: 'glas-strahl', proben: glasJ.proben, laut: PLAN.laut_einzeltoene.strahl_antippen, stimmen: 6, ausklang: 0.4 });
    glasT.lade();
    lFilter = KW.ctx.createBiquadFilter(); lFilter.type = 'lowpass'; lFilter.Q.value = 0.5; lFilter.frequency.value = PLAN.laedt.tiefpass_hz.start;
    lGain = KW.ctx.createGain(); lFilter.connect(lGain); lGain.connect(KW.ziel);
    glasL = KW.instrument({ name: 'glas-laden', proben: glasJ.proben, laut: PLAN.laut_einzeltoene.laedt, stimmen: 4, ausklang: 0.3, ziel: lFilter });
    glasL.lade();
  }

  /* ---------- Bühne: Maße und Lage ---------- */
  var B = 1, H = 1, dpr = 1, hoch = false, staub = [], fluss = [], funken = [], ringe = [];
  var zeiger = { x: -999, y: -999, alt: { x: -1, y: -1 } };
  function groesse() {
    B = innerWidth; H = innerHeight; dpr = Math.min(1.5, W.devicePixelRatio || 1); hoch = B <= 820 || B / H < 0.9;
    cv.width = Math.round(B * dpr); cv.height = Math.round(H * dpr);
    var n = hoch ? 220 : 500;
    staub = []; for (var i = 0; i < n; i++) { var w = Math.random() * PI2, v = 3 + Math.random() * 5;
      staub.push({ x: Math.random() * B, y: Math.random() * H, r: 0.6 + Math.random() * 0.8, a: 0.08 + Math.random() * 0.14, vx: Math.cos(w) * v, vy: Math.sin(w) * v, ox: 0, oy: 0 }); }
    if (!fluss.length) for (var k = 0; k < 70; k++) fluss.push({ u: Math.random(), q: (Math.random() - 0.5) * 2.4, a: 0.35 + Math.random() * 0.5 });
  }
  /* p = 0: große Lage (Erleben), p = 1: kleine Lage oben rechts (ab „Was ist ein Hör-Logo?“).
     Gegenprobe: am Handy kürzere Strahlen in der kleinen Lage (0,42 statt 0,6), sonst liefen sie quer durch den Text. */
  function lage(p) {
    var gb = hoch ? { cx: 0.64 * B, cy: 0.26 * H, a: 0.40 * B, qx: 1.05 * B, qy: -0.03 * H, w0: 40, w1: 58 }
                  : { cx: 0.60 * B, cy: 0.36 * H, a: 0.30 * H, qx: 1.02 * B, qy: -0.05 * H, w0: 18, w1: 36 };
    var kl = hoch ? { cx: 0.70 * B, cy: 0.19 * H, s: 0.7, len: 0.42 } : { cx: 0.76 * B, cy: 0.24 * H, s: 0.62, len: 0.55 };
    var s = 1 + (kl.s - 1) * p, cx = gb.cx + (kl.cx - gb.cx) * p, cy = gb.cy + (kl.cy - gb.cy) * p, a = gb.a * s, h = a * Math.sqrt(3) / 2;
    var top = { x: cx, y: cy - h * 2 / 3 }, bl = { x: cx - a / 2, y: cy + h / 3 }, br = { x: cx + a / 2, y: cy + h / 3 };
    var L = { p: p, s: s, a: a, cx: cx, cy: cy, top: top, bl: bl, br: br, len: 1 + (kl.len - 1) * p,
      q: { x: cx + (gb.qx - gb.cx) * s, y: cy + (gb.qy - gb.cy) * s }, er: { x: (top.x + br.x) / 2, y: (top.y + br.y) / 2 }, el: { x: (top.x + bl.x) / 2, y: (top.y + bl.y) / 2 }, dir: [] };
    for (var i = 0; i < 8; i++) { var w = (i < 7 ? gb.w0 + (gb.w1 - gb.w0) * i / 6 : (gb.w0 + gb.w1) / 2) * Math.PI / 180; L.dir.push({ x: -Math.cos(w), y: Math.sin(w) }); }
    return L;
  }
  function randLaenge(o, d) {
    var t = 1e9; if (d.x < 0) t = Math.min(t, -o.x / d.x); if (d.x > 0) t = Math.min(t, (B - o.x) / d.x); if (d.y > 0) t = Math.min(t, (H - o.y) / d.y); if (d.y < 0) t = Math.min(t, -o.y / d.y);
    return t + 6;
  }

  /* ---------- Zustand der Strahlen ---------- */
  var strahl = [];   /* 0..6 Rot bis Violett, 7 = feiner weißer Strahl (Kandidat B, E4) */
  for (var i0 = 0; i0 < 8; i0++) strahl.push({ an: -1, weg: -1, puls: -1, st: 0, kurz: false, flacker: -1, wort: -1, ruhe: 0.35, ph: Math.random() * 6, per: 4 + Math.random() * 2 });
  var stil = 'glas', blitz = { t: -1, c: WEISS }, anlauf = null, getroffenZeit = -1, alleBlitz = -1;
  function zuende(i, zt, st, o) {
    var k = strahl[i]; o = o || {};
    if (k.an < 0 || k.weg >= 0) { k.an = zt; k.weg = -1; }
    k.puls = zt; k.st = st == null ? 0.6 : st; k.kurz = !!o.kurz; if (o.wort) k.wort = zt; if (o.flacker) k.flacker = zt;
    if (!RUHIG && i < 7 && !o.still && RGB[i]) funkenStrahl(i, st);
  }
  function ziehEin(zt) { strahl.forEach(function (k) { if (k.an >= 0 && k.weg < 0) k.weg = zt; }); }
  function schlag(zt, farbe) {
    if (blitz.t === zt) return;
    blitz = { t: zt, c: farbe || WEISS };
    if (!HL.getroffen) { HL.getroffen = true; getroffenZeit = zt; HL.phase = 'moment'; }
    if (!RUHIG) funkenSchlag();
  }

  /* ---------- Funken ---------- */
  var LG = null;   /* Lage des letzten Bildes (für Funken und Treffer) */
  function funkenStrahl(i, st) {
    if (!LG) return; var d = LG.dir[i], n = Math.round(10 + 6 * klemme(st || 0.5, 0, 1)), langsam = stil === 'orchester' ? 0.6 : 1;
    if (stil === 'A') n = 6;
    for (var k = 0; k < n; k++) {
      var w = (Math.random() - 0.5) * 0.08, c = Math.cos(w), s = Math.sin(w), v = (380 + Math.random() * 240) * langsam * LG.s;
      funken.push({ x: LG.el.x, y: LG.el.y, ox: LG.el.x, oy: LG.el.y, weit: randLaenge(LG.el, d) * LG.len * 0.9, vx: (d.x * c - d.y * s) * v, vy: (d.x * s + d.y * c) * v, t: 0, max: 0.6 + Math.random() * 0.4, r: (0.8 + Math.random() * 0.9) * (stil === 'orchester' ? 1.6 : 1), c: RGB[i], zug: 0.6 });
    }
  }
  function funkenSchlag() {
    if (!LG) return; var c = stil === 'orchester' ? WARM : WEISS;
    for (var k = 0; k < 24; k++) {
      var w = Math.random() * PI2, v = (260 + Math.random() * 420) * LG.s * (stil === 'orchester' ? 0.7 : 1);
      funken.push({ x: LG.cx, y: LG.cy, vx: Math.cos(w) * v, vy: Math.sin(w) * v, t: 0, max: 0.5 + Math.random() * 0.5, r: 0.9 + Math.random() * 1.1, c: c, zug: 4 });
    }
  }

  /* ---------- Zeichnen ---------- */
  var pZiel = 0, pS = 0, letzt = 0, zeitZeichnen = 0;
  function keil(o, d, l, w0, w1, c, a0, a1) {
    if (l < 0.5) return;
    var e = { x: o.x + d.x * l, y: o.y + d.y * l }, n = { x: -d.y, y: d.x }, gr = g.createLinearGradient(o.x, o.y, e.x, e.y);
    gr.addColorStop(0, rgba(c, a0)); gr.addColorStop(1, rgba(c, a1));
    g.fillStyle = gr; g.beginPath();
    g.moveTo(o.x + n.x * w0 / 2, o.y + n.y * w0 / 2); g.lineTo(e.x + n.x * w1 / 2, e.y + n.y * w1 / 2);
    g.lineTo(e.x - n.x * w1 / 2, e.y - n.y * w1 / 2); g.lineTo(o.x - n.x * w0 / 2, o.y - n.y * w0 / 2); g.closePath(); g.fill();
  }
  function hell(k, i, jetzt) {
    var atem = RUHIG ? 0 : 0.05 * Math.sin((jetzt + k.ph) * PI2 / k.per);
    var dt = jetzt - k.puls, puls = 0, kopf = 0;
    if (k.puls >= 0 && dt >= -0.02) { dt = Math.max(0, dt); var st = 0.55 + 0.45 * klemme(k.st, 0, 1);
      puls = st * Math.exp(-dt / (k.kurz ? 0.12 : 0.9)); kopf = Math.exp(-dt / (k.kurz ? 0.08 : 0.14)); }
    if (alleBlitz >= 0 && jetzt >= alleBlitz) puls = Math.max(puls, 0.4 * Math.exp(-(jetzt - alleBlitz) / 0.25));
    var ruhe = k.ruhe;
    if (laden && i === 6) ruhe = 0.06;
    var I = ruhe + atem + (1 - ruhe) * puls + 0.6 * kopf * klemme(k.st, 0.3, 1);
    if (k.flacker >= 0 && jetzt - k.flacker < 0.14 && jetzt >= k.flacker) I *= 0.55 + 0.45 * Math.round(Math.random());
    return { I: I, kopf: kopf };
  }
  function zeichne(dt) {
    var jetzt = KW.hoerZeit(), L = lage(pS), sc = L.s;
    LG = L;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, B, H);
    /* Staub: treibt langsam, weicht dem Zeiger aus */
    for (var i = 0; i < staub.length; i++) {
      var s = staub[i];
      if (!RUHIG) { s.x += s.vx * dt; s.y += s.vy * dt; if (s.x < -4) s.x += B + 8; if (s.x > B + 4) s.x -= B + 8; if (s.y < -4) s.y += H + 8; if (s.y > H + 4) s.y -= H + 8;
        var dx = s.x - zeiger.x, dy = s.y - zeiger.y, dd = dx * dx + dy * dy, zx = 0, zy = 0;
        if (dd < 8100) { var d0 = Math.sqrt(dd) || 1, f = (1 - d0 / 90) * 16; zx = dx / d0 * f; zy = dy / d0 * f; }
        s.ox += (zx - s.ox) * Math.min(1, dt * 5); s.oy += (zy - s.oy) * Math.min(1, dt * 5); }
      g.fillStyle = 'rgba(255,255,255,' + s.a.toFixed(3) + ')'; g.fillRect(s.x + s.ox - s.r / 2, s.y + s.oy - s.r / 2, s.r, s.r);
    }
    g.globalCompositeOperation = 'lighter';
    /* weißer Strahl: wächst im Anlauf bis zum Prisma, Punkte darin werden schneller */
    var spitze = 0.86, tempo = 60, aq = 0;
    if (HL.getroffen) { spitze = 1; tempo = 60 + 840 * Math.exp(-Math.max(0, jetzt - getroffenZeit) / 0.5); aq = 1; }
    /* Gegenprobe: Anlauf mit hoch 3 statt hoch 2, die Bewegung sammelt sich in den letzten 0,3 s vor dem Schlag. Im frisch
       gestarteten Chrome stand das Bild direkt nach dem Klick bis zu 0,5 s (Start des Tons im Browser, nicht diese Seite);
       so fällt das weniger auf, und der Strahl schießt sichtbar ins Glas. */
    else if (anlauf) { aq = klemme((jetzt - anlauf.von) / (anlauf.t0 - anlauf.von), 0, 1); var a3 = aq * aq * aq; spitze = 0.86 + 0.14 * a3; tempo = 60 + 840 * a3; }
    var wc = stil === 'orchester' ? WARM : WEISS, gl = stil === 'orchester' ? 1.5 : stil === 'glas' ? 0.55 : 1;
    var q = L.q, sp = { x: q.x + (L.er.x - q.x) * spitze, y: q.y + (L.er.y - q.y) * spitze }, sl = Math.hypot(sp.x - q.x, sp.y - q.y), sd = { x: (sp.x - q.x) / sl, y: (sp.y - q.y) / sl };
    g.lineCap = 'round';
    [[16 * gl, 0.05], [9 * gl, 0.15], [4.5 * gl, 0.5], [2, 0.9]].forEach(function (x) {
      g.strokeStyle = rgba(wc, x[1]); g.lineWidth = x[0] * sc; g.beginPath(); g.moveTo(q.x, q.y); g.lineTo(sp.x, sp.y); g.stroke();
    });
    var ns = { x: -sd.y, y: sd.x };
    for (i = 0; i < fluss.length; i++) {
      var fp = fluss[i]; if (!RUHIG) { fp.u += tempo * dt / Math.max(1, sl); if (fp.u > 1) fp.u -= 1; }
      var px = q.x + sd.x * sl * fp.u + ns.x * fp.q * sc, py = q.y + sd.y * sl * fp.u + ns.y * fp.q * sc;
      g.fillStyle = rgba(wc, fp.a * (0.6 + 0.4 * aq)); g.fillRect(px - 0.8, py - 0.8, 1.6, 1.6);
    }
    if (!HL.getroffen) { var gr0 = g.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, 14 * sc); gr0.addColorStop(0, rgba(wc, 0.5)); gr0.addColorStop(1, rgba(wc, 0)); g.fillStyle = gr0; g.beginPath(); g.arc(sp.x, sp.y, 14 * sc, 0, PI2); g.fill(); }
    /* Licht im Glas */
    if (HL.getroffen || anlauf) { g.strokeStyle = rgba(wc, HL.getroffen ? 0.35 : 0.003); g.lineWidth = 1.5 * sc; g.beginPath(); g.moveTo(L.er.x, L.er.y); g.lineTo(L.el.x, L.el.y); g.stroke(); }
    /* Spektrum */
    for (i = 0; i < 8; i++) zeichneStrahl(i, strahl[i], L, jetzt);
    /* Vorwärmen vor dem ersten Treffer: Verläufe und Keile einmal unsichtbar zeichnen (sonst kostet das erste Bild mit Farben
       gemessen bis zu 50 ms, und der erste Bruch-Strahl kam zu spät) */
    if (!HL.getroffen && RGB.length) {
      for (i = 0; i < 7; i++) { keil(L.el, L.dir[i], 200, 10, 40, RGB[i], 0.002, 0.001); keil(L.el, L.dir[i], 200, 2, 10, RGB[i], 0.002, 0.001); }
      var gw = g.createRadialGradient(L.er.x, L.er.y, 0, L.er.x, L.er.y, L.a); gw.addColorStop(0, rgba(WEISS, 0.002)); gw.addColorStop(1, rgba(WEISS, 0));
      g.fillStyle = gw; g.beginPath(); g.arc(L.cx, L.cy, L.a * 1.35, 0, PI2); g.fill();
    }
    /* Prisma: Glanz, Blitz, Kanten aus Punkten */
    var pa = HL.getroffen ? 0.55 : 0.25 + 0.3 * aq;
    g.beginPath(); g.moveTo(L.top.x, L.top.y); g.lineTo(L.bl.x, L.bl.y); g.lineTo(L.br.x, L.br.y); g.closePath();
    var gr1 = g.createLinearGradient(L.top.x, L.top.y, L.top.x, L.bl.y); gr1.addColorStop(0, rgba(WEISS, 0.08 * pa / 0.55)); gr1.addColorStop(1, rgba(WEISS, 0)); g.fillStyle = gr1; g.fill();
    var vorw = !HL.getroffen && anlauf;   /* im Anlauf denselben Blitz unsichtbar vorzeichnen (der erste echte kostete sonst ein Bild) */
    if ((blitz.t >= 0 && jetzt >= blitz.t - 0.02) || vorw) {
      var bd = Math.max(0, jetzt - blitz.t), bf = vorw ? 0.0025 : bd < 0.25 ? 1 - 0.5 * bd / 0.25 : 0.5 * Math.exp(-(bd - 0.25) / 0.7);
      if (bf > 0.002) {
        var gr3 = g.createRadialGradient(L.er.x, L.er.y, 0, L.er.x, L.er.y, L.a * 0.95); gr3.addColorStop(0, rgba(blitz.c, bf)); gr3.addColorStop(0.45, rgba(blitz.c, bf * 0.55)); gr3.addColorStop(1, rgba(blitz.c, bf * 0.12));
        g.fillStyle = gr3; g.fill();
        var gr2 = g.createRadialGradient(L.cx, L.cy, 0, L.cx, L.cy, L.a * 1.35); gr2.addColorStop(0, rgba(blitz.c, bf * 0.32)); gr2.addColorStop(1, rgba(blitz.c, 0));
        g.fillStyle = gr2; g.beginPath(); g.arc(L.cx, L.cy, L.a * 1.3, 0, PI2); g.fill();
      }
    }
    g.fillStyle = rgba(WEISS, pa);
    [[L.top, L.bl], [L.bl, L.br], [L.br, L.top]].forEach(function (k) {
      var lx = k[1].x - k[0].x, ly = k[1].y - k[0].y, n = Math.max(2, Math.round(Math.hypot(lx, ly) / 3));
      for (var j = 0; j < n; j++) g.fillRect(k[0].x + lx * j / n - 0.65, k[0].y + ly * j / n - 0.65, 1.3, 1.3);
    });
    /* Funken und Ringe */
    for (i = funken.length - 1; i >= 0; i--) {
      var f = funken[i]; f.t += dt; if (f.t > f.max) { funken.splice(i, 1); continue; }
      var z = Math.exp(-f.zug * dt); f.vx *= z; f.vy *= z; f.x += f.vx * dt; f.y += f.vy * dt;
      var fa = (1 - f.t / f.max) * 0.9;
      if (f.weit) { var fw = Math.hypot(f.x - f.ox, f.y - f.oy) / f.weit; if (fw >= 1) { funken.splice(i, 1); continue; } if (fw > 0.7) fa *= (1 - fw) / 0.3; }
      g.fillStyle = rgba(f.c, fa); g.fillRect(f.x - f.r / 2, f.y - f.r / 2, f.r, f.r);
    }
    for (i = ringe.length - 1; i >= 0; i--) {
      var rg = ringe[i], rd = jetzt - rg.t; if (rd < 0) continue; if (rd > 0.9) { ringe.splice(i, 1); continue; }
      var rr = L.a * (0.2 + 1.3 * (1 - Math.pow(1 - rd / 0.9, 3))); g.fillStyle = rgba(WEISS, 0.8 * (1 - rd / 0.9));
      for (var m = 0; m < 32; m++) { var w = m / 32 * PI2; g.fillRect(L.cx + Math.cos(w) * rr - 0.9, L.cy + Math.sin(w) * rr - 0.9, 1.8, 1.8); }
    }
    g.globalCompositeOperation = 'source-over';
  }
  function zeichneStrahl(i, k, L, jetzt) {
    if (k.an < 0) return;
    var f = RUHIG ? 1 : klemme((jetzt - k.an) / 0.12, 0, 1); f = 1 - Math.pow(1 - f, 3);
    if (jetzt < k.an - 0.02) return;
    if (k.weg >= 0 && jetzt >= k.weg) { var r = klemme((jetzt - k.weg) / 0.15, 0, 1); f *= 1 - r; if (r >= 1) { k.an = -1; k.weg = -1; k.wort = -1; return; } }
    var c = i < 7 ? RGB[i] : WEISS; if (!c) return;
    var o = L.el, d = L.dir[i], voll = randLaenge(o, d) * L.len, l = voll * f, h = hell(k, i, jetzt), I = h.I, sc = L.s;
    var w0 = 2 * sc, w1 = 10 * sc, a1 = L.p > 0.5 ? 0 : 0.25 * (1 - 2 * L.p);
    if (stil === 'A') w1 = 4 * sc;
    if (stil === 'B') { if (i < 3) { w0 = 4 * sc; w1 = 22 * sc; } if (i === 7) { w0 = 1 * sc; w1 = 3 * sc; } }
    var wF = w0 + (w1 - w0) * f, aF = 0.9 + (a1 - 0.9) * f;
    if (stil === 'strom') {
      var schritt = 6 * sc, ofs = ((jetzt - Math.max(0, k.puls)) * 48 * sc) % schritt, n = Math.floor((l - ofs) / schritt);
      for (var j = 0; j <= n; j++) { var u = (ofs + j * schritt) / Math.max(1, voll), ax = 0.9 + (a1 - 0.9) * u; g.fillStyle = rgba(c, ax * I);
        g.fillRect(o.x + d.x * (ofs + j * schritt) - sc, o.y + d.y * (ofs + j * schritt) - sc, 2 * sc, 2 * sc); }
      keil(o, d, l, w0 * 3, wF * 2.5, c, 0.06 * I, 0.03 * I * (a1 > 0 ? 1 : 0));
    } else {
      keil(o, d, l, w0 * 5, wF * (stil === 'orchester' ? 5.5 : 4), c, 0.16 * I, aF * 0.16 * I);
      keil(o, d, l, w0, wF, c, 0.9 * I, aF * I);
    }
    /* Gegenprobe: Der Kopf leuchtet nur so hell wie das Strahl-Ende unter ihm. Sonst schwebten in der kleinen Lage
       (Strahl-Ende unsichtbar) einzelne Farbpunkte frei neben dem Text (Aufblühen, Kleider, Vergleich). */
    h.kopf *= 1 - (1 - klemme(aF / 0.9, 0, 1)) * klemme(L.p * 2, 0, 1);
    if (h.kopf > 0.03 && f > 0.02) {
      var e = { x: o.x + d.x * l, y: o.y + d.y * l }, kr = (stil === 'orchester' ? 22 : 15) * sc * (0.6 + 0.4 * h.kopf);
      var gr = g.createRadialGradient(e.x, e.y, 0, e.x, e.y, kr); gr.addColorStop(0, rgba(c, 0.9 * h.kopf)); gr.addColorStop(1, rgba(c, 0));
      g.fillStyle = gr; g.beginPath(); g.arc(e.x, e.y, kr, 0, PI2); g.fill();
      if (stil === 'glas') {   /* Glas: kurzer Stern aus vier feinen Linien am Kopf */
        var sl = 13 * sc * h.kopf; g.strokeStyle = rgba(WEISS, 0.75 * h.kopf); g.lineWidth = 0.8; g.beginPath();
        g.moveTo(e.x - sl, e.y); g.lineTo(e.x + sl, e.y); g.moveTo(e.x, e.y - sl); g.lineTo(e.x, e.y + sl);
        g.moveTo(e.x - sl * 0.45, e.y - sl * 0.45); g.lineTo(e.x + sl * 0.45, e.y + sl * 0.45); g.moveTo(e.x - sl * 0.45, e.y + sl * 0.45); g.lineTo(e.x + sl * 0.45, e.y - sl * 0.45); g.stroke();
      }
    }
    if (laden && i === 3) {   /* Lädt: ein Lichtpunkt wandert den grünen Strahl hinab */
      var lp = klemme((jetzt - laden.start) / laden.dauer, 0, 1) * voll * 0.92, px = o.x + d.x * lp, py = o.y + d.y * lp;
      var gp = g.createRadialGradient(px, py, 0, px, py, 9 * sc); gp.addColorStop(0, rgba(WEISS, 0.9)); gp.addColorStop(1, rgba(c, 0));
      g.fillStyle = gp; g.beginPath(); g.arc(px, py, 9 * sc, 0, PI2); g.fill();
    }
    if (k.wort >= 0 && i < 7 && P) {   /* Langsam: das Wort des Strahls aus dem Lichtwerk */
      /* Gegenprobe: Wort längs SEINES Strahls, knapp darüber und weit draußen, wo die Strahlen auseinanderliegen
         (vorher standen die Wörter quer versetzt dicht am Prisma und lagen jeweils auf dem Nachbarstrahl) */
      var wa = klemme((jetzt - k.wort) / 0.35, 0, 1) * (1 - L.p * 1.6);
      if (wa > 0.01) {
        /* Handy: am Bildrand beginnen, dort liegen die steilen Strahlen am weitesten auseinander */
        var wl = hoch ? voll - 36 : voll * 0.56, fs = hoch ? 10.5 : 13;
        g.save(); g.globalCompositeOperation = 'source-over';
        g.translate(o.x + d.x * wl, o.y + d.y * wl); g.rotate(Math.atan2(-d.y, -d.x));
        g.font = '500 ' + fs + 'px Inter, system-ui, sans-serif'; g.fillStyle = rgba(c, wa); g.textAlign = 'left'; g.textBaseline = 'bottom';
        g.fillText(P.motiv.woerter[i], 0, hoch ? -2 : -4 * Math.max(0.8, sc)); g.restore();
      }
    }
  }

  /* ---------- Spielen: ein Platz für Logo und Familie (nie zwei zugleich), Bedien-Klänge daneben ---------- */
  var gross = null, grossNr = 0, letzterLogo = null;
  function stoppeGross(zeit, aus) {
    var x = gross; if (!x) return; gross = null;
    if (x.griff) x.griff.stopp(zeit, aus); x.abbr.forEach(function (f) { f(); });
    if (x.knopf) x.knopf.setAttribute('aria-pressed', 'false');
  }
  function duckeLaden(zeit) {
    if (laden && !laden.geduckt) { laden.geduckt = true; if (lGain) { lGain.gain.cancelScheduledValues(zeit); lGain.gain.setTargetAtTime(0, zeit, 0.012); }
      /* Gegenprobe: auch die schon geplante „Ankunft“ beenden, sonst klang sie am Ende des Ladens über das neue Logo */
      if (laden.griff) { laden.griff.stopp(zeit, 0.06); laden.griff = null; } }
  }
  function stilVon(k) { return k.kandidat === 'A' ? 'A' : k.kandidat === 'B' ? 'B' : k.kleid || 'glas'; }
  /* Logo spielen. o: {t0, frei (ohne Sperre), moment, woerter, knopf, vor} */
  function spieleLogo(name, o) {
    o = o || {};
    if (!P || !P.klaenge[name]) return Promise.resolve(null);
    var k = P.klaenge[name], j = KW.uhr();
    if (!o.frei && letzterLogo && letzterLogo.name === name && j - letzterLogo.zeit < 1.5) { KW.merke('gesperrt', name, j); return Promise.resolve(null); }
    letzterLogo = { name: name, zeit: j };
    var nr = ++grossNr, lief = !!(gross && gross.ende > j);
    if (gross) stoppeGross(j, 0.08);
    duckeLaden(j);
    if (!o.moment) ziehEin(KW.hoerZeit());
    return hole(name).then(function (b) {
      if (nr !== grossNr) return null;
      var jj = KW.uhr(), t0 = o.t0 != null ? Math.max(o.t0, jj + 0.05) : jj + (o.vor || 0.2);
      if (lief) t0 = Math.max(t0, j + 0.2);   /* altes Logo 80 ms aus, neues 120 ms danach */
      t0 = KW.rund(t0);
      var gr = b ? KW.spiele(b, { zeit: t0, laut: k.laut, ein: 0.001, name: 'logo ' + name, art: 'logo' }) : null;
      var x = gross = { name: name, art: 'logo', t0: t0, ende: t0 + k.laenge_s, griff: gr && !gr.leer ? gr : null, abbr: [], knopf: o.knopf || null };
      if (o.knopf) o.knopf.setAttribute('aria-pressed', 'true');
      HL.logos.push({ name: name, t0: t0, perf: performance.now(), ton: !!x.griff, uhr: jj });
      KW.merke('logo-start', name, t0, k.laut);
      var neuerStil = stilVon(k);
      x.abbr.push(KW.zeichneZu(t0 - 0.03, function () { stil = neuerStil; strahl.forEach(function (s) { s.wort = -1; }); }));
      k.motiv.forEach(function (e, i) {
        x.abbr.push(KW.zeichneZu(t0 + e.t, function (zt, spaet) {
          HL.licht.push({ name: name, i: i, rolle: e.rolle, strahl: e.strahl, t: e.t, soll: zt, hoer: KW.hoerZeit(), perf: performance.now(), spaet: spaet });
          if (e.strahl === 'weiss') { if (e.rolle === 'schlag') schlag(zt, neuerStil === 'B' ? TIEFROT : neuerStil === 'orchester' ? WARM : WEISS); else zuende(7, zt, e.staerke); }
          else zuende(e.strahl, zt, e.staerke, { wort: o.woerter });
        }));
      });
      x.abbr.push(KW.zeichneZu(t0 + k.laenge_s, function () { if (gross === x) { gross = null; if (x.knopf) x.knopf.setAttribute('aria-pressed', 'false'); } }));
      if (!HL.gelaufen) {
        x.abbr.push(KW.zeichneZu(t0 + 1.6, function () { HL.gelaufen = true; HL.phase = 'danach'; $('[data-hl-nach]').classList.add('an'); ladeRest(); }));
        x.abbr.push(KW.zeichneZu(t0 + 2.6, function () { if (pS < 0.05) $('[data-hl-weiter]').classList.add('an'); }));
      }
      if (o.woerter) { var last = k.motiv[k.motiv.length - 1].t; x.abbr.push(KW.zeichneZu(t0 + last + 1.2, function () { $('[data-hl-schon]').classList.add('an'); })); }
      return t0;
    });
  }
  /* Familienklang: Datei bei jetzt + 0,03 (bzw. zeit), Bild zu jedem Ton der Partitur */
  function spieleFamilie(name, o) {
    o = o || {};
    if (!P || !P.klaenge[name]) return Promise.resolve(null);
    var k = P.klaenge[name], j = KW.uhr(), nr = ++grossNr;
    if (gross) stoppeGross(j, 0.06);
    if (!o.unterLaden) duckeLaden(j);
    return hole(name).then(function (b) {
      if (nr !== grossNr) return null;
      var t = KW.rund(o.zeit != null ? Math.max(o.zeit, KW.uhr() + 0.005) : KW.uhr() + 0.03);
      var gr = b ? KW.spiele(b, { zeit: t, laut: k.laut, name: 'familie ' + name, art: 'familie' }) : null;
      var x = gross = { name: name, art: 'familie', t0: t, ende: t + k.laenge_s, griff: gr && !gr.leer ? gr : null, abbr: [], knopf: o.knopf || null };
      if (o.knopf) o.knopf.setAttribute('aria-pressed', 'true');
      KW.merke('familie-start', name, t, k.laut);
      if (name === 'gehen') x.abbr.push(KW.zeichneZu(t, function (zt) { ziehEin(zt); }));
      else k.motiv.forEach(function (e) {
        x.abbr.push(KW.zeichneZu(t + e.t, function (zt) {
          HL.licht.push({ name: name, rolle: e.rolle, strahl: e.strahl, t: e.t, soll: zt, hoer: KW.hoerZeit(), perf: performance.now() });
          familienLicht(name, e, zt);
        }));
      });
      if (name === 'geschafft') x.abbr.push(KW.zeichneZu(t + 0.6, function (zt) { ringe.push({ t: zt }); strahl.forEach(function (s, i) { if (i < 7) zuende(i, zt, 0.7, { still: true }); }); }));
      x.abbr.push(KW.zeichneZu(t + k.laenge_s, function () { if (gross === x) { gross = null; if (x.knopf) x.knopf.setAttribute('aria-pressed', 'false'); } }));
      if (o.dann) o.dann(t);
      return t;
    });
  }
  function familienLicht(name, e, zt) {
    if (e.strahl === 'weiss') { if (e.rolle === 'schlag') alleBlitz = zt; return; }
    if (name === 'ankommen' && e.midi === 76) { for (var i = 0; i < 6; i++) zuende(i, zt, 0.5, { still: i !== 5 }); return; }
    if (name === 'hinweis' && e.strahl === 6) { zuende(6, zt, 0.5, { flacker: true, kurz: true, still: true }); return; }
    zuende(e.strahl, zt, e.staerke, { kurz: name === 'hinweis' });
  }
  /* Bedien-Klänge: sofort (jetzt + 0,01), nie auf ein Raster, höchstens alle 120 ms, drei Fassungen im Wechsel */
  var bedienLetzt = -9, bedienNr = 0;
  function spieleBedien(art) {
    if (!P) return null;
    var j = KW.uhr(); if (j - bedienLetzt < 0.12) return null; bedienLetzt = j;
    var name = P.wechsel[art][bedienNr++ % P.wechsel[art].length], t = KW.rund(j + 0.01), b = puf[name];
    if (b === undefined) hole(name);
    if (b) KW.spiele(b, { zeit: t, laut: P.klaenge[name].laut, name: 'bedien ' + name, art: 'bedien' });
    KW.merke('bedien', name, t, P.klaenge[name].laut);
    return t;
  }

  /* ---------- Lädt: live aus Einzeltönen auf dem Takt (96), Tiefpass öffnet mit dem Fortschritt ---------- */
  var laden = null, lFilter = null, lGain = null, takt = KW.takt({ bpm: 96, schlaege: 4 });
  var STRAHL_VON = {}; partiturP.then(function (j) { j.motiv.obertoene.forEach(function (m, i) { STRAHL_VON[m] = i; }); });
  takt.auf('schlag', function (n, t) {
    var L = laden; if (!L || !PLAN || t < L.start - 1e-4 || t > L.tAnk - 0.05) return;
    var k = Math.round((t - L.start) / takt.dauer('schlag')), b = k % 4, bar = Math.floor(k / 4), el = t - L.start, ton = null, pl = PLAN.laedt;
    if (el < pl.duenner_ab_s) { if (b !== pl.pause_schlag) ton = pl.muster.filter(function (x) { return x.schlag === b; })[0]; }
    else if (b === pl.duenn[0].schlag && bar % pl.duenn[0].takt_jeder === 0) ton = pl.duenn[0];
    if (!ton) return;
    if (glasL && !L.geduckt) glasL.spiele(ton.midi, t, { staerke: ton.staerke, dauer: 0.42 });
    if (lFilter) { var fz = pl.tiefpass_hz.start * Math.pow(pl.tiefpass_hz.ende / pl.tiefpass_hz.start, klemme(el / L.dauer, 0, 1)); lFilter.frequency.setTargetAtTime(fz, t, 0.08); }
    KW.merke('laedt', 'ton ' + ton.midi, t);
    L.abbr.push(KW.zeichneZu(t, function (zt) { zuende(STRAHL_VON[ton.midi], zt, 0.45, { kurz: true, still: true }); }));
  });
  function ladenStart(dauer, balken, knopf) {
    if (laden) { ladenAbbruch(); return null; }
    if (!PLAN) { ladeRest(); return null; }
    var j = KW.uhr(), st = KW.rund(j + KW.VORLAUF);
    baueInstrumente();
    takt.start(st);
    var achtel = takt.dauer('achtel'), ende = st + dauer, tAnk = KW.rund(st + Math.ceil((ende - st) / achtel - 1e-6) * achtel);
    var L = laden = { start: st, dauer: dauer, ende: ende, tAnk: tAnk, balken: balken, knopf: knopf, abbr: [], geduckt: false, griff: null };
    if (lGain) { lGain.gain.cancelScheduledValues(j); lGain.gain.setValueAtTime(1, j); lFilter.frequency.cancelScheduledValues(j); lFilter.frequency.setValueAtTime(PLAN.laedt.tiefpass_hz.start, j); }
    if (balken) { balken.classList.remove('voll'); balken.style.transition = 'none'; balken.style.transform = 'scaleX(0)'; }
    if (knopf) { knopf.textContent = knopf.getAttribute('data-hl-laden') != null ? 'Abbrechen' : knopf.textContent; knopf.setAttribute('aria-pressed', 'true'); }
    KW.merke('laedt-start', '', st);
    hole('ankunft').then(function (b) {
      if (laden !== L || L.geduckt) return;
      if (b) { var gr = KW.spiele(b, { zeit: tAnk, laut: P.klaenge.ankunft.laut, name: 'familie ankunft', art: 'familie' }); if (!gr.leer) L.griff = gr; }
    });
    L.abbr.push(KW.zeichneZu(tAnk, function (zt) {
      if (laden !== L) return;
      laden = null; takt.stopp(); KW.merke('laedt-ende', '', zt);
      if (balken) { balken.style.transform = 'scaleX(1)'; balken.classList.add('voll'); }
      P.klaenge.ankunft.motiv.forEach(function (e) { if (typeof e.strahl === 'number') zuende(e.strahl, zt, e.staerke, { still: e.strahl !== 6 }); });
      ladenKnopfZurueck(L);
    }));
    return st;
  }
  function ladenKnopfZurueck(L) { if (L.knopf) { if (L.knopf.hasAttribute('data-hl-laden')) L.knopf.textContent = 'Laden'; L.knopf.setAttribute('aria-pressed', 'false'); } }
  function ladenAbbruch() {
    var L = laden; if (!L) return; laden = null;
    var j = KW.uhr(), aus = PLAN ? PLAN.laedt.abbruch_ausblenden_s : 0.3;
    takt.stopp(); L.abbr.forEach(function (f) { f(); });
    if (L.griff) L.griff.stopp(j, 0.02);
    if (lGain) { lGain.gain.cancelScheduledValues(j); lGain.gain.setValueAtTime(lGain.gain.value, j); lGain.gain.linearRampToValueAtTime(0, j + aus); }
    if (glasL) glasL.stopp(j + aus, 0.02);
    if (L.balken) { L.balken.style.transition = 'transform .3s'; L.balken.style.transform = 'scaleX(0)'; }
    KW.merke('laedt-abbruch', '', j);
    ladenKnopfZurueck(L);
  }

  /* ---------- Der Moment: Klick auf Starten → 0,9 s Ruhe (Strahl wächst) → EIN Schlag ---------- */
  KW.auf('start', function () {
    HL.gestartet = true; HL.phase = 'anlauf';
    stufe1.then(function () {
      var k = P.klaenge[P.standard], ruhe = k.ruhe_vorher_s || 0.9, t0 = KW.uhr() + KW.VORLAUF + ruhe;
      anlauf = { von: t0 - ruhe, t0: t0 };
      return spieleLogo(P.standard, { t0: t0, frei: true, moment: true });
    }).then(function () { baueInstrumente(); });
  });
  KW.auf('sichtbar', function (ja) {
    if (!ja) { stoppeGross(KW.uhr(), 0.05); ladenAbbruch(); KW.merke('versteckt', '', KW.uhr()); }
    else if (HL.gestartet && !HL.gelaufen) {
      /* Gegenprobe: Tab während des Moments versteckt. Nicht nachholen, aber das Spektrum ruhig stehen lassen
         (vorher blieb nur der weiße Strahl ohne Farben übrig). */
      /* Zeitstempel 0 = „lange her“ (die hörbare Zeit ist direkt nach dem Fortsetzen nicht verlässlich) */
      if (!HL.getroffen) { HL.getroffen = true; getroffenZeit = 0; }
      strahl.forEach(function (k, i) { if (i < 7 && (k.an < 0 || k.weg >= 0)) { k.an = 0; k.weg = -1; k.puls = -1; k.st = 0; } });
      HL.gelaufen = true; HL.phase = 'danach'; $('[data-hl-nach]').classList.add('an'); ladeRest();
    }
  });

  /* ---------- Bedienung ---------- */
  function an(sel, fn) { $$(sel).forEach(function (el) { el.addEventListener('click', function (ev) { fn(el, ev); }); }); }
  an('[data-hl-nochmal]', function (el) { spieleLogo(P && P.standard, { knopf: null }); });
  an('[data-hl-langsam]', function (el) { $('[data-hl-schon]').classList.remove('an'); spieleLogo('c-glas-langsam', { woerter: true }); });
  an('[data-hl-logo]', function (el) {
    var n = el.getAttribute('data-hl-logo');
    $$('[data-hl-logo]').forEach(function (x) { x.setAttribute('aria-pressed', x === el ? 'true' : 'false'); });
    el.closest('ol').classList.add('gewaehlt');
    spieleLogo(n, { vor: 0.15 });
  });
  an('[data-hl-kleid]', function (el) {
    $$('[data-hl-kleid]').forEach(function (x) { x.setAttribute('aria-pressed', x === el ? 'true' : 'false'); });
    spieleLogo(el.getAttribute('data-hl-kleid'), { vor: 0.15 });
  });
  an('[data-hl-familie]', function (el) {
    var n = el.getAttribute('data-hl-familie'), bal = $('.hl-fam-balken i', el);
    if (n === 'oeffnen') spieleLogo(P.standard, { knopf: el });
    else if (n === 'klick') { var t = spieleBedien('klick'); if (t) klickBild(t); }
    else if (n === 'laedt') { if (laden) ladenAbbruch(); else ladenStart(3.0, bal, el); }
    else spieleFamilie(n, { knopf: el });
  });
  function klickBild(t, knopf) {
    KW.zeichneZu(t, function (zt) { zuende(5, zt, 0.45, { kurz: true, still: true }); if (knopf) { knopf.classList.add('blitz'); requestAnimationFrame(function () { requestAnimationFrame(function () { knopf.classList.remove('blitz'); }); }); } });
    KW.zeichneZu(t + 0.035, function (zt) { zuende(6, zt, 0.55, { kurz: true, still: true }); });
  }
  var mehr = $('[data-hl-mehr]');
  if (mehr) mehr.addEventListener('click', function () { var t = spieleBedien('klick'); if (t) klickBild(t, mehr); });
  /* Seitenwechsel: „gehen“ sofort, „ankommen“ frühestens 320 ms später; der neue Inhalt erscheint genau mit E5 */
  var wechselt = false;
  $$('[data-hl-reiter]').forEach(function (r) {
    r.addEventListener('click', function () {
      if (wechselt || r.getAttribute('aria-selected') === 'true') return;
      wechselt = true;
      var ziel = r.getAttribute('data-hl-reiter'), alt = $('.hl-probe-seite:not([hidden])'), neu = $('[data-hl-seite="' + ziel + '"]');
      $$('[data-hl-reiter]').forEach(function (x) { x.setAttribute('aria-selected', x === r ? 'true' : 'false'); });
      spieleFamilie('gehen', { unterLaden: true, dann: function (tg) {
        KW.zeichneZu(tg, function () { if (alt) alt.classList.add('weg'); });
        spieleFamilie('ankommen', { zeit: tg + (PLAN ? PLAN.regeln.gehen_ankommen_min_abstand_s : 0.32), unterLaden: true, dann: function (ta) {
          KW.zeichneZu(ta, function () { if (alt) { alt.hidden = true; alt.classList.remove('weg'); } neu.hidden = false; neu.classList.remove('weg'); wechselt = false; });
        } });
      } }).then(function (t) { if (t == null) wechselt = false; });
    });
  });
  /* Formular: leer → „Da fehlt noch was“, gefüllt → „Geschafft“ mit Haken aus Punkten (fertig genau auf Fis5) */
  var form = $('[data-hl-form]'), feld = $('[data-hl-name]'), haken = $('[data-hl-haken]'), info = $('[data-hl-form-info]');
  if (haken) { var pkt = [[6, 16], [10, 20], [14, 24], [18, 20], [22, 16], [26, 12], [30, 8], [34, 4]];
    haken.innerHTML = pkt.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.6"></circle>'; }).join(''); }
  if (feld) {
    feld.addEventListener('pointerdown', function () { spieleBedien('tippen'); });
    feld.addEventListener('input', function () { feld.parentNode.classList.remove('fehlt'); });
  }
  if (form) form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var lab = feld.parentNode, kreise = $$('circle', haken);
    kreise.forEach(function (c) { c.classList.remove('an'); });
    if (!feld.value.trim()) {
      spieleFamilie('hinweis', { unterLaden: true, dann: function (t) { KW.zeichneZu(t, function () {
        lab.classList.add('fehlt'); info.textContent = 'Da fehlt noch was.';
        if (!RUHIG) { lab.classList.remove('wackel'); void lab.offsetWidth; lab.classList.add('wackel'); } }); } });
    } else {
      spieleFamilie('geschafft', { unterLaden: true, dann: function (t) {
        kreise.forEach(function (c, i) { KW.zeichneZu(t + 0.6 * i / (kreise.length - 1), function () { c.classList.add('an'); }); });
        KW.zeichneZu(t + 0.6, function () { info.textContent = 'Danke, ' + feld.value.trim().slice(0, 30) + '.'; lab.classList.remove('fehlt'); });
      } });
    }
  });
  var ladenKnopf = $('[data-hl-laden]'), ladeBalken = $('[data-hl-balken]');
  if (ladenKnopf) ladenKnopf.addEventListener('click', function () { if (laden) ladenAbbruch(); else ladenStart(4.0, ladeBalken, ladenKnopf); });
  /* Schluss: nach oben, das Logo spielt, wenn die Bühne oben angekommen ist */
  var vornWartet = false, weiterEl = $('[data-hl-weiter]'), schleier = $('[data-hl-schleier]'), istUnten = false;
  an('[data-hl-vorn]', function () { vornWartet = performance.now(); W.scrollTo({ top: 0, behavior: RUHIG ? 'auto' : 'smooth' }); });

  /* Strahlen antippen oder mit der Maus überfahren (nachdem das Logo einmal lief): leise der Ton des Strahls */
  var scrollZeit = 0, tippLetzt = -9, tippStrahl = [];
  W.addEventListener('scroll', function () { scrollZeit = performance.now(); }, { passive: true });
  function treffer(x, y) {
    var L = LG; if (!L) return -1; var best = -1, bd = 1e9, tol = hoch ? 22 : 14;
    for (var i = 0; i < 7; i++) {
      var k = strahl[i]; if (k.an < 0 || k.weg >= 0) continue;
      var o = L.el, d = L.dir[i], l = randLaenge(o, d) * L.len, u = (x - o.x) * d.x + (y - o.y) * d.y;
      if (u < 20 || u > l) continue;
      var dist = Math.abs((x - o.x) * -d.y + (y - o.y) * d.x), w = (2 + 8 * u / l) * L.s / 2 + tol;
      if (dist < w && dist < bd) { bd = dist; best = i; }
    }
    return best;
  }
  function zeigerTon(ev) {
    zeiger.x = ev.clientX; zeiger.y = ev.clientY;
    var neu = ev.clientX !== zeiger.alt.x || ev.clientY !== zeiger.alt.y; zeiger.alt = { x: ev.clientX, y: ev.clientY };
    if (!HL.gelaufen || !P || pS > 0.12) return;
    if (ev.type === 'pointermove' && (ev.pointerType !== 'mouse' || !neu || performance.now() - scrollZeit < 300)) return;
    if (ev.target && ev.target.closest && ev.target.closest('button,a,input,label,summary,.kw-gemacht-text,.hl-nach')) return;
    var i = treffer(ev.clientX, ev.clientY); if (i < 0) return;
    var j = KW.uhr(); if (j - tippLetzt < 0.09 || j - (tippStrahl[i] || -9) < 0.25) return;
    tippLetzt = j; tippStrahl[i] = j;
    var t = KW.rund(j + 0.02), m = P.motiv.obertoene[i];
    if (glasT) glasT.spiele(m, t, { staerke: 0.55, dauer: 0.8, pan: P.motiv.pan[m] });
    KW.merke('strahl', 'strahl ' + i, t);
    KW.zeichneZu(t, function (zt) { zuende(i, zt, 0.4, { still: false }); });
  }
  W.addEventListener('pointermove', zeigerTon, { passive: true });
  W.addEventListener('pointerdown', zeigerTon, { passive: true });
  D.addEventListener('pointerleave', function () { zeiger.x = zeiger.y = -999; });

  /* ---------- Bildschleife ---------- */
  function bild(ts) {
    requestAnimationFrame(bild);
    if (D.hidden) { letzt = 0; return; }
    if (letzt && ts - letzt > 28 && HL.lange.length < 200) HL.lange.push([+KW.hoerZeit().toFixed(3), Math.round(ts - letzt), Math.round(zeitZeichnen * 10) / 10]);
    var dt = letzt ? Math.min(0.05, (ts - letzt) / 1000) : 1 / 60; letzt = ts;
    pZiel = klemme(W.scrollY / (H * 0.85), 0, 1);
    pS = RUHIG ? pZiel : pS + (pZiel - pS) * (1 - Math.exp(-dt / 0.12));
    if (Math.abs(pZiel - pS) < 1e-4) pS = pZiel;
    if (pS > 0.05 && weiterEl.classList.contains('an')) weiterEl.classList.remove('an');
    var unten = W.scrollY > H * 0.6; if (unten !== istUnten) { istUnten = unten; D.documentElement.classList.toggle('hl-unten', unten); }
    if (schleier) schleier.style.opacity = pS.toFixed(3);
    if (laden && laden.balken) laden.balken.style.transform = 'scaleX(' + (klemme((KW.hoerZeit() - laden.start) / laden.dauer, 0, 1) * 0.94).toFixed(4) + ')';
    if (vornWartet && performance.now() - vornWartet > 4000) vornWartet = false;   /* Gegenprobe: wer unterwegs umkehrt, bekommt später kein Logo aus heiterem Himmel */
    if (vornWartet && W.scrollY < 2 && pS < 0.02) { vornWartet = false; spieleLogo(P.standard, { frei: true }); }
    if (HL.einfrieren) return;
    var z0 = performance.now(); zeichne(dt); zeitZeichnen = performance.now() - z0; HL.bilder++;
  }
  groesse(); W.addEventListener('resize', groesse);
  requestAnimationFrame(bild);

  /* ---------- Prüf-Schnittstelle (für tools/klangwerk/hoerlogo_pruefe.py) ---------- */
  HL.stand = function () {
    return { phase: HL.phase, gelaufen: HL.gelaufen, getroffen: HL.getroffen, p: +pS.toFixed(3), stil: stil, hoch: hoch, bilder: HL.bilder,
      gross: gross ? { name: gross.name, art: gross.art, t0: gross.t0, ende: gross.ende, ton: !!gross.griff } : null,
      laden: laden ? { start: laden.start, ende: laden.ende, tAnk: laden.tAnk } : null,
      strahlen: strahl.map(function (k) { return k.an >= 0 && k.weg < 0 ? 1 : 0; }), geladen: Object.keys(puf).length, plan: !!PLAN, instrumente: !!glasT };
  };
  HL.spiele = function (name, o) { return spieleLogo(name, o || { frei: true }); };
  HL.familie = function (name) { return spieleFamilie(name); };
  HL.laden = function (sek) { return ladenStart(sek || 4, ladeBalken, ladenKnopf); };
  HL.abbruch = ladenAbbruch;
  HL.bereit = function () { return !!(PLAN && glasJ && (glasT || !KW.laeuft) && Object.keys(puf).length >= 18); };
  HL.zeit = function () { return { uhr: KW.uhr(), hoer: KW.hoerZeit(), perf: performance.now() }; };
})();
