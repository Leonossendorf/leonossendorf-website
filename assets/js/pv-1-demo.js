/* Demo-Praxis „Innere Medizin am Kornmarkt“ (erfunden). Entwurf 1, Hygieia, 11.12.2026.
   Alles läuft im Browser, nichts wird verschickt oder gespeichert (außer den Schaltern für Barrierefreiheit im Speicher des Browsers).
   Im Rahmen (?rahmen=1) steuert die Seite für Arztpraxen die Demo über postMessage: {pv1:'zeit', iso}, {pv1:'zu', ziel}, {pv1:'bf', k, an}, {pv1:'oben'}.
   Die Demo meldet zurück, wo ihre wichtigen Stellen gerade liegen: {pv1:'marken', y:{...}}. */
(function () {
  'use strict';
  var d = document, html = d.documentElement, RAHMEN = html.classList.contains('rahmen');
  var $ = function (s, r) { return (r || d).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var ELTERN = window.parent !== window ? window.parent : null;

  /* ---------- Zeit (lässt sich für die Vorführung verstellen) ---------- */
  var versatz = 0;
  var q = new URLSearchParams(location.search);
  function setzeZeit(iso) { versatz = iso ? (new Date(iso).getTime() - Date.now()) : 0; if (isNaN(versatz)) versatz = 0; alles(true); }
  function jetzt() { return new Date(Date.now() + versatz); }

  /* ---------- Sprechzeiten (Minuten ab Mitternacht) ---------- */
  var ZEITEN = { 1: [[480, 720], [900, 1080]], 2: [[480, 720], [900, 1080]], 3: [[480, 720]], 4: [[480, 720], [900, 1140]], 5: [[480, 720]] };
  var URLAUB = { von: new Date(2026, 11, 24), bis: new Date(2027, 0, 1, 23, 59), wieder: new Date(2027, 0, 4) };
  var VERTRETUNG = 'Hausarztpraxis Dr. Brenner, Lindenstraße 4, Telefon 01234 987 65';
  var TAGE = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  var TK = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  var MON = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  function hm(m) { return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + m % 60).slice(-2); }
  function tagStart(t) { return new Date(t.getFullYear(), t.getMonth(), t.getDate()); }
  function imUrlaub(t) { return t >= URLAUB.von && t <= URLAUB.bis; }
  function offenAm(t) { return !imUrlaub(t) && ZEITEN[t.getDay()] ? ZEITEN[t.getDay()] : null; }
  function datumKurz(t) { return t.getDate() + '.' + (t.getMonth() + 1) + '.'; }

  function status(t) {
    var min = t.getHours() * 60 + t.getMinutes(), z = offenAm(t);
    if (imUrlaub(t)) return { k: 'urlaub', titel: 'Praxisurlaub', dazu: 'ab ' + TAGE[URLAUB.wieder.getDay()] + ', ' + URLAUB.wieder.getDate() + '. ' + MON[URLAUB.wieder.getMonth()] + ' wieder geöffnet' };
    if (z) {
      for (var i = 0; i < z.length; i++) {
        if (min >= z[i][0] && min < z[i][1]) return { k: 'offen', titel: 'Jetzt geöffnet', dazu: 'bis ' + hm(z[i][1]) + ' Uhr' };
        if (min < z[i][0]) return { k: 'zu', titel: i === 0 ? 'Noch geschlossen' : 'Mittagspause', dazu: (i === 0 ? 'öffnet heute um ' : 'wieder ab ') + hm(z[i][0]) + ' Uhr' };
      }
    }
    /* nächster Tag mit Sprechzeit */
    for (var n = 1; n < 21; n++) {
      var u = new Date(tagStart(t).getTime() + n * 864e5 + 36e5), zz = offenAm(u);
      if (zz) return { k: 'zu', titel: 'Geschlossen', dazu: 'öffnet ' + (n === 1 ? 'morgen' : TAGE[u.getDay()]) + ' um ' + hm(zz[0][0]) + ' Uhr' };
    }
    return { k: 'zu', titel: 'Geschlossen', dazu: '' };
  }

  function alles(neuZeit) {
    var t = jetzt(), s = status(t), z = offenAm(t);
    $$('[data-status-feld]').forEach(function (f) { f.classList.remove('offen', 'zu', 'urlaub'); f.classList.add(s.k); });
    $$('[data-status]').forEach(function (e) { e.textContent = s.titel; });
    $$('[data-status-dazu]').forEach(function (e) { e.textContent = s.dazu; });
    $$('[data-heute]').forEach(function (e) { e.textContent = z ? z.map(function (x) { return hm(x[0]) + '–' + hm(x[1]); }).join(' · ') : 'geschlossen'; });
    $$('[data-woche] tr').forEach(function (r) { r.classList.toggle('heute', +r.getAttribute('data-tag') === t.getDay() && !imUrlaub(t)); });
    /* Hinweis: drei Wochen vorher ankündigen, während des Urlaubs mit Vertretung, danach verschwindet er von selbst */
    var h = $('[data-hinweis]'), ht = $('[data-hinweis-text]'), v = $('[data-vertretung]');
    var vor = t < URLAUB.von && URLAUB.von - t < 21 * 864e5;
    if (imUrlaub(t)) {
      ht.innerHTML = '<b>Praxisurlaub bis ' + URLAUB.bis.getDate() + '. ' + MON[URLAUB.bis.getMonth()] + '.</b> Vertretung: ' + VERTRETUNG + '.';
      v.innerHTML = '<b>Praxisurlaub.</b> Vertretung: ' + VERTRETUNG + '.';
    } else if (vor) {
      ht.innerHTML = '<b>Vom ' + datumKurz(URLAUB.von) + ' bis ' + datumKurz(URLAUB.bis) + ' ist die Praxis geschlossen.</b> Vertretung: ' + VERTRETUNG.split(',').slice(0, 2).join(',') + '.';
      v.innerHTML = 'Vom ' + datumKurz(URLAUB.von) + ' bis ' + datumKurz(URLAUB.bis) + ' vertritt uns die ' + VERTRETUNG + '.';
    }
    h.hidden = !(imUrlaub(t) || vor); v.hidden = h.hidden;
    if (neuZeit && buchung) buchung.neu();
    melde();
  }

  /* ---------- Sprünge innerhalb der Seite (im Rahmen ohne die Seite drumherum zu bewegen) ---------- */
  function springe(ziel) {
    var el = ziel === 'start' ? d.body : d.getElementById(ziel);
    if (!el) return;
    var kopf = $('.d-kopf').offsetHeight, y = ziel === 'start' ? 0 : el.getBoundingClientRect().top + window.pageYOffset - kopf - 8;
    window.scrollTo({ top: Math.max(0, y), behavior: html.classList.contains('ohne-bewegung') ? 'auto' : 'smooth' });
    if (ziel !== 'start') { var f = $('h2', el) || el; f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); }
  }
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute('data-beispiel-link')) return;
    var id = a.getAttribute('href').slice(1);
    if (!id) return;
    e.preventDefault(); menue(false); springe(id === 'start' ? 'start' : id);
  });

  /* ---------- Menü und Barrierefreiheit ---------- */
  var mk = $('[data-menue-knopf]'), mf = $('#d-menue'), bk = $('[data-bf-knopf]'), bf = $('#d-bf');
  function menue(an) { if (!mk) return; mk.setAttribute('aria-expanded', an ? 'true' : 'false'); mf.hidden = !an; }
  function bfFeld(an) { bk.setAttribute('aria-expanded', an ? 'true' : 'false'); bf.hidden = !an; }
  mk.addEventListener('click', function () { bfFeld(false); menue(mf.hidden); });
  bk.addEventListener('click', function () { menue(false); bfFeld(bf.hidden); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') { menue(false); bfFeld(false); } });
  d.addEventListener('click', function (e) { if (!bf.hidden && !e.target.closest('#d-bf') && !e.target.closest('[data-bf-knopf]')) bfFeld(false); });
  var KL = { gross: 'd-gross', kontrast: 'd-kontrast' };
  function bfSetzen(k, an, still) {
    html.classList.toggle(KL[k], an);
    var s = $('[data-bf="' + k + '"]'); if (s) s.setAttribute('aria-checked', an ? 'true' : 'false');
    if (!RAHMEN && !still) { try { var o = JSON.parse(localStorage.getItem('pv1-demo-bf') || '{}'); o[k] = an; localStorage.setItem('pv1-demo-bf', JSON.stringify(o)); } catch (e) {} }
    melde();
  }
  $$('[data-bf]').forEach(function (s) {
    var k = s.getAttribute('data-bf'); s.setAttribute('aria-checked', html.classList.contains(KL[k]) ? 'true' : 'false');
    s.addEventListener('click', function () { bfSetzen(k, s.getAttribute('aria-checked') !== 'true'); });
  });

  /* ---------- kurze Meldung (Impressum, Anamnesebogen im Beispiel) ---------- */
  var toast = $('[data-toast]'), tUhr;
  function sag(text) { toast.textContent = text; toast.hidden = false; clearTimeout(tUhr); tUhr = setTimeout(function () { toast.hidden = true; }, 4200); }
  $$('[data-beispiel-link]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      sag(/Anamnese/.test(a.textContent) ? 'Im Beispiel ist kein Bogen hinterlegt. In Ihrer Praxis liegt hier Ihr eigener Bogen als PDF.'
        : 'Im Beispiel nicht ausgefüllt. Auf einer echten Praxis-Website stehen hier die Pflichtangaben, im Impressum etwa Kammer und Berufsbezeichnung nach § 5 DDG.');
    });
  });

  /* ---------- Online-Termin ---------- */
  var buchung = (function () {
    var f = $('[data-buchung]'); if (!f) return null;
    var schritte = $$('.d-schritt', f), marken = $$('.d-schritte li', f), weiter = $('[data-weiter]', f), zurueck = $('[data-zurueck]', f);
    var stufe = 0, wahl = { anliegen: null, dauer: 15, tag: null, zeit: null };
    function frei(tag, m) { var x = (tag.getDate() * 37 + tag.getMonth() * 11 + m * 7) % 10; return x > 3; }
    function tage() {
      var t = jetzt(), out = [], n = 0, min = t.getHours() * 60 + t.getMinutes();
      while (out.length < 6 && n < 40) {
        var u = new Date(tagStart(t).getTime() + n * 864e5 + 36e5); u = tagStart(u);
        var z = offenAm(u);
        if (z) {
          var s = [];
          z.forEach(function (b, i) { for (var m = (i === 0 ? b[0] + 90 : b[0]); m + wahl.dauer <= b[1]; m += 15) { if ((n > 0 || m > min + 60) && frei(u, m)) s.push(m); } });
          if (s.length) out.push({ tag: u, slots: s });
        }
        n++;
      }
      return out;
    }
    function zeigeTage() {
      var box = $('[data-tage]', f), uz = $('[data-uhrzeiten]', f), liste = tage();
      box.innerHTML = ''; wahl.tag = null; wahl.zeit = null;
      liste.forEach(function (x, i) {
        var b = d.createElement('button'); b.type = 'button';
        b.innerHTML = '<b>' + TK[x.tag.getDay()] + '</b><span class="d-mono">' + datumKurz(x.tag) + '</span>';
        b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', TAGE[x.tag.getDay()] + ', ' + x.tag.getDate() + '. ' + MON[x.tag.getMonth()]);
        b.addEventListener('click', function () { $$('button', box).forEach(function (o) { o.setAttribute('aria-pressed', 'false'); }); b.setAttribute('aria-pressed', 'true'); wahl.tag = x.tag; wahl.zeit = null; zeigeZeiten(x); pruefe(); });
        box.appendChild(b);
        if (i === 0 && !wahl.tag) { /* nichts vorauswählen */ }
      });
      uz.innerHTML = '<p>Bitte zuerst einen Tag wählen.</p>';
    }
    function zeigeZeiten(x) {
      var uz = $('[data-uhrzeiten]', f); uz.innerHTML = '';
      x.slots.forEach(function (m) {
        var b = d.createElement('button'); b.type = 'button'; b.textContent = hm(m); b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', function () { $$('button', uz).forEach(function (o) { o.setAttribute('aria-pressed', 'false'); }); b.setAttribute('aria-pressed', 'true'); wahl.zeit = m; pruefe(); });
        uz.appendChild(b);
      });
    }
    function pruefe() {
      var ok = stufe === 0 ? (wahl.anliegen && wahl.anliegen !== 'akut') : stufe === 1 ? (wahl.tag && wahl.zeit != null) : true;
      weiter.disabled = !ok;
      weiter.textContent = stufe === 2 ? 'Termin buchen' : 'Weiter';
    }
    function geh(n) {
      stufe = n;
      schritte.forEach(function (s, i) { s.hidden = i !== n; });
      marken.forEach(function (m, i) { m.classList.toggle('an', i === n); m.classList.toggle('fertig', i < n); });
      zurueck.hidden = n === 0 || n === 3; f.classList.toggle('ende', n === 3);
      if (n === 1) zeigeTage();
      if (n === 3) {
        var t = wahl.tag;
        $('[data-fertig]', f).innerHTML = '<b>' + TAGE[t.getDay()] + ', ' + t.getDate() + '. ' + MON[t.getMonth()] + ', ' + hm(wahl.zeit) + ' Uhr</b><br>' + wahl.anliegen + (wahl.tag.getDate() % 2 ? ' bei Dr. Verhoeven' : ' bei Dr. Lindqvist');
        schritte[3].focus({ preventScroll: true });
      } else { var e = $('input,button', schritte[n]); if (e && n > 0) e.focus({ preventScroll: true }); }
      pruefe(); melde();
    }
    $$('[name="anliegen"]', f).forEach(function (r) {
      r.addEventListener('change', function () {
        var akut = r.hasAttribute('data-akut');
        $('[data-akut-hinweis]', f).hidden = !akut;
        wahl.anliegen = akut ? 'akut' : r.value; wahl.dauer = +(r.getAttribute('data-dauer') || 15); wahl.tag = null; wahl.zeit = null; pruefe();
      });
    });
    weiter.addEventListener('click', function () {
      if (stufe === 2) {
        var n = f.elements.name, tel = f.elements.tel, fe = $('[data-fehler]', schritte[2]), fehlt = [];
        [n, tel].forEach(function (x) { x.setAttribute('aria-invalid', 'false'); });
        if (!n.value.trim()) { fehlt.push('Ihren Namen'); n.setAttribute('aria-invalid', 'true'); }
        if (tel.value.replace(/\D/g, '').length < 6) { fehlt.push('eine Handynummer'); tel.setAttribute('aria-invalid', 'true'); }
        fe.textContent = fehlt.length ? 'Bitte tragen Sie ' + fehlt.join(' und ') + ' ein.' : '';
        if (fehlt.length) { $('[aria-invalid="true"]', schritte[2]).focus({ preventScroll: true }); return; }
      }
      geh(stufe + 1);
    });
    zurueck.addEventListener('click', function () { geh(stufe - 1); });
    $('[data-ics]', f).addEventListener('click', function () {
      var t = wahl.tag, a = new Date(t.getTime() + wahl.zeit * 6e4), b = new Date(a.getTime() + wahl.dauer * 6e4);
      var z = function (x) { return x.getFullYear() + ('0' + (x.getMonth() + 1)).slice(-2) + ('0' + x.getDate()).slice(-2) + 'T' + ('0' + x.getHours()).slice(-2) + ('0' + x.getMinutes()).slice(-2) + '00'; };
      var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Beispiel//Praxis//DE', 'BEGIN:VEVENT', 'UID:' + Date.now() + '@beispiel', 'DTSTAMP:' + z(new Date()), 'DTSTART:' + z(a), 'DTEND:' + z(b),
        'SUMMARY:Termin Innere Medizin am Kornmarkt (Beispiel)', 'LOCATION:Kornmarkt 7\\, 12345 Musterstadt', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      var l = d.createElement('a'); l.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); l.download = 'termin-beispiel.ics'; d.body.appendChild(l); l.click(); l.remove();
    });
    return { neu: function () { if (stufe === 1) zeigeTage(); }, geh: geh, stufe: function () { return stufe; } };
  })();

  /* ---------- Rezept und Überweisung ---------- */
  (function () {
    var f = $('[data-rezept]'); if (!f) return;
    function art() { return f.elements.art.value; }
    $$('[name="art"]', f).forEach(function (r) { r.addEventListener('change', function () { $$('[data-nur]', f).forEach(function (x) { x.hidden = x.getAttribute('data-nur') !== art(); }); melde(); }); });
    function werktagNach(t, n) { var u = tagStart(t); while (n > 0) { u = tagStart(new Date(u.getTime() + 864e5 + 36e5)); if (offenAm(u)) n--; } return u; }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var n = f.elements.name, m = f.elements.mittel, fe = $('[data-fehler]', f), fehlt = [];
      [n, m].forEach(function (x) { x.setAttribute('aria-invalid', 'false'); });
      if (art() === 'rezept' && !m.value.trim()) { fehlt.push('das Medikament'); m.setAttribute('aria-invalid', 'true'); }
      if (!n.value.trim()) { fehlt.push('Ihren Namen'); n.setAttribute('aria-invalid', 'true'); }
      fe.textContent = fehlt.length ? 'Bitte tragen Sie ' + fehlt.join(' und ') + ' ein.' : '';
      if (fehlt.length) { $('[aria-invalid="true"]', f).focus({ preventScroll: true }); return; }
      var t = jetzt(), vorMittag = offenAm(t) && t.getHours() < 12, fertig = werktagNach(t, vorMittag ? 1 : 2);
      var was = art() === 'rezept' ? (f.elements.weg.value === 'e' ? 'Ihr E-Rezept liegt ab ' : 'Ihr Rezept liegt ab ') : 'Ihre Überweisung liegt ab ';
      var wo = art() === 'rezept' && f.elements.weg.value === 'e' ? ' auf Ihrer Gesundheitskarte, einlösbar in jeder Apotheke.' : ' an der Anmeldung bereit.';
      var q = $('[data-quittung]', f);
      $('[data-quittung-text]', f).innerHTML = was + '<b>' + TAGE[fertig.getDay()] + ', ' + fertig.getDate() + '. ' + MON[fertig.getMonth()] + ', 14:00 Uhr</b>' + wo;
      q.hidden = false; q.focus({ preventScroll: true }); melde();
    });
  })();

  /* ---------- Rückmeldung an die Seite drumherum (nur im Rahmen) ---------- */
  var mUhr = 0;
  function melde() {
    if (!RAHMEN || !ELTERN || mUhr) return;
    mUhr = requestAnimationFrame(function () {
      mUhr = 0;
      var y = function (s) { var e = $(s); if (!e || e.offsetParent === null) return null; var r = e.getBoundingClientRect(); return { y: Math.round(r.top + r.height / 2), oben: Math.round(r.top), x: Math.round(r.left + r.width / 2), r: Math.round(r.right) }; };
      var t = jetzt();
      try { ELTERN.postMessage({ pv1: 'marken', y: { hinweis: y('[data-hinweis]:not([hidden])'), status: y('.d-status'), wege: y('.d-wege'), bf: y('[data-bf-knopf]') }, scroll: window.pageYOffset, hoehe: window.innerHeight,
        st: status(t), zeit: TK[t.getDay()] + ' ' + datumKurz(t) + ' · ' + hm(t.getHours() * 60 + t.getMinutes()) + ' Uhr' }, location.origin); } catch (e) {}
    });
  }
  window.addEventListener('scroll', melde, { passive: true });
  window.addEventListener('resize', melde);
  window.addEventListener('message', function (e) {
    if (e.origin !== location.origin || !e.data || !e.data.pv1) return;
    var m = e.data;
    if (m.pv1 === 'zeit') setzeZeit(m.iso || null);
    else if (m.pv1 === 'zu') springe(m.ziel);
    else if (m.pv1 === 'oben') window.scrollTo(0, 0);
    else if (m.pv1 === 'bf') bfSetzen(m.k, !!m.an, true);
    else if (m.pv1 === 'frage') melde();
  });

  if (q.get('zeit')) setzeZeit(q.get('zeit')); else alles();
  setInterval(function () { if (!d.hidden) alles(); }, 30000);
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(melde);
  window.addEventListener('load', function () { melde(); if (RAHMEN && ELTERN) try { ELTERN.postMessage({ pv1: 'bereit' }, location.origin); } catch (e) {} });
})();
