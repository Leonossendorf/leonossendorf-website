/* Ton zu „Für Leon“ (/fuer-leon/). Braucht klangwerk-kern.js (window.KW) und die 3D-Szene (window.__fl).
   Die Reise läuft von selbst wie ein Film: Dann hängt das Bild an der Uhr des Tons, und die zwei großen Schläge sitzen genau im Bild.
   Übernimmt der Besucher mit Scrollen, läuft die Musik im Takt weiter; die Stelle entscheidet nur noch, welche Stimmen zu hören sind.
   d-Moll, Dreiertakt, 160 Schläge je Minute, ein Takt = 1,125 s. Grundlage ist das echte „Schtschedryk“ (Carol of the Bells, Leontowytsch 1916, gemeinfrei).
     Anfang (16 Takte, Schleife ab Takt 0):   a1 das Glocken-Motiv allein · a2 die Linie darunter · a3 der Puls · a4 Drang
     Lied (28 Takte, Schleife ab Takt 116):   r1 das Lied · r2 der Antrieb · r3 Wucht (Posaunen, Hörner, Pauken), wächst von Runde zu Runde
     schlag1  Jochens Zusage (Takt 116): ein Takt Anlauf, dann alles auf einmal; das Lied setzt an seiner vollen Stelle ein
     schlag2  „Dein Team.“ (Takt 256 = fünf Runden später, wieder auf der Eins des Lieds): zwei Takte Paukenwirbel, die Musik hält die Luft an, dann alles
   Danach wird es ruhiger, das Lied läuft bis zum Abspann weiter und verklingt.
   Es gibt keinen Ton-Schalter: Ein Antippen am Anfang startet Bild und Ton zusammen (ohne Antippen darf kein Browser Ton spielen). */
(function () {
  'use strict';
  var KW = window.KW, FL = window.__fl;
  if (!KW || !FL || !FL.takt) return;
  var ORT = '/assets/klang/fuer-leon/', TAKT = FL.takt, H1 = FL.hit1, H2 = FL.hit2, ENDE = FL.ende, BPM = 160;
  var LEAD = [TAKT, 2 * TAKT], SCHLAG_LAUT = [0.8, 0.74];
  var NA = ['a1', 'a2', 'a3', 'a4'], NC = ['r1', 'r2', 'r3'], GRUND = { a: 'a1', c: 'r1' };

  /* ---------- Wie laut jede Stimme an welcher Stelle ist: [Takt, Pegel], dazwischen gerade Linien ---------- */
  var K = {
    a1: [[0, 1.25], [14.5, 1.25], [17, 1], [106.5, 1], [110, .8], [112, .55], [114.6, .4], [116, 0]],
    a2: [[0, 0], [15.5, 0], [17, .95], [106.5, .95], [109.5, .5], [112, 0]],
    a3: [[0, 0], [31.5, 0], [33, .9], [56.5, .9], [58, .6], [61, .6], [63, .9], [88.6, .9], [90, .7], [94.4, .7], [95.6, .9], [107, .9], [110, 0]],
    a4: [[0, 0], [71.5, 0], [73, .85], [88.6, .85], [90, .3], [94.4, .3], [95.6, .85], [106.6, .85], [108.6, 0]],
    r1: [[116, .7], [118, .8], [150.6, .8], [152, .74], [156.6, .74], [158, .8], [254, .8], [255.6, .3], [255.999, .3], [256, .85], [276, .85], [279, .62], [289.5, .62], [291, .7], [296, .68], [304, .52], [308, .45], [333, .45], [339.6, 0]],
    r2: [[116, .7], [118, .8], [150.6, .8], [152, .5], [156.6, .5], [158, .8], [254, .8], [255.6, .2], [255.999, .2], [256, .85], [276, .85], [279, .3], [289.5, .3], [291, .4], [296, .32], [304, .12], [308, 0]],
    r3: [[116, 0], [143.6, 0], [144.6, .35], [150.6, .35], [152, .12], [156.6, .12], [158, .35], [171.6, .35], [172.6, .5], [199.6, .5], [200.6, .7], [227.6, .7], [228.6, .8], [254, .8], [255.5, 0], [255.999, 0], [256, .85], [276, .85], [279, 0]]
  };
  function pegel(n, T) {
    var k = K[n], x = T / TAKT, i;
    if (x <= k[0][0]) return k[0][1];
    for (i = 1; i < k.length; i++) if (x <= k[i][0]) { var a = k[i - 1], b = k[i]; return b[0] === a[0] ? b[1] : a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); }
    return k[k.length - 1][1];
  }
  function artFuer(T) { return T < H1 ? 'a' : 'c'; }
  function phase0(art) { return art === 'a' ? 0 : H1; }

  /* ---------- Laden: beginnt sofort, damit beim Antippen alles da ist. Erst der Anfang, dann das Lied. ---------- */
  var bA = null, bC = null;
  var ladeA = KW.ladeAlle({ a1: ORT + 'a-a1', a2: ORT + 'a-a2', a3: ORT + 'a-a3', a4: ORT + 'a-a4', schlag1: ORT + 'schlag1' }).then(function (b) { bA = b || null; }, function () { bA = null; });
  ladeA.then(function () { return KW.ladeAlle({ r1: ORT + 'ca-r1', r2: ORT + 'ca-r2', r3: ORT + 'wu-r3', schlag2: ORT + 'schlag2' }); }).then(function (b) { bC = b || null; }, function () { bC = null; });
  function da(art) { var b = art === 'a' ? bA : bC; return !!(b && b[GRUND[art]]); }
  function bereitFuer(T) { return da(artFuer(T)) && (T < H1 - 25 || T >= H1 || da('c')); }

  /* ---------- Musik ---------- */
  var akt = null, karte = null, geplant = null, an = false;
  var pVor = null, gesetztUm = 0, sperreBis = 0, schlagUm = -99, bewegtUm = 0, still = false, stillVor = false;
  function neuSet(art, anker, T, weich) {
    var b = art === 'a' ? bA : bC; if (!b || !KW.laeuft) return null;
    var namen = (art === 'a' ? NA : NC).filter(function (n) { return b[n]; }), bufs = {}, laut = {}, zl = {};
    if (!namen.length) return null;
    namen.forEach(function (n) { bufs[n] = b[n]; zl[n] = laut[n] = weich ? 0 : pegel(n, T); });
    var S = KW.spuren(bufs, { bpm: BPM, schlaege: 3, takte: art === 'a' ? 16 : 28, nachklang: 4, an: namen, laut: laut });
    S.start(anker);
    return { art: art, S: S, zuletzt: zl, namen: namen };
  }
  function leise(set, dauer) {
    if (!set) return;
    set.namen.forEach(function (n) { try { set.S.laut(n, 0, dauer, 'sofort'); } catch (e) {} });
    setTimeout(function () { try { set.S.stopp('sofort', 0.1); } catch (e) {} }, dauer * 1000 + 500);
  }
  function setzePegel(T, dauer, alle) {
    if (!akt) return;
    akt.namen.forEach(function (n) {
      var w = pegel(n, T); if (still) w = n === GRUND[akt.art] ? w * 0.5 : 0;
      if (!alle && akt.zuletzt[n] != null && Math.abs(akt.zuletzt[n] - w) < 0.012) return;
      akt.zuletzt[n] = w; akt.S.laut(n, w, dauer, 'sofort');
    });
  }
  function geplantWeg() {
    var g = geplant; if (!g) return; geplant = null; sperreBis = 0;
    try { if (g.griff && g.griff.stopp) g.griff.stopp(null, 0.25); } catch (e) {}
    if (g.neu) { try { g.neu.S.stopp('sofort', 0.05); } catch (e) {} }
  }
  /* Der Schlag wird geplant, sobald er in Reichweite ist: Sein Anlauf beginnt vor dem Bild, der Schlag selbst sitzt auf die Probe genau auf der Eins. */
  function planeSchlag(nr, T) {
    if (geplant || !karte || !akt) return;
    var H = nr === 1 ? H1 : H2, vor = LEAD[nr - 1];
    if (T >= H - 0.005 || T < H - vor - 0.7 || !da('c')) return;
    if (akt.art !== (nr === 1 ? 'a' : 'c')) return;
    var j = KW.uhr(), tH = karte.t0 + (H - karte.T0); if (tH - j < 0.06) return;
    var buf = nr === 1 ? bA && bA.schlag1 : bC && bC.schlag2, start = Math.max(j + 0.03, tH - vor), griff = null;
    if (buf) griff = KW.spiele(buf, { zeit: start, versatz: vor - (tH - start), laut: SCHLAG_LAUT[nr - 1], name: 'schlag' + nr });
    if (nr === 1) {
      akt.namen.forEach(function (n) { akt.S.laut(n, n === 'a1' ? 0.3 : 0, 0.6, start); akt.zuletzt[n] = -1; });   /* unter dem Anlauf nur noch leise das Motiv */
      akt.S.stopp(tH, 0.05);
      geplant = { nr: 1, zeit: tH, griff: griff, neu: neuSet('c', tH, H1, false), alt: akt };
    } else {
      akt.namen.forEach(function (n) {                                                                                 /* die Musik hält die Luft an, dann alles */
        akt.S.laut(n, pegel(n, H2 - 0.02), 0.9, start); akt.S.laut(n, pegel(n, H2), 0.03, tH); akt.zuletzt[n] = pegel(n, H2);
      });
      geplant = { nr: 2, zeit: tH, griff: griff, neu: null, alt: null };
    }
    sperreBis = tH + 0.15;
  }
  /* Bild und Ton an eine gemeinsame Uhr hängen: Stelle T der Reise ist zur Ton-Zeit t0 zu hören. */
  function karteNeu(T) {
    if (!KW.laeuft || !bereitFuer(T) || T >= ENDE - 0.3) { karte = null; return; }
    geplantWeg();
    var j = KW.uhr(), t0 = j + 0.1, art = artFuer(T), alt = akt;
    karte = { t0: t0, T0: T, seit: performance.now() };
    akt = neuSet(art, t0 - (T - phase0(art)), T, T > 0.05 && !!alt);
    if (alt) leise(alt, 0.3);
    still = stillVor = false; gesetztUm = 0; sperreBis = 0; bewegtUm = j;
    if (akt) { setzePegel(T, 0.35, true); planeSchlag(1, T); planeSchlag(2, T); } else karte = null;
  }
  /* Von Hand über einen der zwei Schläge gescrollt: Er kommt sofort, das Lied setzt neu ein. */
  function handSchlag(nr) {
    var j = KW.uhr(); if (j - schlagUm < 4 || !da('c')) return;
    var buf = nr === 1 ? bA && bA.schlag1 : bC.schlag2, t = j + 0.04, alt = akt;
    if (buf) KW.spiele(buf, { zeit: t, versatz: LEAD[nr - 1], laut: SCHLAG_LAUT[nr - 1], name: 'schlag' + nr });
    schlagUm = t; akt = neuSet('c', t, nr === 1 ? H1 : H2, false); if (alt) leise(alt, 0.08);
    sperreBis = t + 0.25; still = stillVor = false; bewegtUm = j;
  }

  /* jedes Bild von der Szene gerufen */
  FL.ton = function (T, auto) {
    var p0 = pVor; pVor = T;
    if (!KW.laeuft || KW.ohneTon) return;
    var j = KW.uhr();
    if (p0 == null || Math.abs(T - p0) > 0.004) bewegtUm = j;
    if (geplant && j >= geplant.zeit) { if (geplant.neu) akt = geplant.neu; schlagUm = geplant.zeit; geplant = null; }
    if (auto) {
      if (!karte) { karteNeu(T); if (!karte) return; }
      if (!akt && !geplant) { karteNeu(T); if (!akt) return; }
      still = false;
      if (!geplant) {
        if (akt.art !== artFuer(T) && Math.abs(T - H1) > 1.5 && j - schlagUm > 3) { karteNeu(T); if (!akt) return; }   /* z. B. das Lied war beim Schlag noch nicht geladen */
        planeSchlag(1, T); planeSchlag(2, T);
      }
    } else {
      if (geplant) return;
      if (T >= ENDE - 0.05) { if (akt) { leise(akt, 0.6); akt = null; } return; }
      if (p0 != null && T > p0 && T - p0 < 6 && akt) { if (p0 < H1 && T >= H1) handSchlag(1); else if (p0 < H2 && T >= H2 && akt.art === 'c') handSchlag(2); }
      if (!akt || (akt.art !== artFuer(T) && j > sperreBis)) {
        if (!da(artFuer(T))) return;
        var alt = akt; akt = neuSet(artFuer(T), j + 0.05, T, true); if (alt) leise(alt, 0.4); gesetztUm = 0;
        if (!akt) return;
      }
      still = j - bewegtUm > 1.6;
    }
    if (j < sperreBis) return;
    if (still !== stillVor) { stillVor = still; gesetztUm = j; setzePegel(T, still ? 2.5 : 0.5, true); return; }   /* Stillstand: Die Musik atmet aus, das Motiv bleibt leise */
    if (j - gesetztUm < 0.09) return;
    gesetztUm = j; setzePegel(T, 0.5);
  };
  FL.tonLauf = function (T) { karte = null; if (KW.laeuft && !KW.ohneTon) karteNeu(T); };
  FL.tonHalt = function (T, amEnde) {
    karte = null;
    if (geplant) {                                                                                 /* mitten im Anlauf angehalten: den Schlag zurücknehmen */
      var g = geplant, alt = g.nr === 1 ? g.alt : null; geplantWeg();
      if (alt) { alt.namen.forEach(function (n) { try { alt.S.laut(n, 0, 0.2, 'sofort'); } catch (e) {} }); if (akt === alt) akt = null; }
      else if (akt) { akt.zuletzt = {}; setzePegel(T, 0.4, true); }
    }
    if (amEnde && akt) { var s = akt; akt = null; leise(s, 1.2); }
    if (KW.laeuft) bewegtUm = KW.uhr();
  };
  /* Stelle der Reise nach der Uhr des Tons (null = der Ton gibt gerade keinen Takt vor) */
  FL.tonUhr = function () {
    if (!karte || !KW.laeuft || !KW.ctx || KW.ctx.state !== 'running') return null;
    var h = KW.hoerZeit(); return h <= karte.t0 ? karte.T0 : karte.T0 + (h - karte.t0);
  };
  /* true, solange der Ton nach dem Start noch nicht aus den Boxen kommt: Das Bild wartet diesen Augenblick, dann beginnen beide zusammen. */
  FL.tonAnlauf = function () {
    return !!(karte && KW.laeuft && KW.ctx && KW.ctx.state === 'running' && performance.now() - karte.seit < 700 && KW.hoerZeit() < karte.t0);
  };
  FL.tonAn = function () { an = true; try { KW.stumm(false); } catch (e) {} try { KW.start(); } catch (e) {} };
  FL.tonBereit = function () { if (KW.ohneTon) return true; var T = FL.zeit ? FL.zeit() : 0; return bereitFuer(T) && (!an || !!KW.laeuft); };
  FL.tonStand = function () {
    var p = null; try { p = KW.pegel ? KW.pegel(0.3) : null; } catch (e) {}
    return { laeuft: !!KW.laeuft, an: an, a: !!bA, c: !!bC, art: akt ? akt.art : null, pegel: akt ? akt.zuletzt : null, karte: karte ? { t0: karte.t0, T0: karte.T0 } : null,
      geplant: geplant ? { nr: geplant.nr, zeit: geplant.zeit } : null, still: still, uhr: KW.laeuft ? KW.uhr() : null, hoer: KW.laeuft ? KW.hoerZeit() : null,
      stand: akt ? akt.S.stand() : null, mess: p };
  };
  /* Läuft die Reise schon, bevor diese Datei da war (oder ohne Antippen): Das nächste Antippen holt den Ton dazu. */
  ['pointerdown', 'keydown'].forEach(function (ev) { addEventListener(ev, function () { if (!an && FL.laeuft && FL.laeuft()) FL.tonAn(); }, true); });
})();
