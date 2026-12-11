/* handwerk-rahmen.js: gemeinsame Bausteine aller Stationen (Dädalus, Grundgerüst 08.12.2026).
   Lädt der Seitenkern (handwerk.js) als Paket „rahmen“ vor JEDEM Stations-Skript. Braucht kein three.js.
   Gestaltung kommt ausschließlich aus css/basis.css. Anleitung: karte/schnittstelle-rahmen.md

     HW.zollstock(el, o, beiAenderung)   Zollstock (dunkles Band, heller Griff), Minus/Plus, Zahlenfeld und echtem input type=range
     HW.wahlen(o), HW.wahlBinden(...)    Auswahl untereinander, „Meine Empfehlung“ als eigene Zeile fest an der Option
     HW.riss                             einheitliche technische Strichzeichnungen für die Auswahl (viewBox 120 x 80)
     HW.fuehrung(stationEl, plan)        Planer: Beispiel-Auswahl mit Preis, „Jetzt selbst planen“, dann Frage für Frage, Ende mit Blatt (P7, 11.12.)
     HW.kva, HW.kvaText, HW.brutto       Preis für den Endkunden: „Ungefährer Kostenvoranschlag“, ca., brutto, „inkl. MwSt.“ (P7, 11.12.)
     HW.termine, HW.zuletzt, HW.datum, HW.datumText, HW.eingangText, HW.datumFuellen   Daten passend zum heutigen Tag (P7, 11.12.)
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
     marke: Wert, an dem eine feine Mennige-Kerbe „Meine Empfehlung“ oben am Band steht (setzt HW.fuehrung bei mass-Fragen mit vorschlag selbst).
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
    // P5, 10.12. spät (Leon R5, Regel 2): Längen und Flächen = Name, große Zahl, Schieber (wie Schophuis). Minus/Plus nur noch,
    // wenn eine Station sie ausdrücklich will (o.schritte: true, oder o.knopf gesetzt, z. B. „Aufschneiden 1 von 7“). Stückzahlen: HW.zaehler.
    var schritte = o.schritte != null ? !!o.schritte : o.knopf != null;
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
    el.classList.toggle('hw-zoll-ohne-schritte', !schritte);
    el.innerHTML =
      '<div class="hw-zoll-kopf"><label class="hw-zoll-name" for="' + id + '-feld">' + esc(o.label || name) + '</label>' +
      '<span class="hw-zoll-feld"><input class="hw-zahlenfeld" id="' + id + '-feld" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" aria-describedby="' + id + '-bereich">' +
      (einheit ? '<span class="hw-zoll-einheit" aria-hidden="true">' + esc(einheit) + '</span>' : '') + '</span></div>' +
      '<button type="button" class="hw-zoll-schritt" data-hw-zoll="minus" aria-label="' + esc(name) + ' kleiner, minus ' + esc(text(knopf)) + '"' + (schritte ? '' : ' hidden') + '><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9h12"/></svg></button>' +
      '<input class="hw-zoll-range" type="range" min="' + min + '" max="' + max + '" step="' + schritt + '" aria-label="' + esc(name) + '" aria-describedby="' + id + '-bereich">' +
      '<div class="hw-zoll-band" aria-hidden="true"><div class="hw-zoll-gelb"><svg class="hw-zoll-teilung" focusable="false">' + striche + zahlen + '</svg></div>' +
      (o.marke != null && isFinite(+o.marke) ? '<span class="hw-zoll-marke" title="Meine Empfehlung" style="--hw-m:' + Math.min(1, Math.max(0, (+o.marke - min) / (max - min))).toFixed(5) + '"></span>' : '') +
      '<div class="hw-zoll-griff"></div></div>' +
      '<button type="button" class="hw-zoll-schritt" data-hw-zoll="plus" aria-label="' + esc(name) + ' größer, plus ' + esc(text(knopf)) + '"' + (schritte ? '' : ' hidden') + '><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9h12M9 3v12"/></svg></button>' +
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

  /* ================================================================== Zähler (P5, 10.12. spät, Leon R5/R6): Stückzahlen exakt mit Minus und Plus, Tippen erlaubt
     HW.zaehler(el, { name, label, min, max, wert, einheit, einheitEins }, beiAenderung) -> { setze(wert, still), wert(), el }
       name: Name links (wie beim Zollstock), große Zahl in der Mitte zwischen Minus und Plus, einheit dahinter („Stück“, einheitEins für 1).
       beiAenderung(wert, { fertig: true, quelle }) bei jedem Klick und nach dem Tippen. */
  function stueckZaehler(el, o, beiAenderung) {
    o = o || {};
    var min = o.min != null ? +o.min : 0, max = o.max != null ? +o.max : 99, name = o.name || 'Anzahl', id = neueId('zaehl'), wert = NaN;
    function einheit(w) { return w === 1 && o.einheitEins ? o.einheitEins : (o.einheit || ''); }
    el.classList.add('hw-zaehler');
    el.innerHTML = '<label class="hw-zoll-name hw-zaehler-name" for="' + id + '">' + esc(o.label || name) + '</label>' +
      '<span class="hw-zaehler-feld">' +
      '<button type="button" class="hw-zaehler-knopf" data-hw-zaehler="minus"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9h12"/></svg><span class="hw-nurvorlesen">' + esc(name) + ' eins weniger</span></button>' +
      '<input class="hw-zaehler-zahl" id="' + id + '" type="text" inputmode="numeric" autocomplete="off" spellcheck="false">' +
      '<span class="hw-zaehler-einheit" aria-hidden="true"></span>' +
      '<button type="button" class="hw-zaehler-knopf" data-hw-zaehler="plus"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9h12M9 3v12"/></svg><span class="hw-nurvorlesen">' + esc(name) + ' eins mehr</span></button>' +
      '</span>';
    var feld = el.querySelector('input'), ein = el.querySelector('.hw-zaehler-einheit'), minus = el.querySelector('[data-hw-zaehler="minus"]'), plus = el.querySelector('[data-hw-zaehler="plus"]');
    function setze(w, still, quelle) {
      w = Math.round(+w); if (!isFinite(w)) { feld.value = isFinite(wert) ? String(wert) : ''; return wert; }
      w = Math.min(max, Math.max(min, w));
      var anders = w !== wert; wert = w;
      if (document.activeElement !== feld || quelle !== 'feld') feld.value = String(w);
      ein.textContent = einheit(w);
      feld.setAttribute('aria-valuetext', w + ' ' + einheit(w));
      minus.disabled = w <= min; plus.disabled = w >= max;
      if (!still && anders && beiAenderung) beiAenderung(w, { fertig: true, quelle: quelle || 'code' });
      return w;
    }
    minus.addEventListener('click', function () { setze(wert - 1, false, 'knopf'); });
    plus.addEventListener('click', function () { setze(wert + 1, false, 'knopf'); });
    feld.addEventListener('input', function () { var x = liesZahl(feld.value); if (isFinite(x) && x >= min) setze(x, false, 'feld'); });
    feld.addEventListener('change', function () { setze(liesZahl(feld.value), false, 'feld'); feld.value = String(wert); });
    feld.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowUp') { e.preventDefault(); setze(wert + 1, false, 'tasten'); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); setze(wert - 1, false, 'tasten'); }
      else if (e.key === 'Enter') { e.preventDefault(); setze(liesZahl(feld.value), false, 'feld'); feld.value = String(wert); }
    });
    feld.addEventListener('blur', function () { feld.value = String(wert); });
    setze(o.wert != null ? o.wert : min, true);
    return { el: el, wert: function () { return wert; }, setze: function (w, still) { return setze(w, still !== false, 'code'); } };
  }

  /* ================================================================== Offene Antwort (P5, 10.12. spät, Leon R2, Regel 3): typische Werte als Knöpfe,
     „Ich möchte beraten werden“ und ein Freitextfeld.
     HW.typisch(el, { name, optionen: ['30 × 60 cm', …] oder [{ wert, text }], beraten: true, frei: true, platzhalter, wert, kopf }, beiAenderung)
       -> { setze(wert, still), wert(), el }
       Wert ist IMMER ein Text: der Text des getippten Knopfs, HW.BERATEN („Ich möchte beraten werden“) oder das Eingetippte ('' = nichts).
       beiAenderung(wert, { fertig }) fertig = false während des Tippens. */
  var BERATEN = 'Ich möchte beraten werden';
  function typisch(el, o, beiAenderung) {
    o = o || {};
    var liste = (o.optionen || []).map(function (x) { return typeof x === 'object' ? x : { wert: x, text: x }; });
    var mitBeraten = o.beraten !== false, mitFrei = o.frei !== false, id = neueId('typ'), wert = '';
    el.classList.add('hw-typ');
    el.innerHTML = '<div class="hw-typ-knoepfe" role="group"' + (o.kopf ? ' aria-labelledby="' + esc(o.kopf) + '"' : ' aria-label="' + esc(o.name || 'Antwort') + '"') + '>' +
      liste.map(function (x, i) { return '<button type="button" class="hw-typ-knopf" data-hw-typ="' + i + '" aria-pressed="false">' + esc(x.text) + '</button>'; }).join('') +
      (mitBeraten ? '<button type="button" class="hw-typ-knopf hw-typ-beraten" data-hw-typ="beraten" aria-pressed="false">' + esc(BERATEN) + '</button>' : '') + '</div>' +
      (mitFrei ? '<label class="hw-typ-frei"><span class="hw-nurvorlesen">' + esc(o.name ? o.name + ' in eigenen Worten' : 'In eigenen Worten') + '</span>' +
        '<input type="text" id="' + id + '" autocomplete="off" placeholder="' + esc(o.platzhalter || 'Oder in eigenen Worten …') + '"></label>' : '');
    var feld = el.querySelector('.hw-typ-frei input');
    function textVon(k) { return k === 'beraten' ? BERATEN : (liste[+k] ? liste[+k].text : ''); }
    function zeige() {
      Array.prototype.forEach.call(el.querySelectorAll('[data-hw-typ]'), function (b) { b.setAttribute('aria-pressed', String(textVon(b.getAttribute('data-hw-typ')) === wert && wert !== '')); });
      var istKnopf = wert === BERATEN || liste.some(function (x) { return x.text === wert; });
      if (feld && document.activeElement !== feld) feld.value = istKnopf ? '' : wert;
      el.classList.toggle('hw-typ-eigen', !!wert && !istKnopf);
    }
    function setze(w, still, fertig) {
      w = w == null ? '' : String(w);
      var anders = w !== wert; wert = w; zeige();
      if (!still && anders && beiAenderung) beiAenderung(wert, { fertig: fertig !== false });
      return wert;
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-hw-typ]'); if (!b || !el.contains(b)) return;
      if (feld) feld.value = '';
      setze(textVon(b.getAttribute('data-hw-typ')), false, true);
    });
    if (feld) {
      feld.addEventListener('input', function () { setze(feld.value.trim(), false, false); });
      feld.addEventListener('change', function () { var t = feld.value.trim(); wert = null; setze(t, false, true); });
    }
    setze(o.wert, true);
    return { el: el, wert: function () { return wert; }, setze: function (w, still) { return setze(w, still !== false, true); } };
  }

  /* ================================================================== Große Zahl
     HW.zahl(el) -> { zeige(wert, einheitText, nachkomma, vorsatz), leer() }. Zahlen zählen in 300 ms hoch (bei Bewegung aus sofort).
     vorsatz: kleiner Text vor der Zahl, z. B. 'ca.' beim Preis (P7, 11.12.).
     wert darf auch fertiger Text sein ('3,00 × 6,00'), dann ohne Zählen. */
  function zahl(el) {
    el.classList.add('hw-zahl');
    el.innerHTML = '<span class="hw-zahl-zeile"><span class="hw-zahl-vor" hidden></span><span class="hw-zahl-wert"></span> <span class="hw-zahl-einheit"></span></span><span class="hw-mass" aria-hidden="true"></span>';
    var w = el.querySelector('.hw-zahl-wert'), e = el.querySelector('.hw-zahl-einheit'), v = el.querySelector('.hw-zahl-vor'), jetzt = null, raf = 0;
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
    function zeige(wert, einheitText, nk, vorsatz) {
      el.hidden = false;
      e.textContent = einheitText || '';
      v.textContent = vorsatz || ''; v.hidden = !vorsatz;
      var nk2 = nk == null ? (typeof wert === 'number' && Math.round(wert) !== wert ? 2 : 0) : nk;
      melde((vorsatz ? vorsatz + ' ' : '') + (typeof wert === 'number' && isFinite(wert) ? zahlText(wert, nk2) : (wert == null ? '' : String(wert))) + ' ' + (einheitText || ''));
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
    return { el: el, zeige: zeige, leer: function () { el.hidden = true; w.textContent = ''; e.textContent = ''; v.textContent = ''; v.hidden = true; jetzt = null; },
      /* Preis für den Endkunden auf der großen Zahl: ca. 1.750 € inkl. MwSt. (netto oder [von, bis]) */
      preis: function (netto) { zeige(brutto(netto), '€ inkl. MwSt.', 0, 'ca.'); } };
  }

  /* ================================================================== Auswahl (auch frei nutzbar, z. B. in art:'frei' oder eigenen Pulten)
     HW.wahlen({ optionen: [ { wert, text, info, grund, bild } ], wert, vorschlag, begruendung, kopf, zwei, name, eigen, mehr }) -> HTML
       Jede Option ist eine ganze anklickbare Zeile (label mit unsichtbarem Radio, bei mehr: Kästchen, über der ganzen Fläche).
       Optionen stehen untereinander. Mit Zeichnung (bild, am besten mit HW.riss gebaut) steht sie links in einem feinen Rahmen (3:2).
       „Meine Empfehlung“ steht GENAU EINMAL als eigene Zeile über dem Namen der empfohlenen Option (wert === vorschlag),
       ihre positive Begründung (o.grund, sonst begruendung) darunter. Wählt man etwas anderes, bleibt beides dort stehen.
       info: kurzer Satz unter jeder Option (optional). kopf: id der Überschrift (aria-labelledby). zwei: zwei gleich hohe Kacheln nebeneinander (Ja/Nein).
       mehr: mehrere ankreuzbar; wert ist dann ein Array der gewählten Werte, vorschlag darf ein Array sein.
     HW.wahlBinden(el, optionen, beiWahl) -> { setze(wert) }  schaltet .hw-wahl-an um und ruft beiWahl(wert, option) (bei mehr: Array).
       Für Gruppen außerhalb von HW.fuehrung (innerhalb einer Führungsfrage: Gruppe mit eigen: true kennzeichnen). */
  function istIn(w, liste) { return Array.isArray(liste) ? liste.indexOf(w) >= 0 : liste === w; }
  function wahlen(o) {
    o = o || {};
    var nm = o.name || neueId('wahl'), liste = o.optionen || [], mehr = !!o.mehr, typ = mehr ? 'checkbox' : 'radio';
    var mitBild = liste.some(function (op) { return !!op.bild; });
    var s = '<div class="hw-wahlen' + (o.zwei ? ' hw-wahlen-zwei' : '') + (mitBild ? ' hw-wahlen-bild' : '') + (mehr ? ' hw-wahlen-mehr' : '') + '" role="' + (mehr ? 'group' : 'radiogroup') + '"' +
      (o.kopf ? ' aria-labelledby="' + esc(o.kopf) + '"' : '') + (o.eigen ? ' data-hw-eigen' : '') + '>';
    liste.forEach(function (op, k) {
      var an = mehr ? istIn(op.wert, o.wert || []) : (o.wert !== undefined && o.wert !== null && o.wert === op.wert);
      var vor = o.vorschlag != null && (mehr ? istIn(op.wert, o.vorschlag) : o.vorschlag === op.wert);
      var grund = vor ? (op.grund || o.begruendung || '') : '';
      s += '<label class="hw-wahl' + (an ? ' hw-wahl-an' : '') + (vor ? ' hw-wahl-mitvorschlag' : '') + '"><input type="' + typ + '" name="' + esc(nm) + '" value="' + k + '"' + (an ? ' checked' : '') + '>' +
        (mitBild ? '<span class="hw-wahl-bild" aria-hidden="true">' + (op.bild || '') + '</span>' : (mehr ? '' : '<span class="hw-wahl-punkt" aria-hidden="true"></span>')) +
        '<span class="hw-wahl-text">' +
        (vor ? '<span class="hw-wahl-empf">Meine Empfehlung</span>' : '') +
        '<span class="hw-wahl-name">' + (mehr ? '<span class="hw-wahl-haken" aria-hidden="true"></span>' : '') + esc(op.text) + '</span>' +
        (op.info ? '<span class="hw-wahl-info">' + esc(op.info) + '</span>' : '') +
        (grund ? '<span class="hw-wahl-grund">' + esc(grund) + '</span>' : '') +
        '</span></label>';
    });
    return s + '</div>';
  }
  function wahlWert(el, liste, r) {
    if (r.type !== 'checkbox') { var op = liste[+r.value]; return op ? op.wert : null; }
    var w = [];
    Array.prototype.forEach.call(el.querySelectorAll('.hw-wahl input[type="checkbox"]'), function (x) { var o2 = liste[+x.value]; if (x.checked && o2) w.push(o2.wert); });
    return w;
  }
  function wahlAn(el) { Array.prototype.forEach.call(el.querySelectorAll('.hw-wahl'), function (l) { var i = l.querySelector('input'); l.classList.toggle('hw-wahl-an', !!i && i.checked); }); }
  function wahlBinden(el, liste, beiWahl) {
    el.addEventListener('change', function (e) {
      var r = e.target; if (r.type !== 'radio' && r.type !== 'checkbox') return; e.stopPropagation();
      var op = liste[+r.value]; if (!op) return;
      wahlAn(el); if (beiWahl) beiWahl(wahlWert(el, liste, r), op);
    });
    el.addEventListener('focusin', function (e) { if ((e.target.type === 'radio' || e.target.type === 'checkbox') && e.target.matches(':focus-visible')) { var l = e.target.closest('.hw-wahl'); if (l) l.classList.add('hw-wahl-fokus'); } });
    el.addEventListener('focusout', function (e) { if (e.target.type === 'radio' || e.target.type === 'checkbox') { var l = e.target.closest('.hw-wahl'); if (l) l.classList.remove('hw-wahl-fokus'); } });
    return {
      setze: function (w) {
        Array.prototype.forEach.call(el.querySelectorAll('.hw-wahl input'), function (x) { var op = liste[+x.value]; x.checked = !!op && (x.type === 'checkbox' ? istIn(op.wert, w || []) : op.wert === w); });
        wahlAn(el);
      }
    };
  }

  /* ================================================================== Zeichnungen für die Auswahl (technische Strichzeichnung)
     Einheitlich für alle Planer: viewBox 0 0 120 80, Striche immer gleich dick (vector-effect, CSS in basis.css), Klassen:
       (ohne)  Kante, 1,25 px          .d  dünn: Schraffur, Fugen, Holzmaserung     .v  verdeckt oder Achse (gestrichelt)
       .m      Mennige: nur das Wesentliche (Öffnungsrichtung, Griff, das Gefragte)  .f  deckende Fläche (verdeckt, was dahinter liegt)
       .t      kleine volle Fläche (Griff, Schraube)  .ms Maßlinie fein  text.z  kleine Maßzahl
     HW.riss.svg(inhalt, titel)            -> '<svg class="hw-riss" …>'
     HW.riss.p(punkte, zu, klasse)          -> '<path d="M…L…[Z]" class="…"/>' (punkte: [[x,y], …])
     HW.riss.sch(punkte, abstand, winkel, klasse) -> Schraffur in einem KONVEXEN Vieleck (winkel in Grad, 45 = steigend)
     HW.riss.iso(ox, oy, s)                -> fn(x, y, z) -> [px, py]  isometrisch (x nach rechts vorn, y nach links vorn, z hoch)
     HW.riss.r(x, y, w, h, klasse)         -> Rechteck als path */
  var riss = (function () {
    function f(x) { return (Math.round(x * 100) / 100).toString(); }
    function p(pk, zu, kl) { return '<path' + (kl ? ' class="' + kl + '"' : '') + ' d="M' + pk.map(function (q) { return f(q[0]) + ' ' + f(q[1]); }).join('L') + (zu ? 'Z' : '') + '"/>'; }
    function r(x, y, w, h, kl) { return p([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], true, kl); }
    function sch(pk, abstand, winkel, kl) {
      var w = (winkel == null ? 45 : winkel) * Math.PI / 180, dx = Math.cos(w), dy = -Math.sin(w), nx = -dy, ny = dx;
      var proj = pk.map(function (q) { return q[0] * nx + q[1] * ny; }), lo = Math.min.apply(null, proj), hi = Math.max.apply(null, proj), d = '';
      for (var c = lo + abstand / 2; c < hi; c += abstand) {
        var tt = [];
        for (var i = 0; i < pk.length; i++) {
          var a = pk[i], b = pk[(i + 1) % pk.length], pa = proj[i] - c, pb = proj[(i + 1) % pk.length] - c;
          if ((pa <= 0 && pb > 0) || (pa > 0 && pb <= 0)) { var t = pa / (pa - pb); tt.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
        }
        if (tt.length >= 2) d += 'M' + f(tt[0][0]) + ' ' + f(tt[0][1]) + 'L' + f(tt[1][0]) + ' ' + f(tt[1][1]);
      }
      return d ? '<path class="' + (kl || 'd') + '" d="' + d + '"/>' : '';
    }
    function iso(ox, oy, s) {
      var c = Math.cos(Math.PI / 6) * s, h = Math.sin(Math.PI / 6) * s;
      return function (x, y, z) { return [ox + (x - y) * c, oy + (x + y) * h - z * s]; };
    }
    function svg(inhalt, titel) { return '<svg class="hw-riss" viewBox="0 0 120 80" focusable="false"' + (titel ? ' role="img" aria-label="' + esc(titel) + '"' : '') + '>' + inhalt + '</svg>'; }
    return { svg: svg, p: p, r: r, sch: sch, iso: iso, f: f };
  })();

  /* ================================================================== Zeichnungen der Auswahl (P2, 10.12.): HW.riss.bild.<name>(…) -> SVG
     Fachlich gezeichnet, Ansicht oder Schnitt je nach Sache, Schnittkanten und das Gefragte in Mennige. Fensterzeichen nach DIN 1356-1:
     die Linien laufen von der Bandseite zur Griffseite (Spitze zeigt zum Griff). Dämmstoff als Wellenlinie, Holz im Schnitt mit Jahresringen. */
  riss.bild = (function (R) {
    var P = R.p, RE = R.r, SCH = R.sch, S = R.svg, f = R.f;
    function L(x1, y1, x2, y2, k) { return '<path' + (k ? ' class="' + k + '"' : '') + ' d="M' + f(x1) + ' ' + f(y1) + 'L' + f(x2) + ' ' + f(y2) + '"/>'; }
    function D(d, k) { return '<path' + (k ? ' class="' + k + '"' : '') + ' d="' + d + '"/>'; }
    function K(x, y, r, k) { return '<circle' + (k ? ' class="' + k + '"' : '') + ' cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '"/>'; }
    function T(x, y, t, a) { return '<text x="' + f(x) + '" y="' + f(y) + '"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + esc(t) + '</text>'; }
    /* Ausschnitt mit Rahmen: Inhalt in eigenen Koordinaten 0..w, 0..h, wird am Rand abgeschnitten */
    function aus(x, y, w, h, inhalt, ohneRand) { return '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" class="hw-riss-aus">' + inhalt + '</svg>' + (ohneRand ? '' : RE(x, y, w, h)); }
    /* Axonometrie: Ursprung, Achsen als Bildschirm-Vektoren */
    function axo(ox, oy, ex, ey, ez) { return function (x, y, z) { return [ox + x * ex[0] + y * ey[0] + z * ez[0], oy + x * ex[1] + y * ey[1] + z * ez[1]]; }; }
    function mass(x1, y1, x2, y2, t, seite) {   // Maßlinie mit Endstrichen und Zahl
      var senk = Math.abs(x1 - x2) < 0.01, s = '';
      s += L(x1, y1, x2, y2, 'ms');
      s += senk ? L(x1 - 2, y1, x1 + 2, y1, 'ms') + L(x2 - 2, y2, x2 + 2, y2, 'ms') : L(x1, y1 - 2, x1, y1 + 2, 'ms') + L(x2, y2 - 2, x2, y2 + 2, 'ms');
      if (t) s += senk ? T(x1 + (seite || 3.5), (y1 + y2) / 2 + 2.4, t) : T((x1 + x2) / 2, y1 + (seite || -2.6), t, 'middle');
      return s;
    }
    function welle(x0, x1, y0, y1, n) {   // Dämmstoff-Zeichen: Wellenlinie zwischen y0 und y1
      var d = 'M' + f(x0) + ' ' + f(y1), st = (x1 - x0) / n, h = y1 - y0;
      for (var i = 0; i < n; i++) { var a = x0 + i * st; d += 'C' + f(a + st * 0.1) + ' ' + f(y1 - h * 1.25) + ' ' + f(a + st * 0.4) + ' ' + f(y1 - h * 1.25) + ' ' + f(a + st * 0.5) + ' ' + f(y0 + h / 2) + 'S' + f(a + st * 0.9) + ' ' + f(y0 + h * 1.25) + ' ' + f(a + st) + ' ' + f(y1); }
      return D(d, 'd');
    }
    function holzKreuz(x, y, w, h) { return RE(x, y, w, h) + L(x, y, x + w, y + h, 'd') + L(x + w, y, x, y + h, 'd'); }   // Kantholz im Schnitt
    function ringe(cx, cy, r0, n, st) { var s = ''; for (var i = 0; i < n; i++) s += K(cx, cy, r0 + i * st, 'd'); return s; }

    /* ---------------------------------------------------------------- Dachhaut als Platte in Schrägansicht: Profil vorn (Schnitt, Mennige), Tiefe nach hinten */
    function platte(profil, tiefe, extra) {
      var dx = 15, dy = -11, hinten = profil.map(function (q) { return [q[0] + dx, q[1] + dy]; }), s = '';
      s += P(hinten, false, 'd');
      profil.forEach(function (q, i) { if (i === 0 || i === profil.length - 1 || q.knick) s += L(q[0], q[1], q[0] + dx, q[1] + dy, 'd'); });
      s += extra || '';
      s += P(profil, false, 'm');
      return s;
    }
    function pk(x, y, knick) { var q = [x, y]; q.knick = knick; return q; }
    function trapez() {
      var p = [], x = 8;
      p.push(pk(x, 52, true));
      for (var i = 0; i < 4; i++) { p.push(pk(x + 8, 52, true), pk(x + 11, 42, true), pk(x + 18, 42, true), pk(x + 21, 52, true)); x += 21; }
      p.push(pk(x + 6, 52, true));
      // Pfette darunter im Schnitt
      return S(platte(p) + holzKreuz(40, 54, 14, 18) + L(6, 72, 112, 72, 'd'), 'Trapezblech, Schnitt durch das Profil');
    }
    function stehfalz() {
      var p = [pk(8, 50, true)], x = 8;
      for (var i = 0; i < 3; i++) { x += 26; p.push(pk(x - 1.6, 50, true), pk(x - 1.6, 40, true), pk(x + 1.6, 40, true), pk(x + 1.6, 50, true)); }
      p.push(pk(102, 50, true));
      var schalung = RE(8, 51, 94, 5) + SCH([[8, 51], [102, 51], [102, 56], [8, 56]], 3.2, 30);
      return S(platte(p, 0, '') + schalung + holzKreuz(40, 57, 14, 15) + L(6, 72, 112, 72, 'd'), 'Stehfalzblech auf Schalung, Schnitt');
    }
    function gruendach() {
      // Schichten im Schnitt: Schalung, Dachbahn (Mennige), Dränschicht, Substrat, Pflanzen
      var s = '', x0 = 8, x1 = 104;
      s += RE(x0, 56, x1 - x0, 6) + SCH([[x0, 56], [x1, 56], [x1, 62], [x0, 62]], 3.2, 30);
      s += L(x0, 54.6, x1, 54.6, 'm');
      var z = 'M' + x0 + ' 53'; for (var x = x0; x < x1; x += 4) z += 'L' + (x + 2) + ' 49.5L' + (x + 4) + ' 53'; s += D(z, 'd');
      s += L(x0, 48.5, x1, 48.5) + L(x0, 40, x1, 40, 'd');
      for (var i = 0; i < 26; i++) { var px = x0 + 2 + (i * 37) % (x1 - x0 - 4), py = 42 + (i * 13) % 6; s += K(px, py, 0.5, 't'); }
      [14, 30, 47, 63, 80, 96].forEach(function (px, j) {
        var h = 6 + (j % 3) * 2;
        s += D('M' + px + ' 40c-1-' + h * 0.5 + ' -3-' + h * 0.8 + ' -5-' + h + 'M' + px + ' 40c0-' + h * 0.6 + ' 1-' + h * 0.9 + ' 2-' + h + 'M' + px + ' 40c1-' + h * 0.4 + ' 3-' + h * 0.7 + ' 5-' + h * 0.8);
      });
      s += holzKreuz(40, 63, 14, 11);
      return S(s, 'Dachbahn mit Begrünung, Schnitt durch die Schichten');
    }

    /* ---------------------------------------------------------------- Bauten in Axonometrie (Bausatz Seite 2) */
    function terrassendach() {
      var A = axo(34, 44, [9, 2.6], [-5.2, 3.4], [0, -9]), s = '';
      function a(x, y, z) { return A(x, y, z); }
      // Hauswand hinten (y = 0) mit Mauerwerks-Schraffur
      var w = [a(0, 0, 0), a(6.2, 0, 0), a(6.2, 0, 4.2), a(0, 0, 4.2)];
      s += P(w, true, 'f') + SCH(w, 4, 20);
      // Dach: von der Wand (z 3,2) zur Pfette vorn (z 2,7), 3 m tief
      var d = [a(0.4, 0, 3.2), a(5.8, 0, 3.2), a(5.8, 3.3, 2.75), a(0.4, 3.3, 2.75)];
      // Pfosten und Pfette
      [0.7, 5.5].forEach(function (x) { s += P([a(x, 3, 0), a(x, 3, 2.6)], false) + P([a(x + 0.14, 3, 0), a(x + 0.14, 3, 2.6)], false); });
      s += P([a(0.4, 3, 2.6), a(5.8, 3, 2.6), a(5.8, 3, 2.75), a(0.4, 3, 2.75)], true, 'f');
      s += P(d, true, 'f');
      for (var i = 0; i <= 6; i++) { var x = 0.4 + i * 0.9; s += P([a(x, 0, 3.2), a(x, 3.3, 2.75)], false, i === 0 || i === 6 ? '' : 'd'); }
      s += P(d, true, 'm');
      s += P([a(-0.4, 4.2, 0), a(6.6, 4.2, 0)], false, 'd') + P([a(-0.4, 0, 0), a(-0.4, 4.2, 0)], false, 'd');
      return S(s, 'Terrassendach an der Hauswand');
    }
    function gartenhaus() {
      var A = axo(34, 50, [9.5, 3.2], [-7, 4.4], [0, -10]), s = '';
      var B = 4, T = 3, H = 2.2, F = 3.3, j;
      // Dach hinten (oben als Streifen sichtbar), Giebel rechts, Längswand vorn mit Tür, Dach vorn
      s += P([A(-0.2, -0.2, H - 0.1), A(B + 0.2, -0.2, H - 0.1), A(B + 0.2, T / 2, F + 0.05), A(-0.2, T / 2, F + 0.05)], true, 'f');
      var giebel = [A(B, 0, 0), A(B, T, 0), A(B, T, H), A(B, T / 2, F), A(B, 0, H)];
      s += P(giebel, true, 'f');
      for (j = 1; j < 8; j++) { var yy = j * T / 8, zt = yy <= T / 2 ? H + (F - H) * yy / (T / 2) : H + (F - H) * (T - yy) / (T / 2); s += P([A(B, yy, 0.05), A(B, yy, zt - 0.08)], false, 'd'); }
      s += P([A(0, T, 0), A(B, T, 0), A(B, T, H), A(0, T, H)], true, 'f');
      for (j = 1; j < 10; j++) s += P([A(j * B / 10, T, 0.05), A(j * B / 10, T, H - 0.05)], false, 'd');
      var tuer = [A(1.4, T, 0), A(1.4, T, 1.95), A(2.4, T, 1.95), A(2.4, T, 0)];
      s += P(tuer, true, 'f') + P(tuer, false, 'm') + P([A(2.25, T, 0.95), A(2.25, T, 1.08)], false, 'm');
      var vorn = [A(-0.2, T + 0.2, H - 0.1), A(B + 0.2, T + 0.2, H - 0.1), A(B + 0.2, T / 2, F + 0.05), A(-0.2, T / 2, F + 0.05)];
      s += P(vorn, true, 'f');
      for (j = 1; j < 4; j++) { var t = T + 0.2 - j * (T / 2 + 0.2) / 4, z = H - 0.1 + j * (F - H + 0.15) / 4; s += P([A(-0.2, t, z), A(B + 0.2, t, z)], false, 'd'); }
      s += P([A(-0.3, T + 0.7, 0), A(B + 0.6, T + 0.7, 0)], false, 'd');
      return S(s, 'Gartenhaus mit Satteldach und Tür');
    }

    /* ---------------------------------------------------------------- Dachgauben (Axonometrie auf einer Dachfläche) */
    function gaube(form) {
      var A = axo(18, 44, [20, 2], [-4.4, 4.2], [0, -12]), s = '';
      // Dachfläche: Traufe vorn (y = 3,2), First hinten (y = 0), Neigung 42°
      var tn = 0.9, Y = 3.2, X = 4.2;
      function dz(y) { return (Y - y) * tn; }
      var dach = [A(0, Y, 0), A(X, Y, 0), A(X, 0, dz(0)), A(0, 0, dz(0))];
      s += P(dach, true, 'f');
      for (var r = 1; r < 9; r++) { var y = Y - r * Y / 9; s += P([A(0, y, dz(y)), A(X, y, dz(y))], false, 'd'); }
      var x0 = 1.3, x1 = 2.9, yf = 2.0, zf = dz(yf), hf = 1.25, zo = zf + hf, xm = (x0 + x1) / 2;
      var front = [A(x0, yf, zf), A(x1, yf, zf), A(x1, yf, zo), A(x0, yf, zo)];
      if (form === 'schlepp') {
        var ts = 0.27, yb = (Y * tn - zo - ts * yf) / (tn - ts), zb = dz(yb);
        s += P([A(x1, yf, zf), A(x1, yf, zo), A(x1, yb, zb)], true, 'f');
        s += P([A(x0 - 0.1, yf + 0.12, zo + 0.04), A(x1 + 0.1, yf + 0.12, zo + 0.04), A(x1 + 0.1, yb, zb), A(x0 - 0.1, yb, zb)], true, 'f');
        s += P([A(x0 - 0.1, yf + 0.12, zo + 0.04), A(x1 + 0.1, yf + 0.12, zo + 0.04), A(x1 + 0.1, yb, zb), A(x0 - 0.1, yb, zb)], true, 'm');
      } else if (form === 'flach') {
        var yb2 = Y - (zo + 0.12) / tn;
        s += P([A(x1, yf, zf), A(x1, yf, zo), A(x1, yb2, zo)], true, 'f');
        s += P([A(x0 - 0.1, yf + 0.12, zo), A(x1 + 0.1, yf + 0.12, zo), A(x1 + 0.1, yf + 0.12, zo + 0.14), A(x0 - 0.1, yf + 0.12, zo + 0.14)], true, 'f');
        s += P([A(x0 - 0.1, yf + 0.12, zo + 0.14), A(x1 + 0.1, yf + 0.12, zo + 0.14), A(x1 + 0.1, yb2, zo + 0.14), A(x0 - 0.1, yb2, zo + 0.14)], true, 'f');
        s += P([A(x0 - 0.1, yf + 0.12, zo + 0.14), A(x1 + 0.1, yf + 0.12, zo + 0.14), A(x1 + 0.1, yb2, zo + 0.14), A(x0 - 0.1, yb2, zo + 0.14)], true, 'm');
      } else {
        var zg = zo + (x1 - x0) / 2 * tn, yr = Y - zg / tn, ye = Y - zo / tn;
        s += P([A(x0 - 0.1, yf + 0.12, zo - 0.05), A(xm, yf + 0.12, zg), A(xm, yr, zg), A(x0, ye, zo)], true, 'f');
        s += P([A(x1, yf, zf), A(x1, yf, zo), A(x1, ye, zo)], true, 'f');
        s += P([A(x1 + 0.1, yf + 0.12, zo - 0.05), A(xm, yf + 0.12, zg), A(xm, yr, zg), A(x1, ye, zo)], true, 'f');
        s += P([A(x1 + 0.1, yf + 0.12, zo - 0.05), A(xm, yf + 0.12, zg), A(xm, yr, zg), A(x1, ye, zo)], true, 'm');
        s += P([A(x0, yf, zo), A(xm, yf, zg), A(x1, yf, zo)], true, 'f');
        s += P([A(x0 - 0.1, yf + 0.12, zo - 0.05), A(xm, yf + 0.12, zg), A(x1 + 0.1, yf + 0.12, zo - 0.05)], false, 'm');
      }
      s += P(front, true, 'f');
      // Fenster in der Front (zwei Flügel)
      var fx0 = x0 + 0.25, fx1 = x1 - 0.25, fz0 = zf + 0.3, fz1 = zo - 0.18;
      s += P([A(fx0, yf, fz0), A(fx1, yf, fz0), A(fx1, yf, fz1), A(fx0, yf, fz1)], true) + P([A(xm, yf, fz0), A(xm, yf, fz1)], false, 'd');
      return s;
    }
    function gaubeBild(form) { return S(gaube(form), form === 'schlepp' ? 'Schleppgaube' : form === 'sattel' ? 'Satteldachgaube' : 'Flachdachgaube'); }

    /* ---------------------------------------------------------------- Fenster in der Ansicht von innen (DIN 1356-1) */
    function dreh(x0, y0, x1, y1, band) {   // band 'l' oder 'r': Linien von den Ecken der Bandseite zur Mitte der Griffseite
      var my = (y0 + y1) / 2;
      return band === 'l' ? P([[x0, y0], [x1, my], [x0, y1]], false, 'm') : P([[x1, y0], [x0, my], [x1, y1]], false, 'm');
    }
    function kipp(x0, y0, x1, y1) { return P([[x0, y1], [(x0 + x1) / 2, y0], [x1, y1]], false, 'm'); }   // Band unten, Griff oben
    function klapp(x0, y0, x1, y1) { return P([[x0, y0], [(x0 + x1) / 2, y1], [x1, y0]], false, 'm'); }  // Band oben, Griff unten
    function griffSeite(x, y, quer) { return quer ? RE(x - 3.2, y - 0.9, 6.4, 1.8, 't') : RE(x - 0.9, y - 3.2, 1.8, 6.4, 't'); }
    function fluegel(x0, y0, x1, y1) { return RE(x0, y0, x1 - x0, y1 - y0) + RE(x0 + 2.4, y0 + 2.4, x1 - x0 - 4.8, y1 - y0 - 4.8, 'd'); }
    function rahmen(x0, y0, x1, y1) { return RE(x0, y0, x1 - x0, y1 - y0) + RE(x0 + 2.2, y0 + 2.2, x1 - x0 - 4.4, y1 - y0 - 4.4); }
    function wandLaibung(x0, y0, x1, y1) {   // feine Laibung und Fensterbank, damit das Fenster in der Wand sitzt
      return L(x0 - 6, y1 + 2.5, x1 + 6, y1 + 2.5, 'd') + L(x0 - 6, y1 + 4.5, x1 + 6, y1 + 4.5, 'd') + L(x0 - 6, y1 + 2.5, x0 - 6, y1 + 4.5, 'd') + L(x1 + 6, y1 + 2.5, x1 + 6, y1 + 4.5, 'd');
    }
    function fensterTeilung(art) {
      var s = '';
      if (art === 'eins') {
        var a = 42, b = 78, o = 8, u = 70;
        s += rahmen(a, o, b, u) + fluegel(a + 3, o + 3, b - 3, u - 3);
        s += P([[a + 5.4, o + 5.4], [b - 5.4, (o + u) / 2], [a + 5.4, u - 5.4]], false, 'd') + P([[a + 5.4, u - 5.4], [(a + b) / 2, o + 5.4], [b - 5.4, u - 5.4]], false, 'd');
        s += griffSeite(b - 4.2, (o + u) / 2) + wandLaibung(a, o, b, u);
      } else if (art === 'zwei') {
        var a2 = 26, b2 = 94, o2 = 8, u2 = 70, m = 60;
        s += rahmen(a2, o2, b2, u2) + fluegel(a2 + 3, o2 + 3, m, u2 - 3) + fluegel(m, o2 + 3, b2 - 3, u2 - 3);
        s += L(m, o2 + 3, m, u2 - 3, 'm') + L(m - 1.4, o2 + 3, m - 1.4, u2 - 3, 'm');
        s += P([[a2 + 5.4, o2 + 5.4], [m - 2.4, (o2 + u2) / 2], [a2 + 5.4, u2 - 5.4]], false, 'd');
        s += P([[b2 - 5.4, o2 + 5.4], [m + 2.4, (o2 + u2) / 2], [b2 - 5.4, u2 - 5.4]], false, 'd') + P([[m + 2.4, u2 - 5.4], [(m + b2 - 3) / 2, o2 + 5.4], [b2 - 5.4, u2 - 5.4]], false, 'd');
        s += griffSeite(m + 3.6, (o2 + u2) / 2) + wandLaibung(a2, o2, b2, u2);
      } else {
        var a3 = 26, b3 = 94, o3 = 6, u3 = 72, k = 25, m3 = 60;
        s += rahmen(a3, o3, b3, u3) + RE(a3 + 2.2, k - 1.2, b3 - a3 - 4.4, 2.4, 'm');
        s += fluegel(a3 + 3, o3 + 3, b3 - 3, k - 1.2) + P([[a3 + 5.4, k - 3.6], [(a3 + b3) / 2, o3 + 5.4], [b3 - 5.4, k - 3.6]], false, 'd') + griffSeite((a3 + b3) / 2, o3 + 4.4, true);
        s += fluegel(a3 + 3, k + 1.2, m3, u3 - 3) + fluegel(m3, k + 1.2, b3 - 3, u3 - 3) + L(m3, k + 1.2, m3, u3 - 3, 'm') + L(m3 - 1.4, k + 1.2, m3 - 1.4, u3 - 3, 'm');
        s += P([[a3 + 5.4, k + 3.6], [m3 - 2.4, (k + u3) / 2], [a3 + 5.4, u3 - 5.4]], false, 'd') + P([[b3 - 5.4, k + 3.6], [m3 + 2.4, (k + u3) / 2], [b3 - 5.4, u3 - 5.4]], false, 'd');
        s += griffSeite(m3 + 3.6, (k + u3) / 2) + wandLaibung(a3, o3, b3, u3);
      }
      return S(s, art === 'eins' ? 'Ein Flügel' : art === 'zwei' ? 'Zwei Flügel ohne Mittelpfosten' : 'Zwei Flügel mit Oberlicht');
    }
    function fensterArt(art) {
      var a = 42, b = 78, o = 8, u = 70, s = rahmen(a, o, b, u);
      if (art === 'fest') {
        s += RE(a + 4.4, o + 4.4, b - a - 8.8, u - o - 8.8, 'd') + L(a + 10, o + 22, a + 18, o + 14, 'd') + L(a + 10, o + 28, a + 24, o + 14, 'd');
      } else {
        s += fluegel(a + 3, o + 3, b - 3, u - 3);
        var x0 = a + 5.4, y0 = o + 5.4, x1 = b - 5.4, y1 = u - 5.4;
        if (art === 'dk') s += dreh(x0, y0, x1, y1, 'l') + kipp(x0, y0, x1, y1) + griffSeite(b - 4.2, (o + u) / 2);
        else s += kipp(x0, y0, x1, y1) + griffSeite((a + b) / 2, o + 4.4, true);
      }
      return S(s + wandLaibung(a, o, b, u), art === 'dk' ? 'Dreh-Kipp-Flügel' : art === 'k' ? 'Kippflügel' : 'Festverglasung');
    }
    /* Rahmenprofil im Schnitt (waagerecht durch Rahmen und Flügel): innen links, außen rechts */
    function profil(art) {
      var s = '', x0 = 30, x1 = 86, y0 = 26, y1 = 66;
      var umriss = [[x0, y1], [x0, y0 + 8], [x0 + 12, y0 + 8], [x0 + 12, y0], [x1 - 14, y0], [x1 - 14, y0 + 6], [x1, y0 + 6], [x1, y1]];
      // Glas (zwei Scheiben) steckt oben im Falz
      if (art === 'holz' || art === 'holzalu') {
        var xe = art === 'holzalu' ? x1 - 4 : x1;
        var u2 = umriss.map(function (q) { return [Math.min(q[0], xe), q[1]]; });
        s += aus(x0, y0, xe - x0, y1 - y0, ringe(-18, y1 - y0 + 20, 12, 9, 6.2), true);
        s += '<path class="f" style="stroke:none" d="M' + (x0 - 1) + ' ' + (y0 - 1) + 'H' + (x0 + 12) + 'V' + (y0 + 8) + 'H' + (x0 - 1) + 'ZM' + (x1 - 14) + ' ' + (y0 - 1) + 'H' + (xe + 1) + 'V' + (y0 + 6) + 'H' + (x1 - 14) + 'Z"/>';
        s += P(u2, true, 'm');
        s += L(x0 + 26, y0, x0 + 26, y1, 'd');
        if (art === 'holzalu') s += P([[x1 - 3, y0 + 4], [x1 + 1.5, y0 + 4], [x1 + 1.5, y1 + 2], [x1 - 3, y1 + 2]], false, 'm') + RE(x1 - 4.6, y0 + 16, 1.6, 4, 't') + RE(x1 - 4.6, y0 + 40, 1.6, 4, 't');
      } else {
        s += P(umriss, true, 'm');
        // Kammern
        s += P([[x0 + 3, y1 - 3], [x0 + 3, y0 + 11], [x1 - 3, y0 + 11], [x1 - 3, y1 - 3]], true, 'd');
        [x0 + 15, x0 + 30, x0 + 44].forEach(function (x) { s += L(x, y0 + 11, x, y1 - 3, 'd'); });
        s += L(x0 + 3, y0 + 30, x0 + 15, y0 + 30, 'd') + L(x0 + 44, y0 + 26, x1 - 3, y0 + 26, 'd');
        // Stahlverstärkung (U) in der mittleren Kammer
        var st = [[x0 + 18, y0 + 15], [x0 + 27, y0 + 15], [x0 + 27, y1 - 7], [x0 + 18, y1 - 7]];
        s += P(st, true) + SCH(st, 1.6, 45);
        if (art === 'kunststoffanthrazit') s += L(x1 + 1.2, y0 + 6, x1 + 1.2, y1, 'm') + L(x1 + 2.2, y0 + 6, x1 + 2.2, y1, 'm');
      }
      s += L(52, 6, 52, y0 + 6) + L(54, 6, 54, y0 + 6) + L(60, 6, 60, y0 + 6) + L(62, 6, 62, y0 + 6) + RE(54, y0 + 2, 6, 4, 'd');
      s += T(x0, 76, 'innen') + T(x1, 76, 'außen', 'end');
      return S(s, 'Rahmen im Schnitt');
    }
    /* Verglasung im Schnitt (senkrecht durch den Randverbund): innen links, außen rechts */
    function glas(art) {
      var s = '', y0 = 8, y1 = 60, n = art === 'zwei' ? 2 : 3, xs = n === 2 ? [46, 74] : [38, 60, 82];
      xs.forEach(function (x, i) {
        var dicke = art === 'schall' && i === n - 1 ? 5 : 2.4;
        s += RE(x - dicke / 2, y0, dicke, y1 - y0);
        if (art === 'schall' && i === n - 1) s += L(x, y0, x, y1, 'm');
      });
      for (var i = 0; i < n - 1; i++) {
        var a = xs[i] + 1.2, b = xs[i + 1] - (art === 'schall' && i === n - 2 ? 2.5 : 1.2);
        var ab = [[a + 1, y1 - 8], [b - 1, y1 - 8], [b - 1, y1 - 2], [a + 1, y1 - 2]];
        s += P(ab, true) + SCH(ab, 1.4, 45);
        s += P([[a, y1], [b, y1], [b, y1 + 5], [a, y1 + 5]], true, 'd') + SCH([[a, y1], [b, y1], [b, y1 + 5], [a, y1 + 5]], 2.2, -45);
      }
      s += T(xs[0] - 4, 76, 'innen', 'middle') + T(xs[n - 1] + 4, 76, 'außen', 'middle');
      if (art === 'schall') s += T(xs[n - 1] + 6, 20, 'VSG');
      return S(s, art === 'zwei' ? 'Zwei Scheiben im Schnitt' : art === 'drei' ? 'Drei Scheiben im Schnitt' : 'Drei Scheiben, außen Verbundglas');
    }
    /* Beschlag am Flügelfalz, Seitenansicht: Zapfen am Flügel, Schließteile am Rahmen */
    function beschlag(art) {
      var s = '', xr = 40, xf = 56;
      s += RE(xr - 10, 4, 10, 72) + SCH([[xr - 10, 4], [xr, 4], [xr, 76], [xr - 10, 76]], 4, 60);
      s += RE(xf, 4, 14, 72) + L(xf + 3, 4, xf + 3, 76, 'd');
      [16, 40, 64].forEach(function (y) {
        if (art === 'rc2') {
          s += D('M' + (xf) + ' ' + (y - 1.5) + 'H' + (xf - 7) + 'M' + (xf - 7) + ' ' + (y - 4.5) + 'V' + (y + 1.5) + 'M' + (xf) + ' ' + (y + 1.5) + 'H' + (xf - 4.5));
          s += P([[xr, y - 7], [xr - 4, y - 7], [xr - 4, y + 5], [xr, y + 5]], false, 'm') + P([[xr, y - 6], [xr + 4, y - 6], [xr + 4, y + 4]], false, 'm');
        } else {
          s += K(xf - 4, y, 3.2) + L(xf, y, xf - 1, y);
          s += P([[xr, y - 6], [xr + 3, y - 6], [xr + 3, y + 6], [xr, y + 6]], false);
        }
      });
      // Griff innen am Flügel
      s += RE(xf + 14, 36, 4, 8) + RE(xf + 18, 38.5, 22, 3, art === 'rc2' ? 'm' : '');
      if (art === 'rc2') s += K(xf + 16, 32, 1.8, 'm');   // Schließzylinder im Griff
      return S(s, art === 'rc2' ? 'Pilzkopfzapfen in Sicherheits-Schließteilen' : 'Rollzapfen in normalen Schließteilen');
    }
    function rollladen(art) {
      var s = '', a = 38, b = 82, o = 24, u = 72;
      if (art !== 'keiner') {
        s += RE(a - 4, 6, b - a + 8, 14) + K((a + b) / 2, 13, 5, 'd') + K((a + b) / 2, 13, 2, 'd');
        if (art === 'motor') s += K((a + b) / 2, 13, 3.4, 'm') + T((a + b) / 2, 15.4, 'M', 'middle');
      }
      s += rahmen(a, o, b, u) + fluegel(a + 3, o + 3, b - 3, u - 3) + griffSeite(b - 4.2, (o + u) / 2);
      if (art !== 'keiner') {
        var unten = o + 20;
        s += RE(a + 0.5, 20, b - a - 1, unten - 20, 'f');
        for (var y = 22.5; y < unten; y += 2.5) s += L(a + 0.5, y, b - 0.5, y, 'd');
        s += RE(a + 0.5, unten - 1.2, b - a - 1, 1.6, 'm');
        s += L(a - 1, 20, a - 1, u, 'd') + L(b + 1, 20, b + 1, u, 'd');
        if (art === 'gurt') s += L(b - 4, 20, b + 8, 30) + L(b + 8, 30, b + 8, 46) + RE(b + 5, 46, 6, 10) + K(b + 8, 51, 1.4, 't');
        else s += D('M' + (b - 4) + ' 13 H' + (b + 9) + ' V44', 'v') + RE(b + 5, 44, 8, 12) + L(b + 9, 47, b + 7.5, 49.5) + L(b + 9, 47, b + 10.5, 49.5) + L(b + 9, 53, b + 7.5, 50.5) + L(b + 9, 53, b + 10.5, 50.5);
      }
      return S(s + wandLaibung(a, o, b, u), art === 'keiner' ? 'Fenster ohne Rollladen' : art === 'gurt' ? 'Rollladen mit Gurt' : 'Rollladen mit Motor');
    }
    function einbau(art) {
      var s = '';
      if (art === 'liefern') {
        var a = 40, b = 80, o = 6, u = 62;
        s += rahmen(a, o, b, u) + RE(a + 4.4, o + 4.4, b - a - 8.8, u - o - 8.8, 'd');
        [[a, o, 1, 1], [b, o, -1, 1], [a, u, 1, -1], [b, u, -1, -1]].forEach(function (e) { s += P([[e[0] - e[2] * 1.5, e[1] + e[3] * 7], [e[0] - e[2] * 1.5, e[1] - e[3] * 1.5], [e[0] + e[2] * 7, e[1] - e[3] * 1.5]], false, 'm'); });
        s += RE(30, 64, 60, 3) + RE(32, 67, 6, 4) + RE(57, 67, 6, 4) + RE(82, 67, 6, 4) + RE(30, 71, 60, 3) + L(20, 74, 100, 74, 'd');
        return S(s, 'Fenster mit Kantenschutz auf einer Palette');
      }
      // Waagerechter Schnitt durch die Wand: Mauerwerk links und rechts, Fenster in der Öffnung
      var w0 = 18, w1 = 102, wy0 = 34, wy1 = 62, o0 = 46, o1 = 74;
      [[w0, o0], [o1, w1]].forEach(function (z) { var q = [[z[0], wy0], [z[1], wy0], [z[1], wy1], [z[0], wy1]]; s += P(q, true) + SCH(q, 3.2, 45); });
      s += L(w0, wy0 - 3, o0, wy0 - 3, 'd') + L(o1, wy0 - 3, w1, wy0 - 3, 'd');
      var neu = [[o0 + 1.5, 44], [o1 - 1.5, 44], [o1 - 1.5, 54], [o0 + 1.5, 54]];
      s += P(neu, true) + L(o0 + 1.5, 49, o1 - 1.5, 49, 'd');
      s += L(o0 + 0.5, 42, o0 + 0.5, 56, 'm') + L(o1 - 0.5, 42, o1 - 0.5, 56, 'm');
      s += T(w0, 74, 'innen') + T(w1, 74, 'außen', 'end');
      if (art === 'komplett') {
        var alt = [[o0 + 1.5, 10], [o1 - 1.5, 10], [o1 - 1.5, 20], [o0 + 1.5, 20]];
        s += P(alt, true, 'v') + L(o0 + 1.5, 15, o1 - 1.5, 15, 'v') + T(o1 + 3, 17, 'alt') + D('M60 40V26M56.5 29.5 60 25.5l3.5 4', 'm');
      } else s += T(60, 24, 'neu', 'middle') + D('M60 27V40M56.5 36.5 60 40.5l3.5-4', 'm');
      return S(s, art === 'komplett' ? 'Altes Fenster raus, neues rein, Schnitt durch die Wand' : 'Fenster in die Wand eingebaut, Schnitt');
    }

    /* ---------------------------------------------------------------- Bodenbeläge */
    function belagSchnitt(art) {
      var s = '', x0 = 8, x1 = 112;
      if (art === 'fliesen') {
        var b = [[x0, 52], [x1, 52], [x1, 72], [x0, 72]];
        s += P(b, true) + SCH(b, 5, 45);
        for (var i = 0; i < 30; i++) s += K(x0 + 3 + (i * 31) % (x1 - x0 - 6), 54 + (i * 7) % 16, 0.45, 't');
        s += RE(x0, 40, x1 - x0, 12) + (function () { var d = ''; for (var j = 0; j < 40; j++) d += K(x0 + 2 + (j * 23) % (x1 - x0 - 4), 42 + (j * 5) % 9, 0.4, 't'); return d; })();
        s += L(x0, 38.6, x1, 38.6, 'd');
        for (var x = x0; x < x1 - 1; x += 26) s += P([[x + 0.6, 37.6], [x + 25.4, 37.6], [x + 25.4, 33], [x + 0.6, 33]], true, 'm');
        s += T(x1, 30, 'Fliese, Kleber, Estrich', 'end');
        return S(s, 'Fliesen auf Estrich, Schnitt');
      }
      var g = [[x0, 56], [x1 - 12, 56], [x1 - 12, 74], [x0, 74]];
      s += P(g, true);
      for (var k = 0; k < 22; k++) s += K(x0 + 4 + (k * 29) % (x1 - x0 - 20), 60 + (k * 11) % 11, 1.5 + (k % 3) * 0.5);
      s += RE(x0, 48, x1 - x0 - 12, 8) + (function () { var d = ''; for (var j = 0; j < 36; j++) d += K(x0 + 2 + (j * 17) % (x1 - x0 - 16), 50 + (j * 3) % 5, 0.45, 't'); return d; })();
      for (var x2 = x0; x2 < x1 - 14; x2 += 16) s += P([[x2 + 0.7, 47.4], [x2 + 15.3, 47.4], [x2 + 15.3, 39], [x2 + 0.7, 39]], true, 'm');
      var rand = [[x1 - 12, 34], [x1 - 6, 34], [x1 - 6, 58], [x1 - 12, 58]];
      s += P(rand, true) + P([[x1 - 16, 74], [x1 - 16, 60], [x1 - 6, 50], [x1 + 2, 60], [x1 + 2, 74]], false, 'd');
      s += T(x0, 30, 'Pflaster, Splitt, Schotter');
      return S(s, 'Pflaster auf Splitt und Schotter, Schnitt');
    }
    /* Ein Plattenformat in der Draufsicht, maßstäblich (max = größte Kante aller Formate der Frage, in mm) */
    function format(w, h, max) {
      var sk = 88 / max, W = w * sk, H = h * sk;
      if (H > 52) { sk = sk * 52 / H; W = w * sk; H = h * sk; }
      var x = 60 - W / 2 - 4, y = 34 - H / 2;
      var s = P([[x, y], [x + W, y], [x + W, y + H], [x, y + H]], true, 'm') + SCH([[x, y], [x + W, y], [x + W, y + H], [x, y + H]], 4, 45);
      s += L(x, y + H + 3, x, y + H + 11, 'd') + L(x + W, y + H + 3, x + W, y + H + 11, 'd') + mass(x, y + H + 9, x + W, y + H + 9, Math.round(w / 10) + '', 7.4);
      s += L(x + W + 3, y, x + W + 11, y, 'd') + L(x + W + 3, y + H, x + W + 11, y + H, 'd') + mass(x + W + 9, y, x + W + 9, y + H, Math.round(h / 10) + '', 3);
      return S(s, Math.round(w / 10) + ' mal ' + Math.round(h / 10) + ' Zentimeter');
    }
    function muster(art) {
      var s = '', w = 104, h = 64, i, j;
      if (art === 'kreuz') { for (j = 0; j * 8 < h; j++) for (i = 0; i * 16 < w; i++) s += RE(i * 16 + 0.6, j * 8 + 0.6, 14.8, 6.8); }
      else if (art === 'drittel') { for (j = 0; j * 8 < h; j++) { var v = -((j * 16 / 3) % 16); for (i = -1; i * 16 + v < w; i++) s += RE(i * 16 + v + 0.6, j * 8 + 0.6, 14.8, 6.8); } }
      else {
        var u = 5.2, g = '';
        for (var k = -8; k <= 8; k++) for (var t = -14; t <= 14; t++) {
          var ox = t, oy = t + 4 * k;
          g += RE(ox * u + 0.35, oy * u + 0.35, 2 * u - 0.7, u - 0.7) + RE(ox * u + 0.35, (oy + 1) * u + 0.35, u - 0.7, 2 * u - 0.7);
        }
        s += '<g transform="translate(52 32)">' + g + '</g>';   // wie im Verlegeplan: Fischgrät mit Steinen längs und quer
      }
      return S(aus(8, 8, w, h, s), art === 'kreuz' ? 'Kreuzfuge' : art === 'drittel' ? 'Drittelverband' : 'Fischgrät');
    }

    /* ---------------------------------------------------------------- Dachdeckungen: Ansicht oben, Schnitt durchs Profil unten (Mennige) */
    function deckung(art) {
      var s = '', w = 104, h = 46, i, j, pr = '', y0 = 64;
      if (art === 'ton') {
        for (j = 0; j * 12 < h + 12; j++) for (i = 0; i * 17 < w; i++) { var x = i * 17, y = j * 12 - 4; s += RE(x + 0.5, y, 16, 13) + L(x + 3.5, y + 1, x + 3.5, y + 13, 'd') + L(x + 8.5, y + 3, x + 8.5, y + 13, 'd') + L(x + 13.5, y + 1, x + 13.5, y + 13, 'd'); }
        for (i = 0; i < 6; i++) { var a = 8 + i * 17; pr += (i ? 'L' : 'M') + a + ' ' + (y0 + 4) + 'L' + (a + 3) + ' ' + y0 + 'L' + (a + 5) + ' ' + y0 + 'L' + (a + 8.5) + ' ' + (y0 + 3) + 'L' + (a + 12) + ' ' + y0 + 'L' + (a + 14) + ' ' + y0 + 'L' + (a + 17) + ' ' + (y0 + 4); }
      } else if (art === 'dachstein' || art === 'pfannen') {
        for (j = 0; j * 12 < h + 12; j++) for (i = 0; i * 20 < w; i++) { var x2 = i * 20, y2 = j * 12 - 3; s += RE(x2 + 0.4, y2, 19.2, 13) + D('M' + (x2 + 6) + ' ' + (y2 + 1) + 'v12M' + (x2 + 15) + ' ' + (y2 + 1) + 'v12', 'd'); }
        pr = 'M8 ' + (y0 + 3);
        for (i = 0; i < 5; i++) pr += 'c4 -6 8 -6 10 -2s6 6 10 2';
      } else if (art === 'biber') {
        for (j = 0; j * 7 < h + 14; j++) for (i = -1; i * 13 < w; i++) { var x3 = i * 13 + (j % 2 ? 6.5 : 0), y3 = j * 7 - 6; s += D('M' + f(x3 + 0.6) + ' ' + y3 + 'V' + (y3 + 10) + 'Q' + f(x3 + 6.5) + ' ' + (y3 + 14) + ' ' + f(x3 + 12.4) + ' ' + (y3 + 10) + 'V' + y3); }
        for (i = 0; i < 14; i++) pr += 'M' + (8 + i * 7.4) + ' ' + (y0 + 3.5) + 'l9 -3';
      } else if (art === 'schiefer') {
        for (j = 0; j * 9 < h + 30; j++) for (i = -1; i * 14 < w + 14; i++) {
          var x4 = i * 14 + (j % 2) * 5, y4 = j * 9 - 12 - i * 2.2;
          s += D('M' + f(x4) + ' ' + f(y4 + 10) + 'L' + f(x4) + ' ' + f(y4 + 2) + 'Q' + f(x4 + 6) + ' ' + f(y4 - 1.5) + ' ' + f(x4 + 13) + ' ' + f(y4 - 0.8) + 'L' + f(x4 + 13) + ' ' + f(y4 + 6) + 'Q' + f(x4 + 9) + ' ' + f(y4 + 10.5) + ' ' + f(x4) + ' ' + f(y4 + 10));
        }
        for (i = 0; i < 12; i++) pr += 'M' + (8 + i * 8.6) + ' ' + (y0 + 3.5) + 'l10 -2.6';
        pr += 'M8 ' + (y0 + 5) + 'H112';
      } else if (art === 'zink' || art === 'blech') {
        for (i = 0; i * 18 < w; i++) { var x5 = i * 18 + 9; s += L(x5 - 0.8, 0, x5 - 0.8, h) + L(x5 + 0.8, 0, x5 + 0.8, h); }
        pr = 'M8 ' + (y0 + 4);
        for (i = 0; i < 6; i++) pr += 'H' + (17 + i * 18 - 1) + 'v-6h2v6';
        pr += 'H112';
      } else if (art === 'unklar') {
        s += D('M0 46L52 6L104 46', 'v') + L(0, 46, 104, 46, 'v');
        return S(aus(8, 6, w, h + 4, s) + T(60, 70, 'noch offen', 'middle'), 'Deckung noch offen');
      }
      return S(aus(8, 6, w, h, s) + D(pr, 'm'), 'Deckung in der Ansicht, darunter im Schnitt');
    }
    /* Dämmung zwischen den Sparren, Schnitt quer zu den Sparren */
    function daemmung(art) {
      var s = '', sp = [12, 50, 88];
      s += L(6, 18, 114, 18) + L(6, 20, 114, 20, 'd');
      for (var i = 0; i < 9; i++) s += RE(10 + i * 12, 13, 4.5, 4.5);
      sp.forEach(function (x) { s += holzKreuz(x, 22, 10, 40); });
      s += L(6, 64, 114, 64, 'd') + L(6, 67, 114, 67);
      [[22, 50], [60, 88]].forEach(function (z) {
        if (art === 'ja') s += welle(z[0] + 0.5, z[1] - 0.5, 23, 61, 4);
        else if (art === 'offen') s += RE(z[0] + 2, 24, z[1] - z[0] - 4, 36, 'v');
      });
      if (art === 'ja') s += L(6, 64, 114, 64, 'm');
      s += T(114, 76, art === 'ja' ? 'gedämmt' : art === 'nein' ? 'ohne Dämmung' : 'unbekannt', 'end');
      return S(s, art === 'ja' ? 'Sparren mit Dämmung dazwischen' : art === 'nein' ? 'Sparren ohne Dämmung' : 'Dämmung unbekannt');
    }

    /* ---------------------------------------------------------------- Dachfenster */
    function dachschnitt(art) {   // Schnitt durch die Dachschräge (Sparren längs) mit Fenster bzw. Gaube
      var s = '', a = 38 * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a);
      function q(d, t) { return [8 + d * c + t * sn, 70 - d * sn + t * c]; }   // d entlang des Sparrens, t quer nach innen (+) bzw. außen (-)
      function zug(d0, d1, t, k) { return P([q(d0, t), q(d1, t)], false, k); }
      var d0 = 10, d1 = 104;
      s += zug(d0, d1, 0) + zug(d0, d1, 12) + zug(d0, d1, 6, 'd');                 // Sparren (längs, Holz)
      s += zug(d0, d1, 14, 'd') + zug(d0, d1, -1.5, 'd');                           // Innenverkleidung, Unterdeckbahn
      for (var d = d0 + 2; d < d1 - 3; d += 4.5) s += P([q(d, -2.4), q(d + 5.5, -4.6)], false, 'd');   // Ziegel geschuppt
      s += P([q(d0, -5), q(d0, 15)], false, 'd') + P([q(d1, -5), q(d1, 15)], false, 'd');
      if (art === 'gaube') {
        var g0 = 40, g1 = 76, hf = 22, u = q(g0, -4), o = [u[0], u[1] - hf], h = q(g1, -4), dachEnde = [h[0] + 4, o[1] - 5];
        s += P([u, o], false, 'f') + P([u, o, dachEnde], false, 'm') + P([[o[0] - 4, o[1] + 1.5], dachEnde], false, 'm');
        s += P([o, dachEnde, h, u], true, 'f') + P([o, dachEnde, h], false, 'm') + P([u, o], false, 'm');
        s += RE(u[0] - 1.2, o[1] + 4, 2.4, hf - 9, 't') + L(u[0] + 1, u[1] - 2, h[0], h[1], 'd');
        return S(s, 'Dachgaube im Schnitt');
      }
      var f0 = 46, f1 = 72, fen = [q(f0, -6), q(f1, -6), q(f1, 15), q(f0, 15)];
      s += P(fen, true, 'f') + P([q(f0 + 3, -3), q(f1 - 3, -3)], false) + P([q(f0 + 3, -1.5), q(f1 - 3, -1.5)], false, 'd');
      s += P([q(f0, 12), q(f1, 12)], false, 'd');
      if (art === 'austausch') {
        var off = [-9, -11], alt = [q(f0, -6), q(f1, -6), q(f1, 15), q(f0, 15)].map(function (p) { return [p[0] + off[0], p[1] + off[1]]; });
        s += P(alt, true, 'v');
        var m0 = q((f0 + f1) / 2, -8);
        s += D('M' + f(m0[0]) + ' ' + f(m0[1]) + 'l-6 -7m6 7 -1.4 -4.2m1.4 4.2 -4.4 -0.6', 'm');
      }
      s += P(fen, true, 'm');
      return S(s, art === 'neu' ? 'Neues Dachfenster im Schnitt' : 'Altes Fenster raus, neues rein');
    }
    function dachfensterAnsicht(art) {
      var a = 42, b = 78, o = 10, u = 72, s = '';
      if (art === 'wie') {
        s += P([[a, o], [b, o], [b, u], [a, u]], true, 'v') + RE(a + 4, o + 4, b - a - 8, u - o - 8, 'v') + T(60, 44, 'Bestand', 'middle');
        return S(s, 'Wie bisher');
      }
      s += RE(a - 3, o - 3, b - a + 6, u - o + 6, 'd') + rahmen(a, o, b, u) + RE(a + 4.4, o + 4.4, b - a - 8.8, u - o - 8.8, 'd');
      var mitte = o + (u - o) * 0.42;
      if (art === 'unten') s += klapp(a + 5.4, o + 5.4, b - 5.4, u - 5.4) + griffSeite((a + b) / 2, u - 3.4, true);
      else {
        s += L(a - 6, mitte, b + 6, mitte, 'v') + K(a, mitte, 1.6, 'mf') + K(b, mitte, 1.6, 'mf');
        s += D('M' + (b + 9) + ' ' + (mitte - 6) + 'a6 6 0 0 1 0 12', 'm');
        if (art === 'oben') s += RE((a + b) / 2 - 12, o + 1, 24, 2.2, 'mf');
        else s += RE(a + 2, o - 10, b - a - 4, 7, art === 'solar' ? '' : 'm');
      }
      if (art === 'elektro') s += T(60, o - 4.6, 'Motor', 'middle') + D('M' + (b + 2) + ' ' + (o - 6) + 'H' + (b + 16) + 'V' + (u - 8), 'v') + RE(b + 12, u - 8, 8, 10) + L(b + 16, u - 6, b + 16, u);
      if (art === 'solar') s += SCH([[a + 2, o - 10], [b - 2, o - 10], [b - 2, o - 3], [a + 2, o - 3]], 3, 90) + L(a + 2, o - 6.5, b - 2, o - 6.5, 'd') + RE(a + 2, o - 10, b - a - 4, 7, 'm');
      return S(s, art === 'oben' ? 'Schwingfenster, Griff oben' : art === 'unten' ? 'Klapp-Schwing-Fenster, Griff unten' : art === 'elektro' ? 'Elektrisch, Motor oben im Rahmen' : 'Solar, Zelle oben am Rahmen');
    }
    function dachfensterZubehoer(art) {
      var a = 42, b = 78, o = 12, u = 72, s = '';
      if (art === 'dreifach') return glas('drei');
      s += RE(a - 3, o - 3, b - a + 6, u - o + 6, 'd') + rahmen(a, o, b, u);
      if (art === 'rollladen') {
        s += RE(a - 2, o - 8, b - a + 4, 7, 'm');
        var unten = o + 30;
        s += RE(a + 2.2, o + 2.2, b - a - 4.4, unten - o - 2.2, 'f');
        for (var y = o + 5; y < unten; y += 3) s += L(a + 2.2, y, b - 2.2, y, 'd');
        s += RE(a + 2.2, unten - 1.5, b - a - 4.4, 1.5, 'mf') + RE(a + 4.4, unten + 2, b - a - 8.8, u - unten - 6.4, 'd');
      } else if (art === 'verdunkelung') {
        var ru = o + 34;
        s += RE(a + 4.4, o + 4.4, b - a - 8.8, ru - o - 4.4, 'f') + SCH([[a + 4.4, o + 4.4], [b - 4.4, o + 4.4], [b - 4.4, ru], [a + 4.4, ru]], 1.6, 90) + RE(a + 4.4, ru, b - a - 8.8, 2.2, 'mf') + RE(58, ru + 2.2, 4, 2, 't');
        s += L(a + 3.4, o + 4.4, a + 3.4, u - 4.4, 'm') + L(b - 3.4, o + 4.4, b - 3.4, u - 4.4, 'm') + RE(a + 4.4, ru + 4, b - a - 8.8, u - ru - 8.4, 'd');
      } else if (art === 'insekten') {
        var q = [[a + 4.4, o + 4.4], [b - 4.4, o + 4.4], [b - 4.4, u - 4.4], [a + 4.4, u - 4.4]];
        s += P(q, true, 'm') + SCH(q, 1.8, 90) + SCH(q, 1.8, 0);
      }
      return S(s, art === 'rollladen' ? 'Rollladen außen' : art === 'verdunkelung' ? 'Verdunkelung innen' : 'Insektenschutz');
    }
    /* Dachzimmer im Schnitt: Boden, Wand unter der Schräge (Höhe k in m), Schräge, Maßfigur 1,75 m */
    function kniestock(k) {
      var m = 22, boden = 68, xw = 26, s = '', a = 40 * Math.PI / 180, yk = boden - k * m;
      var bq = [[8, boden], [112, boden], [112, boden + 5], [8, boden + 5]];
      s += P(bq, true) + SCH(bq, 3, 45);
      var wq = [[xw - 5, boden], [xw, boden], [xw, yk], [xw - 5, yk]];
      s += P(wq, true, 'm') + SCH(wq, 2.4, 45);
      var lauf = Math.min(90, (yk - 8) / Math.tan(a)), x2 = xw + lauf, y2 = yk - lauf * Math.tan(a);
      s += P([[xw - 5, yk], [x2, y2]], false) + P([[xw - 5, yk - 5], [x2, y2 - 5]], false, 'd');
      // Maßfigur 1,75 m
      var fx = 86, kopf = boden - 1.75 * m;
      s += K(fx, kopf + 2.6, 2.6) + D('M' + fx + ' ' + (kopf + 5.2) + 'V' + (boden - 0.82 * m) + 'M' + fx + ' ' + (boden - 0.82 * m) + 'l-3 ' + (0.82 * m) + 'M' + fx + ' ' + (boden - 0.82 * m) + 'l3 ' + (0.82 * m) + 'M' + (fx - 5) + ' ' + (kopf + 10) + 'L' + (fx + 5) + ' ' + (kopf + 10));
      s += mass(xw + 6, boden, xw + 6, yk, HW.zahlText(k, 1).replace(',0', '') + ' m', 3);
      return S(s, 'Dachzimmer im Schnitt, Wand ' + HW.zahlText(k, 1) + ' Meter hoch');
    }

    /* ---------------------------------------------------------------- Gaube: Lage (Ansicht der Dachfläche), Fenster (Ansicht der Front), Verkleidung */
    function gaubeLage(lage) {
      var s = RE(8, 14, 104, 50) + L(4, 64, 116, 64, 'd');
      for (var r = 1; r < 7; r++) s += L(8, 14 + r * 50 / 7, 112, 14 + r * 50 / 7, 'd');
      var x = lage === 'links' ? 20 : lage === 'mitte' ? 46 : 72, w = 28;
      s += RE(x - 2, 26, w + 4, 6, 'f') + RE(x, 31, w, 18, 'f') + RE(x - 2, 26, w + 4, 6, 'm') + RE(x, 31, w, 18, 'm') + RE(x + 4, 34, w - 8, 12) + L(x + w / 2, 34, x + w / 2, 46, 'd');
      return S(s, 'Gaube ' + lage + ' auf der Dachfläche');
    }
    function gaubeFenster(art) {
      var s = RE(10, 16, 100, 50) + L(4, 66, 116, 66, 'd') + L(6, 14, 114, 14);
      if (art === 'eins') s += rahmen(40, 24, 80, 60) + RE(44.4, 28.4, 31.2, 27.2, 'd') + kipp(45.4, 29.4, 74.6, 54.6) + griffSeite(60, 26.2, true);
      else if (art === 'zwei') {
        s += rahmen(30, 24, 90, 60) + fluegel(33, 27, 60, 57) + fluegel(60, 27, 87, 57) + L(60, 27, 60, 57, 'm') + L(58.6, 27, 58.6, 57, 'm');
        s += dreh(35.4, 29.4, 57.6, 54.6, 'l') + dreh(62.4, 29.4, 84.6, 54.6, 'r');
      } else {
        s += rahmen(14, 26, 106, 58);
        for (var i = 0; i < 4; i++) { var x0 = 17 + i * 22.25; s += fluegel(x0, 29, x0 + 21.25, 55); }
        s += kipp(19.4, 31.4, 36, 52.6) + kipp(86.6, 31.4, 103.6, 52.6);
      }
      return S(s, art === 'eins' ? 'Ein großes Fenster' : art === 'zwei' ? 'Zwei Flügel' : 'Fensterband');
    }
    function verkleidung(art) {
      var s = '', w = 104, h = 56, i, j;
      if (art === 'schiefer') {
        for (j = 0; j * 7 < h + 8; j++) for (i = -1; i * 12 < w + 12; i++) { var x = i * 12 + (j % 2) * 6, y = j * 7 - 4; s += D('M' + x + ' ' + y + 'V' + (y + 6) + 'Q' + (x + 6) + ' ' + (y + 11) + ' ' + (x + 12) + ' ' + (y + 6) + 'V' + y); }
      } else if (art === 'zink') {
        for (i = 0; i * 16 < w; i++) { var x2 = i * 16 + 8; s += L(x2 - 0.8, 0, x2 - 0.8, h) + L(x2 + 0.8, 0, x2 + 0.8, h); }
      } else if (art === 'holz') {
        for (j = 0; j * 8 < h; j++) { var y3 = j * 8; s += L(0, y3 + 7.2, w, y3 + 7.2) + L(0, y3 + 0.8, w, y3 + 0.8, 'd'); for (i = 0; i < 4; i++) s += D('M' + (i * 31 + (j * 13) % 20) + ' ' + (y3 + 4) + 'q8 -2 16 0', 'd'); }
      } else {
        for (i = 0; i < 70; i++) s += K((i * 37) % w + 1, (i * 23) % h + 1, 0.5, 't');
      }
      return S(aus(8, 6, w, h, s) + L(8, 70, 112, 70, 'm') + T(60, 77.5, art === 'putz' ? 'Putz' : art === 'holz' ? 'Stülpschalung' : art === 'zink' ? 'Stehfalz' : 'Schuppen', 'middle'), 'Verkleidung der Wangen');
    }

    return {
      trapez: trapez, stehfalz: stehfalz, gruendach: gruendach, terrassendach: terrassendach, gartenhaus: gartenhaus, gaube: gaubeBild,
      fensterTeilung: fensterTeilung, fensterArt: fensterArt, profil: profil, glas: glas, beschlag: beschlag, rollladen: rollladen, einbau: einbau,
      belag: belagSchnitt, format: format, muster: muster, deckung: deckung, daemmung: daemmung,
      dachschnitt: dachschnitt, dachfenster: dachfensterAnsicht, zubehoer: dachfensterZubehoer, kniestock: kniestock,
      gaubeLage: gaubeLage, gaubeFenster: gaubeFenster, verkleidung: verkleidung
    };
  })(riss);

  /* ================================================================== Preise für den Endkunden (P7, 11.12., Leon S5, brief-runde4.md)
     Ein Planer zeigt dem Kunden des Betriebs den Preis so, wie er auf dessen Website stünde: „Ungefährer Kostenvoranschlag“,
     Betrag mit „ca.“ als Brutto (Netto-Beispielwerte × 1,19, sinnvoll gerundet) und klein „inkl. MwSt.“.
       HW.brutto(netto | [von, bis]) -> Zahl (Spanne: Mitte)      HW.kvaText(netto) -> 'ca. 1.750 €'
       HW.kva(netto, { name }) -> '<p class="hw-preis hw-kva">…</p>' (name: eigene Beschriftung, Vorgabe HW.KVA) */
  var MWST = 1.19, KVA = 'Ungefährer Kostenvoranschlag';
  function rundBrutto(x) { x = +x; var s = x < 1000 ? 10 : x < 5000 ? 50 : x < 50000 ? 100 : 500; return Math.round(x / s) * s; }
  function brutto(netto) { if (Array.isArray(netto)) netto = (+netto[0] + +netto[1]) / 2; return rundBrutto(netto * MWST); }
  function kvaText(netto) { return 'ca.' + NBSP + euro(brutto(netto)); }
  function kva(netto, o) {
    o = o || {};
    return '<p class="hw-preis hw-kva"><span class="hw-preis-name">' + esc(o.name || KVA) + '</span><span class="hw-preis-wert">' + esc(kvaText(netto)) + '</span>' +
      '<span class="hw-preis-mwst">inkl. MwSt.</span></p>';
  }

  /* ================================================================== Daten, die zum heutigen Tag passen (P7, 11.12., Leon S3)
     Termine liegen immer in der Zukunft (ab übermorgen, Montag bis Freitag, ohne bundesweite Feiertage; mit samstag auch Samstag),
     Eingänge von Beispiel-Anfragen in der jüngsten Vergangenheit (der letzte Sonntag usw.).
       HW.termine(n, { samstag }) -> [Date, …]          HW.zuletzt(wochentag 0 = Sonntag) -> Date (gestern bis vor 7 Tagen)
       HW.datum(d, 'kurz' | 'lang' | 'tag' | 'zahl') -> 'Fr., 11.12.' | 'Freitag, 11.12.' | 'Freitag' | '11.12.'
       HW.datumText(text) ersetzt Platzhalter: {termin:2} {termin:1:sa} {eingang:0} {eingang:0:lang}
       HW.eingangText('Sonntag, 21:14 Uhr') -> 'Sonntag, 6.12., 21:14 Uhr' (Wochentag bekommt sein letztes Datum)
       HW.datumFuellen(wurzel) füllt jedes [data-hw-datum="termin:2" | "eingang:0:lang"] neu (die Seite schreibt beim Bauen einen Ersatz hinein) */
  var TAGNAME = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'], KURZTAG = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  function ostern(j) {   // Gaußsche Osterformel
    var a = j % 19, b = Math.floor(j / 100), c = j % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
      h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
      mo = Math.floor((h + l - 7 * m + 114) / 31), ta = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(j, mo - 1, ta);
  }
  function feiertag(d) {
    if (['1-1', '5-1', '10-3', '12-24', '12-25', '12-26', '12-31'].indexOf((d.getMonth() + 1) + '-' + d.getDate()) >= 0) return true;
    var t = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - ostern(d.getFullYear())) / 864e5);
    return [-2, 1, 39, 50].indexOf(t) >= 0;
  }
  function heute() { var h = new Date(); return new Date(h.getFullYear(), h.getMonth(), h.getDate()); }
  function plusTage(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function termine(n, o) {
    o = o || {};
    var d = plusTage(heute(), 2), r = [];
    while (r.length < n) { var w = d.getDay(); if (w !== 0 && (w !== 6 || o.samstag) && !feiertag(d)) r.push(d); d = plusTage(d, 1); }
    return r;
  }
  function zuletzt(wt) { var h = heute(); return plusTage(h, -((h.getDay() - wt + 7) % 7 || 7)); }
  function zwei(x) { return (x < 10 ? '0' : '') + x; }
  function datum(d, art) {
    var z = zwei(d.getDate()) + '.' + zwei(d.getMonth() + 1) + '.';
    if (art === 'zahl') return z;
    if (art === 'tag') return TAGNAME[d.getDay()];
    if (art === 'lang') return TAGNAME[d.getDay()] + ', ' + z;
    return KURZTAG[d.getDay()] + '., ' + z;
  }
  function datumSpec(spec) {   // 'termin:2:sa' / 'eingang:0:lang' -> Text
    var t = String(spec).split(':'), n = +t[1] || 0, form = t.indexOf('lang') > 1 ? 'lang' : (t.indexOf('tag') > 1 ? 'tag' : (t.indexOf('zahl') > 1 ? 'zahl' : 'kurz'));
    if (t[0] === 'termin') return datum(termine(n + 1, { samstag: t.indexOf('sa') > 1 })[n], form);
    if (t[0] === 'eingang') return datum(zuletzt(n), form);
    return '';
  }
  function datumText(s) { return String(s == null ? '' : s).replace(/\{((?:termin|eingang):[^}]+)\}/g, function (x, spec) { return datumSpec(spec); }); }
  function eingangText(s) {
    s = datumText(s);
    for (var i = 0; i < 7; i++) {
      var m = new RegExp('^' + TAGNAME[i] + '(?=,|\\b)').exec(s);
      if (m && !/^\w+, \d/.test(s)) return TAGNAME[i] + ', ' + datum(zuletzt(i), 'zahl') + s.slice(TAGNAME[i].length);
    }
    return s;
  }
  function datumFuellen(w) {
    Array.prototype.forEach.call((w || document).querySelectorAll('[data-hw-datum]'), function (e) { var t = datumSpec(e.getAttribute('data-hw-datum')); if (t && e.textContent !== t) e.textContent = t; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { datumFuellen(document); }); else datumFuellen(document);

  /* ================================================================== Führung (P7, 11.12.; Leon S4, brief-runde4.md; davor P5 10.12. spät)
     HW.fuehrung(stationEl, plan) füllt das .hw-pult der Station. Drei Zustände (data-hw-modus am Pult):
     START  eine fertige Beispiel-Auswahl (meine Empfehlung): je Frage eine ruhige Zeile „Name  Antwort“ (nicht bedienbar), Modell und
            „Ungefährer Kostenvoranschlag“ dazu, darunter groß „Jetzt selbst planen“.
     SCHRITT immer genau EINE Frage, oben „Frage 3 von 9“, Fortschrittsbalken und „Abbrechen“, unten „Zurück“ und „Weiter“.
            Auswahl-Fragen (wahl, janein, Knöpfe einer typisch-Frage) gehen nach dem Antippen von selbst weiter (kurz sichtbar, was gewählt
            wurde); Schieber, Plus/Minus, Freitext und eigene Felder mit „Weiter“. Modell und Preis laufen mit. Der Planer bleibt stehen:
            die Höhe der Fragen wächst höchstens (nie springt sie zurück), die Seite rollt nur, wenn die neue Frage sonst nicht im Bild wäre.
     ENDE   Zusammenfassung (jede Zeile führt zurück zu ihrer Frage), Preis, „So kommt die Anfrage bei dir an“ (das helle Blatt klappt
            darunter auf) und „Nochmal von vorn“ (Frage 1 mit den eigenen Antworten). „Abbrechen“ führt jederzeit zu START zurück.
     plan = {
       satz: 'eigener Satz über der Liste' (Vorgabe: keiner),
       fragen: [
         { id, art: 'mass',    frage, zoll: {…} oder [ {key, …}, {key, …} ], vorschlag: 'Satz' (Begründung zum Startwert) oder hinweis: 'Satz' }
         { id, art: 'zahl',    frage, zahl: { name, min, max, wert, einheit: 'Stück', einheitEins } }
         { id, art: 'typisch', frage, optionen: ['…', …], beraten: true, frei: true, platzhalter, start: '' }
         { id, art: 'wahl',    frage, optionen: [ { wert, text, info, grund, bild } ], vorschlag: wert, begruendung: 'Satz' }
         { id, art: 'mehr',    frage, optionen: […], vorschlag: [werte], start: [werte] }
         { id, art: 'janein',  frage, vorschlag: true|false|null, begruendung },
         { id, art: 'frei',    frage, start, baue: function (feldEl, wert, setze, alle) {} }   setze(wert, fest) (fest Vorgabe true)
         jede Frage dazu freiwillig: gruppe: 'Größe' (steht oben neben „Frage 3 von 9“), sichtbar: function (alle) -> bool, info: 'Satz',
           kurz: 'Dach' (Name in der Zeile), anzeige: function (wert, alle) -> 'Text' (Antwort in der Zeile; bei frei nötig),
           weiter: true (auch eine Auswahl-Frage wartet auf „Weiter“)
       ],
       kurz(alle) -> HTML                Preis unter den Fragen (Vorgabe: alle .hw-preis aus zettel().vorn)
       beiStart(alle)                    nach dem ersten Aufbau und nach „Abbrechen“
       beiFrage(id, alle)                diese Frage ist dran (id null: keine): Modell darf sie hervorheben
       beiAntwort(id, wert, alle, {fest}) jede Änderung; fest = false nur während des Ziehens oder Tippens
       beiGanz(an, alle)                 der Besucher plant selbst (an = true) oder ist wieder beim Beispiel
       beiModus(modus, alle)             'start' | 'schritt' | 'ende'
       zettel(alle) -> { vorn, hinten, eingang }   nach JEDER Änderung neu gerufen: ohne Nebenwirkungen und schnell
       beiZettel(seite, alle)            nach jedem Neuzeichnen des Blatts und nach jedem Wenden
     }
     Rückgabe (rückwärts verträglich): { antworten(), frage(i oder id), zettel(), wende(seite), neu(), schritt(), zoll(key, id), setzeAntwort(id, wert, still),
                 setzeAntworten(o), frageNeu(id), alleNeu(), aktiv(), erneuern(), oeffne(id|null), offen(), blattZu(), ganz(an?), modus(), weiter(), zurueck() }
     Ausführlich: neubau/notiz-p7-rahmen.md */
  var JA_NEIN = [{ wert: true, text: 'Ja' }, { wert: false, text: 'Nein' }];
  var EINGANG = { bausatz: 'Samstag, 7:40 Uhr', fenster: 'Mittwoch, 22:05 Uhr', verlegen: 'Freitag, 19:30 Uhr', foto: 'Montag, 10:12 Uhr',
    dz_dachstuhl: 'Dienstag, 20:48 Uhr', dz_dachrechner: 'Samstag, 16:25 Uhr', dz_dachfenster: 'Donnerstag, 23:10 Uhr', dz_schichten: 'Montag, 9:55 Uhr',
    muster: 'Sonntag, 8:20 Uhr' };
  var DEMO = 'So käme die Anfrage bei dir an. In dieser Vorführung wird nichts verschickt.';
  var PLANER_SATZ = '';   // Leon 10.12. abends: kein Hilfssatz über den Fragen („man sieht es eh“)
  var KREUZ = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg>';
  var PFEIL_L = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3.5 5.5 8l4.5 4.5"/></svg>';
  var PFEIL_R = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg>';
  var STIFT = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13l.6-2.6L10.8 3.2a1.2 1.2 0 0 1 1.7 0l.3.3a1.2 1.2 0 0 1 0 1.7L5.6 12.4z"/></svg>';
  var AUTO_WEITER = 420;   // so lange bleibt die gewählte Option sichtbar, bevor die nächste Frage kommt
  function cssWert(s) { return String(s).replace(/["\\]/g, '\\$&'); }
  function gleich(a, b) { try { return JSON.stringify(a) === JSON.stringify(b); } catch (e) { return a === b; } }
  /* Scrollstand halten: el bleibt nach der Änderung dort, wo es vorher auf dem Bildschirm stand (kein Springen, nie weich) */
  function halte(el, aendern) {
    var vor = el && el.isConnected ? el.getBoundingClientRect().top : null, alt = html.style.overflowAnchor;
    html.style.overflowAnchor = 'none';   // das „scroll anchoring“ des Browsers würde sonst mitkorrigieren (doppelt)
    try {
      aendern();
      if (vor == null || !el || !el.isConnected) return;
      var rn = el.getBoundingClientRect(), nach = rn.top;
      if (!rn.width && !rn.height) return;   // nach der Änderung nicht mehr zu sehen: nichts zu halten
      if (Math.abs(nach - vor) > 0.5) window.scrollTo({ top: window.scrollY + nach - vor, behavior: 'instant' });
    } finally { html.style.overflowAnchor = alt; }
  }
  function fuehrung(st, plan) {
    var pult = st.querySelector('.hw-pult');
    if (!pult) throw new Error('HW.fuehrung: .hw-pult fehlt');
    var fragen = plan.fragen || [], antworten = {}, start = {}, steuer = {}, aktivId = null, modus = 'start', bauen = false, seite = 'vorn', gebaut = false,
      zT = 0, zZuletzt = 0, weiterT = 0, mindestHoehe = 0, zeigerZeit = 0, liste, zettelEl, blattEl, ergebnisEl, kurzEl, leiste, schrittNav, blattId = neueId('blatt');
    var stEl = st.closest('[data-hw-station]') || st, stName = stEl.getAttribute('data-hw-station') || st.id || 'planer';
    function F(id) { for (var i = 0; i < fragen.length; i++) if (fragen[i].id === id) return fragen[i]; return null; }
    function startwert(f) {
      if (f.art === 'mass') {
        if (Array.isArray(f.zoll)) { var o = {}; f.zoll.forEach(function (z) { o[z.key] = z.wert; }); return o; }
        return f.zoll.wert;
      }
      if (f.art === 'zahl') return f.start != null ? f.start : (f.zahl && f.zahl.wert != null ? f.zahl.wert : 1);
      if (f.art === 'typisch') return f.start != null ? String(f.start) : (f.vorschlag != null ? String(f.vorschlag) : '');
      if (f.art === 'wahl') return f.vorschlag != null ? f.vorschlag : (f.start != null ? f.start : (f.optionen && f.optionen[0] ? f.optionen[0].wert : null));
      if (f.art === 'mehr') return (f.start || f.vorschlag || []).slice();
      if (f.art === 'janein') return f.vorschlag != null ? f.vorschlag : (f.start != null ? f.start : false);
      return f.start != null ? f.start : null;
    }
    function kopie(s) { return Array.isArray(s) ? s.slice() : (s && typeof s === 'object' ? mische({}, s) : s); }
    function zurueckSetzen() { fragen.forEach(function (f) { var s = startwert(f); start[f.id] = kopie(s); antworten[f.id] = kopie(s); }); }
    function startMerken() { fragen.forEach(function (f) { start[f.id] = kopie(antworten[f.id]); }); }   // frei-Fragen dürfen beim Aufbau ihren Startwert setzen
    function alle() { var a = {}; for (var k in antworten) a[k] = kopie(antworten[k]); return a; }
    function ruf(name) { var fn = plan[name]; if (typeof fn !== 'function') return; try { return fn.apply(null, [].slice.call(arguments, 1)); } catch (e) { if (window.console) console.warn('HW.fuehrung: Fehler in ' + name, e); } }
    function sichtbarIst(f) { if (typeof f.sichtbar !== 'function') return true; try { return f.sichtbar(alle()) !== false; } catch (e) { return true; } }
    function sichtbare() { return fragen.filter(sichtbarIst); }
    function sec(id) { return liste && id != null ? liste.querySelector('.hw-frage[data-hw-frage-id="' + cssWert(id) + '"]') : null; }

    /* ---------- Zeile: Name und gewählte Antwort ---------- */
    function mitBild(f) { return (f.art === 'wahl' || f.art === 'mehr') && (f.optionen || []).some(function (o) { return !!o.bild; }); }
    function optionVon(l, w) { for (var i = 0; i < l.length; i++) if (l[i].wert === w) return l[i]; return null; }
    function optionText(l, w) { var o = optionVon(l, w); return o ? o.text : ''; }
    function zeilenName(f) {
      if (f.kurz) return f.kurz;
      if (f.art === 'mass' && f.zoll && !Array.isArray(f.zoll) && f.zoll.name) return f.zoll.name;
      if (f.art === 'zahl' && f.zahl && f.zahl.name) return f.zahl.name;
      return f.frage || '';
    }
    function zollText(z, ohneEinheit) {
      return zahlText(z.wert, z.nachkomma != null ? z.nachkomma : dezimalen(z.schritt || 0.01)) + (z.einheit && !ohneEinheit ? (z.einheit === '°' ? '' : NBSP) + z.einheit : '');
    }
    function wertText(f) {
      var w = antworten[f.id];
      if (typeof f.anzeige === 'function') { try { var t = f.anzeige(kopie(w), alle()); return t == null ? '' : String(t); } catch (e) { return ''; } }
      if (f.art === 'mass') {
        if (Array.isArray(f.zoll)) {
          var e0 = f.zoll[0] && f.zoll[0].einheit, eine = f.zoll.every(function (z) { return z.einheit === e0; });
          return f.zoll.map(function (z, i) { return zollText(mische(mische({}, z), { wert: w ? w[z.key] : z.wert }), eine && i < f.zoll.length - 1); }).join(' × ');
        }
        return zollText(mische(mische({}, f.zoll), { wert: w }));
      }
      if (f.art === 'zahl') { var zz = f.zahl || {}; return w + (zz.einheit ? NBSP + (w === 1 && zz.einheitEins ? zz.einheitEins : zz.einheit) : ''); }
      if (f.art === 'typisch') return w ? String(w) : 'noch offen';
      if (f.art === 'wahl') return optionText(f.optionen || [], w);
      if (f.art === 'janein') return w === true ? 'Ja' : (w === false ? 'Nein' : '');
      if (f.art === 'mehr') { var t2 = (w || []).map(function (x) { return optionText(f.optionen || [], x); }).filter(Boolean); return t2.length ? t2.join(', ') : 'nichts'; }
      return '';
    }
    function zeileNeu(f) { var s = sec(f.id), w = s && s.querySelector('[data-hw-frage-wert]'); if (w) { var t = wertText(f); if (w.textContent !== t) w.textContent = t; } }
    function zeilenNeu() { fragen.forEach(zeileNeu); }
    /* Auswahl-Fragen gehen nach dem Antippen von selbst weiter */
    function autoWeiter(f) { return !f.weiter && (f.art === 'wahl' || f.art === 'janein' || f.art === 'typisch'); }

    /* ---------- HTML einer Frage ---------- */
    function feldHTML(f, kopfId) {
      var nm = 'hw-f-' + stName + '-' + f.id + '-' + (++zaehler);
      if (f.art === 'wahl') return wahlen({ optionen: f.optionen || [], wert: antworten[f.id], vorschlag: f.vorschlag, begruendung: f.begruendung, kopf: kopfId, name: nm, zwei: f.zwei });
      if (f.art === 'mehr') return wahlen({ optionen: f.optionen || [], wert: antworten[f.id], vorschlag: f.vorschlag, begruendung: f.begruendung, kopf: kopfId, name: nm, mehr: true });
      if (f.art === 'janein') return wahlen({ optionen: JA_NEIN, wert: antworten[f.id], vorschlag: f.vorschlag, begruendung: f.begruendung, kopf: kopfId, name: nm, zwei: true });
      return '';
    }
    /* Regel 4: unter Kacheln steht der Text der GEWÄHLTEN Option (meine Empfehlung: ihre Begründung, sonst ihr info) */
    function wahlText(f) {
      var op = optionVon(f.optionen || [], antworten[f.id]); if (!op) return { text: '', empf: false };
      var empf = f.vorschlag != null && op.wert === f.vorschlag;
      return { text: empf ? (op.grund || f.begruendung || op.info || '') : (op.info || ''), empf: empf };
    }
    function vorHTML(f) {
      if (f.art === 'mass' && f.vorschlag && !Array.isArray(f.zoll))
        return '<p class="hw-vorschlag" data-hw-vorschlag-satz><b>Meine Empfehlung: ' + esc(zollText(f.zoll)) + '.</b> <span>' + esc(f.vorschlag) + '</span></p>' +
          '<p class="hw-vorschlag-zurueck" data-hw-vorschlag-zurueck hidden><button type="button" class="hw-knopf-still" data-hw-vorschlag-weg>Zurück zu meiner Empfehlung: ' + esc(zollText(f.zoll)) + '</button></p>';
      if (f.art === 'mass' && f.vorschlag) return '<p class="hw-vorschlag"><b>Meine Empfehlung.</b> <span>' + esc(f.vorschlag) + '</span></p>';
      if (mitBild(f) && f.art === 'wahl') {
        var t = wahlText(f);
        return '<p class="hw-vorschlag hw-vorschlag-wahl' + (t.empf ? '' : ' hw-vorschlag-hinweis') + '" data-hw-wahl-text aria-live="polite"' + (t.text ? '' : ' hidden') + '><span>' + esc(t.text) + '</span></p>';
      }
      if (f.hinweis) return '<p class="hw-vorschlag hw-vorschlag-hinweis"><span>' + esc(f.hinweis) + '</span></p>';
      return '';
    }
    function frageHTML(f) {
      var kopfId = neueId('frage'), dran = modus === 'schritt' && f.id === aktivId;
      return '<section class="hw-frage' + (dran ? ' hw-frage-offen hw-frage-aktiv' : '') + '" data-hw-frage-id="' + esc(f.id) + '" data-hw-art="' + esc(f.art || 'frei') + '"' +
        (mitBild(f) ? ' data-hw-kacheln' : '') + ' aria-labelledby="' + kopfId + '"' + (sichtbarIst(f) ? '' : ' hidden') + '>' +
        '<h3 class="hw-frage-kopf"><button type="button" class="hw-frage-zeile" data-hw-frage-auf aria-describedby="' + kopfId + '-w"' + (modus === 'ende' ? '' : ' tabindex="-1" aria-disabled="true"') + '>' +
        '<span class="hw-frage-nr" aria-hidden="true"></span><span class="hw-frage-name">' + esc(zeilenName(f)) + '</span>' +
        '<span class="hw-frage-wert" id="' + kopfId + '-w" data-hw-frage-wert>' + esc(wertText(f)) + '</span><span class="hw-frage-aendern" aria-hidden="true">' + STIFT + 'ändern</span></button>' +
        '<span class="hw-frage-titel" id="' + kopfId + '" tabindex="-1">' + esc(f.frage || zeilenName(f)) + '</span></h3>' +
        '<div class="hw-frage-auf">' +
        (f.info ? '<p class="hw-frage-info">' + esc(f.info) + '</p>' : '') +
        '<div class="hw-frage-feld">' + feldHTML(f, kopfId) + '</div>' + vorHTML(f) + '</div></section>';
    }
    function frageBinden(f) {
      var s = sec(f.id); if (!s) return;
      var ort = s.querySelector('.hw-frage-feld'), kopfId = s.getAttribute('aria-labelledby'); steuer[f.id] = {};
      if (f.art === 'mass') {
        var mehrere = Array.isArray(f.zoll), l = mehrere ? f.zoll : [f.zoll];
        l.forEach(function (z) {
          var d = document.createElement('div'); ort.appendChild(d);
          var w0 = mehrere ? antworten[f.id][z.key] : antworten[f.id];
          var mitMarke = f.vorschlag && !mehrere ? { marke: z.wert } : {};
          steuer[f.id][z.key || 'wert'] = zollstock(d, mische(mische(mische({}, z), mitMarke), { wert: w0 }), function (w, info) {
            var neu = w;
            if (mehrere) { neu = mische({}, antworten[f.id]); neu[z.key] = w; }
            antworte(f, neu, info.fertig);
          });
        });
      } else if (f.art === 'zahl') {
        var dz = document.createElement('div'); ort.appendChild(dz);
        steuer[f.id].wert = stueckZaehler(dz, mische(mische({ name: zeilenName(f) }, f.zahl || {}), { wert: antworten[f.id] }), function (w) { antworte(f, w, true); });
      } else if (f.art === 'typisch') {
        var dt = document.createElement('div'); ort.appendChild(dt);
        steuer[f.id].wert = typisch(dt, { name: zeilenName(f), optionen: f.optionen || [], beraten: f.beraten, frei: f.frei, platzhalter: f.platzhalter, wert: antworten[f.id], kopf: kopfId },
          function (w, info) { antworte(f, w, info.fertig); });
      } else if (f.art === 'frei' && typeof f.baue === 'function') {
        try { f.baue(ort, antworten[f.id], function (w, fest) { antworte(f, w, fest !== false); }, alle()); } catch (e) { if (window.console) console.warn('HW.fuehrung: Fehler in baue()', e); }
      }
      vorschlagZeigen(f);
    }
    function vorschlagZeigen(f) {
      var s = sec(f.id); if (!s) return;
      if (f.art === 'mass' && !Array.isArray(f.zoll)) {
        var satz = s.querySelector('[data-hw-vorschlag-satz]'), zur = s.querySelector('[data-hw-vorschlag-zurueck]');
        if (!satz || !zur) return;
        var gleichW = Math.abs(antworten[f.id] - f.zoll.wert) < 1e-9;
        satz.hidden = !gleichW; zur.hidden = gleichW;
      } else if (f.art === 'wahl' && mitBild(f)) {
        var p = s.querySelector('[data-hw-wahl-text]'); if (!p) return;
        var t = wahlText(f);
        p.hidden = !t.text; p.classList.toggle('hw-vorschlag-hinweis', !t.empf);
        var sp = p.querySelector('span'); if (sp && sp.textContent !== t.text) sp.textContent = t.text;
      }
    }
    function baueListe() {
      var s = '', gruppe = null;
      fragen.forEach(function (f) {
        if (f.gruppe && f.gruppe !== gruppe) s += '<p class="hw-gruppe" data-hw-gruppe="' + esc(f.gruppe) + '">' + esc(f.gruppe) + '</p>';
        gruppe = f.gruppe || null;
        s += frageHTML(f);
      });
      liste.innerHTML = s; steuer = {};
      bauen = true; try { fragen.forEach(frageBinden); } finally { bauen = false; }
      ordnen();
    }
    /* sichtbare Fragen nummerieren, leere Gruppen ausblenden, Stand oben neu */
    function ordnen() {
      if (!liste) return;
      fragen.forEach(function (f) { var s = sec(f.id); if (s) s.hidden = !sichtbarIst(f); });
      var n = 0, kopf = null, inGruppe = 0;
      Array.prototype.forEach.call(liste.children, function (c) {
        if (c.classList.contains('hw-gruppe')) { if (kopf) kopf.hidden = !inGruppe; kopf = c; inGruppe = 0; return; }
        if (c.hidden) return;
        n++; inGruppe++;
        var nr = c.querySelector('.hw-frage-nr'); if (nr) nr.textContent = n < 10 ? '0' + n : String(n);
      });
      if (kopf) kopf.hidden = !inGruppe;
      standZeigen();
    }
    function aktiv(id) {
      if (id === aktivId) return;
      aktivId = id;
      if (liste) Array.prototype.forEach.call(liste.querySelectorAll('.hw-frage'), function (s) {
        var an = s.getAttribute('data-hw-frage-id') === id;
        s.classList.toggle('hw-frage-aktiv', an && modus === 'schritt');
        s.classList.toggle('hw-frage-offen', an && modus === 'schritt');
      });
      if (id) st.setAttribute('data-hw-frage', id); else st.removeAttribute('data-hw-frage');
      if (modus === 'schritt' && id) st.setAttribute('data-hw-offen', id); else st.removeAttribute('data-hw-offen');
      ruf('beiFrage', id, alle());
    }

    /* ---------- Die drei Zustände ---------- */
    function index() { var l = sichtbare(); for (var i = 0; i < l.length; i++) if (l[i].id === aktivId) return i; return -1; }
    function standZeigen() {
      if (!leiste) return;
      var l = sichtbare(), i = index(), n = l.length, f = i >= 0 ? l[i] : null;
      var zahl = leiste.querySelector('[data-hw-stand]'), gr = leiste.querySelector('[data-hw-stand-gruppe]'), balken = leiste.querySelector('.hw-planer-balken i');
      var t = modus === 'ende' ? 'Fertig: ' + n + ' von ' + n + ' Fragen' : 'Frage ' + Math.max(1, i + 1) + ' von ' + n;
      if (zahl.textContent !== t) zahl.textContent = t;
      gr.textContent = modus === 'schritt' && f && f.gruppe ? f.gruppe : '';
      balken.style.setProperty('--hw-anteil', String(modus === 'ende' ? 1 : n ? (Math.max(0, i) + 1) / n : 0));
      var vor = schrittNav.querySelector('[data-hw-weiter]'), vt = i >= n - 1 ? 'Zum Ergebnis' : 'Weiter';
      if (vor && vor.getAttribute('data-hw-text') !== vt) { vor.setAttribute('data-hw-text', vt); vor.innerHTML = vt + PFEIL_R; }
    }
    function modusSetzen(neu) {
      var alt = modus; modus = neu;
      pult.setAttribute('data-hw-modus', neu); st.setAttribute('data-hw-modus', neu);
      pult.classList.toggle('hw-pult-ganz', neu !== 'start');
      if (neu !== 'start') st.setAttribute('data-hw-ganz', ''); else st.removeAttribute('data-hw-ganz');
      leiste.hidden = neu === 'start'; schrittNav.hidden = neu !== 'schritt';
      Array.prototype.forEach.call(ergebnisEl.querySelectorAll('[data-hw-nur]'), function (k) { k.hidden = k.getAttribute('data-hw-nur') !== neu; });
      Array.prototype.forEach.call(liste.querySelectorAll('[data-hw-frage-auf]'), function (k) {
        if (neu === 'ende') { k.removeAttribute('tabindex'); k.removeAttribute('aria-disabled'); } else { k.setAttribute('tabindex', '-1'); k.setAttribute('aria-disabled', 'true'); }
      });
      if (neu !== 'ende') blattZu();
      if (neu === 'schritt') { if (!mindestHoehe) hoeheMessen(); } else { liste.style.minHeight = ''; }
      if (neu === 'start') mindestHoehe = 0;
      blattSichtPruefen();
      if (alt !== neu) {
        if ((alt === 'start') !== (neu === 'start')) ruf('beiGanz', neu !== 'start', alle());
        ruf('beiModus', neu, alle());
      }
    }
    /* Höhe der Fragen im Schritt: so hoch wie die höchste Frage (die Knöpfe darunter bleiben stehen), wächst nur */
    function hoeheMessen() {
      if (!liste || modus !== 'schritt') return;
      var alt = [], h = 0;
      Array.prototype.forEach.call(liste.querySelectorAll('.hw-frage'), function (s) { alt.push([s, s.className]); });
      liste.style.minHeight = '';
      alt.forEach(function (x) {
        if (x[0].hidden) return;
        alt.forEach(function (y) { y[0].classList.remove('hw-frage-offen'); });
        x[0].classList.add('hw-frage-offen');
        h = Math.max(h, liste.getBoundingClientRect().height);
      });
      alt.forEach(function (x) { x[0].className = x[1]; });
      var grenze = Math.max(320, window.innerHeight * (handy() ? 0.62 : 0.75));
      mindestHoehe = Math.max(mindestHoehe, Math.min(h, grenze), Math.min(liste.getBoundingClientRect().height, 4000));
      liste.style.minHeight = Math.ceil(mindestHoehe) + 'px';
    }
    function hoeheNachziehen() {
      if (modus !== 'schritt' || !liste) return;
      liste.style.minHeight = '';
      var h = liste.getBoundingClientRect().height;
      if (h > mindestHoehe) mindestHoehe = Math.min(h, Math.max(mindestHoehe, window.innerHeight * 0.85));
      liste.style.minHeight = Math.ceil(mindestHoehe) + 'px';
    }
    /* Die neue Frage soll oben im Bild stehen: nur rollen, wenn die Leiste sonst nicht zu sehen wäre */
    function leisteInsBild() {
      if (!leiste || leiste.hidden) return;
      var r = leiste.getBoundingClientRect(), oben = obenFrei() + 8;
      if (r.top >= oben - 1 && r.top < window.innerHeight * 0.55) return;
      if (r.top > oben && r.bottom < window.innerHeight * 0.8) return;
      window.scrollTo({ top: window.scrollY + r.top - oben, behavior: ruhig() ? 'auto' : 'smooth' });
    }
    function geheZu(id, fokusDa) {
      sicher();
      clearTimeout(weiterT); weiterT = 0;
      var f = F(id); if (!f || !sichtbarIst(f)) f = sichtbare()[0]; if (!f) return;
      var anker = modus === 'schritt' ? leiste : pult;
      halte(anker, function () {
        if (modus !== 'schritt') modusSetzen('schritt');
        aktivId = null; aktiv(f.id);
        hoeheNachziehen(); standZeigen();
      });
      leisteInsBild();
      if (fokusDa !== false) {
        var s = sec(f.id), t = s && s.querySelector('.hw-frage-titel');
        fokus(t || s);
      }
    }
    function weiter() {
      var l = sichtbare(), i = index();
      if (modus !== 'schritt') return;
      if (i < 0 || i >= l.length - 1) { zumEnde(); return; }
      geheZu(l[i + 1].id);
    }
    function zurueck() {
      var l = sichtbare(), i = index();
      if (modus === 'ende') { geheZu(l[l.length - 1].id); return; }
      if (modus !== 'schritt') return;
      if (i <= 0) { abbrechen(); return; }
      geheZu(l[i - 1].id);
    }
    function zumEnde() {
      sicher();
      clearTimeout(weiterT); weiterT = 0;
      halte(leiste.hidden ? pult : leiste, function () { modusSetzen('ende'); aktiv(null); standZeigen(); zettelZeigen(); });
      leisteInsBild();
      fokus(ergebnisEl.querySelector('[data-hw-nur="ende"] [data-hw-wende]') || ergebnisEl);
      if (HW.ereignis) HW.ereignis('Planer: fertig geplant', stName, st);
    }
    function abbrechen() {
      sicher();
      clearTimeout(weiterT); weiterT = 0;
      halte(pult, function () {
        zurueckSetzen(); aktivId = null; st.removeAttribute('data-hw-frage');
        modusSetzen('start');
        baueListe(); startMerken();
        ruf('beiStart', alle());
        zettelZeigen();
      });
      var los = ergebnisEl.querySelector('[data-hw-los]');
      var r = pult.getBoundingClientRect(), oben = obenFrei() + 8;
      if (r.top < oben - 1) window.scrollTo({ top: window.scrollY + r.top - oben, behavior: ruhig() ? 'auto' : 'smooth' });
      fokus(los);
    }
    function losPlanen() {
      var l = sichtbare(); if (!l.length) return;
      geheZu(l[0].id);
      if (HW.ereignis) HW.ereignis('Planer: selbst planen', stName, st);
    }
    function antworte(f, wert, fest) {
      antworten[f.id] = kopie(wert);
      if (bauen) return;   // setze() aus baue() während des Aufbaus: nur merken, nichts auslösen
      if (modus === 'schritt' && aktivId !== f.id) aktiv(f.id);
      ruf('beiAntwort', f.id, kopie(wert), alle(), { fest: !!fest });
      vorschlagZeigen(f); ordnen(); zeilenNeu();
      zettelBald(fest);
    }
    /* nach dem Antippen einer Auswahl: kurz zeigen, was gewählt ist, dann die nächste Frage */
    function baldWeiter(f) {
      if (modus !== 'schritt' || f.id !== aktivId || !autoWeiter(f)) return;
      clearTimeout(weiterT);
      var s = sec(f.id); if (s) s.setAttribute('data-hw-gewaehlt', '');
      weiterT = setTimeout(function () { weiterT = 0; if (s) s.removeAttribute('data-hw-gewaehlt'); if (modus === 'schritt' && aktivId === f.id) weiter(); }, ruhig() ? 250 : AUTO_WEITER);
    }

    /* ---------- Preis und das Blatt (klappt unter dem Ergebnis auf: hinten die Anfrage, vorn das Ergebnis im Detail) ---------- */
    function offeneDetails(box) { return Array.prototype.map.call(box.querySelectorAll('details'), function (d) { return d.open; }); }
    function kurzHTML() {
      if (typeof plan.kurz === 'function') return ruf('kurz', alle()) || '';
      var box = zettelEl.querySelector('.hw-zettel-vorn > .hw-zettel-inhalt'); if (!box) return '';
      var p = box.querySelectorAll('.hw-preis'), h = p.length ? null : box.querySelector('h3');
      return p.length ? Array.prototype.map.call(p, function (x) { return x.outerHTML; }).join('') : (h ? '<p class="hw-planer-titel">' + h.innerHTML + '</p>' : '');
    }
    function zettelZeigen() {
      if (zT) { clearTimeout(zT); zT = 0; }
      zZuletzt = Date.now();
      var z = ruf('zettel', alle()) || {};
      ['vorn', 'hinten'].forEach(function (s) {
        var box = zettelEl.querySelector('.hw-zettel-' + s + ' > .hw-zettel-inhalt'); if (!box) return;
        var offen = offeneDetails(box), scrollX = [];
        Array.prototype.forEach.call(box.querySelectorAll('.hw-zettel-quer'), function (q) { scrollX.push(q.scrollLeft); });
        box.innerHTML = z[s] || '';
        Array.prototype.forEach.call(box.querySelectorAll('details'), function (d, i) { if (offen[i] != null) d.open = offen[i]; });
        Array.prototype.forEach.call(box.querySelectorAll('.hw-zettel-quer'), function (q, i) { if (scrollX[i]) q.scrollLeft = scrollX[i]; });
      });
      var e = zettelEl.querySelector('.hw-anfrage-eingang');
      if (e) e.textContent = 'Eingang: ' + eingangText(z.eingang || EINGANG[stName] || 'Sonntag, 21:14 Uhr');
      var k = kurzHTML();
      if (kurzEl.innerHTML !== k) kurzEl.innerHTML = k;
      ruf('beiZettel', seite, alle());
    }
    function zettelBald(sofort) {
      if (!gebaut) return;
      if (sofort) { zettelZeigen(); return; }
      if (zT) return;
      zT = setTimeout(zettelZeigen, Math.max(0, 140 - (Date.now() - zZuletzt)));
    }

    /* ---------- Sichtbar machen ---------- */
    function obenFrei() {
      if (!handy()) return 0;
      var b = st.querySelector('.hw-buehne') || stEl.querySelector('.hw-buehne');
      if (!b || getComputedStyle(b).position !== 'sticky') return 0;
      return b.getBoundingClientRect().height;
    }
    function zeige(el, immer) {
      if (!el) return;
      var r = el.getBoundingClientRect(), oben = obenFrei() + 12;
      if (!immer && r.top >= oben && r.top < window.innerHeight * 0.7) return;
      window.scrollTo({ top: window.scrollY + r.top - oben, behavior: 'auto' });
    }
    function fokus(el) { if (!el) return; if (!el.hasAttribute('tabindex') && !/^(BUTTON|A|INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) el.setAttribute('tabindex', '-1'); try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }
    function wendeKnoepfe(an) { Array.prototype.forEach.call(ergebnisEl.querySelectorAll('[data-hw-wende]'), function (k) { k.setAttribute('aria-expanded', String(an)); }); }
    function blattAuf() {
      if (!blattEl.hidden) return;
      zettelZeigen();
      blattEl.hidden = false;   // klappt direkt unter dem Knopf auf: der Knopf bleibt, wo er ist, nichts scrollt
      st.setAttribute('data-hw-blatt-offen', '');
      wendeKnoepfe(true);
    }
    function blattZu(von) {
      if (!blattEl || blattEl.hidden) return;
      var k = ergebnisEl.querySelector('[data-hw-nur="ende"] [data-hw-wende]'), y = von && von.getBoundingClientRect ? von.getBoundingClientRect().top : null;
      var hatteFokus = !!(document.activeElement && blattEl.contains(document.activeElement));
      blattEl.hidden = true;
      st.removeAttribute('data-hw-blatt-offen');
      wendeKnoepfe(false);
      if (!k || k.closest('[hidden]')) return;
      // Zugeklappt von weiter unten: das Blatt faltet sich in den Knopf zurück (der Knopf erscheint dort, wo der Finger war)
      var r = k.getBoundingClientRect(), oben = obenFrei() + 8;
      if (y != null && (r.top < oben || r.top > window.innerHeight - 60)) window.scrollTo({ top: window.scrollY + r.top - Math.max(oben, Math.min(y, window.innerHeight - 140)), behavior: 'instant' });
      if (von || hatteFokus) fokus(k);
    }
    function wende(s) {
      sicher();
      if (s === 'hinten' && modus !== 'ende') { halte(leiste.hidden ? pult : leiste, function () { modusSetzen('ende'); aktiv(null); standZeigen(); }); }
      seite = s === 'hinten' ? 'hinten' : 'vorn';
      var vorn = zettelEl.querySelector('.hw-zettel-vorn'), hinten = zettelEl.querySelector('.hw-zettel-hinten'), zu = seite === 'hinten' ? hinten : vorn, weg = seite === 'hinten' ? vorn : hinten;
      var warZu = blattEl.hidden;
      zettelEl.setAttribute('data-hw-seite', seite);   // vor dem Öffnen gesetzt: das Blatt erscheint gleich auf der richtigen Seite, ohne Drehung
      zu.removeAttribute('inert'); weg.setAttribute('inert', '');
      if (seite === 'hinten') blattAuf();
      ruf('beiZettel', seite, alle());
      if (!blattEl.hidden) {
        fokus(zu.querySelector('h3') || zu);
        // Wenden mitten im Blatt: der Blattanfang bleibt im Bild (sonst stünde man nach dem Wenden mitten in der anderen Seite)
        if (!warZu) { var r = blattEl.getBoundingClientRect(), oben = obenFrei() + 8; if (r.top < oben) window.scrollTo({ top: window.scrollY + r.top - oben, behavior: 'instant' }); }
      }
    }
    function neu() { abbrechen(); }
    /* Am Handy: steht das Ergebnis (Start, Ende) in der oberen Hälfte, klebt das Modell nicht mehr (es läge sonst darüber). Im Schritt klebt es immer. */
    var blattSicht = false;
    function blattSichtPruefen() {
      var ziele = stEl !== st && ergebnisEl && ergebnisEl.offsetWidth ? [st, stEl] : [st];   // Teil-Pult (Dach-Check, Gaube): auch an der Station
      var an = blattSicht && modus !== 'schritt';
      ziele.forEach(function (t) { if (an) t.setAttribute('data-hw-blatt-sicht', ''); else t.removeAttribute('data-hw-blatt-sicht'); });
    }

    /* ---------- Aufbau ---------- */
    function sicher() {
      if (gebaut) return;
      gebaut = true;
      var satz = plan.satz === false ? '' : (plan.satz || PLANER_SATZ);
      pult.classList.remove('hw-pult-schau');
      pult.classList.add('hw-pult-planer');
      pult.setAttribute('data-hw-modus', 'start');
      pult.innerHTML = (satz ? '<p class="hw-planer-satz">' + esc(satz) + '</p>' : '') +
        '<div class="hw-planer-leiste" hidden><p class="hw-planer-stand"><span class="hw-planer-zahl" data-hw-stand aria-live="polite"></span><span class="hw-planer-gruppe" data-hw-stand-gruppe></span></p>' +
        '<button type="button" class="hw-knopf-still hw-planer-abbrechen" data-hw-abbrechen>Abbrechen</button>' +
        '<span class="hw-planer-balken" aria-hidden="true"><i></i></span></div>' +
        '<div class="hw-fragen"></div>' +
        '<div class="hw-planer-schritt" hidden><button type="button" class="hw-knopf hw-planer-zurueck" data-hw-zurueck>' + PFEIL_L + 'Zurück</button>' +
        '<button type="button" class="hw-knopf-haupt hw-planer-weiter" data-hw-weiter>Weiter' + PFEIL_R + '</button></div>' +
        '<div class="hw-planer-ergebnis" data-hw-ergebnis><div class="hw-planer-kurz" aria-live="polite"></div>' +
        '<div class="hw-planer-knoepfe" data-hw-nur="start"><button type="button" class="hw-knopf-haupt hw-planer-los" data-hw-los>Jetzt selbst planen' + PFEIL_R + '</button></div>' +
        '<div class="hw-planer-knoepfe" data-hw-nur="ende" hidden><button type="button" class="hw-knopf-haupt hw-zettel-wende" data-hw-wende aria-expanded="false" aria-controls="' + blattId + '">So kommt die Anfrage bei dir an</button>' +
        '<button type="button" class="hw-knopf-still" data-hw-vonvorn>Nochmal von vorn</button></div></div>' +
        '<div class="hw-blatt" id="' + blattId + '" role="region" aria-label="Die Anfrage, wie sie bei dir ankommt" hidden>' +
        '<div class="hw-blatt-leiste"><button type="button" class="hw-blatt-zu" data-hw-blatt-zu aria-label="Anfrage zuklappen">' + KREUZ + '</button></div>' +
        '<div class="hw-zettel" data-hw-seite="vorn"><div class="hw-zettel-blatt">' +
        '<section class="hw-zettel-seite hw-zettel-vorn" aria-label="Ergebnis im Detail"><div class="hw-zettel-inhalt"></div>' +
        '<div class="hw-zettel-knoepfe"><button type="button" class="hw-knopf-haupt hw-zettel-wende" data-hw-wende>So kommt die Anfrage bei dir an</button>' +
        '<button type="button" class="hw-knopf-still" data-hw-blatt-zu>Anfrage zuklappen</button></div></section>' +
        '<section class="hw-zettel-seite hw-zettel-hinten" aria-label="Die Anfrage, wie sie bei dir ankommt" inert>' +
        '<p class="hw-demo">' + esc(DEMO) + '</p>' +
        '<div class="hw-anfrage-kopf"><h3 class="hw-anfrage-titel" tabindex="-1">Neue Anfrage über deine Website</h3><p class="hw-anfrage-eingang"></p></div>' +
        '<div class="hw-zettel-inhalt"></div>' +
        '<div class="hw-zettel-knoepfe"><button type="button" class="hw-knopf" data-hw-vorn>Ergebnis im Detail</button>' +
        '<button type="button" class="hw-knopf-still" data-hw-blatt-zu>Anfrage zuklappen</button></div></section></div></div></div>';
      liste = pult.querySelector('.hw-fragen'); zettelEl = pult.querySelector('.hw-zettel'); blattEl = pult.querySelector('.hw-blatt');
      ergebnisEl = pult.querySelector('.hw-planer-ergebnis'); kurzEl = pult.querySelector('.hw-planer-kurz');
      leiste = pult.querySelector('.hw-planer-leiste'); schrittNav = pult.querySelector('.hw-planer-schritt');
      blattEl.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.preventDefault(); blattZu(ergebnisEl.querySelector('[data-hw-nur="ende"] [data-hw-wende]')); } });
      pult.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape' || modus !== 'schritt' || e.defaultPrevented) return;
        if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && e.target.type !== 'radio' && e.target.type !== 'checkbox' && e.target.type !== 'range') return;
        e.preventDefault(); abbrechen();
      });
      zurueckSetzen();
      baueListe(); startMerken();
      st.setAttribute('data-hw-schritt', 'planen'); stEl.setAttribute('data-hw-schritt', 'planen');
      modusSetzen('start');
      ruf('beiStart', alle());
      zettelZeigen();
      if (window.IntersectionObserver) new IntersectionObserver(function (e) {
        var x = e[e.length - 1];
        if (x.isIntersecting) blattSicht = true; else if (x.boundingClientRect.top > 0) blattSicht = false;
        blattSichtPruefen();
      }, { rootMargin: '0px 0px -45% 0px' }).observe(ergebnisEl);
      window.addEventListener('resize', function () { if (modus === 'schritt') { mindestHoehe = 0; hoeheMessen(); } });
    }

    pult.addEventListener('pointerdown', function (e) { if (e.target.closest && e.target.closest('.hw-wahl, .hw-typ-knopf')) zeigerZeit = Date.now(); }, { passive: true });
    pult.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('.hw-wahl, .hw-typ-knopf')) zeigerZeit = Date.now(); });
    pult.addEventListener('click', function (e) {
      var k = e.target.closest('button');
      // Auswahl im Schritt: nach dem Antippen (auch der schon gewählten Option) geht es von selbst weiter
      if (modus === 'schritt' && Date.now() - zeigerZeit < 1500) {
        var w = e.target.closest('.hw-wahl input, .hw-typ-knopf'), q = w && w.closest('.hw-frage'), fq = q && F(q.getAttribute('data-hw-frage-id'));
        if (fq && q.closest('.hw-fragen') === liste && !w.closest('[data-hw-eigen]')) { zeigerZeit = 0; setTimeout(function () { baldWeiter(fq); }, 0); }
      }
      if (!k || !pult.contains(k)) return;
      if (k.hasAttribute('data-hw-los')) losPlanen();
      else if (k.hasAttribute('data-hw-weiter')) weiter();
      else if (k.hasAttribute('data-hw-zurueck')) zurueck();
      else if (k.hasAttribute('data-hw-abbrechen')) abbrechen();
      else if (k.hasAttribute('data-hw-vonvorn')) { var l = sichtbare(); if (l.length) geheZu(l[0].id); }
      else if (k.hasAttribute('data-hw-frage-auf')) { if (modus === 'ende') { var q2 = k.closest('.hw-frage'); if (q2) geheZu(q2.getAttribute('data-hw-frage-id')); } }
      else if (k.hasAttribute('data-hw-wende')) { wende('hinten'); HW.ereignis && HW.ereignis('Planer: Anfrage angesehen', stName, st); }
      else if (k.hasAttribute('data-hw-vorn')) wende('vorn');
      else if (k.hasAttribute('data-hw-blatt-zu')) blattZu(k);
      else if (k.hasAttribute('data-hw-vorschlag-weg')) {
        var s = k.closest('.hw-frage'), f = s && F(s.getAttribute('data-hw-frage-id'));
        if (f && steuer[f.id] && steuer[f.id].wert) { steuer[f.id].wert.setze(f.zoll.wert, false); var r = s.querySelector('.hw-zoll-range'); if (r) fokus(r); }
      }
    });
    pult.addEventListener('change', function (e) {
      var r = e.target; if ((r.type !== 'radio' && r.type !== 'checkbox') || r.closest('[data-hw-eigen]')) return;
      var s = r.closest('.hw-frage'), f = s && F(s.getAttribute('data-hw-frage-id')); if (!f) return;
      if (f.art !== 'wahl' && f.art !== 'janein' && f.art !== 'mehr') return;
      var l = f.art === 'janein' ? JA_NEIN : f.optionen; if (!l || !l.length) return;
      var gruppe = r.closest('.hw-wahlen');
      wahlAn(gruppe);
      var w = wahlWert(gruppe, l, r); if (w === null) return;
      antworte(f, w, true);
    });
    pult.addEventListener('focusin', function (e) {
      if ((e.target.type === 'radio' || e.target.type === 'checkbox') && e.target.matches(':focus-visible')) { var l = e.target.closest('.hw-wahl'); if (l) l.classList.add('hw-wahl-fokus'); }
    });
    pult.addEventListener('focusout', function (e) { if (e.target.type === 'radio' || e.target.type === 'checkbox') { var l = e.target.closest('.hw-wahl'); if (l) l.classList.remove('hw-wahl-fokus'); } });
    // Ist die Station im Bild? (basis.css blendet dann am Handy den festen Anfrage-Knopf der Website aus)
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { if (e[e.length - 1].isIntersecting) st.setAttribute('data-hw-im-bild', ''); else st.removeAttribute('data-hw-im-bild'); }).observe(pult);
    // Aufbau gleich nach dem Start der Station (Mikroaufgabe: die Station hat ihre Variablen dann schon gesetzt); jede Methode baut vorher selbst auf
    Promise.resolve().then(sicher);

    function setzeAntwort(id, w, still) {
      sicher();
      var f = F(id); if (!f) return;
      antworten[id] = kopie(w);
      var s = sec(id), t = steuer[id] || {};
      if (f.art === 'mass') {
        if (Array.isArray(f.zoll)) f.zoll.forEach(function (z) { if (t[z.key] && w && w[z.key] != null) t[z.key].setze(w[z.key]); });
        else if (t.wert) t.wert.setze(w);
      } else if (f.art === 'zahl' || f.art === 'typisch') {
        if (t.wert) t.wert.setze(w);
      } else if (s && (f.art === 'wahl' || f.art === 'janein' || f.art === 'mehr')) {
        var l = f.art === 'janein' ? JA_NEIN : (f.optionen || []);
        Array.prototype.forEach.call(s.querySelectorAll('.hw-wahl input'), function (x) { var op = l[+x.value]; x.checked = !!op && (x.type === 'checkbox' ? istIn(op.wert, w || []) : op.wert === w); });
        wahlAn(s);
      } else if (f.art === 'frei') frageNeu(id);
      vorschlagZeigen(f); ordnen(); zeilenNeu(); if (!still) zettelBald(true);
    }
    function setzeAntworten(o) { sicher(); for (var k in o) if (F(k)) setzeAntwort(k, o[k], true); zettelBald(true); }
    function frageNeu(id) {
      sicher();
      var f = F(id), s = sec(id); if (!f || !s) return;
      var d = document.createElement('div'); d.innerHTML = frageHTML(f);
      var n = d.firstChild; s.parentNode.replaceChild(n, s);
      bauen = true; try { frageBinden(f); } finally { bauen = false; } ordnen(); zeileNeu(f);
      if (modus === 'schritt' && f.id === aktivId) hoeheNachziehen();
    }
    return {
      antworten: alle,
      frage: function (k) {
        sicher();
        var f = typeof k === 'number' ? sichtbare()[Math.max(0, k)] : F(k); if (!f) return;
        geheZu(f.id); zeige(leiste, false);
      },
      zettel: function () { sicher(); if (modus !== 'ende') zumEnde(); else zettelZeigen(); zeige(ergebnisEl, false); fokus(ergebnisEl.querySelector('[data-hw-nur="ende"] [data-hw-wende]')); },
      wende: wende, neu: neu,
      schritt: function () { return 'planen'; },
      modus: function () { return modus; },
      weiter: function () { sicher(); weiter(); },
      zurueck: function () { sicher(); zurueck(); },
      zoll: function (key, id) {
        sicher();
        id = id || aktivId;
        if (!id || !steuer[id] || !steuer[id][key || 'wert']) { var f = fragen.filter(function (x) { return steuer[x.id] && steuer[x.id][key || 'wert']; })[0]; id = f ? f.id : null; }
        return id ? steuer[id][key || 'wert'] : null;
      },
      setzeAntwort: setzeAntwort, setzeAntworten: setzeAntworten, frageNeu: frageNeu,
      alleNeu: function () { sicher(); var a = aktivId; baueListe(); if (a && modus === 'schritt') { aktivId = null; aktiv(a); } },
      aktiv: function () { return aktivId; },
      erneuern: function () { sicher(); zettelZeigen(); },
      oeffne: function (id) { sicher(); if (id == null) { if (modus !== 'start') halte(ergebnisEl, function () { modusSetzen('start'); aktiv(null); }); return; } geheZu(id, false); },
      offen: function () { return modus === 'schritt' ? aktivId : null; },
      ganz: function (an) { sicher(); if (an === true && modus === 'start') losPlanen(); else if (an === false && modus !== 'start') abbrechen(); return modus !== 'start'; },
      blattZu: function () { blattZu(); }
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
    zollstock: zollstock, zaehler: stueckZaehler, typisch: typisch, BERATEN: BERATEN, fuehrung: fuehrung,
    KVA: KVA, kva: kva, kvaText: kvaText, brutto: brutto, termine: termine, zuletzt: zuletzt, datum: datum, datumText: datumText, eingangText: eingangText, datumFuellen: datumFuellen, zahl: zahl, buehne: buehne, haus: haus, wahlen: wahlen, wahlBinden: wahlBinden, riss: riss, TEXT_DEMO: DEMO,
    zahlText: zahlText, meter: meter, euro: euro, euroSpanne: euroSpanne, liesZahl: liesZahl, esc: esc, massLinie: massLinie,
    TEXT_OHNE3D: OHNE3D, TEXT_TIPP: TIPP
  });
})();
