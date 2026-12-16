/* Klangwerk, Versuch 2 „Film im Takt“, Runde 3 (15.12.2026): ein bildschirmfüllendes Musikvideo im Trailer-Schnitt.
   Die Seite schneidet den Film live: Jedes Filmbild wird einzeln dekodiert (WebCodecs VideoDecoder, eigener Bild-Index
   in /assets/klang/film/golf-770.json) und allein aus der Hör-Uhr gewählt (KW.hoerZeit). Darum sitzt jeder Treffer im
   Bild auf dem Schlag, auf dem er klingt. Plan (Stücke, Treffer, Worte, Abschnitte): /assets/klang/film/film.json aus
   tools/klangwerk/film_plan.py. Die Rechnung „Schlag -> Bild“ steht dort im Kopf und hier in bildBei().
   Ohne VideoDecoder: Standbild, das auf die Treffer reagiert. Mit „weniger Bewegung“: nur Standbilder, die auf den
   Schlägen wechseln, ohne Stoß und Blitz. Prüfen: python tools/klangwerk/film_pruefe.py (window.KWFilm). */
(function () {
  'use strict';
  var W = window, D = document, KW = W.KW;
  if (!KW) return;
  var buehne = D.querySelector('[data-fi]');
  if (!buehne) return;
  var B = '/assets/klang/film/';
  /* Fassung (16.12.): Plan, Film und Musik kommen von der Seite (data-fi-plan, data-fi-video, data-fi-mix), sonst der Trailer-Schnitt der Runde 3 */
  var DS = buehne.dataset, PLAN_URL = DS.fiPlan || B + 'film.json', VID_URL = DS.fiVideo || B + 'golf-770.json', MIX_URL = DS.fiMix || B + 'film-mix';
  var LAUT = 0.7;                   /* Mischung -16 LUFS, im Kern mit 0,7 gespielt */
  var VORAUS = 1.1;                 /* so weit im Voraus werden Bilder dekodiert (Sekunden) */
  var BLITZ = 0.5, STOSS = 0.085;   /* Aufhellen und Näherrücken beim stärksten Treffer */
  function q(s) { return buehne.querySelector(s); }
  var el = {
    film: q('[data-fi-film]'), wort: q('[data-fi-wort]'), leiste: q('[data-fi-leiste]'), stand: q('[data-fi-stand]'),
    name: q('[data-fi-name]'), ende: q('[data-fi-ende]'), nochmal: q('[data-fi-nochmal]'), hinweis: q('[data-fi-hinweis]'),
    halt: q('[data-fi-halt]'), unter: q('[data-fi-unter]')
  };
  var g = el.film.getContext('2d', { alpha: false });
  var RUHIG = !!KW.ruhig;

  /* ---------- Prüf-Protokoll ---------- */
  var BILDLOG = [], TREFFERLOG = [];
  function merke(art, name, zeit, mehr) {
    var e = { art: art, name: name, zeit: zeit == null ? KW.uhr() : zeit };
    if (mehr) for (var k in mehr) e[k] = mehr[k];
    return KW.merke(e);
  }

  /* ---------- Plan ---------- */
  var P = null, SS = 0.48, ST = [], TR = [], RUHE = [], ENDE_P = 68, HX = {};
  function richte(d) {
    P = d; SS = d.schlag_s; ENDE_P = d.schlaege;
    if (d.wort_art) buehne.classList.add('fi-art-' + d.wort_art);
    ST = d.stuecke.map(function (x, i) {
      if (x.length < 3) return { i: i, s: x[0], b: x[1], leer: true };
      return { i: i, s: x[0], b: x[1], a: x[2], z: x[3], k: x[4], m: x[5], h0: x[6], h1: x[7], z0: x[8], z1: x[9], fx: x[10], fy: x[11], e: x[12],
        px0: x.length > 13 ? x[13] : 0.5, px1: x.length > 14 ? x[14] : (x.length > 13 ? x[13] : 0.5) };
    });
    /* Hochkant: je Filmbild, wo der Ausschnitt liegen kann (kleinste und größte Mitte) */
    HX = {};
    function merkeHX(n, a, b) { var h = HX[n]; if (!h) HX[n] = [Math.min(a, b), Math.max(a, b)]; else { h[0] = Math.min(h[0], a, b); h[1] = Math.max(h[1], a, b); } }
    ST.forEach(function (t) { if (t.leer) return; for (var n = Math.min(t.a, t.z); n <= Math.max(t.a, t.z); n++) merkeHX(n, t.px0, t.px1); });
    if (d.ende_bild) for (var ne = d.ende_bild.a; ne <= d.ende_bild.z; ne++) merkeHX(ne, d.ende_bild.px == null ? 0.5 : d.ende_bild.px, d.ende_bild.px == null ? 0.5 : d.ende_bild.px);
    TR = d.treffer.slice().sort(function (a, b) { return a.schlag - b.schlag; });
    TR.forEach(function (t, j) {
      t.nr = j;
      for (var i = 0; i < ST.length; i++) if (Math.abs(ST[i].s - t.schlag) < 1e-6) { ST[i].treffer = t; break; }
    });
    /* Ruhige Fassung: je Treffer ein Standbild auf dem Schlag, dazu ruhige Einstellungen ohne Treffer */
    TR.forEach(function (t) { if (t.art !== 'stottern') RUHE.push([t.schlag, t.bild]); });
    var i = 0;
    while (i < ST.length) {
      var j = i; while (j + 1 < ST.length && !ST[i].leer && ST[j + 1].e === ST[i].e) j++;
      var s = ST[i].s, b = ST[j].b, hat = false;
      TR.forEach(function (t) { if (t.schlag >= s - 1e-6 && t.schlag < b - 1e-6) hat = true; });
      if (!ST[i].leer && !hat && (d.wirkung === 0 || Math.abs(s * 2 - Math.round(s * 2)) < 1e-6) && b - s >= 1 - 1e-6) RUHE.push([s, ST[i].a]);
      i = j + 1;
    }
    RUHE.sort(function (a, b) { return a[0] - b[0]; });
    baueLeiste();
  }
  function kurve(u, k) { u = u < 0 ? 0 : u > 1 ? 1 : u; return k > 0 ? Math.pow(u, k) : 1 - Math.pow(1 - u, -k); }
  var stZeiger = 0;
  function stueckBei(p) {
    if (!ST.length || p < 0 || p >= ST[ST.length - 1].b - 1e-9) return null;
    var i = stZeiger;
    if (i >= ST.length || ST[i].s - 1e-9 > p) i = 0;
    while (i < ST.length - 1 && ST[i].b - 1e-9 <= p) i++;
    stZeiger = i; return ST[i];
  }
  /* Was bei Schlag p zu sehen ist. aus: {st, n, n2, frac, hell, zoom, fx, fy}; n === null heißt schwarz. */
  function bildBei(p, aus) {
    aus = aus || {};
    var st = stueckBei(p);
    aus.st = st; aus.n = null; aus.n2 = null; aus.frac = 0; aus.hell = 1; aus.zoom = 1; aus.fx = 0.5; aus.fy = 0.5; aus.px = 0.5;
    if (!st) {
      if (ST.length && p >= ST[ST.length - 1].b - 1e-9) {
        var eb = P.ende_bild, anz0 = eb.z - eb.a, pos0 = Math.min(anz0, (p - ENDE_P) / 8 * anz0), i0 = Math.floor(pos0);
        aus.n = eb.a + i0; aus.n2 = Math.min(eb.z, aus.n + 1); aus.frac = pos0 - i0; aus.hell = eb.h; aus.zoom = eb.zo; aus.px = eb.px == null ? 0.5 : eb.px;
      }
      return aus;
    }
    if (st.leer) return aus;
    var u = (p - st.s) / (st.b - st.s), w = kurve(u, st.k), anz = Math.abs(st.z - st.a) + 1, r = st.z >= st.a ? 1 : -1, i;
    if (st.m) {
      var pos = (anz - 1) * w; i = Math.min(anz - 1, Math.floor(pos + 1e-9));
      aus.n = st.a + r * i; aus.n2 = st.a + r * Math.min(anz - 1, i + 1); aus.frac = pos - i;
    } else {
      i = Math.min(anz - 1, Math.floor(anz * w + 1e-6));
      aus.n = aus.n2 = st.a + r * i;
    }
    aus.hell = st.h0 + (st.h1 - st.h0) * u; aus.zoom = st.z0 + (st.z1 - st.z0) * u; aus.fx = st.fx; aus.fy = st.fy; aus.px = st.px0 + (st.px1 - st.px0) * u;
    return aus;
  }
  function ruhigBei(p, aus) {
    bildBei(p, aus);
    if (aus.n === null) return aus;
    var n = null;
    for (var i = 0; i < RUHE.length && RUHE[i][0] <= p + 1e-9; i++) n = RUHE[i][1];
    aus.n = aus.n2 = n; aus.frac = 0; aus.zoom = 1; aus.fx = aus.fy = 0.5; aus.px = HX[n] ? (HX[n][0] + HX[n][1]) / 2 : 0.5;
    return aus;
  }
  function balkenBei(p) {
    var bk = P.balken, v = 0;
    for (var i = 0; i < bk.length - 1; i++) {
      if (p >= bk[i][0] && p < bk[i + 1][0]) { v = bk[i][1] + (bk[i + 1][1] - bk[i][1]) * (p - bk[i][0]) / (bk[i + 1][0] - bk[i][0]); break; }
    }
    return v;
  }
  function trefferBei(p) { var t = null; for (var i = 0; i < TR.length && TR[i].schlag <= p + 1e-9; i++) t = TR[i]; return t; }
  function abschnittBei(p) {
    var a = P.abschnitte;
    for (var i = a.length - 1; i >= 0; i--) if (p >= a[i].von - 1e-9) return i;
    return 0;
  }

  /* ---------- Laden ---------- */
  var VID = null, BIN = [], KARTE = {}, PUF = null, POSTER = null;
  function json(u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(u + ': ' + r.status); return r.json(); }); }
  function bin(u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(u + ': ' + r.status); return r.arrayBuffer(); }); }
  function fang(p) { return p.catch(function (e) { merke('ladefehler', String(e && e.message || e)); return null; }); }
  var vidP = json(VID_URL).then(function (v) {
    VID = v; v.index.forEach(function (x) { KARTE[x[0]] = x; });
    return v;
  });
  var planP = json(PLAN_URL).then(function (d) { richte(d); return d; });
  var teil0P = vidP.then(function (v) { return bin(v.teile[0].datei); }).then(function (x) { BIN[0] = new Uint8Array(x); });
  var grundP = Promise.all([planP, teil0P]).then(function () {
    groessen(); if (!RUHIG) baueKorn(); aufwaermen();
    try { return Promise.resolve(vStart()).catch(function () { vOhne(); return false; }); } catch (e) { vOhne(); return false; }
  });
  var mixP = fang(KW.lade(MIX_URL).then(function (b) { PUF = b; return b; }));
  var restP = null;
  function ladeTeil(t) {
    if (BIN[t]) return Promise.resolve();
    return fang(bin(VID.teile[t].datei).then(function (x) { BIN[t] = new Uint8Array(x); pumpe(); }));
  }
  function ladeRest() {             /* nach dem Start: alle weiteren Teile, einer nach dem anderen */
    if (restP) return restP;
    restP = grundP.then(function () {
      var p = Promise.resolve();
      for (var t = 1; t < VID.teile.length; t++) (function (t) { p = p.then(function () { return ladeTeil(t); }); })(t);
      return p;
    });
    return restP;
  }
  grundP.then(function () { if (V.ok && VID.teile.length > 1) ladeTeil(1); }, function () {});   /* Teil 1 schon im Leerlauf */

  /* ---------- Video: Dekoder mit eigenem Bild-Index ---------- */
  var V = { ok: false, dec: null, cfg: null, schluessel: [], cache: {}, geo: {}, brauche: {}, unterwegs: {}, letztes: -1, dekodiert: 0, fehlt: 0, fehler: 0, verworfen: 0, gezeichnet: 0, lang: 0, maxDt: 0, langListe: [] };
  function b64(s) { var r = atob(s), u = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) u[i] = r.charCodeAt(i); return u; }
  function vStart() {
    if (typeof W.VideoDecoder !== 'function' || typeof W.EncodedVideoChunk !== 'function' || !W.VideoDecoder.isConfigSupported) { vOhne(); return false; }
    V.schluessel = VID.schluessel.slice().sort(function (a, b) { return a - b; });
    V.cfg = { codec: VID.codec, description: b64(VID.avcC), codedWidth: VID.breite, codedHeight: VID.hoehe, optimizeForLatency: true };
    return VideoDecoder.isConfigSupported(V.cfg).then(function (r) {
      if (!r || !r.supported) { vOhne(); return false; }
      vNeu(); V.ok = true; return true;
    }, function () { vOhne(); return false; });
  }
  function vOhne() {                /* kein VideoDecoder: Standbild, das auf die Treffer reagiert */
    V.ok = false; merke('ohne-video', '');
    el.hinweis.hidden = false;
    el.hinweis.textContent = 'Dieser Browser zeigt den Film nicht. Die Musik läuft trotzdem, am Computer mit Chrome oder Edge siehst du alles.';
    if (VID && !POSTER) { var im = new Image(); im.onload = function () { POSTER = im; }; im.src = VID.standbild; }
  }
  function vNeu() {
    V.dec = new VideoDecoder({ output: vAusgabe, error: function (e) {
      V.fehler++; merke('videofehler', String(e && e.message || e)); V.letztes = -1; V.unterwegs = {};
      setTimeout(function () { try { vNeu(); } catch (x) { vOhne(); } }, 30);
    } });
    V.dec.configure(V.cfg); V.letztes = -1; V.unterwegs = {};
  }
  function vAusgabe(fr) {
    var n = Math.round(fr.timestamp / 40000); delete V.unterwegs[n]; V.dekodiert++;
    if (!V.brauche[n] || V.cache[n]) { fr.close(); return; }
    /* so groß, wie die Leinwand es braucht. Hochkant: nur der Streifen, in dem der Ausschnitt liegen kann, in voller Schärfe */
    var iw = VID.breite, ih = VID.hoehe, opt, x0 = 0, bw = iw, q = 1, lage = FL.nr;
    V.cache[n] = 'wird';
    function fertig(bm) {
      fr.close();
      if (V.cache[n] === 'wird' && V.brauche[n] && lage === FL.nr) { V.cache[n] = bm; V.geo[n] = [x0, q]; } else { if (V.cache[n] === 'wird') delete V.cache[n]; bm.close(); }
    }
    function daneben() { fr.close(); if (V.cache[n] === 'wird') delete V.cache[n]; }
    if (FL.hoch) {
      var hx = HX[n] || [0, 1], halb = FL.sw0 / 2 + 24;
      x0 = Math.max(0, Math.floor(hx[0] * iw - halb)); bw = Math.min(iw, Math.ceil(hx[1] * iw + halb)) - x0;
      createImageBitmap(fr, x0, 0, bw, ih).then(fertig, daneben);
    } else {
      var w = Math.min(iw, Math.round(iw * FL.dw / FL.sw0 * 1.2)), h = Math.round(w * ih / iw);
      q = w / iw;
      createImageBitmap(fr, w < iw ? { resizeWidth: w, resizeHeight: h, resizeQuality: 'medium' } : undefined).then(fertig, daneben);
    }
  }
  function vSchluesselVor(n) { var k = V.schluessel[0]; for (var i = 0; i < V.schluessel.length && V.schluessel[i] <= n; i++) k = V.schluessel[i]; return k; }
  function vSende(m) {
    var ix = KARTE[m]; if (!ix || !BIN[ix[1]]) return;
    V.dec.decode(new EncodedVideoChunk({ type: ix[4] ? 'key' : 'delta', timestamp: m * 40000, data: BIN[ix[1]].subarray(ix[2], ix[2] + ix[3]) }));
    V.unterwegs[m] = true; V.letztes = m;
  }
  /* liste: benötigte Filmbilder in Reihenfolge des Bedarfs. Fehlendes wird ab dem passenden Schlüsselbild dekodiert. */
  function vBrauche(liste) {
    var neu = {}, i, n;
    for (i = 0; i < liste.length; i++) neu[liste[i]] = true;
    V.brauche = neu;
    for (n in V.cache) if (!neu[n] && V.cache[n] !== 'wird') { try { V.cache[n].close(); } catch (e) {} delete V.cache[n]; delete V.geo[n]; V.verworfen++; }
    if (!V.ok || !V.dec || V.dec.state !== 'configured') return;
    var budget = 12;                /* je 40 ms höchstens 12 Bilder an den Dekoder */
    for (i = 0; i < liste.length && budget > 0; i++) {
      n = liste[i];
      if (V.cache[n] || V.unterwegs[n] || !KARTE[n] || !BIN[KARTE[n][1]]) continue;
      var k = vSchluesselVor(n), von = (V.letztes >= k && V.letztes < n) ? V.letztes + 1 : k;
      if (n === k) von = n;
      for (var m = von; m <= n; m++) { vSende(m); budget--; }
    }
  }
  var tmpB = {};
  function benoetigt() {
    var l = [], da = {}, wahl = RUHIG ? ruhigBei : bildBei;
    function nimm(n) { if (n != null && !da[n]) { da[n] = true; l.push(n); } }
    if (!P) return l;
    var p0 = L ? pos(1.5 * fr) : 0, bis = L ? p0 + VORAUS / SS : 7.5, schritt = 0.02 / SS;
    if (L && (L.halt || L.fertig)) bis = p0;
    else if (L && p0 < 7.5 && bis < 7.5) bis = 7.5;          /* im Auftakt bleiben die ersten Bilder liegen (schon vor dem Start dekodiert) */
    var rund = P.schleife && L && (L.runde || 0) < P.schleife - 1;        /* Schleife: hinter dem Ende kommt wieder der Anfang */
    for (var p = p0; p <= bis + 1e-9; p += schritt) { wahl(rund && p >= ENDE_P ? p - ENDE_P : p, tmpB); nimm(tmpB.n); nimm(tmpB.n2); }
    if (!RUHIG) for (var i = 0; i < ST.length; i++) {          /* Anfänge im Fenster sicher dabei (Trefferbilder) */
      var s = ST[i]; if (s.leer || s.s < p0 || s.s > bis) continue;
      nimm(s.a); if (s.m && s.z !== s.a) nimm(s.a + (s.z > s.a ? 1 : -1));
    }
    return l;
  }
  function pumpe() { if (BIN[0] && V.ok) vBrauche(benoetigt()); }
  setInterval(pumpe, 40);

  /* ---------- Leinwand ---------- */
  var SKAL = 1, FL = { dx: 0, dy: 0, dw: 2, dh: 2, sw0: 1600, sh0: 770, hoch: false, nr: 0 };
  var HOCH_FORM = +DS.fiHochform || 0.62, HOCH_NAH = 0.45;   /* hochkant: Bild höchstens so schmal (Breite durch Höhe); so viel der Nähe bleibt */
  function groessen() {
    var dpr = Math.min(1.5, W.devicePixelRatio || 1) * SKAL;
    var r = el.film.getBoundingClientRect(), w = Math.max(2, Math.round(r.width * dpr)), h = Math.max(2, Math.round(r.height * dpr));
    if (el.film.width !== w || el.film.height !== h) { el.film.width = w; el.film.height = h; g.fillStyle = '#000'; g.fillRect(0, 0, w, h); gezeichnet = ''; }
    /* (imageSmoothingQuality 'high' probiert am 15.12.: kaum sichtbar besser, kostete aber nach dem ersten Treffer ein Bild von 42 ms) */
    var iw = VID ? VID.breite : 1600, ih = VID ? VID.hoehe : 770, ia = iw / ih, va = w / h;
    /* quer: das Bild verliert an den Seiten höchstens 12 %. Hochkant trägt das Bild den Schirm: bis zur Form 0,62 (etwa 5:8) */
    var K = va >= 1 ? 1.12 : ia / Math.max(HOCH_FORM, Math.min(va, 1));
    if (va <= ia) { FL.dw = w; FL.dh = Math.min(h, Math.round(w / ia * K)); }
    else { FL.dh = h; FL.dw = Math.min(w, Math.round(h * ia * K)); }
    FL.dx = Math.round((w - FL.dw) / 2); FL.dy = Math.round((h - FL.dh) / 2);
    var da = FL.dw / FL.dh;
    var sw0 = da <= ia ? ih * da : iw, sh0 = da <= ia ? ih : iw / da, hoch = da < 1;
    if (hoch !== FL.hoch || (hoch && Math.abs(sw0 - FL.sw0) > 0.5)) {      /* andere Form: die bereitliegenden Bilder passen nicht mehr */
      FL.nr++; if (V) { for (var nn in V.cache) { if (V.cache[nn] !== 'wird') { try { V.cache[nn].close(); } catch (e) {} } delete V.cache[nn]; } V.geo = {}; V.letztes = -1; }
    }
    FL.sw0 = sw0; FL.sh0 = sh0; FL.hoch = hoch;
    buehne.style.setProperty('--fi-bild-unten', Math.round((h - FL.dy - FL.dh) / dpr) + 'px');
  }
  if (W.ResizeObserver) new ResizeObserver(groessen).observe(el.film); else W.addEventListener('resize', groessen);

  /* ---------- Lauf ---------- */
  var laufNr = 0, L = null, sperreBis = 0, tastatur = false;
  D.addEventListener('keydown', function (e) { if (e.key === 'Tab') tastatur = true; }, true);
  D.addEventListener('pointerdown', function () { tastatur = false; }, true);
  function pos(vor) {
    if (!L) return null;
    if (L.halt) return L.halt.schlag;
    var p = (KW.hoerZeit() + (vor || 0) - L.start) / SS;
    return p < L.ab ? L.ab : p;
  }
  function starte(ab, grund) {
    if (!P) return null;
    var j = KW.uhr();
    if (L && L.griff) L.griff.stopp(j, 0.06);
    if (L && L.naechste) L.naechste.stopp(j, 0.02);
    var tG = j + Math.max(KW.VORLAUF || 0.2, grund === 'start' ? 0.7 : ab > 0 ? 0.3 : 0.25);   /* beim ersten Start blendet erst die Start-Ebene aus */
    L = { id: ++laufNr, ab: ab, start: tG - ab * SS, tG: tG, griff: null, halt: null, ende: false, fertig: false, gemeldet: {} };
    if (PUF) L.griff = KW.spiele(PUF, { zeit: tG, versatz: ab * SS, laut: LAUT, name: 'film-mix' });
    el.ende.hidden = true; el.halt.hidden = true; buehne.classList.remove('fi-angehalten', 'fi-zu-ende');
    wortNr = -2; abNr = -1; trNr = -2; gezeichnet = '';
    merke('lauf', grund || '', tG, { ab: ab, start: L.start });
    pumpe();
    return L;
  }
  function anhalten(grund, dauer) {
    if (!L || L.halt || L.fertig) return;
    var p = pos(0);
    L.halt = { schlag: p };
    if (L.griff) L.griff.stopp(KW.uhr(), dauer == null ? 0.12 : dauer);
    if (L.naechste) { L.naechste.stopp(KW.uhr(), 0.02); L.naechste = null; }
    el.halt.hidden = false; buehne.classList.add('fi-angehalten');
    merke('anhalten', grund || '', KW.uhr(), { schlag: p });
  }
  function weiter() {
    if (!L || !L.halt) return;
    var ab = Math.max(0, Math.floor(L.halt.schlag / 4 + 1e-6) * 4);      /* weiter am Anfang des Takts */
    if (ab >= ENDE_P) ab = 0;
    starte(ab, 'weiter');
  }
  function leertaste() {
    var j = performance.now(); if (j < sperreBis) { merke('verschluckt', 'leertaste'); return; }
    if (!L) return;
    sperreBis = j + 280;
    if (L.fertig || (L.ende && !L.halt)) { starte(0, 'nochmal'); return; }
    if (L.halt) weiter(); else anhalten('leertaste');
  }
  function springe(i, grund) {
    var j = performance.now(); if (j < sperreBis) { merke('verschluckt', 'sprung'); return; }
    if (!P || !KW.gestartet) return;
    sperreBis = j + 280;
    i = Math.max(0, Math.min(P.abschnitte.length - 1, i));
    starte(P.abschnitte[i].von, grund || 'sprung');
  }

  /* ---------- Leiste: Abschnitte und Treffer ---------- */
  var marken = [];
  function baueLeiste() {
    var h = '';
    P.abschnitte.forEach(function (a, i) {
      h += '<button type="button" class="fi-ab" data-fi-ab="' + i + '" style="left:' + (a.von / ENDE_P * 100).toFixed(3) + '%;width:' + ((a.bis - a.von) / ENDE_P * 100).toFixed(3) + '%" aria-label="Zu: ' + a.name + '"><span>' + a.name + '</span></button>';
    });
    TR.forEach(function (t) { h += '<i class="fi-marke' + (t.staerke >= 0.85 ? ' fi-gross' : '') + '" style="left:' + (t.schlag / ENDE_P * 100).toFixed(3) + '%"></i>'; });
    el.leiste.insertAdjacentHTML('beforeend', h);
    marken = [].slice.call(el.leiste.querySelectorAll('.fi-marke'));
    [].forEach.call(el.leiste.querySelectorAll('[data-fi-ab]'), function (b) {
      b.addEventListener('click', function (e) { if (e.detail > 0) b.blur(); springe(+b.getAttribute('data-fi-ab'), 'leiste'); });
    });
  }

  /* ---------- Zeichnen ---------- */
  var fr = 1 / 60, letztTs = 0, gezeichnet = '', wortNr = -2, abNr = -1, trNr = -2, standW = -1, lahm = 0, B1 = {};
  /* ein Filmbild in die Bildfläche: der Ausschnitt (sx, sy, sw, sh) zählt im ganzen Filmbild, geo sagt, was davon bereitliegt */
  function mal(bm, n, sx, sy, sw, sh) {
    var ge = V.geo[n], x0 = ge ? ge[0] : 0, q = ge ? ge[1] : (bm.width || VID.breite) / VID.breite;
    g.drawImage(bm, (sx - x0) * q, sy * q, sw * q, sh * q, FL.dx, FL.dy, FL.dw, FL.dh);
  }
  /* Filmkorn: eine kleine Kachel aus Zufallsgrau, wird als Muster über das Bild gelegt */
  var KORN = null, KORN_STAERKE = 0.26;
  function baueKorn() {
    try {
      var c = D.createElement('canvas'); c.width = c.height = 256;
      var x = c.getContext('2d'), im = x.createImageData(256, 256), d = im.data, r = 12345;
      for (var i = 0; i < d.length; i += 4) {
        r = (r * 1103515245 + 12345) & 0x7fffffff; var a = r / 0x7fffffff;
        r = (r * 1103515245 + 12345) & 0x7fffffff; var b = r / 0x7fffffff;
        var v = 128 + (a + b - 1) * 86; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255;
      }
      x.putImageData(im, 0, 0); KORN = g.createPattern(c, 'repeat');
    } catch (e) { KORN = null; }
  }
  function zeichne(ts) {
    if (!P || !L) return;
    var hz = KW.hoerZeit(), anz = hz + fr, p = pos(1.5 * fr), halt = !!L.halt, wirk = !RUHIG && (!halt || L.halt.mit);
    var w = el.film.width, h = el.film.height, laeuft = !halt && !L.fertig;
    /* Reel in Schleife (P.schleife Runden): die nächste Runde ist auf den Schlag genau schon eingeplant, Ton und Bild laufen nahtlos weiter */
    if (laeuft && P.schleife && (L.runde || 0) < P.schleife - 1) {
      if (!L.naechste && p >= ENDE_P - 1 && PUF) L.naechste = KW.spiele(PUF, { zeit: L.start + ENDE_P * SS, versatz: 0, laut: LAUT, name: 'film-mix' });
      if (p >= ENDE_P) {
        var alt = L, t0 = alt.start + ENDE_P * SS;
        L = { id: ++laufNr, ab: 0, start: t0, tG: t0, griff: alt.naechste || null, halt: null, ende: false, fertig: false, gemeldet: {}, runde: (alt.runde || 0) + 1 };
        wortNr = -2; abNr = -1; trNr = -2; gezeichnet = '';
        merke('schleife', String(L.runde), t0, { ab: 0, start: t0 });
        p = pos(1.5 * fr); pumpe();
      }
    }
    if (laeuft && p > P.sekunden / SS + 0.5) { L.fertig = true; merke('fertig', ''); }
    if (laeuft && !L.ende && p >= P.ende_schlag) zeigeEnde();
    (RUHIG ? ruhigBei : bildBei)(p, B1);
    var st = B1.st, n = B1.n, n2 = B1.n2, frac = B1.frac, hell = B1.hell, zoom = B1.zoom;
    /* Treffer: Blitz und Stoß klingen in Sekunden ab */
    var t = trefferBei(p), blitz = 0, stoss = 0, wackel = 0, wk = P.wirkung == null ? 1 : P.wirkung;   /* wirkung 0: kein Blitz, kein Stoß (natürlicher Schnitt) */
    if (t && wirk && wk > 0) {
      var alt = (p - t.schlag) * SS;
      if (alt < 0.7) {
        blitz = wk * t.staerke * BLITZ * Math.exp(-alt / 0.07); stoss = wk * t.staerke * STOSS * Math.exp(-alt / 0.15);
        if (t.staerke >= 0.85) wackel = 0.012 * Math.exp(-alt / 0.09) * Math.cos(alt * 62);
      }
    }
    if (blitz < 0.012) blitz = 0;
    var pu = P.puls, puls = 0;
    if (wirk && p >= pu.von && p < pu.bis && !(p >= pu.pause[0] && p < pu.pause[1])) {
      var gz = Math.floor(p + 1e-6);
      puls = (gz % 4 === 0 ? pu.eins : pu.staerke) * Math.exp(-(p - gz) * SS / 0.1);
    }
    if (!V.ok) { zoom = 1; frac = 0; B1.px = P.ende_bild && P.ende_bild.px != null ? P.ende_bild.px : 0.5; }
    if (FL.hoch) zoom = 1 + (zoom - 1) * HOCH_NAH;          /* hochkant ist der Ausschnitt schon eng */
    var z = zoom * (1 + stoss + puls), bk = balkenBei(p);
    var korn = KORN && P.korn !== 0 && wirk && n !== null && V.ok, kornNr = korn ? Math.floor(ts * 0.018) : 0;
    var key = (n === null ? 's' : n + ':' + n2 + ':' + frac.toFixed(3)) + ':' + z.toFixed(4) + ':' + hell.toFixed(3) + ':' + blitz.toFixed(3) + ':' + bk.toFixed(4) + ':' + w + ':' + h + ':' + kornNr + (FL.hoch ? ':' + B1.px.toFixed(4) : '');
    if (key !== gezeichnet) {
      var bm = null, bm2 = null, bmN = n;
      if (n !== null) {
        if (!V.ok) bm = POSTER;
        else {
          bm = V.cache[n]; if (bm === 'wird') bm = null;
          if (frac > 0.02 && n2 !== n) { bm2 = V.cache[n2]; if (bm2 === 'wird') bm2 = null; }
          if (!bm) {                 /* noch nicht da: das nächste frühere Bild derselben Folge, sonst bleibt das alte stehen */
            if (L.fehltKey !== n) { V.fehlt++; L.fehltKey = n; }
            for (var m = n - 1; st && !st.leer && m >= Math.min(st.a, st.z) && !bm; m--) if (V.cache[m] && V.cache[m] !== 'wird') { bm = V.cache[m]; bmN = m; }
          }
        }
      }
      if (n === null || bm) {
        g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
        if (bm) {
          var iw = VID.breite, ih = VID.hoehe;
          var sw = FL.sw0 / z, sh = FL.sh0 / z, sx = FL.hoch ? B1.px * iw - sw / 2 : B1.fx * (iw - sw), sy = B1.fy * (ih - sh) + wackel * sh;
          sx = sx < 0 ? 0 : sx > iw - sw ? iw - sw : sx;
          sy = sy < 0 ? 0 : sy > ih - sh ? ih - sh : sy;
          mal(bm, bmN, sx, sy, sw, sh);
          if (bm2) { g.globalAlpha = frac; mal(bm2, n2, sx, sy, sw, sh); g.globalAlpha = 1; }
          if (blitz > 0) {
            g.globalCompositeOperation = 'lighter'; g.globalAlpha = blitz;
            mal(bm, bmN, sx, sy, sw, sh);
            g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
          }
          if (korn) {                /* feines Filmkorn über dem Bild, 18 mal je Sekunde neu gelegt */
            var ks = Math.max(1, w / 1280), kz = (kornNr * 7919) % 251, kx = (kz * 37) % 256, ky = (kz * 91) % 256;
            g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = KORN_STAERKE; g.scale(ks, ks); g.translate(-kx, -ky);
            g.fillStyle = KORN; g.fillRect(FL.dx / ks + kx, FL.dy / ks + ky, FL.dw / ks, FL.dh / ks); g.restore();
          }
          if (hell < 0.996) { g.globalAlpha = 1 - hell; g.fillRect(FL.dx, FL.dy, FL.dw, FL.dh); g.globalAlpha = 1; }
          if (bk > 0.001) { var bh = Math.round(bk * FL.dh); g.fillRect(FL.dx, FL.dy, FL.dw, bh); g.fillRect(FL.dx, FL.dy + FL.dh - bh, FL.dw, bh); }
        }
        gezeichnet = key;
        /* Protokoll: jedes neue Bild; je Treffer die erste Anzeige seines Bilds */
        var kn = (st ? st.i : -1) + ':' + n;
        if (kn !== L.logKey) {
          L.logKey = kn;
          if (BILDLOG.length < 9000) BILDLOG.push([+ts.toFixed(2), +hz.toFixed(5), +anz.toFixed(5), st ? st.i : -1, n, L.id]);
          var tf = st && st.treffer;
          if (tf && laeuft && !L.gemeldet[tf.nr] && anz >= L.tG - 0.02 && (RUHIG ? true : n === st.a) && (V.ok ? V.cache[n] && V.cache[n] !== 'wird' : true)) {
            L.gemeldet[tf.nr] = true;
            var soll = L.start + tf.schlag * SS;
            TREFFERLOG.push({ lauf: L.id, schlag: tf.schlag, art: tf.art, bild: n, soll: soll, anzeige: anz, fehler_ms: +((anz - soll) * 1000).toFixed(2) });
          }
        }
      }
    }
    /* Worte, Abschnitt, Leiste */
    var wn = -1, wo = P.worte;
    for (var i = 0; i < wo.length; i++) if (p >= wo[i].von - 1e-9 && p < wo[i].bis) wn = i;
    if (wn !== wortNr) {
      var dazu = wn > 0 && wo[wn].dazu && wortNr === wn - 1;      /* Reel: nur das neue Wort kommt dazu, die Tafel bleibt stehen */
      wortNr = wn;
      if (dazu) el.wort.innerHTML = wo[wn].text;
      else {
      el.wort.classList.remove('fi-an');
      if (wn < 0) el.wort.classList.remove('fi-ueber-bild');
      if (wn >= 0) { if (P.wort_html) el.wort.innerHTML = wo[wn].text; else el.wort.textContent = wo[wn].text; void el.wort.offsetWidth; el.wort.classList.add('fi-an'); el.wort.classList.toggle('fi-ueber-bild', n !== null); }
      }
    }
    var an = abschnittBei(p);
    if (an !== abNr) {
      abNr = an; el.name.classList.remove('fi-an'); el.name.textContent = P.abschnitte[an].name;
      void el.name.offsetWidth; el.name.classList.add('fi-an');
      [].forEach.call(el.leiste.querySelectorAll('[data-fi-ab]'), function (b, k) { b.classList.toggle('fi-jetzt', k === an); });
    }
    var tn = t ? t.nr : -1;
    if (tn !== trNr) { trNr = tn; marken.forEach(function (m_, k) { m_.classList.toggle('fi-an', k <= tn); }); }
    var sw_ = Math.round(Math.max(0, Math.min(1, p / ENDE_P)) * 2000);
    if (sw_ !== standW) { standW = sw_; el.stand.style.transform = 'scaleX(' + (sw_ / 2000) + ')'; }
  }
  /* Aufwärmen: Beim ersten Treffer hielt die Bildfolge sonst kurz an, weil der Browser das Aufhellen ('lighter'), halbe
     Deckkraft und Bild-in-Bild erst beim ersten Gebrauch einrichtet. Darum alles einmal unsichtbar klein vorab. */
  function aufwaermen() {
    try {
      g.save(); g.globalAlpha = 0.5; g.drawImage(el.film, 0, 0, 8, 8, 0, 0, 4, 4);
      g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.3; g.drawImage(el.film, 0, 0, 8, 8, 0, 0, 4, 4);
      if (KORN) { g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.1; g.fillStyle = KORN; g.fillRect(0, 0, 8, 8); }
      g.restore(); g.fillStyle = '#000'; g.fillRect(0, 0, 16, 16);
      /* das schräge Wort über dem ersten Treffer einmal vorab setzen lassen (liegt unter der Start-Ebene) */
      el.wort.textContent = 'Schlag.'; el.wort.classList.add('fi-ueber-bild', 'fi-warm');
      requestAnimationFrame(function () { requestAnimationFrame(function () {
        if (wortNr < 0) el.wort.textContent = '';
        el.wort.classList.remove('fi-warm'); if (wortNr < 0) el.wort.classList.remove('fi-ueber-bild');
      }); });
    } catch (e) {}
  }
  function zeigeEnde() {
    L.ende = true; el.ende.hidden = false; buehne.classList.add('fi-zu-ende'); merke('ende', '');
    var run = L;
    if (tastatur) setTimeout(function () { if (L === run && !buehne.contains(D.activeElement)) { try { el.nochmal.focus({ preventScroll: true }); } catch (e) {} } }, 60);
  }
  /* Das erste Filmbild einmal fast unsichtbar zeichnen, solange die Leinwand noch schwarz ist: Der Browser richtet das
     weiche Vergrößern, das Aufhellen und das Korn erst beim ersten echten Bild ein, das kostete nach dem ersten Treffer ein Bild. */
  var warmBild = false;
  function waermeBild() {
    if (warmBild || !V.ok || !ST.length || RUHIG) return;
    var erst = null, i;
    for (i = 0; i < ST.length; i++) if (!ST[i].leer) { erst = ST[i]; break; }
    if (!erst) { warmBild = true; return; }
    var bm = V.cache[erst.a]; if (!bm || bm === 'wird') return;
    if (L) {
      if (L.halt) return;
      var p = pos(0), f = p - Math.floor(p);
      if (p >= erst.s - 0.6) { warmBild = true; return; }                       /* zu spät: lieber gar nicht */
      if (KW.uhr() >= L.tG - 0.12 && (f < 0.3 || f > 0.6)) return;               /* nicht dicht an einem Wort */
    }
    warmBild = true;
    var iw = VID.breite, ih = VID.hoehe, sw = FL.sw0 / 1.1, sh = FL.sh0 / 1.1;
    var sx = FL.hoch ? erst.px0 * iw - sw / 2 : erst.fx * (iw - sw), sy = erst.fy * (ih - sh);
    sx = sx < 0 ? 0 : sx > iw - sw ? iw - sw : sx;
    try {
      g.save(); g.globalAlpha = 0.004; mal(bm, erst.a, sx, sy, sw, sh);
      g.globalCompositeOperation = 'lighter'; mal(bm, erst.a, sx, sy, sw, sh);
      if (KORN) { g.globalCompositeOperation = 'overlay'; g.fillStyle = KORN; g.fillRect(FL.dx, FL.dy, FL.dw, FL.dh); }
      g.restore();
      g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = '#000'; g.fillRect(0, 0, el.film.width, el.film.height); gezeichnet = '';
    } catch (e) {}
  }
  function schleife(ts) {
    requestAnimationFrame(schleife);
    if (!warmBild) waermeBild();
    if (letztTs) {
      var dt = (ts - letztTs) / 1000;
      if (dt > 0.004 && dt < 0.1) fr += (dt - fr) * 0.1;
      if (L && !L.halt && !L.fertig && KW.uhr() > L.tG) { V.gezeichnet++; if (dt > 0.034) { V.lang++; if (V.langListe.length < 40) V.langListe.push([+pos(0).toFixed(2), Math.round(dt * 1000)]); } if (dt > V.maxDt) V.maxDt = dt; }
      /* zu langsam (unter 40 Bildern je Sekunde über 2 Sekunden): Leinwand kleiner rechnen */
      if (L && !L.halt && !L.fertig && dt > 0.025) { if (++lahm > 80 && SKAL > 0.55) { SKAL *= 0.75; lahm = 0; groessen(); merke('kleiner', String(SKAL)); } } else if (lahm > 0) lahm--;
    }
    letztTs = ts;
    zeichne(ts);
  }

  /* ---------- Bedienung ---------- */
  el.halt.addEventListener('click', function (e) { if (e.detail > 0) el.halt.blur(); leertaste(); });
  el.nochmal.addEventListener('click', function (e) { if (e.detail > 0) el.nochmal.blur(); sperreBis = performance.now() + 280; starte(0, 'nochmal'); });
  el.film.addEventListener('click', function () { if (KW.gestartet && L && !L.ende) leertaste(); });
  D.addEventListener('keydown', function (e) {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    if (!D.documentElement.classList.contains('kw-gestartet') || !KW.gestartet || !L) return;
    var tg = e.target; if (tg && tg.closest && tg.closest('a, input, select, textarea, summary')) return;
    if (e.key === ' ' || e.key === 'Spacebar') {
      if (tg && tg.closest && tg.closest('button')) return;
      e.preventDefault(); if (!e.repeat) leertaste();
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault(); if (e.repeat) return;
      var p = pos(0), a = abschnittBei(p), vor = e.key === 'ArrowRight';
      /* links: erst an den Anfang des Abschnitts, kurz danach in den davor */
      springe(vor ? a + 1 : (p - P.abschnitte[a].von > 2 ? a : a - 1), 'pfeil');
    }
  });
  /* Wegscrollen: unter 35 % sichtbar = Anhalten (startet beim Zurückscrollen nicht von selbst) */
  if (W.IntersectionObserver) new IntersectionObserver(function (l) {
    l.forEach(function (en) { if (en.intersectionRatio < 0.35 && L && !L.halt && !L.ende) anhalten('weggescrollt', 0.3); });
  }, { threshold: [0, 0.2, 0.35, 0.5, 1] }).observe(buehne);
  KW.auf('sichtbar', function (ja) { if (!ja && !KW.laeuft && L && !L.halt && !L.ende) anhalten('versteckt', 0.05); });   /* ohne Ton läuft die Seitenuhr weiter: anhalten */

  /* ---------- Start ---------- */
  KW.auf('start', function (s) {
    var lade = setTimeout(function () { if (!L) el.unter.textContent = 'Einen Moment, der Film lädt.'; }, 500);
    Promise.all([grundP, s.ohneTon ? null : mixP]).then(function () {
      clearTimeout(lade); el.unter.textContent = '';
      if (!L) starte(0, 'start');
      ladeRest();
    }, function (e) { clearTimeout(lade); el.unter.textContent = 'Der Film ließ sich nicht laden.'; merke('ladefehler', String(e && e.message || e)); });
  });

  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { groessen(); requestAnimationFrame(schleife); });
  else { groessen(); requestAnimationFrame(schleife); }

  /* ---------- Prüf-Schnittstelle (tools/klangwerk/film_pruefe.py) ---------- */
  W.KWFilm = {
    bereit: grundP, treffer: TREFFERLOG, bilder: BILDLOG,
    plan: function () { return P; },
    bildBei: function (p) { var a = bildBei(p, {}); return { n: a.n, n2: a.n2, frac: a.frac, hell: a.hell, zoom: a.zoom, stueck: a.st ? a.st.i : -1 }; },
    lauf: function () { return L && { id: L.id, ab: L.ab, start: L.start, tG: L.tG, halt: L.halt, ende: L.ende, fertig: L.fertig, schlag: pos(0) }; },
    stand: function () {
      var c = 0; for (var k in V.cache) if (V.cache[k] !== 'wird') c++;
      var teile = 0; for (var i = 0; i < BIN.length; i++) if (BIN[i]) teile++;
      return { video: V.ok, dekodiert: V.dekodiert, fehlt: V.fehlt, fehler: V.fehler, cache: c, verworfen: V.verworfen, queue: V.dec ? V.dec.decodeQueueSize : null,
               fr: fr, skal: SKAL, ruhig: RUHIG, hoch: FL.hoch, gezeichnet: V.gezeichnet, lang: V.lang, maxDt: V.maxDt, langListe: V.langListe, leinwand: [el.film.width, el.film.height], flaeche: [FL.dx, FL.dy, FL.dw, FL.dh], teile: teile, lauf: this.lauf() };
    },
    starte: function (ab) { return !!starte(ab || 0, 'pruefung'); },
    halteBei: function (p) {       /* nur für Prüfbilder: Bild bei Schlag p stehen lassen (ohne Ton) */
      if (!L) starte(0, 'pruefung');
      if (L.griff) L.griff.stopp(KW.uhr(), 0.02);
      L.halt = { schlag: p, mit: true }; gezeichnet = ''; pumpe();
      el.ende.hidden = p < P.ende_schlag; buehne.classList.toggle('fi-zu-ende', p >= P.ende_schlag);
      return new Promise(function (ok) {
        var t0 = performance.now();
        (function warte() {
          pumpe(); bildBei(p, tmpB);
          var da = tmpB.n === null || !V.ok || (V.cache[tmpB.n] && V.cache[tmpB.n] !== 'wird' && (tmpB.frac <= 0.02 || (V.cache[tmpB.n2] && V.cache[tmpB.n2] !== 'wird')));
          if (da) { gezeichnet = ''; requestAnimationFrame(function () { requestAnimationFrame(function () { ok(true); }); }); }
          else if (performance.now() - t0 > 4000) ok(false); else setTimeout(warte, 20);
        })();
      });
    },
    ladeRest: function () { return ladeRest().then(function () { return true; }); },
    leertaste: leertaste, anhalten: anhalten, weiter: weiter, springe: springe
  };
})();
