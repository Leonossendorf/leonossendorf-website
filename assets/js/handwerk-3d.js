/* HW3D: die 3D-Buehne der Handwerk-Seiten. Braucht three.js r128 (THREE) und THREE.OrbitControls.
   Grundsaetze:
   - Gezeichnet wird nur bei Bedarf (nach einer Aenderung, waehrend einer Bewegung). Ausserhalb des Bildes und im
     verdeckten Tab steht die Buehne ganz still.
   - Modelle in Millimetern, Z nach oben. Ein Modell hat teile (zaehlen mit, anwaehlbar) und kontext (Umgebung).
   - "Bewegung aus" (html.ruhig) und die Systemeinstellung fuer weniger Bewegung: keine Eigendrehung, keine Fahrten,
     Zustaende springen direkt.
   - Ohne WebGL: Standbild und ein Satz, kein Fehler.
   - Schauraum (Neubau 09.12.2026, Helfer H): dunkler Raum, ein warmer Lichtkegel von links vorn oben, weicher Schatten auf dunklem Boden,
     matte Stoffe, dieselbe Tonwertkurve wie im Hero (ACES). Flaechen im Planzustand und alle Linien bleiben genau in den Farben der Seite.
   - Die Knoepfe sitzen unten rechts ueber dem Hinweissatz (oben rechts und oben links gehoeren den Stationen), in schmalen Buehnen (unter 560 px,
     Klasse hw3d-schmal) mit zweizeiligem „Ganze Ansicht“. Lage verschieben: CSS --hw3d-bedien-unten, --hw3d-bedien-rechts.
   - Bedienung: Ziehen dreht. Rechte Maustaste oder Umschalt + Ziehen verschiebt. Doppelklick zoomt auf die Stelle.
     Mausrad (P5, 10.12. spaet, Leon R9, gilt fuer alle Modelle gleich): Zeiger ueber dem Modell = das Modell zoomt (auf die Stelle
     unter dem Zeiger, an der Grenze passiert nichts); ueberall sonst rollt die Seite. Eine laufende Scroll-Bewegung der Seite
     (Rad zuletzt vor weniger als 0,3 s an der Seite) rollt weiter, auch wenn das Modell dabei unter den Zeiger gleitet.
     Finger: einer quer dreht, einer hoch oder runter rollt die Seite, zwei zoomen und verschieben.
     Knoepfe „Ganze Ansicht“, „−“, „+“ an jeder Buehne (.hw3d-bedien, abschalten mit bedien: false).
   Einstieg: var b = HW3D.buehne(element, optionen); b.laden(modell); ... b.zerstoere(); */
(function () {
  'use strict';
  var HW3D = window.HW3D = window.HW3D || {};
  HW3D.version = '2.0';
  var html = document.documentElement, T = null, RAD = Math.PI / 180;
  var grob = !!(window.matchMedia && matchMedia('(pointer: coarse)').matches);
  // Wann hat das Mausrad zuletzt die Seite gerollt? (alle Buehnen teilen sich das: eine laufende Scroll-Bewegung wird nie zum Zoom)
  var radSeite = -1e9;
  window.addEventListener('wheel', function (e) { if (!e.defaultPrevented) radSeite = performance.now(); }, { passive: true });

  /* ---------- Vorgaben (die Gestaltung darf diese Werte ueberschreiben, bevor eine Buehne entsteht) ----------
     Gestaltung „Schauraum“ (Bauplan Neubau 09.12.2026): dunkler Raum, matte Stoffe, ein warmer Lichtkegel von links vorn oben,
     weicher Schatten auf dunklem Boden, Kamera 28° Bildwinkel von links vorn und 22° von oben. */
  HW3D.STANDARD = {
    label: '3D-Ansicht',                     // Name fuer Vorleseprogramme
    hintergrund: null,                       // null = durchsichtig, sonst Farbe
    holz: '#dcb47f',                         // Holzfarbe (Fichte)
    palette: ['#dcb47f', '#c08a4f', '#8ea779', '#6d94b3', '#c9a637', '#b27b90', '#7d8087', '#e09f6e', '#5d908a', '#a78b69'],
    akzent: '#e9562d',                       // gewaehltes Teil, Markierung (Mennige)
    kanten: { an: true, farbe: '#5f4526', grau: '#33363b', deckkraft: 0.46, winkel: 28, ab: 900 },   // ab: mehr Teile -> keine Kanten
    plan: '#f1ede4', planGrund: '#101113',   // Planzustand: Kantenfarbe (Kalkweiss) und Flaechenfarbe (Graphit); CSS --hw3d-plan / --hw3d-plan-grund gehen vor
    grundriss: false,                        // Grundriss des Modells als feine Risslinie auf dem Boden (H6, 10.12. spaet: aus, Leon R16 „ohne die weiße Grundrisslinie“)
    umgebung: null,                          // Umfeld der Station (Haus, Pflaster, Rasen auf einer Modellplatte), siehe „Umfeld“ unten
    maserung: true,                          // feine Holzmaserung
    boden: { farbe: '#ffffff', deckkraft: 0, groesse: 2.4, raum: '#222326' },    // weiche Bodenscheibe (deckkraft 0 = nur der Schatten); raum: Farbe des dunklen Bodens im Lichtkegel
    raum: true,                              // Schauraum: dunkler Boden, der Licht und Schatten faengt (nur auf dunklem Seitengrund), Spiegelung des Raums auf den Stoffen
    tonwert: 1.02,                           // Belichtung der Tonwertkurve (ACES wie im Hero); 0 = ohne Kurve
    schatten: 'auto',                        // true | false | 'auto' (auf schwachen Handys nur ein weicher Fleck)
    schattenGroesse: grob ? 1024 : 2048, schattenDeckkraft: 0.28,   // CSS --hw3d-schatten geht vor (dunkle Abschnitte .5)
    licht: { himmel: '#c9d2de', erde: '#2a2521', umgebung: 0.2, sonne: '#ffecd6', staerke: 3.1, aufhellung: 0.3, raum: 0.6, kegel: 2.1, weich: 0.85 },   // raum: Staerke der Raumspiegelung; kegel: Radius des Lichtkegels in Modellradien
    maxPixel: 2, glaetten: true,
    sichtfeld: 28, rand: 1.08, ansicht: 'iso',
    kippen: [6, 88],                         // Blickwinkel ueber dem Boden in Grad (nie unter den Boden)
    zoom: true,                              // Mausrad (nach dem ersten Klick), zwei Finger, Doppelklick, Knoepfe
    verschieben: true,                       // rechte Maustaste oder Umschalt + Ziehen, zwei Finger
    bedien: true,                            // Knoepfe „Ganze Ansicht“, „−“, „+“ unten rechts in der Buehne
    drehen: false, drehTempo: 7, drehDauer: 20,   // Eigendrehung bis zur ersten Beruehrung: Grad je Sekunde, hoechstens so viele Sekunden
    fahrtDauer: 700, aufbauDauer: 2600,
    standbild: '', standbildAlt: '', ohneText: '',
    onWahl: null, onUeber: null, onAktiv: null, onBild: null
  };

  /* Stoffe: Farbe und Art der Oberflaeche. Eigene Stoffe einfach dazuschreiben. */
  HW3D.STOFFE = {
    holz: { farbe: null, rauheit: 0.86, maserung: true },          // Fichte #dcb47f (STANDARD.holz), Hirnholz dunkler (#c2955c)
    bestand: { farbe: '#d9dbdb', rauheit: 0.95 },                   // grauer Hauskoerper
    hauskoerper: { farbe: '#d9dbdb', rauheit: 0.95 },
    flaeche: { farbe: '#c3c8cd', rauheit: 0.9, deckkraft: 0.3, kanten: false, schatten: false },
    beton: { farbe: '#c8c6c1', rauheit: 0.95 },
    putz: { farbe: '#ece8df', rauheit: 0.95 },
    gipskarton: { farbe: '#eceae4', rauheit: 0.95 },
    mauerwerk: { farbe: '#b9775a', rauheit: 0.9 },
    metall: { farbe: '#9aa3a9', rauheit: 0.55, metall: 0.12 },
    aluminium: { farbe: '#9aa3a9', rauheit: 0.55, metall: 0.12 },
    blech: { farbe: '#8d979e', rauheit: 0.6, metall: 0.1 },
    zink: { farbe: '#8d979e', rauheit: 0.6, metall: 0.1 },
    ziegel: { farbe: '#a8452e', rauheit: 0.9 },
    tonziegel: { farbe: '#a8452e', rauheit: 0.9 },
    dachstein: { farbe: '#3a3d42', rauheit: 0.9 },
    schiefer: { farbe: '#4a5560', rauheit: 0.8 },
    glas: { farbe: '#b9d4e0', deckkraft: 0.35, glanz: true, schatten: false },
    kunststoff: { farbe: '#f4f5f5', rauheit: 0.7 },
    rahmen: { farbe: '#f4f5f5', rauheit: 0.7 },
    daemmung: { farbe: '#e3cf8a', rauheit: 1 },
    folie: { farbe: '#3f5d73', rauheit: 0.8 },
    bahn: { farbe: '#3f5d73', rauheit: 0.8 },
    gummi: { farbe: '#2e2f33', rauheit: 0.9 },
    stein: { farbe: '#bcb6ab', rauheit: 0.95 },
    fliese: { farbe: '#d9d6cf', rauheit: 0.8 },
    pflaster: { farbe: '#9a9790', rauheit: 0.95 },
    boden: { farbe: '#d9d4c8', rauheit: 0.95 }
  };

  /* Deckungen fuer Dachflaechen (form: 'dach'). reihe = sichtbare Laenge einer Reihe, stufe = Sprung von Reihe zu Reihe,
     fuge = Breite eines Steins, versatz = jede zweite Reihe um diesen Anteil verschoben, naht = Abstand der Falze. Alles in mm. */
  HW3D.MUSTER = {
    ziegel: { reihe: 340, stufe: 30, fuge: 300, versatz: 0 },
    biber: { reihe: 160, stufe: 18, fuge: 180, versatz: 0.5 },
    schiefer: { reihe: 220, stufe: 12, fuge: 300, versatz: 0.5 },
    bahn: { reihe: 1000, stufe: 5, fuge: 0, versatz: 0 },
    blech: { naht: 520, nahtH: 28, nahtB: 12 },
    trapez: { naht: 207, nahtH: 35, nahtB: 70 },
    glas: { naht: 800, nahtH: 0, nahtB: 0 },
    glatt: {}
  };

  /* Blickrichtungen im Modell (vom Ziel zur Kamera; x = Breite, y = Tiefe, z = oben) */
  /* iso: von links vorn, 22° von oben (Konzept); schraeg: dasselbe von rechts vorn */
  HW3D.ANSICHTEN = {
    iso: [-0.62, -1, 0.475], vorn: [0, -1, 0.12], hinten: [0, 1, 0.12], seite: [1, 0, 0.12], rechts: [1, 0, 0.12], links: [-1, 0, 0.12],
    oben: [0, -0.02, 1], schraeg: [0.62, -1, 0.475]
  };

  /* ---------- Bewegung aus? ---------- */
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function nieGewaehlt() { try { return JSON.parse(localStorage.getItem('bf') || '{}').ruhig === undefined; } catch (e) { return true; } }
  function ruhig() { return html.classList.contains('ruhig') || (!!(mq && mq.matches) && nieGewaehlt()); }
  HW3D.ruhig = ruhig;
  HW3D.buehnen = [];
  var warRuhig = ruhig();
  function klassenWechsel() {
    var r = ruhig(), wechsel = r !== warRuhig; warRuhig = r;
    HW3D.buehnen.slice().forEach(function (b) { if (wechsel) b._ruhigWechsel(r); if (b._farbenLesen) b._farbenLesen(); b.anfordern(); });
  }
  if (window.MutationObserver) new MutationObserver(klassenWechsel).observe(html, { attributes: true, attributeFilter: ['class'] });
  if (mq) { if (mq.addEventListener) mq.addEventListener('change', klassenWechsel); else if (mq.addListener) mq.addListener(klassenWechsel); }

  /* ---------- WebGL vorhanden? ---------- */
  var kann = null;
  HW3D.ohneWebGL = false;   // nur zum Testen: true erzwingt die Fassung ohne 3D
  HW3D.kannWebGL = function () {
    if (HW3D.ohneWebGL) return false;
    if (kann != null) return kann;
    try {
      var c = document.createElement('canvas'), gl = c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl');
      kann = !!(gl && window.THREE && window.THREE.OrbitControls);
      var x = gl && gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext();
    } catch (e) { kann = false; }
    return kann;
  };

  /* ---------- Gestaltung der Huelle (einmal je Seite) ---------- */
  function stil() {
    if (document.querySelector('style[data-hw3d]')) return;
    var s = document.createElement('style'); s.setAttribute('data-hw3d', '');
    s.textContent =
      '.hw3d{overflow:hidden}' +
      '.hw3d>canvas{display:block;width:100%;height:100%;touch-action:pan-y;outline:none;cursor:grab;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}' +
      '.hw3d>canvas:active{cursor:grabbing}' +
      '.hw3d>canvas:focus-visible{outline:3px solid var(--hw3d-fokus,#1a73e8);outline-offset:-3px}' +
      '.hw3d-ebene{position:absolute;top:0;right:0;bottom:0;left:0;pointer-events:none;overflow:hidden}' +
      '.hw3d-ebene svg{position:absolute;top:0;left:0;width:100%;height:100%;overflow:visible}' +
      '.hw3d-linie{stroke:var(--hw3d-mass,#1d1d1f);stroke-width:1.5;fill:none}' +
      '.hw3d-etikett{position:absolute;top:0;left:0;white-space:nowrap;font-size:13px;font-weight:600;line-height:1.2;padding:3px 8px;border-radius:6px;background:var(--hw3d-etikett-bg,rgba(255,255,255,.94));color:var(--hw3d-etikett-fg,#1d1d1f);box-shadow:0 1px 4px rgba(0,0,0,.18)}' +
      '.hw3d-standbild{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:contain;display:block}' +
      '.hw3d-hinweis{position:absolute;left:1rem;right:1rem;bottom:1rem;z-index:2;margin:0;padding:.7em 1em;border-radius:.7em;line-height:1.35;background:var(--hw3d-etikett-bg,rgba(255,255,255,.94));color:var(--hw3d-etikett-fg,#1d1d1f);box-shadow:0 1px 4px rgba(0,0,0,.18)}' +
      '.hw3d-leer .hw3d-hinweis{bottom:auto;top:50%;transform:translateY(-50%);text-align:center;box-shadow:none;background:none}' +
      '.hw3d-bedien{position:absolute;right:var(--hw3d-bedien-rechts,var(--hw-innen,.5rem));bottom:var(--hw3d-bedien-unten,2.1rem);z-index:3;display:flex;align-items:flex-end;gap:6px;visibility:hidden}' +
      '.hw3d-schmal>.hw3d-bedien .hw3d-k-ganz{width:4.25rem;padding:0 .3rem;white-space:normal;font-size:.75rem;line-height:1.15}' +
      '.hw3d-laeuft>.hw3d-bedien{visibility:visible}' +
      '.hw3d-bedien button{display:grid;place-items:center;height:44px;min-width:44px;margin:0;padding:0;border:0;border-radius:2px;background:var(--hw3d-knopf-bg,rgba(16,17,19,.82));box-shadow:inset 0 0 0 1px var(--hw3d-knopf-rand,rgba(241,237,228,.34));color:var(--hw3d-knopf-fg,#f1ede4);font-family:inherit;font-size:.875rem;font-weight:500;line-height:1;letter-spacing:.01em;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:box-shadow .18s,opacity .2s}' +
      '.hw3d-bedien .hw3d-k-ganz{padding:0 .85rem;white-space:nowrap}' +
      '.hw3d-bedien button:hover{box-shadow:inset 0 0 0 1px var(--hw3d-knopf-fg,#f1ede4)}' +
      '.hw3d-bedien button[aria-disabled="true"]{color:var(--hw3d-knopf-aus,rgba(241,237,228,.4));cursor:default;box-shadow:inset 0 0 0 1px var(--hw3d-knopf-rand-aus,rgba(241,237,228,.14))}' +
      '.hw3d-bedien button:focus-visible{outline:2px solid var(--hw3d-fokus,#e9562d);outline-offset:2px}' +
      'html.kontrast .hw3d-bedien button{background:#000;color:#fff;box-shadow:inset 0 0 0 2px #fff}' +
      'html.kontrast .hw3d-bedien button[aria-disabled="true"]{color:#8a8a8a;box-shadow:inset 0 0 0 2px #8a8a8a}' +
      '.hw3d-bedien svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.5}';
    document.head.appendChild(s);
  }

  /* ---------- kleine Helfer ---------- */
  function mische(a, b) { for (var k in (b || {})) a[k] = b[k]; return a; }
  function optionen(o) {
    var r = mische({}, HW3D.STANDARD), k;
    ['kanten', 'boden', 'licht'].forEach(function (n) { r[n] = mische({}, HW3D.STANDARD[n]); });
    for (k in (o || {})) { if ((k === 'kanten' || k === 'boden' || k === 'licht') && o[k] && typeof o[k] === 'object') mische(r[k], o[k]); else r[k] = o[k]; }
    return r;
  }
  function farbe(x) { return new T.Color(x).convertSRGBToLinear(); }
  function hex(c) { return '#' + c.clone().convertLinearToSRGB().getHexString(); }
  function leicht(k) { return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; }
  function aus3(k) { return 1 - Math.pow(1 - k, 3); }
  function begrenze(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function zufall(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function v3(a) { return a && a.length === 3 ? new T.Vector3(a[0], a[1], a[2]) : (a ? new T.Vector3(a.x || 0, a.y || 0, a.z || 0) : new T.Vector3()); }
  function nachWelt(a) { return new T.Vector3(a[0], a[2], -a[1]); }   // Richtung aus dem Modell (Z oben) in die Szene (Y oben)
  /* Der Raum als Spiegelung auf den Stoffen: dunkel, ein grosses warmes Oberlicht, drei schwache Streifen (wie im Hero, handwerk-schau-buehne.js) */
  function raumlicht(renderer) {
    var pm = new T.PMREMGenerator(renderer), es = new T.Scene(), geo = [], mat = [];
    function dazu(g, m, x, y, z) { var me = new T.Mesh(g, m); geo.push(g); mat.push(m); if (x != null) { me.position.set(x, y, z); me.lookAt(0, 0, 0); } es.add(me); }
    dazu(new T.BoxGeometry(90, 60, 90), new T.MeshBasicMaterial({ color: new T.Color(0.012, 0.0125, 0.014), side: T.BackSide }));
    function wanne(w, h, x, y, z, r, g, b) { dazu(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(r, g, b), side: T.DoubleSide }), x, y, z); }
    wanne(30, 18, -10, 26, 12, 3.3, 3.05, 2.75);
    wanne(34, 6, 30, 9, -8, 0.55, 0.65, 0.8);
    wanne(16, 9, -30, 8, -14, 0.4, 0.4, 0.42);
    wanne(46, 4, 0, 4, 36, 0.45, 0.42, 0.38);
    var tex = pm.fromScene(es, 0.035).texture; pm.dispose();
    geo.forEach(function (g) { g.dispose(); }); mat.forEach(function (m) { m.dispose(); });
    return tex;
  }
  /* Gegenkurve: Welche Farbe muss ein selbstleuchtender Koerper haben, damit er NACH der Tonwertkurve (ACES) genau ziel zeigt?
     Fuer die Flaechen im Planzustand: Sie sollen exakt in der Grundfarbe der Seite stehen. */
  function gegenTon(ziel, belichtung) {
    if (!(belichtung > 0)) return ziel.clone();
    function eins(y) {
      y = begrenze(y, 0, 0.985);
      var a = 0.983729 * y - 1, b = 0.432951 * y - 0.0245786, c = 0.238081 * y + 0.000090537, d = Math.max(0, b * b - 4 * a * c);
      return Math.max(0, (-b - Math.sqrt(d)) / (2 * a)) * 0.6 / belichtung;
    }
    return new T.Color(eins(ziel.r), eins(ziel.g), eins(ziel.b));
  }
  function hell(c) { return 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b; }   // Helligkeit einer linearen Farbe

  /* ---------- Geometrie ---------- */
  var FLAECHEN = [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]];
  /* Kiste mit schraeger Oberseite: z oben bei y0 = za, bei y1 = zb. Dreiecke nach aussen. */
  function kisteIn(out, x0, y0, z0, x1, y1, za, zb) {
    var P = [], xs = [x0, x1], ys = [[y0, za], [y1, zb]], i, k;
    for (i = 0; i < 2; i++) for (k = 0; k < 2; k++) { P.push([xs[i], ys[k][0], z0]); P.push([xs[i], ys[k][0], ys[k][1]]); }
    for (i = 0; i < 6; i++) { var q = FLAECHEN[i], t = [q[0], q[1], q[2], q[0], q[2], q[3]]; for (k = 0; k < 6; k++) out.push(P[t[k]][0], P[t[k]][1], P[t[k]][2]); }
  }
  function dachForm(spec) {
    var b = spec.mass[0], l = spec.mass[1], d = spec.dicke || 30, M = HW3D.MUSTER[spec.muster] || HW3D.MUSTER.glatt, tri = [], lin = [], i, x;
    if (M.reihe) {
      var n = Math.max(1, Math.ceil(l / M.reihe - 1e-6));
      for (i = 0; i < n; i++) {
        var y0 = i * M.reihe, y1 = Math.min(l, y0 + M.reihe);
        kisteIn(tri, 0, y0, 0, b, y1, d + M.stufe, d);
        if (M.fuge) for (x = (i % 2 ? M.versatz * M.fuge : 0) || M.fuge; x < b - 1; x += M.fuge) lin.push(x, y0, d + M.stufe + 1.5, x, y1, d + 1.5);
      }
    } else {
      kisteIn(tri, 0, 0, 0, b, l, d, d);
      if (M.naht && M.nahtH) for (x = M.naht / 2; x < b; x += M.naht) kisteIn(tri, x - M.nahtB / 2, 0, d, x + M.nahtB / 2, l, d + M.nahtH, d + M.nahtH);
      else if (M.naht) for (x = M.naht; x < b - 1; x += M.naht) lin.push(x, 0, d + 1.5, x, l, d + 1.5);
    }
    return { tri: new Float32Array(tri), linien: lin };
  }
  function umriss(punkte, loecher) {
    var s = new T.Shape(punkte.map(function (p) { return new T.Vector2(p[0], p[1]); }));
    (loecher || []).forEach(function (l) { s.holes.push(new T.Path(l.map(function (p) { return new T.Vector2(p[0], p[1]); }))); });
    return s;
  }
  /* Rohform eines Koerpers (noch ohne Lage). Gibt { g: BufferGeometry (nicht indiziert), linien: [..] } zurueck. */
  function rohform(spec) {
    var g, linien = null, pos;
    if (spec.tri) {
      pos = spec.tri instanceof Float32Array ? spec.tri : new Float32Array(spec.tri);
      g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3));
    } else if (spec.form === 'dach') {
      var df = dachForm(spec); g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(df.tri, 3)); linien = df.linien;
    } else if (spec.form === 'platte' || spec.form === 'profil') {
      var tiefe = spec.form === 'profil' ? (spec.laenge || spec.tiefe || spec.dicke || 1000) : (spec.dicke || spec.tiefe || 20);
      var e = new T.ExtrudeGeometry(umriss(spec.punkte, spec.loecher), { depth: tiefe, bevelEnabled: false, curveSegments: spec.rund || 10 });
      g = e.index ? e.toNonIndexed() : e; if (g !== e) e.dispose();
      var ge = spec.gehrung;
      if (ge && (ge[0] || ge[1])) {
        // Gehrung: die Stirnflaechen werden entlang der lokalen X-Richtung schraeg gestellt (fuer Rahmenecken)
        var p = g.attributes.position.array, t0 = Math.tan((ge[0] || 0) * RAD), t1 = Math.tan((ge[1] || 0) * RAD);
        for (var i = 0; i < p.length; i += 3) { if (p[i + 2] < tiefe / 2) p[i + 2] += p[i] * t0; else p[i + 2] -= p[i] * t1; }
      }
    } else {
      var m = spec.mass || [1000, 1000, 1000], bx = new T.BoxGeometry(m[0], m[1], m[2]);
      if (!spec.mitte) bx.translate(m[0] / 2, m[1] / 2, m[2] / 2);
      g = bx.toNonIndexed(); bx.dispose();
    }
    return { g: g, linien: linien };
  }
  /* Normalen (flach), Lage der Maserung (uv) und Helligkeit (Hirnholz dunkler) je Dreieck */
  var HIRN = [0.88, 0.83, 0.72];   // Hirnholz: #c2955c statt #dcb47f (je Farbkanal); andere Stoffe nur leicht dunkler
  function ausstatten(g, holz) {
    var p = g.attributes.position.array, n = Math.floor(p.length / 9), uv = new Float32Array(n * 6), col = new Float32Array(n * 9), nor = new Float32Array(n * 9);
    g.computeBoundingBox();
    var bb = g.boundingBox, ex = [bb.max.x - bb.min.x, bb.max.y - bb.min.y, bb.max.z - bb.min.z];
    var A = ex[0] >= ex[1] && ex[0] >= ex[2] ? 0 : (ex[1] >= ex[2] ? 1 : 2), B = (A + 1) % 3, C = (A + 2) % 3;
    for (var i = 0; i < n; i++) {
      var o = i * 9, ax = p[o + 3] - p[o], ay = p[o + 4] - p[o + 1], az = p[o + 5] - p[o + 2], bx = p[o + 6] - p[o], by = p[o + 7] - p[o + 1], bz = p[o + 8] - p[o + 2];
      var N = [ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx], len = Math.sqrt(N[0] * N[0] + N[1] * N[1] + N[2] * N[2]) || 1;
      N[0] /= len; N[1] /= len; N[2] /= len;
      var hirn = Math.abs(N[A]) > 0.75, quer = Math.abs(N[B]) > Math.abs(N[C]) ? C : B;
      for (var k = 0; k < 3; k++) {
        var q = o + k * 3;
        nor[q] = N[0]; nor[q + 1] = N[1]; nor[q + 2] = N[2];
        if (hirn) { uv[i * 6 + k * 2] = p[q + B] / 170; uv[i * 6 + k * 2 + 1] = p[q + C] / 170; if (holz) { col[q] = HIRN[0]; col[q + 1] = HIRN[1]; col[q + 2] = HIRN[2]; } else col[q] = col[q + 1] = col[q + 2] = 0.94; }
        else { uv[i * 6 + k * 2] = p[q + A] / 1400; uv[i * 6 + k * 2 + 1] = p[q + quer] / 190; col[q] = col[q + 1] = col[q + 2] = 1; }
      }
    }
    g.setAttribute('normal', new T.BufferAttribute(nor, 3));
    g.setAttribute('uv', new T.BufferAttribute(uv, 2));
    g.setAttribute('color', new T.BufferAttribute(col, 3));
    g.computeBoundingSphere();
    return g;
  }
  function kantenGeo(g, winkel, linien) {
    var e = new T.EdgesGeometry(g, winkel);
    if (linien && linien.length) {
      var a = e.attributes.position.array, neu = new Float32Array(a.length + linien.length);
      neu.set(a, 0); neu.set(linien, a.length);
      e.dispose(); e = new T.BufferGeometry(); e.setAttribute('position', new T.BufferAttribute(neu, 3));
    }
    return e;
  }
  function lage(spec) {
    var m = new T.Matrix4();
    if (spec.m) return m.fromArray(spec.m);
    var d = spec.dreh || [0, 0, 0], p = spec.pos || [0, 0, 0];
    m.makeRotationFromEuler(new T.Euler(d[0] * RAD, d[1] * RAD, d[2] * RAD, 'ZYX'));   // erst um X, dann Y, dann Z (feste Achsen)
    m.setPosition(p[0], p[1], p[2]);
    return m;
  }

  /* ---------- Bilder fuer Maserung, Boden, Schattenfleck ---------- */
  function maserungsBild() {
    var c = document.createElement('canvas'); c.width = 512; c.height = 128;
    var x = c.getContext('2d'), i, y;
    x.fillStyle = '#fff'; x.fillRect(0, 0, 512, 128);
    for (i = 0; i < 46; i++) {
      var y0 = zufall(i) * 128, staerke = 0.05 + zufall(i + 50) * (i % 7 === 0 ? 0.2 : 0.1), w1 = 1 + Math.floor(zufall(i + 90) * 3), amp = 0.6 + zufall(i + 130) * 2.2, ph = zufall(i + 170) * 6.283;
      x.strokeStyle = 'rgba(92,58,24,' + staerke.toFixed(3) + ')'; x.lineWidth = 0.6 + zufall(i + 210) * 1.6;
      for (var d = -128; d <= 128; d += 128) {
        x.beginPath();
        for (var px = 0; px <= 512; px += 8) { y = y0 + d + Math.sin(px / 512 * 6.283 * w1 + ph) * amp; if (px) x.lineTo(px, y); else x.moveTo(px, y); }
        x.stroke();
      }
    }
    var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.encoding = T.sRGBEncoding; t.anisotropy = 4;
    return t;
  }
  function scheibenBild(rgb, innen, aussen) {
    var c = document.createElement('canvas'); c.width = c.height = 256;
    var x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, 'rgba(' + rgb + ',' + innen + ')'); g.addColorStop(0.45, 'rgba(' + rgb + ',' + (innen * 0.82) + ')'); g.addColorStop(1, 'rgba(' + rgb + ',' + aussen + ')');
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding;
    return t;
  }

  /* =====================================================================================================
     Die Buehne
     ===================================================================================================== */
  function Buehne(el, opt) {
    if (typeof el === 'string') el = document.querySelector(el);
    if (!el) throw new Error('HW3D.buehne: Element fehlt.');
    this.el = el; this.opt = optionen(opt);
    this.zaehler = { bilder: 0, schatten: 0 };
    this.modell = null; this.teile = []; this._nachId = {}; this._reihe = []; this.ohne3d = false;
    this._zerstoert = false; this._ab = []; this._fahrten = []; this._raf = 0; this._offen = false; this._inBild = false; this._zuletzt = 0;
    this._sichtbar = false; this._pausiert = false; this._aktiv = false; this._dreht = false; this._drehZeit = 0; this._nutzer = false;
    this._wahl = null; this._ueber = null; this._marke = null; this._modus = 'holz'; this._ex = 0; this._texte = []; this._linien = [];
    this._planWarten = []; this._planOffen = false; this._schattenEigen = !!(opt && opt.schattenDeckkraft != null);
    stil();
    // Liegt schon ein Standbild in der Buehne (img.hw-standbild), bleibt es stehen, bis das erste Bild gezeichnet ist
    this._standbilder = Array.prototype.filter.call(el.children, function (k) { return k.classList && k.classList.contains('hw-standbild'); });
    el.classList.add('hw3d');
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    if (el.clientHeight < 10) el.style.aspectRatio = '4 / 3';
    T = window.THREE;
    var ok = HW3D.kannWebGL();
    if (ok) { try { this._baue(); } catch (e) { ok = false; if (window.console) console.warn('HW3D: 3D-Ansicht nicht gestartet:', e && e.message ? e.message : e); this._raeumeHuelle(); } }
    if (!ok) this._ersatz();
    HW3D.buehnen.push(this);
  }
  var p = Buehne.prototype;

  p._hoere = function (ziel, name, fn, o) { ziel.addEventListener(name, fn, o); this._ab.push(function () { ziel.removeEventListener(name, fn, o); }); };

  /* Fassung ohne WebGL: Standbild und ein Satz */
  p._ersatz = function () {
    this.ohne3d = true;
    var o = this.opt, hatBild = this._standbilder.length > 0, i = null;
    if (!hatBild && o.standbild) { i = document.createElement('img'); i.className = 'hw3d-standbild'; i.src = o.standbild; i.alt = o.standbildAlt || o.label || ''; i.decoding = 'async'; this.el.appendChild(i); hatBild = true; }
    var s = document.createElement('p'); s.className = 'hw3d-hinweis'; s.setAttribute('role', 'note');
    s.textContent = o.ohneText || (hatBild ? 'Die 3D-Ansicht läuft auf diesem Gerät nicht. Du siehst ein Standbild.' : 'Die 3D-Ansicht läuft auf diesem Gerät nicht.');
    this.el.appendChild(s); this._ersatzEl = [s].concat(i ? [i] : []);
    this.el.classList.add('hw3d-ohne'); if (!hatBild) this.el.classList.add('hw3d-leer');
  };
  p._raeumeHuelle = function () {
    this._ab.forEach(function (f) { try { f(); } catch (e) {} }); this._ab = [];
    if (this.controls) { try { this.controls.dispose(); } catch (e) {} this.controls = null; }
    if (this.renderer) { try { this.renderer.dispose(); this.renderer.forceContextLoss(); } catch (e) {} this.renderer = null; }
    if (this.canvas && this.canvas.parentNode) this.canvas.parentNode.removeChild(this.canvas);
    if (this.ebene && this.ebene.parentNode) this.ebene.parentNode.removeChild(this.ebene);
    if (this._bedien && this._bedien.parentNode) this._bedien.parentNode.removeChild(this._bedien);
    this.canvas = this.ebene = this._bedien = null;
  };

  p._baue = function () {
    var self = this, o = this.opt, el = this.el;
    var r = this.renderer = new T.WebGLRenderer({ antialias: !!o.glaetten, alpha: true, preserveDrawingBuffer: false, powerPreference: 'default' });
    r.outputEncoding = T.sRGBEncoding;
    if (o.tonwert > 0) { r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = o.tonwert; }
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, o.maxPixel || 2));
    if (o.hintergrund) r.setClearColor(farbe(o.hintergrund), 1); else r.setClearColor(0x000000, 0);
    var schwach = (window.matchMedia && matchMedia('(pointer: coarse)').matches) && ((navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4));
    this.schattenAn = o.schatten === 'auto' ? !schwach : !!o.schatten;
    r.shadowMap.enabled = this.schattenAn; r.shadowMap.type = T.PCFSoftShadowMap; r.shadowMap.autoUpdate = false;
    var c = this.canvas = r.domElement;
    c.setAttribute('tabindex', '0'); c.setAttribute('role', 'img');
    c.setAttribute('aria-label', (o.label || '3D-Ansicht') + '. Drehen mit den Pfeiltasten, größer und kleiner mit Plus und Minus.');
    el.appendChild(c);
    var eb = this.ebene = document.createElement('div'); eb.className = 'hw3d-ebene'; eb.setAttribute('aria-hidden', 'true');
    this._svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); eb.appendChild(this._svg);
    el.appendChild(eb);

    var sz = this.scene = new T.Scene();
    this.welt = new T.Group(); this.welt.rotation.x = -Math.PI / 2; this.welt.scale.setScalar(0.001); sz.add(this.welt);
    this.camera = new T.PerspectiveCamera(o.sichtfeld, 1, 0.05, 500); this.camera.position.set(8, 6, 10);
    var L = o.licht;
    if (o.raum && L.raum > 0) { try { this._raumBild = raumlicht(r); sz.environment = this._raumBild; } catch (e) { this._raumBild = null; } }
    sz.add(new T.HemisphereLight(farbe(L.himmel), farbe(L.erde), L.umgebung));
    // Die „Sonne“ ist ein Lichtkegel (Strahler des Schauraums): Er macht den hellen Fleck am Boden und den weichen Schatten
    var sonne = this.sonne = new T.SpotLight(farbe(L.sonne), L.staerke, 0, 0.35, L.weich == null ? 0.85 : L.weich, 0);
    sonne.castShadow = this.schattenAn; sonne.shadow.mapSize.set(o.schattenGroesse, o.schattenGroesse); sonne.shadow.radius = 4; sonne.shadow.bias = -0.0003;
    sz.add(sonne); sz.add(sonne.target);
    this.fuell = new T.DirectionalLight(farbe('#b4c4dc'), L.aufhellung); sz.add(this.fuell);

    // Boden: Schattenfaenger (oder weicher Fleck) und, wenn gewuenscht, eine helle Scheibe
    var eben = new T.PlaneGeometry(1, 1); eben.rotateX(-Math.PI / 2); this._ebenGeo = eben;
    if (this.schattenAn) {
      this.schattenBoden = new T.Mesh(eben, new T.ShadowMaterial({ opacity: o.schattenDeckkraft, transparent: true, depthWrite: false }));
      this.schattenBoden.receiveShadow = true;
    } else {
      this._fleckBild = scheibenBild('0,0,0', 0.9, 0);
      this.schattenBoden = new T.Mesh(eben, new T.MeshBasicMaterial({ map: this._fleckBild, transparent: true, opacity: Math.min(0.5, o.schattenDeckkraft * 1.5), depthWrite: false }));
    }
    this.schattenBoden.renderOrder = -1; sz.add(this.schattenBoden);
    if (o.raum) {
      // Dunkler Boden des Schauraums: faengt den Lichtkegel und den Schatten, laeuft zum Rand hin weich aus (nur auf dunklem Seitengrund sichtbar)
      this._raumBodenBild = (function () {   // Deckkraft des Bodens: in der Mitte voll, nach aussen lang und weich auslaufend (kein sichtbarer Rand)
        var c = document.createElement('canvas'); c.width = c.height = 256;
        var x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 0, 128, 128, 128), i, q, a;
        for (i = 0; i <= 16; i++) { q = i / 16; a = 1 - begrenze((q - 0.3) / 0.7, 0, 1); a = a * a * (3 - 2 * a); a = Math.round(255 * a * a); g.addColorStop(q, 'rgb(' + a + ',' + a + ',' + a + ')'); }
        x.fillStyle = '#000'; x.fillRect(0, 0, 256, 256); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
        return new T.CanvasTexture(c);
      })();
      this.raumBoden = new T.Mesh(eben, new T.MeshStandardMaterial({ color: farbe((o.boden && o.boden.raum) || '#222326'), roughness: 0.92, metalness: 0, alphaMap: this._raumBodenBild, transparent: true, depthWrite: false }));
      // ... und zusaetzlich zu allen vier Raendern der Zeichenflaeche hin, damit der Boden nie mit einer harten Kante endet (auch nah herangezoomt)
      var bildMass = this._bildMass = { value: new T.Vector2(1, 1) };
      this.raumBoden.material.onBeforeCompile = function (sh) {
        sh.uniforms.hwBildMass = bildMass;
        sh.fragmentShader = 'uniform vec2 hwBildMass;\n' + sh.fragmentShader.replace('#include <dithering_fragment>',
          '#include <dithering_fragment>\n  vec2 hwUv = gl_FragCoord.xy / hwBildMass;\n  gl_FragColor.a *= smoothstep(0.0, 0.12, hwUv.x) * smoothstep(0.0, 0.12, 1.0 - hwUv.x) * smoothstep(0.0, 0.11, hwUv.y) * smoothstep(0.0, 0.1, 1.0 - hwUv.y);');
      };
      this.raumBoden.material.envMapIntensity = 0.25; this.raumBoden.receiveShadow = this.schattenAn; this.raumBoden.renderOrder = -3; this.raumBoden.visible = false; sz.add(this.raumBoden);
    }
    if (o.boden && o.boden.deckkraft > 0) {
      var bc = new T.Color(o.boden.farbe);
      this._bodenBild = scheibenBild(Math.round(bc.r * 255) + ',' + Math.round(bc.g * 255) + ',' + Math.round(bc.b * 255), 1, 0);
      this.boden = new T.Mesh(eben, new T.MeshBasicMaterial({ map: this._bodenBild, transparent: true, opacity: o.boden.deckkraft, depthWrite: false }));
      this.boden.renderOrder = -2; sz.add(this.boden);
    }

    this._kantenHolz = new T.LineBasicMaterial({ color: farbe(o.kanten.farbe), transparent: true, opacity: o.kanten.deckkraft, toneMapped: false });
    this._kantenGrau = new T.LineBasicMaterial({ color: farbe(o.kanten.grau), transparent: true, opacity: o.kanten.deckkraft * 0.8, toneMapped: false });
    this._akzent = farbe(o.akzent); this._grau = farbe('#8d8e90');
    this._strahl = new T.Raycaster(); this._maus = new T.Vector2(); this._v = new T.Vector3(); this._geos = new Map(); this._waehlbar = [];

    var k = this.controls = new T.OrbitControls(this.camera, c);
    k.enablePan = o.verschieben !== false; k.screenSpacePanning = true; k.panSpeed = 1; k.enableZoom = false;   // das Mausrad macht die Buehne selbst (siehe _eingaben)
    k.mouseButtons = { LEFT: T.MOUSE.ROTATE, MIDDLE: T.MOUSE.PAN, RIGHT: T.MOUSE.PAN };
    k.rotateSpeed = 0.85; k.zoomSpeed = 0.9; k.dampingFactor = 0.14; k.enableDamping = !ruhig();
    k.minPolarAngle = (90 - o.kippen[1]) * RAD; k.maxPolarAngle = (90 - o.kippen[0]) * RAD;
    var beiAenderung = function () { if (!self._inGrenze) self._zielGrenze(); self.anfordern(); }, beiStart = function () { self._eingriff(); };
    k.addEventListener('change', beiAenderung); k.addEventListener('start', beiStart);
    this._ab.push(function () { k.removeEventListener('change', beiAenderung); k.removeEventListener('start', beiStart); });
    this._bildFn = function (zeit) { self._bild(zeit); };

    this._eingaben();
    if (o.bedien !== false) this._bedienBau();
    // Nur zeichnen, wenn die Buehne im Bild ist und der Tab offen
    if (window.IntersectionObserver) {
      this._io = new IntersectionObserver(function (e) { self._sichtbar = e[e.length - 1].isIntersecting; if (self._sichtbar) self.anfordern(); }, { rootMargin: '60px' });
      this._io.observe(el);
    } else this._sichtbar = true;
    this._hoere(document, 'visibilitychange', function () { if (!document.hidden) self.anfordern(); });
    if (window.ResizeObserver) { this._ro = new ResizeObserver(function () { self.groesse(); }); this._ro.observe(el); }
    else this._hoere(window, 'resize', function () { self.groesse(); });
    this._hoere(c, 'webglcontextlost', function (e) { e.preventDefault(); });
    this._hoere(c, 'webglcontextrestored', function () { self._schattenAlt = true; self.anfordern(); });
    this._farbenLesen();
    this.groesse();
  };
  /* Farben aus dem CSS der Seite: --hw3d-plan (Kanten im Planzustand), --hw3d-plan-grund (Flaechen im Planzustand),
     --hw3d-schatten (Deckkraft des Bodenschattens). Laeuft beim Anlegen und bei jedem Wechsel der Klassen am <html> (Kontrast). */
  p._farbenLesen = function () {
    if (!this.renderer || this._zerstoert) return;
    var cs = getComputedStyle(this.el), o = this.opt;
    function lies(n, ersatz) { var v = (cs.getPropertyValue(n) || '').trim(); try { return farbe(v || ersatz); } catch (e) { return farbe(ersatz); } }
    this._planF = lies('--hw3d-plan', o.plan); this._planG = lies('--hw3d-plan-grund', o.planGrund);
    this._planGT = gegenTon(this._planG, o.tonwert);
    // dunkler Boden nur auf dunklem Seitengrund; auf hellem Grund (Papier) bleibt es beim reinen Schatten
    this._dunkel = hell(this._planG) < 0.2;
    this._bodenSicht();
    var sd = parseFloat(cs.getPropertyValue('--hw3d-schatten'));
    if (!this._schattenEigen && sd >= 0 && sd <= 1 && this.schattenBoden) this.schattenBoden.material.opacity = this.schattenAn ? sd : Math.min(0.5, sd * 1.5);
    if (this._grundriss) this._grundriss.material.color.copy(this._planF);
    if (this.teile.length) this._faerbe();
  };

  /* ---------- Eingaben: Maus, Finger, Tasten ---------- */
  /* Welche Boeden sind zu sehen? Mit Umfeld faengt die Modellplatte den Schatten (ohne Schatten: weicher Fleck), der dunkle Raumboden ruht */
  p._bodenSicht = function () {
    var dunkel = !!this._dunkel, um = !!this._um;
    if (this.raumBoden) this.raumBoden.visible = dunkel && !um;
    if (this.schattenBoden) this.schattenBoden.visible = um ? !this.schattenAn : (!dunkel || !this.schattenAn);
    this.el.classList.toggle('hw3d-raum', dunkel && !um);
  };
  p._eingriff = function () { this._nutzer = true; this._dreht = false; this._stoppeFahrt('kamera'); };
  p._setzeAktiv = function (an) {
    if (this._aktiv === an || !this.controls) return;
    this._aktiv = an;
    this.el.classList.toggle('hw3d-aktiv', an);
    if (this.opt.onAktiv) this.opt.onAktiv(an, this);
  };
  p._eingaben = function () {
    var self = this, c = this.canvas, el = this.el, finger = {}, zahl = 0, kneif = null, maus = null;
    // Fingergesten macht die Buehne selbst (senkrecht wischen = Seite rollen), die Steuerung von three.js bekommt sie nicht
    ['touchstart', 'touchmove', 'touchend', 'touchcancel'].forEach(function (n) {
      self._hoere(el, n, function (e) { if (e.target === c) e.stopPropagation(); }, { capture: true, passive: true });
    });
    function zwei() { var a = [], k; for (k in finger) a.push(finger[k]); return a.length < 2 ? null : { d: Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y), x: (a[0].x + a[1].x) / 2, y: (a[0].y + a[1].y) / 2 }; }
    this._hoere(c, 'pointerdown', function (e) {
      if (e.pointerType === 'touch') {
        finger[e.pointerId] = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t0: performance.now(), weg: 0 }; zahl++;
        if (zahl === 2) { kneif = zwei(); if (kneif) kneif.punkt = self._punktUnter(kneif.x, kneif.y); self._eingriff(); }
        return;
      }
      maus = { x: e.clientX, y: e.clientY, t0: performance.now() };
      self._setzeAktiv(true);
    });
    this._hoere(c, 'pointermove', function (e) {
      if (e.pointerType === 'touch') {
        var f = finger[e.pointerId]; if (!f) return;
        var dx = e.clientX - f.x, dy = e.clientY - f.y; f.x = e.clientX; f.y = e.clientY;
        f.weg = Math.max(f.weg, Math.hypot(f.x - f.x0, f.y - f.y0));
        if (zahl === 1 && f.weg > 6) {
          // Die erste Richtung entscheidet: quer = drehen, hoch oder runter = die Seite rollt (das macht der Browser)
          if (!f.art) f.art = Math.abs(f.x - f.x0) >= Math.abs(f.y - f.y0) ? 'dreh' : 'roll';
          if (f.art === 'dreh') {
            self._eingriff();
            self._dreheKamera(-dx * 2 * Math.PI / Math.max(200, self.breite) * 0.55, -dy * Math.PI / Math.max(200, self.hoehe) * 0.55);
          }
        } else if (zahl === 2 && kneif) {
          // zwei Finger: auseinander und zusammen zoomt auf die Stelle zwischen den Fingern, gemeinsam schieben verschiebt
          var z = zwei(); if (!z) return;
          if (self.opt.zoom !== false && z.d > 10 && kneif.d > 10) self._zoomAuf(kneif.d / z.d, null, null, kneif.punkt);
          if (self.opt.verschieben !== false) self._schiebe(z.x - kneif.x, z.y - kneif.y);
          kneif.d = z.d; kneif.x = z.x; kneif.y = z.y;
        }
        return;
      }
      if (e.buttons) return;
      // Maus ohne Taste: zeigen, was unter dem Zeiger liegt
      if (self._ueberWartet) return;
      self._ueberWartet = true; var cx = e.clientX, cy = e.clientY;
      requestAnimationFrame(function () { self._ueberWartet = false; if (!self._zerstoert) self._setzeUeber(self._treffer(cx, cy)); });
    });
    function finger_weg(e, tipp) {
      var f = finger[e.pointerId]; if (!f) return;
      delete finger[e.pointerId]; zahl = Math.max(0, zahl - 1); if (zahl < 2) kneif = null;
      if (tipp && zahl === 0 && f.weg < 6 && performance.now() - f.t0 < 700) self._tipp(e.clientX, e.clientY);
    }
    this._hoere(c, 'pointerup', function (e) {
      if (e.pointerType === 'touch') return finger_weg(e, true);
      if (maus && Math.hypot(e.clientX - maus.x, e.clientY - maus.y) < 6 && performance.now() - maus.t0 < 700) self._tipp(e.clientX, e.clientY);
      maus = null;
    });
    this._hoere(c, 'pointercancel', function (e) { if (e.pointerType === 'touch') finger_weg(e, false); else maus = null; });
    this._hoere(el, 'pointerleave', function (e) { if (e.pointerType !== 'touch') { self._setzeAktiv(false); self._setzeUeber(null); } });
    this._hoere(c, 'blur', function () { self._setzeAktiv(false); });
    /* Mausrad (Leon R9): Zeiger ueber dem Modell = zoomen, sonst rollt die Seite. Kein vorheriges Anklicken noetig. */
    this._hoere(c, 'wheel', function (e) {
      if (self.opt.zoom === false || e.ctrlKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (performance.now() - radSeite < 300 || !self._ueberModell(e.clientX, e.clientY)) return;   // gehoert der Seite
      e.preventDefault();
      var dy = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
      if (self._zoomAuf(Math.exp(begrenze(dy, -240, 240) * 0.0022), e.clientX, e.clientY)) self._eingriff();
    }, { passive: false });
    this._hoere(c, 'dblclick', function (e) {
      if (self.opt.zoom === false) return;
      var h = self._punktUnter(e.clientX, e.clientY); if (!h) return;
      e.preventDefault(); self._eingriff();
      var g = self._grenzen(), r = self.camera.position.distanceTo(self.controls.target);
      if (r <= g.min * 1.08) self.ganz(); else self._fliegeZu(h, 0.5);
    });
    this._hoere(document, 'pointerdown', function (e) { if (!el.contains(e.target)) self._setzeAktiv(false); }, true);
    this._hoere(c, 'keydown', function (e) {
      var t = e.key, schritt = 15 * RAD, getan = true;
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (t === 'ArrowLeft') self._kameraUm(-schritt, 0, 1);
      else if (t === 'ArrowRight') self._kameraUm(schritt, 0, 1);
      else if (t === 'ArrowUp') self._kameraUm(0, -8 * RAD, 1);
      else if (t === 'ArrowDown') self._kameraUm(0, 8 * RAD, 1);
      else if (t === '+' || t === '=') self._zoomFahrt(0.8);
      else if (t === '-' || t === '_') self._zoomFahrt(1 / 0.8);
      else if (t === 'Home' || t === '0') { self.ganz(); return e.preventDefault(); }
      else if (t === 'Escape') self._setzeAktiv(false);
      else getan = false;
      if (getan) { e.preventDefault(); self._nutzer = true; self._dreht = false; }
    });
  };
  p._treffer = function (cx, cy) {
    if (!this._waehlbar.length) return null;
    var r = this.canvas.getBoundingClientRect();
    this._maus.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
    this._strahl.setFromCamera(this._maus, this.camera);
    var h = this._strahl.intersectObjects(this._waehlbar, false);
    for (var i = 0; i < h.length; i++) if (h[i].object.visible) return h[i].object.userData.t;
    return null;
  };
  /* Punkt der Szene unter dem Zeiger: am Modell, sonst auf der Ebene durch das Ziel quer zum Blick */
  /* Liegt unter dem Zeiger ein sichtbares Teil des Modells (oder seiner Umgebung, z. B. Wand und Boden beim Fenster)? */
  p._ueberModell = function (cx, cy) {
    if (!this.teile || !this.teile.length || !this.camera) return false;
    var r = this.canvas.getBoundingClientRect(), netze = [], i;
    if (cx < r.left || cx > r.right || cy < r.top || cy > r.bottom) return false;
    this._maus.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
    this._strahl.setFromCamera(this._maus, this.camera);
    for (i = 0; i < this.teile.length; i++) { var t = this.teile[i]; if (t.mesh && t.mesh.visible) netze.push(t.mesh); }
    this._umNetze(netze);
    return this._strahl.intersectObjects(netze, false).length > 0;
  };
  p._punktUnter = function (cx, cy) {
    var r = this.canvas.getBoundingClientRect(), netze = [], i;
    this._maus.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
    this._strahl.setFromCamera(this._maus, this.camera);
    for (i = 0; i < this.teile.length; i++) { var t = this.teile[i]; if (t.mesh.visible && t.mat.opacity > 0.25) netze.push(t.mesh); }
    this._umNetze(netze);
    var h = this._strahl.intersectObjects(netze, false);
    if (h.length) return h[0].point.clone();
    var e = new T.Plane().setFromNormalAndCoplanarPoint(this._richtung(), this.controls.target), v = new T.Vector3();
    return this._strahl.ray.intersectPlane(e, v) ? v : null;
  };
  /* Knoepfe an der Buehne: Ganze Ansicht, heraus, hinein */
  p._bedienBau = function () {
    var self = this, d = this._bedien = document.createElement('div');
    d.className = 'hw3d-bedien'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'Ansicht des Modells');
    function knopf(klasse, name, inhalt, fn) {
      var b = document.createElement('button'); b.type = 'button'; b.className = klasse; if (name) b.setAttribute('aria-label', name); b.innerHTML = inhalt;
      self._hoere(b, 'click', function () { if (b.getAttribute('aria-disabled') === 'true') return; self._nutzer = true; self._dreht = false; fn(); });
      d.appendChild(b); return b;
    }
    this._kGanz = knopf('hw3d-k-ganz', '', 'Ganze Ansicht', function () { self.ganz(); });
    this._kRaus = knopf('hw3d-k-raus', 'Herauszoomen', '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10"/></svg>', function () { self._zoomFahrt(1 / 0.66); });
    this._kRein = knopf('hw3d-k-rein', 'Hineinzoomen', '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M8 3v10"/></svg>', function () { self._zoomFahrt(0.66); });
    if (this.opt.zoom === false) { this._kRaus.style.display = 'none'; this._kRein.style.display = 'none'; }
    this.el.appendChild(d);
  };
  p._bedienStand = function () {
    if (!this._bedien) return;
    var r = this.camera.position.distanceTo(this.controls.target), g = this._grenzen(), raus = r >= g.max * 0.995, rein = r <= g.min * 1.005;
    var heim = raus && !this._nutzer && (!this._heimZiel || this.controls.target.distanceTo(this._heimZiel) < (this._heimR || 1) * 0.02);
    function setze(b, aus) { if ((b.getAttribute('aria-disabled') === 'true') !== aus) { if (aus) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled'); } }
    setze(this._kRaus, raus); setze(this._kRein, rein); setze(this._kGanz, heim);
  };
  p._tipp = function (cx, cy) { var t = this._treffer(cx, cy); this.waehle(t ? t.id : null); };
  p._setzeUeber = function (t) {
    if (t === this._ueber) return;
    this._ueber = t; this.canvas.style.cursor = t ? 'pointer' : '';
    this._faerbe(); this.anfordern();
    if (this.opt.onUeber) this.opt.onUeber(t ? this._auskunft(t) : null, this);
  };
  p._auskunft = function (t) { return { id: t.id, index: t.index, zeile: t.spec.zeile, gruppe: t.gruppe, name: t.spec.name || '', teil: t.spec, haupt: t.haupt }; };

  /* ---------- Zeichnen nur bei Bedarf ---------- */
  p._darf = function () { return !this._zerstoert && !this.ohne3d && this._sichtbar && !document.hidden && !this._pausiert && this.breite > 1; };
  p.anfordern = function () {
    this._offen = true;
    if (this._inBild || this._raf || !this._darf()) return this;
    this._raf = requestAnimationFrame(this._bildFn);
    return this;
  };
  p._bild = function (zeit) {
    this._raf = 0;
    if (!this._darf()) { this._zuletzt = 0; return; }
    var dt = this._zuletzt ? Math.min(64, zeit - this._zuletzt) : 16; this._zuletzt = zeit;
    this._inBild = true;
    var weiter = this._animiere(dt), bewegt = this.controls.update();
    this._inBild = false;
    if (this._offen || weiter || bewegt) this._zeichne();
    this._offen = false;
    if (weiter || bewegt) this._raf = requestAnimationFrame(this._bildFn); else this._zuletzt = 0;
  };
  p._zeichne = function () {
    if (this._schattenAlt) { this._schattenAlt = false; if (this.schattenAn) { this.renderer.shadowMap.needsUpdate = true; this.zaehler.schatten++; } }
    if (this._bildMass) this.renderer.getDrawingBufferSize(this._bildMass.value);
    this.renderer.render(this.scene, this.camera);
    this.zaehler.bilder++;
    this._bedienStand();
    if (!this._laeuft && this._hatModell) { this._laeuft = true; this._standbilder.forEach(function (b) { b.style.visibility = 'hidden'; }); this.el.classList.add('hw3d-laeuft'); }
    this._ebeneNachfuehren();
    if (this.opt.onBild) this.opt.onBild(this);
  };
  p.pause = function () { this._pausiert = true; return this; };
  p.weiter = function () { this._pausiert = false; return this.anfordern(); };
  p.groesse = function () {
    var w = this.el.clientWidth, h = this.el.clientHeight;
    if (w < 2 || h < 2) { this.breite = 0; return this; }
    if (w === this.breite && h === this.hoehe) return this;
    this.breite = w; this.hoehe = h;
    this.el.classList.toggle('hw3d-schmal', w < 560);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.opt.maxPixel || 2));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    if (this._hatModell && !this._nutzer) this._stelleKamera(this._richtung(), false);
    else if (this._hatModell) this._setzeAbstand(this._kugel().radius);   // neue Form der Buehne: Abstand in die neuen Grenzen
    return this.anfordern();
  };

  /* ---------- Fahrten (Bewegungen ueber die Zeit) ---------- */
  p._fahre = function (name, dauer, schritt, o) {
    var self = this; o = o || {};
    this._stoppeFahrt(name);
    if (ruhig() || !(dauer > 0)) { schritt(1); if (o.schatten !== false) this._schattenAlt = true; this.anfordern(); return Promise.resolve(); }
    return new Promise(function (ja) {
      self._fahrten.push({ name: name, t: 0, dauer: dauer, schritt: schritt, ja: ja, linear: !!o.linear, schatten: o.schatten !== false });
      self.anfordern();
    });
  };
  p._stoppeFahrt = function (name, zuEnde) {
    for (var i = this._fahrten.length - 1; i >= 0; i--) {
      var f = this._fahrten[i];
      if (name && (typeof name === 'function' ? !name(f.name) : f.name !== name)) continue;
      this._fahrten.splice(i, 1);
      if (zuEnde) { f.schritt(1); if (f.schatten) this._schattenAlt = true; }
      f.ja();
    }
  };
  p._animiere = function (dt) {
    var lebt = false, F = this._fahrten;
    for (var i = 0; i < F.length; i++) {
      var f = F[i]; f.t += dt;
      var k = Math.min(1, f.t / f.dauer);
      f.schritt(f.linear ? k : leicht(k));
      if (f.schatten) this._schattenAlt = true;
      if (k >= 1) { F.splice(i--, 1); f.ja(); } else lebt = true;
    }
    if (this._planOffen) {
      // Plan <-> Material: jedes Teil laeuft fuer sich auf sein Ziel zu (Dauer this._planDauer)
      var offen = false, s = dt / (this._planDauer || 300), T_ = this.teile;
      for (var j = 0; j < T_.length; j++) {
        var t = T_[j]; if (t.planW === t.planZ) continue;
        t.planW = t.planZ > t.planW ? Math.min(t.planZ, t.planW + s) : Math.max(t.planZ, t.planW - s);
        if (t.planW !== t.planZ) offen = true;
      }
      this._faerbe(); this._offen = true;
      if (offen) lebt = true;
      else { this._planOffen = false; var w = this._planWarten; this._planWarten = []; w.forEach(function (f) { f(); }); }
    }
    if (this._umSicht(dt)) lebt = true;
    if (this._dreht) {
      this._drehZeit += dt;
      if (ruhig() || this._drehZeit > this.opt.drehDauer * 1000) this._dreht = false;
      else { this._dreheKamera(-this.opt.drehTempo * RAD * dt / 1000, 0, true); lebt = true; }
    }
    return lebt;
  };
  p._ruhigWechsel = function (r) {
    if (this.ohne3d || this._zerstoert) return;
    this.controls.enableDamping = !r;
    if (r) {
      this._dreht = false; this._stoppeFahrt(null, true);
      this.teile.forEach(function (t) { t.planW = t.planZ; });
      this._planOffen = false; var w = this._planWarten; this._planWarten = []; w.forEach(function (f) { f(); });
      this._lageAlle(); this._faerbe();
    }
  };

  /* ---------- Kamera ---------- */
  p._kugel = function () { return new T.Spherical().setFromVector3(this.camera.position.clone().sub(this.controls.target)); };
  p._richtung = function () { return this.camera.position.clone().sub(this.controls.target).normalize(); };
  p._setzeKugel = function (s) {
    s.phi = begrenze(s.phi, this.controls.minPolarAngle, this.controls.maxPolarAngle); s.makeSafe();
    this.camera.position.setFromSpherical(s).add(this.controls.target); this.camera.lookAt(this.controls.target);
  };
  p._dreheKamera = function (dTheta, dPhi, still) {
    var s = this._kugel(); s.theta += dTheta; s.phi += dPhi || 0;
    this._setzeKugel(s);
    if (!still) this.anfordern(); else this._offen = true;
  };
  /* Grenzen fuer das Zoomen von Hand: hinein bis minDistance, heraus bis zur ganzen Ansicht (weiter weg gibt es nichts zu sehen) */
  p._grenzen = function () {
    var k = this.controls, max = this._heimKiste ? this._passAbstand(this._richtung(), this._heimKiste) : k.maxDistance;   // ganze Ansicht in der jetzigen Blickrichtung
    return { min: Math.min(k.minDistance, max * 0.9), max: max };
  };
  /* Heimat fuer Zoom und Verschieben von Hand: Kiste, Mitte und Groesse des ganzen Modells (im laufenden Zerlegungsgrad oder in der uebergebenen Kiste) */
  p._heimNeu = function (kiste) {
    var g = this._heimKiste = kiste || this._rahmenSzene(this._ex);
    this._heimZiel = g.getCenter(new T.Vector3()); this._heimR = Math.max(0.05, g.getSize(new T.Vector3()).length() / 2);
  };
  p._setzeAbstand = function (r) {
    var s = this._kugel(), g = this._grenzen(); s.radius = begrenze(r, g.min, g.max);
    this._setzeKugel(s); this.anfordern();
  };
  /* Zoom um den Faktor f (kleiner 1 = hinein) auf die Stelle unter dem Zeiger (cx, cy) oder auf punkt (Szene). Gibt false zurueck,
     wenn die Grenze erreicht ist (dann darf die Seite rollen). Beim Herauszoomen wandert das Ziel zurueck zur Mitte des Modells. */
  p._zoomAuf = function (f, cx, cy, punkt) {
    var k = this.controls, s = this._kugel(), g = this._grenzen(), r0 = s.radius, r1 = begrenze(r0 * f, Math.min(g.min, r0), Math.max(g.max, r0));
    if (Math.abs(r1 - r0) < r0 * 1e-3) return false;
    var h = punkt || (cx != null ? this._punktUnter(cx, cy) : null), q = r1 / r0;
    this._stoppeFahrt('kamera');
    if (h) k.target.sub(h).multiplyScalar(q).add(h);
    if (r1 > r0 && this._heimZiel) { var rest = g.max - r0; k.target.lerp(this._heimZiel, rest > 1e-6 ? Math.min(1, (r1 - r0) / rest) : 1); }
    s.radius = r1; this._setzeKugel(s); this._zielGrenze(); this.anfordern();
    return true;
  };
  /* Das Ziel der Kamera bleibt beim Modell: je weiter hineingezoomt, desto weiter darf verschoben werden (ganze Ansicht: fast gar nicht) */
  p._zielGrenze = function () {
    if (!this._heimZiel || !this._hatModell) return;
    var k = this.controls, g = this._grenzen(), r = this.camera.position.distanceTo(k.target), q = begrenze((r - g.min) / Math.max(1e-6, g.max - g.min), 0, 1);
    var frei = this._heimR * (0.1 + 1.0 * (1 - q * q * q)), d = this._v.copy(k.target).sub(this._heimZiel), l = d.length();
    if (l <= frei) return;
    d.multiplyScalar(frei / l - 1);   // zurueck auf den Rand des erlaubten Bereichs: Ziel und Kamera gemeinsam
    this._inGrenze = true; k.target.add(d); this.camera.position.add(d); this._inGrenze = false;
  };
  /* Verschieben um Bildpunkte (zwei Finger) */
  p._schiebe = function (dx, dy) {
    if (!dx && !dy) return;
    var cam = this.camera, k = this.controls, m = 2 * cam.position.distanceTo(k.target) * Math.tan(cam.fov * RAD / 2) / Math.max(1, this.hoehe);
    cam.updateMatrixWorld();
    var d = new T.Vector3().setFromMatrixColumn(cam.matrixWorld, 0).multiplyScalar(-dx * m).add(new T.Vector3().setFromMatrixColumn(cam.matrixWorld, 1).multiplyScalar(dy * m));
    this._stoppeFahrt('kamera'); k.target.add(d); cam.position.add(d); this._zielGrenze(); this.anfordern();
  };
  /* weiche Zoom-Fahrt (Knoepfe, Tasten): um den Faktor f, beim Herauszoomen zurueck zur Mitte */
  p._zoomFahrt = function (f) {
    var self = this, g = this._grenzen(), r0 = this._kugel().radius, r1 = begrenze(r0 * f, Math.min(g.min, r0), Math.max(g.max, r0));
    if (Math.abs(r1 - r0) < r0 * 1e-3) return Promise.resolve();
    var z0 = this.controls.target.clone(), z1 = z0.clone();
    if (r1 > r0 && this._heimZiel) { var rest = g.max - r0; z1.lerp(this._heimZiel, rest > 1e-6 ? Math.min(1, (r1 - r0) / rest) : 1); }
    return this._fahre('kamera', 240, function (k) { var s = self._kugel(); self.controls.target.lerpVectors(z0, z1, k); s.radius = r0 + (r1 - r0) * k; self._setzeKugel(s); }, { schatten: false });
  };
  /* Fahrt auf einen Punkt der Szene zu (Doppelklick): Ziel = punkt, Abstand mal f */
  p._fliegeZu = function (punkt, f) {
    var self = this, k = this.controls, g = this._grenzen(), s0 = this._kugel(), z0 = k.target.clone(), r1 = begrenze(s0.radius * f, g.min, Math.max(g.max, s0.radius));
    return this._fahre('kamera', 420, function (q) { k.target.lerpVectors(z0, punkt, q); self._setzeKugel(new T.Spherical(s0.radius + (r1 - s0.radius) * q, s0.phi, s0.theta)); if (q >= 1) self._zielGrenze(); }, { schatten: false });
  };
  p._kameraUm = function (dTheta, dPhi, faktor) {
    var self = this, s0 = this._kugel(), g = this._grenzen(), r1 = faktor === 1 ? s0.radius : begrenze(s0.radius * faktor, Math.min(g.min, s0.radius), Math.max(g.max, s0.radius));
    return this._fahre('kamera', 170, function (k) { self._setzeKugel(new T.Spherical(s0.radius + (r1 - s0.radius) * k, s0.phi + dPhi * k, s0.theta + dTheta * k)); }, { schatten: false });
  };
  /* Abstand, bei dem der Rahmen (min, max in Metern, Szene) aus der Richtung dir ganz ins Bild passt */
  p._passAbstand = function (dir, kiste) {
    var cam = this.camera, th = Math.tan(cam.fov * RAD / 2), tb = th * cam.aspect, c = kiste.getCenter(new T.Vector3());
    var rechts = new T.Vector3().crossVectors(new T.Vector3(0, 1, 0), dir); if (rechts.lengthSq() < 1e-6) rechts.set(1, 0, 0); rechts.normalize();
    var hoch = new T.Vector3().crossVectors(dir, rechts).normalize(), d = 0, v = new T.Vector3();
    for (var i = 0; i < 8; i++) {
      v.set(i & 1 ? kiste.max.x : kiste.min.x, i & 2 ? kiste.max.y : kiste.min.y, i & 4 ? kiste.max.z : kiste.min.z).sub(c);
      var z = v.dot(dir);
      d = Math.max(d, z + Math.abs(v.dot(hoch)) / th, z + Math.abs(v.dot(rechts)) / tb);
    }
    var kugel = kiste.getSize(v).length() / 2 / Math.sin(Math.atan(Math.min(th, tb)));
    return Math.max(d, kugel * 0.72) * this.opt.rand;
  };
  p._stelleKamera = function (dir, fahrt, kiste, dauer, ganz) {
    this._heimNeu(ganz ? kiste : null);
    kiste = kiste || this._rahmenSzene(this._ex);
    var self = this, ziel = kiste.getCenter(new T.Vector3()), r1 = this._passAbstand(dir, kiste), k = this.controls;
    var heim = this._passAbstand(dir, this._rahmenSzene(0));
    k.minDistance = Math.min(heim * 0.28, r1 * 0.8); k.maxDistance = Math.max(heim, r1) * 2.2;
    this.camera.near = Math.max(0.02, heim / 200); this.camera.far = Math.max(heim, r1) * 12; this.camera.updateProjectionMatrix();
    var s1 = new T.Spherical().setFromVector3(dir); s1.radius = r1;
    if (!fahrt) { k.target.copy(ziel); this._setzeKugel(s1); this.anfordern(); return Promise.resolve(); }
    var s0 = this._kugel(), z0 = k.target.clone(), dth = s1.theta - s0.theta;
    while (dth > Math.PI) dth -= 2 * Math.PI; while (dth < -Math.PI) dth += 2 * Math.PI;
    return this._fahre('kamera', dauer == null ? this.opt.fahrtDauer : dauer, function (q) {
      k.target.lerpVectors(z0, ziel, q);
      self._setzeKugel(new T.Spherical(s0.radius + (r1 - s0.radius) * q, s0.phi + (s1.phi - s0.phi) * q, s0.theta + dth * q));
    }, { schatten: false });
  };
  /* Kamerafahrt zu einer Ansicht. name: 'iso' | 'vorn' | 'hinten' | 'seite' | 'links' | 'oben' | 'schraeg'
     oder { richtung: [x, y, z] } (im Modell, vom Ziel zur Kamera). o.dauer in ms (0 = sofort). */
  p.ansicht = function (name, o) {
    o = o || {};
    var r = name && name.richtung ? name.richtung : (HW3D.ANSICHTEN[name] || HW3D.ANSICHTEN.iso);
    this._dreht = false; this._nutzer = false;
    this._heimDir = nachWelt(r).normalize();
    return this._stelleKamera(this._heimDir.clone(), o.dauer !== 0, null, o.dauer);
  };
  /* Ganze Ansicht: zurueck zur Blickrichtung des letzten laden() oder ansicht(), Modell ganz im Bild. o.dauer in ms (0 = sofort). */
  p.ganz = function (o) {
    o = o || {};
    this._dreht = false; this._nutzer = false;
    var dir = this._heimDir ? this._heimDir.clone() : nachWelt(HW3D.ANSICHTEN[this.opt.ansicht] || HW3D.ANSICHTEN.iso).normalize();
    return this._stelleKamera(dir, o.dauer !== 0, null, o.dauer);
  };
  /* Kamera auf ein Teil richten */
  p.fokus = function (id, o) {
    var t = this._teil(id); if (!t) return Promise.resolve();
    var b = this._kisteTeil(t).applyMatrix4(this.welt.matrixWorld), g = b.getSize(new T.Vector3()).length();
    b.expandByScalar(g * 0.6);
    this._nutzer = true; this._dreht = false;
    return this._stelleKamera(this._richtung(), true, b, o && o.dauer);
  };
  p.dreheUm = function (grad) { this._kameraUm(grad * RAD, 0, 1); return this; };
  p.kippeUm = function (grad) { this._kameraUm(0, -grad * RAD, 1); return this; };
  p.zoom = function (faktor) { this._kameraUm(0, 0, 1 / (faktor || 1)); return this; };

  /* ---------- Modell laden ---------- */
  p._stoff = function (name) { return HW3D.STOFFE[name] || HW3D.STOFFE.bestand; };
  p._form = function (spec, holz, mitKanten) {
    var schluessel = spec.tri || spec, e = this._geos.get(schluessel);
    if (e) { if (mitKanten && !e.k) e.k = kantenGeo(e.g, this.opt.kanten.winkel, e.linien); return e; }
    var r = rohform(spec); ausstatten(r.g, holz);
    e = { g: r.g, linien: r.linien, k: mitKanten ? kantenGeo(r.g, this.opt.kanten.winkel, r.linien) : null };
    this._geos.set(schluessel, e);
    return e;
  };
  p._neuesTeil = function (spec, i, haupt, mitKanten) {
    var o = this.opt, stoffName = spec.stoff || (haupt ? 'holz' : 'bestand'), st = this._stoff(stoffName), holz = !!st.maserung;
    var zeigKanten = mitKanten && o.kanten.an && st.kanten !== false && spec.kanten !== false;
    var f = this._form(spec, holz, zeigKanten), mat;
    var deck = spec.deckkraft != null ? spec.deckkraft : (st.deckkraft != null ? st.deckkraft : 1);
    var seite = spec.aussen || spec.form ? T.FrontSide : T.DoubleSide;
    if (st.glanz) mat = new T.MeshPhongMaterial({ shininess: 110, specular: 0xffffff, vertexColors: true, side: T.DoubleSide });
    else mat = new T.MeshStandardMaterial({ roughness: st.rauheit == null ? 0.85 : st.rauheit, metalness: st.metall || 0, vertexColors: true, side: deck < 1 ? T.DoubleSide : seite, map: holz && o.maserung ? this._maserung() : null });
    if (mat.isMeshStandardMaterial) { mat.envMapIntensity = o.licht.raum == null ? 0.6 : o.licht.raum; mat.userData.raum = mat.envMapIntensity; }
    var mesh = new T.Mesh(f.g, mat); mesh.matrixAutoUpdate = false;
    var t = {
      id: spec.id != null ? String(spec.id) : (haupt ? 't' : 'k') + i, index: i, spec: spec, haupt: haupt, mesh: mesh, mat: mat, stoff: stoffName,
      gruppe: spec.gruppe || '', m0: lage(spec), deck: deck, eigen: spec.farbe ? farbe(spec.farbe) : null, grund: st.farbe ? farbe(st.farbe) : null,
      ex: new T.Vector3(), aufA: 1, aufZ: 0, gelenk: null, eltern: null, kinder: [], bewegt: false,
      schatten: spec.schatten != null ? !!spec.schatten : st.schatten !== false, waehlbar: spec.waehlbar != null ? !!spec.waehlbar : haupt, sichtbar: spec.sichtbar !== false
    };
    mesh.userData.t = t; mesh.receiveShadow = !st.glanz; mesh.visible = t.sichtbar;
    t.holz = holz; t.form = f; t.planW = 0; t.planZ = 0; t.rot = false;
    if (f.k && zeigKanten) this._kantenFuer(t, false);
    var b = f.g.boundingBox; t.kiste = b; t.mitte = b.getCenter(new T.Vector3()).applyMatrix4(t.m0);
    if (spec.gelenk) t.gelenk = { punkt: v3(spec.gelenk.punkt), achse: v3(spec.gelenk.achse || [0, 0, 1]).normalize(), winkel: (spec.gelenk.winkel || 0) * RAD, schub: v3(spec.gelenk.schub || [0, 0, 0]), min: spec.gelenk.min, max: spec.gelenk.max, an: spec.gelenk.an };
    this.welt.add(mesh);
    if (t.waehlbar) this._waehlbar.push(mesh);
    this.teile.push(t); this._nachId[t.id] = t;
    return t;
  };
  /* Kantenlinien eines Teils (eigenes Material je Teil, damit Plan und Wahl je Teil umfaerben koennen).
     nurPlan: Teil hatte von sich aus keine Kanten, sie erscheinen nur im Planzustand oder bei roter Kante. */
  p._kantenFuer = function (t, nurPlan) {
    if (t.kanten) return t.kanten;
    var f = t.form;
    if (!f.k) f.k = kantenGeo(f.g, this.opt.kanten.winkel, f.linien);
    t.kMat = (t.holz ? this._kantenHolz : this._kantenGrau).clone();
    t.kanten = new T.LineSegments(f.k, t.kMat); t.kanten.matrixAutoUpdate = false; t.kantenNurPlan = !!nurPlan;
    t.mesh.add(t.kanten);
    return t.kanten;
  };
  p._maserung = function () {
    if (!this._maserBild) { this._maserBild = maserungsBild(); this._maserBild.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy()); }
    return this._maserBild;
  };
  /* Modell zeigen. o.aufbau: true = Teile kommen der Reihe nach; o.kamera: Name einer Ansicht oder 'behalten';
     o.fahrt: false = Kamera springt; o.drehen: Eigendrehung bis zur ersten Beruehrung */
  p.laden = function (modell, o) {
    o = o || {};
    var self = this, erstes = !this._hatModell, dir = erstes ? null : this._richtung();
    this.leeren();
    this.modell = modell || {};
    var haupt = this.modell.teile || [], kontext = this.modell.kontext || [], mitKanten = haupt.length + kontext.length <= this.opt.kanten.ab;
    haupt.forEach(function (s, i) { self._neuesTeil(s, i, true, mitKanten); });
    var A = this._umfeld(this._teileKiste()), weg = (A && A.weg) || [];
    kontext.forEach(function (s, i) { if (weg.indexOf(s.name) < 0) self._neuesTeil(s, i, false, mitKanten); });
    this.teile.forEach(function (t) {
      var an = t.gelenk && t.gelenk.an != null ? self._nachId[String(t.gelenk.an)] : null;
      if (an && an !== t) { t.eltern = an; an.kinder.push(t); }
    });
    this.teile.forEach(function (t) { t.bewegt = self._hatGelenk(t); });
    this._hatModell = true; this._ex = 0;
    this._messe(); this._plan(); this._lageAlle(); this._faerbe(); this._licht(); this._grundrissBau();
    var name = o.kamera && o.kamera !== 'behalten' ? o.kamera : (erstes || !dir ? this.opt.ansicht : null);
    var richtung = name ? nachWelt(name.richtung || HW3D.ANSICHTEN[name] || HW3D.ANSICHTEN.iso).normalize() : dir;
    if (name || !this._heimDir) this._heimDir = richtung.clone();
    if (name || !this._lichtDir) { this._lichtDir = this._heimDir.clone(); this._licht(); }
    this._stelleKamera(richtung, !erstes && o.fahrt !== false);
    if (erstes || name) this._nutzer = false;
    var dreh = o.drehen != null ? o.drehen : this.opt.drehen;
    this._dreht = !!dreh && !ruhig() && !this._nutzer; this._drehZeit = 0;
    this._schattenAlt = true;
    if (o.aufbau) this.aufbau();
    return this.anfordern();
  };
  /* Alles vom Modell freigeben: Koerper, Kanten, Oberflaechen, Beschriftungen */
  p.leeren = function () {
    var self = this;
    this._heimKiste = this._heimZiel = null;
    this._stoppeFahrt(function (n) { return n !== 'kamera'; });
    this.teile.forEach(function (t) {
      if (t.kanten) t.mesh.remove(t.kanten);
      if (t.kMat) t.kMat.dispose();
      self.welt.remove(t.mesh); t.mat.dispose(); t.mesh.userData.t = null;
    });
    this._geos.forEach(function (e) { e.g.dispose(); if (e.k) e.k.dispose(); });
    this._geos.clear();
    this._grundrissWeg(); this._umfeldWeg(false);
    this._planOffen = false; (this._planWarten || []).forEach(function (f) { f(); }); this._planWarten = [];
    this.teile = []; this._nachId = {}; this._reihe = []; this._waehlbar = []; this._wahl = null; this._ueber = null; this._marke = null; this._ex = 0;
    this.beschrifte([]); this.masse([]);
    this.modell = null; this._schattenAlt = true;
    return this.anfordern();
  };

  /* ---------- Masse, Boden, Licht ---------- */
  p._kisteTeil = function (t, f) {
    // Rahmen eines Teils im Modell (mm), bei f mit Versatz der Zerlegung
    var b = t.kiste.clone().applyMatrix4(t.m0);
    if (f) b.translate(t.ex.clone().multiplyScalar(f));
    return b;
  };
  p._messe = function () {
    var b = new T.Box3(), self = this;
    this.teile.forEach(function (t) { if (t.spec.ohneRahmen) return; b.union(self._kisteTeil(t)); });
    if (b.isEmpty()) b.set(new T.Vector3(-500, -500, 0), new T.Vector3(500, 500, 1000));
    this._kiste = b; this._diag = b.getSize(new T.Vector3()).length(); this._mitte = b.getCenter(new T.Vector3());
    this._bodenZ = this._um ? this._um.boden : (typeof this.modell.boden === 'number' ? this.modell.boden : b.min.z);
  };
  /* Rahmen der Teile (mm) als { x0, y0, z0, x1, y1, z1, b, t, h } fuer die Umgebung der Station */
  p._teileKiste = function () {
    var b = new T.Box3(), self = this;
    this.teile.forEach(function (t) { if (t.haupt && !t.spec.ohneRahmen) b.union(self._kisteTeil(t)); });
    if (b.isEmpty()) b.set(new T.Vector3(-500, -500, 0), new T.Vector3(500, 500, 1000));
    return { x0: b.min.x, y0: b.min.y, z0: b.min.z, x1: b.max.x, y1: b.max.y, z1: b.max.z, b: b.max.x - b.min.x, t: b.max.y - b.min.y, h: b.max.z - b.min.z };
  };
  p._rahmenSzene = function (f, ohneUmfeld) {
    var b = new T.Box3(), self = this;
    if (f) this.teile.forEach(function (t) { if (!t.spec.ohneRahmen) b.union(self._kisteTeil(t, f)); }); else b.copy(this._kiste);
    if (this._um && !ohneUmfeld) b.union(this._um.blick);
    this.welt.updateMatrixWorld(true);
    return b.applyMatrix4(this.welt.matrixWorld);
  };
  p._licht = function () {
    var b = this._rahmenSzene(Math.max(this._ex, 0)), c = b.getCenter(new T.Vector3()), R = Math.max(0.4, b.getSize(new T.Vector3()).length() / 2), s = this.sonne;
    var dir = new T.Vector3(-0.7, 0.98, 0.72).normalize(), y = this._bodenZ / 1000, L = this.opt.licht, D = R * 6;   // Strahler von links vorn oben
    // H6: der Strahler steht immer links vorn oben, von der Startansicht des Modells aus gesehen (auch bei Blick von hinten, z. B. Terrassendach)
    if (this._lichtDir) { var wk = Math.atan2(this._lichtDir.z, this._lichtDir.x) + 0.216; dir.set(Math.cos(wk), 0.98, Math.sin(wk)).normalize(); }
    s.target.position.copy(c); s.position.copy(c).addScaledVector(dir, D); s.target.updateMatrixWorld();
    var kegelR = (L.kegel || 2.1) * R;
    if (this._um) { var pl = this._um.platte; kegelR = Math.max(kegelR, Math.hypot(pl[2] - pl[0], pl[3] - pl[1]) / 2000 * 1.15); }   // mit Umfeld: die ganze Platte im Licht
    s.angle = Math.min(1.2, Math.atan(kegelR / D));
    var k = s.shadow.camera; k.near = Math.max(0.01, D - R * 2.6); k.far = D + R * 4.5; k.updateProjectionMatrix();
    s.shadow.normalBias = R * 0.004;
    this.fuell.position.copy(c).add(new T.Vector3(0.9, 0.5, -0.8).multiplyScalar(R * 4));
    var gr = this._rahmenSzene(0, true), g = gr.getSize(new T.Vector3());
    this._bodenSicht();
    if (this.schattenAn) { this.schattenBoden.scale.set(R * 7, 1, R * 7); this.schattenBoden.position.set(c.x, y + 0.002, c.z); }
    else { this.schattenBoden.scale.set(g.x * 1.5 + 0.4, 1, g.z * 1.5 + 0.4); this.schattenBoden.position.set((gr.min.x + gr.max.x) / 2, y + 0.002, (gr.min.z + gr.max.z) / 2); }
    if (this.raumBoden) { this.raumBoden.scale.set(R * 5.6, 1, R * 5.6); this.raumBoden.position.set(c.x, y + 0.001, c.z); }
    if (this.boden) { var q = Math.max(g.x, g.z) * this.opt.boden.groesse; this.boden.scale.set(q, 1, q); this.boden.position.set((gr.min.x + gr.max.x) / 2, y, (gr.min.z + gr.max.z) / 2); }
    this._schattenAlt = true;
  };

  /* ---------- Lage der Teile: Grundlage, Gelenke, Zerlegung, Aufbau ---------- */
  p._hatGelenk = function (t) { for (var x = t; x; x = x.eltern) if (x.gelenk) return true; return false; };
  p._gelenkMatrix = function (t, m) {
    // Kette vom Teil bis zur Wurzel: jedes Gelenk dreht um seinen Punkt und seine Achse (im Modell, Ruhelage)
    for (var x = t; x; x = x.eltern) {
      var g = x.gelenk; if (!g) continue;
      if (g.winkel) {
        var r = new T.Matrix4().makeRotationAxis(g.achse, g.winkel), a = new T.Matrix4().makeTranslation(g.punkt.x, g.punkt.y, g.punkt.z), b = new T.Matrix4().makeTranslation(-g.punkt.x, -g.punkt.y, -g.punkt.z);
        m.premultiply(b).premultiply(r).premultiply(a);
      }
      if (g.schub.x || g.schub.y || g.schub.z) { m.elements[12] += g.schub.x; m.elements[13] += g.schub.y; m.elements[14] += g.schub.z; }
    }
    return m;
  };
  p._lage = function (t) {
    var m = t.mesh.matrix.copy(t.m0), e = m.elements, f = this._ex;
    if (t.bewegt) this._gelenkMatrix(t, m);
    e[12] += t.ex.x * f; e[13] += t.ex.y * f; e[14] += t.ex.z * f + t.aufZ;
    t.mesh.matrixWorldNeedsUpdate = true;
  };
  p._lageAlle = function () { for (var i = 0; i < this.teile.length; i++) this._lage(this.teile[i]); };

  /* Plan fuer Aufbau und Zerlegung: je Teil die Reihenfolge und der Weg bei voller Zerlegung */
  p._plan = function () {
    var self = this, haupt = this.teile.filter(function (t) { return t.haupt; }), vor = this.modell.gruppen, plan = {}, diag = this._diag, mitte = this._mitte, gr = this._kiste.getSize(new T.Vector3());
    function seiten(liste, achse) {
      var l = 0, r = 0, m = 0, tol = 0.12 * gr[achse];
      liste.forEach(function (t) { var d = t.mitte[achse] - mitte[achse]; if (d < -tol) l++; else if (d > tol) r++; else m++; });
      return l && r && !m;
    }
    if (vor && vor.length) vor.forEach(function (g, i) { plan[g.id] = { rang: i, hub: g.hub || 0, spreiz: g.spreiz || null, weite: g.weite, richtung: g.richtung ? v3(g.richtung).normalize() : null }; });
    // Gruppen ohne Vorgabe: nach Hoehe ordnen, zweiseitige Gruppen auseinanderruecken
    var frei = {}, namen = [];
    haupt.forEach(function (t) {
      t.planKey = t.gruppe && plan[t.gruppe] ? t.gruppe : (vor && vor.length ? '\u0000rest' : (t.gruppe || t.spec.name || '\u0000rest'));
      if (plan[t.planKey]) return;
      if (!frei[t.planKey]) { frei[t.planKey] = []; namen.push(t.planKey); }
      frei[t.planKey].push(t);
    });
    if (namen.length === 1 && frei[namen[0]].length > 3 && !(vor && vor.length)) {
      // nur eine Gruppe: in Hoehenlagen teilen
      var alle = frei[namen[0]].slice().sort(function (a, b) { return a.mitte.z - b.mitte.z; }), lagen = Math.min(5, Math.max(2, Math.round(alle.length / 8)));
      frei = {}; namen = [];
      alle.forEach(function (t, i) { var k = '\u0000lage' + Math.floor(i * lagen / alle.length); t.planKey = k; if (!frei[k]) { frei[k] = []; namen.push(k); } frei[k].push(t); });
    }
    function hoehe(k) { var s = 0; frei[k].forEach(function (t) { s += t.mitte.z; }); return s / frei[k].length; }
    namen.sort(function (a, b) { return hoehe(a) - hoehe(b); });
    var basis = vor ? vor.length : 0;
    namen.forEach(function (k, i) {
      var sp = seiten(frei[k], 'x') ? 'x' : (seiten(frei[k], 'y') ? 'y' : null);
      plan[k] = { rang: basis + i, hub: vor && vor.length ? 0.5 : (namen.length > 1 ? i / (namen.length - 1) : 0), spreiz: sp, weite: 0.1, richtung: null };
    });
    haupt.forEach(function (t) {
      var g = plan[t.planKey], v = t.ex.set(0, 0, 0);
      t.rang = g.rang;
      if (g.hub) v.z += g.hub * 0.42 * diag;
      if (g.spreiz) { var a = g.spreiz === 'y' ? 'y' : 'x', d = t.mitte[a] - mitte[a]; if (Math.abs(d) > 0.02 * gr[a]) v[a] += (d > 0 ? 1 : -1) * (g.weite == null ? 0.12 : g.weite) * diag; }
      if (g.richtung) v.addScaledVector(g.richtung, (g.weite == null ? 0.15 : g.weite) * diag);
    });
    // Teile, die an einem Gelenk haengen, gehen mit ihrem Elternteil
    this.teile.forEach(function (t) { if (t.eltern) { var w = t; while (w.eltern) w = w.eltern; t.ex.copy(w.ex); t.rang = w.rang; } });
    var lang = gr.x >= gr.y ? 'x' : 'y';
    this._reihe = haupt.slice().sort(function (a, b) { return (a.rang - b.rang) || (Math.round(a.mitte.z / 200) - Math.round(b.mitte.z / 200)) || (a.mitte[lang] - b.mitte[lang]) || (a.index - b.index); });
  };
  /* Aufbau: die Teile kommen geordnet, unten zuerst. o.dauer in ms. Gibt ein Promise zurueck. */
  p.aufbau = function (o) {
    o = o || {};
    var self = this, R = this._reihe || [], n = R.length;
    this._stoppeFahrt('aufbau', true);
    if (!n) return Promise.resolve();
    var dauer = o.dauer || begrenze(700 + n * 40, 1000, this.opt.aufbauDauer), je = Math.min(460, dauer * 0.5), takt = n > 1 ? (dauer - je) / (n - 1) : 0, fall = this._diag * 0.05;
    function setze(zeit) {
      for (var i = 0; i < n; i++) {
        var t = R[i], q = begrenze((zeit - i * takt) / je, 0, 1), e = aus3(q);
        t.aufA = Math.min(1, q * 2.4); t.aufZ = (1 - e) * fall;
        t.mesh.visible = t.sichtbar && q > 0;
        t.kantenAuf = q > 0.55;
        self._lage(t);
        for (var k = 0; k < t.kinder.length; k++) { t.kinder[k].aufZ = t.aufZ; t.kinder[k].aufA = t.aufA; t.kinder[k].mesh.visible = t.kinder[k].sichtbar && q > 0; self._lage(t.kinder[k]); }
      }
      self._faerbe();
    }
    if (!ruhig()) setze(0);
    return this._fahre('aufbau', dauer, function (k) { setze(k >= 1 ? dauer + je : k * dauer); }, { linear: true });
  };
  /* Zerlegung: f von 0 (zusammen) bis 1 (auseinander), true/false geht auch. Die Teile ruecken geordnet nach Baugruppe
     und Achse auseinander. o.dauer in ms. Gibt ein Promise zurueck. */
  p.explosion = function (f, o) {
    o = o || {};
    f = f === true ? 1 : (f ? begrenze(+f, 0, 1) : 0);
    var self = this, f0 = this._ex;
    this.explosionsGrad = f;
    var dauer = o.dauer == null ? 900 : o.dauer;
    if (o.kamera !== false) this._stelleKamera(this._richtung(), true, this._rahmenSzene(f), dauer, true);
    return this._fahre('explosion', dauer, function (k) { self._ex = f0 + (f - f0) * k; self._lageAlle(); }).then(function () { if (self._hatModell && !self._zerstoert) { self._heimNeu(); self._licht(); self.anfordern(); } });
  };
  /* Bewegliches Teil drehen oder schieben, ohne das Modell neu zu bauen.
     o.winkel in Grad, o.achse und o.punkt (im Modell, Ruhelage) legen das Gelenk fest oder aendern es, o.schub [x, y, z] in mm,
     o.dauer in ms. Teile mit gelenk.an = id gehen mit. Gibt ein Promise zurueck. */
  p.bewege = function (id, o) {
    o = o || {};
    var t = this._teil(id), self = this; if (!t) return Promise.resolve();
    var neu = !t.gelenk;
    if (neu) t.gelenk = { punkt: t.mitte.clone(), achse: new T.Vector3(0, 0, 1), winkel: 0, schub: new T.Vector3() };
    var g = t.gelenk, wechsel = false;
    if (o.achse) { var a = v3(o.achse).normalize(); if (a.distanceTo(g.achse) > 1e-4) { g.achse.copy(a); wechsel = true; } }
    if (o.punkt) { var q = v3(o.punkt); if (q.distanceTo(g.punkt) > 1e-3) { g.punkt.copy(q); wechsel = true; } }
    if (wechsel) g.winkel = 0;   // neue Achse: aus der Ruhelage beginnen
    if (neu || wechsel) (function markiere(x) { x.bewegt = true; x.kinder.forEach(markiere); })(t);
    var w0 = g.winkel, w1 = o.winkel == null ? w0 : o.winkel * RAD, s0 = g.schub.clone(), s1 = o.schub ? v3(o.schub) : s0.clone();
    if (g.min != null) w1 = Math.max(w1, g.min * RAD); if (g.max != null) w1 = Math.min(w1, g.max * RAD);
    function alle(x) { self._lage(x); x.kinder.forEach(alle); }
    return this._fahre('gelenk:' + t.id, o.dauer == null ? 650 : o.dauer, function (k) { g.winkel = w0 + (w1 - w0) * k; g.schub.lerpVectors(s0, s1, k); alle(t); });
  };

  /* ---------- Farben, Auswahl, Sichtbarkeit ---------- */
  p._teil = function (id) { return id == null ? null : (this._nachId[String(id)] || null); };
  p._finde = function (wer) {
    if (wer == null) return this.teile.slice();
    if (typeof wer === 'function') return this.teile.filter(function (t) { return wer(t.spec, t.id); });
    if (typeof wer === 'object') {
      if (wer.id != null) { var t = this._teil(wer.id); return t ? [t] : []; }
      return this.teile.filter(function (t) { return (wer.gruppe == null || t.gruppe === wer.gruppe) && (wer.name == null || t.spec.name === wer.name) && (wer.stoff == null || t.stoff === wer.stoff) && (wer.zeile == null || t.spec.zeile === wer.zeile); });
    }
    var x = this._teil(wer);
    return x ? [x] : this.teile.filter(function (t) { return t.gruppe === wer; });
  };
  p._schluessel = function (t) {
    var m = this._modus;
    if (m === 'gruppe') return t.gruppe || t.spec.name || '';
    if (m === 'querschnitt') return t.spec.qkey || (t.spec.B != null ? Math.min(t.spec.B, t.spec.H) + '×' + Math.max(t.spec.B, t.spec.H) : '');
    if (m === 'bearbeitung') return (t.spec.bearb || []).length;
    return '';
  };
  p._modusFarben = function () {
    // Zuordnung Schluessel -> Farbe fuer den laufenden Farbmodus
    var self = this, m = this._modus, pal = this.opt.palette, liste = [], wo = {};
    if (m === 'holz') return null;
    this.teile.forEach(function (t) {
      if (!t.haupt || t.stoff !== 'holz') return;
      var k = self._schluessel(t);
      if (!(k in wo)) { wo[k] = { name: k, anzahl: 0 }; liste.push(wo[k]); }
      wo[k].anzahl++;
    });
    if (m === 'bearbeitung') {
      var max = 1; liste.forEach(function (e) { max = Math.max(max, e.name); });
      var hell = farbe('#f1e3c8'), dunkel = farbe('#b5461c');
      liste.sort(function (a, b) { return a.name - b.name; }).forEach(function (e) { e.farbe = hell.clone().lerp(dunkel, e.name / max); });
    } else {
      if (m === 'querschnitt') liste.sort(function (a, b) { return b.anzahl - a.anzahl; });
      liste.forEach(function (e, i) { e.farbe = farbe(pal[i % pal.length]); });
    }
    return { liste: liste, wo: wo };
  };
  p._faerbe = function () {
    var mf = this._modusFarben(), holz = farbe(this.opt.holz), hsl = { h: 0, s: 0, l: 0 }, c = new T.Color(), e = new T.Color();
    var planF = this._planF || farbe(this.opt.plan), planG = this._planGT || gegenTon(this._planG || farbe(this.opt.planGrund), this.opt.tonwert);
    holz.getHSL(hsl);
    for (var i = 0; i < this.teile.length; i++) {
      var t = this.teile[i], mat = t.mat, op = t.deck, em = 0, rot = t.rot || t === this._wahl;
      if (t.eigen) c.copy(t.eigen);
      else if (t.grund) c.copy(t.grund);
      else if (mf && t.haupt) c.copy(mf.wo[this._schluessel(t)].farbe);
      else { var z = zufall(t.index + 3); c.setHSL(hsl.h + (z - 0.5) * 0.012, hsl.s * (0.94 + zufall(t.index + 40) * 0.12), begrenze(hsl.l * (0.93 + z * 0.14), 0, 1)); }
      if (this._marke != null) {
        if (t.haupt && t.spec.zeile === this._marke) em = 0.32;
        else { c.lerp(this._grau, 0.72); op = Math.min(op, 0.26); }
      }
      if (t === this._wahl) { c.lerp(this._akzent, 0.3); em = 0.08; }
      else if (t === this._ueber) em = Math.max(em, 0.14);
      // Planzustand: Flaeche deckend in der Grundfarbe der Seite (ohne Licht und Schatten), Kanten in der Planfarbe
      var k = t.planW ? leicht(t.planW) : 0;
      op = (op + (1 - op) * k) * t.aufA;
      mat.color.copy(c);
      if (mat.emissive) mat.emissive.copy(this._akzent).multiplyScalar(em);
      if (mat.userData.raum != null) mat.envMapIntensity = mat.userData.raum * (1 - k);   // Planflaechen spiegeln nichts
      if (k > 0) {
        mat.color.multiplyScalar(1 - k);
        if (mat.emissive) mat.emissive.multiplyScalar(1 - k).add(e.copy(planG).multiplyScalar(k));
        if (mat.specular) mat.specular.setScalar(1 - k);
      } else if (mat.specular) mat.specular.setScalar(1);
      mat.opacity = op; mat.transparent = op < 0.999; mat.depthWrite = op > 0.6;
      var wirft = t.schatten && op > 0.6 && k < 0.5;
      if (wirft !== t.mesh.castShadow) { t.mesh.castShadow = wirft; this._schattenAlt = true; }
      t.mesh.renderOrder = op < 0.999 ? 2 : 0;
      if (t.kanten) {
        var kb = t.holz ? this._kantenHolz : this._kantenGrau, km = t.kMat;
        if (rot) { km.color.copy(this._akzent); km.opacity = t.aufA; }
        else { km.color.copy(kb.color).lerp(planF, k); km.opacity = (kb.opacity + (1 - kb.opacity) * k) * t.aufA; }
        t.kanten.visible = t.kantenAuf !== false && (rot || !t.kantenNurPlan || k > 0.01);
      }
    }
  };
  /* Planzustand: wer (wie bei zeige) wird zur feinen Risslinie (an = true) oder zu Material (an = false).
     Weicher Uebergang (o.dauer, Standard 300 ms), bei Bewegung aus sofort. Promise, wenn alle Teile angekommen sind. */
  p.plan = function (wer, an, o) {
    o = o || {};
    var self = this, ziel = an === false ? 0 : 1, liste = this._finde(wer), dauer = o.dauer == null ? 300 : o.dauer;
    liste.forEach(function (t) { t.planZ = ziel; if (ziel) self._kantenFuer(t, true); });
    if (ruhig() || !(dauer > 0)) {
      liste.forEach(function (t) { t.planW = ziel; });
      this._faerbe(); this.anfordern();
      return Promise.resolve();
    }
    this._planDauer = dauer; this._planOffen = true;
    var pr = new Promise(function (ja) { self._planWarten.push(ja); });
    this.anfordern();
    return pr;
  };
  /* true, wenn das Teil (id) im Planzustand ist oder dorthin unterwegs */
  p.istPlan = function (id) { var t = this._teil(id); return !!(t && t.planZ); };
  /* Rote Kante (gewaehltes Teil, Konzept: „Rot ... als Marke am gewaehlten Teil“). Unabhaengig von waehle(). */
  p.gewaehlt = function (wer, an) {
    var self = this;
    this._finde(wer).forEach(function (t) { t.rot = an !== false; if (t.rot) self._kantenFuer(t, true); });
    this._faerbe();
    return this.anfordern();
  };
  /* Grundriss als Risslinie auf dem Boden */
  p._grundrissWeg = function () {
    if (!this._grundriss) return;
    if (this._grundriss.parent) this._grundriss.parent.remove(this._grundriss);
    this._grundriss.geometry.dispose(); this._grundriss.material.dispose(); this._grundriss = null;
  };
  p._grundrissBau = function () {
    this._grundrissWeg();
    if (!this.opt.grundriss || !this.teile.length) return;
    // Grundriss = Umriss der Teile, die auf dem Boden stehen (Pfosten, Schwellen); gibt es keine, der ganze Umriss
    var b = new T.Box3(), self = this, z0 = this._bodenZ, kisten = [];
    this.teile.forEach(function (t) { if (t.haupt && !t.spec.ohneRahmen) kisten.push(self._kisteTeil(t)); });
    kisten.forEach(function (k) { if (k.min.z <= z0 + 60) b.union(k); });
    if (b.isEmpty()) kisten.forEach(function (k) { b.union(k); });
    if (b.isEmpty()) return;
    var z = this._bodenZ + 3, a = b.min, c = b.max;
    var pk = [a.x, a.y, z, c.x, a.y, z, c.x, a.y, z, c.x, c.y, z, c.x, c.y, z, a.x, c.y, z, a.x, c.y, z, a.x, a.y, z];
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(pk), 3));
    this._grundriss = new T.LineSegments(g, new T.LineBasicMaterial({ color: this._planF || farbe(this.opt.plan), transparent: true, opacity: 0.55, toneMapped: false }));
    this._grundriss.renderOrder = -1;
    this.welt.add(this._grundriss);
  };
  /* Blickrichtung merken und wieder setzen: blick() -> { pos, ziel }, blick(stand) setzt sie (z. B. nach dem Neuanlegen einer Buehne) */
  p.blick = function (stand) {
    var c = this.camera.position, z = this.controls.target;
    if (!stand) return { pos: [c.x, c.y, c.z], ziel: [z.x, z.y, z.z] };
    this._stoppeFahrt('kamera');
    z.set(stand.ziel[0], stand.ziel[1], stand.ziel[2]); c.set(stand.pos[0], stand.pos[1], stand.pos[2]);
    this.camera.lookAt(z); this._nutzer = true; this._dreht = false;
    return this.anfordern();
  };
  /* Farben nach: 'holz' (Holzfarbe), 'gruppe' (Baugruppe), 'querschnitt', 'bearbeitung' (Zahl der Bearbeitungen) */
  p.farbmodus = function (m) { this._modus = m || 'holz'; this._faerbe(); return this.anfordern(); };
  /* Legende zum laufenden Farbmodus: [{ name, farbe: '#rrggbb', anzahl }] */
  p.legende = function () { var mf = this._modusFarben(); return mf ? mf.liste.map(function (e) { return { name: e.name, farbe: hex(e.farbe), anzahl: e.anzahl }; }) : []; };
  /* Zeile der Stueckliste hervorheben (Nummer der Zeile, null = aus) */
  p.markiere = function (zeile) { this._marke = zeile == null || zeile === false ? null : zeile; this._faerbe(); return this.anfordern(); };
  /* Teil waehlen (id oder null). Ruft onWahl, ausser bei o.still. */
  p.waehle = function (id, o) {
    var t = this._teil(id);
    if (t === this._wahl) return this;
    this._wahl = t; this._faerbe(); this.anfordern();
    if (this.opt.onWahl && !(o && o.still)) this.opt.onWahl(t ? this._auskunft(t) : null, this);
    return this;
  };
  /* Teile zeigen oder verstecken. wer: Gruppe (Text), id, { id | gruppe | name | stoff | zeile } oder Funktion(teil, id) */
  p.zeige = function (wer, an) {
    var self = this;
    this._finde(wer).forEach(function (t) { t.sichtbar = an !== false; t.mesh.visible = t.sichtbar; if (!t.sichtbar && self._wahl === t) self._wahl = null; });
    this._schattenAlt = true;
    return this.anfordern();
  };
  /* Eigenschaften ohne Neubau aendern. o.farbe ('#rrggbb' oder null = zurueck), o.deckkraft (0 bis 1), o.sichtbar */
  p.setze = function (wer, o) {
    o = o || {};
    this._finde(wer).forEach(function (t) {
      if ('farbe' in o) t.eigen = o.farbe ? farbe(o.farbe) : null;
      if (o.deckkraft != null) { t.deck = o.deckkraft; if (t.deck < 1 && t.mat.side !== T.DoubleSide) { t.mat.side = T.DoubleSide; t.mat.needsUpdate = true; } }
      if (o.sichtbar != null) { t.sichtbar = !!o.sichtbar; t.mesh.visible = t.sichtbar; }
    });
    this._faerbe();
    return this.anfordern();
  };

  /* ---------- Beschriftungen und Masslinien (HTML ueber dem Bild, folgen dem Modell) ---------- */
  p._delta = function (t) {
    if (!t) return null;
    if (!t.m0inv) t.m0inv = t.m0.clone().invert();
    return new T.Matrix4().multiplyMatrices(t.mesh.matrix, t.m0inv);
  };
  p._etikett = function (text, klasse) {
    var d = document.createElement('div'); d.className = 'hw3d-etikett' + (klasse ? ' ' + klasse : ''); d.textContent = text; this.ebene.appendChild(d); return d;
  };
  /* liste: [{ text, punkt: [x, y, z] (im Modell, mm) und/oder teil: id, klasse, versatz: [px, px] }]. Leere Liste raeumt ab. */
  p.beschrifte = function (liste) {
    var self = this;
    this._texte.forEach(function (e) { if (e.el.parentNode) e.el.parentNode.removeChild(e.el); });
    this._texte = (liste || []).map(function (x) {
      var t = self._teil(x.teil);
      return { el: self._etikett(x.text, x.klasse), punkt: x.punkt ? v3(x.punkt) : (t ? t.mitte.clone() : new T.Vector3()), teil: t, versatz: x.versatz || [0, 0] };
    });
    return this.anfordern();
  };
  /* liste: [{ von: [x, y, z], bis: [x, y, z], text (sonst die Laenge in m), versatz: [x, y, z] (rueckt die Linie vom Modell ab), teil: id, klasse }] */
  p.masse = function (liste) {
    var self = this, NS = 'http://www.w3.org/2000/svg';
    this._linien.forEach(function (e) { if (e.el.parentNode) e.el.parentNode.removeChild(e.el); if (e.pfad.parentNode) e.pfad.parentNode.removeChild(e.pfad); });
    this._linien = (liste || []).map(function (x) {
      var a = v3(x.von), b = v3(x.bis), text = x.text != null ? x.text : (a.distanceTo(b) / 1000).toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' m';
      if (x.versatz) { var v = v3(x.versatz); a.add(v); b.add(v); }
      var pfad = document.createElementNS(NS, 'path'); pfad.setAttribute('class', 'hw3d-linie' + (x.klasse ? ' ' + x.klasse : '')); self._svg.appendChild(pfad);
      return { el: self._etikett(text, 'hw3d-mass' + (x.klasse ? ' ' + x.klasse : '')), pfad: pfad, von: a, bis: b, teil: self._teil(x.teil) };
    });
    return this.anfordern();
  };
  p._ebeneNachfuehren = function () {
    if (!this._texte.length && !this._linien.length) return;
    var w = this.breite, h = this.hoehe, cam = this.camera, welt = this.welt.matrixWorld, v = this._v, self = this;
    function bild(punkt, d) {
      v.copy(punkt); if (d) v.applyMatrix4(d);
      v.applyMatrix4(welt).project(cam);
      return { x: (v.x * 0.5 + 0.5) * w, y: (-v.y * 0.5 + 0.5) * h, ok: v.z > -1 && v.z < 1 };
    }
    this._texte.forEach(function (e) {
      var q = bild(e.punkt, self._delta(e.teil));
      e.el.style.display = q.ok ? '' : 'none';
      e.el.style.transform = 'translate(' + (q.x + e.versatz[0]).toFixed(1) + 'px,' + (q.y + e.versatz[1]).toFixed(1) + 'px) translate(-50%,-50%)';
    });
    this._linien.forEach(function (e) {
      var d = self._delta(e.teil), a = bild(e.von, d), b = bild(e.bis, d), ok = a.ok && b.ok;
      e.el.style.display = ok ? '' : 'none'; e.pfad.style.display = ok ? '' : 'none';
      if (!ok) return;
      // schraege Endstriche (45°), wie in einer Bauzeichnung
      var dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, nx = (ux - uy) * 0.7071 * 6, ny = (ux + uy) * 0.7071 * 6;
      e.pfad.setAttribute('d', 'M' + a.x.toFixed(1) + ' ' + a.y.toFixed(1) + 'L' + b.x.toFixed(1) + ' ' + b.y.toFixed(1) +
        'M' + (a.x - nx).toFixed(1) + ' ' + (a.y - ny).toFixed(1) + 'L' + (a.x + nx).toFixed(1) + ' ' + (a.y + ny).toFixed(1) +
        'M' + (b.x - nx).toFixed(1) + ' ' + (b.y - ny).toFixed(1) + 'L' + (b.x + nx).toFixed(1) + ' ' + (b.y + ny).toFixed(1));
      e.el.style.transform = 'translate(' + ((a.x + b.x) / 2).toFixed(1) + 'px,' + ((a.y + b.y) / 2).toFixed(1) + 'px) translate(-50%,-50%)';
    });
  };

  /* ---------- Standbild, Speicher, Ende ---------- */
  /* Bild der laufenden Ansicht als Daten-Adresse. o.typ (Standard 'image/png'), o.qualitaet (0 bis 1 bei JPEG und WebP) */
  p.bild = function (o) {
    o = o || {};
    this._lageAlle(); this.controls.update(); this._zeichne();   // direkt vor dem Auslesen zeichnen
    return this.canvas.toDataURL(o.typ || 'image/png', o.qualitaet);
  };
  /* Belegter Speicher der Grafikkarte (zum Pruefen): { geometrien, texturen, programme } */
  p.speicher = function () { var i = this.renderer.info; return { geometrien: i.memory.geometries, texturen: i.memory.textures, programme: i.programs ? i.programs.length : 0 }; };
  /* Alles abbauen und freigeben. Danach ist die Buehne nicht mehr zu gebrauchen. */
  p.zerstoere = function () {
    if (this._zerstoert) return;
    var i = HW3D.buehnen.indexOf(this); if (i >= 0) HW3D.buehnen.splice(i, 1);
    if (this.ohne3d) { this._zerstoert = true; (this._ersatzEl || []).forEach(function (x) { if (x.parentNode) x.parentNode.removeChild(x); }); this.el.classList.remove('hw3d', 'hw3d-ohne', 'hw3d-leer'); return; }
    this._stoppeFahrt(null);
    this.leeren();
    this._umfeldWeg(true);
    if (this._umMat) Object.keys(this._umMat).forEach(function (n) { this._umMat[n].dispose(); }, this);
    if (this._umFleck) this._umFleck.dispose(); if (this._umFleckBild) this._umFleckBild.dispose();
    this._zerstoert = true;
    if (this._raf) cancelAnimationFrame(this._raf); this._raf = 0;
    if (this._io) this._io.disconnect(); if (this._ro) this._ro.disconnect();
    [this.schattenBoden, this.boden, this.raumBoden].forEach(function (m) { if (m) { m.material.dispose(); if (m.parent) m.parent.remove(m); } });
    this._ebenGeo.dispose();
    [this._maserBild, this._fleckBild, this._bodenBild, this._raumBodenBild, this._raumBild].forEach(function (t) { if (t) t.dispose(); });
    if (this.scene) this.scene.environment = null;
    this._kantenHolz.dispose(); this._kantenGrau.dispose();
    if (this.sonne.shadow && this.sonne.shadow.dispose) this.sonne.shadow.dispose();
    this._raeumeHuelle();
    this._standbilder.forEach(function (b) { b.style.visibility = ''; });
    this.el.classList.remove('hw3d', 'hw3d-aktiv', 'hw3d-laeuft', 'hw3d-raum', 'hw3d-schmal');
    this.scene = this.camera = this.welt = this.sonne = this.fuell = this.schattenBoden = this.boden = this.raumBoden = null;
  };
  p.stopp = p.zerstoere;


  /* =====================================================================================================
     Umfeld (H6, 10.12. spaet, Leon R16 „9“: „Man soll sich das nämlich gut vorstellen können.“)
     Das Modell steht im Zusammenhang auf einer Modellplatte: Haus mit Putz, Sockel, dunklem Ziegeldach, Fenstern, Tuer;
     Pflaster mit Randsteinen, Terrassenplatten, Kies, Rasen. Ruhiger und weniger gesaettigt als das geplante Ding.
     Die Station meldet ihre Umgebung als Option an:  umgebung: function (k, modell) { return angaben; }
       k = Rahmen der Teile in mm { x0, y0, z0, x1, y1, z1, b, t, h } (nach jedem laden() neu, die Umgebung waechst mit).
       angaben (alles mm, Modellkoordinaten, Z oben; alles freiwillig):
         boden: z des Gelaendes (Standard k.z0) · platte: [x0, y0, x1, y1] (Standard: alles + rand) · rand (Standard 1200) · dicke (Platte, 320)
         flaechen: [{ art: 'pflaster' | 'platten' | 'kies' | 'rasen' | 'dielen', r: [x0, y0, x1, y1], kante: [vorn, rechts, hinten, links] (Randstein ja/nein) }]
         haus: { r: [x0, y0, x1, y1], traufe: 3300 (ueber Gelaende), neigung: 40, first: 'x' | 'y' (Richtung des Firsts), sockel: 450,
                 ueberstand: 450, ortgang: 300, ohneDach: false, wandOben: z (Oberkante der Waende bei ohneDach),
                 tuer: { seite: 'vorn' | 'hinten' | 'links' | 'rechts', bei: mm entlang der Wand ab ihrem Anfang },
                 ohneFenster: ['links', …] (Seiten ohne Fenster), ausblenden: true (wird durchsichtig, wenn es das Ding verdeckt) }
         hecke: [{ r: [x0, y0, x1, y1], hoehe: 1100 }] · blick: [x0, y0, z0, x1, y1, z1] (soll im Bild sein; Standard: k plus 1,2 m)
         weg: ['Hauswand', …] (Kontext-Koerper des Modells mit diesem Namen weglassen, weil das Umfeld sie besser zeigt)
     Gezeichnet wird mit wenigen Netzen (je Stoff eines), gemeinsamen Bildern (einmal je Seite erzeugt) und dem Schatten der Buehne. */
  var UM_BILD = {};
  function umBild(name) {
    if (UM_BILD[name]) return UM_BILD[name];
    var c = document.createElement('canvas'), N = name === 'pflaster' || name === 'platten' || name === 'ziegel' ? 512 : 256, x, i, j, r;
    c.width = c.height = N; x = c.getContext('2d');
    function rausch(staerke, n, groesse, hell) {
      for (i = 0; i < n; i++) {
        var a = zufall(i * 3.1 + N + staerke * 100), b = zufall(i * 7.3 + 11), d = zufall(i * 1.7 + 5);
        x.fillStyle = (d > 0.5 === !!hell ? 'rgba(255,255,255,' : 'rgba(0,0,0,') + (staerke * (0.4 + zufall(i + 3) * 0.6)).toFixed(3) + ')';
        x.fillRect(a * N, b * N, groesse, groesse);
      }
    }
    if (name === 'putz') {                       // 1 m: Kalkputz, feines Korn
      x.fillStyle = '#ffffff'; x.fillRect(0, 0, N, N); rausch(0.05, 5200, 1.2); rausch(0.035, 900, 2.2);
    } else if (name === 'rasen') {               // 1,5 m: kurzer Rasen, ruhig
      x.fillStyle = '#ffffff'; x.fillRect(0, 0, N, N);
      for (i = 0; i < 5200; i++) { var gx = zufall(i * 1.3) * N, gy = zufall(i * 2.9 + 4) * N, h = zufall(i + 9); x.fillStyle = h > 0.5 ? 'rgba(255,255,240,.10)' : 'rgba(20,30,10,.11)'; x.fillRect(gx, gy, 1, 2 + h * 2); }
      rausch(0.06, 300, 7);
    } else if (name === 'kies') {                // 0,6 m: Kies
      x.fillStyle = '#ffffff'; x.fillRect(0, 0, N, N);
      for (i = 0; i < 2600; i++) { r = 1 + zufall(i + 2) * 2.2; x.fillStyle = 'rgba(' + (zufall(i) > 0.5 ? '255,255,255,.35' : '0,0,0,.22') + ')'; x.beginPath(); x.arc(zufall(i * 1.9) * N, zufall(i * 3.7 + 1) * N, r, 0, 6.283); x.fill(); }
    } else if (name === 'pflaster') {            // 1,6 m: Rechteckpflaster 20 x 10 cm im Laeuferverband
      var sw = N / 8, sh = N / 16;
      x.fillStyle = '#5a5751'; x.fillRect(0, 0, N, N);
      for (j = 0; j < 16; j++) for (i = -1; i < 8; i++) {
        var v = 0.9 + zufall(i * 17 + j * 31) * 0.16, off = j % 2 ? sw / 2 : 0, g = Math.round(255 * v);
        x.fillStyle = 'rgb(' + g + ',' + Math.round(g * 0.985) + ',' + Math.round(g * 0.955) + ')';
        x.fillRect(i * sw + off + 1.5, j * sh + 1.5, sw - 3, sh - 3);
      }
      rausch(0.06, 6000, 1.3);
    } else if (name === 'platten') {             // 1,2 m: Terrassenplatten 60 x 60 cm
      var pw = N / 2;
      x.fillStyle = '#77736b'; x.fillRect(0, 0, N, N);
      for (j = 0; j < 2; j++) for (i = 0; i < 2; i++) { var q = Math.round(255 * (0.93 + zufall(i * 5 + j * 9 + 2) * 0.07)); x.fillStyle = 'rgb(' + q + ',' + q + ',' + Math.round(q * 0.97) + ')'; x.fillRect(i * pw + 2, j * pw + 2, pw - 4, pw - 4); }
      rausch(0.05, 7000, 1.4);
    } else if (name === 'ziegel') {              // 1 m quer, 1 m die Flaeche hinauf: Reihen von 33 cm, Ziegel 25 cm breit
      var rh = N / 3, zw = N / 4;
      x.fillStyle = '#ffffff'; x.fillRect(0, 0, N, N);
      for (j = 0; j < 3; j++) {
        var y0 = j * rh, gr = x.createLinearGradient(0, y0, 0, y0 + rh);
        gr.addColorStop(0, 'rgba(0,0,0,.42)'); gr.addColorStop(0.08, 'rgba(0,0,0,.08)'); gr.addColorStop(0.75, 'rgba(255,255,255,.06)'); gr.addColorStop(1, 'rgba(0,0,0,.05)');
        x.fillStyle = gr; x.fillRect(0, y0, N, rh);
        for (i = 0; i < 4; i++) { var xx = i * zw + (j % 2 ? zw / 2 : 0); x.fillStyle = 'rgba(0,0,0,.28)'; x.fillRect(xx % N, y0 + 3, 2, rh - 3); x.fillStyle = 'rgba(0,0,0,' + (zufall(i + j * 4) * 0.08).toFixed(3) + ')'; x.fillRect(xx % N + 2, y0 + 3, zw - 2, rh - 3); }
      }
    } else if (name === 'dielen') {              // 1,2 m: Holzdielen 14 cm
      var dw = N / 8.6;
      x.fillStyle = '#ffffff'; x.fillRect(0, 0, N, N);
      for (i = 0; i < 9; i++) { x.fillStyle = 'rgba(0,0,0,' + (0.02 + zufall(i + 1) * 0.07).toFixed(3) + ')'; x.fillRect(0, i * dw, N, dw); x.fillStyle = 'rgba(0,0,0,.3)'; x.fillRect(0, i * dw, N, 1.5); }
      rausch(0.04, 3000, 1.2);
    }
    var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.encoding = T.sRGBEncoding; t.anisotropy = grob ? 2 : 4;
    UM_BILD[name] = t;
    return t;
  }
  /* Stoffe des Umfelds: Farbe (wird mit dem Bild multipliziert), Bild, Groesse einer Kachel des Bilds in m, Rauheit. haus: blendet mit dem Haus aus */
  var UM_STOFF = {
    platte: { farbe: '#5e5b56', rau: 0.9 },
    rasen: { farbe: '#626c4e', bild: 'rasen', kachel: 1.5, rau: 1 },
    pflaster: { farbe: '#8f8a81', bild: 'pflaster', kachel: 1.6, rau: 0.95 },
    platten: { farbe: '#a7a297', bild: 'platten', kachel: 1.2, rau: 0.92 },
    kies: { farbe: '#8e8a82', bild: 'kies', kachel: 0.6, rau: 1 },
    dielen: { farbe: '#9c8a74', bild: 'dielen', kachel: 1.2, rau: 0.85 },
    kante: { farbe: '#aaa69d', rau: 0.95 },
    hecke: { farbe: '#4a5440', bild: 'rasen', kachel: 0.8, rau: 1 },
    putz: { farbe: '#efebe3', bild: 'putz', kachel: 1, rau: 0.97, haus: true },
    sockel: { farbe: '#77736c', bild: 'putz', kachel: 1, rau: 0.97, haus: true },
    dach: { farbe: '#505154', bild: 'ziegel', kachel: 1, rau: 0.88, haus: true },
    blech: { farbe: '#7d8287', rau: 0.6, haus: true },
    rahmen: { farbe: '#3e3f41', rau: 0.6, haus: true },
    glas: { farbe: '#2b333b', rau: 0.12, spiegel: 1.4, haus: true },
    bank: { farbe: '#a9adb0', rau: 0.5, metall: 0.2, haus: true },
    untersicht: { farbe: '#d9d3c7', rau: 0.9, haus: true }
  };
  /* Netz des Umfelds: Dreiecke mit Normalen und Texturkoordinaten in Kacheln (Welt-verankert, darum laufen Muster ueber Kanten weiter) */
  function UNetz(kachel) { this.p = []; this.n = []; this.u = []; this.k = (kachel || 1) * 1000; }
  UNetz.prototype.drei = function (a, b, c, n, U, V) {
    var k = this.k, self = this;
    [a, b, c].forEach(function (q) {
      self.p.push(q[0], q[1], q[2]); self.n.push(n[0], n[1], n[2]);
      self.u.push((q[0] * U[0] + q[1] * U[1] + q[2] * U[2]) / k, (q[0] * V[0] + q[1] * V[1] + q[2] * V[2]) / k);
    });
  };
  /* Vieleck (konvex, eben) mit Normale n und Bildachsen U, V; die Windung richtet sich nach n */
  UNetz.prototype.flaeche = function (pts, n, U, V) {
    var a = pts[0], b = pts[1], c = pts[2], e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    var f = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]], um = f[0] * n[0] + f[1] * n[1] + f[2] * n[2] < 0;
    for (var i = 1; i < pts.length - 1; i++) { if (um) this.drei(pts[0], pts[i + 1], pts[i], n, U, V); else this.drei(pts[0], pts[i], pts[i + 1], n, U, V); }
    return this;
  };
  UNetz.prototype.kiste = function (x0, y0, z0, x1, y1, z1, ohneUnten) {
    if (x1 < x0) { var t = x0; x0 = x1; x1 = t; } if (y1 < y0) { t = y0; y0 = y1; y1 = t; } if (z1 < z0) { t = z0; z0 = z1; z1 = t; }
    if (x1 - x0 < 0.5 || y1 - y0 < 0.5 || z1 - z0 < 0.5) return this;
    var X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1];
    this.flaeche([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], Z, X, Y);
    if (!ohneUnten) this.flaeche([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1], X, Y);
    this.flaeche([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0], X, Z);
    this.flaeche([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], Y, X, Z);
    this.flaeche([[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0], Y, Z);
    this.flaeche([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], X, Y, Z);
    return this;
  };
  /* Prisma: konvexes Profil [[a, b], …] quer zur Achse ('x': a = y, b = z; 'y': a = x, b = z), von w0 bis w1 entlang der Achse */
  UNetz.prototype.prisma = function (achse, profil, w0, w1) {
    function P(q, w) { return achse === 'x' ? [w, q[0], q[1]] : [q[0], w, q[1]]; }
    var A = achse === 'x' ? [1, 0, 0] : [0, 1, 0], Ua = achse === 'x' ? [0, 1, 0] : [1, 0, 0], Z = [0, 0, 1], n = profil.length, i;
    var ma = 0, mb = 0; profil.forEach(function (q) { ma += q[0] / n; mb += q[1] / n; });
    this.flaeche(profil.map(function (q) { return P(q, w0); }), [-A[0], -A[1], -A[2]], Ua, Z);
    this.flaeche(profil.map(function (q) { return P(q, w1); }), A, Ua, Z);
    for (i = 0; i < n; i++) {
      var a = profil[i], b = profil[(i + 1) % n], da = b[0] - a[0], db = b[1] - a[1], l = Math.hypot(da, db); if (l < 0.5) continue;
      var na = db / l, nb = -da / l; if (na * (a[0] - ma) + nb * (a[1] - mb) < 0) { na = -na; nb = -nb; }
      var N = achse === 'x' ? [0, na, nb] : [na, 0, nb], V = achse === 'x' ? [0, da / l, db / l] : [da / l, 0, db / l];
      if (V[2] < 0 || (V[2] === 0 && (V[0] + V[1]) < 0)) V = [-V[0], -V[1], -V[2]];
      this.flaeche([P(a, w0), P(b, w0), P(b, w1), P(a, w1)], N, A, V);
    }
    return this;
  };
  /* Dreiecke nach ihrer Normale (z-Anteil) auf andere Netze verteilen: wohin(nz) -> Netz */
  UNetz.prototype.verteile = function (wohin) {
    for (var i = 0, j = 0; i < this.p.length; i += 9, j += 6) {
      var z = wohin(this.n[i + 2]); Array.prototype.push.apply(z.p, this.p.slice(i, i + 9)); Array.prototype.push.apply(z.n, this.n.slice(i, i + 9));
      for (var q = 0; q < 6; q++) z.u.push(this.u[j + q] * this.k / z.k);
    }
  };
  UNetz.prototype.geo = function () {
    if (!this.p.length) return null;
    var g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(new Float32Array(this.p), 3));
    g.setAttribute('normal', new T.BufferAttribute(new Float32Array(this.n), 3));
    g.setAttribute('uv', new T.BufferAttribute(new Float32Array(this.u), 2));
    g.computeBoundingBox(); g.computeBoundingSphere();
    return g;
  };

  /* Ein Haus: Sockel, Putzwaende mit Giebel, Satteldach mit Ueberstand, Ortgang, Rinnen, Fenster mit Rahmen, Glas und Bank, Tuer */
  function umHaus(N, h, boden) {
    var r = h.r, x0 = r[0], y0 = r[1], x1 = r[2], y1 = r[3], so = h.sockel == null ? 450 : h.sockel, tr = boden + (h.traufe || 3300);
    var fx = (h.first || (x1 - x0 >= y1 - y0 ? 'x' : 'y')) === 'x', a = (h.neigung || 40) * RAD, ta = Math.tan(a);
    var hb = fx ? (y1 - y0) / 2 : (x1 - x0) / 2, fz = tr + hb * ta, ue = h.ueberstand == null ? 450 : h.ueberstand, og = h.ortgang == null ? 300 : h.ortgang;
    var oben = h.ohneDach ? (h.wandOben != null ? h.wandOben : tr) : tr;
    N.sockel.kiste(x0 - 25, y0 - 25, boden - 40, x1 + 25, y1 + 25, boden + so);
    if (h.ohneDach) N.putz.kiste(x0, y0, boden + so, x1, y1, oben);
    else if (fx) N.putz.prisma('x', [[y0, boden + so], [y1, boden + so], [y1, tr], [(y0 + y1) / 2, fz], [y0, tr]], x0, x1);
    else N.putz.prisma('y', [[x0, boden + so], [x1, boden + so], [x1, tr], [(x0 + x1) / 2, fz], [x0, tr]], y0, y1);
    if (!h.ohneDach) {
      // Dachflaechen: unten an der Wandkante auf Traufhoehe, 22 cm stark, mit Ueberstand an Traufe und Ortgang
      var d = 230, m = fx ? (y0 + y1) / 2 : (x0 + x1) / 2, s0 = fx ? y0 : x0, s1 = fx ? y1 : x1, w0 = (fx ? x0 : y0) - og, w1 = (fx ? x1 : y1) + og;
      var ez = tr - ue * ta;
      // Unterseite der Dachflaechen (Untersicht) hell gestrichen, sonst steht sie von der Seite gesehen als schwarzer Keil da
      var dt = new UNetz(1);
      dt.prisma(fx ? 'x' : 'y', [[s0 - ue, ez], [m, fz], [m, fz + d], [s0 - ue, ez + d]], w0, w1);
      dt.prisma(fx ? 'x' : 'y', [[m, fz], [s1 + ue, ez], [s1 + ue, ez + d], [m, fz + d]], w0, w1);
      dt.verteile(function (nz) { return nz < -0.2 ? N.untersicht : N.dach; });
      // First, Ortgangbleche, Rinnen
      if (fx) { N.blech.kiste(w0, m - 110, fz + d - 40, w1, m + 110, fz + d + 70); }
      else N.blech.kiste(m - 110, w0, fz + d - 40, m + 110, w1, fz + d + 70);
      [s0 - ue - 70, s1 + ue - 60].forEach(function (s) {
        if (fx) N.blech.kiste(w0 + 40, s, ez - 120, w1 - 40, s + 110, ez + 10); else N.blech.kiste(s, w0 + 40, ez - 120, s + 110, w1 - 40, ez + 10);
      });
    }
    // Fenster und Tuer: je Wand gleichmaessig verteilt (Erdgeschoss), im Giebel ein Fenster oben
    var ohne = h.ohneFenster || [], wo = [
      { seite: 'vorn', a: [x0, y0], dir: [1, 0], n: [0, -1], l: x1 - x0, giebel: !fx },
      { seite: 'hinten', a: [x1, y1], dir: [-1, 0], n: [0, 1], l: x1 - x0, giebel: !fx },
      { seite: 'links', a: [x0, y1], dir: [0, -1], n: [-1, 0], l: y1 - y0, giebel: fx },
      { seite: 'rechts', a: [x1, y0], dir: [0, 1], n: [1, 0], l: y1 - y0, giebel: fx }];
    var fb = 1230, fh = 1380, bz = boden + so + 520;   // Fenster 1,23 x 1,38 m, Bruestung ab Fussboden (Sockel = Fussboden)
    wo.forEach(function (w) {
      if (ohne.indexOf(w.seite) >= 0) return;
      var tuer = h.tuer && h.tuer.seite === w.seite ? h.tuer.bei : null, plaetze = [], anz = Math.max(1, Math.floor((w.l - 1400) / 2900)), i;
      for (i = 0; i < anz; i++) plaetze.push(w.l * (i + 0.5) / anz);
      if (tuer != null) plaetze = plaetze.filter(function (p) { return Math.abs(p - tuer) > ((h.tuer.breite || (h.tuer.art === 'glas' ? 2400 : 1100)) / 2 + 1300); });
      plaetze.forEach(function (p) { umOeffnung(N, w, p, bz, fb, fh, 'fenster'); });
      if (tuer != null) umOeffnung(N, w, tuer, boden + so, h.tuer.breite || (h.tuer.art === 'glas' ? 2400 : 1100), 2200, h.tuer.art === 'glas' ? 'glastuer' : 'tuer');
      if (w.giebel && !h.ohneDach) {
        var gh = Math.min(1150, (fz - tr) - 900);
        if (gh > 600) umOeffnung(N, w, w.l / 2, tr + 250, 900, gh, 'fenster');
      }
    });
    return { kiste: [x0 - (fx ? og : ue), y0 - (fx ? ue : og), boden - 40, x1 + (fx ? og : ue), y1 + (fx ? ue : og), h.ohneDach ? oben : fz + 300] };
  }
  /* Fenster oder Tuer in einer Wand: w = Wand (Anfang a, Richtung dir, Aussennormale n), p = Mitte entlang der Wand, z0 unten, b x h */
  function umOeffnung(N, w, p, z0, b, h, art) {
    var ax = w.a[0] + w.dir[0] * p, ay = w.a[1] + w.dir[1] * p, dx = w.dir[0], dy = w.dir[1], nx = w.n[0], ny = w.n[1];
    function k(N_, u0, u1, v0, v1, t0, t1) {   // u entlang der Wand (um die Mitte), v Hoehe, t nach aussen
      var xa = ax + dx * u0 + nx * t0, ya = ay + dy * u0 + ny * t0, xb = ax + dx * u1 + nx * t1, yb = ay + dy * u1 + ny * t1;
      N_.kiste(xa, ya, v0, xb, yb, v1);
    }
    var hb = b / 2, rf = 75;
    k(N.sockel, -hb - 10, hb + 10, z0 - 10, z0 + h + 10, -1, 6);   // dunkle Laibung als Kante um die Oeffnung
    k(N.rahmen, -hb, hb, z0 + h - rf, z0 + h, 0, 55); k(N.rahmen, -hb, -hb + rf, z0, z0 + h, 0, 55); k(N.rahmen, hb - rf, hb, z0, z0 + h, 0, 55);
    if (art === 'tuer') {
      k(N.rahmen, -hb + rf, hb - rf, z0, z0 + h - rf, 0, 34);
      k(N.glas, -hb + rf + 90, -hb + rf + 250, z0 + 300, z0 + h - rf - 160, 34, 40);
      k(N.bank, hb - rf - 160, hb - rf - 140, z0 + 900, z0 + 1500, 34, 90);
      k(N.sockel, -hb - 250, hb + 250, z0 - 200, z0, 0, 1100);   // Podest vor der Tuer
      return;
    }
    k(N.rahmen, -hb, hb, z0, z0 + rf, 0, 55);
    if (art === 'glastuer') {
      for (var st = 1, nf = Math.max(2, Math.round(b / 1100)); st < nf; st++) k(N.rahmen, -hb + b * st / nf - 35, -hb + b * st / nf + 35, z0 + rf, z0 + h - rf, 0, 50);
      k(N.glas, -hb + rf, hb - rf, z0 + rf, z0 + h - rf, 0, 22);
      return;
    }
    if (b > 1000) k(N.rahmen, -rf / 2 + 5, rf / 2 - 5, z0 + rf, z0 + h - rf, 0, 50);
    k(N.glas, -hb + rf, hb - rf, z0 + rf, z0 + h - rf, 0, 22);
    k(N.bank, -hb - 40, hb + 40, z0 - 45, z0 + 5, -10, 95);
  }

  /* Umfeld aus den Angaben bauen: Gruppe in mm (wie die Welt), Netze je Stoff, Haus-Netze getrennt (zum Ausblenden) */
  p._umfeldBau = function (A, k) {
    var self = this, boden = A.boden != null ? A.boden : k.z0, N = {}, kisten = [], i;
    Object.keys(UM_STOFF).forEach(function (n) { N[n] = new UNetz(UM_STOFF[n].kachel); });
    // Haus zuerst (bestimmt die Platte mit)
    var haus = A.haus ? [].concat(A.haus) : [];
    var hausKisten = haus.map(function (h) { var e = umHaus(N, h, boden); kisten.push(e.kiste); return e.kiste; });
    (A.hecke || []).forEach(function (h) { var r = h.r; N.hecke.kiste(r[0], r[1], boden - 40, r[2], r[3], boden + (h.hoehe || 1100)); kisten.push([r[0], r[1], boden, r[2], r[3], boden + (h.hoehe || 1100)]); });
    // Platte: alles plus Rand
    var pl = A.platte;
    if (!pl) {
      var rand = A.rand == null ? 1200 : A.rand, bx = [k.x0, k.y0, k.x1, k.y1];
      kisten.forEach(function (q) { bx = [Math.min(bx[0], q[0]), Math.min(bx[1], q[1]), Math.max(bx[2], q[3]), Math.max(bx[3], q[4])]; });
      (A.flaechen || []).forEach(function (f) { bx = [Math.min(bx[0], f.r[0]), Math.min(bx[1], f.r[1]), Math.max(bx[2], f.r[2]), Math.max(bx[3], f.r[3])]; });
      pl = [bx[0] - rand, bx[1] - rand, bx[2] + rand, bx[3] + rand];
    }
    var dk = A.dicke || 240, pz0 = boden - 40 - dk;
    N.platte.kiste(pl[0], pl[1], pz0, pl[2], pl[3], boden - 40);
    N.rasen.kiste(pl[0], pl[1], boden - 40, pl[2], pl[3], boden - 14, true);
    (A.flaechen || []).forEach(function (f) {
      var r = [Math.max(pl[0], f.r[0]), Math.max(pl[1], f.r[1]), Math.min(pl[2], f.r[2]), Math.min(pl[3], f.r[3])];
      var zo = f.art === 'kies' ? -6 : (f.art === 'rasen' ? -14 : 0), n = N[f.art] || N.pflaster;
      n.kiste(r[0], r[1], boden - 40, r[2], r[3], boden + zo, true);
      var ka = f.kante || [], kb = 90;
      if (ka[0]) N.kante.kiste(r[0] - kb, r[1] - kb, boden - 40, r[2] + (ka[1] ? kb : 0), r[1], boden + 18, true);
      if (ka[2]) N.kante.kiste(r[0] - (ka[3] ? kb : 0), r[3], boden - 40, r[2] + (ka[1] ? kb : 0), r[3] + kb, boden + 18, true);
      if (ka[3]) N.kante.kiste(r[0] - kb, r[1], boden - 40, r[0], r[3], boden + 18, true);
      if (ka[1]) N.kante.kiste(r[2], r[1], boden - 40, r[2] + kb, r[3], boden + 18, true);
    });
    // Gruppe aus den Netzen
    var g = new T.Group(); g.name = 'umfeld';
    var mats = this._umMat || (this._umMat = {}), hausNetze = [];
    Object.keys(N).forEach(function (n) {
      var geo = N[n].geo(); if (!geo) return;
      var st = UM_STOFF[n], mat = mats[n];
      if (!mat) {
        mat = mats[n] = new T.MeshStandardMaterial({ color: farbe(st.farbe), roughness: st.rau, metalness: st.metall || 0, map: st.bild ? umBild(st.bild) : null });
        mat.envMapIntensity = st.spiegel || 0.35;
        // Schattenseiten nicht schwarz: ein wenig Eigenhelligkeit in der eigenen Farbe (wie Streulicht in der Halle)
        if (!st.spiegel) { mat.emissive = farbe(st.farbe).multiplyScalar(st.hell || 0.16); mat.emissiveMap = mat.map; }
      }
      var me = new T.Mesh(geo, mat); me.castShadow = n !== 'platte' && n !== 'rasen' && n !== 'pflaster' && n !== 'platten' && n !== 'kies' && n !== 'dielen'; me.receiveShadow = n !== 'glas';
      me.userData.umfeld = n; g.add(me);
      if (st.haus) hausNetze.push(me);
    });
    // weicher Schatten der Platte auf dem Hallenboden
    if (!this._umFleckBild) this._umFleckBild = scheibenBild('20,18,14', 0.75, 0);
    var fl = new T.Mesh(this._ebenGeo, this._umFleck || (this._umFleck = new T.MeshBasicMaterial({ map: this._umFleckBild, transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false })));
    fl.rotation.x = Math.PI / 2; fl.scale.set((pl[2] - pl[0]) * 1.32, 1, (pl[3] - pl[1]) * 1.5); fl.position.set((pl[0] + pl[2]) / 2, (pl[1] + pl[3]) / 2 + (pl[3] - pl[1]) * 0.04, pz0 - 2); fl.renderOrder = -4;
    fl.userData.umfeld = 'fleck'; g.add(fl);
    var hk = null; hausKisten.forEach(function (q) { var b = new T.Box3(new T.Vector3(q[0], q[1], q[2]), new T.Vector3(q[3], q[4], q[5])); hk = hk ? hk.union(b) : b; });
    var bl = A.blick ? new T.Box3(new T.Vector3(A.blick[0], A.blick[1], A.blick[2]), new T.Vector3(A.blick[3], A.blick[4], A.blick[5]))
      : new T.Box3(new T.Vector3(k.x0 - 1200, k.y0 - 1200, boden), new T.Vector3(k.x1 + 1200, k.y1 + 1200, k.z1));
    return { gruppe: g, haus: hausNetze, hausKiste: hk, ausblenden: haus.some(function (h) { return h.ausblenden !== false; }), blick: bl, boden: boden, platte: pl };
  };
  /* Nach dem Laden: Umfeld anfragen und einsetzen (gleiche Angaben -> gleiches Umfeld, nichts wird neu gebaut) */
  p._umfeld = function (k) {
    var fn = this.opt.umgebung, A = null;
    if (typeof fn === 'function') { try { A = fn(k, this.modell, this); } catch (e) { if (window.console) console.warn('HW3D: Fehler in umgebung()', e); } }
    else if (fn && typeof fn === 'object') A = fn;
    var schluessel = A ? JSON.stringify(A) : '';
    if (schluessel !== this._umSchluessel) {
      this._umfeldWeg(true);
      this._umSchluessel = schluessel;
      if (A) this._um = this._umfeldBau(A, k);
    }
    if (this._um) { this.welt.add(this._um.gruppe); this._umBlende = this._umBlende == null ? 1 : this._umBlende; }
    return A;
  };
  p._umfeldWeg = function (freigeben) {
    var u = this._um; if (!u) return;
    if (u.gruppe.parent) u.gruppe.parent.remove(u.gruppe);
    if (freigeben) {
      u.gruppe.children.forEach(function (m) { if (m.geometry && m.geometry !== this._ebenGeo) m.geometry.dispose(); }, this);
      this._um = null; this._umSchluessel = null;
    }
  };
  /* Verdeckt das Haus das Ding? Dann wird es durchsichtig (weich, 0,2 s). Gibt true zurueck, solange es sich aendert. */
  p._umSicht = function (dt) {
    var u = this._um; if (!u || !u.ausblenden || !u.hausKiste || !u.haus.length) return false;
    var w = this.welt.matrixWorld, hk = u._hkS || (u._hkS = u.hausKiste.clone().applyMatrix4(w)), kb = this._kiste.clone().applyMatrix4(w);
    var cam = this.camera.position, c = kb.getCenter(new T.Vector3()), punkte = [c, new T.Vector3(c.x, kb.max.y, c.z)], zu = false, ray = new T.Ray(), hit = new T.Vector3();
    if (hk.containsPoint(cam)) zu = true;
    for (var i = 0; i < punkte.length && !zu; i++) {
      ray.origin.copy(cam); ray.direction.copy(punkte[i]).sub(cam); var l = ray.direction.length(); ray.direction.divideScalar(l);
      if (ray.intersectBox(hk, hit) && hit.distanceTo(cam) < l - 0.05 && !kb.containsPoint(hit)) zu = true;
    }
    var ziel = zu ? 0.1 : 1, v = this._umBlende == null ? 1 : this._umBlende;
    if (Math.abs(ziel - v) < 1e-3 && this._umBlendeGesetzt === v) return false;
    v = ruhig() ? ziel : (ziel > v ? Math.min(ziel, v + dt / 200) : Math.max(ziel, v - dt / 200));
    this._umBlende = v; this._umBlendeGesetzt = v;
    var mats = this._umMat;
    // Waende und Dach werden durchsichtig, kleine Teile (Fenster, Baenke, Rinnen) verschwinden ganz, damit kein Gewirr bleibt
    var klein = { rahmen: 1, glas: 1, bank: 1, blech: 1, untersicht: 1 };
    u.haus.forEach(function (m) { var mt = m.material, durch = v < 0.999; mt.opacity = v; if (mt.transparent !== durch) { mt.transparent = durch; mt.needsUpdate = true; } mt.depthWrite = !durch; m.castShadow = v > 0.5 && m.userData.umfeld !== 'glas'; if (klein[m.userData.umfeld]) m.visible = v > 0.55; });
    this._schattenAlt = true;
    return Math.abs(ziel - v) > 1e-3;
  };
  p._umNetze = function (liste) { if (this._um) this._um.gruppe.children.forEach(function (m) { if (m.userData.umfeld !== 'fleck' && m.material.opacity > 0.25) liste.push(m); }); return liste; };

  /* Ohne 3D und nach dem Abbau tun alle Aufrufe nichts (und werfen keinen Fehler) */
  var STILL = {
    laden: 'b', leeren: 'b', ansicht: 'p', fokus: 'p', aufbau: 'p', explosion: 'p', bewege: 'p', markiere: 'b', waehle: 'b', farbmodus: 'b', zeige: 'b', setze: 'b',
    beschrifte: 'b', masse: 'b', dreheUm: 'b', kippeUm: 'b', zoom: 'b', anfordern: 'b', pause: 'b', weiter: 'b', groesse: 'b', bild: 's', legende: 'l', speicher: 'n',
    plan: 'p', gewaehlt: 'b', blick: 'n', istPlan: 'n', ganz: 'p'
  };
  Object.keys(STILL).forEach(function (n) {
    var echt = p[n], art = STILL[n];
    p[n] = function () {
      if (this.ohne3d || this._zerstoert) {
        if (n === 'laden') this.modell = arguments[0] || null;
        return art === 'b' ? this : (art === 'p' ? Promise.resolve() : (art === 'l' ? [] : (art === 's' ? (this.opt.standbild || '') : null)));
      }
      return echt.apply(this, arguments);
    };
  });

  /* ---------- Helfer fuer Stationen: einfache Koerper beschreiben ---------- */
  /* Quader zwischen zwei Ecken im Modell. extra: { id, name, stoff, farbe, gruppe, gelenk, ... } */
  HW3D.quader = function (von, bis, extra) {
    var s = { form: 'quader', pos: [Math.min(von[0], bis[0]), Math.min(von[1], bis[1]), Math.min(von[2], bis[2])], mass: [Math.abs(bis[0] - von[0]), Math.abs(bis[1] - von[1]), Math.abs(bis[2] - von[2])] };
    return mische(s, extra);
  };
  /* Rechteckiger Rahmen aus vier Profilen mit Gehrung, stehend in der Ebene X/Z (Blick von vorn, Tiefe nach +Y).
     o: { id, x, y, z (linke untere vordere Ecke), breite, hoehe, profil: [Ansichtsbreite, Tiefe], stoff, farbe, gruppe, name, an }
     an: id eines Teils mit Gelenk, dem der Rahmen folgt (z. B. der Fluegel eines Fensters).
     Ergebnis: vier Koerper mit den ids id-unten, id-oben, id-links, id-rechts. */
  HW3D.rahmen = function (o) {
    var x = o.x || 0, y = o.y || 0, z = o.z || 0, b = o.breite, h = o.hoehe, w = o.profil[0], t = o.profil[1], id = o.id || 'rahmen';
    var q = [[0, 0], [w, 0], [w, t], [0, t]];
    function stab(n, urs, xa, za, lang) {
      var s = { id: id + '-' + n, name: o.name || 'Rahmen', form: 'profil', punkte: q, laenge: lang, gehrung: [45, 45], stoff: o.stoff || 'kunststoff', gruppe: o.gruppe || '',
        m: [xa[0], xa[1], xa[2], 0, 0, 1, 0, 0, za[0], za[1], za[2], 0, urs[0], urs[1], urs[2], 1] };
      if (o.farbe) s.farbe = o.farbe;
      if (o.an != null) s.gelenk = { an: o.an };
      if (o.waehlbar != null) s.waehlbar = o.waehlbar;
      return s;
    }
    return [
      stab('unten', [x + b, y, z], [0, 0, 1], [-1, 0, 0], b), stab('oben', [x, y, z + h], [0, 0, -1], [1, 0, 0], b),
      stab('links', [x, y, z], [1, 0, 0], [0, 0, 1], h), stab('rechts', [x + b, y, z + h], [-1, 0, 0], [0, 0, -1], h)
    ];
  };

  HW3D.Buehne = Buehne;
  /* Buehne anlegen. el: Element oder Auswahl-Text, opt: siehe HW3D.STANDARD */
  HW3D.buehne = function (el, opt) { return new Buehne(el, opt); };
  /* Alle Buehnen der Seite abbauen (z. B. beim Verlassen) */
  HW3D.alleStoppen = function () { HW3D.buehnen.slice().forEach(function (b) { b.zerstoere(); }); };
})();
