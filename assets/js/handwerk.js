/* Handwerk-Seiten: Seitenkern (Dädalus, 08.12.2026). Wird mit defer geladen, nach site.js.
   Stellt window.HW bereit:
     HW.ruhig()                 true, wenn Bewegung aus sein soll (Schalter „Bewegung aus“ der Website oder Systemeinstellung)
     HW.beiRuhigWechsel(fn)     fn(ruhig) bei jedem Wechsel; gibt eine Abmelde-Funktion zurück
     HW.grosstext()             true bei „Große Schrift“;  HW.beiKlassenWechsel(fn) fn({ruhig, gross, kontrast}) bei jeder Änderung
     HW.lade(['a.js','b.js'])   lädt Skripte aus /assets/js/ genau einmal und in Reihenfolge -> Promise
     HW.station(name, startFn)  meldet die Startfunktion einer Station an: startFn(el, HW), genau einmal je Element
     HW.wecke(el)               startet eine Station sofort (z. B. nach einem Tipp); HW.beobachte(wurzel) für später eingefügte Stationen
     HW.ereignis(name, wert, el) Ereignis für die Besucherzählung (nur, wenn window.lzEreignis existiert)
     HW.zuAnfrage(text)         springt zum Formular #anfrage und schreibt text in das Feld „Worum geht es?“
   Eine Station ist ein Element mit data-hw-station="<name>" (optional data-hw-braucht="3d holz leser").
   Sie wird geladen, wenn sie sich dem Bild nähert oder angetippt wird: erst handwerk-rahmen.js (immer), dann die Pakete aus
   data-hw-braucht, dann /assets/js/handwerk-<name>.js, das HW.station('<name>', fn) aufruft.
   Die gemeinsamen Bausteine (HW.zollstock, HW.fuehrung, HW.zahl, HW.buehne, HW.haus …) beschreibt karte/schnittstelle-rahmen.md. */
(function () {
  'use strict';
  if (window.HW) return;
  var html = document.documentElement;
  var skript = document.currentScript;
  var src = skript && skript.src ? skript.src : '/assets/js/handwerk.js';
  var VERSION = (/[?&]v=([^&#]+)/.exec(src) || [])[1] || '';
  var BASIS = src.replace(/[?#].*$/, '').replace(/[^\/]*$/, '');   // Ordner von handwerk.js, also /assets/js/

  /* ---------------------------------------------------------- Bewegung, Schrift, Kontrast */
  var mq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : null;
  function nieGewaehlt() {   // hat der Besucher den Schalter „Bewegung aus“ nie bedient, gilt die Systemeinstellung
    try { var s = JSON.parse(localStorage.getItem('bf') || '{}'); return s.ruhig === undefined; } catch (e) { return true; }
  }
  function ruhig() { return html.classList.contains('ruhig') || (!!(mq && mq.matches) && nieGewaehlt()); }
  function grosstext() { return html.classList.contains('grosstext'); }
  function kontrast() { return html.classList.contains('kontrast'); }
  function stand() { return { ruhig: ruhig(), gross: grosstext(), kontrast: kontrast() }; }

  var hoerer = [], alt = stand();
  function melde() {
    var neu = stand();
    if (neu.ruhig === alt.ruhig && neu.gross === alt.gross && neu.kontrast === alt.kontrast) return;   // z. B. nur Menü auf/zu
    var vorher = alt; alt = neu;
    hoerer.slice().forEach(function (h) {
      if (h.nur === 'ruhig' && neu.ruhig === vorher.ruhig) return;
      try { h.fn(h.nur === 'ruhig' ? neu.ruhig : neu); } catch (e) { if (window.console) console.warn('HW: Fehler in einem Hörer', e); }
    });
  }
  if (window.MutationObserver) new MutationObserver(melde).observe(html, { attributes: true, attributeFilter: ['class'] });
  if (mq) { if (mq.addEventListener) mq.addEventListener('change', melde); else if (mq.addListener) mq.addListener(melde); }
  function anmelden(fn, nur) {
    var h = { fn: fn, nur: nur }; hoerer.push(h);
    return function () { var i = hoerer.indexOf(h); if (i >= 0) hoerer.splice(i, 1); };
  }

  /* ---------------------------------------------------------- Skripte nachladen */
  var geladen = {};   // Name -> Promise
  function ladeEins(name) {
    if (geladen[name]) return geladen[name];
    var url = (/^(https?:)?\//.test(name) ? name : BASIS + name);
    url += (VERSION ? (url.indexOf('?') < 0 ? '?' : '&') + 'v=' + VERSION : '');
    geladen[name] = new Promise(function (ja, nein) {
      var s = document.createElement('script');
      s.src = url; s.async = false;
      s.onload = function () { ja(name); };
      s.onerror = function () { delete geladen[name]; s.remove(); nein(new Error('Skript nicht geladen: ' + name)); };
      document.head.appendChild(s);
    });
    return geladen[name];
  }
  function lade(namen) {
    if (typeof namen === 'string') namen = [namen];
    return (namen || []).reduce(function (kette, n) { return kette.then(function () { return ladeEins(n); }); }, Promise.resolve());
  }

  /* Pakete für data-hw-braucht. Unbekannte Wörter w werden zu handwerk-<w>.js.
     „rahmen“ (gemeinsame Bausteine: Zollstock, Führung, Zahl, Bühnen-Verwaltung, Haus) lädt der Kern vor JEDEM Stations-Skript selbst. */
  var PAKETE = {
    'rahmen': ['handwerk-rahmen.js'],
    '3d': ['handwerk-three.min.js', 'handwerk-orbit.js', 'handwerk-3d.js'],
    'holz': ['handwerk-three.min.js', 'handwerk-orbit.js', 'handwerk-3d.js', 'handwerk-holz.js'],
    'leser': ['handwerk-three.min.js', 'handwerk-orbit.js', 'handwerk-3d.js', 'handwerk-holz.js', 'handwerk-leser.js']
  };
  function skripteFuer(el, name) {
    var liste = PAKETE.rahmen.slice();
    (el.getAttribute('data-hw-braucht') || '').split(/\s+/).forEach(function (w) {
      if (!w) return;
      (PAKETE[w] || ['handwerk-' + w + '.js']).forEach(function (d) { if (liste.indexOf(d) < 0) liste.push(d); });
    });
    if (!stationen[name]) liste.push('handwerk-' + name + '.js');   // ist die Station schon angemeldet, nicht noch einmal laden
    return liste;
  }

  /* ---------------------------------------------------------- Stationen */
  var stationen = {};   // Name -> startFn
  var PANNE = 'Dieser Teil lässt sich gerade nicht laden. Lade die Seite bitte neu oder schau ihn dir später noch einmal an.';

  function panne(el, fehler) {
    el.setAttribute('data-hw-zustand', 'fehler');
    if (window.console) console.warn('HW: Station „' + el.getAttribute('data-hw-station') + '“ nicht gestartet:', fehler && fehler.message ? fehler.message : fehler);
    if (el.querySelector('.hw-panne')) return;
    var p = document.createElement('p');
    p.className = 'hw-panne'; p.setAttribute('role', 'status'); p.textContent = el.getAttribute('data-hw-panne') || PANNE;
    (el.querySelector('[data-hw-buehne]') || el).appendChild(p);
  }

  function starte(el) {
    var name = el.getAttribute('data-hw-station'), fn = stationen[name];
    if (typeof fn !== 'function') return panne(el, new Error('Station hat sich nicht angemeldet (HW.station fehlt)'));
    try {
      var r = fn(el, HW);
      if (r && typeof r.then === 'function') {
        r.then(function () { el.setAttribute('data-hw-zustand', 'bereit'); }, function (e) { panne(el, e); });
      } else el.setAttribute('data-hw-zustand', 'bereit');
    } catch (e) { panne(el, e); }
  }

  function wecke(el) {
    if (!el || el.__hwGeweckt) return;
    var name = el.getAttribute('data-hw-station');
    if (!name) return;
    el.__hwGeweckt = true;
    if (beobachter) beobachter.unobserve(el);
    el.setAttribute('data-hw-zustand', 'laedt');
    lade(skripteFuer(el, name)).then(function () { starte(el); }, function (e) { panne(el, e); });
  }

  function station(name, startFn) {
    stationen[name] = startFn;
    return HW;
  }

  /* Vorlauf 900 px, aber erst, wenn der Besucher die Seite bewegt hat (Zusammenbau 08.12.): Ohne Bedienung lädt nur, was schon im Bild ist.
     So kommt three.js nicht mit dem ersten Seitenaufbau, sondern erst bei der ersten Annäherung an eine 3D-Station. */
  var bewegt = false, wartend = [];
  function imBild(el) { var r = el.getBoundingClientRect(); return r.top < window.innerHeight && r.bottom > 0; }
  function losBewegt() {
    if (bewegt) return; bewegt = true;
    var l = wartend; wartend = [];
    l.forEach(function (el) { wecke(el); });
  }
  ['scroll', 'keydown', 'pointerdown', 'touchstart', 'wheel'].forEach(function (t) { window.addEventListener(t, losBewegt, { passive: true, once: true }); });
  var beobachter = window.IntersectionObserver ? new IntersectionObserver(function (eintraege) {
    eintraege.forEach(function (e) {
      if (!e.isIntersecting) return;
      if (bewegt || imBild(e.target)) wecke(e.target); else if (wartend.indexOf(e.target) < 0) wartend.push(e.target);
    });
  }, { rootMargin: '900px 0px 900px 0px' }) : null;

  function beobachte(wurzel) {
    var liste = (wurzel || document).querySelectorAll('[data-hw-station]');
    Array.prototype.forEach.call(liste, function (el) {
      if (el.__hwBeobachtet) return;
      el.__hwBeobachtet = true;
      var tipp = function () { wecke(el); };
      el.addEventListener('pointerdown', tipp, { once: true, passive: true });
      el.addEventListener('focusin', tipp, { once: true });
      if (beobachter) beobachter.observe(el); else wecke(el);
    });
  }

  /* ---------------------------------------------------------- Zählung und Formular */
  function ereignis(name, wert, el) {
    if (typeof window.lzEreignis !== 'function') return;
    var ab = el && el.closest ? el.closest('[data-ab]') : null;
    try { window.lzEreignis('tat', String(name).slice(0, 80), wert == null ? '' : String(wert).slice(0, 80), ab ? ab.getAttribute('data-ab') : ''); } catch (e) {}
  }

  function zuAnfrage(text) {
    var ziel = document.getElementById('anfrage');
    if (!ziel) return false;
    var feld = ziel.querySelector('textarea[name="nachricht"]');
    if (feld && text) {
      var alt_ = feld.value.trim();
      feld.value = alt_ && alt_.indexOf(text) < 0 ? alt_ + '\n\n' + text : text;
    }
    ziel.scrollIntoView({ behavior: ruhig() ? 'auto' : 'smooth', block: 'start' });
    var name = ziel.querySelector('input[name="name"]');
    if (name) setTimeout(function () { try { name.focus({ preventScroll: true }); } catch (e) { name.focus(); } }, ruhig() ? 0 : 450);
    return true;
  }

  var HW = window.HW = {
    version: VERSION, basis: BASIS, pakete: PAKETE,
    ruhig: ruhig, grosstext: grosstext, kontrast: kontrast,
    beiRuhigWechsel: function (fn) { return anmelden(fn, 'ruhig'); },
    beiKlassenWechsel: function (fn) { return anmelden(fn, ''); },
    lade: lade, station: station, wecke: wecke, beobachte: beobachte,
    ereignis: ereignis, zuAnfrage: zuAnfrage
  };

  /* Knopf „Das will ich auf meiner Website“ (a.hw-knopf-gross[data-hw-wunsch], aus handwerk.st_betrieb): Text ins Formular, dorthin springen.
     Ohne JavaScript ist es ein normaler Link auf #anfrage. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('[data-hw-wunsch]') : null;
    if (!a) return;
    if (zuAnfrage(a.getAttribute('data-hw-wunsch'))) { e.preventDefault(); ereignis('Wunsch', a.getAttribute('data-hw-wunsch'), a); }
  });

  /* Schauraum (09.12.): Browserleiste am Handy dunkel wie die Seite; Stationsnummern zweistellig („01“ wie im Schauraum-Haus) */
  function schauraum() {
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', '#101113');
    Array.prototype.forEach.call(document.querySelectorAll('.hw .hw-st-nr'), function (n) {
      var t = (n.textContent || '').trim();
      if (/^\d$/.test(t)) n.textContent = '0' + t;
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { schauraum(); beobachte(); });
  else { schauraum(); beobachte(); }
})();
