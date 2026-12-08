/* Beispielkanzlei „Varnholt Thalberg“ – Menü, Schalter für Barrierefreiheit, Kopf auf der Startseite, sanftes Einblenden. Gehört Cicero.
   Der Ablauf „Anfrage und Termin“ steckt in /assets/js/kanzlei.js. Ohne Tracker, gespeichert werden nur die drei Schalter (localStorage). */
(function () {
  'use strict';
  var h = document.documentElement, kopf = document.querySelector('.d-kopf');
  var einbett = h.classList.contains('einbett');
  function $(s) { return document.querySelector(s); }

  /* Menü am Handy */
  var burger = $('.d-burger'), nav = $('#d-nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var auf = !nav.classList.contains('offen');
      nav.classList.toggle('offen', auf); burger.setAttribute('aria-expanded', auf ? 'true' : 'false');
      if (kopf && auf) kopf.classList.add('fest');
      else kopfStand();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('offen')) burger.click(); });
  }

  /* Barrierefreiheit: Symbol-Knopf, dahinter drei Schalter (an oder aus) */
  var bfKnopf = $('.d-bf-knopf'), bf = $('#d-bf');
  if (bfKnopf && bf) {
    bfKnopf.addEventListener('click', function () { var auf = bf.hidden; bf.hidden = !auf; bfKnopf.setAttribute('aria-expanded', auf ? 'true' : 'false'); });
    [].forEach.call(bf.querySelectorAll('.d-schalt'), function (s) {
      var k = s.getAttribute('data-klasse');
      s.setAttribute('aria-checked', h.classList.contains(k) ? 'true' : 'false');
      s.addEventListener('click', function () {
        var an = !h.classList.contains(k); h.classList.toggle(k, an); s.setAttribute('aria-checked', an ? 'true' : 'false');
        if (!einbett) { try { localStorage.setItem('kd-' + k, an ? '1' : '0'); } catch (e) {} }
      });
    });
    document.addEventListener('click', function (e) { if (!bf.hidden && !bf.contains(e.target) && !bfKnopf.contains(e.target)) { bf.hidden = true; bfKnopf.setAttribute('aria-expanded', 'false'); } });
  }

  /* Startseite: Der Kopf liegt hell auf dem Foto und wird beim Scrollen fest und hell hinterlegt */
  function kopfStand() { if (kopf && document.body.classList.contains('start')) kopf.classList.toggle('fest', window.scrollY > 40 || (nav && nav.classList.contains('offen'))); }
  if (kopf && document.body.classList.contains('start')) { window.addEventListener('scroll', kopfStand, { passive: true }); kopfStand(); }

  /* Sanftes Einblenden beim Scrollen */
  var auf = [].slice.call(document.querySelectorAll('.auf'));
  /* Der Einstieg ist sofort da, auch die Zeile ganz unten am Bildrand */
  auf = auf.filter(function (el) { if (el.closest('.d-held')) { requestAnimationFrame(function () { el.classList.add('da'); }); return false; } return true; });
  if ('IntersectionObserver' in window && !h.classList.contains('ruhig')) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('da'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    auf.forEach(function (el) { io.observe(el); });
  } else auf.forEach(function (el) { el.classList.add('da'); });
})();
