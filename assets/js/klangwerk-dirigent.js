/* Klangwerk, Versuch „Dirigent“ (/klangwerk/dirigent/). Bauer: Lumen-Helfer „Seite“, 13.12.2026.
   Scrollen ist der Taktstock: Der Stand entscheidet, wer spielt, der Schwung, wie kräftig. Anhalten = Fermate, weiter = Einsatz mit dem nächsten Takt.
   Am Ende Abschlag, Generalpause, und die nächste Bewegung gibt den Schlag: Das Licht bricht in sieben Farben auf (Hör-Logo), Finale, Schluss.
   Material: /assets/klang/dirigent/ (partitur.json, plan.json; gerechnet von tools/klangwerk/dirigent_musik.py).
   Musik: eigene Rundenplanung über KW.spiele mit versatz (Start mitten in der Schleife), je Gruppe drei Regler hintereinander (Stand, Mischung ruhig/kräftig,
   Hervorhebung) und ein Tiefpass. Bild: Canvas 2D, jedes Licht über KW.zeichneZu genau zum hörbaren Ton.
   Prüfen ohne Ohren: window.DG (Zustand, Licht-Protokoll, Eingaben) und KW.protokoll (einsatz, abgang, fermate, weiter, abschlag, schlag, schluss, runde).
   Prüfskript: tools/klangwerk/dirigent_pruefe.py */
(function () {
  'use strict';
  var W = window, D = document, KW = W.KW;
  if (!KW) return;
  var q = function (s) { return D.querySelector(s); };
  var rolle = q('[data-dg-rolle]'), buehne = q('[data-dg-buehne]'), cv = q('[data-dg-bild]');
  if (!rolle || !buehne || !cv || !cv.getContext) return;
  var cx = cv.getContext('2d');
  var nameEl = q('[data-dg-name]'), hinweisEl = q('[data-dg-hinweis]'), endeEl = q('[data-dg-ende]'), nochEl = q('[data-dg-nochmal]');
  var fortEl = [].slice.call(D.querySelectorAll('[data-dg-p]'));

  var BASIS = '/assets/klang/dirigent/', SCHLAG = 0.625, TAKT = 2.5, LA = 20, LB = 10, PI = Math.PI;
  var S_MAX = 10.5, S_NACH = 1.3, GP_LINIE = 8.5, RESET_LINIE = 7.0, FASS = ['ruhig', 'kraeftig'];
  var MOBIL = !!(W.matchMedia && matchMedia('(pointer: coarse)').matches);
  var WEISS = [242, 240, 235], EINZEL_LAUT = 0.85;   /* Abschlag, Schlag, Schluss: 1,4 dB Luft, damit der Begrenzer nie greift */
  var DG = W.DG = { version: 1, zustand: 'VOR_START', S: 0, v: 0, k: 0, licht: [], eingaben: [], zustaende: [], namen: [], hinweise: [], fehler: [], zeig: [] };
  function fehler(e) { DG.fehler.push(String((e && e.message) || e)); }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function glatt(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }
  function mod(a, b) { return ((a % b) + b) % b; }
  var saat = 20261213;
  function zufall() { saat = (saat + 0x6D2B79F5) | 0; var t = Math.imul(saat ^ (saat >>> 15), 1 | saat); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}

  /* ---------- Material ---------- */
  var P = null, PLAN = null, buf = {}, G = [], GI = {}, ALLE = [], FARBEN = [];
  function holeJson(n) { return fetch(BASIS + n).then(function (r) { if (!r.ok) throw new Error(n + ': ' + r.status); return r.json(); }); }
  function ladeReihe(i) {
    var l = PLAN && PLAN.laden[i]; if (!l) return Promise.resolve();
    return Promise.all(l.map(function (n) { return KW.lade(BASIS + n).then(function (b) { if (b) buf[n] = b; }, fehler); }));
  }
  var restLaeuft = false;
  function ladeRest() {
    if (restLaeuft || !PLAN) return; restLaeuft = true; var i = 1;
    (function w() { if (i < PLAN.laden.length) ladeReihe(i++).then(w); else DG.allesGeladen = true; })();
  }
  var geladenP = Promise.all([holeJson('partitur.json'), holeJson('plan.json')]).then(function (j) {
    P = j[0]; PLAN = j[1]; vorbereiten(); return ladeReihe(0);
  }).then(function () { DG.ersteReihe = true; }).catch(fehler);

  function hexRgb(h) { var n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  function spektrum(u) {   /* sieben Lichtwerk-Farben, Rot (tief) bis Violett (hoch), mit 35 % Weiß gemischt */
    var x = clamp(u, 0, 1) * (FARBEN.length - 1), i = Math.min(FARBEN.length - 2, Math.floor(x)), f = x - i, a = FARBEN[i], b = FARBEN[i + 1];
    return [0, 1, 2].map(function (c) { return Math.round((a[c] + (b[c] - a[c]) * f) * 0.65 + 255 * 0.35); });
  }
  function nachTakt(noten, takte) {
    var l = []; for (var i = 0; i < takte; i++) l.push([]);
    noten.forEach(function (n) { var b = Math.floor((n[1] + 1e-6) / 4); if (b >= 0 && b < takte && n[5] !== 'wirbel') l[b].push(n); });
    return l;
  }
  function vorbereiten() {
    FARBEN = P.motiv.farben.map(hexRgb);
    G = P.gruppen.map(function (x) {
      var g = { id: x.id, name: x.name, nr: x.nr, linie: x.einsatz_S, th: x.theta, r: x.r, n: x.spieler, u: x.u, umfang: x.umfang, ein: x.einsaetze_a, anlauf: x.anlauf_s || 0,
        aktiv: false, einZeit: -1, ausZeit: -1, zurueckAb: -9, gesetzt: 0, q: {}, nodes: null, spieler: [],
        farbe: WEISS.slice(), ziel: WEISS.slice(), farbTempo: 2.5, eigen: null, schein: 0, puls: 0, nach: 0 };
      g.eigen = spektrum(x.u);
      g.tA = {}; FASS.forEach(function (f) { g.tA[f] = nachTakt(P.a.spuren[g.id][f].noten, 8); });
      g.tB = nachTakt(P.b.spuren[g.id].noten, 4);
      setzeSpieler(g); GI[g.id] = g; return g;
    });
    spritesVorrechnen(); groesse();
  }
  function setzeSpieler(g) {
    var n = g.n, zwei = g.r[0] !== g.r[1], reihen = zwei ? 2 : 1, pro = Math.ceil(n / reihen), H = MOBIL ? 20 : 36;
    for (var i = 0; i < n; i++) {
      var ri = Math.floor(i / pro), j = i % pro, m = Math.min(pro, n - ri * pro);
      var a = m > 1 ? (j + 0.5 + (ri % 2 ? 0.22 : -0.22)) / m : 0.5;
      var th = g.th[0] + (g.th[1] - g.th[0]) * clamp(a, 0, 1) + (zufall() - 0.5) * 1.4;
      var r = (zwei ? g.r[0] + (g.r[1] - g.r[0]) * ri / (reihen - 1) : g.r[0]) + (zufall() - 0.5) * 0.014;
      var p = { g: g, th: th, r: r, lage: clamp((th - g.th[0]) / Math.max(1, g.th[1] - g.th[0]), 0, 1), x: 0, y: 0, d: 0,
        tief: 1 - 0.35 * r * Math.sin(th * PI / 180), glanz: 0, an: 1, strich: null, bogen: null, flamme: 0, atem: zufall() * 6.28,
        fx: zufall(), fy: zufall(), gross: g.id === 'pauken' && i === n - 1, hof: [] };
      for (var h = 0; h < H; h++) p.hof.push({ a: zufall() * 6.28, rr: 6 + zufall() * 8, w: (0.12 + zufall() * 0.4) * (zufall() < 0.5 ? -1 : 1), e: 0.45 + zufall() * 0.45,
        fx: zufall(), fy: zufall(), vz: zufall() * 0.4, h: 0.45 + zufall() * 0.55, fl: zufall() < 0.18 });
      g.spieler.push(p); ALLE.push(p);
    }
  }

  /* ---------- Bühne: Größe und Projektion (Drehbuch 6.1, Handy 6.7) ---------- */
  var hofS = 1, B = 1, H = 1, dpr = 1, Rx = 1, Ry = 1, basisY = 1, pultX = 0, pultY = 0, skal = 1, vh = innerHeight, letzteBreite = -1;
  function groesse() {
    if (innerWidth !== letzteBreite) { letzteBreite = innerWidth; vh = innerHeight; rolle.style.height = Math.round((S_MAX + 1 + S_NACH) * vh) + 'px';   /* danach noch S_NACH Höhen Bühne: der Fuß kommt erst nach dem Moment */ }
    B = Math.max(1, buehne.clientWidth); H = Math.max(1, buehne.clientHeight); dpr = Math.min(1.5, W.devicePixelRatio || 1);
    cv.width = Math.round(B * dpr); cv.height = Math.round(H * dpr);
    var schmal = B < 700;
    Rx = schmal ? 0.48 * B : Math.min(0.62 * B, 1.1 * H); Ry = schmal ? 0.30 * H : 0.47 * H; basisY = 0.92 * H; pultX = 0.5 * B; pultY = schmal ? 0.92 * H : 0.95 * H;
    skal = schmal ? 0.8 : clamp(H / 810, 0.8, 1.3); hofS = schmal ? 1 : 1.4;
    ALLE.forEach(function (p) { var a = p.th * PI / 180; p.x = 0.5 * B + p.r * Math.cos(a) * Rx; p.y = basisY - p.r * Math.sin(a) * Ry; p.d = Math.hypot(p.x - pultX, p.y - pultY); });
    G.forEach(function (g) { var a = (g.th[0] + g.th[1]) / 2 * PI / 180, r = (g.r[0] + g.r[1]) / 2; g.cx = 0.5 * B + r * Math.cos(a) * Rx; g.cy = basisY - r * Math.sin(a) * Ry; g.thM = (g.th[0] + g.th[1]) / 2; g.rM = r; });
  }
  addEventListener('resize', groesse);

  /* ---------- Audio-Knoten je Gruppe: (ruhig | kräftig) → Tiefpass → Stand → Hervorhebung → KW.ziel ---------- */
  var knoten = false;
  function baueKnoten() {
    if (knoten || !KW.laeuft || !KW.ctx || !KW.ziel || !G.length) return;
    knoten = true; var c = KW.ctx;
    G.forEach(function (g) {
      var n = g.nodes = { ruhig: c.createGain(), kraeftig: c.createGain(), filt: c.createBiquadFilter(), stand: c.createGain(), hv: c.createGain(), wr: 1, hz: 2500, hvW: 1 };
      n.filt.type = 'lowpass'; n.filt.Q.value = 0.5; n.filt.frequency.value = 2500; n.stand.gain.value = 0; n.ruhig.gain.value = 1; n.kraeftig.gain.value = 0;
      n.ruhig.connect(n.filt); n.kraeftig.connect(n.filt); n.filt.connect(n.stand); n.stand.connect(n.hv); n.hv.connect(KW.ziel);
    });
  }
  function bereit(g) { return !KW.laeuft || !!(buf['a-' + g.id + '-ruhig'] && buf['a-' + g.id + '-kraeftig']); }
  function momentBereit() { return !KW.laeuft || !!(buf['abschlag-a'] && buf['schlag-d']); }
  function finaleBereit() { return !KW.laeuft || (!!buf['schluss-d'] && G.every(function (g) { return !!buf['b-' + g.id]; })); }

  /* ---------- Eingabe: Stand, Schwung, Bewegung ---------- */
  var S = 0, letztS = 0, weg = 0, wegHist = [], letzteBewegung = -9, summe = 0, stoss = false, eingabeNr = 0, v = 0, k = 0, vZeit = -1, ersteBewegung = false;
  function leseS() { return clamp(-rolle.getBoundingClientRect().top / vh, 0, S_MAX); }
  function bewege(d, art) {
    if (zustand === 'VOR_START') return;
    var j = KW.uhr(); summe += d; weg += d; eingabeNr++;
    if (art !== 'scroll') stoss = true;
    if (d > 0.0005 || art !== 'scroll') letzteBewegung = j;
    /* Gegenprobe 2: Der Finale-Hinweis blieb 4 s stehen, auch wenn die Hand schon weiter dirigierte (Foto „Finale farbig“). Jetzt geht er bei der nächsten Bewegung. */
    if (zustand === 'FINALE' && finaleHinweisBis && (d > 0.0005 || art !== 'scroll')) { finaleHinweisBis = 0; if (/Finale/.test(hinweisText)) hinweis(''); }
    DG.letzteEingabe = j;
    if (DG.eingaben.length < 4000) DG.eingaben.push([+j.toFixed(4), art, +S.toFixed(3)]);
    sofort(j);
  }
  addEventListener('scroll', function () { var s = leseS(), d = Math.abs(s - letztS); letztS = S = DG.S = s; if (d > 0) bewege(d, 'scroll'); }, { passive: true });
  addEventListener('wheel', function (e) {
    var dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? vh : 1), max = D.documentElement.scrollHeight - innerHeight;
    var amRand = (dy > 0 && scrollY >= max - 2) || (dy < 0 && scrollY <= 0);
    bewege(amRand ? Math.min(0.4, Math.abs(dy) / vh) : 0, 'rad');   /* am Seitenende zählt das Rad trotzdem als Taktstock */
  }, { passive: true });
  var tY = null;
  addEventListener('touchstart', function (e) { tY = e.touches[0] ? e.touches[0].clientY : null; }, { passive: true });
  addEventListener('touchmove', function (e) {
    var y = e.touches[0] ? e.touches[0].clientY : null, d = 0;
    if (y != null && tY != null) { var max = D.documentElement.scrollHeight - innerHeight; if (scrollY >= max - 2 || scrollY <= 0) d = Math.min(0.4, Math.abs(y - tY) / vh); }
    tY = y; bewege(d, 'wisch');
  }, { passive: true });
  addEventListener('keydown', function (e) {
    if (/^(ArrowDown|ArrowUp|PageDown|PageUp|End|Home| |Spacebar)$/.test(e.key)) bewege(0, 'taste');
  });
  addEventListener('pointerdown', function (e) {
    if (e.target && e.target.closest && e.target.closest('a,button,summary,details,.kw-kopf')) return;
    if (e.pointerType === 'touch' && zustand !== 'VOR_START') zeigeTipp(e);
    bewege(0, 'klick');
  });
  function tempo(j) {   /* geglätteter Schwung in Bildschirmhöhen je Sekunde (Fenster 0,5 s, Anstieg 0,2 s, Abfall 1,0 s) */
    wegHist.push([j, weg]); while (wegHist.length > 1 && wegHist[0][0] < j - 0.5) wegHist.shift();
    var vr = (weg - wegHist[0][1]) / 0.5, dt = vZeit < 0 ? 0.05 : clamp(j - vZeit, 0, 0.5); vZeit = j;
    v += (vr - v) * (1 - Math.exp(-dt / (vr > v ? 0.2 : 1.0)));
    k = glatt((v - 0.35) / 1.25); DG.v = v; DG.k = k;
  }

  /* ---------- Zustände (Drehbuch 5) ---------- */
  var zustand = 'VOR_START', geplant = null, entscheid = 0, gpAb = 0, gpWartetSeit = 0, gpNr = 0, gpHinweis = false, tS = 0, tF = 0, finaleEnde = 0, schlussZeit = 0;
  var fermZeit = -9, fermStimme = null, ersteFermate = true, alleBeimStart = false, einzel = {};
  var takt = KW.takt({ bpm: 96, schlaege: 4 }), modus = null, abTakt = 0, taktNull = 0, musikStart = 0, runde = 0, quellen = [], lichtQ = [], letzterWechsel = -9, uhrTon = false, letzterPlan = null;
  function setzeZustand(z) {
    if (z === zustand) return;
    zustand = DG.zustand = z; summe = 0; stoss = false;
    var j = KW.uhr(); DG.zustaende.push([+j.toFixed(3), z]); KW.merke('zustand', z, j);
  }
  function posA(t) { return mod(abTakt * TAKT + (t - taktNull), LA); }
  function naechsteEins(tm) { return taktNull + Math.ceil((tm - taktNull) / TAKT - 1e-6) * TAKT; }
  function naechsterHalbtakt(tm) { return taktNull + Math.ceil((tm - taktNull) / (TAKT / 2) - 1e-6) * TAKT / 2; }
  function naechsterEinsatz(g, tm, liste) {   /* nächster eigener Notenanfang der Gruppe ab tm (Partitur, Raster in Schlägen) */
    var r0 = taktNull - abTakt * TAKT, rd = Math.floor((tm - r0) / LA);
    for (var x = 0; x < 3; x++) for (var i = 0; i < liste.length; i++) { var z = r0 + (rd + x) * LA + liste[i] * SCHLAG; if (z >= tm - 1e-6) return z; }
    return tm;
  }
  function plane(t, fn) { lichtQ.push({ t: t, ab: KW.zeichneZu(t, fn) }); }
  function lichtVerwerfen(ab) { lichtQ = lichtQ.filter(function (x) { if (x.t >= ab - 0.001) { x.ab(); return false; } return true; }); }

  /* Raster-Rückruf des Takts (Worker, KW.VORLAUF voraus): erst Geplantes (Fermate, Abschlag, Schluss), dann die Takte der Spuren */
  takt.auf('schritt', function (n, t) {
    if (geplant && Math.abs(geplant.t - t) < 0.002) { var x = geplant; geplant = null; x.fn(t); if (!takt.laeuft) return; }
    if (n % 16) return;
    var bar = n / 16;
    if (modus === 'A') taktA(bar, t); else if (modus === 'B') taktB(bar, t);
  });
  function taktA(bar, t) {
    var b = (abTakt + bar) % 8;
    if (b === 0 && bar > 0) runde++;
    G.forEach(function (g) {
      FASS.forEach(function (f) {
        var nm = 'a-' + g.id + '-' + f; if (!buf[nm] || !g.nodes) return;
        if (g.q[f] && g.q[f].runde === runde) return;
        /* mitten im Stück: um den Anlauf der Gruppe früher und weich (echte Streicher streichen bis 0,36 s vor dem Schlag an; Umstellung 14.12.) */
        var nahtlos = b === 0 && bar > 0 && g.q[f], vor = !nahtlos && b > 0 ? Math.max(0.02, g.anlauf) : 0;
        var gr = KW.spiele(buf[nm], { zeit: t - vor, versatz: b * TAKT - vor, ein: nahtlos ? 0 : (b > 0 ? vor : 0.004), aus: 0.005, ziel: g.nodes[f], name: nm, art: 'quelle' });
        if (!gr.leer) { g.q[f] = { griff: gr, runde: runde }; quellen.push(gr); }
      });
    });
    if (b === 0 || bar === 0) KW.merke('runde', 'a ' + runde + ' ab ' + (b + 1), t);
    letzterPlan = { b: b, t: t };
    G.forEach(function (g) { if (g.aktiv || g.ausZeit > t) lichtA(g, b, t, Math.max(t, g.einZeit - 0.02)); });
    aufraeumen();
  }
  function lichtA(g, b, t, ab) {
    var r0 = t - b * TAKT;
    FASS.forEach(function (f) { g.tA[f][b].forEach(function (nt) { var z = r0 + nt[0]; if (z >= ab) plane(z, function (zz, sp) { zuende(g, nt, f, zz, sp); }); }); });
  }
  function taktB(bar, t) {
    if (bar >= 8) return;
    var b = bar % 4; if (b === 0 && bar > 0) runde++;
    G.forEach(function (g) {
      var nm = 'b-' + g.id; if (!buf[nm] || !g.nodes || (g.q.b && g.q.b.runde === runde)) return;
      var nahtlos = b === 0 && bar > 0 && g.q.b;
      var gr = KW.spiele(buf[nm], { zeit: t, versatz: b * TAKT, ein: nahtlos ? 0 : 0.004, aus: 0.005, ziel: g.nodes.filt, name: nm, art: 'quelle' });
      if (!gr.leer) { g.q.b = { griff: gr, runde: runde }; quellen.push(gr); }
    });
    if (b === 0) KW.merke('runde', 'b ' + runde, t);
    var r0 = t - b * TAKT;
    G.forEach(function (g) { g.tB[b].forEach(function (nt) { plane(r0 + nt[0], function (zz, sp) { zuende(g, nt, 'b', zz, sp); }); }); });
    aufraeumen();
  }
  function aufraeumen() {
    var j = KW.uhr();
    quellen = quellen.filter(function (x) { return x.ende > j; });
    lichtQ = lichtQ.filter(function (x) { return x.t > j - 0.5; });
  }
  function stoppeMusik(t, d) {   /* alle Spur-Quellen ab t in d aus, Licht ab t verwerfen, Takt anhalten */
    quellen.forEach(function (x) { x.stopp(t, d); }); quellen = [];
    G.forEach(function (g) { g.q = {}; standAus(g, t + d); });
    lichtVerwerfen(t); takt.stopp(); modus = null;
  }
  function standAus(g, t) {
    if (!g.nodes) return; var a = g.nodes.stand.gain, c = KW.ctx; t = Math.max(t, c.currentTime);
    a.cancelScheduledValues(t); a.setTargetAtTime(0, t, 0.015); g.gesetzt = 0;
  }
  function setzeEin(g, t, mitName) {
    g.aktiv = true; g.einZeit = t; g.ausZeit = -1; letzterWechsel = Math.max(letzterWechsel, t); g.gesetzt = 0.6;
    /* Regler öffnet um den Anlauf früher (Umstellung 14.12.): sonst schnitte er den Bogenansatz echter Streicher ab und der Ton spränge hart an */
    if (g.nodes) { var a = g.nodes.stand.gain, t0 = Math.max(KW.ctx.currentTime, t - Math.max(0.012, g.anlauf)); a.cancelScheduledValues(t0); a.setValueAtTime(0, t0); a.linearRampToValueAtTime(0.6, t + 0.018); }
    KW.merke('einsatz', g.id, t);
    if (letzterPlan && modus === 'A' && t < letzterPlan.t + TAKT) lichtA(g, letzterPlan.b, letzterPlan.t, t - 0.02);   /* Rest des schon geplanten Takts */
    if (mitName) plane(t, function (z, sp) { log('name', z, g.id); DG.namen.push([+z.toFixed(4), g.id]); zeigeName(g.name); g.spieler.forEach(function (p) { p.glanz = Math.max(p.glanz, 0.7); }); });
  }
  function setzeAus(g, te) {
    g.aktiv = false; g.ausZeit = te; g.zurueckAb = te + SCHLAG; letzterWechsel = te;
    if (g.nodes) { var t0 = Math.max(KW.ctx.currentTime + 0.02, te - 0.25), a = g.nodes.stand.gain; a.cancelScheduledValues(t0); a.setTargetAtTime(0, t0, 0.12); }
    g.gesetzt = 0; KW.merke('abgang', g.id, te);
  }
  function starteA(t, b, alle) {
    /* Reihenfolge wichtig (Seite 13.12., gemessen): erst alles zurücksetzen und die Gruppen setzen, dann den Takt starten. takt.start() kann den
       ersten Takt sofort planen; ein Zurücksetzen danach ließ die Spuren im nächsten Takt ein zweites Mal starten (+6 dB). */
    modus = 'A'; abTakt = b; runde = 0; uhrTon = !!KW.laeuft; letzterPlan = null; letzteBewegung = KW.uhr();
    G.forEach(function (g) { g.q = {}; g.aktiv = false; g.einZeit = -1; g.ausZeit = -1; g.zurueckAb = -9; });
    letzterWechsel = -9; taktNull = KW.rund(t); musikStart = taktNull;
    var l = alle ? G.filter(function (g) { return S >= g.linie && bereit(g); }) : [GI.celli];
    l.forEach(function (g) { setzeEin(g, taktNull, !alle); });
    taktNull = takt.start(taktNull); musikStart = taktNull;
    setzeZustand('SPIELT');
  }
  /* Einsätze und Abgänge nach Stand: höchstens ein Wechsel je Schlag, Einsatz am eigenen nächsten Notenanfang, mindestens ein Takt dabei */
  function wechsel(j, nurEin) {
    var tmin = j + KW.VORLAUF, frei = letzterWechsel + SCHLAG - 0.001, i, g, te;
    if (frei - tmin > 0.4) return;
    for (i = 0; i < G.length; i++) {
      g = G[i];
      if (g.aktiv || S < g.linie || !bereit(g)) continue;
      te = naechsterEinsatz(g, Math.max(tmin, frei, g.zurueckAb), g.ein[k < 0.5 ? 'ruhig' : 'kraeftig']);
      if (geplant && te > geplant.t - 0.1) return;
      setzeEin(g, te, true); return;
    }
    if (nurEin) return;
    for (i = G.length - 1; i >= 0; i--) {
      g = G[i];
      if (!g.aktiv) continue;
      if (S >= (g.nr === 1 ? 0.02 : g.linie - 0.2)) return;   /* zuletzt gekommen, zuerst gegangen */
      if (j < g.einZeit + TAKT - KW.VORLAUF) return;
      te = naechsterEinsatz(g, Math.max(tmin, frei, g.einZeit + TAKT), g.ein.kraeftig);   /* Ende der laufenden Note: dichtes Raster, kurzes Warten */
      setzeAus(g, te); return;
    }
  }
  function spielt(j) {
    if (S >= GP_LINIE && momentBereit()) {
      geplant = { t: naechsteEins(Math.max(j + KW.VORLAUF, musikStart + TAKT)), art: 'abschlag', fn: abschlag }; entscheid = j; setzeZustand('ABSCHLAG_GEPLANT'); return;
    }
    if (S < 0.02 && j - letzteBewegung >= 0.3) {   /* ganz oben spielt niemand mehr: alle zusammen leise, ohne Fermaten-Akkord */
      var to = j + KW.VORLAUF;
      for (var i = G.length - 1; i >= 0; i--) if (G[i].aktiv || G[i].ausZeit > to) { var g = G[i], war = g.aktiv; g.aktiv = false; g.ausZeit = to; g.gesetzt = 0; if (g.nodes) { var a = g.nodes.stand.gain; a.cancelScheduledValues(to); a.setTargetAtTime(0, to, 0.15); } if (war) KW.merke('abgang', g.id, to); letzterWechsel = to; }   /* schon gehende Gruppen nicht ein zweites Mal als Abgang zählen */
    }
    if (j - letzteBewegung >= 1.0 && S >= 0.02) {
      geplant = { t: naechsterHalbtakt(j + KW.VORLAUF), art: 'fermate', fn: fermate }; entscheid = j; setzeZustand('FERMATE_GEPLANT'); return;
    }
    wechsel(j, false);
    if (!G.some(function (g) { return g.aktiv; }) && j > letzterWechsel + 0.8) { stoppeMusik(j + 0.05, 0.3); setzeZustand('BEREIT'); }
  }
  function fermate(t) {
    var b = Math.floor(posA(t - 0.01) / TAKT) % 8, akk = P.a.akkorde[b], spieler = G.filter(function (g) { return g.aktiv || g.ausZeit > t; }), n = spieler.length;
    var name = akk.fermate + (n >= 6 ? '-voll' : ''), laut = (PLAN.pegel.fermate_laut_nach_gruppen || {})[String(Math.max(1, n))] || 0.45;
    stoppeMusik(t - 0.04, 0.04); fermZeit = t;
    G.forEach(function (g) { g.aktiv = false; });
    fermStimme = spieleEinzel('fermate', name, t, laut);
    KW.merke('fermate', akk.name + ' ' + n, t);
    abTakt = (b + 1) % 8; DG.fermate = { t: t, akkord: akk.name, gruppen: n, weiterMit: abTakt + 1 };
    var zeigH = ersteFermate; ersteFermate = false;
    plane(t, function (z) { log('fermate', z); bildFermate(spieler); if (zeigH) hinweis('Das Orchester wartet auf dich.'); });
    var harfe = (P.klaenge[name] || { noten: [] }).noten.filter(function (nt) { return nt[5] === 'harfe'; });
    harfe.forEach(function (nt) { plane(t + nt[0], function () { funkeGruppe(GI.harfe, nt[3], nt[4] * 0.8); }); });
    setzeZustand('FERMATE');
  }
  function weiter(j) {
    var t = Math.max(j + KW.VORLAUF, fermZeit + 0.01);   /* nie vor dem Halt-Punkt: sonst spielten alte und neue Spuren kurz doppelt */
    if (fermStimme) { fermStimme.stopp(t, 0.25); fermStimme = null; }
    hinweis(''); starteA(t, abTakt, true); KW.merke('weiter', 'takt ' + (abTakt + 1), t);
    plane(t, function (z) { log('weiter', z); G.forEach(function (g) { if (g.aktiv) g.spieler.forEach(function (p) { p.glanz = Math.max(p.glanz, 0.9); p.bogen = null; }); }); });
  }
  function abschlag(t) {
    stoppeMusik(t - 0.06, 0.06); G.forEach(function (g) { g.aktiv = false; });
    spieleEinzel('abschlag', 'abschlag-a', t, EINZEL_LAUT);
    KW.merke('abschlag', 'A', t);
    plane(t, function (z) { log('abschlag', z); bildAbschlag(); });
    gpAb = t + 2.0; gpHinweis = false; setzeZustand('GP_STILLE');
  }
  function schlag(j) {
    var t = j + KW.VORLAUF; tS = t; tF = t + TAKT; hinweis('');
    spieleEinzel('schlag', 'schlag-d', t, EINZEL_LAUT);
    KW.merke('schlag', 'D', t); DG.schlag = { eingabe: j, t: t };
    plane(t, function (z) { log('schlag', z); bildWelle(); });
    P.klaenge['schlag-d'].faecher.forEach(function (f) { plane(t + f.t, function (z) { log('strahl', z, f.index); bildStrahl(f); }); });
    /* Umstellung 14.12. (Lumen): Das Finale hört nur, wer weiter dreht. Nach den Strahlen ein kleiner, ruhiger Hinweis, wenn die Hand stillsteht */
    plane(t + 1.0, function () { if (zustand === 'FINALE' && KW.uhr() - letzteBewegung > 0.3) { hinweis(MOBIL ? 'Wisch weiter, dann spielt das Finale.' : 'Scroll weiter, dann spielt das Finale.'); finaleHinweisBis = KW.uhr() + 4; } });
    modus = 'B'; abTakt = 0; runde = 0; uhrTon = !!KW.laeuft; letzterPlan = null; musikStart = tF; finaleEnde = tF + 2 * LB;
    geplant = { t: finaleEnde, art: 'schluss', fn: schluss };
    G.forEach(function (g) {
      g.aktiv = true; g.einZeit = tF; g.ausZeit = -1; g.q = {}; g.gesetzt = 1;
      if (g.nodes) { var a = g.nodes.stand.gain; a.cancelScheduledValues(tF - 0.02); a.setValueAtTime(0, tF - 0.02); a.linearRampToValueAtTime(1, tF + 0.01); }
    });
    taktNull = takt.start(tF);
    letzteBewegung = j; setzeZustand('FINALE');
  }
  function finale(j) {
    var idle = geplant && geplant.idle;
    if (j - letzteBewegung >= 1.0) {
      if (!idle && geplant) { var t = Math.max(naechsterHalbtakt(j + KW.VORLAUF), tF); if (t < geplant.t - 0.01) { geplant = { t: t, art: 'schluss', idle: true, fn: schluss }; entscheid = j; } }
    } else if (idle && letzteBewegung > entscheid && geplant.t - j > KW.VORLAUF + 0.06) {
      geplant = { t: finaleEnde, art: 'schluss', fn: schluss };
    }
  }
  function schluss(t) {
    /* Gegenprobe 13.12.: Der Schlussakkord schwillt jetzt an (kein zweiter Schlag). Das Finale klingt darum 0,35 s weich in ihn hinein,
       statt in 40 ms abzureißen (sonst hörte man vor dem leisen Anfang ein Loch). */
    stoppeMusik(t - 0.02, 0.35); G.forEach(function (g) { g.aktiv = false; });
    if (finaleHinweisBis) { finaleHinweisBis = 0; plane(t, function () { if (/Finale/.test(hinweisText)) hinweis(''); }); }
    spieleEinzel('schluss', 'schluss-d', t, EINZEL_LAUT);
    KW.merke('schluss', 'D', t); schlussZeit = t;
    plane(t, function (z) { log('schluss', z); bildSchluss(); });
    setzeZustand('SCHLUSS');
  }
  function fertig() {
    setzeZustand('FERTIG'); D.documentElement.classList.add('dg-fuss');   /* der Fuß erscheint erst nach dem Schluss */
    endeEl.hidden = false; requestAnimationFrame(function () { endeEl.classList.add('an'); });
  }
  function zuruecksetzen(alle) {
    endeEl.classList.remove('an'); endeEl.hidden = true; D.documentElement.classList.remove('dg-fuss');
    G.forEach(function (g) { g.ziel = WEISS.slice(); g.farbTempo = 1.5; g.aktiv = false; });
    alleBeimStart = alle; setzeZustand('BEREIT');
    if (!alle) setTimeout(function () { if (zustand === 'BEREIT') hinweis('Scroll langsam nach unten.'); }, 900);
  }
  function halte(grund) {   /* Tab versteckt oder Uhr gewechselt: sauber aus; danach gilt Fermate (weiter mit der nächsten Bewegung) */
    var j = KW.uhr();
    if (zustand === 'SPIELT' || zustand === 'FERMATE_GEPLANT' || zustand === 'ABSCHLAG_GEPLANT') {
      var b = modus === 'A' ? Math.floor(posA(j) / TAKT) % 8 : 0; geplant = null;
      stoppeMusik(j, 0.05); fermZeit = j + 0.06; G.forEach(function (g) { g.aktiv = false; });
      abTakt = (b + 1) % 8; KW.merke('halt', grund, j); setzeZustand('FERMATE');
    } else if (zustand === 'FINALE') {
      geplant = null; stoppeMusik(j, 0.05); if (einzel.schlag) einzel.schlag.stopp(j, 0.05); G.forEach(function (g) { g.aktiv = false; });
      KW.merke('halt', grund, j); fertig();
    } else if (zustand === 'FERMATE' && fermStimme) { fermStimme.stopp(j, 0.05); fermStimme = null; }
  }
  function spieleEinzel(art, name, t, laut) {   /* je Einzelklang höchstens eine laufende Stimme */
    var alt = einzel[art];
    if (alt && alt.ende > KW.uhr() + 0.05 && alt.zeit < t + 0.5 && art !== 'fermate') { KW.merke('verworfen', name, t); return alt; }
    if (alt && art === 'fermate') alt.stopp(t, 0.05);
    var g = buf[name] ? KW.spiele(buf[name], { zeit: t, laut: laut == null ? 1 : laut, name: name, art: 'einzel' }) : null;
    if (!g || g.leer) { KW.merke('einzel-stumm', name, t); return null; }
    einzel[art] = g; return g;
  }

  /* Sofort-Reaktionen auf Eingaben (der Ton folgt der Hand mit genau KW.VORLAUF) */
  function sofort(j) {
    if (!P) return;
    if (zustand === 'BEREIT') {
      if (S >= 0.02 && (summe >= 0.02 || stoss) && G.length && bereit(GI.celli)) {
        ersteBewegung = DG.ersteBewegung = true; hinweis('');
        starteA(j + KW.VORLAUF, 0, alleBeimStart); alleBeimStart = false;
      }
    } else if (zustand === 'FERMATE') {
      if (summe >= 0.03 || stoss) { if (S < 0.02) { if (fermStimme) { fermStimme.stopp(j, 0.3); fermStimme = null; } setzeZustand('BEREIT'); } else weiter(j); }
    } else if (zustand === 'GP_WARTET') {
      if (eingabeNr > gpNr && finaleBereit()) schlag(j);
    }
  }
  function steuern() {
    if (!P) return;
    var j = KW.uhr();
    if (KW.laeuft && !knoten) baueKnoten();
    tempo(j);
    if (modus && uhrTon !== !!KW.laeuft) halte('uhr');
    if (geplant && j > geplant.t - 0.05) { var x = geplant; geplant = null; KW.merke('spaet', x.art, j); x.fn(Math.max(x.t, j + 0.03)); }   /* Notfall: Raster-Rückruf ausgefallen */
    switch (zustand) {
      case 'BEREIT': sofort(j); break;
      case 'SPIELT': spielt(j); break;
      case 'FERMATE_GEPLANT':
        if (letzteBewegung > entscheid && geplant && geplant.t - j > KW.VORLAUF + 0.06) { geplant = null; setzeZustand('SPIELT'); }
        break;
      case 'ABSCHLAG_GEPLANT':
        if (S < GP_LINIE - 0.2 && geplant && geplant.t - j > KW.VORLAUF + 0.06) { geplant = null; setzeZustand('SPIELT'); } else wechsel(j, true);
        break;
      case 'FERMATE': sofort(j); break;
      case 'GP_STILLE': if (j >= gpAb) { setzeZustand('GP_WARTET'); gpWartetSeit = j; gpNr = eingabeNr; } break;
      case 'GP_WARTET':
        sofort(j);
        if (zustand === 'GP_WARTET' && j - gpWartetSeit > 4 && !gpHinweis) { gpHinweis = true; hinweis('Gib den Einsatz.'); }
        break;
      case 'FINALE': finale(j); break;
      case 'SCHLUSS': if (j > schlussZeit + 6) fertig(); break;
      case 'FERTIG': if (S < RESET_LINIE) zuruecksetzen(true); break;
      case 'ZURUECK': if (S < 0.02) zuruecksetzen(false); break;
    }
    regler(j); oberflaeche(j);
  }
  setInterval(steuern, 50);
  DG.begrenzer = 0; DG.spitzeEin = -99;
  setInterval(function () { if (!KW.laeuft) return; var p = KW.pegel(0.12); if (p.reduktion < DG.begrenzer) DG.begrenzer = p.reduktion; var e = KW.db(p.spitzeEin); if (e > DG.spitzeEin) DG.spitzeEin = +e.toFixed(2); }, 100);

  /* Stufenlos: Stand (60 → 100 %, Tiefpass 2,5 → 12 kHz), Mischung ruhig/kräftig (gleich-laut), Hervorhebung (+3 dB / −1,5 dB) */
  var zeig = null, zeigBis = -9, zeigLos = false, mausBewegt = false;
  function hervor(g, j) { return (!zeig || j > zeigBis) ? 1 : (g === zeig ? 1.4125 : 0.8414); }
  function regler(j) {
    if (!knoten) return;
    var c = KW.ctx, now = c.currentTime, fin = zustand === 'FINALE', wr = Math.cos(k * PI / 2), wk = Math.sin(k * PI / 2);
    zeigLos = zeig && j > zeigBis;
    G.forEach(function (g) {
      var n = g.nodes; if (!n) return;
      if (Math.abs(wr - n.wr) > 0.004) { n.ruhig.gain.setTargetAtTime(wr, now, 0.05); n.kraeftig.gain.setTargetAtTime(wk, now, 0.05); n.wr = wr; }
      var p = clamp((S - g.linie) / 0.8, 0, 1), ziel = fin ? 1 : 0.6 + 0.4 * p, hz = fin ? 12000 : 2500 * Math.pow(4.8, p);
      if (g.aktiv && now > g.einZeit + 0.03 && Math.abs(ziel - g.gesetzt) > 0.004) { n.stand.gain.cancelScheduledValues(now); n.stand.gain.setTargetAtTime(ziel, now, 0.05); g.gesetzt = ziel; }
      if (Math.abs(hz - n.hz) > 15) { n.filt.frequency.setTargetAtTime(hz, now, 0.05); n.hz = hz; }
      var hv = hervor(g, j); if (Math.abs(hv - n.hvW) > 0.002) { n.hv.gain.setTargetAtTime(hv, now, zeigLos ? 0.33 : 0.083); n.hvW = hv; }
    });
    if (zeigLos) zeig = null;
  }
  function spielend(g) { return g.aktiv && (zustand === 'SPIELT' || zustand === 'ABSCHLAG_GEPLANT' || zustand === 'FERMATE_GEPLANT' || zustand === 'FINALE'); }
  function gruppeBei(x, y) {
    var dx = (x - 0.5 * B) / Rx, dy = (basisY - y) / Ry; if (dy < -0.06) return null;
    var rp = Math.hypot(dx, dy), thp = Math.atan2(Math.max(0, dy), dx) * 180 / PI, best = null, bw = 1e9;
    G.forEach(function (g) { if (!spielend(g)) return; var w = Math.abs(thp - g.thM) / 40 + Math.abs(rp - g.rM); if (w < bw) { bw = w; best = g; } });
    return bw < 1.2 ? best : null;
  }
  buehne.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch' || zustand === 'VOR_START') return;
    var r = cv.getBoundingClientRect(), g = gruppeBei(e.clientX - r.left, e.clientY - r.top); mausBewegt = true;
    if (!g) return;
    var j = KW.uhr(); if (zeig !== g) { KW.merke('zeigen', g.id, j); DG.zeig.push([+j.toFixed(3), g.id]); }
    zeig = g; zeigBis = j + 3;
  });
  function zeigeTipp(e) {
    var r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, best = null, bd = 70 * skal;
    G.forEach(function (g) { if (!spielend(g)) return; var d = Math.hypot(x - g.cx, y - g.cy); if (d < bd) { bd = d; best = g; } });
    if (!best) return; var j = KW.uhr(); zeig = best; zeigBis = j + 2 * TAKT; KW.merke('zeigen', best.id, j); DG.zeig.push([+j.toFixed(3), best.id]);
  }

  /* ---------- Texte ---------- */
  var nameT = 0, hinweisText = '';
  function zeigeName(t) {
    clearTimeout(nameT);
    if (nameEl.classList.contains('an')) { nameEl.classList.remove('an'); void nameEl.offsetWidth; }
    nameEl.textContent = t; nameEl.classList.add('an');
    nameT = setTimeout(function () { nameEl.classList.remove('an'); }, 1750);
  }
  function hinweis(t) {
    if (t === hinweisText) return; hinweisText = t;
    if (t) { DG.hinweise.push([+KW.uhr().toFixed(3), t]); hinweisEl.textContent = t; hinweisEl.classList.add('an'); } else hinweisEl.classList.remove('an');
  }
  var zeigHinweisGegeben = false, zeigHinweisBis = 0, finaleHinweisBis = 0;
  function oberflaeche(j) {
    for (var i = 0; i < 8 && i < G.length; i++) fortEl[i].classList.toggle('an', zustand !== 'BEREIT' && S >= G[i].linie);
    if (fortEl[8]) fortEl[8].classList.toggle('an', S >= GP_LINIE || /GP|FINALE|SCHLUSS|FERTIG/.test(zustand));
    if (fortEl[9]) fortEl[9].classList.toggle('an', zustand === 'SCHLUSS' || zustand === 'FERTIG');
    if (!zeigHinweisGegeben && GI.violinen && GI.violinen.aktiv && j > GI.violinen.einZeit + 3 && !mausBewegt && zustand === 'SPIELT') {
      zeigHinweisGegeben = true; zeigHinweisBis = j + 4.5; hinweis(MOBIL ? 'Tipp auf eine Gruppe.' : 'Zeig mit der Maus auf eine Gruppe.');
    }
    if (zeigHinweisBis && (j > zeigHinweisBis || mausBewegt || zeig)) { zeigHinweisBis = 0; if (/Gruppe/.test(hinweisText)) hinweis(''); }
    if (finaleHinweisBis && j > finaleHinweisBis) { finaleHinweisBis = 0; if (/Finale/.test(hinweisText)) hinweis(''); }
  }
  if (nochEl) nochEl.addEventListener('click', function () {
    endeEl.classList.remove('an'); setTimeout(function () { endeEl.hidden = true; }, 600); setzeZustand('ZURUECK');
    W.scrollTo({ top: 0, behavior: KW.ruhig ? 'auto' : 'smooth' });
  });

  /* ---------- Start ---------- */
  KW.auf('start', function () {
    if (zustand !== 'VOR_START') return;
    try { if (scrollY > 2) W.scrollTo(0, 0); } catch (e) {}
    S = letztS = leseS(); platzStart = performance.now(); setzeZustand('BEREIT');
    if (G.length) { nameEl.style.opacity = '0.004'; nameEl.textContent = G.map(function (g) { return g.name; }).join(' '); setTimeout(function () { nameEl.style.opacity = ''; if (!nameEl.classList.contains('an')) nameEl.textContent = ''; }, 1200); }
    Promise.resolve(geladenP).then(function () { baueKnoten(); ladeRest(); });
    setTimeout(function () { if (zustand === 'BEREIT' && !ersteBewegung) hinweis('Scroll langsam nach unten.'); }, 1800);
  });
  KW.auf('sichtbar', function (ja) { if (!ja) halte('versteckt'); });

  /* ---------- Licht zum Ton ---------- */
  function log(art, z, extra) { if (DG.licht.length < 9000) DG.licht.push([+z.toFixed(4), +((KW.hoerZeit() - z) * 1000).toFixed(1), art, extra == null ? '' : extra]); }
  function gewicht(f) { return f === 'b' ? 1 : f === 'ruhig' ? Math.cos(k * PI / 2) : Math.sin(k * PI / 2); }
  function zuende(g, nt, f, z, sp) {
    if (!g.aktiv && !(g.ausZeit > z)) return;
    if (z < g.einZeit - 0.025) return;
    var st = nt[4], art = nt[5], midi = nt[3], w = gewicht(f);
    var lvl = (g.gesetzt || 0.6) * w * (1 + 0.4 * k) * hervor(g, KW.uhr());
    var hell = st * lvl; if (hell < 0.04) return;
    log('ton', z, g.id); nachmalen(); g.puls = Math.max(g.puls, hell);
    var pos = midi == null ? -1 : clamp((midi - g.umfang[0]) / Math.max(1, g.umfang[1] - g.umfang[0]), 0, 1), jetzt = performance.now() / 1000;
    if (art === 'pauke' || art === 'trommel') {
      var pk = null, bd = 9; g.spieler.forEach(function (p) { if (art === 'trommel' ? p.gross : !p.gross) { var d = pos < 0 ? 0 : Math.abs(p.lage - pos); if (d < bd) { bd = d; pk = p; } } });
      if (!pk) pk = g.spieler[0]; pk.glanz = Math.max(pk.glanz, hell);
      if (!KW.ruhig) fx.push(art === 'pauke' ? { a: 'ring', x: pk.x, y: pk.y, t0: jetzt, d: 0.6, r: (B < 700 ? 70 : 120) * skal, h: hell * 0.55, w: 1 } : { a: 'ring', x: pk.x, y: pk.y, t0: jetzt, d: 0.75, r: (B < 700 ? 110 : 210) * skal, h: hell * 0.16, w: 7 });
      if (art === 'trommel' && !KW.ruhig) zucken = Math.max(zucken, hell);
      return;
    }
    if (art === 'becken') { flimmern = Math.max(flimmern, hell); return; }
    g.spieler.forEach(function (p) {
      var voll = pos < 0 || Math.abs(p.lage - pos) <= 0.3, a = hell * (voll ? 1 : 0.25);
      p.glanz = Math.max(p.glanz, a);
      if (art === 'lang') p.bogen = { t0: jetzt, d: Math.max(0.4, nt[2]), h: a, auf: 2.1, r: (10 + 8 * st) * skal };
      else if (art === 'kurz' || art === 'zupf') p.strich = { t0: jetzt, l: (6 + 10 * st) * skal, h: a };
      else if (art === 'stoss' && voll) p.flamme = Math.max(p.flamme, a);
      else if (art === 'harfe' && voll && !KW.ruhig && Math.random() < 0.7) fx.push({ a: 'funke', x: p.x, y: p.y - 3, t0: jetzt, d: 0.5, l: 20 * skal, h: a });
    });
  }
  function funkeGruppe(g, midi, st) {
    if (!g || KW.ruhig) return; var pos = clamp((midi - g.umfang[0]) / Math.max(1, g.umfang[1] - g.umfang[0]), 0, 1), jetzt = performance.now() / 1000;
    g.spieler.forEach(function (p) { if (Math.abs(p.lage - pos) <= 0.5) { p.glanz = Math.max(p.glanz, st); fx.push({ a: 'funke', x: p.x, y: p.y - 3, t0: jetzt, d: 0.6, l: 24 * skal, h: st }); } });
    nachmalen();
  }

  /* ---------- Bild: Zeichnen ---------- */
  var fx = [], strahlen = [], welle = null, blitz = 0, dunkel = 1, dunkelZiel = 1, glimmen = 0, flimmern = 0, zucken = 0, platzStart = -1, spur = 0, malTs = -1, bedarf = false, letztMal = 0;
  function bildFermate(gruppen) {
    var jetzt = performance.now() / 1000;
    gruppen.forEach(function (g) { g.fermBogen = { t0: jetzt }; g.spieler.forEach(function (p) { p.strich = null; p.glanz = Math.max(p.glanz, 0.5); }); });
    nachmalen();
  }
  function bildAbschlag() { blitz = 1; dunkelZiel = 0; glimmen = 0.32; strahlen = []; ALLE.forEach(function (p) { p.strich = null; p.bogen = null; }); nachmalen(); }
  function bildWelle() {
    var jetzt = performance.now() / 1000; welle = { t0: jetzt, d: 0.7, r: 1.2 * Math.max(B, H) };
    if (KW.ruhig) { welle = null; dunkelZiel = 1; dunkel = 1; ALLE.forEach(function (p) { p.an = 1; p.glanz = 1; }); }
    else ALLE.forEach(function (p) { p.an = 0; });
    dunkelZiel = 1; dunkel = 1; nachmalen();
  }
  function bildStrahl(f) {
    var jetzt = performance.now() / 1000, rgb = hexRgb(f.farbe);
    strahlen.push({ t0: jetzt, th: f.theta, rgb: rgb, i: f.index, getroffen: false, h: f.rolle === 'aufbluehen' ? 0.55 : 1 });
    nachmalen();
  }
  function bildSchluss() {
    var jetzt = performance.now() / 1000;
    G.forEach(function (g) { g.ziel = WEISS.slice(); g.farbTempo = 10; g.puls = 1; g.nach = 1; g.spieler.forEach(function (p) { p.glanz = Math.max(p.glanz, 1); p.strich = null; p.bogen = null; }); });
    if (!KW.ruhig) for (var i = 0; i < 90; i++) { var p = ALLE[Math.floor(zufall() * ALLE.length)]; fx.push({ a: 'funke', x: p.x + (zufall() - 0.5) * 10, y: p.y, t0: jetzt + zufall() * 3, d: 2 + zufall() * 1.5, l: (50 + zufall() * 90) * skal, h: 0.5 + zufall() * 0.4, rgb: p.g.farbe.slice() }); }
    nachmalen();
  }
  /* Ein Licht, das nach dem eigenen Bild dieses Frames kommt, zeichnet sofort nach (sonst stünde es ein Bild zu spät) */
  function nachmalen() {
    if (bedarf) return; bedarf = true;
    Promise.resolve().then(function () { bedarf = false; var tl = D.timeline && D.timeline.currentTime; if (tl != null && tl === malTs) male(malTs, true); });
  }
  function farbe(rgb, a) { return 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + a.toFixed(3) + ')'; }
  /* Weiches Licht als vorgerechnetes Bild je Farbe (Hof um einen Spieler, Schein über einer Gruppe) */
  /* Alle Farben werden beim Laden vorgerechnet (eine neue Zeichenfläche mitten im Moment kostet Bilder); später nur die nächstliegende */
  var sprites = {}, spriteL = [];
  function sprite(rgb) {
    var key = (rgb[0] >> 3) + ',' + (rgb[1] >> 3) + ',' + (rgb[2] >> 3), s = sprites[key]; if (s) return s;
    var best = null, bd = 1e9;
    for (var i = 0; i < spriteL.length; i++) { var c = spriteL[i].rgb, d = (c[0] - rgb[0]) * (c[0] - rgb[0]) + (c[1] - rgb[1]) * (c[1] - rgb[1]) + (c[2] - rgb[2]) * (c[2] - rgb[2]); if (d < bd) { bd = d; best = spriteL[i].s; } }
    if (best && bd < 900) { sprites[key] = best; return best; }
    return neuesSprite(rgb, key);
  }
  function neuesSprite(rgb, key) {
    var s = D.createElement('canvas'); s.width = s.height = 64; var g = s.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32), c = Math.round(rgb[0]) + ',' + Math.round(rgb[1]) + ',' + Math.round(rgb[2]);
    gr.addColorStop(0, 'rgba(' + c + ',1)'); gr.addColorStop(0.12, 'rgba(' + c + ',0.6)'); gr.addColorStop(0.35, 'rgba(' + c + ',0.16)'); gr.addColorStop(0.7, 'rgba(' + c + ',0.04)'); gr.addColorStop(1, 'rgba(' + c + ',0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64); sprites[key] = s; spriteL.push({ rgb: rgb.slice(), s: s }); return s;
  }
  function spritesVorrechnen() {
    var l = [WEISS, [255, 250, 240], [255, 246, 232]].concat(FARBEN);
    G.forEach(function (g) { for (var i = 1; i <= 8; i++) l.push([0, 1, 2].map(function (c) { return Math.round(WEISS[c] + (g.eigen[c] - WEISS[c]) * i / 8); })); });
    l.forEach(function (rgb) { var key = (rgb[0] >> 3) + ',' + (rgb[1] >> 3) + ',' + (rgb[2] >> 3); if (!sprites[key]) neuesSprite(rgb, key); });
  }
  function male(ts, nach) {
    var jetzt = ts / 1000, dt = nach ? 0 : clamp(jetzt - (letztMal || jetzt), 0, 0.1); if (!nach) letztMal = jetzt; malTs = ts;
    var ruhig = KW.ruhig, gestartet = zustand !== 'VOR_START';
    var platz = platzStart < 0 ? 0 : clamp((ts - platzStart) / 1600, 0, 1);
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.globalCompositeOperation = 'source-over'; cx.globalAlpha = 1; cx.fillStyle = '#050506'; cx.fillRect(0, 0, B, H);
    cx.globalCompositeOperation = 'lighter';
    if (!nach) {
      var f1 = Math.exp(-dt / 0.18); ALLE.forEach(function (p) { p.glanz *= f1; p.flamme *= Math.exp(-dt / 0.25); });
      dunkel += (dunkelZiel - dunkel) * (dunkelZiel < dunkel ? 1 - Math.exp(-dt / 0.04) : 1);
      glimmen *= Math.exp(-dt / 0.65); flimmern *= Math.exp(-dt / 0.3); zucken *= Math.exp(-dt / 0.12);
      var sp = (zustand === 'SPIELT' || zustand === 'FINALE' || zustand === 'ABSCHLAG_GEPLANT' || zustand === 'FERMATE_GEPLANT') ? 40 * k + 6 : 0;
      spur += (sp - spur) * (1 - Math.exp(-dt / 0.12));
    }
    var wr = -1;
    if (welle) { var wp = (jetzt - welle.t0) / welle.d; if (wp >= 1.3) { welle = null; ALLE.forEach(function (p) { if (!p.an) { p.an = 1; } }); } else wr = clamp(wp, 0, 1) * welle.r; }
    var kh = 1 + 0.4 * k, jA = KW.uhr();
    for (var gi = 0; gi < G.length; gi++) {
      var g = G[gi];
      if (!nach) { var fz = 1 - Math.exp(-dt / g.farbTempo * 3); for (var c = 0; c < 3; c++) g.farbe[c] += (g.ziel[c] - g.farbe[c]) * fz; }
      var rgb = [Math.round(g.farbe[0]), Math.round(g.farbe[1]), Math.round(g.farbe[2])], col = 'rgb(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ')';
      var lv = (g.aktiv && jA >= g.einZeit) ? (g.gesetzt || 0.6) * kh * hervor(g, jA) : 0;
      var spr = sprite(rgb);
      g.schein += ((lv > 0 ? 0.6 + 0.4 * Math.min(1, lv) : 0) + 0.8 * g.nach - g.schein) * (nach ? 0 : 1 - Math.exp(-dt / 0.5));
      if (g.schein > 0.01 && gestartet) {   /* ruhiger Schein über einer spielenden Gruppe */
        var gw = Math.max(90, Math.abs(Math.cos(g.th[0] * PI / 180) - Math.cos(g.th[1] * PI / 180)) * Rx * g.rM + 60 * skal) * 1.5, ghh = gw * 0.55;
        cx.globalAlpha = Math.min(1, 0.1 * g.schein * dunkel + g.puls * 0.06 * dunkel); cx.drawImage(spr, g.cx - gw / 2, g.cy - ghh / 2 - 6 * skal, gw, ghh);
      }
      if (g.fermBogen) {   /* Fermate: ein Lichtbogen über der Gruppe dehnt sich mit dem Akkord (0,9 s) und glüht aus (bis 4 s) */
        var fa2 = Math.max(0, jetzt - g.fermBogen.t0);
        if (fa2 > 4.2 || zustand !== 'FERMATE') g.fermBogen = null;
        else {
          var fo = glatt(fa2 / 0.9), fh = fa2 < 0.9 ? fo : Math.max(0, 1 - (fa2 - 0.9) / 3.3), a0 = g.th[0] - 4, a1 = g.th[1] + 4, mid = (a0 + a1) / 2, half = (a1 - a0) / 2 * fo, rb = g.r[1] + 0.05;
          cx.strokeStyle = col; cx.lineCap = 'round';
          [[1.2, 0.75], [6, 0.1], [16, 0.035]].forEach(function (z) {
            cx.lineWidth = z[0] * skal; cx.globalAlpha = z[1] * fh; cx.beginPath();
            for (var bi = 0; bi <= 28; bi++) { var th2 = (mid - half + 2 * half * bi / 28) * PI / 180, bx = 0.5 * B + rb * Math.cos(th2) * Rx, by = basisY - rb * Math.sin(th2) * Ry - 8 * skal; if (bi) cx.lineTo(bx, by); else cx.moveTo(bx, by); }
            cx.stroke();
          });
          cx.lineCap = 'butt';
        }
      }
      if (!nach) { g.puls *= Math.exp(-dt / 0.25); g.nach *= Math.exp(-dt / (zustand === 'SCHLUSS' || zustand === 'FERTIG' ? 3.5 : 2.2)); }
      cx.fillStyle = col; cx.strokeStyle = col;
      for (var pi = 0; pi < g.spieler.length; pi++) {
        var p = g.spieler[pi];
        if (wr >= 0 && !p.an && p.d <= wr) { p.an = 1; p.glanz = Math.max(p.glanz, 1); }
        var atem = 1 + 0.05 * Math.sin(jetzt * 1.2566 + p.atem);
        /* Umstellung 14.12. (Lumen): in Ruhe etwas mehr Licht (vorher 0,24 und 0,2). Der Schlag behält seine Wirkung: davor ist die Bühne in der
           Generalpause dunkel (dunkel = 0), und der Schlag hebt jeden Punkt auf Glanz 1 */
        var basis = gestartet ? (0.33 + 0.4 * lv + 0.55 * g.nach) * atem : 0.28;
        var hell = ((basis + p.glanz * 0.85) * p.tief * p.an) * dunkel + glimmen * 0.5 + blitz;
        var e = platz < 1 ? glatt((platz - p.fy * 0.3) / 0.7) : 1;
        var kxp = p.x + (p.x - pultX) / (p.d || 1) * 2 * zucken, kyp = p.y + (p.y - pultY) / (p.d || 1) * 2 * zucken;
        var x = e < 1 ? p.fx * B + (kxp - p.fx * B) * e : kxp, y = e < 1 ? p.fy * H + (kyp - p.fy * H) * e : kyp;
        if (hell < 0.004) continue;
        if (!ruhig) {
          var hh = hell * 0.6, hs = 1.3 * skal;
          for (var hi = 0; hi < p.hof.length; hi++) {
            var h = p.hof[hi]; if (!nach) h.a += h.w * dt;
            var eh = platz < 1 ? glatt((platz - h.vz) / 0.6) : 1, fl = (h.fl && flimmern > 0.02) ? 1 + 2.2 * flimmern * (0.5 + 0.5 * Math.sin(jetzt * 40 + hi)) : 1;
            var hx = x + Math.cos(h.a) * h.rr * skal * hofS, hy = y + Math.sin(h.a) * h.rr * h.e * skal * hofS;
            if (eh < 1) { hx = h.fx * B + (hx - h.fx * B) * eh; hy = h.fy * H + (hy - h.fy * H) * eh; }
            cx.globalAlpha = Math.min(1, hh * h.h * fl); cx.fillRect(hx - hs / 2, hy - hs / 2, hs, hs);
          }
        }
        var ks = (p.gross ? 3.6 : 2.6) * skal * (MOBIL ? 0.85 : 1);
        if (hell > 0.05) { var gs = (16 + 30 * Math.min(1.2, p.glanz + blitz)) * skal * (p.gross ? 1.4 : 1); cx.globalAlpha = Math.min(1, hell * 0.5); cx.drawImage(spr, x - gs / 2, y - gs / 2, gs, gs); }
        cx.fillStyle = col; cx.globalAlpha = Math.min(1, hell); cx.fillRect(x - ks / 2, y - ks / 2, ks, ks);
        if (p.strich) {
          var sa = Math.max(0, (jetzt - p.strich.t0) / 0.18);
          if (sa >= 1) p.strich = null; else { var sl = p.strich.l * Math.min(1, sa * 4); cx.globalAlpha = Math.min(1, p.strich.h * (1 - sa) * dunkel); cx.fillRect(x - 0.5, y - ks / 2 - sl, 1, sl); }
        }
        if (p.bogen) {
          var bo = p.bogen, ba = Math.max(0, jetzt - bo.t0), ges = bo.fermate || bo.d, aus = 0.3;
          if (ba > ges + aus) p.bogen = null;
          else {
            var oe = bo.auf * Math.min(1, ba / bo.d), sw = ba < ges ? Math.sin(PI * Math.min(1, ba / ges) * (bo.fermate ? 0.5 : 1)) * 0.6 + 0.4 : 1 - (ba - ges) / aus;
            if (bo.fermate && ba > bo.d) sw = Math.max(0, 1 - (ba - bo.d) / (ges + aus - bo.d));
            cx.globalAlpha = Math.min(1, bo.h * sw * dunkel); cx.lineWidth = 1; cx.beginPath(); cx.arc(x, y, bo.r, -PI / 2 - oe / 2, -PI / 2 + oe / 2); cx.stroke();
          }
        }
        if (p.flamme > 0.03) { cx.globalAlpha = Math.min(1, p.flamme * dunkel); var fw = 30 * skal; cx.fillRect(x - fw / 2, y - 0.6, fw, 1.2); cx.globalAlpha = Math.min(1, p.flamme * 0.25 * dunkel); cx.fillRect(x - fw / 2, y - 2.5, fw, 5); }
      }
    }
    if (!nach) blitz = blitz > 0 ? (blitz > 0.9 ? 0.6 : 0) : 0;
    /* Effekte: Ringe (Pauke, Trommel) und Funken (Harfe, Schluss) */
    var neu = [];
    for (var fi = 0; fi < fx.length; fi++) {
      var f = fx[fi], a = (jetzt - f.t0) / f.d;
      if (a < 0) { neu.push(f); continue; } if (a >= 1) continue; neu.push(f);
      if (f.a === 'ring') {
        var rr2 = Math.max(0.5, f.r * (1 - Math.pow(1 - a, 2))), ra = Math.min(1, f.h * (1 - a) * (1 - a) * dunkel); cx.strokeStyle = 'rgb(242,240,235)';
        cx.globalAlpha = ra * 0.7; cx.lineWidth = f.w; cx.beginPath(); cx.arc(f.x, f.y, rr2, 0, 2 * PI); cx.stroke();
        cx.globalAlpha = ra * 0.18; cx.lineWidth = f.w + 8 * skal; cx.beginPath(); cx.arc(f.x, f.y, rr2, 0, 2 * PI); cx.stroke();
      }
      else if (f.a === 'funke') {
        var frgb = f.rgb ? f.rgb.map(Math.round) : [255, 250, 240], fa = Math.min(1, f.h * (1 - a) * (f.rgb ? 1 : dunkel)), fy = f.y - f.l * (1 - Math.pow(1 - a, 2)), fs = 1.7 * skal, fg = 12 * skal;
        cx.globalAlpha = fa * 0.5; cx.drawImage(sprite(frgb), f.x - fg / 2, fy - fg / 2, fg, fg);
        cx.globalAlpha = fa; cx.fillStyle = 'rgb(' + frgb.join(',') + ')'; cx.fillRect(f.x - fs / 2, fy - fs / 2, fs, fs);
      }
    }
    fx = neu.length > 700 ? neu.slice(neu.length - 700) : neu;
    /* Strahlen vom Pult: die Taktstock-Spitze wird zum Prisma */
    var sn = [];
    for (var si = 0; si < strahlen.length; si++) {
      var s = strahlen[si], al = jetzt - s.t0; if (al > 2.4) continue; sn.push(s);
      var pr = clamp(al / 0.18, 0, 1), sa2 = (al < 1.38 ? 1 : Math.max(0, 1 - (al - 1.38) / 1.0)) * s.h, th = s.th * PI / 180;
      var ex = 0.5 * B + 1.16 * Math.cos(th) * Rx, ey = basisY - 1.16 * Math.sin(th) * Ry, mx = pultX + (ex - pultX) * pr, my = pultY + (ey - pultY) * pr;
      var gr = cx.createLinearGradient(pultX, pultY, ex, ey); gr.addColorStop(0, farbe(s.rgb, 0.95 * sa2)); gr.addColorStop(0.75, farbe(s.rgb, 0.45 * sa2)); gr.addColorStop(1, farbe(s.rgb, 0));
      cx.globalAlpha = 1; cx.strokeStyle = gr; cx.lineCap = 'round';
      cx.lineWidth = 34 * skal; cx.globalAlpha = 0.05; cx.beginPath(); cx.moveTo(pultX, pultY); cx.lineTo(mx, my); cx.stroke();
      cx.lineWidth = 9 * skal; cx.globalAlpha = 0.16; cx.beginPath(); cx.moveTo(pultX, pultY); cx.lineTo(mx, my); cx.stroke();
      cx.lineWidth = 1.8 * skal; cx.globalAlpha = 1; cx.beginPath(); cx.moveTo(pultX, pultY); cx.lineTo(mx, my); cx.stroke();
      if (al < 0.5) { var ps = (40 + 60 * (1 - al / 0.5)) * skal; cx.globalAlpha = 0.6 * (1 - al / 0.5) * s.h; cx.drawImage(sprite(s.rgb), pultX - ps / 2, pultY - ps / 2, ps, ps); }
      if (pr >= 1 && !s.getroffen) {
        s.getroffen = true;
        G.forEach(function (g) { if (s.th >= g.th[0] - 6 && s.th <= g.th[1] + 6) { g.ziel = g.eigen.slice(); g.farbTempo = 0.6; g.nach = Math.max(g.nach, s.h); g.spieler.forEach(function (p) { p.glanz = Math.max(p.glanz, 0.9 * s.h); }); } });
      }
    }
    strahlen = sn; cx.lineCap = 'butt';
    if (welle && wr >= 0 && !ruhig) {
      var wa = 1 - clamp((jetzt - welle.t0) / welle.d, 0, 1);
      cx.strokeStyle = 'rgb(250,248,244)';
      [[1.5, 0.55], [7, 0.12], [22, 0.05], [60, 0.022]].forEach(function (z) { cx.lineWidth = z[0] * skal; cx.globalAlpha = z[1] * wa; cx.beginPath(); cx.arc(pultX, pultY, Math.max(1, wr - z[0] * 0.3), PI * 1.02, PI * 1.98); cx.stroke(); });
      cx.globalAlpha = 0.5 * wa * wa; var fs2 = 160 * skal; cx.drawImage(sprite([255, 250, 240]), pultX - fs2 / 2, pultY - fs2 / 2, fs2, fs2);
    }
    /* Blick: feine Linie vom Pult zur hervorgehobenen Gruppe */
    if (zeig && gestartet) {
      var za = clamp((zeigBis - jA) / 1, 0, 1) * 0.16;
      if (za > 0.003) { cx.strokeStyle = 'rgb(' + zeig.farbe.map(Math.round).join(',') + ')'; cx.lineWidth = 0.8; cx.globalAlpha = za; cx.beginPath(); cx.moveTo(pultX, pultY - 4); cx.lineTo(zeig.cx, zeig.cy); cx.stroke(); }
    }
    /* Taktstock-Spitze: atmet, nicht im Takt; Schwung zieht eine Spur */
    if (gestartet) {
      var ta = 0.5 + 0.15 * Math.sin(jetzt * 2 * PI / 4), tr = 2 * skal;
      var hg = cx.createRadialGradient(pultX, pultY, 0, pultX, pultY, 14 * skal); hg.addColorStop(0, 'rgba(255,244,228,' + (0.35 * ta).toFixed(3) + ')'); hg.addColorStop(1, 'rgba(255,244,228,0)');
      cx.globalAlpha = 1; cx.fillStyle = hg; cx.fillRect(pultX - 14 * skal, pultY - 14 * skal, 28 * skal, 28 * skal);
      if (spur > 0.5) { var sg = cx.createLinearGradient(pultX, pultY, pultX, pultY - spur * skal); sg.addColorStop(0, 'rgba(255,244,228,0.55)'); sg.addColorStop(1, 'rgba(255,244,228,0)'); cx.fillStyle = sg; cx.fillRect(pultX - 0.75, pultY - spur * skal, 1.5, spur * skal); }
      cx.fillStyle = 'rgb(255,246,232)'; cx.globalAlpha = ta + 0.2; cx.beginPath(); cx.arc(pultX, pultY, tr, 0, 2 * PI); cx.fill();
    }
    if (!gewaermt && spriteL.length && B > 1) vorwaermen();
    cx.globalAlpha = 1; cx.globalCompositeOperation = 'source-over';
  }
  /* Jede Zeichenart einmal unsichtbar ausführen (erste Nutzung kostet die Grafikkarte sonst bis 0,3 s, gemessen).
     Gegenprobe 13.12.: Vorher lief das alles in EINEM Bild 0,3 s nach dem Klick auf Starten. Gemessen ohne Bildschirm: Stocken von
     465, 285 und 167 ms mitten im Einfliegen der Punkte, und die Taktstock-Spur (Verlauf bei globalAlpha 1) war gar nicht vorgewärmt
     (97 bis 110 ms Stocken genau bei der ersten Bewegung, Licht der ersten Celli-Töne bis 0,22 s zu spät). Jetzt: schon vor dem Klick,
     hinter der Start-Ebene, in kleinen Schritten (ein Schritt je Bild), alle Verläufe auch mit globalAlpha 1. */
  var gewaermt = false, warmSchritt = 0;
  function vorwaermen() {
    var a = 0.004, x = pultX, y = pultY, n = warmSchritt++;
    if (n === 0) {
      cx.globalAlpha = a; cx.strokeStyle = 'rgb(250,248,244)';
      [1.5, 7, 22, 60, 1, 9, 34, 1.8, 12].forEach(function (w) { cx.lineWidth = w * skal; cx.beginPath(); cx.arc(x, y, 0.4 * H, PI * 1.02, PI * 1.98); cx.stroke(); cx.beginPath(); cx.arc(x, y - 0.2 * H, 30, 0, 2 * PI); cx.stroke(); });
    } else if (n === 1 || n === 2) {   /* Strahlen: einmal mit kleinem globalAlpha, einmal mit globalAlpha 1 und fast durchsichtigen Farbstopps */
      FARBEN.forEach(function (rgb, i) {
        var th = (25 + 22 * i) * PI / 180, ex = 0.5 * B + 1.16 * Math.cos(th) * Rx, ey = basisY - 1.16 * Math.sin(th) * Ry, gr = cx.createLinearGradient(x, y, ex, ey), f = n === 1 ? 1 : a;
        gr.addColorStop(0, farbe(rgb, 0.95 * f)); gr.addColorStop(0.75, farbe(rgb, 0.45 * f)); gr.addColorStop(1, farbe(rgb, 0)); cx.strokeStyle = gr; cx.lineCap = 'round';
        cx.globalAlpha = n === 1 ? a : 1;
        [34, 9, 1.8].forEach(function (w) { cx.lineWidth = w * skal; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(ex, ey); cx.stroke(); });
      });
      cx.lineCap = 'butt';
    } else if (n === 3) {   /* Taktstock: Spur (linearer Verlauf), Schein (radialer Verlauf), Spitze */
      [a, 1].forEach(function (ga) {
        var f = ga === 1 ? a : 1; cx.globalAlpha = ga;
        var hg = cx.createLinearGradient(x, y, x, y - 40); hg.addColorStop(0, 'rgba(255,244,228,' + (0.55 * f).toFixed(4) + ')'); hg.addColorStop(1, 'rgba(255,244,228,0)'); cx.fillStyle = hg; cx.fillRect(x - 0.75, y - 40, 1.5, 40);
        var rg = cx.createRadialGradient(x, y - 60, 0, x, y - 60, 14 * skal); rg.addColorStop(0, 'rgba(255,244,228,' + (0.35 * f).toFixed(4) + ')'); rg.addColorStop(1, 'rgba(255,244,228,0)'); cx.fillStyle = rg; cx.fillRect(x - 14 * skal, y - 60 - 14 * skal, 28 * skal, 28 * skal);
      });
      cx.globalAlpha = a; cx.fillStyle = 'rgb(255,246,232)'; cx.beginPath(); cx.arc(x, y - 60, 2, 0, 2 * PI); cx.fill();
    } else if (n - 4 < spriteL.length) {   /* je Bild ein Schein-Bild in allen Größen */
      var sp = spriteL[n - 4]; cx.globalAlpha = a;
      [12, 40, 100, 160, 400].forEach(function (z) { cx.drawImage(sp.s, ((n - 4) * 37) % B, 0.5 * H, z * skal, z * 0.5 * skal); cx.drawImage(sp.s, ((n - 4) * 53) % B, 0.4 * H, z * skal, z * skal); });
    } else gewaermt = true;
  }
  var rafAn = false;
  function lauf(ts) { rafAn = false; if (D.hidden) return; male(ts, false); rafAn = true; requestAnimationFrame(lauf); }
  function starteLauf() { if (!rafAn && !D.hidden) { rafAn = true; letztMal = 0; requestAnimationFrame(lauf); } }
  D.addEventListener('visibilitychange', starteLauf);
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { groesse(); starteLauf(); }); else { groesse(); starteLauf(); }

  /* ---------- Prüf-Schnittstelle ---------- */
  DG.stand = function () {
    return { zustand: zustand, S: +S.toFixed(3), v: +v.toFixed(3), k: +k.toFixed(3), modus: modus, abTakt: abTakt, taktNull: taktNull, runde: runde,
      aktiv: G.filter(function (g) { return g.aktiv; }).map(function (g) { return g.id; }), geplant: geplant ? { t: geplant.t, art: geplant.art } : null,
      quellen: quellen.length, uhr: KW.uhr(), vorlauf: KW.VORLAUF, geladen: Object.keys(buf).length, knoten: knoten, tS: tS, tF: tF };
  };
  DG.gruppen = function () { return G.map(function (g) { return { id: g.id, linie: g.linie, aktiv: g.aktiv, ein: g.einZeit, aus: g.ausZeit, laut: g.nodes ? +g.nodes.stand.gain.value.toFixed(3) : null, farbe: g.farbe.map(Math.round) }; }); };
  DG.partitur = function () { return P; };
})();
