/* Lumen 13.12.2026: Beispielpraxis im Handy zum Ausprobieren, auf /praxis/ und /praxis/entwurf/ (Markup: tour() in tools/seiten_praxis.py,
   Gestaltung: Block „Lumen 13.12.2026“ am Ende von site.css). Im Rahmen läuft die echte Beispielpraxis /praxis/demo/?rahmen=1.
   - Links die Themen: ein Tipp stellt die Beispielpraxis im Handy um (Nachricht { pdDemo:1, tu:'zeige', ... }, siehe pd-hausarzt.js).
   - Rechts „Das kommt in der Praxis an“: Die Beispielpraxis meldet, wenn jemand einen Ablauf ausfüllt und abschließt; dann erscheint dort die Anfrage.
     Am Handy (eine Spalte) zeigt die Beispielpraxis den Zettel zusätzlich selbst (&zettel=1), weil der Kasten dort unter dem Rahmen steht.
   - Die Beispielpraxis scrollt erst selbst, nachdem jemand hineingetippt hat; scrollt der Rahmen aus dem Bild, ruht sie wieder.
   - „Große Schrift“ und „Mehr Kontrast“: Im Thema „Barrierefrei“ ist große Schrift zum Zeigen vorab an. Sobald jemand einen Schalter umlegt (die Pillen
     hier oder die Schalter hinter dem Symbol im Handy), gilt diese Wahl für alle Themen, bis „Von vorn“. Beide Wege zeigen dieselbe Schalterstellung.
   Ohne dieses Skript bleibt das Bildschirmfoto stehen und alle Erklärungen sind aufgeklappt. */
(function () {
  'use strict';
  var buehne = document.querySelector('[data-pdt]');
  if (!buehne || !('IntersectionObserver' in window) || !('ResizeObserver' in window)) return;
  var html = document.documentElement, fig = buehne.querySelector('.pdt-handy'), schirm = buehne.querySelector('.pdt-schirm'), post = buehne.querySelector('.pdt-post'),
    knoepfe = [].slice.call(buehne.querySelectorAll('[data-kap]')), neu = buehne.querySelector('[data-pdt-neu]'), liste = buehne.querySelector('.pdt-liste'), jetzt = buehne.querySelector('.pdt-jetzt');
  if (!fig || !schirm || !post || !knoepfe.length) return;
  var BREITE = 390, frame = null, bereit = false, wartet = null, aktiv = null, eigen = {}, gezaehlt = false, leer = post.innerHTML;
  var schmal = window.matchMedia('(max-width: 980px)');
  var NAME = { termin: 'Termin buchen', rezept: 'Rezept bestellen', ueberweisung: 'Überweisung anfragen', rueckruf: 'Rückruf vereinbaren' };
  var BETREFF = { termin: 'Terminwunsch', rezept: 'Rezeptwunsch', ueberweisung: 'Bitte um Überweisung', rueckruf: 'Bitte um Rückruf' };
  html.classList.add('pdt-js');

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function sende(o) {
    o.pdDemo = 1;
    if (!bereit) {   /* noch nicht geladen: nur den letzten Wunsch aufheben; „stelle“ ändert einen wartenden „zeige“ nur bei den Schaltern */
      if (o.tu === 'stelle' && wartet) { wartet.gross = o.gross; wartet.kontrast = o.kontrast; } else if (o.tu) wartet = o;
      return;
    }
    try { frame.contentWindow.postMessage(o, location.origin); } catch (e) {}
  }
  function masse() {
    if (!frame) return;
    var b = schirm.clientWidth, h = schirm.clientHeight; if (!b || !h) return;
    var s = b / BREITE;
    frame.style.width = BREITE + 'px'; frame.style.height = Math.round(h / s) + 'px'; frame.style.transform = 'scale(' + s.toFixed(4) + ')';
  }
  function quelle() { return buehne.getAttribute('data-pdt') + (schmal.matches ? '&zettel=1' : ''); }
  function lade() {
    if (frame) return;
    frame = document.createElement('iframe');
    frame.title = 'Beispielpraxis zum Ausprobieren';
    frame.src = quelle();
    schirm.appendChild(frame);
    masse();
  }
  function zustand(k) {
    var z = {}; try { z = JSON.parse(k.getAttribute('data-zeige') || '{}'); } catch (e) {}
    var st = stellung(k); z.gross = st.gross; z.kontrast = st.kontrast;
    return z;
  }
  /* was die Beispielpraxis bei diesem Thema zeigt: eigene Wahl, sonst im Thema „Barrierefrei“ große Schrift an */
  function stellung(k) { var hil = !!k && k.getAttribute('data-kap') === 'hilfen'; return { gross: eigen.gross != null ? eigen.gross : hil, kontrast: !!eigen.kontrast }; }
  function zeigePillen() {
    var st = stellung(knoepfe.filter(function (b) { return b.getAttribute('data-kap') === 'hilfen'; })[0]);
    [].forEach.call(buehne.querySelectorAll('[data-pdt-setze]'), function (x) { x.setAttribute('aria-pressed', st[x.getAttribute('data-pdt-setze')] ? 'true' : 'false'); });
  }
  /* jemand legt einen Schalter um: die gerade sichtbare Stellung wird zur eigenen Wahl, dann ändert sich nur dieser Schalter */
  function setze(was, an) { var st = stellung(aktiv); eigen.gross = st.gross; eigen.kontrast = st.kontrast; eigen[was] = !!an; zeigePillen(); }
  function markiere(k) {
    aktiv = k; knoepfe.forEach(function (b) { var an = b === k; b.parentNode.classList.toggle('an', an); b.setAttribute('aria-expanded', an ? 'true' : 'false'); });
    var m = k.parentNode.querySelector('.pdt-mehr'); if (jetzt && m) jetzt.innerHTML = m.innerHTML;   /* am Handy steht die Erklärung unter dem Rahmen */
    if (schmal.matches && liste) { try { liste.scrollTo({ left: k.offsetLeft - liste.clientWidth / 2 + k.offsetWidth / 2, behavior: 'smooth' }); } catch (e) {} }
  }
  function wahl(k) { markiere(k); lade(); var z = zustand(k); z.tu = 'zeige'; sende(z); }
  function kapitelFuer(fluss) { return knoepfe.filter(function (b) { return (' ' + (b.getAttribute('data-fluesse') || '') + ' ').indexOf(' ' + fluss + ' ') >= 0; })[0]; }

  knoepfe.forEach(function (b) { b.addEventListener('click', function () {
    wahl(b);
    /* am Handy: so scrollen, dass das Handy direkt unter der Themen-Leiste steht (auch wenn gerade der Kasten darunter im Bild war) */
    if (schmal.matches && liste) { var y = fig.parentNode.getBoundingClientRect().top - liste.offsetHeight - 6; if (Math.abs(y) > 8) { try { window.scrollBy({ top: y, behavior: html.classList.contains('ruhig') ? 'auto' : 'smooth' }); } catch (e) { window.scrollBy(0, y); } } }
  }); });
  /* Lumen 15.12.: Im Thema „Rückruf und Überweisung“ wählen zwei Pillen, welcher Ablauf im Handy läuft */
  buehne.addEventListener('click', function (e) {
    var f = e.target.closest('[data-pdt-fluss]'); if (!f) return;
    [].forEach.call(f.parentNode.querySelectorAll('[data-pdt-fluss]'), function (x) { x.setAttribute('aria-pressed', x === f ? 'true' : 'false'); });
    lade(); var z = zustand(aktiv); z.fluss = f.getAttribute('data-pdt-fluss'); z.tu = 'zeige'; sende(z);
  });
  buehne.addEventListener('click', function (e) {
    var p = e.target.closest('[data-pdt-setze]'); if (!p) return;
    setze(p.getAttribute('data-pdt-setze'), p.getAttribute('aria-pressed') !== 'true');
    lade(); var st = stellung(aktiv); sende({ tu: 'stelle', gross: st.gross, kontrast: st.kontrast });
  });
  if (neu) neu.addEventListener('click', function () {
    post.innerHTML = leer; eigen = {}; zeigePillen();
    markiere(knoepfe[0]);
    if (!frame) return lade();
    bereit = false; wartet = null; fig.classList.remove('pdt-da', 'pdt-aktiv'); frame.src = quelle();
  });

  /* Rechts: was in der Praxis ankommt */
  function fuellt(d) {
    var l = post.querySelector('.pdt-leer'); if (l) l.remove();
    var f = post.querySelector('.pdt-fuellt');
    if (!f) { f = document.createElement('p'); f.className = 'pdt-fuellt'; post.insertBefore(f, post.firstChild); }
    f.innerHTML = '<span class="pdt-tipp" aria-hidden="true"><i></i><i></i><i></i></span><span>Im Handy wird gerade ausgefüllt: <b>' + esc(NAME[d.fluss] || '') + '</b>, Schritt ' + (+d.schritt || 1) + ' von ' + (+d.von || 1) + '</span>';
  }
  function raeume() { var f = post.querySelector('.pdt-fuellt'); if (f) f.remove(); if (!post.children.length) post.innerHTML = leer; }
  function angekommen(d) {
    var f = post.querySelector('.pdt-fuellt'); if (f) f.remove();
    var l = post.querySelector('.pdt-leer'); if (l) l.remove();
    var k = document.createElement('article'); k.className = 'pdt-karte';
    k.innerHTML = '<header><span class="pdt-marke">Neu</span><b>' + esc(BETREFF[d.fertig] || 'Anfrage') + ' über die Website</b><time>' + esc(d.zeit || 'heute') + '</time></header><dl>'
      + (d.zeilen || []).map(function (z) { return '<div><dt>' + esc(z[0]) + '</dt><dd>' + esc(z[1]) + '</dd></div>'; }).join('')
      + '</dl><p class="pdt-ok">Vollständig angekommen, ohne Anruf und ohne Rückfrage.</p>';
    post.insertBefore(k, post.firstChild);
    while (post.children.length > 3) post.removeChild(post.lastChild);
  }

  window.addEventListener('message', function (e) {
    var d = e.data;
    if (e.origin !== location.origin || !d || !d.pdDemo || !frame || e.source !== frame.contentWindow) return;
    if (d.bereit) { bereit = true; fig.classList.add('pdt-da'); if (wartet) { var w = wartet; wartet = null; sende(w); } }
    if (d.frei != null) {
      fig.classList.toggle('pdt-aktiv', !!d.frei);
      if (d.frei && !gezaehlt) { gezaehlt = true; document.dispatchEvent(new CustomEvent('px-live', { detail: 'Beispielpraxis im Handy' })); }
    }
    if (d.hilfe === 'gross' || d.hilfe === 'kontrast') setze(d.hilfe, !!d.an);
    if (d.fluss) { var k = kapitelFuer(d.fluss); if (k && k !== aktiv) markiere(k); fuellt(d); }
    if (d.fertig) angekommen(d);
    if (d.zu || d.info) raeume();
  });

  new ResizeObserver(masse).observe(schirm);
  new IntersectionObserver(function (es) { if (es[0].isIntersecting) lade(); }, { rootMargin: '700px 0px' }).observe(buehne);
  new IntersectionObserver(function (es) { if (es[0].intersectionRatio < .3 && frame) sende({ ruhe: 1 }); }, { threshold: [0, .3] }).observe(fig);
  markiere(knoepfe[0]);
})();
