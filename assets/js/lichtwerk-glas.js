/* Lichtwerk-Glas (Lumen, 10.12.2026): das Prisma als echter, dreidimensionaler Glaskörper. Das Zeichen von „Lichtwerk by Leon Oßendorf“.
   Leon zur Runde davor (flaches Prisma mit Lichtstrahl und Farbfächer): „Das Prisma muss krasser sein. Das muss detailliert, gut aussehen, 3D sein, hochwertig
   aussehen vor allem. Das ist ja mein Image, mein CI. Das ist besonders wichtig.“ Und: „wichtig ist, den Reveal-Effekt noch nicht vorwegzunehmen, mit dem
   Prisma später“. Deshalb hier KEIN Lichtstrahl und KEIN Farbfächer: nur der Glaskörper selbst, wie ein Produktfoto vor Schwarz.
   Wie es gerechnet wird (alles im Bildpunkt-Programm, ohne Bibliothek):
   - Körper: dreiseitiges Prisma mit runden Kanten (Abstandsfunktion), in den Raum gedreht, leicht perspektivisch gesehen.
   - Jeder Sehstrahl wird an der Oberfläche gespiegelt (Fresnel) und ins Glas gebrochen, läuft im Glas bis zur nächsten Fläche, wird dort hinaus gebrochen oder
     (Totalreflexion) weiter gespiegelt, bis zu vier Flächen weit. Das ergibt die Facetten, durch die man die Rückkanten sieht.
   - Das geschieht für 6 Wellenlängen mit leicht verschiedener Brechzahl: An den Kanten der Lichter entstehen feine Farbsäume, wie bei echtem Glas.
   - Umgebung: ein dunkles Studio mit weichen Lichtwannen (vorn links oben, ein schmaler Streifen rechts, zwei Streifen hinter dem Glas, ein Aufheller unten).
   Aufruf: var g = LWGlas(canvas); g.setze({ h, zoom, ab:[x,y], disp }); g.jeBild = function (sek) { g.lage(gier, nick, roll); g.licht(staerke, schwenk); };
   g.start(); g.an(false) hält an; g.bild(sek) malt ein Standbild. Ohne WebGL liefert LWGlas null. */
(function () {
  'use strict';
  var NW = 6;
  function gk(l, m, s1, s2) { var t = (l - m) / (l < m ? s1 : s2); return Math.exp(-.5 * t * t); }
  /* Farbe je Wellenlänge (CIE-Normkurve, Näherung Wyman/Sloan/Shirley 2013), so gewichtet, dass alle zusammen Weiß ergeben */
  var FARBEN = (function () {
    var f = [], sum = [0, 0, 0], i;
    for (i = 0; i < NW; i++) {
      var l = 640 - 190 * i / (NW - 1);
      var x = 1.056 * gk(l, 599.8, 37.9, 31.0) + .362 * gk(l, 442.0, 16.0, 26.7) - .065 * gk(l, 501.1, 20.4, 26.2);
      var y = .821 * gk(l, 568.8, 46.9, 40.5) + .286 * gk(l, 530.9, 16.3, 31.1);
      var z = 1.217 * gk(l, 437.0, 11.8, 36.0) + .681 * gk(l, 459.0, 26.0, 13.8);
      var c = [Math.max(0, 3.2406 * x - 1.5372 * y - .4986 * z), Math.max(0, -.9689 * x + 1.8758 * y + .0415 * z), Math.max(0, .0557 * x - .2040 * y + 1.0570 * z)];
      f.push(c); sum[0] += c[0]; sum[1] += c[1]; sum[2] += c[2];
    }
    for (i = 0; i < NW; i++) { f[i][0] /= sum[0]; f[i][1] /= sum[1]; f[i][2] /= sum[2]; }
    return f;
  })();

  var VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  var FS = [
    'precision highp float;',
    'const int NW=' + NW + ';',
    'uniform vec2 uRes,uAb;uniform float uT,uH,uZoom,uLicht,uSchw,uPx,uDisp;',
    'uniform mat3 uRot;uniform vec3 uW[NW];',
    'const float RR=.05,FAS=.075,K3=1.7320508;',
    /* Abstand zum Prisma mit runden Kanten (gleichseitiges Dreieck, Inkreis .5, entlang z gestreckt) */
    'float sdTri(vec2 p,float r){p.x=abs(p.x)-r;p.y=p.y+r/K3;if(p.x+K3*p.y>0.)p=vec2(p.x-K3*p.y,-K3*p.x-p.y)/2.;p.x-=clamp(p.x,-2.*r,0.);return -length(p)*sign(p.y);}',
    'float sdf(vec3 p){vec2 d=vec2(sdTri(p.xy,(.5-RR)*K3),abs(p.z)-(uH-RR));return min(max(d.x,d.y),0.)+length(max(d,0.))-RR;}',
    /* im Glas: nächste Fläche in Strahlrichtung */
    'void fl(vec3 q,float dd,vec3 p,vec3 d,inout float t,inout vec3 n){float a=dot(q,d);if(a>1e-5){float b=(dd-dot(q,p))/a;if(b<t){t=b;n=q;}}}',
    'void aus(vec3 p,vec3 d,out float t,out vec3 n){t=1e5;n=vec3(0.,0.,1.);',
    ' fl(vec3(0.,-1.,0.),.5,p,d,t,n);fl(vec3(.8660254,.5,0.),.5,p,d,t,n);fl(vec3(-.8660254,.5,0.),.5,p,d,t,n);fl(vec3(0.,0.,1.),uH,p,d,t,n);fl(vec3(0.,0.,-1.),uH,p,d,t,n);}',
    /* Flächennormale mit runder Kante: Nahe einer Kante mischt sich die Nachbarfläche hinein */
    'vec3 fase(vec3 p,out float ka){vec3 m=vec3(0.);float w,sw=0.;',
    ' w=max(0.,1.-(.5+p.y)/FAS);m+=vec3(0.,-1.,0.)*w;sw+=w;w=max(0.,1.-(.5-dot(vec2(.8660254,.5),p.xy))/FAS);m+=vec3(.8660254,.5,0.)*w;sw+=w;',
    ' w=max(0.,1.-(.5-dot(vec2(-.8660254,.5),p.xy))/FAS);m+=vec3(-.8660254,.5,0.)*w;sw+=w;w=max(0.,1.-(uH-p.z)/FAS);m+=vec3(0.,0.,1.)*w;sw+=w;w=max(0.,1.-(uH+p.z)/FAS);m+=vec3(0.,0.,-1.)*w;sw+=w;',
    ' ka=clamp(sw-1.,0.,1.);return normalize(m);}',
    /* Studio: weiche Lichtflächen */
    'float feld(vec3 d,vec3 n,vec3 u,vec2 g,float w){float z=dot(d,n);if(z<.05)return 0.;u=normalize(u-n*dot(u,n));vec3 v=cross(n,u);vec2 q=vec2(dot(d,u),dot(d,v))/z;vec2 e=smoothstep(g+w,g-w,abs(q));return e.x*e.y;}',
    'vec3 env(vec3 d){',
    ' float cs=cos(uSchw),sn=sin(uSchw);d.xz=vec2(cs*d.x-sn*d.z,sn*d.x+cs*d.z);',
    ' vec3 c=vec3(.004,.006,.011)+vec3(.012,.019,.042)*smoothstep(-.4,1.,d.y);',
    ' c+=feld(d,normalize(vec3(-.55,.62,.56)),vec3(.7,0.,.7),vec2(.52,.3),.10)*vec3(1.,.985,.96)*3.6;',     /* Hauptlicht links oben vorn */
    ' c+=feld(d,normalize(vec3(.9,.12,.42)),vec3(0.,1.,0.),vec2(.95,.065),.035)*vec3(.8,.9,1.)*2.8;',        /* schmaler Streifen rechts vorn */
    ' c+=feld(d,normalize(vec3(-.74,.0,-.67)),vec3(0.,1.,0.),vec2(.9,.15),.07)*vec3(.68,.82,1.)*3.2;',       /* Streifen hinten links */
    ' c+=feld(d,normalize(vec3(.58,.28,-.76)),vec3(0.,1.,0.),vec2(.75,.09),.05)*vec3(1.,.95,.88)*3.;',      /* Streifen hinten rechts */
    ' c+=feld(d,normalize(vec3(.05,.5,-.86)),vec3(1.,0.,0.),vec2(.2,.2),.2)*vec3(.6,.75,1.)*.9;',            /* weicher Schein hinten oben */
    ' c+=feld(d,normalize(vec3(0.,-.92,.25)),vec3(1.,0.,0.),vec2(1.5,.28),.22)*vec3(.5,.62,.95)*.55;',       /* Aufheller unten */
    ' c+=vec3(.02,.032,.07)*smoothstep(.25,-1.,d.z)*(.6+.4*d.y);',   /* weiter, weicher Schein hinter dem Glas: Der Blick durchs Glas ist nie ganz schwarz */
    ' return c*uLicht;}',
    'void main(){',
    ' vec2 uv=(gl_FragCoord.xy-.5*uRes)/min(uRes.x,uRes.y)*2.*uZoom+uAb;',
    ' vec3 ro=vec3(uv*.25,9.),rd=normalize(vec3(uv*.75,-9.));',     /* schwache Perspektive: etwas Tiefe, ohne das Zeichen zu verzerren */
    ' vec3 o=ro*uRot,d=rd*uRot;',
    ' float R2=1.03+uH*uH,b=dot(o,d),h=b*b-(dot(o,o)-R2);',
    ' vec3 col=vec3(0.);float fest=0.;',
    ' if(h>0.){',
    '  float sq=sqrt(h),t=-b-sq,md=1e5,ds=1.;bool hit=false;',
    '  for(int i=0;i<64;i++){ds=sdf(o+d*t);md=min(md,ds);if(ds<.001){hit=true;break;}t+=ds;if(t>-b+sq)break;}',
    '  if(hit){',
    '   vec3 p=o+d*t;vec2 e=vec2(.0025,0.);',
    '   vec3 n=normalize(vec3(sdf(p+e.xyy)-sdf(p-e.xyy),sdf(p+e.yxy)-sdf(p-e.yxy),sdf(p+e.yyx)-sdf(p-e.yyx)));',
    '   float cs=max(0.,-dot(d,n)),F=.045+.955*pow(1.-cs,5.);',
    '   float ka0,ka;fase(p,ka0);',
    '   col+=F*env(uRot*reflect(d,n));',
    '   vec3 tr=vec3(0.);',
    '   for(int w=0;w<NW;w++){',
    '    float ior=1.47+uDisp*(float(w)/float(NW-1)-.5);',
    '    vec3 q=p-n*.006,r=refract(d,n,1./ior),acc=vec3(0.);float thr=1.,weg=0.;',
    '    for(int k=0;k<4;k++){',
    '     float te;vec3 ne;aus(q,r,te,ne);q+=r*te;weg+=te;',
    '     vec3 nn=fase(q,ka),ra=refract(r,-nn,ior);',
    '     acc+=thr*vec3(.5,.64,1.)*.22*ka*ka*uLicht*exp(-weg*.25);',     /* Kanten hinten im Glas fangen Licht */
    '     if(dot(ra,ra)>.5){float Fe=.045+.955*pow(1.-max(0.,dot(ra,nn)),5.);acc+=thr*(1.-Fe)*env(uRot*ra)*exp(-weg*vec3(.085,.04,.012));thr*=Fe;if(thr<.03)break;}',
    '     r=reflect(r,nn);if(dot(r,ne)>-.02)r=reflect(r,ne);q-=ne*.004;',
    '    }',
    '    tr+=uW[w]*acc;',
    '   }',
    '   col+=(1.-F)*tr;',
    '   col+=vec3(.016,.022,.04)*uLicht+vec3(.66,.78,1.)*.44*ka0*ka0*uLicht;',      /* ein Hauch Eigenhelligkeit, damit der Körper vor Schwarz steht */
    '   fest=1.;',
    '  }else if(md<uPx*1.6){float a=1.-md/(uPx*1.6);col+=vec3(.55,.68,.95)*.16*a*uLicht;}',   /* weicher Rand statt Treppchen */
    ' }',
    ' col=1.-exp(-col*1.55);col=pow(col,vec3(.92));',
    ' float al=clamp(max(col.r,max(col.g,col.b))*1.5+fest*.2*uLicht,0.,1.);',
    ' gl_FragColor=vec4(col,al);}'
  ].join('\n');

  function LWGlas(canvas) {
    var gl = null; try { gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' }); } catch (e) {}
    if (!gl) return null;
    function sh(t, q) { var s = gl.createShader(t); gl.shaderSource(s, q); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { if (window.console) console.warn('LWGlas: ' + gl.getShaderInfoLog(s)); return null; } return s; }
    var v = sh(gl.VERTEX_SHADER, VS), f = sh(gl.FRAGMENT_SHADER, FS); if (!v || !f) return null;
    var pg = gl.createProgram(); gl.attachShader(pg, v); gl.attachShader(pg, f); gl.linkProgram(pg);
    if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) { if (window.console) console.warn('LWGlas: ' + gl.getProgramInfoLog(pg)); return null; }
    gl.useProgram(pg);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pg, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var U = {}; ['uRes', 'uAb', 'uT', 'uH', 'uZoom', 'uLicht', 'uSchw', 'uPx', 'uDisp', 'uRot', 'uW'].forEach(function (n) { U[n] = gl.getUniformLocation(pg, n); });
    var fw = new Float32Array(NW * 3), i; for (i = 0; i < NW; i++) { fw[i * 3] = FARBEN[i][0]; fw[i * 3 + 1] = FARBEN[i][1]; fw[i * 3 + 2] = FARBEN[i][2]; }
    gl.uniform3fv(U.uW, fw); gl.disable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);

    var cfg = { h: .62, zoom: 1.4, ab: [0, .22], disp: .085 }, rot = new Float32Array(9), staerke = 1, schwenk = 0;
    var an = true, laeuft = false, t0 = 0, letzt = 0, neu = true;
    function groesse() {
      var r = canvas.getBoundingClientRect(), dpr = 2;   /* immer doppelte Auflösung: glatte Kanten am Rechner, genug Schärfe am Handy, ohne die Grafikkarte zu überladen */
      var w = Math.max(2, Math.round(r.width * dpr)), h = Math.max(2, Math.round(r.height * dpr));
      if (w !== canvas.width || h !== canvas.height) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h); neu = true;
    }
    /* Drehung Objekt → Welt: erst rollen (um z), dann gieren (um y), dann nicken (um x) */
    function lage(gier, nick, roll) {
      var cy = Math.cos(gier), sy = Math.sin(gier), cx = Math.cos(nick), sx = Math.sin(nick), cz = Math.cos(roll || 0), sz = Math.sin(roll || 0);
      var m00 = cy * cz, m01 = -cy * sz, m02 = sy, m10 = sx * sy * cz + cx * sz, m11 = -sx * sy * sz + cx * cz, m12 = -sx * cy, m20 = -cx * sy * cz + sx * sz, m21 = cx * sy * sz + sx * cz, m22 = cx * cy;
      rot[0] = m00; rot[1] = m10; rot[2] = m20; rot[3] = m01; rot[4] = m11; rot[5] = m21; rot[6] = m02; rot[7] = m12; rot[8] = m22; neu = true;   /* spaltenweise */
    }
    lage(-.5, .22, 0);
    function male(sek) {
      gl.uniform2f(U.uRes, canvas.width, canvas.height); gl.uniform2f(U.uAb, cfg.ab[0], cfg.ab[1]); gl.uniform1f(U.uT, sek % 600);
      gl.uniform1f(U.uH, cfg.h); gl.uniform1f(U.uZoom, cfg.zoom); gl.uniform1f(U.uDisp, cfg.disp);
      gl.uniform1f(U.uPx, 2 * cfg.zoom / Math.min(canvas.width, canvas.height));
      gl.uniform1f(U.uLicht, staerke); gl.uniform1f(U.uSchw, schwenk); gl.uniformMatrix3fv(U.uRot, false, rot);
      gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3); neu = false;
    }
    var api = {
      setze: function (c) { for (var k in c) cfg[k] = c[k]; groesse(); },
      groesse: groesse, lage: lage,
      licht: function (s, w) { if (s !== staerke || w !== schwenk) { staerke = s; schwenk = w || 0; neu = true; } },
      jeBild: null, ruhe: false,
      start: function () { t0 = performance.now(); if (!laeuft) { laeuft = true; requestAnimationFrame(schleife); } },
      an: function (ja) { an = !!ja; }, stop: function () { laeuft = false; },
      bild: function (sek) { if (api.jeBild) api.jeBild(sek); male(sek); }
    };
    /* höchstens 30 Bilder je Sekunde, und nur, wenn sich etwas geändert hat */
    function schleife(zeit) {
      if (!laeuft) return;
      if (an && !document.hidden && zeit - letzt > (api.ruhe ? 46 : 30)) { var sek = (zeit - t0) / 1000; if (api.jeBild) api.jeBild(sek); if (neu) { letzt = zeit; male(sek); } }
      requestAnimationFrame(schleife);
    }
    return api;
  }
  window.LWGlas = LWGlas;
})();
