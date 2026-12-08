/* handwerk-weitere.js: Station „Weitere Funktionen“ und Abschnitt „Industrie“ (allgemeine Seite). Stations-Bauer 08.12.2026.
   Beide Abschnitte tragen data-hw-station="weitere"; die Startfunktion erkennt am id, welcher es ist.
   Weitere: drei Zeilen antworten sofort. Postleitzahl (Beispielregel: beginnt mit 48 = im Gebiet), Aufmaß (die nächsten drei
   Werktage ab morgen, Mo bis Fr, ohne bundesweite Feiertage und ohne 24. und 31.12.), Bewerbung in drei Tipps (eine Frage nach der anderen).
   Industrie: Schalter Deutsch / English / Nederlands übersetzt den ganzen Abschnitt und setzt lang am Abschnitt.
   Gesendet wird nichts. Kein 3D, keine Pakete. */
(function () {
  'use strict';

  /* ---------- Beispielregel Einsatzgebiet (steht genauso sichtbar auf der Seite) ---------- */
  function imGebiet(plz) { return /^48\d{3}$/.test(plz); }

  /* ---------- Werktage ---------- */
  var TAGE = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  var SLOTS = ['8 bis 10 Uhr', '13 bis 15 Uhr', '10 bis 12 Uhr'];
  function ostern(j) {   // Gaußsche Osterformel (Gregorianisch), liefert Date
    var a = j % 19, b = Math.floor(j / 100), c = j % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
      h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
      mo = Math.floor((h + l - 7 * m + 114) / 31), ta = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(j, mo - 1, ta);
  }
  function frei(d) {
    var md = (d.getMonth() + 1) + '-' + d.getDate();
    if (['1-1', '5-1', '10-3', '12-24', '12-25', '12-26', '12-31'].indexOf(md) >= 0) return true;
    var o = ostern(d.getFullYear()), t = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - o) / 864e5);
    return [-2, 1, 39, 50].indexOf(t) >= 0;   // Karfreitag, Ostermontag, Himmelfahrt, Pfingstmontag
  }
  function naechsteWerktage(n) {
    var heute = new Date(), d = new Date(heute.getFullYear(), heute.getMonth(), heute.getDate()), r = [];
    while (r.length < n) {
      d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
      var w = d.getDay();
      if (w !== 0 && w !== 6 && !frei(d)) r.push(d);
    }
    return r;
  }
  function datum(d) { return d.getDate() + '.' + (d.getMonth() + 1) + '.'; }

  /* ---------- Bewerbung ---------- */
  var BEW = [
    { frage: 'Was suchst du?', werte: function () { return ['Feste Stelle', 'Ausbildung', 'Aushilfe']; } },
    { frage: 'Wie viel Erfahrung hast du?', werte: function (a) {
      return a[0] === 'Ausbildung' ? ['Noch in der Schule', 'Schule ist fertig', 'Schon ein Praktikum gemacht'] : ['Unter 2 Jahre', '2 bis 5 Jahre', 'Über 5 Jahre'];
    } },
    { frage: 'Wann dürfen wir anrufen?', werte: function () { return ['Vormittags', 'Nachmittags', 'Abends']; } }
  ];

  /* ---------- Übersetzungen Industrie ---------- */
  var SPRACHEN = {
    de: {
      gruppe: 'Sprache dieses Abschnitts',
      titel: 'Für größere Betriebe und Industrie.',
      satz: 'Anfragen landen direkt in dem Programm, mit dem du Kunden und Aufträge verwaltest (CRM oder ERP). Auf Wunsch spricht deine Website mehrere Sprachen.',
      schalter: 'Probier den Schalter oben: Er übersetzt diesen ganzen Abschnitt.',
      knopf: 'Darüber sprechen',
      eingang: 'So kommt eine Anfrage in deinem Programm an', status: 'Neuer Vorgang angelegt',
      k1: 'Firma', w1: 'Muster Maschinenbau GmbH', k2: 'Ansprechpartnerin', k3: 'Anliegen', w3: '12 Fenster im Bürotrakt tauschen',
      k4: 'Wunschtermin', w4: 'ab Februar', k5: 'Sprache der Anfrage', w5: 'Deutsch', k6: 'Abgelegt in', w6: 'Kunden und Aufträge',
      hinweis: 'Beispiel mit erfundenen Angaben. Gesendet wird nichts.'
    },
    en: {
      gruppe: 'Language of this section',
      titel: 'For larger companies and industry.',
      satz: 'Enquiries go straight into the software you use to manage customers and orders (CRM or ERP). If you like, your website can speak several languages.',
      schalter: 'Try the switch above: it translates this whole section.',
      knopf: 'Let’s talk about it',
      eingang: 'How an enquiry arrives in your software', status: 'New case created',
      k1: 'Company', w1: 'Muster Maschinenbau GmbH', k2: 'Contact person', k3: 'Request', w3: 'Replace 12 windows in the office wing',
      k4: 'Preferred date', w4: 'from February', k5: 'Language of enquiry', w5: 'English', k6: 'Filed under', w6: 'Customers and orders',
      hinweis: 'Example with made-up details. Nothing is sent.'
    },
    nl: {
      gruppe: 'Taal van dit onderdeel',
      titel: 'Voor grotere bedrijven en de industrie.',
      satz: 'Aanvragen komen meteen terecht in het programma waarmee je klanten en opdrachten beheert (CRM of ERP). Als je wilt, spreekt je website meerdere talen.',
      schalter: 'Probeer de schakelaar hierboven: die vertaalt dit hele onderdeel.',
      knopf: 'Laten we erover praten',
      eingang: 'Zo komt een aanvraag binnen in je programma', status: 'Nieuw dossier aangemaakt',
      k1: 'Bedrijf', w1: 'Muster Maschinenbau GmbH', k2: 'Contactpersoon', k3: 'Verzoek', w3: '12 ramen in de kantoorvleugel vervangen',
      k4: 'Gewenste datum', w4: 'vanaf februari', k5: 'Taal van de aanvraag', w5: 'Nederlands', k6: 'Opgeslagen in', w6: 'Klanten en opdrachten',
      hinweis: 'Voorbeeld met verzonnen gegevens. Er wordt niets verzonden.'
    }
  };

  var JA = '<svg class="hw-wt-zeichen" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>';
  var NEIN = '<svg class="hw-wt-zeichen" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  function weitere(el, HW) {
    /* Zeile 1: Postleitzahl */
    var feld = el.querySelector('[data-hw-wt-plz]'), plzAntwort = el.querySelector('[data-hw-wt-plz-antwort]'), plzGemeldet = '';
    function pruefePlz() {
      var roh = feld.value, plz = roh.replace(/\D/g, '').slice(0, 5);
      if (plz !== roh) feld.value = plz;
      if (plz.length < 5) {
        plzAntwort.removeAttribute('data-hw-wt-stand');
        plzAntwort.textContent = plz.length ? 'Noch ' + (5 - plz.length) + (5 - plz.length === 1 ? ' Ziffer.' : ' Ziffern.') : 'Tipp fünf Ziffern ein.';
        return;
      }
      var ja = imGebiet(plz);
      plzAntwort.setAttribute('data-hw-wt-stand', ja ? 'ja' : 'nein');
      plzAntwort.innerHTML = (ja ? JA : NEIN) + '<span>' + (ja ? 'Ja, ' + HW.esc(plz) + ' liegt im Einsatzgebiet.' : 'Das ist leider zu weit.') + '</span>';
      if (plzGemeldet !== plz) { plzGemeldet = plz; HW.ereignis('Weitere: Postleitzahl', ja ? 'im Gebiet' : 'zu weit', el); }
    }
    feld.addEventListener('input', pruefePlz);
    feld.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); pruefePlz(); } });

    /* Zeile 2: Aufmaß */
    var tage = naechsteWerktage(3), knoepfe = el.querySelectorAll('[data-hw-wt-tag]'), tagAntwort = el.querySelector('[data-hw-wt-tag-antwort]');
    Array.prototype.forEach.call(knoepfe, function (k, i) {
      var d = tage[i];
      k.querySelector('[data-hw-wt-tagname]').textContent = TAGE[d.getDay()] + ', ' + datum(d);
      k.addEventListener('click', function () {
        Array.prototype.forEach.call(knoepfe, function (x) { var an = x === k; x.classList.toggle('hw-wahl-an', an); x.setAttribute('aria-pressed', an ? 'true' : 'false'); });
        tagAntwort.setAttribute('data-hw-wt-stand', 'ja');
        tagAntwort.innerHTML = JA + '<span>' + TAGE[d.getDay()] + ', ' + SLOTS[i] + ' ist vorgemerkt.</span>';
        HW.ereignis('Weitere: Aufmaß', TAGE[d.getDay()], el);
      });
    });

    /* Zeile 3: Bewerbung in drei Tipps */
    var bew = el.querySelector('[data-hw-wt-bew]'), bewAntwort = el.querySelector('[data-hw-wt-bew-antwort]'), antw = [];
    function zeigeBew() {
      var i = antw.length;
      if (i >= BEW.length) {
        bew.innerHTML = '';
        bew.hidden = true;
        // eigener kurzer Text je Antwort (nicht einfach klein schreiben: „Schule ist fertig“ bliebe sonst falsch „schule“)
        var KURZ = { 'Noch in der Schule': 'noch in der Schule', 'Schule ist fertig': 'Schule fertig', 'Schon ein Praktikum gemacht': 'schon ein Praktikum',
          'Unter 2 Jahre': 'unter 2 Jahre Erfahrung', '2 bis 5 Jahre': '2 bis 5 Jahre Erfahrung', 'Über 5 Jahre': 'über 5 Jahre Erfahrung' };
        var erf = KURZ[antw[1]] || antw[1];
        bewAntwort.hidden = false;
        bewAntwort.setAttribute('data-hw-wt-stand', 'ja');
        bewAntwort.innerHTML = JA + '<span><b tabindex="-1" data-hw-wt-fertig>Fertig. Ganz ohne Anschreiben.</b>' +
          '<small class="hw-wt-zusammen">' + HW.esc(antw[0] + ', ' + erf + ', Rückruf ' + antw[2].toLowerCase() + '.') + '</small>' +
          '<button type="button" class="hw-knopf-still" data-hw-wt-bew-neu>Noch einmal</button></span>';
        var f = bewAntwort.querySelector('[data-hw-wt-fertig]'); if (f) f.focus({ preventScroll: true });
        HW.ereignis('Weitere: Bewerbung', antw[0], el);
        return;
      }
      bew.hidden = false; bewAntwort.hidden = true; bewAntwort.innerHTML = '';
      var s = BEW[i], werte = s.werte(antw);
      bew.innerHTML = '<p class="hw-wt-schritt" tabindex="-1" data-hw-wt-bew-schritt>Tipp ' + (i + 1) + ' von 3: ' + HW.esc(s.frage) + '</p>' +
        '<div class="hw-wt-bew-wahl" role="group" aria-label="' + HW.esc(s.frage) + '">' +
        werte.map(function (w) { return '<button type="button" class="hw-wahl" data-hw-wt-bew-wert="' + HW.esc(w) + '"><span class="hw-wahl-text">' + HW.esc(w) + '</span></button>'; }).join('') +
        '</div>' + (i > 0 ? '<button type="button" class="hw-knopf-still hw-wt-zurueck" data-hw-wt-bew-zurueck>Zurück</button>' : '');
    }
    function fokusSchritt() { var p = bew.querySelector('[data-hw-wt-bew-schritt]'); if (p) p.focus({ preventScroll: true }); }
    el.addEventListener('click', function (e) {
      var w = e.target.closest('[data-hw-wt-bew-wert]');
      if (w && bew.contains(w)) { antw.push(w.getAttribute('data-hw-wt-bew-wert')); zeigeBew(); fokusSchritt(); return; }
      if (e.target.closest('[data-hw-wt-bew-zurueck]')) { antw.pop(); zeigeBew(); fokusSchritt(); return; }
      if (e.target.closest('[data-hw-wt-bew-neu]')) { antw = []; zeigeBew(); fokusSchritt(); }
    });
    zeigeBew();
  }

  function industrie(el, HW) {
    var knoepfe = el.querySelectorAll('[data-hw-in-lang]'), gruppe = el.querySelector('[data-hw-in-sprachen]');
    function setze(sp) {
      var t = SPRACHEN[sp]; if (!t) return;
      el.setAttribute('lang', sp);
      Array.prototype.forEach.call(el.querySelectorAll('[data-hw-in-t]'), function (x) {
        var key = x.getAttribute('data-hw-in-t'); if (t[key] != null) x.textContent = t[key];
      });
      if (gruppe) gruppe.setAttribute('aria-label', t.gruppe);
      Array.prototype.forEach.call(knoepfe, function (k) { k.setAttribute('aria-pressed', k.getAttribute('data-hw-in-lang') === sp ? 'true' : 'false'); });
    }
    Array.prototype.forEach.call(knoepfe, function (k) {
      k.addEventListener('click', function () { var sp = k.getAttribute('data-hw-in-lang'); setze(sp); HW.ereignis('Industrie: Sprache', sp, el); });
    });
  }

  HW.station('weitere', function (el, HW) {
    if (el.id === 'hw-industrie') industrie(el, HW);
    else weitere(el, HW);
  });
})();
