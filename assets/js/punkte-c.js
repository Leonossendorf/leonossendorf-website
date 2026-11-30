/* Konzept C „Bühne“ (Pünktchen-Konzepte, Runde 3, Lumen 29.11.2026, geprüft und überarbeitet, nachgebessert 30.11.). Läuft nach punkte-kern.js (window.PK).
   Fassung „Bühne“ (Bewegung erlaubt):
     1 Sprung: Computer ab scrollY > 100, Handy, solange das Foto noch gut zu einem Drittel zu sehen ist (man sieht den Sprung, oben bleibt
       kein großes Loch). Ein fester Klon des sichtbaren Teils der Foto-Karte fliegt in 850 ms (Handy 700 ms) neben das lo und bleibt dort
       als rundes Gesicht; der Name ruht währenddessen, dunkles Feld und Name der Marke kommen erst mit der Landung zusammen. Die Oberzeile
       des Hero blendet dabei ganz aus. Zurück (Computer unter 24 px): Beim ersten Mal spult sich das Band ins lo zurück und ab 300 ms
       fliegt das Foto (750 ms), danach blenden die Punkte nur aus und das Foto fliegt gleich. Sehr schnelles Scrollen (Pos1/Ende) oder
       kaum sichtbare Karte: kein Flug, gleich der Endzustand (ein laufender Flug landet sofort).
     2 Strömen, einmal je Besuch: 150 ms nach der Landung (am Handy, sobald das Band oben klebt) verlassen die Punkte das lo in
       Schreibrichtung (600 ms) und fließen als schmales, gedrehtes Band oben entlang und über der Bühne hinunter; die Spitze zeichnet die
       Form im Uhrzeigersinn. Am Computer zeichnet das Band zuerst den Website-Rahmen (passt zu „Ich baue deine Website“), dort, wo vorher
       das Foto war. Springt das Foto später erneut, fliegt nur das Foto; die Punkte stehen sofort in ihrer Form und blenden in 300 ms ein.
     3 Bühne: Website-Fenster (nur Computer, bis die Zeile „01 …“ auf 85 % steigt), 01 Zeichen des Betriebs (Zeigen/Fokus, Handy: Zeile in der
       Mitte), 02 Erstentwurf in sechs stabilen Stufen (wartende Punkte gleichmäßig auf dem ganzen Rahmen, nur die Punkte des neuen Teils
       lösen sich), 03 fertiger Entwurf. Wechsel zwischen den Szenen hängen am Scrollen (Wirbel 4t(1−t) als gemeinsames Strömungsfeld);
       steht das Scrollen 150 ms, gleitet der Wechsel in 450 ms zur näheren fertigen Form. Jede Form nutzt alle Punkte; scrollt eine Form
       mit dem Inhalt, wandern ihre Punkte starr mit.
     4 Schluss als Spiegel des Anfangs: Ist er halb zu sehen (Oberkante unter 50 %, Handy 70 %), fliegt das Gesicht aus der Marke in die
       große Karte (Klon wächst vom Kreis zur Karte, gleiche Kurven wie beim Sprung), die Marke tritt zurück; beim Hochscrollen (Oberkante
       über 65 %, Handy 85 %) umgekehrt. Feld und Name der Marke ruhen, solange das Gesicht unterwegs ist; beim Rückflug kommen Feld, Name
       und Gesicht zusammen an. Computer, erster Besuch: Schreibflug. Die Wolke fließt als Band vom oberen Rand durch den freien Spalt
       zwischen Text und Foto herab und schreibt das lo; jeder Punkt blendet dort aus, wo die Unterschrift (PK.schreiber) erscheint.
       Am Handy schreibt sich die Unterschrift selbst. Danach der Pfeil; beides bleibt.
     Fester Knopf „Erstentwurf anfragen“: nach der Landung, am Handy erst ab 02; weg, sobald die Zeile „Referenzen ansehen“ kommt.
     Lange Sprünge (Pos1, Ende, Neuladen) setzen alles sofort: Punkte in ihrer Form, die Marke ohne Überblenden.
     Text der linken Spalte, der oben unter der festen Marke durchläuft, blendet Zeile für Zeile weich aus (Maske, nur solange er die
     Zone der Marke berührt).
   Fassung „still“ (?leise, Besuch begann auf einer Praxis- oder Kanzleiseite, „Bewegung aus“, „Große Schrift“): kein Sprung, keine
   Wolke; die Formen stehen fertig auf der Bühne und wechseln weich überblendet; Unterschrift und Pfeil stehen fertig da; die
   Schluss-Karte zeigt immer das Foto.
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
  var schluss = $('.pk-c-schluss'), karteEnde = $('.pk-c-karte-ende');
  var artLinks = $$('.pk-c-arten a[data-form]'), marke = document.querySelector('.kopf .marke');
  if (!karte || !wolke || !platz || !flaeche || bloecke.length < 3 || !bauBlock || !signFeld || !zielKnopf || !schnell || !schluss || !karteEnde || !marke) { PK.kopfLogo(); return; }
  var FOTO = karte.querySelector('img').getAttribute('src');
  var avatar = document.createElement('span');
  avatar.className = 'pk-c-avatar'; avatar.setAttribute('aria-hidden', 'true');
  avatar.innerHTML = '<img src="' + FOTO + '" alt="" width="1080" height="1350">';
  marke.insertBefore(avatar, marke.querySelector('span'));
  avatar.addEventListener('animationend', function () { avatar.classList.remove('feder'); });

  /* ---------------------------------------------------------------- Formen (300 × 300), Symbole als ruhige Linienzeichnung
     Strichstärke wie beim Kreuz (rund 8 % der Zeichengröße); alle Zeichen bleiben auch im kleinen Handy-Band ohne Beschriftung erkennbar. */
  var HAENDE = ['m11 17 2 2a1 1 0 1 0 3-3',
    'm14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4',
    'M2.2 13.6 8.5 20.5a1 1 0 1 0 3-3', 'M3.2 4h7.8', 'M21 4 21.5 11.5'];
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
    /* Physio: ein Mensch beim Seitdehnen. Der Rumpf neigt sich, ein Arm geht im ruhigen Bogen über den Kopf, der andere hängt.
       Der Kopf steht frei im Bogen (mit Abstand), so bleibt die Figur auch im kleinen Handy-Band lesbar (Browser-Prüfung 30.11.). */
    physio: function (k) {
      k.save(); k.translate(-24, 0); k.lineWidth = 18;
      k.beginPath(); k.moveTo(140, 192); k.lineTo(100, 272); k.moveTo(140, 192); k.lineTo(182, 272); k.stroke();
      k.beginPath(); k.moveTo(140, 192); k.quadraticCurveTo(140, 150, 160, 120); k.stroke();
      k.beginPath(); k.arc(186, 92, 21, 0, 7); k.fill();
      k.beginPath(); k.moveTo(152, 128); k.bezierCurveTo(112, 104, 118, 34, 176, 28); k.quadraticCurveTo(224, 26, 250, 60); k.stroke();
      k.beginPath(); k.moveTo(166, 128); k.quadraticCurveTo(190, 150, 196, 182); k.stroke();
      k.restore();
    },
    kanzlei: PK.Z.kanzlei,
    /* Handwerk und Industrie: Schraubenschlüssel mit offenem Maul (statt des Hammers, der wie eine Farbrolle wirkte).
       Linienführung nach dem Symbol „wrench“ aus Lucide (lucide.dev, ISC-Lizenz), auf 300 × 300 vergrößert. */
    handwerk: function (k) {
      if (typeof Path2D === 'undefined') return;
      k.save(); k.translate(150, 150); k.scale(11.9, 11.9); k.translate(-12.45, -11.5); k.lineWidth = 1.55;
      k.stroke(new Path2D('M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z'));
      k.restore();
    },
    restaurant: function (k) {
      k.lineWidth = 15; k.beginPath(); k.moveTo(72, 34); k.lineTo(72, 100); k.quadraticCurveTo(72, 140, 100, 142); k.quadraticCurveTo(128, 140, 128, 100); k.lineTo(128, 34); k.stroke();
      k.beginPath(); k.moveTo(100, 34); k.lineTo(100, 112); k.stroke();
      k.beginPath(); k.moveTo(202, 32); k.quadraticCurveTo(250, 84, 236, 166); k.lineTo(202, 166); k.closePath(); k.stroke();
      k.lineWidth = 18; k.beginPath(); k.moveTo(100, 142); k.lineTo(100, 266); k.moveTo(211, 166); k.lineTo(211, 266); k.stroke();
    },
    /* Etwas anderes: nur die zwei ineinandergreifenden Hände, ohne Ärmel (die verschmolzen am Handy zu einem Schild), groß und mit
       leichtem Schwung nach oben. Linienführung nach dem Symbol „handshake“ aus Lucide (lucide.dev, ISC-Lizenz). */
    sonstiges: function (k) {
      if (typeof Path2D === 'undefined') return;
      k.save(); k.translate(150, 150); k.rotate(-.18); k.scale(11.8, 11.8); k.translate(-11.65, -11.9); k.lineWidth = 1.65;
      HAENDE.forEach(function (d) { k.stroke(new Path2D(d)); });
      k.restore();
    }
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
     warten auf dem Rahmen, gleichmäßig über den ganzen Umfang verteilt (so ist der Rahmen überall gleich dicht, keine dicken hellen
     Seitenkanten). Kommt ein Teil dazu, lösen sich nur seine Punkte vom Rahmen und wandern hinein; alles andere bleibt stehen.
     Der fertige Entwurf (03) nimmt dieselbe Aufteilung, so wird aus der Skizze ruhig der Entwurf. BAU[1] (Rahmen mit Browserleiste,
     klar ein Website-Fenster) ist zugleich die erste Form nach dem Sprung. */
  (function () {
    function zieher(l) { var idx = [], k = 0, n; for (n = 0; n < l.length; n++) idx.push(n); PK.misch(idx); return function (o, i) { var q = l[idx[k++ % l.length]]; o[2 * i] = q[0] + (Math.random() - .5) / 150; o[2 * i + 1] = q[1] + (Math.random() - .5) / 150; }; }
    var teile = ['rahmen', 'leiste', 'ueberschrift', 'text', 'knopf', 'bild'].map(function (t) { return PK.punkte(PK.Z[t]); });
    var summe = 0, quote, k = 0, n, j, perm = [], teil = new Uint8Array(N), ende = new Float32Array(2 * N), warte = new Float32Array(2 * N), vo = new Float32Array(2 * N);
    teile.forEach(function (l) { summe += l.length; });
    quote = teile.map(function (l) { return Math.round(N * l.length / summe); });
    quote[0] += N - quote.reduce(function (a, b) { return a + b; }, 0);
    for (n = 0; n < N; n++) perm.push(n); PK.misch(perm);
    var zieh = teile.map(zieher), rahmenZieh = zieher(teile[0]), vollZieh = VOLL_TEILE.map(function (f) { return zieher(PK.punkte(f)); });
    /* Rahmen wie PK.Z.rahmen: abgerundetes Rechteck 20…280 × 45…255, Radius 18, Strich 7. Zufällige Stelle nach Umfangslänge,
       quer dazu leicht gestreut (innerhalb des Strichs). Reihenfolge: oben, Ecke, rechts, Ecke, unten, Ecke, links, Ecke. */
    var R = 18, GER = [224, 174], BOG = Math.PI * R / 2, UMF = 2 * (GER[0] + GER[1]) + 4 * BOG, ECKE = [[262, 63], [262, 237], [38, 237], [38, 63]];
    function amRahmen(i) {
      var u = Math.random() * UMF, q = (Math.random() - .5) * 5, s = 0, L, x, y, nx, ny, w;
      for (; s < 7; s++) { L = s % 2 ? BOG : GER[(s >> 1) % 2]; if (u < L) break; u -= L; }
      if (s % 2) { var c = ECKE[(s - 1) >> 1]; w = -Math.PI / 2 + ((s - 1) >> 1) * Math.PI / 2 + Math.min(u, BOG) / R; nx = Math.cos(w); ny = Math.sin(w); x = c[0] + nx * R; y = c[1] + ny * R; }
      else if (s === 0) { x = 38 + u; y = 45; nx = 0; ny = -1; }
      else if (s === 2) { x = 280; y = 63 + u; nx = 1; ny = 0; }
      else if (s === 4) { x = 262 - u; y = 255; nx = 0; ny = 1; }
      else { x = 20; y = 237 - u; nx = -1; ny = 0; }
      warte[2 * i] = (x + nx * q) / 300 - .5; warte[2 * i + 1] = (y + ny * q) / 300 - .5;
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
  /* Ergebnis [a, b, t]: Szenen 0 Website-Rahmen (nur Computer, direkt nach dem Sprung), 1 Betriebsart, 2 Entwurf, 3 fertiger Entwurf.
     Ein Wechsel läuft, während die Zeile „01 …“, „02 …“ bzw. „03 …“ des nächsten Schritts von 85 % auf 35 % der Fensterhöhe steigt.
     Am Handy steht das Band direkt über „01 …“: dort gibt es keinen Rahmen davor. Die Unterschrift ist keine Scroll-Szene. */
  var schrittZeilen = bloecke.map(function (b) { return b.querySelector('.pk-c-schritt') || b; });
  function paar(vh) {
    for (var k = 3; k >= 1; k--) {
      if (k === 1 && schmal()) return [1, 1, 0];
      var T = weich(klemme((vh * .85 - schrittZeilen[k - 1].getBoundingClientRect().top) / (vh * .5)));
      if (T > 0) return T >= 1 ? [k, k, 0] : [k - 1, k, T];
    }
    return [0, 0, 0];
  }
  /* Bau-Stufen: Schwellen hängen an der Höhe des Abschnitts. Am Handy klebt der Text unter dem Band; die Stufen kommen, während er steht. */
  function stufenPruefen(vh, jetzt, sofort) {
    var r = bauBlock.getBoundingClientRect(), mitte = schmal() ? vh * .55 : vh * .5, hoch = 0, runter = 0;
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

  /* ---------------------------------------------------------------- stille Fassung: fertige Formen, weich überblendet
     Am Handy und bei „Große Schrift“ steht der Platz nicht fest, sondern einmal über der Liste: dort zeigt er nur das Zeichen des Betriebs. */
  var still = { c: [], an: 0, schluessel: '' };
  function stillZeigen() {
    if (modus !== 'still') return;
    var p = paar(window.innerHeight), i = schmal() ? 1 : Math.max(1, p[2] >= .5 ? p[1] : p[0]);
    var key = i === 1 ? 'a:' + art : i === 2 ? 'bau' : 'voll';
    if (key === still.schluessel) return;
    if (!still.c.length) for (var n = 0; n < 2; n++) { var c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); flaeche.appendChild(c); still.c.push(c); }
    var neu = still.c[still.an ^ 1], alt = still.c[still.an], w = flaeche.clientWidth, h = flaeche.clientHeight;
    if (!w || !h) return;
    still.schluessel = key;
    var gs = leinwand(neu, w, h), form = i === 1 ? FORM[art] : i === 2 ? BAU[5] : VOLL, s = Math.min(w, h) * .9;
    gs.clearRect(0, 0, w, h); gs.fillStyle = getComputedStyle(neu).color;
    for (n = 0; n < N; n++) { gs.globalAlpha = AL[n]; gs.fillRect(w / 2 + form[2 * n] * s - GR[n] / 2, h / 2 + form[2 * n + 1] * s - GR[n] / 2, GR[n], GR[n]); }
    gs.globalAlpha = 1;
    neu.classList.add('an'); alt.classList.remove('an'); still.an ^= 1;
  }

  /* ---------------------------------------------------------------- Die Wolke: Daten als Float32Arrays */
  var X = new Float32Array(N), Y = new Float32Array(N), VX = new Float32Array(N), VY = new Float32Array(N), ZX = new Float32Array(N), ZY = new Float32Array(N);
  var GR = new Float32Array(N), AL = new Float32Array(N), SZF = new Float32Array(N), VIS = new Float32Array(N), BF = new Float32Array(N), PH = new Float32Array(N), R1 = new Float32Array(N);
  var LQX = new Float32Array(N), LQY = new Float32Array(N), LT = new Float32Array(N), S0 = new Float64Array(N), DUR = new Float32Array(N), BX = new Float32Array(N), BY = new Float32Array(N);
  var MODE = new Uint8Array(N), LV = new Uint8Array(N), ORD = new Int32Array(N), CNT = new Int32Array(11);   /* MODE: 0 im lo geparkt, 1 strömt aus, 2 frei (Feder), 3 fliegt heim, 5/6 Schreibflug */
  for (var i = 0; i < N; i++) { var glanz = Math.random() < .04; GR[i] = glanz ? 2.4 : 1.1 + Math.pow(Math.random(), 2.2) * .9; AL[i] = glanz ? 1 : .88; PH[i] = Math.random() * 6.2832; R1[i] = Math.random(); SZF[i] = 1; }
  var bereit = false, LO = null;
  function heimSetzen(n, anteil) { var q = LO[Math.min(LO.length - 1, (anteil * LO.length) | 0)]; LQX[n] = q[0] + (Math.random() - .5) / 199; LQY[n] = q[1] + (Math.random() - .5) / 199; LT[n] = q[2]; }
  PK.ladeLo(function (lo) {
    LO = lo;
    for (var n = 0; n < N; n++) heimSetzen(n, (n + Math.random()) / N);
    bereit = true;
    if (zst === 'gelandet' && freigegeben) aufsZiel = true;   /* stehen die Punkte schon (Neuladen mitten auf der Seite), gleich ans Ziel; ein wartendes Ausströmen bleibt */
    reiz();
  });
  /* Deckkraft der freien Punkte: einblenden (Foto springt erneut, Neuladen) oder ausblenden (Rückweg nach dem ersten Mal), je 300 ms */
  var blende = { t0: -1e9, ziel: 1 };
  function einblenden(jetzt) { blende.t0 = jetzt; blende.ziel = 1; }
  function ausblenden(jetzt) { blende.t0 = jetzt; blende.ziel = 0; }
  function allesAufsZiel() { for (var n = 0; n < N; n++) { MODE[n] = 2; VIS[n] = 1; VX[n] = VY[n] = 0; } freigegeben = true; aufsZiel = true; blende.t0 = -1e9; blende.ziel = 1; }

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

  /* ---------------------------------------------------------------- Kopf: Marke fest, Gesicht daneben, die Flüge
     zst (Hero): oben, hin (Foto fliegt ins lo), gelandet, zurueck (Punkte heim, dann Foto zurück).
     ende (Schluss, nur wenn gelandet): aus (Gesicht in der Marke), hin (fliegt in die große Karte), da (sitzt in der Karte, Marke weg),
     zurueck (fliegt in die Marke zurück). Es läuft immer höchstens ein Flug; jeder Flug läuft zu Ende. */
  var modus = '', zst = 'oben', ende = 'aus', flug = null, landZeit = 0, rueckZeit = 0, freigegeben = false, aufsZiel = false;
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
  /* Handy: Das Band ist das Fenster der Punkte. Ausgeströmt wird erst, wenn es oben klebt: dann liegen lo und Band direkt
     untereinander, der kurze Weg aus der Marke ist zu sehen und führt über keinen Text. */
  function bandKlebt() { var r = platz.getBoundingClientRect(); return r.top <= 2 && r.bottom > r.height * .6; }
  function gesichtGroesse() { return schmal() ? 30 : 36; }
  function zielRahmen() {
    var l = logoRahmen(), m = marke.getBoundingClientRect(), d = gesichtGroesse(), lueck = parseFloat(getComputedStyle(marke).columnGap) || 11;
    return { x: l.right + lueck + d / 2, y: m.top + m.height / 2, w: d, h: d };
  }
  function klassen(liste, an) { liste.forEach(function (k) { html.classList.toggle(k, an); }); }
  function flugWeg() { if (flug) { flug.el.remove(); flug = null; } }
  function feder() { avatar.classList.remove('feder'); void avatar.offsetWidth; avatar.classList.add('feder'); }
  function fangen() { var b = PK.logoBild(); if (b) { b.classList.remove('pk-c-faengt'); void b.offsetWidth; b.classList.add('pk-c-faengt'); setTimeout(function () { b.classList.remove('pk-c-faengt'); }, 450); } }
  /* Ein Flug zwischen einer Karte (Hero oder Schluss) und dem Gesicht in der Marke. vonKarte: Karte → Gesicht, sonst Gesicht → Karte.
     Die großen Flüge (Hero → lo, lo → Schluss-Karte) dauern 850 ms (Handy 700), die Rückwege 750 ms (Handy 600). */
  function neuerFlug(welche, vonKarte, jetzt) {
    flugWeg();
    var el = document.createElement('div'); el.className = 'pk-c-flug'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<img src="' + FOTO + '" alt="">'; document.body.appendChild(el);
    var amEnde = welche === 'ende', kt = amEnde ? karteEnde : karte, gross = vonKarte !== amEnde;
    flug = { ende: amEnde, vonKarte: vonKarte, karte: kt, t0: jetzt, dauer: gross ? (schmal() ? 700 : 850) : (schmal() ? 600 : 750), el: el, bild: el.firstChild, k: vonKarte ? kartenTeil(kt) : null };
    fliege(jetzt);
  }
  /* Karte und ihr sichtbarer Teil im Fenster (beim Start von der Karte einmal gemessen, beim Flug in die Karte laufend) */
  function kartenTeil(el) {
    var k = (el || karte).getBoundingClientRect(), vt = Math.max(k.top, 0);
    return { left: k.left, top: k.top, width: k.width, height: k.height, vt: vt, vh: Math.min(k.bottom, window.innerHeight) - vt };
  }
  /* Zwischen Karte (z = 0) und Gesicht (z = 1): Größe, Ecken, Ausschnitt; die Lage folgt einer quadratischen Kurve (an der Karte senkrecht,
     am Gesicht waagerecht). Beim Flug in eine Karte läuft alles rückwärts: erst gleitet das Gesicht oben entlang, dann wächst es in die Karte. */
  function fliege(jetzt) {
    var t = klemme((jetzt - flug.t0) / flug.dauer), e, z;
    if (flug.vonKarte) { e = ORT(t); z = GROESSE(Math.min(1, t / .65)); } else { e = 1 - ORT(t); z = GROESSE(Math.min(1, (1 - t) / .65)); }
    /* Karten-Ende ist der sichtbare Teil der Karte, mit genau dem Bildausschnitt, den man dort sieht */
    var k = flug.k || kartenTeil(flug.karte), vt = k.vt, vhoch = Math.max(1, k.vh), a = zielRahmen(), d = a.w;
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
    if (flug.ende) {
      /* Schluss → Marke: Feld, lo und Name blenden im letzten Teil des Flugs ein (350 ms), so kommen Marke und Gesicht zusammen an */
      if (flug.vonKarte && t >= .55) html.classList.remove('pk-c-am-ende');
    } else {
      /* Hero: Der Platz fürs Gesicht öffnet sich im Flug; dunkles Feld und Name kommen erst mit der Landung (kein halb leeres Feld) */
      if (flug.vonKarte) { if (t >= .35) html.classList.add('pk-c-auf'); }
      else if (t >= .15) html.classList.remove('pk-c-auf');
      if (!flug.vonKarte && schmal() && t >= .45) {   /* die Marke gleitet an ihren Platz im Kopf zurück (oder mit ihm hinaus) und folgt ihm */
        html.classList.add('pk-c-geht'); html.style.setProperty('--pk-mt', Math.round(mtBasis - window.scrollY) + 'px');
      }
    }
    if (t >= 1) {
      if (flug.ende) endeLanden();
      else if (flug.vonKarte) landen(jetzt);
      else { flugWeg(); html.classList.remove('pk-c-weg'); zst = 'oben'; festSetzen(); }
    }
  }
  function landen(jetzt) {
    flugWeg(); klassen(['pk-c-auf', 'pk-c-hinter', 'pk-c-gelandet'], true);
    zst = 'gelandet'; landZeit = jetzt; feder(); fangen();
    punkteNachLandung(jetzt, true);
  }
  /* Nach der Landung im lo: Das Ausströmen gibt es einmal je Besuch (es startet, sobald die Bühne zu sehen ist). Sonst stehen die Punkte
     sofort in ihrer Form und blenden in 300 ms ein. */
  function punkteNachLandung(jetzt, strom) {
    if (strom && PK.einmal('strom', true)) { freigegeben = false; MODE.fill(0); return; }
    allesAufsZiel(); einblenden(jetzt);
  }
  /* strom: Die Punkte strömen trotzdem aus, sobald ihre Bühne zu sehen ist (schnell gescrollt, Ausströmen noch nicht gezeigt);
     sonst stehen sie gleich am Ziel (Neuladen mitten auf der Seite, Sprunglink) */
  function sofortGelandet(jetzt, strom) {
    flugWeg(); klassen(['pk-c-weg', 'pk-c-auf', 'pk-c-hinter', 'pk-c-gelandet'], true);
    zst = 'gelandet'; festSetzen(); html.classList.remove('pk-c-kommt');
    landZeit = jetzt; punkteNachLandung(jetzt, strom);
  }
  function sofortOben() {
    flugWeg(); klassen(['pk-c-weg', 'pk-c-auf', 'pk-c-hinter', 'pk-c-gelandet'], false); endeSofort(false);
    zst = 'oben'; freigegeben = false; MODE.fill(0); festSetzen();
  }
  /* Schluss: Gesicht in der großen Karte (an) oder in der Marke (aus), ohne Flug. sofort: lange Sprünge (Ende, Pos1), die Marke
     verschwindet bzw. erscheint dann ohne Überblenden (sonst läge sie kurz halb durchsichtig auf der Überschrift) */
  function endeSofort(an, sofort) {
    if (flug && flug.ende) flugWeg();
    ende = an ? 'da' : 'aus';
    if (sofort) ohneUebergang(marke);
    klassen(['pk-c-am-ende', 'pk-c-gesicht-fort', 'pk-c-karte-da', 'pk-c-kehrt'], an);
  }
  function ohneUebergang(el) {
    el.style.transition = 'none'; void el.offsetWidth;
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.style.transition = ''; }); });
  }
  /* pk-c-kehrt: Feld und Name der Marke ruhen, solange das Gesicht zwischen Marke und Schluss-Karte unterwegs ist. So fliegt das Gesicht
     nie über den Namen; beim Rückflug kommen Feld, Name und Gesicht zusammen an (wie beim Sprung am Anfang). */
  function endeFliegen(hin, jetzt) {
    ende = hin ? 'hin' : 'zurueck';
    html.classList.add('pk-c-kehrt');
    if (hin) klassen(['pk-c-am-ende', 'pk-c-gesicht-fort'], true);   /* das Gesicht verlässt die Marke, die Marke blendet aus */
    else html.classList.remove('pk-c-karte-da');                    /* die Karte wird leer; das lo blendet gegen Ende des Flugs ein */
    neuerFlug('ende', !hin, jetzt);
  }
  function endeLanden() {
    var hin = !flug.vonKarte; flugWeg();
    if (hin) { ende = 'da'; html.classList.add('pk-c-karte-da'); }
    else { ende = 'aus'; klassen(['pk-c-am-ende', 'pk-c-gesicht-fort', 'pk-c-kehrt'], false); feder(); fangen(); }
  }
  /* Wann springt das Foto? Computer: ab 100 px Scrollen, zurück unter 24 px. Handy: Das Foto steht dort über dem Text; es springt,
     solange es noch gut zu einem Drittel zu sehen ist (der Sprung ist zu sehen, oben bleibt kein großes Loch), zurück mit 60 px Abstand. */
  function heldStand(vh) {
    if (!schmal()) { var y = window.scrollY; return y > 100 ? 1 : y < 24 ? -1 : 0; }
    var k = karte.getBoundingClientRect(), grenze = k.height * .38;
    return k.bottom < grenze ? 1 : k.bottom > grenze + 60 ? -1 : 0;
  }
  /* Schluss: halb zu sehen (Oberkante unter 50 %) → Gesicht in die Karte; Oberkante wieder über 65 % → zurück in die Marke.
     Handy: Dort steht die Karte oben im Schluss; das Gesicht fliegt schon, wenn sie gut zu einem Drittel zu sehen ist (Oberkante unter 70 %,
     zurück über 85 %), sonst stünde lange ein großer leerer Kartenplatz im Bild. */
  function endeStand(vh) {
    var t = schluss.getBoundingClientRect().top, hin = schmal() ? .7 : .5, weg = schmal() ? .85 : .65;
    return t < vh * hin ? 1 : t > vh * weg ? -1 : 0;
  }
  var heimZahl = 0;
  var letzteSzene = null;
  /* Rückweg an den Seitenanfang: Beim ersten Mal spult sich das Band rückwärts ins lo auf (zuletzt gezeichnet, zuerst daheim), danach
     blenden die Punkte nur aus; das Foto fliegt immer zurück. */
  function zurueck(jetzt) {
    zst = 'zurueck'; rueckZeit = jetzt; freigegeben = false; heimZahl = 0;
    if (ende !== 'aus') endeSofort(false);
    var n, oben = -40, unten = H + 40;
    if (schmal()) { var br = platz.getBoundingClientRect(); oben = Math.max(oben, br.top); unten = Math.min(unten, br.bottom); }   /* am Handy ist nur das Band zu sehen */
    if (PK.einmal('heim', true)) {
      if (letzteSzene) zeichenrichtung(letzteSzene);
      for (n = 0; n < N; n++) {
        var drin = X[n] > -40 && X[n] < W + 40 && Y[n] > oben && Y[n] < unten;   /* nur sichtbare Punkte fliegen heim, die übrigen parken gleich */
        if (drin && VIS[n] > .05 && (MODE[n] === 2 || (MODE[n] === 1 && jetzt >= S0[n]))) { MODE[n] = 3; BX[n] = X[n]; BY[n] = Y[n]; BF[n] = VIS[n]; S0[n] = jetzt + (1 - LT[n]) * 220; heimZahl++; }
        else if (MODE[n] !== 3) MODE[n] = 0;
      }
      if (heimZahl) PK.einmal('heim');
    } else {
      for (n = 0; n < N; n++) { if (MODE[n] === 1) { if (jetzt >= S0[n]) { MODE[n] = 2; VX[n] = VY[n] = 0; } else MODE[n] = 0; } else if (MODE[n] > 2) MODE[n] = 0; }
      ausblenden(jetzt);
    }
  }

  /* ---------------------------------------------------------------- Die Schleife */
  var wach = false, letzt = 0, akku = 0, letzterY = window.scrollY, letzterScroll = -1e9, letzterReiz = 0, maus = { x: -9999, y: -9999 };
  var zeig = { a: 0, b: 0, t: 0 }, snap = null, schnellAn = null, vLetzt = 1;
  function reiz() { letzterReiz = performance.now(); wecken(); }
  function wecken() { if (!wach && modus === 'buehne' && !document.hidden) { wach = true; letzt = performance.now(); requestAnimationFrame(bild); } }
  function schnellZeigen(an) {
    if (an === schnellAn) return; schnellAn = an;
    schnell.classList.toggle('da', an); schnell.setAttribute('aria-hidden', an ? 'false' : 'true'); schnell.tabIndex = an ? 0 : -1;
  }
  var heldKnoepfe = heldText && heldText.querySelector('.knopfzeile');
  function heldKnoepfeSichtbar(vh) { if (!heldKnoepfe) return false; var r = heldKnoepfe.getBoundingClientRect(); return r.top < vh && r.bottom > 70; }
  /* Fester Knopf: weg, sobald die Zeile „Referenzen ansehen“ ins Fenster kommt (er läge sonst auf ihrem Link und danach auf Unterschrift
     und Foto); am Handy erst ab Abschnitt 02, davor sind die Zeilen der Betriebsarten selbst die Wege */
  var refZeile = $('.pk-c-ref') || schluss;
  function schnellErlaubt(vh) { return refZeile.getBoundingClientRect().top >= vh - 4 && (!schmal() || bauBlock.getBoundingClientRect().top < vh); }

  /* ---------------------------------------------------------------- Text unter der festen Marke
     Behälter der linken Spalte, die oben unter der Marke durchlaufen, blenden Zeile für Zeile weich aus (ganz durchsichtig bis 4 px unter
     der Unterkante der Marke, deckend 50 px darunter; so bleibt neben und auf Höhe der Marke kein halber Wortrest stehen). Neu gesetzt
     wird nur, solange ein Behälter diese Zone berührt. Am Handy deckt das klebende Band die Bühnen-Texte ohnehin ab; sitzt das Gesicht
     in der Schluss-Karte, ist die Marke weg und nichts wird ausgeblendet. */
  var maskTeile = [heldText].concat(bloecke, $$('.pk-c-pause .w, .pk-c-schluss-text')).filter(Boolean).map(function (el) { return { el: el, wert: '', buehne: bloecke.indexOf(el) >= 0 }; });
  function maskeSetzen(m, wert) { if (wert !== m.wert) { m.wert = wert; m.el.style.webkitMaskImage = m.el.style.maskImage = wert; } }
  function masken() {
    var an = modus === 'buehne' && html.classList.contains('pk-c-fest') && ende !== 'da', mb = 0, zone = 0, bandDeckt = false;
    if (an) {
      mb = marke.getBoundingClientRect().bottom; zone = mb + 50;
      if (schmal()) { var br = platz.getBoundingClientRect(); bandDeckt = br.top <= 0 && br.bottom >= zone; }
    }
    maskTeile.forEach(function (m) {
      if (!an || (m.buehne && bandDeckt)) { maskeSetzen(m, ''); return; }
      var r = m.el.getBoundingClientRect();
      if (r.top >= zone || r.bottom <= 0) { maskeSetzen(m, ''); return; }
      maskeSetzen(m, 'linear-gradient(to bottom,transparent ' + Math.round(mb + 4 - r.top) + 'px,#000 ' + Math.round(zone - r.top) + 'px)');
    });
  }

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
  var SF = { an: false, t0: 0 }, schlussTeile = $$('.pk-c-schluss h2, .pk-c-schluss .pk-c-satz, .pk-c-sign');
  function schreibflugStarten(jetzt) {
    SF.an = true; SF.t0 = jetzt;
    var rechts = 0, n;
    schlussTeile.forEach(function (e) { var r = e.getBoundingClientRect(); if (r.right > rechts) rechts = r.right; });
    var gx = (rechts + karteEnde.getBoundingClientRect().left) / 2;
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
    var hs = heldStand(vh), es = endeStand(vh);
    /* lange Sprünge (Neuladen, Sprunglink, Ende-Taste): kein Chaos und kein Flug, direkt in den passenden Zustand */
    if (Math.abs(sy - letzterY) > vh * 1.5) {
      if (hs > 0) { if (zst !== 'gelandet') sofortGelandet(jetzt, false); else allesAufsZiel(); endeSofort(es > 0, true); }
      else if (hs < 0 && zst !== 'oben') sofortOben();
    }
    /* sehr schnelles Scrollen (Pos1/Ende, Wischen): kein neuer Flug, ein laufender landet sofort, und die freien Punkte stehen in diesem
       Bild gleich in ihrer Form (sonst zöge die Feder sie während des Sprungs kurz als lose Wolke hinterher) */
    var eilig = Math.abs(sy - letzterY) > vh * .3;
    letzterY = sy;
    if (eilig) aufsZiel = true;
    if (eilig && flug) { flug.t0 = -1e9; fliege(jetzt); }
    if (zst === 'oben' && hs > 0) {
      if (eilig || kartenTeil().vh < 40) { sofortGelandet(jetzt, true); feder(); }
      else { zst = 'hin'; festSetzen(); html.classList.add('pk-c-weg'); neuerFlug('held', true, jetzt); }
    }
    else if (zst === 'gelandet' && hs < 0) { if (eilig) sofortOben(); else zurueck(jetzt); }
    if (zst === 'zurueck' && !flug && jetzt >= rueckZeit + (heimZahl ? 300 : 0)) { klassen(['pk-c-gelandet', 'pk-c-hinter'], false); neuerFlug('held', false, jetzt); }
    /* Schluss: Spiegel des Anfangs (nur wenn das Gesicht in der Marke sitzt bzw. in der Karte, kein anderer Flug läuft) */
    if (zst === 'gelandet' && !flug) {
      if (ende === 'aus' && es > 0) { if (eilig || kartenTeil(karteEnde).vh < 40) endeSofort(true, eilig); else endeFliegen(true, jetzt); }
      else if (ende === 'da' && es < 0) { if (eilig || kartenTeil(karteEnde).vh < 40) endeSofort(false, eilig); else endeFliegen(false, jetzt); }
    }
    if (flug) { fliege(jetzt); laeuft = true; }
    /* Text unter der Marke weich ausblenden; fester Knopf nach der Landung */
    masken();
    schnellZeigen(zst === 'gelandet' && !heldKnoepfeSichtbar(vh) && schnellErlaubt(vh));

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
      var A = szene(zeig.a, pr), B = szene(zeig.b, pr), t = zeig.t, wSzene = 4 * t * (1 - t) * (zeig.a === 2 && zeig.b === 3 ? .35 : 1);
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
      /* Freigabe: 150 ms nach der Landung, sobald die Bühne zu sehen ist (am Handy: sobald das Band oben klebt) und nicht gerade daran
         vorbeigewischt wird; einmal je Besuch strömen die Punkte in Schreibrichtung über 600 ms aus (je Punkt 1,06–1,14 s Flug), sonst
         stehen sie gleich in der Form. Am Handy ist der Weg aus dem lo ins Band kurz: 450 ms Freigabe, 0,76–0,84 s Flug, so ist das
         Band gleich nach dem Ankleben zu sehen. */
      if (zst === 'gelandet' && !freigegeben && !eilig && jetzt >= landZeit + 150 && (schmal() ? bandKlebt() : pr.top < vh && pr.bottom > 0)) {
        freigegeben = true;
        if (PK.einmal('strom')) {
          zeichenrichtung(t < .5 ? A : B);
          var frei = schmal() ? 450 : 600, flugZeit = schmal() ? 760 : 1060;
          for (n = 0; n < N; n++) { MODE[n] = 1; S0[n] = jetzt + LT[n] * frei; DUR[n] = flugZeit + R1[n] * 80; VIS[n] = 0; }
          blende.t0 = -1e9; blende.ziel = 1;
        } else { allesAufsZiel(); einblenden(jetzt); }
      }
      /* Deckkraft der freien Punkte (Ein- oder Ausblenden); ist das Ausblenden fertig, parken sie wieder im lo */
      var bAlter = jetzt - blende.t0, bw = blende.ziel ? klemme(bAlter / 300) : 1 - klemme(bAlter / 300);
      if (bAlter < 300) laeuft = true;
      else if (!blende.ziel) { for (n = 0; n < N; n++) if (MODE[n] === 2) MODE[n] = 0; blende.t0 = -1e9; blende.ziel = 1; bw = 1; }
      var zeit = jetzt / 1000, amp = .6 * klemme((letzterReiz + 2600 - jetzt) / 1000), mx = maus.x, my = maus.y, aufsZielN = false;
      /* Punkte werden auf den ersten SICHT px ab dem lo eingeblendet (sonst ein Klumpen am Logo); am Handy ist der Weg kurz, dort 40 px,
         damit man sofort sieht, dass das Band aus dem lo kommt */
      var SICHT = schmal() ? 40 : 90;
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
          var v3 = klemme(Math.sqrt((OX - hx) * (OX - hx) + (OY - hy) * (OY - hy)) / SICHT);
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
            var v1 = klemme(Math.sqrt((OX - hx) * (OX - hx) + (OY - hy) * (OY - hy)) / SICHT);
            VIS[n] = v1; SZF[n] = .6 + .4 * v1;
            continue;
          }
        }
        /* frei: Atmen und Maus verschieben nur das Ziel; die Feder rechnet unten mit festem Zeitschritt */
        if (amp > 0) { tx += Math.cos(PH[n] + zeit * .8) * amp; ty += Math.sin(PH[n] * 1.7 + zeit * .9) * amp; }
        var dx = tx - mx, dy = ty - my, dd = dx * dx + dy * dy;
        if (dd < 12100) { var dl = Math.sqrt(dd) + .001, f = 18 * (1 - dl / 110) * (1 - dl / 110) / dl; tx += dx * f; ty += dy * f; }
        if (aufsZiel || aufsZielN) { X[n] = tx; Y[n] = ty; VX[n] = VY[n] = 0; aufsZielN = false; }
        ZX[n] = tx; ZY[n] = ty; VIS[n] = bw; SZF[n] = 1;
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
  var SZ = [{}, {}, {}, {}];
  function szene(i, pr) {   /* je Szene ein festes Objekt (kein neues je Bild); 0 Website-Fenster, 1 Betriebsart, 2 Bau-Stufe, 3 fertiger Entwurf */
    var o = SZ[i], m = i === 1 ? artMorph : i === 2 ? bauMorph : null;
    o.cx = pr.left + pr.width / 2; o.cy = pr.top + pr.height / 2; o.s = Math.min(pr.width, pr.height) * .9;
    o.f = m ? m.akt : i === 0 ? BAU[1] : VOLL; o.m = m; o.w = m ? m.w : 0;
    return o;
  }
  /* Zeichnen in wenigen Deckkraft-Stufen (globalAlpha nicht je Punkt); unsichtbare Punkte und Punkte außerhalb werden übersprungen.
     Am Handy stehen die Formen nur im Band. Ausströmende Punkte sind nach oben nicht beschnitten: Man sieht den ganzen Weg aus dem lo
     in der Marke (unten endet auch ihr Weg an der Kante des Bandes). Heimfliegende Punkte bleiben im Band, damit nie ein Schwarm über
     den Hero-Text fliegt. */
  function zeichne() {
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    var n, k, L, fo = -1e9, fu = 1e9, fw = 0;
    if (schmal()) { var br = platz.getBoundingClientRect(); fo = br.top; fu = br.bottom; fw = br.top > 2 ? 70 : 0; }
    for (k = 0; k < 11; k++) CNT[k] = 0;
    for (n = 0; n < N; n++) {
      var a = VIS[n] * AL[n], x = X[n], y = Y[n];
      if (MODE[n] === 1) { if (y > fu) a = 0; }
      else if (y < fo || y > fu) a = 0; else if (fw) a *= klemme((y - fo) / fw);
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
      maskTeile.forEach(function (m) { maskeSetzen(m, ''); });
      if (g) g.clearRect(0, 0, W, H);
      still.schluessel = ''; stillZeigen(); stillSchnell();
      if (signSicht) signStarten();
    } else {
      still.c.forEach(function (c) { c.classList.remove('an'); }); still.schluessel = '';
      markeMessen(); wolkeAnlegen();
      letzterY = window.scrollY;
      var jetzt = performance.now(), vh = window.innerHeight;
      if (heldStand(vh) > 0) { sofortGelandet(jetzt, false); endeSofort(endeStand(vh) > 0); } else sofortOben();
      reiz();
    }
  }
  function stillSchnell() { var vh = window.innerHeight; schnellZeigen(window.scrollY > vh * .6 && !heldKnoepfeSichtbar(vh) && schnellErlaubt(vh)); }

  window.addEventListener('scroll', function () {
    letzterScroll = performance.now();
    if (schmal()) artMitte();
    if (modus === 'still') { stillZeigen(); stillSchnell(); } else reiz();
  }, { passive: true });
  var breite = window.innerWidth;
  window.addEventListener('resize', function () {
    if (window.innerWidth === breite) { reiz(); return; }   /* nur die iOS-Leiste: nichts neu anlegen */
    breite = window.innerWidth;
    if (modus === 'buehne') {
      if (flug) flug.t0 = -1e9;   /* ein laufender Flug landet sofort (seine Startlage stimmt nicht mehr) */
      markeMessen(); wolkeAnlegen(); if (zst === 'gelandet' && freigegeben) allesAufsZiel(); reiz();
    }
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
    if (modus === 'buehne') { if (flug) flug.t0 = -1e9; markeMessen(); wolkeAnlegen(); if (zst === 'gelandet' && freigegeben) allesAufsZiel(); reiz(); } else { still.schluessel = ''; stillZeigen(); }
  }).observe(html, { attributes: true, attributeFilter: ['class'] });

  modusSetzen();
  PK.kopfLogo();
})();
