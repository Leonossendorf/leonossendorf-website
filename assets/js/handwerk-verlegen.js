/* handwerk-verlegen.js: Station Verlegeplaner für Fliesen und Pflaster (Daedalus, Stationsbau 08.12.2026; Neubau Schauraum Helfer B, 09.12.2026).
   Neu 09.12.: „Mein Vorschlag“ nur noch über den Rahmen (genau einmal, fest an der Option, positiv begründet), Beispielpreis mit Material
   und Aufschlüsselung, helles Anfrage-Blatt neben dem Planer, das sich mit jeder Antwort füllt. Keine blauen Linien mehr.
   Ohne three.js: Blick von oben als Canvas in der Bühne, maßstäblich, mit Fugen, Randstücke schraffiert, Maßlinien.
   Ablauf: Schaustand (Fliesen 30 x 60 cm im Drittelverband auf 4,00 x 3,00 m) -> „Selbst planen“ -> alles wird helle Risslinie ->
   F1 Was wird verlegt? F2 Wie groß ist die Fläche? F3 Welches Format? F4 Welches Muster? -> Zettel mit Verlegeplan und Stückzahl.
   Gerechnet wird wirklich: Jede Platte wird von der Mitte aus gelegt und an der Fläche beschnitten. Ganze Platten und Randstücke
   werden gezählt, jedes Randstück zählt als ganze Platte, dazu 5 % Reserve (üblicher Zuschlag). Beim Musterwechsel legen sich die
   Platten von der Mitte aus neu (Bewegung aus: sofort). Tipp auf eine Platte zeigt ihr Zuschnittmaß. */
(function () {
  'use strict';

  var NB = ' ';
  /* Formate je Belag. Werte a, b, c bleiben beim Wechsel des Belags gleich, a ist immer der Vorschlag. Maße in mm: w quer (Breite), h längs. */
  var FORMATE = {
    fliesen: { a: { w: 600, h: 300, text: '30 × 60 cm' }, b: { w: 600, h: 600, text: '60 × 60 cm' }, c: { w: 1200, h: 200, text: '20 × 120 cm' } },
    pflaster: { a: { w: 200, h: 100, text: '20 × 10 cm' }, b: { w: 300, h: 200, text: '30 × 20 cm' }, c: { w: 400, h: 400, text: '40 × 40 cm' } }
  };
  /* Fugenbreite und Beispielpreise (netto je m²). Eigene, frei gewählte Beispielwerte, kein Wert aus einem Kundenprojekt.
     verlegen: Arbeit je m², material: Platten je m² (mit Reserve), neben: Kleber und Fugenmörtel bzw. Unterbau aus Schotter und Splitt. */
  var BELAG = {
    fliesen: { name: 'Fliesen innen', fuge: 3, einzeln: 'Fliese', viele: 'Fliesen', verlegen: 64, material: 38, neben: 9, nebenText: 'Kleber, Fugenmörtel, Abdichtung an den Rändern', fuge_farbe: '#8e877b', farbe: [228, 219, 202] },
    pflaster: { name: 'Pflaster außen', fuge: 4, einzeln: 'Stein', viele: 'Steine', verlegen: 52, material: 29, neben: 26, nebenText: 'Unterbau aus Schotter und Splitt, verdichtet', fuge_farbe: '#d9cba6', farbe: [168, 150, 126] }
  };
  var RAND_JE_M = 24;          // Pflaster: Randeinfassung je laufendem Meter (Beispiel)
  var FORMAT_GRUND = { fliesen: 'Das gängigste Format: wirkt ruhig, passt in fast jeden Raum und ist schnell zu bekommen.',
    pflaster: 'Der klassische Pflasterstein: lässt sich in jedem Muster legen und trägt auch Autos.' };
  var FISCH_AUFSCHLAG = 0.3;   // Beispiel: Fischgrät braucht mehr Schnitte, also mehr Arbeitszeit
  var RESERVE = 0.05;          // üblicher Zuschlag für Bruch und spätere Reparaturen (Faustregel)
  var SCHAU = { material: 'fliesen', flaeche: { b: 4, l: 3 }, format: 'a', muster: 'drittel' };

  var SVG_FLIESE = '<svg viewBox="0 0 48 36"><path d="M4 6h40v24H4zM24 6v24M4 18h40"/></svg>';
  var SVG_PFLASTER = '<svg viewBox="0 0 48 36"><path d="M4 6h40v24H4zM4 14h40M4 22h40M14 6v8M30 6v8M22 14v8M38 14v8M8 22v8M26 22v8"/></svg>';
  var SVG_KREUZ = '<svg viewBox="0 0 48 36"><path d="M4 6h40v24H4zM4 14h40M4 22h40M17 6v24M30 6v24"/></svg>';
  var SVG_DRITTEL = '<svg viewBox="0 0 48 36"><path d="M4 6h40v24H4zM4 14h40M4 22h40M18 6v8M32 6v8M9 14v8M23 14v8M37 14v8M13 22v8M27 22v8M41 22v8"/></svg>';
  var SVG_FISCH = '<svg viewBox="0 0 48 36"><path d="M4 6h40v24H4zM8 10l8 8-8 8M16 10l8 8-8 8M24 10l8 8-8 8M32 10l8 8-8 8"/></svg>';
  var SVG_FORMAT = { a: '<svg viewBox="0 0 48 36"><path d="M8 12h32v14H8z"/></svg>', b: '<svg viewBox="0 0 48 36"><path d="M14 6h22v22H14z"/></svg>', c: '<svg viewBox="0 0 48 36"><path d="M2 15h44v7H2z"/></svg>' };
  var MUSTER = [
    { wert: 'kreuz', text: 'Kreuzfuge', bild: SVG_KREUZ },
    { wert: 'drittel', text: 'Drittelverband', bild: SVG_DRITTEL },
    { wert: 'fisch', text: 'Fischgrät', bild: SVG_FISCH }
  ];
  function musterName(w) { for (var i = 0; i < MUSTER.length; i++) if (MUSTER[i].wert === w) return MUSTER[i].text; return ''; }
  function formatOptionen(mat) {
    return ['a', 'b', 'c'].map(function (k) { return { wert: k, text: FORMATE[mat][k].text, bild: SVG_FORMAT[k] }; });
  }
  function quadratisch(f) { return f.w === f.h; }
  function musterVorschlag(mat, f) {
    if (quadratisch(f)) return { wert: 'kreuz', satz: 'Quadratische Platten wirken in geraden Reihen ruhig und großzügig.' };
    if (mat === 'pflaster') return { wert: 'fisch', satz: 'Die Steine verkeilen sich gegenseitig: Das Pflaster hält auch, wenn Autos darüber fahren.' };
    return { wert: 'drittel', satz: 'Lange Fliesen liegen so besonders eben, und der Boden wirkt ruhig.' };
  }
  function musterOptionen(f) { return MUSTER.filter(function (o) { return !(quadratisch(f) && o.wert === 'fisch'); }); }

  /* ---------------------------------------------------------------- Verlegen (Rechnung in mm)
     Liefert alle Platten, die die Fläche berühren: { x, y, w, h (ganze Platte), cx, cy, cw, ch (sichtbarer Teil), ganz, d (Abstand zur Mitte 0..1) } */
  function verlegen(W, H, f, fuge, muster) {
    var pw = f.w + fuge, ph = f.h + fuge, cx = W / 2, cy = H / 2, roh = [];
    // Kreuzfuge und Drittelverband: je Richtung entweder eine Platte oder eine Fuge in der Mitte, je nachdem, welches Randstück breiter bleibt
    function anfang(laenge, p, plattenMass) {
      var mitte = laenge / 2, a = mitte - plattenMass / 2 - fuge / 2, b = mitte - p;   // a: Platte mittig, b: Fuge mittig
      function rest(s) { var r = ((s % p) + p) % p; return r < 1 ? p : r; }   // Breite des Randstücks an der Kante
      return rest(a) >= rest(b) ? a : b;
    }
    if (muster === 'fisch') {
      var L = pw, B = ph, n = Math.ceil((W + H) / B) + 4, m = Math.ceil((W + H) / L) + 4;
      for (var j = -m; j <= m; j++) for (var k = -n; k <= n; k++) {
        var ox = cx + j * L + k * B, oy = cy - j * L + k * B;
        roh.push([ox, oy, L, B]); roh.push([ox, oy + B, B, L]);
      }
    } else {
      var x0 = anfang(W, pw, f.w), y0 = anfang(H, ph, f.h);
      var zeilen = Math.ceil(H / ph) + 3, spalten = Math.ceil(W / pw) + 3;
      for (var r = -zeilen; r <= zeilen; r++) {
        var y = y0 + r * ph, versatz = muster === 'drittel' ? (((r % 3) + 3) % 3) * pw / 3 : 0;
        for (var s = -spalten; s <= spalten; s++) roh.push([x0 + versatz + s * pw, y, pw, ph]);
      }
    }
    var platten = [], dmax = Math.sqrt(cx * cx + cy * cy) || 1;
    roh.forEach(function (z) {
      var x = z[0] + fuge / 2, y = z[1] + fuge / 2, w = z[2] - fuge, h = z[3] - fuge;
      var ax = Math.max(0, x), ay = Math.max(0, y), bx = Math.min(W, x + w), by = Math.min(H, y + h);
      var cw = bx - ax, ch = by - ay;
      if (cw < 5 || ch < 5) return;   // schmaler als 5 mm: das füllt die Fuge
      var ganz = cw >= w - 0.5 && ch >= h - 0.5, mx = ax + cw / 2 - cx, my = ay + ch / 2 - cy;
      platten.push({ x: x, y: y, w: w, h: h, cx: ax, cy: ay, cw: cw, ch: ch, ganz: ganz, d: Math.sqrt(mx * mx + my * my) / dmax });
    });
    return platten;
  }
  function zaehle(platten) {
    var g = 0, r = 0, kleinst = Infinity;
    platten.forEach(function (p) { if (p.ganz) g++; else { r++; kleinst = Math.min(kleinst, Math.min(p.cw, p.ch)); } });
    var zus = g + r, res = Math.ceil(zus * RESERVE);
    return { ganz: g, rand: r, zusammen: zus, reserve: res, bestellen: zus + res, kleinst: kleinst };
  }
  function cm(mm) { var v = Math.round(mm / 5) / 2; return HW.zahlText(v, v % 1 ? 1 : 0); }

  HW.station('verlegen', function (el, HW) {
    var bue = el.querySelector('[data-hw-buehne]');
    var zahl = HW.zahl(el.querySelector('[data-hw-zahl]'));
    var z = { material: SCHAU.material, b: SCHAU.flaeche.b, l: SCHAU.flaeche.l, format: SCHAU.format, muster: SCHAU.muster };
    var offen = {}, jetzt = null, musterSelbst = false, gewaehlt = null, platten = [], anim = null, raf = 0;

    /* Leinwand über das Standbild legen */
    var cv = document.createElement('canvas');
    cv.setAttribute('role', 'img');
    bue.insertBefore(cv, bue.querySelector('.hw-zahl'));
    var bild = bue.querySelector('.hw-standbild'); if (bild) bild.style.display = 'none';
    var tipp = bue.querySelector('.hw-buehne-tipp'); if (tipp) tipp.textContent = 'Tipp auf eine Platte: Maß des Zuschnitts.';
    var ctx = cv.getContext('2d');

    function format() { return FORMATE[z.material][z.format]; }
    function belag() { return BELAG[z.material]; }
    function neuRechnen() { platten = verlegen(z.b * 1000, z.l * 1000, format(), belag().fuge, z.muster); gewaehlt = null; }
    function stueckName(n) {
      var f = format(), mat = z.material;
      if (mat === 'pflaster' && quadratisch(f)) return n === 1 ? 'Platte' : 'Platten';
      return n === 1 ? belag().einzeln : belag().viele;
    }

    /* ---------- Farben aus dem CSS (stimmen hell, dunkel, Kontrast) */
    var farbe = {};
    function farbenLesen() {
      var cs = getComputedStyle(el);
      function v(n, s) { var x = cs.getPropertyValue(n).trim(); return x || s; }
      farbe = { plan: v('--hw-f-plan', '#f1ede4'), text: v('--hw-f-text', '#f1ede4'), text2: v('--hw-f-text2', '#a5a199'), grund: v('--hw-f-grund', '#101113'), rot: v('--hw-f-signal', '#e9562d') };
    }
    farbenLesen();

    /* ---------- Zeichnen */
    var gross = { w: 0, h: 0, dpr: 1 }, lage = null;
    function messen() {
      var r = bue.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
      if (w !== gross.w || h !== gross.h || dpr !== gross.dpr) {
        gross = { w: w, h: h, dpr: dpr }; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      }
    }
    function randstein(s) { return Math.max(4, Math.min(10, 100 * (s || 0.1))); }
    function abstand() { return z.material === 'pflaster' && !offen.flaeche ? randstein(lage && lage.s) + 12 : 14; }
    function rand() {
      var zEl = bue.querySelector('.hw-zahl'), zh = zEl && !zEl.hidden ? zEl.offsetHeight : 0;
      var innen = zEl ? parseFloat(getComputedStyle(zEl).left) || 0 : 0;   // --hw-innen, als Pixel gerechnet
      var schmal = gross.w < 520;
      var a = abstand();   // Platz für Randstein und Maßlinie samt Zahl
      return { l: innen + a + (schmal ? 22 : 30), r: innen + (schmal ? 14 : 24), o: a + (schmal ? 24 : 30), u: Math.max(zh, 40) + (schmal ? 26 : 34) };
    }
    function ton(rgb, t, hell) { // leichte Unterschiede je Platte, wie bei echtem Material
      var k = 1 + (t - 0.5) * (z.material === 'pflaster' ? 0.13 : 0.05) + (hell || 0);
      return 'rgb(' + Math.round(Math.min(255, rgb[0] * k)) + ',' + Math.round(Math.min(255, rgb[1] * k)) + ',' + Math.round(Math.min(255, rgb[2] * k)) + ')';
    }
    function zufall(p) { var s = Math.sin(p.x * 12.9898 + p.y * 78.233) * 43758.5453; return s - Math.floor(s); }

    function zeichne(t) {
      messen();
      var c = ctx, W = z.b * 1000, H = z.l * 1000, rd = rand();
      var aw = gross.w - rd.l - rd.r, ah = gross.h - rd.o - rd.u;
      if (aw < 40 || ah < 40) return;
      var s = Math.min(aw / W, ah / H), fw = W * s, fh = H * s;
      var ox = Math.round(rd.l + (aw - fw) / 2), oy = Math.round(rd.o + Math.max(0, (ah - fh) / 2));
      lage = { s: s, ox: ox, oy: oy, fw: fw, fh: fh };
      c.setTransform(gross.dpr, 0, 0, gross.dpr, 0, 0);
      c.clearRect(0, 0, gross.w, gross.h);
      var b = belag(), plan = offen.format, fugeFest = !offen.material, kanteFest = !offen.flaeche, randFest = !offen.muster;
      var px = 1 / gross.dpr, zug = Math.max(0, (1 - b.fuge * s) / 2);   // Fuge mindestens 1 px breit sichtbar

      // Einfassung (Pflaster: Randstein) und Schatten unter der Fläche
      if (kanteFest && z.material === 'pflaster') {
        var rs = randstein(s);
        c.fillStyle = '#7f7c76'; c.fillRect(ox - rs, oy - rs, fw + 2 * rs, fh + 2 * rs);
      }
      if (fugeFest || !plan) {
        c.save(); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 26; c.shadowOffsetY = 12;
        c.fillStyle = b.fuge_farbe; c.fillRect(ox, oy, fw, fh); c.restore();
      }
      // Platten
      c.save(); c.beginPath(); c.rect(ox, oy, fw, fh); c.clip();
      var schraffur = [];
      platten.forEach(function (p) {
        var a = 1;
        if (t != null) { var start = p.d * 0.62; a = Math.max(0, Math.min(1, (t - start) / 0.38)); if (a <= 0) return; }
        var x = ox + p.x * s, y = oy + p.y * s, w = p.w * s, h = p.h * s;
        if (plan) {
          c.globalAlpha = a * (Math.min(w, h) < 14 ? 0.55 : 0.9); c.strokeStyle = farbe.plan; c.lineWidth = px;
          c.strokeRect(x + px / 2, y + px / 2, Math.max(px, w - px), Math.max(px, h - px));
        } else {
          x += zug; y += zug; w = Math.max(px, w - 2 * zug); h = Math.max(px, h - 2 * zug);
          var e = a < 1 ? (1 - a) * Math.min(w, h) * 0.18 : 0;
          c.globalAlpha = a;
          c.fillStyle = ton(b.farbe, zufall(p)); c.fillRect(x + e, y + e, Math.max(px, w - 2 * e), Math.max(px, h - 2 * e));
          if (w > 6 && h > 6) { // Lichtkante oben links, Schattenkante unten rechts
            c.fillStyle = 'rgba(255,255,255,' + (z.material === 'pflaster' ? .22 : .35) + ')'; c.fillRect(x + e, y + e, w - 2 * e, px); c.fillRect(x + e, y + e, px, h - 2 * e);
            c.fillStyle = 'rgba(0,0,0,' + (z.material === 'pflaster' ? .18 : .08) + ')'; c.fillRect(x + e, y + h - e - px, w - 2 * e, px); c.fillRect(x + w - e - px, y + e, px, h - 2 * e);
          }
          if (randFest && !p.ganz && a >= 1) schraffur.push(p);
        }
      });
      c.globalAlpha = 1;
      // Randstücke schraffiert (nur der sichtbare Teil)
      if (schraffur.length) {
        c.strokeStyle = z.material === 'pflaster' ? 'rgba(23,25,28,.42)' : 'rgba(23,25,28,.32)'; c.lineWidth = Math.max(px, 1);
        schraffur.forEach(function (p) {
          var x = ox + p.cx * s, y = oy + p.cy * s, w = p.cw * s, h = p.ch * s;
          c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.beginPath();
          for (var d = -h; d < w; d += 6) { c.moveTo(x + d, y + h); c.lineTo(x + d + h, y); }
          c.stroke(); c.restore();
        });
      }
      c.restore();
      // Kante der Fläche
      c.lineWidth = kanteFest ? 2 : 1.5; c.strokeStyle = kanteFest ? farbe.text : farbe.plan;
      c.strokeRect(ox, oy, fw, fh);
      // Gewählte Platte: rote Marke und ihr Maß
      if (gewaehlt && !plan) {
        var gx = ox + gewaehlt.cx * s, gy = oy + gewaehlt.cy * s, gw = gewaehlt.cw * s, gh = gewaehlt.ch * s;
        c.lineWidth = 2; c.strokeStyle = farbe.rot; c.strokeRect(gx, gy, gw, gh);
      }
      masslinien(c, ox, oy, fw, fh, s);
      etikett();
      cv.setAttribute('aria-label', beschreibung());
    }
    function masslinie(c, x1, y1, x2, y2, text, senk) {
      c.save(); c.strokeStyle = farbe.plan; c.fillStyle = farbe.plan; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
      [[x1, y1], [x2, y2]].forEach(function (q) { c.moveTo(q[0] - 4.5, q[1] + 4.5); c.lineTo(q[0] + 4.5, q[1] - 4.5); });
      c.stroke();
      c.font = '600 14px Archivo, Inter, sans-serif'; try { c.fontStretch = 'condensed'; } catch (e) {}
      c.textAlign = 'center'; c.textBaseline = 'bottom';
      if (senk) { c.translate(x1 - 7, (y1 + y2) / 2); c.rotate(-Math.PI / 2); c.fillText(text, 0, 0); }
      else c.fillText(text, (x1 + x2) / 2, y1 - 6);
      c.restore();
    }
    function masslinien(c, ox, oy, fw, fh, s) {
      var mitStein = jetzt === 'format' || jetzt === 'material';
      var abst = abstand();
      masslinie(c, ox, oy - abst, ox + fw, oy - abst, HW.meter(z.b), false);
      masslinie(c, ox - abst, oy, ox - abst, oy + fh, HW.meter(z.l), true);
      if (mitStein) { // dritte Maßlinie: eine Platte nahe der Mitte
        var f = format(), mitte = null, best = Infinity;
        platten.forEach(function (p) { if (p.ganz && p.w >= p.h && p.d < best) { best = p.d; mitte = p; } });
        if (mitte && mitte.w * s > 26) masslinie(c, ox + mitte.x * s, oy + mitte.y * s - 6, ox + (mitte.x + mitte.w) * s, oy + mitte.y * s - 6, cm(f.w) + NB + 'cm', false);
      }
    }
    /* Etikett der angetippten Platte (HTML, damit es scharf und vorlesbar ist) */
    var schild = document.createElement('p');
    schild.className = 'hw-st-verlegen-schild'; schild.setAttribute('aria-live', 'polite'); schild.hidden = true;
    bue.appendChild(schild);
    function etikett() {
      if (!gewaehlt || !lage || offen.format) { schild.hidden = true; return; }
      var p = gewaehlt, txt = p.ganz ? ganzText() + ', ' + format().text : 'Randstück, zugeschnitten auf ' + cm(Math.min(p.cw, p.ch)) + ' × ' + cm(Math.max(p.cw, p.ch)) + NB + 'cm';
      schild.textContent = txt; schild.hidden = false;
      var x = lage.ox + (p.cx + p.cw / 2) * lage.s, y = lage.oy + p.cy * lage.s;
      schild.style.left = Math.round(Math.max(8, Math.min(gross.w - 8, x))) + 'px';
      schild.style.top = Math.round(Math.max(4, y - 8)) + 'px';
    }
    function ganzText() { var e = stueckName(1); return (e === 'Stein' ? 'Ganzer ' : 'Ganze ') + e; }
    function beschreibung() {
      var n = zaehle(platten);
      return 'Verlegeplan von oben: ' + belag().name + ', Fläche ' + HW.meter(z.b) + ' mal ' + HW.meter(z.l) + ', Format ' + format().text + ', ' + musterName(z.muster) +
        '. ' + n.ganz + ' ganze ' + stueckName(2) + ' und ' + n.rand + ' Randstücke, die Randstücke sind schraffiert.';
    }

    /* Neu legen von der Mitte aus (einmal auf Handlung), Bewegung aus: sofort */
    function legen(mitBewegung) {
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      if (!mitBewegung || HW.ruhig() || offen.format) { anim = null; zeichne(null); return; }
      var t0 = performance.now(), dauer = 760;
      function schritt(jetztZeit) {
        var t = Math.min(1, (jetztZeit - t0) / dauer);
        zeichne(t < 1 ? 1 - Math.pow(1 - t, 2) : null);
        raf = t < 1 ? requestAnimationFrame(schritt) : 0;
      }
      raf = requestAnimationFrame(schritt);
    }
    var zeichnenGeplant = 0;
    function bald() { if (raf || zeichnenGeplant) return; zeichnenGeplant = requestAnimationFrame(function () { zeichnenGeplant = 0; zeichne(null); }); }
    if (window.ResizeObserver) new ResizeObserver(bald).observe(bue);
    HW.beiKlassenWechsel(function () { farbenLesen(); bald(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(bald);

    /* Antippen: unter 6 px Bewegung wählt eine Platte */
    var druck = null;
    cv.addEventListener('pointerdown', function (e) { druck = { x: e.clientX, y: e.clientY }; });
    cv.addEventListener('pointercancel', function () { druck = null; });
    cv.addEventListener('pointerup', function (e) {
      if (!druck || !lage) return; var dx = e.clientX - druck.x, dy = e.clientY - druck.y; druck = null;
      if (dx * dx + dy * dy > 36 || offen.format) return;
      var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left - lage.ox) / lage.s, my = (e.clientY - r.top - lage.oy) / lage.s, treffer = null;
      platten.forEach(function (p) { if (mx >= p.cx && mx <= p.cx + p.cw && my >= p.cy && my <= p.cy + p.ch) treffer = p; });
      gewaehlt = treffer && treffer !== gewaehlt ? treffer : null;
      zeichne(null);
    });

    /* ---------- Zahl der aktuellen Frage */
    function zeigeZahl(id) {
      var n = zaehle(platten), f = format(), proM2 = 1e6 / ((f.w + belag().fuge) * (f.h + belag().fuge));
      if (id === 'material' || id === 'flaeche') zahl.zeige(z.b * z.l, 'm² Fläche', 2);
      else if (id === 'format') zahl.zeige(proM2, stueckName(2) + ' je m²', 1);
      else if (id === 'muster') zahl.zeige(n.rand, 'Randstücke', 0);
      else zahl.zeige(n.bestellen, stueckName(2) + ' bestellen', 0);
    }

    neuRechnen(); zeigeZahl(null); zeichne(null);

    /* ---------- Führung */
    var fragen = [
      { id: 'material', art: 'wahl', frage: 'Was wird verlegt?', start: 'fliesen',
        optionen: [{ wert: 'fliesen', text: 'Fliesen innen', info: 'Bad, Küche, Flur.', bild: SVG_FLIESE }, { wert: 'pflaster', text: 'Pflaster außen', info: 'Einfahrt, Terrasse, Weg.', bild: SVG_PFLASTER }] },
      { id: 'flaeche', art: 'mass', frage: 'Wie groß ist die Fläche?',
        zoll: [{ key: 'b', name: 'Breite', min: 1, max: 10, schritt: 0.01, wert: 4, einheit: 'm', nachkomma: 2 },
               { key: 'l', name: 'Länge', min: 1, max: 10, schritt: 0.01, wert: 3, einheit: 'm', nachkomma: 2 }],
        hinweis: 'Grob gemessen reicht. Der Betrieb misst vor Ort genau nach.' },
      { id: 'format', art: 'wahl', frage: 'Welches Format?', vorschlag: 'a', begruendung: FORMAT_GRUND.fliesen, optionen: formatOptionen('fliesen') },
      { id: 'muster', art: 'wahl', frage: 'Welches Muster?', optionen: MUSTER, vorschlag: 'drittel', begruendung: musterVorschlag('fliesen', FORMATE.fliesen.a).satz }
    ];
    var F = {}; fragen.forEach(function (f) { F[f.id] = f; });
    /* Vorschlag und Optionen des Musters folgen Belag und Format (der Rahmen liest sie erst beim Zeigen der Frage) */
    function musterAnpassen() {
      var v = musterVorschlag(z.material, format());
      F.muster.optionen = musterOptionen(format()); F.muster.vorschlag = v.wert; F.muster.begruendung = v.satz;
      var erlaubt = F.muster.optionen.some(function (o) { return o.wert === z.muster; });
      if ((!musterSelbst || !erlaubt) && fuehrung) { z.muster = v.wert; fuehrung.setzeAntwort('muster', v.wert); }
    }
    var fuehrung = null;
    fuehrung = HW.fuehrung(el, {
      fragen: fragen,
      beiStart: function (a) {
        z.material = a.material; z.b = a.flaeche.b; z.l = a.flaeche.l; z.format = a.format; z.muster = musterVorschlag(z.material, FORMATE[z.material][z.format]).wert;
        musterSelbst = false; F.format.optionen = formatOptionen(z.material); F.format.begruendung = FORMAT_GRUND[z.material];
        offen = { material: true, flaeche: true, format: true, muster: true }; jetzt = null;
        offenAnzeige = { material: true, flaeche: true, format: true, muster: true };
        el.removeAttribute('data-hw-vl-fertig');
        musterAnpassen();
        neuRechnen(); legen(false); blattZeigen(true);
      },
      beiFrage: function (id) {
        jetzt = id; gewaehlt = null;
        zeigeZahl(id); zeichne(null);
      },
      beiAntwort: function (id, wert, a, info) {
        var vorher = { format: z.format, muster: z.muster, material: z.material };
        if (id === 'material') { z.material = wert; F.format.optionen = formatOptionen(wert); F.format.begruendung = FORMAT_GRUND[wert]; }
        else if (id === 'flaeche') { z.b = wert.b; z.l = wert.l; }
        else if (id === 'format') z.format = wert;
        else if (id === 'muster') { z.muster = wert; if (!info.fest && wert !== vorher.muster) musterSelbst = true; }
        if (id === 'material' || id === 'format') musterAnpassen();
        if (info.fest) offen[id] = false;
        offenAnzeige[id] = false;
        neuRechnen();
        var bewegt = (id === 'muster' && wert !== vorher.muster) || (id === 'format' && wert !== vorher.format) || (id === 'material' && wert !== vorher.material);
        bewegt = bewegt || (info.fest && id === 'format');
        zeigeZahl(id);
        legen(bewegt && !info.fest || (info.fest && id === 'format'));
        blattZeigen(!info.fest && id === 'flaeche');
        if (info.fest) HW.ereignis('Verlegen: ' + id, id === 'flaeche' ? HW.zahlText(z.b * z.l, 2) + ' m²' : String(wert), el);
      },
      zettel: function () {
        jetzt = null; offen = {}; gewaehlt = null; offenAnzeige = {};
        zeigeZahl(null); legen(false);
        el.setAttribute('data-hw-vl-fertig', ''); blattZeigen(true);
        return zettel();
      }
    });
    new MutationObserver(function () { if (el.getAttribute('data-hw-schritt') !== 'zettel') el.removeAttribute('data-hw-vl-fertig'); })
      .observe(el, { attributes: true, attributeFilter: ['data-hw-schritt'] });

    /* ---------- Beispielpreis mit Material und das helle Anfrage-Blatt, das sich mit jeder Antwort füllt ---------- */
    function preis() {
      var b = belag(), fl = z.b * z.l, n = zaehle(platten), f = format(), aufschlag = z.muster === 'fisch' ? FISCH_AUFSCHLAG : 0;
      var stueckM2 = (f.w * f.h) / 1e6, matFl = n.bestellen * stueckM2;
      function rund(v) { return Math.round(v / 10) * 10; }
      var po = [
        { name: 'Material', text: n.bestellen + ' ' + stueckName(2) + ', etwa ' + HW.zahlText(matFl, 1) + NB + 'm²', betrag: rund(matFl * b.material) },
        { name: 'Verlegen', text: HW.zahlText(fl, 1) + NB + 'm², ' + musterName(z.muster) + (aufschlag ? ', mehr Zuschnitt' : ''), betrag: rund(fl * b.verlegen * (1 + aufschlag)) },
        { name: z.material === 'pflaster' ? 'Unterbau' : 'Kleinmaterial', text: b.nebenText, betrag: rund(fl * b.neben) }
      ];
      if (z.material === 'pflaster') po.push({ name: 'Randeinfassung', text: HW.zahlText(2 * (z.b + z.l), 1) + NB + 'm Randsteine in Beton', betrag: rund(2 * (z.b + z.l) * RAND_JE_M) });
      var summe = po.reduce(function (s2, x) { return s2 + x.betrag; }, 0);
      return { posten: po, summe: summe, rund: Math.round(summe / 50) * 50 };
    }
    function postenHTML(p) {
      return '<table><tbody>' + p.posten.map(function (x) { return '<tr><td>' + HW.esc(x.name) + '<small>' + HW.esc(x.text) + '</small></td><td>' + HW.euro(x.betrag) + '</td></tr>'; }).join('') + '</tbody></table>';
    }
    var blatt = el.querySelector('[data-hw-vl-blatt]'), offenAnzeige = {}, vorherB = {};
    function leuchte(x) {
      if (!x || HW.ruhig()) return;
      x.classList.remove('hw-b-neu'); void x.offsetWidth; x.classList.add('hw-b-neu');
      setTimeout(function () { x.classList.remove('hw-b-neu'); }, 1100);
    }
    function blattZeilen() {
      var n = zaehle(platten);
      return [
        ['von', 'Von', 'Paul Beispiel, 48432 Rheine'],
        ['material', 'Belag', offenAnzeige.material ? '' : belag().name],
        ['flaeche', 'Fläche', offenAnzeige.flaeche ? '' : HW.zahlText(z.b, 2) + ' × ' + HW.meter(z.l) + ' = ' + HW.zahlText(z.b * z.l, 2) + NB + 'm²'],
        ['format', 'Format', offenAnzeige.format ? '' : format().text + ', Fuge ' + belag().fuge + NB + 'mm'],
        ['muster', 'Muster', offenAnzeige.muster ? '' : musterName(z.muster)],
        ['menge', 'Bestellen', offenAnzeige.muster || offenAnzeige.format ? '' : n.bestellen + ' ' + stueckName(2) + ' (' + n.rand + ' Randstücke, 5 % Reserve)']
      ];
    }
    function blattZeigen(still) {
      if (!blatt) return;
      var dl = blatt.querySelector('[data-hw-vl-zeilen]'), p = preis(), r = blattZeilen();
      dl.innerHTML = r.map(function (x) { return '<div data-hw-vl-z="' + x[0] + '"' + (x[2] ? '' : ' class="hw-b-offen"') + '><dt>' + HW.esc(x[1]) + '</dt><dd>' + HW.esc(x[2] || 'noch offen') + '</dd></div>'; }).join('');
      blatt.querySelector('[data-hw-vl-titel]').textContent = belag().name + ', ' + HW.zahlText(z.b * z.l, 1) + NB + 'm²';
      blatt.querySelector('[data-hw-vl-preis]').textContent = HW.euro(p.rund);
      blatt.querySelector('[data-hw-vl-posten]').innerHTML = postenHTML(p);
      if (!still) {
        r.forEach(function (x) { if (vorherB[x[0]] !== undefined && vorherB[x[0]] !== x[2]) leuchte(dl.querySelector('[data-hw-vl-z="' + x[0] + '"]')); });
        if (vorherB.preis !== undefined && vorherB.preis !== p.rund) leuchte(blatt.querySelector('.hw-b-preis'));
      }
      if (still === true && Object.keys(vorherB).length) return;
      vorherB = {}; r.forEach(function (x) { vorherB[x[0]] = x[2]; }); vorherB.preis = p.rund;
    }
    blattZeigen(true);

    /* ---------- Zettel */
    function planBild() {
      // Verlegeplan fürs Papier: eigene kleine Leinwand mit Maßen, als Bild in den Zettel
      var W = z.b * 1000, H = z.l * 1000, breite = 520, rl = 40, ro = 30, rr = 10, ru = 10;
      var s = (breite - rl - rr) / W, hoehe = Math.round(H * s + ro + ru);
      if (hoehe > 380) { s = (380 - ro - ru) / H; hoehe = 380; }
      var k = document.createElement('canvas'), d = 2; k.width = breite * d; k.height = hoehe * d;
      var c = k.getContext('2d'); c.scale(d, d);
      var fw = W * s, fh = H * s, ox = rl, oy = ro, b = belag(), zg = Math.max(0, (0.8 - b.fuge * s) / 2);
      c.fillStyle = b.fuge_farbe; c.fillRect(ox, oy, fw, fh);
      c.save(); c.beginPath(); c.rect(ox, oy, fw, fh); c.clip();
      platten.forEach(function (p) {
        c.fillStyle = ton(b.farbe, zufall(p)); c.fillRect(ox + p.x * s + zg, oy + p.y * s + zg, Math.max(0.5, p.w * s - 2 * zg), Math.max(0.5, p.h * s - 2 * zg));
        if (!p.ganz) {
          var x = ox + p.cx * s, y = oy + p.cy * s, w = p.cw * s, h = p.ch * s;
          c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.beginPath(); c.strokeStyle = 'rgba(23,25,28,.45)'; c.lineWidth = .7;
          for (var q = -h; q < w; q += 4) { c.moveTo(x + q, y + h); c.lineTo(x + q + h, y); }
          c.stroke(); c.restore();
        }
      });
      c.restore();
      c.strokeStyle = '#1a1b1d'; c.lineWidth = 1.5; c.strokeRect(ox, oy, fw, fh);
      var alt = farbe; farbe = { plan: '#1a1b1d', text: '#1a1b1d', text2: '#5b5a56', grund: '#f1ede4', rot: '#b23a16' };
      masslinie(c, ox, oy - 12, ox + fw, oy - 12, HW.meter(z.b), false);
      masslinie(c, ox - 12, oy, ox - 12, oy + fh, HW.meter(z.l), true);
      farbe = alt;
      return '<img src="' + k.toDataURL('image/png') + '" width="' + breite + '" height="' + hoehe + '" alt="Verlegeplan von oben mit Maßen: ' + HW.meter(z.b) + ' breit, ' + HW.meter(z.l) + ' lang, Randstücke schraffiert">';
    }
    function zettel() {
      var n = zaehle(platten), f = format(), b = belag(), flaeche = z.b * z.l, nm = stueckName(2);
      var titel = b.viele === 'Fliesen' ? 'Fliesen ' + f.text + ', ' + musterName(z.muster) : (quadratisch(f) ? 'Pflasterplatten ' : 'Pflaster ') + f.text + ', ' + musterName(z.muster);
      var p = preis();
      var fischSatz = z.muster === 'fisch' ? '<p class="hw-hinweis">Fischgrät braucht mehr Zuschnitt. Der steckt schon in der Zahl der Randstücke, die Reserve bleibt deshalb bei 5 %.</p>' : '';
      var vorn =
        '<div><p class="hw-zettel-marke">Dein Ergebnis</p><h3>' + HW.esc(titel) + '</h3></div>' +
        '<div class="hw-zettel-zeichnung hw-st-verlegen-plan">' + planBild() + '</div>' +
        '<dl class="hw-zeilen"><div><dt>Belag</dt><dd>' + HW.esc(b.name) + '</dd></div>' +
        '<div><dt>Fläche</dt><dd>' + HW.zahlText(z.b, 2) + ' × ' + HW.meter(z.l) + ' = ' + HW.zahlText(flaeche, 2) + NB + 'm²</dd></div>' +
        '<div><dt>Format</dt><dd>' + HW.esc(f.text) + ', Fuge ' + b.fuge + NB + 'mm</dd></div>' +
        '<div><dt>Muster</dt><dd>' + HW.esc(musterName(z.muster)) + ', von der Mitte aus gelegt</dd></div></dl>' +
        '<table class="hw-liste"><thead><tr><th class="hw-zahlspalte">Stück</th><th>Was</th></tr></thead><tbody>' +
        '<tr><td class="hw-zahlspalte">' + n.ganz + '</td><td>ganze ' + nm + '</td></tr>' +
        '<tr><td class="hw-zahlspalte">' + n.rand + '</td><td>Randstücke, schraffiert (jedes zählt voll)</td></tr>' +
        '<tr><td class="hw-zahlspalte">' + n.reserve + '</td><td>dazu 5 % Reserve (üblicher Zuschlag für Bruch und spätere Reparaturen)</td></tr>' +
        '<tr class="hw-st-verlegen-summe"><td class="hw-zahlspalte">' + n.bestellen + '</td><td>' + nm + ' bestellen</td></tr></tbody></table>' +
        (z.material === 'pflaster' ? '<p class="hw-hinweis">Pflaster bestellt man nach Fläche: etwa ' + HW.zahlText(Math.ceil(flaeche * 1.05 * 10) / 10, 1) + NB + 'm² mit 5 % Zuschlag. Verlegt wird meist von der Randeinfassung aus, am Gegenrand kommen Passsteine.</p>' : '') +
        fischSatz +
        '<p class="hw-preis"><span class="hw-preis-name">Beispielpreis mit Material, netto</span><span class="hw-preis-wert">' + HW.euro(p.rund) + '</span></p>' +
        '<details class="hw-alle hw-st-verlegen-posten" open><summary>Was im Preis steckt</summary>' + postenHTML(p) + '</details>' +
        '<p class="hw-hinweis">Beispielpreise mit frei gewählten Sätzen. Dein Betrieb hinterlegt die eigenen. Den Untergrund prüft der Betrieb vor Ort.</p>';
      var hinten =
        '<dl class="hw-zeilen"><div><dt>Von</dt><dd>Paul Beispiel, 48432 Rheine</dd></div>' +
        '<div><dt>Wunsch</dt><dd>' + HW.esc(b.name) + ', ' + HW.zahlText(flaeche, 2) + NB + 'm²</dd></div>' +
        '<div><dt>Belag</dt><dd>' + HW.esc(f.text) + ', ' + HW.esc(musterName(z.muster)) + '</dd></div>' +
        '<div><dt>Menge</dt><dd>' + n.bestellen + ' ' + nm + ' (' + n.ganz + ' ganze, ' + n.rand + ' Randstücke, ' + n.reserve + ' Reserve)</dd></div>' +
        '<div><dt>Beispielpreis</dt><dd>' + HW.euro(p.rund) + ' mit Material</dd></div><div><dt>Rückruf</dt><dd>werktags ab 17 Uhr</dd></div></dl>' +
        '<ul class="hw-anhaenge"><li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 4.5 5 10a1.8 1.8 0 0 0 2.5 2.5l6-6a3.2 3.2 0 0 0-4.5-4.5l-6 6a4.6 4.6 0 0 0 6.5 6.5L14 10"/></svg>verlegeplan.pdf</li></ul>';
      return { vorn: vorn, hinten: hinten };
    }
  });
})();
