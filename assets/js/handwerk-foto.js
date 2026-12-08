/* handwerk-foto.js: Station 4 „Anfrage mit Foto“ (Stations-Bauer von Dädalus, 08.12.2026). Ohne three.js.
   Ablauf: Schaustand (Beispielfoto mit rotem Ring) -> „Selbst ausprobieren“ -> 1 Foto wählen oder eigenes nehmen
   (bleibt im Browser: Objekt-Adresse, nichts wird gesendet) -> 2 Tipp auf die Stelle (Ring erst blau gestrichelt = offen,
   nach dem Tipp rot = markiert; verschiebbar mit Finger, Maus und Pfeiltasten) -> 3 Seit wann -> 4 Wie eilig -> 5 Wie melden.
   Ergebnis: gleich die Zettel-Rückseite (die Anfrage, wie sie im Betrieb ankommt) mit Foto, Ring und Antworten.
   Vorderseite: die Meldung aus Sicht deines Kunden. Kein Schophuis-Bezug. */
(function () {
  'use strict';

  var BILD = '/assets/img/handwerk/';
  var FOTOS = [
    { id: 'heizkoerper', text: 'Heizkörper', titel: 'Heizkörper', alt: 'Beispielfoto: alter weißer Heizkörper mit Roststellen', w: 1200, h: 800, von: 'Julian Hochgesang' },
    { id: 'riss', text: 'Riss', titel: 'Riss in der Wand', alt: 'Beispielfoto: Risse in einer weiß gestrichenen Ziegelwand, der Putz ist abgeplatzt', w: 1200, h: 801, von: 'Oleg Stepanov' },
    { id: 'sicherungskasten', text: 'Sicherungen', titel: 'Sicherungskasten', alt: 'Beispielfoto: alter Sicherungskasten mit offenen Leitungen in einer Flurwand, der Putz drumherum ist abgeplatzt', w: 1200, h: 800, von: 'Eugene Chystiakov' },
    { id: 'fliese', text: 'Fliese', titel: 'Fliesen', alt: 'Beispielfoto: Fliesenwand, unten fehlen Fliesen und der Mörtel liegt frei', w: 1200, h: 800, von: 'K Adams' }
  ];
  function ic(d) { return '<svg viewBox="0 0 48 36"><path d="' + d + '"/></svg>'; }
  var SEIT = [
    { wert: 'heute', text: 'Seit heute', bild: ic('M8 8h32v24H8zM8 15h32M16 4v8M32 4v8M22 23h4') },
    { wert: 'tage', text: 'Seit ein paar Tagen', bild: ic('M8 8h32v24H8zM8 15h32M16 4v8M32 4v8M14 21h4M22 21h4M30 21h4') },
    { wert: 'laenger', text: 'Schon länger', bild: ic('M8 8h32v24H8zM8 15h32M16 4v8M32 4v8M14 20h4M22 20h4M30 20h4M14 26h4M22 26h4M30 26h4') }
  ];
  var EILE = [
    { wert: 'sofort', text: 'Sofort', bild: ic('M24 4v4M24 32a12 12 0 1 0 0-24a12 12 0 0 0 0 24zM24 12v8l6 4') },
    { wert: 'woche', text: 'Diese Woche', bild: ic('M8 8h32v24H8zM8 15h32M16 4v8M32 4v8M14 22h20') },
    { wert: 'zeit', text: 'Hat Zeit', bild: ic('M10 18h28M10 18l6-6M10 18l6 6M38 18l-6-6M38 18l-6 6') }
  ];
  var MELDEN = [
    { wert: 'anruf', text: 'Anruf', bild: ic('M15 6l5 7-3 4c2 4 6 8 10 10l4-3 7 5-3 5c-12 0-24-12-24-24z') },
    { wert: 'whatsapp', text: 'WhatsApp', bild: ic('M8 8h32v18H22l-8 6v-6H8zM15 15h18M15 20h12') },
    { wert: 'mail', text: 'E-Mail', bild: ic('M7 9h34v20H7zM7 9l17 12L41 9') }
  ];
  function name(liste, w) { for (var i = 0; i < liste.length; i++) if (liste[i].wert === w) return liste[i].text; return ''; }
  function foto(id) { for (var i = 0; i < FOTOS.length; i++) if (FOTOS[i].id === id) return FOTOS[i]; return null; }

  HW.station('foto', function (el, HW) {
    var rahmen = el.querySelector('[data-hw-foto-rahmen]'), img = el.querySelector('[data-hw-foto-img]');
    var standEl = el.querySelector('[data-hw-foto-stand]'), quelleEl = el.querySelector('[data-hw-foto-quelle]');
    var eigen = null;                 // { url, w, h, datei } nur im Browser
    var z = { foto: 'heizkoerper', ring: null, offen: false };   // ring: { x, y } in Anteilen; offen = blau gestrichelt (noch nicht markiert)
    var setzeStelle = null, statusEl = null, f = null, sofortHinten = false;

    /* Der Ring im Foto: ein echter Knopf (Tastatur), ersetzt den stillen Ring aus Python */
    var alt = rahmen.querySelector('[data-hw-foto-ring]');
    var ring = document.createElement('button');
    ring.type = 'button'; ring.className = 'hw-st-foto-ring'; ring.setAttribute('data-hw-foto-ring', '');
    ring.setAttribute('aria-label', 'Markierung im Foto. Mit den Pfeiltasten verschieben.');
    ring.tabIndex = -1;
    if (alt) { ring.style.left = alt.style.left; ring.style.top = alt.style.top; alt.parentNode.replaceChild(ring, alt); } else rahmen.appendChild(ring);

    function aktuell() {
      if (z.foto === 'eigen' && eigen) return { src: eigen.url, w: eigen.w, h: eigen.h, alt: 'Dein Foto', titel: 'Dein Foto', datei: eigen.datei };
      var o = foto(z.foto) || FOTOS[0];
      return { src: BILD + 'foto-' + o.id + '.webp', w: o.w, h: o.h, alt: o.alt, titel: o.titel, von: o.von, datei: 'foto-' + o.id + '.jpg' };
    }
    function zeigeFoto() {
      var a = aktuell();
      rahmen.style.setProperty('--hw-foto-ar', (a.w / a.h).toFixed(4));
      if (img.getAttribute('src') !== a.src) { img.src = a.src; img.width = a.w; img.height = a.h; }
      img.alt = a.alt;
      quelleEl.textContent = a.von ? 'Beispielfoto: ' + a.titel + '. Foto: ' + a.von + ', Unsplash' : 'Dein Foto. Es bleibt auf deinem Gerät.';
    }
    function zeigeRing() {
      if (!z.ring) { ring.hidden = true; return; }
      ring.hidden = false;
      ring.style.left = (z.ring.x * 100).toFixed(2) + '%'; ring.style.top = (z.ring.y * 100).toFixed(2) + '%';
      if (z.offen) ring.setAttribute('data-hw-offen', ''); else ring.removeAttribute('data-hw-offen');
    }
    /* Zeile unter dem Foto: die Antworten, die schon gegeben sind (bis einschließlich der Frage „bis“) */
    var REIHE = ['seit', 'eile', 'melden'], LISTE = { seit: SEIT, eile: EILE, melden: MELDEN };
    function zeigeStand(a, bis) {
      var teile = [], ende = bis == null ? REIHE.length - 1 : REIHE.indexOf(bis);
      for (var i = 0; a && i <= ende; i++) if (a[REIHE[i]]) teile.push(name(LISTE[REIHE[i]], a[REIHE[i]]));
      standEl.textContent = teile.join(' · ');
      standEl.hidden = !teile.length;
    }
    function status() {
      if (!statusEl) return;
      statusEl.textContent = z.offen ? 'Noch keine Stelle markiert.' : 'Stelle markiert. Du kannst den Ring verschieben.';
    }
    /* Ring setzen (x, y in Anteilen 0..1) und als Antwort melden */
    function markiere(x, y) {
      z.ring = { x: Math.min(0.97, Math.max(0.03, x)), y: Math.min(0.97, Math.max(0.03, y)) };
      z.offen = false; zeigeRing(); status();
      if (setzeStelle) setzeStelle({ foto: z.foto, x: z.ring.x, y: z.ring.y });
    }
    function anteil(e) {
      var r = rahmen.getBoundingClientRect();
      return { x: (e.clientX - r.left) / Math.max(1, r.width), y: (e.clientY - r.top) / Math.max(1, r.height) };
    }
    function beimMarkieren() { return el.getAttribute('data-hw-schritt') === 'frage' && el.getAttribute('data-hw-frage') === 'stelle'; }

    // Tipp ins Foto setzt den Ring dorthin
    rahmen.addEventListener('click', function (e) {
      if (!beimMarkieren() || e.target === ring || (e.target.closest && e.target.closest('[data-hw-foto-unter]'))) return;
      var p = anteil(e); markiere(p.x, p.y);
    });
    // Ring ziehen (Finger und Maus). Ein reines Antippen eines offenen Rings markiert ihn an seiner Stelle.
    var zug = null;
    ring.addEventListener('pointerdown', function (e) {
      if (!beimMarkieren() || e.button > 0) return;
      e.preventDefault();
      zug = { id: e.pointerId, x0: e.clientX, y0: e.clientY, bewegt: false };
      try { ring.setPointerCapture(e.pointerId); } catch (x) {}
      ring.setAttribute('data-hw-zieht', '');
    });
    ring.addEventListener('pointermove', function (e) {
      if (!zug || e.pointerId !== zug.id) return;
      if (!zug.bewegt && Math.max(Math.abs(e.clientX - zug.x0), Math.abs(e.clientY - zug.y0)) < 4) return;
      zug.bewegt = true;
      var p = anteil(e); markiere(p.x, p.y);
    });
    function ende(e) {
      if (!zug || e.pointerId !== zug.id) return;
      var war = zug; zug = null; ring.removeAttribute('data-hw-zieht');
      if (!war.bewegt && z.ring) markiere(z.ring.x, z.ring.y);
    }
    ring.addEventListener('pointerup', ende);
    ring.addEventListener('pointercancel', function (e) { if (zug && e.pointerId === zug.id) { zug = null; ring.removeAttribute('data-hw-zieht'); } });
    ring.addEventListener('keydown', function (e) {
      if (!beimMarkieren() || !z.ring) return;
      var d = e.shiftKey ? 0.1 : 0.02, x = z.ring.x, y = z.ring.y;
      if (e.key === 'ArrowLeft') x -= d; else if (e.key === 'ArrowRight') x += d;
      else if (e.key === 'ArrowUp') y -= d; else if (e.key === 'ArrowDown') y += d;
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); markiere(x, y); return; }
      else return;
      e.preventDefault(); markiere(x, y);
    });

    /* ---------- Frage 1: Foto wählen oder eigenes nehmen ---------- */
    function baueFoto(feld, wert, setze) {
      var kopf = feld.parentNode.querySelector('h3'), id = kopf ? kopf.id : '';
      var liste = FOTOS.map(function (o) { return { id: o.id, text: o.text, src: BILD + 'foto-' + o.id + '-klein.webp', alt: '' }; });
      if (eigen) liste.push({ id: 'eigen', text: 'Dein Foto', src: eigen.url, alt: '' });
      var nm = 'hw-foto-wahl-' + Math.random().toString(36).slice(2, 7);
      var s = '<div class="hw-st-foto-kacheln" role="radiogroup"' + (id ? ' aria-labelledby="' + id + '"' : '') + '>';
      liste.forEach(function (o) {
        var an = wert === o.id;
        s += '<label class="hw-st-foto-kachel' + (an ? ' hw-st-foto-an' : '') + '"><input type="radio" name="' + nm + '" value="' + o.id + '"' + (an ? ' checked' : '') + '>' +
          '<img src="' + HW.esc(o.src) + '" alt="" width="360" height="240" decoding="async"><span>' + HW.esc(o.text) + '</span></label>';
      });
      s += '</div>' +
        '<div class="hw-st-foto-eigen-zeile"><label class="hw-knopf-still hw-st-foto-eigen"><input type="file" accept="image/*" class="hw-nurvorlesen" data-hw-foto-datei>' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4zM12 17a4 4 0 1 0 0-8a4 4 0 0 0 0 8z"/></svg>' +
        (eigen ? 'Anderes eigenes Foto nehmen' : 'Eigenes Foto nehmen') + '</label>' +
        '<p class="hw-st-foto-klein">Dein Foto bleibt auf deinem Gerät.</p></div>' +
        '<p class="hw-st-foto-fehler" data-hw-foto-fehler role="status" hidden></p>';
      feld.innerHTML = s;
      if (feld.hwFotoHoert) return;   // nach dem eigenen Foto wird neu gezeichnet: Hörer nur einmal
      feld.hwFotoHoert = true;
      feld.addEventListener('change', function (e) {
        var t = e.target;
        if (t.type === 'radio') {
          e.stopPropagation();   // sonst liest HW.fuehrung die Kachel als Auswahl-Frage (f.optionen fehlt bei 'frei')
          Array.prototype.forEach.call(feld.querySelectorAll('.hw-st-foto-kachel'), function (l) { l.classList.toggle('hw-st-foto-an', l.contains(t)); });
          z.foto = t.value; zeigeFoto(); setze(t.value);
        } else if (t.type === 'file') ladeEigenes(t.files && t.files[0], feld, setze);
      });
    }
    function ladeEigenes(datei, feld, setze) {
      var fehler = feld.querySelector('[data-hw-foto-fehler]');
      function melde(t) { if (fehler) { fehler.textContent = t; fehler.hidden = !t; } }
      if (!datei) return;
      if (!/^image\//.test(datei.type || '')) { melde('Das ist kein Foto. Nimm ein Bild, zum Beispiel ein JPG.'); return; }
      var url = URL.createObjectURL(datei), probe = new Image();
      probe.onload = function () {
        if (eigen) URL.revokeObjectURL(eigen.url);
        var n = String(datei.name || 'foto.jpg');
        eigen = { url: url, w: probe.naturalWidth || 4, h: probe.naturalHeight || 3, datei: n.length > 40 ? n.slice(0, 18) + '…' + n.slice(-18) : n };
        z.foto = 'eigen'; zeigeFoto(); melde('');
        setze('eigen');
        baueFoto(feld, 'eigen', setze);   // Kachel „Dein Foto“ zeigen, gewählt
        var k = feld.querySelector('input[value="eigen"]'); if (k) k.focus({ preventScroll: true });
        HW.ereignis('Foto-Anfrage: eigenes Foto', 'ja', el);
      };
      probe.onerror = function () { URL.revokeObjectURL(url); melde('Dieses Foto kann dein Browser nicht anzeigen. Nimm ein anderes, zum Beispiel ein JPG.'); };
      probe.src = url;
    }

    /* ---------- Frage 2: Tipp auf die Stelle ---------- */
    function baueStelle(feld, wert, setze) {
      feld.innerHTML = '<p class="hw-st-foto-anleitung">Tipp im Foto auf die Stelle, um die es geht. Den Ring kannst du danach verschieben.</p>' +
        '<p class="hw-st-foto-status" data-hw-foto-status aria-live="polite"></p>' +
        '<button type="button" class="hw-knopf-still hw-st-foto-mitte" data-hw-foto-mitte>Mitte markieren</button>';
      statusEl = feld.querySelector('[data-hw-foto-status]');
      setzeStelle = setze;
      if (wert && wert.foto === z.foto) { z.ring = { x: wert.x, y: wert.y }; z.offen = false; }
      else { z.ring = { x: 0.5, y: 0.5 }; z.offen = true; if (wert) setze(null); }
      zeigeRing(); status();
      ring.tabIndex = 0;
      feld.querySelector('[data-hw-foto-mitte]').addEventListener('click', function () {
        markiere(0.5, 0.5); try { ring.focus({ preventScroll: true }); } catch (e) {}
      });
    }

    f = HW.fuehrung(el, {
      fragen: [
        { id: 'foto', art: 'frei', frage: 'Zeig die Stelle.', start: 'heizkoerper', baue: baueFoto },
        { id: 'stelle', art: 'frei', frage: 'Tipp auf die Stelle.', start: null, baue: baueStelle },
        { id: 'seit', art: 'wahl', frage: 'Seit wann ist das so?', optionen: SEIT },
        { id: 'eile', art: 'wahl', frage: 'Wie eilig ist es?', optionen: EILE },
        { id: 'melden', art: 'wahl', frage: 'Wie sollen wir uns melden?', optionen: MELDEN, vorschlag: 'whatsapp',
          begruendung: 'Dann kannst du gleich weitere Fotos schicken, falls der Betrieb noch eins braucht.' }
      ],
      beiStart: function () {
        z.foto = 'heizkoerper'; z.ring = null; z.offen = false;
        zeigeFoto(); zeigeRing(); zeigeStand(null);
      },
      beiFrage: function (id, a) {
        if (id !== 'stelle') { setzeStelle = null; statusEl = null; ring.tabIndex = -1; }
        if (id === 'foto') { z.ring = null; zeigeRing(); }
        else if (id !== 'stelle' && a.stelle) { z.ring = { x: a.stelle.x, y: a.stelle.y }; z.offen = false; zeigeRing(); }
        // bis zur Frage davor (die aktuelle Antwort erscheint erst, wenn gewählt wird)
        var i = REIHE.indexOf(id);
        if (i < 0) zeigeStand(null); else if (i === 0) zeigeStand(null); else zeigeStand(a, REIHE[i - 1]);
      },
      beiAntwort: function (id, wert, a) { if (REIHE.indexOf(id) >= 0) zeigeStand(a, id); },
      zettel: function (a) {
        setzeStelle = null; statusEl = null; ring.tabIndex = -1;
        zeigeStand(a); sofortHinten = true;
        HW.ereignis('Foto-Anfrage: Ergebnis', z.foto === 'eigen' ? 'eigenes Foto' : z.foto, el);
        return zettel(a);
      },
      beiZettel: function (seite) {
        if (seite !== 'vorn' || !sofortHinten) return;
        // Das Ergebnis ist gleich die Rückseite: ohne Wende-Bewegung umschlagen
        sofortHinten = false;
        el.setAttribute('data-hw-foto-sofort', '');
        f.wende('hinten');
        setTimeout(function () { el.removeAttribute('data-hw-foto-sofort'); }, 60);
      }
    });

    /* ---------- Zettel ---------- */
    function bildMitRing(klasse) {
      var a = aktuell(), r = z.ring || { x: 0.5, y: 0.5 };
      return '<div class="hw-st-foto-zbild ' + klasse + '" style="--hw-foto-ar:' + (a.w / a.h).toFixed(4) + '">' +
        '<img src="' + HW.esc(a.src) + '" alt="' + HW.esc(a.alt + '. Ein roter Ring markiert die Stelle.') + '" decoding="async">' +
        '<span class="hw-st-foto-ring hw-st-foto-ring-klein" style="left:' + (r.x * 100).toFixed(2) + '%;top:' + (r.y * 100).toFixed(2) + '%" aria-hidden="true"></span></div>';
    }
    function zeilen(a, art) {
      var was = aktuell().titel;
      var s = '<dl class="hw-zeilen">' +
        (art === 'hinten' ? '<div><dt>Von</dt><dd>Familie Beispiel, 48485 Neuenkirchen</dd></div>' : '') +
        '<div><dt>' + (art === 'hinten' ? 'Worum es geht' : 'Stelle') + '</dt><dd>' + HW.esc(was) + ', im Foto markiert</dd></div>' +
        '<div><dt>Seit wann</dt><dd>' + HW.esc(name(SEIT, a.seit)) + '</dd></div>' +
        '<div><dt>Wie eilig</dt><dd>' + HW.esc(name(EILE, a.eile)) + '</dd></div>' +
        '<div><dt>Rückmeldung</dt><dd>' + HW.esc(name(MELDEN, a.melden)) + '</dd></div></dl>';
      return s;
    }
    function zettel(a) {
      var melden = { anruf: 'ruft dich an', whatsapp: 'schreibt dir per WhatsApp', mail: 'schreibt dir eine E-Mail' }[a.melden] || 'meldet sich';
      var vorn =
        '<div><p class="hw-zettel-marke">Dein Ergebnis</p><h3>Deine Meldung ist fertig.</h3></div>' +
        bildMitRing('hw-st-foto-zbild-vorn') + zeilen(a, 'vorn') +
        '<p class="hw-hinweis">So schickt dein Kunde es ab. Der Betrieb ' + melden + '.</p>';
      var datei = aktuell().datei;
      var hinten =
        bildMitRing('hw-st-foto-zbild-hinten') + zeilen(a, 'hinten') +
        '<ul class="hw-anhaenge"><li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 4.5 5 10a1.8 1.8 0 0 0 2.5 2.5l6-6a3.2 3.2 0 0 0-4.5-4.5l-6 6a4.6 4.6 0 0 0 6.5 6.5L14 10"/></svg>' +
        HW.esc(datei) + ', Stelle markiert</li></ul>';
      return { vorn: vorn, hinten: hinten };
    }
    // Im Schaustand bleiben Foto, Ring und Beispielsatz aus Python stehen.
  });
})();
