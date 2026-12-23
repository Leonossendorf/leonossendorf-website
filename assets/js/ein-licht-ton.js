/* Ton zu „Ein Licht fürs andere“ (/lichtwerk/engelshove-licht/). Braucht klangwerk-kern.js (window.KW) und die 3D-Szene (window.__el).
   Bild und Ton erzählen dasselbe. Es gibt zwei Stimmen, wie es zwei Häuser gibt:
     Engelshove (warm) = tief, gezupft, ruhig wie Schritte im Schnee. Leon (kühl) = hell: Harfe, Glockenspiel, drei Töne A – E – Fis.
   Jedes Fenster, das angeht, ist ein Ton im Takt: warme Fenster tief (gezupftes Cello), kühle Fenster hoch (Harfe).
   Die Musik läuft im Takt durch, auch wenn niemand scrollt. Die Scroll-Stelle entscheidet, welche Stimmen zu hören sind:
     Anfang             bett + luft: die stille Winternacht. Nach dem Antippen einmal: erst der tiefe Ton, dann das helle Motiv.
     „Zwei Häuser“      e und l kommen dazu, beide gleich stark.
     „Du empfiehlst“    e führt (Engelshove handelt), die neuen kühlen Fenster klingen hell.
     „Ich mache euch“   l führt (Leon handelt), die neuen warmen Fenster klingen tief.
     vor dem Leitsatz   es wird still: nur Wind und ein leiser Grund. Dann EIN heller Schlag, und auf der nächsten Eins spielen beide im selben Takt (w), die Krone kommt dazu (k).
     „Danke“            ruhiger. „Vor uns wird es hell“: die Krone kehrt zurück, von fern läuten die Glocken von Münster (g).
     „Frohes neues Jahr“ ein Harfenakkord mit Leons Motiv; der Puls läuft leise weiter (es geht weiter).
   Es gibt keinen Ton-Schalter: Ein Antippen am Anfang startet Bild und Ton zusammen (ohne Antippen darf kein Browser Ton spielen).
   Die Klänge rechnet tools/lichtwerk/ein-licht/ein_licht_ton.py (echte Aufnahmen aus der Tonwerkstatt; Wind und Glocken sind erzeugt). */
(function () {
  'use strict';
  var KW = window.KW, Z = window.__el, D = document, H = D.documentElement;
  var ebene = D.querySelector('[data-el-start]');
  if (!KW || !Z || !Z.hausTon) { if (ebene) ebene.classList.add('weg'); H.classList.remove('el-wahl'); return; }

  var ORT = '/assets/klang/ein-licht/';
  var BPM = 92, SCHLAEGE = 4, TAKTE = 8, TAKT_S = 60 / BPM * SCHLAEGE;
  var SPUREN = ['bett', 'luft', 'e', 'l', 'w', 'k', 'g'];
  var P_SCHLAG = .6, P_GRUSS = .955, P_RUHE = .572, GESAMT = .95;
  /* Töne für die Fenster je Takt (D | A/Cis | h | G | D/Fis | G | Asus4 | A): immer Töne des Akkords, der gerade klingt */
  var WARM = [[50, 57, 54, 62], [49, 57, 52, 61], [47, 54, 50, 59], [43, 50, 47, 55], [42, 50, 45, 54], [43, 50, 47, 55], [45, 50, 52, 57], [45, 52, 49, 57]];
  var KUEHL = [[74, 81, 78, 86], [73, 81, 76, 85], [71, 78, 74, 83], [71, 79, 74, 83], [69, 74, 78, 81], [67, 74, 71, 79], [69, 74, 76, 81], [69, 76, 73, 81]];
  function reihe(von, bis, schritt) { var l = []; for (var i = von; i <= bis; i += schritt) l.push(i); return l; }
  function weich(a, b, x) { x = (x - a) / (b - a); x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }

  /* ---------- Laden: beginnt sofort, damit beim Antippen alles da ist ---------- */
  var liste = { auftakt: ORT + 'auftakt', schlag: ORT + 'schlag', gruss: ORT + 'gruss' };
  SPUREN.forEach(function (n) { liste[n] = ORT + 's-' + n; });
  var geladen = null, ladeP = KW.ladeAlle(liste).then(function (b) { geladen = b; return b; }, function () { return null; });
  function instrument(name, toene, laut) { var proben = {}; toene.forEach(function (m) { proben[m] = ORT + name + '-' + m; }); var I = KW.instrument({ name: name, proben: proben, laut: laut, stimmen: 10, hall: 0.3 }); I.lade(); return I; }
  var warm = instrument('warm', reihe(38, 62, 4), 0.62), kuehl = instrument('kuehl', reihe(62, 90, 4), 0.5);

  /* ---------- Welche Stimme wie laut, je Scroll-Stelle ---------- */
  var nachSchlag = false;
  function soll(p) {
    var g = { bett: 0, luft: 0, e: 0, l: 0, w: 0, k: 0, g: 0 };
    if (!nachSchlag) {
      var zwei = weich(.05, .09, p), gabe1 = weich(.168, .2, p), gabe2 = weich(.383, .415, p), luft = 1 - weich(.546, .586, p);   /* vor dem Leitsatz wird es still: nur noch Wind und ein leiser Grund */
      g.bett = 1.2 * (.4 + .6 * luft); g.luft = 1.1 - .35 * gabe1;
      g.e = zwei * (.8 + .4 * gabe1 - .62 * gabe2) * luft;      /* erst beide gleich, dann führt Engelshove, dann tritt er zurück */
      g.l = zwei * (.8 - .42 * gabe1 + .82 * gabe2) * luft;      /* … und Leon führt */
    } else {
      var dank = weich(.722, .76, p), morgen = weich(.835, .9, p), schluss = weich(.945, .98, p);
      g.bett = 1 - .2 * schluss; g.luft = .6;
      g.w = (1.05 - .45 * dank + .25 * morgen) * (1 - .85 * schluss);          /* der gemeinsame Puls läuft bis zum Schluss leise weiter */
      g.e = .7 * (1 - .25 * schluss); g.l = .7 * (1 - .15 * schluss);
      g.k = .85 * weich(.612, .67, p) * (1 - .62 * dank + .62 * morgen) * (1 - .5 * schluss);
      g.g = weich(.8, .9, p);                                              /* die Glocken von Münster kommen näher */
    }
    return g;
  }

  /* ---------- Musik ---------- */
  var takt = null, S = null, zuletzt = {}, gesetztUm = 0, sperreBis = 0, schlagUm = -99, grussUm = -99, pVor = null, pJetzt = 0, tVor = 0, hausI = 0, warte = [], letzterSlot = -1, zaehler = [0, 0];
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
    nachSchlag = pJetzt >= P_SCHLAG; pVor = pJetzt; setze(pJetzt, 2.6);        /* weich hereinkommen */
    /* Auftakt: erst der tiefe Ton (Engelshove), dann das helle Motiv (Leon). Nur ganz am Anfang. */
    if (pJetzt < .05 && b.auftakt) KW.spiele(b.auftakt, { zeit: takt.naechste('schlag'), laut: .5, name: 'auftakt' });
  }
  /* Ein Fenster geht an: ein Ton im Takt. Warm = tief (gezupftes Cello), kühl = hoch (Harfe). Nah = kräftig, fern = leise; links und rechts wie im Bild. */
  function hausTon(i, t) {
    var h = Z.hausTon[i], f = h[1], bl = Z.blick, dx = h[2] - bl[0], dz = h[3] - bl[1], d = Math.sqrt(dx * dx + dz * dz), seit = (dx * -bl[3] + dz * bl[2]) / Math.max(d, 8);
    var st = S.stand(), tk = ((Math.floor((st.position + (t - KW.uhr())) / TAKT_S + .02) % TAKTE) + TAKTE) % TAKTE, n = zaehler[f]++;
    var ton = (f ? KUEHL : WARM)[tk][n % 4], kraft = Math.max(.34, Math.min(.8, .82 - d / 240));
    (f ? kuehl : warm).spiele(ton, t, { staerke: kraft, pan: Math.max(-.7, Math.min(.7, seit * 1.6)) });
    if (!f && d < 60) warm.spiele(ton - 12 < 38 ? ton : ton - 12, t, { staerke: kraft * .6, pan: seit });     /* nahe warme Fenster: die Oktave darunter, das trägt */
  }
  /* Der Leitsatz: Nach dem Moment Ruhe EIN heller Schlag. Auf der nächsten Eins setzen beide gemeinsam ein. */
  function schlag() {
    var j = KW.uhr(); schlagUm = j; nachSchlag = true;
    if (geladen && geladen.schlag) KW.spiele(geladen.schlag, { zeit: j + .03, laut: .95, name: 'schlag' });
    SPUREN.forEach(function (n) { if (n === 'bett' || n === 'luft') return; zuletzt[n] = 0; S.laut(n, 0, .05, 'sofort'); });   /* der Schlag steht allein */
    var ein = takt.naechste('takt'); while (ein - j < 1.3) ein += TAKT_S;
    sperreBis = ein + .2; setze(Math.max(pJetzt, P_SCHLAG), .12, ein);
  }
  function gruss() {
    grussUm = KW.uhr();
    if (geladen && geladen.gruss) KW.spiele(geladen.gruss, { zeit: takt.naechste('takt'), laut: .9, name: 'gruss' });
  }
  /* jedes Bild von der Szene gerufen: p = Stand (0 bis 1), T = Takt der Erzählung (an ihm hängt, wann welches Fenster angeht) */
  Z.ton = function (p, T) {
    pJetzt = p;
    if (!S) { tVor = T; while (hausI < Z.hausTon.length && Z.hausTon[hausI][0] <= T) hausI++; while (hausI > 0 && Z.hausTon[hausI - 1][0] > T) hausI--; if (geladen && KW.laeuft) baue(geladen); if (!S) return; }
    var j = KW.uhr(), L = Z.hausTon;
    /* Fenster: vorwärts über die Marke = ein Ton. Es warten höchstens acht; nach einem Sprung nur die letzten. Rückwärts: still. */
    if (T > tVor) { while (hausI < L.length && L[hausI][0] <= T) { warte.push(hausI); hausI++; } if (warte.length > 8) warte = warte.slice(-8); }
    else if (T < tVor) { while (hausI > 0 && L[hausI - 1][0] > T) hausI--; warte.length = 0; }
    tVor = T;
    if (!nachSchlag && p > P_RUHE) warte.length = 0;                                       /* in der Ruhe vor dem Schlag schweigen auch die Fenster */
    /* vor dem Leitsatz höchstens ein Ton je Sechzehntel und Farbe, danach (es werden sehr viele Fenster) je Achtel */
    if (warte.length && !KW.stumm()) { var slot = takt.naechste(nachSchlag ? 'achtel' : 'sechzehntel', .03);
      if (slot !== letzterSlot) { letzterSlot = slot; var da = [false, false];                 /* je Sechzehntel höchstens ein warmer und ein kühler Ton */
        for (var i = 0; i < warte.length && !(da[0] && da[1]); i++) { var f = L[warte[i]][1]; if (!da[f]) { da[f] = true; hausTon(warte[i], slot); warte.splice(i, 1); i--; } } } }
    /* der Schlag am Leitsatz: nur beim Vorwärts-Überqueren, nicht nach einem Sprung */
    if (pVor != null && pVor < P_SCHLAG && p >= P_SCHLAG) { if (p - pVor < .06 && j - schlagUm > 4 && !KW.stumm()) schlag(); else nachSchlag = true; }
    else if (nachSchlag && p < P_SCHLAG - .004 && j > sperreBis) { nachSchlag = false; zuletzt = {}; }
    if (pVor != null && pVor < P_GRUSS && p >= P_GRUSS && p - pVor < .06 && j - grussUm > 9 && !KW.stumm()) gruss();
    pVor = p;
    if (j < sperreBis || j - gesetztUm < .09) return;
    gesetztUm = j; setze(p, .8);
  };
  KW.auf('start', function (st) { if (st && st.ohneTon) return; ladeP.then(baue); });

  /* ---------- Start: ein Antippen, dann laufen Bild und Ton ---------- */
  var gestartet = false;
  function los() { if (gestartet) return; gestartet = true; KW.stumm(false); KW.start(); if (ebene) ebene.classList.add('weg'); H.classList.remove('el-wahl'); }
  var mitten = /[?&]p=/.test(location.search);               /* Prüfschalter ?p=: ohne Startfläche */
  if (ebene && !mitten) {
    try { history.scrollRestoration = 'manual'; } catch (e) {}
    window.scrollTo(0, 0); H.classList.add('el-wahl');       /* bis zum Antippen steht die Seite am Anfang */
    var wort = ebene.querySelector('[data-el-wort]'); if (wort && window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches) wort.textContent = 'Klicken';
    ebene.addEventListener('click', los);
    ['touchmove', 'wheel'].forEach(function (ev) { ebene.addEventListener(ev, function (e) { if (!gestartet && e.cancelable) e.preventDefault(); }, { passive: false }); });   /* bis zum Antippen scrollt nichts */
    addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowDown' || e.key === 'PageDown') los(); });
  } else {
    if (ebene) ebene.classList.add('weg');
    ['pointerdown', 'keydown', 'touchend', 'click'].forEach(function (ev) { addEventListener(ev, los, true); });
  }
  Z.tonStand = function () { return { laeuft: !!S, geladen: !!geladen, nachSchlag: nachSchlag, soll: soll(pJetzt), stand: S ? S.stand() : null, haus: hausI, warte: warte.length }; };
})();
