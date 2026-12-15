/* /webdesign-osnabrueck/ (tools/seo_osnabrueck.py): Rundgang durch die NYD-Website und die Halte der Strecke. */
(function () {
  var d = document;
  function alle(s, w) { return Array.prototype.slice.call((w || d).querySelectorAll(s)); }
  var ruhig = function () { return d.documentElement.classList.contains('ruhig'); };

  /* NYD: ein Halt zeigt in Laptop und Handy dieselbe Stelle der echten Website */
  alle('[data-os-tour]').forEach(function (t) {
    var kn = alle('[data-os-halt]', t);
    kn.forEach(function (b) {
      b.addEventListener('click', function () {
        var n = +b.getAttribute('data-os-halt');
        kn.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
        alle('.os-schirm', t).forEach(function (s) { alle('img', s).forEach(function (img, i) { img.classList.toggle('an', i === n); }); });
      });
    });
  });

  /* Strecke: ein Halt zeigt seine Arbeit */
  alle('[data-os-strecke]').forEach(function (p) {
    var kn = alle('[data-os-stop]', p), tf = alle('[data-os-tafel]', p);
    kn.forEach(function (b) {
      b.addEventListener('click', function () {
        var n = b.getAttribute('data-os-stop'), ziel = null;
        kn.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
        tf.forEach(function (t) { var an = t.getAttribute('data-os-tafel') === n; t.hidden = !an; t.classList.toggle('an', an); if (an) ziel = t; });
        /* Am Handy steht die Tafel unter der Liste: ein Stück mitscrollen, wenn sie kaum zu sehen ist */
        if (ziel && window.matchMedia('(max-width:760px)').matches) {
          var r = ziel.getBoundingClientRect();
          if (r.top > window.innerHeight * 0.7) ziel.scrollIntoView({ behavior: ruhig() ? 'auto' : 'smooth', block: 'start' });
        }
      });
    });
  });
})();
