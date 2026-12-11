/* Entwurf 2 der Praxis-Seite „Vertrauen im Ort“ (Panakeia, 11.12.2026). Gebaut von tools/praxis_vorschau_2.py.
   Leons Seite: Uhrzeit im Einstieg, Wochen-Regler mit Handy (#demo), sanftes Einblenden.
   Beispielpraxis: „jetzt geöffnet“, Urlaub, Menü, Terminbuchung und Rezeptbestellung (alles nur Beispiel, es wird nichts verschickt). */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var html = document.documentElement;

  /* Sprechzeiten der Beispielpraxis in Minuten, Tag 1 = Montag … 7 = Sonntag (wie in praxis_vorschau_2.py) */
  var ZEITEN = { 1: [[480, 720], [900, 1080]], 2: [[480, 720], [900, 1080]], 3: [[480, 720]], 4: [[480, 720], [900, 1140]], 5: [[480, 720]] };
  var TAGE = ['', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
  var KURZ = ['', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
  function uhr(m) { var h = Math.floor(m / 60), mi = m % 60; return h + ':' + (mi < 10 ? '0' : '') + mi; }
  function tagVon(datum) { var d = datum.getDay(); return d === 0 ? 7 : d; }

  /* Lage zu einem Zeitpunkt: offen, pause (zwischen zwei Sprechzeiten desselben Tages) oder zu, dazu die nächste Öffnung */
  function lage(tag, m, urlaub) {
    if (urlaub) return { z: 'urlaub', titel: 'Praxisurlaub bis Freitag, 2. Januar', text: 'Vertretung: Hausarztpraxis Kemper, Tel. 030 23125 482' };
    var heute = ZEITEN[tag] || [], i;
    for (i = 0; i < heute.length; i++) {
      if (m >= heute[i][0] && m < heute[i][1]) {
        return { z: 'offen', titel: 'Jetzt geöffnet', text: 'bis ' + uhr(heute[i][1]) + ' Uhr' + (m < 570 ? ' · offene Sprechstunde bis 9:30 Uhr' : ''), bis: heute[i][1] };
      }
    }
    for (i = 0; i < heute.length; i++) {
      if (m < heute[i][0]) {
        var pause = i > 0;
        return { z: pause ? 'pause' : 'zu', titel: pause ? 'Mittagspause' : 'Noch geschlossen', text: (pause ? 'Wieder geöffnet' : 'Geöffnet') + ' heute ab ' + uhr(heute[i][0]) + ' Uhr' };
      }
    }
    for (var n = 1; n <= 7; n++) {
      var t = (tag - 1 + n) % 7 + 1, z = ZEITEN[t];
      if (z) return { z: 'zu', titel: 'Geschlossen', text: 'Wieder geöffnet ' + (n === 1 ? 'morgen' : TAGE[t]) + ' ab ' + uhr(z[0][0]) + ' Uhr', naechster: t };
    }
    return { z: 'zu', titel: 'Geschlossen', text: '' };
  }

  /* ================================================================ Leons Seite: Uhrzeit im Einstieg */
  var zeit = $('[data-pv2-zeit]');
  if (zeit) {
    var datumFmt = new Intl.DateTimeFormat('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
    var stelleZeit = function () {
      var jetzt = new Date(), m = jetzt.getHours() * 60 + jetzt.getMinutes(), l = lage(tagVon(jetzt), m, false);
      $('[data-zeit-datum]', zeit).textContent = datumFmt.format(jetzt) + ', ' + uhr(m) + ' Uhr.';
      $('[data-zeit-satz]', zeit).textContent = l.z === 'offen' ? 'Viele Praxen haben gerade Sprechstunde. Patienten schauen trotzdem zuerst online nach.'
        : l.z === 'pause' ? 'Mittagspause in vielen Praxen. Patienten suchen trotzdem weiter, online.'
        : 'Die meisten Praxen sind jetzt geschlossen. Ihre Website ist es nicht.';
    };
    stelleZeit(); setInterval(stelleZeit, 30000);
  }

  /* ================================================================ Leons Seite: Wochen-Regler und Handy (#demo) */
  var regler = $('[data-w-regler]');
  if (regler) {
    var raster = $('[data-w-raster]'), zeiger = $('[data-w-zeiger]'), zeilen = $$('.pv2-w-zeile', raster);
    var urlaubKnopf = $('[data-w-urlaub]'), satz = $('[data-w-satz]'), mp = $('[data-mp]'), urlaubAn = false;
    var weiter = $('.pv2-w-weiter a');
    var jetztWert = function () { var j = new Date(); return (tagVon(j) - 1) * 96 + Math.floor((j.getHours() * 60 + j.getMinutes()) / 15); };
    var erklaere = function (tag, m, l) {
      if (l.z === 'urlaub') return 'Praxisurlaub: Ganz oben steht, wer vertritt, mit Adresse und Telefonnummer. Niemand fährt vergeblich zur Praxis. Nach dem letzten Urlaubstag verschwindet der Hinweis von selbst.';
      if (l.z === 'offen') return 'Sprechstunde. Wer jetzt nachschaut, sieht: geöffnet ' + l.text.replace(' · ', ', ') + '. Termine und Rezeptwünsche laufen trotzdem online, damit die Leitung frei bleibt für Anrufe, die ein Gespräch brauchen.';
      if (l.z === 'pause') return 'Mittagspause. Die Website sagt, dass ab 15 Uhr wieder geöffnet ist. Einen Termin bucht man auch jetzt, ohne Warteschleife.';
      if (tag >= 6) return 'Wochenende. Wer am Sonntag merkt, dass die Tabletten ausgehen, bestellt das Rezept jetzt und holt es am Montag ab. Für dringende Fälle steht der Bereitschaftsdienst 116 117 da.';
      if ((tag === 3 || tag === 5) && m >= 720 && m < 1080) return TAGE[tag] + 'nachmittag ist die Praxis geschlossen. Das steht ganz oben, bevor jemand vergeblich anruft. Rezept und Termin gehen trotzdem.';
      if (m < 360 || m >= 1320) return 'Nachts sucht kaum jemand einen Termin, aber wer krank wird, sucht Hilfe: Der Bereitschaftsdienst 116 117 und die 112 stehen gut sichtbar da, ohne Suchen.';
      return 'Abends ist die Praxis zu. Die Website zeigt, wann sie wieder öffnet, nimmt Terminwünsche und Rezeptbestellungen an und nennt für dringende Fälle den Bereitschaftsdienst 116 117.';
    };
    var zeige = function () {
      var v = +regler.value, tag = Math.floor(v / 96) + 1, m = (v % 96) * 15, l = lage(tag, m, urlaubAn);
      var offenOhneUrlaub = lage(tag, m, false).z === 'offen';
      $('[data-w-tag]').textContent = TAGE[tag];
      $('[data-w-uhr]').textContent = uhr(m);
      var lg = $('[data-w-lage]');
      lg.textContent = urlaubAn ? 'Urlaub' : (offenOhneUrlaub ? 'Sprechstunde' : (l.z === 'pause' ? 'Mittagspause' : 'geschlossen'));
      lg.classList.toggle('offen', offenOhneUrlaub && !urlaubAn);
      regler.setAttribute('aria-valuetext', TAGE[tag] + ', ' + uhr(m) + ' Uhr, ' + lg.textContent);
      zeilen.forEach(function (z, i) { z.classList.toggle('jetzt', i === tag - 1); });
      /* Zeiger über dem Raster */
      var bahn = $('.pv2-w-bahn', zeilen[tag - 1]), r = raster.getBoundingClientRect(), b = bahn.getBoundingClientRect();
      zeiger.style.left = (b.left - r.left + (m / 1440) * b.width) + 'px';
      zeiger.style.setProperty('--punkt', (b.top - r.top + b.height / 2 - zeiger.offsetTop - zeiger.offsetHeight * 0 - 6.8) + 'px');
      satz.textContent = erklaere(tag, m, l);
      /* Handy */
      var st = $('.mp-status', mp);
      st.setAttribute('data-mp-zustand', l.z);
      $('[data-mp-status]', mp).textContent = l.titel;
      $('[data-mp-naechst]', mp).textContent = l.text;
      $('[data-mp-urlaub]', mp).hidden = !urlaubAn;
      var tel = $('[data-mp-tel]', mp), zu = !offenOhneUrlaub || urlaubAn;
      tel.textContent = urlaubAn ? 'Vertretung anrufen' : (zu ? 'Bereitschaftsdienst 116 117' : 'Anrufen: 030 23125 470');
      tel.classList.toggle('zu', zu && !urlaubAn);
      $('[data-mp-notdienst]', mp).classList.toggle('betont', zu && !urlaubAn);
      $$('[data-w-sprung]').forEach(function (s) { s.setAttribute('aria-pressed', s.getAttribute('data-w-sprung') === (regler.dataset.sprung || '') ? 'true' : 'false'); });
    };
    regler.addEventListener('input', function () { regler.dataset.sprung = ''; zeige(); });
    $$('[data-w-sprung]').forEach(function (s) {
      s.addEventListener('click', function () {
        var w = s.getAttribute('data-w-sprung');
        if (w === 'jetzt') regler.value = jetztWert();
        else { var t = w.split('-'); regler.value = (+t[0]) * 96 + Math.round(parseFloat(t[1]) * 4); }
        regler.dataset.sprung = w; zeige();
      });
    });
    urlaubKnopf.addEventListener('click', function () {
      urlaubAn = !urlaubAn; urlaubKnopf.setAttribute('aria-checked', urlaubAn ? 'true' : 'false');
      if (weiter) weiter.href = weiter.href.split('?')[0] + (urlaubAn ? '?urlaub=1' : '');
      zeige();
    });
    /* Tippen oder Ziehen im Raster setzt den Zeitpunkt */
    var ziehe = false;
    var setzeAus = function (e) {
      var best = 0, abst = 1e9;
      zeilen.forEach(function (z, i) { var b = z.getBoundingClientRect(), d = Math.abs(e.clientY - (b.top + b.height / 2)); if (d < abst) { abst = d; best = i; } });
      var bahn = $('.pv2-w-bahn', zeilen[best]).getBoundingClientRect();
      var f = Math.min(Math.max((e.clientX - bahn.left) / bahn.width, 0), 0.999);
      regler.value = best * 96 + Math.floor(f * 96); regler.dataset.sprung = ''; zeige();
    };
    raster.addEventListener('pointerdown', function (e) { ziehe = true; setzeAus(e); if (e.pointerType === 'mouse') raster.setPointerCapture(e.pointerId); });
    raster.addEventListener('pointermove', function (e) { if (ziehe && e.pointerType === 'mouse') setzeAus(e); });
    window.addEventListener('pointerup', function () { ziehe = false; });
    regler.value = jetztWert(); regler.dataset.sprung = 'jetzt';
    zeige();
    window.addEventListener('resize', zeige);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(zeige);
  }

  /* ================================================================ Leons Seite: sanftes Einblenden */
  if ($('.pv2') && 'IntersectionObserver' in window) {
    var ziele = $$('.pv2 :is(.pv2-kopfzeile,.pv2-liste li,.pv2-schritte li,.pv2-sorgfalt-liste div,.pv2-preise,.pv2-person-raster>*,.pv2-w-kopf>*,.pv2-bleibt)');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('da'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px' });
    ziele.forEach(function (el) { if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add('pv2-auf'); io.observe(el); } });
  }

  /* ================================================================ Beispielpraxis */
  if (html.getAttribute('data-stil') !== 'pv2-demo') return;
  var URLAUB_KEY = 'pv2-urlaub', pmUrlaub = /[?&]urlaub=1\b/.test(location.search);
  try { if (sessionStorage.getItem(URLAUB_KEY) === '1') pmUrlaub = true; } catch (e) {}
  var band = $('[data-pm-urlaub-band]'), leisteKnopf = $('[data-pm-urlaub]');
  function pmStatus() {
    var j = new Date(), tag = tagVon(j), m = j.getHours() * 60 + j.getMinutes(), l = lage(tag, m, pmUrlaub);
    var box = $('[data-pm-status]');
    if (box) {
      box.setAttribute('data-zustand', l.z);
      $('[data-pm-status-titel]', box).textContent = l.z === 'urlaub' ? 'Praxisurlaub bis Freitag, 2. Januar' : l.titel;
      $('[data-pm-status-text]', box).textContent = l.z === 'urlaub' ? 'Vertretung: Hausarztpraxis Kemper, Lindenstraße 4, Tel. 030 23125 482'
        : l.text + (l.z === 'offen' ? '' : '. Bis dahin: Bereitschaftsdienst 116 117');
    }
    $$('.pm-zeiten tbody tr').forEach(function (tr) { var t = +tr.getAttribute('data-pm-tag'); tr.classList.toggle('heute', t === tag || (t === 6 && tag === 7)); });
    if (band) band.hidden = !pmUrlaub;
    if (leisteKnopf) leisteKnopf.setAttribute('aria-checked', pmUrlaub ? 'true' : 'false');
  }
  pmStatus(); setInterval(pmStatus, 30000);
  if (leisteKnopf) leisteKnopf.addEventListener('click', function () {
    pmUrlaub = !pmUrlaub;
    try { sessionStorage.setItem(URLAUB_KEY, pmUrlaub ? '1' : '0'); } catch (e) {}
    pmStatus();
  });

  /* Menü (schmale Bildschirme) und Lage des Barrierefreiheits-Felds unter dem Kopf */
  var mk = $('[data-pm-menue]'), nav = $('#pm-nav'), kopf = $('.pm-kopf');
  if (mk && nav) {
    var menue = function (auf) { nav.classList.toggle('offen', auf); mk.setAttribute('aria-expanded', auf ? 'true' : 'false'); mk.setAttribute('aria-label', auf ? 'Menü schließen' : 'Menü'); };
    mk.addEventListener('click', function () { menue(!nav.classList.contains('offen')); });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { menue(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') menue(false); });
  }
  var klappe = $('#bf-feld');
  if (klappe && kopf) {
    var lageKlappe = function () { klappe.style.position = 'fixed'; klappe.style.top = Math.max(8, kopf.getBoundingClientRect().bottom + 8) + 'px'; };
    $$('[data-klappe]').forEach(function (k) { k.addEventListener('click', function () { lageKlappe(); if (nav) nav.classList.remove('offen'); }); });
    window.addEventListener('scroll', function () { if (!klappe.hidden) lageKlappe(); }, { passive: true });
  }

  /* Prüfen der Felder (nur Beispiel, nichts wird gesendet) */
  function pruefe(form) {
    var fehler = '';
    $$('input[required]', form).forEach(function (i) {
      var v = i.value.trim(), ok = v.length > 0;
      if (ok && /geb/.test(i.name)) ok = /^\d{1,2}\.\d{1,2}\.\d{4}$/.test(v);
      if (ok && i.type === 'tel') ok = v.replace(/\D/g, '').length >= 6;
      i.setAttribute('aria-invalid', ok ? 'false' : 'true');
      if (!ok && !fehler) { fehler = /geb/.test(i.name) && v ? 'Bitte das Geburtsdatum so eintragen: TT.MM.JJJJ.' : 'Bitte alle Felder ausfüllen.'; i.focus(); }
    });
    $('[data-pm-fehler]', form).textContent = fehler;
    return !fehler;
  }

  /* Terminbuchung */
  var buchung = $('[data-pm-buchung]');
  if (buchung) {
    var teile = $$('[data-b-teil]', buchung), stufen = $$('.pm-schritte li', buchung), wahl = {};
    var gehe = function (n, fokus) {
      teile.forEach(function (t) { t.hidden = t.getAttribute('data-b-teil') !== String(n); });
      stufen.forEach(function (s, i) { s.classList.toggle('an', i === Math.min(n, 3) - 1); s.classList.toggle('fertig', i < n - 1); });
      var ziel = $('[data-b-teil="' + n + '"]', buchung);
      if (fokus && ziel) { var f = n === 4 ? ziel : $('button,input', ziel); if (f) f.focus({ preventScroll: true }); }
    };
    $$('[data-b-grund]', buchung).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('[data-b-grund]', buchung).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        var akut = b.getAttribute('data-b-grund') === 'akut';
        $('[data-b-akut]', buchung).hidden = !akut;
        if (!akut) { wahl.grund = b.textContent; baueTage(); gehe(2, true); }
      });
    });
    var datumFmt2 = new Intl.DateTimeFormat('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
    var baueTage = function () {
      var box = $('[data-b-tage]', buchung), d = new Date(), n = 0;
      box.innerHTML = ''; $('[data-b-uhren]', buchung).innerHTML = '';
      while (n < 5) {
        d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
        var t = tagVon(d);
        if (!ZEITEN[t]) continue;
        n++;
        var b = document.createElement('button');
        b.type = 'button'; b.setAttribute('aria-pressed', 'false');
        b.innerHTML = '<span>' + KURZ[t] + ', ' + d.getDate() + '.' + (d.getMonth() + 1) + '.</span><small>' + (t === 3 || t === 5 ? 'nur vormittags' : 'vormittags und nachmittags') + '</small>';
        b.setAttribute('aria-label', datumFmt2.format(d));
        (function (tag, datum, knopf) { knopf.addEventListener('click', function () {
          $$('button', box).forEach(function (x) { x.setAttribute('aria-pressed', x === knopf ? 'true' : 'false'); });
          wahl.datum = datumFmt2.format(datum); baueUhren(tag, datum.getDate());
        }); })(t, d, b);
        box.appendChild(b);
      }
    };
    var baueUhren = function (tag, nr) {
      var box = $('[data-b-uhren]', buchung), slots = [];
      ZEITEN[tag].forEach(function (z) { for (var m = Math.max(z[0], 570); m + 20 <= z[1]; m += 20) slots.push(m); });
      slots = slots.filter(function (m, i) { return (i * 7 + nr * 3) % 5 < 2; }).slice(0, 8);
      box.innerHTML = '';
      slots.forEach(function (m) {
        var b = document.createElement('button'); b.type = 'button'; b.textContent = uhr(m) + ' Uhr';
        b.addEventListener('click', function () { wahl.uhr = uhr(m); $('[data-b-zusammen]', buchung).textContent = wahl.grund + ', ' + wahl.datum + ', ' + wahl.uhr + ' Uhr'; gehe(3, true); });
        box.appendChild(b);
      });
      var erstes = $('button', box); if (erstes) erstes.focus({ preventScroll: true });
    };
    $$('[data-b-zurueck]', buchung).forEach(function (b) { b.addEventListener('click', function () { gehe(+b.getAttribute('data-b-zurueck'), true); }); });
    var tf = $('form[data-pm-demo="termin"]', buchung);
    tf.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!pruefe(tf)) return;
      $('[data-b-fertig]', buchung).textContent = wahl.grund + ' am ' + wahl.datum + ' um ' + wahl.uhr + ' Uhr. Bitte bringen Sie Ihre Gesundheitskarte mit.';
      gehe(4, true);
    });
    $('[data-b-neu]', buchung).addEventListener('click', function () {
      tf.reset(); $$('[aria-pressed]', buchung).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); gehe(1, true);
    });
  }

  /* Rezept oder Überweisung */
  var rf = $('form[data-pm-demo="rezept"]');
  if (rf) {
    var lab = $('[data-r-label]', rf);
    $$('input[name="art"]', rf).forEach(function (r) {
      r.addEventListener('change', function () { lab.textContent = r.value === 'Überweisung' && r.checked ? 'Fachrichtung, zum Beispiel Kardiologie' : 'Medikament und Stärke'; });
    });
    rf.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!pruefe(rf)) return;
      Array.prototype.forEach.call(rf.children, function (c) { if (!c.hasAttribute('data-r-fertig')) c.hidden = true; });
      var f = $('[data-r-fertig]', rf); f.hidden = false; f.focus({ preventScroll: true });
    });
  }
})();
