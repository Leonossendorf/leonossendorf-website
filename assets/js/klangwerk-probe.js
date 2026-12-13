/* Klangwerk Technik-Probe /klangwerk/probe/ (nicht verlinkt; Lumen-Helfer „Klang-Kern“, 13.12.2026).
   Führt den Kern vor: Takt mit sichtbarem Schlag (KW.zeichneZu), drei Probe-Spuren, Probe-Instrument, Pegelanzeige.
   window.KWP enthält die Messläufe der Selbstprüfung (tools/klangwerk/kern_test.py): rastertest, spurentest, begrenzertest, instrumenttest, bildtest. */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var KWP = window.KWP = { schlaege: 0, schritte: 0 };
  var takt = KW.takt({ bpm: 120, schlaege: 4 }), klickAn = true, puf = {}, spuren = null, inst = null;
  var kern = $('[data-kwp-kern]'), ring = $$('[data-kwp-ring] i'), zahl = $('[data-kwp-zahl]');
  var LEITER = KW.tonleiter(62, 'pentatonik', 57, 79);   /* D-Dur-Pentatonik: falsch spielen geht nicht */

  /* Bild zum Ton: Der Kern leuchtet genau dann, wenn der Schlag aus den Boxen kommt */
  takt.auf('schlag', function (n, t) {
    if (klickAn && puf.klick) KW.spiele(puf.klick, { zeit: t, laut: n % 4 === 0 ? 0.42 : 0.2, name: 'schlag' });
    KW.zeichneZu(t, function () { KWP.schlaege++; kern.classList.remove('an'); void kern.offsetWidth; kern.classList.add('an'); kern.classList.toggle('eins', n % 4 === 0);
      zahl.textContent = 'Takt ' + (Math.floor(n / 4) + 1) + ' · Schlag ' + (n % 4 + 1); });
  });
  takt.auf('schritt', function (n, t) { KW.zeichneZu(t, function () { KWP.schritte++; ring.forEach(function (r, i) { r.classList.toggle('an', i === n % 16); r.classList.toggle('war', i < n % 16); }); }); });

  KW.auf('start', function () {
    takt.start();
    KW.ladeAlle({ klick: '/assets/klang/probe/klick', s1: '/assets/klang/probe/spur-1', s2: '/assets/klang/probe/spur-2', s3: '/assets/klang/probe/spur-3' }).then(function (b) {
      puf = b; if (!b.s1) return;
      spuren = KW.spuren({ s1: b.s1, s2: b.s2, s3: b.s3 }, { takt: takt, takte: 2, nachklang: 1, an: ['s1'], laut: { s1: 0.8, s2: 0.7, s3: 0.5 } });
      spuren.start(); KWP.spuren = spuren; zeigeSpuren();
    }).catch(function (e) { zahl.textContent = 'Laden fehlgeschlagen: ' + e.message; });
    inst = KWP.inst = KW.instrument({ name: 'probe', proben: { 57: '/assets/klang/probe/ton-57', 64: '/assets/klang/probe/ton-64', 69: '/assets/klang/probe/ton-69', 76: '/assets/klang/probe/ton-76' }, stimmen: 10, hall: 0.22, laut: 0.7 });
    inst.lade();
  });

  /* Bedienung */
  $('[data-kwp-takt]').addEventListener('click', function () { klickAn = !klickAn; this.setAttribute('aria-pressed', klickAn); });
  $$('[data-kwp-spur]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!spuren) return; var n = b.getAttribute('data-kwp-spur'), an = spuren.stand().spuren[n].an;
      if (an) spuren.aus(n, 'schlag', 0.8); else spuren.ein(n, 'takt', 0.05); zeigeSpuren(n, !an);
    });
  });
  function zeigeSpuren(n, an) { if (!spuren) return; var s = spuren.stand().spuren; $$('[data-kwp-spur]').forEach(function (b) { var k = b.getAttribute('data-kwp-spur'); b.setAttribute('aria-pressed', k === n ? !!an : s[k].an); }); }
  $$('[data-kwp-taste]').forEach(function (b, i) {
    b.addEventListener('pointerdown', function (e) {
      e.preventDefault(); if (!inst || !inst.geladen) return;
      var m = LEITER[i % LEITER.length], t = takt.naechste('sechzehntel', 0.03);   /* auf das nächste Sechzehntel: immer im Takt */
      inst.spiele(m, t, { staerke: 0.55 + 0.4 * (1 - e.offsetY / Math.max(1, b.offsetHeight)), pan: (i / 7 - 0.5) * 0.6 });
      KW.zeichneZu(t, function () { b.classList.remove('an'); void b.offsetWidth; b.classList.add('an'); });
    });
  });

  /* Pegelanzeige */
  var balken = $('[data-kwp-balken]'), db = $('[data-kwp-db]'), sp = $('[data-kwp-sp]'), standEl = $('[data-kwp-stand]');
  (function anzeige() {
    var p = KW.pegel(0.3), d = KW.db(p.rms), s = KW.db(p.spitze);
    balken.style.transform = 'scaleX(' + Math.max(0, Math.min(1, (d + 60) / 60)).toFixed(3) + ')';
    db.textContent = isFinite(d) ? d.toFixed(1) + ' dB' : '–'; sp.textContent = 'Spitze ' + (isFinite(s) ? s.toFixed(1) + ' dB' : '–');
    var st = KW.stand(); standEl.textContent = (st.ohneTon ? 'ohne Ton' : st.zustand) + ' · ' + (st.format || '…') + ' · Begrenzer ' + st.begrenzer + ' · Stimmen ' + st.stimmen + (st.latenz ? ' · Ausgabe ' + Math.round((st.latenz.ausgabe + st.latenz.basis) * 1000) + ' ms' : '');
    requestAnimationFrame(anzeige);
  })();

  /* ---------- Messläufe der Selbstprüfung ---------- */
  function warte(s) { return new Promise(function (r) { setTimeout(r, s * 1000); }); }
  function stille() { klickAn = false; if (spuren) spuren.stopp('sofort', 0.05); if (inst) inst.stopp(null, 0.05); return warte(0.4); }
  KWP.stille = stille;
  /* 64 Klicks über takt.auf('schritt'), dazu Mitschnitt. Ergebnis: geplante Zeiten und Aufnahme (in window.__kwRec) */
  KWP.rastertest = function (n, bpm) {
    n = n || 64; return stille().then(function () {
      var T = KW.takt({ bpm: bpm || 120 }), plan = [];
      var weg = T.auf('schritt', function (i, t) { if (i < n) { KW.spiele(puf.klick, { zeit: t, laut: 0.5, name: 'raster' }); plan.push(t); } });
      var rec = KW.mitschnitt(n * 60 / (bpm || 120) / 4 + KW.VORLAUF + 0.8); T.start();
      return rec.then(function (m) { T.stopp(); weg(); window.__kwRec = m; return { plan: plan, start: m.start, rate: m.rate, kette: m.kette, format: KW.stand().format, versatz: KW.stand().formatVersatz }; });
    });
  };
  /* drei Spuren mit Hauch auf jeder Eins, alle an, über `schleifen` Schleifen */
  KWP.spurentest = function (schleifen) {
    schleifen = schleifen || 6; return stille().then(function () {
      var T = KW.takt({ bpm: 120 }), S = KW.spuren({ s1: puf.s1, s2: puf.s2, s3: puf.s3 }, { takt: T, takte: 2, nachklang: 1, laut: { s1: 0.4, s2: 0.4, s3: 0.4 } });   /* zusammen unter -1 dBFS: der Begrenzer bleibt aus der Messung */
      var rec = KW.mitschnitt(schleifen * 4 + KW.VORLAUF + 1.2); var t0 = T.start(); S.start(t0);
      return warte(schleifen * 4 + KW.VORLAUF - 0.3).then(function () { S.stopp(t0 + schleifen * 4, 0.02); T.stopp(); return rec; }).then(function (m) {
        window.__kwRec = m; return { start: t0, dauer: S.dauer, aufnahme: m.start, rate: m.rate, format: KW.stand().format, versatz: KW.stand().formatVersatz };
      });
    });
  };
  function sinus(f, dauer, amp) { var c = KW.ctx, n = Math.round(c.sampleRate * dauer), b = c.createBuffer(2, n, c.sampleRate); for (var k = 0; k < 2; k++) { var d = b.getChannelData(k); for (var i = 0; i < n; i++) d[i] = amp * Math.sin(2 * Math.PI * f * i / c.sampleRate); } return b; }
  /* Begrenzer: erst normaler Pegel (Spitze 0,5), dann 20 laute Stimmen zugleich (je Spitze 0,9) */
  KWP.begrenzertest = function () {
    return stille().then(function () {
      var c = KW.ctx, erg = {}, rec = KW.mitschnitt(3.4), t = c.currentTime + 0.25;
      KW.spiele(sinus(997, 1.0, 0.5), { zeit: t, ein: 0.005, aus: 0.005, name: 'normal' });
      return warte(1.05).then(function () { erg.normal = KW.pegel(0.6);
        var t2 = c.currentTime + 0.2; for (var i = 0; i < 20; i++) KW.spiele(sinus(220, 1.2, 0.9), { zeit: t2, ein: 0.003, aus: 0.01, name: 'laut' + i });
        erg.lautStart = t2; return warte(1.1); }).then(function () { erg.laut = KW.pegel(0.9); return rec; }).then(function (m) { window.__kwRec = m; erg.start = m.start; erg.rate = m.rate; erg.normalStart = t; return erg; });
    });
  };
  /* 200 Instrument-Töne in einer Sekunde (alle 5 ms ein Ton, zufällige Höhe und Stärke) */
  KWP.instrumenttest = function () {
    return stille().then(function () {
      var c = KW.ctx, ja = 0, nein = 0, maxI = 0, maxK = 0, ms = 0, n = 0, rec = KW.mitschnitt(4.0);
      return new Promise(function (fertig) {
        var iv = setInterval(function () {
          var a = performance.now(), g = inst.spiele(LEITER[(Math.random() * LEITER.length) | 0], null, { staerke: Math.random() }); ms += performance.now() - a;
          if (g) ja++; else nein++; maxI = Math.max(maxI, inst.aktiv()); maxK = Math.max(maxK, KW.stimmen());
          if (++n >= 200) { clearInterval(iv); fertig(); }
        }, 5);
      }).then(function () { var t1 = performance.now(); return warte(2.8).then(function () { return { dauerMs: performance.now() - t1 }; }); }).then(function (x) {
        var nach = { instrument: inst.aktiv(), kern: KW.stimmen() };
        return rec.then(function (m) { window.__kwRec = m; return { aufrufe: n, gespielt: ja, abgelehnt: nein, maxInstrument: maxI, maxKern: maxK, msJeAufruf: ms / n, danachAktiv: nach, pegel: KW.pegel(3), reduktionDb: KW.pegel(3).reduktion }; });
      });
    });
  };
  /* Bild zum Ton: für n Schläge, wie weit liegt der Aufruf von KW.zeichneZu neben dem Moment, in dem der Ton hörbar wird? */
  KWP.bildtest = function (n) {
    n = n || 24; return stille().then(function () {
      var T = KW.takt({ bpm: 120 }), l = [];
      T.auf('schlag', function (i, t) { if (i < n) { KW.spiele(puf.klick, { zeit: t, laut: 0.2 }); KW.zeichneZu(t, function (zt, spaet) { l.push({ t: zt, spaet: spaet, hoer: KW.hoerZeit(), ctx: KW.ctx ? KW.ctx.currentTime : null, art: KW._hoerArt, perf: performance.now() }); }); } });
      T.start(); return warte(n * 0.5 + KW.VORLAUF + 0.4).then(function () { T.stopp(); var c = KW.ctx; return { liste: l, ausgabe: c ? c.outputLatency : null, basis: c ? c.baseLatency : null, bild: KW.stand().bild }; });
    });
  };
})();
