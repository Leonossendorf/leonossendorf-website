/* Webdesign Münster (/webdesign-muenster/), 15.12.2026: Die Karte folgt der Tour. Die Station in der Mitte des Bildschirms leuchtet auf der Karte auf,
   dazu die Linie von Ochtrup aus. Ohne dieses Skript bleibt die Karte einfach stehen und zeigt alle Orte. */
(function () {
  var karte = document.querySelector('.ms-karte');
  if (!karte || !('IntersectionObserver' in window)) return;
  var stationen = [].slice.call(document.querySelectorAll('.ms-station'));
  var held = document.querySelector('.ms-held');
  function setze(k, el) {
    karte.setAttribute('data-aktiv', k);
    stationen.forEach(function (s) { s.classList.toggle('an', s === el); });
  }
  var mitte = { rootMargin: '-45% 0px -45% 0px' };
  var io = new IntersectionObserver(function (eintraege) {
    eintraege.forEach(function (e) {
      if (e.isIntersecting) setze(e.target === held ? '' : e.target.getAttribute('data-st'), e.target === held ? null : e.target);
    });
  }, mitte);
  stationen.forEach(function (s) { io.observe(s); });
  if (held) io.observe(held);
})();
