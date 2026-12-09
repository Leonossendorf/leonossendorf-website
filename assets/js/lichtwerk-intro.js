/* Lichtwerk-Intro (Lumen, 09.12.2026 abends): fünf Konzepte für den Anfang von /lichtwerk/s/, Auswahl über ?intro=1 bis 5.
   Leon: „Ich wähle Lichtwerk by Leon Oßendorf. Wo kann das gut an den Anfang? Oder noch vor den Anfang bei der Verlinkung? Oder so ein cool inszeniertes
   ganz kurzes Intro wie ein Deckblatt? Entwerfe 5 Konzepte dafür.“
   1 Signatur · 2 Deckblatt · 3 Prisma-Signet · 4 Lichtspalt · 5 Einladung (?fuer=Name des Betriebs). Das frühe Skript in der Seite setzt data-lwi und lwi-an.
   Ton: Die Knöpfe im Deckblatt und in der Einladung klicken die echten Startknöpfe des Lichtwerks (data-lw-los / data-lw-leise), noch im Klick des Besuchers.
   Nichts spielt von selbst: 3 und 4 sind stumm, danach kommt der normale Auftakt mit „Mit Musik starten“. */
(function () {
  'use strict';
  var html = document.documentElement, q = new URLSearchParams(location.search);
  var n = html.getAttribute('data-lwi') || '', box = n ? document.querySelector('.lwi-' + n) : null;
  var ruhig = false; try { ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var halt = q.get('halt') === '1';

  /* 5: Name des Betriebs aus dem Link (?fuer=…): in der Einladung, im Titel des Tabs und vorausgefüllt im Formular am Schluss */
  var fuer = (q.get('fuer') || '').replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 48);
  if (fuer && (n === '5' || html.hasAttribute('data-lwi-name'))) {
    var feld = document.querySelector('#anfrage input[name="betrieb"]'); if (feld && !feld.value) feld.value = fuer;
    document.title = 'Für ' + fuer + ' · Lichtwerk by Leon Oßendorf';
  }
  if (!n) return;

  /* 1: Signatur. Die Oberzeile „Lichtwerk“ des Auftakts wird zur Wortmarke */
  if (n === '1') {
    var ober = document.querySelector('.lw-auftakt .lw-ober');
    if (ober) ober.innerHTML = '<span class="lwi-wort">Lichtwerk</span><span class="lwi-by"><i>by</i> Leon Oßendorf</span>';
    return;
  }
  if (!box) { html.classList.remove('lwi-an'); return; }

  /* bereit: Die 3D-Bühne hat ihr erstes Bild gezeigt (oder startet gar nicht). Spätestens nach 12 s geht es trotzdem weiter. */
  function bereit(f) {
    var fertig = false;
    function pruef() { if (fertig) return; if (html.classList.contains('lw-bereit') || !html.classList.contains('lw-3d')) { fertig = true; mo.disconnect(); f(); } }
    var mo = new MutationObserver(pruef); mo.observe(html, { attributes: true, attributeFilter: ['class'] });
    setTimeout(function () { if (!fertig) { fertig = true; mo.disconnect(); f(); } }, 12000);
    pruef();
  }
  var vorbei = false;
  function ende(sofort) {
    if (vorbei) return; vorbei = true;
    html.classList.remove('lwi-an'); try { window.scrollTo(0, 0); } catch (e) {}
    if (n !== '4') box.classList.add('lwi-weg');
    setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, sofort ? 950 : 1400);
  }

  /* Knöpfe „Mit Musik eintreten“ / „Ohne Ton“ (2 und 5) */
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

  /* 2: Deckblatt. Beim Eintreten zerfällt das Wort in Funken, die sich zu einem einzigen Funken zusammenziehen */
  function zerfall(fertig) {
    var cv = box.querySelector('.lwi-funken'), wort = box.querySelector('.lwi-wort');
    if (ruhig || !cv || !cv.getContext) { fertig(); return; }
    var W = innerWidth, H = innerHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    var c = cv.getContext('2d'); c.scale(dpr, dpr);
    var r = wort.getBoundingClientRect(), cs = getComputedStyle(wort), rand = 30;
    var off = document.createElement('canvas'), ow = Math.ceil(r.width) + 2 * rand, oh = Math.ceil(r.height) + 2 * rand;
    off.width = ow; off.height = oh;
    var o = off.getContext('2d');
    o.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; o.textAlign = 'center'; o.textBaseline = 'alphabetic'; o.fillStyle = '#fff';
    var m = o.measureText('Lichtwerk'), hoch = (m.actualBoundingBoxAscent || 0) + (m.actualBoundingBoxDescent || 0);
    o.fillText('Lichtwerk', ow / 2, oh / 2 + (m.actualBoundingBoxAscent || 0) - hoch / 2);
    var d = o.getImageData(0, 0, ow, oh).data, step = W < 700 ? 3 : 4, teile = [];
    for (var y = 0; y < oh; y += step) for (var x = 0; x < ow; x += step) if (d[(y * ow + x) * 4 + 3] > 120) teile.push(x, y);
    while (teile.length / 2 > 7000) { var t2 = []; for (var i = 0; i < teile.length; i += 4) t2.push(teile[i], teile[i + 1]); teile = t2; }
    var cx = W / 2, cy = H / 2, liste = [], L = r.left - rand + (r.width + 2 * rand - ow) / 2, T = r.top + r.height / 2 - oh / 2;
    for (var j = 0; j < teile.length; j += 2) {
      var px = L + teile[j], py = T + teile[j + 1], w = Math.random() * Math.PI * 2;
      liste.push({ x: px, y: py, a: w, s: 10 + Math.random() * 30, v: (px - r.left) / r.width * .38 + Math.random() * .08, d: Math.random() < .5 ? -1 : 1, g: 1.1 + Math.random() * 1.1 });
    }
    box.classList.add('lwi-zerfall');
    var DAUER = 1.75, t0 = performance.now();
    function bild(jetzt) {
      var t = (jetzt - t0) / 1000; c.clearRect(0, 0, W, H); c.globalCompositeOperation = 'lighter';
      c.fillStyle = 'rgba(255,255,255,.85)';
      for (var k = 0; k < liste.length; k++) {
        var p = liste[k], u = Math.max(0, Math.min(1, (t - p.v) / (DAUER - .62)));
        var dr = 1 - Math.pow(1 - Math.min(1, u * 2.2), 3), zug = u * u * u;
        var bx = p.x + Math.cos(p.a) * p.s * dr - cx, by = p.y + Math.sin(p.a) * p.s * dr - cy;
        var th = zug * 1.9 * p.d, cs_ = Math.cos(th), sn = Math.sin(th), f = 1 - zug;
        var x_ = cx + (bx * cs_ - by * sn) * f, y_ = cy + (bx * sn + by * cs_) * f, g = p.g * (1 - zug * .5);
        c.fillRect(x_ - g / 2, y_ - g / 2, g, g);
      }
      var gl = Math.max(0, Math.min(1, (t - (DAUER - .45)) / .3)), weg = Math.max(0, Math.min(1, (t - DAUER) / .5));
      if (gl > 0) {
        var rad = 14 + 90 * gl, gr = c.createRadialGradient(cx, cy, 0, cx, cy, rad);
        gr.addColorStop(0, 'rgba(255,255,255,' + (.95 * (1 - weg)) + ')'); gr.addColorStop(.25, 'rgba(255,255,255,' + (.35 * (1 - weg)) + ')'); gr.addColorStop(1, 'rgba(255,255,255,0)');
        c.fillStyle = gr; c.beginPath(); c.arc(cx, cy, rad, 0, Math.PI * 2); c.fill();
      }
      if (t < DAUER + .1) requestAnimationFrame(bild); else fertig();
    }
    requestAnimationFrame(bild);
  }

  /* 3: Prisma-Signet. Strahl, Prisma und Fächer werden an der echten Lage von Prisma und Wort ausgerichtet */
  function prisma() {
    var bu = box.querySelector('.lwi-buehne'), pr = box.querySelector('.lwi-prisma'), ma = box.querySelector('.lwi-marke'), st = box.querySelector('.lwi-strahl'), fa = box.querySelector('.lwi-faecher');
    function mass() {
      var B = bu.getBoundingClientRect(), P = pr.getBoundingClientRect(), M = ma.getBoundingClientRect();
      var yi = P.top + P.height * .6 - B.top, xi = P.left + P.width * .21 - B.left, xo = P.left + P.width * .79 - B.left, yo = P.top + P.height * .64 - B.top;
      st.style.left = (-B.left) + 'px'; st.style.width = (xi + B.left) + 'px'; st.style.top = (yi - 1) + 'px';
      var fw = Math.max(M.right - B.left + 120, innerWidth - B.left) - xo, fh = Math.max(M.height * 1.6, P.height * 2.2) * fw / (M.right - B.left + 40 - xo);
      fa.style.left = xo + 'px'; fa.style.width = fw + 'px'; fa.style.top = (yo - fh / 2) + 'px'; fa.style.height = fh + 'px';
      fa.style.setProperty('--a', (Math.atan(fh / 2 / fw) * 180 / Math.PI).toFixed(2) + 'deg');
    }
    var los = function () {
      mass(); window.addEventListener('resize', mass);
      if (halt) { box.classList.add('lwi-halt'); return; }
      box.classList.add('lwi-spielt');
      setTimeout(function () { bereit(function () { ende(); }); }, ruhig ? 600 : 3900);
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(los); else los();
    /* Wer klickt, scrollt oder eine Taste drückt, überspringt das Signet */
    function weiter() { if (!halt) bereit(function () { ende(true); }); }
    box.addEventListener('click', weiter);
    window.addEventListener('wheel', weiter, { passive: true, once: true });
    window.addEventListener('touchstart', weiter, { passive: true, once: true });
    window.addEventListener('keydown', weiter, { once: true });
  }

  /* 4: Lichtspalt. Die Linie wächst, solange das Lichtwerk lädt (mindestens 1,6 s), dann öffnet sich das Bild von der Linie aus */
  function spalt() {
    var fort = 0, da = false, t0 = performance.now(), letzt = t0, offen = false;
    bereit(function () { da = true; });
    function bild(jetzt) {
      var dt = Math.min(.05, (jetzt - letzt) / 1000); letzt = jetzt;
      var ziel = da ? 1 : .82, zeit = (jetzt - t0) / 1000;
      fort += (ziel - fort) * (1 - Math.exp(-dt * (da ? 3.2 : 1.1)));
      if (!da) fort = Math.min(fort, .82 * Math.min(1, zeit / 1.4));
      box.style.setProperty('--fort', fort.toFixed(4));
      if (da && fort > .985 && zeit > 1.6 && !offen) {
        offen = true; box.style.setProperty('--fort', '1');
        if (halt) return;
        setTimeout(function () { box.classList.add('lwi-offen'); setTimeout(function () { ende(); }, 1300); }, 180);
        return;
      }
      requestAnimationFrame(bild);
    }
    if (ruhig) { bereit(function () { ende(true); }); return; }
    requestAnimationFrame(bild);
  }

  if (n === '2') knoepfe(function () { zerfall(function () { ende(); }); });
  else if (n === '3') prisma();
  else if (n === '4') spalt();
  else if (n === '5') {
    var name = box.querySelector('[data-lwi-name]');
    if (name && fuer) { name.textContent = fuer; if (fuer.length > 16) name.classList.add('lwi-lang'); }
    knoepfe(function () { box.classList.add('lwi-tritt'); setTimeout(function () { ende(); }, ruhig ? 0 : 650); });
  }
})();
