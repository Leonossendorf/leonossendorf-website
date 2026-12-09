/* Nachtschicht: Werkhalle bei Nacht. Eigene Szene mit three.js r128 (CI-Vorschlag "nacht", Dädalus 09.12.2026).
   Halle, Lampe, Lichtkegel als Volumen, Staub, Kreuzlinien-Laser, Bodenspiegelung, Tonwertkurve: alles hier.
   Holzmodelle kommen aus HWHolz (handwerk-holz.js). */
(function () {
  'use strict';
  var T = window.THREE;
  if (!T) return;

  var RUHIG = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  function lin(h) { return new T.Color(h).convertSRGBToLinear(); }
  function kl(x, a, b) { return x < a ? a : x > b ? b : x; }
  function zufall(s) {
    return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function zahl(x, n) { return x.toFixed(n).replace('.', ','); }
  function cm(v) { return String(Math.round(v) / 10).replace('.', ','); }

  /* ------------------------------------------------------------ Texturen (alle selbst gezeichnet) */
  function leinwand(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

  function holzTextur(rnd) {
    var c = leinwand(1024, 256), x = c.getContext('2d'), i, y, px, j;
    x.fillStyle = '#e2c193'; x.fillRect(0, 0, 1024, 256);
    for (i = 0; i < 20; i++) { y = rnd() * 256; x.fillStyle = 'rgba(' + (rnd() < 0.5 ? '134,92,44' : '244,216,172') + ',' + (0.05 + rnd() * 0.1) + ')'; x.fillRect(0, y, 1024, 6 + rnd() * 28); }
    for (i = 0; i < 320; i++) {
      y = rnd() * 256; var a = rnd() * 2.4, k = 1 + (rnd() * 3 | 0), ph = rnd() * 6.283;
      x.strokeStyle = 'rgba(' + (rnd() < 0.72 ? '122,84,40' : '248,226,190') + ',' + (0.05 + rnd() * 0.2) + ')'; x.lineWidth = 0.5 + rnd() * 1.7;
      x.beginPath();
      for (px = 0; px <= 1024; px += 16) { var yy = y + a * Math.sin(px / 1024 * 6.283 * k + ph); if (px) x.lineTo(px, yy); else x.moveTo(px, yy); }
      x.stroke();
    }
    for (i = 0; i < 4; i++) {
      var kx = 40 + rnd() * 940, ky = 40 + rnd() * 176, r = 3 + rnd() * 4;
      for (j = 5; j > 0; j--) { x.strokeStyle = 'rgba(84,48,20,' + (0.08 + 0.06 * (5 - j)) + ')'; x.lineWidth = 1.2; x.beginPath(); x.ellipse(kx, ky, r * j * 1.1, r * j * 0.42, 0, 0, 6.283); x.stroke(); }
      x.fillStyle = 'rgba(66,38,16,.78)'; x.beginPath(); x.ellipse(kx, ky, r * 0.9, r * 0.55, 0, 0, 6.283); x.fill();
    }
    var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t;
  }

  function rauschen(gr, okt, rnd, start) {
    var c = leinwand(gr, gr), x = c.getContext('2d'), o, i;
    x.fillStyle = '#808080'; x.fillRect(0, 0, gr, gr); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
    for (o = 0; o < okt; o++) {
      var n = (start || 4) << o, k = leinwand(n, n), kx = k.getContext('2d'), d = kx.createImageData(n, n);
      for (i = 0; i < n * n; i++) { var v = rnd() * 255 | 0; d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255; }
      kx.putImageData(d, 0, 0); x.globalAlpha = 0.5 / (o * 0.55 + 1); x.drawImage(k, 0, 0, gr, gr);
    }
    x.globalAlpha = 1; return c;
  }

  function betonTexturen(rnd) {
    var gr = 1024, n1 = rauschen(gr, 7, rnd, 4), n2 = rauschen(gr, 5, rnd, 3), i;
    var f = leinwand(gr, gr), x = f.getContext('2d');
    x.fillStyle = '#8b8883'; x.fillRect(0, 0, gr, gr);
    x.globalCompositeOperation = 'overlay'; x.globalAlpha = 0.6; x.drawImage(n1, 0, 0); x.globalAlpha = 0.35; x.drawImage(n2, 0, 0);
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
    for (i = 0; i < 46; i++) {
      var fx = rnd() * gr, fy = rnd() * gr, fr = 10 + rnd() * 70, g = x.createRadialGradient(fx, fy, 0, fx, fy, fr), dunkel = rnd() < 0.6;
      g.addColorStop(0, dunkel ? 'rgba(20,18,16,' + (0.05 + rnd() * 0.16) + ')' : 'rgba(190,186,176,' + (0.03 + rnd() * 0.07) + ')'); g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g; x.fillRect(fx - fr, fy - fr, fr * 2, fr * 2);
    }
    // Fugen
    x.strokeStyle = 'rgba(12,11,10,.85)'; x.lineWidth = 3; x.beginPath(); x.moveTo(gr / 2, 0); x.lineTo(gr / 2, gr); x.moveTo(0, gr / 2); x.lineTo(gr, gr / 2); x.stroke();
    x.strokeStyle = 'rgba(160,156,148,.12)'; x.lineWidth = 1; x.beginPath(); x.moveTo(gr / 2 + 3, 0); x.lineTo(gr / 2 + 3, gr); x.moveTo(0, gr / 2 + 3); x.lineTo(gr, gr / 2 + 3); x.stroke();
    var r = leinwand(gr, gr), y = r.getContext('2d');
    y.fillStyle = '#747474'; y.fillRect(0, 0, gr, gr);
    y.globalCompositeOperation = 'overlay'; y.globalAlpha = 0.5; y.drawImage(n2, 0, 0); y.globalAlpha = 0.3; y.drawImage(n1, 0, 0);
    y.globalCompositeOperation = 'source-over'; y.globalAlpha = 1;
    for (i = 0; i < 30; i++) {
      var px = rnd() * gr, py = rnd() * gr, pr = 30 + rnd() * 120, gg = y.createRadialGradient(px, py, 0, px, py, pr);
      gg.addColorStop(0, rnd() < 0.5 ? 'rgba(40,40,40,.16)' : 'rgba(175,175,175,.14)'); gg.addColorStop(1, 'rgba(0,0,0,0)'); y.fillStyle = gg; y.fillRect(px - pr, py - pr, pr * 2, pr * 2);
    }
    y.strokeStyle = 'rgba(230,230,230,.9)'; y.lineWidth = 4; y.beginPath(); y.moveTo(gr / 2, 0); y.lineTo(gr / 2, gr); y.moveTo(0, gr / 2); y.lineTo(gr, gr / 2); y.stroke();
    function tex(c, srgb) { var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.MirroredRepeatWrapping; t.anisotropy = 8; if (srgb) t.encoding = T.sRGBEncoding; return t; }
    return { farbe: tex(f, true), rau: tex(r, false) };
  }

  function blechTextur() {
    var c = leinwand(64, 64), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 64, 0);
    g.addColorStop(0, '#30353b'); g.addColorStop(0.18, '#59616b'); g.addColorStop(0.36, '#3c4249'); g.addColorStop(0.5, '#23272c'); g.addColorStop(0.62, '#3a4047'); g.addColorStop(0.82, '#525a63'); g.addColorStop(1, '#30353b');
    x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.encoding = T.sRGBEncoding; t.anisotropy = 4; return t;
  }

  function fensterTextur() {
    var c = leinwand(1024, 128), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 128), i, j, rnd = zufall(5);
    g.addColorStop(0, '#c3d0e2'); g.addColorStop(1, '#8a9db8'); x.fillStyle = g; x.fillRect(0, 0, 1024, 128);
    for (i = 0; i < 16; i++) for (j = 0; j < 2; j++) { var d = rnd(); x.fillStyle = d < 0.12 ? 'rgba(8,10,14,.82)' : 'rgba(10,14,22,' + (0.05 + rnd() * 0.42) + ')'; x.fillRect(i * 64, j * 64, 64, 64); }
    x.fillStyle = '#05070a'; x.fillRect(0, 0, 1024, 5); x.fillRect(0, 123, 1024, 5); x.fillRect(0, 60, 1024, 4);
    for (i = 0; i <= 16; i++) x.fillRect(i * 64 - 3, 0, i % 4 === 0 ? 9 : 5, 128);
    var t = new T.CanvasTexture(c); t.wrapS = T.RepeatWrapping; t.encoding = T.sRGBEncoding; return t;
  }

  /* ------------------------------------------------------------ Shader-Bausteine */
  var LASER_GLSL = [
    'uniform vec3 uLPos; uniform vec3 uLN; uniform vec3 uLDir; uniform vec3 uLCol;',
    'varying vec3 vLW; varying vec3 vLNo;',
    'vec3 nachtLaser() {',
    '  vec3 rel = vLW - uLPos; float dist = length(rel); vec3 rd = rel / max(dist, 0.0001);',
    '  float fan = smoothstep(0.18, 0.4, dot(rd, uLDir));',
    '  float w = 0.004 + dist * 0.0011;',
    '  float d1 = abs(dot(rel, uLN)); float d2 = abs(rel.y);',
    '  float l1 = smoothstep(w, w * 0.3, d1) + 0.07 * smoothstep(w * 8.0, 0.0, d1);',
    '  float l2 = smoothstep(w, w * 0.3, d2) + 0.07 * smoothstep(w * 8.0, 0.0, d2);',
    '  float fac = smoothstep(-0.08, 0.2, dot(normalize(vLNo), -rd));',
    '  vec3 nn = normalize(vLNo); float q1 = 1.0 - smoothstep(0.9, 0.995, abs(dot(nn, uLN))); float q2 = 1.0 - smoothstep(0.9, 0.995, abs(nn.y));',
    '  return uLCol * (l1 * q1 + l2 * q2 * 0.8) * fan * fac / (1.0 + dist * 0.045);',
    '}', ''
  ].join('\n');

  var REFL_GLSL = [
    'uniform sampler2D tRefl; uniform float uReflSt; varying vec4 vRefl;',
    'vec3 nachtRefl(float rough, vec3 V, vec3 N) {',
    '  vec2 uv = vRefl.xy / vRefl.w;',
    '  float r = mix(0.0012, 0.011, rough);',
    '  vec3 a = texture2D(tRefl, uv).rgb * 0.22;',
    '  a += texture2D(tRefl, uv + vec2(r, 0.0)).rgb * 0.11; a += texture2D(tRefl, uv - vec2(r, 0.0)).rgb * 0.11;',
    '  a += texture2D(tRefl, uv + vec2(0.0, r * 1.6)).rgb * 0.12; a += texture2D(tRefl, uv - vec2(0.0, r * 1.6)).rgb * 0.12;',
    '  a += texture2D(tRefl, uv + vec2(0.0, r * 3.6)).rgb * 0.08; a += texture2D(tRefl, uv - vec2(0.0, r * 3.6)).rgb * 0.08;',
    '  a += texture2D(tRefl, uv + vec2(r * 0.7, r * 2.4)).rgb * 0.04; a += texture2D(tRefl, uv - vec2(r * 0.7, r * 2.4)).rgb * 0.04;',
    '  a += texture2D(tRefl, uv + vec2(-r * 0.7, r * 2.4)).rgb * 0.04; a += texture2D(tRefl, uv - vec2(-r * 0.7, r * 2.4)).rgb * 0.04;',
    '  float f = 0.04 + 0.96 * pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 5.0);',
    '  float gl = 1.0 - rough; gl *= gl;',
    '  return min(a, vec3(2.2)) * f * gl * uReflSt;',
    '}', ''
  ].join('\n');

  function flicke(mat, U, refl) {
    mat.onBeforeCompile = function (sh) {
      sh.uniforms.uLPos = U.lPos; sh.uniforms.uLN = U.lN; sh.uniforms.uLDir = U.lDir; sh.uniforms.uLCol = U.lCol;
      if (refl) { sh.uniforms.tRefl = U.tRefl; sh.uniforms.uReflM = U.reflM; sh.uniforms.uReflSt = U.reflSt; }
      sh.vertexShader = 'varying vec3 vLW;\nvarying vec3 vLNo;\n' + (refl ? 'uniform mat4 uReflM;\nvarying vec4 vRefl;\n' : '') +
        sh.vertexShader.replace('#include <project_vertex>', [
          '#include <project_vertex>',
          'vec4 nW = vec4(transformed, 1.0);',
          'vec3 nN = objectNormal;',
          '#ifdef USE_INSTANCING', 'nW = instanceMatrix * nW; nN = mat3(instanceMatrix) * nN;', '#endif',
          'nW = modelMatrix * nW;',
          'vLW = nW.xyz;',
          'vLNo = normalize(mat3(modelMatrix) * nN);',
          refl ? 'vRefl = uReflM * nW;' : ''
        ].join('\n'));
      sh.fragmentShader = LASER_GLSL + (refl ? REFL_GLSL : '') + sh.fragmentShader.replace('#include <tonemapping_fragment>', [
        'gl_FragColor.rgb += nachtLaser();',
        refl ? 'gl_FragColor.rgb += nachtRefl(roughnessFactor, normalize(vViewPosition), normal);' : '',
        '#include <tonemapping_fragment>'
      ].join('\n'));
    };
    mat.customProgramCacheKey = function () { return refl ? 'nachtR' : 'nachtL'; };
    return mat;
  }

  var VOLL_V = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';

  var VOL_F = [
    '#include <packing>',
    'uniform sampler2D tTiefe; uniform sampler2D tSch; uniform mat4 uSchM; uniform float uSchAn;',
    'uniform mat4 uInvProj; uniform mat4 uCamW; uniform vec3 uCamPos; uniform vec3 uCamDir; uniform float uNah; uniform float uFern;',
    'uniform vec3 uLamp; uniform float uTan; uniform float uCos2; uniform vec3 uCol; uniform float uZeit; uniform float uSchritte;',
    'varying vec2 vUv;',
    'float h1(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }',
    'float n3(vec3 p){ vec3 i = floor(p); vec3 f = fract(p); f = f*f*(3.0-2.0*f);',
    '  return mix(mix(mix(h1(i), h1(i+vec3(1.0,0.0,0.0)), f.x), mix(h1(i+vec3(0.0,1.0,0.0)), h1(i+vec3(1.0,1.0,0.0)), f.x), f.y),',
    '             mix(mix(h1(i+vec3(0.0,0.0,1.0)), h1(i+vec3(1.0,0.0,1.0)), f.x), mix(h1(i+vec3(0.0,1.0,1.0)), h1(i+vec3(1.0,1.0,1.0)), f.x), f.y), f.z); }',
    'float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }',
    'void main(){',
    '  vec4 v = uInvProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);',
    '  vec3 rd = normalize((uCamW * vec4(v.xyz / v.w, 0.0)).xyz); vec3 ro = uCamPos;',
    '  vec3 co = ro - uLamp; float dv = -rd.y; float cov = -co.y;',
    '  float a = dv*dv - uCos2; float b = 2.0 * (dv*cov - dot(rd, co) * uCos2); float c = cov*cov - dot(co, co) * uCos2;',
    '  float D = b*b - 4.0*a*c; if (D < 0.0 || abs(a) < 0.000001) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }',
    '  float s = sqrt(D); float t0 = (-b - s) / (2.0*a); float t1 = (-b + s) / (2.0*a); if (t0 > t1) { float x = t0; t0 = t1; t1 = x; }',
    '  bool g0 = (co.y + rd.y * t0) < 0.0; bool g1 = (co.y + rd.y * t1) < 0.0; float tA; float tB;',
    '  if (g0 && g1) { tA = t0; tB = t1; } else if (g1) { tA = t1; tB = 1000.0; } else if (g0) { tA = 0.0; tB = t0; } else { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }',
    '  if (rd.y < -0.0001) tB = min(tB, -ro.y / rd.y);',
    '  float tief = unpackRGBAToDepth(texture2D(tTiefe, vUv));',
    '  float vz = perspectiveDepthToViewZ(tief, uNah, uFern); float tSz = -vz / max(dot(rd, uCamDir), 0.0001);',
    '  tB = min(tB, tSz); tA = max(tA, 0.0);',
    '  if (tB <= tA) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }',
    '  float dt = (tB - tA) / uSchritte; float t = tA + dt * ign(gl_FragCoord.xy + fract(uZeit) * 37.0); float sum = 0.0;',
    '  for (int i = 0; i < 64; i++) { if (float(i) >= uSchritte) break;',
    '    vec3 p = ro + rd * t; t += dt;',
    '    float h = uLamp.y - p.y; float r = length(p.xz - uLamp.xz); float rr = r / max(h * uTan, 0.001);',
    '    float dens = smoothstep(1.0, 0.15, rr); dens *= dens;',
    '    float fall = 1.0 / (1.0 + h * h * 0.11) + 0.04;',
    '    float lit = 1.0;',
    '    if (uSchAn > 0.5) { vec4 sc = uSchM * vec4(p, 1.0); sc.xyz /= sc.w; if (sc.x > 0.0 && sc.x < 1.0 && sc.y > 0.0 && sc.y < 1.0 && sc.z < 1.0) lit = step(sc.z - 0.0015, unpackRGBAToDepth(texture2D(tSch, sc.xy))); }',
    '    float nz = 0.55 + 0.75 * n3(p * 0.42 + vec3(uZeit * 0.035, -uZeit * 0.02, uZeit * 0.027));',
    '    sum += dens * fall * mix(0.1, 1.0, lit) * nz * dt;',
    '  }',
    '  gl_FragColor = vec4(uCol * sum, 1.0);',
    '}'
  ].join('\n');

  var HELL_F = [
    'uniform sampler2D tBild; uniform vec2 uPx; uniform float uSchwelle; varying vec2 vUv;',
    'void main(){',
    '  vec3 c = texture2D(tBild, vUv + uPx * vec2(-0.5, -0.5)).rgb + texture2D(tBild, vUv + uPx * vec2(0.5, -0.5)).rgb + texture2D(tBild, vUv + uPx * vec2(-0.5, 0.5)).rgb + texture2D(tBild, vUv + uPx * vec2(0.5, 0.5)).rgb; c *= 0.25;',
    '  c = min(c, vec3(24.0));',
    '  float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); float k = smoothstep(uSchwelle, uSchwelle * 2.2, l);',
    '  gl_FragColor = vec4(c * k, 1.0);',
    '}'
  ].join('\n');
  var RUNTER_F = [
    'uniform sampler2D tBild; uniform vec2 uPx; varying vec2 vUv;',
    'void main(){ vec3 c = texture2D(tBild, vUv + uPx * vec2(-1.0, -1.0)).rgb + texture2D(tBild, vUv + uPx * vec2(1.0, -1.0)).rgb + texture2D(tBild, vUv + uPx * vec2(-1.0, 1.0)).rgb + texture2D(tBild, vUv + uPx * vec2(1.0, 1.0)).rgb; gl_FragColor = vec4(c * 0.25, 1.0); }'
  ].join('\n');
  var WEICH_F = [
    'uniform sampler2D tBild; uniform vec2 uRicht; varying vec2 vUv;',
    'void main(){ vec3 c = texture2D(tBild, vUv).rgb * 0.227027;',
    '  c += texture2D(tBild, vUv + uRicht * 1.384615).rgb * 0.316216; c += texture2D(tBild, vUv - uRicht * 1.384615).rgb * 0.316216;',
    '  c += texture2D(tBild, vUv + uRicht * 3.230769).rgb * 0.070270; c += texture2D(tBild, vUv - uRicht * 3.230769).rgb * 0.070270;',
    '  gl_FragColor = vec4(c, 1.0); }'
  ].join('\n');
  var ENDE_F = [
    'uniform sampler2D tBild; uniform sampler2D tVol; uniform sampler2D tB0; uniform sampler2D tB1; uniform sampler2D tB2; uniform sampler2D tB3;',
    'uniform vec2 uVolPx; uniform float uBel; uniform float uGlanz; uniform float uVol; uniform float uZeit; uniform float uSeite; uniform float uVig; uniform float uKorn;',
    'varying vec2 vUv;',
    'vec3 fit(vec3 v){ vec3 a = v * (v + 0.0245786) - 0.000090537; vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081; return a / b; }',
    'vec3 aces(vec3 c){',
    '  const mat3 ein = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));',
    '  const mat3 aus = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));',
    '  return clamp(aus * fit(ein * c), 0.0, 1.0); }',
    'float hh(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }',
    'void main(){',
    '  vec3 c = texture2D(tBild, vUv).rgb;',
    '  vec3 vol = texture2D(tVol, vUv).rgb * 0.36 + (texture2D(tVol, vUv + uVolPx * vec2(1.2, 1.2)).rgb + texture2D(tVol, vUv + uVolPx * vec2(-1.2, 1.2)).rgb + texture2D(tVol, vUv + uVolPx * vec2(1.2, -1.2)).rgb + texture2D(tVol, vUv + uVolPx * vec2(-1.2, -1.2)).rgb) * 0.16;',
    '  vec3 bl = texture2D(tB0, vUv).rgb * 0.30 + texture2D(tB1, vUv).rgb * 0.30 + texture2D(tB2, vUv).rgb * 0.22 + texture2D(tB3, vUv).rgb * 0.18;',
    '  c += vol * uVol; c += bl * uGlanz;',
    '  vec2 q = vUv - 0.5; q.x *= mix(1.0, uSeite, 0.55); float vg = smoothstep(0.92, 0.22, length(q));',
    '  c *= mix(1.0 - uVig, 1.0, vg);',
    '  c = aces(c * uBel / 0.6);',
    '  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));',
    '  c = mix(c, c * vec3(0.90, 0.99, 1.10), (1.0 - smoothstep(0.0, 0.35, l)) * 0.5);',
    '  c = mix(c, c * c * (3.0 - 2.0 * c), 0.18);',
    '  c = pow(c, vec3(1.0 / 2.2));',
    '  float k = hh(vUv * vec2(1920.0, 1080.0) + fract(uZeit * 7.0) * 91.0) - 0.5;',
    '  c += k * uKorn * (1.0 - 0.6 * l);',
    '  gl_FragColor = vec4(c, 1.0);',
    '}'
  ].join('\n');

  var STAUB_V = [
    'attribute vec3 aS; uniform float uZeit; uniform float uPx; uniform vec3 uLamp; uniform float uTan; uniform float uHoch; uniform float uAn;',
    'uniform vec3 uLPos; uniform vec3 uLN; uniform vec3 uLDir; uniform vec3 uLCol; uniform vec3 uCol;',
    'varying vec3 vC;',
    'void main(){',
    '  vec3 p = position;',
    '  p.y = mod(p.y - uZeit * (0.015 + 0.05 * aS.x), uHoch);',
    '  p.x += sin(uZeit * 0.21 * (0.5 + aS.y) + aS.z * 6.283) * 0.4; p.z += cos(uZeit * 0.17 * (0.5 + aS.z) + aS.x * 6.283) * 0.4;',
    '  float h = uLamp.y - p.y; float r = length(p.xz - uLamp.xz); float rr = r / max(h * uTan, 0.001);',
    '  float drin = smoothstep(1.0, 0.55, rr) * step(0.0, h);',
    '  float fall = 1.0 / (1.0 + h * h * 0.035);',
    '  float fl = 0.55 + 0.45 * sin(uZeit * (0.7 + aS.x * 2.6) + aS.y * 40.0);',
    '  vec3 rel = p - uLPos; float dist = length(rel); vec3 rd = rel / max(dist, 0.001);',
    '  float fan = smoothstep(0.18, 0.4, dot(rd, uLDir));',
    '  float g = smoothstep(0.05, 0.0, min(abs(dot(rel, uLN)), abs(rel.y))) * fan / (1.0 + dist * 0.06);',
    '  vC = uCol * drin * fall * fl * uAn + uLCol * g * 0.35;',
    '  vec4 mv = modelViewMatrix * vec4(p, 1.0);',
    '  gl_PointSize = clamp(uPx * (0.010 + 0.034 * aS.y * aS.y * aS.y) / -mv.z, 1.0, 22.0);',
    '  gl_Position = projectionMatrix * mv;',
    '}'
  ].join('\n');
  var STAUB_F = 'varying vec3 vC; void main(){ vec2 d = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.05, length(d)); gl_FragColor = vec4(vC * a, 1.0); }';

  /* ------------------------------------------------------------ Die Szene */
  function Nacht(el, opt) {
    var self = this; opt = opt || {};
    self.el = el; self.opt = opt;
    var canvas = el.querySelector('canvas'); if (!canvas) { canvas = document.createElement('canvas'); el.appendChild(canvas); }
    var renderer;
    try { renderer = new T.WebGLRenderer({ canvas: canvas, antialias: false, alpha: false, powerPreference: 'high-performance' }); }
    catch (e) { el.classList.add('nacht-ohne'); self.ohne = true; return; }
    var gl2 = renderer.capabilities.isWebGL2, HF = gl2 ? T.HalfFloatType : T.UnsignedByteType;
    var HANDY = Math.min(window.innerWidth, window.innerHeight) < 600;
    renderer.outputEncoding = T.LinearEncoding; renderer.toneMapping = T.NoToneMapping;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
    var rnd = zufall(opt.saat || 7);

    var scene = new T.Scene(), HINTER = lin('#05070a');
    scene.background = HINTER.clone(); scene.fog = new T.FogExp2(0x000000, opt.nebel || 0.021); scene.fog.color.copy(lin('#080b10'));
    var camera = new T.PerspectiveCamera(30, 1, 1, 160), spiegelCam = new T.PerspectiveCamera(30, 1, 1, 160);
    camera.layers.enable(1);

    var U = {
      lPos: { value: new T.Vector3(6, 1, 6) }, lN: { value: new T.Vector3(1, 0, 0) }, lDir: { value: new T.Vector3(-1, 0, -1).normalize() }, lCol: { value: new T.Color(0, 0, 0) },
      deck: { value: 1 }, tRefl: { value: null }, reflM: { value: new T.Matrix4() }, reflSt: { value: opt.spiegel || 1.25 }
    };
    var LASERFARBE = lin('#3dff77');

    /* ---- Stoffe */
    var holzTex = holzTextur(rnd), beton = betonTexturen(rnd), blech = blechTextur();
    function holzMat(vc) { return flicke(new T.MeshStandardMaterial({ map: holzTex, bumpMap: holzTex, bumpScale: 0.0016, roughness: 0.74, metalness: 0, vertexColors: !!vc }), U); }
    var matHolz = holzMat(true), matStapel = holzMat(false), matHirn = flicke(new T.MeshStandardMaterial({ color: lin('#c79a5e'), roughness: 0.85 }), U);
    matStapel.color = lin('#d9d2c8');
    var matStahl = flicke(new T.MeshStandardMaterial({ color: lin('#3a4048'), roughness: 0.5, metalness: 0.35 }), U);
    var matDunkel = flicke(new T.MeshStandardMaterial({ color: lin('#15171a'), roughness: 0.6, metalness: 0.3 }), U);
    var matGelb = flicke(new T.MeshStandardMaterial({ color: lin('#e0a021'), roughness: 0.5, metalness: 0.1 }), U);
    var matStapelI = holzMat(false), matHirnI = flicke(new T.MeshStandardMaterial({ color: lin('#c79a5e'), roughness: 0.85 }), U); matStapelI.color = lin('#d9d2c8');
    var DECK_V = 'float nE = smoothstep(aOrd, aOrd + 0.07, uDeck); nE = 1.0 - (1.0 - nE) * (1.0 - nE); transformed = transformed * step(0.0005, nE) + vec3(0.0, (1.0 - nE) * 1.5, (1.0 - nE) * -0.5);';
    function deckFlicken(mat, vorher) {
      mat.onBeforeCompile = function (sh) {
        if (vorher) vorher(sh);
        sh.uniforms.uDeck = U.deck;
        sh.vertexShader = 'attribute float aOrd;\nuniform float uDeck;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + DECK_V);
      };
      return mat;
    }
    var matZiegel = flicke(new T.MeshStandardMaterial({ color: lin('#b1563a'), roughness: 0.52, metalness: 0 }), U); deckFlicken(matZiegel, matZiegel.onBeforeCompile); matZiegel.customProgramCacheKey = function () { return 'nachtZ'; };
    var matZiegelTiefe = deckFlicken(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking })); matZiegelTiefe.customProgramCacheKey = function () { return 'nachtZT'; };
    var stapelSeiten = [matHirn, matHirn, matStapel, matStapel, matStapel, matStapel], stapelSeitenI = [matHirnI, matHirnI, matStapelI, matStapelI, matStapelI, matStapelI];

    /* ---- Boden mit Spiegelung */
    beton.farbe.repeat.set(10, 10); beton.rau.repeat.set(10, 10);
    var matBoden = flicke(new T.MeshStandardMaterial({ map: beton.farbe, roughnessMap: beton.rau, roughness: 0.8, metalness: 0, color: lin('#c9c6c1') }), U, true);
    var boden = new T.Mesh(new T.PlaneGeometry(200, 200), matBoden); boden.rotation.x = -Math.PI / 2; boden.receiveShadow = true; boden.layers.set(1); scene.add(boden);

    /* ---- Halle */
    var HB = 86, HT = 86, HH = 11.5, halle = new T.Group(); scene.add(halle);
    (function () {
      var wt = blech.clone(); wt.needsUpdate = true; wt.repeat.set(HB / 0.33, 1);
      var matWand = flicke(new T.MeshStandardMaterial({ map: wt, color: lin('#7c8693'), roughness: 0.62, metalness: 0.25, side: T.BackSide }), U);
      var kiste = new T.Mesh(new T.BoxGeometry(HB, HH + 2, HT), matWand); kiste.position.y = HH / 2 - 1; halle.add(kiste);
      var matSockel = flicke(new T.MeshStandardMaterial({ color: lin('#4b4d50'), roughness: 0.9 }), U);
      var fz = fensterTextur(), i, s;
      function band(laenge, x, z, ry) {
        var t = fz.clone(); t.needsUpdate = true; t.repeat.set(Math.max(1, Math.round(laenge / 22)), 1); t.offset.x = x * 0.013 + z * 0.007;
        var m = new T.MeshBasicMaterial({ map: t, fog: false }); m.color.copy(lin('#b4c4dc')).multiplyScalar(opt.fenster || 0.7);
        var f = new T.Mesh(new T.PlaneGeometry(laenge, 2.4), m); f.position.set(x, 8.1, z); f.rotation.y = ry; halle.add(f);
        var so = new T.Mesh(new T.BoxGeometry(laenge + 4, 1.1, 0.5), matSockel); so.position.set(x, 0.55, z); so.rotation.y = ry; halle.add(so);
      }
      band(HB - 10, 0, -HT / 2 + 0.06, 0); band(HT - 10, -HB / 2 + 0.06, 0, Math.PI / 2); band(HT - 10, HB / 2 - 0.06, 0, -Math.PI / 2); band(HB - 10, 0, HT / 2 - 0.06, Math.PI);
      // Stützen vor den Wänden, Binder unter der Decke
      var st = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), matStahl, 80), n = 0, d = new T.Object3D();
      function quader(x, y, z, sx, sy, sz) { d.position.set(x, y, z); d.scale.set(sx, sy, sz); d.updateMatrix(); st.setMatrixAt(n++, d.matrix); }
      for (s = -1; s <= 1; s += 2) for (i = 0; i < 10; i++) {
        var p = -HB / 2 + 4 + i * (HB - 8) / 9;
        quader(p, HH / 2, s * (HT / 2 - 0.35), 0.34, HH, 0.5); quader(s * (HB / 2 - 0.35), HH / 2, p, 0.5, HH, 0.34);
      }
      for (i = 0; i < 10; i++) { var bz = -HT / 2 + 4 + i * (HT - 8) / 9; quader(0, HH - 0.5, bz, HB, 0.7, 0.3); quader(0, HH - 1.5, bz, HB, 0.14, 0.24); }
      st.count = n; st.instanceMatrix.needsUpdate = true; halle.add(st);
      // Hallentor hinten
      var tt = blech.clone(); tt.needsUpdate = true; tt.center.set(0.5, 0.5); tt.rotation = Math.PI / 2; tt.repeat.set(20, 1);
      var tor = new T.Mesh(new T.PlaneGeometry(9, 6.4), flicke(new T.MeshStandardMaterial({ map: tt, color: lin('#5d6672'), roughness: 0.5, metalness: 0.3 }), U));
      tor.position.set(14, 3.2, -HT / 2 + 0.1); halle.add(tor);
    })();

    /* ---- Holzstapel, Böcke */
    var beiwerk = new T.Group(); scene.add(beiwerk);
    function stapel(x, z, ry, lagen, jeLage, L, b, h) {
      var g = new T.Group(), im = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), stapelSeitenI, lagen * jeLage), d = new T.Object3D(), k = 0, la, j, y = 0.1;
      var le = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), matStapelI, lagen * 3), q = 0;
      for (la = 0; la < lagen; la++) {
        for (j = 0; j < 3; j++) { d.position.set((j - 1) * L * 0.36, y - (la === 0 ? 0.05 : 0.02), 0); d.scale.set(0.07, la === 0 ? 0.1 : 0.04, jeLage * (b + 0.02) + 0.1); d.rotation.set(0, 0, 0); d.updateMatrix(); le.setColorAt(q, new T.Color().setScalar(0.7)); le.setMatrixAt(q++, d.matrix); }
        for (j = 0; j < jeLage; j++) {
          d.position.set((rnd() - 0.5) * 0.14, y + h / 2, (j - (jeLage - 1) / 2) * (b + 0.02)); d.scale.set(L, h, b); d.rotation.set(0, (rnd() - 0.5) * 0.006, 0); d.updateMatrix(); im.setMatrixAt(k, d.matrix);
          im.setColorAt(k, new T.Color().setScalar(0.8 + rnd() * 0.24)); k++;
        }
        y += h + 0.04;
      }
      im.castShadow = im.receiveShadow = true; le.castShadow = true; g.add(im, le); g.position.set(x, 0, z); g.rotation.y = ry; beiwerk.add(g); return g;
    }
    function bock(x, z, ry) {
      var g = new T.Group(), i, s;
      var ob = new T.Mesh(new T.BoxGeometry(1.3, 0.1, 0.12), matStapel); ob.position.y = 0.78; g.add(ob);
      for (i = -1; i <= 1; i += 2) for (s = -1; s <= 1; s += 2) { var b = new T.Mesh(new T.BoxGeometry(0.07, 0.86, 0.05), matStapel); b.position.set(i * 0.5, 0.39, s * 0.17); b.rotation.x = -s * 0.36; b.rotation.z = -i * 0.12; g.add(b); }
      g.traverse(function (o) { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      g.position.set(x, 0, z); g.rotation.y = ry; beiwerk.add(g); return g;
    }

    /* ---- Lampe */
    var lampe = new T.Group(); scene.add(lampe);
    var spot = new T.SpotLight(0xffffff, 1, 40, 0.7, 0.62, 1.1); spot.color.copy(lin('#ffdfbc'));
    spot.castShadow = true; spot.shadow.mapSize.set(HANDY ? 1024 : 2048, HANDY ? 1024 : 2048); spot.shadow.bias = -0.0006; spot.shadow.normalBias = 0.02; spot.shadow.radius = 3.2; spot.shadow.camera.near = 1.5; spot.shadow.camera.far = 22;
    scene.add(spot, spot.target);
    var schein, birneMat = new T.MeshBasicMaterial({ fog: false }), innenMat = new T.MeshBasicMaterial({ side: T.BackSide, fog: false });
    (function () {
      var roh = [[0.035, 0.5], [0.05, 0.36], [0.11, 0.33], [0.2, 0.27], [0.4, 0.05], [0.44, 0.0], [0.45, -0.02]];
      var pr = roh.map(function (p) { return new T.Vector2(p[0], p[1]); });
      var schirm = new T.Mesh(new T.LatheGeometry(pr, 40), new T.MeshStandardMaterial({ color: lin('#1b1d20'), roughness: 0.45, metalness: 0.6, side: T.DoubleSide }));
      var innen = new T.Mesh(new T.LatheGeometry(roh.map(function (p) { return new T.Vector2(p[0] * 0.97, p[1] - 0.004); }), 40), innenMat);
      var birne = new T.Mesh(new T.SphereGeometry(0.075, 16, 12), birneMat); birne.position.y = 0.13;
      var kabel = new T.Mesh(new T.CylinderGeometry(0.012, 0.012, 12, 6), new T.MeshBasicMaterial({ color: 0x020202 })); kabel.position.y = 6.5;
      lampe.add(schirm, innen, birne, kabel);
      var sc = leinwand(128, 128), sx = sc.getContext('2d'), sg = sx.createRadialGradient(64, 64, 0, 64, 64, 64);
      sg.addColorStop(0, 'rgba(255,255,255,1)'); sg.addColorStop(0.12, 'rgba(255,255,255,.55)'); sg.addColorStop(0.4, 'rgba(255,255,255,.12)'); sg.addColorStop(1, 'rgba(255,255,255,0)'); sx.fillStyle = sg; sx.fillRect(0, 0, 128, 128);
      schein = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(sc), blending: T.AdditiveBlending, depthWrite: false, fog: false, transparent: true })); schein.scale.set(2.6, 2.6, 1); schein.position.y = 0.06; lampe.add(schein);
    })();
    var randLicht = new T.DirectionalLight(0xffffff, 1); randLicht.color.copy(lin('#7ea6dc')); randLicht.position.set(-9, 7, -14); scene.add(randLicht);
    var randLicht2 = new T.DirectionalLight(0xffffff, 1); randLicht2.color.copy(lin('#7ea6dc')); randLicht2.position.set(12, 5, -9); scene.add(randLicht2);
    var hemi = new T.HemisphereLight(0xffffff, 0xffffff, 1); hemi.color.copy(lin('#263448')); hemi.groundColor.copy(lin('#2a1c10')); scene.add(hemi);
    var prall = new T.PointLight(0xffffff, 1, 14, 1.6); prall.color.copy(lin('#ffc284')); scene.add(prall);
    var fuell = new T.DirectionalLight(0xffffff, 1); fuell.color.copy(lin('#ffdcb8')); fuell.position.set(-4, 3.5, 10); scene.add(fuell);
    var kopfLicht = new T.DirectionalLight(0xffffff, 1); kopfLicht.color.copy(lin('#ffe2c6')); scene.add(kopfLicht);

    /* ---- Laser-Gerät auf Stativ */
    var geraet = new T.Group(); scene.add(geraet);
    var punktMat = new T.MeshBasicMaterial({ fog: false });
    (function () {
      var i, bein, a;
      for (i = 0; i < 3; i++) { bein = new T.Mesh(new T.CylinderGeometry(0.012, 0.016, 1.0, 6), matDunkel); a = i / 3 * 6.283 + 0.5; bein.position.set(Math.cos(a) * 0.2, 0.44, Math.sin(a) * 0.2); bein.rotation.z = Math.cos(a) * 0.42; bein.rotation.x = -Math.sin(a) * 0.42; bein.castShadow = true; geraet.add(bein); }
      var saeule = new T.Mesh(new T.CylinderGeometry(0.016, 0.016, 0.24, 8), matDunkel); saeule.position.y = 0.82; geraet.add(saeule);
      var kopf = new T.Mesh(new T.BoxGeometry(0.11, 0.13, 0.13), matGelb); kopf.position.y = 0.985; kopf.castShadow = true; geraet.add(kopf);
      var kappe = new T.Mesh(new T.BoxGeometry(0.115, 0.03, 0.135), matDunkel); kappe.position.y = 1.06; geraet.add(kappe);
      var fuss = new T.Mesh(new T.CylinderGeometry(0.05, 0.05, 0.03, 12), matDunkel); fuss.position.y = 0.915; geraet.add(fuss);
      var auge = new T.Mesh(new T.SphereGeometry(0.014, 10, 8), punktMat); auge.position.set(0, 1.0, 0.07); geraet.add(auge);
    })();

    /* ---- Staub */
    var staubU = { uZeit: { value: 0 }, uPx: { value: 800 }, uLamp: { value: new T.Vector3() }, uTan: { value: 1 }, uHoch: { value: 9 }, uAn: { value: 1 }, uCol: { value: lin('#ffd2a0').multiplyScalar(1.5) }, uLPos: U.lPos, uLN: U.lN, uLDir: U.lDir, uLCol: U.lCol };
    var staub = new T.Points(new T.BufferGeometry(), new T.ShaderMaterial({ uniforms: staubU, vertexShader: STAUB_V, fragmentShader: STAUB_F, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
    staub.frustumCulled = false; staub.layers.set(1); scene.add(staub);

    /* ---- Laser-Fächer: die senkrechte Ebene schimmert schwach im Staub */
    var faecher = (function () {
      var R = 17, seg = 28, a0 = -0.5, a1 = 1.2, pos = [0, 0, 0], idx = [], i, g = new T.BufferGeometry();
      for (i = 0; i <= seg; i++) { var a = a0 + (a1 - a0) * i / seg; pos.push(0, Math.sin(a) * R, Math.cos(a) * R); if (i) idx.push(0, i, i + 1); }
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
      var m = new T.Mesh(g, new T.ShaderMaterial({ uniforms: { uCol: U.lCol, uZeit: staubU.uZeit, uR: { value: R } },
        vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: 'uniform vec3 uCol; uniform float uZeit; uniform float uR; varying vec3 vP; void main(){ float r = length(vP) / uR; float a = atan(vP.y, vP.z); float s = 0.55 + 0.45 * sin(a * 83.0 + uZeit * 2.3) * sin(a * 31.0 - uZeit * 1.1); gl_FragColor = vec4(uCol * 0.011 * pow(max(1.0 - r, 0.0), 1.5) * s, 1.0); }',
        transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }));
      m.frustumCulled = false; m.layers.set(1); scene.add(m); return m;
    })();

    /* ---- Modell */
    var modellGr = new T.Group(), stuetzGr = new T.Group(); scene.add(modellGr, stuetzGr);
    var teile = [], gesamt = 0, fort = 1, fortZiel = null, masse = [], modell = null, huelle = new T.Box3(), deck = null;

    /* ---- Renderziele und Durchläufe */
    var W = 2, H = 2, PR = 1, rtBild, rtSpiegel, rtTiefe, rtVol, rtA = [], rtB = [];
    function ziel(w, h, typ, o) {
      var p = { minFilter: T.LinearFilter, magFilter: T.LinearFilter, format: T.RGBAFormat, type: typ, depthBuffer: false, stencilBuffer: false }, k;
      for (k in (o || {})) p[k] = o[k];
      var r = new T.WebGLRenderTarget(Math.max(2, w | 0), Math.max(2, h | 0), p); r.texture.generateMipmaps = false; return r;
    }
    var tiefeMat = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking });
    var qScene = new T.Scene(), qCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new T.Mesh(new T.PlaneGeometry(2, 2), null); quad.frustumCulled = false; qScene.add(quad);
    function pm(f, u) { return new T.ShaderMaterial({ uniforms: u, vertexShader: VOLL_V, fragmentShader: f, depthTest: false, depthWrite: false }); }
    var volU = { tTiefe: { value: null }, tSch: { value: null }, uSchM: { value: spot.shadow.matrix }, uSchAn: { value: 0 }, uInvProj: { value: camera.projectionMatrixInverse }, uCamW: { value: camera.matrixWorld }, uCamPos: { value: camera.position }, uCamDir: { value: new T.Vector3() }, uNah: { value: 1 }, uFern: { value: 160 }, uLamp: { value: new T.Vector3() }, uTan: { value: 1 }, uCos2: { value: 0.5 }, uCol: { value: lin('#ffc690') }, uZeit: { value: 0 }, uSchritte: { value: HANDY ? 26 : 44 } };
    var mVol = pm(VOL_F, volU);
    var hellU = { tBild: { value: null }, uPx: { value: new T.Vector2() }, uSchwelle: { value: 0.9 } }, mHell = pm(HELL_F, hellU);
    var runterU = { tBild: { value: null }, uPx: { value: new T.Vector2() } }, mRunter = pm(RUNTER_F, runterU);
    var weichU = { tBild: { value: null }, uRicht: { value: new T.Vector2() } }, mWeich = pm(WEICH_F, weichU);
    var endeU = { tBild: { value: null }, tVol: { value: null }, tB0: { value: null }, tB1: { value: null }, tB2: { value: null }, tB3: { value: null }, uVolPx: { value: new T.Vector2() }, uBel: { value: 1 }, uGlanz: { value: 0.9 }, uVol: { value: 1 }, uZeit: { value: 0 }, uSeite: { value: 1.6 }, uVig: { value: 0.72 }, uKorn: { value: 0.045 } }, mEnde = pm(ENDE_F, endeU);
    function durchlauf(mat, nach) { quad.material = mat; renderer.setRenderTarget(nach); renderer.render(qScene, qCam); }

    function groesse() {
      var b = el.clientWidth || 2, h = el.clientHeight || 2, i;
      PR = Math.min(window.devicePixelRatio || 1, opt.maxPixel || 1.5) * (self.sparen ? 0.75 : 1);
      renderer.setPixelRatio(PR); renderer.setSize(b, h, false); W = b; H = h;
      var pw = Math.round(b * PR), ph = Math.round(h * PR);
      [rtBild, rtSpiegel, rtTiefe, rtVol].concat(rtA, rtB).forEach(function (r) { if (r) r.dispose(); });
      if (gl2) { rtBild = new T.WebGLMultisampleRenderTarget(pw, ph, { minFilter: T.LinearFilter, magFilter: T.LinearFilter, format: T.RGBAFormat, type: HF }); rtBild.samples = 4; rtBild.texture.generateMipmaps = false; }
      else rtBild = ziel(pw, ph, HF, { depthBuffer: true });
      rtSpiegel = ziel(pw / 2, ph / 2, HF, { depthBuffer: true });
      rtTiefe = ziel(pw / 2, ph / 2, T.UnsignedByteType, { depthBuffer: true, minFilter: T.NearestFilter, magFilter: T.NearestFilter });
      rtVol = ziel(pw / 2, ph / 2, HF);
      rtA = []; rtB = [];
      for (i = 0; i < 4; i++) { var t = 2 << i; rtA.push(ziel(pw / t, ph / t, HF)); rtB.push(ziel(pw / t, ph / t, HF)); }
      U.tRefl.value = rtSpiegel.texture; volU.tTiefe.value = rtTiefe.texture; endeU.tBild.value = rtBild.texture; endeU.tVol.value = rtVol.texture;
      endeU.tB0.value = rtA[0].texture; endeU.tB1.value = rtA[1].texture; endeU.tB2.value = rtA[2].texture; endeU.tB3.value = rtA[3].texture;
      endeU.uVolPx.value.set(1 / rtVol.width, 1 / rtVol.height); endeU.uSeite.value = b / h;
      self.breite = b; self.hoehe = h;
    }

    /* ---- Blick */
    var blick = { az: 0.6, el: 0.2, dist: 24, ziel: new T.Vector3(0, 2, 0), vx: 0, vy: 0, fov: 30 }, dreh = { v: 0, t: 0, auto: !RUHIG && opt.drehen !== false, gefasst: false };
    function waehleBlick(immer) {
      var hoch = el.clientHeight > el.clientWidth * 1.05; if (!immer && hoch === self.hochkant) return;
      var b = (hoch ? opt.blickHoch : opt.blick) || opt.blick || {}, k;
      for (k in b) if (k === 'ziel') blick.ziel.fromArray(b.ziel); else blick[k] = b[k];
      self.hochkant = hoch; dreh.basis = blick.az; dreh.zeit = 0;
    }
    var vVor = new T.Vector3(), vAuf = new T.Vector3();
    function kameraSetzen() {
      camera.fov = blick.fov; camera.aspect = W / H;
      if (blick.vx || blick.vy) camera.setViewOffset(W, H, -blick.vx * W, -blick.vy * H, W, H); else { if (camera.view) camera.clearViewOffset(); camera.updateProjectionMatrix(); }
      var ce = Math.cos(blick.el), se = Math.sin(blick.el);
      camera.position.set(blick.ziel.x + blick.dist * ce * Math.sin(blick.az), blick.ziel.y + blick.dist * se, blick.ziel.z + blick.dist * ce * Math.cos(blick.az));
      camera.lookAt(blick.ziel); camera.updateMatrixWorld(); camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
      // gespiegelte Kamera (Boden y = 0)
      var p = camera.position; vVor.set(0, 0, -1).transformDirection(camera.matrixWorld); vAuf.set(0, 1, 0).transformDirection(camera.matrixWorld);
      spiegelCam.position.set(p.x, -p.y, p.z); spiegelCam.up.set(vAuf.x, -vAuf.y, vAuf.z);
      spiegelCam.lookAt(p.x + vVor.x, -p.y - vVor.y, p.z + vVor.z); spiegelCam.projectionMatrix.copy(camera.projectionMatrix); spiegelCam.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
      spiegelCam.updateMatrixWorld(); spiegelCam.matrixWorldInverse.copy(spiegelCam.matrixWorld).invert();
      U.reflM.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(spiegelCam.projectionMatrix).multiply(spiegelCam.matrixWorldInverse);
      kopfLicht.position.copy(camera.position); volU.uCamDir.value.copy(vVor); volU.uNah.value = camera.near; volU.uFern.value = camera.far;
      staubU.uPx.value = H * PR / (2 * Math.tan(camera.fov * Math.PI / 360));
    }

    /* ---- Licht einrichten (hängt am Modell) */
    var lampenH = 8, lampeAn = 0, lampeSoll = 1, licht = { spot: 2.7, rand: 0.34, hemi: 0.55, prall: 0.8, vol: 0.5, birne: 12, fuell: 0.6, kopf: 0.3 };
    function lichtSetzen(R, hoehe) {
      var L = opt.lampe || {};
      lampenH = L.h || Math.max(6.4, hoehe + 3.6);
      var radius = (L.radius || 1.22) * R, w = Math.atan(radius / lampenH);
      lampe.position.set(0, lampenH, 0); spot.position.set(0, lampenH + 0.06, 0); spot.target.position.set(0, 0, 0); spot.target.updateMatrixWorld();
      spot.angle = w; spot.penumbra = L.weich == null ? 0.62 : L.weich; spot.shadow.camera.near = Math.max(0.8, lampenH - hoehe - 1.2);
      volU.uLamp.value.set(0, lampenH + 0.06, 0); volU.uTan.value = Math.tan(w); volU.uCos2.value = Math.pow(Math.cos(w), 2);
      staubU.uLamp.value.copy(volU.uLamp.value); staubU.uTan.value = Math.tan(w); staubU.uHoch.value = lampenH + 1;
      prall.position.set(0, 0.35, 0); prall.distance = R * 2.4;
      var n = HANDY ? 700 : 1600, pos = new Float32Array(n * 3), sa = new Float32Array(n * 3), i, rr = radius * 1.05;
      for (i = 0; i < n; i++) { var a = rnd() * 6.283, r = Math.sqrt(rnd()) * rr; pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = rnd() * (lampenH + 1); pos[i * 3 + 2] = Math.sin(a) * r; sa[i * 3] = rnd(); sa[i * 3 + 1] = rnd(); sa[i * 3 + 2] = rnd(); }
      staub.geometry.dispose(); staub.geometry = new T.BufferGeometry(); staub.geometry.setAttribute('position', new T.BufferAttribute(pos, 3)); staub.geometry.setAttribute('aS', new T.BufferAttribute(sa, 3));
      self.lichtRadius = radius;
    }
    function lichtStaerke(a) {
      var L = opt.licht || {};
      spot.intensity = (L.spot || licht.spot) * a; prall.intensity = (L.prall || licht.prall) * a;
      randLicht.intensity = (L.rand || licht.rand); randLicht2.intensity = (L.rand || licht.rand) * 0.45; hemi.intensity = (L.hemi || licht.hemi);
      endeU.uVol.value = (L.vol || licht.vol) * a; staubU.uAn.value = a; fuell.intensity = (L.fuell || licht.fuell) * a; kopfLicht.intensity = (L.kopf || licht.kopf) * a;
      birneMat.color.copy(lin('#ffd7a8')).multiplyScalar(licht.birne * a + 0.02); schein.material.color.copy(lin('#ffc890')).multiplyScalar(1.6 * a); innenMat.color.copy(lin('#ffbf7e')).multiplyScalar(2.2 * a + 0.01);
    }

    /* ---- Modell laden */
    function teilGeo(t) {
      var tri = t.tri, n = tri.length / 3, pos = new Float32Array(n * 3), uv = new Float32Array(n * 2), col = new Float32Array(n * 3);
      var ton = 0.84 + rnd() * 0.22, warm = (rnd() - 0.5) * 0.07, uo = rnd(), vo = rnd(), f, k;
      for (f = 0; f < n; f += 3) {
        var ax = tri[f * 3 + 3] - tri[f * 3], ay = tri[f * 3 + 4] - tri[f * 3 + 1], az = tri[f * 3 + 5] - tri[f * 3 + 2];
        var bx = tri[f * 3 + 6] - tri[f * 3], by = tri[f * 3 + 7] - tri[f * 3 + 1], bz = tri[f * 3 + 8] - tri[f * 3 + 2];
        var nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx, len = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
        var ende = Math.abs(nx) > 0.3 * len, yGross = Math.abs(ny) > Math.abs(nz);
        for (k = 0; k < 3; k++) {
          var i = f + k, X = tri[i * 3], Y = tri[i * 3 + 1], Z = tri[i * 3 + 2];
          pos[i * 3] = X * 0.001; pos[i * 3 + 1] = Y * 0.001; pos[i * 3 + 2] = Z * 0.001;
          if (ende) { uv[i * 2] = Y * 0.0009 + uo; uv[i * 2 + 1] = Z * 0.0031 + vo; col[i * 3] = (ton + warm) * 0.84; col[i * 3 + 1] = ton * 0.76; col[i * 3 + 2] = (ton - warm) * 0.66; }
          else { uv[i * 2] = X / 2600 + uo; uv[i * 2 + 1] = (yGross ? Z : Y) / 400 + vo; col[i * 3] = ton + warm; col[i * 3 + 1] = ton; col[i * 3 + 2] = ton - warm; }
        }
      }
      var g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setAttribute('color', new T.BufferAttribute(col, 3)); g.computeVertexNormals(); g.computeBoundingBox(); return g;
    }
    function raeumen() {
      teile.forEach(function (t) { t.mesh.geometry.dispose(); }); teile = [];
      while (modellGr.children.length) modellGr.remove(modellGr.children[0]);
      while (stuetzGr.children.length) { var s = stuetzGr.children[0]; if (s.geometry) s.geometry.dispose(); stuetzGr.remove(s); }
      masse.forEach(function (m) { if (m.el.parentNode) m.el.parentNode.removeChild(m.el); }); masse = [];
      if (deck) { deck.gr.traverse(function (o) { if (o.geometry) o.geometry.dispose(); }); scene.remove(deck.gr); deck = null; }
    }
    self.laden = function (m, o) {
      o = o || {}; raeumen(); modell = m; self.modell = m;
      var i, j, lift = o.aufbock || 0, roh = [], min = [1e9, 1e9, 1e9], max = [-1e9, -1e9, -1e9], M = new T.Matrix4();
      for (i = 0; i < m.teile.length; i++) {
        var t = m.teile[i], g = teilGeo(t), a = Array.prototype.slice.call(t.m); a[12] *= 0.001; a[13] *= 0.001; a[14] *= 0.001; M.fromArray(a);
        var bb = g.boundingBox.clone().applyMatrix4(M);
        min[0] = Math.min(min[0], bb.min.x); min[1] = Math.min(min[1], bb.min.y); min[2] = Math.min(min[2], bb.min.z); max[0] = Math.max(max[0], bb.max.x); max[1] = Math.max(max[1], bb.max.y); max[2] = Math.max(max[2], bb.max.z);
        roh.push({ t: t, g: g, M: M.clone(), i: i });
      }
      var cx = (min[0] + max[0]) / 2, cy = (min[1] + max[1]) / 2, unten = lift ? 0 : min[2];
      // Modell (Z oben) -> Welt (Y oben): x, z, -y
      var C = new T.Matrix4().set(1, 0, 0, -cx, 0, 0, 1, lift - unten, 0, -1, 0, cy, 0, 0, 0, 1);
      var ordnung = {}; (m.gruppen || []).forEach(function (gr, k) { ordnung[gr.id] = k; });
      roh.sort(function (p, q) { var a = ordnung[p.t.gruppe], b = ordnung[q.t.gruppe]; a = a == null ? 99 : a; b = b == null ? 99 : b; return a - b || p.i - q.i; });
      huelle.makeEmpty(); gesamt = roh.length;
      var fl = o.flug || 0.1;
      roh.forEach(function (r, k) {
        var mesh = new T.Mesh(r.g, matHolz); mesh.castShadow = true; mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; mesh.matrix.multiplyMatrices(C, r.M);
        var bb = r.g.boundingBox.clone().applyMatrix4(mesh.matrix), pivot = bb.getCenter(new T.Vector3()); huelle.union(bb);
        var innen = new T.Group(); innen.position.copy(pivot).negate(); innen.add(mesh);
        var halter = new T.Group(); halter.position.copy(pivot); halter.add(innen); modellGr.add(halter);
        var rad = Math.sqrt(pivot.x * pivot.x + pivot.z * pivot.z), dx = rad > 0.4 ? pivot.x / rad : (rnd() < 0.5 ? -1 : 1) * 0.3, dz = rad > 0.4 ? pivot.z / rad : -1;
        var sparren = r.t.gruppe === 'Sparren';
        if (sparren) { dx = pivot.x < 0 ? -1 : 1; dz = (rnd() - 0.5) * 0.3; }
        teile.push({ mesh: mesh, halter: halter, pivot: pivot, t: r.t, k: k,
          von: new T.Vector3(dx * (9 + rnd() * 3), (sparren ? 3.2 : 1.6) + rnd() * 1.2, dz * (9 + rnd() * 3)), dreh: (rnd() - 0.5) * 1.1, kipp: (rnd() - 0.5) * 0.5,
          s: gesamt > 1 ? k / (gesamt - 1) * (1 - fl) : 0, fl: fl, da: false });
      });
      var gr = huelle.getSize(new T.Vector3()), R = Math.sqrt(gr.x * gr.x + gr.z * gr.z) / 2;
      self.radius = R; self.hoch = huelle.max.y;
      // Aufbocken: Querhölzer auf Klötzen unter den Schwellen
      if (lift) {
        var qz = [], sp = teile.filter(function (p) { return p.t.gruppe === 'Sparren' && p.pivot.x < 0; }).map(function (p) { return p.pivot.z; }).sort(function (a, b) { return a - b; });
        [0.14, 0.5, 0.86].forEach(function (f) { var zi = huelle.min.z + gr.z * f, best = zi, d = 1e9; for (j = 0; j + 1 < sp.length; j++) { var mi = (sp[j] + sp[j + 1]) / 2; if (Math.abs(mi - zi) < d) { d = Math.abs(mi - zi); best = mi; } } qz.push(best); });
        var halb = (o.aufbockBreite || gr.x * 0.78) / 2;
        qz.forEach(function (z) {
          var q = new T.Mesh(new T.BoxGeometry(halb * 2, 0.16, 0.16), stapelSeiten); q.position.set(0, lift - 0.08, z); q.castShadow = q.receiveShadow = true; stuetzGr.add(q);
          [-1, -0.33, 0.33, 1].forEach(function (s) { var hk = lift - 0.16, klotz = new T.Mesh(new T.BoxGeometry(0.2, hk, 0.42), matStapel); klotz.position.set(s * (halb - 0.25), hk / 2, z); klotz.castShadow = klotz.receiveShadow = true; stuetzGr.add(klotz); });
        });
      }
      if (o.deckung) deckungBauen(o.deckung);
      lichtSetzen(R, huelle.max.y);
      laserSetzen(R);
      masseBauen();
      beiwerkSetzen(R);
      waehleBlick(!self.geladen); self.geladen = true;
      fort = o.start == null ? 1 : o.start; setze(fort, true);
      return self;
    };

    /* ---- Eindeckung: Dachlatten und Ziegel auf einer Dachseite (Seite für Dachdecker) */
    function deckungBauen(o) {
      var seite = o.seite || 1, sp = teile.filter(function (p) { return p.t.gruppe === 'Sparren' && (p.pivot.x > 0 ? 1 : -1) === seite; }); if (!sp.length) return;
      var t0 = sp[0].t, Wm = sp[0].mesh.matrix, Hh = t0.H / 1000, A = new T.Vector3(0, Hh, 0).applyMatrix4(Wm), B = new T.Vector3(t0.L / 1000, Hh, 0).applyMatrix4(Wm);
      if (A.y > B.y) { var tmp = A; A = B; B = tmp; }
      var u = B.clone().sub(A); u.z = 0; var S = u.length() - 0.12; u.normalize();
      var n = new T.Vector3(-u.y, u.x, 0); if (n.y < 0) n.negate(); var v = new T.Vector3().crossVectors(n, u).normalize();
      var zs = sp.map(function (p) { return p.pivot.z; }), z0 = Math.min.apply(null, zs) - 0.16, z1 = Math.max.apply(null, zs) + 0.16, lang = z1 - z0, zm = (z0 + z1) / 2;
      var eck = new T.Vector3(A.x, A.y, zm).addScaledVector(u, 0.04);
      var d = 0.335, reihen = Math.floor((S - 0.12) / d), spalten = Math.floor(lang / 0.3), breit = lang / spalten, gr = new T.Group(), dm = new T.Object3D(), i, k, c;
      // Latten
      var latten = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), stapelSeitenI, reihen + 1), M = new T.Matrix4(), q = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(v, n, u));
      for (k = 0; k <= reihen; k++) { dm.position.copy(eck).addScaledVector(u, 0.05 + k * d).addScaledVector(n, 0.015); dm.quaternion.copy(q); dm.scale.set(lang, 0.03, 0.05); dm.updateMatrix(); latten.setMatrixAt(k, dm.matrix); latten.setColorAt(k, new T.Color().setScalar(0.85 + rnd() * 0.2)); }
      latten.castShadow = latten.receiveShadow = true; gr.add(latten);
      // Ziegel: gewellte Pfanne
      var zg = new T.BoxGeometry(breit * 1.04, 0.02, 0.42, 8, 1, 1), zp = zg.attributes.position;
      for (i = 0; i < zp.count; i++) { var px = zp.getX(i) / breit; zp.setY(i, zp.getY(i) + 0.021 * Math.cos(px * 6.283) + (zp.getZ(i) < 0 ? 0.004 : 0)); }
      zg.computeVertexNormals();
      var kipp = Math.atan(0.034 / d), u2 = u.clone().multiplyScalar(Math.cos(kipp)).addScaledVector(n, -Math.sin(kipp)), n2 = n.clone().multiplyScalar(Math.cos(kipp)).addScaledVector(u, Math.sin(kipp)), q2 = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(v, n2, u2));
      var liste = [], rand = o.treppe == null ? 0.62 : o.treppe;
      for (k = 0; k < reihen; k++) for (c = 0; c < spalten; c++) {
        var grenze = spalten * (1 - rand * kl((k / reihen - 0.22) / 0.78, 0, 1)); if (c > grenze) continue;
        liste.push([k, c]);
      }
      var ziegel = new T.InstancedMesh(zg, matZiegel, liste.length), ord = new Float32Array(liste.length), farbe = new T.Color();
      liste.forEach(function (e, j) {
        dm.position.copy(eck).addScaledVector(u, e[0] * d - 0.05 + 0.21).addScaledVector(n, 0.062).addScaledVector(v, (e[1] + 0.5) * breit - lang / 2 + (e[0] % 2 ? 0 : 0));
        dm.quaternion.copy(q2); dm.scale.set(1, 1, 1); dm.updateMatrix(); ziegel.setMatrixAt(j, dm.matrix);
        var h = rnd(); farbe.copy(lin(h < 0.2 ? '#9a4a33' : h < 0.75 ? '#b55a3d' : '#c26a48')).multiplyScalar(0.92 + rnd() * 0.16); ziegel.setColorAt(j, farbe);
        ord[j] = (e[0] + e[1] / spalten * 0.9) / reihen;
      });
      zg.setAttribute('aOrd', new T.InstancedBufferAttribute(ord, 1));
      ziegel.castShadow = ziegel.receiveShadow = true; ziegel.customDepthMaterial = matZiegelTiefe; ziegel.frustumCulled = false; gr.add(ziegel);
      scene.add(gr);
      deck = { gr: gr, latten: latten, lattenZahl: reihen + 1, ziegel: ziegel, ord: ord, anteil: o.anteil || 0.56, zahl: -1, fertig: true };
    }

    /* ---- Beiwerk je nach Modellgröße platzieren */
    var beiwerkDa = false;
    function beiwerkSetzen(R) {
      if (beiwerkDa || opt.beiwerk === false) return; beiwerkDa = true;
      var a = R + 4.2, i;
      stapel(-a - 1.5, -a * 0.55, 0.5, 5, 7, 6, 0.1, 0.2);
      stapel(-a * 0.2, -a - 3.2, 0.06, 4, 9, 7.5, 0.12, 0.16);
      stapel(a + 2.2, -a * 0.7, -0.75, 6, 5, 5, 0.16, 0.16);
      stapel(-a - 3.5, a * 0.5, 1.2, 3, 8, 5.4, 0.08, 0.2);
      var bx = -(R + 1.6), bz = R * 0.45; bock(bx, bz - 1.1, 0.35); bock(bx + 0.8, bz + 1.1, 0.35);
      for (i = 0; i < 3; i++) { var s = new T.Mesh(new T.BoxGeometry(0.08, 0.2, 4.6), [matStapel, matStapel, matStapel, matStapel, matHirn, matHirn]); s.position.set(bx + 0.4 + (i - 1) * 0.24, 0.93, bz + i * 0.1); s.rotation.y = 0.35 + 0.02 * i; s.castShadow = s.receiveShadow = true; beiwerk.add(s); }
    }

    /* ---- Laser */
    var laser = { pos: new T.Vector3(), mitte: 0, weite: 0.5, phase: 0, tempo: 0.16, an: 0, soll: 1, winkel: 0, fest: null };
    function laserSetzen(R) {
      var L = opt.laser || {}, a = L.az == null ? 0.95 : L.az, d = R + (L.ab == null ? 2.6 : L.ab);
      laser.pos.set(Math.sin(a) * d, L.h || 1.0, Math.cos(a) * d);
      geraet.position.set(laser.pos.x, laser.pos.y - 1.0, laser.pos.z); geraet.rotation.y = Math.atan2(-laser.pos.x, -laser.pos.z);
      laser.mitte = Math.atan2(-laser.pos.x, -laser.pos.z); laser.weite = Math.atan((R * 0.8) / d);
      U.lPos.value.copy(laser.pos); U.lDir.value.set(Math.sin(laser.mitte), 0, Math.cos(laser.mitte));
    }
    function laserWinkel(w) { laser.winkel = w; U.lN.value.set(Math.cos(w), 0, -Math.sin(w)); faecher.position.copy(laser.pos); faecher.rotation.y = w; }

    /* ---- Maße, die der Laser aufdeckt */
    var ebene = el.querySelector('.nacht-masse'); if (!ebene) { ebene = document.createElement('div'); ebene.className = 'nacht-masse'; ebene.setAttribute('aria-hidden', 'true'); el.appendChild(ebene); }
    function masseBauen() {
      if (opt.masse === false || !modell.zeilen) return;
      var gesehen = {};
      modell.zeilen.forEach(function (z, zi) {
        var schl = z.name + z.B + z.H; if (gesehen[schl]) { gesehen[schl].anzahl += z.anzahl; return; }
        var kand = teile.filter(function (p) { return p.t.name === z.name && p.t.B === z.B && p.t.H === z.H; }); if (!kand.length) return;
        kand.sort(function (a, b) { return a.pivot.distanceTo(laser.pos) - b.pivot.distanceTo(laser.pos); });
        var p = kand[Math.min(kand.length - 1, kand.length > 6 ? 3 : 0)];
        var e = document.createElement('div'); e.className = 'nacht-mass';
        var eintrag = { el: e, punkt: p.pivot.clone(), teil: p, z: z, anzahl: z.anzahl, bis: 0, vor: 0, an: false };
        gesehen[schl] = eintrag; masse.push(eintrag); ebene.appendChild(e);
      });
      masse.forEach(function (ms) { ms.el.innerHTML = '<i></i><b>' + ms.z.name + ' ' + cm(ms.z.B) + '/' + cm(ms.z.H) + '</b><span>' + zahl(ms.z.L / 1000, 2) + ' m · ' + ms.anzahl + ' Stück</span>'; });
    }
    var pv = new T.Vector3();
    function masseZeigen(jetzt) {
      var offen = 0, i;
      for (i = 0; i < masse.length; i++) if (masse[i].an) offen++;
      for (i = 0; i < masse.length; i++) {
        var ms = masse[i], seite = pv.copy(ms.punkt).sub(laser.pos).dot(U.lN.value);
        if (ms.vor && seite * ms.vor < 0 && ms.teil.da && laser.an > 0.5 && laser.fest == null && offen < (self.hochkant ? 2 : 3) && !ms.an) {
          pv.copy(ms.punkt).project(camera); var nx = (pv.x * 0.5 + 0.5) * W, ny = (-pv.y * 0.5 + 0.5) * H, frei = nx > 20 && nx < W - 20 && ny > 90 && ny < H * (self.hochkant ? 0.66 : 0.6), j;
          for (j = 0; j < masse.length; j++) if (masse[j].an && Math.abs(masse[j].x - nx) < 230 && Math.abs(masse[j].y - ny) < 64) frei = false;
          if (frei) { ms.an = true; ms.bis = jetzt + 3.4; ms.el.classList.add('an'); offen++; }
        }
        ms.vor = seite || ms.vor;
        if (ms.an && jetzt > ms.bis && !ms.halten) { ms.an = false; ms.el.classList.remove('an'); }
        if (ms.an) {
          pv.copy(ms.punkt).project(camera);
          var x = (pv.x * 0.5 + 0.5) * W, y = (-pv.y * 0.5 + 0.5) * H; ms.x = x; ms.y = y;
          ms.el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
          ms.el.classList.toggle('links', x > W * 0.74);
        }
      }
    }

    /* ---- Aufbau */
    function setze(f, sofort) {
      fort = kl(f, 0, 1); var n = 0, i, fh = deck ? Math.min(1, fort / deck.anteil) : fort;
      if (deck) {
        var fd = kl((fort - deck.anteil) / (1 - deck.anteil), 0, 1), fz = kl((fd - 0.22) / 0.78, 0, 1) * 1.08;
        deck.latten.count = Math.round(kl(fd / 0.22, 0, 1) * deck.lattenZahl); U.deck.value = fz; deck.fertig = fd >= 1;
        var nz = 0; for (i = 0; i < deck.ord.length; i++) if (deck.ord[i] + 0.07 <= fz) nz++;
        if (nz !== deck.zahl) { deck.zahl = nz; if (opt.onDeck) opt.onDeck(nz, deck.ord.length, self); }
      }
      for (i = 0; i < teile.length; i++) {
        var p = teile[i], x = kl((fh - p.s) / p.fl, 0, 1); if (fh >= 1) x = 1;
        if (x <= 0) { p.halter.visible = false; p.da = false; continue; }
        p.halter.visible = true;
        var e = 1 - Math.pow(1 - x, 3.2), r = 1 - e;
        p.halter.position.set(p.pivot.x + p.von.x * r, p.pivot.y + p.von.y * r + Math.sin(Math.PI * e) * 0.5 * (1 - e), p.pivot.z + p.von.z * r);
        p.halter.rotation.set(p.kipp * r, p.dreh * r, 0);
        p.da = x >= 1; if (p.da) n++;
      }
      if (n !== self.zahl || sofort) { self.zahl = n; if (opt.onZahl) opt.onZahl(n, gesamt, self); }
    }
    self.setze = function (f) { fortZiel = null; setze(f, true); return self; };
    self.aufbauen = function (dauer) {
      if (RUHIG) { setze(1, true); if (opt.onFertig) opt.onFertig(self); return self; }
      masse.forEach(function (ms) { ms.an = false; ms.halten = false; ms.el.classList.remove('an'); });
      fortZiel = { t0: null, dauer: (dauer || opt.dauer || 9) * 1000 }; setze(0, true); return self;
    };
    self.baut = function () { return !!fortZiel; };

    /* ---- Bedienung: ziehen dreht */
    var zieht = false;
    (function () {
      var x0 = 0, y0 = 0, id = null;
      canvas.style.touchAction = 'pan-y'; canvas.tabIndex = 0; canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', opt.label || '3D-Szene, mit der Maus oder dem Finger drehbar');
      canvas.addEventListener('pointerdown', function (e) {
        zieht = true; id = e.pointerId; x0 = e.clientX; y0 = e.clientY; dreh.auto = false; dreh.v = 0; dreh.t = e.timeStamp;
        try { canvas.setPointerCapture(id); } catch (f) {}
        el.classList.add('nacht-zieht'); if (!dreh.gefasst) { dreh.gefasst = true; el.classList.add('nacht-gefasst'); if (opt.onGefasst) opt.onGefasst(self); }
      });
      canvas.addEventListener('pointermove', function (e) {
        if (!zieht || e.pointerId !== id) return;
        var dx = e.clientX - x0, dy = e.clientY - y0; x0 = e.clientX; y0 = e.clientY;
        blick.az -= dx * 0.0055; var dtm = Math.max(8, e.timeStamp - dreh.t) / 1000; dreh.t = e.timeStamp; dreh.v = kl(dreh.v * 0.6 + (-dx * 0.0055 / dtm) * 0.4, -2.2, 2.2);
        if (e.pointerType !== 'touch') blick.el = kl(blick.el + dy * 0.003, 0.05, 0.62);
      });
      function los(e) { if (e.pointerId !== id) return; zieht = false; el.classList.remove('nacht-zieht'); if (e.timeStamp - dreh.t > 120) dreh.v = 0; }
      canvas.addEventListener('pointerup', los); canvas.addEventListener('pointercancel', los);
      canvas.addEventListener('keydown', function (e) {
        var k = e.key; if (k === 'ArrowLeft') blick.az -= 0.26; else if (k === 'ArrowRight') blick.az += 0.26; else if (k === 'ArrowUp') blick.el = kl(blick.el + 0.08, 0.05, 0.62); else if (k === 'ArrowDown') blick.el = kl(blick.el - 0.08, 0.05, 0.62); else return;
        e.preventDefault(); dreh.auto = false;
      });
    })();

    /* ---- Bild für Bild */
    var laeuft = false, sichtbar = true, letzte = performance.now(), zeit = 0, bilder = 0, langsam = 0;
    function bild(jetzt) {
      laeuft = false;
      if (!sichtbar || document.hidden || self.aus) return;
      if (jetzt - letzte < 12) { anfordern(); return; }   // höchstens rund 60 Bilder je Sekunde
      var dt = Math.min(0.05, Math.max(0, (jetzt - letzte) / 1000)), i; letzte = jetzt; if (!self.still) zeit += dt;
      // Lampe geht an (kurzes Flackern)
      if (lampeAn !== lampeSoll) { lampeAn += (lampeSoll - lampeAn) * Math.min(1, dt * 3.2); if (Math.abs(lampeSoll - lampeAn) < 0.004) lampeAn = lampeSoll; }
      lichtStaerke(lampeAn * (lampeAn < 0.97 && !RUHIG ? (0.8 + 0.2 * Math.sin(zeit * 61) * Math.sin(zeit * 23)) : 1));
      // Aufbau
      if (fortZiel) { if (fortZiel.t0 == null) fortZiel.t0 = jetzt; var f = (jetzt - fortZiel.t0) / fortZiel.dauer; setze(f); if (f >= 1) { fortZiel = null; if (opt.onFertig) opt.onFertig(self); } }
      // Drehen
      if (dreh.auto) { dreh.zeit += dt; blick.az = dreh.basis + Math.sin(dreh.zeit * (opt.pendelTempo || 0.13)) * (opt.pendel == null ? 0.2 : opt.pendel); }
      else if (!zieht && Math.abs(dreh.v) > 0.002) { blick.az += dreh.v * dt; dreh.v *= Math.exp(-dt * 3.6); }
      // Laser fährt
      laser.an += (laser.soll - laser.an) * Math.min(1, dt * 4);
      if (laser.fest == null) { if (!self.still) laser.phase += dt * laser.tempo; laserWinkel(laser.mitte + Math.sin(laser.phase) * laser.weite); } else laserWinkel(laser.fest);
      U.lCol.value.copy(LASERFARBE).multiplyScalar(5.5 * laser.an * (0.92 + 0.08 * Math.sin(zeit * 90)));
      punktMat.color.copy(LASERFARBE).multiplyScalar(6 * laser.an + 0.05);
      kameraSetzen();
      staubU.uZeit.value = zeit; volU.uZeit.value = zeit; endeU.uZeit.value = zeit;
      // 1 Spiegelbild
      renderer.shadowMap.needsUpdate = true;
      renderer.setClearColor(HINTER, 1);
      renderer.setRenderTarget(rtSpiegel); renderer.clear(); if (!self.sparen2) renderer.render(scene, spiegelCam); else renderer.shadowMap.needsUpdate = true;
      // 2 Tiefe (für den Lichtkegel)
      var bg = scene.background; scene.overrideMaterial = tiefeMat; staub.visible = false; schein.visible = false; faecher.visible = false; if (deck && !deck.fertig) deck.ziegel.visible = false; scene.background = null; renderer.setClearColor(0xffffff, 1);
      renderer.setRenderTarget(rtTiefe); renderer.clear(); renderer.render(scene, camera);
      scene.overrideMaterial = null; staub.visible = true; schein.visible = true; faecher.visible = opt.faecher !== false; if (deck) deck.ziegel.visible = true; scene.background = bg; renderer.setClearColor(HINTER, 1);
      // 3 Hauptbild
      renderer.setRenderTarget(rtBild); renderer.clear(); renderer.render(scene, camera);
      // 4 Lichtkegel als Volumen
      if (spot.shadow.map) { volU.tSch.value = spot.shadow.map.texture; volU.uSchAn.value = 1; }
      durchlauf(mVol, rtVol);
      // 5 Glanz
      hellU.tBild.value = rtBild.texture; hellU.uPx.value.set(1 / rtBild.width, 1 / rtBild.height); durchlauf(mHell, rtA[0]);
      for (i = 0; i < 4; i++) {
        if (i) { runterU.tBild.value = rtA[i - 1].texture; runterU.uPx.value.set(0.5 / rtA[i - 1].width, 0.5 / rtA[i - 1].height); durchlauf(mRunter, rtA[i]); }
        weichU.tBild.value = rtA[i].texture; weichU.uRicht.value.set(1 / rtA[i].width, 0); durchlauf(mWeich, rtB[i]);
        weichU.tBild.value = rtB[i].texture; weichU.uRicht.value.set(0, 1 / rtA[i].height); durchlauf(mWeich, rtA[i]);
      }
      // 6 Tonwertkurve, Vignette, Korn
      endeU.uBel.value = opt.belichtung || 1; durchlauf(mEnde, null);
      masseZeigen(zeit);
      bilder++;
      if (bilder === 2) el.classList.add('nacht-laeuft');
      // Rechner schonen: dauerhaft langsam -> kleiner rechnen
      if (dt > 0.045) langsam++; else langsam = Math.max(0, langsam - 1);
      if (langsam > 40 && !self.sparen) { self.sparen = true; langsam = 0; volU.uSchritte.value = 20; groesse(); }
      else if (langsam > 40 && !self.sparen2) { self.sparen2 = true; volU.uSchritte.value = 12; spot.shadow.mapSize.set(512, 512); if (spot.shadow.map) { spot.shadow.map.dispose(); spot.shadow.map = null; volU.uSchAn.value = 0; } }
      anfordern();
    }
    function anfordern() { if (!laeuft && sichtbar && !self.aus) { laeuft = true; requestAnimationFrame(bild); } }

    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { sichtbar = e[0].isIntersecting; if (sichtbar) { letzte = performance.now(); anfordern(); } }, { rootMargin: '80px' }).observe(el);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) { letzte = performance.now(); anfordern(); } });
    if ('ResizeObserver' in window) new ResizeObserver(function () { groesse(); waehleBlick(); anfordern(); }).observe(el); else window.addEventListener('resize', function () { groesse(); waehleBlick(); });

    self.deckung = function () { return deck; }; self.blick = blick; self.laser = laser; self.licht = licht; self.renderer = renderer; self.scene = scene; self.camera = camera; self.endeU = endeU; self.volU = volU; self.U = U; self.hellU = hellU;
    self.lampe = function (an) { lampeSoll = an ? 1 : 0; return self; };
    /* für Standbilder: Zustand festhalten */
    self.probe = function (o) {
      o = o || {}; if (o.f != null) { fortZiel = null; setze(o.f, true); }
      dreh.auto = false; lampeAn = lampeSoll = 1;
      if (o.az != null) blick.az = o.az; if (o.el != null) blick.el = o.el;
      if (o.laser != null) { laser.phase = o.laser; laserWinkel(laser.mitte + Math.sin(laser.phase) * laser.weite); laser.fest = laser.winkel; laser.an = 1; }
      if (o.zeit != null) zeit = o.zeit;
      masse.forEach(function (ms, i) { var an = !!(o.masse && o.masse.indexOf(i) >= 0); ms.an = an; ms.halten = an; ms.bis = 1e9; ms.el.classList.toggle('an', an); });
      self.still = !!o.still; return self;
    };
    self.info = function () { var g = renderer.getContext(), x = g.getExtension('WEBGL_debug_renderer_info'); return { gl2: gl2, karte: x ? g.getParameter(x.UNMASKED_RENDERER_WEBGL) : '?', bilder: bilder, pr: PR, masse: masse.map(function (m) { return m.z.name; }), teile: gesamt, zeichnen: renderer.info.render.calls, sparen: !!self.sparen }; };

    if (RUHIG) { self.still = true; }
    groesse(); waehleBlick(true); lichtStaerke(0);
    lampeAn = RUHIG || opt.lichtSofort ? 1 : 0;
    anfordern();
  }

  window.Nacht = Nacht;
})();
