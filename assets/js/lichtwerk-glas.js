/* Lichtwerk-Glas (Lumen, 10.12.2026): das Prisma als echter, dreidimensionaler Glaskörper. Das Zeichen von „Lichtwerk by Leon Oßendorf“.
   Leon zur Runde davor (flaches Prisma mit Lichtstrahl und Farbfächer): „Das Prisma muss krasser sein. Das muss detailliert, gut aussehen, 3D sein, hochwertig
   aussehen vor allem. Das ist ja mein Image, mein CI. Das ist besonders wichtig.“ Und: „wichtig ist, den Reveal-Effekt noch nicht vorwegzunehmen, mit dem
   Prisma später“. Deshalb zuerst KEIN Lichtstrahl und KEIN Farbfächer: nur der Glaskörper selbst, wie ein Produktfoto vor Schwarz.
   Leon danach (10.12.): „8 ist am besten, aber da fehlt jetzt irgendwie das Licht. Das Licht, was sich bricht, soll irgendwie rein. Das Bunte soll irgendwie
   rein.“ „Es soll aber weiterhin eher wie ein Logo oder Zusatz zu Lichtwerk aussehen und nicht den Reveal später vorwegnehmen.“ Deshalb zwei kleine,
   abschaltbare Lichteffekte, alle im Maßstab des Zeichens: strahl (feiner weißer Strahl hinein, kurzer Farbfächer heraus) und bunt (farbige Lichter im
   Studio und farbig leuchtende Kanten: Die Farben liegen im Glas selbst).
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
    'uniform vec3 uStr;uniform vec2 uEf,uE,uX,uFr,uFv;uniform float uFort,uBr,uBunt;',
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
    /* Spektrum von Rot (0) bis Violett (1), weich und leuchtend */
    'vec3 spek(float s){s=clamp(s,0.,1.)*6.;vec3 c=vec3(1.,.16,.12);c=mix(c,vec3(1.,.5,.08),smoothstep(0.,1.,s));c=mix(c,vec3(1.,.88,.18),smoothstep(1.,2.,s));c=mix(c,vec3(.22,1.,.38),smoothstep(2.,3.,s));',
    ' c=mix(c,vec3(.12,.78,1.),smoothstep(3.,4.,s));c=mix(c,vec3(.24,.36,1.),smoothstep(4.,5.,s));return mix(c,vec3(.62,.28,1.),smoothstep(5.,6.,s));}',
    'float strecke(vec2 p,vec2 a,vec2 b,out float h){vec2 pa=p-a,ba=b-a;h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h);}',
    /* Studio: weiche Lichtflächen */
    'float feld(vec3 d,vec3 n,vec3 u,vec2 g,float w){float z=dot(d,n);if(z<.05)return 0.;u=normalize(u-n*dot(u,n));vec3 v=cross(n,u);vec2 q=vec2(dot(d,u),dot(d,v))/z;vec2 e=smoothstep(g+w,g-w,abs(q));return e.x*e.y;}',
    'vec3 env(vec3 d){',
    ' float cs=cos(uSchw),sn=sin(uSchw);d.xz=vec2(cs*d.x-sn*d.z,sn*d.x+cs*d.z);',
    ' vec3 c=vec3(.004,.006,.011)+vec3(.012,.019,.042)*smoothstep(-.4,1.,d.y);',
    ' c+=feld(d,normalize(vec3(-.55,.62,.56)),vec3(.7,0.,.7),vec2(.52,.3),.10)*vec3(1.,.985,.96)*3.6;',     /* Hauptlicht links oben vorn */
    ' c+=feld(d,normalize(vec3(.9,.12,.42)),vec3(0.,1.,0.),vec2(.95,.065),.035)*mix(vec3(.8,.9,1.),spek(.5-d.y*.62)*1.5,uBunt*.5)*2.8;',        /* schmaler Streifen rechts vorn */
    ' c+=feld(d,normalize(vec3(-.74,.0,-.67)),vec3(0.,1.,0.),vec2(.9,.15),.07)*mix(vec3(.68,.82,1.),spek(.5+d.y*.6)*1.5,uBunt*.5)*3.2;',       /* Streifen hinten links */
    ' c+=feld(d,normalize(vec3(.58,.28,-.76)),vec3(0.,1.,0.),vec2(.75,.09),.05)*mix(vec3(1.,.95,.88),spek(.42-d.y*.7)*1.5,uBunt*.5)*3.;',      /* Streifen hinten rechts */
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
    '     acc+=thr*mix(vec3(.5,.64,1.)*.22,spek(fract(q.x*.5+q.y*.42+q.z*.3+.45))*.5,uBunt)*ka*ka*uLicht*exp(-weg*.25);',     /* Kanten hinten im Glas fangen Licht */
    '     if(dot(ra,ra)>.5){float Fe=.045+.955*pow(1.-max(0.,dot(ra,nn)),5.);acc+=thr*(1.-Fe)*env(uRot*ra)*exp(-weg*vec3(.085,.04,.012));thr*=Fe;if(thr<.03)break;}',
    '     r=reflect(r,nn);if(dot(r,ne)>-.02)r=reflect(r,ne);q-=ne*.004;',
    '    }',
    '    tr+=uW[w]*acc;',
    '   }',
    '   col+=(1.-F)*tr;',
    '   col+=vec3(.016,.022,.04)*uLicht+mix(vec3(.66,.78,1.)*.44,spek(fract(p.x*.5+p.y*.42+p.z*.3+.45+.5*cs))*.8,uBunt)*ka0*ka0*uLicht;',      /* ein Hauch Eigenhelligkeit, damit der Körper vor Schwarz steht */
    '   fest=1.;',
    '  }else if(md<uPx*1.6){float a=1.-md/(uPx*1.6);col+=vec3(.55,.68,.95)*.16*a*uLicht;}',   /* weicher Rand statt Treppchen */
    ' }',
    ' col=1.-exp(-col*1.55);col=pow(col,vec3(.92));',
    ' float al=clamp(max(col.r,max(col.g,col.b))*1.5+fest*.2*uLicht,0.,1.);',
    ' vec3 li=vec3(0.);',
    /* Strahl: weißer Faden bis zur linken Fläche, im Glas breiter und schwächer, rechts heraus ein kurzer Fächer. uFort lässt ihn beim Auftritt hineinlaufen. */
    ' if(uStr.x+uStr.y+uStr.z>0.){',
    '  float h1,d1=strecke(uv,uEf,uE,h1),w=uBr;',
    '  li+=uStr.x*vec3(1.,.985,.96)*(exp(-d1*d1/(w*w))+.22*exp(-d1*d1/(w*w*36.)))*smoothstep(0.,.6,h1)*smoothstep(0.,.1,uFort*2.-h1);',
    '  float h2,d2=strecke(uv,uE,uX,h2),w2=w*(1.3+2.2*h2);',
    '  li+=uStr.y*mix(vec3(1.),spek(.5-(cross(vec3(uX-uE,0.),vec3(uv-uE,0.)).z/length(uX-uE))/(w2*2.6)),.75*h2)*(exp(-d2*d2/(w2*w2))*.55+.12*exp(-d2*d2/(w2*w2*16.)))*smoothstep(0.,.2,(uFort-.5)*5.-h2);',
    '  vec2 q=uv-uX;float rr=length(q),L=.5*(length(uFr)+length(uFv));',
    '  float a0=atan(uFr.x*uFv.y-uFr.y*uFv.x,dot(uFr,uFv)),a=atan(uFr.x*q.y-uFr.y*q.x,dot(uFr,q)),sf=a/a0;',
    '  float kante=smoothstep(-.34,.16,sf)*smoothstep(1.34,.84,sf)*smoothstep(0.,.06,dot(normalize(uFr+uFv),q));',
    '  float fall=exp(-rr/(L*.62))*(.55+.45*L*.25/(rr+.25*L))*smoothstep(1.3*L,.3*L,rr);',
    '  li+=uStr.z*mix(vec3(1.),spek(sf),smoothstep(0.,.22*L,rr))*kante*fall*2.3*smoothstep(0.,.3,(uFort-.7)*4.-rr/L);',
    '  li+=(uStr.x*exp(-dot(uv-uE,uv-uE)/(w*w*40.))*.35*smoothstep(.45,.55,uFort)+uStr.z*exp(-rr*rr/(w*w*60.))*.5*smoothstep(.65,.8,uFort))*vec3(1.,.98,.95);',
    ' }',
    ' li*=uLicht;float lm=max(li.r,max(li.g,li.b));',
    ' col+=li;al=clamp(al+lm,0.,1.);',
    ' col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.*step(.002,al);',     /* feines Rauschen gegen Farbstufen */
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
    var U = {}; ['uRes', 'uAb', 'uT', 'uH', 'uZoom', 'uLicht', 'uSchw', 'uPx', 'uDisp', 'uRot', 'uW', 'uStr', 'uEf', 'uE', 'uX', 'uFr', 'uFv', 'uFort', 'uBr', 'uBunt'].forEach(function (n) { U[n] = gl.getUniformLocation(pg, n); });
    var fw = new Float32Array(NW * 3), i; for (i = 0; i < NW; i++) { fw[i * 3] = FARBEN[i][0]; fw[i * 3 + 1] = FARBEN[i][1]; fw[i * 3 + 2] = FARBEN[i][2]; }
    gl.uniform3fv(U.uW, fw); gl.disable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);

    /* strahl: Stärke [hinein, im Glas, Fächer]; sw: Steigung des einfallenden Strahls; sz: Tiefe der Strahlebene im Glas; sl/fl: Länge von Strahl und Fächer;
       fa: halbe Öffnung des Fächers; fd: wie weit der Fächer nach unten abknickt; sb: Strahlbreite; fort: Auftritt 0…1; bunt: farbige Lichter und Kanten */
    var cfg = { h: .62, zoom: 1.4, ab: [0, .22], disp: .085, strahl: [0, 0, 0], sw: .325, sz: 0, sl: 1.5, fl: 1.1, fa: .1, fd: .36, sb: .011, fort: 1, bunt: 0 }, rot = new Float32Array(9), staerke = 1, schwenk = 0;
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
    /* Punkt des Körpers → Bildebene (wie der Sehstrahl im Programm: schwache Perspektive) */
    function pr(x, y, z) { var wx = rot[0] * x + rot[3] * y + rot[6] * z, wy = rot[1] * x + rot[4] * y + rot[7] * z, wz = rot[2] * x + rot[5] * y + rot[8] * z, k = 1 / (1 - wz / 12); return [wx * k, wy * k]; }
    function male(sek) {
      gl.uniform2f(U.uRes, canvas.width, canvas.height); gl.uniform2f(U.uAb, cfg.ab[0], cfg.ab[1]); gl.uniform1f(U.uT, sek % 600);
      gl.uniform1f(U.uH, cfg.h); gl.uniform1f(U.uZoom, cfg.zoom); gl.uniform1f(U.uDisp, cfg.disp);
      gl.uniform1f(U.uPx, 2 * cfg.zoom / Math.min(canvas.width, canvas.height));
      gl.uniform1f(U.uLicht, staerke); gl.uniform1f(U.uSchw, schwenk); gl.uniformMatrix3fv(U.uRot, false, rot);
      var st = cfg.strahl, z = cfg.sz;
      gl.uniform3f(U.uStr, st[0], st[1], st[2]); gl.uniform1f(U.uFort, cfg.fort); gl.uniform1f(U.uBr, cfg.sb); gl.uniform1f(U.uBunt, cfg.bunt);
      if (st[0] + st[1] + st[2] > 0) {
        /* Der Strahl läuft in der Ebene des Dreiecks: links hinein (Flächenmitte), waagerecht durchs Glas, rechts hinaus und dabei nach unten gebrochen */
        var E = pr(-.433, .25, z), X = pr(.433, .25, z), F = pr(-.433 - cfg.sl * Math.cos(cfg.sw), .25 - cfg.sl * Math.sin(cfg.sw), z);
        var ar = -(cfg.fd - cfg.fa), av = -(cfg.fd + cfg.fa), R = pr(.433 + cfg.fl * Math.cos(ar), .25 + cfg.fl * Math.sin(ar), z), V = pr(.433 + cfg.fl * Math.cos(av), .25 + cfg.fl * Math.sin(av), z);
        gl.uniform2f(U.uEf, F[0], F[1]); gl.uniform2f(U.uE, E[0], E[1]); gl.uniform2f(U.uX, X[0], X[1]); gl.uniform2f(U.uFr, R[0] - X[0], R[1] - X[1]); gl.uniform2f(U.uFv, V[0] - X[0], V[1] - X[1]);
      }
      gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3); neu = false;
    }
    var api = {
      setze: function (c) { for (var k in c) cfg[k] = c[k]; groesse(); },
      wert: function (k, v) { if (cfg[k] !== v) { cfg[k] = v; neu = true; } },   /* einzelner Wert je Bild, ohne neu zu messen */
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
