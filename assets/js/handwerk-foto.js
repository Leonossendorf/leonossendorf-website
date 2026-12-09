/* handwerk-foto.js: Station 4 „Anfrage mit Foto“ (Neubau nach Leons Kritik 10.12., Helfer F2). Ohne three.js, ohne Fragen-Rahmen.
   Links „Probier es aus“: festes Übungsfoto (Dach). Tippen setzt den Ring, Ring ziehen oder Pfeiltasten verschieben ihn.
   „Eigenes Foto nehmen“ lädt ein Foto nur in den Browser (Objekt-Adresse, verlässt das Gerät nicht).
   Rechts ein Stapel heller Blätter: vier fertige Beispiel-Anfragen; sobald markiert ist, liegt „Deine Anfrage“ obenauf.
   Durchblättern über die Reiter unter dem Stapel oder durch Tippen auf ein Blatt dahinter. Es wird nichts verschickt. */
(function () {
  'use strict';

  var BILD = '/assets/img/handwerk/';
  var DACH = { src: BILD + 'foto-dach.webp', w: 1500, h: 1000, von: 'Juan Pablo',
    alt: 'Übungsfoto: Ziegeldach, ein einzelner Ziegel ist gebrochen und liegt verschoben auf den anderen' };
  var TEXT = {
    dach: { auftrag: 'Tipp auf den kaputten Ziegel. Den Ring kannst du danach verschieben.', titel: 'Dachziegel gebrochen',
      gewerk: 'Dachdecker', nachricht: '„Ein Ziegel ist gebrochen und verrutscht. Regnet es da rein?“', eile: 'Diese Woche', melden: 'per WhatsApp', offen: false },
    eigen: { auftrag: 'Tipp auf die Stelle, um die es geht. Den Ring kannst du danach verschieben.', titel: 'Schaden mit Foto',
      gewerk: 'Dein Gewerk', nachricht: 'Hier steht, was dein Kunde dazu schreibt.', eile: 'Sofort, diese Woche oder hat Zeit',
      melden: 'Anruf, WhatsApp oder E-Mail', offen: true }
  };
  var TIEF_MAX = 3;   // so viele Blätter schauen hinter dem vorderen hervor

  HW.station('foto', function (el, HW) {
    function $(s) { return el.querySelector(s); }
    function alle(s) { return Array.prototype.slice.call(el.querySelectorAll(s)); }
    var rahmen = $('[data-hw-fo-rahmen]'), img = $('[data-hw-fo-img]'), tipp = $('[data-hw-fo-tipp]');
    var auftrag = $('[data-hw-fo-auftrag]'), quelle = $('[data-hw-fo-quelle]'), stand = $('[data-hw-fo-stand]'), hin = $('[data-hw-fo-hin]');
    var fehler = $('[data-hw-fo-fehler]'), zurueck = $('[data-hw-fo-zurueck]'), eigenText = $('[data-hw-fo-eigen-text]');
    var stapel = $('[data-hw-fo-stapel]'), deins = $('[data-hw-fo-blatt="deins"]'), reiterDeins = $('.hw-fo-reiter-deins');
    var bbild = $('[data-hw-fo-bbild]'), bimg = $('[data-hw-fo-bimg]'), bring = $('[data-hw-fo-bring]'), bquelle = $('[data-hw-fo-bquelle]');
    var z = { ring: null, eigen: null }, gezaehlt = false;
    var reihe = alle('[data-hw-fo-blatt]').map(function (b) { return b.getAttribute('data-hw-fo-blatt'); }).filter(function (id) { return id !== 'deins'; });

    /* ---------- Stapel: vorderes Blatt wählen ---------- */
    function ordne() {
      reihe.forEach(function (id, i) {
        var b = $('[data-hw-fo-blatt="' + id + '"]');
        if (!b) return;
        b.style.setProperty('--hw-fo-tiefe', String(Math.min(i, TIEF_MAX)));
        b.style.zIndex = String(20 - i);
        b.classList.toggle('hw-fo-hinten', i > 0);
        b.classList.toggle('hw-fo-weg', i > TIEF_MAX);
        if (i > 0) b.setAttribute('aria-hidden', 'true'); else b.removeAttribute('aria-hidden');
      });
      alle('[data-hw-fo-zeige]').forEach(function (r) { r.setAttribute('aria-pressed', String(r.getAttribute('data-hw-fo-zeige') === reihe[0])); });
    }
    function zeige(id) {
      var i = reihe.indexOf(id);
      if (i < 0) return;
      if (i > 0) { reihe.splice(i, 1); reihe.unshift(id); }
      ordne();
    }
    el.addEventListener('click', function (e) {
      var r = e.target.closest('[data-hw-fo-zeige]');
      if (r && el.contains(r)) { zeige(r.getAttribute('data-hw-fo-zeige')); HW.ereignis('Foto-Anfrage: Blatt', r.getAttribute('data-hw-fo-zeige'), el); return; }
      var b = e.target.closest('.hw-fo-blatt.hw-fo-hinten');
      if (b && el.contains(b)) zeige(b.getAttribute('data-hw-fo-blatt'));
    });

    /* Solange niemand etwas anfasst und der Stapel im Bild ist, blättert er langsam selbst weiter (nicht bei „Bewegung aus“).
       So sieht man beim Vorbeiscrollen, dass es mehrere Beispiele gibt. Jede Berührung der Station hält das für immer an. */
    var auto = null, angefasst = false, sichtbar = false, drueber = false;
    function autoAus() { if (auto) { clearInterval(auto); auto = null; } }
    function autoPruefen() {
      if (angefasst || !sichtbar || drueber || HW.ruhig() || reihe[0] === 'deins') { autoAus(); return; }
      if (!auto) auto = setInterval(function () { if (reihe[0] === 'deins') { autoAus(); return; } reihe.push(reihe.shift()); ordne(); }, 4500);
    }
    function halt() { angefasst = true; autoAus(); }
    el.addEventListener('pointerdown', halt, true);
    el.addEventListener('keydown', halt, true);
    var rechts = $('.hw-fo-rechts');
    rechts.addEventListener('mouseenter', function () { drueber = true; autoPruefen(); });
    rechts.addEventListener('mouseleave', function () { drueber = false; autoPruefen(); });
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (e) { sichtbar = e[0].isIntersecting; autoPruefen(); }, { threshold: 0.6 }).observe(stapel);
    }

    /* ---------- Das eigene Blatt ---------- */
    function text() { return z.eigen ? TEXT.eigen : TEXT.dach; }
    function fuelleBlatt() {
      var t = text();
      $('[data-hw-fo-titel]').textContent = t.titel;
      ['gewerk', 'nachricht', 'eile', 'melden'].forEach(function (k) {
        var r = deins.querySelector('[data-hw-fo-z="' + k + '"]');
        r.querySelector('dd').textContent = t[k];
        r.classList.toggle('hw-b-offen', t.offen);
      });
    }
    function blattAuf() {
      if (!deins.hidden) return;
      deins.hidden = false; reiterDeins.hidden = false;
      reihe.unshift('deins'); ordne();
      if (!HW.ruhig()) { deins.classList.remove('hw-fo-neu'); void deins.offsetWidth; deins.classList.add('hw-fo-neu'); }
    }
    function blattZu() {
      deins.hidden = true; reiterDeins.hidden = true;
      var i = reihe.indexOf('deins'); if (i >= 0) reihe.splice(i, 1);
      ordne();
    }

    /* ---------- Ring und Foto ---------- */
    var ring = document.createElement('span');
    ring.className = 'hw-fo-ring'; ring.hidden = true; ring.setAttribute('aria-hidden', 'true');
    rahmen.appendChild(ring);
    rahmen.tabIndex = 0;
    rahmen.setAttribute('role', 'button');
    stand.id = 'hw-fo-stand';
    rahmen.setAttribute('aria-describedby', 'hw-fo-stand');

    function lageRing() {
      var an = !!z.ring;
      ring.hidden = !an; tipp.hidden = an; hin.hidden = !an;
      if (an) {
        var l = (z.ring.x * 100).toFixed(2) + '%', t = (z.ring.y * 100).toFixed(2) + '%';
        ring.style.left = l; ring.style.top = t; bring.style.left = l; bring.style.top = t;
      }
      rahmen.setAttribute('aria-label', an ? 'Foto mit Markierung. Pfeiltasten verschieben den Ring.' : 'Foto. Eingabetaste setzt einen Ring in die Mitte, Pfeiltasten verschieben ihn danach.');
      stand.textContent = an ? 'Markiert. Deine Anfrage liegt jetzt oben auf dem Stapel.' : '';
    }
    function zeigeFoto() {
      var a = z.eigen ? { src: z.eigen.url, w: z.eigen.w, h: z.eigen.h, alt: 'Dein Foto' } : DACH;
      var ar = (a.w / a.h).toFixed(4);
      rahmen.style.setProperty('--hw-fo-ar', ar); bbild.style.setProperty('--hw-fo-ar', ar);
      if (img.getAttribute('src') !== a.src) { img.src = a.src; bimg.src = a.src; }
      img.width = a.w; img.height = a.h; bimg.width = a.w; bimg.height = a.h;
      img.alt = a.alt; bimg.alt = a.alt + '. Ein Ring markiert die Stelle.';
      quelle.textContent = z.eigen ? 'Dein Foto. Es bleibt auf deinem Gerät.' : 'Foto: ' + DACH.von + ', Unsplash';
      bquelle.textContent = z.eigen ? '' : 'Foto: ' + DACH.von + ', Unsplash';
      auftrag.textContent = text().auftrag;
      zurueck.hidden = !z.eigen;
      eigenText.textContent = z.eigen ? 'Anderes Foto nehmen' : 'Eigenes Foto nehmen';
      fuelleBlatt();
    }
    function markiere(x, y) {
      var erst = !z.ring;
      z.ring = { x: Math.min(0.97, Math.max(0.03, x)), y: Math.min(0.97, Math.max(0.03, y)) };
      lageRing();
      if (erst) { blattAuf(); zeige('deins'); }
      if (erst && !gezaehlt) { gezaehlt = true; HW.ereignis('Foto-Anfrage: Stelle markiert', z.eigen ? 'eigenes Foto' : 'Übungsfoto', el); }
    }
    function neuesFoto() { z.ring = null; lageRing(); blattZu(); zeigeFoto(); }

    function anteil(e) {
      var r = rahmen.getBoundingClientRect();
      return { x: (e.clientX - r.left) / Math.max(1, r.width), y: (e.clientY - r.top) / Math.max(1, r.height) };
    }
    var zug = null;
    rahmen.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      var p = anteil(e), nah = false;
      if (z.ring) { var r = rahmen.getBoundingClientRect(); nah = Math.hypot((p.x - z.ring.x) * r.width, (p.y - z.ring.y) * r.height) < 36; }
      zug = { id: e.pointerId, x0: e.clientX, y0: e.clientY, bewegt: false, amRing: nah };
      if (nah) { try { rahmen.setPointerCapture(e.pointerId); } catch (x) {} rahmen.classList.add('hw-fo-zieht'); e.preventDefault(); }
    });
    rahmen.addEventListener('pointermove', function (e) {
      if (!zug || e.pointerId !== zug.id || !zug.amRing) return;
      if (!zug.bewegt && Math.max(Math.abs(e.clientX - zug.x0), Math.abs(e.clientY - zug.y0)) < 4) return;
      zug.bewegt = true; var p = anteil(e); markiere(p.x, p.y);
    });
    rahmen.addEventListener('pointerup', function (e) {
      if (!zug || e.pointerId !== zug.id) return;
      var war = zug; zug = null; rahmen.classList.remove('hw-fo-zieht');
      if (!war.bewegt && Math.max(Math.abs(e.clientX - war.x0), Math.abs(e.clientY - war.y0)) < 8) { var p = anteil(e); markiere(p.x, p.y); }
    });
    rahmen.addEventListener('pointercancel', function () { zug = null; rahmen.classList.remove('hw-fo-zieht'); });
    /* Am Handy: Ring ziehen darf die Seite nicht mitscrollen; sonst scrollt ein Finger die Seite wie gewohnt */
    rahmen.addEventListener('touchmove', function (e) { if (zug && zug.amRing) e.preventDefault(); }, { passive: false });
    rahmen.addEventListener('keydown', function (e) {
      var d = e.shiftKey ? 0.1 : 0.03, x = z.ring ? z.ring.x : 0.5, y = z.ring ? z.ring.y : 0.5;
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); markiere(x, y); return; }
      if (!z.ring) return;
      if (e.key === 'ArrowLeft') x -= d; else if (e.key === 'ArrowRight') x += d;
      else if (e.key === 'ArrowUp') y -= d; else if (e.key === 'ArrowDown') y += d; else return;
      e.preventDefault(); markiere(x, y);
    });

    hin.addEventListener('click', function () {
      zeige('deins');
      (HW.springe ? HW.springe(stapel) : stapel.scrollIntoView({ block: 'start' }));
    });

    /* ---------- Eigenes Foto (bleibt im Browser) ---------- */
    var datei = $('[data-hw-fo-datei]');
    function melde(t) { fehler.textContent = t; fehler.hidden = !t; }
    datei.addEventListener('change', function () {
      var d = datei.files && datei.files[0];
      if (!d) return;
      if (!/^image\//.test(d.type || '')) { melde('Das ist kein Foto. Nimm ein Bild, zum Beispiel ein JPG.'); datei.value = ''; return; }
      var url = URL.createObjectURL(d), probe = new Image();
      probe.onload = function () {
        if (z.eigen) URL.revokeObjectURL(z.eigen.url);
        z.eigen = { url: url, w: probe.naturalWidth || 4, h: probe.naturalHeight || 3 };
        melde(''); neuesFoto(); datei.value = '';
        try { rahmen.focus({ preventScroll: true }); } catch (x) {}
        HW.ereignis('Foto-Anfrage: eigenes Foto', 'ja', el);
      };
      probe.onerror = function () { URL.revokeObjectURL(url); datei.value = ''; melde('Dieses Foto kann dein Browser nicht anzeigen. Nimm ein anderes, zum Beispiel ein JPG.'); };
      probe.src = url;
    });
    zurueck.addEventListener('click', function () {
      if (z.eigen) { URL.revokeObjectURL(z.eigen.url); z.eigen = null; }
      melde(''); neuesFoto();
      try { rahmen.focus({ preventScroll: true }); } catch (x) {}
    });

    ordne(); zeigeFoto(); lageRing();
  });
})();
