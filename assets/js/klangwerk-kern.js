/* Klangwerk-Kern (Lumen-Helfer „Klang-Kern“, 13.12.2026): gemeinsames Fundament im Browser für alle Klangwerk-Versuche unter /klangwerk/.
   window.KW: Start, Ausgang mit Sicherheits-Begrenzer, Laden (Opus oder MP3, echt geprüft), Spielen, Takt mit eigener Uhr im Worker,
   Bild zum Ton, Spuren (Musik in Einzelspuren), Instrument aus Einzeltönen, Harmonie-Helfer, Messen und Mitschnitt.
   Anleitung mit Beispielen: tools/klangwerk/KERN.md. Ohne Framework, ohne Bauschritt. Ohne AudioContext läuft alles stumm weiter (Takt und Bild laufen an der Seitenuhr). */
(function () {
  'use strict';
  var W = window, D = document, KW = W.KW = {};
  var AC = W.AudioContext || W.webkitAudioContext, OAC = W.OfflineAudioContext || W.webkitOfflineAudioContext;
  var MOBIL = !!(W.matchMedia && W.matchMedia('(pointer: coarse)').matches);
  var jetztMs = function () { return W.performance && performance.now ? performance.now() : Date.now(); };

  KW.version = '1.0';
  KW.VORLAUF = MOBIL ? 0.45 : 0.2;   /* so weit plant alles Getaktete voraus (Sekunden) */
  KW.RATE = 48000;                    /* Abtastrate des AudioContext und der Tondateien */
  KW.MAXSTIMMEN = 64;                 /* Obergrenze gleichzeitiger Stimmen über alles (älteste wird weich beendet) */
  KW.FORMATPROBE = '/assets/klang/kern/format';
  KW.BILDVERZUG = null;               /* Zeit vom Zeichnen bis zum Bildschirm; null = ein Bild (gemessen) */
  KW.ruhig = !!(W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches);
  KW.ctx = null; KW.ziel = null; KW.laeuft = false; KW.ohneTon = !AC; KW.gestartet = false;
  KW.protokoll = [];

  /* ---------- Ereignisse ---------- */
  var hoerer = {};
  function melde(art, a, b) {
    (hoerer[art] || []).slice().forEach(function (fn) { try { fn(a, b); } catch (e) { setTimeout(function () { throw e; }); } });
  }
  KW.auf = function (art, fn) {
    (hoerer[art] = hoerer[art] || []).push(fn);
    if (art === 'start' && KW.gestartet && startWert) Promise.resolve().then(function () { fn(startWert); });   /* spät angemeldet: trotzdem einmal */
    return function () { var l = hoerer[art] || [], i = l.indexOf(fn); if (i >= 0) l.splice(i, 1); };
  };

  /* ---------- Uhr ---------- */
  var uhrCtx = false;   /* true, sobald der AudioContext läuft: dann ist die Uhr ctx.currentTime, vorher die Seitenuhr */
  function uhr() { return uhrCtx ? KW.ctx.currentTime : jetztMs() / 1000; }
  KW.uhr = uhr;
  function rate() { return KW.ctx ? KW.ctx.sampleRate : KW.RATE; }
  function rund(t) { var r = rate(); return Math.round(t * r) / r; }
  KW.rund = rund;
  var takte = [], spurenListe = [], zq = [];
  function uhrWechsel() {
    if (uhrCtx || !KW.ctx) return;
    var d = KW.ctx.currentTime - jetztMs() / 1000; uhrCtx = true;
    takte.forEach(function (t) { t._schiebe(d); }); spurenListe.forEach(function (s) { s._schiebe(d); }); zq.forEach(function (z) { z.t += d; });
  }

  /* ---------- Protokoll ---------- */
  var protNr = 0;
  KW.merke = function (art, name, zeit, laut) {
    var e = typeof art === 'object' && art ? art : { art: art, name: name, zeit: zeit, laut: laut };
    if (e.zeit == null) e.zeit = uhr();
    e.nr = ++protNr; KW.protokoll.push(e);
    if (KW.protokoll.length > 4000) KW.protokoll.splice(0, KW.protokoll.length - 4000);
    return e;
  };

  /* ---------- Zeitgeber im Worker (läuft auch, wenn der Tab stockt oder versteckt ist) ---------- */
  var planer = [];
  function tick() {
    if (!uhrCtx && KW.ctx && KW.ctx.state === 'running') { uhrWechsel(); KW.laeuft = true; }   /* Abnahme 13.12.: Uhr sofort umhängen, nicht erst beim statechange-Ereignis */
    for (var i = 0; i < planer.length; i++) { try { planer[i](); } catch (e) { setTimeout(function () { throw e; }); } } }
  (function zeitgeber() {
    var w = null;
    try {
      var url = URL.createObjectURL(new Blob(['var i=setInterval(function(){postMessage(0)},25);onmessage=function(e){clearInterval(i);if(e.data>0)i=setInterval(function(){postMessage(0)},e.data)}'], { type: 'text/javascript' }));
      w = new Worker(url); w.onmessage = tick;
    } catch (e) { w = null; }
    if (!w) setInterval(tick, 25);
    KW._zeitgeber = w ? 'worker' : 'seite';
  })();

  /* ---------- Ausgang ---------- */
  var summe, lautG, stummG, sichtG, hallEin, ausgang = null, analyser = null, KETTE = 0, begrenzer = 'keiner';
  var stumm = false;
  try { stumm = sessionStorage.getItem('kw-ton') === 'aus'; } catch (e) {}
  var startP = null, startWert = null, bereitLos;
  KW.bereit = new Promise(function (r) { bereitLos = r; });

  /* Hall: Raum-Antwort im Browser erzeugt (dichtes Rauschen, das in 2,6 s abklingt und dabei dunkler wird, 18 ms Vorverzögerung, frühe Spiegelungen) */
  function raumAntwort(c) {
    var r = c.sampleRate, dauer = MOBIL ? 1.9 : 2.6, n = Math.floor(r * dauer), b = c.createBuffer(2, n, r), vor = Math.floor(r * 0.018);
    var tau = (MOBIL ? 1.7 : 2.3) / 6.9;
    for (var k = 0; k < 2; k++) {
      var d = b.getChannelData(k), lp = 0, s = 0;
      for (var i = vor; i < n; i++) {
        var t = (i - vor) / r, a = Math.min(1, t / 0.012) * Math.exp(-t / tau);
        var hell = 0.55 * Math.exp(-t / 0.9) + 0.08;   /* Tiefpass schließt sich mit der Zeit: der Nachhall wird dunkler */
        lp += hell * ((Math.random() * 2 - 1) - lp); d[i] = lp * a; s += d[i] * d[i];
      }
      [[0.011, 0.5], [0.017, -0.35], [0.023, 0.3], [0.031, -0.22], [0.041, 0.16]].forEach(function (x, j) {   /* frühe Spiegelungen, je Seite leicht versetzt */
        var p = vor + Math.floor(r * (x[0] + (k ? 0.0013 * (j + 1) : 0))); if (p < n) { d[p] += x[1] * 0.25; s += 0.01; }
      });
      var f = Math.sqrt(0.5 / s); for (var m = 0; m < n; m++) d[m] *= f;
    }
    return b;
  }

  /* Sicherheits-Begrenzer mit Messung (AudioWorklet): 2 ms Vorausschau, stereo gekoppelt, Schwelle -1 dBFS, danach harte Grenze ±0,999.
     Unter der Schwelle ist die Verstärkung genau 1 (greift nicht ein). Misst lückenlos Spitze vor und nach dem Begrenzer und schneidet auf Wunsch mit. */
  var WORKLET = [
    'class KwAusgang extends AudioWorkletProcessor{',
    'constructor(o){super();var p=(o&&o.processorOptions)||{};this.L=p.L||96;this.thr=p.thr||0.8913;this.rel=Math.exp(-1/(sampleRate*(p.rel||0.12)));',
    'var L=this.L;this.cap=L+2;this.dl=new Float32Array(L);this.dr=new Float32Array(L);this.pos=0;this.qi=new Float64Array(this.cap);this.qv=new Float64Array(this.cap);this.qa=0;this.qb=0;this.qn=0;',
    'this.hb=new Float64Array(L).fill(1);this.hs=L;this.hp=0;this.h=1;this.n=0;this.sE=0;this.sA=0;this.qs=0;this.cnt=0;this.gMin=1;this.melde=p.melde||1024;',
    'this.rec=0;this.cl=null;this.cr=null;this.ci=0;this.cs=0;var s=this;this.port.onmessage=function(e){var d=e.data;if(d&&d.aufnahme>0){s.rec=d.aufnahme;s.cl=null;}};}',
    'process(ins,outs){var inp=ins[0],out=outs[0],oL=out[0],oR=out[1]||out[0],iL=inp&&inp[0],iR=inp&&(inp[1]||inp[0]),N=oL.length,L=this.L,cap=this.cap,thr=this.thr;',
    'for(var k=0;k<N;k++){var a=iL?iL[k]:0,b=iR?iR[k]:0,pk=Math.max(a<0?-a:a,b<0?-b:b);if(pk>this.sE)this.sE=pk;var r=pk>thr?thr/pk:1,n=this.n++;',
    'while(this.qn>0){var la=(this.qb-1+cap)%cap;if(this.qv[la]>=r){this.qb=la;this.qn--;}else break;}',
    'this.qi[this.qb]=n;this.qv[this.qb]=r;this.qb=(this.qb+1)%cap;this.qn++;while(this.qi[this.qa]<=n-L){this.qa=(this.qa+1)%cap;this.qn--;}',
    'var m=this.qv[this.qa],h=this.h*this.rel+(1-this.rel);if(h>0.999999)h=1;if(m<h)h=m;this.h=h;',
    'this.hs+=h-this.hb[this.hp];this.hb[this.hp]=h;this.hp=(this.hp+1)%L;var g=this.hs/L;if(g>0.9999999)g=1;',
    'var p=this.pos;this.dl[p]=a;this.dr[p]=b;var ri=(p+1)%L;this.pos=ri;var x=this.dl[ri]*g,y=this.dr[ri]*g;',
    'if(x>0.999)x=0.999;else if(x<-0.999)x=-0.999;if(y>0.999)y=0.999;else if(y<-0.999)y=-0.999;oL[k]=x;if(out[1])out[1][k]=y;',
    'var q=Math.max(x<0?-x:x,y<0?-y:y);if(q>this.sA)this.sA=q;this.qs+=x*x+y*y;this.cnt++;if(g<this.gMin)this.gMin=g;',
    'if(this.rec>0){if(!this.cl){this.cl=new Float32Array(8192);this.cr=new Float32Array(8192);this.ci=0;this.cs=currentFrame+k;}this.cl[this.ci]=x;this.cr[this.ci]=y;this.ci++;this.rec--;',
    'if(this.ci===8192||this.rec===0){var l=this.cl.subarray(0,this.ci).slice(),rr=this.cr.subarray(0,this.ci).slice();this.port.postMessage({kl:l,kr:rr,ks:this.cs,fertig:this.rec===0},[l.buffer,rr.buffer]);this.cl=null;}}}',
    'if(this.cnt>=this.melde){this.port.postMessage({e:this.sE,a:this.sA,q:this.qs/(2*this.cnt),g:this.gMin,f:currentFrame+N});this.sE=0;this.sA=0;this.qs=0;this.cnt=0;this.gMin=1;}',
    'return true;}}',
    "registerProcessor('kw-ausgang',KwAusgang);"].join('\n');

  /* Messwerte: Ring der letzten Meldungen (je etwa 21 ms), daraus Pegel über ein Zeitfenster */
  var mess = [], aufnahme = null;
  function messNeu(m) { m.t = uhr(); mess.push(m); if (mess.length > 160) mess.shift(); }
  function baueKette(c) {
    summe = c.createGain(); lautG = c.createGain(); stummG = c.createGain(); sichtG = c.createGain();
    stummG.gain.value = stumm ? 0 : 1;
    KW.ziel.connect(summe); summe.connect(lautG); lautG.connect(stummG); stummG.connect(sichtG);
    hallEin = c.createGain();
    var hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 140; hp.Q.value = 0.6;   /* der Hall bekommt keine tiefen Töne: kein Dröhnen */
    var conv = c.createConvolver(); conv.normalize = false; conv.buffer = raumAntwort(c);
    var rueck = c.createGain(); rueck.gain.value = 0.9; hallEin.connect(hp); hp.connect(conv); conv.connect(rueck); rueck.connect(summe);
    analyser = c.createAnalyser(); analyser.fftSize = 2048; analyser.smoothingTimeConstant = 0; analyser.connect(c.destination);
    function notloesung() {   /* ohne AudioWorklet: weiche Kappung (WaveShaper, linear bis -1 dBFS, nie über -0,09 dBFS), Spitze aus dem Analyser */
      var ws = c.createWaveShaper(), n = 8193, k = new Float32Array(n);
      for (var i = 0; i < n; i++) { var a = (i / (n - 1) * 2 - 1) * 2, b = Math.abs(a), y = b <= 0.89 ? b : 0.89 + 0.1 * Math.tanh((b - 0.89) / 0.1); k[i] = a < 0 ? -y : y; }
      var vor = c.createGain(); vor.gain.value = 0.5; var nach = c.createGain(); nach.gain.value = 1;
      ws.curve = k; ws.oversample = 'none'; sichtG.connect(vor); vor.connect(ws); ws.connect(analyser); ausgang = ws; begrenzer = 'notloesung'; KETTE = 0;
      var puf = new Float32Array(4096); var an2 = c.createAnalyser(); an2.fftSize = 4096; ws.connect(an2);
      setInterval(function () {
        if (!KW.ctx || KW.ctx.state !== 'running') return;
        an2.getFloatTimeDomainData(puf); var s = 0, p = 0; for (var i = 0; i < puf.length; i++) { var v = puf[i]; s += v * v; if (v > p) p = v; else if (-v > p) p = -v; }
        messNeu({ e: p, a: p, q: s / puf.length, g: 1 });
      }, 50);
    }
    if (c.audioWorklet && W.AudioWorkletNode && W.Blob && W.URL) {
      var url = URL.createObjectURL(new Blob([WORKLET], { type: 'text/javascript' }));
      var L = Math.max(32, Math.round(c.sampleRate * 0.002));
      return c.audioWorklet.addModule(url).then(function () {
        var node = new AudioWorkletNode(c, 'kw-ausgang', { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [2], channelCount: 2, channelCountMode: 'explicit', channelInterpretation: 'speakers', processorOptions: { L: L, thr: 0.8913, melde: 1024 } });
        node.port.onmessage = function (e) {
          var d = e.data;
          if (d.kl) { if (aufnahme) aufnahme.teil(d); return; }
          messNeu(d);
        };
        sichtG.connect(node); node.connect(analyser); ausgang = node; begrenzer = 'worklet'; KETTE = (L - 1) / c.sampleRate;
      }).catch(notloesung);
    }
    notloesung(); return Promise.resolve();
  }

  /* iOS und Safari: im Klick fortsetzen und einen stillen Puffer spielen (schaltet den Ton frei) */
  function weckeAuf() {
    var c = KW.ctx; if (!c) return;
    try { if (c.state !== 'running' && !versteckt) c.resume(); } catch (e) {}
    try { var b = c.createBuffer(1, 1, c.sampleRate), q = c.createBufferSource(); q.buffer = b; q.connect(c.destination); q.start(0); } catch (e) {}
  }
  function amLaufen(c) {
    return new Promise(function (ok) {
      if (c.state === 'running') return ok(true);
      var fertig = false, zu = setTimeout(function () { if (!fertig) { fertig = true; ok(false); } }, 1500);
      c.addEventListener('statechange', function sc() { if (c.state === 'running' && !fertig) { fertig = true; clearTimeout(zu); c.removeEventListener('statechange', sc); ok(true); } });
    });
  }
  function ohneTonFertig() {
    KW.ohneTon = true; KW.gestartet = true; startWert = { ohneTon: true }; bereitLos(KW); melde('start', startWert); return KW;
  }
  KW.start = function (opt) {
    opt = opt || {};
    if (KW.ctx) { weckeAuf(); return startP; }
    if (startP) return startP;
    if (!AC) { startP = Promise.resolve().then(ohneTonFertig); return startP; }
    var c = null, hint = opt.latenz || 'interactive';
    try { c = new AC({ latencyHint: hint, sampleRate: KW.RATE }); } catch (e) {
      try { c = new AC({ latencyHint: hint }); } catch (e2) { try { c = new AC(); } catch (e3) { c = null; } }
    }
    if (!c) { startP = Promise.resolve().then(ohneTonFertig); return startP; }
    KW.ctx = c; KW.ohneTon = false;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}   /* iPhone: auch mit Stummschalter hörbar (der Besucher hat „mit Ton“ gewählt) */
    weckeAuf();
    KW.ziel = c.createGain();
    c.addEventListener('statechange', function () { if (c.state === 'running') { uhrWechsel(); KW.laeuft = true; } else if (!versteckt) KW.laeuft = false; });
    startP = baueKette(c).then(function () { return amLaufen(c); }).then(function (laeuft) {
      if (laeuft) { uhrWechsel(); KW.laeuft = true; }
      if (c.sampleRate !== KW.RATE) neuDekodieren();
      KW.gestartet = true; startWert = { ohneTon: false, laeuft: laeuft }; bereitLos(KW); melde('start', startWert); return KW;
    });
    return startP;
  };
  /* Ein Klick, Tippen oder Tastendruck holt einen hängenden AudioContext zurück (z. B. nach Safari-Unterbrechung) */
  ['pointerdown', 'keydown', 'touchend'].forEach(function (ev) { D.addEventListener(ev, function () { if (KW.ctx && KW.ctx.state !== 'running' && !versteckt) weckeAuf(); }, true); });

  KW.laut = function (wert, dauer) {
    if (!lautG) return; var t = KW.ctx.currentTime; lautG.gain.cancelScheduledValues(t); lautG.gain.setTargetAtTime(wert, t, Math.max(0.005, (dauer == null ? 0.3 : dauer) / 3));
  };
  var schalterListe = [];
  KW.stumm = function (an) {
    if (an === undefined) return stumm;
    stumm = !!an; try { sessionStorage.setItem('kw-ton', stumm ? 'aus' : 'an'); } catch (e) {}
    if (stummG) { var t = KW.ctx.currentTime; stummG.gain.cancelScheduledValues(t); stummG.gain.setTargetAtTime(stumm ? 0 : 1, t, 0.06); }
    schalterListe.forEach(zeigeSchalter); melde('stumm', stumm); return stumm;
  };
  function zeigeSchalter(el) { el.setAttribute('aria-pressed', stumm ? 'false' : 'true'); el.setAttribute('aria-label', stumm ? 'Ton ist aus. Einschalten' : 'Ton ist an. Ausschalten'); }
  KW.schalter = function (el) {
    if (!el || el._kw) return el; el._kw = 1; schalterListe.push(el); zeigeSchalter(el);
    el.addEventListener('click', function () { if (!KW.gestartet) { KW.stumm(false); KW.start(); } else KW.stumm(!stumm); });
    return el;
  };
  var hallSends = {};
  KW.hall = function (staerke) {
    if (!KW.ctx || !hallEin) return null; var g = KW.ctx.createGain(); g.gain.value = staerke == null ? 0.3 : staerke; g.connect(hallEin); return g;
  };
  function hallSend(s) { var k = Math.round(s * 100); if (!hallSends[k]) hallSends[k] = KW.hall(k / 100); return hallSends[k]; }

  /* ---------- Tab versteckt: weich aus, anhalten; sichtbar: weiter ---------- */
  var versteckt = false, wirAngehalten = false;
  function sichtWechsel() {
    var h = D.visibilityState === 'hidden' || D.hidden === true;
    if (h === versteckt) return; versteckt = h;
    var c = KW.ctx;
    if (c && sichtG) {
      var t = c.currentTime;
      if (h) {
        sichtG.gain.cancelScheduledValues(t); sichtG.gain.setTargetAtTime(0, t, 0.04);
        setTimeout(function () { if (versteckt && c.state === 'running') { wirAngehalten = true; c.suspend(); } }, 260);
      } else {
        var weiter = function () { var t2 = c.currentTime; sichtG.gain.cancelScheduledValues(t2); sichtG.gain.setTargetAtTime(1, t2, 0.09); };
        if (c.state !== 'running' && wirAngehalten) { wirAngehalten = false; c.resume().then(weiter, weiter); } else weiter();
      }
    }
    melde('sichtbar', !h);
    if (!h) tick();
  }
  D.addEventListener('visibilitychange', sichtWechsel);
  KW._sicht = sichtWechsel;

  /* ---------- Laden ---------- */
  var cache = {}, namen = new WeakMap(), korr = new WeakMap(), passt = new WeakMap(), offlineBufs = [], geladen = 0, off = null, fmtP = null, fmt = null;
  function offline() { if (!off && OAC) { try { off = new OAC(2, 1, KW.RATE); } catch (e) { off = null; } } return off; }
  function dekodiere(ab, mitOffline) {
    var c = KW.ctx || offline(); if (!c) return Promise.reject(new Error('kein Ton im Browser'));
    return new Promise(function (ok, nein) { var p; try { p = c.decodeAudioData(ab, ok, nein); } catch (e) { nein(e); } if (p && p.then) p.then(ok, nein); });
  }
  /* Prüfton: ein 3-kHz-Hauch (2 ms, Hann-Fenster) bei genau 0,100 s. Wo er nach dem Dekodieren liegt, verrät den Vor- bzw. Nachlauf des Formats. */
  function messeVersatz(b) {
    var r = b.sampleRate, d = b.getChannelData(0), N = Math.round(r * 0.002), tp = new Float32Array(N), i, j;
    for (i = 0; i < N; i++) tp[i] = Math.sin(2 * Math.PI * 3000 * i / r) * 0.5 * (1 - Math.cos(2 * Math.PI * i / (N - 1)));
    var soll = Math.round(r * 0.1) - Math.floor(N / 2), von = Math.max(0, Math.round(r * 0.04)), bis = Math.min(d.length - N, Math.round(r * 0.16)), best = -1, bi = -1, e = 0;
    for (i = 0; i < N; i++) e += tp[i] * tp[i];
    for (i = von; i < bis; i++) { var s = 0; for (j = 0; j < N; j++) s += d[i + j] * tp[j]; if (s > best) { best = s; bi = i; } }
    if (bi < 0 || best < 0.2 * e * 0.8) return null;   /* Prüfton soll mit 0,8 Spitze drin sein; deutlich weniger = nicht lesbar */
    return (bi - soll) / r;
  }
  function format() {
    if (fmtP) return fmtP;
    var q = /[?&]format=(opus|mp3)\b/.exec(location.search), zwang = q && q[1];
    if (!zwang) { try { var m = JSON.parse(localStorage.getItem('kw-format') || 'null'); if (m && m.v === 2 && m.ua === navigator.userAgent && m.endung) { fmt = m; fmtP = Promise.resolve(m); return fmtP; } } catch (e) {} }
    var reihe = zwang ? [zwang] : ['opus', 'mp3'];
    fmtP = (function probiere(i) {
      if (i >= reihe.length) return Promise.resolve({ endung: null, versatz: 0 });
      var e = reihe[i];
      return fetch(KW.FORMATPROBE + '.' + e).then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
        .then(function (ab) { return dekodiere(ab); })
        .then(function (b) { var v = messeVersatz(b); if (v === null) throw new Error('unlesbar'); return { v: 2, ua: navigator.userAgent, endung: e, versatz: v, gezwungen: !!zwang }; })
        .catch(function () { return probiere(i + 1); });
    })(0).then(function (f) {
      fmt = f; if (f.endung && !zwang) { try { localStorage.setItem('kw-format', JSON.stringify(f)); } catch (e) {} }
      return f;
    });
    return fmtP;
  }
  KW.format = format; KW._messeVersatz = messeVersatz;
  KW.lade = function (pfad) {
    if (cache[pfad]) return cache[pfad];
    if (!AC && !OAC) return Promise.resolve(null);
    var mitEndung = /\.(opus|ogg|mp3|wav|m4a|aac|flac|webm)$/i.test(pfad);
    var p = (mitEndung ? Promise.resolve({ endung: null, versatz: 0 }) : format()).then(function (f) {
      if (!mitEndung && !f.endung) throw new Error('Kein Tonformat lesbar: ' + pfad);
      var url = mitEndung ? pfad : pfad + '.' + f.endung;
      return fetch(url).then(function (r) { if (!r.ok) throw new Error(url + ': ' + r.status); return r.arrayBuffer(); }).then(function (ab) {
        var vorStart = !KW.ctx, kopie = vorStart ? ab.slice(0) : null;
        return dekodiere(ab).then(function (b) {
          namen.set(b, pfad); korr.set(b, mitEndung ? 0 : f.versatz); geladen++;
          if (vorStart) { offlineBufs.push({ b: b, roh: kopie }); if (KW.ctx && KW.ctx.sampleRate !== b.sampleRate) neuDekodieren(); }
          return b;
        });
      });
    });
    cache[pfad] = p; p.catch(function () { delete cache[pfad]; });
    return p;
  };
  /* Läuft der AudioContext nicht mit 48 kHz (sehr selten), werden vor dem Start geladene Dateien in seiner Rate neu dekodiert (Spielen nimmt dann still die neue Fassung) */
  function neuDekodieren() {
    offlineBufs.splice(0).forEach(function (x) {
      if (!x.roh || x.b.sampleRate === KW.ctx.sampleRate) return;
      dekodiere(x.roh.slice(0)).then(function (n) { korr.set(n, korr.get(x.b) || 0); namen.set(n, namen.get(x.b)); passt.set(x.b, n); }, function () {});
    });
  }
  KW.ladeAlle = function (liste, aufFortschritt) {
    var feld = Array.isArray(liste), keys = feld ? liste.map(function (_, i) { return i; }) : Object.keys(liste), fertig = 0;
    return Promise.all(keys.map(function (k) {
      return KW.lade(liste[k]).then(function (b) { fertig++; if (aufFortschritt) aufFortschritt(fertig / keys.length, fertig, keys.length); return b; });
    })).then(function (bufs) { if (feld) return bufs; var o = {}; keys.forEach(function (k, i) { o[k] = bufs[i]; }); return o; });
  };

  /* ---------- Spielen ---------- */
  var stimmen = [], LEER = { stopp: function () {}, zeit: 0, ende: 0, leer: true };
  KW.spiele = function (buf, o) {
    o = o || {}; var c = KW.ctx;
    /* Abnahme 13.12.: erst, wenn die Uhr auf die Audio-Uhr umgehängt ist. Vorher sind Zeiten Seitenzeiten (z. B. 80 s) und würden
       auf der Audio-Uhr (0 s) weit in der Zukunft landen: Klänge kämen viel zu spät oder stauten sich, solange der Ton noch anläuft. */
    if (!c || !uhrCtx || !buf || !KW.ziel) return LEER;
    buf = passt.get(buf) || buf;
    var t = o.zeit == null ? c.currentTime : Math.max(o.zeit, c.currentTime), r = o.rate || 1, laut = o.laut == null ? 1 : o.laut;
    var ofs = (o.versatz || 0) + (korr.get(buf) || 0), wann = t;
    if (ofs < 0) { wann = t - ofs; ofs = 0; }
    if (ofs >= buf.duration) return LEER;
    var laenge = o.dauer != null ? Math.min(o.dauer, (buf.duration - ofs) / r) : (buf.duration - ofs) / r;
    var ein = Math.min(o.ein == null ? 0.002 : o.ein, laenge / 2), aus = Math.min(o.aus == null ? (o.dauer != null ? 0.03 : 0.005) : o.aus, laenge / 2);
    var src = c.createBufferSource(), env = c.createGain(), halt = c.createGain(); src.buffer = buf; if (r !== 1) src.playbackRate.value = r;
    var ende = wann + laenge;
    if (ein > 0) { env.gain.setValueAtTime(0, wann); env.gain.linearRampToValueAtTime(laut, wann + ein); } else env.gain.setValueAtTime(laut, wann);
    env.gain.setValueAtTime(laut, Math.max(wann + ein, ende - aus)); env.gain.linearRampToValueAtTime(0, ende);
    src.connect(env); env.connect(halt); var letzt = halt, extra = o.knoten || [];
    if (o.pan) { var p = c.createStereoPanner ? c.createStereoPanner() : null; if (p) { p.pan.value = Math.max(-1, Math.min(1, o.pan)); halt.connect(p); letzt = p; extra = extra.concat(p); } }
    letzt.connect(o.ziel || KW.ziel); if (o.hall) letzt.connect(hallSend(o.hall));
    src.start(wann, ofs); src.stop(ende + 0.005);
    var v = { src: src, halt: halt, t: wann, ende: ende, gestoppt: Infinity };
    var g = {
      zeit: wann, ende: ende, quelle: src, ausgang: letzt,
      stopp: function (zeit, dauer) {
        var s = Math.max(c.currentTime, zeit == null ? c.currentTime : zeit), d = dauer == null ? 0.04 : Math.max(0.003, dauer);
        if (s >= v.gestoppt || s >= v.ende) return;
        v.gestoppt = s;
        if (s <= wann) { try { src.stop(s); } catch (e) {} return; }
        halt.gain.setTargetAtTime(0, s, d / 6); try { src.stop(Math.min(ende + 0.005, s + d)); } catch (e) {}
        v.ende = Math.min(v.ende, s + d); g.ende = v.ende;
      }
    };
    v.griff = g;
    src.onended = function () { var i = stimmen.indexOf(v); if (i >= 0) stimmen.splice(i, 1); try { letzt.disconnect(); halt.disconnect(); env.disconnect(); } catch (e) {} extra.forEach(function (k) { try { k.disconnect(); } catch (e) {} }); if (o.nachher) o.nachher(); };
    stimmen.push(v);
    if (stimmen.length > KW.MAXSTIMMEN) { var jetzt = c.currentTime, aktiv = stimmen.filter(function (x) { return x.gestoppt === Infinity && x.ende > jetzt; }); if (aktiv.length > KW.MAXSTIMMEN) aktiv[0].griff.stopp(wann, 0.03); }
    KW.merke({ zeit: wann, art: o.art || 'klang', name: o.name || namen.get(buf) || '', laut: laut });
    return g;
  };
  KW.stimmen = function () { var j = KW.ctx ? KW.ctx.currentTime : 0; return stimmen.filter(function (v) { return v.ende > j; }).length; };

  /* ---------- Takt ---------- */
  var letzterTakt = null;
  KW.takt = function (o) {
    o = o || {};
    var T = { bpm: o.bpm || 100, schlaege: o.schlaege || 4, laeuft: false, verpasst: 0 }, anker = 0, ankerS = 0, ds = 60 / T.bpm / 4, naechster = 0, gestartet = false, h = { schritt: [], schlag: [], takt: [] };
    var spt = function () { return T.schlaege * 4; };
    function zeit(n) { return rund(anker + (n - ankerS) * ds); }
    T._schiebe = function (d) { anker += d; };
    T.dauer = function (art) { return ds * ({ sechzehntel: 1, achtel: 2, schlag: 4, takt: spt() }[art || 'schlag'] || 1); };
    T.start = function (z) {
      var t = rund(z == null ? uhr() + KW.VORLAUF : z); anker = t; ankerS = 0; naechster = 0; T.laeuft = gestartet = true; T.startZeit = t; letzterTakt = T;
      if (planer.indexOf(plane) < 0) planer.push(plane);
      plane(); return t;
    };
    T.stopp = function () { T.laeuft = false; var i = planer.indexOf(plane); if (i >= 0) planer.splice(i, 1); };
    T.tempo = function (bpm) { if (gestartet) { anker = zeit(naechster); ankerS = naechster; } T.bpm = bpm; ds = 60 / bpm / 4; };
    T.zeitVon = function (takt, schlag, sech) { return zeit((takt || 0) * spt() + (schlag || 0) * 4 + (sech || 0)); };
    T.schrittZeit = zeit;
    T.jetzt = function (z) {
      var t = z == null ? KW.hoerZeit() : z, s = (t - anker) / ds + ankerS, fl = Math.floor(s), m = function (a, b) { return ((a % b) + b) % b; };
      return { schritt: fl, takt: Math.floor(fl / spt()), schlag: m(Math.floor(fl / 4), T.schlaege), sechzehntel: m(fl, 4), phase: s / 4 - Math.floor(s / 4), taktPhase: s / spt() - Math.floor(s / spt()) };
    };
    T.naechste = function (art, mv) {
      var t0 = uhr() + (mv == null ? KW.VORLAUF : mv); if (!gestartet) return rund(t0);
      var per = { sechzehntel: 1, achtel: 2, schlag: 4, takt: spt() }[art || 'sechzehntel'] || 1;
      var s = Math.ceil((t0 - anker) / ds + ankerS - 1e-7), n = Math.ceil(s / per) * per;
      while (zeit(n) < t0 - 1e-6) n += per;
      return zeit(n);
    };
    T.auf = function (art, fn) { (h[art] = h[art] || []).push(fn); return function () { var l = h[art], i = l.indexOf(fn); if (i >= 0) l.splice(i, 1); }; };
    function ruf(l, n, t, info) { for (var i = 0; i < l.length; i++) { try { l[i](n, t, info); } catch (e) { setTimeout(function () { throw e; }); } } }
    function plane() {
      if (!T.laeuft) return;
      if (KW.ctx && uhrCtx && KW.ctx.state !== 'running') return;   /* angehalten (Tab versteckt): die Zeit steht, nichts planen */
      var j = uhr(), bis = j + KW.VORLAUF;
      if (zeit(naechster) < j + 0.004) {   /* Hänger: Verpasstes auslassen, auf dem Raster weiter */
        var n = ankerS + Math.ceil((j + 0.004 - anker) / ds); if (n > naechster) { T.verpasst += n - naechster; naechster = n; }
      }
      var schutz = 0;
      while (zeit(naechster) < bis && schutz++ < 256) {
        var n2 = naechster++, t = zeit(n2), info = { takt: Math.floor(n2 / spt()), schlag: Math.floor(n2 / 4) % T.schlaege, sechzehntel: n2 % 4 };
        if (n2 % spt() === 0) ruf(h.takt, n2 / spt(), t, info);
        if (n2 % 4 === 0) { ruf(h.schlag, n2 / 4, t, info); }
        ruf(h.schritt, n2, t, info);
      }
    }
    T._plane = plane;
    takte.push(T);
    return T;
  };

  /* ---------- Bild zum Ton ---------- */
  var bildFr = 1 / 60, bildLetzt = 0, raf = 0;
  KW.hoerZeit = function () {
    var c = KW.ctx; if (!c || !uhrCtx) return uhr();
    var lat = (c.outputLatency || 0) + (c.baseLatency || 0);
    if (c.state !== 'running') return c.currentTime - lat - KETTE;
    if (c.getOutputTimestamp) {
      try {
        var ts = c.getOutputTimestamp();
        if (ts && ts.contextTime > 0 && ts.performanceTime > 0) {
          var t = ts.contextTime + (jetztMs() - ts.performanceTime) / 1000;
          if (t <= c.currentTime + 0.02 && t > c.currentTime - 0.6) { KW._hoerArt = 'getOutputTimestamp'; return t - KETTE; }
        }
      } catch (e) {}
    }
    KW._hoerArt = 'outputLatency'; return c.currentTime - lat - KETTE;
  };
  function bild(ts) {
    raf = 0;
    if (bildLetzt) { var d = (ts - bildLetzt) / 1000; if (d > 0.004 && d < 0.1) bildFr += (d - bildFr) * 0.1; }
    bildLetzt = ts;
    var verzug = KW.BILDVERZUG == null ? bildFr : KW.BILDVERZUG, hz = KW.hoerZeit() + verzug, grenze = hz + bildFr / 2;
    var faellig = [];
    for (var i = zq.length - 1; i >= 0; i--) if (zq[i].t <= grenze) { faellig.push(zq[i]); zq.splice(i, 1); }
    faellig.sort(function (a, b) { return a.t - b.t; });
    faellig.forEach(function (z) { if (hz - z.t > 0.35) return; try { z.fn(z.t, hz - z.t); } catch (e) { setTimeout(function () { throw e; }); } });
    if (zq.length) raf = requestAnimationFrame(bild); else bildLetzt = 0;
  }
  KW.zeichneZu = function (zeit, fn) {
    var z = { t: zeit, fn: fn }; zq.push(z); if (!raf) raf = requestAnimationFrame(bild);
    return function () { var i = zq.indexOf(z); if (i >= 0) zq.splice(i, 1); };
  };

  /* ---------- Spuren (Musik in Einzelspuren) ---------- */
  KW.spuren = function (bufs, o) {
    o = o || {};
    var eigen = !o.takt, takt = o.takt || KW.takt({ bpm: o.bpm || 100, schlaege: o.schlaege || 4 });
    var takte_ = o.takte || 4, nach = o.nachklang == null ? 1 : o.nachklang, S = { laeuft: false, takt: takt }, sp = {}, namenL = Object.keys(bufs);
    var startZ = 0, L = 0, k = 0, gesamt = null, quellen = [], ausVon = Infinity, rundeH = [], frisch = true;
    /* S.auf('runde', fn(k, t0)): je Schleife einmal, sobald sie geplant wird (t0 = Audio-Zeit ihrer Eins, etwa 0,6 s im Voraus).
       Dort Bilder zum Ton planen: KW.zeichneZu(t0 + note.t, …) mit den Zeiten aus dem Partitur-JSON. */
    S.auf = function (art, fn) { if (art !== 'runde') return function () {}; rundeH.push(fn); return function () { var i = rundeH.indexOf(fn); if (i >= 0) rundeH.splice(i, 1); }; };
    namenL.forEach(function (n) {
      var an = !o.an || o.an.indexOf(n) >= 0, voll = o.laut && o.laut[n] != null ? o.laut[n] : 1;
      sp[n] = { buf: bufs[n], voll: voll, soll: an ? voll : 0, hz: null, g: null, f: null };
    });
    function knoten() {
      if (gesamt || !KW.ctx) return !!gesamt;
      var c = KW.ctx; gesamt = c.createGain(); gesamt.connect(o.ziel || KW.ziel);
      namenL.forEach(function (n) {
        var s = sp[n]; s.f = c.createBiquadFilter(); s.f.type = 'lowpass'; s.f.Q.value = 0.5; s.f.frequency.value = s.hz || c.sampleRate / 2;
        s.g = c.createGain(); s.g.gain.value = s.soll; s.f.connect(s.g); s.g.connect(gesamt);
        var hs = typeof o.hall === 'number' ? o.hall : o.hall && o.hall[n]; if (hs) s.g.connect(hallSend(hs));
      });
      return true;
    }
    function anfang(i) { return rund(startZ + i * L); }
    function wannZeit(w) {
      var c = KW.ctx, j = c ? c.currentTime : uhr();
      if (w == null || w === 'sofort') return j;
      if (w === 'schlag' || w === 'takt') return takt.naechste(w, 0.03);
      return Math.max(j, +w);
    }
    S._schiebe = function (d) { startZ += d; };
    function plane() {
      if (!S.laeuft || !KW.ctx || !knoten()) return;
      var c = KW.ctx; if (c.state !== 'running') return;
      var j = c.currentTime, bis = j + Math.max(KW.VORLAUF, 0.6);
      while (anfang(k) < bis) {
        var t0 = anfang(k), t1 = anfang(k + 1), spaet = 0;
        if (t1 <= j + 0.02) { k++; continue; }                    /* ganz verpasst: auslassen */
        if (t0 < j + 0.01) spaet = j + 0.02 - t0;                  /* angebrochen: mitten im Raster einsteigen */
        if (t0 >= ausVon) break;
        namenL.forEach(function (n) {
          var s = sp[n], b = s.buf && (passt.get(s.buf) || s.buf); if (!b) return;
          var ofs = (korr.get(b) || 0) + spaet, wann = t0 + spaet; if (ofs < 0) { wann -= ofs; ofs = 0; }
          var ende = Math.min(t1 + nach, wann + (b.duration - ofs)); if (ende <= wann) return;
          var q = c.createBufferSource(); q.buffer = b; var ziel = s.f, eg = null, erste = frisch;
          if (nach > 0 || spaet > 0 || erste) {
            eg = c.createGain(); var f = Math.min(0.02, Math.max(0.003, nach));
            /* Abnahme 13.12.: Die Tonwerkstatt legt den Anlauf der Noten auf Schlag 0 ans Ende der Schleife; die Datei beginnt darum mitten im
               Anschlag (gemessen: erste Probe 0,064). In der ersten Runde gibt es keine Runde davor: 4 ms einblenden, sonst knackt der Start. */
            if (spaet > 0) { eg.gain.setValueAtTime(0, wann); eg.gain.linearRampToValueAtTime(1, wann + 0.01); }
            else if (erste) { eg.gain.setValueAtTime(0, wann); eg.gain.linearRampToValueAtTime(1, wann + 0.004); }
            if (nach > 0) { eg.gain.setValueAtTime(1, ende - f); eg.gain.linearRampToValueAtTime(0, ende); }
            q.connect(eg); eg.connect(ziel);
          } else q.connect(ziel);
          q.start(wann, ofs); q.stop(ende);
          var qi = { q: q, eg: eg, ende: ende }; quellen.push(qi);
          q.onended = function () { var i = quellen.indexOf(qi); if (i >= 0) quellen.splice(i, 1); try { q.disconnect(); if (eg) eg.disconnect(); } catch (e) {} };
        });
        frisch = false; KW.merke({ zeit: t0 + spaet, art: 'spur', name: 'schleife ' + k, laut: 1 });
        for (var ri = 0; ri < rundeH.length; ri++) { try { rundeH[ri](k, t0); } catch (e) { (function (e) { setTimeout(function () { throw e; }); })(e); } }
        k++;
      }
    }
    S.start = function (z) {
      if (S.laeuft) return startZ;
      var t;
      /* Abnahme 13.12.: Läuft ein mitgegebener Takt noch nicht, startet er mit (vorher lief er nicht, S.ein(…, 'takt') lag dann neben dem Raster) */
      if (eigen || !takt.laeuft) { t = rund(z == null ? uhr() + KW.VORLAUF : z); takt.start(t); } else t = z == null ? takt.naechste('takt') : rund(z);
      L = takte_ * takt.schlaege * 60 / takt.bpm; startZ = t; k = 0; frisch = true; ausVon = Infinity; S.laeuft = true; S.startZeit = t; S.dauer = L;
      if (knoten()) { var c = KW.ctx; gesamt.gain.cancelScheduledValues(c.currentTime); gesamt.gain.setValueAtTime(1, Math.max(c.currentTime, t - 0.001)); }
      if (planer.indexOf(plane) < 0) planer.push(plane);
      plane(); return t;
    };
    S.stopp = function (wann, dauer) {
      if (!S.laeuft) return; var t = wannZeit(wann), d = dauer == null ? 0.3 : dauer; S.laeuft = false; ausVon = t;
      var i = planer.indexOf(plane); if (i >= 0) planer.splice(i, 1);
      if (eigen) takt.stopp();
      if (gesamt) { gesamt.gain.cancelScheduledValues(t); gesamt.gain.setTargetAtTime(0, t, Math.max(0.005, d / 6)); }
      quellen.forEach(function (x) { try { x.q.stop(Math.min(x.ende, t + d + 0.02)); } catch (e) {} });
    };
    S.laut = function (n, wert, dauer, wann) {
      var s = sp[n]; if (!s) return; s.soll = wert; if (wert > 0) s.voll = wert;
      if (!s.g) return; var t = wannZeit(wann), d = dauer == null ? 0.05 : dauer;
      s.g.gain.cancelScheduledValues(t);
      s.g.gain.setTargetAtTime(wert, t, Math.max(0.0012, d / 3));   /* auch dauer 0 weich (ca. 5 ms): ein harter Sprung knackt */
    };
    S.ein = function (n, wann, dauer) { var s = sp[n]; if (s) S.laut(n, s.voll, dauer == null ? 0.08 : dauer, wann); };
    S.aus = function (n, wann, dauer) { var s = sp[n]; if (!s) return; var v = s.voll; S.laut(n, 0, dauer == null ? 0.6 : dauer, wann); s.voll = v; };
    S.filter = function (n, hz, dauer) {
      var s = sp[n]; if (!s) return; var ny = (KW.ctx ? KW.ctx.sampleRate : KW.RATE) / 2; s.hz = Math.max(40, Math.min(ny, hz));
      if (!s.f) return; var c = KW.ctx, t = c.currentTime, fr = s.f.frequency, d = dauer == null ? 0.3 : dauer;
      fr.cancelScheduledValues(t); fr.setValueAtTime(Math.max(40, fr.value), t);
      if (d <= 0) fr.setValueAtTime(s.hz, t); else fr.exponentialRampToValueAtTime(s.hz, t + d);
    };
    S.stand = function () {
      var z = KW.hoerZeit(), i = L ? Math.floor((z - startZ) / L) : 0, r = {};
      namenL.forEach(function (n) { r[n] = { laut: sp[n].soll, an: sp[n].soll > 0, filter: sp[n].hz }; });
      return { laeuft: S.laeuft, schleife: i, position: L ? z - startZ - i * L : 0, dauer: L, start: startZ, spuren: r, quellen: quellen.length };
    };
    S.setze = function (n, buf) { if (sp[n]) sp[n].buf = buf; };   /* Spur-Puffer nachreichen (z. B. nachgeladen); greift ab der nächsten Schleife */
    spurenListe.push(S);
    return S;
  };

  /* ---------- Instrument aus Einzeltönen ---------- */
  var hz = KW.hz = function (m) { return 440 * Math.pow(2, (m - 69) / 12); };
  KW.midi = function (f) { return 69 + 12 * Math.log(f / 440) / Math.LN2; };
  KW.instrument = function (o) {
    o = o || {};
    var I = { name: o.name || 'instrument', geladen: false }, proben = [], letzt = {}, aktiv = [];
    var stimmenMax = o.stimmen || 12, ausklang = o.ausklang == null ? 0.3 : o.ausklang, laut0 = o.laut == null ? 0.8 : o.laut;
    I.lade = function () {
      var ks = Object.keys(o.proben || {});
      return Promise.all(ks.map(function (k) { return KW.lade(o.proben[k]).then(function (b) { return { midi: +k, buf: b }; }); })).then(function (l) {
        proben = l.filter(function (x) { return x.buf; }).sort(function (a, b) { return a.midi - b.midi; }); I.geladen = proben.length > 0; return I;
      });
    };
    I.aktiv = function () { var j = KW.ctx ? KW.ctx.currentTime : 0; aktiv = aktiv.filter(function (v) { return v.ende > j; }); return aktiv.length; };
    I.spiele = function (midi, zeit, so) {
      so = so || {}; var c = KW.ctx; if (!c || !uhrCtx || !proben.length || !KW.ziel) return null;
      var t = zeit == null ? c.currentTime : Math.max(zeit, c.currentTime), l = letzt[midi];
      if (l != null && Math.abs(t - l) < 0.03) return null;   /* derselbe Ton nicht öfter als alle 30 ms */
      letzt[midi] = t;
      var p = proben[0]; for (var i = 1; i < proben.length; i++) if (Math.abs(proben[i].midi - midi) < Math.abs(p.midi - midi)) p = proben[i];
      var st = Math.max(0, Math.min(1, so.staerke == null ? 0.7 : so.staerke));
      var jetzt = c.currentTime; aktiv = aktiv.filter(function (v) { return v.ende > jetzt && v.ende > t; });
      while (aktiv.length >= stimmenMax) { var alt = aktiv.shift(); alt.stopp(t, 0.05); }
      var hell = c.createBiquadFilter(); hell.type = 'lowpass'; hell.Q.value = 0.4; hell.frequency.value = Math.min(c.sampleRate / 2, hz(midi) * (1.6 + 14 * st * st) + 400);
      hell.connect(so.ziel || o.ziel || KW.ziel);
      var hs = so.hall != null ? so.hall : o.hall; if (hs) hell.connect(hallSend(hs));
      var g = KW.spiele(p.buf, {
        zeit: t, rate: Math.pow(2, (midi - p.midi) / 12), laut: laut0 * (0.18 + 0.82 * Math.pow(st, 1.5)), pan: so.pan,
        dauer: so.dauer != null ? so.dauer + ausklang : null, aus: so.dauer != null ? ausklang : 0.005, ein: 0.002, ziel: hell, knoten: [hell], art: 'ton', name: I.name + ' ' + midi
      });
      if (g.leer) { hell.disconnect(); return null; }
      aktiv.push(g); return g;
    };
    I.stopp = function (zeit, dauer) { aktiv.forEach(function (g) { g.stopp(zeit, dauer == null ? 0.15 : dauer); }); aktiv = []; };
    return I;
  };

  /* ---------- Harmonie ---------- */
  var LEITERN = { dur: [0, 2, 4, 5, 7, 9, 11], moll: [0, 2, 3, 5, 7, 8, 10], pentatonik: [0, 2, 4, 7, 9], mollpentatonik: [0, 3, 5, 7, 10], dorisch: [0, 2, 3, 5, 7, 9, 10],
    lydisch: [0, 2, 4, 6, 7, 9, 11], mixolydisch: [0, 2, 4, 5, 7, 9, 10], harmonisch: [0, 2, 3, 5, 7, 8, 11], chromatisch: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] };
  var AKKORDE = { dur: [0, 4, 7], moll: [0, 3, 7], sus2: [0, 2, 7], sus4: [0, 5, 7], add9: [0, 4, 7, 14], madd9: [0, 3, 7, 14], maj7: [0, 4, 7, 11], m7: [0, 3, 7, 10], '7': [0, 4, 7, 10], quinte: [0, 7, 12], vermindert: [0, 3, 6] };
  KW.LEITERN = LEITERN; KW.AKKORDE = AKKORDE;
  KW.tonleiter = function (grundton, art, von, bis) {
    var st = LEITERN[art || 'dur'] || LEITERN.dur, g = ((grundton % 12) + 12) % 12, l = [];
    for (var m = von == null ? 0 : von; m <= (bis == null ? 127 : bis); m++) if (st.indexOf((m - g + 120) % 12) >= 0) l.push(m);
    return l;
  };
  KW.einrasten = function (midi, menge) {
    if (!menge || !menge.length) return Math.round(midi);
    var best = menge[0]; for (var i = 1; i < menge.length; i++) { var d = Math.abs(menge[i] - midi), e = Math.abs(best - midi); if (d < e || (d === e && menge[i] > best)) best = menge[i]; }
    return best;
  };
  KW.akkord = function (grundton, art, umkehrung) {
    var l = (AKKORDE[art || 'dur'] || AKKORDE.dur).map(function (x) { return grundton + x; });
    for (var i = 0; i < (umkehrung || 0); i++) l.push(l.shift() + 12);
    return l;
  };

  /* ---------- Messen und Prüfen ---------- */
  KW.messer = function () { return analyser; };
  KW.db = function (x) { return x > 0 ? 20 * Math.log(x) / Math.LN10 : -Infinity; };
  KW.pegel = function (fenster) {
    var f = fenster == null ? 0.3 : fenster, t = uhr() - f, rms = 0, sp = 0, ein = 0, g = 1, n = 0;
    for (var i = mess.length - 1; i >= 0; i--) { var m = mess[i]; if (m.t < t && n) break; rms += m.q; n++; if (m.a > sp) sp = m.a; if (m.e > ein) ein = m.e; if (m.g < g) g = m.g; }
    return { rms: n ? Math.sqrt(rms / n) : 0, spitze: sp, spitzeEin: ein, reduktion: KW.db(g), fenster: f };
  };
  KW.mitschnitt = function (sekunden) {
    if (begrenzer !== 'worklet' || !ausgang || !ausgang.port) return Promise.reject(new Error('Mitschnitt braucht AudioWorklet'));
    if (aufnahme) return Promise.reject(new Error('Es läuft schon ein Mitschnitt'));
    var c = KW.ctx, n = Math.round(sekunden * c.sampleRate), L = new Float32Array(n), R = new Float32Array(n), i = 0, erst = -1;
    return new Promise(function (ok) {
      aufnahme = { teil: function (d) {
        if (erst < 0) erst = d.ks; L.set(d.kl.subarray(0, Math.min(d.kl.length, n - i)), i); R.set(d.kr.subarray(0, Math.min(d.kr.length, n - i)), i); i += d.kl.length;
        if (d.fertig || i >= n) { aufnahme = null; ok({ rate: c.sampleRate, start: (erst / c.sampleRate) - KETTE, kette: KETTE, links: L, rechts: R }); }
      } };
      ausgang.port.postMessage({ aufnahme: n });
    });
  };
  KW.stand = function () {
    var c = KW.ctx, p = KW.pegel();
    return {
      zeit: uhr(), hoer: KW.hoerZeit(), laeuft: KW.laeuft, ohneTon: KW.ohneTon, gestartet: KW.gestartet, zustand: c ? c.state : 'keiner', stumm: stumm, versteckt: versteckt,
      takt: letzterTakt && letzterTakt.laeuft ? letzterTakt.jetzt() : null, pegel: p.rms, spitze: p.spitze, spitzeEin: p.spitzeEin, reduktion: p.reduktion,
      stimmen: KW.stimmen(), geladen: geladen, format: fmt ? fmt.endung : null, formatVersatz: fmt ? fmt.versatz : null, begrenzer: begrenzer, zeitgeber: KW._zeitgeber,
      latenz: c ? { basis: c.baseLatency || 0, ausgabe: c.outputLatency || 0, kette: KETTE, art: KW._hoerArt || null, rate: c.sampleRate } : null, vorlauf: KW.VORLAUF, bild: bildFr
    };
  };

  /* ---------- Seitengerüst: Start-Ebene, Ton-Schalter ---------- */
  function bindeSeite() {
    [].forEach.call(D.querySelectorAll('[data-kw-ton]'), KW.schalter);
    var eb = D.querySelector('[data-kw-start-ebene]'), h = D.documentElement; if (!eb) return;
    var kn = eb.querySelector('[data-kw-start]');
    function los() {
      if (h.classList.contains('kw-gestartet')) return;
      h.classList.add('kw-gestartet'); KW.start(); eb.classList.add('kw-weg');
      /* Lumen 13.12.: erst den Fokus abgeben, dann verstecken (sonst warnt Chrome: aria-hidden auf einem Element mit Fokus) */
      if (eb.contains(D.activeElement)) { try { D.activeElement.blur(); } catch (e) {} }
      eb.setAttribute('aria-hidden', 'true');
      setTimeout(function () { eb.hidden = true; var m = D.querySelector('main'); if (m) { m.setAttribute('tabindex', '-1'); try { m.focus({ preventScroll: true }); } catch (e) {} } }, 900);
    }
    if (kn) { kn.addEventListener('click', los); try { kn.focus({ preventScroll: true }); } catch (e) {} }
    D.addEventListener('keydown', function (e) {
      if (h.classList.contains('kw-gestartet') || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); los(); }
    });
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', bindeSeite); else bindeSeite();
})();
