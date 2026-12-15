/* /immobilienmakler/ (tools/seo_makler.py): Szene „Der Strich. Der Stein. Das Licht.“, Umbau-Schieber, Firmengeschichte, Bewertungsanfrage, Energieskala. */
(function () {
  "use strict";
  var html = document.documentElement;
  var still = function () { return html.classList.contains("ruhig") || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var weich = function (a, b, t) { var x = Math.max(0, Math.min(1, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
  var linear = function (a, b, t) { return Math.max(0, Math.min(1, (t - a) / (b - a))); };

  /* ---------- Szene im Auftakt: aus dem Strich wird ein Haus, dann geht das Licht an (Zeichnung und Bilder von engelshove.de) */
  var szene = $("[data-mk-szene]");
  if (szene) {
    var tag = $(".mk-tag", szene), abend = $(".mk-abend", szene), linien = $(".mk-linien", szene);
    var boden = $(".boden", linien), mittel = $(".mittel", linien), fein = $(".fein", linien);
    var kontur = $$(".kontur path", linien), woerter = $$(".mk-wort span", szene);
    var rang = kontur.map(function (_, i) { return i; }), rangMax = Math.max(1, kontur.length - 1);
    try {   // von unten nach oben zeichnen, wie auf engelshove.de
      var mitte = kontur.map(function (p) { var b = p.getBBox(); return b.y + b.height / 2; });
      kontur.map(function (_, i) { return i; }).sort(function (a, b) { return mitte[b] - mitte[a]; }).forEach(function (i, pos) { rang[i] = pos; });
    } catch (e) {}
    var DAUER = 7.2, start = 0, laeuft = false, gesehen = false;
    var wort = function (i, an) { if (woerter[i]) woerter[i].classList.toggle("an", an); };
    var malen = function (t) {
      boden.style.strokeDashoffset = 1 - linear(0, .55, t);
      for (var i = 0; i < kontur.length; i++) {
        var a = .25 + rang[i] / rangMax * 1.6;
        kontur[i].style.strokeDashoffset = 1 - weich(a, a + .6, t);
      }
      mittel.style.opacity = weich(2.0, 2.6, t);
      fein.style.opacity = weich(2.3, 2.9, t) * .68;
      var q = linear(3.0, 4.7, t);
      tag.style.opacity = q > 0 ? 1 - weich(5.3, 6.7, t) : 0;
      tag.style.clipPath = "inset(" + ((1 - q) * 100).toFixed(2) + "% 0 0 0)";
      linien.style.opacity = 1 - weich(4.6, 5.3, t);
      abend.style.opacity = weich(5.1, 6.4, t);
      wort(0, t > .4 && t < 3.0); wort(1, t >= 3.1 && t < 5.4); wort(2, t >= 5.6);
    };
    var schritt = function (jetzt) {
      if (!start) start = jetzt;
      var t = (jetzt - start) / 1000;
      malen(Math.min(t, DAUER));
      if (t < DAUER) requestAnimationFrame(schritt); else laeuft = false;
    };
    var los = function () {
      if (still()) { fertig(); return; }
      start = 0; malen(0);
      if (!laeuft) { laeuft = true; requestAnimationFrame(schritt); }
    };
    var fertig = function () { malen(DAUER); };
    linien.style.opacity = 1;
    if (still()) fertig(); else malen(0);
    var bereit = function (img, f) { if (img.complete && img.naturalWidth) f(); else { img.addEventListener("load", f, { once: true }); img.addEventListener("error", f, { once: true }); } };
    var anstossen = function () { if (gesehen) return; gesehen = true; bereit(tag, function () { bereit(abend, los); }); };
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e, io) { if (e[0].isIntersecting) { anstossen(); io.disconnect(); } }, { threshold: .35 }).observe(szene);
    } else anstossen();
    var nochmal = $("[data-mk-nochmal]", szene);
    if (nochmal) nochmal.addEventListener("click", function () { gesehen = true; los(); });
  }

  /* ---------- Umbau-Schieber */
  $$("[data-mk-schieber]").forEach(function (s) {
    var r = $("input", s);
    var setzen = function () { s.style.setProperty("--pos", r.value + "%"); };
    r.addEventListener("input", setzen); setzen();
  });

  /* ---------- Firmengeschichte: Jahre zum Antippen */
  $$("[data-mk-zeit]").forEach(function (z) {
    var k = $$("[data-jahr]", z), t = $$(".mk-jahr-text p", z), b = $$(".mk-zeit-bild img", z);
    k.forEach(function (knopf) {
      knopf.addEventListener("click", function () {
        var n = +knopf.getAttribute("data-jahr");
        k.forEach(function (x, i) { x.setAttribute("aria-pressed", i === n ? "true" : "false"); x.classList.toggle("an", i === n); });
        t.forEach(function (x, i) { x.classList.toggle("an", i === n); });
        b.forEach(function (x, i) { x.classList.toggle("an", i === n); });
      });
    });
  });

  /* ---------- Bewertungsanfrage in drei Schritten, rechts das Postfach des Maklers (es wird nichts gesendet) */
  var probe = $("[data-mk-probe]");
  if (probe) {
    var form = $("[data-mk-form]", probe), mail = $("[data-mk-mail]", probe);
    var schritte = $$(".mk-schritt", form), punkte = $$(".mk-punkte li", form);
    var weiter = $("[data-mk-weiter]", form), senden = $("[data-mk-senden]", form), zurueck = $("[data-mk-zurueck]", form), neu = $("[data-mk-neu]", form);
    var zeit = $("[data-mk-zeit]", probe), flaeche = $("[data-mk-flaeche]", form), titel = $("[data-mk-titel]", mail);
    var nr = 1;
    var wert = function (n) { var e = form.querySelector('[name="' + n + '"]:checked') || form.querySelector('[name="' + n + '"]'); return e ? e.value.trim() : ""; };
    var feld = function (k, v, blink) {
      var d = mail.querySelector('[data-mk-f="' + k + '"]'); if (!d || d.textContent === v) return;
      d.textContent = v;
      if (blink && !still()) { d.classList.remove("neu"); void d.offsetWidth; d.classList.add("neu"); }
    };
    var lesen = function (blink) {
      var art = wert("mk-art"), ort = wert("mk-ort") || "…", qm = wert("mk-flaeche") + " m²";
      flaeche.textContent = qm;
      feld("art", art, blink); feld("ort", ort, blink); feld("flaeche", qm, blink); feld("baujahr", wert("mk-baujahr"), blink); feld("wann", wert("mk-wann"), blink);
      titel.textContent = art + " in " + ort;
    };
    var zeigen = function (n) {
      nr = n;
      schritte.forEach(function (s, i) { s.hidden = i !== n - 1; });
      punkte.forEach(function (p, i) { p.classList.toggle("an", i < n); });
      zurueck.hidden = n === 1; weiter.hidden = n === 3; senden.hidden = n !== 3; neu.hidden = true;
    };
    form.addEventListener("input", function () { lesen(true); });
    form.addEventListener("change", function () { lesen(true); });
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    weiter.addEventListener("click", function () { zeigen(Math.min(3, nr + 1)); var l = schritte[nr - 1].querySelector("input"); if (l) l.focus({ preventScroll: true }); });
    zurueck.addEventListener("click", function () { zeigen(Math.max(1, nr - 1)); });
    senden.addEventListener("click", function () {
      lesen(false);
      var d = new Date();
      zeit.textContent = "gerade eben, " + d.getHours() + ":" + ("0" + d.getMinutes()).slice(-2) + " Uhr";
      mail.classList.add("gesendet"); mail.classList.remove("kommt"); void mail.offsetWidth; if (!still()) mail.classList.add("kommt");
      senden.hidden = true; zurueck.hidden = true; neu.hidden = false; neu.focus({ preventScroll: true });
    });
    neu.addEventListener("click", function () { mail.classList.remove("gesendet", "kommt"); zeit.textContent = ""; zeigen(1); });
    lesen(false); zeigen(1);
  }

  /* ---------- Energieskala: Klasse nach dem Endenergiebedarf (A+ unter 30, A unter 50 … H ab 250 kWh je m² und Jahr) */
  var en = $("[data-mk-energie]");
  if (en) {
    var GRENZEN = [0, 30, 50, 75, 100, 130, 160, 200, 250, 330], NAMEN = ["A+", "A", "B", "C", "D", "E", "F", "G", "H"];
    var r = $("[data-mk-bedarf]", en), z = $("[data-mk-zeiger]", en);
    var setzen = function () {
      var v = +r.value, i = 0;
      while (i < 8 && v >= GRENZEN[i + 1]) i++;
      var teil = (Math.min(v, GRENZEN[i + 1]) - GRENZEN[i]) / (GRENZEN[i + 1] - GRENZEN[i]);
      z.style.setProperty("--x", ((i + teil) / 9 * 100).toFixed(2) + "%");
      $("[data-mk-wert-kurz]", en).textContent = v; $("[data-mk-wert]", en).textContent = v; $("[data-mk-klasse]", en).textContent = NAMEN[i];
    };
    r.addEventListener("input", setzen); setzen();
  }
})();
