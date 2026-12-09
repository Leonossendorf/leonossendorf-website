/* handwerk-rahmen.js: gemeinsame Bausteine aller Stationen (Dädalus, Grundgerüst 08.12.2026).
   Lädt der Seitenkern (handwerk.js) als Paket „rahmen“ vor JEDEM Stations-Skript. Braucht kein three.js.
   Gestaltung kommt ausschließlich aus css/basis.css. Anleitung: karte/schnittstelle-rahmen.md

     HW.zollstock(el, o, beiAenderung)   Zollstock (dunkles Band, heller Griff), Minus/Plus, Zahlenfeld und echtem input type=range
     HW.wahlen(o), HW.wahlBinden(...)    Auswahl-Zeilen mit „Mein Vorschlag“ fest an der Option
     HW.fuehrung(stationEl, plan)        Schaustand, eine Frage nach der anderen, Zettel mit Wende
     HW.zahl(el)                         große Zahl auf der Maßlinie (zählt in 300 ms hoch)
     HW.buehne(el, optionen, aufbau)     verwaltet eine 3D-Bühne um HW3D (spät anlegen, entfernt abbauen, höchstens 3 gleichzeitig)
     HW.haus                             gemeinsames Haus der Dach-Unterseite (Breite, Länge, Neigung, Überstand, Dachfläche)
     HW.zahlText, HW.meter, HW.euro, HW.euroSpanne, HW.liesZahl, HW.esc, HW.massLinie   Hilfen */
(function () {
  'use strict';
  var HW = window.HW;
  if (!HW || HW.zollstock) return;
  var html = document.documentElement, NBSP = ' ', zaehler = 0;
  function ruhig() { return HW.ruhig ? HW.ruhig() : html.classList.contains('ruhig'); }
  function handy() { return !!(window.matchMedia && matchMedia('(max-width: 860px)').matches); }
  function mische(a, b) { for (var k in (b || {})) a[k] = b[k]; return a; }
  function neueId(n) { zaehler++; return 'hw-' + n + '-' + zaehler; }

  /* ================================================================== Zahlen und Texte */
  function zahlText(x, n) {
    x = +x; n = n == null ? 0 : n;
    if (!isFinite(x)) return '';
    return x.toLocaleString('de-DE', { minimumFractionDigits: n, maximumFractionDigits: n });
  }
  function meter(x, n) { return zahlText(x, n == null ? 2 : n) + NBSP + 'm'; }
  function euro(x) { return zahlText(Math.round(x), 0) + NBSP + '€'; }
  function euroSpanne(von, bis) { return zahlText(Math.round(von), 0) + ' bis ' + zahlText(Math.round(bis), 0) + NBSP + '€'; }
  /* Text aus einem Eingabefeld lesen: „3,5“, „3.5“, „1.234,5“, „3,00 m“ */
  function liesZahl(t) {
    t = String(t == null ? '' : t).replace(/[\s ]/g, '').replace(/(m²|m³|cm|mm|m|°|€|%)$/i, '');
    if (t.indexOf(',') >= 0) t = t.replace(/\./g, '').replace(',', '.');
    var x = parseFloat(t);
    return isFinite(x) ? x : NaN;
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  /* Maßlinie als HTML: HW.massLinie('7 Tage') -> Text über einer feinen Maßlinie mit Endstrichen. o.klasse, o.breite ('12rem') */
  function massLinie(text, o) {
    o = o || {};
    return '<span class="hw-masslinie' + (o.klasse ? ' ' + esc(o.klasse) : '') + '"' + (o.breite ? ' style="width:' + esc(o.breite) + '"' : '') + '>' +
      (text ? '<span class="hw-masslinie-text">' + esc(text) + '</span>' : '') + '<span class="hw-mass" aria-hidden="true"></span></span>';
  }
  function dezimalen(x) { var s = String(x); return s.indexOf('.') < 0 ? 0 : s.length - s.indexOf('.') - 1; }

  /* ================================================================== Zollstock
     HW.zollstock(el, { name, min, max, schritt, wert, einheit, nachkomma, knopf, teilung, label, marke }, beiAenderung)
     marke: Wert, an dem eine feine Mennige-Kerbe „Mein Vorschlag“ oben am Band steht (setzt HW.fuehrung bei mass-Fragen mit vorschlag selbst).
     beiAenderung(wert, { fertig, quelle })  fertig = true beim Loslassen, bei Tasten, Knöpfen und im Zahlenfeld.
     Rückgabe: { setze(wert, still), wert(), el, ruck() } */
  var SCHRITTE = [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000];
  function zollstock(el, o, beiAenderung) {
    o = o || {};
    var min = +o.min, max = +o.max, schritt = +o.schritt || 0.01;
    if (!(max > min)) throw new Error('HW.zollstock: max muss größer als min sein');
    var nk = o.nachkomma != null ? o.nachkomma : dezimalen(schritt), einheit = o.einheit || '', name = o.name || 'Wert';
    var teil = +o.teilung || SCHRITTE.filter(function (s) { return s >= schritt - 1e-9 && (max - min) / s <= 60; })[0] || (max - min) / 20;
    var knopf = +o.knopf || teil;
    var wert = NaN, id = neueId('zoll'), fertigWartet = null, rafId = 0;

    function runde(w) {
      w = Math.min(max, Math.max(min, +w));
      w = Math.round(w / schritt) * schritt;
      return +Math.min(max, Math.max(min, w)).toFixed(Math.max(nk, dezimalen(schritt)));
    }
    function text(w) { return zahlText(w, nk) + (einheit ? (einheit === '°' ? '' : NBSP) + einheit : ''); }

    // Teilung: kurze Striche je Teilung, mittlere je 5, lange mit Zahl je 10 (oder je 5, wenn sonst zu wenige Zahlen)
    var mitZahl = (max - min) / (teil * 10) >= 2 ? 10 : 5, striche = '', zahlen = '';
    var erster = Math.ceil((min - 1e-9) / teil);
    for (var k = erster; k * teil <= max + 1e-9; k++) {
      var v = k * teil, x = ((v - min) / (max - min) * 100).toFixed(3) + '%', lang = k % mitZahl === 0, mittel = !lang && k % 5 === 0;
      striche += '<line x1="' + x + '" x2="' + x + '" y1="0" y2="' + (lang ? 20 : mittel ? 14 : 9) + '"/>';
      if (lang) zahlen += '<text x="' + x + '" y="37" text-anchor="middle">' + zahlText(v, dezimalen(teil * mitZahl) > 0 ? Math.min(2, dezimalen(teil * mitZahl)) : 0) + '</text>';
    }

    el.classList.add('hw-zoll');
    el.innerHTML =
      '<div class="hw-zoll-kopf"><label class="hw-zoll-name" for="' + id + '-feld">' + esc(o.label || name) + '</label>' +
      '<span class="hw-zoll-feld"><input class="hw-zahlenfeld" id="' + id + '-feld" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" aria-describedby="' + id + '-bereich">' +
      (einheit ? '<span class="hw-zoll-einheit" aria-hidden="true">' + esc(einheit) + '</span>' : '') + '</span></div>' +
      '<button type="button" class="hw-zoll-schritt" data-hw-zoll="minus" aria-label="' + esc(name) + ' kleiner, minus ' + esc(text(knopf)) + '"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9h12"/></svg></button>' +
      '<input class="hw-zoll-range" type="range" min="' + min + '" max="' + max + '" step="' + schritt + '" aria-label="' + esc(name) + '" aria-describedby="' + id + '-bereich">' +
      '<div class="hw-zoll-band" aria-hidden="true"><div class="hw-zoll-gelb"><svg class="hw-zoll-teilung" focusable="false">' + striche + zahlen + '</svg></div>' +
      (o.marke != null && isFinite(+o.marke) ? '<span class="hw-zoll-marke" title="Mein Vorschlag" style="--hw-m:' + Math.min(1, Math.max(0, (+o.marke - min) / (max - min))).toFixed(5) + '"></span>' : '') +
      '<div class="hw-zoll-griff"></div></div>' +
      '<button type="button" class="hw-zoll-schritt" data-hw-zoll="plus" aria-label="' + esc(name) + ' größer, plus ' + esc(text(knopf)) + '"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9h12M9 3v12"/></svg></button>' +
      '<span class="hw-nurvorlesen" id="' + id + '-bereich">Von ' + esc(text(min)) + ' bis ' + esc(text(max)) + '.</span>';
    var feld = el.querySelector('.hw-zahlenfeld'), range = el.querySelector('.hw-zoll-range'), band = el.querySelector('.hw-zoll-band'),
      griff = el.querySelector('.hw-zoll-griff'), minus = el.querySelector('[data-hw-zoll="minus"]'), plus = el.querySelector('[data-hw-zoll="plus"]');

    function melde(fertig, quelle) {
      if (!beiAenderung) return;
      if (fertig) { if (rafId) { cancelAnimationFrame(rafId); rafId = 0; } fertigWartet = null; beiAenderung(wert, { fertig: true, quelle: quelle }); return; }
      fertigWartet = quelle;
      if (!rafId) rafId = requestAnimationFrame(function () { rafId = 0; if (fertigWartet != null) { var q = fertigWartet; fertigWartet = null; beiAenderung(wert, { fertig: false, quelle: q }); } });
    }
    function setze(w, still, quelle, fertig) {
      var neu = runde(w);
      if (!isFinite(neu)) return wert;
      var anders = neu !== wert;
      wert = neu;
      range.value = String(wert); range.setAttribute('aria-valuetext', text(wert));
      if (document.activeElement !== feld || quelle !== 'feld') feld.value = zahlText(wert, nk);
      feld.removeAttribute('aria-invalid');
      band.style.setProperty('--hw-p', ((wert - min) / (max - min)).toFixed(5));
      minus.disabled = wert <= min + 1e-9; plus.disabled = wert >= max - 1e-9;
      if (!still && (anders || fertig)) melde(!!fertig, quelle || 'code');
      return wert;
    }

    // Ziehen mit Maus und Finger. Finger: die erste Richtung entscheidet, senkrecht rollt die Seite weiter (touch-action: pan-y).
    var zug = null;
    function ausX(x) {
      var r = band.getBoundingClientRect(), innen = r.width - 48;
      return min + Math.min(1, Math.max(0, (x - r.left - 24) / Math.max(1, innen))) * (max - min);
    }
    function griffX() { var r = band.getBoundingClientRect(); return r.left + 24 + (wert - min) / (max - min) * (r.width - 48); }
    band.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      var aufGriff = griff.contains(e.target);
      zug = { id: e.pointerId, x0: e.clientX, y0: e.clientY, finger: e.pointerType === 'touch', art: null, versatz: aufGriff ? e.clientX - griffX() : 0, aufGriff: aufGriff };
      if (!zug.finger) {
        zug.art = 'zieh'; e.preventDefault();
        try { band.setPointerCapture(e.pointerId); } catch (x) {}
        el.setAttribute('data-hw-ziehen', '');
        if (!aufGriff) setze(ausX(e.clientX), false, 'ziehen');
        range.focus({ preventScroll: true });
      }
    });
    band.addEventListener('pointermove', function (e) {
      if (!zug || e.pointerId !== zug.id) return;
      if (zug.finger && !zug.art) {
        var dx = e.clientX - zug.x0, dy = e.clientY - zug.y0;
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 6) return;
        zug.art = Math.abs(dx) > Math.abs(dy) ? 'zieh' : 'roll';
        if (zug.art === 'roll') { zug = null; return; }
        try { band.setPointerCapture(e.pointerId); } catch (x) {}
        el.setAttribute('data-hw-ziehen', '');
      }
      if (zug.art === 'zieh') setze(ausX(e.clientX - zug.versatz), false, 'ziehen');
    });
    function ende(e, abbruch) {
      if (!zug || e.pointerId !== zug.id) return;
      var z = zug; zug = null; el.removeAttribute('data-hw-ziehen');
      if (z.finger && !z.art && !abbruch && !z.aufGriff) setze(ausX(e.clientX), false, 'tippen', true);   // Antippen springt
      else if (z.art === 'zieh') melde(true, 'ziehen');
    }
    band.addEventListener('pointerup', function (e) { ende(e, false); });
    band.addEventListener('pointercancel', function (e) { ende(e, true); });
    band.addEventListener('lostpointercapture', function (e) { if (e.target === band && zug && zug.art === 'zieh' && e.pointerId === zug.id) ende(e, false); });   // nur der eigene Verlust zählt (nicht der des Griffs beim Umbinden)

    // Tastatur am unsichtbaren Schieber: Pfeile je Knopfschritt, Bild auf/ab je 5, Pos1/Ende
    range.addEventListener('keydown', function (e) {
      var t = e.key, d = 0;
      if (t === 'ArrowLeft' || t === 'ArrowDown') d = -knopf; else if (t === 'ArrowRight' || t === 'ArrowUp') d = knopf;
      else if (t === 'PageDown') d = -5 * knopf; else if (t === 'PageUp') d = 5 * knopf;
      else if (t === 'Home') { e.preventDefault(); setze(min, false, 'tasten', true); return; }
      else if (t === 'End') { e.preventDefault(); setze(max, false, 'tasten', true); return; }
      else return;
      e.preventDefault(); setze(wert + d, false, 'tasten', true);
    });
    range.addEventListener('input', function () { setze(range.valueAsNumber, false, 'tasten', true); });
    minus.addEventListener('click', function () { setze(wert - knopf, false, 'knopf', true); });
    plus.addEventListener('click', function () { setze(wert + knopf, false, 'knopf', true); });
    function ausFeld() {
      var x = liesZahl(feld.value);
      if (!isFinite(x)) { feld.setAttribute('aria-invalid', 'true'); return false; }
      setze(x, false, 'feld', true); feld.value = zahlText(wert, nk); return true;
    }
    feld.addEventListener('change', ausFeld);
    feld.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); ausFeld(); } });
    feld.addEventListener('blur', function () { if (feld.getAttribute('aria-invalid') === 'true') { feld.value = zahlText(wert, nk); feld.removeAttribute('aria-invalid'); } });

    setze(o.wert != null ? o.wert : min, true);
    return {
      el: el,
      wert: function () { return wert; },
      setze: function (w, still) { return setze(w, still !== false, 'code', true); },
      ruck: function () {   // der Griff ruckt einmal (Hinweis „hier ziehen“), bei Bewegung aus nichts
        if (ruhig()) return;
        el.removeAttribute('data-hw-ruck'); void el.offsetWidth; el.setAttribute('data-hw-ruck', '');
        setTimeout(function () { el.removeAttribute('data-hw-ruck'); }, 1000);
      }
    };
  }

  /* ================================================================== Große Zahl
     HW.zahl(el) -> { zeige(wert, einheitText, nachkomma), leer() }. Zahlen zählen in 300 ms hoch (bei Bewegung aus sofort).
     wert darf auch fertiger Text sein ('3,00 × 6,00'), dann ohne Zählen. */
  function zahl(el) {
    el.classList.add('hw-zahl');
    el.innerHTML = '<span class="hw-zahl-zeile"><span class="hw-zahl-wert"></span> <span class="hw-zahl-einheit"></span></span><span class="hw-mass" aria-hidden="true"></span>';
    var w = el.querySelector('.hw-zahl-wert'), e = el.querySelector('.hw-zahl-einheit'), jetzt = null, raf = 0;
    el.hidden = true;
    // Vorleser: der Endwert wird entprellt in einer stillen Ansage neben der Zahl gemeldet (nicht die zählende Zahl selbst)
    var ansage = document.createElement('p'), aT = 0, erst = true;
    ansage.className = 'hw-nurvorlesen'; ansage.setAttribute('aria-live', 'polite');
    if (el.parentNode) el.parentNode.insertBefore(ansage, el.nextSibling);
    function melde(text) {
      clearTimeout(aT);
      if (erst) { erst = false; return; }                  // der Schaustand beim Laden wird nicht angesagt
      aT = setTimeout(function () { ansage.textContent = text; }, 400);
    }
    function zeige(wert, einheitText, nk) {
      el.hidden = false;
      e.textContent = einheitText || '';
      var nk2 = nk == null ? (typeof wert === 'number' && Math.round(wert) !== wert ? 2 : 0) : nk;
      melde((typeof wert === 'number' && isFinite(wert) ? zahlText(wert, nk2) : (wert == null ? '' : String(wert))) + ' ' + (einheitText || ''));
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      if (typeof wert !== 'number' || !isFinite(wert)) { w.textContent = wert == null ? '' : String(wert); jetzt = null; return; }
      nk = nk == null ? (Math.round(wert) === wert ? 0 : 2) : nk;
      var von = jetzt == null ? wert : jetzt, bis = wert, t0 = performance.now();
      jetzt = bis;
      if (ruhig() || von === bis) { w.textContent = zahlText(bis, nk); return; }
      raf = requestAnimationFrame(function takt(t) {
        var k = Math.min(1, Math.max(0, (t - t0) / 300)), q = 1 - Math.pow(1 - k, 3);
        w.textContent = zahlText(k >= 1 ? bis : von + (bis - von) * q, nk);
        raf = k < 1 ? requestAnimationFrame(takt) : 0;
      });
    }
    return { el: el, zeige: zeige, leer: function () { el.hidden = true; w.textContent = ''; e.textContent = ''; jetzt = null; } };
  }

  /* ================================================================== Auswahl (auch frei nutzbar, z. B. in art:'frei' oder eigenen Pulten)
     HW.wahlen({ optionen: [ { wert, text, info, grund, bild } ], wert, vorschlag, begruendung, kopf, zwei, name }) -> HTML
       Jede Option ist eine ganze anklickbare Zeile (label mit unsichtbarem Radio über der ganzen Fläche).
       „Mein Vorschlag“ steht GENAU EINMAL: fest in der Option, deren wert === vorschlag, dazu ihre positive Begründung
       (o.grund, sonst begruendung). Wählt man eine andere Option, bleibt beides dort stehen und wandert nicht mit.
       info: kurzer Satz unter jeder Option (optional). kopf: id der Überschrift (aria-labelledby). zwei: zwei Spalten (Ja/Nein).
     HW.wahlBinden(el, optionen, beiWahl) -> { setze(wert) }  schaltet .hw-wahl-an um und ruft beiWahl(wert, option). Für Gruppen außerhalb von HW.fuehrung
       (innerhalb einer Führungsfrage: Gruppe mit data-hw-eigen kennzeichnen, sonst hält die Führung sie für ihre eigene). */
  function wahlen(o) {
    o = o || {};
    var nm = o.name || neueId('wahl'), liste = o.optionen || [];
    var s = '<div class="hw-wahlen' + (o.zwei ? ' hw-wahlen-zwei' : '') + '" role="radiogroup"' + (o.kopf ? ' aria-labelledby="' + esc(o.kopf) + '"' : '') + (o.eigen ? ' data-hw-eigen' : '') + '>';
    liste.forEach(function (op, k) {
      var an = o.wert !== undefined && o.wert !== null && o.wert === op.wert, vor = o.vorschlag != null && o.vorschlag === op.wert;
      var grund = vor ? (op.grund || o.begruendung || '') : '';
      s += '<label class="hw-wahl' + (an ? ' hw-wahl-an' : '') + (vor ? ' hw-wahl-mitvorschlag' : '') + '"><input type="radio" name="' + esc(nm) + '" value="' + k + '"' + (an ? ' checked' : '') + '>' +
        '<span class="hw-wahl-punkt" aria-hidden="true"></span>' +
        (op.bild ? '<span class="hw-wahl-bild" aria-hidden="true">' + op.bild + '</span>' : '') +
        '<span class="hw-wahl-text"><span class="hw-wahl-name">' + esc(op.text) + '</span>' +
        (vor ? '<span class="hw-wahl-vorschlag">Mein Vorschlag</span>' : '') +
        (op.info ? '<span class="hw-wahl-info">' + esc(op.info) + '</span>' : '') +
        (grund ? '<span class="hw-wahl-grund">' + esc(grund) + '</span>' : '') +
        '</span></label>';
    });
    return s + '</div>';
  }
  function wahlBinden(el, liste, beiWahl) {
    function an(r) { Array.prototype.forEach.call(el.querySelectorAll('.hw-wahl'), function (l) { l.classList.toggle('hw-wahl-an', !!r && l.contains(r)); }); }
    el.addEventListener('change', function (e) {
      var r = e.target; if (r.type !== 'radio') return; e.stopPropagation();
      var op = liste[+r.value]; if (!op) return;
      an(r); if (beiWahl) beiWahl(op.wert, op);
    });
    el.addEventListener('focusin', function (e) { if (e.target.type === 'radio' && e.target.matches(':focus-visible')) { var l = e.target.closest('.hw-wahl'); if (l) l.classList.add('hw-wahl-fokus'); } });
    el.addEventListener('focusout', function (e) { if (e.target.type === 'radio') { var l = e.target.closest('.hw-wahl'); if (l) l.classList.remove('hw-wahl-fokus'); } });
    return {
      setze: function (w) {
        var r = null;
        Array.prototype.forEach.call(el.querySelectorAll('.hw-wahl input[type="radio"]'), function (x) { var op = liste[+x.value]; x.checked = !!op && op.wert === w; if (x.checked) r = x; });
        an(r);
      }
    };
  }

  /* ================================================================== Führung
     Eingang der Anfrage je Station verschieden (zeigt: die Website arbeitet abends, früh und am Wochenende); z.eingang geht vor.
     HW.fuehrung(stationEl, plan). Der Schaustand (fertiges Beispiel, im Pult Knopf data-hw-los „Selbst planen“) kommt aus Python.
     plan = {
       fragen: [
         { id, art: 'mass', frage, zoll: {…} oder [ {key, …}, {key, …} ], vorschlag: 'Satz' (Begründung zum Startwert) oder hinweis: 'Satz' },
         { id, art: 'wahl', frage, optionen: [ { wert, text, info, grund, bild: '<svg …>' } ], vorschlag: wert, begruendung: 'Satz' },
         { id, art: 'janein', frage, vorschlag: true|false|null, begruendung },
         (begruendung bzw. o.grund: POSITIVER Satz über die vorgeschlagene Option selbst; er steht fest in dieser Option, siehe wahlen()) 
         { id, art: 'frei', frage, start, baue: function (feldEl, wert, setze, alle) {} }
       ],
       beiStart(alle), beiFrage(id, alle), beiAntwort(id, wert, alle, { fest }), zettel(alle) -> { vorn: html, hinten: html }, beiZettel(seite, alle)
     }
     Rückgabe: { antworten(), frage(i), zettel(), neu(), schritt() } */
  var JA_NEIN = [{ wert: true, text: 'Ja' }, { wert: false, text: 'Nein' }];
  var EINGANG = { bausatz: 'Samstag, 7:40 Uhr', fenster: 'Mittwoch, 22:05 Uhr', verlegen: 'Freitag, 19:30 Uhr', foto: 'Pfingstmontag, 10:12 Uhr',
    dz_dachstuhl: 'Dienstag, 20:48 Uhr', dz_dachrechner: 'Samstag, 16:25 Uhr', dz_dachfenster: 'Donnerstag, 23:10 Uhr', dz_schichten: 'Ostermontag, 9:55 Uhr',
    muster: 'Sonntag, 8:20 Uhr' };
  function fuehrung(st, plan) {
    var pult = st.querySelector('.hw-pult');
    if (!pult) throw new Error('HW.fuehrung: .hw-pult fehlt');
    var fragen = plan.fragen || [], n = fragen.length, antworten = {}, i = -1, steuer = {};
    function startwert(f) {
      if (f.art === 'mass') {
        if (Array.isArray(f.zoll)) { var o = {}; f.zoll.forEach(function (z) { o[z.key] = z.wert; }); return o; }
        return f.zoll.wert;
      }
      if (f.art === 'wahl') return f.vorschlag != null ? f.vorschlag : (f.start != null ? f.start : null);
      if (f.art === 'janein') return f.vorschlag != null ? f.vorschlag : null;
      return f.start != null ? f.start : null;
    }
    function zurueckSetzen() { fragen.forEach(function (f) { var s = startwert(f); antworten[f.id] = s && typeof s === 'object' ? mische({}, s) : s; }); }
    zurueckSetzen();
    function alle() { return mische({}, antworten); }
    function ruf(name) { var fn = plan[name]; if (typeof fn !== 'function') return; try { return fn.apply(null, [].slice.call(arguments, 1)); } catch (e) { if (window.console) console.warn('HW.fuehrung: Fehler in ' + name, e); } }
    function antworte(f, wert, fest) { antworten[f.id] = wert; ruf('beiAntwort', f.id, wert, alle(), { fest: !!fest }); weiterKnopf(); vorschlagZeigen(f); }
    function weiterKnopf() { var k = pult.querySelector('[data-hw-weiter]'), f = fragen[i]; if (k && f) k.disabled = antworten[f.id] == null; }

    function sichtbar(el, oben) {
      // Am Handy: Werkbank an den oberen Rand, dann steht oben das Modell und darunter Frage und „Weiter“.
      var art = ruhig() ? 'auto' : 'smooth';
      if (handy()) {
        var werk = st.querySelector('.hw-st-werk') || pult, r = werk.getBoundingClientRect();
        if (oben) { var z = el.getBoundingClientRect(); window.scrollTo({ top: window.scrollY + z.top - 16, behavior: art }); return; }
        if (Math.abs(r.top) > 2) window.scrollTo({ top: window.scrollY + r.top, behavior: art });
        return;
      }
      var q = el.getBoundingClientRect();
      if (q.top < 0 || q.bottom > window.innerHeight) el.scrollIntoView({ block: q.height > window.innerHeight * 0.8 ? 'start' : 'center', behavior: art });
    }
    function fokus(el) { if (!el) return; if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1'); try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }

    function fortschritt() {
      var f = '';
      for (var k = 0; k < n; k++) f += '<span class="hw-fortschritt-feld" data-hw-stand="' + (k < i ? 'fertig' : k === i ? 'jetzt' : 'offen') + '"></span>';
      return '<div class="hw-fortschritt"><p class="hw-fortschritt-text">Frage ' + (i + 1) + ' von ' + n + '</p><div class="hw-fortschritt-linie" aria-hidden="true">' + f + '</div></div>';
    }
    function wahlHTML(f, optionen, kopfId, zwei) {
      return wahlen({ optionen: optionen, wert: antworten[f.id], vorschlag: f.vorschlag, begruendung: f.begruendung, kopf: kopfId, zwei: zwei });
    }
    function vorschlagZeigen(f) {
      var p = pult.querySelector('[data-hw-vorschlag-weg]');
      if (!p || f.art !== 'mass' || Array.isArray(f.zoll)) return;
      p.hidden = antworten[f.id] === f.zoll.wert;
    }
    function zeigeFrage(k, nutzer) {
      i = k; var f = fragen[i], kopfId = neueId('frage');
      st.setAttribute('data-hw-schritt', 'frage'); st.setAttribute('data-hw-frage', f.id);
      var vor = '';
      if (f.art === 'mass' && f.vorschlag && !Array.isArray(f.zoll)) {
        var z = f.zoll, t = zahlText(z.wert, z.nachkomma != null ? z.nachkomma : dezimalen(z.schritt || 0.01)) + (z.einheit ? (z.einheit === '°' ? '' : NBSP) + z.einheit : '');
        vor = '<p class="hw-vorschlag"><b>Mein Vorschlag: ' + esc(t) + '.</b> <span>' + esc(f.vorschlag) + '</span> <button type="button" class="hw-knopf-still" data-hw-vorschlag-weg hidden>Zurück zu meinem Vorschlag</button></p>';
      } else if (f.art === 'mass' && f.vorschlag) vor = '<p class="hw-vorschlag"><b>Mein Vorschlag.</b> <span>' + esc(f.vorschlag) + '</span></p>';
      // Auswahl und Ja/Nein: „Mein Vorschlag“ und die Begründung stehen fest in der vorgeschlagenen Option (wahlen()), nie als zweiter Satz darunter
      else if (f.hinweis) vor = '<p class="hw-vorschlag hw-vorschlag-hinweis"><span>' + esc(f.hinweis) + '</span></p>';
      var feld = f.art === 'wahl' ? wahlHTML(f, f.optionen || [], kopfId, false) : (f.art === 'janein' ? wahlHTML(f, JA_NEIN, kopfId, true) : '');
      pult.innerHTML = fortschritt() + '<div class="hw-frage"><h3 id="' + kopfId + '" tabindex="-1">' + esc(f.frage) + '</h3>' +
        '<div class="hw-frage-feld">' + feld + '</div>' + vor +
        '<div class="hw-frage-knoepfe">' + (i > 0 ? '<button type="button" class="hw-knopf-still" data-hw-zurueck>Zurück</button>' : '') +
        '<button type="button" class="hw-knopf" data-hw-weiter>' + (i < n - 1 ? 'Weiter' : 'Ergebnis zeigen') + '</button></div></div>';
      var ort = pult.querySelector('.hw-frage-feld');
      steuer = {};
      if (f.art === 'mass') {
        var liste = Array.isArray(f.zoll) ? f.zoll : [f.zoll];
        liste.forEach(function (z) {
          var d = document.createElement('div'); ort.appendChild(d);
          var start = Array.isArray(f.zoll) ? antworten[f.id][z.key] : antworten[f.id];
          var mitMarke = f.vorschlag && !Array.isArray(f.zoll) ? { marke: z.wert } : {};
          steuer[z.key || 'wert'] = zollstock(d, mische(mische(mische({}, z), mitMarke), { wert: start }), function (w, info) {
            var neu = Array.isArray(f.zoll) ? mische(mische({}, antworten[f.id]), (function () { var o = {}; o[z.key] = w; return o; })()) : w;
            antworte(f, neu, false);
          });
        });
      } else if (f.art === 'frei' && typeof f.baue === 'function') {
        try { f.baue(ort, antworten[f.id], function (w) { antworte(f, w, false); }, alle()); } catch (e) { if (window.console) console.warn('HW.fuehrung: Fehler in baue()', e); }
      }
      vorschlagZeigen(f); weiterKnopf();
      ruf('beiFrage', f.id, alle());
      fokus(pult.querySelector('h3'));
      if (nutzer) sichtbar(pult.querySelector('.hw-frage'));
    }
    function zeigeZettel() {
      var z = ruf('zettel', alle()) || { vorn: '', hinten: '' };
      i = n; st.setAttribute('data-hw-schritt', 'zettel'); st.removeAttribute('data-hw-frage');
      pult.innerHTML = '<div class="hw-zettel" data-hw-seite="vorn"><div class="hw-zettel-blatt">' +
        '<section class="hw-zettel-seite hw-zettel-vorn" aria-label="Dein Ergebnis">' + (z.vorn || '') +
        '<div class="hw-zettel-knoepfe"><button type="button" class="hw-knopf" data-hw-wende>So kommt die Anfrage bei dir an</button>' +
        '<button type="button" class="hw-knopf-still" data-hw-neu>Neu planen</button></div></section>' +
        '<section class="hw-zettel-seite hw-zettel-hinten" aria-label="Die Anfrage, wie sie bei dir ankommt" inert>' +
        '<div class="hw-anfrage-kopf"><h3 class="hw-anfrage-titel" tabindex="-1">Neue Anfrage über deine Website</h3><p class="hw-anfrage-eingang">Eingang: ' +
        esc(z.eingang || EINGANG[st.getAttribute('data-hw-station')] || 'Sonntag, 21:14 Uhr') + '</p></div>' +
        (z.hinten || '') + '<p class="hw-hinweis">Beispiel mit erfundenen Angaben. Gesendet wird nichts.</p>' +
        '<div class="hw-zettel-knoepfe"><button type="button" class="hw-knopf-still" data-hw-vorn>Zurück zum Ergebnis</button></div></section></div></div>';
      ruf('beiZettel', 'vorn', alle());
      var vorn = pult.querySelector('.hw-zettel-vorn');
      fokus(vorn.querySelector('h3') || vorn);
      sichtbar(pult.querySelector('.hw-zettel'), true);
    }
    function wende(seite) {
      var z = pult.querySelector('.hw-zettel'); if (!z) return;
      var vorn = z.querySelector('.hw-zettel-vorn'), hinten = z.querySelector('.hw-zettel-hinten'), zu = seite === 'hinten' ? hinten : vorn, weg = seite === 'hinten' ? vorn : hinten;
      z.setAttribute('data-hw-seite', seite);
      zu.removeAttribute('inert'); weg.setAttribute('inert', '');
      ruf('beiZettel', seite, alle());
      fokus(zu.querySelector('h3') || zu);
      var r = z.getBoundingClientRect();
      if (r.top < 0) sichtbar(z, true);
    }
    function neu() { zurueckSetzen(); ruf('beiStart', alle()); zeigeFrage(0, true); }

    pult.addEventListener('click', function (e) {
      var k = e.target.closest('button,[data-hw-los]'); if (!k || !pult.contains(k)) return;
      if (k.hasAttribute('data-hw-los')) { pult.classList.remove('hw-pult-schau'); ruf('beiStart', alle()); zeigeFrage(0, true); }
      else if (k.hasAttribute('data-hw-weiter')) {
        var f = fragen[i]; if (!f || antworten[f.id] == null) return;
        ruf('beiAntwort', f.id, antworten[f.id], alle(), { fest: true });
        if (i < n - 1) zeigeFrage(i + 1, true); else zeigeZettel();
      }
      else if (k.hasAttribute('data-hw-zurueck')) { if (i > 0) zeigeFrage(i - 1, true); }
      else if (k.hasAttribute('data-hw-wende')) wende('hinten');
      else if (k.hasAttribute('data-hw-vorn')) wende('vorn');
      else if (k.hasAttribute('data-hw-neu')) neu();
      else if (k.hasAttribute('data-hw-vorschlag-weg')) { var g = fragen[i]; if (steuer.wert) { steuer.wert.setze(g.zoll.wert, false); } }
    });
    pult.addEventListener('change', function (e) {
      var r = e.target; if (r.type !== 'radio' || r.closest('[data-hw-eigen]')) return;
      var f = fragen[i]; if (!f || (f.art !== 'wahl' && f.art !== 'janein')) return;
      var liste = f.art === 'janein' ? JA_NEIN : f.optionen; if (!liste || !liste.length) return; var o = liste[+r.value]; if (!o) return;
      Array.prototype.forEach.call(pult.querySelectorAll('.hw-wahl'), function (l) { l.classList.toggle('hw-wahl-an', l.contains(r)); });
      antworte(f, o.wert, false);
    });
    pult.addEventListener('focusin', function (e) { if (e.target.type === 'radio') { var l = e.target.closest('.hw-wahl'); if (l && e.target.matches(':focus-visible')) l.classList.add('hw-wahl-fokus'); } });
    pult.addEventListener('focusout', function (e) { if (e.target.type === 'radio') { var l = e.target.closest('.hw-wahl'); if (l) l.classList.remove('hw-wahl-fokus'); } });
    pult.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.type === 'radio') { e.preventDefault(); var w = pult.querySelector('[data-hw-weiter]'); if (w && !w.disabled) w.click(); }
    });
    st.setAttribute('data-hw-schritt', 'schau');
    // Ist die Station im Bild? (basis.css blendet dann am Handy während einer Frage den festen Anfrage-Knopf der Website aus)
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { if (e[e.length - 1].isIntersecting) st.setAttribute('data-hw-im-bild', ''); else st.removeAttribute('data-hw-im-bild'); }).observe(pult);
    return {
      antworten: alle,
      frage: function (k) { zeigeFrage(Math.max(0, Math.min(n - 1, k || 0)), false); },
      zettel: zeigeZettel, wende: wende, neu: neu,
      schritt: function () { return st.getAttribute('data-hw-schritt'); },
      zoll: function (key) { return steuer[key || 'wert'] || null; },
      /* Antwort von außen setzen (z. B. Startwerte aus HW.haus); ruft beiAntwort nicht. Ist die Frage gerade offen, zieht der Zollstock mit. */
      setzeAntwort: function (id, w) { antworten[id] = w; var f = fragen[i]; if (f && f.id === id && f.art === 'mass' && !Array.isArray(f.zoll) && steuer.wert) steuer.wert.setze(w); weiterKnopf(); }
    };
  }

  /* ================================================================== 3D-Bühne verwalten
     HW.buehne(el, optionen, aufbau) -> Steuerung c
       el: .hw-buehne[data-hw-buehne] mit img.hw-standbild. optionen: wie HW3D.buehne (label, ansicht …).
       aufbau(b, c): legt den AKTUELLEN Zustand auf die frische Bühne b (Modell laden, Plan/Material, Maße). Wird bei jedem Neuanlegen gerufen.
     Die Bühne entsteht erst, wenn sie nah am Bild ist oder bedient wird (c.wecke()). Weit entfernte Bühnen werden abgebaut
     (vorher wird ihr letztes Bild zum Standbild) und beim Zurückkommen mit dem letzten Zustand und Blick neu angelegt.
     Es leben höchstens 3 Bühnen gleichzeitig. Ohne WebGL bleibt das Standbild mit einem Satz; die Führung läuft weiter.
     c.b: die lebende HW3D-Bühne oder null · c.tu(fn): fn(b) nur, wenn eine Bühne lebt · c.wecke(): Promise · c.ohne3d · c.abbauen() */
  var OHNE3D = 'Dein Gerät zeigt hier ein Bild statt des Modells. Planen kannst du trotzdem.';
  var TIPP = 'Ziehen dreht das Modell.';
  var LEBEND = [], MAX_BUEHNEN = 3;
  function abstand(c) { var r = c.el.getBoundingClientRect(), m = window.innerHeight / 2; return Math.abs((r.top + r.bottom) / 2 - m); }
  function platzSchaffen(fuer) {
    while (LEBEND.length >= MAX_BUEHNEN) {
      var weg = LEBEND.filter(function (c) { return c !== fuer; }).sort(function (a, b) { return (a.nah - b.nah) || (abstand(b) - abstand(a)); })[0];
      if (!weg) break;
      weg.abbauen();
    }
  }
  function buehne(el, optionen, aufbau) {
    optionen = optionen || {};
    var c = { el: el, b: null, ohne3d: false, nah: false, stand: null, _laeuft: null };
    if (!el.querySelector('.hw-buehne-tipp')) { var p = document.createElement('p'); p.className = 'hw-buehne-tipp'; p.textContent = TIPP; el.appendChild(p); }
    var bild = el.querySelector('img.hw-standbild');
    function opt() { return mische({ ohneText: OHNE3D, label: optionen.label || '3D-Modell' }, optionen); }
    c.wecke = function () {
      if (c.b) return Promise.resolve(c.b);
      if (c._laeuft) return c._laeuft;
      c._laeuft = HW.lade(HW.pakete['3d']).then(function () {
        c._laeuft = null;
        if (c.b) return c.b;
        if (!window.HW3D) throw new Error('HW3D fehlt');
        if (!HW3D.kannWebGL()) {
          c.ohne3d = true; c.b = HW3D.buehne(el, opt());
          try { aufbau && aufbau(c.b, c); } catch (e) {}
          return c.b;
        }
        platzSchaffen(c);
        var b = HW3D.buehne(el, opt());
        c.b = b; LEBEND.push(c);
        try { aufbau && aufbau(b, c); } catch (e) { if (window.console) console.warn('HW.buehne: Fehler im Aufbau', e); }
        if (c.stand) b.blick(c.stand);
        return b;
      }, function (e) { c._laeuft = null; if (window.console) console.warn('HW.buehne: 3D nicht geladen', e && e.message ? e.message : e); return null; });
      return c._laeuft;
    };
    c.abbauen = function () {
      if (!c.b || c.ohne3d) return;
      var b = c.b;
      try {
        c.stand = b.blick();
        var url = b.bild({ typ: 'image/webp', qualitaet: 0.86 });
        if (url && url.length > 2000) {
          if (!bild) { bild = document.createElement('img'); bild.className = 'hw-standbild'; bild.alt = optionen.label || ''; bild.decoding = 'async'; el.insertBefore(bild, el.firstChild); }
          bild.removeAttribute('srcset'); bild.removeAttribute('sizes'); bild.src = url;
        }
      } catch (e) {}
      b.zerstoere(); c.b = null;
      var i = LEBEND.indexOf(c); if (i >= 0) LEBEND.splice(i, 1);
    };
    c.tu = function (fn) { if (c.b && !c.ohne3d) { try { fn(c.b); } catch (e) { if (window.console) console.warn('HW.buehne: Fehler', e); } } };
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (e) { c.nah = e[e.length - 1].isIntersecting; if (c.nah) c.wecke(); }, { rootMargin: '250px 0px' }).observe(el);
      new IntersectionObserver(function (e) { if (!e[e.length - 1].isIntersecting) c.abbauen(); }, { rootMargin: '1600px 0px' }).observe(el);
    } else c.wecke();
    var st = el.closest('.hw-station') || el;
    st.addEventListener('pointerdown', function () { c.wecke(); }, { passive: true });
    st.addEventListener('focusin', function () { c.wecke(); });
    return c;
  }
  buehne.lebend = function () { return LEBEND.length; };
  buehne.MAX = MAX_BUEHNEN;

  /* ================================================================== Das Haus der Dach-Unterseite
     Ein Zustand für alle Stationen der Seite 2 (Meter, Grad). Dachfläche = beide Dachseiten eines Satteldachs,
     mit Überstand an der Traufe (waagerecht gemessen) und an beiden Ortgängen:
       Sparrenlänge s = (breite / 2 + ueberstand) / cos(neigung),  Dachfläche = 2 · s · (laenge + 2 · ueberstand).
     Start 9,00 × 11,00 m, 38°, 0,30 m: s = 6,091 m, Dachfläche = 141,3 m². */
  var haus = { breite: 9, laenge: 11, neigung: 38, ueberstand: 0.3, sparrenlaenge: 0, dachflaeche: 0 }, hausHoerer = [];
  function hausRechnen() {
    var a = haus.neigung * Math.PI / 180;
    haus.sparrenlaenge = (haus.breite / 2 + haus.ueberstand) / Math.cos(a);
    haus.dachflaeche = 2 * haus.sparrenlaenge * (haus.laenge + 2 * haus.ueberstand);
    haus.firsthoehe = haus.breite / 2 * Math.tan(a);
  }
  hausRechnen();
  haus.setze = function (o) {
    var neu = {}, anders = false;
    ['breite', 'laenge', 'neigung', 'ueberstand'].forEach(function (k) { if (o && o[k] != null && isFinite(+o[k]) && +o[k] !== haus[k]) { haus[k] = +o[k]; neu[k] = true; anders = true; } });
    if (!anders) return haus;
    hausRechnen();
    hausHoerer.slice().forEach(function (fn) { try { fn(haus, neu); } catch (e) { if (window.console) console.warn('HW.haus: Fehler in einem Hörer', e); } });
    return haus;
  };
  haus.beiAenderung = function (fn) { hausHoerer.push(fn); return function () { var i = hausHoerer.indexOf(fn); if (i >= 0) hausHoerer.splice(i, 1); }; };
  haus.text = function () { return zahlText(haus.breite, 2) + ' × ' + zahlText(haus.laenge, 2) + NBSP + 'm, ' + zahlText(haus.neigung, 0) + '°'; };

  mische(HW, {
    zollstock: zollstock, fuehrung: fuehrung, zahl: zahl, buehne: buehne, haus: haus, wahlen: wahlen, wahlBinden: wahlBinden,
    zahlText: zahlText, meter: meter, euro: euro, euroSpanne: euroSpanne, liesZahl: liesZahl, esc: esc, massLinie: massLinie,
    TEXT_OHNE3D: OHNE3D, TEXT_TIPP: TIPP
  });
})();
