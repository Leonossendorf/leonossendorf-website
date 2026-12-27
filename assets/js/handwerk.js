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
     HW.springe(ziel)           weicher Sprung zu einem Element (oder '#id'), das danach oben stehen bleibt, auch wenn Stationen darüber
                                nachladen und ihre Höhe ändern (siehe „Sprünge und ruhiger Stand“ unten). Stationen nehmen das statt scrollIntoView.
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

  /* ---------------------------------------------------------- Sprünge und ruhiger Stand (Leon 10.12., Punkt 6; Helfer H2)
     Leon: „Die Scrolls funktionieren manchmal nicht richtig, vor allem wenn die Seite nicht ganz vorgeladen ist. Dann wird man zu weit
     oben zu früh rausgelassen.“ Gemessen bei 1,5 Mbit/s und leerem Speicher: Ein weicher Sprung (Knopf zu einer Station, Erstentwurf,
     Menü „Kontakt“) fliegt an allen Stationen vorbei. Der Vorlauf weckte dabei jede, alle luden gleichzeitig und änderten beim Start
     ihre Höhe (bis zu 600 px, z. B. dz_vorteile, bausatz, fenster). Der Sprung endete an der alten Stelle, das Ziel lag danach bis
     über 400 px daneben. Darum:
     1. HW.springe(ziel): weicher Sprung; verschiebt sich das Ziel unterwegs, wird es neu angeflogen. Nach der Ankunft hält die Seite
        das Ziel oben, bis der Besucher selbst scrollt, tippt, klickt oder eine Taste drückt (höchstens HALTEN ms).
     2. Was beim schnellen Vorbeifliegen (Sprung, schnelles Wischen, Ziehen am Rollbalken) in den Vorlauf gerät, wird erst geweckt,
        wenn die Seite wieder ruhig steht, und nur, wenn es dann noch in der Nähe ist. Kein Laden „im Vorbeiflug“ mehr.
     3. Browser ohne eigenes „scroll anchoring“ (Safari): Ändert eine Station ganz oberhalb des Bildes ihre Höhe, bleibt das Bild stehen.
     Jeder Link <a href="#…"> auf ein Ziel in dieser Seite läuft über HW.springe (außer data-hw-wunsch: der geht über HW.zuAnfrage,
     und außer Links, deren Klick eine Station schon selbst behandelt hat). Nie wird die Seite festgehalten, gegen den Besucher. */
  var VORLAUF = 900, HALTEN = 12000, springt = null, schnellBis = 0, letztY = 0, letztT = 0, ruheUhr = 0, aufgeschoben = [];
  function jetzt() { return window.performance && performance.now ? performance.now() : Date.now(); }
  function maxY() { return Math.max(0, document.documentElement.scrollHeight - window.innerHeight); }
  function abstand(z) { try { return parseFloat(getComputedStyle(z).scrollMarginTop) || 0; } catch (e) { return 0; } }
  function zielY(z) { return Math.round(Math.min(maxY(), Math.max(0, window.pageYOffset + z.getBoundingClientRect().top - abstand(z)))); }
  function sofortY(y) { var a = html.style.scrollBehavior; html.style.scrollBehavior = 'auto'; window.scrollTo(0, y); html.style.scrollBehavior = a; }
  function weichY(y) { if (ruhig()) return sofortY(y); try { window.scrollTo({ top: y, behavior: 'smooth' }); } catch (e) { sofortY(y); } }
  function eilig() { return (springt && springt.fliegt) || jetzt() < schnellBis; }
  function nahe(el) { var r = el.getBoundingClientRect(); return r.top < window.innerHeight + VORLAUF + 40 && r.bottom > -VORLAUF - 40; }
  function nachholen() {   // nach dem Vorbeiflug: nur wecken, was jetzt wirklich in der Nähe ist
    if (eilig()) return;
    aufgeschoben = [];
    sicherNahe();
  }
  /* Sicherheitsnetz (Dädalus 10.12., Meldung F2: „foto lädt beim Scrollen manchmal gar nicht“): Wachsen Stationen darüber beim Laden,
     verschiebt sich die Seite unter dem Vorlauf-Beobachter weg, und ein Eintritt kann verloren gehen. Darum prüft die Seite selbst nach,
     wenn das Scrollen zur Ruhe kommt, wenn sich eine Höhe ändert und einmal je Sekunde, solange noch Stationen schlafen:
     Jede ungeweckte Station in der Nähe wird geweckt (vor der ersten Bedienung nur, was schon im Bild ist). */
  var nachUhr = 0;
  function sicherNahe() {
    if (eilig()) return;
    var offen = 0;
    Array.prototype.forEach.call(document.querySelectorAll('[data-hw-station]'), function (el) {
      if (el.__hwGeweckt || !el.__hwBeobachtet) return;
      offen++;
      if (bewegt ? nahe(el) : imBild(el) && !spaeter(el)) wecke(el);
    });
    clearTimeout(nachUhr);
    if (offen) nachUhr = setTimeout(sicherNahe, 1000);
  }
  function springe(ziel, sofort) {
    if (typeof ziel === 'string') { try { ziel = document.getElementById(decodeURIComponent(ziel.replace(/^#/, ''))); } catch (e) { ziel = null; } }
    if (!ziel || !ziel.getBoundingClientRect) return false;
    var t = jetzt(), y = zielY(ziel);
    springt = { ziel: ziel, y: y, start: t, still: t, letzt: window.pageYOffset, fliegt: !sofort && !ruhig() && Math.abs(window.pageYOffset - y) > 2, ankunft: t };
    if (springt.fliegt) weichY(y); else sofortY(y);
    requestAnimationFrame(sprungSchritt);
    return true;
  }
  function sprungEnde() { if (!springt) return; springt = null; nachholen(); }
  function sprungSchritt() {
    var s = springt; if (!s) return;
    if (!s.ziel.isConnected) return sprungEnde();
    var t = jetzt(), y = window.pageYOffset, soll = zielY(s.ziel);
    if (s.fliegt) {
      if (Math.abs(y - s.letzt) > 0.5) s.still = t;
      s.letzt = y;
      if (Math.abs(soll - s.y) > 2) { s.y = soll; s.still = t; weichY(soll); }   // Ziel hat sich unterwegs verschoben: neu anfliegen
      if (Math.abs(y - s.y) < 2 || t - s.still > 240 || t - s.start > 5000) { s.fliegt = false; s.ankunft = t; nachholen(); }
    } else {
      if (Math.abs(y - soll) > 2) sofortY(soll);   // darüber hat sich etwas verschoben: Ziel bleibt oben stehen
      if (t - s.ankunft > HALTEN) { springt = null; return; }
    }
    requestAnimationFrame(sprungSchritt);
  }
  /* Der Besucher übernimmt: Halten sofort aus */
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (t) { window.addEventListener(t, function () { if (springt) sprungEnde(); }, { passive: true, capture: true }); });
  window.addEventListener('scroll', function () {
    var t = jetzt(), y = window.pageYOffset, dt = t - letztT;
    if (dt > 0 && dt < 250 && Math.abs(y - letztY) / dt > 2.5) schnellBis = t + 180;   // schneller als 2500 px/s: Vorbeiflug
    letztY = y; letztT = t;
    clearTimeout(ruheUhr); ruheUhr = setTimeout(nachholen, 220);
  }, { passive: true });
  /* 3. Eigener ruhiger Stand nur, wo der Browser es nicht selbst kann (Safari). Chrome und Firefox halten das Bild von selbst. */
  var hoehen = window.WeakMap ? new WeakMap() : null;
  var standRO = (hoehen && window.ResizeObserver && !(window.CSS && CSS.supports && CSS.supports('overflow-anchor', 'auto'))) ? new ResizeObserver(function (es) {
    var liste = [];
    es.forEach(function (e) { var el = e.target, h = el.offsetHeight, a = hoehen.get(el); hoehen.set(el, h); if (a != null && h !== a) liste.push({ r: el.getBoundingClientRect(), d: h - a }); });
    if (springt || !liste.length || window.pageYOffset <= 0) return;
    liste.sort(function (p, q) { return p.r.top - q.r.top; });
    var schub = 0;
    liste.forEach(function (x) { if (x.r.bottom - schub - x.d <= 1) schub += x.d; });   // lag die Station vorher ganz über dem Bild?
    if (schub) sofortY(window.pageYOffset + schub);
  }) : null;

  var hoehenUhr = 0, hoehenRO = window.ResizeObserver ? new ResizeObserver(function () { clearTimeout(hoehenUhr); hoehenUhr = setTimeout(sicherNahe, 120); }) : null;

  /* Vorlauf 900 px, aber erst, wenn der Besucher die Seite bewegt hat (Zusammenbau 08.12.): Ohne Bedienung lädt nur, was schon im Bild ist.
     So kommt three.js nicht mit dem ersten Seitenaufbau, sondern erst bei der ersten Annäherung an eine 3D-Station. */
  var bewegt = false, wartend = [];
  function imBild(el) { var r = el.getBoundingClientRect(); return r.top < window.innerHeight && r.bottom > 0; }
  /* Lumen 27.12.: Das Haus im Einstieg steht zuerst als Bild da (hero-schau-*.webp). Das 3D-Modell (three.js, rund 1 MB Rechenarbeit) kommt mit der ersten Regung des
     Besuchers: Maus, Finger, Scrollen, Taste. Vorher blockierte es die Seite beim Laden bis zu 4 Sekunden (laut Lighthouse, Handy). */
  function spaeter(el) { return el.getAttribute('data-hw-station') === 'hero'; }
  function losBewegt() {
    if (bewegt) return; bewegt = true;
    var l = wartend; wartend = [];
    l.forEach(function (el) { wecke(el); });
  }
  ['scroll', 'keydown', 'pointerdown', 'pointermove', 'touchstart', 'wheel'].forEach(function (t) { window.addEventListener(t, losBewegt, { passive: true, once: true }); });
  var beobachter = window.IntersectionObserver ? new IntersectionObserver(function (eintraege) {
    eintraege.forEach(function (e) {
      if (!e.isIntersecting) return;
      if (eilig()) { if (aufgeschoben.indexOf(e.target) < 0) aufgeschoben.push(e.target); return; }   // im Vorbeiflug: später
      if (bewegt || (imBild(e.target) && !spaeter(e.target))) wecke(e.target); else if (wartend.indexOf(e.target) < 0) wartend.push(e.target);
    });
  }, { rootMargin: VORLAUF + 'px 0px ' + VORLAUF + 'px 0px' }) : null;

  function beobachte(wurzel) {
    var liste = (wurzel || document).querySelectorAll('[data-hw-station]');
    Array.prototype.forEach.call(liste, function (el) {
      if (el.__hwBeobachtet) return;
      el.__hwBeobachtet = true;
      var tipp = function () { wecke(el); };
      el.addEventListener('pointerdown', tipp, { once: true, passive: true });
      el.addEventListener('focusin', tipp, { once: true });
      if (beobachter) beobachter.observe(el); else wecke(el);
      if (standRO) standRO.observe(el);
      if (hoehenRO) hoehenRO.observe(el);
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
    springe(ziel);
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
    ereignis: ereignis, zuAnfrage: zuAnfrage, springe: springe
  };

  /* Links auf Ziele in dieser Seite: über HW.springe (siehe oben). Der Sprung-Link der Website („Zum Inhalt springen“) bleibt, wie er ist. */
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a || a.hasAttribute('data-hw-wunsch') || a.classList.contains('sprung')) return;
    var id = a.getAttribute('href').slice(1), z = null;
    if (!id) return;
    try { z = document.getElementById(decodeURIComponent(id)); } catch (x) { z = null; }
    if (!z) return;
    e.preventDefault();
    springe(z);
    try { if (history.replaceState) history.replaceState(null, '', '#' + id); } catch (x) { }
    if (e.detail === 0) {   // mit der Tastatur ausgelöst: dort weitermachen, wo der Sprung hinführt
      if (!z.hasAttribute('tabindex')) z.setAttribute('tabindex', '-1');
      try { z.focus({ preventScroll: true }); } catch (x) { }
    }
  });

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
  function startHash() {   // Seite mit #ziel geöffnet (nicht neu geladen, nicht zurück): Ziel oben halten, während darüber nachgeladen wird
    var art = ''; try { art = (performance.getEntriesByType('navigation')[0] || {}).type || ''; } catch (e) { }
    if (!location.hash || location.hash.length < 2 || art === 'reload' || art === 'back_forward') return;
    var z = null; try { z = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { }
    if (z && document.querySelector('main.hw')) springe(z, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { schauraum(); beobachte(); startHash(); sicherNahe(); });
  else { schauraum(); beobachte(); startHash(); sicherNahe(); }
})();
