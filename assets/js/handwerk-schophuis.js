/* handwerk-schophuis.js: Station „Referenz Schophuis“ (Helfer R2, 10.12.2026). Gehört zu tools/handwerk/st_schophuis.py und css/schophuis.css.

   1. Vorschau: Zeigt die Maus auf einen Weg nach Rolle (oder hat er den Fokus), zeigen Computer und Handy im Gerät-Rahmen diese Seite
      der echten Website (Bildschirmfotos; die übrigen Bilder laden erst beim ersten Zeigen). Die Adresse in der Leiste wechselt mit,
      ein Klick auf den Computer öffnet genau diese Seite.
   2. Live-Ansicht: Am Computer (breit, Maus) öffnen „Live ansehen“, der Computer-Rahmen und die Wege nach Rolle ein Vollbild-Fenster
      (dialog) mit der echten Website; sie wird erst dann als iframe eingesetzt (vorher keine Verbindung zu schophuis.leonossendorf.de).
      Schließen: Knopf „Schließen“, Escape, Zurück-Taste des Browsers. Danach steht der Fokus wieder auf dem Knopf, der geöffnet hat.
      Am Handy, mit Touch und ohne dialog bleiben es normale Links in einem neuen Tab. Gezählt wird nur, was geöffnet wurde (HW.ereignis). */
(function () {
  'use strict';

  function start(el, HW) {
    var dlg = el.querySelector('[data-shp-fenster]'), links = el.querySelectorAll('a[data-shp-ziel]');
    if (!links.length) return;
    var rahmen = dlg && dlg.querySelector('[data-shp-rahmen]'), laedt = dlg && dlg.querySelector('[data-shp-laedt]'), neu = dlg && dlg.querySelector('[data-shp-neu]');
    var geraet = el.querySelector('[data-shp-geraet]'), adresse = el.querySelector('[data-shp-adresse]'), live = el.querySelector('[data-shp-live]');
    var mq = window.matchMedia ? window.matchMedia('(min-width: 900px) and (hover: hover) and (pointer: fine)') : null;
    var oeffner = null, warte = 0, gezeigt = 'start', ueberlauf = '', laenge = 0;
    function imFenster() { return !!(mq && mq.matches && dlg && dlg.showModal && rahmen); }
    function knopfFuer(ziel) { return dlg ? dlg.querySelector('[data-shp-wechsel="' + ziel + '"]') : null; }
    function alle(sel, fn) { Array.prototype.forEach.call(el.querySelectorAll(sel), fn); }

    /* Vorleser erfahren, was der Link tut */
    function hinweise() {
      var t = imFenster() ? ' (öffnet die Website hier auf der Seite)' : ' (öffnet in neuem Tab)';
      alle('[data-shp-tab]', function (s) { s.textContent = t; });
    }
    hinweise();
    if (mq) { if (mq.addEventListener) mq.addEventListener('change', hinweise); else if (mq.addListener) mq.addListener(hinweise); }

    /* ---------------------------------------------------------- 1. Vorschau im Gerät-Rahmen */
    function ladeBild(b) { if (b && !b.getAttribute('src') && b.getAttribute('data-src')) b.src = b.getAttribute('data-src'); }
    function zeige(ziel) {
      if (!geraet || ziel === gezeigt) return;
      gezeigt = ziel;
      alle('[data-shp-geraet] img[data-shp-bild], .shp-handy img[data-shp-bild]', function (b) {
        if (b.getAttribute('data-shp-bild') !== ziel) return;
        ladeBild(b);
        function um() {
          if (gezeigt !== ziel) return;
          Array.prototype.forEach.call(b.parentNode.querySelectorAll('img[data-shp-bild]'), function (x) { x.classList.toggle('shp-an', x === b); });
        }
        if (b.complete && b.naturalWidth) um(); else b.addEventListener('load', um, { once: true });
      });
      var url = urlFuer(ziel);
      geraet.href = url; geraet.setAttribute('data-shp-ziel', ziel);
      if (adresse) adresse.textContent = url.replace(/^https?:\/\//, '').replace(/#.*$/, '').replace(/\/$/, '');
      alle('.shp-weg', function (a) { if (a.getAttribute('data-shp-ziel') === ziel) a.setAttribute('data-shp-zeigt', ''); else a.removeAttribute('data-shp-zeigt'); });
    }
    function urlFuer(ziel) {
      var k = knopfFuer(ziel); if (k) return k.getAttribute('data-shp-url');
      var a = el.querySelector('.shp-weg[data-shp-ziel="' + ziel + '"]'); return a ? a.href : (live ? live.href : '');
    }
    /* Beim ersten Zeigen mit der Maus alle Bilder holen, damit der Wechsel sofort sitzt */
    var wegeListe = el.querySelector('.shp-wege');
    if (wegeListe) wegeListe.addEventListener('pointerenter', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      alle('img[data-shp-bild]', ladeBild);
    }, { once: true });
    alle('.shp-weg', function (a) {
      a.addEventListener('pointerenter', function (e) { if (!e.pointerType || e.pointerType === 'mouse') zeige(a.getAttribute('data-shp-ziel')); });
      a.addEventListener('focus', function () { zeige(a.getAttribute('data-shp-ziel')); });
    });

    /* ---------------------------------------------------------- 2. Live-Ansicht */
    function zeigeSeite(ziel) {
      var knopf = knopfFuer(ziel); if (!knopf) return;
      var url = knopf.getAttribute('data-shp-url');
      Array.prototype.forEach.call(dlg.querySelectorAll('[data-shp-wechsel]'), function (x) { x.setAttribute('aria-pressed', x === knopf ? 'true' : 'false'); });
      if (neu) neu.href = url;
      var alt = rahmen.querySelector('iframe'); if (alt) alt.remove();
      clearTimeout(warte);
      laedt.textContent = 'Die Website lädt.'; laedt.hidden = false;
      var f = document.createElement('iframe');
      f.className = 'shp-fseite';
      f.title = 'Website der Zimmerei Schophuis: ' + knopf.textContent;
      f.setAttribute('referrerpolicy', 'no-referrer');
      f.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-downloads allow-popups allow-forms');
      f.addEventListener('load', function () { if (!f.parentNode) return; clearTimeout(warte); f.setAttribute('data-shp-da', ''); laedt.hidden = true; });
      f.src = url;
      rahmen.appendChild(f);
      warte = setTimeout(function () { if (f.parentNode && !f.hasAttribute('data-shp-da')) laedt.textContent = 'Die Website braucht gerade länger. Oben rechts kannst du sie in einem neuen Tab öffnen.'; }, 12000);
    }
    function oeffne(ziel, von) {
      oeffner = von || live;
      zeigeSeite(ziel);
      if (!dlg.open) {
        ueberlauf = document.documentElement.style.overflow;
        document.documentElement.style.overflow = 'hidden';   // die Seite dahinter rollt nicht mit
        dlg.showModal();
        try { history.pushState({ hwSchophuis: 1 }, ''); laenge = history.length; } catch (e) {}
        var zu = dlg.querySelector('[data-shp-zu]'); if (zu) zu.focus();
      }
      HW.ereignis('Referenz Schophuis: Live', ziel, el);
    }
    function zurueck() {
      if (dlg.open) dlg.close();
      // Seitenwechsel im Fenster legen eigene Einträge an: alle zurücknehmen, dazu den eigenen
      try { var mehr = Math.max(0, history.length - laenge); if (laenge && (mehr || (history.state && history.state.hwSchophuis))) history.go(-(mehr + 1)); } catch (e) {}
      laenge = 0;
    }
    if (dlg) {
      dlg.addEventListener('close', function () {
        clearTimeout(warte);
        var f = rahmen && rahmen.querySelector('iframe'); if (f) f.remove();   // nichts lädt im Hintergrund weiter
        document.documentElement.style.overflow = ueberlauf;
        if (oeffner) { try { oeffner.focus({ preventScroll: true }); } catch (e) { oeffner.focus(); } }
      });
      dlg.addEventListener('cancel', function (e) { e.preventDefault(); zurueck(); });   // Escape
      var zu = dlg.querySelector('[data-shp-zu]'); if (zu) zu.addEventListener('click', zurueck);
      window.addEventListener('popstate', function () { laenge = 0; if (dlg.open) dlg.close(); });   // Zurück-Taste des Browsers
      Array.prototype.forEach.call(dlg.querySelectorAll('[data-shp-wechsel]'), function (x) {
        x.addEventListener('click', function () { var z = x.getAttribute('data-shp-wechsel'); zeigeSeite(z); HW.ereignis('Referenz Schophuis: Live', z, el); });
      });
    }

    Array.prototype.forEach.call(links, function (a) {
      a.addEventListener('click', function (e) {
        if (e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        var ziel = a.getAttribute('data-shp-ziel');
        if (!imFenster()) { HW.ereignis('Referenz Schophuis: neuer Tab', ziel, el); return; }
        e.preventDefault(); oeffne(ziel, a);
      });
    });
    var ganz = el.querySelector('.shp-knopf-hell');
    if (ganz) ganz.addEventListener('click', function () { HW.ereignis('Referenz Schophuis: neuer Tab', 'website', el); });
  }

  HW.station('schophuis', start);
})();
