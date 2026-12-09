/* Schauraum · Bühne: Raum, Licht, Kamera (drehen, zoomen auf den Zeiger, verschieben), Themen. Braucht three.js r128 und modell.js. */
(function () {
  'use strict';
  var T = THREE, GRAD = Math.PI / 180;
  function C(h) { return new T.Color(h).convertSRGBToLinear(); }
  function klemm(v, a, b) { return v < a ? a : v > b ? b : v; }
  function mix(a, b, t) { return a + (b - a) * t; }
  function inout(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function wdiff(a, b) { var d = (a - b) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return d; }

  var HEIM = { t: [-1.3, 3.3, 0.5], az: 38, el: 15, r: 5.5 };
  var HEIM_LICHT = { z: [-1.8, 1.5, 1.4], az: 50, el: 44, r: 11.5 };
  /* art: 'hin' läuft vor und zurück, 'bau' baut sich bei jeder Wahl neu auf (Ruhelage = fertig) */
  var THEMEN = [
    { id: 'dach', art: 'hin', dauer: 1.7, sicht: { t: [3.5, 6.9, 2.7], az: 42, el: 30, r: 4.2 }, licht: { z: [3.6, 6.6, 2.4], az: 30, el: 58, r: 4.8 }, anker: [3.4, 6.55, 1.95] },
    { id: 'dachstuhl', art: 'hin', dauer: 2.6, sicht: { t: [-0.2, 5.9, 0], az: 34, el: 36, r: 5.9 }, licht: { z: [0, 6, 0], az: 50, el: 55, r: 7.6 }, anker: [4.98, 7.5, -0.55] },
    { id: 'solar', art: 'hin', dauer: 2.4, sicht: { t: [-2.7, 6.4, 2.3], az: 4, el: 30, r: 3.9 }, licht: { z: [-2.7, 6, 2.4], az: 20, el: 55, r: 4.6 }, anker: [-2.8, 6.25, 2.25] },
    { id: 'fenster', art: 'hin', dauer: 2.4, sicht: { t: [0.9, 2.9, 4.6], az: 36, el: 10, r: 4.6 }, licht: { z: [0.6, 1.6, 4.6], az: 34, el: 27, r: 5.4 }, anker: [-0.6, 1.95, 4.0] },
    { id: 'fassade', art: 'hin', dauer: 1.6, sicht: { t: [1.2, 1.8, 4.6], az: 50, el: 12, r: 2.8 }, licht: { z: [1.1, 1.7, 4.6], az: 62, el: 38, r: 3.3 }, anker: [1.0, 1.2, 4.0] },
    { id: 'carport', art: 'bau', dauer: 3.4, sicht: { t: [-6.9, 1.5, 1.4], az: -44, el: 12, r: 4.8 }, licht: { z: [-6.9, 1.3, 1.2], az: -28, el: 44, r: 5.8 }, anker: [-8.45, 1.2, 3.81] },
    { id: 'boden', art: 'bau', dauer: 4.2, sicht: { t: [3.2, 1.0, 3.2], az: 68, el: 24, r: 5.0 }, licht: { z: [3.2, 0.5, 2.5], az: 78, el: 34, r: 6.0 }, anker: [4.98, 0.43, 2.2] },
    { id: 'bad', art: 'bau', dauer: 3.4, sicht: { t: [3.6, 3.6, -0.8], az: 86, el: 14, r: 4.5 }, licht: { z: [3.4, 3.6, -0.8], az: 82, el: 24, r: 5.0 }, anker: [4.98, 4.7, -2.5] },
    { id: 'schaden', art: 'hin', dauer: 0.7, lebt: true, sicht: { t: [-4.3, 2.5, 4.4], az: -16, el: 8, r: 3.1 }, licht: { z: [-4.5, 2.5, 4.3], az: 8, el: 38, r: 3.6 }, anker: [-5.2, 4.02, 4.62] }
  ];

  window.Schau = function (platz, opt) {
    opt = opt || {};
    var handy = !!opt.handy, ruhig = !!opt.ruhig, HR = opt.heimR || HEIM.r, teller = !ruhig && opt.teller !== false;
    var canvas = document.createElement('canvas'), renderer;
    try { renderer = new T.WebGLRenderer({ canvas: canvas, antialias: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
    platz.appendChild(canvas); canvas.tabIndex = 0; canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'Hausmodell zum Drehen und Zoomen. Die Themen stehen als Knöpfe daneben.');
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, handy ? 1.6 : 1.5));
    renderer.outputEncoding = T.sRGBEncoding; renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.02;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;

    var NEBEL = C('#0d0e10');
    var szene = new T.Scene(); szene.fog = new T.Fog(NEBEL, 52, 135);
    var kuppel = new T.Mesh(new T.SphereGeometry(300, 24, 12), new T.MeshBasicMaterial({ color: NEBEL, side: T.BackSide, fog: false })); szene.add(kuppel);
    var kamera = new T.PerspectiveCamera(25, 1, 0.5, 700);

    // Umgebung: ein dunkler Raum mit einem großen warmen Oberlicht und zwei schwachen Streifen (für weiche Aufhellung und Reflexe)
    (function () {
      var pm = new T.PMREMGenerator(renderer), es = new T.Scene();
      es.add(new T.Mesh(new T.BoxGeometry(90, 60, 90), new T.MeshBasicMaterial({ color: new T.Color(0.012, 0.0125, 0.014), side: T.BackSide })));
      function wanne(w, h, x, y, z, r, g, b) { var m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(r, g, b), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); es.add(m); }
      wanne(30, 18, 8, 26, 12, 3.3, 3.05, 2.75);
      wanne(34, 6, -30, 9, -8, 0.55, 0.65, 0.8);
      wanne(16, 9, 30, 8, -14, 0.4, 0.4, 0.42);
      wanne(46, 4, 0, 4, 36, 0.45, 0.42, 0.38);
      szene.environment = pm.fromScene(es, 0.035).texture; pm.dispose();
    })();

    var modell = window.SchauModell({ aniso: renderer.capabilities.getMaxAnisotropy(), handy: handy });
    szene.add(modell.wurzel);
    var boden = new T.Mesh(new T.PlaneGeometry(600, 600), modell.M.boden); boden.rotation.x = -Math.PI / 2; boden.position.y = -0.972; boden.receiveShadow = true; szene.add(boden);
    modell.M.boden.bumpMap.repeat.set(1 / 1.1, 1 / 1.1);
    modell.materialien.forEach(function (m) { m.userData.env = m.envMapIntensity; });

    var spot = new T.SpotLight(C('#ffecd6'), 3.2, 0, 22 * GRAD, 0.62, 0);
    spot.castShadow = true; spot.shadow.mapSize.set(handy ? 1024 : 2048, handy ? 1024 : 2048); spot.shadow.bias = -0.0002; spot.shadow.normalBias = 0.035; spot.shadow.camera.near = 12; spot.shadow.camera.far = 70;
    szene.add(spot, spot.target);
    var kante = new T.DirectionalLight(C('#b4c4dc'), 0.3); kante.position.set(-0.7, 0.55, -0.8); szene.add(kante);
    var himmel = new T.HemisphereLight(C('#c9d2de'), C('#2a2521'), 0.1); szene.add(himmel);

    /* ---------- Zustand ---------- */
    var B = 1, H = 1, rahmen = { cx: 0.5, cy: 0.5, rw: 0.9, rh: 0.8 }, dMax = 40, dMin = 2.4;
    var heimT = new T.Vector3().fromArray(HEIM.t);
    var soll = { az: HEIM.az * GRAD, el: HEIM.el * GRAD, d: 40, t: heimT.clone() }, ist = { az: (HEIM.az + 26) * GRAD, el: (HEIM.el + 5) * GRAD, d: 40, t: heimT.clone() };
    var L = { x: HEIM_LICHT.z[0], y: HEIM_LICHT.z[1], z: HEIM_LICHT.z[2], az: HEIM_LICHT.az * GRAD, el: HEIM_LICHT.el * GRAD, r: HEIM_LICHT.r, d: 1 };
    var werte = {}, laeufe = [], flug = null, lichtflug = null, aktiv = null, muss = true, schattenNeu = 2, raf = 0, letzte = 0, sichtbar = true, bedient = false, zeit = 0;
    THEMEN.forEach(function (th) { werte[th.id] = { v: th.art === 'bau' ? 1 : 0, z: th.art === 'bau' ? 1 : 0, warte: 0, th: th }; });

    function abstand(r) { var th = Math.tan(kamera.fov * GRAD / 2), tv = th * rahmen.rh, tw = th * (B / H) * rahmen.rw; return r / Math.sin(Math.atan(Math.min(tv, tw))); }
    function groesse() {
      var b = platz.clientWidth, h = platz.clientHeight; if (!b || !h) return;
      var alt = dMax, warRaus = soll.d >= dMax * 0.995; B = b; H = h; renderer.setSize(B, H, false);
      rahmen = opt.rahmen ? opt.rahmen(B, H) : rahmen;
      kamera.setViewOffset(B, H, B * (0.5 - rahmen.cx), H * (0.5 - rahmen.cy), B, H); kamera.updateProjectionMatrix();
      dMax = abstand(HR); dMin = Math.min(6, dMax * 0.3);
      if (warRaus || !alt) soll.d = dMax; else soll.d = klemm(soll.d * dMax / alt, dMin, dMax);
      muss = true; weck();
    }
    function kameraSetzen() {
      var ce = Math.cos(ist.el); kamera.position.set(ist.t.x + ist.d * Math.sin(ist.az) * ce, ist.t.y + ist.d * Math.sin(ist.el), ist.t.z + ist.d * Math.cos(ist.az) * ce);
      kamera.lookAt(ist.t); kamera.updateMatrixWorld();
    }
    function lichtSetzen() {
      var ce = Math.cos(L.el), dist = 34; spot.target.position.set(L.x, L.y, L.z); spot.position.set(L.x + dist * Math.sin(L.az) * ce, L.y + dist * Math.sin(L.el), L.z + dist * Math.cos(L.az) * ce);
      spot.angle = Math.atan(L.r / dist); spot.intensity = mix(3.2, 3.6, L.d) * (opt.einblenden != null ? opt.einblenden : 1); spot.penumbra = mix(0.62, 0.8, L.d);
      var e = mix(1, 0.42, L.d); modell.materialien.forEach(function (m) { m.envMapIntensity = m.userData.env * e; });
      kante.intensity = mix(0.3, 0.12, L.d); himmel.intensity = mix(0.1, 0.04, L.d);
      if (modell.teile.schild) modell.teile.schild.material.opacity = mix(0.42, 0.12, L.d);
      spot.target.updateMatrixWorld(); schattenNeu = 2; muss = true;
    }
    function lichtOrt() { var ce = Math.cos(L.el), dist = 34; spot.position.set(L.x + dist * Math.sin(L.az) * ce, L.y + dist * Math.sin(L.el), L.z + dist * Math.cos(L.az) * ce); }
    function lichtZu(z, dunkel, dauer) {
      var a = { x: L.x, y: L.y, z: L.z, az: L.az, el: L.el, r: L.r, d: L.d }, b = { x: z.z[0], y: z.z[1], z: z.z[2], az: z.az * GRAD, el: z.el * GRAD, r: z.r, d: dunkel }, daz = wdiff(b.az, a.az);
      if (ruhig) { L = b; lichtSetzen(); return; }
      lichtflug = { t0: performance.now(), dauer: dauer * 1000, fn: function (p) { var e = inout(p); L.x = mix(a.x, b.x, e); L.y = mix(a.y, b.y, e); L.z = mix(a.z, b.z, e); L.az = a.az + daz * e; L.el = mix(a.el, b.el, e); L.r = mix(a.r, b.r, e); L.d = mix(a.d, b.d, e); lichtSetzen(); } }; weck();
    }
    function fliege(z, dauer) {
      var a = { az: soll.az, el: soll.el, d: soll.d, t: soll.t.clone() }, zt = new T.Vector3().fromArray(z.t), zaz = z.az * GRAD, zel = z.el * GRAD, zd = klemm(z.d != null ? z.d : abstand(z.r), dMin, dMax), daz = wdiff(zaz, a.az);
      if (ruhig) { soll.az = ist.az = zaz; soll.el = ist.el = zel; soll.d = ist.d = zd; soll.t.copy(zt); ist.t.copy(zt); muss = true; weck(); return; }
      flug = { t0: performance.now(), dauer: dauer * 1000, fn: function (p) { var e = inout(p); soll.az = a.az + daz * e; soll.el = mix(a.el, zel, e); soll.d = mix(a.d, zd, e); soll.t.lerpVectors(a.t, zt, e); } }; weck();
    }

    /* ---------- Grenzen ---------- */
    function imHaus(p) {
      if (p.x > -5.6 && p.x < 5.7 && Math.abs(p.z) < 4.95 && p.y < modell.YR(p.z) + 0.7) return true;
      if (p.x > -9.0 && p.x < -5.0 && p.z > -2.7 && p.z < 4.4 && p.y < 3.0) return true;
      return false;
    }
    var kp = new T.Vector3();
    function begrenze() {
      soll.el = klemm(soll.el, 3 * GRAD, 84 * GRAD); soll.d = klemm(soll.d, dMin, dMax);
      var r = (soll.d - dMin) / Math.max(0.001, dMax - dMin), k = 1 - r * r * r, bx = 9.5 * k, by = 4.6 * k, bz = 7.5 * k;
      soll.t.x = klemm(soll.t.x, heimT.x - bx, heimT.x + bx); soll.t.y = klemm(soll.t.y, Math.max(0.35, heimT.y - by), heimT.y + by * 1.3); soll.t.z = klemm(soll.t.z, heimT.z - bz, heimT.z + bz);
      for (var i = 0; i < 40; i++) { var ce = Math.cos(soll.el); kp.set(soll.t.x + soll.d * Math.sin(soll.az) * ce, soll.t.y + soll.d * Math.sin(soll.el), soll.t.z + soll.d * Math.cos(soll.az) * ce); if (!imHaus(kp) || soll.d >= dMax) break; soll.d = Math.min(dMax, soll.d + 0.3); }
    }

    /* ---------- Treffer unter dem Zeiger ---------- */
    var strahl = new T.Raycaster(), nd = new T.Vector2(), ebene = new T.Plane(new T.Vector3(0, 1, 0), 0), tp = new T.Vector3();
    function kette(o) { while (o) { if (!o.visible) return false; o = o.parent; } return true; }
    function treffer(cx, cy) {
      var re = canvas.getBoundingClientRect(); nd.set((cx - re.left) / re.width * 2 - 1, -((cy - re.top) / re.height) * 2 + 1); strahl.setFromCamera(nd, kamera);
      var hits = strahl.intersectObject(modell.wurzel, true), i;
      for (i = 0; i < hits.length; i++) if (kette(hits[i].object) && hits[i].object.material && hits[i].object.material.opacity > 0.25) return hits[i].point.clone();
      ebene.constant = 0.25; if (strahl.ray.intersectPlane(ebene, tp) && tp.distanceTo(heimT) < 16) return tp.clone();
      return null;
    }
    function zoomAuf(cx, cy, f, punkt) {
      var d1 = klemm(soll.d * f, dMin, dMax), s = d1 / soll.d; if (Math.abs(s - 1) < 1e-4) return false;
      var h = punkt || (cx != null ? treffer(cx, cy) : null);
      if (h) { soll.t.sub(h).multiplyScalar(s).add(h); }
      soll.d = d1; begrenze(); flug = null; weck(); return true;
    }
    function ganzRaus() { return soll.d >= dMax * 0.995; }
    function anfassen() { teller = false; if (!bedient) { bedient = true; if (opt.beiBedienung) opt.beiBedienung(); } }

    /* ---------- Maus ---------- */
    var zg = null;
    canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    canvas.addEventListener('pointerdown', function (e) {
      teller = false; if (e.pointerType === 'touch') return;
      zg = { x: e.clientX, y: e.clientY, schieb: e.button === 2 || e.button === 1 || e.shiftKey, weg: 0 }; try { canvas.setPointerCapture(e.pointerId); } catch (x) { }
      platz.classList.add('zieht'); flug = null; e.preventDefault(); canvas.focus({ preventScroll: true });
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!zg || e.pointerType === 'touch') return;
      var dx = e.clientX - zg.x, dy = e.clientY - zg.y; zg.x = e.clientX; zg.y = e.clientY; zg.weg += Math.abs(dx) + Math.abs(dy);
      if (zg.schieb) schiebe(dx, dy); else { soll.az -= dx * 0.0052; soll.el += dy * 0.004; }
      begrenze(); anfassen(); weck();
    });
    function los(e) { if (!zg) return; zg = null; platz.classList.remove('zieht'); }
    canvas.addEventListener('pointerup', los); canvas.addEventListener('pointercancel', los);
    var rv = new T.Vector3(), uv3 = new T.Vector3();
    function schiebe(dx, dy) {
      var m = soll.d * 2 * Math.tan(kamera.fov * GRAD / 2) / H; rv.setFromMatrixColumn(kamera.matrixWorld, 0); uv3.setFromMatrixColumn(kamera.matrixWorld, 1);
      soll.t.addScaledVector(rv, -dx * m).addScaledVector(uv3, dy * m);
    }
    canvas.addEventListener('wheel', function (e) {
      var rein = e.deltaY < 0; teller = false;
      if (ganzRaus() && (!rein || window.scrollY > 24)) return;      // ganz herausgezoomt: das Mausrad gehört der Seite
      e.preventDefault(); var dy = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
      zoomAuf(e.clientX, e.clientY, Math.exp(klemm(dy, -240, 240) * 0.0024)); anfassen(); if (opt.beiZoom) opt.beiZoom();
    }, { passive: false });
    canvas.addEventListener('dblclick', function (e) { var h = treffer(e.clientX, e.clientY); if (!h) return; var d1 = Math.max(dMin, soll.d * 0.5); fliege({ t: h.toArray(), az: soll.az / GRAD, el: soll.el / GRAD, d: d1 }, 0.7); anfassen(); if (opt.beiZoom) opt.beiZoom(); });
    canvas.addEventListener('keydown', function (e) {
      var k = e.key; if (k === 'ArrowLeft' || k === 'ArrowRight') { soll.az += k === 'ArrowLeft' ? 0.14 : -0.14; } else if (k === 'ArrowUp' || k === 'ArrowDown') { soll.el += k === 'ArrowUp' ? 0.08 : -0.08; } else if (k === '+' || k === '=') { zoomAuf(null, null, 0.75); } else if (k === '-') { zoomAuf(null, null, 1 / 0.75); } else return;
      e.preventDefault(); begrenze(); anfassen(); weck();
    });

    /* ---------- Finger: einer waagerecht dreht, senkrecht scrollt die Seite; zwei zoomen und verschieben; Doppeltipp zoomt ---------- */
    var tf = null, letzterTipp = 0, tippX = 0, tippY = 0;
    function mitte(ts) { return { x: (ts[0].clientX + ts[1].clientX) / 2, y: (ts[0].clientY + ts[1].clientY) / 2, a: Math.hypot(ts[0].clientX - ts[1].clientX, ts[0].clientY - ts[1].clientY) }; }
    canvas.addEventListener('touchstart', function (e) {
      teller = false;
      if (e.touches.length === 2) { var m = mitte(e.touches); tf = { art: 'zwei', x: m.x, y: m.y, a: m.a, punkt: treffer(m.x, m.y) }; flug = null; e.preventDefault(); }
      else if (e.touches.length === 1) tf = { art: '?', x: e.touches[0].clientX, y: e.touches[0].clientY, x0: e.touches[0].clientX, y0: e.touches[0].clientY, t0: performance.now() };
    }, { passive: false });
    canvas.addEventListener('touchmove', function (e) {
      if (!tf) return;
      if (tf.art === 'zwei' && e.touches.length === 2) {
        e.preventDefault(); var m = mitte(e.touches); if (tf.a > 0 && m.a > 0) zoomAuf(null, null, tf.a / m.a, tf.punkt); schiebe(m.x - tf.x, m.y - tf.y); tf.x = m.x; tf.y = m.y; tf.a = m.a; begrenze(); anfassen(); weck(); if (opt.beiZoom) opt.beiZoom(); return;
      }
      if (e.touches.length !== 1) return;
      var x = e.touches[0].clientX, y = e.touches[0].clientY;
      if (tf.art === '?') { var ax = Math.abs(x - tf.x0), ay = Math.abs(y - tf.y0); if (ax < 7 && ay < 7) return; tf.art = ax > ay * 1.1 ? 'dreh' : 'seite'; if (tf.art === 'dreh') flug = null; }
      if (tf.art === 'dreh') { if (e.cancelable) e.preventDefault(); soll.az -= (x - tf.x) * 0.0075; tf.x = x; tf.y = y; begrenze(); anfassen(); weck(); }
    }, { passive: false });
    canvas.addEventListener('touchend', function (e) {
      if (tf && tf.art === '?' && e.touches.length === 0 && performance.now() - tf.t0 < 320) {
        var jetzt = performance.now();
        if (jetzt - letzterTipp < 340 && Math.hypot(tf.x0 - tippX, tf.y0 - tippY) < 36) { var h = treffer(tf.x0, tf.y0); if (h) { var raus = soll.d < dMax * 0.45; if (raus) api.heimSicht(); else fliege({ t: h.toArray(), az: soll.az / GRAD, el: soll.el / GRAD, d: Math.max(dMin, soll.d * 0.5) }, 0.7); anfassen(); if (opt.beiZoom) opt.beiZoom(); } letzterTipp = 0; e.preventDefault(); }
        else { letzterTipp = jetzt; tippX = tf.x0; tippY = tf.y0; }
      }
      if (e.touches.length === 0) tf = null; else if (e.touches.length === 1) tf = { art: 'seite', x: e.touches[0].clientX, y: e.touches[0].clientY, x0: 0, y0: 0, t0: 0 };
    }, { passive: false });
    canvas.addEventListener('touchcancel', function () { tf = null; });

    /* ---------- Schleife: zeichnet nur, wenn sich etwas bewegt ---------- */
    function weck() { if (!raf && sichtbar) raf = requestAnimationFrame(bild); }
    function bild(jetzt) {
      raf = 0; var dt = Math.min(0.05, Math.max(0.001, (jetzt - letzte) / 1000)); letzte = jetzt; zeit += dt; var lebt = false, i;
      [['f', flug], ['l', lichtflug]].forEach(function (q) { var f = q[1]; if (!f) return; var p = klemm((jetzt - f.t0) / f.dauer, 0, 1); f.fn(p); if (p >= 1) { if (q[0] === 'f') flug = null; else lichtflug = null; } lebt = true; muss = true; });
      for (i = laeufe.length - 1; i >= 0; i--) { var la = laeufe[i], p = klemm((jetzt - la.t0) / la.dauer, 0, 1); if (p >= 0) la.fn(p); if (p >= 1) laeufe.splice(i, 1); lebt = true; muss = true; }
      Object.keys(werte).forEach(function (k) {
        var w = werte[k];
        if (w.warte > 0) { w.warte -= dt; lebt = true; return; }
        if (w.v !== w.z) { var schritt = dt / w.th.dauer * (w.z < w.v ? 1.5 : 1); w.v = w.z > w.v ? Math.min(w.z, w.v + schritt) : Math.max(w.z, w.v - schritt); modell.anim[k](w.v, zeit); schattenNeu = 2; muss = true; lebt = true; }
        else if (w.th.lebt && w.v > 0) { modell.anim[k](w.v, zeit); schattenNeu = 1; muss = true; lebt = true; }
      });
      if (teller) { if (!aktiv && !flug) { var tw = dt * Math.PI * 2 / 90; soll.az += tw; ist.az += tw; L.az += tw; lichtOrt(); if (schattenNeu < 1) schattenNeu = 1; muss = true; } lebt = true; }   // Drehteller bis zur ersten Bedienung
      var k2 = ruhig ? 1 : 1 - Math.exp(-dt * 9), daz = wdiff(soll.az, ist.az), del = soll.el - ist.el, dd = soll.d - ist.d, dtv = ist.t.distanceTo(soll.t);
      if (Math.abs(daz) > 1e-4 || Math.abs(del) > 1e-4 || Math.abs(dd) > 1e-3 || dtv > 1e-3) { ist.az += daz * k2; ist.el += del * k2; ist.d += dd * k2; ist.t.lerp(soll.t, k2); muss = true; lebt = true; }
      else if (muss) { ist.az = soll.az; ist.el = soll.el; ist.d = soll.d; ist.t.copy(soll.t); }
      if (muss) {
        kameraSetzen(); modell.M.putz.bumpScale = mix(0.0032, 0.0012, klemm((dMax * 0.6 - ist.d) / Math.max(0.001, dMax * 0.6 - dMin), 0, 1)); if (schattenNeu > 0) { renderer.shadowMap.needsUpdate = true; schattenNeu--; if (schattenNeu > 0) lebt = true; }
        renderer.render(szene, kamera); muss = false; if (opt.beiBild) opt.beiBild();
      }
      if (lebt) weck();
    }
    if (window.IntersectionObserver) new IntersectionObserver(function (es) { sichtbar = es[0].isIntersecting; if (sichtbar) { letzte = performance.now(); muss = true; weck(); } }, { rootMargin: '80px' }).observe(platz);
    if (window.ResizeObserver) new ResizeObserver(groesse).observe(platz); else window.addEventListener('resize', groesse);

    /* ---------- Themen ---------- */
    function ruhe(id) { var w = werte[id]; if (!w) return; w.warte = 0; if (w.th.art === 'bau') { w.v = w.z = 1; modell.anim[id](1, zeit); } else { w.z = 0; if (ruhig) { w.v = 0; modell.anim[id](0, zeit); } } schattenNeu = 2; muss = true; }
    var v3 = new T.Vector3();
    var api = {
      themen: THEMEN, modell: modell,
      waehle: function (id) {
        var w = werte[id]; if (!w) return; teller = false; if (aktiv && aktiv !== id) ruhe(aktiv); aktiv = id;
        if (w.th.art === 'bau') { w.v = 0; w.z = 1; w.warte = ruhig ? 0 : 0.75; modell.anim[id](0, zeit); if (ruhig) { w.v = 1; modell.anim[id](1, zeit); } } else { w.z = 1; w.warte = ruhig ? 0 : 0.35; if (ruhig) { w.v = 1; modell.anim[id](1, zeit); } }
        fliege(w.th.sicht, 1.35); lichtZu(w.th.licht, 1, 1.2); schattenNeu = 2; muss = true; weck(); if (opt.beiThema) opt.beiThema(id);
      },
      heim: function () { teller = false; if (aktiv) ruhe(aktiv); aktiv = null; fliege({ t: HEIM.t, az: HEIM.az, el: HEIM.el, d: dMax }, 1.3); lichtZu(HEIM_LICHT, 0, 1.1); weck(); if (opt.beiThema) opt.beiThema(null); },
      heimSicht: function () { fliege({ t: HEIM.t, az: HEIM.az, el: HEIM.el, d: dMax }, 1.1); },
      zoom: function (f) { zoomAuf(null, null, f); anfassen(); if (opt.beiZoom) opt.beiZoom(); },
      aktiv: function () { return aktiv; },
      teller: function () { return teller; },
      sichtbar: function (p, n, g) { return (kamera.position.x - p[0]) * n[0] + (kamera.position.y - p[1]) * n[1] + (kamera.position.z - p[2]) * n[2] > (g || 0) * Math.hypot(kamera.position.x - p[0], kamera.position.y - p[1], kamera.position.z - p[2]); },
      fertig: function (id) { var w = werte[id]; return w && w.v >= 0.98 && w.warte <= 0; },
      ganzRaus: ganzRaus,
      zoomStufe: function () { return 1 - (soll.d - dMin) / Math.max(0.001, dMax - dMin); },
      abstand: function () { return soll.d; },
      punkt: function (p) { v3.set(p[0], p[1], p[2]).project(kamera); return { x: (v3.x * 0.5 + 0.5) * B, y: (-v3.y * 0.5 + 0.5) * H, vorn: v3.z < 1 && v3.z > -1 }; },
      groesse: groesse, neu: function () { muss = true; weck(); },
      foto: function (sicht, b, h) {   // kleines Standbild aus dem Modell (für die Beispiel-Anfrage)
        var merk = { az: ist.az, el: ist.el, d: ist.d, t: ist.t.clone() }, Ld = L.d, c = document.createElement('canvas'); c.width = b; c.height = h;
        ist.az = sicht.az * GRAD; ist.el = sicht.el * GRAD; ist.d = sicht.d; ist.t.fromArray(sicht.t); L.d = 0; lichtSetzen(); kameraSetzen();
        kamera.clearViewOffset(); kamera.aspect = B / H; kamera.updateProjectionMatrix(); renderer.shadowMap.needsUpdate = true; renderer.render(szene, kamera);
        var q = Math.min(canvas.width / b, canvas.height / h), sw = b * q, sh = h * q; c.getContext('2d').drawImage(canvas, (canvas.width - sw) / 2, (canvas.height - sh) / 2, sw, sh, 0, 0, b, h);
        ist.az = merk.az; ist.el = merk.el; ist.d = merk.d; ist.t.copy(merk.t); L.d = Ld; lichtSetzen(); kamera.setViewOffset(B, H, B * (0.5 - rahmen.cx), H * (0.5 - rahmen.cy), B, H); kamera.updateProjectionMatrix(); muss = true; weck();
        return c.toDataURL('image/jpeg', 0.82);
      },
      stopp: function () { cancelAnimationFrame(raf); renderer.dispose(); }
    };

    groesse(); soll.d = dMax; ist.d = ruhig ? dMax : dMax * 1.1; if (ruhig) { ist.az = soll.az; ist.el = soll.el; L.d = 0; }
    lichtSetzen(); kameraSetzen();
    if (!ruhig) lichtZu(HEIM_LICHT, 0, 2.0);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { modell.schildNeu(); muss = true; weck(); });
    letzte = performance.now(); weck();
    return api;
  };
  window.Schau.THEMEN = THEMEN;
})();
