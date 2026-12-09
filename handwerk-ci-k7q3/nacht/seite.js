/* CI-Vorschlag "Nachtschicht": Verdrahtung der Schauseite (Hero, Planer, Menü, Laser-Fortschritt). */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var STILL = /[?&]still/.test(location.search);
  var RUHIG = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  function z2(n) { return (n < 10 ? '0' : '') + n; }
  function de(x, n) { return x.toFixed(n).replace('.', ','); }

  /* ---- Menü */
  var menue = $('menue'), lade = $('lade');
  function menueZu() { lade.classList.remove('offen'); document.body.classList.remove('lade-offen'); menue.setAttribute('aria-expanded', 'false'); menue.setAttribute('aria-label', 'Menü öffnen'); }
  if (menue) {
    menue.addEventListener('click', function () { var auf = !lade.classList.contains('offen'); if (!auf) return menueZu(); lade.classList.add('offen'); document.body.classList.add('lade-offen'); menue.setAttribute('aria-expanded', 'true'); menue.setAttribute('aria-label', 'Menü schließen'); });
    lade.addEventListener('click', function (e) { if (e.target.tagName === 'A') menueZu(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') menueZu(); });
  }

  /* ---- Laser als Fortschritt am linken Rand */
  var lauf = document.querySelector('.laserlauf');
  if (lauf) {
    var strich = lauf.querySelector('i');
    var marken = function () {
      Array.prototype.slice.call(lauf.querySelectorAll('b')).forEach(function (b) { lauf.removeChild(b); });
      var h = document.documentElement.scrollHeight - innerHeight; if (h <= 0) return;
      Array.prototype.slice.call(document.querySelectorAll('main > section')).forEach(function (s, i) { if (!i) return; var b = document.createElement('b'); b.style.top = Math.min(100, s.offsetTop / h * 100) + '%'; lauf.appendChild(b); });
    };
    var rolle = function () { var h = document.documentElement.scrollHeight - innerHeight; strich.style.setProperty('--lauf', (h > 0 ? Math.min(1, scrollY / h) * 100 : 0) + '%'); };
    addEventListener('scroll', rolle, { passive: true }); addEventListener('resize', function () { marken(); rolle(); }); setTimeout(function () { marken(); rolle(); }, 300);
  }

  if (!window.Nacht || !window.HWHolz) return;

  /* ---- Hero */
  var hb = $('hero-buehne');
  if (hb) {
    var zahl = $('zahl'), ztext = $('zahl-text'), knopf = $('aufbauen'), ktext = $('aufbauen-text'), st = { h: 0, hg: 0, z: 0, zg: 0 }, D = window.NACHT_DECKUNG;
    var anzeige = function () {
      var ziegel = st.zg && st.h >= st.hg && st.z > 0;
      zahl.textContent = ziegel ? st.z : z2(st.h);
      ztext.innerHTML = ziegel ? 'von ' + st.zg + '<br>Ziegeln liegen' : 'von ' + st.hg + '<br>Hölzern stehen';
      var a = D ? (D.anteil || 0.56) : 1, f = (st.hg ? st.h / st.hg : 0) * a + (st.zg ? st.z / st.zg : 0) * (1 - a);
      knopf.style.setProperty('--fort', (f * 100).toFixed(1) + '%');
    };
    var hero = new Nacht(hb, {
      dauer: window.NACHT_DAUER || 10, label: 'Dachstuhl in einer Werkhalle bei Nacht. Mit der Maus oder dem Finger drehbar.',
      blick: window.NACHT_BLICK || { az: 0.72, el: 0.125, dist: 31.5, ziel: [0, 2.6, 0], fov: 29, vx: 0.07, vy: -0.115 },
      lampe: { h: 7.3 }, onGefasst: function () { hb.parentNode.classList.add('gefasst'); },
      blickHoch: window.NACHT_BLICK_HOCH || { az: 0.5, el: 0.12, dist: 38, ziel: [0, 3.3, 0], fov: 44, vx: 0, vy: -0.07 },
      laser: window.NACHT_LASER,
      deckDauer: 1,
      onZahl: function (n, g) { st.h = n; st.hg = g; anzeige(); },
      onDeck: function (n, g) { st.z = n; st.zg = g; anzeige(); },
      onFertig: function () { ktext.textContent = 'Neu aufbauen'; }
    });
    var m = window.NACHT_MODELL ? window.NACHT_MODELL() : HWHolz.dachstuhl({ breite: 8000, laenge: 9000, umgebung: false });
    hero.laden(m, { aufbock: 0.55, start: STILL || RUHIG ? 1 : 0, deckung: D });
    if (STILL || RUHIG) { hero.probe({ f: 1 }); ktext.textContent = 'Neu aufbauen'; }
    else setTimeout(function () { ktext.textContent = 'Baut auf'; hero.aufbauen(); }, 1100);
    knopf.addEventListener('click', function () { ktext.textContent = 'Baut auf'; hero.aufbauen(); });
    window.HERO = hero;
  }

  /* ---- Carport-Planer */
  var pb = $('planer-buehne');
  if (pb) {
    var FRAGEN = [
      { k: 'breite', frage: 'Wie breit soll die Einfahrt sein?', wahl: [
        { w: 2700, t: '2,70', g: 'Reicht für einen Kleinwagen.' },
        { w: 3000, t: '3,00', v: 1, g: 'Passt für fast jedes Auto. Die Türen gehen bequem auf.' },
        { w: 3500, t: '3,50', g: 'Für Transporter, oder wenn Fahrräder daneben stehen sollen.' }] },
      { k: 'tiefe', frage: 'Wie lang soll das Dach werden?', wahl: [
        { w: 5000, t: '5,00', g: 'Für kurze Autos. Viel mehr passt dann nicht darunter.' },
        { w: 6000, t: '6,00', v: 1, g: 'Das Auto steht ganz im Trockenen. Vorn bleibt Platz zum Einsteigen.' },
        { w: 7000, t: '7,00', g: 'Für lange Autos, oder mit Platz für die Mülltonnen dahinter.' }] },
      { k: 'hoehe', frage: 'Wie hoch soll die Durchfahrt sein?', wahl: [
        { w: 2100, t: '2,10', g: 'Für normale Autos. Das Dach wirkt niedriger und ruhiger.' },
        { w: 2300, t: '2,30', v: 1, g: 'Auch mit Dachbox kein Problem. Das ist das übliche Maß.' },
        { w: 2600, t: '2,60', g: 'Für Transporter und Wohnmobile.' }] }
    ];
    var stand = { breite: 3000, tiefe: 6000, hoehe: 2300 }, nr = 0, kasten = $('planer-kasten'), wahl = $('wahl');
    var planer = new Nacht(pb, {
      label: 'Carport als 3D-Modell in der Werkhalle. Drehbar.', drehTempo: 0.022, saat: 11,
      blick: { az: 0.74, el: 0.2, dist: 16.5, ziel: [0, 1.25, 0], fov: 30, vx: 0.06, vy: -0.1 },
      blickHoch: { az: 0.74, el: 0.2, dist: 21, ziel: [0, 1.25, 0], fov: 32, vx: 0, vy: -0.1 },
      lampe: { h: 5.6, radius: 1.3 }, laser: { ab: 1.7, az: 1.05 }, lichtSofort: true, licht: { rand: 0.22 }, fenster: 0.55, pendel: 0.16
    });
    function bau(animiert) {
      var c = HWHolz.carport({ breite: stand.breite, tiefe: stand.tiefe, hoehe: stand.hoehe, umgebung: false }), kz = HWHolz.kennzahlen(c.teile);
      planer.laden(c, { start: animiert && !RUHIG && !STILL ? 0 : 1, flug: 0.3 });
      if (animiert && !RUHIG && !STILL) planer.aufbauen(1.5);
      $('planer-schild').textContent = 'Carport ' + de(stand.breite / 1000, 2) + ' × ' + de(stand.tiefe / 1000, 2) + ' m';
      $('planer-zahl').textContent = kz.teile; $('planer-lfm').textContent = de(kz.lfm, 1) + ' m'; $('planer-m3').textContent = de(kz.m3, 2) + ' m³';
    }
    function zeige() {
      var fertig = nr >= FRAGEN.length; kasten.classList.toggle('ist-fertig', fertig);
      $('schritt-text').textContent = fertig ? 'Fertig' : 'Frage ' + (nr + 1) + ' von ' + FRAGEN.length;
      Array.prototype.slice.call($('schritt-linie').children).forEach(function (li, i) { li.classList.toggle('durch', i <= nr); });
      $('zurueck').hidden = nr === 0;
      $('weiter').firstChild.nodeValue = fertig ? 'Noch mal planen ' : 'Weiter ';
      if (fertig) {
        $('zettel').innerHTML = 'Carport, Einfahrt <b>' + de(stand.breite / 1000, 2) + ' m</b> breit<br>Dach <b>' + de(stand.tiefe / 1000, 2) + ' m</b> lang, Durchfahrt <b>' + de(stand.hoehe / 1000, 2) + ' m</b> hoch<br>Stückliste: <b>' + $('planer-zahl').textContent + ' Hölzer</b>, ' + $('planer-lfm').textContent + ' Holz';
        return;
      }
      var f = FRAGEN[nr]; $('frage-titel').textContent = f.frage; wahl.innerHTML = '';
      f.wahl.forEach(function (o, i) {
        var l = document.createElement('label'); l.className = (o.v ? 'vorschlag ' : '') + (stand[f.k] === o.w ? 'gewaehlt' : '');
        l.innerHTML = '<input type="radio" name="w" value="' + o.w + '"' + (stand[f.k] === o.w ? ' checked' : '') + '><span class="wert">' + o.t + '<small>m</small></span><span class="grund">' + (o.v ? '<span class="schild warm">Mein Vorschlag</span>' : '') + o.g + '</span>';
        wahl.appendChild(l);
      });
    }
    wahl.addEventListener('change', function (e) {
      var f = FRAGEN[nr], w = +e.target.value; if (stand[f.k] === w) return; stand[f.k] = w;
      Array.prototype.slice.call(wahl.children).forEach(function (l) { l.classList.toggle('gewaehlt', l.querySelector('input').checked); });
      bau(true);
    });
    $('weiter').addEventListener('click', function () { if (nr >= FRAGEN.length) { nr = 0; stand = { breite: 3000, tiefe: 6000, hoehe: 2300 }; bau(true); } else nr++; zeige(); });
    $('zurueck').addEventListener('click', function () { if (nr > 0) nr--; zeige(); });
    bau(false); zeige();
    window.PLANER = planer;
  }
})();
