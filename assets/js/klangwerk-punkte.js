/* Klangwerk: ruhiges Punktefeld für Übersicht und Start-Ebenen (Lumen-Helfer „Klang-Kern“, 13.12.2026).
   Jede <canvas class="kw-punkte" data-kw-punkte> bekommt weiße Punkte in mehreren Tiefen: Sie treiben langsam, funkeln leise und neigen sich ein wenig mit dem Zeiger.
   Zeichnet nur, solange die Fläche sichtbar ist (die Start-Ebene hört nach dem Start auf). Mit „weniger Bewegung“ ein stilles Bild.
   Optional: data-kw-punkte="0.6" = Dichte (1 = Standard). */
(function () {
  'use strict';
  var ruhig = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var zeiger = { x: 0, y: 0, zx: 0, zy: 0 };
  window.addEventListener('pointermove', function (e) { zeiger.zx = e.clientX / innerWidth - 0.5; zeiger.zy = e.clientY / innerHeight - 0.5; }, { passive: true });
  function feld(cv) {
    var g = cv.getContext('2d'); if (!g) return;
    var dichte = parseFloat(cv.getAttribute('data-kw-punkte')) || 1, P = [], B = 0, H = 0, dpr = 1, sichtbar = true, raf = 0, t0 = performance.now(), letzt = t0;
    function groesse() {
      var r = cv.getBoundingClientRect(); dpr = Math.min(window.devicePixelRatio || 1, 2); B = Math.max(1, r.width); H = Math.max(1, r.height);
      cv.width = Math.round(B * dpr); cv.height = Math.round(H * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.max(36, Math.min(170, B * H / 9000)) * dichte);
      while (P.length < n) P.push(neu(true)); P.length = n;
      if (ruhig) male(performance.now());
    }
    function neu(irgendwo) {
      var z = Math.pow(Math.random(), 1.8);   /* viele ferne, wenige nahe Punkte */
      return { x: Math.random() * B, y: irgendwo ? Math.random() * H : H + 10, z: z, r: 0.45 + z * 1.6, a: 0.16 + z * 0.62, vx: (Math.random() - 0.5) * (2 + z * 5), vy: -(1.5 + z * 6) * (0.5 + Math.random()),
        f: 0.15 + Math.random() * 0.5, p: Math.random() * 6.3, hof: z > 0.78 && Math.random() < 0.5 };
    }
    function male(t) {
      var dt = Math.min(0.05, (t - letzt) / 1000); letzt = t; var s = (t - t0) / 1000;
      zeiger.x += (zeiger.zx - zeiger.x) * 0.04; zeiger.y += (zeiger.zy - zeiger.y) * 0.04;
      g.clearRect(0, 0, B, H);
      for (var i = 0; i < P.length; i++) {
        var p = P[i];
        if (!ruhig) { p.x += p.vx * dt; p.y += p.vy * dt; if (p.y < -12 || p.x < -12 || p.x > B + 12) { P[i] = p = neu(false); p.y = H + 8; } }
        var x = p.x - zeiger.x * 26 * p.z, y = p.y - zeiger.y * 18 * p.z, a = p.a * (ruhig ? 1 : 0.62 + 0.38 * Math.sin(s * p.f * 2 + p.p));
        if (p.hof) { var gr = g.createRadialGradient(x, y, 0, x, y, p.r * 7); gr.addColorStop(0, 'rgba(255,255,255,' + (a * 0.32).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, p.r * 7, 0, 6.283); g.fill(); }
        g.fillStyle = 'rgba(255,255,255,' + a.toFixed(3) + ')'; g.beginPath(); g.arc(x, y, p.r, 0, 6.283); g.fill();
      }
    }
    function lauf(t) { raf = 0; if (!sichtbar || document.hidden) return; male(t); raf = requestAnimationFrame(lauf); }
    function weiter() { if (!raf && sichtbar && !ruhig && !document.hidden) { letzt = performance.now(); raf = requestAnimationFrame(lauf); } }
    groesse(); window.addEventListener('resize', groesse);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (l) { sichtbar = l[0].isIntersecting && cv.offsetParent !== null; if (sichtbar) weiter(); }).observe(cv);
    document.addEventListener('visibilitychange', weiter);
    var eb = cv.closest('.kw-start'); if (eb) new MutationObserver(function () { if (eb.classList.contains('kw-weg')) setTimeout(function () { sichtbar = false; }, 1100); }).observe(eb, { attributes: true, attributeFilter: ['class'] });
    if (ruhig) male(performance.now()); else weiter();
  }
  function los() { [].forEach.call(document.querySelectorAll('canvas[data-kw-punkte]'), feld); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', los); else los();
})();
