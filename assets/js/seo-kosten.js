/* /website-kosten/: vier Websites zum Umschalten (Lumen, 27.12.2026). Reiter nach dem üblichen Muster: Pfeiltasten, Pos1, Ende. */
(function () {
  'use strict';
  var b = document.querySelector('[data-wk]'); if (!b) return;
  var t = [].slice.call(b.querySelectorAll('[role=tab]')), p = [].slice.call(b.querySelectorAll('[role=tabpanel]'));
  function zeig(i, fokus) {
    t.forEach(function (x, k) { x.setAttribute('aria-selected', k === i ? 'true' : 'false'); x.tabIndex = k === i ? 0 : -1; });
    p.forEach(function (x, k) { x.hidden = k !== i; if (k === i) { var m = x.querySelector('img'); if (m) m.loading = 'eager'; } });
    b.setAttribute('data-stand', i); if (fokus) t[i].focus();
  }
  t.forEach(function (x, i) {
    x.addEventListener('click', function () { zeig(i); if (window.lzMerke) window.lzMerke('Preisbeispiel ' + x.textContent); });
    x.addEventListener('keydown', function (e) {
      var n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: t.length - 1 }[e.key];
      if (n === undefined) return; e.preventDefault(); zeig((n + t.length) % t.length, true);
    });
  });
  zeig(0);
})();
