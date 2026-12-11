/* Entwurf 3 der Arztpraxis-Seite (Avicenna, 11.12.2026): die Demo „Was der Patient tut. Was bei Ihnen ankommt.“
   Links das Handy mit der Beispielpraxis, rechts die Anmeldung. Es wird nichts gesendet. */
(function () {
  'use strict';
  var html = document.documentElement;
  var buehne = document.querySelector('[data-buehne]');
  if (!buehne) return;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function ruhig() { return html.classList.contains('ruhig'); }
  var glas = $('.pv3-handy-glas', buehne), praxis = $('.pv3-praxis', buehne);
  var TAGE = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  function stempel() { var d = new Date(); return TAGE[d.getDay()] + ' ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2); }
  function neuStarten(el, klasse) { el.classList.remove(klasse); void el.offsetWidth; el.classList.add(klasse); }
  /* Am Handy steht die Anmeldung unter dem Handy: nach einer Aktion dorthin rollen, wenn sie nicht zu sehen ist */
  function zeigePraxis(el) {
    var r = (el || praxis).getBoundingClientRect();
    if (r.top > window.innerHeight - 120 || r.bottom < 80) (el || praxis).scrollIntoView({ behavior: ruhig() ? 'auto' : 'smooth', block: 'center' });
  }

  /* ---------- Reiter ---------- */
  var reiter = $$('[data-reiter]');
  function waehle(k, fokus) {
    reiter.forEach(function (r) { var an = r.getAttribute('data-reiter') === k; r.setAttribute('aria-selected', an ? 'true' : 'false'); r.tabIndex = an ? 0 : -1; if (an && fokus) r.focus(); });
    $$('[data-szene]', buehne).forEach(function (s) { s.hidden = s.getAttribute('data-szene') !== k; });
    buehne.setAttribute('aria-labelledby', 'pv3-r-' + k);
    glas.scrollTop = 0;
  }
  reiter.forEach(function (r, i) {
    r.addEventListener('click', function () { waehle(r.getAttribute('data-reiter')); });
    r.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!n) return;
      e.preventDefault();
      waehle(reiter[(i + n + reiter.length) % reiter.length].getAttribute('data-reiter'), true);
    });
  });
  waehle('rezept');

  /* ---------- Auswahlknöpfe (eine Wahl je Gruppe) ---------- */
  function gruppe(box, cb) {
    $$('button[role="radio"]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('button[role="radio"]', box).forEach(function (x) { x.setAttribute('aria-checked', x === b ? 'true' : 'false'); });
        if (cb) cb(b);
      });
    });
  }
  function gewaehlt(box) { var b = $('button[aria-checked="true"]', box); return b; }
  $$('.m-chips', buehne).forEach(function (c) { gruppe(c); });

  /* ---------- Rezept ---------- */
  var rForm = $('[data-rezept-form]'), rSeite = rForm.closest('.m-seite'), rFertig = $('.m-fertig', rSeite);
  var karte = $('[data-rezept-karte]'), warte = $('[data-warte]');
  rForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var w = { name: rForm.elements.name.value.trim(), geb: rForm.elements.geb.value.trim(), mittel: rForm.elements.mittel.value.trim() };
    var p = gewaehlt($('[data-packung]', rForm).parentNode), g = gewaehlt($('[data-weg]', rForm).parentNode);
    w.packung = p ? p.getAttribute('data-packung') : ''; w.weg = g ? g.getAttribute('data-weg') : '';
    var fehlt = [];
    if (!w.name) fehlt.push('Name'); if (!w.geb) fehlt.push('Geburtsdatum'); if (!w.mittel) fehlt.push('Medikament');
    Object.keys(w).forEach(function (k) { var dd = $('[data-f="' + k + '"]', karte); if (dd) dd.textContent = w[k] || '–'; });
    $('time', karte).textContent = stempel();
    var st = $('[data-stand]', karte);
    st.classList.toggle('p-fehlt', fehlt.length > 0);
    st.textContent = fehlt.length ? 'Es fehlt: ' + fehlt.join(', ') + '. Rückfrage nötig.' : '✓ Vollständig. Kann ausgestellt werden, ohne Rückruf.';
    warte.hidden = true; karte.hidden = false; neuStarten(karte, 'p-rein');
    rForm.hidden = true; rFertig.hidden = false; glas.scrollTop = 0;
    zeigePraxis(karte);
  });
  $('[data-neu]', rSeite).addEventListener('click', function () { rFertig.hidden = true; rForm.hidden = false; glas.scrollTop = 0; rForm.elements.name.focus(); });

  /* ---------- Termin ---------- */
  var tSeite = $('.m-seite[data-szene="termin"]'), slots = $('.m-slots', tSeite), buchen = $('[data-buchen]', tSeite), tFertig = $('.m-fertig', tSeite);
  var anlass = $('.m-chips', tSeite), gebucht = null;
  gruppe(slots, function (b) { buchen.disabled = false; buchen.textContent = 'Termin buchen: Di ' + b.getAttribute('data-slot') + ' Uhr'; });
  buchen.addEventListener('click', function () {
    var s = gewaehlt(slots); if (!s) return;
    var z = s.getAttribute('data-slot'), a = gewaehlt(anlass).getAttribute('data-anlass');
    var li = $('.p-kalender li[data-zeit="' + z + '"]');
    li.className = 'k-gebucht';
    $('span', li).innerHTML = 'M. Brinkhoff · ' + a + '<small>online gebucht, ' + stempel() + '</small>';
    gebucht = li;
    $('[data-termin-text]', tSeite).textContent = 'Dienstag, 15. Dezember, ' + z + ' Uhr · ' + gewaehlt(anlass).textContent;
    [anlass, slots, buchen].forEach(function (x) { x.hidden = true; });
    $$('.m-frage', tSeite).forEach(function (x) { x.hidden = true; });
    tFertig.hidden = false; glas.scrollTop = 0;
    zeigePraxis(li);
  });
  $('[data-neu]', tSeite).addEventListener('click', function () {
    if (gebucht) { gebucht.className = 'k-frei'; $('span', gebucht).textContent = ''; gebucht = null; }
    [anlass, slots, buchen].forEach(function (x) { x.hidden = false; });
    $$('.m-frage', tSeite).forEach(function (x) { x.hidden = false; });
    $$('button', slots).forEach(function (x) { x.setAttribute('aria-checked', 'false'); });
    buchen.disabled = true; buchen.textContent = 'Uhrzeit wählen'; tFertig.hidden = true;
  });

  /* ---------- Urlaub ---------- */
  var uSeite = $('.m-seite[data-szene="urlaub"]'), banner = $('[data-banner]', uSeite), uStatus = $('.m-status', uSeite);
  var VERTRETUNG = 'Vertretung: Praxis Dr. Hölscher, Kirchstraße 12, Telefon 01234 987 65-0.';
  var STAND = {
    vorher: ['Praxisurlaub vom 24. Dezember bis 2. Januar', VERTRETUNG, 'Geöffnet bis 12:00 Uhr', ''],
    waehrend: ['Die Praxis ist bis 2. Januar geschlossen.', VERTRETUNG + ' Nachts und am Wochenende: 116 117.', 'Geschlossen bis 2. Januar', 'm-zu'],
    nachher: ['', '', 'Geöffnet bis 12:00 Uhr', '']
  };
  function urlaubTag(k) {
    var s = STAND[k];
    banner.hidden = !s[0];
    $('[data-banner-titel]', banner).textContent = s[0]; $('[data-banner-text]', banner).textContent = s[1];
    if (s[0]) neuStarten(banner, 'm-neu');
    uStatus.className = 'm-status ' + (s[3] || 'm-auf'); $('span', uStatus).textContent = s[2];
  }
  var senden = $('[data-urlaub-senden]');
  senden.addEventListener('click', function () {
    senden.hidden = true;
    var antwort = $('[data-antwort]');
    setTimeout(function () {
      antwort.hidden = false; $('[data-tage]').hidden = false;
      $$('[data-tag]').forEach(function (x) { x.setAttribute('aria-checked', x.getAttribute('data-tag') === 'vorher' ? 'true' : 'false'); });
      urlaubTag('vorher');
    }, ruhig() ? 0 : 650);
  });
  gruppe($('.p-tagwahl', $('[data-tage]')), function (b) { urlaubTag(b.getAttribute('data-tag')); });

  /* ---------- Nach Feierabend ---------- */
  var aSeite = $('.m-seite[data-szene="abend"]');
  var BEREIT = '<b>Ärztlicher Bereitschaftsdienst: 116 117</b>Im Notfall: 112.';
  var UHR = {
    'di-0730': ['m-bald', 'Öffnet um 8:00 Uhr', '<b>Offene Sprechstunde ab 8:00 Uhr</b>Ohne Termin bis 9:30 Uhr, bei akuten Beschwerden.', 'Telefon ab 8:00 Uhr. Rezepte und Termine gehen auch jetzt online.'],
    'di-1045': ['m-auf', 'Geöffnet bis 12:00 Uhr', '<b>Telefon: jetzt gut erreichbar</b>Zwischen 10:30 und 12 Uhr ist am wenigsten los.', 'Rezepte und Überweisungen gehen auch online.'],
    'di-1300': ['m-bald', 'Mittagspause, ab 15:00 Uhr geöffnet', '<b>Rezept oder Termin?</b>Geht auch jetzt online, ohne Anruf.', 'Diabetes-Sprechstunde heute 13:30 bis 15:00 Uhr nach Termin.'],
    'di-2030': ['m-zu', 'Geschlossen, morgen ab 8:00 Uhr', BEREIT, 'Rezeptwunsch und Termin gehen auch jetzt.'],
    'sa-1100': ['m-zu', 'Wochenende, Montag ab 8:00 Uhr', BEREIT, 'Rezeptwunsch und Termin gehen auch jetzt.']
  };
  function uhr(k) {
    var u = UHR[k], st = $('[data-uhr-status]', aSeite);
    st.className = 'm-status ' + u[0]; $('span', st).textContent = u[1];
    $('[data-uhr-hinweis]', aSeite).innerHTML = u[2]; $('[data-uhr-klein]', aSeite).textContent = u[3];
  }
  gruppe($('.p-uhrwahl'), function (b) { uhr(b.getAttribute('data-uhr')); });
  uhr('di-2030');
})();
