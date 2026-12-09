/* handwerk-hero.js: beide Schauraum-Heros (Seite 1 alle Gewerke, Seite 2 Dachdecker und Zimmerer). Helfer H, Neubau 09.12.2026.
   Texte, Reihenfolge und Ziele der Themen stehen im HTML (data-hw-hero, aus st_hero.py / st_dz_hero.py).
   Hier steht je Seite, wo ein Thema am Haus liegt: Blick (sicht), Licht, Schild am Modell (marke), Einzelteile (teile), anklickbare Zonen.
   Das Haus baut handwerk-schau-modell.js, Raum, Licht, Kamera und Bedienung handwerk-schau-buehne.js.

   Wege aus einem Thema heraus (Leon 09.12.: „literally locked“ darf nie wieder vorkommen):
   dasselbe Thema in der Leiste noch einmal · neben das Haus klicken · Esc · Knopf „Ganzes Haus“ (mit Pfeil) am Modell ·
   mit Mausrad, Fingern oder „−“ ganz herauszoomen · ein anderes Thema wählen wechselt direkt.
   Nachbesserung H2 10.12. (Leon: „rummelig“): beim Text nur noch Nummer, Name, EIN Satz und dieselben zwei Knöpfe; der zweite Knopf
   („Am Haus ausprobieren“) wird mit Thema zum Weg zum passenden Planer. Schilder am Modell zeigen den kurzen Namen wie die Leiste.

   Gewähltes Gewerk (Bauplan Abschnitt 4): html[data-hw-gewerk] und Ereignis „hw-gewerk“ { id, quelle: 'hero' }.
   Kommt das Ereignis von woanders (z. B. Abschnitt „gewerke“) und der Hero ist gut zu sehen, zeigt er das passende Thema. */
(function () {
  'use strict';
  var GRAD = Math.PI / 180, NEIG = 40 * GRAD, TAN = Math.tan(NEIG), COS = Math.cos(NEIG), SIN = Math.sin(NEIG), TRAUFE_Z = 4.55, LS = TRAUFE_Z / COS;
  function YR(z) { return 4.62 + (4 - Math.abs(z)) * TAN; }
  /* Punkt auf der vorderen Dachfläche: u entlang der Traufe, s die Fläche hinauf, n senkrecht zur Fläche (wie im Modell) */
  function hp(u, s, n) { return [u, YR(TRAUFE_Z) + s * SIN + n * COS, TRAUFE_Z - s * COS + n * SIN]; }
  var ZN = [0, COS, SIN];   // Normale der vorderen Dachfläche
  function komma(x, n) { return x.toFixed(n).replace('.', ','); }

  /* ------------------------------------------------------------------ Seite 1: neun Gewerke */
  var ALLGEMEIN = {
    heim: { t: [-1.3, 3.3, 0.5], az: 38, el: 15, r: 5.5 }, heimLicht: { z: [-1.8, 1.5, 1.4], az: 50, el: 44, r: 11.5 }, heimRHandy: 6.9, start: 'carport',
    themen: {
      dach: { art: 'hin', dauer: 1.7, zonen: ['dach', 'lagen'], sicht: { t: [3.5, 6.9, 2.7], az: 42, el: 30, r: 4.2 }, licht: { z: [3.6, 6.6, 2.4], az: 30, el: 58, r: 4.8 },
        marke: { p: hp(3.4, 4.9, 0.1), zug: ZN, n: ZN, g: 0.05 },
        teile: [['Dachziegel', hp(5.0, 5.75, 2.14)], ['Lattung', hp(5.0, 5.85, 1.42)], ['Unterdeckbahn', hp(5.0, 5.9, 0.825)], ['Schalung', hp(5.0, 5.9, 0.41)], ['Sparren und Dämmung', hp(4.96, 5.8, -0.1)]] },
      dachstuhl: { art: 'hin', dauer: 2.6, zonen: ['dachstuhl'], sicht: { t: [-0.2, 5.9, 0], az: 34, el: 36, r: 5.9 }, licht: { z: [0, 6, 0], az: 50, el: 55, r: 7.6 },
        marke: { p: [4.98, 7.55, -0.6], zug: [0.5, 1, 0], n: [1, 0, 0], g: -0.05 },
        teile: [['Sparren', [4.96, YR(2.3) - 0.1, 2.3]], ['Firstpfette', [5.0, YR(0) - 0.4, 0]], ['Zange', [4.9, 6.5, -1.2]], ['Fußpfette', [5.0, 4.43, -3.71]]] },
      solar: { art: 'hin', dauer: 2.4, zonen: ['solar', 'solarfeld', 'strom'], sicht: { t: [-2.7, 6.4, 2.3], az: 4, el: 30, r: 3.9 }, licht: { z: [-2.7, 6, 2.4], az: 20, el: 55, r: 4.6 },
        marke: { p: hp(-2.7, 4.75, 0.2), zug: ZN, n: ZN, g: 0.05 },
        teile: [['Sechs Module', hp(-1.06, 4.0, 0.2)], ['Schienen', hp(-1.0, 1.55, 0.155)]] },
      fenster: { art: 'hin', dauer: 2.4, zonen: ['fenster', 'dachfenster'], sicht: { t: [0.9, 2.9, 4.6], az: 36, el: 10, r: 4.6 }, licht: { z: [0.6, 1.6, 4.6], az: 34, el: 27, r: 5.4 },
        marke: { p: [-0.6, 1.22, 4.0], zug: [0, -1, 0.5], n: [0, 0, 1], g: 0.12, l: 30 },
        teile: [['Haustür', [-2.05, 2.4, 4.72]], ['Fenster, zwei Flügel', [0.2, 2.5, 4.72]], ['Schiebetür', [4.35, 2.5, 4.68]], ['Laibung', [-1.4, 1.5, 3.9]]] },
      fassade: { art: 'hin', dauer: 1.6, zonen: ['fassade'], sicht: { t: [1.2, 1.8, 4.6], az: 50, el: 12, r: 2.8 }, licht: { z: [1.1, 1.7, 4.6], az: 62, el: 38, r: 3.3 },
        marke: { p: [1.0, 2.9, 4.0], zug: [0, 1, 0], n: [0, 0, 1], g: 0.12, l: 22 },
        teile: [['Putz', [1.5, 2.85, 5.49]], ['Gewebe', [1.5, 2.85, 4.975]], ['Dämmung', [1.5, 2.85, 4.41]], ['Mauerwerk', [1.0, 2.2, 3.84]]] },
      carport: { art: 'bau', dauer: 3.4, zonen: ['carport'], sicht: { t: [-6.9, 1.5, 1.4], az: -44, el: 12, r: 4.8 }, licht: { z: [-6.9, 1.3, 1.2], az: -28, el: 44, r: 5.8 },
        marke: { p: [-8.45, 2.66, 3.9], zug: [-0.2, 1, 0.2], n: [-0.6, 0, 0.8], g: -0.45, l: 34 },
        teile: [['Pfosten', [-8.39, 1.1, 3.81]], ['Kopfband', [-8.41, 2.0, 3.4]], ['Sparren', [-7.6, 2.57, 4.01]], ['Pfette', [-8.39, 2.4, 0.2]]] },
      boden: { art: 'bau', dauer: 4.2, zonen: ['boden'], sicht: { t: [3.2, 1.0, 3.2], az: 68, el: 24, r: 5.0 }, licht: { z: [3.2, 0.5, 2.5], az: 78, el: 34, r: 6.0 },
        marke: { p: [4.98, 0.43, 2.4], zug: [1, -0.6, 0.4], n: [1, 0, 0], g: 0.1 },
        teile: [['Parkett', [5.0, 0.43, 0.6]], ['Estrich', [5.0, 0.38, -1.6]], ['Terrassendielen', [4.78, 0.31, 5.6]], ['Unterbau', [4.78, 0.24, 7.2]]] },
      bad: { art: 'bau', dauer: 3.4, zonen: ['bad'], sicht: { t: [3.6, 3.6, -0.8], az: 86, el: 14, r: 4.5 }, licht: { z: [3.4, 3.6, -0.8], az: 82, el: 24, r: 5.0 },
        marke: { p: [4.98, 4.9, -2.4], zug: [1, 0.3, -0.5], n: [1, 0, 0], g: 0.1 },
        teile: [['Wandfliesen', [1.3, 5.2, -2.3]], ['Heizungsrohre aus Kupfer', [4.82, 3.5, -3.48]], ['Warmwasserspeicher', [4.25, 1.5, -2.67]], ['Handtuchheizkörper', [1.33, 4.7, -1.3]]] },
      schaden: { art: 'hin', dauer: 0.7, lebt: true, sucher: true, zonen: ['schaden'], sicht: { t: [-4.3, 2.5, 4.4], az: -16, el: 8, r: 3.1 }, licht: { z: [-4.5, 2.5, 4.3], az: 8, el: 38, r: 3.6 },
        marke: { p: [-5.2, 3.6, 4.65], zug: [-0.25, 1, 0.3], n: [-0.37, 0, 0.93], g: 0, l: 58 },
        teile: [['Rinne hängt', [-5.2, 3.6, 4.65]], ['Fallrohr abgerissen', [-4.6, 1.7, 4.5]], ['Wasserfleck', [-3.7, 3.5, 4.0]]] }
    }
  };

  /* ------------------------------------------------------------------ Seite 2: Dachdecker und Zimmerer (dasselbe Haus, Blick aufs Dach) */
  var FL = 2 * 10.35 * LS;   // Dachfläche des Modells: zwei Flächen, Traufe 10,35 m, Sparrenlänge 5,94 m
  var DZ = {
    heim: { t: [-0.9, 4.35, 0.5], az: 34, el: 27, r: 5.45 }, heimLicht: { z: [-1.2, 4.2, 1.2], az: 46, el: 52, r: 10.8 }, heimRHandy: 6.6, start: 'dachstuhl',
    themen: {
      datei: { art: 'hin', dauer: 3.4, anim: 'datei', zonen: [], sicht: { t: [-0.2, 5.9, 0], az: 26, el: 42, r: 6.0 }, licht: { z: [0, 6, 0], az: 44, el: 58, r: 7.8 },
        marke: { p: [-3.3, YR(0) + 0.24, 0], zug: [0, 1, 0], n: [0, 0.8, 0.6], g: 0.02, l: 40 },
        teile: [['28 Sparren', [4.96, YR(2.6) - 0.1, 2.6]], ['Firstpfette', [5.0, YR(0) - 0.4, 0]], ['Zangen', [4.9, 6.5, -1.2]], ['2 Fußpfetten', [5.0, 4.43, -3.71]]] },
      dachstuhl: { art: 'hin', dauer: 2.6, zonen: ['dachstuhl'], sicht: { t: [-0.2, 5.9, 0], az: 34, el: 36, r: 5.9 }, licht: { z: [0, 6, 0], az: 50, el: 55, r: 7.6 },
        marke: { p: [4.98, 7.55, -0.6], zug: [0.5, 1, 0], n: [1, 0, 0], g: -0.05 },
        teile: [['Sparren', [4.96, YR(2.3) - 0.1, 2.3]], ['Firstpfette', [5.0, YR(0) - 0.4, 0]], ['Zange', [4.9, 6.5, -1.2]], ['Fußpfette', [5.0, 4.43, -3.71]]] },
      rechner: { art: 'hin', dauer: 1.5, anim: 'rechner', zonen: ['dach', 'solarfeld'], sicht: { t: [-0.3, 5.7, 2.4], az: 18, el: 34, r: 5.6 }, licht: { z: [0, 6, 2.3], az: 30, el: 60, r: 7.2 },
        marke: { p: hp(-2.7, 4.75, 0.2), zug: ZN, n: ZN, g: 0.05 },
        teile: [['Traufe ' + komma(10.35, 2) + ' m', hp(-1.2, -0.42, 0.32)], ['Sparrenlänge ' + komma(LS, 2) + ' m', hp(5.42, LS * 0.55, 0.32)], ['Neigung 40°', hp(5.0, 0.7, 0.12)], ['Dachfläche ' + Math.round(FL) + ' m²', hp(-1.6, 3.3, 0.16)]] },
      dachfenster: { art: 'hin', dauer: 1.8, anim: 'dachfenster', zonen: ['dachfenster', 'gaube'], sicht: { t: hp(0.6, 3.0, 0.3), az: 14, el: 24, r: 2.5 }, licht: { z: hp(0.6, 3.1, 0.2), az: 26, el: 56, r: 3.1 },
        marke: { p: hp(0.6, 3.76, 0.22), zug: ZN, n: ZN, g: 0.05, l: 30 },
        teile: [['Dachfenster', hp(0.96, 3.3, 0.2)], ['Eindeckrahmen', hp(0.2, 2.42, 0.14)], ['Wechsel im Sparrenfeld', hp(0.6, 3.8, -0.05)]] },
      schichten: { art: 'hin', dauer: 1.7, anim: 'dach', zonen: ['lagen'], sicht: { t: [3.5, 6.9, 2.7], az: 42, el: 30, r: 4.2 }, licht: { z: [3.6, 6.6, 2.4], az: 30, el: 58, r: 4.8 },
        marke: { p: hp(3.6, 4.6, 0.1), zug: ZN, n: ZN, g: 0.05 },
        teile: [['Dachziegel', hp(5.0, 5.75, 2.14)], ['Lattung', hp(5.0, 5.85, 1.42)], ['Unterdeckbahn', hp(5.0, 5.9, 0.825)], ['Schalung', hp(5.0, 5.9, 0.41)], ['Sparren und Dämmung', hp(4.96, 5.8, -0.1)]] },
      schaden: { art: 'hin', dauer: 0.7, lebt: true, zonen: ['schaden'], sicht: { t: [-4.3, 3.0, 4.4], az: -14, el: 12, r: 3.0 }, licht: { z: [-4.5, 3.0, 4.3], az: 8, el: 40, r: 3.4 },
        marke: { p: [-5.2, 3.6, 4.65], zug: [-0.25, 1, 0.3], n: [-0.37, 0, 0.93], g: 0, l: 58 },
        teile: [['Rinne hängt', [-5.2, 3.6, 4.65]], ['Fallrohr abgerissen', [-4.6, 1.7, 4.5]], ['Wasserfleck', [-3.7, 3.5, 4.0]]] },
      anbau: { art: 'bau', dauer: 3.4, anim: 'carport', zonen: ['carport'], sicht: { t: [-6.9, 1.5, 1.4], az: -44, el: 12, r: 4.8 }, licht: { z: [-6.9, 1.3, 1.2], az: -28, el: 44, r: 5.8 },
        marke: { p: [-8.45, 2.66, 3.9], zug: [-0.2, 1, 0.2], n: [-0.6, 0, 0.8], g: -0.45, l: 34 },
        teile: [['Pfosten', [-8.39, 1.1, 3.81]], ['Kopfband', [-8.41, 2.0, 3.4]], ['Sparren', [-7.6, 2.57, 4.01]], ['Pfette', [-8.39, 2.4, 0.2]]] }
    }
  };
  var SEITEN = { allgemein: ALLGEMEIN, dz: DZ };
  var NS = 'http://www.w3.org/2000/svg';
  function klemm(v, a, b) { return v < a ? a : v > b ? b : v; }
  function zz(i) { return (i < 9 ? '0' : '') + (i + 1); }

  HW.station('hero', function (el, HW) {
    var d; try { d = JSON.parse(el.getAttribute('data-hw-hero') || '{}'); } catch (e) { d = null; }
    var S = d && SEITEN[d.seite]; if (!S || !d.themen || !d.themen.length) throw new Error('Hero: Daten fehlen');
    function q(n) { return el.querySelector('[data-hw-hero-' + n + ']'); }
    var hero = el.querySelector('.hw-hero'), platz = q('buehne'), raum = q('raum'), marken = q('marken'), linien = q('linien'), leiste = q('leiste'), sucher = q('sucher'), zeiger = q('zeiger');
    var box = q('themabox'), satz = q('satz'), hinweis = q('hinweis'), bedien = q('bedien'), probier = q('probier'), haupt = q('haupt'), ansage = q('ansage'), weiter = q('weiter');
    var schmal = window.matchMedia('(max-width: 860px)'), grob = window.matchMedia('(pointer: coarse)').matches, ruhig = HW.ruhig();
    /* Themen: Texte aus dem HTML, Lage am Haus aus der Tabelle oben */
    var TH = [], nachId = {};
    d.themen.forEach(function (t, i) {
      var r = S.themen[t.id]; if (!r) return;
      var th = { id: t.id, nr: i, text: t, art: r.art, dauer: r.dauer, anim: r.anim, lebt: r.lebt, sucher: r.sucher, zonen: r.zonen, sicht: r.sicht, licht: r.licht, marke: r.marke, teile: r.teile,
        knopf: leiste.querySelector('[data-hw-hero-thema="' + t.id + '"]') };
      TH.push(th); nachId[t.id] = th;
    });

    function rahmen(B, H) {
      var r = raum.getBoundingClientRect(), h = hero.getBoundingClientRect(), eng = schmal.matches;
      return { cx: (r.left - h.left + r.width / 2) / B - (eng ? 0 : 0.014), cy: (r.top - h.top + r.height / 2) / H, rw: r.width / B * (eng ? 1 : 0.8), rh: r.height / H * (eng ? 1 : 0.84) };
    }
    var api = null;
    if (window.HWSchau && HWSchau.buehne && window.THREE) {
      api = HWSchau.buehne(platz, { themen: TH, heim: S.heim, heimLicht: S.heimLicht, heimR: schmal.matches ? S.heimRHandy : 0, handy: schmal.matches || grob, ruhig: ruhig, rahmen: rahmen,
        label: 'Hausmodell zum Drehen und Zoomen. Pfeiltasten drehen, Plus und Minus zoomen. Die Themen stehen als Knöpfe darunter.',
        beiBild: zeichne, beiThema: themaGewaehlt, beiBedienung: function () { hinweis.classList.add('hw-h-weg'); }, beiUeber: ueberfahren });
    }
    el.hwSchau = api;   // für Prüfungen und für das Werkzeug st_hero.py --bilder
    if (!api) el.classList.add('hw-hero-ohne3d');
    else { bedien.hidden = false; hinweis.hidden = false; }

    /* ---------- Schilder am Modell, Einzelteile, Linien ---------- */
    function neu(tag, klasse, html) { var e = document.createElement(tag); if (klasse) e.className = klasse; if (html != null) e.innerHTML = html; return e; }
    function svg(tag, klasse) { var e = document.createElementNS(NS, tag); if (klasse) e.setAttribute('class', klasse); linien.appendChild(e); return e; }
    var marke = [], teil = {};
    if (api) TH.forEach(function (th) {
      var tx = th.text, m = neu('button', null, '<span class="hw-hero-nr">' + zz(th.nr) + '</span><span class="hw-hero-wort"></span>'); m.type = 'button'; m.setAttribute('tabindex', '-1'); m.setAttribute('aria-hidden', 'true');
      m.querySelector('.hw-hero-wort').textContent = tx.marke || tx.kurz || tx.name;
      m.addEventListener('click', function () { waehle(th.id, 'schild'); });
      m.addEventListener('pointerenter', function () { th.knopf.classList.add('hw-h-ueber'); }); m.addEventListener('pointerleave', function () { th.knopf.classList.remove('hw-h-ueber'); });
      marken.appendChild(m);
      var mm = { th: th, d: th.marke, e: m, unter: svg('path', 'hw-h-unter'), linie: svg('path'), punkt: svg('rect'), b: 0, h: 0 }; marke.push(mm); th.schild = mm;
      teil[th.id] = th.teile.map(function (t) { var s = neu('span', 'hw-hero-teil hw-h-weg'); s.textContent = t[0]; marken.appendChild(s); return { e: s, p: t[1], unter: svg('path', 'hw-h-unter hw-h-weg'), linie: svg('path', 'hw-h-teil hw-h-weg'), b: 0 }; });
    });
    function messen() { if (!api) return; hero.style.setProperty('--hero-bedien-b', bedien.offsetWidth + 'px'); marke.forEach(function (m) { m.b = m.e.offsetWidth; m.h = m.e.offsetHeight; }); Object.keys(teil).forEach(function (k) { teil[k].forEach(function (t) { t.b = t.e.offsetWidth; }); }); api.neu(); }
    messen(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(messen);
    var gz = 0; window.addEventListener('resize', function () { clearTimeout(gz); gz = setTimeout(messen, 120); });

    var sichtTeile = null, minusAus = null, heimAus = null, nahAlt = false;
    function setze(e, x, y) { e.style.transform = 'translate3d(' + Math.round(x) + 'px,' + Math.round(y) + 'px,0)'; }
    function zeige(e, an) { if (an) e.classList.remove('hw-h-weg'); else e.classList.add('hw-h-weg'); }
    function sicht(o, an) { zeige(o.e, an); zeige(o.linie, an); zeige(o.unter, an); if (o.punkt) zeige(o.punkt, an); }
    function pfad(o, dd) { o.linie.setAttribute('d', dd); o.unter.setAttribute('d', dd); }
    /* nach jedem gezeichneten Bild: Schilder und Linien an das Modell setzen */
    var erstes = true;
    function zeichne() {
      if (!api) return;
      if (erstes) { erstes = false; el.classList.add('hw-hero-laeuft'); }   // erstes Bild steht: Modell einblenden
      var a = api.aktiv(), B = hero.clientWidth, H = hero.clientHeight, eng = schmal.matches, raus = api.ganzRaus();
      var mAus = raus && !a; if (mAus !== minusAus) { minusAus = mAus; bedien.querySelector('[data-hw-hero-zoom="raus"]').disabled = mAus; }
      var zh = api.zuhause(); if (zh !== heimAus) { heimAus = zh; bedien.querySelector('[data-hw-hero-heim]').disabled = zh; }
      var nah = !eng && (!raus || !!a); if (nah !== nahAlt) { nahAlt = nah; hero.classList.toggle('hw-hero-nah', nah); }
      var hr = hero.getBoundingClientRect(), rr = raum.getBoundingClientRect(), lr = leiste.getBoundingClientRect();
      var rl = rr.left - hr.left, oben = Math.max(70, rr.top - hr.top - 30), unten = lr.top - hr.top - 14;
      var br = bedien.getBoundingClientRect(), bl = br.left - hr.left - 8, bt = br.top - hr.top - 4;   // Schilder weichen den Knöpfen am Modell aus
      if (!eng && !hinweis.classList.contains('hw-h-weg') && hinweis.offsetWidth) { var hz = hinweis.getBoundingClientRect(); bl = Math.min(bl, hz.left - hr.left - 8); bt = Math.min(bt, hz.top - hr.top - 4); }   // ... und dem Bediensatz daneben, solange er zu sehen ist
      var zeigeMarken = !eng && !a && api.zoomStufe() < 0.3, vis0 = [];
      marke.forEach(function (m) {   // kurzes Schild direkt am Bauteil, Rückseiten blenden aus
        var dd = m.d, p = api.punkt(dd.p), ok = zeigeMarken && p.vorn && api.zuSehen(dd.p, dd.n, dd.g);
        if (ok) {
          var qq = api.punkt([dd.p[0] + dd.zug[0], dd.p[1] + dd.zug[1], dd.p[2] + dd.zug[2]]), dx = qq.x - p.x, dy = qq.y - p.y, l = Math.hypot(dx, dy);
          if (l < 8) { dx = 0; dy = -1; } else { dx /= l; dy /= l; }
          var l0 = dd.l || 44, ex = p.x + dx * l0, ey = p.y + dy * l0, quer = Math.abs(dx) > Math.abs(dy) * 0.9;
          m.x = p.x; m.y = p.y; m.kx = Math.min(quer ? (dx > 0 ? ex : ex - m.b) : ex - m.b / 2, B - 20 - m.b); m.ky = quer ? ey - m.h / 2 : (dy < 0 ? ey - m.h : ey);
          if (m.kx + m.b > bl && m.ky + m.h > bt) m.ky = bt - m.h;
          ok = m.kx > rl - 70 && m.ky > oben && m.ky + m.h < unten && p.x < B - 8;
        }
        if (ok) vis0.push(m); else sicht(m, false);
      });
      vis0.sort(function (p, q2) { return p.ky - q2.ky; });
      vis0.forEach(function (m, i) {
        for (var j = 0; j < i; j++) { var o = vis0[j]; if (m.kx < o.kx + o.b + 6 && m.kx + m.b + 6 > o.kx && m.ky < o.ky + o.h + 2 && m.ky + m.h + 2 > o.ky) m.ky = o.ky + o.h + 2; }
        var ax = klemm(m.x, m.kx + 6, m.kx + m.b - 6), ay = klemm(m.y, m.ky + 7, m.ky + m.h - 7);
        setze(m.e, m.kx, m.ky); pfad(m, 'M' + m.x.toFixed(1) + ' ' + m.y.toFixed(1) + 'L' + ax.toFixed(1) + ' ' + ay.toFixed(1));
        m.punkt.setAttribute('x', (m.x - 2.5).toFixed(1)); m.punkt.setAttribute('y', (m.y - 2.5).toFixed(1)); m.punkt.setAttribute('width', 5); m.punkt.setAttribute('height', 5); sicht(m, true);
      });
      // Einzelteile des gewählten Themas
      if (sichtTeile && sichtTeile !== a) { teil[sichtTeile].forEach(function (t) { sicht(t, false); }); sichtTeile = null; }
      if (a && !eng) {
        sichtTeile = a; var fertig = api.fertig(a), ts = teil[a], vis = [];
        ts.forEach(function (t) { var p = api.punkt(t.p); t.x = p.x; t.y = p.y; var ok = fertig && p.vorn && p.x > rl - 60 && p.x < B - 40 && p.y > oben + 8 && p.y < unten - 6 && !(p.x + 44 + t.b > bl && p.y + 8 > bt); sicht(t, ok); if (ok) vis.push(t); });
        vis.sort(function (p, q2) { return p.y - q2.y; });
        vis.forEach(function (t, i) { t.ly = t.y - 18; if (i && t.ly < vis[i - 1].ly + 27) t.ly = vis[i - 1].ly + 27; var nachLinks = t.x + 44 + t.b > B - 24, x1 = nachLinks ? t.x - 40 : t.x + 40; setze(t.e, nachLinks ? x1 - t.b : x1, t.ly - 12); pfad(t, 'M' + t.x.toFixed(1) + ' ' + t.y.toFixed(1) + 'L' + (nachLinks ? t.x - 16 : t.x + 16).toFixed(1) + ' ' + t.ly.toFixed(1) + 'H' + x1.toFixed(1)); });
      }
      // Sucher (vier Ecken) beim Thema Schaden melden
      if (a && nachId[a].sucher) { var p1 = api.punkt([-5.65, 4.45, 4.7]), p2 = api.punkt([-3.2, 0.7, 4.6]), x0 = Math.min(p1.x, p2.x), y0 = Math.min(p1.y, p2.y); sucher.style.transform = 'translate3d(' + Math.round(x0) + 'px,' + Math.round(y0) + 'px,0)'; sucher.style.width = Math.round(Math.abs(p2.x - p1.x)) + 'px'; sucher.style.height = Math.round(Math.abs(p2.y - p1.y)) + 'px'; }
    }

    /* ---------- Überfahren eines Bauteils (nur Maus): kleines Schild am Zeiger, Eintrag der Leiste hebt sich ---------- */
    var ueberAlt = null;
    function ueberfahren(id, x, y) {
      if (id !== ueberAlt) {
        if (ueberAlt && nachId[ueberAlt]) { nachId[ueberAlt].knopf.classList.remove('hw-h-ueber'); if (nachId[ueberAlt].schild) nachId[ueberAlt].schild.e.classList.remove('hw-h-ueber'); }
        ueberAlt = id;
        if (id) { var th = nachId[id]; th.knopf.classList.add('hw-h-ueber'); if (th.schild) th.schild.e.classList.add('hw-h-ueber'); zeiger.innerHTML = '<span class="hw-hero-nr">' + zz(th.nr) + '</span>'; zeiger.appendChild(document.createTextNode(th.text.name)); }
        zeiger.classList.toggle('hw-h-an', !!id);
      }
      if (id && x != null) { var h = hero.getBoundingClientRect(); setze(zeiger, klemm(x - h.left + 16, 8, h.width - zeiger.offsetWidth - 8), y - h.top + 18); }
    }

    /* ---------- Thema wählen und verlassen ---------- */
    function waehle(id, quelle) { if (api) api.waehle(id, quelle); else themaGewaehlt(id, quelle); }
    function heim(quelle) { if (api) api.heim(quelle); else themaGewaehlt(null, quelle); }
    var aktivOhne = null, fotoZeit = [];
    function aktiv() { return api ? api.aktiv() : aktivOhne; }
    function themaGewaehlt(id, quelle) {
      aktivOhne = id; var th = id ? nachId[id] : null;
      TH.forEach(function (t) { t.knopf.setAttribute('aria-pressed', t === th ? 'true' : 'false'); });
      if (th) {
        var tx = th.text;
        q('zahl').textContent = zz(th.nr); q('wort').textContent = tx.name; q('wer').textContent = tx.wer || ''; q('themasatz').textContent = tx.satz || '';
        if (tx.ziel) { weiter.setAttribute('href', tx.ziel); q('weitertext').textContent = tx.zielText || 'Weiter'; }
        if (schmal.matches && leiste.scrollTo) leiste.scrollTo({ left: Math.max(0, th.knopf.offsetLeft - 20), behavior: HW.ruhig() ? 'auto' : 'smooth' });
        hinweis.classList.add('hw-h-weg');
        ansage.textContent = 'Thema ' + tx.name + ' gewählt. Mit Escape zurück zum ganzen Haus.';
      } else if (quelle) ansage.textContent = 'Ganzes Haus.';
      satz.hidden = !!th; box.hidden = !th; box.classList.remove('hw-h-neu'); weiter.classList.remove('hw-h-neu');
      if (th) { void box.offsetWidth; box.classList.add('hw-h-neu'); weiter.classList.add('hw-h-neu'); }
      hero.classList.toggle('hw-hero-thema-an', !!th);
      if (!api) bedien.hidden = !th;   // ohne 3D: „Ganzes Haus“ führt trotzdem aus dem Thema zurück (die Zoom-Knöpfe blendet hero.css aus)
      fotoZeit.forEach(clearTimeout); fotoZeit = []; sucher.classList.remove('hw-h-an', 'hw-h-blitz');
      if (th && th.sucher && api) {
        var st = sucher.querySelector('span'), still = HW.ruhig(); st.textContent = 'Foto 1 von 3';
        fotoZeit.push(setTimeout(function () { sucher.classList.add('hw-h-an'); }, still ? 0 : 1300));
        [1, 2, 3].forEach(function (n) { fotoZeit.push(setTimeout(function () { st.textContent = 'Foto ' + n + ' von 3'; sucher.classList.remove('hw-h-blitz'); void sucher.offsetWidth; sucher.classList.add('hw-h-blitz'); }, (still ? 0 : 1300) + n * 900)); });
      }
      probier.hidden = !!(th && th.text.ziel); weiter.hidden = !(th && th.text.ziel);   // zweiter Knopf: ohne Thema „Am Haus ausprobieren“, mit Thema der Weg zum Planer
      haupt.setAttribute('data-hw-wunsch', d.wunsch + (th ? ' Angesehen im Modell: ' + th.text.name + '.' : ''));
      if (th && quelle !== 'gewerk') {   // gewähltes Gewerk für die Abschnitte darunter (Bauplan Abschnitt 4)
        document.documentElement.dataset.hwGewerk = th.text.gewerk;
        document.dispatchEvent(new CustomEvent('hw-gewerk', { detail: { id: th.text.gewerk, quelle: 'hero', thema: th.id } }));
        HW.ereignis('Einstieg: Thema', th.id, el);
      }
    }

    leiste.addEventListener('click', function (e) {
      var b = e.target.closest('[data-hw-hero-thema]'); if (!b) return; var id = b.getAttribute('data-hw-hero-thema');
      if (aktiv() === id) heim('leiste'); else waehle(id, 'leiste');
    });
    el.addEventListener('click', function (e) {
      var t = e.target.closest('[data-hw-hero-heim],[data-hw-hero-zoom],[data-hw-hero-probier]'); if (!t) return;
      if (t.hasAttribute('data-hw-hero-heim')) { heim('knopf'); return; }
      if (t.hasAttribute('data-hw-hero-zoom')) { if (api) api.zoom(t.getAttribute('data-hw-hero-zoom') === 'rein' ? 0.62 : 1 / 0.62); return; }
      if (!api) return;   // ohne 3D bleibt der zweite Knopf ein normaler Sprung zu einem Abschnitt weiter unten
      e.preventDefault(); waehle(nachId[S.start] ? S.start : TH[0].id, 'knopf'); hinweis.classList.add('hw-h-weg');
      var n = q('name'); try { n.focus({ preventScroll: true }); } catch (x) { }
    });
    if (api) probier.setAttribute('role', 'button'); else probier.textContent = probier.getAttribute('data-hw-hero-ohne') || probier.textContent;

    /* Esc führt immer zurück zum ganzen Haus, solange der Hero zu sehen ist */
    var anteil = 1;
    if (window.IntersectionObserver) new IntersectionObserver(function (es) { anteil = es[es.length - 1].intersectionRatio; }, { threshold: [0, 0.25, 0.5, 0.75, 1] }).observe(hero);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && aktiv() && anteil > 0) heim('esc'); });
    /* Gewerk von woanders gewählt: passendes Thema zeigen, wenn der Hero gut zu sehen ist (eigene Ereignisse übergehen) */
    document.addEventListener('hw-gewerk', function (e) {
      var g = e.detail; if (!g || g.quelle === 'hero' || anteil < 0.5) return;
      var th = null; TH.forEach(function (t) { if (!th && t.text.gewerk === g.id) th = t; });
      if (th && aktiv() !== th.id) waehle(th.id, 'gewerk');
    });

    HW.beiRuhigWechsel(function (r) { ruhig = r; if (api) api.setzeRuhig(r); });
    function wechselGroesse() { if (api) { api.groesse(); messen(); } }
    if (schmal.addEventListener) schmal.addEventListener('change', wechselGroesse); else if (schmal.addListener) schmal.addListener(wechselGroesse);
    HW.beiKlassenWechsel(function () { setTimeout(wechselGroesse, 60); });

    /* Standbild für st_hero.py --bilder: das Feld des Modells (ohne Text) aus dem laufenden Bild */
    if (api) api.standbild = function () {
      // Ausschnitt = Feld des Modells, etwas groesser (das Haus ragt ueber das Feld hinaus); dieselben Zugaben stehen in hero.css bei .hw-hero-standbild
      var r = raum.getBoundingClientRect(), h = hero.getBoundingClientRect(), zx = h.width * 0.04, zy = h.height * 0.02;
      var x0 = Math.max(0, r.left - h.left - zx), x1 = Math.min(h.width, r.right - h.left + zx), y0 = Math.max(0, r.top - h.top - zy), y1 = Math.min(h.height, r.bottom - h.top + zy);
      var url = api.bildDaten('image/png', undefined, 2), c = api.canvas;
      return { url: url, faktor: 2, feld: [x0, y0, x1 - x0, y1 - y0] };
    };
  });
})();
