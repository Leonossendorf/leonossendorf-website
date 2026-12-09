/* handwerk-weitere.js: Station „Weitere Funktionen“ und Abschnitt „Industrie“ (allgemeine Seite). Stations-Bauer 08.12.2026.
   Beide Abschnitte tragen data-hw-station="weitere"; die Startfunktion erkennt am id, welcher es ist.
   Weitere (Neubau Schauraum, Helfer B, 09.12.): Bewerbung in einer Minute (Handy, vier Tipps, Uhr, Blatt füllt sich), Postleitzahl
   (Beispielregel: beginnt mit 48 = im Gebiet), Termin buchen (fünf Werktage ab morgen ohne bundesweite Feiertage, vier Zeiten, manche belegt).
   Industrie: Schalter Deutsch / English / Nederlands übersetzt den ganzen Abschnitt und setzt lang am Abschnitt.
   Gesendet wird nichts. Kein 3D, keine Pakete. */
(function () {
  'use strict';

  /* ---------- Beispielregel Einsatzgebiet (steht genauso sichtbar auf der Seite) ---------- */
  function imGebiet(plz) { return /^48\d{3}$/.test(plz); }

  /* ---------- Werktage ---------- */
  var TAGE = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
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

  /* ---------- Bewerbung in einer Minute ---------- */
  var BEW = [
    { frage: 'Welche Stelle?', werte: function () { return ['Geselle oder Gesellin', 'Helfer oder Helferin', 'Ausbildung', 'Meister oder Meisterin']; } },
    { frage: 'Wie viel Erfahrung hast du?', werte: function (a) {
      return a[0] === 'Ausbildung' ? ['Schule läuft noch', 'Schule ist fertig', 'Schon ein Praktikum gemacht'] : ['Unter 2 Jahre', '2 bis 5 Jahre', 'Über 5 Jahre'];
    } },
    { frage: 'Ab wann kannst du anfangen?', werte: function () { return ['Sofort', 'In einem Monat', 'Später']; } },
    { frage: 'Wie sollen wir uns melden?', werte: function () { return ['Rückruf', 'WhatsApp']; } }
  ];
  var KURZTAG = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  var ZEITEN = ['8:00', '10:00', '13:00', '15:30'];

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
    function leuchte(x) {
      if (!x || HW.ruhig()) return;
      x.classList.remove('hw-b-neu'); void x.offsetWidth; x.classList.add('hw-b-neu');
      setTimeout(function () { x.classList.remove('hw-b-neu'); }, 1100);
    }
    /* Postleitzahl */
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
      plzAntwort.innerHTML = (ja ? JA : NEIN) + '<span>' + (ja ? 'Ja, ' + HW.esc(plz) + ' liegt im Einsatzgebiet.' : 'Das ist leider außerhalb des Gebiets.') + '</span>';
      if (plzGemeldet !== plz) { plzGemeldet = plz; HW.ereignis('Weitere: Postleitzahl', ja ? 'im Gebiet' : 'zu weit', el); }
    }
    feld.addEventListener('input', pruefePlz);
    feld.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); pruefePlz(); } });

    /* Termin buchen: fünf Werktage, vier Zeiten, manche belegt (Beispiel) */
    var tage = naechsteWerktage(5), tagBox = el.querySelector('[data-hw-wt-tage]'), zeitBox = el.querySelector('[data-hw-wt-zeiten]');
    var buchen = el.querySelector('[data-hw-wt-buchen]'), terminAntwort = el.querySelector('[data-hw-wt-termin-antwort]'), t = { tag: null, zeit: null };
    function belegt(i, j) { return (i * 2 + j) % 5 === 1; }
    tagBox.innerHTML = tage.map(function (d, i) {
      return '<button type="button" class="hw-b-chip hw-wt-tag" data-hw-wt-tag="' + i + '" aria-pressed="false" aria-label="' + TAGE[d.getDay()] + ', ' + datum(d) + '">' +
        '<span>' + KURZTAG[d.getDay()] + '</span><b>' + datum(d) + '</b></button>';
    }).join('');
    function zeiten() {
      zeitBox.innerHTML = ZEITEN.map(function (z, j) {
        var weg = t.tag == null || belegt(t.tag, j);
        return '<button type="button" class="hw-b-chip hw-wt-zeit" data-hw-wt-zeit="' + j + '" aria-pressed="' + (t.zeit === j) + '"' + (weg ? ' disabled' : '') + '>' +
          z + (t.tag != null && belegt(t.tag, j) ? '<small>belegt</small>' : '') + '</button>';
      }).join('');
      buchen.disabled = t.tag == null || t.zeit == null;
    }
    zeiten();
    el.querySelector('[data-hw-wt-termin]').addEventListener('click', function (e) {
      var k = e.target.closest('[data-hw-wt-tag]'), z = e.target.closest('[data-hw-wt-zeit]');
      if (k) {
        t.tag = +k.getAttribute('data-hw-wt-tag'); if (t.zeit != null && belegt(t.tag, t.zeit)) t.zeit = null;
        Array.prototype.forEach.call(tagBox.children, function (x) { x.setAttribute('aria-pressed', String(x === k)); });
        zeiten(); terminAntwort.removeAttribute('data-hw-wt-stand');
        terminAntwort.textContent = t.zeit == null ? 'Jetzt eine Uhrzeit.' : 'Bereit zum Buchen.';
      } else if (z && !z.disabled) {
        t.zeit = +z.getAttribute('data-hw-wt-zeit'); zeiten(); terminAntwort.removeAttribute('data-hw-wt-stand'); terminAntwort.textContent = 'Bereit zum Buchen.';
        var neu = zeitBox.querySelector('[data-hw-wt-zeit="' + t.zeit + '"]'); if (neu) neu.focus({ preventScroll: true });
      } else if (e.target.closest('[data-hw-wt-buchen]') && t.tag != null && t.zeit != null) {
        var d = tage[t.tag];
        terminAntwort.setAttribute('data-hw-wt-stand', 'ja');
        terminAntwort.innerHTML = JA + '<span>Gebucht: ' + TAGE[d.getDay()] + ', ' + datum(d) + ', ' + ZEITEN[t.zeit] + '\u00a0Uhr.' +
          '<small class="hw-wt-zusammen">Dein Kunde bekommt eine Bestätigung per E-Mail, du den Termin im Kalender. Vorführung: gebucht wurde nichts.</small></span>';
        HW.ereignis('Weitere: Termin gebucht', TAGE[d.getDay()], el);
      }
    });

    /* Bewerbung in einer Minute: Handy links, Blatt rechts, Uhr misst die Zeit */
    var schirm = el.querySelector('[data-hw-wt-bew]'), uhr = el.querySelector('[data-hw-wt-uhr]'), bblatt = el.querySelector('[data-hw-wt-bblatt]');
    var antw = [], t0 = 0, tEnde = 0, tick = null, startHtml = schirm.innerHTML;
    function mmss(ms) { var s = Math.floor(ms / 1000); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
    function laufe() { clearTimeout(tick); if (!t0 || tEnde) return; uhr.textContent = mmss(Date.now() - t0); tick = setTimeout(laufe, 250); }
    function blattZeile(i, text) {
      var r = bblatt.querySelector('[data-hw-wt-bz="' + i + '"]'); if (!r) return;
      r.classList.toggle('hw-b-offen', !text); r.querySelector('dd').textContent = text || 'noch offen';
      if (text) leuchte(r);
    }
    function blattEingang(an) {
      bblatt.classList.toggle('hw-b-eingang', an);
      el.querySelector('[data-hw-wt-bart]').textContent = an ? 'Eingegangen' : 'Neue Bewerbung über deine Website';
      el.querySelector('[data-hw-wt-bzeit]').innerHTML = an ? 'gerade eben' : 'Sonntag<br>19:42 Uhr';
    }
    function zeigeBew() {
      var i = antw.length;
      for (var j = 0; j < BEW.length; j++) blattZeile(j, antw[j] || '');
      if (i >= BEW.length) {
        tEnde = Date.now(); clearTimeout(tick); uhr.textContent = mmss(tEnde - t0);
        blattEingang(true);
        schirm.innerHTML = '<p class="hw-wt-handy-titel" tabindex="-1" data-hw-wt-fokus>Geschafft.</p>' +
          '<p class="hw-wt-handy-satz">Deine Bewerbung ist da. Wir melden uns ' + (antw[3] === 'WhatsApp' ? 'per WhatsApp' : 'mit einem Rückruf') + '.</p>' +
          '<p class="hw-wt-handy-zeit"><b>' + mmss(tEnde - t0) + '</b> Minuten</p>' +
          '<p class="hw-wt-handy-klein">Auf der echten Seite kommen hier noch Vorname und Handynummer dazu.</p>' +
          '<button type="button" class="hw-knopf-still" data-hw-wt-bew-neu>Noch einmal</button>';
        HW.ereignis('Weitere: Bewerbung', antw[0], el);
        return;
      }
      var s = BEW[i], werte = s.werte(antw);
      schirm.innerHTML = '<p class="hw-wt-handy-schritt"><span>' + (i + 1) + ' von ' + BEW.length + '</span><i style="--w:' + ((i + 1) / BEW.length * 100) + '%"></i></p>' +
        '<p class="hw-wt-handy-frage" tabindex="-1" data-hw-wt-fokus>' + HW.esc(s.frage) + '</p>' +
        '<div class="hw-wt-handy-wahl" role="group" aria-label="' + HW.esc(s.frage) + '">' +
        werte.map(function (w) { return '<button type="button" data-hw-wt-bew-wert="' + HW.esc(w) + '">' + HW.esc(w) + '</button>'; }).join('') + '</div>' +
        '<button type="button" class="hw-wt-handy-zurueck" data-hw-wt-bew-zurueck>' + (i ? 'Zurück' : 'Abbrechen') + '</button>';
    }
    function fokus() { var p = schirm.querySelector('[data-hw-wt-fokus]'); if (p) p.focus({ preventScroll: true }); }
    function neuStart() {
      antw = []; t0 = 0; tEnde = 0; clearTimeout(tick); uhr.textContent = '0:00'; blattEingang(false);
      for (var j = 0; j < BEW.length; j++) blattZeile(j, '');
      schirm.innerHTML = startHtml;
      var k = schirm.querySelector('[data-hw-wt-bew-los]'); if (k) k.focus({ preventScroll: true });
    }
    schirm.addEventListener('click', function (e) {
      if (e.target.closest('[data-hw-wt-bew-los]')) { antw = []; t0 = Date.now(); tEnde = 0; laufe(); zeigeBew(); fokus(); HW.ereignis('Weitere: Bewerbung gestartet', '', el); return; }
      var w = e.target.closest('[data-hw-wt-bew-wert]');
      if (w) { antw.push(w.getAttribute('data-hw-wt-bew-wert')); zeigeBew(); fokus(); return; }
      if (e.target.closest('[data-hw-wt-bew-zurueck]')) { if (!antw.length) { neuStart(); return; } antw.pop(); zeigeBew(); fokus(); return; }
      if (e.target.closest('[data-hw-wt-bew-neu]')) neuStart();
    });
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
