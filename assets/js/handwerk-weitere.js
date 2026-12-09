/* handwerk-weitere.js: Station „Weitere Funktionen“ und Abschnitt „Industrie“ (allgemeine Seite). Stations-Bauer 08.12.2026, neu 10.12. (S2).
   Beide Abschnitte tragen data-hw-station="weitere"; die Startfunktion erkennt am id, welcher es ist.
   Weitere: „Bewerbung in unter einer Minute“ am Handy. Ein Tipp je Frage, die nächste kommt von selbst (kein „Weiter“):
     Stelle, Erfahrung, Ab wann (sofort / ab Monat / nach Kündigungsfrist), Führerschein, dann Kontakt (Name, Telefon oder E-Mail, wann erreichbar).
     Das helle Blatt füllt sich mit jedem Tipp, die Uhr misst ehrlich von „Jetzt bewerben“ bis „Absenden“.
   Termin buchen (fünf Werktage ab morgen ohne bundesweite Feiertage, vier Zeiten, manche belegt).
   Industrie: Schalter Deutsch / English / Nederlands übersetzt den ganzen Abschnitt und setzt lang am Abschnitt.
   Verschickt und gebucht wird nichts. Kein 3D, keine Pakete. */
(function () {
  'use strict';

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

  /* ---------- Bewerbung in unter einer Minute ---------- */
  var MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  function abMonaten(n) {   // die nächsten n Monatsersten nach heute
    var h = new Date(), r = [];
    for (var i = 1; i <= n; i++) { var d = new Date(h.getFullYear(), h.getMonth() + i, 1); r.push('ab 1. ' + MONATE[d.getMonth()] + ' ' + d.getFullYear()); }
    return r;
  }
  /* Schritte mit Antworten zum Antippen. key = Zeile im Blatt. unter: Antworten, die eine zweite Auswahl öffnen (bleibt auf demselben Schirm). */
  var BEW = [
    { key: 'stelle', frage: 'Welche Stelle?', werte: function () { return ['Geselle oder Gesellin', 'Azubi', 'Helfer oder Helferin', 'Meister oder Meisterin']; } },
    { key: 'erfahrung', frage: 'Wie viel Erfahrung hast du?', werte: function (a) {
      return a.stelle === 'Azubi' ? ['Schule läuft noch', 'Schule ist fertig', 'Schon ein Praktikum gemacht'] : ['Unter 2 Jahre', '2 bis 5 Jahre', 'Über 5 Jahre'];
    } },
    { key: 'start', frage: 'Ab wann kannst du anfangen?', werte: function () { return ['Sofort', 'Ab einem bestimmten Monat', 'Nach meiner Kündigungsfrist']; },
      unter: {
        'Ab einem bestimmten Monat': { frage: 'Ab welchem Monat?', werte: function () { return abMonaten(6); } },
        'Nach meiner Kündigungsfrist': { frage: 'Wie lang ist deine Kündigungsfrist?', werte: function () { return ['2 Wochen', '4 Wochen', '3 Monate', 'Länger als 3 Monate']; },
          text: function (w) { return 'nach Kündigungsfrist (' + w + ')'; } }
      } },
    { key: 'fuehrerschein', frage: 'Hast du einen Führerschein?', werte: function () { return ['Klasse B', 'Klasse BE (mit Anhänger)', 'Keinen']; } }
  ];
  var ERREICHBAR = ['Vormittags', 'Mittags', 'Ab 17 Uhr', 'Samstags'];
  var KURZTAG = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  var ZEITEN = ['8:00', '10:00', '13:00', '15:30'];

  /* ---------- Übersetzungen Industrie ---------- */
  var SPRACHEN = {
    de: {
      gruppe: 'Sprache dieses Abschnitts',
      titel: 'Für größere Betriebe und Industrie.',
      satz: 'Anfragen landen direkt in dem Programm, mit dem du Kunden und Aufträge verwaltest (CRM oder ERP). Auf Wunsch spricht deine Website mehrere Sprachen. Der Schalter oben übersetzt diesen ganzen Abschnitt.',
      knopf: 'Darüber sprechen',
      eingang: 'So kommt eine Anfrage in deinem Programm an', status: 'Neuer Vorgang angelegt',
      k1: 'Firma', w1: 'Muster Maschinenbau GmbH', k2: 'Ansprechpartnerin', k3: 'Anliegen', w3: '12 Fenster im Bürotrakt tauschen',
      k4: 'Wunschtermin', w4: 'ab Februar', k5: 'Sprache der Anfrage', w5: 'Deutsch', k6: 'Abgelegt in', w6: 'Kunden und Aufträge',
      hinweis: 'So käme die Anfrage in deinem Programm an. In dieser Vorführung wird nichts verschickt.'
    },
    en: {
      gruppe: 'Language of this section',
      titel: 'For larger companies and industry.',
      satz: 'Enquiries go straight into the software you use to manage customers and orders (CRM or ERP). If you like, your website can speak several languages. The switch above translates this whole section.',
      knopf: 'Let’s talk about it',
      eingang: 'How an enquiry arrives in your software', status: 'New case created',
      k1: 'Company', w1: 'Muster Maschinenbau GmbH', k2: 'Contact person', k3: 'Request', w3: 'Replace 12 windows in the office wing',
      k4: 'Preferred date', w4: 'from February', k5: 'Language of enquiry', w5: 'English', k6: 'Filed under', w6: 'Customers and orders',
      hinweis: 'This is how the enquiry would arrive in your software. Nothing is sent in this demo.'
    },
    nl: {
      gruppe: 'Taal van dit onderdeel',
      titel: 'Voor grotere bedrijven en de industrie.',
      satz: 'Aanvragen komen meteen terecht in het programma waarmee je klanten en opdrachten beheert (CRM of ERP). Als je wilt, spreekt je website meerdere talen. De schakelaar hierboven vertaalt dit hele onderdeel.',
      knopf: 'Laten we erover praten',
      eingang: 'Zo komt een aanvraag binnen in je programma', status: 'Nieuw dossier aangemaakt',
      k1: 'Bedrijf', w1: 'Muster Maschinenbau GmbH', k2: 'Contactpersoon', k3: 'Verzoek', w3: '12 ramen in de kantoorvleugel vervangen',
      k4: 'Gewenste datum', w4: 'vanaf februari', k5: 'Taal van de aanvraag', w5: 'Nederlands', k6: 'Opgeslagen in', w6: 'Klanten en opdrachten',
      hinweis: 'Zo zou de aanvraag in je programma binnenkomen. In deze demo wordt niets verzonden.'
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
        terminAntwort.innerHTML = JA + '<span>Gebucht: ' + TAGE[d.getDay()] + ', ' + datum(d) + ', ' + ZEITEN[t.zeit] + ' Uhr.' +
          '<small class="hw-wt-zusammen">So käme der Termin in deinen Kalender, dein Kunde bekäme eine Bestätigung. In dieser Vorführung wird nichts gebucht.</small></span>';
        HW.ereignis('Weitere: Termin gebucht', TAGE[d.getDay()], el);
      }
    });

    /* Bewerbung in unter einer Minute: Handy in der Mitte, Blatt rechts, Uhr links */
    var schirm = el.querySelector('[data-hw-wt-bew]'), uhr = el.querySelector('[data-hw-wt-uhr]'), uhrText = el.querySelector('[data-hw-wt-uhr-text]');
    var bblatt = el.querySelector('[data-hw-wt-bblatt]'), bname = el.querySelector('[data-hw-wt-bname]');
    var startHtml = schirm.innerHTML, uhrStart = uhrText.textContent;
    var a = {}, schritt = 0, unter = null, t0 = 0, tEnde = 0, tick = null;
    var kontakt = { name: '', tel: '', mail: '', erreichbar: [] };
    function mmss(ms) { var s = Math.floor(ms / 1000); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
    function laufe() { clearTimeout(tick); if (!t0 || tEnde) return; uhr.textContent = mmss(Date.now() - t0); tick = setTimeout(laufe, 250); }
    function zeile(key, text) {
      var r = bblatt.querySelector('[data-hw-wt-bz="' + key + '"]'); if (!r) return;
      var alt = r.querySelector('dd').textContent;
      r.classList.toggle('hw-b-offen', !text); r.querySelector('dd').textContent = text || 'noch offen';
      if (text && text !== alt) leuchte(r);
    }
    function blattEingang(an) {
      bblatt.classList.toggle('hw-b-eingang', an);
      el.querySelector('[data-hw-wt-bart]').textContent = an ? 'Eingegangen' : 'Neue Bewerbung über deine Website';
      el.querySelector('[data-hw-wt-bzeit]').innerHTML = an ? 'gerade eben' : 'Sonntag<br>19:42 Uhr';
    }
    function fokus() { var p = schirm.querySelector('[data-hw-wt-fokus]'); if (p) try { p.focus({ preventScroll: true }); } catch (x) {} }
    function kopf(nr) {
      var n = BEW.length + 1;
      return '<p class="hw-wt-handy-schritt"><span>' + nr + ' von ' + n + '</span><i style="--w:' + (nr / n * 100) + '%"></i></p>';
    }
    function zeigeSchritt() {
      if (schritt >= BEW.length) return zeigeKontakt();
      var s = BEW[schritt], u = unter && s.unter ? s.unter[unter] : null, frage = u ? u.frage : s.frage, werte = (u || s).werte(a);
      schirm.innerHTML = kopf(schritt + 1) +
        '<p class="hw-wt-handy-frage" tabindex="-1" data-hw-wt-fokus>' + HW.esc(frage) + '</p>' +
        '<div class="hw-wt-handy-wahl" role="group" aria-label="' + HW.esc(frage) + '">' +
        werte.map(function (w) { return '<button type="button" data-hw-wt-bew-wert="' + HW.esc(w) + '"' + (a[s.key] === w ? ' aria-pressed="true"' : '') + '>' + HW.esc(w) + '</button>'; }).join('') + '</div>' +
        '<button type="button" class="hw-wt-handy-zurueck" data-hw-wt-bew-zurueck>' + (schritt || unter ? 'Zurück' : 'Abbrechen') + '</button>';
    }
    function zeigeKontakt(meldung) {
      var chips = ERREICHBAR.map(function (w) {
        return '<button type="button" class="hw-b-chip" data-hw-wt-bew-erreichbar="' + HW.esc(w) + '" aria-pressed="' + (kontakt.erreichbar.indexOf(w) >= 0) + '">' + HW.esc(w) + '</button>';
      }).join('');
      schirm.innerHTML = kopf(BEW.length + 1) +
        '<p class="hw-wt-handy-frage" tabindex="-1" data-hw-wt-fokus>Wie erreichen wir dich?</p>' +
        '<div class="hw-wt-felder">' +
        '<label class="hw-wt-feld"><span>Name</span><input type="text" autocomplete="name" data-hw-wt-bew-feld="name" value="' + HW.esc(kontakt.name) + '"></label>' +
        '<label class="hw-wt-feld"><span>Telefon</span><input type="tel" inputmode="tel" autocomplete="tel" data-hw-wt-bew-feld="tel" value="' + HW.esc(kontakt.tel) + '"></label>' +
        '<label class="hw-wt-feld"><span>oder E-Mail</span><input type="email" inputmode="email" autocomplete="email" data-hw-wt-bew-feld="mail" value="' + HW.esc(kontakt.mail) + '"></label>' +
        '</div>' +
        '<p class="hw-wt-label" id="hw-wt-erreichbar-l">Wann bist du gut erreichbar?</p>' +
        '<div class="hw-b-chips hw-wt-erreichbar" role="group" aria-labelledby="hw-wt-erreichbar-l">' + chips + '</div>' +
        '<p class="hw-wt-handy-meldung" data-hw-wt-bew-meldung role="alert">' + (meldung || '') + '</p>' +
        '<button type="button" class="hw-knopf-haupt hw-wt-handy-los" data-hw-wt-bew-senden>Bewerbung absenden</button>' +
        '<button type="button" class="hw-wt-handy-zurueck" data-hw-wt-bew-zurueck>Zurück</button>';
    }
    function pruefe() {
      if (!kontakt.name.trim()) return ['Bitte trag noch deinen Namen ein.', 'name'];
      var tel = kontakt.tel.replace(/\D/g, ''), mail = kontakt.mail.trim();
      if (tel.length < 6 && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) return ['Bitte trag eine Telefonnummer oder E-Mail ein, damit wir dich erreichen.', tel || !mail ? 'tel' : 'mail'];
      return null;
    }
    function fertig() {
      tEnde = Date.now(); clearTimeout(tick); uhr.textContent = mmss(tEnde - t0);
      uhrText.textContent = 'So lange hat deine Bewerbung gedauert.';
      blattEingang(true);
      ['tel', 'mail'].forEach(function (k) {   // die nicht genutzte Kontaktzeile zeigt einen Strich statt „noch offen“
        var r = bblatt.querySelector('[data-hw-wt-bz="' + k + '"]'); if (r && !kontakt[k].trim()) { r.classList.remove('hw-b-offen'); r.querySelector('dd').textContent = '–'; }
      });
      var wie = kontakt.tel.replace(/\D/g, '').length >= 6 ? 'telefonisch' : 'per E-Mail';
      schirm.innerHTML = '<p class="hw-wt-handy-titel" tabindex="-1" data-hw-wt-fokus>Danke, ' + HW.esc(kontakt.name.trim().split(/\s+/)[0]) + '!</p>' +
        '<p class="hw-wt-handy-satz">Deine Bewerbung ist da. Wir melden uns ' + wie +
        (kontakt.erreichbar.length ? ', am besten ' + HW.esc(kontakt.erreichbar.join(', ').toLowerCase().replace('ab 17 uhr', 'ab 17 Uhr')) : '') + '.</p>' +
        '<p class="hw-wt-handy-zeit"><b>' + mmss(tEnde - t0) + '</b> Minuten</p>' +
        '<button type="button" class="hw-knopf-still" data-hw-wt-bew-neu>Noch einmal</button>';
      HW.ereignis('Weitere: Bewerbung', a.stelle || '', el);
    }
    function neuStart() {
      a = {}; schritt = 0; unter = null; t0 = 0; tEnde = 0; clearTimeout(tick);
      kontakt = { name: '', tel: '', mail: '', erreichbar: [] };
      uhr.textContent = '0:00'; uhrText.textContent = uhrStart; blattEingang(false); bname.textContent = 'Name kommt noch';
      BEW.forEach(function (s) { zeile(s.key, ''); }); ['tel', 'mail', 'erreichbar'].forEach(function (k) { zeile(k, ''); });
      schirm.innerHTML = startHtml;
      var k = schirm.querySelector('[data-hw-wt-bew-los]'); if (k) k.focus({ preventScroll: true });
    }
    schirm.addEventListener('click', function (e) {
      if (e.target.closest('[data-hw-wt-bew-los]')) {
        t0 = Date.now(); tEnde = 0; laufe(); uhrText.textContent = 'läuft …'; zeigeSchritt(); fokus(); HW.ereignis('Weitere: Bewerbung gestartet', '', el); return;
      }
      var w = e.target.closest('[data-hw-wt-bew-wert]');
      if (w) {
        var s = BEW[schritt], wert = w.getAttribute('data-hw-wt-bew-wert');
        if (!unter && s.unter && s.unter[wert]) { unter = wert; zeigeSchritt(); fokus(); return; }
        var u = unter && s.unter ? s.unter[unter] : null;
        a[s.key] = u && u.text ? u.text(wert) : wert;
        if (s.key === 'stelle' && a.erfahrung) { delete a.erfahrung; zeile('erfahrung', ''); }
        zeile(s.key, a[s.key]); unter = null; schritt++; zeigeSchritt(); fokus(); return;
      }
      var r = e.target.closest('[data-hw-wt-bew-erreichbar]');
      if (r) {
        var x = r.getAttribute('data-hw-wt-bew-erreichbar'), i = kontakt.erreichbar.indexOf(x);
        if (i >= 0) kontakt.erreichbar.splice(i, 1); else kontakt.erreichbar.push(x);
        kontakt.erreichbar.sort(function (p, q) { return ERREICHBAR.indexOf(p) - ERREICHBAR.indexOf(q); });
        r.setAttribute('aria-pressed', String(i < 0));
        zeile('erreichbar', kontakt.erreichbar.join(', '));
        return;
      }
      if (e.target.closest('[data-hw-wt-bew-senden]')) {
        var f = pruefe();
        if (f) {
          var m = schirm.querySelector('[data-hw-wt-bew-meldung]'); m.textContent = f[0];
          var feld = schirm.querySelector('[data-hw-wt-bew-feld="' + f[1] + '"]'); if (feld) feld.focus({ preventScroll: true });
          return;
        }
        fertig(); fokus(); return;
      }
      if (e.target.closest('[data-hw-wt-bew-zurueck]')) {
        if (unter) { unter = null; zeigeSchritt(); fokus(); return; }
        if (!schritt) { neuStart(); return; }
        schritt--; zeigeSchritt(); fokus(); return;
      }
      if (e.target.closest('[data-hw-wt-bew-neu]')) neuStart();
    });
    schirm.addEventListener('input', function (e) {
      var k = e.target.getAttribute && e.target.getAttribute('data-hw-wt-bew-feld'); if (!k) return;
      kontakt[k] = e.target.value;
      if (k === 'name') bname.textContent = e.target.value.trim() || 'Name kommt noch';
      else zeile(k, e.target.value.trim());
      var m = schirm.querySelector('[data-hw-wt-bew-meldung]'); if (m && m.textContent && !pruefe()) m.textContent = '';
    });
    schirm.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.matches && e.target.matches('[data-hw-wt-bew-feld]')) {
        e.preventDefault(); var b = schirm.querySelector('[data-hw-wt-bew-senden]'); if (b) b.click();
      }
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
