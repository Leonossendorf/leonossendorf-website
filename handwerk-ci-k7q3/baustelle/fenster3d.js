/* CI-Vorschlag „Baustelle“: Fenster als 3D-Modell für den Stations-Ausschnitt (eigenes three.js r128, nur Schaubild). */
(function () {
  'use strict';
  var platz = document.getElementById('buehne');
  if (!platz || !window.THREE) return;
  var T = window.THREE, renderer;
  try {
    renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  } catch (e) { platz.classList.add('ohne3d'); return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputEncoding = T.sRGBEncoding;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  var cv = renderer.domElement;
  cv.tabIndex = 0;
  cv.setAttribute('role', 'img');
  cv.setAttribute('aria-label', 'Fenster als 3D-Modell. Mit Maus oder Finger drehen.');
  platz.insertBefore(cv, platz.firstChild);

  var scene = new T.Scene();
  var cam = new T.PerspectiveCamera(30, 1, 0.1, 60);
  var MITTE = new T.Vector3(0.26, 1.15, 0);

  /* ---------- Umgebungslicht (für Spiegelungen in Glas und Metall) ---------- */
  (function () {
    var s = new T.Scene();
    var g = new T.SphereGeometry(20, 32, 16), p = g.attributes.position, c = [];
    var unten = new T.Color(0.04, 0.04, 0.045), mitte = new T.Color(0.6, 0.6, 0.6), oben = new T.Color(0.25, 0.36, 0.6), f = new T.Color();
    for (var i = 0; i < p.count; i++) {
      var y = p.getY(i) / 20;
      if (y < 0) f.copy(unten).lerp(mitte, Math.pow(1 + y, 12));
      else f.copy(mitte).lerp(oben, Math.pow(y, 0.4));
      c.push(f.r, f.g, f.b);
    }
    g.setAttribute('color', new T.Float32BufferAttribute(c, 3));
    s.add(new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
    function lampe(x, y, z, b, h, farbe, dreh) {
      var m = new T.Mesh(new T.PlaneGeometry(b, h), new T.MeshBasicMaterial({ color: farbe, side: T.DoubleSide }));
      m.position.set(x, y, z); m.lookAt(0, 1, 0); if (dreh) m.rotateZ(dreh); s.add(m);
    }
    lampe(-7.9, -0.4, 12, 0.62, 14, new T.Color(3.0, 3.2, 3.6), -0.5);
    lampe(-6.7, -0.4, 12, 0.16, 14, new T.Color(2.2, 2.4, 2.7), -0.5);
    lampe(6, 1, -12, 1.8, 12, new T.Color(2.2, 2.2, 2.3), 0.5);
    lampe(7, 9, 8, 9, 6, new T.Color(4.2, 3.8, 3.2));
    lampe(-10, 5, 2, 5, 8, new T.Color(1.1, 1.3, 1.7));
    lampe(0, 6, -10, 10, 4, new T.Color(1.6, 1.6, 1.7));
    var pm = new T.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(s, 0.035).texture;
    pm.dispose();
  })();

  /* ---------- Licht ---------- */
  scene.add(new T.HemisphereLight(0xd6e0ee, 0x3a3936, 0.22));
  var sonne = new T.DirectionalLight(0xfff0dc, 1.4);
  sonne.position.set(3.2, 5.2, 3.0);
  sonne.target.position.copy(MITTE);
  sonne.castShadow = true;
  sonne.shadow.mapSize.set(2048, 2048);
  sonne.shadow.camera.left = -2.6; sonne.shadow.camera.right = 2.6; sonne.shadow.camera.top = 2.8; sonne.shadow.camera.bottom = -2.2;
  sonne.shadow.camera.near = 0.5; sonne.shadow.camera.far = 14;
  sonne.shadow.bias = -0.0004; sonne.shadow.normalBias = 0.015;
  scene.add(sonne, sonne.target);
  var gegen = new T.DirectionalLight(0xffd9b0, 0.9);
  gegen.position.set(-2.4, 3.2, -4);
  scene.add(gegen);
  var kante = new T.DirectionalLight(0x9fbcff, 0.5);
  kante.position.set(-4, 2, 2.5);
  scene.add(kante);

  /* ---------- Stoffe ---------- */
  function leinwand(b, h, mal) { var c = document.createElement('canvas'); c.width = b; c.height = h; mal(c.getContext('2d'), b, h); return c; }
  var kornBild = leinwand(256, 256, function (x, b, h) {
    var d = x.createImageData(b, h);
    for (var i = 0; i < d.data.length; i += 4) { var v = 118 + Math.random() * 20 + (Math.random() < 0.02 ? 50 : 0); d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
    x.putImageData(d, 0, 0);
  });
  function korn(ru, rv) { var t = new T.CanvasTexture(kornBild); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(ru, rv); return t; }
  var ziegelBild = leinwand(256, 128, function (x, b, h) {
    x.fillStyle = '#cfc7b8'; x.fillRect(0, 0, b, h);
    for (var r = 0; r < 2; r++) for (var k = -1; k < 2; k++) {
      var x0 = k * 256 + (r ? 128 : 0) + 4, y0 = r * 64 + 4;
      var ton = 150 + Math.floor(Math.random() * 30);
      x.fillStyle = 'rgb(' + (ton + 28) + ',' + Math.floor(ton * 0.5) + ',' + Math.floor(ton * 0.3) + ')';
      x.fillRect(x0, y0, 248, 56);
      x.fillStyle = 'rgba(60,25,10,.55)';
      for (var l = 0; l < 9; l++) for (var z = 0; z < 2; z++) x.fillRect(x0 + 12 + l * 26, y0 + 9 + z * 24, 15, 14);
    }
  });
  function ziegel(ru, rv) {
    var t = new T.CanvasTexture(ziegelBild); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(ru, rv); t.encoding = T.sRGBEncoding; t.anisotropy = 4;
    return new T.MeshStandardMaterial({ map: t, roughness: 0.92, metalness: 0 });
  }
  var putzBild = leinwand(512, 512, function (x, b, h) {
    x.fillStyle = '#d9d4c7'; x.fillRect(0, 0, b, h);
    for (var i = 0; i < 26000; i++) {
      var hell = Math.random() < 0.5;
      x.fillStyle = hell ? 'rgba(255,252,244,' + (0.1 + Math.random() * 0.22) + ')' : 'rgba(70,62,50,' + (0.05 + Math.random() * 0.16) + ')';
      var r = 0.6 + Math.random() * 1.7; x.beginPath(); x.arc(Math.random() * b, Math.random() * h, r, 0, 6.3); x.fill();
    }
    for (var k = 0; k < 14; k++) {
      var g = x.createRadialGradient(Math.random() * b, Math.random() * h, 0, Math.random() * b, Math.random() * h, 160 + Math.random() * 120);
      g.addColorStop(0, 'rgba(90,80,62,.07)'); g.addColorStop(1, 'rgba(90,80,62,0)'); x.fillStyle = g; x.fillRect(0, 0, b, h);
    }
  });
  function putzAussen(b, h) {
    var t = new T.CanvasTexture(putzBild); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(b * 1.1, h * 1.1); t.encoding = T.sRGBEncoding; t.anisotropy = 4;
    var bt = new T.CanvasTexture(putzBild); bt.wrapS = bt.wrapT = T.RepeatWrapping; bt.repeat.set(b * 1.1, h * 1.1);
    return new T.MeshStandardMaterial({ map: t, bumpMap: bt, bumpScale: 0.01, roughness: 0.97 });
  }
  var putzA = new T.MeshStandardMaterial({ color: 0xd9d4c7, roughness: 0.97, bumpMap: korn(5, 5), bumpScale: 0.014 });
  var putzI = new T.MeshStandardMaterial({ color: 0xf1efe8, roughness: 0.94, bumpMap: korn(9, 9), bumpScale: 0.002 });
  var rahmenA = new T.MeshStandardMaterial({ color: 0x33373b, roughness: 0.46, metalness: 0.05, envMapIntensity: 0.9 });
  var rahmenI = new T.MeshStandardMaterial({ color: 0xf2f1ec, roughness: 0.4, metalness: 0, envMapIntensity: 0.8 });
  var glas = new T.MeshPhysicalMaterial({ color: 0x0b1416, roughness: 0.03, metalness: 0, transparent: true, opacity: 0.62, envMapIntensity: 2.2, side: T.DoubleSide, depthWrite: false });
  var alu = new T.MeshStandardMaterial({ color: 0xcdd1d4, roughness: 0.3, metalness: 1, envMapIntensity: 1.2 });
  var gummi = new T.MeshStandardMaterial({ color: 0x121213, roughness: 0.75 });
  var stein = new T.MeshStandardMaterial({ color: 0xe6e2d8, roughness: 0.32, envMapIntensity: 0.7 });
  var massStoff = new T.MeshBasicMaterial({ color: 0xffc400, toneMapped: false });
  [putzA, putzI, rahmenA, rahmenI, glas, alu, gummi, stein].forEach(function (m) { m.color.convertSRGBToLinear(); });
  var FARBEN = { anthrazit: [0x33373b, 0xf2f1ec], weiss: [0xf2f1ec, 0xf2f1ec], dunkel: [0x33373b, 0x33373b] };

  /* ---------- Bausteine ---------- */
  function schatten(m, wirf) { m.castShadow = wirf !== false; m.receiveShadow = true; return m; }
  function quader(b, h, t, stoff) { return schatten(new T.Mesh(new T.BoxGeometry(b, h, t), stoff)); }
  /* Stab mit weichen Kanten: Querschnitt b × t, Länge l entlang der Achse 'x' oder 'y' */
  function stab(l, b, t, stoff, achse) {
    var r = Math.min(0.006, b / 4, t / 4), s = new T.Shape(), x = b / 2, y = t / 2;
    s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y);
    s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y);
    var g = new T.ExtrudeGeometry(s, { depth: l, bevelEnabled: false, curveSegments: 3 });
    g.translate(0, 0, -l / 2);
    if (achse === 'x') g.rotateY(Math.PI / 2); else { g.rotateX(Math.PI / 2); }
    return schatten(new T.Mesh(g, stoff));
  }
  /* Rahmen aus vier Stäben, außen und innen in zwei Farben. Mitte (0,0), Außenmaß B × H, Profil pb breit, pt tief. */
  function rahmen(B, H, pb, pt) {
    var g = new T.Group(), h = pt / 2;
    [[rahmenA, h / 2], [rahmenI, -h / 2]].forEach(function (p) {
      var o = stab(B, pb, h, p[0], 'x'); o.geometry.rotateX(Math.PI / 2); o.position.set(0, H / 2 - pb / 2, p[1]); g.add(o);
      var u = stab(B, pb, h, p[0], 'x'); u.geometry.rotateX(Math.PI / 2); u.position.set(0, -H / 2 + pb / 2, p[1]); g.add(u);
      var l = stab(H - 2 * pb + 0.004, pb, h, p[0], 'y'); l.position.set(-B / 2 + pb / 2, 0, p[1]); g.add(l);
      var r = stab(H - 2 * pb + 0.004, pb, h, p[0], 'y'); r.position.set(B / 2 - pb / 2, 0, p[1]); g.add(r);
    });
    return g;
  }
  function scheibe(b, h) {
    var g = new T.Group();
    var s = new T.Mesh(new T.BoxGeometry(b, h, 0.03), glas); s.renderOrder = 5; g.add(s);
    [0.021, -0.021].forEach(function (z) {
      var d = 0.012;
      var o = quader(b, d, 0.012, gummi); o.position.set(0, h / 2 - d / 2, z); g.add(o);
      var u = quader(b, d, 0.012, gummi); u.position.set(0, -h / 2 + d / 2, z); g.add(u);
      var l = quader(d, h, 0.012, gummi); l.position.set(-b / 2 + d / 2, 0, z); g.add(l);
      var r = quader(d, h, 0.012, gummi); r.position.set(b / 2 - d / 2, 0, z); g.add(r);
    });
    return g;
  }
  function griff(winkel) {
    var g = new T.Group();
    var ros = stab(0.012, 0.032, 0.075, alu, 'x'); ros.geometry.rotateY(Math.PI / 2); g.add(ros);
    var hals = schatten(new T.Mesh(new T.CylinderGeometry(0.009, 0.01, 0.05, 20), alu)); hals.rotation.x = Math.PI / 2; hals.position.z = -0.03; g.add(hals);
    var arm = new T.Group(); arm.position.z = -0.052; arm.rotation.z = winkel;
    var st = schatten(new T.Mesh(new T.CylinderGeometry(0.0095, 0.0085, 0.125, 20), alu)); st.position.y = -0.055; arm.add(st);
    var k1 = schatten(new T.Mesh(new T.SphereGeometry(0.0098, 16, 12), alu)); arm.add(k1);
    var k2 = schatten(new T.Mesh(new T.SphereGeometry(0.0086, 16, 12), alu)); k2.position.y = -0.1175; arm.add(k2);
    g.add(arm);
    return g;
  }
  function band() { var b = schatten(new T.Mesh(new T.CylinderGeometry(0.0085, 0.0085, 0.085, 16), alu)); return b; }

  /* ---------- Wand mit Öffnung ---------- */
  var B = 1.2, H = 1.4, Y0 = 0.55, Y1 = Y0 + H, WB = 2.04, WH = 2.32, WT = 0.3;
  (function () {
    var sb = (WB - B) / 2;
    function wandteil(b, h, x, y, stoffe) { var m = schatten(new T.Mesh(new T.BoxGeometry(b, h, WT), stoffe)); m.position.set(x, y, 0); scene.add(m); }
    // Reihenfolge der Flächen: +x, -x, +y, -y, +z (außen), -z (innen)
    wandteil(sb, WH, -B / 2 - sb / 2, WH / 2, [putzI, ziegel(0.6, 10), ziegel(1.16, 1.2), putzA, putzAussen(sb, WH), putzI]);
    wandteil(sb, WH, B / 2 + sb / 2, WH / 2, [ziegel(0.6, 10), putzI, ziegel(1.16, 1.2), putzA, putzAussen(sb, WH), putzI]);
    wandteil(B, Y0, 0, Y0 / 2, [putzA, putzA, putzI, putzA, putzAussen(B, Y0), putzI]);
    wandteil(B, WH - Y1, 0, (WH + Y1) / 2, [putzA, putzA, ziegel(2.4, 1.2), putzI, putzAussen(B, WH - Y1), putzI]);
    // Sockel aus Beton, damit die Musterwand steht
    var sockel = quader(WB + 0.5, 0.07, 0.9, new T.MeshStandardMaterial({ color: new T.Color(0x77787a).convertSRGBToLinear(), roughness: 0.9, bumpMap: korn(6, 2), bumpScale: 0.006 })); sockel.position.set(0, -0.035, 0); scene.add(sockel);
    // Fensterbank außen (Alu, mit Gefälle) und innen (Stein)
    var fa = new T.Group();
    var blech = quader(B + 0.1, 0.008, 0.19, alu); blech.position.set(0, 0, 0.095); fa.add(blech);
    var nase = quader(B + 0.1, 0.035, 0.008, alu); nase.position.set(0, -0.0135, 0.186); fa.add(nase);
    [-1, 1].forEach(function (s) { var e = quader(0.008, 0.03, 0.19, alu); e.position.set(s * (B / 2 + 0.046), 0.011, 0.095); fa.add(e); });
    fa.position.set(0, Y0 + 0.012, 0.0); fa.rotation.x = 0.09; scene.add(fa);
    var fi = stab(B + 0.12, 0.15, 0.03, stein, 'x'); fi.position.set(0, Y0 + 0.004, -0.145); scene.add(fi);
    // Boden: nur der Schatten, der Hintergrund kommt aus der Seite
    var boden = new T.Mesh(new T.PlaneGeometry(16, 16), new T.ShadowMaterial({ opacity: 0.3 }));
    boden.rotation.x = -Math.PI / 2; boden.position.y = -0.07; boden.receiveShadow = true; scene.add(boden);
    // Maßlinien außen
    function linie(b, h, x, y) { var m = new T.Mesh(new T.BoxGeometry(b, h, 0.004), massStoff); m.position.set(x, y, WT / 2 + 0.012); scene.add(m); }
    var yM = Y0 - 0.24, xM = B / 2 + 0.3;
    linie(B, 0.012, 0, yM); linie(0.012, 0.11, -B / 2, yM); linie(0.012, 0.11, B / 2, yM);
    linie(0.012, H, xM, Y0 + H / 2); linie(0.11, 0.012, xM, Y0); linie(0.11, 0.012, xM, Y1);
    function schildchen(text, x, y) {
      var c = leinwand(256, 112, function (k, b, h) {
        k.fillStyle = '#ffc400'; k.fillRect(0, 0, b, h); k.strokeStyle = '#0d0d0f'; k.lineWidth = 8; k.strokeRect(4, 4, b - 8, h - 8);
        k.fillStyle = '#0d0d0f'; k.font = '900 78px "Big Shoulders","Barlow Condensed",sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(text, b / 2, h / 2 + 5);
      });
      var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 4;
      var m = new T.Mesh(new T.PlaneGeometry(0.34, 0.149), new T.MeshBasicMaterial({ map: t, toneMapped: false }));
      m.position.set(x, y, WT / 2 + 0.02); scene.add(m);
    }
    function schildchenBauen() { schildchen('1,20 m', 0, yM); schildchen('1,40 m', xM, Y0 + H / 2); }
    if (document.fonts && document.fonts.load) document.fonts.load('900 78px "Big Shoulders"').then(schildchenBauen, schildchenBauen); else schildchenBauen();
  })();

  /* ---------- Fenster ---------- */
  var FB = 0.075, FT = 0.085, ZF = -0.03;   // Blendrahmen: Breite, Tiefe, Lage
  var SB = 0.07, ST = 0.08, ZS = -0.062;    // Flügel
  var fenster = null, beweglich = [], zustand = { art: 'zwei', farbe: 'anthrazit' };
  function fluegel(b, h, griffSeite, bandSeite, griffWinkel) {
    var g = new T.Group();
    g.add(rahmen(b, h, SB, ST));
    var s = scheibe(b - 2 * SB + 0.024, h - 2 * SB + 0.024); g.add(s);
    if (griffSeite) { var gr = griff(griffWinkel || 0); gr.position.set(griffSeite * (b / 2 - SB / 2), 0, -ST / 2 - 0.006); g.add(gr); }
    if (bandSeite) [-1, 1].forEach(function (o) { var bd = band(); bd.position.set(bandSeite * (b / 2 + 0.004), o * (h / 2 - 0.16), -ST / 2 - 0.004); g.add(bd); });
    return g;
  }
  function baue() {
    if (fenster) { scene.remove(fenster); fenster.traverse(function (o) { if (o.geometry) o.geometry.dispose(); }); }
    fenster = new T.Group(); beweglich = [];
    fenster.position.set(0, Y0 + H / 2, 0);
    var br = rahmen(B, H, FB, FT); br.position.z = ZF; fenster.add(br);
    var lb = B - 2 * FB, lh = H - 2 * FB, ue = 0.014;   // lichte Öffnung, Überschlag
    if (zustand.art === 'fest') {
      var s = scheibe(lb + 0.02, lh + 0.02); s.position.z = ZF; fenster.add(s);
    } else if (zustand.art === 'ein') {
      var fb = lb + 2 * ue, fh = lh + 2 * ue;
      var dreh = new T.Group(); dreh.position.set(-fb / 2, 0, ZS - ST / 2);
      var f = fluegel(fb, fh, 1, -1, Math.PI / 2); f.position.set(fb / 2, 0, ST / 2); dreh.add(f);
      fenster.add(dreh); beweglich.push({ g: dreh, achse: 'y', ziel: 0.5, ist: 0 });
    } else {
      var hb = lb / 2 + ue, hh = lh + 2 * ue;
      var fl = fluegel(hb, hh, 0, 1); fl.position.set(hb / 2, 0, ZS); fenster.add(fl);
      var kipp = new T.Group(); kipp.position.set(-hb / 2, -hh / 2, ZS - ST / 2);
      var fr = fluegel(hb, hh, 1, -1, Math.PI); fr.position.set(0, hh / 2, ST / 2); kipp.add(fr);
      fenster.add(kipp); beweglich.push({ g: kipp, achse: 'x', ziel: -0.17, ist: 0 });
    }
    scene.add(fenster);
    faerbe();
  }
  function faerbe() {
    var f = FARBEN[zustand.farbe] || FARBEN.anthrazit;
    rahmenA.color.setHex(f[0]).convertSRGBToLinear(); rahmenI.color.setHex(f[1]).convertSRGBToLinear();
    rahmenA.roughness = f[0] === 0x33373b ? 0.46 : 0.4; rahmenI.roughness = f[1] === 0x33373b ? 0.46 : 0.4;
  }

  /* ---------- Kamera und Bedienung ---------- */
  var kugel = { az: 0.55, el: 0.12, d: 5.25 }, fahrt = null, selbst = true, angefasst = false;
  function setzeKamera() {
    var c = Math.cos(kugel.el) * kugel.d;
    cam.position.set(MITTE.x + Math.sin(kugel.az) * c, MITTE.y + Math.sin(kugel.el) * kugel.d, MITTE.z + Math.cos(kugel.az) * c);
    cam.lookAt(MITTE);
  }
  setzeKamera();
  var steuer = new T.OrbitControls(cam, cv);
  steuer.target.copy(MITTE);
  steuer.enablePan = false; steuer.enableDamping = true; steuer.dampingFactor = 0.08; steuer.rotateSpeed = 0.7;
  steuer.minDistance = 3.4; steuer.maxDistance = 7.5; steuer.minPolarAngle = 0.95; steuer.maxPolarAngle = 1.66;
  steuer.enableZoom = false;
  steuer.addEventListener('start', function () { fahrt = null; selbst = false; angefasst = true; platz.classList.add('angefasst'); });
  steuer.update();
  var ruhig = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fest = /[?&]still=1/.test(location.search);
  if (ruhig || fest) selbst = false;

  function groesse() {
    var b = platz.clientWidth, h = platz.clientHeight; if (!b || !h) return;
    renderer.setSize(b, h, false); cam.aspect = b / h;
    kugel.d = b / h < 1.1 ? 6.8 : 5.25;
    cam.fov = 30; cam.updateProjectionMatrix();
    if (!angefasst) { setzeKamera(); steuer.update(); }
  }
  if (window.ResizeObserver) new ResizeObserver(groesse).observe(platz); else window.addEventListener('resize', groesse);
  groesse();

  var sichtbar = true, zeit = 0;
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { sichtbar = e[0].isIntersecting; }, { rootMargin: '120px' }).observe(platz);
  function bild(t) {
    requestAnimationFrame(bild);
    if (!sichtbar || document.hidden) return;
    var dt = Math.min(0.05, (t - zeit) / 1000 || 0.016); zeit = t;
    beweglich.forEach(function (b) {
      b.ist += (b.ziel - b.ist) * Math.min(1, dt * (ruhig ? 60 : 3.2));
      b.g.rotation[b.achse] = b.ist;
    });
    if (fahrt) {
      var k = Math.min(1, dt * 3.4);
      kugel.az += (fahrt.az - kugel.az) * k; kugel.el += (fahrt.el - kugel.el) * k;
      setzeKamera();
      if (Math.abs(fahrt.az - kugel.az) < 0.004) fahrt = null;
    } else if (selbst) {
      kugel.az = 0.5 + Math.sin(t / 2600) * 0.3; setzeKamera();
    } else { steuer.update(); }
    renderer.render(scene, cam);
  }
  baue();
  requestAnimationFrame(bild);

  window.Fenster3D = {
    setze: function (o) {
      var neu = o.art && o.art !== zustand.art;
      if (o.art) zustand.art = o.art;
      if (o.farbe) zustand.farbe = o.farbe;
      if (neu) baue(); else faerbe();
    },
    ansicht: function (seite) {
      selbst = false;
      var p = new T.Vector3().subVectors(cam.position, MITTE);
      kugel.d = p.length(); kugel.az = Math.atan2(p.x, p.z); kugel.el = Math.asin(p.y / kugel.d);
      var ziel = seite === 'innen' ? Math.PI - 0.55 : 0.55;
      while (ziel - kugel.az > Math.PI) ziel -= 2 * Math.PI;
      while (ziel - kugel.az < -Math.PI) ziel += 2 * Math.PI;
      fahrt = { az: ziel, el: 0.12 };
      if (ruhig) { kugel.az = ziel; kugel.el = 0.1; setzeKamera(); fahrt = null; }
    }
  };
})();
