/* handwerk-hero.js: beide Heros (Seite 1 Carport, Seite 2 Haus). Dädalus-Helfer, 08.12.2026. Konzept Abschnitt 6.
   Kein WebGL: Das erste Bild steht schon im HTML (<picture>, fetchpriority=high). Der Zollstock schaltet zwischen vorgerechneten
   Bildern um (eigene Modelle aus HWHolz, erzeugt mit tools/handwerk/st_hero.py --bilder), die große Zahl zählt mit.
   Seite 1: Länge des Carports 4,00 bis 10,00 m. Der Zollstock rastet an sechs Stufen ein (data-hw-hero: rasten), an jeder ist das
   Carport länger und hat mehr Sparren (ab 4,80 m auch ein drittes Pfostenpaar). Zahl = Holzteile aus HWHolz (beim Erzeugen gemessen).
   Seite 2: Dachneigung 25 bis 50 Grad, Zahl = Dachfläche nach derselben Formel wie HW.haus (Haus 9,00 x 11,00 m, Überstand 0,30 m);
   gezeigt wird das nächstgelegene der sieben Bilder.
   Von selbst passiert nur eins: Der Griff ruckt einmal (bei Bewegung aus nicht). Die übrigen Bilder lädt das Skript erst bei der
   ersten Berührung des Zollstocks oder nach dem ersten Scrollen. */
(function () {
  'use strict';

  HW.station('hero', function (el, HW) {
    var d;
    try { d = JSON.parse(el.getAttribute('data-hw-hero') || '{}'); } catch (e) { d = null; }
    if (!d || !d.stufen || !d.stufen.length) throw new Error('Hero: Daten fehlen');
    var modell = el.querySelector('[data-hw-hero-modell]'), bildEl = modell.querySelector('picture img');
    var zollEl = el.querySelector('[data-hw-hero-zoll]'), ansage = el.querySelector('[data-hw-hero-ansage]');
    var mq = window.matchMedia ? matchMedia('(max-width: 860px)') : { matches: false };
    var rasten = !!d.rasten, start = stufeZu(d.wert), jetzt = start, gemeldet = false, vorgeladen = {};

    /* Wechselbild: liegt genau über dem ersten Bild und zeigt jede andere Stufe. Erst sichtbar, wenn es geladen ist (kein Blitzen). */
    var wechsel = document.createElement('img');
    wechsel.className = 'hw-hero-wechsel'; wechsel.alt = ''; wechsel.setAttribute('aria-hidden', 'true'); wechsel.decoding = 'async'; wechsel.hidden = true;
    modell.appendChild(wechsel);

    function art() { return mq.matches ? 'handy' : 'pc'; }
    function url(s) { return d.bilder + s.bild + '-' + art() + '.webp'; }
    function stufeZu(w) {
      var beste = d.stufen[0];
      d.stufen.forEach(function (s) { if (Math.abs(s.w - w) < Math.abs(beste.w - w) - 1e-9) beste = s; });
      return beste;
    }
    function nachbar(s, schritt) { var i = d.stufen.indexOf(s) + schritt; return d.stufen[Math.max(0, Math.min(d.stufen.length - 1, i))]; }
    function lade(u) {
      if (!vorgeladen[u]) vorgeladen[u] = new Promise(function (fertig) {
        var i = new Image(); i.decoding = 'async';
        i.onload = function () { fertig(u); }; i.onerror = function () { fertig(null); };
        i.src = u;
      });
      return vorgeladen[u];
    }
    var gewollt = null;
    function zeigeBild(s) {
      jetzt = s;
      if (s === start) { gewollt = null; wechsel.hidden = true; modell.removeAttribute('data-hw-wechsel'); return; }
      var u = url(s); gewollt = u;
      lade(u).then(function (fertig) {
        if (!fertig || gewollt !== u) return;
        if (wechsel.getAttribute('src') !== u) wechsel.src = u;
        wechsel.hidden = false; modell.setAttribute('data-hw-wechsel', '');   // das erste Bild ist durchsichtig: darunter ausblenden
      });
    }
    function alleVorladen() {
      if (alleVorladen.lief === art()) return;
      alleVorladen.lief = art();
      d.stufen.forEach(function (s) { if (s !== start) lade(url(s)); });
    }
    if (mq.addEventListener) mq.addEventListener('change', function () { zeigeBild(jetzt); }); else if (mq.addListener) mq.addListener(function () { zeigeBild(jetzt); });

    /* Große Zahl (stand schon im HTML; HW.zahl übernimmt sie ohne Zählen) */
    var zahl = HW.zahl(el.querySelector('[data-hw-zahl]'));
    function flaeche(n) {   // wie HW.haus: beide Dachseiten mit Überstand an Traufe (waagerecht gemessen) und an beiden Ortgängen
      var h = d.haus, a = n * Math.PI / 180;
      return 2 * (h.breite / 2 + h.ueberstand) / Math.cos(a) * (h.laenge + 2 * h.ueberstand);
    }
    function zahlFuer(w) {
      if (d.art === 'haus') return { wert: flaeche(w), einheit: d.zahlEinheit, nk: 0 };
      return { wert: stufeZu(w).teile, einheit: d.zahlEinheit, nk: 0 };
    }
    function zeigeZahl(w) { var z = zahlFuer(w); zahl.zeige(z.wert, z.einheit, z.nk); }
    zeigeZahl(d.wert);

    function satzFuer(w) {
      var z = zahlFuer(w);
      if (d.art === 'haus') return 'Dachneigung ' + HW.zahlText(w, 0) + ' Grad: ' + HW.zahlText(z.wert, 0) + ' Quadratmeter Dachfläche.';
      var s = stufeZu(w);
      return 'Carport ' + HW.zahlText(s.w, 2) + ' Meter lang: ' + s.teile + ' Holzteile, davon ' + s.sparren + ' Sparren und ' + s.pfosten + ' Pfosten.';
    }
    function altFuer(w) {
      if (d.art === 'haus') return 'Haus mit Dachstuhl als 3D-Modell, Dachneigung ' + HW.zahlText(stufeZu(w).w, 0) + ' Grad. Links nur das Holz, rechts mit Tonziegeln gedeckt';
      var s = stufeZu(w);
      return 'Carport aus Holz als 3D-Modell, ' + HW.zahlText(d.breite, 2) + ' Meter breit und ' + HW.zahlText(s.w, 2) + ' Meter lang, ' + s.sparren + ' Sparren, ohne Dachhaut';
    }

    /* Zollstock: die Attrappe aus dem HTML wird durch den echten ersetzt (gleiches Aussehen, nichts springt) */
    zollEl.innerHTML = '';
    var zoll = HW.zollstock(zollEl, {
      name: d.name, min: d.min, max: d.max, schritt: d.schritt, teilung: d.teilung, knopf: d.knopf || d.schritt,
      wert: d.wert, einheit: d.einheit, nachkomma: d.nachkomma
    }, function (w, info) {
      alleVorladen();
      if (rasten) {
        /* Einrasten: Ziehen und Tippen nehmen die nächste Stufe, Minus, Plus und Pfeiltasten gehen genau eine Stufe weiter.
           Der Griff springt sofort auf die Stufe (im selben Bild, bevor gezeichnet wird). */
        var s = stufeZu(w);
        if (s === jetzt && Math.abs(w - jetzt.w) > 1e-9 && (info.quelle === 'tasten' || info.quelle === 'knopf')) s = nachbar(jetzt, w > jetzt.w ? 1 : -1);
        if (Math.abs(zoll.wert() - s.w) > 1e-9) zoll.setze(s.w);
        if (s === jetzt && !info.fertig) return;
        w = s.w;
      }
      zeigeBild(stufeZu(w));
      zeigeZahl(w);
      bildEl.alt = altFuer(w);
      if (info.fertig) {
        ansage.textContent = satzFuer(w);
        if (!gemeldet) { gemeldet = true; HW.ereignis(d.ereignis, HW.zahlText(w, d.nachkomma) + (d.einheit === '°' ? '°' : ' ' + d.einheit), el); }
      }
    });
    if (rasten) {
      /* Vorleser: Minus und Plus gehen eine Stufe, nicht 5 cm; der Bereich nennt die Stufen */
      var mm = zollEl.querySelector('[data-hw-zoll="minus"]'), pp = zollEl.querySelector('[data-hw-zoll="plus"]'), be = zollEl.querySelector('.hw-nurvorlesen');
      if (mm) mm.setAttribute('aria-label', d.name + ' kleiner, eine Stufe zurück');
      if (pp) pp.setAttribute('aria-label', d.name + ' größer, eine Stufe weiter');
      if (be) {
        var st = d.stufen.map(function (s) { return HW.meter(s.w); });
        be.textContent = 'Rastet ein bei ' + st.slice(0, -1).join('; ') + ' und ' + st[st.length - 1] + '.';
      }
    }

    /* Vorladen: bei der ersten Berührung des Zollstocks oder nach dem ersten Scrollen (die Seite selbst geht vor) */
    ['pointerenter', 'pointerdown', 'focusin', 'touchstart'].forEach(function (t) { zollEl.addEventListener(t, alleVorladen, { passive: true, once: true }); });
    function spaeter() { setTimeout(function () { try { if (window.requestIdleCallback) window.requestIdleCallback(function () { alleVorladen(); }, { timeout: 2500 }); else alleVorladen(); } catch (e) { alleVorladen(); } }, 1800); }
    /* Zusammenbau 08.12.: kein Vorladen ohne Bedienung (das wären rund 0,4 MB am Handy und 0,7 MB am Computer); erst bei der ersten Annäherung an den Zollstock oder beim ersten Scrollen */
    window.addEventListener('scroll', function () { spaeter(); }, { passive: true, once: true });

    /* Der Griff ruckt einmal, wenn der Hero im Bild ist (Hinweis „hier ziehen“). Bei Bewegung aus tut ruck() nichts. */
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (e) {
        if (!e[e.length - 1].isIntersecting) return;
        io.disconnect();
        setTimeout(function () { zoll.ruck(); }, 700);
      }, { threshold: 0.6 });
      io.observe(zollEl);
    }
  });
})();
