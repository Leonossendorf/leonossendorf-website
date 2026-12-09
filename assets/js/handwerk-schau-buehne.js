/* handwerk-schau-buehne.js: Schauraum-Bühne für die beiden Heros (Raum, Licht, Kamera, Themen, Bedienung). Braucht three.js r128 und
   handwerk-schau-modell.js. Helfer H, Neubau 09.12.2026, aus dem gewählten Entwurf ci-schau/schau.js.

   HWSchau.buehne(platz, opt) -> api oder null (kein WebGL)
     opt.themen      [{ id, art: 'hin'|'bau', dauer, anim (Name in modell.anim, Standard = id, false = keine), lebt, sicht, licht, zonen: [...] }]
     opt.heim        { t, az, el, r }   opt.heimLicht { z, az, el, r }   opt.heimR (anderer Radius, z. B. am Handy)
     opt.rahmen(B,H) wo das Modell in der Fläche steht: { cx, cy, rw, rh } (Anteile)
     opt.handy, opt.ruhig, opt.label
     opt.beiBild(), opt.beiThema(id|null, quelle), opt.beiBedienung(), opt.beiUeber(id|null, x, y), opt.beiZoom()

   Bedienung (Leons Kritik vom 09.12.: niemand darf eingesperrt sein):
   - Ein Thema sperrt nichts: Drehen, Zoomen, Verschieben gehen immer. Heraus: neben das Haus klicken, weit herauszoomen, api.heim().
   - Bauteile sind anklickbar (modell.zone), mit Zeigelicht und Hand-Zeiger beim Überfahren. Klick = unter 6 px Weg, sonst Ziehen.
   - Mausrad: zoomt nur, wenn die Seite ganz oben steht UND der Zeiger über dem Modell ist. Ist die Seite auch nur etwas gescrollt,
     gehört das Rad der Seite. Ganz herausgezoomt scrollt Rad nach unten die Seite. Eine laufende Scroll-Bewegung zoomt nie.
   - Finger: einer waagerecht dreht, senkrecht scrollt immer die Seite; zwei zoomen und verschieben; Tippen wählt.
   - Gezeichnet wird nur bei Bewegung und nur, solange die Bühne im Bild ist. */
(function () {
  'use strict';
  var T = window.THREE, GRAD = Math.PI / 180;
  var HWSchau = window.HWSchau = window.HWSchau || {};
  function C(h) { return new T.Color(h).convertSRGBToLinear(); }
  function klemm(v, a, b) { return v < a ? a : v > b ? b : v; }
  function mix(a, b, t) { return a + (b - a) * t; }
  function inout(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function wdiff(a, b) { var d = (a - b) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return d; }

  /* Der Raum: dunkel, ein großes warmes Oberlicht, drei schwache Streifen. Auch die Planer-Bühne (HW3D) nutzt dieselbe Umgebung. */
  HWSchau.raumlicht = function (renderer) {
    var pm = new T.PMREMGenerator(renderer), es = new T.Scene(), geo = [], mat = [];
    function dazu(g, m, x, y, z) { var me = new T.Mesh(g, m); geo.push(g); mat.push(m); if (x != null) { me.position.set(x, y, z); me.lookAt(0, 0, 0); } es.add(me); }
    dazu(new T.BoxGeometry(90, 60, 90), new T.MeshBasicMaterial({ color: new T.Color(0.012, 0.0125, 0.014), side: T.BackSide }));
    function wanne(w, h, x, y, z, r, g, b) { dazu(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(r, g, b), side: T.DoubleSide }), x, y, z); }
    wanne(30, 18, 8, 26, 12, 3.3, 3.05, 2.75);
    wanne(34, 6, -30, 9, -8, 0.55, 0.65, 0.8);
    wanne(16, 9, 30, 8, -14, 0.4, 0.4, 0.42);
    wanne(46, 4, 0, 4, 36, 0.45, 0.42, 0.38);
    var tex = pm.fromScene(es, 0.035).texture; pm.dispose();
    geo.forEach(function (g) { g.dispose(); }); mat.forEach(function (m) { m.dispose(); });
    return tex;
  };

  HWSchau.buehne = function (platz, opt) {
    opt = opt || {};
    var THEMEN = opt.themen || [], HEIM = opt.heim, HEIM_LICHT = opt.heimLicht;
    var handy = !!opt.handy, ruhig = !!opt.ruhig, HR = opt.heimR || HEIM.r, teller = !ruhig && opt.teller !== false;
    var canvas = document.createElement('canvas'), renderer;
    // Erst selbst nach der Zeichenfläche fragen: Gibt es kein WebGL, bleibt es still (kein Fehler in der Konsole) und die Seite zeigt das Standbild
    var gl = null, wunsch = { alpha: false, depth: true, stencil: true, antialias: true, premultipliedAlpha: true, preserveDrawingBuffer: false, powerPreference: 'high-performance' };
    try { gl = canvas.getContext('webgl2', wunsch) || canvas.getContext('webgl', wunsch) || canvas.getContext('experimental-webgl', wunsch); } catch (e) { gl = null; }
    if (!gl) return null;
    try { renderer = new T.WebGLRenderer({ canvas: canvas, context: gl, antialias: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
    platz.appendChild(canvas); canvas.tabIndex = 0; canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', opt.label || 'Hausmodell zum Drehen und Zoomen. Die Themen stehen als Knöpfe daneben.');
    renderer.outputEncoding = T.sRGBEncoding; renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.02;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;

    var NEBEL = C('#0d0e10');
    var szene = new T.Scene(); szene.fog = new T.Fog(NEBEL, 52, 135);
    var kuppel = new T.Mesh(new T.SphereGeometry(300, 24, 12), new T.MeshBasicMaterial({ color: NEBEL, side: T.BackSide, fog: false })); szene.add(kuppel);
    var kamera = new T.PerspectiveCamera(25, 1, 0.5, 700);
    szene.environment = HWSchau.raumlicht(renderer);

    var modell = HWSchau.modell({ aniso: Math.min(renderer.capabilities.getMaxAnisotropy(), handy ? 4 : 16), handy: handy });
    szene.add(modell.wurzel);
    var boden = new T.Mesh(new T.PlaneGeometry(600, 600), modell.M.boden); boden.rotation.x = -Math.PI / 2; boden.position.y = -0.972; boden.receiveShadow = true; szene.add(boden);
    modell.M.boden.bumpMap.repeat.set(1 / 1.1, 1 / 1.1);
    modell.materialien.forEach(function (m) { m.userData.env = m.envMapIntensity; });

    var sm = handy ? 1024 : 2048;
    var spot = new T.SpotLight(C('#ffecd6'), 3.2, 0, 22 * GRAD, 0.62, 0);
    spot.castShadow = true; spot.shadow.mapSize.set(sm, sm); spot.shadow.bias = -0.0002; spot.shadow.normalBias = 0.035; spot.shadow.camera.near = 12; spot.shadow.camera.far = 70;
    szene.add(spot, spot.target);
    var kante = new T.DirectionalLight(C('#b4c4dc'), 0.3); kante.position.set(-0.7, 0.55, -0.8); szene.add(kante);
    var himmel = new T.HemisphereLight(C('#c9d2de'), C('#2a2521'), 0.1); szene.add(himmel);
    /* Zeigelicht: ein zweiter, enger Lichtkegel auf dem Bauteil unter dem Zeiger (Hervorhebung beim Überfahren), ohne Schatten */
    var zeig = new T.SpotLight(C('#ffd9ae'), 0, 0, 8 * GRAD, 0.95, 0); zeig.castShadow = false; szene.add(zeig, zeig.target);
    var zeigSoll = 0, zeigIst = 0, zeigR = 2;

    /* ---------- Zustand ---------- */
    var B = 1, H = 1, rahmen = { cx: 0.5, cy: 0.5, rw: 0.9, rh: 0.8 }, dMax = 40, dMin = 2.4;
    var heimT = new T.Vector3().fromArray(HEIM.t), HEIM_REL = (HEIM_LICHT.az - HEIM.az) * GRAD;
    var soll = { az: HEIM.az * GRAD, el: HEIM.el * GRAD, d: 40, t: heimT.clone() }, ist = { az: (HEIM.az + 26) * GRAD, el: (HEIM.el + 5) * GRAD, d: 40, t: heimT.clone() };
    /* Licht: rel = Winkel zur Kamera. Das Licht geht beim Drehen mit (wie auf einem Drehteller), die Rückseite bleibt nie dunkel. */
    var L = { x: HEIM_LICHT.z[0], y: HEIM_LICHT.z[1], z: HEIM_LICHT.z[2], rel: HEIM_REL, el: HEIM_LICHT.el * GRAD, r: HEIM_LICHT.r, d: 1 }, lichtAz = null;
    var werte = {}, flug = null, lichtflug = null, aktiv = null, bereit = false, muss = true, schattenNeu = 2, raf = 0, letzte = 0, sichtbar = true, bedient = false, zeit = 0, tot = false;
    var zonenThema = {}, nachId = {};
    THEMEN.forEach(function (th) {
      nachId[th.id] = th; (th.zonen || []).forEach(function (z) { zonenThema[z] = th.id; });
      werte[th.id] = { v: th.art === 'bau' ? 1 : 0, z: th.art === 'bau' ? 1 : 0, warte: 0, th: th, fn: th.anim === false ? null : modell.anim[th.anim || th.id] };
    });
    function animiere(w, v) { if (w.fn) w.fn(v, zeit); }

    function abstand(r) { var th = Math.tan(kamera.fov * GRAD / 2), tv = th * rahmen.rh, tw = th * (B / H) * rahmen.rw; return r / Math.sin(Math.atan(Math.min(tv, tw))); }
    function groesse() {
      var b = platz.clientWidth, h = platz.clientHeight; if (!b || !h || tot) return;
      var alt = dMax, warRaus = soll.d >= dMax * 0.995; B = b; H = h;
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt((handy ? 1.5e6 : 3.4e6) / (B * H)));   // Auflösung deckeln (Handy stärker)
      renderer.setPixelRatio(Math.max(0.75, dpr)); renderer.setSize(B, H, false);
      rahmen = opt.rahmen ? opt.rahmen(B, H) : rahmen;
      kamera.setViewOffset(B, H, B * (0.5 - rahmen.cx), H * (0.5 - rahmen.cy), B, H); kamera.updateProjectionMatrix();
      dMax = abstand(HR); dMin = Math.min(6, dMax * 0.3);
      if (warRaus || !alt) soll.d = dMax; else soll.d = klemm(soll.d * dMax / alt, dMin, dMax);
      muss = true; if (bereit && sichtbar) { if (raf) { cancelAnimationFrame(raf); raf = 0; } bild(performance.now()); } else weck();   // sofort neu zeichnen: kein leeres Bild beim Größenwechsel
    }
    function kameraSetzen() {
      var ce = Math.cos(ist.el); kamera.position.set(ist.t.x + ist.d * Math.sin(ist.az) * ce, ist.t.y + ist.d * Math.sin(ist.el), ist.t.z + ist.d * Math.cos(ist.az) * ce);
      kamera.lookAt(ist.t); kamera.updateMatrixWorld();
    }
    function lichtOrt() {
      var az = ist.az + L.rel, ce = Math.cos(L.el), dist = 34; lichtAz = az;
      spot.position.set(L.x + dist * Math.sin(az) * ce, L.y + dist * Math.sin(L.el), L.z + dist * Math.cos(az) * ce);
    }
    function lichtSetzen() {
      var dist = 34; spot.target.position.set(L.x, L.y, L.z); lichtOrt();
      spot.angle = Math.atan(L.r / dist); spot.intensity = mix(3.2, 3.6, L.d); spot.penumbra = mix(0.62, 0.8, L.d);
      var e = mix(1, 0.42, L.d); modell.materialien.forEach(function (m) { m.envMapIntensity = m.userData.env * e; });
      kante.intensity = mix(0.3, 0.12, L.d); himmel.intensity = mix(0.1, 0.04, L.d);
      if (modell.teile.schild) modell.teile.schild.material.opacity = mix(0.42, 0.12, L.d);
      spot.target.updateMatrixWorld(); schattenNeu = 2; muss = true;
    }
    function lichtZu(z, rel, dunkel, dauer) {
      var a = { x: L.x, y: L.y, z: L.z, rel: L.rel, el: L.el, r: L.r, d: L.d }, b = { x: z.z[0], y: z.z[1], z: z.z[2], rel: rel, el: z.el * GRAD, r: z.r, d: dunkel }, drel = wdiff(b.rel, a.rel);
      if (ruhig) { L = b; lichtflug = null; lichtSetzen(); return; }
      lichtflug = { t0: performance.now(), dauer: dauer * 1000, fn: function (p) { var e = inout(p); L.x = mix(a.x, b.x, e); L.y = mix(a.y, b.y, e); L.z = mix(a.z, b.z, e); L.rel = a.rel + drel * e; L.el = mix(a.el, b.el, e); L.r = mix(a.r, b.r, e); L.d = mix(a.d, b.d, e); lichtSetzen(); } }; weck();
    }
    function fliege(z, dauer) {
      var a = { az: soll.az, el: soll.el, d: soll.d, t: soll.t.clone() }, zt = new T.Vector3().fromArray(z.t), zaz = z.az * GRAD, zel = z.el * GRAD, zd = klemm(z.d != null ? z.d : abstand(z.r), dMin, dMax), daz = wdiff(zaz, a.az);
      if (ruhig) { soll.az = ist.az = a.az + daz; soll.el = ist.el = zel; soll.d = ist.d = zd; soll.t.copy(zt); ist.t.copy(zt); flug = null; muss = true; weck(); return; }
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
    /* { punkt, objekt } am Modell; { punkt, objekt: null } auf der Sockelplatte; null daneben */
    function treffer(cx, cy) {
      var re = canvas.getBoundingClientRect(); nd.set((cx - re.left) / re.width * 2 - 1, -((cy - re.top) / re.height) * 2 + 1); strahl.setFromCamera(nd, kamera);
      var hits = strahl.intersectObject(modell.wurzel, true), i, o;
      for (i = 0; i < hits.length; i++) { o = hits[i].object; if (o.isMesh && kette(o) && o.material && o.material.opacity > 0.25) return { punkt: hits[i].point.clone(), objekt: o }; }
      ebene.constant = 0.3; if (strahl.ray.intersectPlane(ebene, tp) && tp.x > -11 && tp.x < 5.8 && tp.z > -7 && tp.z < 9.4) return { punkt: tp.clone(), objekt: null };
      return null;
    }
    function zoneBei(cx, cy) { var h = treffer(cx, cy); return h && h.objekt ? modell.zone(h.punkt, h.objekt) : null; }
    function ganzRaus() { return soll.d >= dMax * 0.995; }
    function zoomAuf(cx, cy, f, punkt) {
      var d1 = klemm(soll.d * f, dMin, dMax), s = d1 / soll.d; if (Math.abs(s - 1) < 1e-4) return false;
      var h = punkt || (cx != null ? (treffer(cx, cy) || {}).punkt : null);
      if (h) { soll.t.sub(h).multiplyScalar(s).add(h); }
      soll.d = d1; begrenze(); flug = null; weck();
      if (aktiv && f > 1 && ganzRaus()) verlasse('zoom', false);   // weit genug herausgezoomt: das Thema ist verlassen
      return true;
    }
    function anfassen() { teller = false; if (!bedient) { bedient = true; if (opt.beiBedienung) opt.beiBedienung(); } }

    /* ---------- Überfahren: Hand-Zeiger und Zeigelicht ---------- */
    var ueber = null, hx = 0, hy = 0, hRaf = 0;
    function ueberSetzen(id, x, y) {
      if (id !== ueber) {
        ueber = id; canvas.style.cursor = id ? 'pointer' : '';
        if (id) { var z = nachId[id].licht; zeig.target.position.set(z.z[0], z.z[1], z.z[2]); zeig.target.updateMatrixWorld(); zeigR = z.r * 0.55; zeigSoll = 1; } else zeigSoll = 0;
        weck();
      }
      if (opt.beiUeber) opt.beiUeber(id, x, y);
    }
    function ueberPruefen() {
      hRaf = 0; if (zg || tot) return;
      var z = zoneBei(hx, hy), id = z ? zonenThema[z] : null; if (id === aktiv) id = null;
      ueberSetzen(id || null, hx, hy);
    }
    canvas.addEventListener('pointerleave', function () { if (hRaf) { cancelAnimationFrame(hRaf); hRaf = 0; } ueberSetzen(null); });

    /* ---------- Klick oder Tipp: Bauteil wählt das Thema, neben dem Haus verlässt es ---------- */
    function klick(cx, cy) {
      var h = treffer(cx, cy), z = h && h.objekt ? modell.zone(h.punkt, h.objekt) : null, id = z ? zonenThema[z] : null;
      anfassen();
      if (id && id !== aktiv) api.waehle(id, 'modell');
      else if (!z && aktiv) api.heim('daneben');
      ueberSetzen(null);
    }

    /* ---------- Maus ---------- */
    var zg = null;
    canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    canvas.addEventListener('pointerdown', function (e) {
      teller = false; if (e.pointerType === 'touch') return;
      zg = { x: e.clientX, y: e.clientY, schieb: e.button === 2 || e.button === 1 || e.shiftKey, weg: 0, taste: e.button, t0: performance.now() }; try { canvas.setPointerCapture(e.pointerId); } catch (x) { }
      e.preventDefault(); canvas.classList.add('hw-h-maus'); canvas.focus({ preventScroll: true });   // Fokus per Maus: ohne Rahmen (nur die Tastatur zeigt ihn)
    });
    canvas.addEventListener('blur', function () { canvas.classList.remove('hw-h-maus'); });
    canvas.addEventListener('keydown', function () { canvas.classList.remove('hw-h-maus'); });
    canvas.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      if (!zg) { if (e.pointerType === 'mouse') { hx = e.clientX; hy = e.clientY; if (!hRaf) hRaf = requestAnimationFrame(ueberPruefen); } return; }
      var dx = e.clientX - zg.x, dy = e.clientY - zg.y; zg.x = e.clientX; zg.y = e.clientY; zg.weg += Math.abs(dx) + Math.abs(dy);
      if (zg.weg < 6) return;                                                   // noch ein Klick, kein Ziehen
      if (!zg.zieht) { zg.zieht = true; platz.classList.add('hw-schau-zieht'); flug = null; ueberSetzen(null); }
      if (zg.schieb) schiebe(dx, dy); else { soll.az -= dx * 0.0052; soll.el += dy * 0.004; }
      begrenze(); anfassen(); weck();
    });
    function los(e) {
      if (!zg) return; var z = zg; zg = null; platz.classList.remove('hw-schau-zieht');
      if (e.type === 'pointerup' && !z.zieht && z.taste === 0 && performance.now() - z.t0 < 700) klick(e.clientX, e.clientY);
    }
    canvas.addEventListener('pointerup', los); canvas.addEventListener('pointercancel', los);
    var rv = new T.Vector3(), uv3 = new T.Vector3();
    function schiebe(dx, dy) {
      var m = soll.d * 2 * Math.tan(kamera.fov * GRAD / 2) / H; rv.setFromMatrixColumn(kamera.matrixWorld, 0); uv3.setFromMatrixColumn(kamera.matrixWorld, 1);
      soll.t.addScaledVector(rv, -dx * m).addScaledVector(uv3, dy * m);
    }
    /* Mausrad. Regel: Die Seite wird nie festgehalten. */
    var radSeite = -1e9, grenzZeit = -1e9;
    function seiteOben() { return (window.pageYOffset || document.documentElement.scrollTop || 0) <= 1; }
    canvas.addEventListener('wheel', function (e) {
      var jetzt = performance.now(), rein = e.deltaY < 0;
      if (e.ctrlKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (ganzRaus() && !rein && seiteOben() && jetzt - grenzZeit < 380) { e.preventDefault(); return; }   // gerade erst an der Grenze angekommen: kurzer Halt, dann scrollt die Seite
      if (!seiteOben() || jetzt - radSeite < 280 || (ganzRaus() && !rein) || !treffer(e.clientX, e.clientY)) { radSeite = jetzt; return; }   // gehört der Seite
      e.preventDefault(); teller = false; var dy = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
      zoomAuf(e.clientX, e.clientY, Math.exp(klemm(dy, -240, 240) * 0.0024)); anfassen(); if (opt.beiZoom) opt.beiZoom();
      if (ganzRaus() && !rein) grenzZeit = jetzt;
    }, { passive: false });
    canvas.addEventListener('dblclick', function (e) { var h = treffer(e.clientX, e.clientY); if (!h) return; var d1 = Math.max(dMin, soll.d * 0.5); fliege({ t: h.punkt.toArray(), az: soll.az / GRAD, el: soll.el / GRAD, d: d1 }, 0.7); anfassen(); if (opt.beiZoom) opt.beiZoom(); });
    canvas.addEventListener('keydown', function (e) {
      var k = e.key;
      if (k === 'ArrowLeft' || k === 'ArrowRight') { soll.az += k === 'ArrowLeft' ? 0.14 : -0.14; }
      else if (k === 'ArrowUp' || k === 'ArrowDown') { soll.el += k === 'ArrowUp' ? 0.08 : -0.08; }
      else if (k === '+' || k === '=') { zoomAuf(null, null, 0.75); }
      else if (k === '-') { api.zoom(1 / 0.75); }
      else if (k === 'Home' || k === '0') { api.heim('taste'); }
      else return;
      e.preventDefault(); flug = k === 'Home' || k === '0' ? flug : null; begrenze(); anfassen(); weck();
    });

    /* ---------- Finger: einer waagerecht dreht, senkrecht scrollt die Seite; zwei zoomen und verschieben; Tippen wählt ---------- */
    var tf = null;
    function mitte(ts) { return { x: (ts[0].clientX + ts[1].clientX) / 2, y: (ts[0].clientY + ts[1].clientY) / 2, a: Math.hypot(ts[0].clientX - ts[1].clientX, ts[0].clientY - ts[1].clientY) }; }
    canvas.addEventListener('touchstart', function (e) {
      teller = false;
      if (e.touches.length === 2) { var m = mitte(e.touches); tf = { art: 'zwei', x: m.x, y: m.y, a: m.a, punkt: (treffer(m.x, m.y) || {}).punkt }; flug = null; e.preventDefault(); }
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
      if (tf && tf.art === '?' && e.touches.length === 0 && performance.now() - tf.t0 < 450) { klick(tf.x0, tf.y0); if (e.cancelable) e.preventDefault(); }
      if (e.touches.length === 0) tf = null; else if (e.touches.length === 1) tf = { art: 'seite', x: e.touches[0].clientX, y: e.touches[0].clientY, x0: 0, y0: 0, t0: 0 };
    }, { passive: false });
    canvas.addEventListener('touchcancel', function () { tf = null; });

    /* ---------- Schleife: zeichnet nur, wenn sich etwas bewegt ---------- */
    var bilder = 0;
    function weck() { if (!raf && sichtbar && !tot) raf = requestAnimationFrame(bild); }
    function bild(jetzt) {
      raf = 0; if (tot) return;
      var dt = Math.min(0.05, Math.max(0.001, (jetzt - letzte) / 1000)); letzte = jetzt; zeit += dt; var lebt = false, p;
      if (flug) { p = klemm((jetzt - flug.t0) / flug.dauer, 0, 1); var f = flug; f.fn(p); if (p >= 1 && flug === f) flug = null; lebt = true; muss = true; }
      if (lichtflug) { p = klemm((jetzt - lichtflug.t0) / lichtflug.dauer, 0, 1); var lf = lichtflug; lf.fn(p); if (p >= 1 && lichtflug === lf) lichtflug = null; lebt = true; muss = true; }
      Object.keys(werte).forEach(function (k) {
        var w = werte[k];
        if (w.warte > 0) { w.warte -= dt; lebt = true; return; }
        if (w.v !== w.z) { var schritt = dt / w.th.dauer * (w.z < w.v ? 1.5 : 1); w.v = w.z > w.v ? Math.min(w.z, w.v + schritt) : Math.max(w.z, w.v - schritt); animiere(w, w.v); schattenNeu = 2; muss = true; lebt = true; }
        else if (w.th.lebt && w.v > 0 && !ruhig) { animiere(w, w.v); schattenNeu = 1; muss = true; lebt = true; }
      });
      if (teller) { if (!aktiv && !flug) { var tw = dt * Math.PI * 2 / 90; soll.az += tw; ist.az += tw; muss = true; } lebt = true; }   // Drehteller bis zur ersten Bedienung
      var k2 = ruhig ? 1 : 1 - Math.exp(-dt * 9), daz = wdiff(soll.az, ist.az), del = soll.el - ist.el, dd = soll.d - ist.d, dtv = ist.t.distanceTo(soll.t);
      if (Math.abs(daz) > 1e-4 || Math.abs(del) > 1e-4 || Math.abs(dd) > 1e-3 || dtv > 1e-3) { ist.az += daz * k2; ist.el += del * k2; ist.d += dd * k2; ist.t.lerp(soll.t, k2); muss = true; lebt = true; }
      else if (muss) { ist.az = soll.az; ist.el = soll.el; ist.d = soll.d; ist.t.copy(soll.t); }
      if (Math.abs(zeigSoll - zeigIst) > 0.004) { zeigIst += (zeigSoll - zeigIst) * (ruhig ? 1 : 1 - Math.exp(-dt * 12)); muss = true; lebt = true; } else if (zeigIst !== zeigSoll) { zeigIst = zeigSoll; muss = true; }
      if (muss) {
        kameraSetzen();
        if (lichtAz === null || Math.abs(wdiff(ist.az + L.rel, lichtAz)) > 1e-4) { lichtOrt(); if (schattenNeu < 1) schattenNeu = 1; }   // das Licht geht mit der Kamera mit
        if (zeigIst > 0.002) {
          var za = ist.az + 0.35, zt = zeig.target.position; zeig.position.set(zt.x + 26 * Math.sin(za) * 0.62, zt.y + 26 * 0.78, zt.z + 26 * Math.cos(za) * 0.62);
          zeig.angle = Math.atan(zeigR / 26); zeig.intensity = 2.3 * zeigIst;
        } else zeig.intensity = 0;
        szene.fog.near = Math.max(52, ist.d + 9.5); szene.fog.far = Math.max(135, ist.d + 92.5);   // der Dunst hängt am Abstand: am Handy steht die Kamera weiter weg, das Haus bleibt trotzdem klar
        modell.M.putz.bumpScale = mix(0.0032, 0.0012, klemm((dMax * 0.6 - ist.d) / Math.max(0.001, dMax * 0.6 - dMin), 0, 1));
        if (schattenNeu > 0) { renderer.shadowMap.needsUpdate = true; schattenNeu--; if (schattenNeu > 0) lebt = true; }
        renderer.render(szene, kamera); muss = false; bilder++; if (opt.beiBild) opt.beiBild();
      }
      if (lebt) weck();
    }
    var io = null, ro = null;
    if (window.IntersectionObserver) { io = new IntersectionObserver(function (es) { sichtbar = es[es.length - 1].isIntersecting; if (sichtbar) { letzte = performance.now(); muss = true; weck(); } else if (raf) { cancelAnimationFrame(raf); raf = 0; } }); io.observe(platz); }
    if (window.ResizeObserver) { ro = new ResizeObserver(groesse); ro.observe(platz); } else window.addEventListener('resize', groesse);
    canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); if (raf) { cancelAnimationFrame(raf); raf = 0; } });
    canvas.addEventListener('webglcontextrestored', function () { schattenNeu = 2; muss = true; weck(); });

    /* ---------- Themen ---------- */
    function ruhe(id) { var w = werte[id]; if (!w) return; w.warte = 0; if (w.th.art === 'bau') { w.v = w.z = 1; animiere(w, 1); } else { w.z = 0; if (ruhig) { w.v = 0; animiere(w, 0); } } schattenNeu = 2; muss = true; }
    /* Thema verlassen. sicht = false: Blickrichtung und Zoom bleiben, wie sie sind (nach dem Herauszoomen), sonst Fahrt zur Startansicht. */
    function verlasse(quelle, sicht) {
      teller = false; var war = aktiv; if (aktiv) ruhe(aktiv); aktiv = null;
      if (sicht !== false) fliege({ t: HEIM.t, az: HEIM.az, el: HEIM.el, d: dMax }, 1.2);
      lichtZu(HEIM_LICHT, HEIM_REL, 0, 1.1); weck();
      if (opt.beiThema && (war || sicht !== false)) opt.beiThema(null, quelle || 'api');
    }
    var v3 = new T.Vector3();
    var api = {
      themen: THEMEN, modell: modell, canvas: canvas,
      waehle: function (id, quelle) {
        var w = werte[id]; if (!w) return; teller = false; if (aktiv && aktiv !== id) ruhe(aktiv); aktiv = id;
        if (w.th.art === 'bau') { w.v = 0; w.z = 1; w.warte = ruhig ? 0 : 0.75; animiere(w, 0); if (ruhig) { w.v = 1; animiere(w, 1); } } else { w.z = 1; w.warte = ruhig ? 0 : 0.35; if (ruhig) { w.v = 1; animiere(w, 1); } }
        fliege(w.th.sicht, 1.35); lichtZu(w.th.licht, (w.th.licht.az - w.th.sicht.az) * GRAD, 1, 1.2); schattenNeu = 2; muss = true; weck();
        if (ueber === id) ueberSetzen(null);
        if (opt.beiThema) opt.beiThema(id, quelle || 'api');
      },
      heim: function (quelle) { verlasse(quelle, true); },
      zoom: function (f) { if (f > 1 && aktiv && ganzRaus()) verlasse('zoom', false); else zoomAuf(null, null, f); anfassen(); if (opt.beiZoom) opt.beiZoom(); },
      aktiv: function () { return aktiv; },
      teller: function () { return teller; },
      zuSehen: function (p, n, g) { return (kamera.position.x - p[0]) * n[0] + (kamera.position.y - p[1]) * n[1] + (kamera.position.z - p[2]) * n[2] > (g || 0) * Math.hypot(kamera.position.x - p[0], kamera.position.y - p[1], kamera.position.z - p[2]); },
      fertig: function (id) { var w = werte[id]; return w && w.v >= 0.98 && w.warte <= 0; },
      ganzRaus: ganzRaus,
      zuhause: function () { return !aktiv && ganzRaus() && Math.abs(wdiff(soll.az, HEIM.az * GRAD)) < 0.02 && Math.abs(soll.el - HEIM.el * GRAD) < 0.02; },
      zoomStufe: function () { return 1 - (soll.d - dMin) / Math.max(0.001, dMax - dMin); },
      punkt: function (p) { v3.set(p[0], p[1], p[2]).project(kamera); return { x: (v3.x * 0.5 + 0.5) * B, y: (-v3.y * 0.5 + 0.5) * H, vorn: v3.z < 1 && v3.z > -1 }; },
      zoneBei: zoneBei,
      themaBei: function (cx, cy) { var z = zoneBei(cx, cy); return z ? zonenThema[z] || null : null; },
      groesse: groesse, neu: function () { muss = true; weck(); },
      setzeRuhig: function (r) { ruhig = !!r; if (ruhig) teller = false; muss = true; weck(); },
      stand: function () { return { d: soll.d, dMax: dMax, dMin: dMin, az: soll.az / GRAD, el: soll.el / GRAD, t: soll.t.toArray(), aktiv: aktiv, ueber: ueber, teller: teller, bilder: bilder, sichtbar: sichtbar, pixel: renderer.getPixelRatio(), schatten: sm }; },
      /* Standbild des Modells (für das Bild vor dem Start und ohne 3D): zeichnet einmal und gibt eine Daten-Adresse zurück */
      bildDaten: function (typ, guete, pixel) {
        var alt = renderer.getPixelRatio(), url;
        if (pixel) renderer.setPixelRatio(pixel);
        kameraSetzen(); renderer.shadowMap.needsUpdate = true; renderer.render(szene, kamera); url = canvas.toDataURL(typ || 'image/png', guete);
        if (pixel) { renderer.setPixelRatio(alt); muss = true; weck(); }
        return url;
      },
      stopp: function () {
        tot = true; if (raf) cancelAnimationFrame(raf); raf = 0; if (hRaf) cancelAnimationFrame(hRaf); if (io) io.disconnect(); if (ro) ro.disconnect(); else window.removeEventListener('resize', groesse);
        try { renderer.dispose(); renderer.forceContextLoss(); } catch (e) { } if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
      }
    };

    groesse(); soll.d = dMax; ist.d = ruhig ? dMax : dMax * 1.1; if (ruhig) { ist.az = soll.az; ist.el = soll.el; L.d = 0; }
    lichtSetzen(); kameraSetzen();
    if (!ruhig) lichtZu(HEIM_LICHT, HEIM_REL, 0, 2.0);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (tot) return; modell.schildNeu(); muss = true; weck(); });
    letzte = performance.now(); bereit = true; weck();
    return api;
  };
})();
