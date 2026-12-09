/* CI-Vorschlag „Modellbau“: Hero mit Fähnchen, Station, Lineale. Dädalus / modell, 09.12.2026 */
(function () {
  'use strict';
  var MB = window.Modellbau, T = window.THREE;
  function $(s, w) { return (w || document).querySelector(s); }
  function zahl(v, n) { return v.toFixed(n === undefined ? 2 : n).replace('.', ','); }

  /* ---------- Stahllineale als Trenner ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.lineal'), function (l) {
    var n = Math.ceil((window.innerWidth + 200) / 80), h = '';
    for (var i = 1; i <= n; i++) h += '<span style="left:' + (i * 80) + 'px">' + i + '</span>';
    l.insertAdjacentHTML('beforeend', '<div class="lineal-zahlen" aria-hidden="true">' + h + '</div>');
  });

  /* ---------- Hero ---------- */
  var platz = $('#buehne');
  if (platz && T) hero();
  function hero() {
    var art = platz.getAttribute('data-modell') || 'haus';
    var hoch = 0;
    var zettel = $('#zettel'), sucher = $('#sucher'), blitz = $('#blitz'), massEl = $('#mass');
    var st = MB.studio(platz, {
      fahnen: $('#fahnen'), label: 'Hausmodell aus Karton und Birke. Mit Maus oder Finger drehen.',
      sicht: function (w, h) { var a = w / h; if (a > 1.2) return { breite: 31.5, hfov: 32, mitte: [0.665, 0.525] }; if (a > 0.8) return { breite: 27, hfov: 26, mitte: [0.5, 0.6] }; return { breite: 20.4, hfov: 20, mitte: [0.535, 0.5 - hoch * 0.085] }; },
      beiNadel: function (id) { waehle(aktiv === id ? null : id); },
      beiAnfassen: function () { document.documentElement.classList.add('angefasst'); },
      nachBild: nachBild
    });
    if (!st) return;
    var bau = st.bau();
    MB.bauHaus(bau);
    MB.bauAuto(bau, 'auto1'); MB.bauAuto(bau, 'auto2');
    MB.bauWerkstatt(bau, { lineal: [-1.5, 10.4, 0.2], cutter: [12.5, -9.5, 0.75], stift: [8.5, -13.5, 2.5], schnipsel: [[13.2, -14.2, 0.5, 0.9, 1.3], [14.8, -12.6, -0.3, 2.1, 1.4]] });
    var g = st.fertig(bau), holz = bau.zahl.holz;
    g.flL.position.set(-0.53, 0.97, 3.83); g.flR.position.set(-0.53 + (2.1 - 0.14) / 2, 0.97, 3.83);
    g.rinne.position.set(2.4, MB.yo(4.62), 4.71); g.rinne.rotation.z = -0.13;
    g.auto1.position.set(-7.35, 0, 5.3); g.auto2.position.set(-9.9, 0, 5.0); g.auto2.scale.set(1, 0.001, 1); g.auto2.visible = false;

    /* Carport: wird beim Verbreitern neu gebaut */
    var cpG = new T.Group(); cpG.position.set(-5, 0, 6.0); st.szene.add(cpG); var cpAlt = null, cpBreite = 0;
    function carport(w) {
      if (Math.abs(w - cpBreite) < 0.004) return; cpBreite = w;
      if (cpAlt) { cpAlt.traverse(function (o) { if (o.geometry) o.geometry.dispose(); }); cpG.remove(cpAlt); }
      var b = st.bau(); MB.bauCarport(b, 'c', w, 5.8); cpAlt = st.fertig(b, cpG).c;
    }
    carport(3.0);
    /* Maßlinie vor dem Carport */
    var linieMat = new T.MeshBasicMaterial({ color: MB.C('#f6f2e6') }); linieMat.toneMapped = false;
    var linie = new T.Group(); linie.position.set(-5, 0.03, 7.3); linie.visible = false; st.szene.add(linie);
    var lStab = new T.Mesh(new T.BoxGeometry(1, 0.02, 0.07), linieMat); lStab.layers.set(2); linie.add(lStab);
    var lA = new T.Mesh(new T.BoxGeometry(0.07, 0.02, 0.7), linieMat), lB = lA.clone(); lA.layers.set(2); lB.layers.set(2); linie.add(lA); linie.add(lB);

    /* Dielen im Wohnraum */
    var dGeo = MB.holzGeo(1, 0.028, 0.142), dielen = [], r, x1, x0, zr;
    for (r = 0; r < 49; r++) {
      zr = -3.62 + r * 0.15; x1 = 5.0; var vers = (r * 0.37) % 0.98; x0 = x1 - (vers > 0.14 ? vers : 0.98);
      while (x1 > 2.06) { if (x0 < 2.05) x0 = 2.05; dielen.push({ x: (x0 + x1) / 2, z: zr, l: x1 - x0 - 0.012, d: Math.hypot((x0 + x1) / 2 - 4.5, zr - 2.6) }); x1 = x0; x0 = x1 - 0.98; }
    }
    var dMesh = new T.InstancedMesh(dGeo, st.M.birke, dielen.length), dM = new T.Matrix4(), dQ = new T.Quaternion(), dE = new T.Euler(), dP = new T.Vector3(), dS = new T.Vector3(), zf = 5, col = new T.Color();
    dielen.forEach(function (d, i) { zf = (zf * 16807) % 2147483647; var h = 0.86 + (zf % 1000) / 1000 * 0.2; col.setRGB(h, h * 0.985, h * 0.95); dMesh.setColorAt(i, col); });
    dMesh.castShadow = true; dMesh.receiveShadow = true; dMesh.frustumCulled = false; st.szene.add(dMesh);
    function boden(v) {
      var Tt = Math.max(0, v) * 2.3, flaeche = 0;
      for (var i = 0; i < dielen.length; i++) {
        var d = dielen[i], t = Math.max(0, Math.min(1, (Tt - d.d * 0.2) / 0.5)), e = 1 - Math.pow(1 - t, 3);
        dP.set(d.x, 0.116 + (1 - e) * 1.1, d.z); dE.set((1 - e) * 0.7, 0, (1 - e) * 0.25); dQ.setFromEuler(dE); dS.set(d.l, 1, 1).multiplyScalar(t > 0 ? 1 : 0.0001);
        dM.compose(dP, dQ, dS); dMesh.setMatrixAt(i, dM); if (t >= 1) flaeche += d.l * 0.15;
      }
      dMesh.instanceMatrix.needsUpdate = true; dMesh.visible = v > 0.002; return flaeche;
    }

    /* Fähnchen */
    var CO = MB.CO, SI = MB.SI, yo = MB.yo;
    var farbe = { dach: '#f27b2a', fenster: '#3f9df0', carport: '#ffc400', boden: '#27c4b5', schaden: '#e5352b' };
    var nDach, nCar;
    if (art === 'haus') {
      nDach = st.nadel({ id: 'dach', name: 'Dach', farbe: farbe.dach, fuss: [-3.4, yo(1.5) + 0.15, 1.5], kopf: [-3.6, yo(1.5) + 1.75, 2.1], eltern: g.dach });
      st.nadel({ id: 'fenster', name: 'Fenster', farbe: farbe.fenster, fuss: [1.1, 2.5, 4.0], kopf: [1.35, 3.25, 5.25] });
      nCar = st.nadel({ id: 'carport', name: 'Carport', farbe: farbe.carport, fuss: [-7.3, 2.7, 5.0], kopf: [-7.5, 4.3, 5.3] });
      st.nadel({ id: 'boden', name: 'Boden', farbe: farbe.boden, fuss: [4.55, 0.1, 1.6], kopf: [4.75, 1.75, 1.9] });
      st.nadel({ id: 'schaden', name: 'Schaden melden', kurz: 'Schaden', farbe: farbe.schaden, fuss: [3.7, yo(4.3) + 0.15, 4.3], kopf: [4.2, yo(4.3) + 1.5, 5.0] });
    }

    /* Was beim Antippen passiert */
    var live = { carport: 3.0, boden: 0 };
    st.wert('dach', function (v) { g.dach.position.y = v * 3.3; g.dach.position.z = -v * 0.6; g.dach.rotation.x = -v * 0.07; });
    st.wert('fenster', function (v) { g.flL.rotation.y = v * 1.22; g.flR.rotation.x = -v * 0.2; });
    st.wert('carport', function (v) {
      var w = 3.0 + Math.max(0, Math.min(1.04, v)) * 2.5; carport(w); live.carport = w;
      if (nCar) nCar.gruppe.position.x = -(w - 3.0);
      lStab.scale.x = w; lStab.position.x = -w / 2; lB.position.x = -w; linie.visible = v > 0.02;
      var k = Math.max(0, Math.min(1, (v - 0.55) / 0.4)); g.auto2.visible = k > 0.01; g.auto2.scale.set(1, Math.max(0.001, k), 1);
    });
    st.wert('boden', function (v) { live.boden = boden(v); });
    st.wert('schaden', function (v) { g.rinne.rotation.z = -0.13 - v * 0.2; });
    st.wert('hoch', function (v) { hoch = v; st.sichtNeu(); });
    boden(0);

    var flug = {
      dach: { az: 0.52, el: 0.6, nah: 1.03, ziel: [1.4, 3.3, 1.4] }, fenster: { az: 0.44, el: 0.25, nah: 0.6, ziel: [-1.3, 1.2, 4] },
      carport: { az: -0.7, el: 0.42, nah: 0.86, ziel: [-5.2, 0.6, 5.2] }, boden: { az: 1.18, el: 0.5, nah: 0.82, ziel: [2.3, 1.3, 2.3] },
      schaden: { az: 0.78, el: 0.32, nah: 0.7, ziel: [2.0, 2.5, 4.6] }
    };
    var text = {
      dach: ['Dach', 'Dein Kunde gibt Länge, Breite und Neigung ein. Die Website zeigt ihm den Dachstuhl und zählt das Holz.', function () { return holz + ' Hölzer im Dachstuhl'; }],
      fenster: ['Fenster', 'Dein Kunde wählt Größe, Farbe und ob das Fenster dreht oder kippt. Er sieht es sofort am Haus.', function () { return '2,10 × 1,40 m'; }],
      carport: ['Carport', 'Dein Kunde zieht den Carport breiter oder länger. Du bekommst Maße und Holzliste gleich mit.', function () { return zahl(Math.min(5.5, live.carport)) + ' m breit'; }],
      boden: ['Boden', 'Dein Kunde legt Dielen oder Fliesen zur Probe aus und sieht, wie viele Quadratmeter es werden.', function () { return zahl(live.boden, 1) + ' m² verlegt'; }],
      schaden: ['Schaden melden', 'Dein Kunde macht ein Foto, tippt auf die Stelle und schickt beides ab. Du weißt Bescheid, bevor du losfährst.', function () { return '1 Foto, 1 Minute'; }]
    };
    var aktiv = null;
    function waehle(id) {
      aktiv = id;
      ['dach', 'fenster', 'carport', 'boden', 'schaden'].forEach(function (k) { st.setze(k, k === id ? 1 : 0); });
      if (st.mobil) st.setze('hoch', id ? 1 : 0);
      Array.prototype.forEach.call(document.querySelectorAll('.fahne'), function (f) { var an = f.getAttribute('data-nadel') === id; f.classList.toggle('an', an); f.setAttribute('aria-pressed', an ? 'true' : 'false'); });
      document.documentElement.classList.toggle('gewaehlt', !!id);
      if (id) {
        var z = flug[id], mob = st.mobil; st.fliege({ az: z.az, el: z.el, nah: mob ? Math.min(1.0, z.nah * 1.1) : z.nah, ziel: z.ziel });
        zettel.style.setProperty('--f', farbe[id]); $('.zettel-titel', zettel).textContent = text[id][0]; $('.zettel-text', zettel).textContent = text[id][1];
        zettel.classList.add('offen'); zettel.setAttribute('data-nadel', id);
        if (id === 'schaden' && blitz) { blitz.classList.remove('los'); void blitz.offsetWidth; setTimeout(function () { if (aktiv === 'schaden') blitz.classList.add('los'); }, 1150); }
      } else { st.heim(); zettel.classList.remove('offen'); zettel.removeAttribute('data-nadel'); }
      st.neu();
    }
    $('.zettel-zu', zettel).addEventListener('click', function () { waehle(null); });
    var massAlt = '';
    function nachBild() {
      if (aktiv) { var m = text[aktiv][2](); if (m !== massAlt) { massAlt = m; $('.zettel-mass', zettel).textContent = m; } }
      if (sucher) {
        var an = aktiv === 'schaden' && st.werte.schaden.v > 0.5; sucher.classList.toggle('an', an);
        if (aktiv === 'schaden') { var p = st.projiziere([3.75, yo(4.62) - 0.2, 4.71]); sucher.style.transform = 'translate3d(' + p[0].toFixed(1) + 'px,' + p[1].toFixed(1) + 'px,0)'; }
      }
      if (massEl) {
        var zeig = aktiv === 'carport' && st.werte.carport.v > 0.05; massEl.classList.toggle('an', zeig);
        if (zeig) { var q = st.projiziere([-5 - live.carport / 2, 0.03, 7.3]); massEl.style.transform = 'translate3d(' + q[0].toFixed(1) + 'px,' + q[1].toFixed(1) + 'px,0)'; massEl.firstChild.textContent = zahl(Math.min(5.5, live.carport)) + ' m'; }
      }
    }
    window.ModellHero = { st: st, waehle: waehle, g: g };
  }

  /* ---------- Station: Carport-Planer ---------- */
  var p2 = $('#buehne2');
  if (p2 && T) station();
  function station() {
    var st = MB.studio(p2, {
      label: 'Carport als Modell. Mit Maus oder Finger drehen.', matte: { x0: -34, x1: 7.5, z0: -26, z1: 6.5 }, matteMax: 4096, schattenMitte: [-3, -3],
      az: -0.6, el: 0.46, ziel: [-2.9, 1.0, -2.6], licht: [-12, 33, 19],
      sicht: function (w, h) { return { breite: w / h > 1.2 ? 13.2 : 12, hfov: 26, mitte: [0.5, 0.56] }; }
    });
    if (!st) return;
    var bau = st.bau(); MB.bauAuto(bau, 'auto1'); MB.bauAuto(bau, 'auto2');
    MB.bauWerkstatt(bau, { lineal: [-9.5, 3.4, 0.1], cutter: [-13.5, -9.5, 0.45], stift: [3.2, -7.5, 1.4] });
    var g = st.fertig(bau); g.auto1.position.set(-2.4, 0, -0.75); g.auto2.position.set(-4.95, 0, -1.0);
    var cpG = new T.Group(); st.szene.add(cpG); var alt = null, breiteAlt = 0, L = 5.8;
    var elB = $('#zahl-breite'), elH = $('#zahl-holz'), elD = $('#zahl-dach');
    st.wert('breite', function (w) {
      if (Math.abs(w - breiteAlt) > 0.004) {
        breiteAlt = w; if (alt) { alt.traverse(function (o) { if (o.geometry) o.geometry.dispose(); }); cpG.remove(alt); }
        var b = st.bau(), n = MB.bauCarport(b, 'c', w, L); alt = st.fertig(b, cpG).c;
        elB.textContent = zahl(w); elH.textContent = n; elD.textContent = zahl((w + 0.3) * (L + 0.5), 1);
      }
      var k = Math.max(0, Math.min(1, (w - 4.6) / 0.7)); g.auto2.visible = k > 0.01; g.auto2.scale.set(1, Math.max(0.001, k), 1);
    }, 5.5);
    st.werte.breite.fn(5.5);
    Array.prototype.forEach.call(document.querySelectorAll('input[name="autos"]'), function (i) { i.addEventListener('change', function () { st.setze('breite', parseFloat(i.value)); }); });
    window.ModellStation = { st: st };
  }
})();
