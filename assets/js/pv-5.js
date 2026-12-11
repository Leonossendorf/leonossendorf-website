/* Entwurf 5 der Arztpraxis-Seite (Salus, 11.12.2026): die Beispielpraxis „Frauenärztinnen am Kornmarkt“ (erfunden).
   Läuft auf zwei Seiten:
   - /praxis-vorschau-r4k8/5/       Abbildung 1: die Praxis-Website im kleinen Handy-Bild zum Anfassen ([data-pd-mini]) mit Legende
   - /praxis-vorschau-r4k8/5/demo/  die ganze Beispielpraxis (html.pd-seite): Sprechzeiten, Urlaubshinweis, Termin und Folgerezept im Fenster
   Es wird nie etwas gesendet: Termin und Rezept sind Beispiele, die Bestätigung sagt das auch. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var html = document.documentElement;
  var still = function () { return html.classList.contains('ruhig') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------- Die Praxis (alles erfunden) ---------- */
  var TAGE = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  var MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  var ZEITEN = { 1: [[8, 12], [14, 18]], 2: [[8, 12], [14, 18]], 3: [[8, 13]], 4: [[8, 12], [14, 19]], 5: [[8, 13]] };
  var TEL_TEXT = '0123 4567 80';
  var LOGO = '<svg class="pd-logo-zeichen" viewBox="0 0 40 48" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">'
    + '<path d="M20 46V12"/><path d="M20 38c-6-1-9.5-4.5-10-10 5.5.5 9 4 10 10zM20 38c6-1 9.5-4.5 10-10-5.5.5-9 4-10 10z"/>'
    + '<path d="M20 28c-5.5-1-8.5-4.2-9-9.2 5 .5 8 3.7 9 9.2zM20 28c5.5-1 8.5-4.2 9-9.2-5 .5-8 3.7-9 9.2z"/>'
    + '<path d="M20 18.5c-4.6-1-7-3.8-7.4-8 4.2.4 6.6 3.2 7.4 8zM20 18.5c4.6-1 7-3.8 7.4-8-4.2.4-6.6 3.2-7.4 8z"/>'
    + '<path d="M20 12c-2.2-2.3-2.2-6.2 0-9.5 2.2 3.3 2.2 7.2 0 9.5z"/></g></svg>';
  var IC_BF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="4.6" r="1.5" fill="currentColor" stroke="none"/><path d="M4.5 8.6c5 1.2 10 1.2 15 0M12 9.5v5.2M12 14.7l-3.3 6M12 14.7l3.3 6"/></svg>';
  var IC_SCHLOSS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  var WEITER = '<svg viewBox="0 0 10 16" aria-hidden="true"><path d="M2 2l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function uhr(h) { var s = Math.floor(h), m = Math.round((h - s) * 60); return s + (m ? ':' + (m < 10 ? '0' : '') + m : '') + ' Uhr'; }
  function hm(h) { var s = Math.floor(h), m = Math.round((h - s) * 60); return s + ':' + (m < 10 ? '0' : '') + m; }
  function datum(d, mitTag) { return (mitTag ? TAGE[d.getDay()] + ', ' : '') + d.getDate() + '. ' + MONATE[d.getMonth()]; }
  function plusTage(d, n) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() + n); return x; }

  /* Ist gerade geöffnet? Sonst: wann wieder. */
  function status(jetzt) {
    var t = jetzt.getDay(), h = jetzt.getHours() + jetzt.getMinutes() / 60, heute = ZEITEN[t] || [];
    for (var i = 0; i < heute.length; i++) {
      if (h >= heute[i][0] && h < heute[i][1]) return { offen: true, text: 'Jetzt geöffnet', zusatz: 'bis ' + uhr(heute[i][1]) };
    }
    for (var n = 0; n < 8; n++) {
      var tag = plusTage(jetzt, n), z = ZEITEN[tag.getDay()] || [];
      for (var k = 0; k < z.length; k++) {
        if (n > 0 || z[k][0] > h) {
          var wann = n === 0 ? 'heute' : n === 1 ? 'morgen' : 'am ' + TAGE[tag.getDay()];
          return { offen: false, text: 'Gerade geschlossen', zusatz: 'öffnet ' + wann + ' um ' + uhr(z[k][0]) };
        }
      }
    }
    return { offen: false, text: 'Gerade geschlossen', zusatz: '' };
  }
  function statusHtml(jetzt) {
    var s = status(jetzt);
    return '<span class="pd-punkt' + (s.offen ? ' an' : '') + '" aria-hidden="true"></span><b>' + s.text + '</b>' + (s.zusatz ? '<span>, ' + s.zusatz + '</span>' : '');
  }
  function zeitenHtml(jetzt) {
    var r = '';
    [1, 2, 3, 4, 5].forEach(function (t) {
      var z = ZEITEN[t].map(function (x) { return x[0] + '–' + x[1] + ' Uhr'; }).join('<br>');
      r += '<tr' + (jetzt.getDay() === t ? ' class="heute"' : '') + '><th scope="row">' + TAGE[t] + (jetzt.getDay() === t ? ' <small>heute</small>' : '') + '</th><td>' + z + '</td></tr>';
    });
    return r + '<tr' + (jetzt.getDay() === 0 || jetzt.getDay() === 6 ? ' class="heute"' : '') + '><th scope="row">Samstag, Sonntag</th><td>geschlossen</td></tr>';
  }
  /* Der Urlaub liegt immer ein Stück in der Zukunft, damit der Hinweis nie veraltet aussieht. */
  function urlaub(jetzt) {
    var von = plusTage(jetzt, 9); while (von.getDay() !== 1) von = plusTage(von, 1);
    return { von: von, bis: plusTage(von, 11) };
  }
  function urlaubHtml(jetzt, kurz) {
    var u = urlaub(jetzt);
    return '<p><b>Praxisurlaub vom ' + u.von.getDate() + '. ' + (u.von.getMonth() === u.bis.getMonth() ? '' : MONATE[u.von.getMonth()] + ' ') + 'bis ' + datum(u.bis) + '.</b> '
      + (kurz ? 'Vertretung: Dr. med. Hanna Lohe, Wallstraße 9.' : 'Vertretung: Frauenarztpraxis Dr. med. Hanna Lohe, Wallstraße 9, Telefon 0123 4561 20.')
      + ' Nachts und am Wochenende: <b>116 117</b>.</p>';
  }

  /* ---------- Abläufe: Termin und Folgerezept (Beispiel, sendet nichts) ---------- */
  var ANLAESSE = ['Vorsorgeuntersuchung', 'Schwangerschaft: Vorsorgetermin', 'Akute Beschwerden', 'Beratung zur Verhütung', 'Erster Termin bei uns'];
  var REZEPTE = { pille: 'Folgerezept: Pille oder anderes Verhütungsmittel', medikament: 'Folgerezept: anderes Medikament', ueberweisung: 'Überweisung', befund: 'Kopie eines Befunds' };

  function freieTage(jetzt, anzahl) {
    var r = [], n = 1;
    while (r.length < anzahl && n < 30) { var d = plusTage(jetzt, n++); if (ZEITEN[d.getDay()]) r.push(d); }
    return r;
  }
  function slots(d) {
    var r = [];
    ZEITEN[d.getDay()].forEach(function (z) { for (var h = z[0]; h < z[1] - .2; h += 1 / 3) r.push(h); });
    return r.map(function (h, i) { return { h: h, frei: ((d.getDate() * 7 + i * 5) % 4) !== 0 }; }).filter(function (s, i) { return i % 2 === 0 || s.h >= 14; }).slice(0, 12);
  }

  /* ablauf(ziel, art, optionen): zeichnet den Ablauf in ziel. optionen.zurueck: Funktion für „Zurück zur Startseite“ (im kleinen Handy-Bild). */
  function ablauf(ziel, art, opt) {
    opt = opt || {};
    var jetzt = new Date(), st = { schritt: 0, anlass: '', tag: null, zeit: null, was: art.split(':')[1] || '' };
    art = art.split(':')[0];
    var titel = art === 'termin' ? 'Termin online buchen' : 'Folgerezept oder Überweisung';
    function kopf(n, von) {
      return '<div class="pd-ab-kopf">' + (opt.zurueck || n > 0 ? '<button type="button" class="pd-ab-zurueck" data-ab-zurueck>Zurück</button>' : '<span></span>')
        + (n < von ? '<span class="pd-ab-stand">Schritt ' + (n + 1) + ' von ' + von + '</span>' : '<span></span>') + '</div>'
        + (opt.mitTitel ? '<p class="pd-ab-titel">' + titel + '</p>' : '');
    }
    function zeichne() {
      var h = '';
      if (art === 'termin') {
        if (st.schritt === 0) {
          h = kopf(0, 3) + '<h3 class="pd-ab-h">Worum geht es?</h3><div class="pd-wahl">' + ANLAESSE.map(function (a) {
            return '<button type="button" data-anlass="' + esc(a) + '">' + a + WEITER + '</button>'; }).join('') + '</div>'
            + '<p class="pd-ab-hinweis">Bei starken Schmerzen oder Blutungen rufen Sie bitte direkt an.</p>';
        } else if (st.schritt === 1) {
          var tage = freieTage(jetzt, 5); if (!st.tag) st.tag = tage[0];
          h = kopf(1, 3) + '<h3 class="pd-ab-h">Wann passt es Ihnen?</h3><p class="pd-ab-unter">' + esc(st.anlass) + '</p><div class="pd-tage" role="group" aria-label="Tag wählen">'
            + tage.map(function (d) { var an = d.getTime() === st.tag.getTime();
              return '<button type="button" data-tag="' + d.getTime() + '" aria-pressed="' + an + '"><small>' + TAGE[d.getDay()].slice(0, 2) + '</small><b>' + d.getDate() + '.</b><small>' + MONATE[d.getMonth()].slice(0, 3) + '</small></button>'; }).join('')
            + '</div><div class="pd-slots" role="group" aria-label="Uhrzeit wählen">' + slots(st.tag).map(function (s) {
              return '<button type="button" data-zeit="' + s.h + '"' + (s.frei ? '' : ' disabled') + '>' + hm(s.h) + '</button>'; }).join('') + '</div>'
            + '<p class="pd-ab-hinweis">Durchgestrichene Zeiten sind schon vergeben.</p>';
        } else if (st.schritt === 2) {
          h = kopf(2, 3) + '<h3 class="pd-ab-h">Ihre Angaben</h3><p class="pd-ab-unter">' + datum(st.tag, true) + ', ' + uhr(st.zeit) + '</p>'
            + '<form class="pd-form" data-ab-form><label>Name<input name="name" value="Anna Beispiel" autocomplete="off"></label>'
            + '<label>Telefon oder E-Mail<input name="kontakt" value="0151 2345 678" autocomplete="off"></label>'
            + '<fieldset><legend>Versicherung</legend><label class="pd-radio"><input type="radio" name="vers" checked> gesetzlich</label><label class="pd-radio"><input type="radio" name="vers"> privat</label></fieldset>'
            + '<button class="pd-knopf" type="submit">Termin verbindlich buchen</button></form>';
        } else {
          h = kopf(3, 3) + '<div class="pd-fertig"><p class="pd-fertig-zeichen" aria-hidden="true">✓</p><h3 class="pd-ab-h">Ihr Termin ist gebucht.</h3>'
            + '<p><b>' + datum(st.tag, true) + ', ' + uhr(st.zeit) + '</b><br>' + esc(st.anlass) + '</p><p>Eine Bestätigung kommt per E-Mail, mit einem Link zum Verschieben oder Absagen.</p>'
            + '<p class="pd-beispiel">Beispiel: Es wurde nichts gesendet. In Ihrer Praxis läuft die Buchung über Ihr vorhandenes System, zum Beispiel Doctolib.</p></div>';
        }
      } else {
        if (st.schritt === 0 && !st.was) {
          h = kopf(0, 2) + '<h3 class="pd-ab-h">Was benötigen Sie?</h3><div class="pd-wahl">' + Object.keys(REZEPTE).map(function (k) {
            return '<button type="button" data-was="' + k + '">' + REZEPTE[k] + WEITER + '</button>'; }).join('') + '</div>'
            + '<p class="pd-ab-hinweis">' + IC_SCHLOSS + 'Ihre Angaben werden verschlüsselt übertragen.</p>';
        } else if (st.schritt <= 1) {
          st.schritt = 1;
          var med = st.was === 'pille' || st.was === 'medikament';
          h = kopf(1, 2) + '<h3 class="pd-ab-h">' + REZEPTE[st.was] + '</h3>'
            + '<form class="pd-form" data-ab-form><label>Name<input name="name" value="Anna Beispiel" autocomplete="off"></label>'
            + '<label>Geburtsdatum<input name="geb" value="12.03.1988" autocomplete="off"></label>'
            + (med ? '<label>Präparat<input name="med" value="' + (st.was === 'pille' ? 'wie bisher, Packung für 6 Monate' : 'Name und Stärke') + '" autocomplete="off"></label>'
              + '<fieldset><legend>So möchten Sie es bekommen</legend><label class="pd-radio"><input type="radio" name="weg" value="e" checked> E-Rezept auf die Gesundheitskarte</label>'
              + '<label class="pd-radio"><input type="radio" name="weg" value="p"> in der Praxis abholen</label></fieldset>'
              : '<label>Wofür?<input name="wofuer" value="' + (st.was === 'ueberweisung' ? 'Überweisung zur Radiologie' : 'Befund vom letzten Ultraschall') + '" autocomplete="off"></label>')
            + '<button class="pd-knopf" type="submit">Verschlüsselt senden</button></form>';
        } else {
          var e = st.weg !== 'p' && (st.was === 'pille' || st.was === 'medikament');
          h = kopf(2, 2) + '<div class="pd-fertig"><p class="pd-fertig-zeichen" aria-hidden="true">✓</p><h3 class="pd-ab-h">Ihr Wunsch ist angekommen.</h3>'
            + '<p>Das Praxisteam bearbeitet ihn innerhalb von zwei Werktagen. ' + (e ? 'Danach lösen Sie das E-Rezept in jeder Apotheke mit Ihrer Gesundheitskarte ein.' : 'Wir melden uns, sobald alles bereitliegt.') + '</p>'
            + '<p class="pd-beispiel">Beispiel: Es wurde nichts gesendet. In Ihrer Praxis läuft das über medflex oder ein eigenes Formular mit verschlüsselter Übertragung.</p></div>';
        }
      }
      ziel.innerHTML = '<div class="pd-ab">' + h + '</div>';
      var erstes = $('.pd-ab-h', ziel); if (erstes && opt.fokus !== false) { erstes.setAttribute('tabindex', '-1'); erstes.focus({ preventScroll: true }); }
      opt.fokus = true;
      if (opt.nachZeichnen) opt.nachZeichnen();
    }
    ziel.onclick = function (ev) {
      var b = ev.target.closest('button'); if (!b || !ziel.contains(b)) return;
      if (b.hasAttribute('data-ab-zurueck')) {
        if (st.schritt === 0 || (art === 'rezept' && st.schritt === 1 && opt.direkt && opt.zurueck)) { if (opt.zurueck) opt.zurueck(); return; }
        if (art === 'rezept' && st.schritt === 1) st.was = '';
        st.schritt = st.schritt >= (art === 'termin' ? 3 : 2) ? 0 : st.schritt - 1;
        if (st.schritt === 0 && art === 'termin') { st.tag = null; st.zeit = null; }
        return zeichne();
      }
      if (b.hasAttribute('data-anlass')) { st.anlass = b.getAttribute('data-anlass'); st.schritt = 1; return zeichne(); }
      if (b.hasAttribute('data-tag')) { st.tag = new Date(+b.getAttribute('data-tag')); return zeichne(); }
      if (b.hasAttribute('data-zeit')) { st.zeit = +b.getAttribute('data-zeit'); st.schritt = 2; return zeichne(); }
      if (b.hasAttribute('data-was')) { st.was = b.getAttribute('data-was'); st.schritt = 1; return zeichne(); }
    };
    ziel.onsubmit = function (ev) {
      ev.preventDefault();
      var f = ev.target, w = f.elements.weg; st.weg = w ? (w.value || ($('input[name="weg"]:checked', f) || {}).value) : '';
      st.schritt += 1; zeichne();
    };
    opt.direkt = !!st.was;
    opt.fokus = opt.fokus === undefined ? true : opt.fokus;
    zeichne();
  }

  /* ---------- Abbildung 1 auf Leons Seite: das kleine Handy-Bild ---------- */
  var mini = $('[data-pd-mini]');
  if (mini) {
    var M = { ansicht: 'start', urlaub: false, gross: false };
    var knoepfe = $$('[data-pv5-zeige]');
    var markiere = function (k) { knoepfe.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-pv5-zeige') === k ? 'true' : 'false'); }); };
    var hinweis = function (text) {
      var t = $('.pd-m-toast', mini); if (t) t.remove();
      t = document.createElement('p'); t.className = 'pd-m-toast'; t.setAttribute('role', 'status'); t.textContent = text; mini.appendChild(t);
      setTimeout(function () { t.classList.add('weg'); setTimeout(function () { t.remove(); }, 400); }, 2600);
    };
    var zeige = function (ansicht, fokus) {
      M.ansicht = ansicht;
      mini.classList.toggle('pd-gross', M.gross);
      var jetzt = new Date();
      var kopf = '<div class="pd-m-kopf"><span class="pd-m-logo">' + LOGO + '<span><b>Frauenärztinnen</b> am Kornmarkt</span></span>'
        + '<button type="button" class="pd-m-bf" data-m="gross" aria-pressed="' + M.gross + '" aria-label="Große Schrift ' + (M.gross ? 'aus' : 'an') + '">' + IC_BF + '</button></div>';
      var urlaubH = M.urlaub ? '<div class="pd-m-urlaub">' + urlaubHtml(jetzt, true) + '</div>' : '';
      var inhalt = '';
      if (ansicht === 'start') {
        inhalt = urlaubH + '<div class="pd-m-bild"><img src="/assets/img/pv-5/haus-1000.webp" alt="" width="1000" height="667"><small>Beispielbild</small></div>'
          + '<div class="pd-m-inhalt"><p class="pd-status">' + statusHtml(jetzt) + '</p><p class="pd-m-h">Frauenheilkunde am Kornmarkt</p>'
          + '<button type="button" class="pd-m-tel" data-m="tel">Anrufen: ' + TEL_TEXT + '</button>'
          + '<ul class="pd-m-wege"><li><button type="button" data-m="termin">Termin online buchen' + WEITER + '</button></li>'
          + '<li><button type="button" data-m="rezept">Folgerezept bestellen' + WEITER + '</button></li>'
          + '<li><button type="button" data-m="zeiten">Sprechzeiten und Anfahrt' + WEITER + '</button></li></ul>'
          + '<p class="pd-m-not">Nachts und am Wochenende: Bereitschaftsdienst 116 117</p></div>';
        mini.innerHTML = kopf + '<div class="pd-m-schirm">' + inhalt + '</div>';
      } else if (ansicht === 'zeiten') {
        mini.innerHTML = kopf + '<div class="pd-m-schirm">' + urlaubH + '<div class="pd-m-inhalt"><button type="button" class="pd-ab-zurueck" data-m="start">Zurück</button>'
          + '<p class="pd-m-h">Sprechzeiten</p><p class="pd-status">' + statusHtml(jetzt) + '</p><table class="pd-zeiten">' + zeitenHtml(jetzt) + '</table>'
          + '<p class="pd-m-h pd-m-h2">Anfahrt</p><p class="pd-m-text">Kornmarkt 58, 12345 Musterstadt. Bus 3 und 7, Haltestelle Kornmarkt. Stufenlos über den Hof, mit Aufzug.</p></div></div>';
      } else {
        mini.innerHTML = kopf + '<div class="pd-m-schirm">' + urlaubH + '<div class="pd-m-inhalt pd-m-ablauf"></div></div>';
        ablauf($('.pd-m-ablauf', mini), ansicht, { zurueck: function () { zeige('start', true); markiere(M.urlaub ? 'urlaub' : 'start'); }, fokus: fokus });
      }
      var s = $('.pd-m-schirm', mini); if (s) s.scrollTop = 0;
      if (fokus && ansicht !== 'termin' && ansicht !== 'rezept') { var h = $('.pd-m-h', mini); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
    };
    mini.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-m]'); if (!b) return;
      var m = b.getAttribute('data-m');
      if (m === 'gross') { M.gross = !M.gross; zeige(M.ansicht === 'termin' || M.ansicht === 'rezept' ? 'start' : M.ansicht); markiere(M.gross ? 'gross' : 'start'); return; }
      if (m === 'tel') { hinweis('Beispiel: Auf dem Handy wählt dieser Knopf jetzt die Nummer Ihrer Praxis.'); return; }
      zeige(m, true); markiere(m === 'zeiten' ? 'start' : m);
    });
    knoepfe.forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-pv5-zeige');
        if (k === 'urlaub') { M.urlaub = !(M.urlaub && M.ansicht === 'start'); zeige('start'); }
        else if (k === 'gross') { M.gross = !(M.gross && M.ansicht === 'start'); zeige('start'); }
        else zeige(k);
        markiere(k);
        if (k === 'urlaub' && !M.urlaub) markiere('start');
        if (k === 'gross' && !M.gross) markiere('start');
        /* Am Handy steht die Legende unter dem Bild: nach dem Tipp das Bild zeigen */
        var r = mini.getBoundingClientRect();
        if (r.top < 0 || r.bottom > innerHeight) mini.scrollIntoView({ behavior: still() ? 'auto' : 'smooth', block: 'center' });
      });
    });
    zeige('start');
    /* Die Anzeige „Jetzt geöffnet“ bleibt aktuell */
    setInterval(function () { if (M.ansicht === 'start' && !mini.contains(document.activeElement)) zeige('start'); }, 60000);
  }

  /* ---------- Leons Seite: schmale Leiste am Handy, sobald der Einstieg vorbei ist ---------- */
  var leiste = $('[data-pv5-leiste]');
  if (leiste && 'IntersectionObserver' in window) {
    var sicht = {}, ziele = ['.pv5-auftakt', '#entwurf', '#anfrage'].map(function (s) { return $(s); }).filter(Boolean);
    var pruefe = function () { leiste.hidden = !!(sicht['.pv5-auftakt'] || sicht['#entwurf'] || sicht['#anfrage'] || $('.mess')); };
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { sicht[e.target.id ? '#' + e.target.id : '.pv5-auftakt'] = e.isIntersecting; });
      pruefe();
    }, { rootMargin: '0px 0px -10% 0px' });
    ziele.forEach(function (z) { io.observe(z); });
    new MutationObserver(pruefe).observe(document.body, { childList: true });
  }

  /* ---------- Die ganze Beispielpraxis ---------- */
  if (html.classList.contains('pd-seite')) {
    var jetzt = new Date();
    $$('[data-pd-status]').forEach(function (el) { el.innerHTML = statusHtml(jetzt); });
    $$('[data-pd-zeiten]').forEach(function (el) { el.innerHTML = zeitenHtml(jetzt); });
    var u = $('[data-pd-urlaub]');
    if (u) {
      u.innerHTML = '<div class="pd-w pd-urlaub-innen">' + urlaubHtml(jetzt, innerWidth < 600) + '<button type="button" aria-label="Hinweis schließen" data-pd-urlaub-zu>Schließen</button></div>';
      u.hidden = false;
      $('[data-pd-urlaub-zu]', u).addEventListener('click', function () { u.hidden = true; });
    }
    /* Menü und Barrierefreiheit */
    $$('[data-pd-klappe]').forEach(function (b) {
      var feld = document.getElementById(b.getAttribute('aria-controls'));
      b.addEventListener('click', function () {
        var auf = b.getAttribute('aria-expanded') !== 'true';
        $$('[data-pd-klappe]').forEach(function (x) { x.setAttribute('aria-expanded', 'false'); var f = document.getElementById(x.getAttribute('aria-controls')); if (f.id === 'pd-bf') f.hidden = true; else f.classList.remove('auf'); });
        b.setAttribute('aria-expanded', String(auf));
        if (feld.id === 'pd-bf') feld.hidden = !auf; else feld.classList.toggle('auf', auf);
      });
    });
    $$('#pd-nav a').forEach(function (a) { a.addEventListener('click', function () { $('#pd-nav').classList.remove('auf'); var b = $('.pd-burger'); if (b) b.setAttribute('aria-expanded', 'false'); }); });
    $$('[data-pd-schalt]').forEach(function (b) {
      var k = b.getAttribute('data-pd-schalt');
      b.setAttribute('aria-checked', String(html.classList.contains('pd-' + k)));
      b.addEventListener('click', function () {
        var an = !html.classList.contains('pd-' + k);
        html.classList.toggle('pd-' + k, an); b.setAttribute('aria-checked', String(an));
        try { localStorage.setItem('pd-' + k, an ? '1' : '0'); } catch (e) {}
      });
    });
    /* Termin und Folgerezept im Fenster */
    var dlg = $('[data-pd-dialog]'), flow = $('[data-pd-flow]', dlg);
    var oeffne = function (art) {
      $('#pd-dialog-t').textContent = art.indexOf('termin') === 0 ? 'Termin online buchen' : 'Folgerezept oder Überweisung';
      ablauf(flow, art, {});
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    };
    $$('[data-pd-ablauf]').forEach(function (b) { b.addEventListener('click', function () { oeffne(b.getAttribute('data-pd-ablauf')); }); });
    $$('[data-pd-zu]').forEach(function (b) { b.addEventListener('click', function () { dlg.close(); }); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    var q = new URLSearchParams(location.search).get('ablauf');
    if (q === 'termin' || q === 'rezept') oeffne(q);
  }
})();
