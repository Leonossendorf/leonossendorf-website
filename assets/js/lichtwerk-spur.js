/* ---------- Lichtwerk-Spur: der genaue Verlauf eines Besuchs auf einer persönlichen Einladungsseite (10.12.2026) ----------
   Läuft nur auf Seiten mit <main data-lw-kunde="…"> (zum Beispiel /lichtwerk/duecker/). Einbinden: <script src="/assets/js/lichtwerk-spur.js" defer></script>
   Was es tut: Es schreibt mit, was in diesem einen Besuch passiert (Scrollstand, Stationen, Pausen, Ton, Referenzen, Formular, Klicks, Tab-Wechsel,
   Technik) und schickt das alle paar Sekunden und sicher beim Verlassen an den eigenen Dienst bei Cloudflare (tools/worker/zaehler.js, Adresse /lw).
   Auswertung: /statistik/, Bereich „Lichtwerk-Einladungen“.
   Was es NIE tut: etwas auf dem Gerät speichern (kein Cookie, kein sessionStorage; localStorage nur für Leons Schalter ?ich=1 / ?ich=0), Formularinhalte lesen (nur die Zahl der Zeichen),
   kopierten Text lesen (nur ob Telefonnummer, E-Mail-Adresse oder sonstiger Text), Tasten oder Mausbewegungen aufzeichnen.
   Die Kennung des Besuchs entsteht bei jedem Laden neu und lebt nur im Arbeitsspeicher.
   Dieselben Ausnahmen wie die Besucherzählung in site.js: Widerspruch (stat-aus, Schalter ?zaehlung=aus), ferngesteuerte Browser, eingebettete Fenster,
   alles außerhalb von leonossendorf.de.

   Sendung (JSON als Text, POST): { v:1, b:Kennung, p:Pfad, n:Nummer der Sendung, t:Millisekunden seit Start, k:{Kopfdaten, bis bestätigt},
                                    z:{Summen, jedes Mal neu}, s:[[Nr, Millisekunden seit Start, Art, a, b, c], …] }
   Arten der Schritte (a, b, c):
     lade     a ms bis erste Antwort, b ms bis Seite aufgebaut, c ms bis ganz geladen (alles ab Aufruf der Adresse)
     bereit   a ms ab Aufruf, bis die 3D-Bühne ihr erstes Bild zeigt
     deck     a „musik“ oder „leise“, b „einladung“ (Deckblatt) oder „auftakt“ (Knöpfe auf der Seite)
     ton      a „an“ oder „aus“
     scroll   a Stand 0..1 (Anteil der Seitenhöhe), b Station
     station  a Station angekommen, b das wievielte Mal, c Überschrift der Station (nur beim ersten Mal)
     bleib    a Station verlassen, b sichtbare Millisekunden dort
     pause    a Station, b Millisekunden ohne Scrollen (ab 5 s), c Stand; die Zeit des Schritts ist der Beginn der Pause
     wende    a „hoch“ oder „runter“ (neue Richtung), b Stand, c Station
     ref      a „auf“, „zu“, „neu“ (in neuem Tab) oder „drin“ (in die eingebettete Website geklickt), b Name der Referenz, c Millisekunden darin (bei „zu“)
     tab      a „weg“ oder „da“, b Millisekunden weg (bei „da“)
     fokus    a „weg“: ein anderes Fenster lag davor, b Millisekunden; die Zeit des Schritts ist der Beginn
     fenster  a Breite×Höhe, b „dreh“ (Handy gedreht) oder „groesse“
     form     a sicht, fokus, tippt, stand, pause, kuerzer, leer, einfuegen, blur, klick, ab, sendet, ok, fehler, hinweis, ungueltig; b meist Zahl der Zeichen
     klick    a Beschriftung, b Ziel, c Art (tel, wa, mail, anker, intern, extern, knopf; dazu „neu“ = neuer Tab, „menue“ = im Menü)
     tipp     a Klick auf etwas, das kein Knopf ist (nur Art des Elements)
     lang     a Rechtsklick oder langes Drücken auf einen Link (Art), b Beschriftung
     kopie    a „Telefonnummer“, „E-Mail-Adresse“ oder „Text“ (nie der Text selbst)
     fehler   a Meldung, b Datei:Zeile
     bild     a Bilder je Sekunde in einem Fenster von 5 s, wenn es ruckelt, b Zahl der Hänger, c Station
     wieder   a „zurueck“: Die Seite kam über den Zurück-Knopf wieder nach vorn
     druck    die Seite wurde gedruckt
     ende     a Art (zu, link, gesendet), b Ziel bei link, c Stand */
(function () {
  'use strict';
  var Z = 'https://leonossendorf-zaehler.leon-ossendorf.workers.dev/lw';
  var doc = document, html = doc.documentElement, haupt = doc.querySelector('main[data-lw-kunde]');
  if (!haupt) return;
  /* dieselben Ausnahmen wie die Besucherzählung in site.js */
  if (['leonossendorf.de', 'www.leonossendorf.de'].indexOf(location.hostname) < 0) return;
  if (navigator.webdriver || window.top !== window.self) return;
  var schalter = /[?&]zaehlung=(aus|an)\b/.exec(location.search);
  if (schalter && schalter[1] === 'aus') return;
  /* Leons eigene Geräte (18.12.): Sie werden nicht ausgelassen, sondern als „du selbst“ erfasst (kopf.ich = 1), damit Leon seine Tests
     von echten Besuchen unterscheiden kann. Markiert: ?ich=1 (aufheben ?ich=0) oder Anmeldung auf /statistik/ (siehe site.js). */
  var ich = 0;
  try {
    var iw = /[?&]ich=(1|0)\b/.exec(location.search);
    if (iw) localStorage.setItem('stat-ich', iw[1]);
    var iv = localStorage.getItem('stat-ich');
    ich = iv === '1' || (iv !== '0' && !!localStorage.getItem('stat-key')) ? 1 : 0;
  } catch (e) {}
  if (!schalter && !ich) { try { if (localStorage.getItem('stat-aus')) return; } catch (e) {} }

  var id = '';
  try { var zf = new Uint8Array(12); crypto.getRandomValues(zf); for (var i = 0; i < zf.length; i++) id += (zf[i] < 16 ? '0' : '') + zf[i].toString(16); } catch (e) { return; }

  /* ---------- Uhr: Millisekunden seit Start und sichtbare Zeit ---------- */
  var t0 = Date.now(), abAufruf = 0;
  try { abAufruf = Math.round(performance.now()); } catch (e) {}
  function T() { return Date.now() - t0; }
  var sichtSeit = doc.hidden ? 0 : Date.now(), sichtSumme = 0;
  function aktiv() { return sichtSumme + (sichtSeit ? Date.now() - sichtSeit : 0); }
  var regung = Date.now();   /* letzte Regung des Besuchers (Scrollen, Tippen, Klicken): nur der Zeitpunkt */
  function drei(x) { return Math.round(x * 1000) / 1000; }
  function kurz(x) { return typeof x === 'number' ? (isFinite(x) ? x : 0) : String(x == null ? '' : x).replace(/\s+/g, ' ').trim().slice(0, 120); }
  var d3 = html.classList.contains('lw-3d');

  /* ---------- Schritte sammeln ---------- */
  var nr = 0, offen = [], zahl = {}, MAX = 1500;
  var GRENZE = { scroll: 700, station: 220, bleib: 220, pause: 80, wende: 80, klick: 120, tipp: 40, form: 220, ref: 60, tab: 80, fokus: 40, fenster: 20, ton: 30, lang: 15, kopie: 15, fehler: 8, bild: 15, wieder: 10, druck: 3 };
  function schritt(art, a, b, c, t) {
    if (nr >= MAX) return;
    zahl[art] = (zahl[art] || 0) + 1;
    if (zahl[art] > (GRENZE[art] || 10)) return;
    var s = [nr++, Math.max(0, t == null ? T() : t), art, kurz(a)];
    if ((b != null && b !== '') || (c != null && c !== '')) s.push(kurz(b));
    if (c != null && c !== '') s.push(kurz(c));
    offen.push(s);
  }

  /* ---------- Summen: werden mit jeder Sendung neu geschickt ---------- */
  var S = { deck: '', deckT: -1, ton: 0, st: 0, mx: 0, ort: '', so: {}, weg: 0, bew: 0, wenden: 0, pausen: 0, pauseMax: 0,
    refs: 0, refMs: 0, refNeu: 0, tabWeg: 0, tabMs: 0, fSicht: -1, fFokus: 0, fTippt: -1, fZ: 0, fMax: 0, fAb: 0, fErg: '',
    tel: 0, wa: 0, mail: 0, kopie: 0, klicks: 0, ext: 0, fehler: 0, fps: 0, fpsMin: 0, hg: 0, ttfb: 0, dom: 0, laden: 0, bereit: 0, ende: '', endeZiel: '' };
  var stOrt = '', stSeit = 0, refAuf = '', refSeit = 0;
  function summen() {
    var o = {}, k;
    for (k in S) if (k !== 'so') o[k] = typeof S[k] === 'number' ? drei(S[k]) : S[k];
    o.d = T(); o.ak = aktiv(); o.n = nr; o.so = {};
    var st = drei(stand()), jetzt = aktiv();
    o.st = S.st = st; if (st > S.mx) S.mx = st; o.mx = S.mx;
    for (k in S.so) o.so[k] = [S.so[k][0], S.so[k][1] + (k === stOrt ? jetzt - stSeit : 0), S.so[k][2]];
    if (refAuf) o.refMs += Date.now() - refSeit;
    return o;
  }

  /* ---------- Kopfdaten: woher, womit ---------- */
  function browser() {
    var u = navigator.userAgent, m;
    if ((m = /Edg(?:e|A|iOS)?\/(\d+)/.exec(u))) return 'Edge ' + m[1];
    if ((m = /OPR\/(\d+)/.exec(u))) return 'Opera ' + m[1];
    if ((m = /SamsungBrowser\/(\d+)/.exec(u))) return 'Samsung Internet ' + m[1];
    if ((m = /(?:Firefox|FxiOS)\/(\d+)/.exec(u))) return 'Firefox ' + m[1];
    if ((m = /(?:CriOS|Chrome)\/(\d+)/.exec(u))) return 'Chrome ' + m[1];
    if ((m = /Version\/(\d+).*Safari/.exec(u))) return 'Safari ' + m[1];
    return 'anderer Browser';
  }
  function system() {
    var u = navigator.userAgent;
    if (/Windows/.test(u)) return 'Windows';
    if (/iPhone|iPod/.test(u)) return 'iOS';
    if (/iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)) return 'iPadOS';
    if (/Android/.test(u)) return 'Android';
    if (/Mac OS X|Macintosh/.test(u)) return 'macOS';
    if (/CrOS/.test(u)) return 'ChromeOS';
    if (/Linux/.test(u)) return 'Linux';
    return 'anderes System';
  }
  function inApp() {
    var u = navigator.userAgent;
    return /FBAN|FBAV|FB_IAB/.test(u) ? 'Facebook' : /Instagram/.test(u) ? 'Instagram' : /LinkedInApp/.test(u) ? 'LinkedIn' : /\bGSA\//.test(u) ? 'Google-App' : /Teams/.test(u) ? 'Teams' : /; wv\)/.test(u) ? 'App-Fenster' : '';
  }
  function geraet() {
    var u = navigator.userAgent;
    if (/iPad|Tablet|Android(?!.*Mobi)/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)) return 'tablet';
    return /Mobi|iPhone|iPod/.test(u) ? 'handy' : 'computer';
  }
  function passt(frage) { try { return window.matchMedia(frage).matches ? 1 : 0; } catch (e) { return 0; } }
  var kopf = (function () {
    var q = {}, mehr = [], nav = '', tz = '', netz = '', spar = 0;
    try {
      new URLSearchParams(location.search).forEach(function (w, s) {
        if (/^(k|von|fuer|ref|quelle|intro|p|utm_[a-z]{1,12})$/.test(s)) q[s] = String(w).slice(0, 80);
        else if (mehr.length < 8) mehr.push(String(s).slice(0, 24));   /* andere Zusätze: nur der Name, nie der Wert */
      });
    } catch (e) {}
    try { nav = (performance.getEntriesByType('navigation')[0] || {}).type || ''; } catch (e) {}
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    try { var c = navigator.connection; if (c) { netz = c.effectiveType || ''; spar = c.saveData ? 1 : 0; } } catch (e) {}
    return {
      kunde: haupt.getAttribute('data-lw-kunde') || '', name: String((doc.querySelector('[data-lwi-name]') || {}).textContent || '').trim().slice(0, 60), q: q, qmehr: mehr.join(','), anker: location.hash.slice(0, 60),
      r: String(doc.referrer || '').split('#')[0].slice(0, 300), nav: nav, ab: abAufruf,
      ge: geraet(), br: browser(), os: system(), app: inApp(),
      sw: screen.width || 0, sh: screen.height || 0, fw: window.innerWidth || 0, fh: window.innerHeight || 0, dpr: drei(window.devicePixelRatio || 1),
      touch: navigator.maxTouchPoints > 0 ? 1 : 0, grob: passt('(pointer: coarse)'), hoch: passt('(orientation: portrait)'),
      dunkel: passt('(prefers-color-scheme: dark)'), ruhig: passt('(prefers-reduced-motion: reduce)'),
      sp: String(navigator.language || '').slice(0, 12), sps: (navigator.languages || []).slice(0, 4).join(',').slice(0, 60), tz: tz.slice(0, 40),
      netz: netz, spar: spar, kerne: navigator.hardwareConcurrency || 0, ram: navigator.deviceMemory || 0,
      d3: d3 ? 1 : 0, seite: drei(html.scrollHeight / Math.max(1, window.innerHeight)), ich: ich
    };
  })();
  var kopfDa = false;

  /* ---------- Senden: alle paar Sekunden, sicher beim Verlassen ---------- */
  var sendNr = 0, laeuft = false, letzteSendung = 0, fehlschlaege = 0, TEIL = 50;
  function paket(teil) {
    var o = { v: 1, b: id, p: location.pathname, n: sendNr++, t: T(), z: summen(), s: teil };
    if (!kopfDa) o.k = kopf;
    return JSON.stringify(o);
  }
  function bestaetigt(teil) { var bis = {}; teil.forEach(function (s) { bis[s[0]] = 1; }); offen = offen.filter(function (s) { return !bis[s[0]]; }); }
  /* normale Sendung: Erst wenn der Dienst geantwortet hat, gelten die Schritte als angekommen. Sonst gehen sie beim nächsten Mal wieder mit
     (der Dienst erkennt doppelte Schritte an ihrer Nummer). */
  function senden() {
    if (laeuft) return;
    var teil = offen.slice(0, TEIL), mitKopf = !kopfDa;
    laeuft = true; letzteSendung = Date.now();
    try {
      fetch(Z, { method: 'POST', body: paket(teil), keepalive: true, credentials: 'omit', headers: { 'Content-Type': 'text/plain' } }).then(function (r) {
        laeuft = false;
        if (r && (r.ok || r.status === 204)) { fehlschlaege = 0; if (mitKopf) kopfDa = true; bestaetigt(teil); } else fehlschlaege++;
      }).catch(function () { laeuft = false; fehlschlaege++; });
    } catch (e) { laeuft = false; fehlschlaege++; }
  }
  /* beim Verlassen: alles Offene sofort mitgeben (auch das, was gerade unterwegs ist). Eine Antwort gibt es hier nicht; kommt der Besucher zurück,
     geht Unbestätigtes mit der nächsten normalen Sendung noch einmal mit. */
  function abgabe() {
    var rest = offen.slice(0, TEIL * 6), teil, text, ok;
    do {
      teil = rest.splice(0, TEIL); text = paket(teil); ok = false;
      try { ok = navigator.sendBeacon(Z, text); } catch (e) {}
      if (!ok) { try { fetch(Z, { method: 'POST', body: text, keepalive: true, credentials: 'omit', headers: { 'Content-Type': 'text/plain' } }).catch(function () {}); } catch (e) {} }
    } while (rest.length);
    letzteSendung = Date.now();
  }
  setInterval(function () {
    if (doc.hidden || laeuft) return;
    var jetzt = Date.now(), still = jetzt - regung, seit = jetzt - letzteSendung;
    if (fehlschlaege > 4 && seit < 30000) return;                     /* Dienst nicht erreichbar: seltener versuchen */
    var puls = still < 60000 ? 15000 : still < 1800000 ? 60000 : 0;   /* ohne neue Schritte: Lebenszeichen, damit die Dauer stimmt; nach 30 Minuten ohne Regung keins mehr */
    if ((offen.length && seit >= 4000) || offen.length >= 40 || (puls && seit >= puls)) senden();
  }, 1000);

  /* ---------- Stationen und Scrollen ---------- */
  var stationen = [].slice.call(haupt.querySelectorAll('section.lw-st[data-lw-ort]'));
  function stationJetzt() {
    var da = haupt.querySelectorAll('section.lw-st.lw-da[data-lw-ort]');
    if (da.length) return da[da.length - 1].getAttribute('data-lw-ort') || '';
    if (d3) return '';
    /* ohne 3D stehen die Stationen untereinander: Es zählt die, die die Bildschirmmitte belegt */
    var mitte = window.innerHeight / 2;
    for (var n = 0; n < stationen.length; n++) { var r = stationen[n].getBoundingClientRect(); if (r.height && r.top <= mitte && r.bottom >= mitte) return stationen[n].getAttribute('data-lw-ort') || ''; }
    return '';
  }
  function titelVon(ort) {
    for (var n = 0; n < stationen.length; n++) {
      if (stationen[n].getAttribute('data-lw-ort') !== ort) continue;
      var h = stationen[n].querySelector('h1,h2');
      return h ? (h.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 70) : '';
    }
    return '';
  }
  function stationWechsel(neu) {
    var jetzt = aktiv(), e;
    if (stOrt) { e = S.so[stOrt]; e[1] += jetzt - stSeit; schritt('bleib', stOrt, jetzt - stSeit); }
    stOrt = neu; stSeit = jetzt;
    if (!neu) return;
    e = S.so[neu];
    if (!e) e = S.so[neu] = [T(), 0, 0];
    e[2]++; S.ort = neu;
    schritt('station', neu, e[2], e[2] === 1 ? titelVon(neu) : '');
  }
  function stand() {
    var voll = html.scrollHeight - window.innerHeight;
    return voll < 40 ? 0 : Math.max(0, Math.min(1, (window.scrollY || html.scrollTop || 0) / voll));
  }
  var yAlt = window.scrollY || 0, tickAlt = Date.now(), bewegt = false, letzteBew = 0, letzteProbe = 0, probeStand = -1, richt = 0, gegen = 0;
  var pauseAb = 0, pauseT = 0, pauseOrt = '', pauseStand = 0, inPause = true;   /* am Anfang: Pause, bis zum ersten Scrollen */
  function probe() {
    var st = drei(stand());
    S.st = st; if (st > S.mx) S.mx = st;
    if (st === probeStand) return;
    probeStand = st; letzteProbe = Date.now();
    schritt('scroll', st, stOrt);
  }
  function pauseEnde(weiter) {
    if (inPause) {
      var ms = aktiv() - pauseAb;
      if (ms >= 5000) { schritt('pause', pauseOrt, ms, pauseStand, pauseT); S.pausen++; if (ms > S.pauseMax) S.pauseMax = ms; }
    }
    inPause = !!weiter;
    if (weiter) pauseStart();
  }
  function pauseStart() { inPause = true; pauseAb = aktiv(); pauseT = T(); pauseOrt = stOrt; pauseStand = drei(stand()); }

  /* ---------- Formular am Schluss: nur Zahlen, nie der Inhalt ---------- */
  var form = haupt.querySelector('form[data-anfrage]') || doc.querySelector('#anfrage form');
  function feldPasst(f) { return f && f.form === form && f.name !== 'company' && (f.tagName === 'TEXTAREA' || (f.tagName === 'INPUT' && !/^(hidden|submit|button|checkbox|radio|range|file)$/.test(f.type))); }
  function laenge() {
    if (!form) return 0;
    var n = 0, alle = form.elements;
    for (var k = 0; k < alle.length; k++) if (feldPasst(alle[k])) n += String(alle[k].value).length;   /* nur die Länge wird gelesen */
    return n;
  }
  function formSichtbar() {
    var sec = form.closest ? form.closest('section.lw-st') : null;
    if (sec && d3) return sec.classList.contains('lw-da');
    var r = form.getBoundingClientRect();
    return r.height > 0 && r.top < window.innerHeight * .8 && r.bottom > window.innerHeight * .2;
  }
  var fHoch = 0, fLetzte = 0, fProbe = 0, fNeu = false;
  function formErgebnis(was) {
    if (S.fErg === was) return;
    S.fErg = was; schritt('form', was, laenge());
    if (was === 'ok' || was === 'fehler') abgabe();
  }
  function hakeErgebnis() {
    /* site.js ruft nach einer angenommenen Anfrage window.lzZaehl('ab') auf */
    var alt = window.lzZaehl;
    if (alt && alt.lwSpur) return;
    var neu = function (was) { if (was === 'ab') formErgebnis('ok'); if (alt) return alt.apply(this, arguments); };
    neu.lwSpur = true; window.lzZaehl = neu;
  }
  if (form) {
    form.addEventListener('focusin', function (e) { if (feldPasst(e.target)) { S.fFokus++; schritt('form', 'fokus', laenge(), e.target.name); } });
    form.addEventListener('focusout', function (e) { if (feldPasst(e.target)) schritt('form', 'blur', laenge(), e.target.name); });
    form.addEventListener('input', function (e) {
      if (!feldPasst(e.target)) return;
      var n = laenge(), jetzt = Date.now(); regung = jetzt;
      if (S.fTippt < 0) { S.fTippt = T(); schritt('form', 'tippt', n); fProbe = jetzt; }
      else if (fLetzte && jetzt - fLetzte >= 4000) schritt('form', 'pause', jetzt - fLetzte, S.fZ, T() - (jetzt - fLetzte));   /* Tipp-Pause: Dauer und Zeichen davor */
      if (e.inputType === 'insertFromPaste' || e.inputType === 'insertFromDrop') schritt('form', 'einfuegen', n);
      if (n === 0 && S.fZ > 0) { schritt('form', 'leer', S.fZ); fHoch = 0; }
      else if (n <= fHoch - 15) { schritt('form', 'kuerzer', fHoch, n); fHoch = n; }
      if (n > fHoch) fHoch = n;
      if (n > S.fMax) S.fMax = n;
      S.fZ = n; fLetzte = jetzt; fNeu = true;
    });
    form.addEventListener('invalid', function (e) { if (e.target && e.target.name) schritt('form', 'ungueltig', laenge(), e.target.name); }, true);
    form.addEventListener('submit', function () { hakeErgebnis(); S.fAb++; S.fZ = laenge(); schritt('form', 'ab', S.fZ); }, true);
    try {
      /* Ergebnis: Das Formular bekommt nach dem Senden die Klasse „gesendet“; bei einem Fehler steht Text im Statusfeld */
      new MutationObserver(function () { if (form.classList.contains('gesendet')) formErgebnis('ok'); }).observe(form, { attributes: true, attributeFilter: ['class'] });
      var status = form.querySelector('.form-status');
      if (status) new MutationObserver(function () {
        var t = (status.textContent || '').trim();
        if (!t || S.fErg === 'ok') return;
        formErgebnis(t === (form.getAttribute('data-f-senden') || '').trim() ? 'sendet' : t === (form.getAttribute('data-f-fehler') || '').trim() ? 'fehler' : 'hinweis');
      }).observe(status, { childList: true, characterData: true, subtree: true });
    } catch (e) {}
    window.addEventListener('load', hakeErgebnis);
  }

  /* ---------- der Takt: viermal je Sekunde nachsehen, solange der Tab sichtbar ist ---------- */
  function tick() {
    var jetzt = Date.now();
    if (doc.hidden) { tickAlt = jetzt; return; }
    var ort = stationJetzt();
    if (ort !== stOrt) stationWechsel(ort);
    var y = window.scrollY || html.scrollTop || 0, dy = y - yAlt, hoehe = Math.max(1, window.innerHeight);
    if (Math.abs(dy) >= 2) {
      if (!bewegt) { bewegt = true; pauseEnde(false); }
      S.weg += Math.abs(dy) / hoehe; S.bew += Math.min(1000, jetzt - tickAlt);
      var ri = dy > 0 ? 1 : -1;
      if (ri !== richt) {
        gegen += Math.abs(dy);
        if (gegen > hoehe * .12) { if (richt !== 0) { S.wenden++; schritt('wende', ri > 0 ? 'runter' : 'hoch', drei(stand()), stOrt); } richt = ri; gegen = 0; }
      } else gegen = 0;
      letzteBew = jetzt; regung = jetzt; yAlt = y; bildWecken();
      if (jetzt - letzteProbe >= 1500) probe();
    } else if (bewegt && jetzt - letzteBew >= 600) {
      bewegt = false; probe(); pauseStart();   /* zur Ruhe gekommen: genauer Stand, ab jetzt läuft eine mögliche Pause */
    }
    if (form) {
      if (S.fSicht < 0 && formSichtbar()) { S.fSicht = T(); schritt('form', 'sicht'); }
      if (fNeu && jetzt - fProbe >= 2000) { fNeu = false; fProbe = jetzt; schritt('form', 'stand', S.fZ); }
    }
    tickAlt = jetzt;
  }
  setInterval(tick, 250);

  /* ---------- Deckblatt, Ton, 3D-Bühne: über die Klassen am <html> ---------- */
  var tonAn = html.classList.contains('lw-ton-an'), buehneDa = html.classList.contains('lw-bereit');
  function klassen() {
    var an = html.classList.contains('lw-ton-an');
    if (an !== tonAn) { tonAn = an; S.ton = an ? 1 : 0; schritt('ton', an ? 'an' : 'aus'); }
    if (!buehneDa && html.classList.contains('lw-bereit')) { buehneDa = true; try { S.bereit = Math.round(performance.now()); } catch (e) {} schritt('bereit', S.bereit); }
  }
  S.ton = tonAn ? 1 : 0;
  try { new MutationObserver(klassen).observe(html, { attributes: true, attributeFilter: ['class'] }); } catch (e) {}

  /* ---------- Referenzen: eingebettete Website geöffnet, wie lange, in neuem Tab ---------- */
  var live = haupt.querySelector('.lw-live') || doc.querySelector('.lw-live'), refDrin = false;
  function refName() { var n = live.querySelector('[data-lw-live-name]'); return n ? (n.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60) : ''; }
  function refStand() {
    var auf = !live.hidden && live.classList.contains('lw-auf');
    if (auf && !refAuf) { refAuf = refName() || 'Referenz'; refSeit = Date.now(); refDrin = false; S.refs++; schritt('ref', 'auf', refAuf); }
    else if (!auf && refAuf) { var ms = Date.now() - refSeit; S.refMs += ms; schritt('ref', 'zu', refAuf, ms); refAuf = ''; }
  }
  if (live) { try { new MutationObserver(refStand).observe(live, { attributes: true, attributeFilter: ['class', 'hidden'] }); } catch (e) {} }

  /* ---------- Klicks: jeder Link und jeder Knopf, besonders die Wege hinaus ---------- */
  function text(el) {
    var t = (el.getAttribute('aria-label') || el.innerText || el.textContent || el.getAttribute('title') || '').replace(/\s+/g, ' ').trim();
    return t.slice(0, 60) || el.tagName.toLowerCase();
  }
  function linkArt(a) {
    var h = a.getAttribute('href') || '';
    if (/^tel:/i.test(h)) return ['tel', 'Telefon'];
    if (/^mailto:/i.test(h)) return ['mail', 'E-Mail'];
    if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//i.test(h)) return ['wa', 'WhatsApp'];
    if (h.charAt(0) === '#') return ['anker', h.slice(0, 60)];
    try {
      var u = new URL(h, location.href);
      if (u.host === location.host) return ['intern', (u.pathname + u.hash).slice(0, 120)];
      return ['extern', (u.origin + u.pathname).slice(0, 120)];
    } catch (e) { return ['extern', '']; }
  }
  var abgang = null, deckGewaehlt = false;
  function klick(e) {
    if (!e.isTrusted) return;   /* Klicks, die ein Skript auslöst (das Deckblatt klickt die echten Startknöpfe), zählen nicht doppelt */
    var el = e.target; if (!el || !el.closest) return;
    regung = Date.now();
    var wahl = el.closest('[data-lwi-los],[data-lwi-leise],[data-lw-los],[data-lw-leise]');
    if (wahl && !deckGewaehlt) {
      deckGewaehlt = true;
      S.deck = wahl.hasAttribute('data-lwi-los') || wahl.hasAttribute('data-lw-los') ? 'musik' : 'leise'; S.deckT = T();
      schritt('deck', S.deck, wahl.hasAttribute('data-lwi-los') || wahl.hasAttribute('data-lwi-leise') ? 'einladung' : 'auftakt');
      return;
    }
    var a = el.closest('a[href]'), imMenue = el.closest('#menue') ? ' menue' : '';
    if (a) {
      var la = linkArt(a), neuerTab = a.target === '_blank' || e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1;
      S.klicks++;
      if (la[0] === 'tel') S.tel++; else if (la[0] === 'wa') S.wa++; else if (la[0] === 'mail') S.mail++; else if (la[0] === 'extern') S.ext++;
      if (a.hasAttribute('data-lw-live-neu')) { S.refNeu++; schritt('ref', 'neu', refAuf || refName()); return; }
      schritt('klick', text(a), la[1], la[0] + (neuerTab ? ' neu' : '') + imMenue);
      if (!neuerTab && (la[0] === 'intern' || la[0] === 'extern')) abgang = { t: Date.now(), ziel: la[1] };
      if (la[0] === 'tel' || la[0] === 'wa' || la[0] === 'mail') senden();
      return;
    }
    var knopf = el.closest('button,summary,label,[role=button],[role=switch],[role=tab],input[type=checkbox],input[type=radio],select');
    if (knopf) {
      if (knopf.classList && knopf.classList.contains('lw-ton')) return;   /* der Ton-Schalter steht als „ton“ im Verlauf */
      S.klicks++;
      var zusatz = knopf.hasAttribute('aria-expanded') ? (knopf.getAttribute('aria-expanded') === 'true' ? 'zu' : 'auf') : '';
      if (form && knopf.form === form && knopf.type === 'submit') { schritt('form', 'klick', laenge()); return; }
      schritt('klick', text(knopf), zusatz, 'knopf' + imMenue);
      return;
    }
    if (el.closest('input,textarea,[contenteditable]')) return;
    var kl = (typeof el.className === 'string' ? el.className : '').trim().split(/\s+/).filter(Boolean).slice(0, 2).join('.');
    schritt('tipp', el.tagName.toLowerCase() + (kl ? '.' + kl : ''), stOrt);
  }
  doc.addEventListener('click', klick, true);
  doc.addEventListener('auxclick', function (e) { if (e.button === 1) klick(e); }, true);
  doc.addEventListener('contextmenu', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (a) schritt('lang', linkArt(a)[0], text(a));
  }, true);
  /* Kopieren: nur die Tatsache und die Art, nie der Text */
  doc.addEventListener('copy', function () {
    var s = ''; try { s = String(window.getSelection ? window.getSelection() : ''); } catch (e) {}
    S.kopie++; schritt('kopie', /@/.test(s) ? 'E-Mail-Adresse' : /\d[\d\s/-]{6,}/.test(s) ? 'Telefonnummer' : 'Text', stOrt);
  });
  ['keydown', 'pointerdown', 'touchstart', 'wheel'].forEach(function (n) { window.addEventListener(n, function () { regung = Date.now(); bildWecken(); }, { passive: true, capture: true }); });

  /* ---------- Tab verlassen und zurück, anderes Fenster davor, Fenstergröße, Drehung ---------- */
  var wegSeit = 0, unscharfSeit = 0, unscharfT = 0, gegangen = false;
  doc.addEventListener('visibilitychange', function () {
    var jetzt = Date.now();
    if (gegangen) return;   /* die Seite wird gerade verlassen: Das steht schon als Ende im Verlauf */
    if (doc.hidden) {
      if (sichtSeit) { sichtSumme += jetzt - sichtSeit; sichtSeit = 0; }
      pauseEnde(false); if (bewegt) { bewegt = false; probe(); }
      wegSeit = jetzt; unscharfSeit = 0; S.tabWeg++; if (!S.ende) S.ende = 'tab';
      schritt('tab', 'weg');
      abgabe();
    } else {
      if (!sichtSeit) sichtSeit = jetzt;
      if (wegSeit) { S.tabMs += jetzt - wegSeit; schritt('tab', 'da', jetzt - wegSeit); wegSeit = 0; }
      if (S.ende === 'tab') S.ende = '';
      regung = jetzt; tickAlt = jetzt; pauseStart(); bildNeu(); bildWecken();
    }
  });
  window.addEventListener('blur', function () {
    unscharfSeit = Date.now(); unscharfT = T();
    /* Klick in die eingebettete Website einer Referenz: kein fremdes Fenster, sondern eine Tatsache für den Verlauf */
    setTimeout(function () {
      if (!refAuf || !doc.activeElement || doc.activeElement.tagName !== 'IFRAME') return;
      unscharfSeit = 0;
      if (!refDrin) { refDrin = true; schritt('ref', 'drin', refAuf); }
    }, 0);
  });
  window.addEventListener('focus', function () {
    if (unscharfSeit && !doc.hidden) { var ms = Date.now() - unscharfSeit; if (ms >= 3000) schritt('fokus', 'weg', ms, '', unscharfT); }
    unscharfSeit = 0;
  });
  var groesseWarte = null, hochAlt = window.innerHeight >= window.innerWidth, bAlt = window.innerWidth, hAlt = window.innerHeight;
  window.addEventListener('resize', function () {
    clearTimeout(groesseWarte);
    groesseWarte = setTimeout(function () {
      var b = window.innerWidth, h = window.innerHeight, hoch = h >= b;
      if (hoch === hochAlt && Math.abs(b - bAlt) < 40 && Math.abs(h - hAlt) < 120) return;   /* die Adressleiste am Handy ändert die Höhe ständig: das zählt nicht */
      schritt('fenster', b + '×' + h, hoch !== hochAlt ? 'dreh' : 'groesse');
      hochAlt = hoch; bAlt = b; hAlt = h;
    }, 700);
  });
  window.addEventListener('beforeprint', function () { schritt('druck', ''); });

  /* ---------- Technik: Fehler, Ladezeit, Bildrate ---------- */
  window.addEventListener('error', function (e) {
    if (!e || !e.message) return;
    S.fehler++; schritt('fehler', e.message, String(e.filename || '').replace(/^https?:\/\/[^/]+/, '').replace(/\?.*$/, '') + ':' + (e.lineno || 0));
  });
  window.addEventListener('unhandledrejection', function (e) { var r = e && e.reason; S.fehler++; schritt('fehler', 'Promise: ' + (r && r.message ? r.message : String(r))); });
  function ladezeit() {
    try {
      var n = performance.getEntriesByType('navigation')[0]; if (!n) return;
      S.ttfb = Math.round(n.responseStart); S.dom = Math.round(n.domContentLoadedEventEnd); S.laden = Math.round(n.loadEventEnd);
      schritt('lade', S.ttfb, S.dom, S.laden);
    } catch (e) {}
  }
  if (doc.readyState === 'complete') setTimeout(ladezeit, 0); else window.addEventListener('load', function () { setTimeout(ladezeit, 0); });
  /* Bildrate: Bilder je Sekunde in Fenstern von 5 Sekunden, nur solange sich der Besucher regt (sonst ruht die Messung) */
  var bildLaeuft = false, bilder = 0, fensterAb = 0, letztesBild = 0, hgFenster = 0, fpsSumme = 0, fpsZahl = 0;
  function bildNeu() { bilder = 0; fensterAb = 0; letztesBild = 0; hgFenster = 0; }
  function bild(ts) {
    if (doc.hidden || Date.now() - regung > 30000) { bildLaeuft = false; bildNeu(); return; }
    if (letztesBild && ts - letztesBild > 120) hgFenster++;
    letztesBild = ts; bilder++;
    if (!fensterAb) { fensterAb = ts; bilder = 0; }
    else if (ts - fensterAb >= 5000) {
      var fps = Math.round(bilder * 1000 / (ts - fensterAb));
      fpsSumme += fps; fpsZahl++; S.fps = Math.round(fpsSumme / fpsZahl); S.hg += hgFenster;
      if (!S.fpsMin || fps < S.fpsMin) S.fpsMin = fps;
      if (fps < 25 || hgFenster >= 3) schritt('bild', fps, hgFenster, stOrt);
      fensterAb = ts; bilder = 0; hgFenster = 0;
    }
    requestAnimationFrame(bild);
  }
  function bildWecken() { if (bildLaeuft || doc.hidden || !window.requestAnimationFrame) return; bildLaeuft = true; bildNeu(); requestAnimationFrame(bild); }
  bildWecken();

  /* ---------- Ende: Seite wird verlassen ---------- */
  window.addEventListener('pagehide', function () {
    var jetzt = Date.now(); gegangen = true;
    if (sichtSeit) { sichtSumme += jetzt - sichtSeit; sichtSeit = 0; }
    pauseEnde(false); if (bewegt) { bewegt = false; probe(); }
    if (stOrt) stationWechsel('');
    if (refAuf) { S.refMs += jetzt - refSeit; schritt('ref', 'zu', refAuf, jetzt - refSeit); refAuf = ''; }
    var nachLink = abgang && jetzt - abgang.t < 5000;
    S.ende = S.fErg === 'ok' && !nachLink ? 'gesendet' : nachLink ? 'link' : 'zu';
    S.endeZiel = nachLink ? abgang.ziel : '';
    schritt('ende', S.ende, S.endeZiel, drei(stand()));
    abgabe();
  });
  /* über den Zurück-Knopf wieder da (die Seite lag noch im Speicher des Browsers): derselbe Besuch geht weiter */
  window.addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    gegangen = false;
    if (!doc.hidden && !sichtSeit) sichtSeit = Date.now();
    S.ende = ''; S.endeZiel = ''; abgang = null; wegSeit = 0; regung = Date.now(); tickAlt = Date.now();
    schritt('wieder', 'zurueck'); pauseStart(); bildNeu(); bildWecken();
  });

  /* erste Sendung gleich: Der Besuch steht in der Auswertung, auch wenn sofort wieder geschlossen wird */
  schritt('start', location.pathname);
  var ersterOrt = stationJetzt(); if (ersterOrt) stationWechsel(ersterOrt);
  pauseStart();
  senden();
})();
