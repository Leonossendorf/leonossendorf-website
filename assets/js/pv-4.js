/* Entwurf 4 der Praxis-Seite (Vesalius, 11.12.2026): Bausteine der erfundenen Beispielpraxis „Orthopädie Westufer“.
   Läuft auf /praxis-vorschau-r4k8/4/ (Leons Seite, Abschnitt #demo) und auf /praxis-vorschau-r4k8/4/demo/ (ganze Beispiel-Website).
   Alles passiert im Browser. Nichts wird verschickt oder gespeichert (außer den Barrierefreiheits-Schaltern der Demo im eigenen Speicher).
   Bausteine: [data-termin] Online-Termin nach Leistung · [data-status] geöffnet/geschlossen · [data-sprechzeiten] Tabelle
              [data-zeitreise] Status zu anderen Zeiten · [data-urlaub] Hinweis auf Praxisurlaub (mit [data-urlaub-wahl] zum Durchspielen)
              [data-reiter] Reiter · [data-dm-bf] Barrierefreiheit der Demo · [data-dm-menue] Menü der Demo · [data-dm-form] Anfrage an die Praxis */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ------------------------------------------------------------ Daten der erfundenen Praxis */
  var TAGE = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  var KURZ = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  var MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  /* Sprechzeiten in Minuten ab Mitternacht, je Wochentag (0 = Sonntag) */
  var ZEITEN = { 1: [[480, 720], [840, 1080]], 2: [[480, 720], [840, 1080]], 3: [[480, 780]], 4: [[480, 720], [840, 1140]], 5: [[480, 780]] };
  /* Offene Sprechstunde ohne Termin: Mo, Di, Do 8:00 bis 9:40 (zusammen 5 Stunden, wie es § 19a Abs. 1 Ärzte-ZV für grundversorgende Fachärzte vorsieht) */
  var OFFEN = { 1: [480, 580], 2: [480, 580], 4: [480, 580] };
  var AERZTE = [
    { id: 'lo', name: 'Dr. med. Hanna Lorenzen', kurz: 'Dr. Lorenzen', tage: [1, 2, 3, 4] },
    { id: 'eb', name: 'Dr. med. Jonas Ebeling', kurz: 'Dr. Ebeling', tage: [1, 2, 4, 5] },
    { id: 'ay', name: 'Dr. med. Selin Aydın', kurz: 'Dr. Aydın', tage: [3, 4, 5] }
  ];
  var LEISTUNGEN = [
    { id: 'erst', name: 'Erstvorstellung', satz: 'Neue Beschwerden an Rücken, Gelenken oder Knochen.', dauer: 20, aerzte: ['lo', 'eb', 'ay'],
      mit: 'Gesundheitskarte, Vorbefunde und vorhandene Bilder (CD vom Röntgen oder MRT).' },
    { id: 'kontrolle', name: 'Kontrolle und Befundbesprechung', satz: 'Für Patientinnen und Patienten der Praxis.', dauer: 10, aerzte: ['lo', 'eb', 'ay'],
      mit: 'Gesundheitskarte und neue Befunde, falls vorhanden.' },
    { id: 'ws', name: 'Wirbelsäulensprechstunde', satz: 'Rückenschmerzen, Bandscheibe, Fehlhaltung.', dauer: 20, aerzte: ['lo'],
      mit: 'Gesundheitskarte und vorhandene Bilder der Wirbelsäule.' },
    { id: 'sport', name: 'Sportorthopädie', satz: 'Verletzungen und Überlastung durch Sport.', dauer: 20, aerzte: ['eb'],
      mit: 'Gesundheitskarte, Sportschuhe und vorhandene Befunde.' },
    { id: 'huefte', name: 'Hüftultraschall bei Säuglingen', satz: 'Die Vorsorge-Untersuchung U3, oft schon von der Kinderarztpraxis empfohlen.', dauer: 15, aerzte: ['lo', 'ay'],
      mit: 'Gelbes Kinderuntersuchungsheft und die Gesundheitskarte des Kindes.' },
    { id: 'dxa', name: 'Knochendichtemessung (DXA)', satz: 'Kassenleistung nur bei bestimmten Voraussetzungen, sonst Selbstzahlerleistung.', dauer: 30, aerzte: ['ay'],
      mit: 'Gesundheitskarte und frühere Messergebnisse. Bitte ohne Metall an der Kleidung (Gürtel, Knöpfe).' }
  ];
  var VERTRETUNG = 'Orthopädie am Markt, Dr. med. Paul Kampmann, Marktplatz 3, Telefon 0123 456 99-0';
  var VERTRETUNG_HTML = 'Orthopädie am Markt, <span class="dm-lang">Dr. med. Paul Kampmann, Marktplatz 3, </span>Telefon <a href="tel:+4912345699">0123 456 99-0</a>';

  /* ------------------------------------------------------------ Zeit: immer deutsche Uhrzeit, auch im Ausland */
  function jetzt() {
    var t = {};
    try {
      new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
        .formatToParts(new Date()).forEach(function (p) { t[p.type] = +p.value; });
      return new Date(t.year, t.month - 1, t.day, t.hour, t.minute);
    } catch (e) { return new Date(); }
  }
  function uhr(m) { return Math.floor(m / 60) + ':' + ('0' + (m % 60)).slice(-2); }
  function datum(d, mitTag) { return (mitTag ? TAGE[d.getDay()] + ', ' : '') + d.getDate() + '. ' + MONATE[d.getMonth()]; }
  function kurzdatum(d) { return d.getDate() + '.' + (d.getMonth() + 1) + '.'; }
  function plusTage(d, n) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); return x; }
  function gleich(a, b) { return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }

  /* Praxisurlaub: der nächste von „zwischen den Jahren“ (24.12. bis 1.1.) und zwei Sommerwochen (27.7. bis 7.8.) */
  function urlaub(heute) {
    var y = heute.getFullYear(), liste = [[new Date(y - 1, 11, 24), new Date(y, 0, 1)], [new Date(y, 6, 27), new Date(y, 7, 7)], [new Date(y, 11, 24), new Date(y + 1, 0, 1)], [new Date(y + 1, 6, 27), new Date(y + 1, 7, 7)]];
    var tag = new Date(heute.getFullYear(), heute.getMonth(), heute.getDate());
    for (var i = 0; i < liste.length; i++) if (tag <= liste[i][1]) return { von: liste[i][0], bis: liste[i][1] };
    return null;
  }
  function imUrlaub(d) { var u = urlaub(d); var t = new Date(d.getFullYear(), d.getMonth(), d.getDate()); return u && t >= u.von && t <= u.bis; }

  /* ------------------------------------------------------------ Geöffnet oder geschlossen? */
  function status(d) {
    var tag = d.getDay(), min = d.getHours() * 60 + d.getMinutes(), z = ZEITEN[tag] || [];
    if (imUrlaub(d)) { var u = urlaub(d); return { offen: false, text: 'Praxisurlaub bis ' + datum(u.bis), zusatz: 'Vertretung: ' + VERTRETUNG + '.' }; }
    for (var i = 0; i < z.length; i++) if (min >= z[i][0] && min < z[i][1]) {
      var o = OFFEN[tag], zusatz = (o && min < o[1]) ? 'Offene Sprechstunde ohne Termin bis ' + uhr(o[1]) + ' Uhr.' : 'Telefon und Anmeldung sind besetzt.';
      return { offen: true, text: 'Jetzt geöffnet, bis ' + uhr(z[i][1]) + ' Uhr', zusatz: zusatz };
    }
    for (var n = 0; n < 8; n++) {   /* nächste Öffnung suchen */
      var t = plusTage(d, n), zz = ZEITEN[t.getDay()] || [];
      if (imUrlaub(t)) continue;
      for (var k = 0; k < zz.length; k++) if (n > 0 || zz[k][0] > min) {
        var wann = n === 0 ? 'heute' : n === 1 ? 'morgen' : TAGE[t.getDay()];
        return { offen: false, text: 'Geschlossen, öffnet ' + wann + ' um ' + uhr(zz[k][0]) + ' Uhr', zusatz: 'Bis dahin: ärztlicher Bereitschaftsdienst 116 117, im Notfall 112.' };
      }
    }
    return { offen: false, text: 'Geschlossen', zusatz: 'Ärztlicher Bereitschaftsdienst 116 117, im Notfall 112.' };
  }
  function zeigeStatus(el, d) {
    var s = status(d || jetzt());
    el.classList.toggle('ist-offen', s.offen);
    el.innerHTML = '<b><i aria-hidden="true"></i>' + esc(s.text) + '</b>' + (el.hasAttribute('data-status-kurz') ? '' : '<span>' + esc(s.zusatz) + '</span>');
  }
  $$('[data-status]').forEach(function (el) { zeigeStatus(el); setInterval(function () { zeigeStatus(el); }, 60000); });

  /* Tabelle der Sprechzeiten, der heutige Tag markiert */
  $$('[data-sprechzeiten]').forEach(function (el) {
    var heute = jetzt().getDay(), z = '';
    [1, 2, 3, 4, 5, 6, 0].forEach(function (t) {
      var b = ZEITEN[t], o = OFFEN[t];
      z += '<tr' + (t === heute ? ' class="heute"' : '') + '><th scope="row">' + TAGE[t] + (t === heute ? ' <small>heute</small>' : '') + '</th><td>'
        + (b ? b.map(function (x) { return uhr(x[0]) + '–' + uhr(x[1]); }).join('<br>') : 'geschlossen') + '</td><td>'
        + (o ? uhr(o[0]) + '–' + uhr(o[1]) : '') + '</td></tr>';
    });
    el.innerHTML = '<table><caption class="nurvorlesen">Sprechzeiten</caption><thead><tr><th scope="col">Tag</th><th scope="col">Sprechstunde</th><th scope="col">Offene Sprechstunde<span class="nurvorlesen"> ohne Termin</span></th></tr></thead><tbody>' + z + '</tbody></table>';
  });

  /* Zeitreise: Knöpfe zeigen den Status zu anderen Zeiten (Leons Seite, Reiter „Sprechzeiten“) */
  $$('[data-zeitreise]').forEach(function (box) {
    var ziel = $('[data-status-ziel]', box), knoepfe = $$('button[data-zu]', box);
    function zu(b) {
      knoepfe.forEach(function (k) { k.setAttribute('aria-pressed', k === b ? 'true' : 'false'); });
      var w = b.getAttribute('data-zu'), d = jetzt();
      if (w !== 'jetzt') {   /* Format: Wochentag,Minuten, z. B. 1,545 = nächster Montag 9:05 */
        var p = w.split(','), tag = +p[0], n = (tag - d.getDay() + 7) % 7 || 7;
        d = plusTage(d, n); d.setHours(0, +p[1], 0, 0);
        while (imUrlaub(d)) d = plusTage(d, 7), d.setHours(0, +p[1], 0, 0);
      }
      zeigeStatus(ziel, d);
      var wann = $('[data-zeit-text]', box);
      if (wann) wann.textContent = w === 'jetzt' ? 'Stand jetzt, ' + TAGE[d.getDay()] + ' ' + uhr(d.getHours() * 60 + d.getMinutes()) + ' Uhr' : TAGE[d.getDay()] + ', ' + kurzdatum(d) + ' um ' + uhr(d.getHours() * 60 + d.getMinutes()) + ' Uhr';
    }
    knoepfe.forEach(function (b) { b.addEventListener('click', function () { zu(b); }); });
    if (knoepfe[0]) zu(knoepfe[0]);
  });

  /* ------------------------------------------------------------ Urlaubshinweis */
  function urlaubText(d) {
    var u = urlaub(d); if (!u) return '';
    var t = new Date(d.getFullYear(), d.getMonth(), d.getDate()), vorher = Math.round((u.von - t) / 864e5);
    if (t >= u.von && t <= u.bis) return '<b>Die Praxis ist bis einschließlich ' + datum(u.bis, true) + ' geschlossen.</b> Vertretung: ' + VERTRETUNG_HTML + '. Nachts und am Wochenende: 116 117.';
    if (vorher <= 28) return '<b>Praxisurlaub vom ' + kurzdatum(u.von) + ' bis ' + kurzdatum(u.bis) + '</b> Vertretung: ' + VERTRETUNG_HTML + '.';
    return '';
  }
  $$('[data-urlaub]').forEach(function (el) {
    var t = urlaubText(jetzt());
    if (t) { el.innerHTML = '<p>' + t + '</p>'; el.hidden = false; } else el.hidden = true;
  });
  /* Zum Durchspielen auf Leons Seite: heute, im Urlaub, danach */
  $$('[data-urlaub-wahl]').forEach(function (box) {
    var ziel = $('[data-urlaub-ziel]', box), info = $('[data-urlaub-info]', box), knoepfe = $$('button[data-tag]', box);
    var u = urlaub(jetzt()), heute = jetzt();
    var tage = { heute: heute, vorher: plusTage(u.von, -10), mitten: plusTage(u.von, 3), danach: plusTage(u.bis, 1) };
    knoepfe.forEach(function (b) {
      var d = tage[b.getAttribute('data-tag')]; var s = $('small', b); if (s) s.textContent = datum(d);
      b.addEventListener('click', function () { zu(b); });
    });
    function zu(b) {
      knoepfe.forEach(function (k) { k.setAttribute('aria-pressed', k === b ? 'true' : 'false'); });
      var d = tages(b), t = urlaubText(d);
      ziel.innerHTML = t ? '<p>' + t + '</p>' : '';
      ziel.hidden = !t;
      info.textContent = t ? (imUrlaub(d) ? 'Während des Urlaubs: Vertretung und Bereitschaftsdienst stehen ganz oben.' : 'Vier Wochen vorher erscheint der Hinweis von selbst.')
                           : 'Kein Urlaub in Sicht: Der Hinweis ist nicht zu sehen. Nach dem Urlaub verschwindet er von selbst.';
    }
    function tages(b) { return tage[b.getAttribute('data-tag')]; }
    var start = knoepfe.filter(function (b) { return b.getAttribute('data-tag') === 'mitten'; })[0] || knoepfe[0];
    if (start) zu(start);
  });

  /* ------------------------------------------------------------ Reiter */
  $$('[data-reiter]').forEach(function (box) {
    var tabs = $$('[role="tab"]', box);
    function zeig(t, fokus) {
      tabs.forEach(function (x) {
        var an = x === t; x.setAttribute('aria-selected', an ? 'true' : 'false'); x.tabIndex = an ? 0 : -1;
        var p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !an;
      });
      if (fokus) t.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { zeig(t); });
      t.addEventListener('keydown', function (e) {
        var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : -1;
        if (n < 0 && e.key !== 'ArrowLeft') return;
        e.preventDefault(); zeig(tabs[(n + tabs.length) % tabs.length], true);
      });
    });
  });

  /* ------------------------------------------------------------ Online-Termin nach Leistung */
  function zufall(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; }
  function freieZeiten(tag, leistung, arzt) {
    if (imUrlaub(tag)) return [];
    var z = ZEITEN[tag.getDay()] || [], o = OFFEN[tag.getDay()], r = [], heute = jetzt();
    var aerzte = (arzt ? [arzt] : leistung.aerzte).filter(function (a) { return AERZTE.filter(function (x) { return x.id === a; })[0].tage.indexOf(tag.getDay()) > -1; });
    if (!aerzte.length) return [];
    z.forEach(function (b) {
      for (var m = b[0]; m + leistung.dauer <= b[1]; m += Math.max(leistung.dauer, 20)) {
        if (o && m < o[1] && m >= o[0]) continue;   /* in der offenen Sprechstunde keine Termine */
        if (gleich(tag, heute) && m < heute.getHours() * 60 + heute.getMinutes() + 90) continue;
        var frei = aerzte.filter(function (a) { return zufall(tag.toDateString() + m + a + leistung.id) > 0.62; });
        if (frei.length) r.push({ m: m, a: frei[0] });
      }
    });
    return r;
  }
  function arztName(id) { return AERZTE.filter(function (x) { return x.id === id; })[0].kurz; }

  $$('[data-termin]').forEach(function (box) {
    var w = { l: null, a: '', tag: null, zeit: null }, schritt = 0;
    var vorgabe = box.getAttribute('data-leistung');
    if (vorgabe) w.l = LEISTUNGEN.filter(function (l) { return l.id === vorgabe; })[0] || null;
    box.innerHTML = '<div class="tb-kopf"><p class="tb-schritt" aria-live="polite"></p><ol class="tb-weg" aria-hidden="true"><li></li><li></li><li></li><li></li></ol></div>'
      + '<div class="tb-wahl" hidden></div><div class="tb-inhalt"></div>';
    var kopf = $('.tb-schritt', box), weg = $$('.tb-weg li', box), wahl = $('.tb-wahl', box), inhalt = $('.tb-inhalt', box);
    var namen = ['Leistung wählen', 'Ärztin oder Arzt', 'Tag und Uhrzeit', 'Ihre Angaben'];

    function zeigeWahl() {
      var t = [];
      if (w.l && schritt > 0) t.push('<button type="button" data-zu="0"><small>Leistung</small>' + esc(w.l.name) + '</button>');
      if (schritt > 1) t.push('<button type="button" data-zu="1"><small>Bei</small>' + (w.a ? arztName(w.a) : 'erster freier Termin') + '</button>');
      if (schritt > 2 && w.zeit) t.push('<button type="button" data-zu="2"><small>Termin</small>' + KURZ[w.tag.getDay()] + ' ' + kurzdatum(w.tag) + ', ' + uhr(w.zeit.m) + ' Uhr</button>');
      wahl.innerHTML = t.join(''); wahl.hidden = !t.length;
      $$('button', wahl).forEach(function (b) { b.addEventListener('click', function () { gehe(+b.getAttribute('data-zu')); }); });
    }
    function gehe(n, fokus) {
      schritt = n;
      weg.forEach(function (li, i) { li.className = i < n ? 'fertig' : i === n ? 'jetzt' : ''; });
      kopf.textContent = n < 4 ? 'Schritt ' + (n + 1) + ' von 4: ' + namen[n] : 'Termin gebucht';
      zeigeWahl();
      [leistung, arzt, zeit, angaben, fertig][n]();
      if (fokus !== false) { var h = $('h3, h4', inhalt) || kopf; h.setAttribute('tabindex', '-1'); try { h.focus({ preventScroll: true }); } catch (e) { h.focus(); } }
    }
    function leistung() {
      inhalt.innerHTML = '<h4 class="nurvorlesen">Leistung wählen</h4><ul class="tb-liste">' + LEISTUNGEN.map(function (l) {
        return '<li><button type="button" data-l="' + l.id + '"' + (w.l === l ? ' aria-current="true"' : '') + '><span><b>' + esc(l.name) + '</b><small>' + esc(l.satz) + '</small></span><em>' + l.dauer + ' Min.</em></button></li>';
      }).join('') + '</ul>';
      $$('button[data-l]', inhalt).forEach(function (b) { b.addEventListener('click', function () {
        var neu = LEISTUNGEN.filter(function (l) { return l.id === b.getAttribute('data-l'); })[0];
        if (neu !== w.l) { w.l = neu; w.a = ''; w.tag = null; w.zeit = null; }
        gehe(neu.aerzte.length > 1 ? 1 : (w.a = neu.aerzte[0], 2));
      }); });
    }
    function arzt() {
      var l = w.l;
      inhalt.innerHTML = '<h4 class="nurvorlesen">Ärztin oder Arzt wählen</h4><ul class="tb-liste">'
        + '<li><button type="button" data-a=""><span><b>Erster freier Termin</b><small>Bei der Ärztin oder dem Arzt, die zuerst Zeit haben</small></span></button></li>'
        + AERZTE.filter(function (a) { return l.aerzte.indexOf(a.id) > -1; }).map(function (a) {
          return '<li><button type="button" data-a="' + a.id + '"><span><b>' + esc(a.name) + '</b><small>Sprechstunde ' + a.tage.map(function (t) { return KURZ[t]; }).join(', ') + '</small></span></button></li>';
        }).join('') + '</ul>';
      $$('button[data-a]', inhalt).forEach(function (b) { b.addEventListener('click', function () { w.a = b.getAttribute('data-a'); w.tag = null; w.zeit = null; gehe(2); }); });
    }
    function zeit() {
      var heute = jetzt(), tage = [], d = new Date(heute.getFullYear(), heute.getMonth(), heute.getDate());
      for (var i = 0; tage.length < 10 && i < 40; i++) {
        var t = plusTage(d, i); if (!ZEITEN[t.getDay()]) continue;
        tage.push({ d: t, z: freieZeiten(t, w.l, w.a) });
      }
      if (!w.tag) { var erster = tage.filter(function (t) { return t.z.length; })[0]; w.tag = erster ? erster.d : tage[0].d; }
      function zeichne() {
        var aktiv = tages(w.tag);
        inhalt.innerHTML = '<h4 class="nurvorlesen">Tag und Uhrzeit wählen</h4><div class="tb-tage" role="group" aria-label="Tag">' + tage.map(function (t) {
          var an = gleich(t.d, w.tag);
          return '<button type="button" data-i="' + tage.indexOf(t) + '" aria-pressed="' + an + '"' + (t.z.length ? '' : ' disabled') + '><small>' + KURZ[t.d.getDay()] + '</small><b>' + t.d.getDate() + '.</b><span>'
            + (imUrlaub(t.d) ? 'Urlaub' : t.z.length ? t.z.length + ' frei' : 'voll') + '</span></button>';
        }).join('') + '</div><p class="tb-tag-text">' + datum(w.tag, true) + (w.l.dauer ? ', Dauer etwa ' + w.l.dauer + ' Minuten' : '') + '</p>'
          + (aktiv.z.length ? '<div class="tb-zeiten" role="group" aria-label="Uhrzeit">' + aktiv.z.map(function (z, k) {
            return '<button type="button" data-k="' + k + '"><b>' + uhr(z.m) + '</b><small>' + arztName(z.a) + '</small></button>';
          }).join('') + '</div>' : '<p class="tb-leer">An diesem Tag ist kein Termin mehr frei.</p>');
        $$('.tb-tage button', inhalt).forEach(function (b) { b.addEventListener('click', function () { w.tag = tage[+b.getAttribute('data-i')].d; zeichne(); var f = $('.tb-tage button[aria-pressed="true"]', inhalt); if (f) f.focus(); }); });
        $$('.tb-zeiten button', inhalt).forEach(function (b) { b.addEventListener('click', function () { w.zeit = aktiv.z[+b.getAttribute('data-k')]; gehe(3); }); });
      }
      function tages(d) { return tage.filter(function (t) { return gleich(t.d, d); })[0] || tage[0]; }
      zeichne();
    }
    function angaben() {
      var id = 'tb' + Math.floor(zufall(String(Math.random())) * 1e6);
      inhalt.innerHTML = '<h4 class="nurvorlesen">Ihre Angaben</h4><form class="tb-form" novalidate>'
        + '<div class="tb-feld"><label for="' + id + 'n">Vor- und Nachname</label><input id="' + id + 'n" name="name" autocomplete="off" required></div>'
        + '<div class="tb-feld"><label for="' + id + 'g">Geburtsdatum <span>(TT.MM.JJJJ)</span></label><input id="' + id + 'g" name="geb" inputmode="numeric" autocomplete="off"></div>'
        + '<div class="tb-feld"><label for="' + id + 't">Telefon oder E-Mail <span>(für eine Erinnerung)</span></label><input id="' + id + 't" name="weg" autocomplete="off"></div>'
        + '<fieldset class="tb-feld"><legend>Versicherung</legend><div class="tb-chips">'
        + ['gesetzlich', 'privat', 'Arbeits- oder Schulunfall'].map(function (v, i) { return '<label><input type="radio" name="vers" value="' + v + '"' + (i ? '' : ' checked') + '><span>' + v + '</span></label>'; }).join('')
        + '</div></fieldset><p class="tb-hinweis">Mitbringen: ' + esc(w.l.mit) + '</p>'
        + '<p class="tb-fehler" aria-live="polite"></p><button class="tb-knopf" type="submit">Termin verbindlich buchen</button>'
        + '<p class="tb-demo">Beispiel: Hier wird nichts gesendet oder gespeichert.</p></form>';
      $('form', inhalt).addEventListener('submit', function (e) {
        e.preventDefault();
        var n = $('[name="name"]', inhalt);
        if (!n.value.trim()) { $('.tb-fehler', inhalt).textContent = 'Bitte den Namen eintragen.'; n.setAttribute('aria-invalid', 'true'); n.focus(); return; }
        w.name = n.value.trim(); gehe(4);
      });
    }
    function fertig() {
      inhalt.innerHTML = '<div class="tb-fertig"><h4>Ihr Termin ist eingetragen.</h4><dl><dt>Leistung</dt><dd>' + esc(w.l.name) + '</dd><dt>Wann</dt><dd>' + datum(w.tag, true) + ', ' + uhr(w.zeit.m) + ' Uhr</dd>'
        + '<dt>Bei</dt><dd>' + AERZTE.filter(function (a) { return a.id === w.zeit.a; })[0].name + '</dd><dt>Mitbringen</dt><dd>' + esc(w.l.mit) + '</dd></dl>'
        + '<p class="tb-demo">Das war ein Beispiel. Gesendet wurde nichts. In Ihrer Praxis bucht der Patient an dieser Stelle über Ihr vorhandenes System, zum Beispiel Doctolib.</p>'
        + '<button type="button" class="tb-neu">Noch einen Termin ausprobieren</button></div>';
      $('.tb-neu', inhalt).addEventListener('click', function () { w = { l: null, a: '', tag: null, zeit: null }; gehe(0); });
    }
    /* Von außen: Knöpfe mit data-termin-leistung wählen eine Leistung vor (z. B. „Termin für Sportorthopädie“) */
    $$('[data-termin-leistung]').forEach(function (b) {
      b.addEventListener('click', function () {
        var l = LEISTUNGEN.filter(function (x) { return x.id === b.getAttribute('data-termin-leistung'); })[0];
        if (!l) return; w = { l: l, a: '', tag: null, zeit: null };
        gehe(l.aerzte.length > 1 ? 1 : (w.a = l.aerzte[0], 2), false);
      });
    });
    gehe(w.l ? 1 : 0, false);
  });

  /* ------------------------------------------------------------ Nur in der Demo: Barrierefreiheit, Menü, Anfrage an die Praxis */
  var bf = $('[data-dm-bf]');
  if (bf) {
    var feld = document.getElementById(bf.getAttribute('aria-controls')), html = document.documentElement, stand = {};
    try { stand = JSON.parse(localStorage.getItem('pv4-bf') || '{}'); } catch (e) {}
    function setze(k, an) {
      html.classList.toggle('dm-' + k, an); stand[k] = an;
      $$('[data-dm-schalter="' + k + '"]').forEach(function (s) { s.setAttribute('aria-checked', an ? 'true' : 'false'); });
      try { localStorage.setItem('pv4-bf', JSON.stringify(stand)); } catch (e) {}
    }
    Object.keys(stand).forEach(function (k) { setze(k, !!stand[k]); });
    bf.addEventListener('click', function () { var auf = feld.hidden; feld.hidden = !auf; bf.setAttribute('aria-expanded', auf ? 'true' : 'false'); });
    $$('[data-dm-schalter]').forEach(function (s) { s.addEventListener('click', function () { setze(s.getAttribute('data-dm-schalter'), s.getAttribute('aria-checked') !== 'true'); }); });
    document.addEventListener('click', function (e) { if (!feld.hidden && !feld.contains(e.target) && !bf.contains(e.target)) { feld.hidden = true; bf.setAttribute('aria-expanded', 'false'); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !feld.hidden) { feld.hidden = true; bf.setAttribute('aria-expanded', 'false'); bf.focus(); } });
  }
  var mk = $('[data-dm-menue]');
  if (mk) {
    var nav = document.getElementById(mk.getAttribute('aria-controls'));
    mk.addEventListener('click', function () { var auf = mk.getAttribute('aria-expanded') !== 'true'; mk.setAttribute('aria-expanded', auf ? 'true' : 'false'); nav.classList.toggle('auf', auf); });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { mk.setAttribute('aria-expanded', 'false'); nav.classList.remove('auf'); }); });
  }
  $$('[data-dm-form]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var n = $('[name="name"]', f), fe = $('.tb-fehler', f);
      if (!n.value.trim()) { fe.textContent = 'Bitte den Namen eintragen.'; n.setAttribute('aria-invalid', 'true'); n.focus(); return; }
      var art = ($('input[name="art"]:checked', f) || {}).value || 'Anfrage';
      f.innerHTML = '<div class="tb-fertig" tabindex="-1"><h4>Danke, Ihre Anfrage ist eingegangen.</h4><p>' + esc(art) + ': Die Anmeldung meldet sich innerhalb von zwei Werktagen. Eine Folgeverordnung liegt dann zur Abholung bereit.</p>'
        + '<p class="tb-demo">Das war ein Beispiel. Gesendet wurde nichts. In Ihrer Praxis läuft das über einen verschlüsselten Dienst, zum Beispiel medflex.</p></div>';
      $('.tb-fertig', f).focus();
    });
  });
  /* Leons Seite: Der mitlaufende Knopf „Erstentwurf anfragen“ tritt zurück, solange die Beispielpraxis oder ein Formular im Bild ist (er verdeckte dort Uhrzeiten) */
  var ruhe = $$('#demo, #entwurf, #anfrage');
  if (ruhe.length && 'IntersectionObserver' in window) {
    var imBild = [];
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (e) { var i = imBild.indexOf(e.target); if (e.isIntersecting && i < 0) imBild.push(e.target); if (!e.isIntersecting && i > -1) imBild.splice(i, 1); });
      document.documentElement.classList.toggle('pv-ohne-schnell', imBild.length > 0);
    }, { rootMargin: '-15% 0px -15% 0px' });
    ruhe.forEach(function (el) { io2.observe(el); });
  }
  /* Sanftes Einblenden beim Scrollen (Demo und Leons Seite nutzen eigene Klasse, damit site.js nichts doppelt macht) */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('da'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('.pv-ein').forEach(function (el) { io.observe(el); });
  } else $$('.pv-ein').forEach(function (el) { el.classList.add('da'); });
})();
