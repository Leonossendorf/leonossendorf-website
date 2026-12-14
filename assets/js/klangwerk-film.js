/* Klangwerk, Versuch 2 „Film im Takt“ (Schritt Seite 13.12.2026, Umstellung auf das Original und echte Aufnahmen 14.12.).
   Drehbuch: C:/Users/Leon/.lumen-bau/klang/recherche/film.md.
   Die Seite schneidet den Golf-Film live: Bilder kommen aus einem eigenen Bild-Index (golf-528.json, zwei Teile golf-528-a.bin
   für Stück A und golf-528-b.bin für Stück B und Selbst schneiden; Bildnummern wie im Original) über VideoDecoder,
   jeder Schnitt wird mit KW.zeichneZu genau zu der Audio-Zeit gezeigt, zu der sein Schlag aus den Boxen kommt.
   Das Bild ist eine reine Rechnung aus der Hör-Uhr (KW.hoerZeit): Filmbild = Einstieg + floor((Zeit - Schnittzeit) * 25).
   Teile: Laden, Bild-Dekoder, Läufe (Vorführung A/B, Umschalten, Selbst schneiden), Zeichnen (Film, Taktleiste, Funke), Bedienung, Prüf-Schnittstelle (window.KWFilm). */
(function () {
  'use strict';
  var W = window, D = document, KW = W.KW;
  if (!KW) return;
  var buehne = D.querySelector('[data-fi]');
  if (!buehne) return;
  var B = '/assets/klang/film/';
  var VORAUS = 1.6;                 /* so weit im Voraus werden Bilder dekodiert (Sekunden) */
  var LAUT_MIX = 0.7, LAUT_SCHLEIFE = 0.62;
  var NAMEN = [];                   /* Erzählfolge für Selbst schneiden, aus film-a.json (selbst.folge) */
  var FARBEN = ['#ff5a4d', '#ff9a3d', '#ffd84a', '#7dea6a', '#5ad2ff', '#6f8cff', '#b57bff'];
  var MOBIL = !!(W.matchMedia && W.matchMedia('(max-width: 760px)').matches);

  function q(s) { return buehne.querySelector(s); }
  var el = {
    kino: q('[data-fi-kino]'), titel: q('[data-fi-titel]'), worte: [].slice.call(buehne.querySelectorAll('[data-fi-wort]')),
    leinwand: q('[data-fi-leinwand]'), film: q('[data-fi-film]'), linie: q('[data-fi-linie]'), info: q('[data-fi-info]'), schnitt: q('[data-fi-schnitt]'),
    hinweis: q('[data-fi-hinweis]'), weiter: q('[data-fi-weiter]'), ende: q('[data-fi-ende]'), nochmal: q('[data-fi-nochmal]'),
    andere: q('[data-fi-andere]'), selbstEnde: q('[data-fi-selbst-ende]'), leiste: q('[data-fi-leiste]'), funke: q('[data-fi-funke]'),
    stueck: [].slice.call(buehne.querySelectorAll('[data-fi-stueck]')), selbst: q('[data-fi-selbst]'), zeigen: q('[data-fi-zeigen]'), unter: q('[data-fi-unter]')
  };
  var fctx = el.film.getContext('2d', { alpha: false }), lctx = el.leiste.getContext('2d'), sctx = el.funke.getContext('2d');

  /* ---------- Prüf-Protokoll ---------- */
  var BILDLOG = [], SCHNITTE = [];
  function merke(art, name, zeit, mehr) {
    var e = { art: art, name: name, zeit: zeit == null ? KW.uhr() : zeit };
    if (mehr) for (var k in mehr) e[k] = mehr[k];
    return KW.merke(e);
  }

  /* ---------- Laden ---------- */
  var DATEN = {}, VID = null, BIN = [null, null], KARTE = {}, PUF = {}, PLATZ = {}, SCHLEIFE = {}, SCHLUSS = {};
  function json(u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(u + ': ' + r.status); return r.json(); }); }
  function fang(p) { return p.catch(function (e) { merke('ladefehler', String(e && e.message || e)); return null; }); }
  function bin(u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(u + ': ' + r.status); return r.arrayBuffer(); }); }
  var vidP = json(B + 'golf-528.json').then(function (v) {
    VID = v; if (typeof VID.index === 'string') VID.index = JSON.parse(VID.index);
    VID.index.forEach(function (x) { KARTE[x[0]] = x; });      /* Bildnummer im Original -> [n, Teil, Versatz, Länge, Schlüssel] */
    return v;
  });
  var grundP = Promise.all([json(B + 'film-a.json'), vidP.then(function (v) { return bin(v.teile[0].datei); })])
    .then(function (l) {
      DATEN.a = l[0]; BIN[0] = new Uint8Array(l[1]);
      NAMEN = (DATEN.a.selbst && DATEN.a.selbst.folge) || NAMEN;
      if (DATEN.a.treffer && DATEN.a.treffer.farben) FARBEN = DATEN.a.treffer.farben;
      zeichneLeerLeiste(); aufwaermen();
      try { return Promise.resolve(vStart()).catch(function () { vOhne(); return false; }); } catch (e) { vOhne(); return false; }
    });
  var mixAP = fang(KW.lade(B + 'a-mix').then(function (b) { PUF.a = b; return b; }));
  var restP = null;
  function ladeRest() {
    if (restP) return restP;
    restP = fang(json(B + 'film-b.json')).then(function (b) {
      if (b) DATEN.b = b;
      var l = [fang(KW.lade(B + 'b-mix').then(function (x) { PUF.b = x; })),
               fang(vidP.then(function (v) { return bin(v.teile[1].datei); }).then(function (x) { BIN[1] = new Uint8Array(x); pumpe(); }))];
      ['a', 'b'].forEach(function (s) {
        var d = DATEN[s]; if (!d) return;
        var sl = d.selbst.schleife.dateien;
        l.push(fang(KW.ladeAlle({ grund: sl.grund, antrieb: sl.antrieb }).then(function (x) { SCHLEIFE[s] = x; })));
        l.push(fang(KW.lade(d.selbst.schluss.datei).then(function (x) { SCHLUSS[s] = x; })));
        Object.keys(d.platz).forEach(function (n) {
          if (PLATZ[n]) return; PLATZ[n] = [];
          d.platz[n].dateien.forEach(function (u, i) { l.push(fang(KW.lade(u).then(function (x) { PLATZ[n][i] = x; }))); });
        });
      });
      return Promise.all(l);
    });
    return restP;
  }

  /* ---------- Bild-Dekoder (WebCodecs, eigener Index) ---------- */
  var V = { ok: false, dec: null, cfg: null, cache: {}, brauche: {}, unterwegs: {}, letztes: -1, schluessel: [], fehlt: 0, dekodiert: 0, fehler: 0, verworfen: 0 };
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
  function vOhne() {
    V.ok = false; el.hinweis.hidden = false;
    el.hinweis.textContent = 'Dieser Browser kann den Film nicht selbst schneiden. Am Computer mit einem aktuellen Chrome oder Edge klappt es.';
    merke('ohne-video', '');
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
    var w = Math.min(VID.breite, el.film.width || VID.breite), h = Math.round(w * VID.hoehe / VID.breite);
    V.cache[n] = 'wird';
    createImageBitmap(fr, w < VID.breite ? { resizeWidth: w, resizeHeight: h, resizeQuality: 'medium' } : undefined).then(function (bm) {
      fr.close();
      if (V.cache[n] === 'wird' && V.brauche[n]) V.cache[n] = bm; else { if (V.cache[n] === 'wird') delete V.cache[n]; bm.close(); }
    }, function () { fr.close(); if (V.cache[n] === 'wird') delete V.cache[n]; });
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
    for (n in V.cache) if (!neu[n] && V.cache[n] !== 'wird') { try { V.cache[n].close(); } catch (e) {} delete V.cache[n]; V.verworfen++; }
    if (!V.ok || !V.dec || V.dec.state !== 'configured') return;
    var budget = 10;                 /* je 40 ms höchstens 10 Bilder an den Dekoder: große Schübe hielten die Seite bis 300 ms an (14.12.) */
    for (i = 0; i < liste.length && budget > 0; i++) {
      n = liste[i];
      if (V.cache[n] || V.unterwegs[n] || !KARTE[n] || !BIN[KARTE[n][1]]) continue;   /* nicht enthalten oder Teil noch nicht geladen */
      var k = vSchluesselVor(n), von = (V.letztes >= k && V.letztes < n) ? V.letztes + 1 : k;
      if (n === k) von = n;
      for (var m = von; m <= n; m++) { vSende(m); budget--; }
    }
  }

  /* ---------- Leinwand-Größen ---------- */
  var DPR = 1, FS = 0.5;            /* Funke-Ebene in halber Auflösung: sie deckt das ganze Kino ab, voll aufgelöst kostete sie Bilder */
  function groessen() {
    DPR = Math.min(1.5, W.devicePixelRatio || 1);
    var r = el.film.getBoundingClientRect(), w = Math.max(2, Math.round(r.width * DPR)), h = Math.max(2, Math.round(r.height * DPR));
    if (el.film.width !== w || el.film.height !== h) { el.film.width = w; el.film.height = h; fctx.fillStyle = '#000'; fctx.fillRect(0, 0, w, h); if (L) L.gezeichnet = ''; }
    var rl = el.leiste.getBoundingClientRect(); el.leiste.width = Math.round(rl.width * DPR); el.leiste.height = Math.round(rl.height * DPR);
    var rk = el.kino.getBoundingClientRect(); el.funke.width = Math.round(rk.width * DPR * FS); el.funke.height = Math.round(rk.height * DPR * FS);
  }
  if (W.ResizeObserver) new ResizeObserver(groessen).observe(el.kino); else W.addEventListener('resize', groessen);

  /* ---------- Läufe ----------
     Ein Lauf ist eine Vorführung (Stück a oder b, ab einem Schlag) oder „Selbst schneiden“. L = der sichtbare Lauf, NEU = ein geplanter Wechsel. */
  var laufNr = 0, L = null, NEU = null, sperreBis = 0, tastatur = false;
  D.addEventListener('keydown', function (e) { if (e.key === 'Tab') tastatur = true; }, true);
  D.addEventListener('pointerdown', function () { tastatur = false; }, true);
  function neuerLauf(art, stueck) {
    return { id: ++laufNr, art: art, stueck: stueck, d: DATEN[stueck], segs: [], items: [], segAkt: null, gezeichnet: '', halt: null, ende: false,
             griff: null, nachZeit: 0, schnittNr: 0, cuts: [], vorgemerkt: null };
  }
  function plane(run, t, fn) { var ab = KW.zeichneZu(t, fn); run.items.push({ t: t, ab: ab }); return ab; }
  function brichAb(run, abZeit) {
    if (!run) return;
    run.items = run.items.filter(function (x) { if (x.t >= abZeit - 1e-6) { x.ab(); return false; } return true; });
  }
  function schlagZeit(run, s) { return run.start + s * run.d.schlag_s; }

  function segsVorfuehrung(run, ab) {
    var d = run.d, plan = d.plan, segs = [];
    if (ab < plan[0].schlag) segs.push({ art: 'leer', schlag: ab });
    for (var i = 0; i < plan.length; i++) {
      var p = plan[i], bis = i + 1 < plan.length ? plan[i + 1].schlag : Infinity;
      if (bis <= ab) continue;
      var von = Math.max(p.schlag, ab), s = { schlag: von, einst: p.einst || null, planNr: i };
      if (p.schwarz) s.art = 'schwarz';
      else if (p.standbild) { s.art = 'standbild'; s.bild = p.bild; s.hell = p.hell; s.ein = p.einblenden_schlaege * d.schlag_s; }
      else { var k = Math.round((von - p.schlag) * d.bilder_je_schlag); s.art = 'film'; s.bild = p.bild + k; s.bilder = p.bilder - k; s.mitten = k > 0; }
      segs.push(s);
    }
    segs.forEach(function (s, j) { s.nr = j; s.lauf = run.id; s.t = schlagZeit(run, s.schlag); });
    return segs;
  }

  function starteVorfuehrung(stueck, ab, wechselVon) {
    var d = DATEN[stueck]; if (!d) return null;
    var tG = wechselVon ? wechselVon.zeit : KW.uhr() + Math.max(KW.VORLAUF, ab > 0 ? 0.35 : 0.25);
    var run = neuerLauf('vor', stueck); run.ab = ab; run.start = tG - ab * d.schlag_s; run.tG = tG;
    run.segs = segsVorfuehrung(run, ab);
    run.segs.forEach(function (sg) { if (Math.abs(sg.t - tG) < 1e-6) sg.t = tG; });   /* Rundung: der Einstiegs-Abschnitt liegt genau auf der Grenze */
    run.cuts = d.plan.filter(function (p) { return !p.standbild; }).map(function (p) { return p.schlag; });
    if (PUF[stueck]) run.griff = KW.spiele(PUF[stueck], { zeit: tG, versatz: ab * d.schlag_s, laut: LAUT_MIX, name: stueck + '-mix' });
    merke('lauf', stueck, tG, { ab: ab, start: run.start, wechsel: !!wechselVon });
    /* Übernahme: beim ersten Start sofort sichtbar, beim Wechsel genau auf der Taktgrenze */
    var uebernimm = function () {
      var alt = L; if (alt && alt !== run) { run.vorher = { run: alt, bis: tG + 0.4 }; alt.weg = true; }
      L = run; NEU = null; zeigeKnoepfe();
      el.worte.forEach(function (w, i) { var dw = d.worte[i]; w.classList.toggle('fi-an', !!dw && dw.schlag < ab - 1e-6); });
      el.titel.classList.toggle('fi-gedimmt', ab >= 7.5);
      if (wechselVon && run.segs[0] && run.segs[0].t <= tG + 1e-6) aktiviere(run, run.segs[0]);
    };
    if (wechselVon) { NEU = run; plane(run, tG, uebernimm); } else { uebernimm(); }
    run.segs.forEach(function (s) { plane(run, s.t, function () { aktiviere(run, s); }); });
    d.worte.forEach(function (w, i) {
      if (w.schlag < ab - 1e-6) return;
      plane(run, run.start + w.t, function () { if (L === run && el.worte[i]) el.worte[i].classList.add('fi-an'); });
    });
    if (ab < 7.5) plane(run, schlagZeit(run, 7.5), function () { if (L === run) el.titel.classList.add('fi-gedimmt'); });
    if (d.treffer && d.treffer.schlag >= ab) plane(run, run.start + d.treffer.t, function (z) { if (L === run) treffer(run, z); });
    var sch = d.schluss, endeS = sch.bild_ab + sch.einblenden_schlaege;
    plane(run, schlagZeit(run, endeS), function () { if (L === run) zeigeEnde(run); });
    pumpe();
    return run;
  }

  function aktiviere(run, seg, nachgeholt) {
    if (run !== L || run.halt) return;
    if (run.segAkt && run.segAkt.nr >= seg.nr) return;
    run.segAkt = seg; seg.nachgeholt = !!nachgeholt;
    if (nachgeholt) merke('nachgeholt', seg.einst || seg.art, seg.t);
    malen(KW.hoerZeit(), true);
  }

  function treffer(run, z) {
    run.trefferZeit = z;
    run.blitzAb = z;   /* Aufhellen 1,4 mit 0,35 s Rückweg, jetzt in der Leinwand gemalt (der CSS-Filter hielt die Bildfolge an) */
    merke('treffer-bild', run.stueck, z);
  }

  function zeigeEnde(run) {
    if (run.ende) return;
    run.ende = true; run.endeZeit = KW.uhr(); el.ende.hidden = false; el.weiter.hidden = true; el.unter.textContent = '';
    if (run.T) run.T.stopp();
    zeigeKnoepfe(); merke('ende', run.stueck);
    if (tastatur) setTimeout(function () { if (L === run && run.ende && !buehne.contains(D.activeElement)) { try { el.nochmal.focus({ preventScroll: true }); } catch (e) {} } }, 50);
  }
  function versteckeEnde() { el.ende.hidden = true; }

  /* Läuft etwas hörbar? Dann weich ausblenden und alle geplanten Bilder abbrechen. */
  function beende(run, dauer) {
    if (!run) return;
    var j = KW.uhr();
    if (run.griff) run.griff.stopp(j, dauer);
    if (run.spuren) run.spuren.stopp('sofort', dauer);
    if (run.T) run.T.stopp();
    (run.klaenge || []).forEach(function (g) { g.stopp(j, dauer); });
    brichAb(run, -Infinity);
  }

  /* ---------- Anhalten, Weiter, Wechsel ---------- */
  function anhalten(grund, dauer) {
    var run = L; if (!run || run.halt || run.ende) return;
    var hz = KW.hoerZeit();
    run.halt = { hz: hz, schlag: (hz - run.start) / run.d.schlag_s };
    if (NEU) { beende(NEU, 0.05); NEU = null; }
    beende(run, dauer == null ? 0.15 : dauer);
    el.weiter.hidden = false; el.unter.textContent = '';
    merke('anhalten', grund || '', KW.uhr(), { schlag: run.halt.schlag });
    zeigeKnoepfe();
  }
  function weiter() {
    var run = L; if (!run || !run.halt) return;
    el.weiter.hidden = true; merke('weiter', run.art);
    if (run.art === 'selbst') { starteSelbst(run.stueck, run.aktEinst); return; }
    var ab = Math.max(0, Math.floor(run.halt.schlag / 4) * 4);
    starteVorfuehrung(run.stueck, ab);
  }
  function leertaste() {
    var j = performance.now(); if (j < sperreBis) { merke('verschluckt', 'leertaste'); return; }
    if (!L) return;
    if (L.art === 'selbst' && !L.halt) { druck(); return; }
    if (L.ende) return;
    sperreBis = j + 300;
    if (L.halt) weiter(); else anhalten('leertaste');
  }

  function abschnitt(d, s) { for (var i = 0; i < d.abschnitte.length; i++) { var a = d.abschnitte[i]; if (s >= a.von - 1e-6 && s < a.bis - 1e-6) return a; } return null; }
  function zielSchlag(dAlt, s, dNeu) {
    var a = abschnitt(dAlt, s); if (!a) return null;
    var b = null; dNeu.abschnitte.forEach(function (x) { if (x.name === a.name) b = x; });
    if (!b || !b.wechsel_erlaubt) return null;
    var z = b.von + (s - a.von) / (a.bis - a.von) * (b.bis - b.von);
    z = Math.floor(z / 4 + 1e-6) * 4;
    if (z < b.von - 1e-6) z = Math.ceil(b.von / 4 - 1e-6) * 4;
    if (z >= b.bis - 1e-6) return null;
    return z;
  }
  function wunsch(stueck) {
    if (!DATEN[stueck]) { el.unter.textContent = 'Einen Moment, die zweite Musik lädt noch.'; ladeRest(); return; }
    var run = L;
    if (!run || run.ende || run.halt) { if (run) beende(run, 0.12); versteckeEnde(); el.weiter.hidden = true; starteVorfuehrung(stueck, 0); return; }
    if (run.art === 'selbst') { starteSelbst(stueck); return; }
    run.wunsch = stueck === run.stueck ? null : stueck;
    merke('wunsch', stueck); zeigeKnoepfe(); pruefeWunsch();
  }
  /* Alle 40 ms: liegt die nächste Taktgrenze knapp hinter dem Vorlauf, wird dort gewechselt (nie in Ruhe und Treffer, höchstens einmal je Takt). */
  function pruefeWunsch() {
    var run = L; if (!run || run.art !== 'vor' || !run.wunsch || run.halt || run.ende || NEU) return;
    var d = run.d, ziel = run.wunsch, j = KW.uhr(), takt = d.takt_s;
    if ((!PUF[ziel] && !KW.ohneTon) || !BIN[1]) { ladeRest(); return; }
    var k = Math.ceil((j + KW.VORLAUF - run.start) / takt - 1e-9), tB = run.start + k * takt, sB = k * 4;
    if (tB - j > KW.VORLAUF + 0.12) return;                    /* noch zu früh: auf den letzten Moment vor der Grenze warten */
    if (sB >= d.schlaege_gesamt) { run.wunsch = null; zeigeKnoepfe(); return; }
    if (run.letzterWechsel != null && run.letzterWechsel >= tB - takt + 1e-3) return;
    var a = abschnitt(d, sB);
    if (!a || !a.wechsel_erlaubt) return;                      /* gesperrt: Wunsch bleibt gemerkt */
    var z = zielSchlag(d, sB, DATEN[ziel]); if (z == null) return;
    run.wunsch = null;
    if (run.griff) run.griff.stopp(tB, 0.12);
    brichAb(run, tB);
    var neu = starteVorfuehrung(ziel, z, { zeit: tB });
    neu.letzterWechsel = tB;
    merke('wechsel', run.stueck + '>' + ziel, tB, { von: sB, nach: z });
  }

  /* ---------- Selbst schneiden ---------- */
  function naechsteEinst(e) { var i = NAMEN.indexOf(e); return NAMEN[(i + 1) % NAMEN.length]; }
  function platz(name, zeit, run) {
    var l = PLATZ[name]; if (!l || !l.length) return null;
    run.platzNr = (run.platzNr || 0) + 1;
    var b = l[run.platzNr % l.length] || l[0]; if (!b) return null;
    var laut = run.stueck === 'a' ? LAUT_SCHLEIFE : Math.min(0.7, LAUT_SCHLEIFE * (run.d.platz_laut || 1));
    var g = KW.spiele(b, { zeit: zeit, laut: laut, name: 'platz-' + name });
    run.klaenge = (run.klaenge || []).filter(function (x) { return x.ende > KW.uhr(); }); run.klaenge.push(g);
    return g;
  }
  function starteSelbst(stueck, abEinst) {
    var d = DATEN[stueck]; if (!d) { el.unter.textContent = 'Einen Moment, die Musik lädt noch.'; ladeRest(); return; }
    if (L) beende(L, 0.15); if (NEU) { beende(NEU, 0.05); NEU = null; }
    versteckeEnde(); el.weiter.hidden = true;
    var run = neuerLauf('selbst', stueck); L = run; run.aktEinst = abEinst || NAMEN[NAMEN.length - 1];
    run.T = KW.takt({ bpm: d.bpm, schlaege: 4 });
    run.T.auf('schlag', function (n, t) { selbstSchlag(run, n, t); });
    var t0 = KW.uhr() + Math.max(KW.VORLAUF, 0.3);
    var sl = SCHLEIFE[stueck];
    if (sl && sl.grund && sl.antrieb) {
      run.spuren = KW.spuren({ grund: sl.grund, antrieb: sl.antrieb }, { takt: run.T, takte: 4, nachklang: 4, laut: { grund: LAUT_SCHLEIFE, antrieb: LAUT_SCHLEIFE } });
      t0 = run.spuren.start(t0);
    } else t0 = run.T.start(t0);
    run.start = t0; run.letzterDruck = 0;
    el.worte.forEach(function (w) { w.classList.add('fi-an'); }); el.titel.classList.add('fi-gedimmt');
    el.unter.textContent = MOBIL ? 'Tipp aufs Bild. Der Schnitt kommt auf dem nächsten Schlag.' : 'Drück die Leertaste oder tipp aufs Bild. Der Schnitt kommt auf dem nächsten Schlag.';
    merke('selbst', stueck, t0);
    zeigeKnoepfe(); pumpe();
  }
  function letzterSeg(run) { return run.segs[run.segs.length - 1] || null; }
  function selbstSchlag(run, n, t) {
    if (run !== L || run.halt || run.schluss || run.ende) return;
    var seit = n - run.letzterDruck;
    if (seit >= 8 && !run.antriebAus && run.spuren) { run.spuren.aus('antrieb', t, 1.2); run.antriebAus = true; merke('ausatmen', 'antrieb', t); }
    if (seit >= 16 && n % 4 === 0) { selbstSchluss(run, t); return; }
    var s = letzterSeg(run);
    if (!s) { schneide(run, t, naechsteEinst(run.aktEinst), false); return; }
    if (s.t >= t - 1e-4) return;                                   /* schon ein Schnitt auf diesem Schlag */
    if (t < (run.gesperrtBis || 0) - 1e-4) return;
    if (s.art === 'film' && s.t + s.bilder / 25 <= t + 0.021) schneide(run, t, naechsteEinst(s.einst), false);   /* ausgespielt: selbst weiter, ohne Klang */
  }
  function schneide(run, t, einst, mitKlang, sonder) {
    var d = run.d, e = d.selbst.einstiege[einst], bild = sonder ? sonder.bild : e.einstieg;
    var seg = { lauf: run.id, nr: run.segs.length, t: t, schlag: (t - run.start) / d.schlag_s, art: 'film', einst: einst, bild: bild, bilder: e.ende - bild + 1, planNr: run.segs.length, druck: mitKlang };
    run.segs.push(seg);
    /* Ereignis-Klang einer weggeschnittenen Einstellung fällt weg, auch wenn er genau auf diesem Schnitt läge (Gegenprobe 2:
       sonst klang z. B. der Sand des Bunkers über dem Putter, das Ereignisbild kam nie). */
    (run.klaenge || []).forEach(function (g) { if (g.zeit > t - 1e-4) g.stopp(t, 0.03); });
    if (mitKlang) {
      if (sonder && sonder.treffer) {
        var wn = d.selbst.wusch, wp = d.platz[wn];
        platz(wn, sonder.treffer - (wp ? wp.treffer_nach_s : 0.24), run); platz('treffer', sonder.treffer, run);
        plane(run, sonder.treffer, function (z) { if (L === run) treffer(run, z); });
        run.trefferSchlag = (sonder.treffer - run.start) / d.schlag_s;
      } else {
        var name = d.selbst.klang_je_einstellung[einst], tk = e.ereignis != null ? t + e.schlaege_bis_ereignis * d.schlag_s : t;
        if (name) platz(name, tk, run);
      }
    }
    run.cuts.push({ s: seg.schlag, druck: !!mitKlang });
    plane(run, t, function () { aktiviere(run, seg); });
    merke('schnitt-plan', einst, t, { druck: !!mitKlang, bild: bild });
    run.aktEinst = einst; pumpe();
  }
  function druck() {
    var run = L; if (!run || run.art !== 'selbst' || run.halt || run.schluss || run.ende) return;
    var j = KW.uhr(), d = run.d, ss = d.schlag_s, s = letzterSeg(run);
    var t = run.T.naechste('schlag'), n = Math.round((t - run.start) / ss);
    if ((s && s.druck && s.t > j + 1e-4) || (s && s.t >= t - 1e-4) || t < (run.gesperrtBis || 0) - 1e-4) { merke('verschluckt', 'druck', t); return; }   /* höchstens ein Schnitt je Schlag */
    run.letzterDruck = n;
    if (run.antriebAus && run.spuren) { run.spuren.ein('antrieb', 'schlag'); run.antriebAus = false; }
    var naechste = naechsteEinst(run.aktEinst);
    if (naechste === 'E23') {                                        /* der Abschlag: Schnitt auf die Vier-und, Treffer auf die Eins */
      var ab = d.selbst.abschlag, tE = run.T.naechste('takt'), tc = tE - (4 - ab.schnitt_im_takt) * ss;
      if (tc < j + KW.VORLAUF) { tc += 4 * ss; tE += 4 * ss; }
      run.vorgemerkt = (tc - run.start) / ss; run.gesperrtBis = tE + ss;
      run.letzterDruck = Math.round((tE - run.start) / ss);
      schneide(run, tc, 'E23', true, { bild: ab.einstieg, treffer: tE });
      return;
    }
    run.vorgemerkt = n;
    schneide(run, t, naechste, true);
  }
  function selbstSchluss(run, tE) {
    run.schluss = true; var d = run.d, ss = d.schlag_s;
    if (run.spuren) run.spuren.stopp(tE, 0.25);
    (run.klaenge || []).forEach(function (g) { if (g.zeit > tE - 1e-4) g.stopp(tE, 0.03); });
    if (SCHLUSS[run.stueck]) run.griff = KW.spiele(SCHLUSS[run.stueck], { zeit: tE, laut: LAUT_SCHLEIFE, name: run.stueck + '-schluss' });
    var sch = { lauf: run.id, nr: run.segs.length, t: tE, art: 'schwarz', schlag: (tE - run.start) / ss };
    var sb = d.plan[d.plan.length - 1];
    var st = { lauf: run.id, nr: run.segs.length + 1, t: tE + 1.5 * ss, art: 'standbild', bild: sb.bild, hell: sb.hell, ein: 2 * ss, schlag: sch.schlag + 1.5 };
    run.segs.push(sch, st);
    plane(run, tE, function () { aktiviere(run, sch); }); plane(run, st.t, function () { aktiviere(run, st); });
    plane(run, tE + 3.5 * ss, function () { if (L === run) zeigeEnde(run); });
    merke('schluss', run.stueck, tE); pumpe();
  }

  /* ---------- Bedarf an Bildern (alle 40 ms) ---------- */
  function benoetigt() {
    var liste = [], hz = KW.hoerZeit(), j = KW.uhr();
    [L, NEU].forEach(function (run) {
      if (!run) return;
      if (run.gezeigt) liste.push(run.gezeigt);
      var segs = run.segs;
      for (var i = 0; i < segs.length; i++) {
        var s = segs[i], ende = i + 1 < segs.length ? segs[i + 1].t : Infinity;
        if (run.halt || run.ende) { if (s === run.segAkt && s.art === 'standbild') liste.push(s.bild); continue; }
        if (s.t > j + VORAUS) break;
        if (ende < hz - 0.05) continue;
        if (s.art === 'standbild') { liste.push(s.bild); continue; }
        if (s.art !== 'film') continue;
        var von = s.t < hz ? Math.max(0, Math.floor((hz - s.t) * 25) - 1) : 0, bis = s.bilder - 1;
        if (ende !== Infinity) bis = Math.min(bis, Math.ceil((ende - s.t) * 25));
        for (var k = von; k <= bis; k++) liste.push(s.bild + k);
      }
      if (run.art === 'selbst' && !run.schluss && !run.halt && !run.ende) {     /* die nächste Einstellung schon bereithalten */
        var nx = naechsteEinst(run.aktEinst), e = run.d.selbst.einstiege[nx], a = nx === 'E23' ? run.d.selbst.abschlag.einstieg : e.einstieg;
        for (var m = Math.min(a, e.einstieg); m <= e.ende; m++) liste.push(m);
      }
    });
    return liste;
  }
  function pumpe() { if (BIN[0] && V.ok) vBrauche(benoetigt()); }
  setInterval(function () { pumpe(); pruefeWunsch(); }, 40);

  /* ---------- Zeichnen ---------- */
  var fr = 1 / 60, letztTs = 0, zeigen = false, schnittAus = 0, linieAn = false, infoText = '', funkeAn = false;
  function malen(hz, sofort, ts) {
    var anz = hz + fr, te = hz + 1.5 * fr;   /* anz: erwartete Anzeige des jetzt gezeichneten Bilds; te: Bildwahl „eher minimal vor dem Ton“ */
    var run = L;
    if (run && run.halt) { anz = run.halt.hz + fr; te = run.halt.hz + 1.5 * fr; }
    if (run && !run.halt) {   /* Rückfall: ein Schnitt-Aufruf wurde verpasst (Seite hing) */
      for (var i = run.segs.length - 1; i >= 0; i--) {
        var s = run.segs[i]; if (s.t > te) continue;
        if ((!run.segAkt || s.nr > run.segAkt.nr) && te - s.t > 0.1) { run.segAkt = s; s.nachgeholt = true; merke('nachgeholt', s.einst || s.art, s.t); }
        break;
      }
    }
    filmMalen(run, hz, anz, te, ts);
    if (sofort) return;
    leisteMalen(anz);
    funkeMalen(anz);
    infoMalen(anz);
  }
  function filmMalen(run, hz, anz, te, ts) {
    if (!run) return;
    var s = run.segAkt, w = el.film.width, h = el.film.height;
    if (!s) return;
    var key, n = null, alpha = 1, k = 0;
    if (s.art === 'leer' || s.art === 'schwarz') key = s.lauf + ':' + s.nr + ':schwarz';
    else if (s.art === 'standbild') { n = s.bild; alpha = s.hell * Math.max(0, Math.min(1, (te - s.t) / s.ein)); key = s.lauf + ':' + s.nr + ':' + n + ':' + alpha.toFixed(3); }
    else { k = Math.max(0, Math.min(s.bilder - 1, Math.floor((te - s.t) * 25 + 1e-6))); n = s.bild + k; key = s.lauf + ':' + s.nr + ':' + n; }
    var bl = 0;
    if (run.blitzAb != null && !run.halt && te >= run.blitzAb - 0.01 && te < run.blitzAb + 0.35) bl = Math.round(20 * 0.4 * (1 - Math.max(0, te - run.blitzAb) / 0.35)) / 20;
    key += ':' + w + ':' + bl;
    if (key === run.gezeichnet) return;
    var bm = null;
    if (n != null) {
      bm = V.cache[n];
      if (!bm || bm === 'wird') {
        bm = null; if (run.fehltKey !== key) { V.fehlt++; run.fehltKey = key; }
        for (var m = n - 1; m >= (s.bild || n) && !bm; m--) if (V.cache[m] && V.cache[m] !== 'wird') bm = V.cache[m];
        if (!bm) { if (V.ok) return; }
      }
    }
    fctx.globalAlpha = 1; fctx.fillStyle = '#000'; fctx.fillRect(0, 0, w, h);
    if (bm) {
      fctx.globalAlpha = alpha; fctx.drawImage(bm, 0, 0, w, h);
      if (bl > 0) { fctx.globalCompositeOperation = 'lighter'; fctx.globalAlpha = bl * alpha; fctx.drawImage(bm, 0, 0, w, h); fctx.globalCompositeOperation = 'source-over'; }
      fctx.globalAlpha = 1;
    }
    run.gezeichnet = key; run.gezeigt = n;
    var neuerSeg = run.letzterSegNr !== s.nr;
    var zeile = [ts || performance.now(), +hz.toFixed(5), +anz.toFixed(5), s.nr, n, run.id];
    if (BILDLOG.length < 8000) BILDLOG.push(zeile);
    if (neuerSeg) {
      run.letzterSegNr = s.nr;
      var f = (anz - s.t) * 1000;
      var rec = { lauf: run.id, stueck: run.stueck, art: run.art, nr: s.nr, planNr: s.planNr, einst: s.einst || s.art, bild: n, soll: s.art === 'film' ? s.bild : n, k: k, t: s.t, anzeige: anz, fehler_ms: +f.toFixed(2), nachgeholt: !!s.nachgeholt, fehlt: !bm && n != null };
      if (SCHNITTE.length < 3000) SCHNITTE.push(rec);
      merke('schnitt', rec.einst, s.t, { bild: n, fehler: rec.fehler_ms, lauf: run.id });
      if (s.art === 'film' || s.art === 'schwarz') {
        run.schnittNr = (s.planNr == null ? run.schnittNr : s.planNr) + 1;
        el.schnitt.textContent = 'Schnitt ' + run.schnittNr + ' · ' + Math.round(Math.abs(f)) + ' ms neben dem Schlag';
        el.schnitt.classList.add('fi-an'); schnittAus = performance.now() + 1000;
      }
    }
  }

  function leisteModell(run, anz) {
    var d = run.d, ss = d.schlag_s, p = ((run.halt ? run.halt.hz + fr : anz) - run.start) / ss;
    if (run.art === 'selbst') {
      var N = 16, runde = Math.floor(p / N);
      return { N: N, p: p, pl: p - runde * N, runde: runde, selbst: true, run: run };
    }
    return { N: d.schlaege_gesamt, p: p, pl: p, runde: 0, selbst: false, run: run };
  }
  function punkt(g, x, y, r, a, farbe, schein) {
    if (a <= 0.003) return;
    if (schein > 0) { g.shadowBlur = schein * DPR; g.shadowColor = 'rgba(255,255,255,' + (0.6 * Math.min(1, a)).toFixed(3) + ')'; }
    g.globalAlpha = Math.min(1, a); g.fillStyle = farbe || '#fff';
    g.beginPath(); g.arc(x, y, r * DPR, 0, 6.2832); g.fill();
    if (schein > 0) g.shadowBlur = 0;
  }
  var SCHEIN = [];
  function lichtbild(i) {                 /* weicher farbiger Lichthof je Lichtwerk-Farbe, einmal gemalt */
    if (SCHEIN[i]) return SCHEIN[i];
    var c = D.createElement('canvas'); c.width = c.height = 64; var k = c.getContext('2d'), r = k.createRadialGradient(32, 32, 0, 32, 32, 32);
    var f = i < 7 ? FARBEN[i] : '#ffffff';             /* 7 = weiß (Funke), 8 = weicher weißer Lichthof */
    if (i === 8) { r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); }
    else { r.addColorStop(0, f); r.addColorStop(0.25, f); r.addColorStop(1, 'rgba(0,0,0,0)'); }
    k.globalAlpha = i === 8 ? 1 : 0.55; k.fillStyle = r; k.fillRect(0, 0, 64, 64); SCHEIN[i] = c; return c;
  }
  function leisteZeichne(g, m, anz, mal) {
    var w = el.leiste.width, pad = 6 * DPR, y = 8 * DPR, N = m.N, run = m.run, d = run.d;
    var x = function (s) { return pad + (s / Math.max(1, N - 1)) * (w - 2 * pad); };
    var p = m.pl, imRuhe = !m.selbst && d.ruhe && m.p >= d.ruhe.von && m.p < d.ruhe.bis, ruhig = KW.ruhig;
    var endeAtem = run.ende ? 0.25 + 0.05 * Math.sin((performance.now() / 1000) * 2 * Math.PI / 4) : 0;
    var cutsHier = {};
    if (m.selbst) run.cuts.forEach(function (c) { var r = Math.floor(c.s / N + 1e-6); if (r === m.runde || r === m.runde - 1) cutsHier[(c.s - r * N).toFixed(3)] = { s: c.s - r * N, alt: r < m.runde, druck: c.druck }; });
    else run.cuts.forEach(function (c) { cutsHier[c.toFixed(3)] = { s: c }; });
    for (var i = 0; i < N; i++) {
      var takt = i % 4 === 0;
      if (MOBIL && !takt && !cutsHier[i.toFixed(3)]) continue;
      var a = takt ? 0.38 : 0.26, r = takt ? 2.5 : 1.6, schein = 0;
      if (run.ende) a = endeAtem;
      else if (i <= p) {
        var dp = p - i;
        if (dp < 1) { a = 1 - 0.7 * dp; schein = 12 * (1 - dp); } else a = Math.max(a, 0.3);
      }
      if (imRuhe && !(i <= p && p - i < 1)) a = Math.min(a, 0.1);
      punkt(g, x(i), y, r, a * mal, null, schein);
      if (zeigen && takt) { g.globalAlpha = 0.4 * mal; g.fillStyle = '#fff'; g.font = (11 * DPR) + 'px Inter, system-ui, sans-serif'; g.textAlign = 'center'; g.fillText(String((m.selbst ? 0 : 0) + i / 4 + 1), x(i), y + 15 * DPR); }
    }
    Object.keys(cutsHier).forEach(function (k) {
      var c = cutsHier[k], s = c.s, istSchlag = Math.abs(s - Math.round(s)) < 1e-6;
      var r = istSchlag ? (Math.round(s) % 4 === 0 ? 2.5 : 1.5) : 1, a = istSchlag ? 0 : 0.14;
      if (m.selbst && c.alt) a = 0.3 * Math.max(0, 1 - (p) / 4);
      else if (s <= p + 1e-6) { var dp = p - s; a = run.ende ? 0.55 + endeAtem : Math.max(0.7, 1 - 0.3 * dp); }
      if (imRuhe && !(s <= p && p - s < 1)) a = Math.min(a, 0.1);
      if (a > 0) punkt(g, x(s), y, r + (s <= p ? 0.4 : 0), a * mal, null, 0);
    });
    if (m.selbst && run.vorgemerkt != null) { var vs = run.vorgemerkt - m.runde * N; if (vs > p && vs < N) punkt(g, x(vs), y, 2, 0.5 * mal, null, 0); }
    /* Treffer: Welle in den sieben Farben, danach ein feiner Prisma-Ring */
    var ts = m.selbst ? run.trefferSchlag : d.treffer && d.treffer.schlag;
    if (ts != null && m.p >= ts) {
      var tl = m.selbst ? ts - m.runde * N : ts, xt = x(Math.max(0, Math.min(N - 1, tl))), u = (m.p - ts);
      if (u < 2.2 && !run.ende) {
        /* Umstellung 14.12. (Lumen: die Welle war zart): ein farbiger Lichtstreif läuft mit der Front, die Punkte sind größer,
           leuchten länger nach (2,2 statt 1,6 Schläge) und tragen einen farbigen Schein. */
        var weite = Math.max(xt, w - xt), front = Math.min(1, u / 0.9) * weite, aus = Math.min(1, Math.max(0, 2.2 - u) / 1.2);
        if (!ruhig) {
          for (var sd = -1; sd <= 1; sd += 2) {
            var xf = xt + sd * front, gr = g.createLinearGradient(xt, 0, xf, 0);
            for (var c = 0; c < 7; c++) gr.addColorStop(c / 6, FARBEN[c]);
            g.strokeStyle = gr; g.lineCap = 'round';
            g.globalAlpha = 0.18 * aus * mal; g.lineWidth = 9 * DPR; g.beginPath(); g.moveTo(xt, y); g.lineTo(xf, y); g.stroke();
            g.globalAlpha = 0.6 * aus * mal; g.lineWidth = 2.2 * DPR; g.beginPath(); g.moveTo(xt, y); g.lineTo(xf, y); g.stroke();
          }
        }
        for (var j = 0; j < N; j++) {
          var dx = Math.abs(x(j) - xt); if (dx > front) continue;
          var hinter = (front - dx) / (140 * DPR), al = ruhig ? Math.max(0, 1 - u / 2.2) : Math.max(0.45, 1 - hinter) * aus;
          var fi = Math.min(6, Math.floor(dx / Math.max(1, weite) * 7)), rr = (j % 4 === 0 ? 4.8 : 3.8) * DPR;
          g.globalAlpha = Math.min(1, al * mal);
          g.drawImage(lichtbild(fi), x(j) - rr * 4, y - rr * 4, rr * 8, rr * 8);   /* farbiger Schein als fertiges Bild: shadowBlur war zu teuer */
          g.fillStyle = FARBEN[fi]; g.beginPath(); g.arc(x(j), y, rr, 0, 6.2832); g.fill();
        }
      }
      if (tl >= 0 && tl < N) {
        g.globalAlpha = 0.35 * mal * (run.ende ? 0.9 + endeAtem : 1); g.lineWidth = 1.2 * DPR;
        for (var c7 = 0; c7 < 7; c7++) { g.strokeStyle = FARBEN[c7]; g.beginPath(); g.arc(xt, y, 6 * DPR, c7 / 7 * 6.2832 - 1.57, (c7 + 1) / 7 * 6.2832 - 1.57); g.stroke(); }
      }
    }
    g.globalAlpha = 1;
  }
  function leisteMalen(anz) {
    var g = lctx; g.clearRect(0, 0, el.leiste.width, el.leiste.height);
    var run = L;
    if (!run) { if (DATEN.a) leisteZeichne(g, { N: DATEN.a.schlaege_gesamt, p: -1, pl: -1, runde: 0, selbst: false, run: { d: DATEN.a, cuts: [], start: 0 } }, anz, 1); return; }
    var mal = 1;
    if (run.vorher && anz < run.vorher.bis) {
      var u = Math.max(0, Math.min(1, 1 - (run.vorher.bis - anz) / 0.4));
      leisteZeichne(g, leisteModell(run.vorher.run, anz), anz, 1 - u); mal = u;
    } else if (run.vorher) run.vorher = null;
    leisteZeichne(g, leisteModell(run, anz), anz, mal);
  }
  function zeichneLeerLeiste() { groessen(); leisteMalen(KW.uhr()); }

  /* Aufwärmen (14.12.): Beim ersten Treffer hielt die Bildfolge 200 bis 300 ms an, ohne dass ein Skript lief: der Browser
     richtet Farbverläufe, Bild-in-Bild und das Aufhellen beim ersten Gebrauch ein. Darum alles einmal unsichtbar vorab. */
  function aufwaermen() {
    try {
      var b = el.film.width, gl = [lctx, sctx, fctx];
      for (var i = 0; i < 9; i++) lichtbild(i);
      gl.forEach(function (g) {
        g.save(); g.globalAlpha = 0.004;
        var lg = g.createLinearGradient(0, 0, 8, 0); for (var c = 0; c < 7; c++) lg.addColorStop(c / 6, FARBEN[c]);
        g.strokeStyle = lg; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 1); g.lineTo(8, 1); g.stroke();
        for (var k = 0; k < 9; k++) g.drawImage(lichtbild(k), 0, 0, 8, 8);
        g.beginPath(); g.arc(4, 4, 3, 0, 6.2832); g.fill(); g.stroke();
        g.globalCompositeOperation = 'lighter'; g.drawImage(lichtbild(8), 0, 0, 8, 8);
        if (g === fctx) g.drawImage(el.film, 0, 0, 4, 4);
        g.restore();
      });
      fctx.fillStyle = '#000'; fctx.fillRect(0, 0, Math.min(16, b), 16);
      lctx.clearRect(0, 0, el.leiste.width, el.leiste.height); sctx.setTransform(1, 0, 0, 1, 0, 0); sctx.clearRect(0, 0, el.funke.width, el.funke.height);
      zeichneLeerLeiste();
    } catch (e) {}
  }

  function funkeMalen(anz) {
    var run = L, g = sctx;
    var aktiv = run && run.trefferZeit != null && !run.halt && anz >= run.trefferZeit && anz < run.trefferZeit + run.d.schlag_s * 1.25;
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (!aktiv) { if (funkeAn) { g.clearRect(0, 0, el.funke.width, el.funke.height); funkeAn = false; } return; }
    g.clearRect(0, 0, el.funke.width, el.funke.height); funkeAn = true; g.setTransform(FS, 0, 0, FS, 0, 0);
    if (KW.ruhig) return;                                   /* weniger Bewegung: kein Flug, nur das Aufleuchten der Leiste */
    var rk = el.kino.getBoundingClientRect(), rf = el.film.getBoundingClientRect(), rl = el.leiste.getBoundingClientRect();
    var ball = run.d.treffer.ball || [745, 384];
    var bx = (rf.left - rk.left + ball[0] / VID.breite * rf.width) * DPR, by = (rf.top - rk.top + ball[1] / VID.hoehe * rf.height) * DPR;
    var m = leisteModell(run, anz), N = m.N, pad = 6, ts = m.selbst ? run.trefferSchlag - m.runde * N : run.d.treffer.schlag;
    if (m.selbst && ts < 0) ts += N;
    var tx = (rl.left - rk.left + pad + ts / (N - 1) * (rl.width - 2 * pad)) * DPR, ty = (rl.top - rk.top + 8) * DPR;
    var cx = Math.max(bx, tx) + (rf.width * 0.16) * DPR, cy = by - rf.height * 0.55 * DPR;
    var u = (anz - run.trefferZeit) / run.d.schlag_s;
    /* Gegenprobe 13.12.: Funke und Lichtring waren am Computer (1440 px) kaum zu sehen. Jetzt: weicher Lichthof am Ball, größerer Ring, größerer Funke mit längerer Spur. Maße an der Filmbreite. */
    var sk = Math.max(0.7, Math.min(1.6, rf.width / 1100));
    if (u < 0.45) {   /* der Funke löst sich: Lichthof und Ring am Ball */
      var ur = u / 0.45, rh = (40 + 120 * ur) * sk * DPR;
      g.globalAlpha = Math.min(1, (1 - ur) * (1 - ur)); g.drawImage(lichtbild(8), bx - rh, by - rh, 2 * rh, 2 * rh);   /* Lichthof als fertiges Bild */
      g.globalAlpha = 0.7 * (1 - ur); g.strokeStyle = '#fff'; g.lineWidth = 2 * DPR;
      g.beginPath(); g.arc(bx, by, (8 + 70 * ur) * sk * DPR, 0, 6.2832); g.stroke();
      var rk0 = (8 - 4 * ur) * sk * DPR;
      g.globalAlpha = 0.95 * (1 - ur); g.drawImage(lichtbild(7), bx - rk0 * 5, by - rk0 * 5, rk0 * 10, rk0 * 10);
      g.fillStyle = '#fff'; g.beginPath(); g.arc(bx, by, rk0, 0, 6.2832); g.fill();
    }
    for (var i = 11; i >= 0; i--) {
      var v = Math.max(0, Math.min(1, u - i * 0.03)), e = 1 - Math.pow(1 - v, 2);
      var px = (1 - e) * (1 - e) * bx + 2 * (1 - e) * e * cx + e * e * tx, py = (1 - e) * (1 - e) * by + 2 * (1 - e) * e * cy + e * e * ty;
      var a = (i === 0 ? 1 : 0.6 * (1 - i / 11)) * (u > 1 ? Math.max(0, 1 - (u - 1) * 4) : 1);
      if (a <= 0) continue;
      var rp = (i === 0 ? 5.5 : 3.6 - i * 0.25) * sk * DPR, rs = rp * (i === 0 ? 6 : 3.5);
      g.globalAlpha = a; g.drawImage(lichtbild(7), px - rs, py - rs, 2 * rs, 2 * rs);   /* Schein als fertiges Bild (shadowBlur kostete 200 ms je Bild) */
      g.fillStyle = '#fff'; g.beginPath(); g.arc(px, py, rp, 0, 6.2832); g.fill();
    }
    g.shadowBlur = 0; g.globalAlpha = 1;
  }

  function infoMalen(anz) {
    var run = L, txt = '';
    if (run && zeigen && !run.ende) {
      var p = ((run.halt ? run.halt.hz + fr : anz) - run.start) / run.d.schlag_s;
      if (p >= 0) txt = 'Takt ' + (Math.floor(p / 4) + 1) + ' · Schlag ' + (Math.floor(p) % 4 + 1);
      var an = !run.halt && p >= 0 && (p - Math.floor(p)) * run.d.schlag_s < 0.06;
      if (an !== linieAn) { el.linie.classList.toggle('fi-an', an); linieAn = an; }
    } else if (linieAn) { el.linie.classList.remove('fi-an'); linieAn = false; }
    if (txt !== infoText) { el.info.textContent = txt; infoText = txt; }
    if (schnittAus && performance.now() > schnittAus) { el.schnitt.classList.remove('fi-an'); schnittAus = 0; }
  }

  function schleife(ts) {
    requestAnimationFrame(schleife);
    if (letztTs) { var dt = (ts - letztTs) / 1000; if (dt > 0.004 && dt < 0.1) fr += (dt - fr) * 0.1; }
    letztTs = ts;
    malen(KW.hoerZeit(), false, ts);
  }

  /* ---------- Bedienung ---------- */
  function zeigeKnoepfe() {
    var run = L, st = run ? run.stueck : 'a', wunschSt = run && run.wunsch;
    el.stueck.forEach(function (b) {
      var s = b.getAttribute('data-fi-stueck'); b.setAttribute('aria-pressed', String(s === st && !(run && run.art === 'selbst' && false)));
      b.classList.toggle('fi-wunsch', s === wunschSt);
    });
    el.selbst.setAttribute('aria-pressed', String(!!(run && run.art === 'selbst' && !run.ende)));
    if (!run || run.art !== 'selbst' || run.ende) { if (el.unter.textContent && el.unter.textContent.indexOf('Schnitt kommt') >= 0) el.unter.textContent = ''; }
  }
  function mausBlur(e) { if (e && e.detail > 0 && e.currentTarget && e.currentTarget.blur) e.currentTarget.blur(); }
  el.stueck.forEach(function (b) { b.addEventListener('click', function (e) { mausBlur(e); if (!KW.gestartet) return; wunsch(b.getAttribute('data-fi-stueck')); }); });
  el.selbst.addEventListener('click', function (e) {
    mausBlur(e); if (!KW.gestartet) return;
    var run = L;
    if (run && run.art === 'selbst' && !run.ende && !run.halt) {   /* noch einmal gedrückt: Schluss auf der nächsten Eins */
      if (!run.schluss) { var tE = run.T.naechste('takt'); selbstSchluss(run, tE); } return;
    }
    ladeRest().then(function () { starteSelbst(run ? run.stueck : 'a'); });
  });
  el.zeigen.addEventListener('click', function (e) {
    mausBlur(e); zeigen = !zeigen; el.zeigen.setAttribute('aria-pressed', String(zeigen)); buehne.classList.toggle('fi-zeigen-an', zeigen);
  });
  el.weiter.addEventListener('click', function (e) { mausBlur(e); sperreBis = performance.now() + 300; weiter(); });
  el.nochmal.addEventListener('click', function (e) { mausBlur(e); var st = L ? L.stueck : 'a'; if (L) beende(L, 0.1); versteckeEnde(); starteVorfuehrung(st, 0); });
  el.andere.addEventListener('click', function (e) {
    mausBlur(e); var st = L && L.stueck === 'a' ? 'b' : 'a';
    ladeRest().then(function () { if (!DATEN[st]) return; if (L) beende(L, 0.1); versteckeEnde(); starteVorfuehrung(st, 0); });
  });
  el.selbstEnde.addEventListener('click', function (e) { mausBlur(e); var st = L ? L.stueck : 'a'; ladeRest().then(function () { starteSelbst(st); }); });
  el.film.addEventListener('click', function () { if (KW.gestartet) leertaste(); });
  D.addEventListener('keydown', function (e) {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    if (!D.documentElement.classList.contains('kw-gestartet') || !KW.gestartet) return;
    var tg = e.target; if (tg && tg.closest && tg.closest('button, a, input, select, textarea, summary')) return;
    if (e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); if (e.repeat && !(L && L.art === 'selbst')) return; leertaste(); }
  });
  /* Wegscrollen: unter 35 % sichtbar = Anhalten (startet beim Zurückscrollen nicht von selbst) */
  if (W.IntersectionObserver) new IntersectionObserver(function (l) {
    l.forEach(function (en) { if (en.intersectionRatio < 0.35 && L && !L.halt && !L.ende) anhalten('weggescrollt', 0.3); });
  }, { threshold: [0, 0.2, 0.35, 0.5, 1] }).observe(el.leinwand);
  KW.auf('sichtbar', function (ja) { if (!ja && !KW.laeuft && L && !L.halt && !L.ende) anhalten('versteckt', 0.05); });   /* ohne Ton läuft die Seitenuhr weiter: anhalten */

  /* ---------- Start ---------- */
  KW.auf('start', function (s) {
    el.unter.textContent = '';
    var lade = setTimeout(function () { if (!L) el.unter.textContent = 'Einen Moment, der Film lädt.'; }, 400);
    Promise.all([grundP, s.ohneTon ? null : mixAP]).then(function () {
      clearTimeout(lade); if (el.unter.textContent.indexOf('lädt') >= 0) el.unter.textContent = '';
      if (!L) starteVorfuehrung('a', 0);
      ladeRest();
    }, function (e) { clearTimeout(lade); el.unter.textContent = 'Der Film ließ sich nicht laden.'; merke('ladefehler', String(e && e.message || e)); });
  });

  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { groessen(); requestAnimationFrame(schleife); });
  else { groessen(); requestAnimationFrame(schleife); }

  /* ---------- Prüf-Schnittstelle (für tools/klangwerk/film_pruefe.py) ---------- */
  function bildFuer(schlag, stueck) {
    var d = DATEN[stueck || 'a']; if (!d) return null;
    var plan = d.plan, akt = null;
    for (var i = 0; i < plan.length; i++) if (plan[i].schlag <= schlag + 1e-9) akt = plan[i];
    if (!akt) return { art: 'leer', bild: null };
    if (akt.schwarz) return { art: 'schwarz', bild: null };
    if (akt.standbild) return { art: 'standbild', bild: akt.bild, einst: akt.einst };
    return { art: 'film', bild: akt.bild + Math.floor((schlag - akt.schlag) * d.bilder_je_schlag + 1e-6), einst: akt.einst };
  }
  W.KWFilm = {
    bildFuer: bildFuer, daten: DATEN, bilder: BILDLOG, schnitte: SCHNITTE, bereit: grundP,
    lauf: function () { var r = L; return r && { id: r.id, art: r.art, stueck: r.stueck, start: r.start, ab: r.ab, halt: r.halt, ende: r.ende, segs: r.segs.length, wunsch: r.wunsch || null, schluss: !!r.schluss, aktEinst: r.aktEinst || null }; },
    stand: function () {
      var n = 0; for (var k in V.cache) if (V.cache[k] !== 'wird') n++;
      return { video: V.ok, dekodiert: V.dekodiert, fehlt: V.fehlt, fehler: V.fehler, cache: n, verworfen: V.verworfen, queue: V.dec ? V.dec.decodeQueueSize : null, fr: fr, dpr: DPR,
               leinwand: [el.film.width, el.film.height], lauf: this.lauf(), neu: !!NEU };
    },
    zeigeBild: function (n) {   /* nur für Prüfbilder: ein Filmbild ohne Lauf zeichnen */
      return grundP.then(function () {
        return new Promise(function (ok) {
          var t0 = performance.now();
          (function warte() {
            vBrauche([n].concat(L ? benoetigt() : []));
            var bm = V.cache[n];
            if (bm && bm !== 'wird') { fctx.globalAlpha = 1; fctx.drawImage(bm, 0, 0, el.film.width, el.film.height); if (L) L.gezeichnet = ''; ok(true); }
            else if (performance.now() - t0 > 3000) ok(false); else setTimeout(warte, 20);
          })();
        });
      });
    },
    wunsch: wunsch, druck: druck, leertaste: leertaste, anhalten: anhalten, weiter: weiter,
    vorfuehrung: function (st, ab) { if (L) beende(L, 0.1); versteckeEnde(); el.weiter.hidden = true; return !!starteVorfuehrung(st || 'a', ab || 0); },
    selbst: function (st) { return ladeRest().then(function () { starteSelbst(st || 'a'); return true; }); },
    ladeRest: function () { return ladeRest().then(function () { return true; }); }
  };
})();
