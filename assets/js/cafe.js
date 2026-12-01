/* Café-Seiten (/cafe/, /cafe/entwurf/), Lumen 01.12.2026: Rundgang durch das NYD Café, „Live öffnen“, Stempelkarte. */
(function () {
  var d = document, NYD = 'https://cafe-nyd.eu/';
  var still = function () { return d.documentElement.classList.contains('ruhig'); };

  /* Rundgang: Antippen einer Station wechselt sofort das Bild in Laptop und Handy */
  d.querySelectorAll('[data-cf-tour]').forEach(function (t) {
    var kn = t.querySelectorAll('[data-cf-station]'), schirme = t.querySelectorAll('.cf-schirm');
    function zeig(i) {
      kn.forEach(function (k, j) { k.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
      schirme.forEach(function (s) { s.querySelectorAll('img').forEach(function (im, j) { im.classList.toggle('an', j === i); }); });
    }
    kn.forEach(function (k, i) { k.addEventListener('click', function () { zeig(i); }); });
  });

  /* Die echte Website im Fenster öffnen (dasselbe Fenster wie bei den Referenzen; ohne Fenster in neuem Tab) */
  var dlg = d.querySelector('dialog.live');
  function auf() {
    if (!dlg || !dlg.showModal) { window.open(NYD, '_blank', 'noopener'); return; }
    var r = d.createElement('iframe');
    r.title = 'Website NYD Café'; r.src = NYD;
    dlg.querySelector('iframe').replaceWith(r);
    dlg.querySelector('.live-kopf span').textContent = 'NYD Café · cafe-nyd.eu';
    dlg.showModal(); history.pushState({ live: 1 }, '');
  }
  d.querySelectorAll('[data-cf-live]').forEach(function (e) {
    e.addEventListener('click', auf);
    if (e.tagName !== 'BUTTON') e.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); auf(); } });
  });

  /* Stempelkarte: einmal stempeln, sobald sie zu sehen ist */
  d.querySelectorAll('[data-cf-stempel]').forEach(function (p) {
    if (still() || !('IntersectionObserver' in window)) { p.classList.add('voll'); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { p.classList.add('voll'); io.disconnect(); } });
    }, { threshold: 0.6 });
    io.observe(p);
  });
})();
