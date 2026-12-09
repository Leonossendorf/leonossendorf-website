/* handwerk-dz_weg.js: der Rahmen des EINEN Dach-Planers (Unterseite Dachdecker und Zimmerer). Helfer C 09.12., D2 und D3 10.12.2026.
   Station 'dz_weg' = die äußere Station #hw-dz_planer (HTML aus st_dz_dachstuhl.py und st_dz_upload.py).
   Leon 10.12. abends: „Mach bei Dachdeckerei diesen gedoppelten Konfi zusammen.“ · „Man soll keinen Konfi durchscrollen müssen, den man
   gar nicht bedienen möchte.“ · „Man klickt auf Fenster-Planer, klickt auf Dachgaube, und auf einmal springt die Kamera … weg.“
   Was dieses Skript tut:
   1. Haus-Leiste: Breite, Länge, Neigung mit − und + (oder tippen). Jede Änderung geht in HW.haus und gilt für alle Teile.
      Planungsdatei (Knopf, Ablegen auf dem Planer) und „Beispieldatei laden“ gehen an den Dachstuhl-Teil (HW.dachstuhlPlaner);
      der liest sie, zeigt ihre Hölzer und schreibt die gelesenen Maße in dieselben Felder (danach weiter änderbar).
      Am Handy ist die Leiste eine Zeile „Dein Haus …“ mit „Ändern“.
   2. Reiter: nur der gewählte Teil ist offen. Ein verborgener Teil startet sein Skript erst beim ersten Öffnen (data-hw-dz-station ->
      data-hw-station). Die Reiter kleben beim Scrollen oben (CSS). Beim Wechsel bleibt die Seite stehen; nur wenn der Besucher
      weit unten im alten Teil war, gleitet sie ruhig zurück an den Anfang des Teils.
   3. Kamera: Beim Wechsel beginnt die Kamera des neuen Teils in der Blickrichtung des alten und fährt in 0,8 s ruhig zur Ansicht des
      neuen Teils (Bewegung aus: sofort). Jeder Teil meldet sich dafür mit HW.dzTeil(name, { buehne, heim }).
   4. Sprungmarken: Links auf #hw-dz_dachstuhl, #hw-dz_dachrechner, #hw-dz_dachfenster, #hw-dz_gaube, #hw-dz_schichten öffnen den
      passenden Reiter (die Seite springt über HW.springe dorthin), #hw-dz_upload öffnet den Dachstuhl und lädt die Beispieldatei.
   Öffentlich: HW.dzPlaner = { zeige(name), aktiv(), teil(name) -> Promise }, HW.dzTeil(name, info). */
(function () {
  'use strict';
  if (!window.HW) return;
  var TEILE = {};          // Name -> { buehne, heim, api }
  var WARTEN = {};         // Name -> [resolve]
  HW.dzTeil = function (name, info) {
    TEILE[name] = info || {};
    (WARTEN[name] || []).forEach(function (f) { f(TEILE[name]); });
    WARTEN[name] = [];
  };
  function teil(name, ms) {
    if (TEILE[name]) return Promise.resolve(TEILE[name]);
    return new Promise(function (ja) {
      (WARTEN[name] = WARTEN[name] || []).push(ja);
      if (ms) setTimeout(function () { ja(TEILE[name] || null); }, ms);
    });
  }

  HW.station('dz_weg', function (el, HW) {
    var haus = HW.haus, NB = ' ';
    var band = el.querySelector('[data-hw-dz-band]');
    var reiter = Array.prototype.slice.call(el.querySelectorAll('[data-hw-dz-reiter]'));
    var teile = {}; Array.prototype.forEach.call(el.querySelectorAll('.hw-dz-teil'), function (t) { teile[t.id.replace(/^hw-/, '')] = t; });
    var leiste = el.querySelector('.hw-dz-reiter'), teileEl = el.querySelector('.hw-dz-teile'), planer = el.querySelector('.hw-dz-planer');
    var wunsch = el.querySelector('[data-hw-dz-wunsch]');
    var WUNSCH = { dz_dachstuhl: 'Dachstuhl-Planer mit Planungsdatei', dz_dachrechner: 'Dachrechner mit Richtpreis', dz_dachfenster: 'Dachfenster-Planer',
      dz_gaube: 'Gauben-Planer', dz_schichten: 'Dachaufbau und Dach-Check' };
    var aktiv = 'dz_dachstuhl';
    Object.keys(teile).forEach(function (n) { if (!teile[n].hasAttribute('data-hw-dz-aus')) aktiv = n; });
    var letzte = null;     // letzte Blickrichtung einer 3D-Bühne (im Modell, vom Ziel zur Kamera)
    el.setAttribute('data-hw-dz-aktiv', aktiv);

    /* ---------------------------------------------------------------- 1. Haus-Leiste */
    var MASSE = {};
    Array.prototype.forEach.call(band.querySelectorAll('[data-hw-dz-mass]'), function (m) {
      var k = m.getAttribute('data-hw-dz-mass');
      MASSE[k] = { el: m, input: m.querySelector('input'), min: +m.getAttribute('data-min'), max: +m.getAttribute('data-max'),
        schritt: +m.getAttribute('data-schritt'), n: +m.getAttribute('data-nachkomma') };
    });
    function text(k, w) { return HW.zahlText(w, MASSE[k].n); }
    function lies(s) { var x = parseFloat(String(s).replace(/\s/g, '').replace(',', '.')); return isFinite(x) ? x : null; }
    function rund(k, w) { var f = Math.pow(10, MASSE[k].n); return Math.round(Math.max(MASSE[k].min, Math.min(MASSE[k].max, w)) * f) / f; }
    function felderZeigen(ausser) {
      Object.keys(MASSE).forEach(function (k) {
        var m = MASSE[k]; if (k === ausser) return;
        var t = text(k, haus[k]); if (m.input.value !== t) m.input.value = t;
        m.el.querySelector('[data-hw-dz-schritt="-1"]').disabled = haus[k] <= m.min + 1e-9;
        m.el.querySelector('[data-hw-dz-schritt="1"]').disabled = haus[k] >= m.max - 1e-9;
      });
      Array.prototype.forEach.call(el.querySelectorAll('[data-hw-dz-haus]'), function (b) { var t = haus.text(); if (b.textContent !== t) b.textContent = t; });
    }
    var setzeUhr = 0;
    function setze(k, w, warten) {
      w = rund(k, w);
      var o = {}; o[k] = w;
      clearTimeout(setzeUhr);
      if (warten) { setzeUhr = setTimeout(function () { haus.setze(o); }, 160); MASSE[k].input.value = text(k, w); return; }
      haus.setze(o); felderZeigen();
      HW.ereignis('Dach-Planer: Haus', k + ' ' + w, el);
    }
    band.addEventListener('click', function (e) {
      var b = e.target.closest('[data-hw-dz-schritt]');
      if (b && band.contains(b)) {
        var k = b.closest('[data-hw-dz-mass]').getAttribute('data-hw-dz-mass'), m = MASSE[k];
        setze(k, (lies(m.input.value) != null ? lies(m.input.value) : haus[k]) + (+b.getAttribute('data-hw-dz-schritt')) * m.schritt);
        return;
      }
      if (e.target.closest('[data-hw-dz-auf]')) { klappe(); return; }
      if (e.target.closest('[data-hw-dz-beispiel]')) { beispiel(); }
    });
    Object.keys(MASSE).forEach(function (k) {
      var m = MASSE[k];
      m.input.addEventListener('change', function () { var x = lies(m.input.value); if (x == null) felderZeigen(); else setze(k, x); });
      m.input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); m.input.blur(); }
        else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
          e.preventDefault();
          setze(k, (lies(m.input.value) != null ? lies(m.input.value) : haus[k]) + (e.key === 'ArrowUp' ? 1 : -1) * m.schritt, true);
        }
      });
      m.input.addEventListener('blur', function () { felderZeigen(); });
    });
    haus.beiAenderung(function () { var f = document.activeElement; felderZeigen(f && f.closest && f.closest('[data-hw-dz-mass]') && f.tagName === 'INPUT' ? f.closest('[data-hw-dz-mass]').getAttribute('data-hw-dz-mass') : null); });
    felderZeigen();

    /* Handy: Leiste auf- und zuklappen */
    var auf = band.querySelector('[data-hw-dz-auf]');
    function klappe(an) {
      if (an == null) an = !band.hasAttribute('data-hw-dz-offen');
      band.toggleAttribute('data-hw-dz-offen', an);
      auf.setAttribute('aria-expanded', String(an));
      auf.textContent = an ? 'Fertig' : 'Ändern';
      obenMessen();
    }

    /* Planungsdatei: der Dachstuhl-Teil liest sie (HW.dachstuhlPlaner) */
    function dachstuhl() { return teil('dz_dachstuhl', 15000).then(function (t) { return t && t.api ? t.api : null; }); }
    function datei(f) {
      if (!f) return;
      zeige('dz_dachstuhl', { quelle: 'datei' });
      dachstuhl().then(function (api) { if (api) api.dateiObjekt(f); });
      HW.ereignis('Dach-Planer: Planungsdatei', 'eigene', el);
    }
    function beispiel() {
      zeige('dz_dachstuhl', { quelle: 'datei' });
      dachstuhl().then(function (api) { if (api) api.beispiel(); });
      HW.ereignis('Dach-Planer: Planungsdatei', 'Beispiel', el);
    }
    var input = band.querySelector('[data-hw-dz-datei]');
    input.addEventListener('change', function () { var f = input.files && input.files[0]; input.value = ''; datei(f); });
    var ziehe = 0;
    function istDatei(e) { var t = e.dataTransfer && e.dataTransfer.types; return t && Array.prototype.indexOf.call(t, 'Files') >= 0; }
    planer.addEventListener('dragenter', function (e) { if (!istDatei(e)) return; e.preventDefault(); ziehe++; el.setAttribute('data-hw-ziehen', ''); });
    planer.addEventListener('dragover', function (e) { if (!istDatei(e)) return; e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; });
    planer.addEventListener('dragleave', function (e) { if (!istDatei(e)) return; ziehe = Math.max(0, ziehe - 1); if (!ziehe) el.removeAttribute('data-hw-ziehen'); });
    planer.addEventListener('drop', function (e) {
      if (!istDatei(e)) return;
      e.preventDefault(); ziehe = 0; el.removeAttribute('data-hw-ziehen');
      datei(e.dataTransfer.files && e.dataTransfer.files[0]);
    });

    /* Höhe von Leiste und Reitern: Abstand für Sprünge auf einen Teil (Leiste und Reiter bleiben darüber im Bild) */
    function obenMessen() {
      var h = band.offsetHeight + leiste.offsetHeight;
      el.style.setProperty('--hw-dz-oben', Math.round(h + 16) + 'px');
      el.style.setProperty('--hw-dz-reiter-h', Math.round(leiste.offsetHeight) + 'px');
    }
    obenMessen();
    if (window.ResizeObserver) new ResizeObserver(obenMessen).observe(band);
    window.addEventListener('resize', obenMessen, { passive: true });

    /* ---------------------------------------------------------------- 2. Reiter */
    function richtungVon(b) {
      try { var s = b.blick(), d = [s.pos[0] - s.ziel[0], s.pos[1] - s.ziel[1], s.pos[2] - s.ziel[2]]; return [d[0], -d[2], d[1]]; } catch (e) { return null; }
    }
    function fahrt(name, panel) {
      var fertig = false;
      function sichtbar() { if (fertig) return; fertig = true; panel.removeAttribute('data-hw-dz-kommt'); }
      setTimeout(sichtbar, 2500);   // spätestens dann ist das Bild wieder da (z. B. ohne 3D)
      teil(name, 8000).then(function (t) {
        if (!t || !t.buehne) { sichtbar(); return; }
        return t.buehne.wecke().then(function (b) {
          if (!b || t.buehne.ohne3d || aktiv !== name) { sichtbar(); return; }
          var heim = t.heim || { richtung: [-0.62, -1, 0.475] };
          if (HW.ruhig() || !letzte) b.ansicht(heim, { dauer: 0 });
          else { b.ansicht({ richtung: letzte }, { dauer: 0 }); b.ansicht(heim, { dauer: 800 }); }
          requestAnimationFrame(sichtbar);
        });
      }).catch(sichtbar);
    }
    function merkeBlick(name) {
      var t = TEILE[name];
      if (t && t.buehne && t.buehne.b && !t.buehne.ohne3d) { var r = richtungVon(t.buehne.b); if (r) letzte = r; }
      else if (t && t.blick) letzte = t.blick;   // Teil ohne 3D (Dachfenster: Schnitt von der Giebelseite): die Kamera beginnt in derselben Sicht
    }
    function starte(panel, name) {
      if (!panel.hasAttribute('data-hw-station')) {
        panel.setAttribute('data-hw-station', panel.getAttribute('data-hw-dz-station') || name);
        if (HW.beobachte) HW.beobachte(teileEl);
      }
      HW.wecke(panel);
    }
    /* Zeigt den Teil name. o.quelle: 'reiter' (Klick/Taste), 'link', 'datei', 'start'. o.fokus: Fokus auf den Reiter */
    function zeige(name, o) {
      o = o || {};
      var neu = teile[name]; if (!neu) return false;
      if (name === aktiv) { starte(neu, name); return true; }
      var alt = teile[aktiv];
      merkeBlick(aktiv);
      // Steht der Besucher weit unten im alten Teil, gleitet die Seite ruhig zum Anfang des neuen Teils (die Reiter bleiben dabei oben)
      var r = teileEl.getBoundingClientRect(), oben = leiste.getBoundingClientRect().bottom;
      var zurueck = o.quelle !== 'link' && r.top < oben - 2;
      var y = window.pageYOffset + r.top - oben - 4;
      alt.setAttribute('data-hw-dz-aus', '');
      neu.removeAttribute('data-hw-dz-aus');
      if (!HW.ruhig()) neu.setAttribute('data-hw-dz-kommt', '');
      aktiv = name; el.setAttribute('data-hw-dz-aktiv', name);
      reiter.forEach(function (k) {
        var an = k.getAttribute('data-hw-dz-reiter') === name;
        k.setAttribute('aria-selected', String(an)); k.tabIndex = an ? 0 : -1;
        if (an) {
          // Am Handy laufen die Reiter quer: den gewählten ins Bild holen, ohne die Seite zu bewegen
          var lr = leiste.getBoundingClientRect(), kr = k.getBoundingClientRect();
          if (kr.left < lr.left || kr.right > lr.right) leiste.scrollTo({ left: leiste.scrollLeft + kr.left - lr.left - (lr.width - kr.width) / 2, behavior: HW.ruhig() ? 'auto' : 'smooth' });
          if (o.fokus) try { k.focus({ preventScroll: true }); } catch (e) { k.focus(); }
        }
      });
      if (wunsch) wunsch.setAttribute('data-hw-wunsch', 'Ich möchte so etwas auf meiner Website: ' + (WUNSCH[name] || 'Dach-Planer') + '.');
      starte(neu, name);
      fahrt(name, neu);
      if (zurueck) { try { window.scrollTo({ top: y, behavior: HW.ruhig() ? 'auto' : 'smooth' }); } catch (e) { window.scrollTo(0, y); } }
      if (o.quelle === 'reiter' && history.replaceState) { try { history.replaceState(null, '', '#hw-' + name); } catch (e) { } }
      if (o.quelle !== 'start') HW.ereignis('Dach-Planer: Reiter', name, el);
      return true;
    }
    leiste.addEventListener('click', function (e) {
      var k = e.target.closest('[data-hw-dz-reiter]'); if (!k) return;
      e.preventDefault();
      zeige(k.getAttribute('data-hw-dz-reiter'), { quelle: 'reiter' });
    });
    leiste.addEventListener('keydown', function (e) {
      var i = reiter.indexOf(document.activeElement); if (i < 0) return;
      var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? reiter.length - 1 : null;
      if (j == null) { if (e.key === ' ') { e.preventDefault(); zeige(reiter[i].getAttribute('data-hw-dz-reiter'), { quelle: 'reiter' }); } return; }
      e.preventDefault();
      j = (j + reiter.length) % reiter.length;
      zeige(reiter[j].getAttribute('data-hw-dz-reiter'), { quelle: 'reiter', fokus: true });
    });

    /* ---------------------------------------------------------------- 4. Sprungmarken von anderswo (Einstieg, Vorteile, Referenz) */
    function nachZiel(id, quelle) {
      if (id === 'hw-dz_upload') {
        zeige('dz_dachstuhl', { quelle: quelle });
        if (window.matchMedia && matchMedia('(max-width: 860px)').matches) klappe(true);
        dachstuhl().then(function (api) { if (api && !api.zustand().datei) api.beispiel(); });
        return true;
      }
      var name = id.replace(/^hw-/, '');
      return teile[name] ? zeige(name, { quelle: quelle }) : false;
    }
    // Vor dem Sprung der Seite (Fangphase): erst den Reiter öffnen, dann misst HW.springe den offenen Teil
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href*="#hw-dz_"]');
      if (!a || leiste.contains(a)) return;
      var h = a.getAttribute('href'), id = h.slice(h.indexOf('#') + 1);
      if (h.charAt(0) !== '#' && h.split('#')[0] && h.split('#')[0] !== location.pathname) return;
      nachZiel(id, 'link');
    }, true);
    window.addEventListener('hashchange', function () { nachZiel(location.hash.slice(1), 'link'); });
    if (/^#hw-dz_/.test(location.hash)) nachZiel(location.hash.slice(1), 'link');
    else zeige(aktiv, { quelle: 'start' });

    /* Skripte der anderen Teile in einer ruhigen Minute vorladen (nur laden, nicht starten): Der erste Wechsel ist dann sofort da */
    var vor = function () { HW.lade(['handwerk-dz_haus.js', 'handwerk-dz_dachrechner.js', 'handwerk-dz_dachfenster.js', 'handwerk-dz_gaube.js', 'handwerk-dz_schichten.js']).catch(function () { }); };
    setTimeout(function () { (window.requestIdleCallback || function (f) { setTimeout(f, 1); })(vor); }, 2500);

    HW.dzPlaner = { zeige: function (n) { return zeige(n, { quelle: 'reiter' }); }, aktiv: function () { return aktiv; }, teil: teil, el: el };
  });
})();
