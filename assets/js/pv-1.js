/* Seite für Arztpraxen, Entwurf 1 „Präzision“ (Hygieia, 11.12.2026). Läuft zusätzlich zu site.js.
   1. Handys mit der echten Demo: Größe (Originalgröße, wo Platz ist), erst nach einem Tipp bedienbar, ruht wieder außer Sicht.
   2. Notizen neben dem Handy im ersten Bildschirm: Linien zeigen genau auf die Stellen der Demo (die Demo meldet, wo sie liegen).
   3. Prüfstand: Uhr, Urlaub, Sprünge und Barrierefreiheit stellen die Demo um.
   4. Cookie-Frage als schmale Leiste, Leiste „Anfragen“ am Handy. */
(function () {
  'use strict';
  var d = document, html = d.documentElement;
  var $ = function (s, r) { return (r || d).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var HER = location.origin;

  /* ---------- 1. Geräte ---------- */
  var geraete = $$('[data-geraet]').map(function (g) {
    var o = { el: g, art: g.getAttribute('data-geraet'), frame: $('iframe', g), schirm: $('[data-schirm]', g), bereit: false, warte: [], s: 1, h: 700, marken: null };
    o.senden = function (m) { if (o.bereit && o.frame.contentWindow) o.frame.contentWindow.postMessage(m, HER); else o.warte.push(m); };
    return o;
  });
  function masse() {
    var vw = d.documentElement.clientWidth, vh = window.innerHeight, breit = vw >= 1080;
    geraete.forEach(function (o) {
      var w = $('.p1-w'), rand = w ? parseFloat(getComputedStyle(w).paddingLeft) || 20 : 20, platz = vw - 2 * rand, s, h;
      if (breit) { s = 1; h = o.art === 'hero' ? Math.max(480, Math.min(720, vh - 220)) : Math.max(560, Math.min(760, vh - 150)); }
      else {
        s = Math.min(1, (platz - 24) / 390);
        h = o.art === 'hero' ? 700 : 680;
        if (o.art === 'pruef') s = Math.min(s, Math.max(.62, (vh * .7) / h));
      }
      s = Math.round(s * 1000) / 1000; o.s = s; o.h = h;
      o.el.style.setProperty('--s', s); o.el.style.setProperty('--h', h);
    });
    var m = $('[data-massstab]'), hero = geraete[0];
    if (m && hero) m.textContent = hero.s >= .999 ? 'Originalgröße' : 'Maßstab 1 : ' + (1 / hero.s).toFixed(2).replace('.', ',');
    zeichne();
  }
  function aktiv(o, an) {
    o.el.classList.toggle('aktiv', an);
    o.frame.tabIndex = an ? 0 : -1;
    if (an) { try { o.frame.focus({ preventScroll: true }); } catch (e) {} }
  }
  geraete.forEach(function (o) {
    $('[data-bedienen]', o.el).addEventListener('click', function () { geraete.forEach(function (x) { if (x !== o) aktiv(x, false); }); aktiv(o, true); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.intersectionRatio < .3) aktiv(o, false); }); }, { threshold: [0, .3] }).observe(o.el);
  });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') geraete.forEach(function (o) { aktiv(o, false); }); });
  d.addEventListener('pointerdown', function (e) { geraete.forEach(function (o) { if (o.el.classList.contains('aktiv') && !o.el.contains(e.target)) aktiv(o, false); }); });

  window.addEventListener('message', function (e) {
    if (e.origin !== HER || !e.data || !e.data.pv1) return;
    var o = geraete.filter(function (x) { return x.frame.contentWindow === e.source; })[0]; if (!o) return;
    if (e.data.pv1 === 'bereit') { o.bereit = true; o.warte.splice(0).forEach(o.senden); }
    if (e.data.pv1 === 'marken') { o.bereit = true; if (o.warte.length) o.warte.splice(0).forEach(o.senden); o.marken = e.data; if (o.art === 'hero') zeichne(); else anzeige(e.data); }
  });

  /* ---------- 2. Notizen mit Linien (nur auf breiten Bildschirmen sichtbar) ---------- */
  function zeichne() {
    var o = geraete[0], liste = $('[data-notizen]'), svg = $('[data-linien]');
    if (!o || !liste || !svg || getComputedStyle(liste).display === 'none' || !o.marken) return;
    var box = o.el.getBoundingClientRect(), sch = o.schirm.getBoundingClientRect(), hand = $('.p1-handy', o.el).getBoundingClientRect(), lr = liste.getBoundingClientRect();
    var sx = sch.left - box.left, sy = sch.top - box.top, sh = sch.height, rechts = hand.right - box.left, nx = lr.left - box.left;
    var punkte = $$('li', liste).map(function (li) {
      var k = li.getAttribute('data-marke'), m = o.marken.y[k], sicht = m && m.y > 6 && m.y * o.s < sh - 6;
      var x = m ? (k === 'bf' ? m.x : m.r - 22) * o.s : 0;
      return { li: li, k: k, sicht: !!sicht, py: sicht ? sy + m.y * o.s : null, px: sicht ? sx + Math.max(12, Math.min(x, sch.width - 16)) : null, ly: 0 };
    });
    /* Notizen der Höhe nach ordnen, nicht überlappen lassen */
    var sichtbar = punkte.filter(function (p) { return p.sicht; }).sort(function (a, b) { return a.py - b.py; }), unten = sy + 8;
    sichtbar.forEach(function (p) { p.ly = Math.max(p.py, unten); unten = p.ly + p.li.offsetHeight + 16; });
    var letzte = sichtbar[sichtbar.length - 1], ueber = letzte ? letzte.ly + letzte.li.offsetHeight - 12 - (sy + sh) : 0;
    if (ueber > 0) { var oben = sy - 40; sichtbar.forEach(function (p) { p.ly = Math.max(oben, p.ly - ueber); oben = p.ly + p.li.offsetHeight + 16; }); }
    var pfade = '';
    punkte.forEach(function (p) {
      p.li.classList.toggle('weg', !p.sicht);
      if (p.sicht) {
        p.li.style.top = p.ly + 'px';
        pfade += '<path d="M' + p.px + ' ' + p.py + 'H' + (rechts + 14) + 'L' + (nx - 14) + ' ' + p.ly + 'H' + (nx - 4) + '"/><circle cx="' + p.px + '" cy="' + p.py + '" r="4.5"/>';
      }
    });
    svg.setAttribute('viewBox', '0 0 ' + box.width + ' ' + box.height);
    svg.innerHTML = pfade;
  }

  /* ---------- 3. Prüfstand ---------- */
  var pruef = geraete.filter(function (o) { return o.art === 'pruef'; })[0], stand = $('[data-stand]');
  var TAG0 = new Date(2026, 11, 13);   /* Sonntag vor der Woche, die eingestellt wird (14. bis 20. Dezember 2026) */
  var uhr = { tag: 1, min: 630, urlaub: false };
  function iso() {
    var t = uhr.urlaub ? new Date(2026, 11, 28) : new Date(TAG0.getTime() + uhr.tag * 864e5 + 36e5);
    var z = function (n) { return ('0' + n).slice(-2); };
    return t.getFullYear() + '-' + z(t.getMonth() + 1) + '-' + z(t.getDate()) + 'T' + z(Math.floor(uhr.min / 60)) + ':' + z(uhr.min % 60);
  }
  function stellen() { if (pruef) pruef.senden({ pv1: 'zeit', iso: iso() }); }
  function anzeige(m) {
    var t = $('[data-uhr-text]'), s = $('[data-uhr-status]');
    if (!t || !m.st) return;
    t.textContent = m.zeit; s.textContent = m.st.titel + (m.st.dazu ? ', ' + m.st.dazu : '');
    s.className = m.st.k;
  }
  if (stand && pruef) {
    var reiter = $$('[data-reiter]', stand), felder = $$('[data-feld]', stand);
    var ZIEL = { zeiten: 'start', urlaub: 'start', termin: 'termin', rezept: 'rezept', neu: 'neu', bf: 'start' };
    reiter.forEach(function (r) {
      r.addEventListener('click', function () {
        var k = r.getAttribute('data-reiter');
        reiter.forEach(function (x) { x.setAttribute('aria-pressed', x === r ? 'true' : 'false'); });
        felder.forEach(function (f) { f.hidden = f.getAttribute('data-feld') !== k; });
        pruef.senden({ pv1: 'zu', ziel: ZIEL[k] });
        if (window.innerWidth < 1080) r.scrollIntoView({ block: 'nearest', inline: 'center', behavior: html.classList.contains('ruhig') ? 'auto' : 'smooth' });
      });
    });
    $$('[data-tag]', stand).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('[data-tag]', stand).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        uhr.tag = +b.getAttribute('data-tag'); uhr.urlaub = false; urlaubSchalter(false); stellen(); pruef.senden({ pv1: 'zu', ziel: 'start' });
      });
    });
    var regler = $('[data-uhr]', stand);
    regler.addEventListener('input', function () { uhr.min = +regler.value; stellen(); });
    regler.setAttribute('aria-valuetext', '10:30 Uhr');
    regler.addEventListener('change', function () { regler.setAttribute('aria-valuetext', Math.floor(uhr.min / 60) + ':' + ('0' + uhr.min % 60).slice(-2) + ' Uhr'); });
    var us = $('[data-urlaub]', stand);
    function urlaubSchalter(an) { us.setAttribute('aria-checked', an ? 'true' : 'false'); }
    us.addEventListener('click', function () { uhr.urlaub = us.getAttribute('aria-checked') !== 'true'; urlaubSchalter(uhr.urlaub); stellen(); pruef.senden({ pv1: 'zu', ziel: 'start' }); });
    $$('[data-zu]', stand).forEach(function (b) { b.addEventListener('click', function () { pruef.senden({ pv1: 'zu', ziel: b.getAttribute('data-zu') }); geraete.forEach(function (x) { aktiv(x, x === pruef); }); }); });
    $$('[data-demo-bf]', stand).forEach(function (b) {
      b.addEventListener('click', function () { var an = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', an ? 'true' : 'false'); pruef.senden({ pv1: 'bf', k: b.getAttribute('data-demo-bf'), an: an }); });
    });
    stellen();
  }

  /* ---------- 4. Cookie-Frage schmal, Leiste am Handy ---------- */
  var leiste = $('[data-leiste]');
  function unten() {
    var m = $('.mess'); html.style.setProperty('--p-unten', m ? m.offsetHeight + 'px' : '0px');
    if (m && !m.hasAttribute('data-p1')) {
      m.setAttribute('data-p1', '');
      var b = d.createElement('button'); b.type = 'button'; b.className = 'p1-mess-mehr'; b.textContent = 'Was heißt das?'; b.setAttribute('aria-expanded', 'false');
      b.addEventListener('click', function () { var o = m.classList.toggle('p1-offen'); b.setAttribute('aria-expanded', o ? 'true' : 'false'); b.textContent = o ? 'Weniger' : 'Was heißt das?'; unten(); });
      m.insertBefore(b, $('.mess-wahl', m));
    }
  }
  new MutationObserver(unten).observe(d.body, { childList: true });
  unten();
  if (leiste && 'IntersectionObserver' in window) {
    leiste.hidden = false;
    var sicht = {};
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { sicht[e.target.getAttribute('data-ab') || e.target.id] = e.isIntersecting; });
      leiste.classList.toggle('da', !sicht['Einstieg'] && !sicht['Anfrage oben'] && !sicht['Formular']);
    }, { threshold: 0 });
    ['.p1-hero', '#entwurf', '#anfrage'].forEach(function (s) { var el = $(s); if (el) io.observe(el); });
  }

  window.addEventListener('resize', masse);
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(masse);
  masse();
})();
