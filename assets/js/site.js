/* leonossendorf.de, Neubau 2026, Fassung 2. Ohne fremde Bibliotheken. */
/* Lumen 21.12.2026 (Leon: „Nimm Lichtwerk aus der mobilen Seite raus … die ruckelt übel“): Am Handy und Tablet führen alle Links aufs Lichtwerk
   zur Referenzen-Seite. Dieselbe Abfrage wie in site.css (Block „Lumen 21.12.“). Die persönlichen Einladungen (/lichtwerk/<name>/) bleiben unberührt. */
(function () {
  var m = window.matchMedia && window.matchMedia('(max-width:760px),(hover:none) and (pointer:coarse)');
  if (!m || !m.matches) return;
  var a = document.querySelectorAll('a[href="/lichtwerk/"],a[href="https://leonossendorf.de/lichtwerk/"]');
  for (var i = 0; i < a.length; i++) a[i].setAttribute('href', '/referenzen/');
})();
(function () {
  'use strict';
  var html = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var klemme = function (x) { return Math.max(0, Math.min(1, x)); };
  var weich = function (x) { return 1 - Math.pow(1 - x, 3); };
  var zwei = function (n) { return (n < 10 ? '0' : '') + n; };
  var LIVE = ['leonossendorf.de', 'www.leonossendorf.de', 'neu.leonossendorf.de'].indexOf(location.hostname) > -1;
  /* Der Mailversand läuft als eigener kleiner Dienst bei Cloudflare und schickt über Resend */
  var MAIL = 'https://leonossendorf-kontakt.leon-ossendorf.workers.dev/api/contact';
  var still = function () { return html.classList.contains('ruhig'); };

  /* ---------- Die Spur des Besuchs: nur im Tab gemerkt, geht erst mit einer Anfrage an Leon ---------- */
  var spur = null;
  try { spur = JSON.parse(sessionStorage.getItem('spur')); } catch (e) {}
  if (!spur) {
    var q = new URLSearchParams(location.search), k = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach(function (n) { if (q.get(n)) k[n.replace('utm_', '')] = q.get(n).slice(0, 80); });
    if (q.get('gad_campaignid')) k.gad_campaignid = q.get('gad_campaignid').slice(0, 40);
    var ref = document.referrer || '';
    if (ref.indexOf(location.origin) === 0) ref = '';
    spur = { start: Date.now(), ref: ref.slice(0, 200), lande: location.pathname, anzeige: q.has('gclid') || q.has('gbraid') || q.has('wbraid') || q.has('gad_source'), k: k, seiten: [], dinge: [] };
  }
  var klickJetzt = '';
  (function () {
    var q2 = new URLSearchParams(location.search), k2 = {}, da = q2.has('gclid') || q2.has('gbraid') || q2.has('wbraid') || q2.has('gad_source');
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach(function (n) { if (q2.get(n)) k2[n.replace('utm_', '')] = q2.get(n).slice(0, 80); });
    if (q2.get('gad_campaignid')) k2.gad_campaignid = q2.get('gad_campaignid').slice(0, 40);
    /* Klick-Kennung der Anzeige (gclid): steht in der Adresse. Über diese Seite hinaus gemerkt wird sie nur mit Zustimmung zur Google-Messung. */
    ['gclid', 'gbraid', 'wbraid'].forEach(function (n) { if (!klickJetzt && q2.get(n)) klickJetzt = n + '=' + q2.get(n).slice(0, 150); });
    if (da || Object.keys(k2).length) { spur.anzeige = spur.anzeige || da; spur.k = k2; }
  })();
  var jetzt = { p: location.pathname, t: Date.now(), ab: [] };
  spur.seiten.push(jetzt);
  if (spur.seiten.length > 14) spur.seiten.splice(1, 1);
  function sichern() { jetzt.d = Date.now() - jetzt.t; try { sessionStorage.setItem('spur', JSON.stringify(spur)); } catch (e) {} }
  function merke(text) { if (spur.dinge.indexOf(text) < 0) { spur.dinge.push(text); if (spur.dinge.length > 25) spur.dinge.shift(); } sichern(); if (window.lzEreignis) window.lzEreignis(/^Schalter /.test(text) ? 'bf' : 'tat', text); }
  sichern();
  window.addEventListener('pagehide', sichern);
  document.addEventListener('visibilitychange', sichern);
  function dauer(ms) { var s = Math.round(ms / 1000); return s < 60 ? s + ' Sek' : (s < 3600 ? Math.floor(s / 60) + ':' + zwei(s % 60) + ' Min' : Math.floor(s / 3600) + ':' + zwei(Math.floor(s % 3600 / 60)) + ' Std'); }
  function zusammenhang() {
    /* 08.12. (Leon): Seiten stehen in der Mail immer als ganze Adresse zum Anklicken, nie nur als Pfad */
    var voll = function (p) { return 'https://leonossendorf.de' + p; };
    var z = ['--- Zusammenhang ---', 'Anfrage von: ' + voll(location.pathname) + ' („' + document.title + '“)'];
    /* 18.12. (Leon): eigene Geräte erkennen. Markiert ist ein Gerät, das einmal https://leonossendorf.de/?ich=1 geöffnet
       oder sich auf /statistik/ angemeldet hat (stat-ich bzw. stat-key im Browser-Speicher); ?ich=0 hebt die Markierung auf. */
    try { var ichW = localStorage.getItem('stat-ich'); if (ichW === '1' || (ichW !== '0' && localStorage.getItem('stat-key'))) z.splice(1, 0, '>>> Abgeschickt von DIR SELBST (dieses Gerät ist als deins markiert) <<<'); } catch (e) {}
    var her = spur.anzeige ? 'Google-Anzeige' : (spur.k.source ? 'Kampagne' : (spur.ref ? 'Verweis von ' + spur.ref : 'direkt aufgerufen (Link aus Brief oder Mail, Lesezeichen oder eingetippt)'));
    var kk = Object.keys(spur.k).map(function (n) { return n + '=' + spur.k[n]; }).join(', ');
    if (kk) her += ' (' + kk + ')';
    if (spur.anzeige && spur.ref) her += ', Verweis ' + spur.ref;
    if (klickJetzt && mStand() === 'ja') spur.klick = klickJetzt;
    if (spur.klick || klickJetzt) her += '\nKlick-Kennung der Anzeige: ' + (spur.klick || klickJetzt);
    z.push('Gekommen über: ' + her);
    z.push('Erste Seite: ' + voll(spur.lande) + ' · Besuch seit ' + dauer(Date.now() - spur.start));
    z.push('Weg: ' + spur.seiten.map(function (s) {
      return voll(s.p) + ' [' + dauer(s === jetzt ? Date.now() - s.t : (s.d || 0)) + (s.ab && s.ab.length ? '; gesehen: ' + s.ab.join(', ') : '') + ']';
    }).join(' → '));
    if (spur.dinge.length) z.push('Gemacht: ' + spur.dinge.join('; '));
    if (window.ANGEBOT_STAND) z.push('Angebot: ' + window.ANGEBOT_STAND());
    z.push('Gerät: ' + (window.matchMedia('(max-width:860px)').matches ? 'Handy' : 'Computer') + ', ' + window.innerWidth + '×' + window.innerHeight);
    return z.join('\n');
  }

  /* ---------- Kopf: Menü und Barrierefreiheit als Klappfelder ---------- */
  var bf = {};
  try { bf = JSON.parse(localStorage.getItem('bf') || '{}'); } catch (e) {}
  var klassen = { gross: 'grosstext', kontrast: 'kontrast', ruhig: 'ruhig' };
  var namen = { gross: 'Große Schrift', kontrast: 'Starker Kontrast', ruhig: 'Bewegung aus' };
  function bfZeigen() { $$('.schalter[data-schalter]').forEach(function (s) { s.setAttribute('aria-checked', html.classList.contains(klassen[s.dataset.schalter]) ? 'true' : 'false'); }); }
  /* Lumen 27.12.2026 (Leon, 05.12.: „macht manche Texte kleiner“): Die Regel in site.css setzt Texte auf max(1.25rem, 1em); „1em“ ist dabei die Größe des ELTERN-Texts.
     Alles, was von sich aus größer ist (Preise, große Zahlen, Leitsätze), schrumpfte dadurch auf 20 px, das „0 €“ am Seitenende sogar von 633 auf 20.
     Hier wird jede Größe einmal ohne und einmal mit Schalter gelesen; was kleiner würde, behält seine Größe und seinen Zeilenabstand. */
  var gsAlle = [];
  function schriftSchutz() {
    gsAlle.forEach(function (e) { e.style.fontSize = ''; e.style.lineHeight = ''; }); gsAlle = [];
    if (!html.classList.contains('grosstext')) return;
    var l = $$('main *,.fuss *,.minifuss *,.klappe *,dialog *').filter(function (e) { return e.style && !e.style.fontSize && !(e instanceof SVGElement); });
    var lies = function (e) { return parseFloat(getComputedStyle(e).fontSize); };
    html.classList.remove('grosstext');
    var ohne = l.map(function (e) { var c = getComputedStyle(e), g = parseFloat(c.fontSize), z = parseFloat(c.lineHeight); return [g, z && g ? (z / g).toFixed(3) : 'normal']; });
    html.classList.add('grosstext');
    for (var runde = 0; runde < 4; runde++) {
      var zuKlein = [];
      l.forEach(function (e, i) { if (!e.style.fontSize && lies(e) < ohne[i][0] - .3) zuKlein.push(i); });
      zuKlein.forEach(function (i) { var e = l[i]; e.style.fontSize = ohne[i][0] + 'px'; e.style.lineHeight = ohne[i][1]; gsAlle.push(e); });
      /* Umgekehrt: kleine Zusätze neben einer großen Zahl („im Monat“) würden so groß wie die Zahl selbst. Sie wachsen nur auf 17,6 px. */
      var zuGross = [];
      l.forEach(function (e, i) { if (!e.style.fontSize) { var g = lies(e); if (g > 20.5 && g > ohne[i][0] + .5) zuGross.push(i); } });
      zuGross.forEach(function (i) { var e = l[i]; e.style.fontSize = Math.max(17.6, ohne[i][0]) + 'px'; gsAlle.push(e); });
      if (!zuKlein.length && !zuGross.length) break;
    }
    /* Kleine Texte, die die Regel nicht kennt (Links im Fuß und unter dem Formular, Beschriftungen mit eigener Gestaltung), kommen auf 17,6 px. Nachgebaute Geräte bleiben, wie sie sind. */
    var geraete = '[aria-hidden=true],.pz-handy,.pz-bon,.pz-kueche,.fon,.pc,.schirm,.cf-geraete,.bau-demo,.px-vorschau-bild,.gastro-band,.rf-film,.rf-maus,.zeiger';
    l.filter(function (e) {
      if (e.style.fontSize || !(/^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName) || [].some.call(e.childNodes, function (n) { return n.nodeType === 3 && n.nodeValue.trim().length > 1; }))) return false;
      return lies(e) < 17 && !e.closest(geraete);
    }).forEach(function (e) { e.style.fontSize = '17.6px'; gsAlle.push(e); });
  }
  (function () {
    var uhr = 0, breit = window.innerWidth;
    var bald = function () { clearTimeout(uhr); uhr = setTimeout(function () { if (html.classList.contains('grosstext')) schriftSchutz(); }, 160); };
    if (html.classList.contains('grosstext')) schriftSchutz();
    window.addEventListener('load', bald);
    window.addEventListener('resize', function () { if (window.innerWidth !== breit) { breit = window.innerWidth; bald(); } });
    /* Inhalte, die erst später dazukommen (Vorführungen, Preise nach einem Klick) */
    var m = $('main');
    if (m && window.MutationObserver) new MutationObserver(function (l) {
      if (html.classList.contains('grosstext') && l.some(function (x) { return [].some.call(x.addedNodes, function (n) { return n.nodeType === 1; }); })) bald();
    }).observe(m, { childList: true, subtree: true });
  })();
  var klappen = $$('[data-klappe]');
  function zu(ausser) {
    klappen.forEach(function (kn) { if (kn !== ausser) { var f = document.getElementById(kn.getAttribute('aria-controls')); if (f) f.hidden = true; kn.setAttribute('aria-expanded', 'false'); } });
  }
  klappen.forEach(function (kn) {
    var feld = document.getElementById(kn.getAttribute('aria-controls'));
    kn.addEventListener('click', function () {
      var auf = feld.hidden; zu(kn); feld.hidden = !auf; kn.setAttribute('aria-expanded', auf ? 'true' : 'false');
      if (auf) { bfZeigen(); var erstes = $('a,button', feld); if (erstes) erstes.focus(); }
    });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') zu(); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.klappe') && !e.target.closest('[data-klappe]')) zu(); });
  $$('.schalter[data-schalter]').forEach(function (s) {
    s.addEventListener('click', function () {
      var key = s.dataset.schalter, an = !html.classList.contains(klassen[key]);
      html.classList.toggle(klassen[key], an); bf[key] = an;
      try { localStorage.setItem('bf', JSON.stringify(bf)); } catch (e) {}
      if (key === 'gross') schriftSchutz();
      bfZeigen(); merke('Schalter „' + namen[key] + '“ ' + (an ? 'an' : 'aus')); messen();
    });
  });

  var mb = $('[data-menue]'), vor = $('#menue');
  if (mb && vor) {
    var menue = function (auf) {
      html.classList.toggle('menue-offen', auf);
      mb.setAttribute('aria-expanded', auf ? 'true' : 'false'); mb.setAttribute('aria-label', auf ? 'Menü schließen' : 'Menü');
      if (auf) { vor.removeAttribute('inert'); zu(); } else vor.setAttribute('inert', '');
    };
    mb.addEventListener('click', function () { menue(!html.classList.contains('menue-offen')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') menue(false); });
    $$('a', vor).forEach(function (a) { a.addEventListener('click', function () { menue(false); }); });
    document.addEventListener('click', function (e) { if (html.classList.contains('menue-offen') && !vor.contains(e.target) && !mb.contains(e.target)) menue(false); });
    var kon = $('[data-kontakt]', vor);
    if (kon) kon.addEventListener('click', function (e) { var d = $('dialog.schnell'); if (!$('#anfrage') && d) { e.preventDefault(); d.showModal(); } });
  }
  /* Ochtrup wird nur genannt, wenn der Besucher aus der Region kommt (Werbeseite oder Link mit ?nah) */
  try {
    if (html.hasAttribute('data-region') || /[?&]nah\b/.test(location.search)) sessionStorage.setItem('region', '1');
    if (sessionStorage.getItem('region')) html.classList.add('region');
  } catch (e) {}

  /* ---------- Sanftes Einblenden, und merken, welche Abschnitte gesehen wurden ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('da'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.ein').forEach(function (el) { io.observe(el); });
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var n = e.target.getAttribute('data-ab');
        if (jetzt.ab.indexOf(n) < 0) { jetzt.ab.push(n); sichern(); }
        io2.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -30% 0px' });
    $$('[data-ab]').forEach(function (el) { io2.observe(el); });
  } else { $$('.ein').forEach(function (el) { el.classList.add('da'); }); }
  $$('a[href^="tel:"]').forEach(function (a) { a.addEventListener('click', function () { merke('Telefonnummer angetippt'); }); });
  $$('a[href*="wa.me"]').forEach(function (a) { a.addEventListener('click', function () { merke('WhatsApp-Link angetippt'); }); });

  /* ---------- Scroll-Szenen ---------- */
  var szenen = $$('.szene'), rollt = $$('.held, .angebot-bild'), leiste = $('.leiste'), formAb = $('#anfrage');
  var wartet = false, schnellKnopf = $('[data-schnell]'), schnell = $('dialog.schnell');
  function messen() {
    wartet = false;
    var vh = window.innerHeight, ruhig = still();
    szenen.forEach(function (s) {
      var r = s.getBoundingClientRect(), lauf = r.height - vh;
      var p = ruhig ? 1 : (lauf > 0 ? klemme(-r.top / lauf) : 0);
      s.style.setProperty('--p', p.toFixed(4));
      $$('.woerter', s).forEach(function (w) {
        var von = parseFloat(w.dataset.von || 0), bis = parseFloat(w.dataset.bis || 1), sp = $$('span', w);
        sp.forEach(function (x, i) { x.classList.toggle('an', ruhig || p >= von + (bis - von) * (i / sp.length)); });
      });
      $$('.teil', s).forEach(function (t) {
        var qq = ruhig ? 1 : weich(klemme((p - parseFloat(t.dataset.start || 0)) / parseFloat(t.dataset.dauer || .1)));
        t.style.setProperty('--q', qq.toFixed(4));
      });
    });
    $$('[data-lauf]').forEach(function (l) {
      var r = l.getBoundingClientRect();
      l.style.setProperty('--p', ruhig ? 1 : klemme((vh * .62 - r.top) / r.height).toFixed(4));
      $$('.halt', l).forEach(function (h) { var q = h.getBoundingClientRect(); h.classList.toggle('an', ruhig || q.top + q.height * .35 < vh * .68); });
    });
    $$('.kap').forEach(function (k) {
      var r = k.getBoundingClientRect(), p = ruhig ? 1 : klemme((vh - r.top) / (vh + r.height));
      $$('.woerter', k).forEach(function (w) {
        var von = parseFloat(w.dataset.von || 0), bis = parseFloat(w.dataset.bis || 1), sp = $$('span', w);
        sp.forEach(function (x, i) { x.classList.toggle('an', ruhig || p >= von + (bis - von) * (i / sp.length)); });
      });
    });
    if (schnellKnopf) schnellKnopf.classList.toggle('da', window.scrollY > vh * .5 && !(formAb && formAb.getBoundingClientRect().top < vh * .9));
    var roll = klemme(window.scrollY / vh).toFixed(3);
    rollt.forEach(function (el) { el.style.setProperty('--roll', roll); });
    if (leiste) {
      var imForm = formAb && formAb.getBoundingClientRect().top < vh * .75;
      /* Solange das Formular oben auf der Seite zu sehen ist, bleibt die Leiste weg */
      var oben = $('#entwurf'); if (oben) { var ro = oben.getBoundingClientRect(); if (ro.bottom > vh * .25 && ro.top < vh) imForm = true; }
      leiste.classList.toggle('da', window.scrollY > vh * .8 && !imForm && !html.classList.contains('abgelaufen'));
    }
  }
  function anstossen() { if (!wartet) { wartet = true; requestAnimationFrame(messen); } }
  window.addEventListener('scroll', anstossen, { passive: true });
  window.addEventListener('resize', anstossen);
  messen();

  /* ---------- Referenzen: eine Vorschau, die von selbst scrollt; Klick öffnet die echte Seite im Fenster ---------- */
  var dlg = $('dialog.live');
  $$('[data-schau]').forEach(function (s) {
    var daten = JSON.parse(s.getAttribute('data-schau')), tabs = $$('.schau-wahl .pille', s), pc = $('.pc', s), schirm = $('.schirm', s);
    var img = $('img', schirm), adr = $('.adr', s), tit = $('.schau-fuss h3', s), txt = $('.schau-fuss p', s), akt = 0;
    function zeige(i, vomNutzer) {
      akt = i; var d = daten[i];
      tabs.forEach(function (t2, n) { t2.setAttribute('aria-pressed', n === i ? 'true' : 'false'); });
      img.src = '/assets/img/schau-' + d.k + '-pc.webp'; img.alt = 'Website ' + d.name;
      adr.textContent = d.adr; tit.textContent = d.ort ? d.name + ', ' + d.ort : d.name; txt.textContent = d.text;
      schirm.scrollTop = 0; schirm._y = 0; schirm._d = 1;
      if (vomNutzer) merke('Referenz angesehen: ' + d.name);
    }
    tabs.forEach(function (t2, n) { t2.addEventListener('click', function () { zeige(n, true); }); });
    var pause = 0, sichtbar = false, zuletzt = 0;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { sichtbar = es[0].isIntersecting; }, { threshold: .2 }).observe(s);
    schirm._y = 0; schirm._d = 1;
    ['wheel', 'touchstart'].forEach(function (ev) { schirm.addEventListener(ev, function () { pause = Date.now() + 9000; merke('In Referenz gescrollt: ' + daten[akt].name); }, { passive: true }); });
    (function lauf(zeit) {
      var dt = Math.min(60, (zeit || 0) - zuletzt); zuletzt = zeit || 0;
      if (sichtbar && Date.now() > pause && !still()) {
        var max = schirm.scrollHeight - schirm.clientHeight;
        if (max > 20) {
          if (Math.abs(schirm._y - schirm.scrollTop) > 3) schirm._y = schirm.scrollTop;
          schirm._y += schirm._d * dt * max / 36000;
          if (schirm._y >= max) { schirm._y = max; schirm._d = -1; } else if (schirm._y <= 0) { schirm._y = 0; schirm._d = 1; }
          schirm.scrollTop = schirm._y;
        }
      }
      requestAnimationFrame(lauf);
    })(0);
    /* Der Zeiger folgt der Maus, die Vorschau neigt sich leicht mit */
    pc.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && !still()) pc.classList.add('drauf'); });
    pc.addEventListener('pointerleave', function () { pc.classList.remove('drauf'); pc.style.setProperty('--tx', 0); pc.style.setProperty('--ty', 0); });
    pc.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      var r = pc.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
      pc.style.setProperty('--zx', mx + 'px'); pc.style.setProperty('--zy', my + 'px');
      if (!still()) { pc.style.setProperty('--tx', ((mx / r.width - .5) * 2).toFixed(3)); pc.style.setProperty('--ty', ((my / r.height - .5) * 2).toFixed(3)); }
    });
    function auf() {
      if (!dlg) return;
      var d = daten[akt], rahmen = document.createElement('iframe');
      rahmen.title = 'Website ' + d.name; rahmen.src = d.url;
      $('iframe', dlg).replaceWith(rahmen);
      $('.live-kopf span', dlg).textContent = d.name + ' · ' + d.adr;
      dlg.showModal(); history.pushState({ live: 1 }, '');
      merke('Referenz live geöffnet: ' + d.name);
    }
    pc.addEventListener('click', auf);
    pc.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); auf(); } });
    var live = $('[data-live]', s); if (live) live.addEventListener('click', auf);
  });
  if (dlg) {
    /* „Zurück“ im Browser schließt das Fenster und führt direkt auf diese Seite zurück */
    var liveZu = function () { if (history.state && history.state.live) history.back(); else dlg.close(); };
    $('.live-kopf button', dlg).addEventListener('click', liveZu);
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); liveZu(); });
    window.addEventListener('popstate', function () { if (dlg.open) dlg.close(); });
    dlg.addEventListener('close', function () { $('iframe', dlg).replaceWith(document.createElement('iframe')); });
  }

  /* ---------- Bausteine zum Anfassen: Auswahl-Knöpfe zeigen Passendes und tragen ihren Text ein ---------- */
  $$('[data-gruppe]').forEach(function (g) {
    var meins = function (el) { return el.closest('[data-gruppe]') === g; };
    function stand() {
      $$('[data-wenn]', g).filter(meins).forEach(function (el) { var w = el.getAttribute('data-wenn').split(':'); el.hidden = g.getAttribute('data-r-' + w[0]) !== w[1]; });
      $$('[data-text]', g).filter(meins).forEach(function (el) { var v = g.getAttribute('data-t-' + el.getAttribute('data-text')); if (v) el.textContent = v; });
    }
    $$('[data-wahl]', g).filter(meins).forEach(function (b2) {
      var r = b2.getAttribute('data-reihe');
      var setze = function () { g.setAttribute('data-r-' + r, b2.getAttribute('data-wahl')); g.setAttribute('data-t-' + r, b2.textContent.trim()); };
      if (b2.getAttribute('aria-pressed') === 'true') setze();
      b2.addEventListener('click', function () {
        $$('[data-reihe="' + r + '"]', g).filter(meins).forEach(function (o) { o.setAttribute('aria-pressed', o === b2 ? 'true' : 'false'); });
        setze(); stand(); if (!window.__auto) merke('Baustein angetippt: ' + b2.textContent.trim());
      });
    });
    stand();
  });
  $$('[data-umschalt]').forEach(function (b2) {
    b2.addEventListener('click', function () {
      var d = b2.closest('.bau-demo'), kl = b2.getAttribute('data-umschalt'), an = !d.classList.contains(kl);
      d.classList.toggle(kl, an); b2.setAttribute('aria-checked', an ? 'true' : 'false');
    });
  });
  /* Sprechzeiten: heutiger Tag markiert, Status „jetzt geöffnet“ */
  $$('[data-zeiten]').forEach(function (z) {
    var plan = JSON.parse(z.getAttribute('data-zeiten')), d = new Date(), tag = d.getDay(), std = d.getHours() + d.getMinutes() / 60;
    var st = $('[data-status]', z), zeile = $('tr[data-tag="' + tag + '"]', z), namen2 = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
    if (zeile) zeile.classList.add('heute');
    var uhr2 = function (h) { return (h | 0) + ' Uhr'; }, heute = plan[tag] || [], text = '', auf2 = false;
    heute.forEach(function (bl) { if (std >= bl[0] && std < bl[1]) { auf2 = true; text = 'Jetzt geöffnet bis ' + uhr2(bl[1]); } });
    if (!auf2) {
      var sp = heute.filter(function (bl) { return bl[0] > std; })[0];
      if (sp) text = 'Gerade geschlossen. Heute wieder ab ' + uhr2(sp[0]);
      else for (var i = 1; i <= 7; i++) { var t3 = (tag + i) % 7; if (plan[t3]) { text = 'Gerade geschlossen. Wieder ' + (i === 1 ? 'morgen' : 'am ' + namen2[t3]) + ' ab ' + uhr2(plan[t3][0][0]); break; } }
    }
    st.textContent = text; st.parentNode.classList.toggle('auf', auf2);
  });
  /* Kundenarten: Ein Bild der jeweiligen Seite folgt dem Mauszeiger, weich nachlaufend und leicht geneigt */
  var blick = $('.weg-blick');
  if (blick) {
    var bx = 0, by = 0, zx = 0, zy = 0, blickAn = false, groesse = .6, bImg = $('img', blick);
    $$('.wege a').forEach(function (a) {
      new Image().src = '/assets/img/blick-' + a.getAttribute('data-stil') + '.webp';
      a.addEventListener('pointerenter', function (e) {
        if (e.pointerType !== 'mouse' || still()) return;
        bImg.src = '/assets/img/blick-' + a.getAttribute('data-stil') + '.webp';
        zx = e.clientX; zy = e.clientY;
        if (!blickAn) { bx = zx; by = zy; }
        blickAn = true; blick.classList.add('da');
      });
      a.addEventListener('pointerleave', function () { blickAn = false; blick.classList.remove('da'); });
      a.addEventListener('pointermove', function (e) { zx = e.clientX; zy = e.clientY; });
    });
    (function nach() {
      var dx = zx - bx, dy = zy - by;
      bx += dx * .13; by += dy * .13; groesse += ((blickAn ? 1 : .6) - groesse) * .16;
      var x = Math.min(bx + 36, window.innerWidth - blick.offsetWidth - 16), y = Math.max(12, Math.min(by - blick.offsetHeight * .62, window.innerHeight - blick.offsetHeight - 16));
      blick.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) rotate(' + Math.max(-9, Math.min(9, dx * .07)).toFixed(2) + 'deg) scale(' + groesse.toFixed(3) + ')';
      requestAnimationFrame(nach);
    })();
  }
  /* Bausteine: laufen von selbst durch, bis jemand hineingreift; das Gerät neigt sich leicht zur Maus */
  $$('.bau').forEach(function (b) {
    var tabs = $$('.bau-wahl .pille', b), aus = false, buehne = $('.bau-buehne', b);
    function halt() { clearTimeout(b._zeit); tabs.forEach(function (t2) { t2.classList.remove('laeuft'); }); }
    function los() {
      halt();
      if (aus || still() || tabs.length < 2) return;
      var akt = tabs.filter(function (t2) { return t2.getAttribute('aria-pressed') === 'true'; })[0] || tabs[0];
      void akt.offsetWidth; akt.classList.add('laeuft');
      b._zeit = setTimeout(function () { window.__auto = true; tabs[(tabs.indexOf(akt) + 1) % tabs.length].click(); window.__auto = false; los(); }, 6000);
    }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { if (es[0].isIntersecting) los(); else halt(); }, { threshold: .35 }).observe(b);
    ['pointerdown', 'keydown'].forEach(function (ev) { b.addEventListener(ev, function () { if (!window.__auto) { aus = true; halt(); } }, true); });
    if (buehne) {
      buehne.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse' || still()) return;
        var d = $('.bau-feld:not([hidden]) .bau-demo', b), r = buehne.getBoundingClientRect();
        if (d) { d.style.setProperty('--tx', (((e.clientX - r.left) / r.width - .5) * 2).toFixed(3)); d.style.setProperty('--ty', (((e.clientY - r.top) / r.height - .5) * 2).toFixed(3)); }
      });
      buehne.addEventListener('pointerleave', function () { $$('.bau-demo', b).forEach(function (d) { d.style.setProperty('--tx', 0); d.style.setProperty('--ty', 0); }); });
    }
  });
  /* Die Anfrage ist von überall erreichbar */
  if (schnellKnopf && schnell) {
    schnellKnopf.addEventListener('click', function () { schnell.showModal(); merke('Schnellanfrage geöffnet'); });
    $('.zu', schnell).addEventListener('click', function () { schnell.close(); });
    schnell.addEventListener('click', function (e) { if (e.target === schnell) schnell.close(); });
  }

  /* ---------- Frist des Angebots: läuft für jeden Besucher ab dem ersten Besuch und startet nicht neu ---------- */
  var ang = html.getAttribute('data-angebot');
  if (ang) {
    var spanne = parseFloat(html.getAttribute('data-stunden')) * 3600000, key = 'angebot-' + ang, st = 0;
    try { st = parseInt(localStorage.getItem(key), 10) || 0; } catch (e) {}
    if (!st) { st = Date.now(); try { localStorage.setItem(key, String(st)); } catch (e) {} }
    var ende = st + spanne, e0 = new Date(ende), heute = new Date(), tag;
    var tage = Math.round((new Date(e0.getFullYear(), e0.getMonth(), e0.getDate()) - new Date(heute.getFullYear(), heute.getMonth(), heute.getDate())) / 86400000);
    tag = tage === 0 ? 'heute' : (tage === 1 ? 'morgen' : ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'][e0.getDay()] + ', ' + e0.getDate() + '.' + (e0.getMonth() + 1) + '.');
    var fristText = tag + ', ' + zwei(e0.getHours()) + ':' + zwei(e0.getMinutes()) + ' Uhr';
    $$('[data-frist]').forEach(function (el) { el.textContent = fristText; });
    var letzteS = -1;
    window.ANGEBOT_STAND = function () {
      var rest = ende - Date.now();
      return rest > 0 ? '999 € statt 1.500 €, persönliche Frist bis ' + fristText + ' (noch ' + dauer(rest) + ')' : 'Frist abgelaufen am ' + e0.toLocaleString('de-DE') + ', Seite zeigte 1.500 €';
    };
    var ticken = function () {
      var rest = ende - Date.now();
      if (rest <= 0) { html.classList.add('abgelaufen'); if (leiste) leiste.classList.remove('da'); return false; }
      var s = Math.floor(rest / 1000), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sek = s % 60;
      $$('[data-zeit="h"]').forEach(function (el) { el.textContent = zwei(h); });
      $$('[data-zeit="m"]').forEach(function (el) { el.textContent = zwei(m); });
      $$('[data-zeit="s"]').forEach(function (el) {
        el.textContent = zwei(sek);
        if (sek !== letzteS) { el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); }
      });
      letzteS = sek;
      $$('[data-zeit="kurz"]').forEach(function (el) { el.textContent = zwei(h) + ':' + zwei(m) + ':' + zwei(sek); });
      $$('.frist-balken i').forEach(function (el) { el.style.setProperty('--rest', (klemme(rest / spanne) * 34).toFixed(2) + '%'); });
      return true;
    };
    if (ticken()) { var uhr = setInterval(function () { if (!ticken()) clearInterval(uhr); }, 1000); }
  }

  /* ---------- Anfrage-Formulare: schicken den ganzen Zusammenhang mit ---------- */
  var gueltig = function (v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || (/^\+?[\d\s().\/-]+$/.test(v) && v.replace(/\D/g, '').length >= 7 && v.replace(/\D/g, '').length <= 15);
  };
  $$('form[data-anfrage]').forEach(function (form) {
    var status = $('.form-status', form), schritte = $$('.schritt', form), laeuft = false;
    var kennung = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); });
    if (!LIVE) { var hin = $('.vorschau-hinweis', form); if (hin) hin.hidden = false; }
    function fehler(feld, text) {
      var f = form.elements[feld], ziel = document.getElementById(form.id + '-' + feld + '-fehler');
      if (ziel) ziel.textContent = text;
      if (f && f.setAttribute) f.setAttribute('aria-invalid', text ? 'true' : 'false');
    }
    /* Pflicht: Name und ein Weg zurück (E-Mail oder Telefon). Alles andere ist freiwillig. */
    function kontaktFehler(text, feld) {
      var ziel = document.getElementById(form.id + '-kontakt-fehler');
      if (ziel) ziel.textContent = text;
      ['email', 'telefon'].forEach(function (n) { var f = form.elements[n]; if (f) f.setAttribute('aria-invalid', text && (feld === n || feld === 'beide') ? 'true' : 'false'); });
    }
    function pruefen() {
      fehler('name', ''); kontaktFehler('');
      if (!form.elements.name.value.trim()) fehler('name', form.getAttribute('data-f-name'));
      var m = form.elements.email.value.trim(), t = form.elements.telefon.value.trim(), zif = t.replace(/\D/g, '').length;
      var mOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m), tOk = /^\+?[\d\s().\/-]+$/.test(t) && zif >= 7 && zif <= 15;
      if (m && !mOk) kontaktFehler(form.getAttribute('data-f-email'), 'email');
      else if (t && !tOk) kontaktFehler(form.getAttribute('data-f-telefon'), 'telefon');
      else if (!mOk && !tOk) kontaktFehler(form.getAttribute('data-f-kontakt'), 'beide');
      var falsch = $('[aria-invalid="true"]', form);
      if (falsch) { falsch.focus(); return false; }
      return true;
    }
    var weiter = $('[data-weiter]', form);
    if (weiter) weiter.addEventListener('click', function () {
      if (!pruefen()) return;
      schritte[0].hidden = true; schritte[1].hidden = false; merke('Formular: Schritt 2 erreicht');
      var erstes = $('input,textarea', schritte[1]); if (erstes) erstes.focus();
    });
    var zurueck = $('[data-zurueck]', form);
    if (zurueck) zurueck.addEventListener('click', function () { schritte[1].hidden = true; schritte[0].hidden = false; form.elements.name.focus(); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (laeuft) return;
      if (!pruefen()) { if (schritte.length > 1) { schritte[1].hidden = true; schritte[0].hidden = false; } return; }
      var el = form.elements, zeilen = [];
      var dazu = function (titel, name) { var f = el[name]; var v = f && f.value ? String(f.value).trim() : ''; if (v) zeilen.push(titel + ': ' + v); };
      dazu('Möchte', 'anliegen'); dazu('Nachricht', 'nachricht'); dazu('Betrieb', 'betrieb'); dazu('Ort', 'ort'); dazu('Jetzige Website', 'website'); dazu('Vorstellung von der Website', 'vorstellung'); dazu('Sonst noch wichtig', 'wichtig'); dazu('Gewünschter Kontaktweg', 'weg'); dazu('Kundenart der Seite', 'wer');
      zeilen.push('', zusammenhang());
      var text = zeilen.join('\n').slice(0, 3900), danke = form.getAttribute('data-danke') || '/danke/';
      try { sessionStorage.setItem('letzte-anfrage', text); } catch (e2) {}
      /* data-danke-hier: nicht weiterleiten, sondern auf der Seite bestätigen (Lichtwerk-Einladungen: Die Klasse „gesendet“ zeigt den Dank an Stelle des Felds) */
      var hier = form.hasAttribute('data-danke-hier'), fertig = function () { laeuft = true; status.textContent = ''; form.classList.add('gesendet'); };
      if (!LIVE) { if (hier) fertig(); else location.href = danke; return; }
      laeuft = true; status.textContent = form.getAttribute('data-f-senden');
      fetch(MAIL, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: el.name.value.trim(), reply: el.email.value.trim(), telefon: el.telefon.value.trim(), message: text, company: el.company.value, requestId: kennung, anrede: form.getAttribute('data-anrede') })
      }).then(function (r) { return r.json().then(function (b) { return { ok: r.ok, b: b }; }); })
        .then(function (x) {
          if (!x.ok || x.b.state !== 'accepted') throw new Error('nicht bestätigt');
          /* Gezählt wird die Anfrage über den Aufruf der Danke-Seite (siehe Messung unten). */
          if (window.lzZaehl) window.lzZaehl('ab');
          if (hier) fertig(); else location.href = danke;
        }).catch(function () { laeuft = false; status.textContent = form.getAttribute('data-f-fehler'); });
    });
  });
  /* Anleitung in Schritten: wechselt von selbst, bis jemand einen Schritt antippt */
  $$('[data-schritte]').forEach(function (box) {
    var bilder = $$('.handy img', box), knoepfe = $$('.schritt-liste button', box), i = 0, uhr = null;
    function zeige(n) { i = n; bilder.forEach(function (b, k) { b.classList.toggle('an', k === n); }); knoepfe.forEach(function (b, k) { b.classList.toggle('an', k === n); b.setAttribute('aria-pressed', k === n ? 'true' : 'false'); }); }
    function lauf() { clearInterval(uhr); if (still()) return; uhr = setInterval(function () { if (!document.hidden) zeige((i + 1) % bilder.length); }, 2800); }
    knoepfe.forEach(function (b, k) { b.addEventListener('click', function () { zeige(k); clearInterval(uhr); setTimeout(lauf, 9000); merke('Anleitung: Schritt ' + (k + 1) + ' angesehen'); }); });
    zeige(0); lauf();
  });
  /* In der Vorschau zeigt die Danke-Seite, was Leon bekommen hätte */
  $$('[data-nur-vorschau]').forEach(function (el) {
    el.hidden = LIVE;
    var pre = $('pre', el), t = '';
    try { t = sessionStorage.getItem('letzte-anfrage') || ''; } catch (e) {}
    if (pre && t) pre.textContent = t;
  });
  /* Messung der Anzeigen (Google Ads) im Einwilligungsmodus. Das Google-Tag steht im Kopf jeder Seite und lädt sofort,
     setzt und liest aber erst nach Zustimmung Cookies. Die Auswahl steht im Speicher des Browsers, gilt 180 Tage
     und lässt sich über „Cookie-Auswahl“ im Fuß ändern. Gezählt wird bei Google der Aufruf der Danke-Seite. */
  var mFrage = null;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  function mStand() {
    try { var m = JSON.parse(localStorage.getItem('messung') || 'null'); if (m && Date.now() - m.t < 180 * 864e5) return m.w; } catch (e) {}
    return '';
  }
  function mLaden() { window.gtag('consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted' }); }
  function mAus() {
    window.gtag('consent', 'update', { ad_storage: 'denied', ad_user_data: 'denied' });
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (/^_gcl_|^_gac_/.test(n)) ['', '; domain=.leonossendorf.de', '; domain=leonossendorf.de'].forEach(function (d) { document.cookie = n + '=; Max-Age=0; path=/' + d; });
    });
  }
  function mSetzen(w) {
    try { localStorage.setItem('messung', JSON.stringify({ w: w, t: Date.now() })); } catch (e) {}
    if (w === 'ja') { mLaden(); if (klickJetzt) { spur.klick = klickJetzt; sichern(); } } else { mAus(); delete spur.klick; sichern(); }
    if (mFrage) { mFrage.remove(); mFrage = null; }
  }
  function mFragen(zeigeStand) {
    if (mFrage) { $('button', mFrage).focus(); return; }
    var du = !!$('[data-anrede="du"]'), stand = zeigeStand ? mStand() : '';
    mFrage = document.createElement('section');
    mFrage.className = 'mess'; mFrage.setAttribute('aria-labelledby', 'mess-titel');
    mFrage.innerHTML = '<p class="mess-titel" id="mess-titel">Darf Google Cookies setzen?</p>'
      + '<p>Nur für meine Google-Anzeigen: Mit Zustimmung misst Google per Cookie, ob eine Anzeige zu einer Anfrage geführt hat. Ohne zählt Google nur grob, ohne Cookies. <a href="/datenschutz/#messung">Mehr dazu</a></p>'
      + (stand ? '<p class="mess-stand">Bisher: ' + (stand === 'ja' ? 'zugestimmt' : 'abgelehnt') + '.</p>' : '')
      + '<div class="mess-wahl"><button type="button" data-m="nein">Ablehnen</button><button type="button" data-m="ja">Zustimmen</button></div>';
    document.body.insertBefore(mFrage, document.body.firstChild);
    $$('button', mFrage).forEach(function (b) { b.addEventListener('click', function () { mSetzen(b.getAttribute('data-m')); }); });
    if (zeigeStand) $('button', mFrage).focus();
  }
  /* Gefragt wird auf den Kampagnenseiten (/angebot/, /gastro/…) und überall, wenn jemand in diesem Besuch über eine Anzeige gekommen ist */
  if (!mStand() && (html.hasAttribute('data-angebot') || html.hasAttribute('data-kampagne') || spur.anzeige)) mFragen(false);
  $$('[data-messung]').forEach(function (b) { b.addEventListener('click', function () { mFragen(true); }); });
  /* Klicks auf WhatsApp und Telefon als eigene Ereignisse merken, mit der Seite, auf der geklickt wurde */
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null, h = a ? a.getAttribute('href') : '';
    if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(h)) {
      window.gtag('event', 'whatsapp_klick', { seite: location.pathname });
      /* Google-Ads-Conversion „Kontakt“: Klick auf einen WhatsApp-Link */
      window.gtag('event', 'conversion', { send_to: 'AW-18574688930/FB-iCNvYp7sdEKKFjZlF', value: 1.0, currency: 'EUR' });
    }
    else if (/^tel:/.test(h)) {
      window.gtag('event', 'telefon_klick', { seite: location.pathname });
      /* Google-Ads-Conversion „Kontakt“: Klick auf die Telefonnummer */
      window.gtag('event', 'conversion', { send_to: 'AW-18574688930/FB-iCNvYp7sdEKKFjZlF' });
    }
    else if (/^mailto:/.test(h)) window.gtag('event', 'mail_klick', { seite: location.pathname });
  });
})();

/* ---------- Besucherzählung ohne Cookies (seit 24.11.2026) ----------
   Zählt je Seitenaufruf: Seite, Herkunft, Gerät, wie weit gelesen wurde, letzter erreichter Abschnitt, ob das Formular begonnen
   oder abgeschickt und ob Telefon, WhatsApp oder E-Mail angeklickt wurde. Formularinhalte werden nie übertragen.
   Es wird dafür nichts auf dem Gerät gespeichert oder ausgelesen, außer dem Schalter „nicht mitzählen“ (stat-aus), den jemand selbst gesetzt hat,
   und der Markierung von Leons eigenen Geräten (stat-ich, nur über ?ich=1 oder die Anmeldung auf /statistik/).
   Die Kennung eines Aufrufs entsteht bei jedem Laden neu und lebt nur im Arbeitsspeicher. Empfänger ist ein eigener Dienst bei Cloudflare
   (tools/worker/zaehler.js), der die IP-Adresse nicht speichert. Auswertung: /statistik/. Das Google-Tag bleibt davon unberührt. */
(function () {
  var Z = 'https://leonossendorf-zaehler.leon-ossendorf.workers.dev/z';
  /* Widerspruch gegen die Zählung (Knopf in der Datenschutzerklärung) */
  var wKnopf = document.querySelector('[data-zaehlung]');
  if (wKnopf) {
    var wAus = function () { try { return !!localStorage.getItem('stat-aus'); } catch (e) { return false; } };
    var wText = function () { wKnopf.textContent = wAus() ? 'Zählung auf diesem Gerät wieder erlauben' : 'Auf diesem Gerät nicht mitzählen'; wKnopf.setAttribute('aria-pressed', wAus() ? 'true' : 'false'); };
    wKnopf.addEventListener('click', function () { try { if (wAus()) localStorage.removeItem('stat-aus'); else localStorage.setItem('stat-aus', '1'); } catch (e) {} wText(); });
    wText();
  }
  if (['leonossendorf.de', 'www.leonossendorf.de'].indexOf(location.hostname) < 0) return;
  /* Eigene Geräte ausnehmen: einmal eine beliebige Seite mit ?zaehlung=aus öffnen (wieder zählen: ?zaehlung=an). Derselbe Schalter wie in der Datenschutzerklärung. */
  var zw = /[?&]zaehlung=(aus|an)\b/.exec(location.search);
  if (zw) {
    try { if (zw[1] === 'aus') localStorage.setItem('stat-aus', '1'); else localStorage.removeItem('stat-aus'); } catch (e) {}
    var zh = document.createElement('p');
    zh.setAttribute('role', 'status');
    zh.style.cssText = 'position:fixed;left:50%;bottom:1.2rem;transform:translateX(-50%);z-index:99;margin:0;max-width:calc(100% - 2rem);background:#131416;color:#fff;font:600 1rem/1.35 system-ui,sans-serif;padding:.9rem 1.3rem;border-radius:.9rem;box-shadow:0 1rem 2.5rem rgba(0,0,0,.35)';
    zh.textContent = zw[1] === 'aus' ? 'Dieses Gerät wird ab jetzt nicht mehr mitgezählt.' : 'Dieses Gerät wird wieder mitgezählt.';
    document.body.appendChild(zh);
  }
  /* Leons eigene Geräte markieren (18.12.): einmal https://leonossendorf.de/?ich=1 öffnen, aufheben mit ?ich=0. Ein Gerät, das sich auf
     /statistik/ angemeldet hat, gilt ebenfalls als seins. Markierte Geräte zählen hier nicht mit; auf Lichtwerk-Einladungen werden ihre Besuche
     als „du selbst“ erfasst (lichtwerk-spur.js), und Anfragen von ihnen tragen in der Mail den Hinweis „von dir selbst“. */
  var iw = /[?&]ich=(1|0)\b/.exec(location.search);
  if (iw) {
    /* 01.01.2027 (Leon): Der Hinweis kommt nur, wenn sich etwas ändert, und verschwindet nach 3 Sekunden. Danach steht ?ich=… auch nicht mehr in
       der Adresszeile, damit ein kopierter Link niemals ein fremdes Gerät markiert. */
    var vorher = null;
    try { vorher = localStorage.getItem('stat-ich'); localStorage.setItem('stat-ich', iw[1]); } catch (e) {}
    try { var su = location.search.replace(/([?&])ich=[01](&|$)/, function (g, v, n) { return n ? v : ''; }); history.replaceState(history.state, '', location.pathname + su + location.hash); } catch (e) {}
    if (vorher !== iw[1]) {
      var ih = document.createElement('p');
      ih.setAttribute('role', 'status');
      ih.style.cssText = 'position:fixed;left:50%;bottom:1.2rem;transform:translateX(-50%);z-index:99;margin:0;max-width:calc(100% - 2rem);background:#131416;color:#fff;font:600 1rem/1.35 system-ui,sans-serif;padding:.9rem 1.3rem;border-radius:.9rem;box-shadow:0 1rem 2.5rem rgba(0,0,0,.35);pointer-events:none';
      ih.textContent = iw[1] === '1' ? 'Dieses Gerät ist jetzt als deins markiert.' : 'Dieses Gerät ist nicht mehr als deins markiert.';
      document.body.appendChild(ih);
      setTimeout(function () { ih.remove(); }, 3000);
    }
  }
  /* Nie gezählt: die Auswertung selbst und interne Testseiten (/entwurf-…/, zum Beispiel /entwurf-punkte-k4x9/) */
  if (navigator.webdriver || window.top !== window.self || /^\/(statistik\/|entwurf-)/.test(location.pathname)) return;
  try { if (localStorage.getItem('stat-aus')) return; } catch (e) {}
  try { var ichM = localStorage.getItem('stat-ich'); if (ichM === '1' || (ichM !== '0' && localStorage.getItem('stat-key'))) return; } catch (e) {}
  var id = '';
  try { var z = new Uint8Array(12); crypto.getRandomValues(z); for (var i = 0; i < z.length; i++) id += (z[i] < 16 ? '0' : '') + z[i].toString(16); }
  catch (e) { id = (Math.random().toString(36) + Math.random().toString(36)).replace(/[^a-z0-9]/g, '').slice(0, 24); }
  if (id.length < 16) return;
  function schick(o) {
    o.i = id;
    var t = JSON.stringify(o);
    try { fetch(Z, { method: 'POST', body: t, keepalive: true, credentials: 'omit', headers: { 'Content-Type': 'text/plain' } }).catch(function () {}); }
    catch (e) { try { navigator.sendBeacon(Z, t); } catch (e2) {} }
  }
  var q = new URLSearchParams(location.search), ref = '';
  try { if (document.referrer) ref = new URL(document.referrer).hostname; } catch (e) {}
  schick({ e: 'auf', p: location.pathname, r: ref, a: q.has('gclid') || q.has('gbraid') || q.has('wbraid') || q.has('gad_source') ? 1 : 0,
    us: (q.get('utm_source') || '').slice(0, 60), um: (q.get('utm_medium') || '').slice(0, 60), uc: (q.get('utm_campaign') || q.get('gad_campaignid') || '').slice(0, 80) });

  /* Lesetiefe, letzter erreichter Abschnitt und sichtbare Zeit */
  var tief = 0, gemeldet = -1, abNr = -1, abName = '', zeit = 0, seit = document.hidden ? 0 : Date.now(), letzte = 0, warte = null;
  function sekunden() { return Math.round((zeit + (seit ? Date.now() - seit : 0)) / 1000); }
  function stufe(p) { return p >= 98 ? 100 : p >= 75 ? 75 : p >= 50 ? 50 : p >= 25 ? 25 : 0; }
  function messen() {
    var h = document.documentElement, voll = h.scrollHeight - window.innerHeight;
    var p = voll < 40 ? 100 : Math.round((window.scrollY || h.scrollTop) / voll * 100);
    if (p > tief) tief = Math.min(100, p);
    var ab = document.querySelectorAll('[data-ab]');
    for (var n = 0; n < ab.length; n++) {
      if (n > abNr && ab[n].offsetParent !== null && ab[n].getBoundingClientRect().top < window.innerHeight * .6) { abNr = n; abName = (ab[n].getAttribute('data-ab') || '').slice(0, 60); }
    }
  }
  function melden(immer) {
    messen();
    var s = stufe(tief), d = sekunden();
    if (!immer && s === gemeldet) return;
    if (immer && s === gemeldet && d - letzte < 3) return;
    gemeldet = s; letzte = d;
    schick({ e: 'stand', t: s, s: abName, d: d });
  }
  window.addEventListener('scroll', function () { if (warte) return; warte = setTimeout(function () { warte = null; melden(false); }, 400); }, { passive: true });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { if (seit) { zeit += Date.now() - seit; seit = 0; } melden(true); } else if (!seit) seit = Date.now();
  });
  window.addEventListener('pagehide', function () { melden(true); });
  setTimeout(function () { melden(false); }, 1500);

  /* Formular begonnen (erstes Feld berührt), abgeschickt (ruft das Formular oben auf), Kontaktklicks */
  var begonnen = false, geklickt = {};
  document.addEventListener('focusin', function (e) {
    var f = e.target && e.target.form;
    if (begonnen || !f || !f.elements || !f.elements.name || !f.elements.email || e.target.name === 'company' || !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    begonnen = true; schick({ e: 'form' });
  });
  window.lzZaehl = function (was) { if (was === 'ab') schick({ e: 'ab' }); };
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null, h = a ? a.getAttribute('href') : '';
    var k = /^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(h) ? 'whatsapp' : /^tel:/.test(h) ? 'telefon' : /^mailto:/.test(h) ? 'mail' : '';
    if (k && !geklickt[k]) { geklickt[k] = 1; schick({ e: 'kontakt', k: k }); }
  });

  /* ---------- Tiefere Messung (Lumen 01.12.): was angeklickt wird, was hakt, wie schnell die Seite ist ----------
     Gesammelt und gebündelt geschickt (alle 8 Sekunden und beim Verlassen). Nie übertragen: Formularinhalte, markierter Text, Mausbewegungen.
     Arten: klick, leer (Klick auf etwas, das nicht reagiert), wut (schnelles Mehrfachklicken), fehler, tempo, zeit (Sekunden je Abschnitt),
     feld (Formularfeld zuletzt berührt / Fehlermeldung), tat (Handlungen in Demos und Rechnern), fenster, kopie, bf (Barrierefreiheit). */
  var stapel = [], zahlArt = {}, GRENZE = { klick: 40, leer: 15, wut: 8, fehler: 5, tat: 40, feld: 20, kopie: 5, bf: 6, tempo: 8, zeit: 30, fenster: 1 };
  function abVon(el) { var a = el && el.closest ? el.closest('[data-ab]') : null; return a ? (a.getAttribute('data-ab') || '').slice(0, 60) : ''; }
  function ev(art, name, wert, ab) {
    zahlArt[art] = (zahlArt[art] || 0) + 1;
    if (zahlArt[art] > (GRENZE[art] || 10)) return;
    stapel.push([art, String(name == null ? '' : name).slice(0, 120), String(wert == null ? '' : wert).slice(0, 120), ab || '']);
    if (stapel.length >= 25) leeren();
  }
  function leeren() { if (!stapel.length) return; var l = stapel.splice(0, 25); schick({ e: 'ev', l: l }); }
  setInterval(leeren, 8000);
  window.lzEreignis = ev;
  function text(el) {
    var t = (el.getAttribute('aria-label') || el.innerText || el.textContent || el.getAttribute('title') || el.getAttribute('alt') || '').replace(/\s+/g, ' ').trim();
    return t.slice(0, 60) || el.tagName.toLowerCase();
  }
  function beschreibe(el) {
    var t = el.tagName.toLowerCase(), k = (typeof el.className === 'string' ? el.className : '').trim().split(/\s+/).filter(Boolean).slice(0, 2).join('.');
    var inhalt = t === 'img' ? (el.getAttribute('alt') || '').slice(0, 50) : (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 50);
    return t + (k ? '.' + k : '') + (inhalt ? ' „' + inhalt + '“' : '');
  }
  function ziel(a) {
    var h = a.getAttribute('href') || '';
    if (/^tel:/.test(h)) return 'Telefon'; if (/^mailto:/.test(h)) return 'E-Mail'; if (/wa\.me|whatsapp\.com/.test(h)) return 'WhatsApp';
    if (h.charAt(0) === '#') return h;
    try { var u = new URL(h, location.href); return u.host === location.host ? u.pathname + u.hash : u.host; } catch (e) { return ''; }
  }
  var letzteKlicks = [];
  document.addEventListener('click', function (e) {
    var el = e.target; if (!el || !el.closest) return;
    var ab = abVon(el), knopf = el.closest('a[href],button,summary,label,[role=button],[role=switch],[role=tab],input[type=range],input[type=checkbox],input[type=radio],select');
    if (knopf) ev('klick', text(knopf), knopf.tagName === 'A' ? ziel(knopf) : '', ab);
    else if (!el.closest('input,textarea,[contenteditable],dialog .formular')) {
      /* Klick ins Leere: Bilder, Karten, Überschriften, Wörter, die wie ein Link aussehen könnten */
      var stil = getComputedStyle(el);
      if (el.tagName === 'IMG' || stil.cursor === 'pointer' || /^(H1|H2|H3|STRONG|B|EM|SPAN|I|SVG|PATH|PICTURE|VIDEO|FIGURE|LI)$/.test(el.tagName.toUpperCase())) ev('leer', beschreibe(el), '', ab);
    }
    /* Wutklicks: drei Klicks innerhalb einer Sekunde an fast derselben Stelle */
    var jetzt = Date.now();
    letzteKlicks = letzteKlicks.filter(function (k) { return jetzt - k.t < 1000 && Math.abs(k.x - e.clientX) < 30 && Math.abs(k.y - e.clientY) < 30; });
    letzteKlicks.push({ t: jetzt, x: e.clientX, y: e.clientY });
    if (letzteKlicks.length === 3) ev('wut', beschreibe(knopf || el), '', ab);
  }, true);
  /* Fehler im Skript (nur Meldung und Datei mit Zeile, ohne Adresse und ohne Daten) */
  window.addEventListener('error', function (e) {
    if (!e || !e.message) return;
    var datei = (e.filename || '').replace(/^https?:\/\/[^/]+/, '').replace(/\?.*$/, '');
    ev('fehler', e.message, datei + ':' + (e.lineno || 0), '');
  });
  window.addEventListener('unhandledrejection', function (e) { var r = e && e.reason; ev('fehler', 'Promise: ' + (r && r.message ? r.message : String(r)).slice(0, 100), '', ''); });
  /* Bildschirm- bzw. Fenstergröße (gerundet) */
  ev('fenster', Math.round(window.innerWidth / 10) * 10 + '×' + Math.round(window.innerHeight / 10) * 10, (window.devicePixelRatio || 1).toFixed(1), '');
  /* Ladezeit: erster Inhalt, größtes Element, Verschieben beim Laden, Reaktionszeit auf Klicks */
  try {
    var nav = performance.getEntriesByType('navigation')[0];
    if (nav) setTimeout(function () { ev('tempo', 'ttfb', Math.round(nav.responseStart)); if (nav.loadEventEnd) ev('tempo', 'laden', Math.round(nav.loadEventEnd)); }, 3000);
    var lcp = 0, cls = 0, inp = 0;
    new PerformanceObserver(function (l) { l.getEntries().forEach(function (x) { lcp = Math.round(x.startTime); }); }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver(function (l) { l.getEntries().forEach(function (x) { if (!x.hadRecentInput) cls += x.value; }); }).observe({ type: 'layout-shift', buffered: true });
    try { new PerformanceObserver(function (l) { l.getEntries().forEach(function (x) { if (x.interactionId && x.duration > inp) inp = Math.round(x.duration); }); }).observe({ type: 'event', buffered: true, durationThreshold: 40 }); } catch (e) {}
    new PerformanceObserver(function (l) { l.getEntries().forEach(function (x) { if (x.name === 'first-contentful-paint') ev('tempo', 'fcp', Math.round(x.startTime)); }); }).observe({ type: 'paint', buffered: true });
    var tempoGemeldet = false;
    var tempoMelden = function () { if (tempoGemeldet) return; tempoGemeldet = true; if (lcp) ev('tempo', 'lcp', lcp); ev('tempo', 'cls', Math.round(cls * 1000)); if (inp) ev('tempo', 'inp', inp); };
    document.addEventListener('visibilitychange', function () { if (document.hidden) tempoMelden(); });
    window.addEventListener('pagehide', tempoMelden);
  } catch (e) {}
  /* Sichtbare Zeit je Abschnitt: Der Abschnitt, der die Bildschirmmitte belegt, bekommt die Zeit */
  var abZeit = {}, abReihe = [], abJetzt = null, abSeit = Date.now();
  function abTick() {
    var jetzt = Date.now();
    if (abJetzt && !document.hidden) abZeit[abJetzt] = (abZeit[abJetzt] || 0) + (jetzt - abSeit);
    abSeit = jetzt; abJetzt = null;
    if (document.hidden) return;
    var mitte = window.innerHeight / 2, alle = document.querySelectorAll('[data-ab]');
    for (var n = alle.length - 1; n >= 0; n--) { var r = alle[n].getBoundingClientRect(); if (r.height && r.top <= mitte && r.bottom >= mitte) { abJetzt = alle[n].getAttribute('data-ab') || ''; break; } }
    if (abJetzt && abReihe.indexOf(abJetzt) < 0) abReihe.push(abJetzt);
  }
  setInterval(abTick, 1000);
  var zeitGemeldet = false;
  function zeitMelden() {
    if (zeitGemeldet) return; abTick(); zeitGemeldet = true;
    abReihe.forEach(function (n) { var s = Math.round((abZeit[n] || 0) / 1000); if (s > 0) ev('zeit', n, s, n); });
  }
  /* Formularfelder: zuletzt berührtes Feld, wenn ohne Abschicken gegangen wird; Fehlermeldungen. Nur der Feldname. */
  var letztesFeld = '', abgeschickt = false;
  document.addEventListener('focusin', function (e) { var t = e.target; if (t && t.form && t.name && t.name !== 'company' && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) letztesFeld = t.form.id + ':' + t.name; });
  document.addEventListener('invalid', function (e) { var t = e.target; if (t && t.name) ev('feld', (t.form ? t.form.id + ':' : '') + t.name, 'ungueltig', abVon(t)); }, true);
  document.addEventListener('submit', function () { abgeschickt = true; }, true);
  var alterZaehl = window.lzZaehl;
  window.lzZaehl = function (was) { if (was === 'ab') abgeschickt = true; if (alterZaehl) alterZaehl(was); };
  /* Kopieren: nur ob Telefonnummer, E-Mail-Adresse oder sonstiger Text kopiert wurde, nie der Text selbst */
  document.addEventListener('copy', function () {
    var s = String(window.getSelection ? window.getSelection() : '');
    ev('kopie', /@/.test(s) ? 'E-Mail-Adresse' : /\d[\d\s/-]{6,}/.test(s) ? 'Telefonnummer' : 'Text', '', abVon(window.getSelection && window.getSelection().anchorNode && window.getSelection().anchorNode.parentElement));
  });
  function ende() {
    zeitMelden();
    if (letztesFeld && !abgeschickt) { ev('feld', letztesFeld, 'verlassen', ''); letztesFeld = ''; }
    leeren(); leeren();
  }
  /* Am Handy kommt pagehide oft nicht: Beim Wegwechseln (App, Tab) wird alles Bisherige gemeldet */
  document.addEventListener('visibilitychange', function () { if (document.hidden) ende(); });
  window.addEventListener('pagehide', ende);
})();
