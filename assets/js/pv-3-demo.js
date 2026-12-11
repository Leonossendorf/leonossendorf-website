/* Beispielpraxis „Hausarztpraxis am Webermarkt“ (Entwurf 3, Avicenna, 11.12.2026). Erfundene Praxis: Es wird nichts gesendet. */
(function () {
  'use strict';
  var html = document.documentElement;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  /* ---------- Barrierefreiheit: Symbol öffnet das Feld, darin An/Aus-Schalter ---------- */
  var bfKnopf = $('[data-d-bf]'), bf = $('#d-bf'), menueKnopf = $('[data-d-menue]'), nav = $('#d-nav');
  function bfZu() { bf.hidden = true; bfKnopf.setAttribute('aria-expanded', 'false'); }
  bfKnopf.addEventListener('click', function (e) { e.stopPropagation(); var auf = bf.hidden; bf.hidden = !auf; bfKnopf.setAttribute('aria-expanded', auf ? 'true' : 'false'); menueZu(); });
  $$('button[data-klasse]', bf).forEach(function (s) {
    var k = s.getAttribute('data-klasse');
    s.setAttribute('aria-checked', html.classList.contains(k) ? 'true' : 'false');
    s.addEventListener('click', function () {
      var an = !html.classList.contains(k);
      html.classList.toggle(k, an); s.setAttribute('aria-checked', an ? 'true' : 'false');
      try { localStorage.setItem('pv3d-' + k, an ? '1' : '0'); } catch (e) {}
    });
  });
  function menueZu() { nav.classList.remove('offen'); menueKnopf.setAttribute('aria-expanded', 'false'); }
  menueKnopf.addEventListener('click', function (e) { e.stopPropagation(); var auf = !nav.classList.contains('offen'); nav.classList.toggle('offen', auf); menueKnopf.setAttribute('aria-expanded', auf ? 'true' : 'false'); bfZu(); });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', menueZu); });
  document.addEventListener('click', function (e) { if (!bf.contains(e.target)) bfZu(); if (!nav.contains(e.target)) menueZu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!bf.hidden) bfKnopf.focus(); bfZu(); menueZu(); } });

  /* ---------- Sprechzeiten, „jetzt geöffnet“ und Urlaub (aus der Uhrzeit des Besuchers) ---------- */
  var ZEITEN = { 1: [[8, 12], [15, 18]], 2: [[8, 12], [15, 18]], 3: [[8, 12]], 4: [[8, 12], [15, 18]], 5: [[8, 13]] };
  var TAG = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  var jetzt = new Date();
  /* Praxisurlaub zwischen den Jahren: 24.12. bis 2.1., angekündigt ab 1.12. */
  function urlaub(d) {
    var j = d.getMonth() === 0 ? d.getFullYear() - 1 : d.getFullYear();
    var von = new Date(j, 11, 24), bis = new Date(j + 1, 0, 2, 23, 59), ab = new Date(j, 11, 1);
    return { von: von, bis: bis, zeigen: d >= ab && d <= bis, jetzt: d >= von && d <= bis };
  }
  var u = urlaub(jetzt);
  function zu(d) { var x = urlaub(d); return x.jetzt; }
  function uhr(h) { var s = Math.floor(h), m = Math.round((h - s) * 60); return s + ':' + ('0' + m).slice(-2); }
  function status() {
    var el = $('[data-d-status]'), d = jetzt, t = d.getDay(), h = d.getHours() + d.getMinutes() / 60;
    var text, art;
    if (u.jetzt) { text = 'Praxisurlaub bis 2. Januar'; art = 'zu'; }
    else {
      var z = ZEITEN[t] || [], offen = null, spaeter = null;
      z.forEach(function (p) { if (h >= p[0] && h < p[1]) offen = p; else if (h < p[0] && !spaeter) spaeter = p; });
      if (offen) { text = 'Jetzt geöffnet bis ' + uhr(offen[1]) + ' Uhr'; art = 'auf'; }
      else if (spaeter) { text = (z[0] === spaeter ? 'Heute ab ' : 'Mittagspause, ab ') + uhr(spaeter[0]) + ' Uhr geöffnet'; art = 'bald'; }
      else {
        for (var i = 1; i < 8; i++) {
          var n = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i, 9);
          if (ZEITEN[n.getDay()] && !zu(n)) { text = 'Geschlossen, ' + (i === 1 ? 'morgen' : TAG[n.getDay()]) + ' ab 8:00 Uhr geöffnet'; break; }
        }
        art = 'zu';
      }
    }
    el.className = 'd-status ' + art; $('span', el).textContent = text;
    var zeile = $('.d-tabelle tr[data-tag="' + t + '"]'); if (zeile && !u.jetzt) zeile.classList.add('heute');
  }
  status();
  var band = $('[data-d-urlaub]');
  if (u.zeigen) {
    var vert = 'Vertretung: Praxis Dr. Hölscher, Kirchstraße 12, 01234 987 65-0.';
    $('[data-d-urlaub-titel]', band).textContent = u.jetzt ? 'Geschlossen bis 2. Januar.' : 'Praxisurlaub 24.12. bis 2.1.';
    $('[data-d-urlaub-text]', band).textContent = vert + (u.jetzt ? ' Nachts und am Wochenende: 116 117.' : '');
    band.hidden = false;
  }

  /* ---------- Rezept und Überweisung ---------- */
  var form = $('[data-d-rezept]'), danke = $('[data-d-danke]'), fehler = $('[data-fehler]', form);
  function art() { var r = $('input[name="art"]:checked', form); return r ? r.value : 'Folgerezept'; }
  function artZeigen() {
    var a = art().split(' ')[0];
    $$('[data-nur]', form).forEach(function (f) { f.hidden = f.getAttribute('data-nur').indexOf(a) < 0; });
    $('input[name="weg"]', form).closest('fieldset').hidden = a === 'Überweisung';
  }
  $$('input[name="art"]', form).forEach(function (r) { r.addEventListener('change', artZeigen); });
  artZeigen();
  $$('[data-d-art]').forEach(function (a) {
    a.addEventListener('click', function () { var w = a.getAttribute('data-d-art'), r = $('input[name="art"][value^="' + w + '"]', form); if (r) { r.checked = true; artZeigen(); } });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var fehlt = [];
    ['name', 'geb', 'kontakt'].forEach(function (n) { var f = form.elements[n], leer = !f.value.trim(); f.setAttribute('aria-invalid', leer ? 'true' : 'false'); if (leer) fehlt.push(f); });
    if (!form.elements.ok.checked) fehlt.push(form.elements.ok);
    if (fehlt.length) { fehler.textContent = 'Bitte noch ausfüllen: Name, Geburtsdatum, ein Weg für Rückfragen und das Einverständnis.'; fehlt[0].focus(); return; }
    fehler.textContent = ''; form.hidden = true; danke.hidden = false; danke.focus();
  });
  $('[data-d-neu]').addEventListener('click', function () { form.reset(); artZeigen(); danke.hidden = true; form.hidden = false; form.elements.name.focus(); });

  /* ---------- Online-Termin (Beispiel) ---------- */
  var buchung = $('[data-d-buchung]'), tage = $('[data-d-tage]'), slots = $('[data-d-slots]'), buchen = $('[data-d-buchen]'), gebucht = $('[data-d-gebucht]');
  var ALLE = ['8:00', '8:20', '8:40', '9:00', '9:20', '9:40', '10:00', '10:20', '10:40', '11:00', '11:20', '15:00', '15:20', '15:40', '16:00', '16:20', '16:40', '17:00'];
  var KURZ = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'], tagListe = [];
  for (var i = 1; tagListe.length < 6 && i < 40; i++) {
    var d = new Date(jetzt.getFullYear(), jetzt.getMonth(), jetzt.getDate() + i, 9);
    if (ZEITEN[d.getDay()] && !zu(d)) tagListe.push(d);
  }
  function freieZeiten(d) {
    var nachm = (ZEITEN[d.getDay()] || []).length > 1, s = d.getDate() * 7 + d.getMonth();
    return ALLE.filter(function (z, k) { if (!nachm && k > 10) return false; return (s + k * 5) % 3 === 0; });
  }
  function radio(box, cb) {
    $$('button', box).forEach(function (b) { b.addEventListener('click', function () { $$('button', box).forEach(function (x) { x.setAttribute('aria-checked', x === b ? 'true' : 'false'); }); cb(b); }); });
  }
  var gewaehlterTag = null, gewaehlteZeit = null;
  function zeigeSlots(d) {
    gewaehlterTag = d; gewaehlteZeit = null; buchen.disabled = true; buchen.textContent = 'Uhrzeit wählen';
    slots.innerHTML = freieZeiten(d).map(function (z) { return '<button type="button" role="radio" aria-checked="false">' + z + '</button>'; }).join('');
    radio(slots, function (b) { gewaehlteZeit = b.textContent; buchen.disabled = false; buchen.textContent = 'Termin buchen: ' + KURZ[d.getDay()] + ' ' + d.getDate() + '.' + (d.getMonth() + 1) + '., ' + gewaehlteZeit + ' Uhr'; });
  }
  tage.innerHTML = tagListe.map(function (d, k) { return '<button type="button" role="radio" aria-checked="' + (k ? 'false' : 'true') + '">' + KURZ[d.getDay()] + '<small>' + d.getDate() + '.' + (d.getMonth() + 1) + '.</small></button>'; }).join('');
  radio(tage, function (b) { zeigeSlots(tagListe[$$('button', tage).indexOf(b)]); });
  zeigeSlots(tagListe[0]);
  buchen.addEventListener('click', function () {
    var a = $('input[name="anlass"]:checked', buchung), d = gewaehlterTag;
    $('[data-d-gebucht-text]').textContent = TAG[d.getDay()] + ', ' + d.getDate() + '.' + (d.getMonth() + 1) + '., ' + gewaehlteZeit + ' Uhr · ' + (a ? a.value : '') + '. Die Bestätigung kommt per E-Mail, mit Link zum Absagen.';
    $$(':scope > :not([data-d-gebucht])', buchung).forEach(function (x) { x.hidden = true; });
    gebucht.hidden = false; gebucht.focus();
  });
  $('[data-d-neu-termin]').addEventListener('click', function () {
    $$(':scope > :not([data-d-gebucht])', buchung).forEach(function (x) { x.hidden = false; });
    gebucht.hidden = true; zeigeSlots(gewaehlterTag);
  });
  $$('[data-d-anlass]').forEach(function (a) {
    a.addEventListener('click', function () { var r = $('input[name="anlass"][value="' + a.getAttribute('data-d-anlass') + '"]', buchung); if (r) r.checked = true; });
  });

  /* ---------- Sanftes Einblenden ---------- */
  if ('IntersectionObserver' in window && !html.classList.contains('ruhig')) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('da'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -6% 0px' });
    $$('.d-abschnitt .d-w > *, .d-abschnitt .d-zwei > *').forEach(function (el) { if (el.classList.contains('d-zwei')) return; el.classList.add('d-auf'); io.observe(el); });
  }
})();
