/* CI-Vorschlag „Modellbau“: Hero für Seite 2 (Dachdecker und Zimmerer). Dädalus / modell, 09.12.2026 */
(function () {
  'use strict';
  var MB = window.Modellbau, T = window.THREE;
  function $(s, w) { return (w || document).querySelector(s); }
  function zahl(v, n) { return v.toFixed(n === undefined ? 2 : n).replace('.', ','); }
  Array.prototype.forEach.call(document.querySelectorAll('.lineal'), function (l) {
    var n = Math.ceil((window.innerWidth + 200) / 80), h = '';
    for (var i = 1; i <= n; i++) h += '<span style="left:' + (i * 80) + 'px">' + i + '</span>';
    l.insertAdjacentHTML('beforeend', '<div class="lineal-zahlen" aria-hidden="true">' + h + '</div>');
  });
  var platz = $('#buehne'); if (!platz || !T) return;
  var zettel = $('#zettel'), hoch = 0, CO = MB.CO, SI = MB.SI, yo = MB.yo, eZ = 4.62, eY = yo(eZ);
  var st = MB.studio(platz, {
    fahnen: $('#fahnen'), label: 'Hausmodell mit offenem Dach. Mit Maus oder Finger drehen.', az: 0.5, el: 0.52, ziel: [0, 3.4, 0.6],
    sicht: function (w, h) { var a = w / h; if (a > 1.2) return { breite: 29.5, hfov: 30, mitte: [0.69, 0.575] }; if (a > 0.8) return { breite: 25, hfov: 26, mitte: [0.5, 0.6] }; return { breite: 18.2, hfov: 19, mitte: [0.525, 0.5 - hoch * 0.07] }; },
    beiNadel: function (id) { waehle(aktiv === id ? null : id); }, nachBild: nachBild
  });
  if (!st) return;

  /* Planblatt: so sieht die Datei aus dem Abbund-Programm aus, hier als Zeichnung auf Papier */
  function texBlatt() {
    var c = document.createElement('canvas'); c.width = 600; c.height = 840; var x = c.getContext('2d');
    x.fillStyle = '#fbfaf5'; x.fillRect(0, 0, 600, 840);
    x.strokeStyle = '#32373a'; x.lineWidth = 3; x.strokeRect(26, 26, 548, 788);
    x.lineWidth = 7; x.lineJoin = 'round'; x.beginPath(); x.moveTo(70, 420); x.lineTo(300, 170); x.lineTo(530, 420); x.stroke();
    x.lineWidth = 5; x.beginPath(); x.moveTo(60, 430); x.lineTo(540, 430); x.moveTo(182, 300); x.lineTo(418, 300); x.moveTo(200, 302); x.lineTo(200, 430); x.moveTo(400, 302); x.lineTo(400, 430); x.stroke();
    x.lineWidth = 2; x.beginPath(); x.moveTo(70, 480); x.lineTo(530, 480); x.moveTo(70, 468); x.lineTo(70, 492); x.moveTo(530, 468); x.lineTo(530, 492); x.stroke();
    x.fillStyle = '#32373a'; x.textAlign = 'center'; x.font = '700 40px "Barlow Condensed", "Arial Narrow", sans-serif'; x.fillText('8,00 m', 300, 530); x.fillText('40°', 128, 400);
    x.textAlign = 'left'; x.font = '700 46px "Barlow Condensed", "Arial Narrow", sans-serif'; x.fillText('dachstuhl.btlx', 60, 650);
    x.font = '600 34px "Barlow Condensed", "Arial Narrow", sans-serif'; x.fillStyle = '#1d5a45'; x.fillText('13 Sparrenpaare · 60 Hölzer', 60, 700); x.fillText('M 1:50', 60, 746);
    var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t;
  }
  st.M.blatt = new T.MeshStandardMaterial({ color: MB.C('#ffffff'), map: texBlatt(), roughness: 0.9 });

  var bau = st.bau();
  var info = MB.bauHaus(bau, { dz: true, baeume: [[8.2, -4.4, 1.15, 2.1], [9.8, -1.5, 0.8, 1.4]] });
  MB.bauWerkstatt(bau, { lineal: [-1.5, 10.2, 0.2], cutter: [12.5, -9.5, 0.75], stift: [8.5, -13.5, 2.5] });
  var bg = new T.BoxGeometry(4.3, 0.04, 6.0), buv = bg.attributes.uv, i; for (i = 0; i < 24; i++) if (Math.floor(i / 4) !== 2) buv.setXY(i, 0.02, 0.02);
  bau.rein('fest', 'blatt', bg, new T.Matrix4().makeRotationY(0.22).setPosition(-8.6, 0.021, 6.6));
  var g = st.fertig(bau), holz = bau.zahl.holz;
  g.flL.position.set(-0.53, 0.97, 3.83); g.flR.position.set(-0.53 + (2.1 - 0.14) / 2, 0.97, 3.83);
  g.rinne.position.set(2.4, eY, 4.71);
  var halter = new T.Group(); halter.applyMatrix4(info.dachfenster); g.dach.add(halter); halter.add(g.dfl);
  var sparren = []; for (i = 0; i < 13; i++) sparren.push(g['sp' + i]);
  document.fonts && document.fonts.ready && document.fonts.ready.then(function () { st.M.blatt.map.dispose(); st.M.blatt.map = texBlatt(); st.M.blatt.needsUpdate = true; st.neu(); });

  /* Maßlinien für den Dachrechner: Traufe und Dachschräge */
  var lm = new T.MeshBasicMaterial({ color: MB.C('#fff7d6') }); lm.toneMapped = false;
  var masse = new T.Group(); masse.visible = false; g.dach.add(masse);
  function strich(a, b, d) { var A = new T.Vector3().fromArray(a), B = new T.Vector3().fromArray(b), l = A.distanceTo(B), m = new T.Mesh(new T.BoxGeometry(l, d, d), lm); m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new T.Vector3(1, 0, 0), B.clone().sub(A).normalize()); m.layers.set(1); masse.add(m); }
  var tA = [-5.45, eY - 0.1, eZ + 0.75], tB = [5.0, eY - 0.1, eZ + 0.75], sA = [-5.95, eY + 0.1, eZ + 0.1], sB = [-5.95, yo(0) + 0.3, 0.05];
  strich(tA, tB, 0.07); strich([tA[0], tA[1] - 0.3, tA[2]], [tA[0], tA[1] + 0.3, tA[2]], 0.07); strich([tB[0], tB[1] - 0.3, tB[2]], [tB[0], tB[1] + 0.3, tB[2]], 0.07);
  strich(sA, sB, 0.07); strich([sA[0] - 0.3, sA[1], sA[2]], [sA[0] + 0.3, sA[1], sA[2]], 0.07); strich([sB[0] - 0.3, sB[1], sB[2]], [sB[0] + 0.3, sB[1], sB[2]], 0.07);

  var farbe = { datei: '#ffc400', stuhl: '#f27b2a', rechner: '#27c4b5', fenster: '#3f9df0', schichten: '#e5352b' };
  st.nadel({ id: 'datei', name: 'Datei hochladen', kurz: 'Datei', farbe: farbe.datei, fuss: [-8.0, 0.04, 5.4], kopf: [-7.8, 1.7, 5.7] });
  st.nadel({ id: 'stuhl', name: 'Dachstuhl', farbe: farbe.stuhl, fuss: [4.25, yo(1.1) - 0.05, 1.1], kopf: [4.7, yo(1.1) + 1.5, 1.7] });
  st.nadel({ id: 'rechner', name: 'Dachrechner', kurz: 'Rechner', farbe: farbe.rechner, fuss: [-4.9, yo(0.5) + 0.15, 0.5], kopf: [-5.3, yo(0.5) + 1.7, 0.9], eltern: g.dach });
  st.nadel({ id: 'fenster', name: 'Dachfenster', kurz: 'Fenster', farbe: farbe.fenster, fuss: [-2.5, yo(2.6) + 0.15, 2.6], kopf: [-2.2, yo(2.6) + 1.6, 3.2], eltern: g.dach });
  st.nadel({ id: 'schichten', name: 'Dachschichten', kurz: 'Schichten', farbe: farbe.schichten, fuss: [0.6, yo(3.2) + 0.05, 3.2], kopf: [0.9, yo(3.2) + 1.5, 3.9], eltern: g.latten });

  /* Reaktionen */
  var heb = { stuhl: 0, schichten: 0 };
  function lagen() {
    var a = heb.stuhl, b = heb.schichten;
    g.dach.position.y = a * 3.4 + b * 2.5; g.dach.position.z = -a * 0.6; g.dach.rotation.x = -a * 0.07;
    g.latten.position.y = a * 3.4 + b * 1.55; g.latten.position.z = -a * 0.6; g.latten.rotation.x = -a * 0.07;
    g.bahn.position.y = a * 3.4 + b * 0.7; g.bahn.position.z = -a * 0.6; g.bahn.rotation.x = -a * 0.07;
  }
  st.wert('stuhl', function (v) { heb.stuhl = v; lagen(); });
  st.wert('schichten', function (v) { heb.schichten = v; lagen(); });
  st.wert('fenster', function (v) { g.dfl.rotation.x = -v * 0.62; });
  st.wert('rechner', function (v) { masse.visible = v > 0.05; });
  st.wert('hoch', function (v) { hoch = v; st.sichtNeu(); });
  function aufbau(p) {   // Gespärre für Gespärre
    for (var k = 0; k < sparren.length; k++) {
      var t = Math.max(0, Math.min(1, (p * 2.3 - k * 0.1) / 0.55)), e = 1 - Math.pow(1 - t, 3);
      sparren[k].visible = t > 0; sparren[k].position.y = (1 - e) * 2.6; sparren[k].rotation.z = (1 - e) * -0.18; gebaut = Math.max(0, Math.round(p * 2.3 / 0.1 - 4));
    }
  }
  var gebaut = 13;
  var flug = {
    datei: { az: 0.36, el: 0.62, nah: 1.0, ziel: [0.6, 2.6, 1.4] }, stuhl: { az: 0.62, el: 0.56, nah: 1.0, ziel: [1.4, 2.6, 1.4] },
    rechner: { az: -0.5, el: 0.5, nah: 0.92, ziel: [-0.6, 2.6, 2.4] }, fenster: { az: 0.1, el: 0.55, nah: 0.62, ziel: [-1.4, 4.6, 2.6] },
    schichten: { az: 0.62, el: 0.4, nah: 0.8, ziel: [1.6, 3.6, 2.0] }
  };
  var text = {
    datei: ['Datei hochladen', 'Du lädst die Datei aus deinem Planungsprogramm hoch. Dein Kunde sieht seinen Dachstuhl als 3D-Modell, Balken für Balken.', function () { return Math.min(13, gebaut) + ' von 13 Sparrenpaaren'; }],
    stuhl: ['Dachstuhl', 'Dein Kunde gibt Länge, Breite und Neigung ein. Die Website baut den Dachstuhl und zählt das Holz.', function () { return holz + ' Hölzer'; }],
    rechner: ['Dachrechner', 'Drei Maße genügen. Die Website rechnet die Dachfläche aus, und du bekommst die Zahlen mit der Anfrage.', function () { return '126 m² Dachfläche'; }],
    fenster: ['Dachfenster', 'Dein Kunde setzt das Dachfenster dorthin, wo er es haben will, und sieht es sofort im Dach.', function () { return '0,78 × 1,40 m'; }],
    schichten: ['Dachschichten', 'Ziegel, Latten, Folie, Sparren: Dein Kunde sieht Schicht für Schicht, was auf sein Dach kommt.', function () { return '4 Schichten'; }]
  };
  var aktiv = null, ids = ['datei', 'stuhl', 'rechner', 'fenster', 'schichten'];
  function waehle(id) {
    aktiv = id;
    st.setze('stuhl', id === 'stuhl' || id === 'datei' ? 1 : 0); st.setze('schichten', id === 'schichten' ? 1 : 0); st.setze('fenster', id === 'fenster' ? 1 : 0); st.setze('rechner', id === 'rechner' ? 1 : 0);
    if (st.mobil) st.setze('hoch', id ? 1 : 0);
    st.stoppeLaeufe(); aufbau(1); gebaut = 13;
    if (id === 'datei') { aufbau(0); st.laufe(3.4, function (p) { aufbau(Math.max(0, (p - 0.2) / 0.8)); }); }
    Array.prototype.forEach.call(document.querySelectorAll('.fahne'), function (f) { var an = f.getAttribute('data-nadel') === id; f.classList.toggle('an', an); f.setAttribute('aria-pressed', an ? 'true' : 'false'); });
    document.documentElement.classList.toggle('gewaehlt', !!id);
    if (id) {
      var z = flug[id]; st.fliege({ az: z.az, el: z.el, nah: st.mobil ? Math.min(1.0, z.nah * 1.1) : z.nah, ziel: z.ziel });
      zettel.style.setProperty('--f', farbe[id]); $('.zettel-titel', zettel).textContent = text[id][0]; $('.zettel-text', zettel).textContent = text[id][1]; zettel.classList.add('offen');
    } else { st.heim(); zettel.classList.remove('offen'); }
    st.neu();
  }
  $('.zettel-zu', zettel).addEventListener('click', function () { waehle(null); });
  var massAlt = '', m1 = $('#mass1'), m2 = $('#mass2'), m3 = $('#mass3'), v3 = new T.Vector3();
  function ort(el, p, an) {
    el.classList.toggle('an', an); if (!an) return;
    v3.fromArray(p); g.dach.localToWorld(v3); var q = st.projiziere([v3.x, v3.y, v3.z]); el.style.transform = 'translate3d(' + q[0].toFixed(1) + 'px,' + q[1].toFixed(1) + 'px,0)';
  }
  function nachBild() {
    if (aktiv) { var m = text[aktiv][2](); if (m !== massAlt) { massAlt = m; $('.zettel-mass', zettel).textContent = m; } }
    var an = aktiv === 'rechner' && st.werte.rechner.v > 0.3;
    ort(m1, [(tA[0] + tB[0]) / 2, tA[1] - 0.2, tA[2]], an); ort(m2, [sA[0] - 0.2, (sA[1] + sB[1]) / 2, (sA[2] + sB[2]) / 2], an); ort(m3, [-5.95, eY + 0.9, eZ - 0.4], an);
  }
  window.ModellHero = { st: st, waehle: waehle, g: g };
})();
