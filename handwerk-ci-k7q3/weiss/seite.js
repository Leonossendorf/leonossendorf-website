/* Weißmodell: Seite um das Modell herum (Beschriftung, Leiste, Blatt, Anfrage-Beispiel). Selbst geschrieben, 09.12.2026. */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var buehne = $('#buehne'), worte = $('#worte'), linien = $('#linien'), leiste = $('#leiste'), blatt = $('#blatt'), hinweis = $('#hinweis'), sucher = $('#sucher');
  var NS = 'http://www.w3.org/2000/svg', teile = {};

  WM.themen.forEach(function (t) {
    var w = null, g = null, p = null, c = null;
    if (t.wort !== false) {   // Wort am Modell nur dort, wo das Bauteil im weißen Haus eindeutig zu sehen ist; den Rest trägt die Leiste
      w = document.createElement('button'); w.type = 'button'; w.className = 'wort'; w.innerHTML = '<i>' + t.nr + '</i>' + (t.kurz || t.name); w.setAttribute('aria-pressed', 'false'); w.setAttribute('aria-label', t.name);
      w.addEventListener('click', function () { nimm(t.id); }); worte.appendChild(w);
      g = document.createElementNS(NS, 'g'); p = document.createElementNS(NS, 'path'); c = document.createElementNS(NS, 'circle'); c.setAttribute('r', '3'); g.appendChild(p); g.appendChild(c); linien.appendChild(g);
    }
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.innerHTML = '<i>' + t.nr + '</i><b>' + t.name + '</b><span>' + t.wer + '</span>';
    b.addEventListener('click', function () { nimm(t.id); }); leiste.appendChild(b);
    teile[t.id] = { wort: w, g: g, pfad: p, punkt: c, knopf: b, breite: 0, seite: 0, thema: t };
  });

  var kannSchweben = window.matchMedia && matchMedia('(hover: hover)').matches, schwebeZeit = 0, schwebt = null;
  function schwebe(el, id) {
    if (!kannSchweben || !el) return;
    el.addEventListener('mouseenter', function () { clearTimeout(schwebeZeit); schwebeZeit = setTimeout(function () { schwebt = id; WM.vorschau(id); }, 140); });
    el.addEventListener('mouseleave', function () { clearTimeout(schwebeZeit); if (schwebt === id) { schwebt = null; WM.vorschau(null); } });
  }
  Object.keys(teile).forEach(function (k) { schwebe(teile[k].wort, k); schwebe(teile[k].knopf, k); });
  leiste.addEventListener('pointerdown', function () { WM.stoppVorfuehrung(); });

  function nimm(id) { if (WM.aktiv() === id) WM.ganz(); else WM.waehle(id); }

  WM.beim('thema', function () {
    var id = WM.aktiv();
    Object.keys(teile).forEach(function (k) { var t = teile[k], an = k === id; if (t.wort) { t.wort.classList.toggle('aktiv', an); t.wort.setAttribute('aria-pressed', an); t.g.classList.toggle('aktiv', an); } t.knopf.setAttribute('aria-pressed', an); });
    worte.classList.toggle('gewaehlt', !!id); linien.classList.toggle('gewaehlt', !!id);
    if (id) {
      var t = teile[id].thema; $('#blatt-nr').textContent = t.nr; $('#blatt-titel').textContent = t.name; $('#blatt-wer').textContent = t.wer; $('#blatt-kunde').textContent = t.kunde; $('#blatt-betrieb').textContent = t.betrieb;
      blatt.hidden = true; void blatt.offsetWidth; blatt.hidden = false; hinweis.classList.add('weg');
      var k = teile[id].knopf; if (leiste.scrollWidth > leiste.clientWidth + 4) leiste.scrollTo({ left: Math.max(0, k.offsetLeft - 20), behavior: 'smooth' });
    } else blatt.hidden = true;
  });
  WM.beim('bedient', function () { hinweis.classList.add('weg'); });
  /* Vorführung und Überfahren: Wort, Linie und Eintrag in der Leiste zeigen, welches Bauteil gerade Farbe hat */
  WM.beim('zeigt', function () {
    var id = WM.zeigt();
    Object.keys(teile).forEach(function (k) { var t = teile[k], an = k === id; if (t.wort) { t.wort.classList.toggle('zeigt', an); t.g.classList.toggle('zeigt', an); } t.knopf.classList.toggle('zeigt', an); });
    if (id && WM.zustand().vf && leiste.scrollWidth > leiste.clientWidth + 4) { var k = teile[id].knopf; leiste.scrollTo({ left: Math.max(0, k.offsetLeft - 20), behavior: 'smooth' }); }
  });

  /* Beschriftung: Punkt am Bauteil, dünne Linie, Wort auf einer kurzen Ablage */
  /* Jedes Wort hat seinen festen Arm (Versatz vom Punkt, Seite, Spalte). Rechts vom Giebel stehen drei Wörter bündig in einer Spalte. */
  var ARM = { dach: [10, -71, 1], dachstuhl: [140, -39, 1, 'r'], fassade: [91, -10, 1, 'r'], carport: [40, -57, 1, 'r'], solar: [-75, -46, -1], fenster: [30, 151, 1] };
  var sperren = null;
  function sperrFlaechen() {   // Überschrift, Satz, Knöpfe, Kopf und Lupe: dort steht kein Wort
    var br = buehne.getBoundingClientRect(), l = [], ra = document.createRange();
    function nimmR(r, rand) { if (r.width && r.height) l.push({ x0: r.left - br.left - rand, y0: r.top - br.top - rand, x1: r.right - br.left + rand, y1: r.bottom - br.top + rand }); }
    ['.hero h1', '.hero .satz'].forEach(function (q) { var e = document.querySelector(q); if (!e) return; ra.selectNodeContents(e); Array.prototype.forEach.call(ra.getClientRects(), function (r) { nimmR(r, 12); }); });
    Array.prototype.forEach.call(document.querySelectorAll('.knoepfe .knopf, .buehne .lupe, .kopf .marke, .kopf .menue'), function (e) { nimmR(e.getBoundingClientRect(), 12); });
    sperren = l;
  }
  function frei(k, liste) { for (var i = 0; i < liste.length; i++) { var r = liste[i]; if (k.x0 < r.x1 && k.x1 > r.x0 && k.y0 < r.y1 && k.y1 > r.y0) return false; } return true; }
  function ordne() {
    if (getComputedStyle(worte).display === 'none') { zeigeSucher(); return; }
    if (!sperren) sperrFlaechen();
    var W = buehne.clientWidth, H = buehne.clientHeight, unten = H - leiste.offsetHeight - 16, k = Math.max(0.85, Math.min(1.4, WM.meterPx() / 46.8));
    var A = WM.anker().filter(function (a) { return !!teile[a.id].wort; }), spalte = -1e9, gesetzt = [];
    A.forEach(function (a) {
      var t = teile[a.id], arm = ARM[a.id]; if (!t.breite) t.breite = t.wort.offsetWidth;
      a.t = t; a.seite = arm[2]; a.ex = a.x + arm[0] * k; a.ey = a.y + arm[1] * k; a.gruppe = arm[3];
      a.sichtbar = a.vorn && a.x > 8 && a.x < W - 8 && a.y > 70 && a.y < unten && frei({ x0: a.x - 2, y0: a.y - 2, x1: a.x + 2, y1: a.y + 2 }, sperren);
      if (a.sichtbar && a.gruppe) spalte = Math.max(spalte, a.ex);
    });
    A.forEach(function (a) {
      if (!a.sichtbar) return; var b = a.t.breite;
      if (a.gruppe) a.ex = spalte;
      if (a.seite > 0) a.ex = Math.min(a.ex, W - 24 - b - 2); else a.ex = Math.max(a.ex, 16 + b + 2);
      a.ey = Math.max(101, Math.min(unten, a.ey));
      var schritte = [0, -18, 18, -36, 36, -54, 54, -72, 72], gut = false;   // freie Stelle: erst wie geplant, dann in kleinen Schritten hoch und runter
      for (var i = 0; i < schritte.length && !gut; i++) {
        var ey = a.ey + schritte[i]; if (ey < 101 || ey > unten) continue;
        var x0 = a.seite > 0 ? a.ex : a.ex - b - 4, kasten = { x0: x0 - 8, y0: ey - 31, x1: x0 + b + 12, y1: ey + 6 };
        if (frei(kasten, sperren) && frei(kasten, gesetzt)) { a.ey = ey; gesetzt.push(kasten); gut = true; }
      }
      if (!gut) a.sichtbar = false;
    });
    A.forEach(function (a) {
      var t = a.t; t.wort.classList.toggle('weg', !a.sichtbar); t.g.classList.toggle('weg', !a.sichtbar); if (!a.sichtbar) return;
      t.g.classList.toggle('verdeckt', a.verdeckt);
      var ex = Math.round(a.ex), ey = Math.round(a.ey) + 0.5, x2 = ex + a.seite * (t.breite + 4);
      t.pfad.setAttribute('d', 'M' + a.x.toFixed(1) + ' ' + a.y.toFixed(1) + 'L' + ex + ' ' + ey + 'H' + x2);
      t.punkt.setAttribute('cx', a.x.toFixed(1)); t.punkt.setAttribute('cy', a.y.toFixed(1));
      t.wort.style.transform = 'translate(' + (a.seite > 0 ? ex + 2 : ex - t.breite - 2) + 'px,' + (ey - 27) + 'px)';
    });
    zeigeSucher();
  }
  function zeigeSucher() {
    var an = WM.aktiv() === 'schaden' && WM.zustand().p > 0.75;
    if (an) { var p = WM.schadenPunkt(); sucher.style.transform = 'translate(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px)'; }
    sucher.classList.toggle('an', an);
  }
  WM.beim('bild', ordne);

  WM.start(buehne);
  function neuMessen() { Object.keys(teile).forEach(function (k) { teile[k].breite = 0; }); sperren = null; ordne(); richtePfeil(); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(neuMessen);
  window.addEventListener('resize', neuMessen);

  $('#rein').addEventListener('click', function () { WM.zoom(0.62); });
  $('#raus').addEventListener('click', function () { WM.zoom(1 / 0.62); });
  $('#ganz').addEventListener('click', function () { WM.ganz(); });
  $('#blatt-zu').addEventListener('click', function () { WM.ganz(); });
  $('#probier').addEventListener('click', function () { WM.waehle('carport'); buehne.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });

  /* Menü */
  var menue = $('#menue'), menueListe = $('#menue-liste');
  function schliesse() { menueListe.hidden = true; menue.setAttribute('aria-expanded', 'false'); menue.setAttribute('aria-label', 'Menü öffnen'); }
  menue.addEventListener('click', function () { if (menueListe.hidden) { menueListe.hidden = false; menue.setAttribute('aria-expanded', 'true'); menue.setAttribute('aria-label', 'Menü schließen'); } else schliesse(); });
  menueListe.addEventListener('click', schliesse);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!menueListe.hidden) schliesse(); else if (WM.aktiv()) WM.ganz(); } });

  /* Anfrage-Beispiel: links wählen, rechts ändert sich der Zettel */
  var DATEN = {
    trapez: { dach: 'Trapezblech, anthrazit', liste: '6 Pfosten, 2 Pfetten, 9 Sparren, 22 m² Trapezblech', preis: 'ca. 6.900 €', muster: 'url(#m-trapez)' },
    folie: { dach: 'Flachdach mit Folie und Kiesrand', liste: '6 Pfosten, 2 Pfetten, 9 Sparren, 22 m² Schalung mit Folie', preis: 'ca. 7.600 €', muster: 'url(#m-folie)' },
    gruen: { dach: 'Gründach, niedrig bepflanzt', liste: '6 Pfosten, 2 Pfetten, 12 stärkere Sparren, 22 m² Gründach', preis: 'ca. 9.800 €', muster: 'url(#m-gruen)' }
  };
  var opts = document.querySelectorAll('.opt'), pfeil = $('.pfeil'), paar = $('.paar');
  function richtePfeil() {   // der Pfeil zeigt von der gewählten Antwort zum Zettel
    if (!pfeil) return; pfeil.style.paddingTop = '';
    if (getComputedStyle(pfeil).transform !== 'none') return;   // Handy: Pfeil steht senkrecht zwischen den Blöcken
    var o = document.querySelector('.opt[aria-checked="true"]'); if (!o) return;
    var r = o.getBoundingClientRect(), p = paar.getBoundingClientRect(); pfeil.style.paddingTop = Math.max(0, Math.round(r.top + r.height / 2 - p.top - 10)) + 'px';
  }
  function setze(el, text) { if (el.textContent === text) return; el.textContent = text; el.classList.remove('neu'); void el.offsetWidth; el.classList.add('neu'); }
  Array.prototype.forEach.call(opts, function (o) {
    o.addEventListener('click', function () {
      Array.prototype.forEach.call(opts, function (x) { x.setAttribute('aria-checked', x === o ? 'true' : 'false'); });
      var d = DATEN[o.getAttribute('data-wahl')]; setze($('#z-dach'), d.dach); setze($('#z-liste'), d.liste); setze($('#z-preis'), d.preis); $('#skizze-dach').setAttribute('fill', d.muster); richtePfeil();
    });
  });
  // Planer-Knöpfe und Muster-Knöpfe der Tafel: alles, was wie ein Knopf aussieht, tut auch etwas
  Array.prototype.forEach.call(document.querySelectorAll('.bogen-fuss button'), function (b) { b.addEventListener('click', function () { document.getElementById('bogen-hinweis').hidden = false; }); });
  Array.prototype.forEach.call(document.querySelectorAll('.tafel .knopf.zweit, .tafel .lupe button'), function (b) {
    b.addEventListener('click', function () { scrollTo({ top: 0, behavior: 'smooth' }); if (b.classList.contains('zweit')) WM.waehle('carport'); else WM.ganz(); });
  });
})();
