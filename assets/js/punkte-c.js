/* Konzept C „Bühne“ (Pünktchen-Konzepte, Runde 3, Lumen 29.11.2026, geprüft und überarbeitet). Läuft nach punkte-kern.js (window.PK).
   Fassung „Bühne“ (Bewegung erlaubt):
     1 Sprung: Computer ab scrollY > 100, Handy erst, wenn das Foto fast hinausgescrollt ist (sonst bliebe oben ein Loch). Ein fester Klon
       des sichtbaren Teils der Foto-Karte fliegt in 850 ms (Handy 700 ms) neben das lo und bleibt dort als rundes Gesicht; der Name ruht
       währenddessen kurz. Zurück (Computer unter 24 px): erst spult sich das Band ins lo zurück, ab 300 ms fliegt das Foto (750 ms).
       Sehr schnelles Scrollen (Pos1/Ende) oder kaum sichtbare Karte: kein Flug, gleich der Endzustand.
     2 Strömen: 150 ms nach der Landung (am Handy, sobald das Band oben steht) verlassen die Punkte das lo in Schreibrichtung (600 ms) und
       fließen als schmales, gedrehtes Band oben entlang und über der Bühne hinunter; die Spitze zeichnet die Form im Uhrzeigersinn.
       Am Computer steht die Bühne dabei schon dort, wo vorher das Foto war (keine leere Hälfte).
     3 Bühne: 01 Zeichen des Betriebs (Zeigen/Fokus, Handy: Zeile in der Bildschirmmitte), 02 Erstentwurf in sechs stabilen Stufen (nur die
       Punkte des neuen Teils lösen sich vom Rahmen), 03 fertiger Entwurf. Wechsel zwischen den Schritten hängen am Scrollen (Wirbel 4t(1−t)
       als gemeinsames Strömungsfeld); steht das Scrollen 150 ms, gleitet der Wechsel in 450 ms zur näheren fertigen Form. Jede Form nutzt
       alle Punkte; scrollt eine Form mit dem Inhalt, wandern ihre Punkte starr mit.
     4 Schluss (Computer, erster Besuch): Schreibflug. Die Wolke fließt als Band vom oberen Rand durch den freien Spalt zwischen Text und
       Foto herab und schreibt das lo; jeder Punkt blendet dort aus, wo die Unterschrift (PK.schreiber) erscheint. Am Handy schreibt sich
       die Unterschrift selbst (ein Flug ginge dort über das Foto). Danach der Pfeil; beides bleibt.
   Fassung „still“ (?leise, Besuch begann auf einer Praxis- oder Kanzleiseite, „Bewegung aus“, „Große Schrift“): kein Sprung, keine
   Wolke; die Formen stehen fertig auf der Bühne und wechseln weich überblendet; Unterschrift und Pfeil stehen fertig da.
   Physik mit festem Zeitschritt (1/60 s, höchstens 3 Schritte je Bild); die Schleife schläft, wenn sich nichts bewegt. */
(function () {
  'use strict';
  if (!window.PK) return;
  var html = document.documentElement, main = document.querySelector('main.pk-c');
  if (!main) return;
  var klemme = PK.klemme, weich = PK.weich;
  function $(s) { return main.querySelector(s); }
  function $$(s) { return [].slice.call(main.querySelectorAll(s)); }
  function schmal() { return window.innerWidth <= 860 || html.classList.contains('gross-schrift'); }
  /* cubic-bezier wie in CSS (Halbierungsverfahren, robust auch für steile Kurven) */
  function kurve(x1, y1, x2, y2) {
    return function (x) {
      if (x <= 0) return 0; if (x >= 1) return 1;
      var a = 0, b = 1, t = x, e;
      for (var n = 0; n < 16; n++) { t = (a + b) / 2; e = 1 - t; if (3 * e * e * t * x1 + 3 * e * t * t * x2 + t * t * t < x) a = t; else b = t; }
      e = 1 - t; return 3 * e * e * t * y1 + 3 * e * t * t * y2 + t * t * t;
    };
  }
  var ORT = kurve(.76, 0, .24, 1), GROESSE = kurve(.25, 1, .5, 1);
  function inOut(x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function aus(x) { return 1 - Math.pow(1 - x, 3); }

  /* ---------------------------------------------------------------- leise Fassung */
  var leise = /[?&]leise(=|&|$)/.test(location.search);
  try { var spur = JSON.parse(sessionStorage.getItem('spur') || 'null'); if (spur && /^\/(praxis|zahnarzt|psychotherapie|physiotherapie|kanzlei)(\/|$)/.test(spur.lande || '')) leise = true; } catch (e) {}
  if (leise) { html.classList.add('leise'); PK.einmal('unterschrift'); PK.einmal('pfeil'); }

  /* ---------------------------------------------------------------- Elemente */
  var karte = $('.pk-c-karte-held'), heldText = $('.pk-c-held-text'), wolke = $('.pk-c-wolke'), platz = $('.pk-c-platz'), flaeche = $('.pk-c-flaeche');
  var bloecke = $$('.pk-c-schritt-block'), bauBlock = $('.pk-c-bau'), signFeld = $('.pk-c-sign-flaeche'), zielKnopf = $('.pk-c-ziel'), schnell = $('.pk-c-schnell');
  var artLinks = $$('.pk-c-arten a[data-form]'), marke = document.querySelector('.kopf .marke');
  if (!karte || !wolke || !platz || !flaeche || bloecke.length < 3 || !bauBlock || !signFeld || !zielKnopf || !schnell || !marke) { PK.kopfLogo(); return; }
  var FOTO = karte.querySelector('img').getAttribute('src');
  var avatar = document.createElement('span');
  avatar.className = 'pk-c-avatar'; avatar.setAttribute('aria-hidden', 'true');
  avatar.innerHTML = '<img src="' + FOTO + '" alt="" width="1080" height="1350">';
  marke.insertBefore(avatar, marke.querySelector('span'));
  avatar.addEventListener('animationend', function () { avatar.classList.remove('feder'); });

  /* ---------------------------------------------------------------- Formen (300 × 300), Symbole als Linienzeichnung */
  var ZEICHEN = {
    praxis: function (k) {
      k.lineWidth = 17; k.beginPath();
      [[118, 46], [182, 46], [182, 118], [254, 118], [254, 182], [182, 182], [182, 254], [118, 254], [118, 182], [46, 182], [46, 118], [118, 118]].forEach(function (p, n) { if (n) k.lineTo(p[0], p[1]); else k.moveTo(p[0], p[1]); });
      k.closePath(); k.stroke();
    },
    psychotherapie: function (k) {
      k.lineWidth = 16; PK.rund(k, 36, 56, 228, 138, 34); k.stroke(); k.clearRect(89, 180, 42, 28);
      k.beginPath(); k.moveTo(90, 194); k.lineTo(76, 250); k.lineTo(131, 194); k.stroke();
      [106, 150, 194].forEach(function (x) { k.beginPath(); k.arc(x, 125, 12, 0, 7); k.fill(); });
    },
    physio: function (k) {
      k.lineWidth = 17; k.beginPath(); k.arc(150, 52, 24, 0, 7); k.stroke();
      k.beginPath(); k.moveTo(150, 96); k.quadraticCurveTo(156, 140, 150, 176); k.stroke();
      k.beginPath(); k.moveTo(96, 46); k.quadraticCurveTo(118, 96, 150, 104); k.quadraticCurveTo(182, 96, 204, 46); k.stroke();
      k.beginPath(); k.moveTo(150, 176); k.lineTo(112, 214); k.lineTo(124, 262); k.stroke();
      k.beginPath(); k.moveTo(150, 176); k.lineTo(190, 260); k.stroke();
    },
    kanzlei: PK.Z.kanzlei,
    handwerk: function (k) {
      k.save(); k.translate(150, 158); k.rotate(.72); k.scale(.84, .84); k.lineWidth = 20;
      PK.rund(k, -17, -62, 34, 197, 12); k.stroke();
      [[-88, -128, 176, 66, 14], [-118, -112, 30, 34, 7]].forEach(function (r) {
        PK.rund(k, r[0], r[1], r[2], r[3], r[4]); k.globalCompositeOperation = 'destination-out'; k.fill(); k.globalCompositeOperation = 'source-over'; k.stroke();
      });
      k.restore();
    },
    restaurant: function (k) {
      k.lineWidth = 15; k.beginPath(); k.moveTo(72, 34); k.lineTo(72, 100); k.quadraticCurveTo(72, 140, 100, 142); k.quadraticCurveTo(128, 140, 128, 100); k.lineTo(128, 34); k.stroke();
      k.beginPath(); k.moveTo(100, 34); k.lineTo(100, 112); k.stroke();
      k.beginPath(); k.moveTo(202, 32); k.quadraticCurveTo(250, 84, 236, 166); k.lineTo(202, 166); k.closePath(); k.stroke();
      k.lineWidth = 18; k.beginPath(); k.moveTo(100, 142); k.lineTo(100, 266); k.moveTo(211, 166); k.lineTo(211, 266); k.stroke();
    },
    sonstiges: PK.Z.handschlag
  };
  /* 03: der fertige Entwurf, Teil für Teil wie die Skizze aus 02, nur mit mehr Einzelheiten (Menü, dritte Zeile, Fußlinie) */
  var VOLL_TEILE = [
    function (k) { PK.Z.rahmen(k); k.fillRect(45, 236, 212, 4); },
    function (k) { PK.Z.leiste(k); [[196, 18], [222, 18], [248, 14]].forEach(function (r) { k.fillRect(r[0], 63, r[1], 6); }); },
    function (k) { k.fillRect(45, 110, 130, 18); },
    function (k) { [[142, 116], [157, 100], [172, 108]].forEach(function (r) { k.fillRect(45, r[0], r[1], 7); }); },
    function (k) { PK.rund(k, 45, 194, 76, 28, 14); k.fill(); },
    function (k) { PK.rund(k, 195, 110, 62, 112, 10); k.fill(); }
  ];
  var N = window.innerWidth <= 860 ? 2000 : 4200, FORM = {}, BAU = [], VOLL = null;
  /* genau N Ziele je Form, gemischt gezogen; fehlen Bildpunkte, kommen Wiederholungen dazu */
  function aufN(l) {
    var o = new Float32Array(N * 2), m = l.length, idx = new Array(m), n;
    for (n = 0; n < m; n++) idx[n] = n;
    PK.misch(idx);
    for (n = 0; n < N; n++) { var q = l[idx[n % m]]; o[2 * n] = q[0] + (Math.random() - .5) / 150; o[2 * n + 1] = q[1] + (Math.random() - .5) / 150; }   /* Zittern innerhalb der Abtastzelle: kein sichtbares Raster */
    return o;
  }
  Object.keys(ZEICHEN).forEach(function (a) { FORM[a] = aufN(PK.punkte(ZEICHEN[a])); });
  /* Die Skizze in sechs Stufen, stabil: Jeder Punkt hat seinen festen Teil (Anteil nach Fläche). Punkte, deren Teil noch nicht dran ist,
     warten auf der nächstgelegenen Stelle des Rahmens. Kommt ein Teil dazu, lösen sich nur seine Punkte vom Rahmen und wandern
     den kurzen Weg hinein; alles andere bleibt stehen.
     Der fertige Entwurf (03) nimmt dieselbe Aufteilung, so wird aus der Skizze ruhig der Entwurf. */
  (function () {
    function zieher(l) { var idx = [], k = 0, n; for (n = 0; n < l.length; n++) idx.push(n); PK.misch(idx); return function (o, i) { var q = l[idx[k++ % l.length]]; o[2 * i] = q[0] + (Math.random() - .5) / 150; o[2 * i + 1] = q[1] + (Math.random() - .5) / 150; }; }
    var teile = ['rahmen', 'leiste', 'ueberschrift', 'text', 'knopf', 'bild'].map(function (t) { return PK.punkte(PK.Z[t]); });
    var summe = 0, quote, k = 0, n, j, perm = [], teil = new Uint8Array(N), ende = new Float32Array(2 * N), warte = new Float32Array(2 * N), vo = new Float32Array(2 * N);
    teile.forEach(function (l) { summe += l.length; });
    quote = teile.map(function (l) { return Math.round(N * l.length / summe); });
    quote[0] += N - quote.reduce(function (a, b) { return a + b; }, 0);
    for (n = 0; n < N; n++) perm.push(n); PK.misch(perm);
    var zieh = teile.map(zieher), rahmenZieh = zieher(teile[0]), vollZieh = VOLL_TEILE.map(function (f) { return zieher(PK.punkte(f)); });
    function amRahmen(i) {   /* nächste Stelle auf dem Rahmen (Rechteck 20…280 × 45…255 in der 300er-Fläche), leicht gestreut */
      var x = (ende[2 * i] + .5) * 300, y = (ende[2 * i + 1] + .5) * 300, d = [x - 20, 280 - x, y - 45, 255 - y], m = Math.min.apply(null, d), q = (Math.random() - .5) * 6, l = (Math.random() - .5) * 16;
      if (m === d[0]) { x = 20 + q; y += l; } else if (m === d[1]) { x = 280 + q; y += l; } else if (m === d[2]) { y = 45 + q; x += l; } else { y = 255 + q; x += l; }
      warte[2 * i] = Math.min(283, Math.max(17, x)) / 300 - .5; warte[2 * i + 1] = Math.min(258, Math.max(42, y)) / 300 - .5;
    }
    for (j = 0; j < 6; j++) for (var c = 0; c < quote[j]; c++, k++) { var i = perm[k]; teil[i] = j; zieh[j](ende, i); if (j) amRahmen(i); else rahmenZieh(warte, i); vollZieh[j](vo, i); }
    for (j = 0; j < 6; j++) {
      var f = new Float32Array(2 * N);
      for (n = 0; n < N; n++) { var q = teil[n] <= j ? ende : warte; f[2 * n] = q[2 * n]; f[2 * n + 1] = q[2 * n + 1]; }
      BAU.push(f);
    }
    VOLL = vo;
  })();

  /* Weicher, zeitbasierter Formwechsel; ein Wechsel mitten im Wechsel startet vom aktuellen Stand (nie von vorn) */
  function Morph(form, wirbel) { this.von = this.nach = this.akt = form; this.t0 = -1e9; this.dauer = 1; this.puffer = new Float32Array(N * 2); this.w = 0; this.stark = wirbel || 1; }
  Morph.prototype.stand = function (jetzt) {
    var r = klemme((jetzt - this.t0) / this.dauer);
    if (r >= 1) { this.akt = this.nach; this.w = 0; return false; }
    var u = inOut(r), a = this.von, b = this.nach, p = this.puffer;
    for (var k = 0; k < p.length; k++) p[k] = a[k] + (b[k] - a[k]) * u;
    this.akt = p; this.w = 4 * r * (1 - r); return true;
  };
  Morph.prototype.zu = function (form, jetzt, dauer) {
    if (!form || form === this.nach) return;
    this.stand(jetzt);
    this.von = this.akt === this.puffer ? new Float32Array(this.puffer) : this.akt;
    this.nach = form; this.t0 = jetzt; this.dauer = dauer;
  };
  var art = 'praxis', artMorph = new Morph(FORM.praxis, 1), bauMorph = new Morph(BAU[0], .25), stufe = 1;
  PK.schriftBereit(function () {
    var alt = FORM.kanzlei; FORM.kanzlei = aufN(PK.punkte(PK.Z.kanzlei));
    if (art === 'kanzlei') { if (artMorph.nach === alt) artMorph.zu(FORM.kanzlei, performance.now(), 500); still.schluessel = ''; stillZeigen(); }
  });

  /* ---------------------------------------------------------------- Unterschrift und Pfeil (einmal je Besuch, bleiben stehen) */
  var SIGN_DAUER = 2400, signStart = 0, signLos = false, signSicht = false, pfeil = null;
  var sign = PK.schreiber(signFeld, { rand: 8, dauer: SIGN_DAUER, punkt: window.innerWidth <= 860 ? 1.6 : 2, streu: 22, atem: .45, radius: 2400, kraft: 6, alpha: .9, einmal: 'unterschrift',
    danach: function () { setTimeout(function () { if (!pfeil) pfeil = PK.pfeil(zielKnopf, { einmal: 'pfeil', farbeVon: signFeld }); pfeil.los(); }, 200); } });
  function signStarten() {
    if (signLos) return;
    signLos = true; signStart = (PK.einmal('unterschrift', true) && !PK.still()) ? performance.now() : -1e7;
    sign.sichtbar(true);
  }
  function signK(u, jetzt) { if (!signLos) return 0; return klemme(((jetzt - signStart) / SIGN_DAUER - u) * SIGN_DAUER / 260); }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
    signSicht = es[0].isIntersecting;
    if (signLos) sign.sichtbar(signSicht); else if (signSicht && (modus === 'still' || schmal() || !PK.einmal('unterschrift', true))) signStarten();
  }, { threshold: .3 }).observe(signFeld);
  else signSicht = true;

  /* ---------------------------------------------------------------- Wo stehen wir? Abschnitte und Mischwert aus dem Scrollen */
  /* Ergebnis [a, b, t]: Szenen 0 Betriebsart, 1 Entwurf, 2 fertiger Entwurf. Ein Wechsel läuft, während die Zeile „02 …“ bzw. „03 …“
     des nächsten Schritts von 85 % auf 35 % der Fensterhöhe steigt. Die Unterschrift ist keine Scroll-Szene: Am Computer schreibt sie
     beim ersten Besuch ein Band aus der Wolke (Schreibflug, zeitgesteuert), sonst schreibt sie sich selbst. */
  var schrittZeilen = bloecke.map(function (b) { return b.querySelector('.pk-c-schritt') || b; });
  function paar(vh) {
    var tops = [schrittZeilen[1].getBoundingClientRect().top, schrittZeilen[2].getBoundingClientRect().top];
    for (var k = 2; k >= 1; k--) {
      var T = weich(klemme((vh * .85 - tops[k - 1]) / (vh * .5)));
      if (T > 0) return T >= 1 ? [k, k, 0] : [k - 1, k, T];
    }
    return [0, 0, 0];
  }
  function stufenPruefen(vh, jetzt, sofort) {
    var r = bauBlock.getBoundingClientRect(), mitte = schmal() ? vh * .62 : vh * .5, hoch = 0, runter = 0;
    for (var k = 0; k < 6; k++) { var y = r.top + r.height * (.14 + .12 * k); if (y < mitte - 20) hoch++; if (y < mitte + 20) runter++; }
    var s = stufe; if (s < hoch) s = hoch; if (s > runter) s = runter; s = Math.max(1, s);
    if (s !== stufe) {
      stufe = s;
      if (sofort) { bauMorph.von = bauMorph.nach = bauMorph.akt = BAU[s - 1]; bauMorph.t0 = -1e9; bauMorph.w = 0; } else bauMorph.zu(BAU[s - 1], jetzt, 700);
      return true;
    }
    return false;
  }

  /* ---------------------------------------------------------------- Betriebsarten: Zeigen, Fokus, am Handy die Zeile in der Mitte */
  function waehle(a) {
    var f = a.getAttribute('data-form'); if (f === art || !FORM[f]) return;
    art = f;
    artLinks.forEach(function (x) { if (x === a) x.setAttribute('data-an', ''); else x.removeAttribute('data-an'); });
    if (modus === 'buehne') { artMorph.zu(FORM[f], performance.now(), 850); reiz(); } else stillZeigen();
  }
  artLinks.forEach(function (a) {
    if (a.getAttribute('data-form') === art) a.setAttribute('data-an', '');
    a.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') waehle(a); });
    a.addEventListener('focus', function () { waehle(a); });
  });
  function artMitte() {
    var vh = window.innerHeight, r0 = bloecke[0].getBoundingClientRect();
    if (r0.bottom < vh * .45 || r0.top > vh * .8) return;
    var y = vh * .62, best = null, bd = 1e9;
    artLinks.forEach(function (a) { var r = a.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - y); if (d < bd) { bd = d; best = a; } });
    if (best && bd < vh * .25) waehle(best);
  }

  /* ---------------------------------------------------------------- stille Fassung: fertige Formen, weich überblendet */
  var still = { c: [], an: 0, schluessel: '' };
  function stillZeigen() {
    if (modus !== 'still') return;
    var p = paar(window.innerHeight), i = p[2] >= .5 ? p[1] : p[0];
    var key = i === 0 ? 'a:' + art : i === 1 ? 'bau' : 'voll';
    if (key === still.schluessel) return;
    if (!still.c.length) for (var n = 0; n < 2; n++) { var c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); flaeche.appendChild(c); still.c.push(c); }
    var neu = still.c[still.an ^ 1], alt = still.c[still.an], w = flaeche.clientWidth, h = flaeche.clientHeight;
    if (!w || !h) return;
    still.schluessel = key;
    var gs = leinwand(neu, w, h), form = i === 0 ? FORM[art] : i === 1 ? BAU[5] : VOLL, s = Math.min(w, h) * .9;
    gs.clearRect(0, 0, w, h); gs.fillStyle = getComputedStyle(neu).color;
    for (n = 0; n < N; n++) { gs.globalAlpha = AL[n]; gs.fillRect(w / 2 + form[2 * n] * s - GR[n] / 2, h / 2 + form[2 * n + 1] * s - GR[n] / 2, GR[n], GR[n]); }
    gs.globalAlpha = 1;
    neu.classList.add('an'); alt.classList.remove('an'); still.an ^= 1;
  }

  /* ---------------------------------------------------------------- Die Wolke: Daten als Float32Arrays */
  var X = new Float32Array(N), Y = new Float32Array(N), VX = new Float32Array(N), VY = new Float32Array(N), ZX = new Float32Array(N), ZY = new Float32Array(N);
  var GR = new Float32Array(N), AL = new Float32Array(N), SZF = new Float32Array(N), VIS = new Float32Array(N), BF = new Float32Array(N), PH = new Float32Array(N), R1 = new Float32Array(N);
  var LQX = new Float32Array(N), LQY = new Float32Array(N), LT = new Float32Array(N), S0 = new Float64Array(N), DUR = new Float32Array(N), BX = new Float32Array(N), BY = new Float32Array(N);
  var MODE = new Uint8Array(N), LV = new Uint8Array(N), ORD = new Int32Array(N), CNT = new Int32Array(11);   /* MODE: 0 im lo geparkt, 1 strömt aus, 2 frei (Feder), 3 fliegt heim */
  for (var i = 0; i < N; i++) { var glanz = Math.random() < .04; GR[i] = glanz ? 2.4 : 1.1 + Math.pow(Math.random(), 2.2) * .9; AL[i] = glanz ? 1 : .88; PH[i] = Math.random() * 6.2832; R1[i] = Math.random(); SZF[i] = 1; }
  var bereit = false, LO = null;
  function heimSetzen(n, anteil) { var q = LO[Math.min(LO.length - 1, (anteil * LO.length) | 0)]; LQX[n] = q[0] + (Math.random() - .5) / 199; LQY[n] = q[1] + (Math.random() - .5) / 199; LT[n] = q[2]; }
  PK.ladeLo(function (lo) {
    LO = lo;
    for (var n = 0; n < N; n++) heimSetzen(n, (n + Math.random()) / N);
    bereit = true;
    if (zst === 'gelandet') allesAufsZiel();
    reiz();
  });
  function allesAufsZiel() { for (var n = 0; n < N; n++) { MODE[n] = 2; VIS[n] = 1; VX[n] = VY[n] = 0; } freigegeben = true; aufsZiel = true; }

  var g = null, W = 0, H = 0, dpr = 1, farbe = '#eeeae2';
  function leinwand(c, w, h) {
    var d = Math.min(window.devicePixelRatio || 1, w > 1920 ? 1.5 : 2);
    c.width = Math.round(w * d); c.height = Math.round(h * d);
    var k = c.getContext('2d'); k.setTransform(d, 0, 0, d, 0, 0); return k;
  }
  function wolkeAnlegen() {
    W = wolke.clientWidth || window.innerWidth; H = wolke.clientHeight || window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, W > 1920 ? 1.5 : 2);
    g = leinwand(wolke, W, H); farbe = getComputedStyle(wolke).color || farbe;
  }
  /* Glattes Strömungsfeld (Maßstab ca. 250 px), allen Punkten gemeinsam */
  function feld(x, y, z) { return Math.sin(x * .0052 + z * .37) * 1.6 + Math.cos(y * .0047 - z * .29) * 1.8 + Math.sin((x - y) * .0031 + z * .21) * 1.2; }

  /* ---------------------------------------------------------------- Kopf: Marke fest, Gesicht daneben, der Flug */
  var modus = '', zst = 'oben', flug = null, landZeit = 0, rueckZeit = 0, freigegeben = false, aufsZiel = false;
  function markeMessen() {
    html.classList.remove('pk-c-fest');
    var r = marke.getBoundingClientRect();
    mtBasis = r.top + window.scrollY;
    html.style.setProperty('--pk-ml', r.left + 'px'); html.style.setProperty('--pk-mt', mtBasis + 'px');
    festSetzen();
    klebMessen();
  }
  /* Computer: Die Marke bleibt von Anfang an oben fest. Handy: Dort liegt das Foto direkt unter dem Kopf; die Marke scrollt erst normal
     mit weg und kommt mit dem Sprung oben links wieder (eingeblendet), bis das Foto zurückgeflogen ist. */
  function festSetzen() {
    var an = modus === 'buehne' && (!schmal() || zst !== 'oben');
    if (an && schmal() && !html.classList.contains('pk-c-fest')) html.classList.add('pk-c-kommt');
    html.classList.toggle('pk-c-fest', an);
    if (!an) {
      html.classList.remove('pk-c-kommt', 'pk-c-geht'); html.style.setProperty('--pk-mt', mtBasis + 'px');
    }
  }
  function logoRahmen() { var b = PK.logoBild(); return b ? b.getBoundingClientRect() : marke.getBoundingClientRect(); }
  /* Die Bühne am Computer: Solange ihr Platz noch unterhalb seiner festen Stelle liegt (Hero), stehen die Punkte schon dort,
     wo er gleich festklebt, also genau da, wo vorher das Foto war. So bleibt nach dem Sprung keine leere Hälfte. */
  var klebTop = 0, mtBasis = 0;
  function klebMessen() { klebTop = parseFloat(getComputedStyle(platz).top) || 0; }
  function buehneRahmen() {
    var r = flaeche.getBoundingClientRect();
    if (!schmal() && r.top > klebTop) return { left: r.left, top: klebTop, width: r.width, height: r.height, bottom: klebTop + r.height };
    return r;
  }
  /* Handy: Das Band ist das Fenster der Punkte. Sie strömen, sobald es gut zu sehen ist, und sind nur innerhalb des Bandes sichtbar
     (oben weich eingeblendet, solange es noch nicht oben klebt); so laufen sie nie über den Hero-Text und das Band kommt nie leer herein. */
  function bandOben() { return platz.getBoundingClientRect().top < window.innerHeight * .85; }
  function gesichtGroesse() { return schmal() ? 30 : 36; }
  function zielRahmen() {
    var l = logoRahmen(), m = marke.getBoundingClientRect(), d = gesichtGroesse(), lueck = parseFloat(getComputedStyle(marke).columnGap) || 11;
    return { x: l.right + lueck + d / 2, y: m.top + m.height / 2, w: d, h: d };
  }
  function klassen(liste, an) { liste.forEach(function (k) { html.classList.toggle(k, an); }); }
  function flugWeg() { if (flug) { flug.el.remove(); flug = null; } }
  function neuerFlug(hin, jetzt) {
    flugWeg();
    var el = document.createElement('div'); el.className = 'pk-c-flug'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<img src="' + FOTO + '" alt="">'; document.body.appendChild(el);
    flug = { hin: hin, t0: jetzt, dauer: hin ? (schmal() ? 700 : 850) : (schmal() ? 600 : 750), el: el, bild: el.firstChild, k: hin ? kartenTeil() : null };
    fliege(jetzt);
  }
  /* Karte und ihr sichtbarer Teil im Fenster (für den Hinflug einmal beim Auslösen gemessen, für den Rückflug laufend) */
  function kartenTeil() {
    var k = karte.getBoundingClientRect(), vt = Math.max(k.top, 0);
    return { left: k.left, top: k.top, width: k.width, height: k.height, vt: vt, vh: Math.min(k.bottom, window.innerHeight) - vt };
  }
  /* Zwischen Karte (z = 0) und Gesicht (z = 1): Größe, Ecken, Ausschnitt; die Lage folgt einer quadratischen Kurve (erst steigen, dann waagerecht) */
  function fliege(jetzt) {
    var t = klemme((jetzt - flug.t0) / flug.dauer), e, z;
    if (flug.hin) { e = ORT(t); z = GROESSE(Math.min(1, t / .65)); } else { e = 1 - ORT(t); z = GROESSE(Math.min(1, (1 - t) / .65)); }
    /* Start ist der sichtbare Teil der Karte (am Handy ist sie oben schon halb hinausgescrollt), mit genau dem Bildausschnitt, den man dort sieht */
    var k = flug.k || kartenTeil(), vt = k.vt, vhoch = Math.max(1, k.vh), a = zielRahmen(), d = a.w;
    var x0 = k.left + k.width / 2, y0 = vt + vhoch / 2, u = 1 - e;
    var x = u * u * x0 + 2 * u * e * x0 + e * e * a.x, y = u * u * y0 + 2 * u * e * a.y + e * e * a.y;
    var w = k.width + (d - k.width) * z, h = vhoch + (d - vhoch) * z, r = 20 + (d / 2 - 20) * z;
    var s0 = Math.max(k.width / 1080, k.height / 1350), kx = (k.width / 2 - (k.width - 1080 * s0) * .5) / s0, ky = (vt - k.top + vhoch / 2 - (k.height - 1350 * s0) * .3) / s0, kb = k.width / s0;
    var cx = kx + (595 - kx) * z, cy = ky + (420 - ky) * z, fb = kb + (640 - kb) * z, s = Math.max(w / fb, w / 1080, h / 1350);
    var ox = Math.min(0, Math.max(w - 1080 * s, w / 2 - cx * s)), oy = Math.min(0, Math.max(h - 1350 * s, h / 2 - cy * s));
    var st = flug.el.style;
    st.width = w + 'px'; st.height = h + 'px'; st.borderRadius = r + 'px';
    st.transform = 'translate3d(' + (x - w / 2) + 'px,' + (y - h / 2) + 'px,0)';
    st.boxShadow = '0 30px 60px rgba(0,0,0,' + (.45 * (1 - z)).toFixed(3) + ')';
    flug.bild.style.transform = 'translate3d(' + ox + 'px,' + oy + 'px,0) scale(' + s + ')';
    if (flug.hin) { if (t >= .35) klassen(['pk-c-auf', 'pk-c-hinter'], true); }
    else { if (t >= .15) html.classList.remove('pk-c-auf'); if (t >= .4) html.classList.remove('pk-c-hinter'); }
    if (!flug.hin && schmal() && t >= .45) {   /* die Marke gleitet an ihren Platz im Kopf zurück (oder mit ihm hinaus) und folgt ihm */
      html.classList.add('pk-c-geht'); html.style.setProperty('--pk-mt', Math.round(mtBasis - window.scrollY) + 'px');
    }
    if (t >= 1) { if (flug.hin) landen(jetzt); else { flugWeg(); html.classList.remove('pk-c-weg'); zst = 'oben'; festSetzen(); } }
  }
  function landen(jetzt) {
    flugWeg(); klassen(['pk-c-auf', 'pk-c-hinter', 'pk-c-gelandet'], true);
    zst = 'gelandet'; landZeit = jetzt; freigegeben = false;
    avatar.classList.remove('feder'); void avatar.offsetWidth; avatar.classList.add('feder');
    var b = PK.logoBild(); if (b) { b.classList.remove('pk-c-faengt'); void b.offsetWidth; b.classList.add('pk-c-faengt'); setTimeout(function () { b.classList.remove('pk-c-faengt'); }, 450); }
  }
  /* strom: die Punkte strömen trotzdem aus, sobald ihre Bühne zu sehen ist (Handy ohne Flug, Band noch unten); sonst stehen sie gleich am Ziel */
  function sofortGelandet(strom) {
    flugWeg(); klassen(['pk-c-weg', 'pk-c-auf', 'pk-c-hinter', 'pk-c-gelandet'], true);
    zst = 'gelandet'; festSetzen(); html.classList.remove('pk-c-kommt');
    if (strom) { landZeit = performance.now(); freigegeben = false; MODE.fill(0); }
    else { landZeit = -1e9; if (bereit) allesAufsZiel(); }
  }
  function sofortOben() {
    flugWeg(); klassen(['pk-c-weg', 'pk-c-auf', 'pk-c-hinter', 'pk-c-gelandet'], false);
    zst = 'oben'; freigegeben = false; MODE.fill(0); festSetzen();
  }
  /* Wann springt das Foto? Computer: ab 100 px Scrollen, zurück unter 24 px. Handy: Das Foto steht dort über dem Text; es springt erst,
     wenn es fast hinausgescrollt ist (sonst bliebe oben ein Loch), und kommt zurück, sobald es wieder ins Bild läuft. */
  function heldStand(vh) {
    if (!schmal()) { var y = window.scrollY; return y > 100 ? 1 : y < 24 ? -1 : 0; }
    var b = karte.getBoundingClientRect().bottom; return b < vh * .18 ? 1 : b > vh * .18 + 60 ? -1 : 0;
  }
  var heimZahl = 0;
  var letzteSzene = null;
  function zurueck(jetzt) {
    zst = 'zurueck'; rueckZeit = jetzt; freigegeben = false; heimZahl = 0;
    if (letzteSzene) zeichenrichtung(letzteSzene);   /* das Band spult sich rückwärts auf: zuletzt gezeichnet, zuerst daheim */
    for (var n = 0; n < N; n++) {
      var drin = X[n] > -40 && X[n] < W + 40 && Y[n] > -40 && Y[n] < H + 40;   /* nur sichtbare Punkte fliegen heim, die übrigen parken gleich */
      if (drin && VIS[n] > .05 && (MODE[n] === 2 || (MODE[n] === 1 && jetzt >= S0[n]))) { MODE[n] = 3; BX[n] = X[n]; BY[n] = Y[n]; BF[n] = VIS[n]; S0[n] = jetzt + (1 - LT[n]) * 220; heimZahl++; }
      else if (MODE[n] !== 3) MODE[n] = 0;
    }
  }

  /* ---------------------------------------------------------------- Die Schleife */
  var wach = false, letzt = 0, akku = 0, letzterY = window.scrollY, letzterScroll = -1e9, letzterReiz = 0, maus = { x: -9999, y: -9999 };
  var zeig = { a: 0, b: 0, t: 0 }, snap = null, heldO = -1, schnellAn = null, vLetzt = 1;
  function reiz() { letzterReiz = performance.now(); wecken(); }
  function wecken() { if (!wach && modus === 'buehne' && !document.hidden) { wach = true; letzt = performance.now(); requestAnimationFrame(bild); } }
  function schnellZeigen(an) {
    if (an === schnellAn) return; schnellAn = an;
    schnell.classList.toggle('da', an); schnell.setAttribute('aria-hidden', an ? 'false' : 'true'); schnell.tabIndex = an ? 0 : -1;
  }
  function zielSichtbar(vh) { var r = zielKnopf.getBoundingClientRect(); return r.top < vh && r.bottom > 0; }
  var heldKnoepfe = heldText && heldText.querySelector('.knopfzeile');
  function heldKnoepfeSichtbar(vh) { if (!heldKnoepfe) return false; var r = heldKnoepfe.getBoundingClientRect(); return r.top < vh && r.bottom > 70; }

  /* ---------------------------------------------------------------- Der Strom: ein gedrehtes Band statt eines Fächers
     Kubische Kurve: Heimat im lo → zwei gemeinsame Stützpunkte (oben an der Kante entlang, dann über der Bühne) → Ziel.
     Weil die beiden mittleren Stützpunkte für alle Punkte gleich sind, bleibt der Strom ein schmales Band und geht erst
     über der Bühne auf. Quer dazu ein flaches Band, das sich 1,25-mal dreht (70 px, Handy 35 px), dazu 10 px Strömungsrauschen.
     Über der Textspalte bleibt das Band flach, damit es nie über Text läuft. */
  var STROM = { p1x: 0, p1y: 0, p2x: 0, p2y: 0, frei: 0, band: 70, dreh: 7.854 }, SCHREIB = { p1x: 0, p1y: 0, p2x: 0, p2y: null, frei: -1e9, band: 24, dreh: 6.283 }, OX = 0, OY = 0;
  function stromSetzen(lx, ly, cx, cy, pr) {
    if (schmal()) { STROM.p1x = lx + (cx - lx) * .55; STROM.p1y = ly + 22; STROM.p2x = cx; STROM.p2y = ly + (cy - ly) * .45; STROM.frei = -1e9; STROM.band = 35; }
    else { STROM.p1x = lx + (cx - lx) * .62; STROM.p1y = ly - 20; STROM.p2x = cx + (cx - lx) * .05; STROM.p2y = ly + (cy - ly) * .12; STROM.frei = pr.left - 30; STROM.band = 70; }
  }
  function stromOrt(K, s, hx, hy, tx, ty, quer, zeit) {
    var p2y = K.p2y === null ? ty : K.p2y, e = 1 - s, a = e * e * e, b = 3 * e * e * s, c = 3 * e * s * s, d = s * s * s;
    var x = a * hx + b * K.p1x + c * K.p2x + d * tx, y = a * hy + b * K.p1y + c * p2y + d * ty;
    var gx = 3 * e * e * (K.p1x - hx) + 6 * e * s * (K.p2x - K.p1x) + 3 * s * s * (tx - K.p2x);
    var gy = 3 * e * e * (K.p1y - hy) + 6 * e * s * (p2y - K.p1y) + 3 * s * s * (ty - p2y), gl = Math.sqrt(gx * gx + gy * gy) || 1;
    var sb = Math.pow(Math.sin(Math.PI * s), 1.5), fr = klemme((x - K.frei) / 220);
    var q = K.band * sb * fr * fr * (3 - 2 * fr) * quer * Math.cos(K.dreh * s + .6), th = feld(x, y, zeit), rz = 10 * sb;
    OX = x - gy / gl * q + Math.cos(th) * rz; OY = y + gx / gl * q + Math.sin(th) * rz;
  }
  /* Schreibflug (nur Computer, nur beim ersten Besuch): Ist die Unterschrift gut zu sehen, fließt die Wolke als schmales Band
     vom oberen Rand durch den freien Spalt zwischen Text und Foto herab und schreibt das lo in Schreibrichtung. Jeder Punkt
     landet genau dann, wenn die Unterschrift an seiner Stelle erscheint, und blendet dort aus; die Unterschrift bleibt. */
  var SF = { an: false, t0: 0 }, schlussTeile = $$('.pk-c-schluss h2, .pk-c-schluss .pk-c-satz, .pk-c-sign'), karteEnde = $('.pk-c-karte-ende');
  function schreibflugStarten(jetzt) {
    SF.an = true; SF.t0 = jetzt;
    var rechts = 0, n;
    schlussTeile.forEach(function (e) { var r = e.getBoundingClientRect(); if (r.right > rechts) rechts = r.right; });
    var gx = karteEnde ? (rechts + karteEnde.getBoundingClientRect().left) / 2 : rechts + 60;
    SCHREIB.p1x = gx; SCHREIB.p2x = gx - 12;
    for (n = 0; n < N; n++) { MODE[n] = 6; S0[n] = jetzt + LT[n] * SIGN_DAUER; DUR[n] = 960 + R1[n] * 80; BX[n] = gx + (R1[n] - .5) * 36; BY[n] = -26 - PH[n] * 5; VIS[n] = 0; }
  }
  /* Wirbel je Punkt: beim Wechsel der Betriebsart wirbeln alle, bei den Bau-Stufen nur die Punkte, die wirklich umziehen */
  function bewegt(m, n) { if (!m || m.stark >= 1) return 1; var dx = m.nach[2 * n] - m.von[2 * n], dy = m.nach[2 * n + 1] - m.von[2 * n + 1]; return klemme(Math.sqrt(dx * dx + dy * dy) * 8) * m.stark; }
  /* Landung in Zeichenrichtung: Die Reihenfolge, in der die Punkte das lo verlassen (Schreibrichtung), wird auf die Reihenfolge
     der Form im Uhrzeigersinn ab oben gelegt. So zeichnet die Spitze des Bandes die Form nach. */
  function zeichenrichtung(sz) {
    if (!LO || !sz || sz.lo || !sz.f) return;
    var f = sz.f, idx = new Array(N), w = new Float32Array(N), n;
    for (n = 0; n < N; n++) { idx[n] = n; w[n] = Math.atan2(f[2 * n], -f[2 * n + 1]); if (w[n] < 0) w[n] += 6.2832; }   /* ab 12 Uhr im Uhrzeigersinn */
    idx.sort(function (p, q) { return w[p] - w[q]; });
    for (n = 0; n < N; n++) heimSetzen(idx[n], (n + .5) / N);
  }
  var anker = { a: -1, b: -1, ax: 0, ay: 0, bx: 0, by: 0 };

  function bild(jetzt) {
    if (!wach) return;
    if (document.hidden || modus !== 'buehne') { wach = false; return; }
    var dt = Math.min(.1, Math.max(0, (jetzt - letzt) / 1000)); letzt = jetzt;
    var vh = window.innerHeight, sy = window.scrollY, laeuft = false, n;
    /* lange Sprünge (Neuladen, Sprunglink): kein Chaos, direkt in den passenden Zustand */
    var hs = heldStand(vh);
    if (Math.abs(sy - letzterY) > vh * 1.5) { if (hs > 0) { if (zst !== 'gelandet') sofortGelandet(); else if (bereit) allesAufsZiel(); } else if (hs < 0 && zst !== 'oben') sofortOben(); }
    var eilig = Math.abs(sy - letzterY) > vh * .3;   /* sehr schnelles Scrollen (Pos1/Ende, Wischen): kein Flug, gleich der Endzustand */
    letzterY = sy;
    if (zst === 'oben' && hs > 0) {
      if (eilig || kartenTeil().vh < 40) { sofortGelandet(schmal() && !bandOben()); avatar.classList.remove('feder'); void avatar.offsetWidth; avatar.classList.add('feder'); }
      else { zst = 'hin'; festSetzen(); html.classList.add('pk-c-weg'); neuerFlug(true, jetzt); }
    }
    else if (zst === 'gelandet' && hs < 0) { if (eilig) sofortOben(); else zurueck(jetzt); }
    if (zst === 'zurueck' && !flug && jetzt >= rueckZeit + (heimZahl ? 300 : 0)) { html.classList.remove('pk-c-gelandet'); neuerFlug(false, jetzt); }
    if (flug) { fliege(jetzt); laeuft = true; }
    /* Hero-Text scrollt normal weg und blendet dabei aus; fester Knopf nach der Landung */
    if (heldText) {   /* Zeile für Zeile ausblenden, sobald sie nach oben unter die feste Marke läuft */
      var hr = heldText.getBoundingClientRect(), mb = marke.getBoundingClientRect().bottom, ma = Math.round(mb - 6 - hr.top), mz = Math.round(mb + 44 - hr.top);
      var mk = mz <= 0 ? '' : 'linear-gradient(to bottom,transparent ' + ma + 'px,#000 ' + mz + 'px)';
      if (mk !== heldO) { heldO = mk; heldText.style.webkitMaskImage = heldText.style.maskImage = mk; }
    }
    schnellZeigen(zst === 'gelandet' && !heldKnoepfeSichtbar(vh) && !zielSichtbar(vh));

    if (bereit) {
      /* Szenen und Mischwert; steht das Scrollen 150 ms, gleitet der Wechsel zur näheren fertigen Form */
      if (stufenPruefen(vh, jetzt, aufsZiel)) laeuft = true;
      var p = paar(vh);
      if (p[0] !== zeig.a || p[1] !== zeig.b) { zeig.a = p[0]; zeig.b = p[1]; zeig.t = p[2]; snap = null; }
      else if (jetzt - letzterScroll > 150 && p[2] > 0 && p[2] < 1) {
        if (!snap) snap = { von: zeig.t, nach: p[2] < .5 ? 0 : 1, t0: jetzt };
        zeig.t = snap.von + (snap.nach - snap.von) * aus(klemme((jetzt - snap.t0) / 450));
      } else { snap = null; zeig.t += (p[2] - zeig.t) * (1 - Math.exp(-dt * 16)); if (Math.abs(p[2] - zeig.t) < .001) zeig.t = p[2]; }
      if (Math.abs((snap ? snap.nach : p[2]) - zeig.t) > .001) laeuft = true;
      if (artMorph.stand(jetzt)) laeuft = true;
      if (bauMorph.stand(jetzt)) laeuft = true;
      var pr = buehneRahmen(), sr = signFeld.getBoundingClientRect(), L = logoRahmen(), lx = L.left + L.width / 2, ly = L.top + L.height / 2, lw = L.width;
      var A = szene(zeig.a, pr), B = szene(zeig.b, pr), t = zeig.t, wSzene = 4 * t * (1 - t) * (zeig.a + zeig.b === 3 ? .35 : 1);
      /* Unterschrift: am Computer schreibt sie beim ersten Besuch der Schreibflug, sonst schreibt sie sich selbst */
      if (!signLos && !SF.an && sr.top < vh * .5 && sr.bottom > vh * .25) {
        if (!schmal() && zst === 'gelandet' && freigegeben && PK.einmal('unterschrift', true)) schreibflugStarten(jetzt); else signStarten();
      }
      if (SF.an && !signLos && jetzt >= SF.t0 + 1000) signStarten();
      var sS = Math.max(10, Math.min(sr.width - 16, (sr.height - 16) * 199 / 160)), sCx = sr.left + sr.width / 2, sCy = sr.top + sr.height / 2;
      SCHREIB.p1y = Math.max(70, sr.top - 30);
      /* Mit dem Inhalt scrollen: bewegt sich der Platz einer Szene durch das Scrollen, wandern die freien Punkte starr mit
         (sonst zöge die Feder sie als Schweif hinterher) */
      if (anker.a === zeig.a && anker.b === zeig.b) {
        var sx = (A.cx - anker.ax) * (1 - t) + (B.cx - anker.bx) * t, sy2 = (A.cy - anker.ay) * (1 - t) + (B.cy - anker.by) * t;
        if (sx || sy2) for (n = 0; n < N; n++) if (MODE[n] === 2) { X[n] += sx; Y[n] += sy2; }
      }
      anker.a = zeig.a; anker.b = zeig.b; anker.ax = A.cx; anker.ay = A.cy; anker.bx = B.cx; anker.by = B.cy;
      /* Freigabe: 150 ms nach der Landung, sobald die Bühne zu sehen ist; in Schreibrichtung über 600 ms */
      if (zst === 'gelandet' && !freigegeben && jetzt >= landZeit + 150 && (schmal() ? bandOben() : pr.top < vh && pr.bottom > 0)) {
        freigegeben = true;
        zeichenrichtung(t < .5 ? A : B);
        for (n = 0; n < N; n++) { MODE[n] = 1; S0[n] = jetzt + LT[n] * 600; DUR[n] = 1060 + R1[n] * 80; VIS[n] = 0; }
      }
      var zeit = jetzt / 1000, amp = .6 * klemme((letzterReiz + 2600 - jetzt) / 1000), mx = maus.x, my = maus.y, aufsZielN = false;
      var C = t < .5 ? A : B; letzteSzene = C;
      stromSetzen(lx, ly, C.cx, C.cy, pr);
      if (amp > 0) laeuft = true;
      for (n = 0; n < N; n++) {
        var m = MODE[n];
        if (m === 0) { VIS[n] = 0; continue; }
        var hx = lx + LQX[n] * lw, hy = ly + LQY[n] * lw, quer = R1[n] * 2 - 1;
        if (m === 3) {   /* heim ins lo: 650 ms, ease-in, derselbe Weg rückwärts */
          laeuft = true;
          var s3 = klemme((jetzt - S0[n]) / 600), e3 = s3 * s3 * s3;
          stromOrt(STROM, 1 - e3, hx, hy, BX[n], BY[n], quer, zeit);
          X[n] = OX; Y[n] = OY;
          var v3 = klemme(Math.sqrt((OX - hx) * (OX - hx) + (OY - hy) * (OY - hy)) / 90);
          VIS[n] = BF[n] * v3; SZF[n] = .6 + .4 * v3;
          if (s3 >= 1) { MODE[n] = 0; VIS[n] = 0; }
          continue;
        }
        if (m === 6) {   /* Schreibflug: vom oberen Rand durch den Spalt auf die Unterschrift */
          var zx = sCx + LQX[n] * sS, zy = sCy + LQY[n] * sS;
          if (jetzt < S0[n]) { VIS[n] = 0; laeuft = true; continue; }
          var s6 = (jetzt - S0[n]) / DUR[n];
          if (s6 < 1) {
            laeuft = true; stromOrt(SCHREIB, inOut(s6), BX[n], BY[n], zx, zy, quer, zeit);
            X[n] = OX; Y[n] = OY; VIS[n] = klemme((OY + 8) / 70); SZF[n] = 1; continue;
          }
          MODE[n] = 5; m = 5;
        }
        if (m === 5) {   /* gelandet: blendet aus, wo die Unterschrift erscheint; die Unterschrift bleibt */
          X[n] = sCx + LQX[n] * sS; Y[n] = sCy + LQY[n] * sS; VIS[n] = 1 - signK(LT[n], jetzt); SZF[n] = 1;
          if (VIS[n] > 0) laeuft = true;
          if (sr.top <= vh + 20) continue;
          MODE[n] = 2; m = 2; aufsZielN = true;   /* wieder hochgescrollt: die Punkte stehen (unsichtbar oben) wieder auf der Bühne */
        }
        /* Ziel aus den zwei Szenen, dazu der gemeinsame Wirbel */
        var ax = A.cx + A.f[2 * n] * A.s, ay = A.cy + A.f[2 * n + 1] * A.s, bx = B.cx + B.f[2 * n] * B.s, by = B.cy + B.f[2 * n + 1] * B.s;
        var tx = ax + (bx - ax) * t, ty = ay + (by - ay) * t, wirbel = wSzene;
        if (A.w > .002) wirbel += A.w * (1 - t) * bewegt(A.m, n);
        if (B.w > .002 && B !== A) wirbel += B.w * t * bewegt(B.m, n);
        if (wirbel > .002) { var th = feld(tx, ty, zeit) + PH[n] * .5, rad = (40 + R1[n] * 110) * wirbel; tx += Math.cos(th) * rad; ty += Math.sin(th) * rad; }
        if (m === 1) {
          if (jetzt < S0[n]) { VIS[n] = 0; laeuft = true; continue; }
          var s1 = (jetzt - S0[n]) / DUR[n];
          if (s1 >= 1 || aufsZiel) { MODE[n] = 2; X[n] = tx; Y[n] = ty; VX[n] = VY[n] = 0; m = 2; }
          else {   /* das gedrehte Band: oben entlang, über der Bühne hinunter, die Spitze zeichnet die Form */
            laeuft = true;
            stromOrt(STROM, inOut(s1), hx, hy, tx, ty, quer, zeit);
            X[n] = OX; Y[n] = OY;
            var v1 = klemme(Math.sqrt((OX - hx) * (OX - hx) + (OY - hy) * (OY - hy)) / 90);
            VIS[n] = v1; SZF[n] = .6 + .4 * v1;
            continue;
          }
        }
        /* frei: Atmen und Maus verschieben nur das Ziel; die Feder rechnet unten mit festem Zeitschritt */
        if (amp > 0) { tx += Math.cos(PH[n] + zeit * .8) * amp; ty += Math.sin(PH[n] * 1.7 + zeit * .9) * amp; }
        var dx = tx - mx, dy = ty - my, dd = dx * dx + dy * dy;
        if (dd < 12100) { var dl = Math.sqrt(dd) + .001, f = 18 * (1 - dl / 110) * (1 - dl / 110) / dl; tx += dx * f; ty += dy * f; }
        if (aufsZiel || aufsZielN) { X[n] = tx; Y[n] = ty; VX[n] = VY[n] = 0; aufsZielN = false; }
        ZX[n] = tx; ZY[n] = ty; VIS[n] = 1; SZF[n] = 1;
      }
      aufsZiel = false;
      /* Feder aus Runde 1 mit festem Zeitschritt: v = (v + (Ziel − x) · 0,055) · 0,76 */
      akku += dt; var schritte = 0, vmax = 0;   /* vmax gilt bis zum nächsten Rechenschritt (bei 144 Hz gibt es Bilder ohne Schritt) */
      while (akku >= 1 / 60 && schritte < 3) {
        for (n = 0; n < N; n++) {
          if (MODE[n] !== 2) continue;
          var vx = (VX[n] + (ZX[n] - X[n]) * .055) * .76, vy = (VY[n] + (ZY[n] - Y[n]) * .055) * .76;
          VX[n] = vx; VY[n] = vy; X[n] += vx; Y[n] += vy;
          var av = Math.abs(vx) + Math.abs(vy); if (av > vmax) vmax = av;
        }
        akku -= 1 / 60; schritte++;
      }
      if (schritte === 3) akku = 0;
      if (schritte) vLetzt = vmax;
      if (vLetzt > .02) laeuft = true;
      zeichne();
    }
    if (laeuft || jetzt - letzterScroll < 300) requestAnimationFrame(bild); else wach = false;
  }
  var SZ = [{}, {}, {}];
  function szene(i, pr) {   /* je Szene ein festes Objekt (kein neues je Bild) */
    var o = SZ[i], m = i === 0 ? artMorph : i === 1 ? bauMorph : null;
    o.cx = pr.left + pr.width / 2; o.cy = pr.top + pr.height / 2; o.s = Math.min(pr.width, pr.height) * .9;
    o.f = m ? m.akt : VOLL; o.m = m; o.w = m ? m.w : 0;
    return o;
  }
  /* Zeichnen in wenigen Deckkraft-Stufen (globalAlpha nicht je Punkt); unsichtbare Punkte und Punkte außerhalb werden übersprungen */
  function zeichne() {
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    var n, k, L, fo = -1e9, fu = 1e9, fw = 0;
    if (schmal()) { var br = platz.getBoundingClientRect(); fo = br.top; fu = br.bottom; fw = br.top > 2 ? 70 : 0; }
    for (k = 0; k < 11; k++) CNT[k] = 0;
    for (n = 0; n < N; n++) {
      var a = VIS[n] * AL[n], x = X[n], y = Y[n];
      if (y < fo || y > fu) a = 0; else if (fw) a *= klemme((y - fo) / fw);
      if (a < .03 || x < -4 || y < -4 || x > W + 4 || y > H + 4) { LV[n] = 0; continue; }
      L = Math.round(a * 9); if (L < 1) L = 1; LV[n] = L; CNT[L]++;
    }
    var start = [0, 0], summe = 0;
    for (k = 1; k <= 9; k++) { start[k] = summe; summe += CNT[k]; }
    var pos = start.slice();
    for (n = 0; n < N; n++) if (LV[n]) ORD[pos[LV[n]]++] = n;
    g.fillStyle = farbe;
    for (k = 1; k <= 9; k++) {
      if (!CNT[k]) continue;
      g.globalAlpha = k / 9;
      for (var j = start[k], e = start[k] + CNT[k]; j < e; j++) { n = ORD[j]; var s = GR[n] * SZF[n]; g.fillRect(X[n] - s / 2, Y[n] - s / 2, s, s); }
    }
    g.globalAlpha = 1;
  }

  /* ---------------------------------------------------------------- Fassung wählen und umschalten */
  function modusSetzen() {
    var neu = (leise || PK.still()) ? 'still' : 'buehne';
    if (neu === modus) return;
    modus = neu;
    klassen(['pk-c-bewegt'], neu === 'buehne'); klassen(['pk-c-still'], neu === 'still');   /* nicht „pk-c-buehne“: so heißt der Abschnitt */
    if (neu === 'still') {
      wach = false; sofortOben(); html.classList.remove('pk-c-fest');
      if (heldText) heldText.style.webkitMaskImage = heldText.style.maskImage = ''; heldO = -1;
      if (g) g.clearRect(0, 0, W, H);
      still.schluessel = ''; stillZeigen(); stillSchnell();
      if (signSicht) signStarten();
    } else {
      still.c.forEach(function (c) { c.classList.remove('an'); }); still.schluessel = '';
      markeMessen(); wolkeAnlegen();
      letzterY = window.scrollY;
      if (heldStand(window.innerHeight) > 0) sofortGelandet(); else sofortOben();
      reiz();
    }
  }
  function stillSchnell() { var vh = window.innerHeight; schnellZeigen(window.scrollY > vh * .6 && !heldKnoepfeSichtbar(vh) && !zielSichtbar(vh)); }

  window.addEventListener('scroll', function () {
    letzterScroll = performance.now();
    if (schmal()) artMitte();
    if (modus === 'still') { stillZeigen(); stillSchnell(); } else reiz();
  }, { passive: true });
  var breite = window.innerWidth;
  window.addEventListener('resize', function () {
    if (window.innerWidth === breite) { reiz(); return; }   /* nur die iOS-Leiste: nichts neu anlegen */
    breite = window.innerWidth;
    if (modus === 'buehne') { markeMessen(); wolkeAnlegen(); if (bereit && zst === 'gelandet') allesAufsZiel(); reiz(); }
    else { still.schluessel = ''; stillZeigen(); }
  });
  window.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; maus.x = e.clientX; maus.y = e.clientY; if (modus === 'buehne') reiz(); }, { passive: true });
  document.addEventListener('mouseout', function (e) { if (!e.relatedTarget) { maus.x = maus.y = -9999; if (modus === 'buehne') reiz(); } });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) reiz(); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) { letzterY = -1e6; reiz(); } });
  /* „Bewegung aus“ und „Große Schrift“ können jederzeit umgeschaltet werden */
  function schalter() { return (html.classList.contains('ruhig') ? 'r' : '') + (html.classList.contains('gross-schrift') ? 'g' : ''); }
  var schalterStand = schalter();
  if ('MutationObserver' in window) new MutationObserver(function () {
    var neu = schalter(); if (neu === schalterStand) return; schalterStand = neu;   /* nur echte Schalter, nicht die eigenen Klassen */
    modusSetzen();
    if (modus === 'buehne') { markeMessen(); wolkeAnlegen(); if (bereit && zst === 'gelandet') allesAufsZiel(); reiz(); } else { still.schluessel = ''; stillZeigen(); }
  }).observe(html, { attributes: true, attributeFilter: ['class'] });

  modusSetzen();
  PK.kopfLogo();
})();
