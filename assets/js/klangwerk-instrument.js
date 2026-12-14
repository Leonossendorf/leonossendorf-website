/* Klangwerk, Versuch 3 „Instrument“: die Lichtharfe (Schritt Seite, 13.12.2026).
   Vierzehn Lichtfäden aus Punkten. Überstreichen spielt sie, jeder Ton rastet auf den Schlag und nimmt nur Töne des Akkords, der beim
   Erklingen gilt. Die erste Überquerung setzt die Eins, die Begleitung (vier Spuren) wächst mit der Spiel-Dichte. Echo nach 2, 4, 6 Takten.
   Klick = Grundton, Halten und Loslassen = Stille, dann EIN Schlag mit dem Orchester. Tastatur, drei Klangfarben, „Ohne Hilfe anhören“,
   Hör-Logo-Antwort auf L-I-C-H-T. Alles Licht zum Ton über KW.zeichneZu. Plan: C:/Users/Leon/.lumen-bau/klang/recherche/instrument.md.
   Prüf-Schnittstelle: window.KWI (Zustand, Fäden in Bildschirm-Koordinaten, Licht-Protokoll); Töne stehen in KW.protokoll
   ({art: 'live' | 'echo' | 'grund' | 'schlag' | 'anlauf' | 'logo' | 'roh' | 'motiv', faden, midi, raster, ueberquert, warte}). */
(function () {
  'use strict';
  var W = window, D = document, KW = W.KW;
  if (!KW) return;
  var wurzel = D.querySelector('[data-ins]'); if (!wurzel) return;
  var leinwand = wurzel.querySelector('[data-ins-feld]'), cx = leinwand.getContext('2d');
  var hinweisEl = wurzel.querySelector('[data-ins-hinweis]'), vorfEl = wurzel.querySelector('[data-ins-vorf]');
  var ohneKnopf = wurzel.querySelector('[data-ins-ohne]'), neuKnopf = wurzel.querySelector('[data-ins-neu]'), weiterEl = wurzel.querySelector('[data-ins-weiter]');
  var farbKnoepfe = [].slice.call(wurzel.querySelectorAll('[data-ins-farbe]'));
  var MOBIL = !!(W.matchMedia && W.matchMedia('(pointer: coarse)').matches);
  var V1 = MOBIL ? 0.06 : 0.03;                       /* Vorlauf für Einzeltöne */
  var BASIS = '/assets/klang/instrument/';
  var SCHLAG = 60 / 90, ACHTEL = SCHLAG / 2, SECH = SCHLAG / 4, ZW = SCHLAG / 8, TAKT = SCHLAG * 4;
  var FOLGE = ['Dm', 'Bb', 'F', 'C', 'Dm', 'Bb', 'Gm', 'A'], N = 14, SPUREN = ['puls', 'herz', 'bewegung', 'weite', 'glanz'];
  var ECHO_F = [0.5, 0.25, 0.12];
  /* Plan B ist Standard (Lumen, bau-instrument.md Punkt 3): gemessen lag die Wartezeit langsamer Töne mit Sechzehnteln und 35 ms Gnadenfenster
     im Median bei 96 ms (über 90). Darum: Gnadenfenster 60 ms, langsame Einzeltöne auf Zweiunddreißigstel. ?planb=0 zeigt den Plan A. */
  /* Umstellung 14.12.: schnelle Striche auf Vierundsechzigstel (42 ms) statt Zweiunddreißigstel. Gemessen lagen die Töne schneller Striche
     bis 307 ms hinter der Hand (Median bis 207 ms), weil jeder Ton mindestens 83 ms nach dem vorigen kam, die Hand aber alle 30 ms einen
     Faden überquert. Jetzt rückt ein Lauf in 42-ms-Schritten nach und bleibt höchstens ein halbes Vierundsechzigstel hinter seinem ersten Ton. */
  var P = { gnade: 0.06, langsam: ZW, schnellRaster: ZW / 2, maxSchlag: 16, schnellAb: 0.11, rueckstau: 0.5, wartend: 0.045 };
  if (/[?&]planb=0/.test(location.search)) { P.gnade = 0.035; P.langsam = SECH; }
  var jetztS = function () { return performance.now() / 1000; };
  function db2(x) { return Math.pow(10, x / 20); }
  function glatt(a, b, x) { var u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); }
  function hex(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }

  /* ---------- Texte ---------- */
  var TXT = {
    satz: MOBIL ? 'Streich mit dem Finger über die Lichtfäden. Falsch geht nicht.' : 'Fahr mit der Maus über die Lichtfäden. Falsch geht nicht.',
    h1: MOBIL ? 'Streich mit dem Finger über die Fäden.' : 'Fahr mit der Maus über die Fäden.',
    h2: MOBIL ? 'Jetzt einmal lange drücken. Und loslassen.' : 'Jetzt einmal gedrückt halten. Und loslassen.',
    h3: 'Die Tastatur spielt auch. Leertaste ist der Schlag.',
    laedt: 'lädt …', roh: 'So klingt dein Spiel ohne Hilfe …', mit: '… und so mit Hilfe.', aus: 'Ton ist aus.'
  };
  var satzEl = D.querySelector('.kw-start-satz'); if (satzEl) satzEl.textContent = TXT.satz;

  /* ---------- Zustand ---------- */
  var J = null, S = null, takt = KW.takt({ bpm: 90, schlaege: 4 });
  var Z = {
    zustand: 'wartet', anker: 0, ankerListe: [], logoVon: -1, logoBis: -1, gestartet: false, startPerf: 0,
    letzteEingabe: -1e9, toene: 0, ersterTon: -1, liveZeiten: [], dichte: 0, dichteT: 0,
    modus: 'normal', stilleVon: -1, schlagZeit: -1e9, letzterSchlag: -1e9, schlagPerf: -1e9, erstSchlagUhr: -1,
    farbe: 'harfe', gehalten: false, still: false, spurenAusBis: 0, endeGeplant: false, timer: [],
    proSchlag: {}, roh: [], vorf: null, tasten: [], tastenSlot: null, hinweis: null, h2: false, h3: false, hoch: false,
    letzterGrund: -1e9, versteckt: false, motivBis: -1e9
  };
  var BUF = { begleitung: null, schlag: {}, grund: {}, anlauf: null, logo: null };
  var INS = {}, BUS = null, anlaufG = null, echos = [], glut = [];
  var geladen = { json: false, zuerst: false, dann: false, spaeter: false };

  /* ---------- Geometrie ---------- */
  var G = { w: 0, h: 0, dpr: 1, schmal: false, x0: 0, x1: 0, feldUnten: 0, feldOben: 0 }, F = [], staub = null;
  function geometrie() {
    var r = leinwand.getBoundingClientRect(), alt = G.w ? { w: G.w, h: G.h } : null;
    G.w = r.width; G.h = r.height; G.dpr = Math.min(1.5, W.devicePixelRatio || 1); G.schmal = G.w < 860;
    leinwand.width = Math.round(G.w * G.dpr); leinwand.height = Math.round(G.h * G.dpr);
    var a = G.schmal ? 0.06 : 0.09, b = G.schmal ? 0.94 : 0.91;
    G.x0 = G.w * a; G.x1 = G.w * b; G.feldUnten = G.h - (G.schmal ? 112 : 72); G.feldOben = G.schmal ? 70 : 76;
    var abst = G.schmal ? 7 : 6;
    for (var i = 0; i < N; i++) {
      var f = F[i] || (F[i] = { schw: [], farbT: -9, farbA: 0, farbRgb: [255, 255, 255], zug: null, zuck: -9, boden: -9, glanz: 0, apex: 0.5, gluehen: -9 });
      var q = i / 13;
      f.x = G.x0 + q * (G.x1 - G.x0);
      f.oben = G.schmal ? G.h * (0.20 + 0.22 * Math.pow(q, 1.3)) : G.h * (0.12 + 0.30 * Math.pow(q, 1.3));
      f.unten = (G.schmal ? 0.80 : 0.84) * G.h;
      f.n = Math.max(2, Math.floor((f.unten - f.oben) / abst) + 1);
      f.jit = new Float32Array(f.n); for (var j = 0; j < f.n; j++) f.jit[j] = (Math.random() * 2 - 1) * 0.5;
    }
    if (hinweisEl) hinweisEl.style.bottom = (G.h - F[0].unten + 0.06 * G.h) + 'px';
    if (!staub || (alt && (Math.abs(alt.w - G.w) > 1 || Math.abs(alt.h - G.h) > 1))) baueStaub(alt);
  }
  function baueStaub(alt) {
    var n = G.schmal ? 350 : 900, s = staub;
    if (s && alt) {   /* Größe geändert: Staub anteilig mitnehmen */
      var sx = G.w / alt.w, sy = G.h / alt.h;
      for (var k = 0; k < s.n; k++) { s.hx[k] *= sx; s.hy[k] *= sy; s.x[k] *= sx; s.y[k] *= sy; }
      return;
    }
    s = staub = { n: n, x: new Float32Array(n), y: new Float32Array(n), vx: new Float32Array(n), vy: new Float32Array(n), hx: new Float32Array(n), hy: new Float32Array(n),
      ph: new Float32Array(n), w: new Float32Array(n), r: new Float32Array(n) };
    for (var i = 0; i < n; i++) {
      s.hx[i] = Math.random() * G.w; s.hy[i] = Math.random() * G.h; s.x[i] = s.hx[i]; s.y[i] = s.hy[i];
      s.ph[i] = Math.random() * 6.283; s.w[i] = Math.random() * 6.283; s.r[i] = Math.sqrt(Math.random());
    }
  }
  function fadenVonX(x) { return Math.max(0, Math.min(N - 1, Math.round((x - G.x0) / (G.x1 - G.x0) * 13))); }

  /* ---------- Harmonie und Raster ---------- */
  function ankerBei(t) { var a = Z.anker; for (var i = 0; i < Z.ankerListe.length; i++) if (t >= Z.ankerListe[i].ab - 1e-6) a = Z.ankerListe[i].anker; return a; }
  function akkordBei(t) {
    if (t >= Z.logoVon - 1e-6 && t < Z.logoBis - 1e-6) return 'D';
    var k = Math.floor((t - ankerBei(t)) / TAKT + 1e-6); return FOLGE[((k % 8) + 8) % 8];
  }
  function tonVon(i, t) { return J.saiten[akkordBei(t)][i]; }
  function raster(t, per) { var n = Math.ceil((t - Z.anker) / per - 1e-6); return KW.rund(Z.anker + n * per); }
  function rasterVor(t, per) { var n = Math.floor((t - Z.anker) / per + 1e-6); return KW.rund(Z.anker + n * per); }
  function schlagNr(t) { return Math.floor((t - Z.anker) / SCHLAG + 1e-6); }
  function slot(t) { var k = schlagNr(t), s = Z.proSchlag[k]; if (!s) s = Z.proSchlag[k] = { live: 0, echo: [] }; return s; }
  function aufraeumen() { var g = schlagNr(KW.uhr()) - 4; for (var k in Z.proSchlag) if (+k < g) delete Z.proSchlag[k]; }

  /* ---------- Laden ---------- */
  function baueInstrument(name) {
    if (INS[name]) return INS[name];
    var kf = J.klangfarben[name], listen = kf.proben ? [kf.proben] : [kf.proben_a, kf.proben_b];
    var o = INS[name] = { name: name, wechsel: 0, bereit: false, hall: kf.hall || 0.25,
      ins: listen.map(function (p) { return KW.instrument({ name: name, proben: p, laut: J.lautstaerke.instrument || 0.8, stimmen: listen.length > 1 ? 8 : 14, ausklang: 0.3, hall: 0 }); }) };
    o.laden = Promise.all(o.ins.map(function (i) { return i.lade(); })).then(function () { o.bereit = o.ins.every(function (i) { return i.geladen; }); return o; });
    o.laden.catch(function (e) { W.console && console.warn('Instrument ' + name + ': ' + e); });
    return o;
  }
  function ladeGrund(farbe) {
    return Promise.all(Object.keys(J.einzelklaenge.grund).filter(function (a) { return a !== 'hinweis'; }).map(function (a) {
      return KW.lade(J.einzelklaenge.grund[a].datei[farbe]).then(function (b) { (BUF.grund[farbe] = BUF.grund[farbe] || {})[a] = b; });
    }));
  }
  function laden() {
    fetch(BASIS + 'instrument.json').then(function (r) { if (!r.ok) throw new Error('instrument.json ' + r.status); return r.json(); }).then(function (j) {
      J = j; geladen.json = true;
      var sp = j.begleitung.spuren, liste = {};
      SPUREN = SPUREN.filter(function (n) { return sp[n] && sp[n].datei; });
      SPUREN.forEach(function (n) { liste[n] = sp[n].datei; });
      var h = baueInstrument('harfe');
      return Promise.all([KW.ladeAlle(liste), h.laden]);
    }).then(function (r) {
      var b = r[0]; BUF.begleitung = b;
      if (b && b.puls) {
        var laut = {}; SPUREN.forEach(function (n) { laut[n] = n === 'puls' ? 0.7 : 0.001; });
        S = KW.spuren(b, { takt: takt, takte: J.tempo.takte, nachklang: J.begleitung.nachklang_s || 3, an: ['puls'], laut: laut });
        S.auf('runde', bilderZurRunde);
      }
      geladen.zuerst = true; wennBereit();
      /* dann: Schlag, Anlauf, Grundton Harfe (vor den Hinweisen auf das Halten) */
      var sk = J.einzelklaenge.schlag, jobs = [];
      Object.keys(sk).forEach(function (a) { if (sk[a] && sk[a].datei) jobs.push(KW.lade(sk[a].datei).then(function (x) { BUF.schlag[a] = x; })); });
      jobs.push(KW.lade(J.einzelklaenge.anlauf.datei).then(function (x) { BUF.anlauf = x; }));
      jobs.push(ladeGrund('harfe'));
      /* Gegenprobe 13.12.: der D-Dur-Takt unter der Hör-Logo-Antwort (29 kB) gleich mit; vorher kam er erst 8 s nach dem Start, wer früher „licht“ tippte, bekam die Antwort ohne ihn */
      jobs.push(KW.lade(J.einzelklaenge.logo_takt.datei).then(function (x) { BUF.logo = x; }));
      return Promise.all(jobs);
    }).then(function () { geladen.dann = true; }).catch(function (e) { W.console && console.warn('Instrument laden: ' + e); });
  }
  function ladeSpaeter() {
    if (geladen.spaeter || !geladen.dann || !J) return;
    geladen.spaeter = 'laeuft';
    Promise.all([baueInstrument('klavier').laden, baueInstrument('streicher').laden, ladeGrund('klavier'), ladeGrund('streicher'),
      BUF.logo ? null : KW.lade(J.einzelklaenge.logo_takt.datei).then(function (x) { BUF.logo = x; })]).then(function () { geladen.spaeter = true; }, function (e) { geladen.spaeter = false; W.console && console.warn(e); });
  }
  var bereitWarte = [];
  function wennBereit(fn) { if (fn) bereitWarte.push(fn); if (geladen.zuerst) bereitWarte.splice(0).forEach(function (f) { f(); }); }

  /* ---------- Ausgänge (eigene Busse am KW.ziel, erst ab KW.laeuft) ---------- */
  /* Gegenprobe 13.12.: eigener Hall statt KW.hall. Der gemeinsame Hall des Kerns lässt sich nicht stumm schalten: Sein Nachklang
     (2,6 s) lief in die Stille vor dem Schlag hinein, der Pegel fiel nach dem Loslassen nur um 11 dB statt 15. Dieser Hall ist gleich
     gebaut (Rauschen, das in 2,6 s abklingt und dunkler wird, ohne Tiefen unter 140 Hz), hängt aber hinter einem eigenen Tor, das die Stille mitschließt. */
  function raum(c) {
    var r = c.sampleRate, dauer = MOBIL ? 1.9 : 2.6, n = Math.floor(r * dauer), b = c.createBuffer(2, n, r), vor = Math.floor(r * 0.018), tau = (MOBIL ? 1.7 : 2.3) / 6.9;
    for (var k = 0; k < 2; k++) {
      var d = b.getChannelData(k), lp = 0, s = 0;
      for (var i = vor; i < n; i++) {
        var t = (i - vor) / r, a = Math.min(1, t / 0.012) * Math.exp(-t / tau), hell = 0.55 * Math.exp(-t / 0.9) + 0.08;
        lp += hell * ((Math.random() * 2 - 1) - lp); d[i] = lp * a; s += d[i] * d[i];
      }
      [[0.011, 0.5], [0.017, -0.35], [0.023, 0.3], [0.031, -0.22], [0.041, 0.16]].forEach(function (x, j) {
        var p = vor + Math.floor(r * (x[0] + (k ? 0.0013 * (j + 1) : 0))); if (p < n) { d[p] += x[1] * 0.25; s += 0.01; }
      });
      var f = Math.sqrt(0.5 / s); for (var m = 0; m < n; m++) d[m] *= f;
    }
    return b;
  }
  function busse() {
    if (BUS || !KW.laeuft || !KW.ctx || !KW.ziel) return BUS;
    var c = KW.ctx;
    var hallEin = c.createGain(), hp = c.createBiquadFilter(), conv = c.createConvolver(), rueck = c.createGain(), tor = c.createGain();
    hp.type = 'highpass'; hp.frequency.value = 140; hp.Q.value = 0.6; conv.normalize = false; conv.buffer = raum(c); rueck.gain.value = 0.9;
    hallEin.connect(hp); hp.connect(conv); conv.connect(rueck); rueck.connect(tor); tor.connect(KW.ziel);
    function bus(lp, hall) {
      var ein = c.createGain(), aus = c.createGain(), z = ein, s = c.createGain();
      if (lp) { var f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; f.Q.value = 0.5; ein.connect(f); z = f; }
      z.connect(aus); aus.connect(KW.ziel); s.gain.value = hall; aus.connect(s); s.connect(hallEin);
      return { ein: ein, aus: aus };
    }
    var hs = function (n, v) { return J && J.klangfarben[n] && J.klangfarben[n].hall || v; };
    BUS = { harfe: bus(0, hs('harfe', 0.25)), klavier: bus(0, hs('klavier', 0.2)), streicher: bus(0, hs('streicher', 0.3)), echo1: bus(2500, 0.3), echo2: bus(1200, 0.3), hall: { ein: hallEin, aus: tor } };
    return BUS;
  }
  function ducke(von, bis) {   /* Stille: alle Spiel- und Echo-Busse in 80 ms aus, zum Schlag wieder auf */
    if (!busse()) return;
    Object.keys(BUS).forEach(function (k) {
      var g = BUS[k].aus.gain; g.cancelScheduledValues(von); g.setValueAtTime(g.value, von); g.linearRampToValueAtTime(0, von + 0.08);
      g.setValueAtTime(0, Math.max(von + 0.09, bis - 0.004)); g.linearRampToValueAtTime(1, Math.max(von + 0.1, bis));
    });
  }
  function busAuf() { if (!BUS) return; var t = KW.ctx.currentTime; Object.keys(BUS).forEach(function (k) { var g = BUS[k].aus.gain; g.cancelScheduledValues(t); g.setTargetAtTime(1, t, 0.02); }); }

  /* Ton spielen (Klangfarbe, Faden, Zeit, Stärke, Ziel) */
  function spieleTon(farbe, midi, t, st, i, ziel) {
    var o = INS[farbe]; if (!o || !o.bereit) { o = INS.harfe; if (!o || !o.bereit) return null; }
    var I = o.ins[o.wechsel++ % o.ins.length];
    return I.spiele(midi, t, { staerke: st, pan: J.faeden.pan[i] || 0, ziel: ziel || (busse() && BUS[o.name].ein), hall: 0 });
  }

  /* ---------- Licht zum Ton ---------- */
  var licht = [];   /* Protokoll für die Prüfung: Bild-Zeitpunkt gegen Ton-Zeitpunkt */
  function zuTon(t, art, i, fn) {
    KW.zeichneZu(t, function (zeit, spaet) {
      if (licht.length > 3000) licht.splice(0, 1000);
      licht.push({ t: t, spaet: spaet, hoer: KW.hoerZeit(), art: art, faden: i, perf: performance.now() });
      fn(zeit, spaet);
    });
  }
  function anschlag(i, A, apex, farbStark) {   /* Saite los: schwingt, Farbe leuchtet auf */
    var f = F[i], T = jetztS(); f.zug = null;
    if (!KW.ruhig && A > 0) { f.schw.push({ t0: T, A: A, a: apex, f: 9 + 7 * i / 13, tau: tauVon(i) }); if (f.schw.length > 3) f.schw.shift(); }
    var c = hex(J ? J.faeden.farben[i] : '#ffffff'); f.farbRgb = c; f.farbT = T; f.farbA = Math.min(1, farbStark == null ? 1 : farbStark); f.apex = apex;
  }
  function tauVon(i) { var t = 0.9 - 0.55 * i / 13; return Z.farbe === 'klavier' ? t / 2 : Z.farbe === 'streicher' ? 0.2 : t; }

  /* ---------- Begleitung: Dichte und Stillstand ---------- */
  function formel(a) {
    return { puls: 0.55 + 0.45 * Math.min(1, a / 0.3), herz: glatt(0.25, 0.45, a), bewegung: glatt(0.5, 0.7, a), weite: glatt(0.75, 0.95, a), glanz: 0 };
  }
  function dichte() {
    var j = KW.uhr(), dt = Math.max(0, j - Z.dichteT); Z.dichteT = j;
    Z.liveZeiten = Z.liveZeiten.filter(function (t) { return t > j - 2 * TAKT; });
    var roh = Math.min(1, Z.liveZeiten.filter(function (t) { return t <= j + 0.6; }).length / 16);
    Z.dichte = Math.max(roh, Z.dichte * Math.exp(-dt / 3));
    return Z.dichte;
  }
  /* Umstellung 14.12.: Nach dem Schlag wurde es nur dichter, nicht größer (gemessen −24,4 gegen −23,9 LUFS). Jetzt kommt für die zwei
     Takte danach die fünfte Spur „Glanz“ dazu (lange echte Streicher, ein Bogen je Takt), und die vier Spuren stehen etwas lauter
     (lautstaerke.spuren_nach_schlag). Offline gemessen: 3,8 dB über dem Spiel davor, Spitze −2,9 dBFS. Danach in zwei Takten zurück. */
  function spurZiel(t) {   /* Lautstärken der Spuren zur Zeit t (ohne Stillstand) */
    var LS = (J && J.lautstaerke) || {}, L = LS.spuren || 0.7, LN = LS.spuren_nach_schlag || L, LG = LS.glanz || 0.7, f = formel(dichte()), r = {};
    var nach = t - Z.schlagZeit, mix = nach >= 0 && nach < 2 * TAKT ? 1 : nach >= 2 * TAKT && nach < 4 * TAKT ? 1 - (nach - 2 * TAKT) / (2 * TAKT) : 0;
    SPUREN.forEach(function (n) {
      var v = n === 'glanz' ? mix * LG : (f[n] + (1 - f[n]) * mix) * (L + (LN - L) * mix);
      if (Z.modus === 'halten') v *= 0.5; r[n] = Math.max(0.0001, v);
    });
    return r;
  }
  takt.auf('schlag', function (n, t) {   /* nur planen */
    if (!S || Z.zustand !== 'spielt' || Z.still || Z.modus === 'stille' || t < Z.schlagZeit + 2 * TAKT - 0.01 && t >= Z.schlagZeit - 0.01) return;
    var z = spurZiel(t); SPUREN.forEach(function (n) { S.laut(n, z[n], 0.4, t); });
  });
  takt.auf('schritt', function (n, t) { planeEchos(t); if (n % 16 === 0) aufraeumen(); });

  function stillstand() {   /* alle 100 ms: 2 s ohne Eingabe atmet aus, nach dem letzten Echo endet der Puls */
    if (!S || Z.zustand !== 'spielt' || Z.modus !== 'normal') return;
    var j = KW.uhr(), ruhe = j - Z.letzteEingabe;
    /* Gegenprobe 13.12.: Nach dem Schlag spielt das Orchester 2 Takte voll, auch wenn der Besucher nur zuhört (das tut fast jeder).
       Vorher zählte das Loslassen als letzte Eingabe: 1,6 s nach dem Schlag atmete die Begleitung schon aus (gemessen −25,5 statt −21 LUFS). */
    if (j < Z.schlagZeit + 2 * TAKT) return;
    if (ruhe >= 2 && !Z.still) {
      Z.still = true; var L = J.lautstaerke.spuren || 0.7;
      SPUREN.forEach(function (n) { if (n !== 'puls') S.laut(n, 0.0001, 1.5, 'sofort'); });
      S.laut('puls', 0.4 * L, 1.5, 'sofort'); S.filter('puls', 500, 1.5);
      KW.merke({ art: 'still', name: 'ausatmen', zeit: j });
    }
    if (Z.still && !Z.endeGeplant && ruhe >= 4) {
      var letzt = Z.motivBis; echos.forEach(function (e) { if (e.runde <= 3) letzt = Math.max(letzt, e.t0 + 3 * 2 * TAKT); });   /* ein geplantes Motiv nach dem Schlag klingt noch zu Ende */
      if (letzt < j + KW.VORLAUF + 0.05) {
        var tE = raster(Math.max(j + KW.VORLAUF, letzt), SCHLAG);
        Z.endeGeplant = true; S.stopp(tE, SCHLAG); Z.spurenAusBis = tE + SCHLAG + 0.1;
        KW.merke({ art: 'still', name: 'puls aus', zeit: tE });
        Z.timer.push(setTimeout(function () { if (Z.endeGeplant) { takt.stopp(); Z.zustand = 'wartet'; Z.endeGeplant = false; Z.still = false; echos = []; } }, Math.max(0, (tE - j) * 1000)));
      }
    }
  }
  function wach() {   /* Eingabe nach Stillstand: zurück zur Formel */
    if (!Z.still || !S) return;
    Z.still = false; S.filter('puls', 24000, 0.3);
    if (Z.zustand === 'spielt' && Z.modus === 'normal') { var z = spurZiel(KW.uhr()); SPUREN.forEach(function (n) { S.laut(n, z[n], 0.4, 'schlag'); }); }
  }
  setInterval(stillstand, 100);

  /* ---------- Die Eins ---------- */
  function starteEins(t) {
    var j = KW.uhr();
    t = KW.rund(Math.max(t == null ? j + KW.VORLAUF : t, Z.spurenAusBis));
    Z.timer.forEach(clearTimeout); Z.timer = []; Z.endeGeplant = false; Z.still = false;
    Z.anker = t; Z.ankerListe = []; Z.logoVon = Z.logoBis = -1; Z.motivBis = -1e9; Z.proSchlag = {}; Z.zustand = 'spielt'; Z.dichte = 0; Z.liveZeiten = []; Z.dichteT = j;
    if (S) {
      if (S.laeuft) S.stopp('sofort', 0.05);
      if (takt.laeuft) takt.stopp();
      var z = spurZiel(t); SPUREN.forEach(function (n) { S.laut(n, z[n], 0.01, 'sofort'); }); S.filter('puls', 24000, 0);
      S.start(t);
    } else { takt.start(t); }
    KW.merke({ art: 'eins', name: 'eins', zeit: t });
    return t;
  }

  /* ---------- Spieltöne ---------- */
  var geste = { dir: 0, letzt: -1e9, tonZeit: -1e9, lag: 0.2, lag0: null, wartend: null, wTimer: 0 };
  function eingabe() {
    Z.letzteEingabe = KW.uhr();
    if (Z.endeGeplant) {   /* der Puls blendet gerade aus: neu anfangen mit eigener Eins */
      Z.endeGeplant = false; Z.timer.forEach(clearTimeout); Z.timer = []; if (takt.laeuft) takt.stopp(); Z.zustand = 'wartet'; echos = []; Z.still = false;
    }
    wach();
  }
  function zaehleTon(t) {
    Z.toene++; if (Z.ersterTon < 0) Z.ersterTon = KW.uhr(); Z.liveZeiten.push(t);
    if (Z.toene >= 3 && Z.hinweis === 'h1') zeigeHinweis(null);
    zeigeOhne();
    pruefeHinweis2();
  }
  /* Gegenprobe 13.12.: „Ohne Hilfe anhören“ erst nach 10 s Spiel oder nach dem ersten Schlag. Vorher erschien es schon im ersten Strich
     (der ergibt 8 bis 11 Töne) mitten im Bild und lenkte vom Spielen und vom Hinweis auf das Halten ab. */
  function zeigeOhne() {
    if (!ohneKnopf || !ohneKnopf.hidden || KW.ohneTon || Z.toene < 6) return;
    if (Z.erstSchlagUhr > 0 || (Z.ersterTon >= 0 && KW.uhr() - Z.ersterTon >= 10)) ohneKnopf.hidden = false;
  }
  /* Ein Faden wird überquert (Maus, Finger, Taste oder Vorführung). tc = Audio-Zeit der Überquerung, fy = Höhe 0..1 auf dem Faden. */
  function ueberquere(i, tc, fy, st, schnell, quelle) {
    eingabe();
    if (quelle !== 'vorf' && Z.vorf) brecheVorfAb();
    if (quelle === 'maus' || quelle === 'finger') { Z.roh.push({ t: tc, i: i, fx: (F[i].x - G.x0) / (G.x1 - G.x0), fy: fy, st: st }); var g6 = KW.uhr() - 6; while (Z.roh.length && Z.roh[0].t < g6) Z.roh.shift(); }
    var j = KW.uhr();
    if (KW.ohneTon || !J || !geladen.zuerst) {   /* ohne Ton: Bild sofort, ohne Raster */
      F[i].zug = null; anschlag(i, 4 + 6 * (st - 0.45) / 0.5, fy, 1); zaehleTon(j);
      KW.merke({ art: 'live', name: 'faden ' + i, zeit: j, faden: i, midi: J ? tonVon(i, j) : null, raster: j, ueberquert: tc, warte: j - tc, staerke: st, stumm: true });
      return;
    }
    if (Z.modus === 'stille') { F[i].zuck = jetztS(); return; }   /* die Stille vor dem Schlag bleibt still */
    var t, rt, eins = false;
    /* Gegenprobe 13.12.: Warten in derselben Geste noch Töne auf ihren Platz, reiht sich auch ein langsamer Faden dahinter ein.
       Vorher sprang er per Gnadenfenster vor (gemessen im ersten Strich: F3, D4, A3 statt F3, A3, D4). */
    if (!schnell && Z.zustand !== 'wartet' && geste.tonZeit > j + V1 - 1e-4 && geste.dir !== 0) schnell = true;
    if (Z.zustand === 'wartet') { t = starteEins(); rt = t; eins = true; geste.tonZeit = t; geste.lag0 = t - tc; }
    else if (!schnell) {
      /* langsam: auf das Raster (Plan B: Zweiunddreißigstel). Gnadenfenster: klingt der Ton sofort (jetzt + V1) höchstens P.gnade nach dem
         letzten Rasterpunkt, spielt er sofort; im Echo-Speicher steht der Rasterpunkt. */
      var jv = j + V1, gl = rasterVor(jv, P.langsam);
      if (jv - gl <= P.gnade && jv - gl > 1e-4 && !belegt(i, gl)) { t = KW.rund(jv); rt = gl; }
      else { t = raster(jv, P.langsam); rt = t; }
      geste.lag0 = t - tc;   /* ein langsamer Ton beginnt einen neuen Lauf */
    } else {
      var SF = P.schnellRaster;
      t = raster(Math.max(j + V1, geste.tonZeit + SF - 1e-4), SF); rt = t;
      /* Ist die Hand schneller als ein Vierundsechzigstel je Faden, fällt ein Zwischenfaden weg, sobald der Lauf mehr als ein halbes
         Vierundsechzigstel hinter seinem ersten Ton liegt: der Lauf bleibt ganz, der Abstand zur Hand klein, der letzte Faden klingt immer */
      var grenze = Math.min(P.rueckstau, Math.max(geste.lag0 == null ? 0 : geste.lag0, V1 + SF) + SF * 0.5);
      if (t - tc > grenze) {
        geste.wartend = { i: i, tc: tc, fy: fy, st: st };
        clearTimeout(geste.wTimer); geste.wTimer = setTimeout(spieleWartend, P.wartend * 1000);
        F[i].zuck = jetztS(); return;
      }
    }
    geste.wartend = null;
    plane(i, t, rt, tc, fy, st, schnell, eins, quelle);
  }
  function spieleWartend() {
    var w = geste.wartend; geste.wartend = null; if (!w || Z.zustand !== 'spielt' || Z.modus === 'stille') return;
    var j = KW.uhr(), t = raster(Math.max(j + V1, geste.tonZeit + P.schnellRaster - 1e-4), P.schnellRaster);
    plane(w.i, t, t, w.tc, w.fy, w.st, true, false, 'letzter');
  }
  function nah(i, t) {   /* geplanter Live-Ton auf Faden i innerhalb eines Sechzehntels um t (Zeit oder null) */
    var l = F[i].lz || []; for (var k = l.length - 1; k >= 0; k--) if (Math.abs(l[k] - t) < SECH - 1e-4) return l[k]; return null;
  }
  function belegt(i, t) { return nah(i, t) != null; }
  function plane(i, t, rt, tc, fy, st, schnell, eins, quelle) {
    var f = F[i], j = KW.uhr();
    var n0 = nah(i, t);
    if (n0 != null) {
      if (quelle === 'taste') { t = raster(Math.max(n0, f.letzt) + SECH, ZW); rt = t; }   /* eine Taste zweimal: der nächste freie Platz, nicht verschluckt */
      else { f.zuck = jetztS(); if (f.letztG) f.letztSt = Math.max(f.letztSt, st); return; }   /* derselbe Faden im selben Sechzehntel: nur stärker */
    }
    var sl = slot(t);
    if (sl.live + sl.echo.length >= P.maxSchlag) {
      if (sl.echo.length) { var e = sl.echo.pop(); if (e) verdraenge(e, j); }
      else { f.zuck = jetztS(); KW.merke({ art: 'verworfen', name: 'faden ' + i, zeit: t, faden: i }); return; }
    }
    /* ein Echo desselben Fadens im selben Sechzehntel weicht */
    (f.eg || []).forEach(function (x) {   /* geplante Echos auf diesem Faden (auch aus schon vergessenen Echo-Einträgen) */
      if (x.g && Math.abs(x.t - t) < SECH - 1e-4) { var s2 = slot(x.t), k2 = s2.echo.indexOf(x.g); if (k2 >= 0) s2.echo.splice(k2, 1); verdraenge(x.g, j); x.g = null; }
    });
    sl.live++;
    var midi = tonVon(i, t), g = spieleTon(Z.farbe, midi, t, st, i);
    f.letzt = Math.max(f.letzt == null ? -1e9 : f.letzt, t); f.neu = t; f.letztG = g; f.letztSt = st; (f.lz = f.lz || []).push(t); if (f.lz.length > 12) f.lz.shift(); geste.tonZeit = Math.max(geste.tonZeit, t); geste.lag = t - tc;
    var dir = geste.dir || 1;
    f.zug = { von: jetztS(), bis: jetztS() + (t - j) + 0.05, a: fy, dir: dir, st: st };
    var A = 4 + 6 * Math.max(0, Math.min(1, (st - 0.45) / 0.5));
    zuTon(t, 'live', i, function () { anschlag(i, A, fy, 1); });
    KW.merke({ art: 'live', name: 'faden ' + i, zeit: t, faden: i, midi: midi, raster: rt, ueberquert: tc, warte: t - tc, staerke: st, akkord: akkordBei(t),
      schnell: !!schnell, eins: !!eins, quelle: quelle || '', laut: st, gespielt: !!g });
    zaehleTon(t);
    if (quelle !== 'vorf-roh') merkeEcho(i, rt, st, fy);
    if (eins) KW.merke({ art: 'spurstart', name: 'begleitung', zeit: t });
  }

  /* ---------- Echo ---------- */
  function verdraenge(g, j) {   /* ein geplantes Echo weicht einem Live-Ton: stumm und im Protokoll als nicht gespielt */
    if (g && g.stopp) g.stopp(j, 0.02);
    if (g && g.eintrag) { g.eintrag.gespielt = false; g.eintrag.verdraengt = true; }
  }
  function merkeEcho(i, rt, st, fy) {
    var e = { faden: i, t0: rt, st: st, farbe: Z.farbe, runde: 1, griff: null, griffT: 0, gl: { fx: (F[i].x - G.x0) / (G.x1 - G.x0), fy: fy, t: jetztS(), flare: -9, fa: 0, ende: 0 } };
    echos.push(e); glut.push(e.gl);
    if (echos.length > 48) {   /* Überlauf: die leisesten fallen weg */
      echos.sort(function (a, b) { return b.st * ECHO_F[Math.min(2, b.runde - 1)] - a.st * ECHO_F[Math.min(2, a.runde - 1)]; });
      var weg = echos.splice(48); weg.forEach(function (x) { x.gl.ende = jetztS(); });
      echos.sort(function (a, b) { return a.t0 - b.t0; });
    }
  }
  function planeEchos(t) {   /* aus dem Takt-Rückruf: alle Echos, die in dieses Sechzehntel fallen */
    if (Z.zustand !== 'spielt' || !J) return;
    var bis = t + SECH - 1e-6, j = KW.uhr();
    for (var k = 0; k < echos.length; k++) {
      var e = echos[k]; if (e.runde > 3) continue;
      var te = KW.rund(e.t0 + e.runde * 2 * TAKT);
      if (te >= bis) continue;
      var runde = e.runde; e.runde++;
      if (e.runde > 3) (function (gl, te) { zuTon(te, 'echo-ende', e.faden, function () { gl.ende = jetztS() + 0.3; }); })(e.gl, te);
      if (te < j + 0.005) continue;
      if (te >= Z.stilleVon && te < Z.schlagZeit) continue;                       /* Stille vor dem Schlag */
      /* Gegenprobe 13.12.: im Takt der Hör-Logo-Antwort schweigen die Echos. Vorher lief dort ein ganzes Echo-Arpeggio mit (bis zu 14 Töne),
         das E5 des Motivs fiel genau auf ein Echo-Fis5 und war im Mitschnitt nicht mehr zu finden. */
      if (te >= Z.logoVon - 1e-6 && te < Z.logoBis - 1e-6) continue;
      if (nah(e.faden, te) != null) continue;   /* live hat Vorrang */
      var fe = F[e.faden]; fe.eg = (fe.eg || []).filter(function (x) { return x.t > j - 1; });
      if (fe.eg.some(function (x) { return x.g && Math.abs(x.t - te) < SECH - 1e-4; })) continue;   /* zwei Echos auf einem Faden: eins genügt */
      var sl = slot(te); if (sl.live + sl.echo.length >= P.maxSchlag) continue;
      var st = e.st * ECHO_F[runde - 1], midi = tonVon(e.faden, te);
      var g = spieleTon(e.farbe, midi, te, st, e.faden, busse() && BUS[runde === 1 ? 'echo1' : 'echo2'].ein);
      if (g) sl.echo.push(g);
      e.griff = g; e.griffT = te; if (g) fe.eg.push({ t: te, g: g });
      (function (e, st, runde) {
        zuTon(te, 'echo', e.faden, function () {
          if (!KW.ruhig) F[e.faden].schw.push({ t0: jetztS(), A: 8 * ECHO_F[runde - 1], a: e.gl.fy, f: 9 + 7 * e.faden / 13, tau: tauVon(e.faden) });
          e.gl.flare = jetztS(); e.gl.fa = ECHO_F[runde - 1];
        });
      })(e, st, runde);
      var ein = KW.merke({ art: 'echo', name: 'faden ' + e.faden, zeit: te, faden: e.faden, midi: midi, raster: te, runde: runde, staerke: st, akkord: akkordBei(te), gespielt: !!g });
      if (g) g.eintrag = ein;
    }
    echos = echos.filter(function (e) { return e.runde <= 3; });
  }

  /* ---------- Klick: Grundton ---------- */
  var ringe = [];
  function klick(px, py) {
    eingabe(); if (Z.vorf) brecheVorfAb();
    if (Z.modus === 'stille') return;
    var j = KW.uhr(), t;
    if (!J || !geladen.zuerst || KW.ohneTon) { t = j; }
    else if (Z.zustand === 'wartet') t = starteEins();
    else { t = raster(j + 0.05, ACHTEL); if (t < Z.letzterGrund + ACHTEL - 1e-4) { KW.merke({ art: 'verworfen', name: 'grund', zeit: t }); return; } }
    Z.letzterGrund = t;
    var a = J ? akkordBei(t) : 'Dm', gi = J ? J.einzelklaenge.grund[a] : { faeden: [0, 2], toene: [] };
    var buf = BUF.grund[Z.farbe] && BUF.grund[Z.farbe][a] || BUF.grund.harfe && BUF.grund.harfe[a];
    var g = null;
    if (buf && busse()) g = KW.spiele(buf, { zeit: t, laut: (J.lautstaerke.grund || 0.5), ziel: BUS[INS[Z.farbe] && INS[Z.farbe].bereit ? Z.farbe : 'harfe'].ein, name: 'grund ' + a });
    else if (J && !KW.ohneTon) gi.faeden.forEach(function (i) { spieleTon(Z.farbe, tonVon(i, t), t, 0.9, i); });
    if (t - j >= 0.12) ringe.push({ x: px, y: py, r0: 26, von: jetztS(), bis: jetztS() + (t - j), w: 1 });
    zuTon(t, 'grund', gi.faeden[0], function () {
      gi.faeden.forEach(function (i) { anschlag(i, KW.ruhig ? 0 : 10, 0.6, 1); });
      F.forEach(function (f) { f.boden = jetztS(); });
    });
    KW.merke({ art: 'grund', name: 'grund ' + a, zeit: t, faeden: gi.faeden, akkord: a, gespielt: !!g });
    if (Z.zustand === 'spielt') Z.liveZeiten.push(t);
  }

  /* ---------- Halten, Stille, Schlag ---------- */
  var kern = null, wellen = [], blitze = [];
  function halteAn(px, py) {
    if (Z.modus === 'stille') return;
    eingabe(); if (Z.vorf) brecheVorfAb();
    Z.modus = 'halten'; Z.gehalten = true; if (Z.hinweis === 'h2') zeigeHinweis(null);
    kern = { x: px, y: py, von: jetztS(), r: 6, los: -1 };
    var j = KW.uhr();
    if (BUF.anlauf && KW.laeuft) anlaufG = KW.spiele(BUF.anlauf, { zeit: j + V1, ein: 0.3, laut: J.lautstaerke.anlauf || 0.7, name: 'anlauf' });
    KW.merke({ art: 'anlauf', name: 'anlauf', zeit: j + V1 });
    if (S && Z.zustand === 'spielt') { var z = spurZiel(j); SPUREN.forEach(function (n) { S.laut(n, z[n], 1, 'sofort'); }); }
  }
  function halteAbbruch() {   /* Bewegung während des Haltens: wird zum Strich */
    if (Z.modus !== 'halten') return;
    Z.modus = 'normal'; var j = KW.uhr();
    if (anlaufG) { anlaufG.stopp(j, 0.3); anlaufG = null; }
    if (kern) kern.zerstieben = jetztS();
    KW.merke({ art: 'anlauf-aus', name: 'anlauf', zeit: j });
    if (S && Z.zustand === 'spielt') { var z = spurZiel(j); SPUREN.forEach(function (n) { S.laut(n, z[n], 0.4, 'sofort'); }); }
  }
  function loslassen() {
    if (Z.modus !== 'halten') return;
    eingabe();
    var j = KW.uhr(), gehalten = jetztS() - kern.von, s = 0.6 + 0.4 * Math.max(0, Math.min(1, (gehalten - 0.25) / (TAKT - 0.25)));
    var tS, sv = j;
    if (KW.ohneTon || !J || !geladen.zuerst) { tS = j + 0.4; }
    else if (Z.zustand === 'wartet') { tS = starteEins(KW.rund(j + 0.42)); }
    else {
      tS = raster(j + 0.35, SCHLAG);
      while (tS < Z.letzterSchlag + 2 * TAKT - 1e-4) tS = KW.rund(tS + SCHLAG);
      /* Gegenprobe 13.12.: Wer kurz nach einem Schlag noch einmal hält (das probiert fast jeder), wartete bis zu 4,3 s in Stille.
         Jetzt lädt der Anlauf bis kurz vor dem erlaubten Schlag weiter (Kern bleibt, der Ring zieht sich über die ganze Wartezeit zusammen),
         und die Stille selbst dauert wie im Drehbuch höchstens etwa einen Schlag. */
      if (tS - j > 1.0) sv = KW.rund(tS - 0.7);
      /* Stille: Spieltöne und Echos aus, Begleitung auf -30 dB */
      Object.keys(INS).forEach(function (k) { INS[k].ins.forEach(function (I) { I.stopp(sv, 0.08); }); });
      F.forEach(function (f) { (f.eg || []).forEach(function (x) { if (x.g) { x.g.stopp(sv, 0.08); x.g = null; } }); });
      if (S) SPUREN.forEach(function (n) { S.laut(n, n === 'glanz' ? 0.0001 : 0.7 * db2(-30), 0.08, sv); });
    }
    if (anlaufG) { anlaufG.stopp(sv, 0.08); anlaufG = null; }
    ducke(sv, tS);
    Z.modus = 'stille'; Z.stilleVon = sv; Z.schlagZeit = tS; Z.letzterSchlag = tS;
    kern.los = jetztS() + (sv - j); kern.schlagPerf = jetztS() + (tS - j);
    ringe.push({ x: kern.x, y: kern.y, r0: 120, von: jetztS(), bis: kern.schlagPerf, w: 1, a: 0.6 });
    var a = J ? akkordBei(tS) : 'Dm', buf = BUF.schlag[a], g = null;
    if (buf && KW.laeuft) g = KW.spiele(buf, { zeit: tS, laut: (J.lautstaerke.schlag || 0.85) * s, ein: 0, name: 'schlag ' + a });
    if (S && !KW.ohneTon) {
      var LS = J.lautstaerke;
      SPUREN.forEach(function (n) {
        if (n === 'glanz') S.laut(n, LS.glanz || 0.7, LS.glanz_ein_s || 0.6, KW.rund(tS + (LS.glanz_ab_s || 0.12)));   /* erst nach dem Anschlag: Spitzen addieren sich nicht */
        else S.laut(n, LS.spuren_nach_schlag || LS.spuren || 0.7, 0.25, tS);
      });
    }
    KW.merke({ art: 'schlag', name: 'schlag ' + a, zeit: tS, losgelassen: j, stilleVon: sv, akkord: a, staerke: s, gespielt: !!g });
    var kx = kern.x, ky = kern.y;
    zuTon(tS, 'schlag', -1, function () { schlagBild(kx, ky, s); });
    Z.timer.push(setTimeout(function () { if (Z.modus === 'stille') Z.modus = 'normal'; }, Math.max(0, (tS - j) * 1000 + 30)));
    planeMotivNachSchlag(tS);
  }
  function schlagBild(x, y, s) {
    var T = jetztS(); Z.schlagPerf = T; kern = null;
    if (Z.erstSchlagUhr < 0) { Z.erstSchlagUhr = T; zeigeOhne(); if (!MOBIL) Z.timer.push(setTimeout(function () { if (!Z.h3) { Z.h3 = true; zeigeHinweis('h3', TXT.h3, 6); } }, 6000)); setTimeout(function () { if (weiterEl) weiterEl.classList.add('hell'); }, 20000); }
    blitze.push({ x: x, y: y, t: T });
    if (!KW.ruhig) wellen.push({ x: x, y: y, t: T, s: s });
    for (var i = 0; i < N; i++) anschlag(i, KW.ruhig ? 0 : 12, Math.max(0.1, Math.min(0.9, (y - F[i].oben) / (F[i].unten - F[i].oben))), 1);
    if (staub && !KW.ruhig) {
      var st = staub;
      for (var k = 0; k < st.n; k++) {
        var dx = st.x[k] - x, dy = st.y[k] - y, d = Math.sqrt(dx * dx + dy * dy) + 0.001, v = Math.min(60, 3000 / (d + 50)) * (0.7 + 0.3 * s);
        st.vx[k] += dx / d * v; st.vy[k] += dy / d * v;
      }
      st.fliegt = T;
    }
  }
  /* Kern des Motivs (dunkle Form) einmal nach dem Schlag, auf der ersten Eins mit Dm frühestens 2 Takte danach.
     Umstellung 14.12.: vorher nur bis 4 Takte nach dem Schlag gesucht. Dm liegt nur auf jeder vierten Eins, darum entfiel das Motiv etwa
     jedes zweite Mal. Jetzt wird bis 6 Takte gesucht, dort liegt immer eine Dm-Eins: das Motiv kommt bei jedem Schlag, 2 bis 6 Takte danach.
     Ein neuer Schlag, „Neu anfangen“ oder die Hör-Logo-Antwort heben ein noch nicht gespieltes Motiv auf. */
  function planeMotivNachSchlag(tS) {
    if (!J || !J.motiv || !J.motiv.nach_schlag) return;
    var ms = J.motiv.nach_schlag, E = -1, id = Z.motivId = (Z.motivId || 0) + 1;
    for (var t = raster(tS + 2 * TAKT - 0.01, TAKT); t <= tS + 6 * TAKT + 0.01; t = KW.rund(t + TAKT)) if (ms.passt_auf.indexOf(akkordBei(t)) >= 0) { E = t; break; }
    if (E < 0) { KW.merke({ art: 'motiv-entfaellt', name: 'motiv', zeit: tS }); return; }
    var anker = Z.anker, j = KW.uhr();
    Z.motivBis = E + 1.6;   /* Gegenprobe 13.12.: der Stillstand beendete den Puls vorher oft einen Schlag vor dem Motiv, dann fiel es weg */
    KW.merke({ art: 'motiv-geplant', name: 'nach dem Schlag', zeit: E, schlag: tS, takte: KW.rund((E - tS) / TAKT) });
    Z.timer.push(setTimeout(function () {
      if (id !== Z.motivId || Z.zustand !== 'spielt' || Z.anker !== anker || Z.modus === 'stille' || (Z.logoVon > 0 && E < Z.logoBis + TAKT)) { KW.merke({ art: 'motiv-entfaellt', name: 'motiv ' + Z.zustand + ' ' + Z.modus + (id !== Z.motivId ? ' neuer schlag' : ''), zeit: E }); return; }
      ms.toene.forEach(function (n) { var t = KW.rund(E + n.t); spieleTon(Z.farbe, n.midi, t, n.staerke * 0.5, n.faden); zuTon(t, 'motiv', n.faden, function () { anschlag(n.faden, 6 * n.staerke, 0.5, 0.8); }); });
      KW.merke({ art: 'motiv', name: 'nach dem Schlag', zeit: E });
    }, Math.max(0, (E - j - 0.6) * 1000)));
  }

  /* ---------- Hör-Logo-Antwort auf L-I-C-H-T ---------- */
  function logoAntwort() {
    if (!J || Z.zustand !== 'spielt' || KW.ohneTon) return;
    var j = KW.uhr(), T1 = KW.rund(raster(j + KW.VORLAUF, TAKT) + TAKT), neu = KW.rund(T1 + TAKT), lg = J.motiv.logo;
    Z.logoVon = T1; Z.logoBis = neu; Z.ankerListe.push({ ab: neu, anker: neu });
    if (S) { S.stopp(T1, 0.12); }
    if (BUF.logo && KW.laeuft) KW.spiele(BUF.logo, { zeit: T1, laut: 0.7, name: 'logo-takt' });
    lg.toene.forEach(function (n) {
      var t = KW.rund(T1 + n.t); spieleTon(Z.farbe, n.midi, t, n.staerke, n.faden);
      zuTon(t, 'logo', n.faden, function () { anschlag(n.faden, KW.ruhig ? 0 : 4 + 6 * n.staerke, 0.5, 1); });
    });
    KW.merke({ art: 'logo', name: 'hoerlogo', zeit: T1 });
    Z.timer.push(setTimeout(function () {
      if (Z.zustand !== 'spielt' || !S || S.laeuft) return;
      Z.anker = neu; var z = spurZiel(neu); SPUREN.forEach(function (n) { S.laut(n, z[n], 0.01, 'sofort'); }); S.start(neu);
    }, Math.max(0, (T1 - j + 0.3) * 1000)));
  }

  /* ---------- Alles aus ---------- */
  function zurueck(dauer, art) {
    var j = KW.uhr(); dauer = dauer == null ? 0.5 : dauer;
    Z.timer.forEach(clearTimeout); Z.timer = [];
    echos = []; glut.forEach(function (g) { g.ende = jetztS(); });
    Object.keys(INS).forEach(function (k) { INS[k].ins.forEach(function (I) { I.stopp(j, dauer); }); });
    if (anlaufG) { anlaufG.stopp(j, Math.min(dauer, 0.3)); anlaufG = null; }
    var tA = art === 'schlag' && takt.laeuft ? raster(j + 0.05, SCHLAG) : j;
    if (S && S.laeuft) S.stopp(tA, dauer);
    if (takt.laeuft) takt.stopp();
    Z.spurenAusBis = tA + dauer + 0.15;
    busAuf();
    Z.zustand = 'wartet'; Z.modus = 'normal'; Z.still = false; Z.endeGeplant = false; Z.schlagZeit = -1e9; Z.stilleVon = -1; kern = null;
    F.forEach(function (f) { f.zug = null; f.letzt = null; f.eg = []; f.lz = []; });
    KW.merke({ art: 'zurueck', name: art || 'aus', zeit: j });
  }

  /* ---------- Zeiger ---------- */
  var Zg = { x: -1e4, y: -1e4, drin: false, letzt: null, unten: false, dx0: 0, dy0: 0, downT: 0, strich: false, hT: 0, typ: 'mouse', scroll: -1e9, id: null };
  function lokal(e) { var r = leinwand.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  function imFeld(p) { return p.x >= 0 && p.x <= G.w && p.y >= G.feldOben && p.y <= G.feldUnten; }
  function audioZeit(ts) { return KW.uhr() - Math.max(0, (performance.now() - ts)) / 1000; }
  function strecke(p0, p1) {
    var dt = Math.max(0.001, p1.t - p0.t), dx = p1.x - p0.x, dy = p1.y - p0.y, v = Math.sqrt(dx * dx + dy * dy) / dt;
    if (dx === 0) return;
    var st = Math.min(0.95, 0.45 + 0.5 * Math.min(1, v / 2500)), dir = dx > 0 ? 1 : -1, liste = [];
    for (var i = 0; i < N; i++) {
      var x = F[i].x; if (!((p0.x < x && p1.x >= x) || (p0.x > x && p1.x <= x))) continue;
      var q = (x - p0.x) / dx, y = p0.y + q * dy;
      if (y < F[i].oben - 10 || y > F[i].unten + 10) continue;
      liste.push({ i: i, q: q, tc: p0.t + q * dt, fy: Math.max(0.05, Math.min(0.95, (y - F[i].oben) / (F[i].unten - F[i].oben))) });
    }
    liste.sort(function (a, b) { return a.q - b.q; });
    liste.forEach(function (c) {
      if (dir !== geste.dir || c.tc - geste.letzt > 0.25) { geste.dir = dir; geste.letzt = -1e9; geste.tonZeit = -1e9; geste.lag0 = null; }
      var schnell = c.tc - geste.letzt < P.schnellAb;
      geste.letzt = c.tc;
      ueberquere(c.i, c.tc, c.fy, st, schnell, Zg.typ === 'touch' ? 'finger' : 'maus');
    });
  }
  function bewegung(e) {
    if (!Z.gestartet) return;
    var evs = e.getCoalescedEvents ? e.getCoalescedEvents() : []; if (!evs || !evs.length) evs = [e];
    Zg.typ = e.pointerType || 'mouse';
    for (var k = 0; k < evs.length; k++) {
      var p = lokal(evs[k]); p.t = audioZeit(evs[k].timeStamp || e.timeStamp);
      Zg.x = p.x; Zg.y = p.y; Zg.drin = imFeld(p);
      if (performance.now() - Zg.scroll < 150) { Zg.letzt = null; continue; }   /* Scrollen über die Bühne spielt nichts */
      if (Zg.typ === 'touch' && !Zg.unten) { Zg.letzt = null; continue; }
      if (Zg.unten && !Zg.strich) {
        var dd = Math.sqrt((p.x - Zg.dx0) * (p.x - Zg.dx0) + (p.y - Zg.dy0) * (p.y - Zg.dy0));
        if (dd > 12) { Zg.strich = true; clearTimeout(Zg.hT); if (Z.modus === 'halten') halteAbbruch(); Zg.letzt = Zg.drin ? p : null; }
        continue;
      }
      if (!Zg.drin) { Zg.letzt = null; continue; }
      if (Zg.letzt) strecke(Zg.letzt, p);
      Zg.letzt = p;
    }
  }
  function runter(e) {
    if (!Z.gestartet || e.button > 0) return;
    var p = lokal(e); if (!imFeld(p)) return;
    if (e.pointerType === 'touch' || e.pointerType === 'pen') { try { leinwand.setPointerCapture(e.pointerId); } catch (x) {} }
    Zg.typ = e.pointerType || 'mouse'; Zg.unten = true; Zg.strich = false; Zg.dx0 = p.x; Zg.dy0 = p.y; Zg.downT = performance.now(); Zg.id = e.pointerId;
    Zg.x = p.x; Zg.y = p.y; Zg.letzt = null;
    clearTimeout(Zg.hT);
    Zg.hT = setTimeout(function () { if (Zg.unten && !Zg.strich) halteAn(Zg.x, Zg.y); }, 250);
  }
  function hoch(e) {
    if (!Zg.unten || (e && e.pointerId != null && Zg.id != null && e.pointerId !== Zg.id)) return;
    Zg.unten = false; clearTimeout(Zg.hT);
    var dauer = performance.now() - Zg.downT, p = e ? lokal(e) : { x: Zg.x, y: Zg.y };
    if (Z.modus === 'halten') { if (e && e.type === 'pointercancel') halteAbbruch(); else loslassen(); }
    else if (!Zg.strich && dauer < 250 && Math.abs(p.x - Zg.dx0) < 6 && Math.abs(p.y - Zg.dy0) < 6) klick(Zg.dx0, Zg.dy0);
    Zg.strich = false;
    if (Zg.typ === 'touch') Zg.letzt = null; else Zg.letzt = imFeld(p) ? (p.t = KW.uhr(), p) : null;
  }
  leinwand.addEventListener('pointermove', bewegung);
  leinwand.addEventListener('pointerdown', runter);
  W.addEventListener('pointerup', hoch);
  W.addEventListener('pointercancel', hoch);
  leinwand.addEventListener('pointerleave', function () { Zg.letzt = null; Zg.drin = false; if (!Zg.unten) { Zg.x = -1e4; } });
  leinwand.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  W.addEventListener('scroll', function () { Zg.scroll = performance.now(); Zg.letzt = null; }, { passive: true });
  W.addEventListener('wheel', function () { Zg.scroll = performance.now(); Zg.letzt = null; }, { passive: true });
  W.addEventListener('blur', function () { if (Z.modus === 'halten') halteAbbruch(); Zg.unten = false; Zg.letzt = null; clearTimeout(Zg.hT); });

  /* ---------- Tastatur ---------- */
  var REIHEN = {};
  ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN', 'KeyM', 'Comma', 'Period', 'Slash'].forEach(function (c, k) { REIHEN[c] = k; });
  ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon', 'Quote'].forEach(function (c, k) { REIHEN[c] = 2 + k; });
  ['KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyY', 'KeyU', 'KeyI', 'KeyO', 'KeyP', 'BracketLeft'].forEach(function (c, k) { REIHEN[c] = 3 + k; });
  var LICHT = ['KeyL', 'KeyI', 'KeyC', 'KeyH', 'KeyT'], leer = { unten: false, t: 0, hT: 0 };
  function tasteFaden(i) {
    eingabe();
    var j = KW.uhr();
    if (Z.tastenSlot) { if (Z.tastenSlot.faeden.indexOf(i) < 0) Z.tastenSlot.faeden.push(i); return; }
    Z.tastenSlot = { faeden: [i], tc: j };
    setTimeout(function () {   /* Tasten, die fast gleichzeitig kommen, sind ein Akkord: tief nach hoch in Zweiunddreißigsteln */
      var s = Z.tastenSlot; Z.tastenSlot = null; if (!s) return;
      s.faeden.sort(function (a, b) { return a - b; });
      geste.dir = 1; geste.letzt = -1e9; geste.tonZeit = -1e9; geste.lag0 = null;
      var t1 = null, r1 = null;
      s.faeden.forEach(function (i, k) {
        if (k === 0) { F[i].neu = null; ueberquere(i, s.tc, 0.45, 0.7, false, 'taste'); if (F[i].neu != null) { t1 = F[i].neu; r1 = rasterVor(t1 + 1e-4, ZW); } return; }
        if (t1 != null && Z.zustand === 'spielt' && !KW.ohneTon && Z.modus !== 'stille') plane(i, KW.rund(t1 + k * ZW), KW.rund(r1 + k * ZW), s.tc, 0.45, 0.7, true, false, 'taste');
        else ueberquere(i, s.tc, 0.45, 0.7, true, 'taste');
      });
    }, 25);
  }
  D.addEventListener('keydown', function (e) {
    if (!Z.gestartet || e.altKey || e.ctrlKey || e.metaKey) return;
    if (performance.now() - Z.startPerf < 400) return;   /* die Taste, die gestartet hat */
    var ziel = e.target, knopf = ziel && ziel.closest && ziel.closest('button, a, summary, input, textarea, select');
    var c = e.code;
    if (c === 'Escape') { zurueck(1, 'esc'); zeigeHinweis(null); return; }
    if (knopf && (c === 'Space' || c === 'Enter')) return;
    if (c === 'Space') { e.preventDefault(); if (e.repeat || leer.unten) return; leer.unten = true; leer.t = performance.now(); var m = mitte(); leer.hT = setTimeout(function () { if (leer.unten) halteAn(m.x, m.y); }, 250); return; }
    if (e.repeat) return;
    if (c === 'Digit1' || c === 'Digit2' || c === 'Digit3') { waehleFarbe(['harfe', 'klavier', 'streicher'][+c.slice(5) - 1]); return; }
    if (REIHEN[c] == null) return;
    Z.tasten.push({ c: c, t: performance.now() }); if (Z.tasten.length > 5) Z.tasten.shift();
    if (Z.tasten.length === 5 && Z.tasten.every(function (x, k) { return x.c === LICHT[k]; }) && Z.tasten[4].t - Z.tasten[0].t <= 3000) { Z.tasten = []; Z.timer.push(setTimeout(logoAntwort, 60)); }
    tasteFaden(REIHEN[c]);
  });
  D.addEventListener('keyup', function (e) {
    if (e.code !== 'Space' || !leer.unten) return;
    leer.unten = false; clearTimeout(leer.hT);
    if (Z.modus === 'halten') loslassen();
    else if (performance.now() - leer.t < 250) { var m = mitte(); klick(m.x, m.y); }
  });
  function mitte() { return { x: G.w / 2, y: (F[6].oben + F[6].unten) / 2 }; }

  /* ---------- Klangfarben ---------- */
  function waehleFarbe(n) {
    if (!J || !n) return;
    var o = baueInstrument(n);
    farbKnoepfe.forEach(function (b) { b.classList.toggle('laedt', b.getAttribute('data-ins-farbe') === n && !o.bereit); });
    o.laden.then(function () {
      if (n !== 'harfe') ladeSpaeter();
      Z.farbe = n;
      farbKnoepfe.forEach(function (b) { var an = b.getAttribute('data-ins-farbe') === n; b.setAttribute('aria-pressed', an ? 'true' : 'false'); b.classList.remove('laedt'); });
      KW.merke({ art: 'farbe', name: n, zeit: KW.uhr() });
    });
  }
  farbKnoepfe.forEach(function (b) { b.addEventListener('click', function () { waehleFarbe(b.getAttribute('data-ins-farbe')); }); });
  if (neuKnopf) neuKnopf.addEventListener('click', function () { if (Z.vorf) brecheVorfAb(); zurueck(0.5, 'schlag'); });

  /* ---------- Ohne Hilfe anhören ---------- */
  var funken = [];
  function brecheVorfAb() {
    if (!Z.vorf) return; Z.vorf.timer.forEach(clearTimeout); Z.vorf = null; zeigeVorf(null);
    KW.merke({ art: 'vorf-ende', name: 'abgebrochen', zeit: KW.uhr() });
  }
  function zeigeVorf(t) { if (!vorfEl) return; if (t) { vorfEl.textContent = t; vorfEl.classList.add('an'); } else vorfEl.classList.remove('an'); }
  function ohneHilfe() {
    if (!J || Z.vorf || KW.ohneTon) return;
    var ev = Z.roh.slice(); if (ev.length < 3) return;
    zurueck(0.3, 'vorf');
    var V = Z.vorf = { timer: [] }, j = KW.uhr(), t0 = j + 0.6, e0 = ev[0].t, lang = ev[ev.length - 1].t - e0;
    zeigeVorf(TXT.roh);
    ev.forEach(function (e) {
      var t = KW.rund(t0 + (e.t - e0)), midi = Math.round(38 + 48 * e.fx), x = G.x0 + e.fx * (G.x1 - G.x0), f = F[Math.max(0, Math.min(13, e.i))];
      var y = f.oben + e.fy * (f.unten - f.oben);
      spieleTon(Z.farbe, midi, t, 0.8 * e.st, e.i);
      zuTon(t, 'roh', -1, function () { funken.push({ x: x, y: y, t: jetztS() }); });
      KW.merke({ art: 'roh', name: 'ohne hilfe', zeit: t, midi: midi, orig: e.t, faden: e.i });
    });
    V.timer.push(setTimeout(function () { zeigeVorf(TXT.mit); }, (t0 - j + lang + 1.0) * 1000));
    var start2 = (t0 - j + lang + 1.0 + 0.4) * 1000;
    ev.forEach(function (e, k) {
      V.timer.push(setTimeout(function () {
        var tc = KW.uhr(), prev = ev[k - 1];
        var schnell = !!prev && e.t - prev.t < P.schnellAb && ((e.i - prev.i) * ((prev && ev[k - 2]) ? (prev.i - ev[k - 2].i) : 1) >= 0);
        if (!schnell || !prev) { geste.dir = prev ? (e.i >= prev.i ? 1 : -1) : 1; }
        ueberquere(e.i, tc, e.fy, e.st, schnell, 'vorf');
      }, start2 + (e.t - e0) * 1000));
    });
    V.timer.push(setTimeout(function () { zeigeVorf(null); Z.vorf = null; KW.merke({ art: 'vorf-ende', name: 'fertig', zeit: KW.uhr() }); }, start2 + lang * 1000 + 2500));
    KW.merke({ art: 'vorf', name: 'ohne hilfe', zeit: t0, ereignisse: ev.length });
  }
  if (ohneKnopf) ohneKnopf.addEventListener('click', ohneHilfe);

  /* ---------- Hinweise ---------- */
  var hinweisTimer = 0;
  function zeigeHinweis(art, text, sekunden) {
    if (!hinweisEl) return; clearTimeout(hinweisTimer);
    if (!art) { if (Z.hinweis) { hinweisEl.classList.remove('an'); Z.hinweis = null; } return; }
    Z.hinweis = art; hinweisEl.textContent = text; void hinweisEl.offsetWidth; hinweisEl.classList.add('an');
    if (sekunden) hinweisTimer = setTimeout(function () { if (Z.hinweis === art) zeigeHinweis(null); }, sekunden * 1000);
  }
  function pruefeHinweis2() {
    if (Z.h2 || Z.gehalten || Z.toene < 8 || Z.ersterTon < 0 || KW.uhr() - Z.ersterTon < 4 || !geladen.dann) return;
    Z.h2 = true; zeigeHinweis('h2', TXT.h2);
  }

  /* ---------- Begleitung: Bilder aus der Partitur ---------- */
  function bilderZurRunde(k, t0) {
    if (!J) return;
    J.begleitung.spuren.puls.noten.forEach(function (n) {
      if (n.spur !== 'celli' || n.staerke < 0.75) return;
      KW.zeichneZu(t0 + n.t, function () { F[0].glanz = jetztS(); });
    });
    J.begleitung.spuren.herz.noten.forEach(function (n) {
      if (n.spur !== 'pauke') return;
      KW.zeichneZu(t0 + n.t, function () { if (S && S.stand().spuren.herz.laut > 0.2) staubPuls = jetztS(); });
    });
  }
  var staubPuls = -9;

  /* ---------- Start, Sichtbarkeit ---------- */
  KW.auf('start', function (s) {
    Z.gestartet = true; Z.startPerf = performance.now(); Z.hellAb = jetztS();
    if (s.ohneTon) {
      var k = D.querySelector('.kw-kopf'); if (k && !D.querySelector('.ins-tonaus')) { var p = D.createElement('p'); p.className = 'ins-tonaus'; p.textContent = TXT.aus; k.parentNode.insertBefore(p, k.nextSibling); }
    }
    if (!geladen.zuerst && !s.ohneTon) zeigeHinweis('laedt', TXT.laedt);
    wennBereit(function () { setTimeout(function () { if (Z.toene < 3) zeigeHinweis('h1', TXT.h1); }, 450); });
    if (!s.ohneTon) setTimeout(ladeSpaeter, 8000);
    busse();
  });
  KW.auf('sichtbar', function (ja) {
    if (!ja) { Z.versteckt = true; if (Z.modus === 'halten') halteAbbruch(); return; }
    if (Z.versteckt) { Z.versteckt = false; if (Z.zustand === 'spielt') { zurueck(0.05, 'versteckt'); KW.merke({ art: 'wartet', name: 'nach versteckt', zeit: KW.uhr() }); } }
  });

  /* ---------- Zeichnen ---------- */
  var weiss = [242, 240, 235], gefroren = false;
  function prof(u, a) { return u <= a ? (a > 0 ? u / a : 1) : (a < 1 ? (1 - u) / (1 - a) : 1); }
  function zeichne() {
    requestAnimationFrame(zeichne);
    if (W.KWI && W.KWI.einfrieren) return;
    if (!G.w) return;
    var T = jetztS(), dpr = G.dpr;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx.clearRect(0, 0, G.w, G.h);
    var basis = Z.gestartet ? 0.22 + 0.33 * Math.min(1, (T - Z.hellAb) / 0.4) : 0.22;
    var dimm = 1;
    if (Z.modus === 'stille' && stillK(T)) dimm = 1 - 0.6 * Math.min(1, (T - kern.los) / 0.15);
    var boost = Z.schlagPerf > 0 ? 1 + 0.15 * Math.max(0, 1 - (T - Z.schlagPerf) / (2 * TAKT)) : 1;
    var hell = dimm * boost;
    zeichneStaub(T, hell);
    var px = Zg.x, py = Zg.y, haltP = laedt(T) ? Math.min(1, (T - kern.von) / 0.6) : 0;
    var lockern = stillK(T) ? Math.max(0, 1 - (T - kern.los) / 0.3) : 0;
    for (var i = 0; i < N; i++) {
      var f = F[i], L = f.unten - f.oben, alt = T - f.farbT, mix = 0, a = basis;
      var kF = 0; if (alt < 0.6) { kF = (1 - alt / 0.6) * f.farbA; mix = Math.min(0.85, 0.85 * kF); a = basis + (1 - basis) * kF; }
      if (f.glanz > 0 && T - f.glanz < 0.18) a += 0.08 * (1 - (T - f.glanz) / 0.18);
      a = Math.min(1, a * hell);
      var r = Math.round(weiss[0] + (f.farbRgb[0] - weiss[0]) * mix), g = Math.round(weiss[1] + (f.farbRgb[1] - weiss[1]) * mix), b = Math.round(weiss[2] + (f.farbRgb[2] - weiss[2]) * mix);
      f.schw = f.schw.filter(function (s) { return T - s.t0 < s.tau * 4; });
      var zug = f.zug && T < f.zug.bis ? f.zug : null; if (f.zug && T >= f.zug.bis + 0.3) f.zug = null;
      var zugA = zug ? zug.dir * Math.max(0, Math.min(14, (px - f.x) * zug.dir)) : 0;
      var dxP = f.x - px, ausw = 0, apexP = Math.max(0.02, Math.min(0.98, (py - f.oben) / L));
      if (Zg.drin && Math.abs(dxP) < 60 && py > f.oben - 30 && py < f.unten + 30 && !KW.ruhig) ausw = 6 * (1 - Math.abs(dxP) / 60) * (dxP >= 0 ? 1 : -1);
      var bieg = 0;
      if ((haltP > 0 || lockern > 0) && kern) { var dk = kern.x - f.x; if (Math.abs(dk) < 220) bieg = (dk >= 0 ? 1 : -1) * Math.min(40 * (1 - Math.abs(dk) / 220), Math.abs(dk) - 6) * Math.max(haltP, lockern); if (KW.ruhig) bieg = 0; }
      var zuck = T - f.zuck < 0.12 ? 2 * (1 - (T - f.zuck) / 0.12) : 0;
      var atem = KW.ruhig ? 0 : 0.8 * Math.sin(6.283 * 0.2 * T + i * 0.7);
      cx.fillStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + a.toFixed(3) + ')';
      cx.beginPath();
      var halo = kF > 0.04 ? [] : null, gr0 = 1.8 + 0.7 * kF, gh = gr0 / 2;
      var bodenA = T - f.boden < 0.8 ? 1 - (T - f.boden) / 0.8 : 0;
      for (var j = 0; j < f.n; j++) {
        var y = f.oben + j * (L / (f.n - 1)), u = (y - f.oben) / L, dx = f.jit[j] + atem * Math.sin(3.1416 * u);
        if (ausw) dx += ausw * Math.sin(1.5708 * prof(u, apexP));
        if (zugA) dx += zugA * prof(u, zug.a);
        if (zuck) dx += zuck * prof(u, 0.5);
        if (bieg) dx += bieg * Math.sin(1.5708 * prof(u, kern ? Math.max(0.02, Math.min(0.98, (kern.y - f.oben) / L)) : 0.5));
        for (var s = 0; s < f.schw.length; s++) { var w = f.schw[s], tt = T - w.t0; dx += w.A * prof(u, w.a) * Math.cos(6.283 * w.f * tt) * Math.exp(-tt / w.tau); }
        cx.rect(f.x + dx - gh, y - gh, gr0, gr0);
        if (halo) halo.push(f.x + dx, y);
      }
      cx.fill();
      if (halo) {   /* Lichtschein um jeden Punkt des angeschlagenen Fadens */
        cx.globalCompositeOperation = 'lighter';
        cx.fillStyle = 'rgba(' + f.farbRgb.join(',') + ',' + (0.16 * kF * Math.min(1, hell)).toFixed(3) + ')'; cx.beginPath();
        for (var hq = 0; hq < halo.length; hq += 2) cx.rect(halo[hq] - 2.6, halo[hq + 1] - 2.6, 5.2, 5.2);
        cx.fill(); cx.globalCompositeOperation = 'source-over';
      }
      if (bodenA > 0) { cx.fillStyle = 'rgba(242,240,235,' + (0.8 * bodenA * Math.min(1, hell)).toFixed(3) + ')'; cx.beginPath(); for (var bj = f.n - 3; bj < f.n; bj++) cx.rect(f.x + f.jit[bj] - 0.9, f.oben + bj * (L / (f.n - 1)) - 0.9, 1.8, 1.8); cx.fill(); }
      if (kF > 0.02) {   /* weicher Schein am Scheitel */
        var sy = f.oben + f.apex * L, gr = cx.createRadialGradient(f.x, sy, 0, f.x, sy, 14);
        gr.addColorStop(0, 'rgba(' + f.farbRgb.join(',') + ',' + (0.4 * kF * Math.min(1, hell)).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(' + f.farbRgb.join(',') + ',0)');
        cx.globalCompositeOperation = 'lighter'; cx.fillStyle = gr; cx.fillRect(f.x - 14, sy - 14, 28, 28); cx.globalCompositeOperation = 'source-over';
      }
    }
    zeichneGlut(T, hell);
    zeichneFunken(T);
    zeichneKern(T);
    zeichneRinge(T);
    zeichneWellen(T);
  }
  /* Kern lädt (gehalten, oder losgelassen, aber der erlaubte Schlag ist noch weit) oder ist still (gedimmt, zieht sich zusammen) */
  function laedt(T) { return !!kern && !kern.zerstieben && (kern.los < 0 || T < kern.los); }
  function stillK(T) { return !!kern && kern.los > 0 && T >= kern.los; }
  function zeichneStaub(T, hell) {
    var s = staub; if (!s) return;
    var puls = T - staubPuls < 0.12 ? 0.1 * (1 - (T - staubPuls) / 0.12) : 0;
    var a = Math.min(1, (0.15 + puls) * Math.min(1.2, hell));
    cx.fillStyle = 'rgba(242,240,235,' + a.toFixed(3) + ')'; cx.beginPath();
    var halten = laedt(T), still = stillK(T), fl = s.fliegt ? T - s.fliegt : 99;
    var kHeim = fl < 1.4 ? 0.003 : fl < 4 ? 0.003 + 0.03 * (fl - 1.4) / 2.6 : 0.06;
    var rK = kern ? (still ? Math.max(1.5, kern.r * (1 - (T - kern.los) / 0.25)) : 6 + 20 * Math.min(1, (T - kern.von) / TAKT)) : 0;
    if (kern && !still) kern.r = rK;
    for (var i = 0; i < s.n; i++) {
      var tx, ty, k;
      if (KW.ruhig) { tx = s.hx[i]; ty = s.hy[i]; s.x[i] = tx; s.y[i] = ty; cx.rect(tx - 0.7, ty - 0.7, 1.4, 1.4); continue; }
      if (halten || still) {
        var w = s.w[i] + T * (1.1 + 0.6 * s.r[i]), rr = rK * s.r[i];
        tx = kern.x + rr * Math.cos(w); ty = kern.y + rr * Math.sin(w);
        var reif = Math.min(1, (T - kern.von) / TAKT); k = 0.012 + 0.05 * reif * (0.4 + 0.6 * s.r[i]);
        if (still) k = 0.2;
      } else { tx = s.hx[i] + 1.4 * Math.cos(6.283 * 0.3 * T + s.ph[i]); ty = s.hy[i] + 1.4 * Math.sin(6.283 * 0.3 * T + s.ph[i]); k = kHeim; }
      s.vx[i] *= 0.92; s.vy[i] *= 0.92;
      s.x[i] += s.vx[i] + (tx - s.x[i]) * k; s.y[i] += s.vy[i] + (ty - s.y[i]) * k;
      cx.rect(s.x[i] - 0.7, s.y[i] - 0.7, 1.4, 1.4);
    }
    cx.fill();
  }
  function zeichneGlut(T, hell) {
    glut = glut.filter(function (g) { return !(g.ende > 0 && T - g.ende > 1); });
    for (var i = 0; i < glut.length; i++) {
      var g = glut[i], x = G.x0 + g.fx * (G.x1 - G.x0), fi = fadenVonX(x), f = F[fi], y = f.oben + g.fy * (f.unten - f.oben);
      var a = 0.35; if (g.flare > 0 && T - g.flare < 0.6) a += 0.6 * g.fa * (1 - (T - g.flare) / 0.6);
      if (g.ende > 0 && T > g.ende) a *= Math.max(0, 1 - (T - g.ende));
      a = Math.min(1, a * hell); if (a <= 0.01) continue;
      var c = f.farbRgb && J ? hex(J.faeden.farben[fi]) : weiss;
      cx.fillStyle = 'rgba(' + Math.round((c[0] + 255) / 2) + ',' + Math.round((c[1] + 255) / 2) + ',' + Math.round((c[2] + 255) / 2) + ',' + a.toFixed(3) + ')';
      cx.beginPath(); cx.arc(x, y, 1.5, 0, 6.283); cx.fill();
    }
  }
  function zeichneFunken(T) {
    funken = funken.filter(function (p) { return T - p.t < 0.7; });
    funken.forEach(function (p) {
      var k = 1 - (T - p.t) / 0.7, gr = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 10);
      gr.addColorStop(0, 'rgba(255,255,255,' + (0.9 * k).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      cx.fillStyle = gr; cx.fillRect(p.x - 10, p.y - 10, 20, 20);
    });
  }
  function zeichneKern(T) {
    if (!kern) return;
    if (kern.zerstieben) { if (T - kern.zerstieben > 0.4) kern = null; return; }
    var r = kern.r || 6, a = stillK(T) ? 0.5 : Math.min(1, (T - kern.von) / 0.4);
    if (laedt(T) && T - kern.von > TAKT) r *= 1 + 0.06 * Math.max(0, Math.cos(6.283 * (T - kern.von) / SCHLAG));
    cx.globalCompositeOperation = 'lighter';
    var gr = cx.createRadialGradient(kern.x, kern.y, 0, kern.x, kern.y, r * 2.2);
    gr.addColorStop(0, 'rgba(255,255,255,' + (0.9 * a).toFixed(3) + ')'); gr.addColorStop(0.12, 'rgba(255,255,255,' + (0.55 * a).toFixed(3) + ')');
    gr.addColorStop(0.4, 'rgba(255,255,255,' + (0.12 * a).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    cx.fillStyle = gr; cx.beginPath(); cx.arc(kern.x, kern.y, r * 2.2, 0, 6.283); cx.fill();
    cx.fillStyle = 'rgba(255,255,255,' + a.toFixed(3) + ')'; cx.beginPath(); cx.arc(kern.x, kern.y, Math.max(1.2, r * 0.12), 0, 6.283); cx.fill();
    cx.globalCompositeOperation = 'source-over';
    if (laedt(T)) {   /* schwacher Prismasaum */
      for (var k = 0; k < 7; k++) {
        cx.strokeStyle = J ? J.motiv.farben[k] : '#fff'; cx.globalAlpha = 0.12 * a; cx.lineWidth = 2;
        cx.beginPath(); cx.arc(kern.x, kern.y, r + 5, k / 7 * 6.283 + T * 0.4, (k + 1) / 7 * 6.283 + T * 0.4); cx.stroke();
      }
      cx.globalAlpha = 1;
    }
  }
  function zeichneRinge(T) {
    ringe = ringe.filter(function (r) { return T < r.bis + 0.05; });
    ringe.forEach(function (r) {
      var q = Math.max(0, Math.min(1, (T - r.von) / Math.max(0.01, r.bis - r.von))), rad = r.r0 * (1 - q);
      if (rad < 0.5) return;
      cx.strokeStyle = 'rgba(255,255,255,' + ((r.a || 0.5) * (0.4 + 0.6 * q)).toFixed(3) + ')'; cx.lineWidth = 1;
      cx.beginPath(); cx.arc(r.x, r.y, rad, 0, 6.283); cx.stroke();
    });
  }
  function zeichneWellen(T) {
    blitze = blitze.filter(function (b) { return T - b.t < 0.27; });
    blitze.forEach(function (b) {
      var q = T - b.t, a = q < 0.017 ? 1 : Math.max(0, 1 - (q - 0.017) / 0.25), a2 = a * a, gr = cx.createRadialGradient(b.x, b.y, 0, b.x, b.y, 40 + 80 * a);
      gr.addColorStop(0, 'rgba(255,255,255,' + a.toFixed(3) + ')'); gr.addColorStop(0.18, 'rgba(255,255,255,' + (0.55 * a2).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      cx.globalCompositeOperation = 'lighter'; cx.fillStyle = gr; cx.beginPath(); cx.arc(b.x, b.y, 40 + 80 * a, 0, 6.283); cx.fill(); cx.globalCompositeOperation = 'source-over';
    });
    wellen = wellen.filter(function (w) { return T - w.t < 0.9; });
    wellen.forEach(function (w) {
      var q = T - w.t, rad = 1800 * q * (0.8 + 0.2 * w.s), a = Math.max(0, 1 - q / 0.9), farben = J ? J.motiv.farben : ['#fff'];
      cx.lineWidth = 1.1;
      for (var k = 0; k < farben.length; k++) {
        var rk = rad - k * 0.9; if (rk <= 0) continue;
        cx.strokeStyle = farben[farben.length - 1 - k]; cx.globalAlpha = 0.55 * a;
        cx.beginPath(); cx.arc(w.x, w.y, rk, 0, 6.283); cx.stroke();
      }
      cx.globalAlpha = 0.35 * a; cx.strokeStyle = '#fff'; cx.lineWidth = 1; cx.beginPath(); cx.arc(w.x, w.y, rad + 1.5, 0, 6.283); cx.stroke();
      cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = 0.045 * a * a; cx.lineWidth = 14; cx.beginPath(); cx.arc(w.x, w.y, Math.max(1, rad - 7), 0, 6.283); cx.stroke(); cx.globalCompositeOperation = 'source-over';
      cx.globalAlpha = 1;
    });
  }

  /* ---------- Prüf-Schnittstelle ---------- */
  W.KWI = {
    param: P, licht: licht, einfrieren: false,
    zustand: function () {
      return { zustand: Z.zustand, modus: Z.modus, dichte: +Z.dichte.toFixed(3), echos: echos.length, glut: glut.length, toene: Z.toene, farbe: Z.farbe, still: Z.still,
        anker: Z.anker, schlagZeit: Z.schlagZeit, geladen: geladen, spuren: S ? S.stand() : null, hinweis: Z.hinweis, stimmen: KW.stimmen ? KW.stimmen() : 0,
        bus: !!BUS, vorf: !!Z.vorf, ohneSichtbar: ohneKnopf ? !ohneKnopf.hidden : false, gestartet: Z.gestartet, roh: Z.roh.length };
    },
    faeden: function () {
      var r = leinwand.getBoundingClientRect();
      return F.map(function (f) { return { x: r.left + f.x, oben: r.top + f.oben, unten: r.top + f.unten }; });
    },
    feld: function () { var r = leinwand.getBoundingClientRect(); return { links: r.left, oben: r.top + G.feldOben, unten: r.top + G.feldUnten, breite: G.w, hoehe: G.h, x0: r.left + G.x0, x1: r.left + G.x1 }; },
    akkord: function (t) { return akkordBei(t); }, ton: function (i, t) { return tonVon(i, t); },
    J: function () { return J; },
    aktion: function (n) { if (n === 'neu') zurueck(0.5, 'schlag'); else if (n === 'esc') zurueck(1, 'esc'); else if (n === 'ohne') ohneHilfe(); else if (n === 'logo') logoAntwort(); }
  };

  /* ---------- los ---------- */
  geometrie();
  var rzT = 0; W.addEventListener('resize', function () { clearTimeout(rzT); rzT = setTimeout(geometrie, 80); });
  laden();
  requestAnimationFrame(zeichne);
})();
