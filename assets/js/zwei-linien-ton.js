/* Ton zu „Zwei Linien“ (/lichtwerk/engelshove/). Braucht klangwerk-kern.js (window.KW) und die 3D-Szene (window.__zl).
   Die Musik läuft im Takt durch, auch wenn niemand scrollt. Die Scroll-Stelle entscheidet nur, welche Stimmen zu hören sind.
   Vor dem Treffpunkt (d-Moll, Dreiertakt, das alte Glocken-Motiv):
     bett  leiser Grund · e  Engelshove: tiefer Puls, beginnt klein · e2  er wächst: das Motiv kommt dazu · l  Leon: Marimba, quer zum Takt
   Jedes fertige Haus ist ein Ton: kleine Häuser Glockenspiel, große Marimba, tief.
   Am Treffpunkt hält die Musik die Luft an, dann EIN heller Glockenschlag. Auf der nächsten Eins dasselbe Motiv in D-Dur:
     d1  beide im selben Takt · d2  Glockenspiel, Harfe, weiche Pauke
   Schluss (die Kamera hält an): zwei Takte Übergang (w-ueber: Harfe rauscht hinauf, heller Einsatz), dann „Stille Nacht“ im selben Takt und Tempo, Einstieg mitten im Lied:
     r1  das Lied (Harfe, Glockenspiel) · r2  der Puls von vorher läuft weiter und wird über etwa 20 Sekunden leise: es wird ruhiger.
   Es gibt keinen Ton-Schalter: Ein Antippen am Anfang startet Bild und Ton zusammen (ohne Antippen darf kein Browser Ton spielen). */
(function () {
  'use strict';
  var KW = window.KW, Z = window.__zl, D = document, H = D.documentElement;
  var ebene = D.querySelector('[data-zl-start]');
  if (!KW || !Z || !Z.marken) { if (ebene) ebene.classList.add('weg'); return; }

  var ORT = '/assets/klang/zwei-linien/', MK = Z.marken;
  var BPM = 152, SCHLAEGE = 3, TAKTE = 16, TAKT_S = 60 / BPM * SCHLAEGE;
  var SPUREN = ['bett', 'e', 'e2', 'l', 'd1', 'd2'];
  var GRUND = [50, 50, 50, 50, 50, 48, 46, 45, 50, 48, 46, 45, 43, 45, 46, 45], HAUS = [62, 65, 69];   /* Grundton je Takt, Töne für die Häuser (d-Moll) */
  var P_RUHE = .9, P_RUHE_AUS = .86, GESAMT = 0.9;
  function reihe(von, bis, schritt) { var l = []; for (var i = von; i <= bis; i += schritt) l.push(i); return l; }

  /* ---------- Laden: beginnt sofort, damit beim Antippen alles da ist ---------- */
  var liste = { schlag: ORT + 'w-schlag', ueber: ORT + 'w-ueber', r1: ORT + 'ruhe-r1', r2: ORT + 'ruhe-r2' };
  SPUREN.forEach(function (n) { liste[n] = ORT + 'w-' + n; });
  var geladen = null, ladeP = KW.ladeAlle(liste).then(function (b) { geladen = b; return b; }, function () { return null; });
  function instrument(name, toene, laut) { var proben = {}; toene.forEach(function (m) { proben[m] = ORT + name + '-' + m; }); var I = KW.instrument({ name: name, proben: proben, laut: laut, stimmen: 10, hall: 0.3 }); I.lade(); return I; }
  var glocken = instrument('glocken', [79, 81, 84, 86, 89, 91], 0.3), marimba = instrument('marimba', reihe(41, 81, 4), 0.55);

  /* ---------- Welche Stimme wie laut, je Scroll-Stelle ---------- */
  function weich(a, b, x) { x = (x - a) / (b - a); x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
  var ruheAn = false;
  function soll(p) {
    var g = { bett: 0, e: 0, e2: 0, l: 0, d1: 0, d2: 0 };
    if (ruheAn) return g;                                    /* Schluss: „Stille Nacht“ steht allein */
    if (p < MK.P_TREFF) {
      var los = weich(MK.P_START, MK.P_START + .028, p), wachs = weich(.07, .3, p), leon = weich(.335, .365, p), beide = weich(.445, .475, p);
      var luft = 1 - .9 * weich(MK.P_TREFF - .036, MK.P_TREFF - .004, p), nurE = 1 - leon * (1 - beide);
      g.bett = 1.3 * (1 - .2 * beide) * (.35 + .65 * luft);
      g.e = los * (.7 + .3 * wachs) * nurE * luft;           /* beginnt klein, wird mit der Linie kräftiger */
      g.e2 = wachs * (1 - .12 * beide) * nurE * luft;
      g.l = leon * (1.25 - .3 * beide) * luft;
    } else {
      var lichter = weich(.84, P_RUHE, p);                   /* vor dem Schluss tritt die Krone schon zurück */
      g.bett = 1; g.d1 = 1 - .15 * lichter; g.d2 = .95 * (1 - .55 * lichter);
    }
    return g;
  }

  /* ---------- Musik ---------- */
  var takt = null, S = null, zuletzt = {}, gesetztUm = 0, sperreBis = 0, schlagUm = -99, pVor = null, hausI = 0, frontVor = 0, pJetzt = 0;
  function setze(p, dauer, wann) {
    var g = soll(p);
    SPUREN.forEach(function (n) { var w = g[n] * GESAMT; if (wann == null && zuletzt[n] != null && Math.abs(zuletzt[n] - w) < .012) return; zuletzt[n] = w; S.laut(n, w, dauer, wann); });
  }
  function baue(b) {
    if (S || !b || !KW.laeuft) return;
    var bufs = {}; SPUREN.forEach(function (n) { if (b[n]) bufs[n] = b[n]; });
    takt = KW.takt({ bpm: BPM, schlaege: SCHLAEGE });
    S = KW.spuren(bufs, { takt: takt, takte: TAKTE, nachklang: 4, an: [] });
    S.start();
    pVor = pJetzt; setze(pJetzt, 2.4);                       /* weich hereinkommen */
    /* Auftakt: drei Glockentöne, damit gleich nach dem Antippen etwas zu hören ist (der Anfang selbst ist bewusst klein) */
    if (pJetzt < MK.P_START + .03) { var t0 = takt.naechste('schlag'), ds = 60 / BPM; glocken.spiele(81, t0, { staerke: .5, pan: -.15 }); glocken.spiele(86, t0 + ds, { staerke: .5, pan: .1 }); glocken.spiele(93, t0 + 2 * ds, { staerke: .55, pan: 0 }); }
  }
  function hausTon(i) {
    if (!S || !takt || ruheAn || KW.stumm()) return;
    if (pJetzt > .335 && pJetzt < .46) return;               /* Leons Solo: die Häuser von Engelshove sind gerade nicht im Bild */
    var h = Z.hausTon[i], gr = h[1], st = S.stand(), tk = ((Math.floor(st.position / TAKT_S + .02) % TAKTE) + TAKTE) % TAKTE;
    var ton = HAUS[i % 3] + 12 * Math.round(1.7 - 2.7 * gr), t = takt.naechste('achtel', .03), pan = h[2] * .35;
    (ton >= 77 ? glocken : marimba).spiele(ton, t, { staerke: .5 + .3 * gr, pan: pan });   /* kleine Häuser hoch und hell, große tief und warm */
    if (gr > .5) marimba.spiele(GRUND[tk], t, { staerke: .42 + .3 * gr, pan: pan * .5 });   /* große Häuser: der Grundton darunter */
  }
  function schlag() {
    var j = KW.uhr(); schlagUm = j;
    if (geladen && geladen.schlag) KW.spiele(geladen.schlag, { zeit: j + .03, laut: .8, name: 'schlag' });
    SPUREN.forEach(function (n) { zuletzt[n] = 0; S.laut(n, 0, .05, 'sofort'); });        /* der Schlag steht allein */
    var ein = takt.naechste('takt'); while (ein - j < 1.25) ein += TAKT_S;                /* dann setzen beide auf der Eins gemeinsam ein */
    sperreBis = ein + .2; setze(Math.max(pJetzt, MK.P_TREFF), .1, ein);
  }
  /* Schluss mit Übergang (die Kamera hält an und sinkt): Ab der nächsten Eins rauscht zwei Takte lang die Harfe nach oben, die Musik davor
     läuft den ersten Takt noch mit und atmet im zweiten aus. Auf der Eins danach: ein heller Glockenschlag, und „Stille Nacht“ setzt im
     selben Takt ein, nicht am langsamen Anfang, sondern mitten im Lied. Der Puls läuft darunter weiter und wird erst später leise. */
  var R = null, ruheNr = 0, ueberKlang = null;
  function ruheEin() {
    if (ruheAn || !geladen || !geladen.r1 || !geladen.r2) return;
    ruheAn = true; ruheNr++;
    var j = KW.uhr(), t0 = takt.naechste('takt'); while (t0 - j < .12) t0 += TAKT_S;
    var t1 = t0 + 2 * TAKT_S;
    if (geladen.ueber) ueberKlang = KW.spiele(geladen.ueber, { zeit: t0, laut: 0.55, name: 'ueber' });
    SPUREN.forEach(function (n) { zuletzt[n] = 0; S.laut(n, 0, n === 'd2' ? TAKT_S * 1.2 : TAKT_S * .9, n === 'd2' ? t0 : t0 + TAKT_S); });
    R = KW.spuren({ r1: geladen.r1, r2: geladen.r2 }, { takt: takt, takte: 24, nachklang: 4, an: ['r1', 'r2'], laut: { r1: 0.8, r2: 0.8 } });
    R.start(t1);
    R.laut('r2', 0.1, 22, t1 + 12 * TAKT_S);                /* erst nach der ersten Strophenzeile wird es langsam ruhiger */
  }
  function ruheAus() {
    if (!ruheAn) return;
    ruheAn = false; ruheNr++; zuletzt = {};
    var r = R, u = ueberKlang; R = null; ueberKlang = null;
    if (u && u.stopp) { try { u.stopp(null, .5); } catch (e) {} }
    SPUREN.forEach(function (n) { try { S.laut(n, 0, .05, 'sofort'); } catch (e) {} });   /* geplantes Ausblenden verwerfen; setze() blendet gleich wieder ein */
    if (r) { try { r.laut('r1', 0, 1.2, 'sofort'); r.laut('r2', 0, 1.2, 'sofort'); } catch (e) {} setTimeout(function () { try { r.stopp('sofort', .1); } catch (e) {} }, 1600); }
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
    if (!ruheAn && p >= P_RUHE && j > sperreBis) ruheEin(); else if (ruheAn && p < P_RUHE_AUS) ruheAus();
    if (j < sperreBis || j - gesetztUm < .09) return;
    gesetztUm = j; setze(p, .7);
  };
  KW.auf('start', function (st) { if (st && st.ohneTon) return; ladeP.then(baue); });

  /* ---------- Start: ein Antippen, dann laufen Bild und Ton ---------- */
  var gestartet = false;
  function los() { if (gestartet) return; gestartet = true; KW.stumm(false); KW.start(); if (ebene) ebene.classList.add('weg'); H.classList.remove('zl-wahl'); }
  var mitten = /[?&]p=/.test(location.search);               /* Prüfschalter ?p=: ohne Startfläche */
  if (ebene && !mitten) {
    try { history.scrollRestoration = 'manual'; } catch (e) {}
    window.scrollTo(0, 0); H.classList.add('zl-wahl');       /* bis zum Antippen steht die Seite am Anfang */
    var wort = ebene.querySelector('[data-zl-wort]'); if (wort && window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches) wort.textContent = 'Klicken';
    ebene.addEventListener('click', los);
    ['touchmove', 'wheel'].forEach(function (ev) { ebene.addEventListener(ev, function (e) { if (!gestartet && e.cancelable) e.preventDefault(); }, { passive: false }); });   /* bis zum Antippen scrollt nichts */
    addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowDown' || e.key === 'PageDown') los(); });
  } else {
    if (ebene) ebene.classList.add('weg');
    ['pointerdown', 'keydown', 'touchend', 'click'].forEach(function (ev) { addEventListener(ev, los, true); });
  }
  Z.tonStand = function () { return { laeuft: !!S, geladen: !!geladen, ruhe: ruheAn, ruheSpielt: !!R, soll: soll(pJetzt), stand: S ? S.stand() : null, haus: hausI }; };
})();
