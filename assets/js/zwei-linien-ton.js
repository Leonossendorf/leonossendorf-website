/* Ton zu „Zwei Linien“ (/lichtwerk/engelshove/). Braucht klangwerk-kern.js (window.KW) und die 3D-Szene (window.__zl).
   Die Musik läuft im Takt durch, auch wenn niemand scrollt. Die Scroll-Stelle entscheidet nur, welche Stimmen zu hören sind:
     bett  leiser Grund · e  Stimme von Engelshove · e2  sie wächst · l  Stimme von Leon · zus  beide zusammen, groß
   Jedes fertige Haus ist ein Ton (kleine Häuser hoch und leicht, große tief und voll).
   Am Treffpunkt hält die Musik die Luft an, dann EIN Schlag, auf der nächsten Eins setzen beide Stimmen gemeinsam ein.
   Drei Vorschläge über die Adresse: ?ton=a (Zwei Stimmen, Orchester) · ?ton=b (Winternacht, Klavier und Harfe) · ?ton=c (Zwei Takte, Puls). */
(function () {
  'use strict';
  var KW = window.KW, Z = window.__zl, D = document, H = D.documentElement;
  var ebene = D.querySelector('[data-zl-start]'), schalter = D.querySelector('[data-zl-ton]');
  if (!KW || !Z || !Z.marken) { if (ebene) ebene.hidden = true; if (schalter) schalter.hidden = true; return; }

  var wahl = (new URLSearchParams(location.search).get('ton') || 'a').toLowerCase(); if (!/^[abc]$/.test(wahl)) wahl = 'a';
  var ORT = '/assets/klang/zwei-linien/', MK = Z.marken;
  function reihe(von, bis, schritt) { var l = []; for (var i = von; i <= bis; i += schritt) l.push(i); return l; }
  var TOENE = { harfe: reihe(36, 84, 4), marimba: reihe(41, 81, 4), glocken: [79, 81, 84, 86, 89, 91] };
  /* Akkorde: t = Töne für die Häuser, g = Grundton (für den tiefen Ton unter großen Häusern) */
  var D_ = { t: [62, 66, 69], g: 50 }, A_ = { t: [61, 64, 69], g: 57 }, HM = { t: [59, 62, 66], g: 59 }, G_ = { t: [59, 62, 67], g: 55 }, F_ = { t: [60, 65, 69], g: 53 }, DM = { t: [62, 65, 69], g: 50 }, B_ = { t: [58, 62, 65], g: 58 }, C_ = { t: [60, 64, 67], g: 48 };
  var SATZ = {
    a: { bpm: 84, schlaege: 4, takte: 8, spuren: ['bett', 'e', 'e2', 'l', 'zus'], haus: ['harfe'], akkorde: [D_, A_, HM, G_, D_, G_, A_, D_], bett: 2.0 },
    b: { bpm: 80, schlaege: 3, takte: 12, spuren: ['bett', 'e', 'e2', 'l', 'zus'], haus: ['glocken', 'harfe'], akkorde: [F_, F_, DM, DM, B_, B_, C_, C_, F_, B_, C_, F_], bett: 2.0 },
    c: { bpm: 100, schlaege: 4, takte: 8, spuren: ['bett', 'e', 'e2', 'l', 'l2', 'zus'], haus: ['marimba'], akkorde: [DM, DM, B_, B_, F_, F_, C_, C_], bett: 2.0 }
  }[wahl];
  var GESAMT = 0.9, TAKT_S = 60 / SATZ.bpm * SATZ.schlaege;

  /* ---------- Laden: beginnt sofort, damit beim Antippen alles da ist ---------- */
  var liste = { schlag: ORT + wahl + '-schlag' };
  SATZ.spuren.forEach(function (n) { liste[n] = ORT + wahl + '-' + n; });
  var geladen = null, ladeP = KW.ladeAlle(liste).then(function (b) { geladen = b; return b; }, function () { return null; });
  var haus = SATZ.haus.map(function (name) {
    var proben = {}; TOENE[name].forEach(function (m) { proben[m] = ORT + name + '-' + m; });
    var I = KW.instrument({ name: name, proben: proben, laut: name === 'glocken' ? 0.34 : 0.55, stimmen: 10, hall: 0.3 }); I.lade(); I.tief = TOENE[name][0]; return I;
  });

  /* ---------- Welche Stimme wie laut, je Scroll-Stelle ---------- */
  function weich(a, b, x) { x = (x - a) / (b - a); x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
  function soll(p) {
    var g = { bett: 0, e: 0, e2: 0, l: 0, l2: 0, zus: 0 };
    if (p < MK.P_TREFF) {
      var los = weich(MK.P_START, MK.P_START + .028, p), wachs = weich(.09, .3, p), leon = weich(.335, .365, p), beide = weich(.445, .475, p);
      var luft = 1 - .9 * weich(MK.P_TREFF - .036, MK.P_TREFF - .004, p), nurE = 1 - leon * (1 - beide);
      g.bett = SATZ.bett * (1 - .2 * beide) * (.35 + .65 * luft);
      g.e = los * (.82 + .18 * wachs) * nurE * luft;
      g.e2 = wachs * (.92 - .12 * beide) * nurE * luft;
      g.l = leon * (1.3 - .3 * beide) * luft;
    } else {
      var schluss = weich(.9, .975, p);
      g.bett = 1 + .4 * schluss; g.e = 1 - .1 * schluss; g.e2 = 1 - .4 * schluss; g.zus = 1 - .65 * schluss;
      g[wahl === 'c' ? 'l2' : 'l'] = 1;
    }
    return g;
  }

  /* ---------- Musik ---------- */
  var takt = null, S = null, zuletzt = {}, gesetztUm = 0, sperreBis = 0, schlagUm = -99, pVor = null, hausI = 0, frontVor = 0, pJetzt = 0;
  function setze(p, dauer, wann) {
    var g = soll(p);
    SATZ.spuren.forEach(function (n) { var w = g[n] * GESAMT; if (wann == null && zuletzt[n] != null && Math.abs(zuletzt[n] - w) < .012) return; zuletzt[n] = w; S.laut(n, w, dauer, wann); });
  }
  function baue(b) {
    if (S || !b || !KW.laeuft) return;
    var bufs = {}; SATZ.spuren.forEach(function (n) { if (b[n]) bufs[n] = b[n]; });
    takt = KW.takt({ bpm: SATZ.bpm, schlaege: SATZ.schlaege });
    S = KW.spuren(bufs, { takt: takt, takte: SATZ.takte, nachklang: 4, an: [] });
    S.start();
    pVor = pJetzt; setze(pJetzt, 2.4);                       /* weich hereinkommen */
    /* Auftakt: drei leise Töne, damit gleich nach dem Antippen etwas zu hören ist (der Anfang selbst ist bewusst klein) */
    if (pJetzt < MK.P_START + .03) { var g0 = SATZ.akkorde[0].g, t0 = takt.naechste('schlag'), ds = 60 / SATZ.bpm; spiele(g0 + 12, t0, .5, -.15); spiele(g0 + 19, t0 + ds, .5, .1); spiele(g0 + 24, t0 + 2 * ds, .58, 0); }
  }
  function hausTon(i) {
    if (!S || !takt || KW.stumm()) return;
    if (pJetzt > .335 && pJetzt < .46) return;               /* Leons Solo: die Häuser von Engelshove sind gerade nicht im Bild */
    var h = Z.hausTon[i], gr = h[1], st = S.stand(), tk = Math.floor(st.position / TAKT_S + .02) % SATZ.takte, akk = SATZ.akkorde[(tk + SATZ.takte) % SATZ.takte];
    var ton = akk.t[i % 3] + 12 * Math.round(1.7 - 2.7 * gr), t = takt.naechste('sechzehntel', .03), pan = h[2] * .35;
    spiele(ton, t, .5 + .3 * gr, pan);
    if (gr > .5) spiele(akk.g - (gr > .8 ? 12 : 0), t, .45 + .3 * gr, pan * .5);      /* große Häuser: ein tiefer Ton darunter */
  }
  function spiele(ton, t, staerke, pan) {
    var I = haus[0]; if (haus.length > 1 && ton < haus[0].tief - 2) I = haus[1];        /* B: Glockenspiel nur oben, darunter Harfe */
    while (ton < I.tief - 5) ton += 12;
    I.spiele(ton, t, { staerke: staerke, pan: pan });
  }
  function schlag() {
    var j = KW.uhr(); schlagUm = j;
    if (geladen && geladen.schlag) KW.spiele(geladen.schlag, { zeit: j + .03, laut: .95, name: 'schlag' });
    SATZ.spuren.forEach(function (n) { zuletzt[n] = 0; S.laut(n, 0, .05, 'sofort'); });   /* der Schlag steht allein */
    var ein = takt.naechste('takt'); while (ein - j < 1.25) ein += TAKT_S;                /* dann setzen beide auf der Eins gemeinsam ein */
    sperreBis = ein + .2; setze(Math.max(pJetzt, MK.P_TREFF), .1, ein);
  }
  /* jedes Bild von der Szene gerufen */
  Z.ton = function (p, frontE) {
    pJetzt = p;
    if (!S) { frontVor = frontE; if (geladen && KW.laeuft) baue(geladen); if (!S) return; }
    var j = KW.uhr(), L = Z.hausTon;
    /* Häuser: vorwärts über die Marke = ein Ton; nach einem Sprung nur der letzte */
    if (frontE > frontVor) { var n = 0, letzter = -1; while (hausI < L.length && L[hausI][0] <= frontE) { letzter = hausI; hausI++; n++; } if (n && n <= 3) { for (var i = hausI - n; i < hausI; i++) hausTon(i); } else if (n) hausTon(letzter); }
    else if (frontE < frontVor) { while (hausI > 0 && L[hausI - 1][0] > frontE) hausI--; }
    frontVor = frontE;
    if (pVor != null && pVor < MK.P_TREFF && p >= MK.P_TREFF && p - pVor < .06 && j - schlagUm > 4 && !KW.stumm()) schlag();
    pVor = p;
    if (j < sperreBis || j - gesetztUm < .09) return;
    gesetztUm = j; setze(p, .7);
  };

  KW.auf('start', function (st) { if (st && st.ohneTon) return; ladeP.then(baue); });

  /* ---------- Start-Wahl und Ton-Schalter ---------- */
  function zeige() { if (schalter) { var an = !!KW.gestartet && !KW.stumm(); schalter.setAttribute('aria-pressed', an ? 'true' : 'false'); schalter.setAttribute('aria-label', an ? 'Ton ist an. Ausschalten' : 'Ton ist aus. Einschalten'); } }
  function gewaehlt() { if (ebene) ebene.classList.add('weg'); H.classList.remove('zl-wahl'); }
  function mitTon() { KW.stumm(false); KW.start(); gewaehlt(); zeige(); }
  if (ebene) {
    H.classList.add('zl-wahl');
    var mit = ebene.querySelector('[data-zl-mit]'), ohne = ebene.querySelector('[data-zl-ohne]');
    if (mit) mit.addEventListener('click', mitTon);
    if (ohne) ohne.addEventListener('click', gewaehlt);
    addEventListener('scroll', function () { if ((window.scrollY || 0) > 60) gewaehlt(); }, { passive: true });
    if ((window.scrollY || 0) > 60) gewaehlt();
  }
  if (schalter) schalter.addEventListener('click', function () { if (!KW.gestartet) mitTon(); else { KW.stumm(!KW.stumm()); zeige(); } });
  KW.auf('stumm', zeige); KW.auf('start', zeige); zeige();
  Z.tonStand = function () { return { wahl: wahl, laeuft: !!S, geladen: !!geladen, soll: soll(pJetzt), stand: S ? S.stand() : null, haus: hausI }; };
})();
