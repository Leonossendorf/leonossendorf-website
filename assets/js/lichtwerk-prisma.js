/* Lichtwerk-Prisma (Lumen, 09.12.2026 nachts): das Prisma als Zeichen von „Lichtwerk by Leon Oßendorf“.
   Leon zum ersten Prisma-Signet: „Prisma könnte cool mein CI werden. Das war nur zu scharfkantig und passt damit nicht so gut zum Rest, und das Hauptproblem:
   es sieht zu billig aus.“ Auftrag: „Entwerfe ein neues Konzept mit dem Prisma. Diesmal richtig hochwertig und cool, als wäre Prisma so richtig mein CI.“
   Deshalb nichts Gezeichnetes mehr: Ein Glaskörper (Vorder- und Rückfläche, runde Kanten, Kanten fangen Licht), und das Licht wird wirklich gerechnet:
   Für 18 Wellenlängen (660 bis 425 nm) läuft je ein Strahl nach dem Brechungsgesetz durch das Dreieck; jede Farbe bricht etwas anders (Dispersion, gegenüber
   echtem Glas verstärkt, damit man sie sieht). Wo sich alle Farben überdecken, ist das Licht weiß; erst mit dem Abstand trennen sie sich. Die Farben der
   Wellenlängen stammen aus der CIE-Normkurve (Näherung nach Wyman, Sloan, Shirley 2013), so gewichtet, dass alle zusammen Weiß ergeben.
   Aufruf: var pr = LWPrisma(canvas); pr.setze({ cx, cy, R, richtung, spiegel, ziel, ein, weich, lang, breite, streu, tiefe:[x,y] }); pr.start() zeigt das Glas,
   pr.zuenden() lässt das Licht einfallen, pr.start(true) zeigt sofort alles, pr.dreh(w) dreht das Licht, pr.an(false) hält an.
   Maße in CSS-Pixeln der Zeichenfläche (y nach unten). Braucht WebGL; ohne WebGL liefert LWPrisma null. */
(function () {
  'use strict';
  var N = 18;
  function g(l, m, s1, s2) { var t = (l - m) / (l < m ? s1 : s2); return Math.exp(-.5 * t * t); }
  /* Farbe je Wellenlänge (lineares sRGB), alle zusammen = Weiß */
  var FARBEN = (function () {
    var f = [], sum = [0, 0, 0], i;
    for (i = 0; i < N; i++) {
      var l = 660 - 235 * i / (N - 1);
      var x = 1.056 * g(l, 599.8, 37.9, 31.0) + .362 * g(l, 442.0, 16.0, 26.7) - .065 * g(l, 501.1, 20.4, 26.2);
      var y = .821 * g(l, 568.8, 46.9, 40.5) + .286 * g(l, 530.9, 16.3, 31.1);
      var z = 1.217 * g(l, 437.0, 11.8, 36.0) + .681 * g(l, 459.0, 26.0, 13.8);
      var c = [Math.max(0, 3.2406 * x - 1.5372 * y - .4986 * z), Math.max(0, -.9689 * x + 1.8758 * y + .0415 * z), Math.max(0, .0557 * x - .2040 * y + 1.0570 * z)];
      f.push(c); sum[0] += c[0]; sum[1] += c[1]; sum[2] += c[2];
    }
    for (i = 0; i < N; i++) { f[i][0] /= sum[0]; f[i][1] /= sum[1]; f[i][2] /= sum[2]; }
    return f;
  })();
  /* Brechzahl je Wellenlänge (Cauchy; Streuung gegenüber echtem Glas etwa vierfach verstärkt) */
  function brechzahl(i) { var l = (660 - 235 * i / (N - 1)) / 1000; return 1.43 + .028 / (l * l); }

  var VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  var FS = [
    'precision highp float;',
    'const int N=' + N + ';',
    'uniform vec2 uRes;uniform float uDpr,uT,uR;',
    'uniform vec2 uA,uB,uC,uTiefe;',
    'uniform vec4 uEin;uniform vec4 uSpiegel;',
    'uniform vec4 uAus[N];uniform vec2 uKnick[N];uniform vec3 uFarbe[N];',
    'uniform vec4 uMass;uniform vec3 uAn;uniform vec4 uKa,uKb;uniform vec2 uKk;',
    'float h1(float n){return fract(sin(n*127.1)*43758.5453);}',
    'float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
    'float rausch(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}',
    'float sdTri(vec2 p,vec2 p0,vec2 p1,vec2 p2){vec2 e0=p1-p0,e1=p2-p1,e2=p0-p2,v0=p-p0,v1=p-p1,v2=p-p2;',
    ' vec2 q0=v0-e0*clamp(dot(v0,e0)/dot(e0,e0),0.,1.),q1=v1-e1*clamp(dot(v1,e1)/dot(e1,e1),0.,1.),q2=v2-e2*clamp(dot(v2,e2)/dot(e2,e2),0.,1.);',
    ' float s=sign(e0.x*e2.y-e0.y*e2.x);',
    ' vec2 d=min(min(vec2(dot(q0,q0),s*(v0.x*e0.y-v0.y*e0.x)),vec2(dot(q1,q1),s*(v1.x*e1.y-v1.y*e1.x))),vec2(dot(q2,q2),s*(v2.x*e2.y-v2.y*e2.x)));',
    ' return -sqrt(d.x)*sign(d.y);}',
    'float segD(vec2 p,vec2 a,vec2 b){vec2 e=b-a,v=p-a;return length(v-e*clamp(dot(v,e)/max(dot(e,e),1e-4),0.,1.));}',
    'void main(){',
    ' vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uDpr;',
    ' vec2 m=(uA+uB+uC)/3.;float rr=.07*uR,f=2.*rr/uR;',
    ' vec2 A=mix(uA,m,f),B=mix(uB,m,f),C=mix(uC,m,f);',
    ' float sF=sdTri(p,A,B,C)-rr,sB=sdTri(p-uTiefe,A,B,C)-rr;',
    ' float sH=min(min(sF,sB),min(sdTri(p-.5*uTiefe,A,B,C)-rr,min(sdTri(p-.25*uTiefe,A,B,C)-rr,sdTri(p-.75*uTiefe,A,B,C)-rr)));',
    ' vec3 acc=vec3(0.);',
    ' float w0=uMass.x,ks=uMass.y,len=uMass.z;',
    /* einfallender Strahl (weiß) */
    ' vec2 S=uEin.xy,P=uEin.zw,e=P-S;float el=length(e);vec2 ed=e/el;float es=dot(p-S,ed),ep=abs((p.x-S.x)*ed.y-(p.y-S.y)*ed.x);',
    ' float em=smoothstep(-1.,1.,es)*(1.-smoothstep(el-1.,el+1.,es))*(1.-smoothstep(uAn.x*el-30.,uAn.x*el+1.,es));',
    ' if(uMass.w>0.)em*=smoothstep(0.,uMass.w,es);',
    ' float staubE=.9+.1*rausch(es*.035-uT*.5);',
    ' acc+=vec3(1.)*(2.3*exp(-ep*ep/(w0*w0))+.16*exp(-ep*ep/(30.*w0*w0)))*em*staubE;',
    ' float da=smoothstep(.9,1.,uAn.x);',
    /* Spiegelung an der Eintrittsfläche (schwach) */
    ' vec2 sd_=uSpiegel.zw;float ss=dot(p-P,sd_),sp=abs((p.x-P.x)*sd_.y-(p.y-P.y)*sd_.x);',
    ' acc+=vec3(.8,.88,1.)*.07*exp(-sp*sp/(w0*w0*1.4))*smoothstep(0.,3.,ss)*exp(-ss/(.75*uR))*da;',
    /* im Glas und dahinter: je Wellenlänge ein Strahl */
    ' vec3 innen=vec3(0.),aus=vec3(0.);float L=len*3.2;',
    ' vec2 X=uKa.xy,qa=p-uKa.xy,qb=p-uKb.xy;float sa=dot(qa,uKa.zw),pa=abs(qa.x*uKa.w-qa.y*uKa.z),sb=dot(qb,uKb.zw),pb=abs(qb.x*uKb.w-qb.y*uKb.z);',
    ' bool nah=length(p-m-.5*uTiefe)<1.5*uR+length(uTiefe)||(sa>-70.&&sa<L+60.&&pa<70.+max(sa,0.)*(uKk.x+7.*ks))||(sb>-70.&&sb<L+60.&&pb<70.+max(sb,0.)*(uKk.y+7.*ks));',
    ' if(nah){for(int i=0;i<N;i++){',
    '  vec2 a=uAus[i].xy,r=uAus[i].zw,q=p-a;float s=dot(q,r),ok=step(.5,dot(r,r));',
    '  float d=min(segD(p,P,uKnick[i]),segD(p,uKnick[i],a));innen+=uFarbe[i]*exp(-d*d/(w0*w0))*ok;',
    '  if(ok>.5&&s>-3.*w0){float pp=abs(q.x*r.y-q.y*r.x),w=w0+ks*max(s,0.);',
    '   float st=.84+.16*rausch(s*.02-uT*.35+float(i)*.61);',
    '   float fa=exp(-max(s,0.)/len)*smoothstep(-2.,2.,s)*(1.-smoothstep(uAn.y*L-.25*len,uAn.y*L,s));',
    '   aus+=uFarbe[i]*(exp(-pp*pp/(w*w))*(w0/w)+.05*exp(-pp*pp/(30.*w*w))*(w0/w))*fa*st;}',
    ' }}',
    ' acc+=innen*1.5*da+aus*float(N)*.21*step(.001,uAn.y);',
    /* Lichtpunkte, wo der Strahl ins Glas tritt und es verlässt */
    ' float rp=length(p-P);acc+=vec3(1.)*.9*exp(-rp*rp/(7.*w0*w0))*da;',
    ' float rx=length(p-X);acc+=vec3(1.,.98,.95)*.5*exp(-rx*rx/(10.*w0*w0))*step(.001,uAn.y);',
    ' rx=length(p-uKb.xy);acc+=vec3(1.,.98,.95)*.35*exp(-rx*rx/(10.*w0*w0))*step(.001,uAn.y);',
    /* Glaskörper */
    ' float gl=uAn.z,hell=1.+1.4*da;',
    ' float in_=1.-smoothstep(-1.,1.,sH),vorn=1.-smoothstep(-1.,1.,sF);',
    ' vec2 nr=normalize(p-m-.5*uTiefe+1e-3);float lam=.5+.5*dot(nr,normalize(vec2(-.55,-.83)));',
    ' vec3 glasF=vec3(.66,.78,1.);',
    ' acc+=glasF*(.016+.03*lam)*in_*gl*hell;',
    ' acc+=glasF*.02*vorn*gl*hell;',
    ' acc+=glasF*.085*exp(sF/(.16*uR))*vorn*gl*hell;',
    ' float kF=.8*exp(-sF*sF/1.6)+.22*exp(-sF*sF/14.),kB=.8*exp(-sB*sB/1.6)+.18*exp(-sB*sB/14.);',
    ' acc+=vec3(.92,.96,1.)*kF*(.1+.62*lam*lam)*gl*hell;',
    ' acc+=vec3(.8,.88,1.)*kB*(.05+.2*(1.-lam))*gl*hell;',
    ' float kk=min(segD(p,uA+(m-uA)*.06,uA+(m-uA)*.06+uTiefe),min(segD(p,uB+(m-uB)*.06,uB+(m-uB)*.06+uTiefe),segD(p,uC+(m-uC)*.06,uC+(m-uC)*.06+uTiefe)));',
    ' acc+=vec3(.85,.92,1.)*.16*exp(-kk*kk/1.)*gl*hell;',
    ' vec3 c=1.-exp(-acc*1.15);c=pow(c,vec3(.9));',
    ' c+=(h2(p+uT)-.5)/200.*step(.004,max(c.r,max(c.g,c.b)));c=clamp(c,0.,1.);',
    ' float al=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c,al);}'
  ].join('\n');

  function LWPrisma(canvas) {
    var gl = null; try { gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' }); } catch (e) {}
    if (!gl) return null;
    function sh(t, q) { var s = gl.createShader(t); gl.shaderSource(s, q); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { if (window.console) console.warn('LWPrisma: ' + gl.getShaderInfoLog(s)); return null; } return s; }
    var v = sh(gl.VERTEX_SHADER, VS), f = sh(gl.FRAGMENT_SHADER, FS); if (!v || !f) return null;
    var pg = gl.createProgram(); gl.attachShader(pg, v); gl.attachShader(pg, f); gl.linkProgram(pg);
    if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) return null;
    gl.useProgram(pg);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pg, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var U = {}; ['uRes', 'uDpr', 'uT', 'uR', 'uA', 'uB', 'uC', 'uTiefe', 'uEin', 'uSpiegel', 'uAus', 'uFarbe', 'uMass', 'uAn', 'uKa', 'uKb', 'uKk', 'uKnick'].forEach(function (n) { U[n] = gl.getUniformLocation(pg, n); });
    var fl = new Float32Array(N * 3), i; for (i = 0; i < N; i++) { fl[i * 3] = FARBEN[i][0]; fl[i * 3 + 1] = FARBEN[i][1]; fl[i * 3 + 2] = FARBEN[i][2]; }
    gl.uniform3fv(U.uFarbe, fl);
    gl.disable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);

    var cfg = { cx: 200, cy: 200, R: 60, dreh: 0, richtung: null, licht: null, spiegel: false, ziel: .5, ein: 400, weich: 0, lang: 300, breite: 2.2, streu: .012, tiefe: [10, -8] };
    var W = 0, H = 0, dpr = 1, an = true, laeuft = false, t0 = 0, tZ = -1, halt = false, geo = null, tFest = -1;
    var ausF = new Float32Array(N * 4), knickF = new Float32Array(N * 2);

    function groesse() {
      var r = canvas.getBoundingClientRect(); dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      var w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
      if (w !== canvas.width || h !== canvas.height) { canvas.width = w; canvas.height = h; }
      W = r.width; H = r.height; gl.viewport(0, 0, w, h);
    }
    function treffer(o, d, V, ausser) {
      var best = null;
      for (var e = 0; e < 3; e++) { if (e === ausser) continue; var a = V[e], b = V[(e + 1) % 3], ex = b[0] - a[0], ey = b[1] - a[1], det = d[0] * (-ey) + ex * d[1]; if (Math.abs(det) < 1e-9) continue;
        var rx = a[0] - o[0], ry = a[1] - o[1], s = (rx * (-ey) + ex * ry) / det, u = (d[0] * ry - d[1] * rx) / det;
        if (s > 1e-4 && u >= -1e-4 && u <= 1.0001 && (!best || s < best.s)) best = { s: s, e: e, p: [o[0] + d[0] * s, o[1] + d[1] * s] }; }
      return best;
    }
    function normale(V, e, m) { var a = V[e], b = V[(e + 1) % 3], nx = b[1] - a[1], ny = -(b[0] - a[0]), l = Math.sqrt(nx * nx + ny * ny); nx /= l; ny /= l;
      if ((a[0] - m[0]) * nx + (a[1] - m[1]) * ny < 0) { nx = -nx; ny = -ny; } return [nx, ny]; }
    function brich(d, n, eta) { var c = -(d[0] * n[0] + d[1] * n[1]), k = 1 - eta * eta * (1 - c * c); if (k < 0) return null; var q = eta * c - Math.sqrt(k); return [eta * d[0] + q * n[0], eta * d[1] + q * n[1]]; }
    /* Lage rechnen: Dreieck, Eintrittspunkt, Strahlen. Grundstellung: Spitze oben, Licht von links ansteigend (symmetrischer Durchgang), dann gedreht und gespiegelt. */
    function rechne() {
      var c = cfg, cx = c.cx, cy = c.cy, R = c.R, k, nM = brechzahl((N - 1) / 2), al0 = Math.asin(Math.min(.999, nM * .5)) - Math.PI / 6;   /* al0: Anstieg des Lichts bei symmetrischem Durchgang */
      var dr = c.richtung != null ? (c.spiegel ? Math.PI - c.richtung : c.richtung) + al0 : c.dreh, co = Math.cos(dr), si = Math.sin(dr);   /* richtung: Winkel, in dem das Licht einfällt (Bildschirm, y nach unten; PI/2 = senkrecht von oben) */
      function T(x, y) { var X = x * co - y * si, Y = x * si + y * co; if (c.spiegel) X = -X; return [cx + X, cy + Y]; }
      function Td(x, y) { var X = x * co - y * si, Y = x * si + y * co; if (c.spiegel) X = -X; return [X, Y]; }
      var v0 = [0, -R], v1 = [R * .8660254, R * .5], v2 = [-R * .8660254, R * .5];
      var V = [T(v0[0], v0[1]), T(v1[0], v1[1]), T(v2[0], v2[1])], m = [cx, cy];
      var zx = v2[0] + c.ziel * (v0[0] - v2[0]), zy = v2[1] + c.ziel * (v0[1] - v2[1]), Z = T(zx, zy);
      var d = c.licht != null ? [Math.cos(c.licht), Math.sin(c.licht)] : Td(Math.cos(al0), -Math.sin(al0)), S = [Z[0] - d[0] * c.ein, Z[1] - d[1] * c.ein];
      var h = treffer(S, d, V, -1); if (!h) return false;
      var n1 = normale(V, h.e, m), ok = 0, P = h.p, gr = {}, liste = [];
      var rf = (d[0] * n1[0] + d[1] * n1[1]), spg = [d[0] - 2 * rf * n1[0], d[1] - 2 * rf * n1[1]];
      for (k = 0; k < N; k++) {
        /* ins Glas brechen, zur nächsten Fläche laufen, hinaus brechen. Geht es dort nicht hinaus (Totalreflexion), spiegelt die Fläche den Strahl zur dritten. */
        var n = brechzahl(k), d2 = brich(d, n1, 1 / n), h2 = d2 ? treffer(P, d2, V, h.e) : null, d3 = null, knick = null, n2;
        if (h2) { n2 = normale(V, h2.e, m); d3 = brich(d2, [-n2[0], -n2[1]], n);
          if (!d3) { var q2 = d2[0] * n2[0] + d2[1] * n2[1], dr2 = [d2[0] - 2 * q2 * n2[0], d2[1] - 2 * q2 * n2[1]], h3 = treffer(h2.p, dr2, V, h2.e);
            if (h3) { var n3 = normale(V, h3.e, m); d3 = brich(dr2, [-n3[0], -n3[1]], n); knick = h2.p; h2 = h3; } } }
        if (h2 && d3) { ausF[k * 4] = h2.p[0]; ausF[k * 4 + 1] = h2.p[1]; ausF[k * 4 + 2] = d3[0]; ausF[k * 4 + 3] = d3[1]; ok++;
          knickF[k * 2] = knick ? knick[0] : h2.p[0]; knickF[k * 2 + 1] = knick ? knick[1] : h2.p[1];
          var key = h2.e + (knick ? 'r' : ''); if (!gr[key]) { gr[key] = []; liste.push(key); } gr[key].push(k); }
        else { ausF[k * 4] = P[0]; ausF[k * 4 + 1] = P[1]; ausF[k * 4 + 2] = 0; ausF[k * 4 + 3] = 0; knickF[k * 2] = P[0]; knickF[k * 2 + 1] = P[1]; }
      }
      /* Für den Zeichner: bis zu zwei Bündel (Austrittspunkt, Richtung, Öffnung), damit er weit weg vom Licht nichts rechnen muss */
      function buendel(ks) { var x = 0, y = 0, rx = 0, ry = 0, i, l, kg = 0; if (!ks) return [[-1e5, -1e5, 1, 0], 0];
        for (i = 0; i < ks.length; i++) { x += ausF[ks[i] * 4]; y += ausF[ks[i] * 4 + 1]; rx += ausF[ks[i] * 4 + 2]; ry += ausF[ks[i] * 4 + 3]; }
        l = Math.sqrt(rx * rx + ry * ry) || 1; rx /= l; ry /= l;
        for (i = 0; i < ks.length; i++) kg = Math.max(kg, Math.abs(ausF[ks[i] * 4 + 2] * ry - ausF[ks[i] * 4 + 3] * rx));
        return [[x / ks.length, y / ks.length, rx, ry], kg * 1.25 + .03]; }
      liste.sort(function (a, b) { return gr[b].length - gr[a].length; });
      var ba = buendel(gr[liste[0]]), bb = buendel(gr[liste[1]]); if (liste.length > 2) bb[1] = 50;
      geo = { V: V, S: S, P: P, Z: Z, spg: spg, ok: ok, d: d, ka: ba[0], kb: bb[0], kk: [ba[1], bb[1]], geteilt: liste.length > 1 };
      return ok > 0;
    }
    function male(zeit) {
      if (!geo) return; var c = cfg, t = tFest >= 0 ? tFest : (zeit - t0) / 1000;
      var tl = tZ < 0 ? -1 : (zeit - tZ) / 1000;   /* Zeit seit dem Zünden des Lichts */
      var strahl = halt ? 1 : Math.max(0, Math.min(1, tl / .55)), faecher = halt ? 1 : Math.max(0, Math.min(1, (tl - .5) / 1.1)), glas = halt ? 1 : Math.min(1, t / .7);
      faecher = 1 - Math.pow(1 - faecher, 2.2);
      gl.uniform2f(U.uRes, canvas.width, canvas.height); gl.uniform1f(U.uDpr, dpr); gl.uniform1f(U.uT, t % 600); gl.uniform1f(U.uR, c.R);
      gl.uniform2f(U.uA, geo.V[0][0], geo.V[0][1]); gl.uniform2f(U.uB, geo.V[1][0], geo.V[1][1]); gl.uniform2f(U.uC, geo.V[2][0], geo.V[2][1]);
      gl.uniform2f(U.uTiefe, c.tiefe[0], c.tiefe[1]);
      gl.uniform4f(U.uEin, geo.S[0], geo.S[1], geo.P[0], geo.P[1]); gl.uniform4f(U.uSpiegel, geo.P[0], geo.P[1], geo.spg[0], geo.spg[1]);
      gl.uniform4fv(U.uAus, ausF);
      gl.uniform4fv(U.uKa, geo.ka); gl.uniform4fv(U.uKb, geo.kb); gl.uniform2f(U.uKk, geo.kk[0], geo.kk[1]); gl.uniform2fv(U.uKnick, knickF); gl.uniform4f(U.uMass, c.breite, c.streu, c.lang, c.weich); gl.uniform3f(U.uAn, strahl, faecher, glas);
      gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    var letzt = 0, eilig = 0;
    function schleife(zeit) { if (!laeuft) return; if (an && !document.hidden && (zeit - letzt > 30 || eilig > 0 || (tZ > 0 && zeit - tZ < 2200))) { letzt = zeit; if (eilig > 0) eilig--; male(zeit); } requestAnimationFrame(schleife); }
    var api = {
      setze: function (neu) { for (var k in neu) cfg[k] = neu[k]; groesse(); eilig = 4; return rechne(); },
      dreh: function (w) { cfg.licht = w; eilig = 4; return rechne(); },   /* nur die Richtung des Lichts ändern (Winkel am Bildschirm, PI/2 = senkrecht von oben; null = Grundstellung) */
      N: N,
      start: function (stand) { halt = !!stand; t0 = performance.now(); if (!laeuft) { laeuft = true; requestAnimationFrame(schleife); } },
      an: function (ja) { an = !!ja; },
      stop: function () { laeuft = false; },
      zuenden: function () { if (tZ < 0) tZ = performance.now(); },   /* jetzt fällt das Licht ein */
      bild: function (t) { tFest = t; male(performance.now()); tFest = -1; },
      lage: function () { return geo; }, masse: function () { return { W: W, H: H, dpr: dpr }; }
    };
    return api;
  }
  window.LWPrisma = LWPrisma;
})();
