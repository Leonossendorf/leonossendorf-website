/* Lichtwerk-Intro (Lumen, 09.12.2026): Anfang von /lichtwerk/s/, Auswahl über ?intro=…
   Runde 1 (abends, fünf Intros), Leons Urteil: 1 „schlicht und simpel, aber an sich gut“; 2 Deckblatt und 4 Lichtspalt waren „2 Deckblätter nacheinander“,
   bei 4 störte „der Strich durch ‚nur einmal gibt‘“; 3 Prisma „könnte cool mein CI werden“, war aber „zu scharfkantig“ und sah „zu billig aus“;
   5 Einladung hat „extrem viel Potential“ (später ausbauen). 2, 3 und 4 sind entfernt.
   Runde 2 (nachts): „Entwerfe ein neues Konzept mit dem Prisma. Diesmal richtig hochwertig und cool, als wäre Prisma so richtig mein CI. Mach 2 Vorschläge.“
     1 Signatur · 5 Einladung (?fuer=Name des Betriebs) · 6 Prisma als Zeichen neben dem Namen · 7 Prisma als Bühne (groß, das Licht folgt der Maus)
   Runde 3 (10.12.): „6 Zeichen ist auf jeden Fall besser. Mittig ist besser und das Prisma gehört direkt mit zu Lichtwerk, zu der Überschrift.“ „Das Prisma muss
   krasser sein … detailliert, gut aussehen, 3D sein, hochwertig aussehen vor allem. Das ist ja mein Image, mein CI.“ „wichtig ist, den Reveal-Effekt noch nicht
   vorwegzunehmen, mit dem Prisma später“. „Gib 3 neue Konzepte.“ → 8 Siegel · 9 Licht ▲ werk · 10 Krone, gezeichnet von /assets/js/lichtwerk-glas.js
   (echter 3D-Glaskörper, bewusst ohne Lichtstrahl und Farbfächer). Beim Klick auf Starten blendet das Stylesheet Name und Prisma aus.
   Runde 4 (10.12.): „8 ist am besten, aber da fehlt jetzt irgendwie das Licht. Das Licht, was sich bricht, soll irgendwie rein. Das Bunte soll irgendwie rein.“
   „Krone sieht awkward aus, Licht DREIECK Werk ist am schlechtesten“. „baue 3 weitere Konzepte mit jeweils coolem Lichteffekt. Es soll aber weiterhin eher wie ein
   Logo oder Zusatz zu Lichtwerk aussehen und nicht den Reveal später vorwegnehmen.“ → 9 und 10 gelöscht; neu im Aufbau von 8: 11 Strahl · 12 Lichtlinie · 13 Farbglas.
   6 und 7 zeichnet /assets/js/lichtwerk-prisma.js (echtes Glas, echte Lichtbrechung). Beide sind kein eigenes Deckblatt: Sie liegen im Auftakt selbst.
   Ton: Die Knöpfe der Einladung klicken die echten Startknöpfe des Lichtwerks (data-lw-los / data-lw-leise), noch im Klick des Besuchers. Nichts spielt von selbst. */
(function () {
  'use strict';
  var html = document.documentElement, q = new URLSearchParams(location.search);
  var n = html.getAttribute('data-lwi') || '', box = n ? document.querySelector('.lwi-' + n) : null;
  var ruhig = false; try { ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var MARKE = '<span class="lwi-wort">Lichtwerk</span><span class="lwi-by"><i>by</i> Leon Oßendorf</span>';

  /* 5: Name des Betriebs aus dem Link (?fuer=…): in der Einladung, im Titel des Tabs und vorausgefüllt im Formular am Schluss */
  var fuer = (q.get('fuer') || '').replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 48);
  if (fuer && (n === '5' || html.hasAttribute('data-lwi-name'))) {
    var feld = document.querySelector('#anfrage input[name="betrieb"]'); if (feld && !feld.value) feld.value = fuer;
    document.title = 'Für ' + fuer + ' · Lichtwerk by Leon Oßendorf';
  }
  if (!n) return;

  /* bereit: Die 3D-Bühne hat ihr erstes Bild gezeigt (oder startet gar nicht). Spätestens nach 12 s geht es trotzdem weiter. */
  function bereit(f) {
    var fertig = false;
    function pruef() { if (fertig) return; if (html.classList.contains('lw-bereit') || !html.classList.contains('lw-3d')) { fertig = true; mo.disconnect(); f(); } }
    var mo = new MutationObserver(pruef); mo.observe(html, { attributes: true, attributeFilter: ['class'] });
    setTimeout(function () { if (!fertig) { fertig = true; mo.disconnect(); f(); } }, 12000);
    pruef();
  }
  var ober = document.querySelector('.lw-auftakt .lw-ober');
  function signatur() { html.setAttribute('data-lwi', '1'); html.classList.add('lwp-los'); if (ober) ober.innerHTML = MARKE; }

  /* 1: Signatur. Die Oberzeile „Lichtwerk“ des Auftakts wird zur Wortmarke */
  if (n === '1') { signatur(); return; }

  /* 6 und 7: das Prisma */
  if (n === '6' || n === '7') { prisma(); return; }
  if (n === '8' || n === '11' || n === '12' || n === '13') { glas(); return; }

  if (!box) { html.classList.remove('lwi-an'); return; }
  var vorbei = false;
  function ende(sofort) {
    if (vorbei) return; vorbei = true;
    html.classList.remove('lwi-an'); try { window.scrollTo(0, 0); } catch (e) {}
    box.classList.add('lwi-weg');
    setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, sofort ? 950 : 1400);
  }
  /* Knöpfe „Mit Musik eintreten“ / „Ohne Ton“ */
  function knoepfe(eintreten) {
    var a = box.querySelector('[data-lwi-los]'), b = box.querySelector('[data-lwi-leise]'), gewaehlt = false;
    function wahl(mit) {
      return function () {
        if (gewaehlt) return; gewaehlt = true;
        var echt = document.querySelector(mit ? '[data-lw-los]' : '[data-lw-leise]'); if (echt) echt.click();   /* im Klick des Besuchers: der Ton darf starten */
        eintreten();
      };
    }
    if (a) a.addEventListener('click', wahl(true));
    if (b) b.addEventListener('click', wahl(false));
    bereit(function () { box.classList.add('lwi-da'); if (a) { try { a.focus({ preventScroll: true }); } catch (e) {} } });
  }
  if (n === '5') {
    var name = box.querySelector('[data-lwi-name]');
    if (name && fuer) { name.textContent = fuer; if (fuer.length > 16) name.classList.add('lwi-lang'); }
    knoepfe(function () { box.classList.add('lwi-tritt'); setTimeout(function () { ende(); }, ruhig ? 0 : 650); });
  }

  /* 8 Siegel, 11 Strahl, 12 Lichtlinie, 13 Farbglas: Der Glaskörper steht links am Namen. Sobald das Lichtwerk bereit ist, dreht er sich in seine Lage, ein
     Licht streicht einmal über das Glas, dann erscheinen Name, Überschrift und Knöpfe. Danach wiegt er sich kaum merklich und neigt sich zum Mauszeiger.
     11: Ein weißer Lichtfaden läuft ins Glas, rechts tritt ein kurzer Farbfächer aus; mit der Maus wandert der Fächer ein wenig.
     12: Die Linie zeichnet das Stylesheet. 13: farbige Lichter und Kanten im Glas, dazu ein Farbschein auf den Buchstaben (--lwg-p).
     Beim Klick auf Starten und beim ersten Scrollen verschwindet alles mit dem Namen; dann wird auch nicht mehr gezeichnet. */
  function glas() {
    var sec = document.querySelector('.lw-auftakt'), bild = q.get('bild') === '1';
    if (!sec || !ober || !window.LWGlas) { signatur(); return; }
    var cv = document.createElement('canvas'); cv.className = 'lwg';
    var g = window.LWGlas(cv); if (!g) { signatur(); return; }
    ober.classList.add('lwg-ober');
    ober.innerHTML = '<span class="lwg-sr">Lichtwerk by Leon Oßendorf</span><span class="lwg-anker" aria-hidden="true"></span><span class="lwg-name" aria-hidden="true"><span class="lwi-wort">Lichtwerk</span>'
      + (n === '12' ? '<span class="lwg-linie"></span>' : '') + '<span class="lwi-by"><i>by</i> Leon Oßendorf</span></span>';
    ober.querySelector('.lwg-anker').appendChild(cv);
    var name = ober.querySelector('.lwg-name');
    if (bild) html.setAttribute('data-lwi-bild', '1');
    /* Grundlage je Konzept: Gieren und Nicken in Ruhe, wie weit das Glas beim Erscheinen herumschwingt, wie stark es der Maus folgt */
    var L = { '8': { gier: -.5, nick: .22, dreh: 1.1, maus: .2 }, '11': { gier: -.5, nick: .22, dreh: .8, maus: .12 }, '12': { gier: -.5, nick: .22, dreh: 1.1, maus: .16 }, '13': { gier: -.38, nick: .19, dreh: 1.5, maus: .34 } }[n];
    var mx = 0, my = 0, zx = 0, zy = 0, tL = -1, aktiv = true, weg = false, schmal = window.matchMedia('(max-width:760px)').matches, pAlt = -99;
    g.setze({ h: .62, zoom: 1.505, ab: [0, .25] });   /* Zeichenfläche: 140 % der Ankerbreite hoch; die Ankerbreite entspricht 2,15 Einheiten (so breit steht das gedrehte Prisma) */
    if (n === '11') g.setze({ strahl: [1, 1, 1], fa: .15, fl: schmal ? 1.05 : 1.3, sl: schmal ? 1.05 : 1.5, fort: 0 });
    if (n === '13') g.setze({ bunt: 1, disp: .17 });
    g.jeBild = function (sek) {
      var fest = bild || ruhig, t = fest ? 9 : (tL < 0 ? 0 : sek - tL), e = 1 - Math.pow(1 - Math.min(1, t / 1.8), 3), wieg = fest ? 0 : 1;
      mx += (zx - mx) * .07; my += (zy - my) * .07;
      g.ruhe = t > 2.6 && Math.abs(zx - mx) + Math.abs(zy - my) < .01;   /* nur noch das langsame Wiegen: weniger Bilder je Sekunde genügen */
      g.lage(L.gier + (1 - e) * L.dreh + mx * L.maus + wieg * .07 * Math.sin(sek / 2.7), L.nick + my * L.maus * .45 + wieg * .028 * Math.sin(sek / 3.6 + 1), 0);
      g.licht(tL < 0 && !fest ? 0 : Math.min(1, t / .6), (1 - e) * 1.5 + mx * .22);   /* das Studio dreht sich einmal ums Glas: Die Lichter streichen darüber */
      if (n === '11') {
        g.wert('fort', fest ? 1 : Math.max(0, Math.min(1, (t - .5) / 1.5)));          /* der Faden läuft hinein, dann fächern sich die Farben auf */
        g.wert('sw', .325 + my * .06 + wieg * .012 * Math.sin(sek / 3.1)); g.wert('fd', .36 - my * .05 + mx * .05);
      }
      if (n === '13') {
        var p = Math.round((22 + mx * 26 + wieg * 5 * Math.sin(sek / 2.7) - (1 - e) * 70) * 5) / 5;   /* Farbschein auf den Buchstaben, in Prozent der Wortbreite */
        if (p !== pAlt) { pAlt = p; name.style.setProperty('--lwg-p', p + '%'); }
      }
    };
    function sicht() {
      var f = parseFloat(sec.style.getPropertyValue('--lw-fort')) || 0, a = !weg && f < .995;
      if (a !== aktiv) { aktiv = a; g.an(a); }
    }
    function los() {
      g.groesse(); window.addEventListener('resize', function () { g.groesse(); });
      g.start();
      if (bild) { html.classList.add('lwp-los'); return; }
      bereit(function () {
        g.groesse(); tL = (performance.now() - t0) / 1000; html.classList.add('lwp-los');
        window.addEventListener('pointermove', function (e) { if (e.pointerType === 'touch') return; zx = (e.clientX / innerWidth - .5) * 2; zy = (e.clientY / innerHeight - .5) * 2; }, { passive: true });
        window.addEventListener('scroll', sicht, { passive: true });
        /* Klick auf Starten: Name und Prisma blenden aus (Stylesheet), danach ruht der Zeichner */
        new MutationObserver(function () { if (!weg && html.classList.contains('lw-gewaehlt')) { weg = true; setTimeout(sicht, 950); } }).observe(html, { attributes: true, attributeFilter: ['class'] });
      });
    }
    var t0 = performance.now();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(los); else los();
  }

  /* 6 Zeichen: kleines Glasprisma links neben dem Namen. Das Licht fällt von oben ein, die Farben laufen nach links unten aus (weg von Name und Überschrift).
     7 Bühne: großes Glasprisma rechts, Text links. Der Lichtstrahl läuft durch den Mauszeiger; ohne Maus wiegt er sich ganz langsam.
     Ablauf in beiden: Sobald das Lichtwerk bereit ist, fällt der Strahl ein, das Glas leuchtet auf, die Farben fächern sich auf; danach erscheinen Name,
     Überschrift und Knöpfe. Ein einziger Titel, kein zweites Deckblatt. Beim ersten Scrollen verblasst alles zusammen mit dem Auftakt. */
  function prisma() {
    var sec = document.querySelector('.lw-auftakt'), bild = q.get('bild') === '1';
    if (!sec || !ober || !window.LWPrisma) { signatur(); return; }
    var cv = document.createElement('canvas'); cv.className = 'lwp'; cv.setAttribute('aria-hidden', 'true');
    var pr = window.LWPrisma(cv); if (!pr) { signatur(); return; }
    var anker = document.createElement('span'); anker.className = 'lwp-anker'; anker.setAttribute('aria-hidden', 'true');
    ober.innerHTML = '<span class="lwp-name">' + MARKE + '</span>';
    if (n === '6') ober.insertBefore(anker, ober.firstChild); else sec.appendChild(anker);
    sec.insertBefore(cv, sec.firstChild);
    if (bild) html.setAttribute('data-lwi-bild', '1');
    var gross = n === '7', SENK = Math.PI / 2, schmal = false, maus = false;
    /* 7 am Rechner: Das Glas steht so, dass alle Farben hinauskommen, solange das Licht zwischen 39 Grad von links oben und 5 Grad von rechts oben einfällt
       (weiter links bliebe Blau im Glas hängen, weiter rechts verfehlt der Strahl die Fläche). Je flacher von links, desto breiter der Fächer. */
    var LINKS = SENK - .68, RECHTS = SENK + .08, RUHE = SENK - .44, w = RUHE, ziel = RUHE;

    function mass() {
      var C = cv.getBoundingClientRect(), A = anker.getBoundingClientRect(); if (!C.width || !A.width) return;
      var warSchmal = schmal; schmal = C.width < 761;
      if (gross && schmal !== warSchmal) { w = ziel = schmal ? SENK : RUHE; }
      var R = A.width * (gross ? .5 : .56), cx = A.left + A.width / 2 - C.left, cy = A.top + A.height / 2 - C.top;
      if (gross) pr.setze({ cx: cx, cy: cy, R: R, richtung: schmal ? SENK : SENK - .47, spiegel: !schmal, licht: w, ziel: .5, ein: 2600, weich: 0,
        lang: Math.max(260, R * 3.6), breite: Math.max(2.2, R * .026), streu: .012, tiefe: [R * .2, -R * .14] });
      /* 6: ein geschlossenes Zeichen. Kurzer Strahl von rechts oben, kurzer Fächer nach links unten: bleibt über der Überschrift und neben dem Namen */
      else pr.setze({ cx: cx, cy: cy, R: R, richtung: SENK + .36, spiegel: false, ziel: .5, ein: R * (bild ? 3.4 : 4.6), weich: R * 2.6,
        lang: R * (bild ? 2.1 : 1.8), breite: Math.max(1.3, R * .042), streu: .014, tiefe: [R * .17, -R * .12] });
    }
    /* 7: Das Licht neigt sich zum Mauszeiger. Zeiger weit links (dort stehen Text und Knöpfe): Licht flach von links, breiter Fächer; Zeiger rechts: steil von oben. */
    function zeiger(e) {
      var g = pr.lage(), C = cv.getBoundingClientRect(); if (!g || schmal || e.pointerType === 'touch') return;
      var dx = g.Z[0] - (e.clientX - C.left), dy = Math.max(g.Z[1] - (e.clientY - C.top), C.height * .3);
      var t = Math.max(0, Math.min(1, (Math.atan2(dx, dy) + .5) / 1.7));
      maus = true; ziel = RECHTS - t * (RECHTS - LINKS);
    }
    var t0 = 0, aktiv = true;
    function lauf(t) {
      if (!t0) t0 = t;
      if ((!maus || schmal) && !ruhig) ziel = (schmal ? SENK : RUHE) + (schmal ? .05 : .08) * Math.sin((t - t0) / 2600);   /* ohne Maus: ganz langsames Wiegen, damit das Bild auch im Stillstand lebt */
      var d = ziel - w; if (Math.abs(d) > .0003) { w += d * .075; pr.dreh(w); }
      if (aktiv) requestAnimationFrame(lauf);
    }
    function sicht() { var f = parseFloat(sec.style.getPropertyValue('--lw-fort')) || 0, a = f < .995; if (a !== aktiv) { aktiv = a; pr.an(a); if (a && gross) requestAnimationFrame(lauf); } }

    function los() {
      mass(); window.addEventListener('resize', mass);
      if (bild) { pr.start(true); html.classList.add('lwp-los'); return; }
      pr.start(ruhig);
      bereit(function () {
        mass(); pr.zuenden(); html.classList.add('lwp-los');
        if (gross) { window.addEventListener('pointermove', zeiger, { passive: true }); requestAnimationFrame(lauf); }
        window.addEventListener('scroll', sicht, { passive: true });
      });
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(los); else los();
  }
})();
