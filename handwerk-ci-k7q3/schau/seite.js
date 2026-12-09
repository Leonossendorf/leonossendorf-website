/* Schauraum · Seite: Beschriftung am Modell, Themenleiste, Text zum Thema, Zoom-Knöpfe, Anfrage-Beispiel. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var hero = $('hero'), buehne = $('buehne'), raum = $('raum'), marken = $('marken'), linien = $('linien'), leiste = $('leiste'), sucher = $('sucher');
  var schmal = window.matchMedia('(max-width: 820px)'), ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NS = 'http://www.w3.org/2000/svg';

  var TEXTE = {
    dach: { name: 'Dach', wer: 'Dachdecker', kunde: 'Dein Kunde gibt Dachform, Fläche und Wunschziegel an und lädt Fotos vom alten Dach hoch.', du: 'Du bekommst die Anfrage mit Fläche, Fotos und Richtpreis. Du weißt vor dem ersten Anruf, worum es geht.' },
    dachstuhl: { name: 'Dachstuhl und Holzbau', kurz: 'Dachstuhl', marke: 'Dachstuhl', wer: 'Zimmerer', kunde: 'Dein Kunde stellt Hausbreite, Dachneigung und Holz selbst ein und sieht den Dachstuhl sofort in 3D.', du: 'Du bekommst Maße und Holzliste als Grundlage für dein Angebot.' },
    solar: { name: 'Strom und Solar', kurz: 'Solar', wer: 'Elektriker', kunde: 'Dein Kunde trägt Dachfläche, Ausrichtung und Stromverbrauch ein.', du: 'Du bekommst die Anfrage mit Modulzahl, Foto vom Zählerschrank und Wunschtermin.' },
    fenster: { name: 'Fenster und Türen', kurz: 'Fenster', wer: 'Fensterbauer, Tischler', kunde: 'Dein Kunde wählt für jedes Fenster Maße, Farbe und wie es aufgeht.', du: 'Du bekommst eine Liste aller Fenster mit Maßen. Das Aufmaß vor Ort geht schneller.' },
    fassade: { name: 'Fassade und Farbe', kurz: 'Fassade', wer: 'Maler, Stuckateur', kunde: 'Dein Kunde gibt die Wandfläche an, wählt Putz oder Dämmung und einen Farbton.', du: 'Du bekommst Fläche, Fotos der Fassade und die Wunschfarbe in einer Anfrage.' },
    carport: { name: 'Carport', wer: 'Zimmerer, Holzbau', kunde: 'Dein Kunde stellt Breite, Länge und Dach selbst ein.', du: 'Du bekommst die Anfrage mit Maßen, Stückliste und Richtpreis.' },
    boden: { name: 'Boden und Terrasse', kurz: 'Boden', wer: 'Bodenleger, Fliesenleger', kunde: 'Dein Kunde zeichnet den Raum, wählt Dielen oder Fliesen und das Muster.', du: 'Du bekommst Quadratmeter, Verschnitt und Materialwunsch. Der Richtpreis steht schon dabei.' },
    bad: { name: 'Bad und Heizung', kurz: 'Bad', wer: 'Installateur', kunde: 'Dein Kunde beantwortet fünf Fragen zu Bad oder Heizung und lädt Fotos hoch.', du: 'Du bekommst Raumgröße, Anschlüsse und Wunschtermin. Du weißt Bescheid, bevor du hinfährst.' },
    schaden: { name: 'Schaden melden', kurz: 'Schaden', wer: 'Für alle Gewerke', kunde: 'Dein Kunde macht drei Fotos, markiert die Stelle und schreibt kurz, was los ist.', du: 'Du siehst sofort, wie eilig es ist, und packst gleich das richtige Material ein.' }
  };

  function rahmen(B, H) {
    var r = raum.getBoundingClientRect(), h = hero.getBoundingClientRect(), eng = schmal.matches;
    return { cx: (r.left - h.left + r.width / 2) / B - (eng ? 0 : 0.014), cy: (r.top - h.top + r.height / 2) / H, rw: r.width / B * (eng ? 1 : 0.8), rh: r.height / H * (eng ? 1 : 0.84) };
  }
  var api = window.Schau ? window.Schau(buehne, { handy: schmal.matches || window.matchMedia('(pointer: coarse)').matches, ruhig: ruhig, heimR: schmal.matches ? 6.9 : 0, rahmen: rahmen, beiBild: zeichne, beiThema: themaGewaehlt, beiBedienung: function () { $('hinweis').classList.add('weg'); }, beiZoom: null }) : null;
  if (!api) { document.documentElement.classList.add('ohne3d'); return; }
  window.SCHAU = api;   // für Prüfungen
  var TH = api.themen, hp = api.modell.hangPunkt, YR = api.modell.YR;
  var TEILE = {
    dach: [['Dachziegel', hp(5.0, 5.75, 2.14)], ['Lattung', hp(5.0, 5.85, 1.42)], ['Unterdeckbahn', hp(5.0, 5.9, 0.825)], ['Schalung', hp(5.0, 5.9, 0.41)], ['Sparren und Dämmung', hp(4.96, 5.8, -0.1)]],
    dachstuhl: [['Sparren', [4.96, YR(2.3) - 0.1, 2.3]], ['Firstpfette', [5.0, YR(0) - 0.4, 0]], ['Zange', [4.9, 6.5, -1.2]], ['Fußpfette', [5.0, 4.43, -3.71]]],
    solar: [['Sechs Module', hp(-1.06, 4.0, 0.2)], ['Schienen', hp(-1.0, 1.55, 0.155)]],
    fenster: [['Haustür', [-2.05, 2.4, 4.72]], ['Fenster, zwei Flügel', [0.2, 2.5, 4.72]], ['Schiebetür', [4.35, 2.5, 4.68]], ['Laibung', [-1.4, 1.5, 3.9]]],
    fassade: [['Putz', [1.5, 2.85, 5.49]], ['Gewebe', [1.5, 2.85, 4.975]], ['Dämmung', [1.5, 2.85, 4.41]], ['Mauerwerk', [1.0, 2.2, 3.84]]],
    carport: [['Pfosten', [-8.39, 1.1, 3.81]], ['Kopfband', [-8.41, 2.0, 3.4]], ['Sparren', [-7.6, 2.57, 4.01]], ['Pfette', [-8.39, 2.4, 0.2]]],
    boden: [['Parkett', [5.0, 0.43, 0.6]], ['Estrich', [5.0, 0.38, -1.6]], ['Terrassendielen', [4.78, 0.31, 5.6]], ['Unterbau', [4.78, 0.24, 7.2]]],
    bad: [['Wandfliesen', [1.3, 5.2, -2.3]], ['Heizungsrohre aus Kupfer', [4.82, 3.5, -3.48]], ['Warmwasserspeicher', [4.25, 1.5, -2.67]], ['Handtuchheizkörper', [1.33, 4.7, -1.3]]],
    schaden: [['Rinne hängt', [-5.2, 3.6, 4.65]], ['Fallrohr abgerissen', [-4.6, 1.7, 4.5]], ['Wasserfleck', [-3.7, 3.5, 4.0]]]
  };

  var ZN = [0, 0.766, 0.643];   // Normale der vorderen Dachfläche
  var MARKE = {   // p: Punkt am Bauteil, zug: wohin das Schild abrückt, n und g: von wo aus es zu sehen ist
    dach: { p: hp(3.4, 4.9, 0.1), zug: ZN, n: ZN, g: 0.05 },
    dachstuhl: { p: [4.98, 7.55, -0.6], zug: [0.5, 1, 0], n: [1, 0, 0], g: -0.05 },
    solar: { p: hp(-2.7, 4.75, 0.2), zug: ZN, n: ZN, g: 0.05 },
    fenster: { p: [-0.6, 1.22, 4.0], zug: [0, -1, 0.5], n: [0, 0, 1], g: 0.12, l: 30 },
    fassade: { p: [1.0, 2.9, 4.0], zug: [0, 1, 0], n: [0, 0, 1], g: 0.12, l: 22 },
    carport: { p: [-8.45, 2.66, 3.9], zug: [-0.2, 1, 0.2], n: [-0.6, 0, 0.8], g: -0.45, l: 34 },
    boden: { p: [4.98, 0.43, 2.4], zug: [1, -0.6, 0.4], n: [1, 0, 0], g: 0.1 },
    bad: { p: [4.98, 4.9, -2.4], zug: [1, 0.3, -0.5], n: [1, 0, 0], g: 0.1 },
    schaden: { p: [-5.2, 3.6, 4.65], zug: [-0.25, 1, 0.3], n: [-0.37, 0, 0.93], g: 0, l: 58 }
  };
  function klemm(v, a, b) { return v < a ? a : v > b ? b : v; }

  /* ---------- Leiste, Marken, Linien bauen ---------- */
  function el(tag, klasse, html) { var e = document.createElement(tag); if (klasse) e.className = klasse; if (html != null) e.innerHTML = html; return e; }
  function svg(tag, klasse) { var e = document.createElementNS(NS, tag); if (klasse) e.setAttribute('class', klasse); linien.appendChild(e); return e; }
  function zz(i) { return (i < 9 ? '0' : '') + (i + 1); }
  var marke = [], teil = {};
  TH.forEach(function (th, i) {
    var tx = TEXTE[th.id], b = el('button', null, '<span class="zahl">' + zz(i) + '</span><span>' + (tx.kurz || tx.name) + '</span>'); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.dataset.id = th.id;
    b.addEventListener('click', function () { if (api.aktiv() === th.id) api.heim(); else api.waehle(th.id); }); leiste.appendChild(b); th.knopf = b;
    var m = el('button', null, '<span class="zahl">' + zz(i) + '</span><span>' + (tx.marke || tx.name) + '</span>'); m.type = 'button'; m.setAttribute('tabindex', '-1'); m.setAttribute('aria-hidden', 'true');
    m.addEventListener('click', function () { api.waehle(th.id); }); marken.appendChild(m);
    marke.push({ th: th, d: MARKE[th.id], e: m, unter: svg('path', 'unter'), linie: svg('path'), punkt: svg('rect'), b: 0, h: 0 });
    teil[th.id] = TEILE[th.id].map(function (t) { var s = el('span', 'teil weg', t[0]); marken.appendChild(s); return { e: s, p: t[1], unter: svg('path', 'unter weg'), linie: svg('path', 'teil weg'), b: 0 }; });
  });
  function messen() { marke.forEach(function (m) { m.b = m.e.offsetWidth; m.h = m.e.offsetHeight; }); Object.keys(teil).forEach(function (k) { teil[k].forEach(function (t) { t.b = t.e.offsetWidth; }); }); api.neu(); }
  messen(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(messen);
  window.addEventListener('resize', function () { messen(); });

  /* ---------- Beschriftung nach jedem Bild setzen ---------- */
  var sichtTeile = null;
  function setze(e, x, y) { e.style.transform = 'translate3d(' + Math.round(x) + 'px,' + Math.round(y) + 'px,0)'; }
  function zeige(e, an) { if (an) e.classList.remove('weg'); else e.classList.add('weg'); }
  function sicht(o, an) { zeige(o.e, an); zeige(o.linie, an); zeige(o.unter, an); if (o.punkt) zeige(o.punkt, an); }
  function pfad(o, d) { o.linie.setAttribute('d', d); o.unter.setAttribute('d', d); }
  var minusAus = null, nahAlt = false;
  function zeichne() {
    var a = api.aktiv(), B = hero.clientWidth, H = hero.clientHeight, eng = schmal.matches, raus = api.ganzRaus();
    if (raus !== minusAus) { minusAus = raus; $('z-minus').disabled = raus; }
    var nah = !eng && (!raus || !!a); if (nah !== nahAlt) { nahAlt = nah; if (nah) hero.classList.add('nah'); else hero.classList.remove('nah'); }
    var zeigeMarken = !eng && !a && api.zoomStufe() < 0.3, vis0 = [], rl = raum.getBoundingClientRect().left - hero.getBoundingClientRect().left;
    marke.forEach(function (m) {   // kurzes Schild direkt am Bauteil, Rückseiten blenden aus
      var d = m.d, p = api.punkt(d.p), ok = zeigeMarken && p.vorn && api.sichtbar(d.p, d.n, d.g);
      if (ok) {
        var q = api.punkt([d.p[0] + d.zug[0], d.p[1] + d.zug[1], d.p[2] + d.zug[2]]), dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy);
        if (l < 8) { dx = 0; dy = -1; } else { dx /= l; dy /= l; }
        var l0 = d.l || 44, ex = p.x + dx * l0, ey = p.y + dy * l0, quer = Math.abs(dx) > Math.abs(dy) * 0.9;
        m.x = p.x; m.y = p.y; m.kx = Math.min(quer ? (dx > 0 ? ex : ex - m.b) : ex - m.b / 2, B - 20 - m.b); m.ky = quer ? ey - m.h / 2 : (dy < 0 ? ey - m.h : ey);
        ok = m.kx > rl - 70 && m.ky > 88 && m.ky + m.h < H - 78 && p.x < B - 8;
      }
      if (ok) vis0.push(m); else sicht(m, false);
    });
    vis0.sort(function (p, q) { return p.ky - q.ky; });
    vis0.forEach(function (m, i) {
      for (var j = 0; j < i; j++) { var o = vis0[j]; if (m.kx < o.kx + o.b + 8 && m.kx + m.b + 8 > o.kx && m.ky < o.ky + o.h + 5 && m.ky + m.h + 5 > o.ky) m.ky = o.ky + o.h + 5; }
      var ax = klemm(m.x, m.kx + 6, m.kx + m.b - 6), ay = klemm(m.y, m.ky, m.ky + m.h);
      setze(m.e, m.kx, m.ky); pfad(m, 'M' + m.x.toFixed(1) + ' ' + m.y.toFixed(1) + 'L' + ax.toFixed(1) + ' ' + ay.toFixed(1));
      m.punkt.setAttribute('x', (m.x - 2.5).toFixed(1)); m.punkt.setAttribute('y', (m.y - 2.5).toFixed(1)); m.punkt.setAttribute('width', 5); m.punkt.setAttribute('height', 5); sicht(m, true);
    });
    // Einzelteile des gewählten Themas
    if (sichtTeile && sichtTeile !== a) { teil[sichtTeile].forEach(function (t) { sicht(t, false); }); sichtTeile = null; }
    if (a && !eng) {
      sichtTeile = a; var fertig = api.fertig(a), ts = teil[a], vis = [];
      ts.forEach(function (t) { var p = api.punkt(t.p); t.x = p.x; t.y = p.y; var ok = fertig && p.vorn && p.x > rl - 60 && p.x < B - 40 && p.y > 96 && p.y < H - 84; sicht(t, ok); if (ok) vis.push(t); });
      vis.sort(function (p, q) { return p.y - q.y; });
      vis.forEach(function (t, i) { t.ly = t.y - 18; if (i && t.ly < vis[i - 1].ly + 27) t.ly = vis[i - 1].ly + 27; var nachLinks = t.x + 44 + t.b > B - 24, x1 = nachLinks ? t.x - 40 : t.x + 40; setze(t.e, nachLinks ? x1 - t.b : x1, t.ly - 12); pfad(t, 'M' + t.x.toFixed(1) + ' ' + t.y.toFixed(1) + 'L' + (nachLinks ? t.x - 16 : t.x + 16).toFixed(1) + ' ' + t.ly.toFixed(1) + 'H' + x1.toFixed(1)); });
    }
    // Sucher beim Thema Schaden
    if (a === 'schaden') { var p1 = api.punkt([-5.65, 4.45, 4.7]), p2 = api.punkt([-3.2, 0.7, 4.6]), x0 = Math.min(p1.x, p2.x), y0 = Math.min(p1.y, p2.y); sucher.style.transform = 'translate3d(' + Math.round(x0) + 'px,' + Math.round(y0) + 'px,0)'; sucher.style.width = Math.round(Math.abs(p2.x - p1.x)) + 'px'; sucher.style.height = Math.round(Math.abs(p2.y - p1.y)) + 'px'; }
  }

  /* ---------- Thema gewählt ---------- */
  var fotoZeit = [];
  function themaGewaehlt(id) {
    TH.forEach(function (th, i) { var an = th.id === id; th.knopf.setAttribute('aria-pressed', an ? 'true' : 'false'); if (an) { var tx = TEXTE[id]; $('thema-zahl').textContent = zz(i) + ' / ' + zz(TH.length - 1); $('thema-wer').textContent = tx.wer; $('thema-titel').textContent = tx.name; $('thema-kunde').textContent = tx.kunde; $('thema-du').textContent = tx.du; if (schmal.matches) leiste.scrollTo({ left: Math.max(0, th.knopf.offsetLeft - 20), behavior: ruhig ? 'auto' : 'smooth' }); } });
    if (id) $('hinweis').classList.add('weg');
    var th = $('thema'); $('satz').hidden = !!id; th.hidden = !id; th.classList.remove('neu'); if (id) { void th.offsetWidth; th.classList.add('neu'); }
    fotoZeit.forEach(clearTimeout); fotoZeit = []; sucher.classList.remove('an', 'blitz');
    if (id === 'schaden') { $('sucher-text').textContent = 'Foto 1 von 3'; fotoZeit.push(setTimeout(function () { sucher.classList.add('an'); }, ruhig ? 0 : 1300)); [1, 2, 3].forEach(function (n) { fotoZeit.push(setTimeout(function () { $('sucher-text').textContent = 'Foto ' + n + ' von 3'; sucher.classList.remove('blitz'); void sucher.offsetWidth; sucher.classList.add('blitz'); }, (ruhig ? 0 : 1300) + n * 900)); }); }
    $('probier').textContent = id ? 'Nächstes Thema' : 'Am Haus ausprobieren';
  }
  $('z-plus').addEventListener('click', function () { api.zoom(0.62); });
  $('z-minus').addEventListener('click', function () { api.zoom(1 / 0.62); });
  $('z-heim').addEventListener('click', function () { api.heim(); });
  $('probier').addEventListener('click', function () { var a = api.aktiv(), i = -1; TH.forEach(function (th, k) { if (th.id === a) i = k; }); api.waehle(a ? TH[(i + 1) % TH.length].id : 'carport'); $('hinweis').classList.add('weg'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && api.aktiv()) api.heim(); });
  if (schmal.addEventListener) schmal.addEventListener('change', function () { api.groesse(); messen(); });

  /* ---------- Zweiter Bildschirm: Wahl links ändert die Anfrage rechts ---------- */
  var WAHL = {
    blech: { dach: 'Trapezblech, anthrazit', liste: '6 Pfosten 12/12 · 2 Pfetten 12/20 · 10 Sparren 8/14 · 21,6 m² Trapezblech', preis: '6.900 €' },
    gruen: { dach: 'Gründach, fertig bepflanzt', liste: '6 Pfosten 14/14 · 2 Pfetten 14/24 · 12 Sparren 8/18 · 21,6 m² Gründach', preis: '9.800 €' },
    glas: { dach: 'Glasdach, klares Sicherheitsglas', liste: '6 Pfosten 12/12 · 2 Pfetten 12/20 · 9 Sparren 8/16 · 21,6 m² Glas', preis: '11.400 €' }
  };
  var wahl = $('wahl'), frischZeit;
  wahl.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var w = WAHL[b.dataset.w];
    Array.prototype.forEach.call(wahl.children, function (c) { c.setAttribute('aria-checked', c === b ? 'true' : 'false'); });
    $('a-dach').querySelector('dd').textContent = w.dach; $('a-liste').querySelector('dd').textContent = w.liste; $('a-preis').querySelector('strong').textContent = w.preis;
    ['a-dach', 'a-liste', 'a-preis'].forEach(function (id) { $(id).classList.add('frisch'); }); clearTimeout(frischZeit); frischZeit = setTimeout(function () { ['a-dach', 'a-liste', 'a-preis'].forEach(function (id) { $(id).classList.remove('frisch'); }); }, 900);
  });
  $('weiter').addEventListener('click', function () { var f = this.nextElementSibling; f.textContent = 'Im fertigen Planer kommt jetzt Frage 4: die Seitenwand.'; f.style.color = 'var(--kalk)'; });
  var schluss = $('erstentwurf'); if (schluss) schluss.addEventListener('submit', function (e) { e.preventDefault(); $('schluss-hin').textContent = 'Das hier ist ein Entwurf der Seite. Es wird noch nichts verschickt.'; });
  var fotosDa = false;
  function fotos() { if (fotosDa) return; fotosDa = true; try { $('foto1').src = api.foto({ t: [-6.6, 1.3, 2.4], az: -24, el: 9, d: 15 }, 336, 224); $('foto2').src = api.foto({ t: [-5.4, 1.5, 1.2], az: -62, el: 6, d: 12.5 }, 336, 224); } catch (x) { } }
  if (window.IntersectionObserver) new IntersectionObserver(function (es, ob) { if (es[0].isIntersecting) { fotos(); ob.disconnect(); } }, { rootMargin: '500px' }).observe($('anfrage')); else setTimeout(fotos, 2500);
})();
