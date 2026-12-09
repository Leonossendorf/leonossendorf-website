/* Beispielkanzlei „Varnholt Thalberg“ – Menü, Schalter für Barrierefreiheit, Formulare, Kopf auf der Startseite, sanftes Einblenden. Gehört Cicero.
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

  /* ---------- Formulare (Kontakt, Seite Formulare): Die Auswahl bestimmt, bei wem es ankommt. Gesendet wird in der Demo nichts. ---------- */
  [].forEach.call(document.querySelectorAll('[data-kd-formular]'), function (kasten) {
    var form = kasten.querySelector('[data-kd-form]'), wer = kasten.querySelector('[data-kd-wer]'), danke = kasten.querySelector('[data-kd-danke]');
    if (!form) return;
    var fehler = form.querySelector('[data-kd-fehler]'), senden = form.querySelector('[data-kd-senden]'), start = null, jetzt = null;
    var streifen = wer ? [].slice.call(wer.querySelectorAll('[data-wer]')) : [];
    streifen.forEach(function (el) { if (!el.hidden) start = el.getAttribute('data-wer'); });
    function nameVon(k) {
      var el = wer && wer.querySelector('[data-wer="' + k + '"]'); if (!el) return '';
      return el.getAttribute('data-name') || (el.querySelector('b') ? el.querySelector('b').textContent : '');
    }
    function zeige(k) {
      jetzt = k;
      streifen.forEach(function (el) { el.hidden = el.getAttribute('data-wer') !== k; });
      if (senden) { var n = nameVon(k); senden.textContent = n && k !== 'leer' ? 'Nachricht an ' + n + ' senden' : 'Nachricht senden'; }
    }
    jetzt = start;
    form.addEventListener('change', function (e) {
      var t = e.target; if (t && t.getAttribute && t.getAttribute('data-wer') && t.checked) zeige(t.getAttribute('data-wer'));
      if (fehler) fehler.textContent = '';
    });
    /* Kontakt: Das Thema kann aus der Adresse kommen (?thema=verkehr) */
    try {
      var th = new URLSearchParams(location.search).get('thema');
      if (th && form.hasAttribute('data-kd-kontakt')) { var r = form.querySelector('input[name="thema"][value="' + th.replace(/[^a-z]/g, '') + '"]'); if (r) { r.checked = true; zeige(r.getAttribute('data-wer')); } }
    } catch (x) {}
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var eins = [].slice.call(form.querySelectorAll('[data-kd-eins]')), text = '', feld = null;
      var offen = [].filter.call(form.querySelectorAll('[required]'), function (f) { return !f.validity.valid; });
      if (offen.length) {
        feld = offen[0];
        var lab = feld.closest('fieldset') ? feld.closest('fieldset').querySelector('legend') : feld.closest('label') && feld.closest('label').querySelector('span');
        var was = lab ? lab.textContent.replace(/\s*freiwillig\s*$/, '') : 'ein Feld';
        text = feld.type === 'radio' ? 'Bitte wählen Sie aus: ' + was : 'Bitte ausfüllen: ' + was;
      } else if (eins.length && !eins.some(function (f) { return f.value.trim(); })) { feld = eins[0]; text = 'Bitte geben Sie Telefon oder E-Mail an.'; }
      else { var falsch = [].filter.call(form.elements, function (f) { return f.willValidate && !f.validity.valid; }); if (falsch.length) { feld = falsch[0]; text = 'Bitte prüfen Sie die Eingabe: ' + (feld.closest('label') ? feld.closest('label').querySelector('span').textContent.replace(/\s*freiwillig\s*$/, '') : ''); } }
      if (text) { if (fehler) fehler.textContent = text; if (feld) feld.focus(); return; }
      var an = danke && danke.querySelector('[data-kd-an]'), n = nameVon(jetzt);
      if (an) an.textContent = n && jetzt !== 'leer' ? n : 'der Kanzlei';
      form.hidden = true; if (danke) { danke.hidden = false; danke.focus(); }
    });
    var neu = kasten.querySelector('[data-kd-neu]');
    if (neu) neu.addEventListener('click', function () { form.reset(); form.hidden = false; danke.hidden = true; zeige(start); var erst = form.querySelector('input,textarea'); if (erst) erst.focus(); });
  });

  /* Seite Formulare: links wählen, rechts steht nur das gewählte Formular (Adresse mit #unfall führt direkt hin) */
  var fwahl = [].slice.call(document.querySelectorAll('[data-kd-fwahl]'));
  if (fwahl.length) {
    var formulare = [].slice.call(document.querySelectorAll('.d-form[id]'));
    var fzeige = function (roll) {
      var id = location.hash.slice(1), da = formulare.filter(function (f) { return f.id === id; })[0] || formulare[0];
      formulare.forEach(function (f) { f.hidden = f !== da; });
      fwahl.forEach(function (a) { if (a.getAttribute('data-kd-fwahl') === da.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      if (roll) { var o = da.getBoundingClientRect().top; if (o < 0 || o > window.innerHeight * .6) da.scrollIntoView({ behavior: h.classList.contains('ruhig') ? 'auto' : 'smooth', block: 'start' }); }
    };
    window.addEventListener('hashchange', function () { fzeige(true); });
    fzeige(!!location.hash);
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
