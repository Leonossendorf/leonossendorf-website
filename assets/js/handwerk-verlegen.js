/* handwerk-verlegen.js: Station Verlegeplaner für Fliesen und Pflaster (Daedalus, Stationsbau 08.12.2026; Neubau Schauraum Helfer B, 09.12.2026).
   Neu 09.12.: „Meine Empfehlung“ nur noch über den Rahmen (genau einmal, fest an der Option, positiv begründet), Beispielpreis mit Material
   und Aufschlüsselung, helles Anfrage-Blatt neben dem Planer, das sich mit jeder Antwort füllt. Keine blauen Linien mehr.
   Ohne three.js: Blick von oben als Canvas in der Bühne, maßstäblich, mit Fugen, Randstücke schraffiert, Maßlinien.
   Ablauf (P2, 10.12.): sofort startklar, alle Fragen untereinander in Gruppen, meine Empfehlung vorausgewählt; Modell, große Zahl und Blatt folgen jeder Änderung.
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

  var Z = HW.riss.bild;
  var MUSTER = [
    { wert: 'kreuz', text: 'Kreuzfuge', info: 'Alle Fugen laufen durch, ruhig und klar.', bild: Z.muster('kreuz') },
    { wert: 'drittel', text: 'Drittelverband', info: 'Jede Reihe um ein Drittel versetzt.', bild: Z.muster('drittel') },
    { wert: 'fisch', text: 'Fischgrät', info: 'Im Zickzack, lebendig und sehr belastbar.', bild: Z.muster('fisch') }
  ];
  function musterName(w) { for (var i = 0; i < MUSTER.length; i++) if (MUSTER[i].wert === w) return MUSTER[i].text; return ''; }
  function formatOptionen(mat) {
    var max = 0; ['a', 'b', 'c'].forEach(function (k) { max = Math.max(max, FORMATE[mat][k].w, FORMATE[mat][k].h); });
    return ['a', 'b', 'c'].map(function (k) { var f = FORMATE[mat][k]; return { wert: k, text: f.text, bild: Z.format(f.w, f.h, max) }; });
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
    var tipp = bue.querySelector('.hw-buehne-tipp'); if (tipp) tipp.remove();   // P3, 10.12. abends: kein Bedien-Satz; ein Randstück zeigt sein Maß einmal von selbst (unten)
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
      var cs = getComputedStyle(bue);   // H6: Farben der Bühne (helle Halle, dunkle Linien)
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
    function abstand() { return (z.material === 'pflaster' && !offen.flaeche ? randstein(lage && lage.s) + 12 : 14) + wandPx(lage && lage.s); }
    /* Umfeld im Grundriss (H6, 10.12. spät, Leon R16 „9“): Fliesen liegen in einem Raum (Wände im Schnitt, Fenster oben, Tür unten),
       Pflaster liegt als Terrasse am Haus (oben die Hauswand mit Terrassentür, ringsum Rasen). Ruhig und blass, der Belag bleibt der Held. */
    function wandPx(s) { return Math.max(7, Math.min(15, 240 * (s || 0.08))); }
    var WAND = '#3f3d39', RASEN = 'rgba(98,108,78,.38)', INNEN = 'rgba(214,209,199,.75)';
    function umfeld(c, ox, oy, fw, fh, s, oben) {
      var w = wandPx(s), innen = z.material === 'fliesen';
      c.save();
      if (innen) {
        var tb = Math.min(fw * 0.32, 900 * s), tx = ox + fw - tb - Math.min(fw * 0.1, 250 * s), fb = Math.min(fw * 0.45, 1500 * s), fx = ox + fw * 0.42 - fb / 2;
        if (!oben) {
          c.fillStyle = WAND;
          c.fillRect(ox - w, oy - w, fw + 2 * w, w); c.fillRect(ox - w, oy + fh, fw + 2 * w, w); c.fillRect(ox - w, oy, w, fh); c.fillRect(ox + fw, oy, w, fh);
          c.clearRect(fx, oy - w, fb, w); c.fillStyle = 'rgba(226,222,214,.9)'; c.fillRect(fx, oy - w, fb, w);
          c.strokeStyle = WAND; c.lineWidth = 1; c.beginPath(); c.moveTo(fx, oy - w * 0.62); c.lineTo(fx + fb, oy - w * 0.62); c.moveTo(fx, oy - w * 0.38); c.lineTo(fx + fb, oy - w * 0.38); c.stroke();
          c.clearRect(tx, oy + fh, tb, w);
        } else {   // Türblatt und Aufschlag über dem Belag
          c.strokeStyle = WAND; c.lineWidth = 1.5; c.beginPath(); c.moveTo(tx, oy + fh); c.lineTo(tx, oy + fh - tb); c.stroke();
          c.lineWidth = 1; c.setLineDash([3, 3]); c.beginPath(); c.arc(tx, oy + fh, tb, -Math.PI / 2, 0); c.stroke(); c.setLineDash([]);
        }
      } else if (!oben) {
        var ra = Math.max(12, 800 * s), hx0 = ox - Math.max(24, 1800 * s), hx1 = ox + fw + Math.max(24, 1800 * s), td = Math.min(fw * 0.5, 2000 * s), tdx = ox + fw / 2 - td / 2;
        c.fillStyle = RASEN; c.fillRect(ox - ra, oy - w, fw + 2 * ra, fh + w + ra);
        c.fillStyle = INNEN; c.fillRect(hx0, 0, hx1 - hx0, oy - w);
        c.fillStyle = WAND; c.fillRect(hx0, oy - w, hx1 - hx0, w);
        c.clearRect(tdx, oy - w, td, w); c.fillStyle = 'rgba(226,222,214,.9)'; c.fillRect(tdx, oy - w, td, w);
        c.strokeStyle = WAND; c.lineWidth = 1; c.beginPath(); c.moveTo(tdx, oy - w * 0.5); c.lineTo(tdx + td, oy - w * 0.5); c.stroke();
      }
      c.restore();
    }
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

      umfeld(c, ox, oy, fw, fh, s, false);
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
      umfeld(c, ox, oy, fw, fh, s, true);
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
      // Die Halle ist ein Kasten (H6): passt das Schild nicht über die Platte, steht es darunter
      var unten = y - 8 - schild.offsetHeight < 4;
      schild.style.transform = unten ? 'translate(-50%,0)' : '';
      schild.style.top = Math.round(unten ? y + p.ch * lage.s + 8 : Math.max(4, y - 8)) + 'px';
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

    /* Einmal von selbst: sobald der Plan gut im Bild ist, zeigt ein Randstück oben rechts kurz sein Zuschnittmaß (so sieht man ohne Text, dass Platten antippbar sind) */
    var vorgefuehrt = false;
    if (window.IntersectionObserver) new IntersectionObserver(function (e, beob) {
      if (vorgefuehrt || !e[e.length - 1].isIntersecting) return;
      vorgefuehrt = true; beob.disconnect();
      setTimeout(function () {
        if (gewaehlt || !platten.length) return;
        var rand = platten.filter(function (p) { return !p.ganz && p.cw > 40 && p.ch > 40; }), best = null, wert = -Infinity;
        rand.forEach(function (p) { var w = (p.cx + p.cw) - p.cy; if (w > wert) { wert = w; best = p; } });   // möglichst oben rechts
        if (!best) return;
        gewaehlt = best; zeichne(null);
        setTimeout(function () { if (gewaehlt === best) { gewaehlt = null; zeichne(null); } }, 4200);
      }, 900);
    }, { threshold: 0.6 }).observe(bue);

    /* ---------- Große Zahl: der Beispielpreis; nur bei der Fläche kurz die Quadratmeter */
    function zeigeZahl(id) {
      if (id === 'flaeche') zahl.zeige(z.b * z.l, 'm² Fläche', 2);
      else zahl.preis(preis().rund);   // P7, 11.12. (Leon S5): ca. … € inkl. MwSt.
    }

    neuRechnen(); zeigeZahl(null); zeichne(null);

    /* ---------- Führung */
    var fragen = [
      { id: 'material', art: 'wahl', frage: 'Was wird verlegt?', kurz: 'Belag', start: 'fliesen',
        optionen: [{ wert: 'fliesen', text: 'Fliesen innen', info: 'Bad, Küche, Flur.', bild: Z.belag('fliesen') }, { wert: 'pflaster', text: 'Pflaster außen', info: 'Einfahrt, Terrasse, Weg.', bild: Z.belag('pflaster') }] },
      { id: 'flaeche', art: 'mass', frage: 'Wie groß ist die Fläche?', kurz: 'Fläche',
        zoll: [{ key: 'b', name: 'Breite', min: 1, max: 10, schritt: 0.01, wert: 4, einheit: 'm', nachkomma: 2 },
               { key: 'l', name: 'Länge', min: 1, max: 10, schritt: 0.01, wert: 3, einheit: 'm', nachkomma: 2 }] },
      { id: 'format', art: 'wahl', frage: 'Welches Format?', kurz: 'Format', vorschlag: 'a', begruendung: FORMAT_GRUND.fliesen, optionen: formatOptionen('fliesen') },
      { id: 'muster', art: 'wahl', frage: 'Welches Muster?', kurz: 'Muster', optionen: MUSTER, vorschlag: 'drittel', begruendung: musterVorschlag('fliesen', FORMATE.fliesen.a).satz }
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
        offen = {}; jetzt = null;
        musterAnpassen();
        neuRechnen(); legen(false); zeigeZahl(null);
      },
      beiFrage: function (id) {
        jetzt = id; gewaehlt = null;
        zeigeZahl(id); zeichne(null);
      },
      beiAntwort: function (id, wert, a, info) {
        var vorher = { format: z.format, muster: z.muster, material: z.material };
        if (id === 'material') {
          z.material = wert; F.format.optionen = formatOptionen(wert); F.format.begruendung = FORMAT_GRUND[wert];
          if (fuehrung) fuehrung.frageNeu('format');
        }
        else if (id === 'flaeche') { z.b = wert.b; z.l = wert.l; }
        else if (id === 'format') z.format = wert;
        else if (id === 'muster') { z.muster = wert; if (wert !== vorher.muster) musterSelbst = true; }
        if (id === 'material' || id === 'format') { musterAnpassen(); if (fuehrung) fuehrung.frageNeu('muster'); }
        neuRechnen();
        var bewegt = (id === 'muster' && wert !== vorher.muster) || (id === 'format' && wert !== vorher.format) || (id === 'material' && wert !== vorher.material);
        zeigeZahl(id);
        legen(bewegt);
        if (info.fest) HW.ereignis('Verlegen: ' + id, id === 'flaeche' ? HW.zahlText(z.b * z.l, 2) + ' m²' : String(wert), el);
      },
      zettel: function () { return zettel(); }
    });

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
      return '<table><tbody>' + p.posten.map(function (x) { return '<tr><td>' + HW.esc(x.name) + '<small>' + HW.esc(x.text) + '</small></td><td>' + HW.euro(HW.brutto(x.betrag)) + '</td></tr>'; }).join('') + '</tbody></table>';
    }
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
        '<tr><td class="hw-zahlspalte">' + n.rand + '</td><td>Randstücke, schraffiert</td></tr>' +
        '<tr><td class="hw-zahlspalte">' + n.reserve + '</td><td>5 % Reserve</td></tr>' +
        '<tr class="hw-st-verlegen-summe"><td class="hw-zahlspalte">' + n.bestellen + '</td><td>' + nm + ' bestellen</td></tr></tbody></table>' +
        HW.kva(p.rund) +
        '<details class="hw-alle hw-st-verlegen-posten" open><summary>Was im Preis steckt</summary>' + postenHTML(p) + '</details>' +
        '<details class="hw-alle"><summary>Mehr dazu</summary>' +
        (z.material === 'pflaster' ? '<p class="hw-hinweis">Pflaster bestellt man nach Fläche: etwa ' + HW.zahlText(Math.ceil(flaeche * 1.05 * 10) / 10, 1) + NB + 'm² mit 5 % Zuschlag. Verlegt wird meist von der Randeinfassung aus, am Gegenrand kommen Passsteine.</p>' : '') +
        fischSatz +
        '<p class="hw-hinweis">Jedes Randstück zählt als ganze Platte, dazu 5 % Reserve für Bruch und spätere Reparaturen. Beträge inkl. MwSt., gerechnet mit frei gewählten Sätzen. Dein Betrieb hinterlegt die eigenen. Den Untergrund prüft der Betrieb vor Ort.</p></details>';
      var hinten =
        '<dl class="hw-zeilen"><div><dt>Von</dt><dd>Paul Beispiel, 48432 Rheine</dd></div>' +
        '<div><dt>Wunsch</dt><dd>' + HW.esc(b.name) + ', ' + HW.zahlText(flaeche, 2) + NB + 'm²</dd></div>' +
        '<div><dt>Belag</dt><dd>' + HW.esc(b.name) + '</dd></div>' +   // Regel 5 (P5): dieselben Namen und dieselbe Reihenfolge wie im Planer
        '<div><dt>Fläche</dt><dd>' + HW.zahlText(z.b, 2) + ' × ' + HW.meter(z.l) + ' = ' + HW.zahlText(flaeche, 2) + NB + 'm²</dd></div>' +
        '<div><dt>Format</dt><dd>' + HW.esc(f.text) + '</dd></div>' +
        '<div><dt>Muster</dt><dd>' + HW.esc(musterName(z.muster)) + '</dd></div>' +
        '<div><dt>Menge</dt><dd>' + n.bestellen + ' ' + nm + ' (' + n.ganz + ' ganze, ' + n.rand + ' Randstücke, ' + n.reserve + ' Reserve)</dd></div>' +
        '<div><dt>' + HW.KVA + '</dt><dd>' + HW.kvaText(p.rund) + ' inkl. MwSt.</dd></div></dl>' +
        '<ul class="hw-anhaenge"><li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 4.5 5 10a1.8 1.8 0 0 0 2.5 2.5l6-6a3.2 3.2 0 0 0-4.5-4.5l-6 6a4.6 4.6 0 0 0 6.5 6.5L14 10"/></svg>verlegeplan.pdf</li></ul>';
      return { vorn: vorn, hinten: hinten };
    }
  });
})();
