/* Blaupause: Bühne. Dieselbe 3D-Szene zweimal mit derselben Kamera: als weiße Planlinien auf Blau und als fertiges Haus.
   Eine runde Maske (die Lupe) zeigt das fertige Haus genau dort, wo der Zeiger ist. Dädalus-Mock 09.12.2026 */
(function () {
  'use strict';
  var T = THREE, RAD = Math.PI / 180, BP = window.BP;

  var VS = [
    'attribute vec3 b; attribute vec2 ecke;',
    'uniform vec2 res; uniform float breite; uniform float eps;',
    'varying float vS; varying float vL;',
    'void main(){',
    '  vec4 va = modelViewMatrix*vec4(position,1.0), vb = modelViewMatrix*vec4(b,1.0);',
    '  va.xyz *= 1.0 - eps/length(va.xyz); vb.xyz *= 1.0 - eps/length(vb.xyz);',
    '  vec4 ca = projectionMatrix*va, cb = projectionMatrix*vb;',
    '  vec2 sa = ca.xy/ca.w*res*0.5, sb = cb.xy/cb.w*res*0.5;',
    '  vec2 d = sb-sa; float l = length(d); d = l>1e-4 ? d/l : vec2(1.0,0.0);',
    '  vec2 n = vec2(-d.y,d.x);',
    '  vec4 c = mix(ca,cb,ecke.x);',
    '  float hw = breite*0.5+1.0;',
    '  c.xy += (n*ecke.y*hw + d*(ecke.x*2.0-1.0)*0.6)/(res*0.5)*c.w;',
    '  gl_Position = c; vS = ecke.y*hw; vL = ecke.x*length(b-position);',
    '}'].join('\n');
  var FS = [
    'uniform vec3 farbe; uniform float deck; uniform float breite; uniform float strich; uniform float luecke;',
    'varying float vS; varying float vL;',
    'void main(){',
    '  float al = 1.0 - smoothstep(breite*0.5-0.5, breite*0.5+0.5, abs(vS));',
    '  if(strich>0.0 && mod(vL, strich+luecke) > strich) discard;',
    '  gl_FragColor = vec4(farbe, al*deck);',
    '}'].join('\n');
  var TVS = 'varying vec3 vN; void main(){ vN = normal; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }';
  var TFS = 'uniform vec3 licht; uniform float staerke; varying vec3 vN; void main(){ vec3 n = normalize(vN); if(!gl_FrontFacing) n = -n; float l = max(dot(n,licht),0.0); float a = (0.03 + 0.13*l)*staerke; gl_FragColor = vec4(vec3(0.86,0.93,1.0)*a, a); }';

  function linienGeo(arr) {
    var n = arr.length / 6, a = new Float32Array(n * 12), b = new Float32Array(n * 12), e = new Float32Array(n * 8), idx = new Uint32Array(n * 6), E = [0, -1, 0, 1, 1, -1, 1, 1];
    for (var i = 0; i < n; i++) {
      for (var k = 0; k < 4; k++) {
        a[i * 12 + k * 3] = arr[i * 6]; a[i * 12 + k * 3 + 1] = arr[i * 6 + 1]; a[i * 12 + k * 3 + 2] = arr[i * 6 + 2];
        b[i * 12 + k * 3] = arr[i * 6 + 3]; b[i * 12 + k * 3 + 1] = arr[i * 6 + 4]; b[i * 12 + k * 3 + 2] = arr[i * 6 + 5];
        e[i * 8 + k * 2] = E[k * 2]; e[i * 8 + k * 2 + 1] = E[k * 2 + 1];
      }
      idx.set([i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 2, i * 4 + 1, i * 4 + 3], i * 6);
    }
    var g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(a, 3)); g.setAttribute('b', new T.BufferAttribute(b, 3)); g.setAttribute('ecke', new T.BufferAttribute(e, 2)); g.setIndex(new T.BufferAttribute(idx, 1));
    return g;
  }

  function himmel(renderer, sonne) {
    var sc = new T.Scene(), g = new T.SphereGeometry(50, 48, 24), p = g.attributes.position, col = new Float32Array(p.count * 3);
    var ho = [0.30, 0.34, 0.41], ze = [0.06, 0.13, 0.34], bo = [0.09, 0.085, 0.07];
    for (var i = 0; i < p.count; i++) {
      var y = p.getY(i) / 50, c;
      if (y > 0) { var t = Math.pow(y, 0.5); c = [ho[0] + (ze[0] - ho[0]) * t, ho[1] + (ze[1] - ho[1]) * t, ho[2] + (ze[2] - ho[2]) * t]; }
      else { var u = Math.min(1, -y * 4); c = [ho[0] * 0.8 + (bo[0] - ho[0] * 0.8) * u, ho[1] * 0.8 + (bo[1] - ho[1] * 0.8) * u, ho[2] * 0.8 + (bo[2] - ho[2] * 0.8) * u]; }
      col[i * 3] = c[0]; col[i * 3 + 1] = c[1]; col[i * 3 + 2] = c[2];
    }
    g.setAttribute('color', new T.BufferAttribute(col, 3));
    sc.add(new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
    var so = new T.Mesh(new T.SphereGeometry(3.2, 16, 8), new T.MeshBasicMaterial({ color: new T.Color(22, 20, 16) })); so.position.copy(sonne).multiplyScalar(44); sc.add(so);
    var wm = new T.MeshBasicMaterial({ color: new T.Color(0.75, 0.75, 0.8) });
    [[20, 22, 0.5], [95, 30, 0.8], [150, 18, 0.6], [215, 26, 1], [262, 20, 0.7], [318, 34, 0.9], [350, 16, 0.5]].forEach(function (w) {
      var m = new T.Mesh(new T.SphereGeometry(1, 12, 8), wm), a = w[0] * RAD, e = w[1] * RAD;
      m.position.set(Math.sin(a) * Math.cos(e) * 44, Math.sin(e) * 44, Math.cos(a) * Math.cos(e) * 44); m.scale.set(11 * w[2], 3 * w[2], 7 * w[2]); m.lookAt(0, 0, 0); sc.add(m);
    });
    var pm = new T.PMREMGenerator(renderer), rt = pm.fromScene(sc, 0.03, 1, 100); pm.dispose();
    return rt.texture;
  }

  function weich(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  BP.buehne = function (platz, o) {
    o = o || {};
    var S = { az: o.az === undefined ? 38 : o.az, el: o.el === undefined ? 24 : o.el, zustand: 'plan' };
    var dpr = Math.min(window.devicePixelRatio || 1, 2), W = 1, H = 1, ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var klein = matchMedia('(max-width: 760px)').matches;
    function mk() {
      var r = new T.WebGLRenderer({ antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
      r.setPixelRatio(dpr); r.setClearColor(0x000000, 0); return r;
    }
    var rReal, rPlan = null;
    try { rReal = mk(); if (o.lupe) rPlan = mk(); } catch (e) { platz.classList.add('bp-ohne3d'); return null; }
    rReal.outputEncoding = T.sRGBEncoding; rReal.toneMapping = T.ACESFilmicToneMapping; rReal.toneMappingExposure = o.belichtung || 0.82;
    rReal.shadowMap.enabled = true; rReal.shadowMap.type = T.PCFShadowMap; rReal.shadowMap.autoUpdate = false;
    var cam = new T.PerspectiveCamera(o.fov || 24, 1, 1, 300);
    var sonne = new T.Vector3(0.75, 0.62, 0.36).normalize();

    /* echte Szene */
    var real = new T.Scene(); real.environment = himmel(rReal, sonne);
    var dl = new T.DirectionalLight(0xffeed6, 2.0); dl.castShadow = true; dl.shadow.mapSize.set(klein ? 2048 : 4096, klein ? 2048 : 4096);
    var sc = dl.shadow.camera; sc.left = -18; sc.right = 18; sc.top = 18; sc.bottom = -18; sc.near = 1; sc.far = 90; dl.shadow.bias = -0.0004; dl.shadow.normalBias = 0.025; dl.shadow.radius = klein ? 2.5 : 4; sc.updateProjectionMatrix();
    real.add(dl); real.add(dl.target);
    real.add(new T.HemisphereLight(0xcfe0ff, 0x9a8f78, 0.12));
    var boden = new T.Mesh(new T.PlaneGeometry(120, 120), new T.ShadowMaterial({ opacity: 0.42, color: 0x04153f })); boden.rotation.x = -Math.PI / 2; boden.position.y = -0.142; boden.receiveShadow = true; real.add(boden);

    /* Planszene */
    var plan = new T.Scene(), uRes = { value: new T.Vector2(1, 1) }, planTeile = [];
    var KL = {
      k: { breite: 1.6, deck: 0.96 }, f: { breite: 1.0, deck: 0.5 }, m: { breite: 1.1, deck: 0.9 },
      g: { breite: 1.2, deck: 0.75, strich: 0.55, luecke: 0.22 }, v: { breite: 1.0, deck: 0.55, strich: 0.17, luecke: 0.12, verdeckt: true }
    };
    function linienStoff(k) {
      var c = KL[k];
      return new T.ShaderMaterial({
        vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, side: T.DoubleSide, depthFunc: c.verdeckt ? T.GreaterDepth : T.LessEqualDepth,
        uniforms: { res: uRes, breite: { value: c.breite * dpr }, eps: { value: c.verdeckt ? 0 : 0.03 }, farbe: { value: new T.Color(0.955, 0.95, 0.91) }, deck: { value: c.deck }, strich: { value: c.strich || 0 }, luecke: { value: c.luecke || 0 } }
      });
    }
    var tonStoff = new T.ShaderMaterial({ vertexShader: TVS, fragmentShader: TFS, uniforms: { licht: { value: sonne }, staerke: { value: 1 } }, side: T.DoubleSide, blending: T.NoBlending, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });

    /* DOM */
    var marken = document.createElement('div'); marken.className = 'bp-marken'; marken.setAttribute('aria-hidden', 'true');
    rReal.domElement.className = 'bp-real';
    var ring = null, ringText = null;
    if (rPlan) {
      rPlan.domElement.className = 'bp-plan'; platz.appendChild(rPlan.domElement); platz.appendChild(marken); platz.appendChild(rReal.domElement);
      ring = document.createElement('div'); ring.className = 'bp-lupe'; ring.setAttribute('aria-hidden', 'true');
      var tk = '';
      for (var q = 0; q < 72; q++) { var gr = q % 6 === 0; tk += '<line x1="0" y1="' + (-100) + '" x2="0" y2="' + (gr ? -106.5 : -103.2) + '" transform="rotate(' + q * 5 + ')" stroke-width="' + (gr ? 0.9 : 0.5) + '"/>'; }
      ring.innerHTML = '<svg viewBox="-110 -110 220 220"><circle r="100" fill="none" stroke-width="1.3"/><g>' + tk + '</g><path d="M-5 0H5M0-5V5" stroke-width="0.6"/></svg><span class="bp-lupe-glas"></span><span class="bp-lupe-text"></span>';
      platz.appendChild(ring); ringText = ring.querySelector('.bp-lupe-text');
    } else { platz.appendChild(rReal.domElement); platz.appendChild(marken); }
    rReal.domElement.setAttribute('role', 'img'); rReal.domElement.setAttribute('aria-label', o.label || '3D-Modell');

    var modell = null, ziel = new T.Vector3(), markenEl = [];
    S.laden = function (m) {
      if (modell) { real.remove(modell.real); modell.real.children.forEach(function (c) { c.geometry.dispose(); }); planTeile.forEach(function (p) { plan.remove(p); p.geometry.dispose(); }); planTeile = []; }
      modell = m; ziel.copy(m.ziel); real.add(m.real);
      dl.position.copy(ziel).addScaledVector(sonne, 45); dl.target.position.copy(ziel); dl.target.updateMatrixWorld();
      var klassen = rPlan ? ['k', 'f', 'm', 'g', 'v'] : ['m', 'k0'];
      if (rPlan) { var tm = new T.Mesh(m.verdecker, tonStoff); tm.renderOrder = 0; plan.add(tm); planTeile.push(tm); }
      klassen.forEach(function (k) {
        var arr = k === 'k0' ? m.linien.k.slice(m.linien.k.length - m.marken.filter(function (x) { return x.art === 'mass'; }).length * 12) : m.linien[k];
        if (!arr || !arr.length) return;
        var me = new T.Mesh(linienGeo(arr), linienStoff(k === 'k0' ? 'k' : k)); me.frustumCulled = false; me.renderOrder = k === 'v' ? 3 : 2; plan.add(me); planTeile.push(me);
      });
      marken.innerHTML = ''; markenEl = m.marken.map(function (x) { var d = document.createElement('span'); d.className = 'bp-marke bp-' + x.art; d.textContent = x.text; marken.appendChild(d); return d; });
      rReal.shadowMap.needsUpdate = true; S.holzteile = m.holzteile; schmutz = true;
    };

    function kamera() {
      var asp = W / H, sicht = o.sicht ? o.sicht(W, H) : 34, d = sicht / (2 * Math.tan(cam.fov * RAD / 2) * asp);
      var a = S.az * RAD, e = S.el * RAD;
      cam.aspect = asp; cam.near = Math.max(1, d - 40); cam.far = d + 60;
      cam.position.set(ziel.x + d * Math.sin(a) * Math.cos(e), ziel.y + d * Math.sin(e), ziel.z + d * Math.cos(a) * Math.cos(e)); cam.lookAt(ziel);
      var v = o.versatz ? o.versatz(W, H) : [0, 0]; cam.setViewOffset(W, H, -v[0] * W, -v[1] * H, W, H);
      cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    var v3 = new T.Vector3(), v3b = new T.Vector3();
    function aufSchirm(p, out) { out.copy(p).project(cam); out.x = (out.x * 0.5 + 0.5) * W; out.y = (-out.y * 0.5 + 0.5) * H; return out; }
    S.aufSchirm = function (p) { var q = aufSchirm(p, new T.Vector3()); return [q.x, q.y]; };
    function setzeMarken() {
      if (!modell) return;
      for (var i = 0; i < markenEl.length; i++) {
        var m = modell.marken[i], el = markenEl[i]; aufSchirm(m.a, v3);
        if (m.b) {
          aufSchirm(m.b, v3b); var dx = v3b.x - v3.x, dy = v3b.y - v3.y, l = Math.sqrt(dx * dx + dy * dy), w = Math.atan2(dy, dx) / RAD;
          if (w > 90.5 || w <= -89.5) w += 180;
          el.style.opacity = l < 38 ? 0 : 1;
          el.style.transform = 'translate(' + ((v3.x + v3b.x) / 2).toFixed(1) + 'px,' + ((v3.y + v3b.y) / 2).toFixed(1) + 'px) rotate(' + w.toFixed(1) + 'deg) translate(-50%,-112%)';
        } else el.style.transform = 'translate(' + v3.x.toFixed(1) + 'px,' + v3.y.toFixed(1) + 'px) translate(-50%,-50%)';
      }
    }
    var schmutz = true;
    function zeichne() {
      kamera();
      if (rPlan) { rPlan.render(plan, cam); rReal.render(real, cam); }
      else { rReal.autoClear = true; rReal.render(real, cam); rReal.autoClear = false; rReal.render(plan, cam); }
      setzeMarken(); schmutz = false;
      if (o.onAnsicht) o.onAnsicht(((S.az % 360) + 360) % 360, S.el);
    }
    S.zeichne = function () { schmutz = true; };

    function groesse() {
      W = platz.clientWidth || 1; H = platz.clientHeight || 1;
      rReal.setSize(W, H, false); if (rPlan) rPlan.setSize(W, H, false);
      uRes.value.set(W * dpr, H * dpr); schmutz = true;
      if (L) { L.r = o.radius ? o.radius(W, H) : 165; if (!L.beruehrt && modell && modell.lupe && L.fertig) { kamera(); var p = aufSchirm(modell.lupe, v3); L.x = L.tx = p.x; L.y = L.ty = p.y; } L.R = L.r; lupeSchmutz = true; }
    }

    /* ---------- Lupe ---------- */
    var L = rPlan ? { x: -400, y: 300, tx: -400, ty: 300, r: 165, R: 165, beruehrt: false, fertig: false, skal: 1, deckR: 1 } : null, lupeSchmutz = true, tweens = [];
    function tween(dauer, fn, ende) { if (ruhig) { fn(1); if (ende) ende(); return; } tweens.push({ t0: performance.now(), d: dauer, fn: fn, ende: ende }); }
    function maske() {
      var m, x = L.x.toFixed(1) + 'px ', y = L.y.toFixed(1) + 'px', R = Math.max(0, L.R);
      if (S.zustand === 'plan') m = 'radial-gradient(circle at ' + x + y + ', #000 ' + Math.max(0, R - 1).toFixed(1) + 'px, transparent ' + R.toFixed(1) + 'px)';
      else m = 'radial-gradient(circle at ' + x + y + ', transparent ' + Math.max(0, R - 1).toFixed(1) + 'px, #000 ' + R.toFixed(1) + 'px)';
      var st = rReal.domElement.style; st.webkitMaskImage = m; st.maskImage = m;
      var pad = L.r * 0.1, g = 2 * (L.r + pad);
      ring.style.width = ring.style.height = g + 'px';
      ring.style.transform = 'translate(' + (L.x - L.r - pad).toFixed(1) + 'px,' + (L.y - L.r - pad).toFixed(1) + 'px) scale(' + L.skal.toFixed(3) + ')';
      ring.style.opacity = L.deckR;
      lupeSchmutz = false;
    }
    function rmax() { var a = Math.max(L.x, W - L.x), b = Math.max(L.y, H - L.y); return Math.sqrt(a * a + b * b) + 6; }
    S.bauen = function () {
      if (!L || S.laeuft) return; S.laeuft = true;
      var von = S.zustand, R1 = rmax(), r = L.r;
      platz.classList.add('bp-baut');
      tween(von === 'plan' ? 1500 : 1200, function (t) { var e = weich(t); L.R = r + (R1 - r) * e; L.skal = L.R / r; L.deckR = Math.max(0, 1 - e * 1.6); lupeSchmutz = true; }, function () {
        S.zustand = von === 'plan' ? 'gebaut' : 'plan'; L.R = 0; L.skal = 0.4; L.deckR = 0;
        platz.classList.toggle('bp-gebaut', S.zustand === 'gebaut'); platz.classList.remove('bp-baut');
        ringText.textContent = S.zustand === 'gebaut' ? 'Plan' : 'fertig gebaut';
        if (o.onZustand) o.onZustand(S.zustand);
        tween(520, function (t) { var e = weich(t); L.R = r * e; L.skal = 0.4 + 0.6 * e; L.deckR = e; lupeSchmutz = true; }, function () { S.laeuft = false; });
      });
    };
    S.dreh = function (grad) { var a0 = S.az; tween(800, function (t) { S.az = a0 + grad * weich(t); schmutz = true; }); };

    if (L) {
      ringText.textContent = 'fertig gebaut';
      var zeiger = o.zeiger || platz, unten = null;
      function ort(e) { var b = platz.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; }
      zeiger.addEventListener('pointermove', function (e) {
        var p = ort(e);
        if (unten && e.pointerType !== 'touch') {
          var dx = e.clientX - unten.x, dy = e.clientY - unten.y;
          if (!unten.zieht && Math.abs(dx) + Math.abs(dy) > 6) { unten.zieht = true; platz.classList.add('bp-zieht'); }
          if (unten.zieht) { S.az = unten.az - dx * 0.32; S.el = Math.max(10, Math.min(58, unten.el + dy * 0.18)); schmutz = true; }
        }
        L.tx = p[0]; L.ty = p[1]; L.beruehrt = true;
      });
      zeiger.addEventListener('pointerdown', function (e) {
        if (e.target.closest('a,button,input,label,nav')) return;
        var p = ort(e); L.tx = p[0]; L.ty = p[1]; L.beruehrt = true;
        if (e.pointerType !== 'touch') { unten = { x: e.clientX, y: e.clientY, az: S.az, el: S.el, zieht: false }; try { zeiger.setPointerCapture(e.pointerId); } catch (x) { } }
      });
      var hoch = function (e) {
        if (unten && !unten.zieht && e.type === 'pointerup') S.bauen();
        unten = null; platz.classList.remove('bp-zieht');
      };
      zeiger.addEventListener('pointerup', hoch); zeiger.addEventListener('pointercancel', hoch);
    } else if (o.drehbar !== false) {
      var u2 = null;
      platz.addEventListener('pointerdown', function (e) { u2 = { x: e.clientX, y: e.clientY, az: S.az, el: S.el }; try { platz.setPointerCapture(e.pointerId); } catch (x) { } platz.classList.add('bp-zieht'); S.angefasst = true; });
      platz.addEventListener('pointermove', function (e) { if (!u2) return; S.az = u2.az - (e.clientX - u2.x) * 0.4; S.el = Math.max(8, Math.min(60, u2.el + (e.clientY - u2.y) * 0.2)); schmutz = true; });
      var h2 = function () { u2 = null; platz.classList.remove('bp-zieht'); };
      platz.addEventListener('pointerup', h2); platz.addEventListener('pointercancel', h2);
    }

    /* Schleife: zeichnet nur, wenn sich etwas geändert hat */
    var sichtbar = true;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { sichtbar = es[0].isIntersecting; }, { rootMargin: '100px' }).observe(platz);
    function schleife(jetzt) {
      requestAnimationFrame(schleife);
      if (!sichtbar || !modell) return;
      for (var i = tweens.length - 1; i >= 0; i--) { var tw = tweens[i], t = Math.min(1, (jetzt - tw.t0) / tw.d); tw.fn(t); if (t >= 1) { tweens.splice(i, 1); if (tw.ende) tw.ende(); } }
      if (o.eigendrehung && !S.angefasst && !ruhig) { S.az += o.eigendrehung; schmutz = true; }
      if (schmutz) zeichne();
      if (L) {
        var dx = L.tx - L.x, dy = L.ty - L.y;
        if (Math.abs(dx) + Math.abs(dy) > 0.3) { L.x += dx * 0.24; L.y += dy * 0.24; lupeSchmutz = true; }
        if (lupeSchmutz) maske();
      }
    }
    if ('ResizeObserver' in window) new ResizeObserver(groesse).observe(platz); else window.addEventListener('resize', groesse);
    if (o.modell) S.laden(o.modell);
    groesse();
    /* Auftritt: die Lupe fährt einmal von selbst über das Haus und bleibt über Dach und Carport stehen */
    if (L && modell.lupe) {
      kamera();
      var pa = aufSchirm(modell.start || modell.lupe, new T.Vector3()), pb = aufSchirm(modell.lupe, new T.Vector3());
      if (ruhig || o.ohneFahrt) { L.x = L.tx = pb.x; L.y = L.ty = pb.y; L.fertig = true; }
      else {
        L.x = L.tx = pa.x - W * 0.25; L.y = L.ty = pa.y + 40;
        setTimeout(function () {
          var x0 = L.x, y0 = L.y;
          tween(2300, function (t) {
            if (L.beruehrt) return; var e = weich(t), bo = Math.sin(e * Math.PI) * -H * 0.07;
            L.x = L.tx = x0 + (pb.x - x0) * e; L.y = L.ty = y0 + (pb.y - y0) * e + bo; lupeSchmutz = true;
          }, function () { L.fertig = true; });
        }, 500);
      }
    }
    requestAnimationFrame(schleife);
    platz.classList.add('bp-laeuft');
    S.kam = cam; S._ = { r: rReal, real: real, dl: dl };
    return S;
  };
})();
