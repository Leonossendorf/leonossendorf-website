/* handwerk-foto.js: Station 4 „Anfrage mit Foto“ (Neubau Schauraum, Helfer B, 09.12.2026). Ohne three.js, ohne Fragen-Rahmen.
   Ablauf ohne „Weiter“: Foto antippen (Beispiel) oder eigenes laden (Objekt-Adresse, verlässt das Gerät nicht) ->
   sofort ins Foto tippen setzt den Ring (verschiebbar: Ring ziehen, Pfeiltasten) -> zwei Fragen als Knöpfe -> absenden (Vorführung).
   Rechts füllt sich das helle Anfrage-Blatt mit jeder Wahl. Absenden geht auch ohne Markierung. Kein Schophuis-Bezug. */
(function () {
  'use strict';

  var BILD = '/assets/img/handwerk/';
  var FOTOS = {
    heizkoerper: { titel: 'Heizkörper', alt: 'alter weißer Heizkörper mit Roststellen', w: 1200, h: 800, von: 'Julian Hochgesang' },
    riss: { titel: 'Riss in der Wand', alt: 'Risse in einer weiß gestrichenen Ziegelwand, der Putz ist abgeplatzt', w: 1200, h: 801, von: 'Oleg Stepanov' },
    sicherungskasten: { titel: 'Sicherungskasten', alt: 'alter Sicherungskasten mit offenen Leitungen in einer Flurwand', w: 1200, h: 800, von: 'Eugene Chystiakov' },
    fliese: { titel: 'Fliesen', alt: 'Fliesenwand, unten fehlen Fliesen und der Mörtel liegt frei', w: 1200, h: 800, von: 'K Adams' }
  };
  var TEXT = {
    eile: { sofort: 'Sofort', woche: 'Diese Woche', zeit: 'Hat Zeit' },
    melden: { anruf: 'Anruf', whatsapp: 'per WhatsApp', mail: 'per E-Mail' }
  };

  HW.station('foto', function (el, HW) {
    function $(s) { return el.querySelector(s); }
    var rahmen = $('[data-hw-fo-rahmen]'), img = $('[data-hw-fo-img]'), tipp = $('[data-hw-fo-tipp]');
    var quelle = $('[data-hw-fo-quelle]'), stand = $('[data-hw-fo-stand]'), fehler = $('[data-hw-fo-fehler]');
    var blatt = $('[data-hw-fo-blatt]'), bbild = $('[data-hw-fo-bbild]'), bimg = $('[data-hw-fo-bimg]'), bring = $('[data-hw-fo-bring]');
    var senden = $('[data-hw-fo-senden]'), neu = $('[data-hw-fo-neu]'), gesendet = $('[data-hw-fo-gesendet]');
    var eigenKachel = el.querySelector('.hw-fo-eigen'), eigenText = $('[data-hw-fo-eigen-text]');
    var z = { foto: 'heizkoerper', ring: null, eile: null, melden: null, fertig: false }, eigen = null, gezaehlt = false;

    /* Der Ring: Knopf im Foto (Tastatur über das Foto selbst, siehe unten) */
    var ring = document.createElement('span');
    ring.className = 'hw-fo-ring'; ring.hidden = true; ring.setAttribute('aria-hidden', 'true');
    rahmen.appendChild(ring);
    rahmen.tabIndex = 0;
    rahmen.setAttribute('role', 'button');
    rahmen.setAttribute('aria-describedby', 'hw-fo-stand');
    stand.id = 'hw-fo-stand';

    function aktuell() {
      if (z.foto === 'eigen' && eigen) return { src: eigen.url, w: eigen.w, h: eigen.h, alt: 'Dein Foto', titel: 'Dein Foto', datei: eigen.datei };
      var o = FOTOS[z.foto] || FOTOS.heizkoerper;
      return { src: BILD + 'foto-' + z.foto + '.webp', w: o.w, h: o.h, alt: 'Beispielfoto: ' + o.alt, titel: o.titel, von: o.von, datei: 'foto-' + z.foto + '.jpg' };
    }
    /* Kurzes Aufleuchten einer Zeile auf dem Blatt, wenn sie sich ändert */
    function leuchte(x) {
      if (!x || HW.ruhig()) return;
      x.classList.remove('hw-b-neu'); void x.offsetWidth; x.classList.add('hw-b-neu');
      setTimeout(function () { x.classList.remove('hw-b-neu'); }, 1100);
    }
    function zeile(key, text) {
      var r = el.querySelector('[data-hw-fo-z="' + key + '"]');
      if (!r) return;
      r.hidden = !text; r.querySelector('dd').textContent = text || '';
      leuchte(r);
    }
    function lageRing() {
      var an = !!z.ring;
      ring.hidden = !an; bring.hidden = !an; tipp.hidden = an;
      if (an) {
        var l = (z.ring.x * 100).toFixed(2) + '%', t = (z.ring.y * 100).toFixed(2) + '%';
        ring.style.left = l; ring.style.top = t; bring.style.left = l; bring.style.top = t;
      }
      rahmen.setAttribute('aria-label', an ? 'Foto mit Markierung. Pfeiltasten verschieben die Markierung, Entfernen nimmt sie weg.' : 'Foto. Eingabetaste setzt eine Markierung in die Mitte.');
      stand.textContent = an ? 'Stelle markiert. Tipp woanders hin oder zieh den Ring, um ihn zu verschieben.' : 'Noch keine Stelle markiert. Du kannst auch ohne Markierung absenden.';
      zeile('stelle', an ? 'im Foto markiert' : 'nicht markiert');
    }
    function zeigeFoto() {
      var a = aktuell(), ar = (a.w / a.h).toFixed(4);
      rahmen.style.setProperty('--hw-fo-ar', ar); bbild.style.setProperty('--hw-fo-ar', ar);
      if (img.getAttribute('src') !== a.src) { img.src = a.src; img.width = a.w; img.height = a.h; bimg.src = a.src; bimg.width = a.w; bimg.height = a.h; }
      img.alt = a.alt; bimg.alt = a.alt + (z.ring ? '. Ein Ring markiert die Stelle.' : '');
      quelle.textContent = a.von ? 'Beispielfoto: ' + a.titel + '. Foto: ' + a.von + ', Unsplash' : 'Dein Foto. Es bleibt auf deinem Gerät.';
      $('[data-hw-fo-titel]').textContent = 'Schaden mit Foto: ' + a.titel;
      $('[data-hw-fo-datei-name]').textContent = a.datei;
      Array.prototype.forEach.call(el.querySelectorAll('[data-hw-fo-foto]'), function (k) { k.setAttribute('aria-pressed', String(k.getAttribute('data-hw-fo-foto') === z.foto)); });
      if (eigenKachel) eigenKachel.classList.toggle('hw-fo-an', z.foto === 'eigen');
      leuchte(bbild);
    }
    function geaendert() {
      if (!z.fertig) return;
      z.fertig = false;
      blatt.classList.remove('hw-b-eingang');
      $('[data-hw-fo-art]').textContent = 'Neue Anfrage über deine Website';
      $('[data-hw-fo-zeit]').innerHTML = 'Mittwoch<br>21:05 Uhr';
      senden.disabled = false; senden.textContent = 'Anfrage absenden'; neu.hidden = true;
      gesendet.textContent = 'Vorführung: Gesendet wird nichts.';
    }

    /* ---------- Foto wählen ---------- */
    el.addEventListener('click', function (e) {
      var k = e.target.closest('[data-hw-fo-foto]');
      if (k && el.contains(k)) {
        var id = k.getAttribute('data-hw-fo-foto');
        if (id !== z.foto) { z.foto = id; z.ring = null; geaendert(); zeigeFoto(); lageRing(); }
        return;
      }
      var c = e.target.closest('.hw-b-chip');
      if (c && el.contains(c)) {
        var art = c.hasAttribute('data-hw-fo-eile') ? 'eile' : 'melden', w = c.getAttribute('data-hw-fo-' + art);
        z[art] = z[art] === w ? null : w;   // nochmal tippen nimmt die Wahl zurück
        Array.prototype.forEach.call(el.querySelectorAll('[data-hw-fo-' + art + ']'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-hw-fo-' + art) === z[art])); });
        geaendert();
        zeile(art, z[art] ? TEXT[art][z[art]] : '');
      }
    });
    var datei = $('[data-hw-fo-datei]');
    if (datei) datei.addEventListener('change', function () {
      var d = datei.files && datei.files[0];
      function melde(t) { fehler.textContent = t; fehler.hidden = !t; }
      if (!d) return;
      if (!/^image\//.test(d.type || '')) { melde('Das ist kein Foto. Nimm ein Bild, zum Beispiel ein JPG.'); return; }
      var url = URL.createObjectURL(d), probe = new Image();
      probe.onload = function () {
        if (eigen) URL.revokeObjectURL(eigen.url);
        var n = String(d.name || 'foto.jpg');
        eigen = { url: url, w: probe.naturalWidth || 4, h: probe.naturalHeight || 3, datei: n.length > 40 ? n.slice(0, 18) + '…' + n.slice(-18) : n };
        z.foto = 'eigen'; z.ring = null; melde(''); geaendert(); zeigeFoto(); lageRing();
        var bildchen = eigenKachel.querySelector('.hw-fo-eigen-bild');
        bildchen.innerHTML = ''; var mini = new Image(); mini.src = url; mini.alt = ''; bildchen.appendChild(mini);
        eigenText.textContent = 'Dein Foto';
        HW.ereignis('Foto-Anfrage: eigenes Foto', 'ja', el);
      };
      probe.onerror = function () { URL.revokeObjectURL(url); melde('Dieses Foto kann dein Browser nicht anzeigen. Nimm ein anderes, zum Beispiel ein JPG.'); };
      probe.src = url;
    });

    /* ---------- Markieren: tippen, Ring ziehen, Tastatur ---------- */
    function anteil(e) {
      var r = rahmen.getBoundingClientRect();
      return { x: (e.clientX - r.left) / Math.max(1, r.width), y: (e.clientY - r.top) / Math.max(1, r.height) };
    }
    function markiere(x, y) {
      var erst = !z.ring;
      z.ring = { x: Math.min(0.96, Math.max(0.04, x)), y: Math.min(0.96, Math.max(0.04, y)) };
      geaendert(); lageRing();
      if (erst && !gezaehlt) { gezaehlt = true; HW.ereignis('Foto-Anfrage: Stelle markiert', z.foto, el); }
    }
    var zug = null;
    rahmen.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      var p = anteil(e), nahAmRing = false;
      if (z.ring) { var r = rahmen.getBoundingClientRect(); nahAmRing = Math.hypot((p.x - z.ring.x) * r.width, (p.y - z.ring.y) * r.height) < 34; }
      zug = { id: e.pointerId, x0: e.clientX, y0: e.clientY, bewegt: false, amRing: nahAmRing, maus: e.pointerType === 'mouse' };
      if (nahAmRing) { try { rahmen.setPointerCapture(e.pointerId); } catch (x) {} rahmen.classList.add('hw-fo-zieht'); }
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
    rahmen.addEventListener('keydown', function (e) {
      var d = e.shiftKey ? 0.1 : 0.03, x = z.ring ? z.ring.x : 0.5, y = z.ring ? z.ring.y : 0.5;
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); markiere(x, y); return; }
      if ((e.key === 'Delete' || e.key === 'Backspace') && z.ring) { e.preventDefault(); z.ring = null; geaendert(); lageRing(); return; }
      if (!z.ring) return;
      if (e.key === 'ArrowLeft') x -= d; else if (e.key === 'ArrowRight') x += d;
      else if (e.key === 'ArrowUp') y -= d; else if (e.key === 'ArrowDown') y += d; else return;
      e.preventDefault(); markiere(x, y);
    });

    /* ---------- Absenden (Vorführung) ---------- */
    senden.addEventListener('click', function () {
      z.fertig = true;
      blatt.classList.add('hw-b-eingang');
      $('[data-hw-fo-art]').textContent = 'Eingegangen';
      $('[data-hw-fo-zeit]').textContent = 'gerade eben';
      senden.disabled = true; senden.textContent = 'Abgeschickt';
      neu.hidden = false;
      gesendet.textContent = z.ring ? 'Rechts siehst du, was bei dir ankommt. Gesendet wurde nichts.' : 'Auch ohne Markierung kommt das Foto an. Gesendet wurde nichts.';
      try { neu.focus({ preventScroll: true }); } catch (x) {}
      HW.ereignis('Foto-Anfrage: abgeschickt', z.ring ? 'mit Markierung' : 'ohne Markierung', el);
    });
    neu.addEventListener('click', function () {
      z.ring = null; z.eile = null; z.melden = null;
      Array.prototype.forEach.call(el.querySelectorAll('.hw-b-chip'), function (b) { b.setAttribute('aria-pressed', 'false'); });
      zeile('eile', ''); zeile('melden', '');
      geaendert(); lageRing();
      try { rahmen.focus({ preventScroll: true }); } catch (x) {}
    });

    zeigeFoto(); lageRing();
  });
})();
