/* CI-Vorschlag „Baustelle“: Menü, Handy mit Anfragen, Stations-Ausschnitt (nur Schaubild). */
(function () {
  'use strict';
  if (/[?&]nur=tafel/.test(location.search)) document.documentElement.classList.add('nur-tafel');
  var ruhig = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s, w) { return (w || document).querySelector(s); }
  function neu(tag, kl, html) { var e = document.createElement(tag); if (kl) e.className = kl; if (html != null) e.innerHTML = html; return e; }

  /* ---------- Menü ---------- */
  var menue = $('.menue'), auf = $('.menue-knopf'), zu = $('.menue-zu');
  if (menue && auf) {
    var schliesse = function () { menue.classList.remove('offen'); auf.setAttribute('aria-expanded', 'false'); auf.focus(); };
    auf.addEventListener('click', function () { menue.classList.add('offen'); auf.setAttribute('aria-expanded', 'true'); zu.focus(); });
    zu.addEventListener('click', schliesse);
    menue.addEventListener('click', function (e) { if (e.target.tagName === 'A') { menue.classList.remove('offen'); auf.setAttribute('aria-expanded', 'false'); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menue.classList.contains('offen')) schliesse(); });
  }

  /* ---------- Handy: Anfragen treffen ein, antippen klappt sie auf ---------- */
  var datenEl = $('#anfragen'), liste = $('.h-liste'), handy = $('.handy'), zettel = $('.zettel');
  if (datenEl && liste && zettel) {
    var daten = JSON.parse(datenEl.textContent), aktuell = -1, knoepfe = [];
    var zeichen = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="12" fill="#0d0d0f"/><rect x="5.5" y="5.5" width="13" height="2.6" fill="#ffc400"/><rect x="5.5" y="10" width="8" height="2" fill="#f4f3ee"/><rect x="6" y="15" width="2.4" height="7" fill="#0d0d0f"/><rect x="15.6" y="15" width="2.4" height="7" fill="#0d0d0f"/></svg>';
    var brumm = function () { if (ruhig || !handy) return; handy.classList.remove('brummt'); void handy.offsetWidth; handy.classList.add('brummt'); };
    daten.forEach(function (d, i) {
      var b = neu('button', 'meld', '<span class="meld-zeichen">' + zeichen + '</span><span><span class="meld-kopf"><span>Neue Anfrage</span><span>' + d.wann + '</span></span><span class="meld-titel">' + d.kurz + '</span><span class="meld-text">' + d.text + '</span></span>');
      b.type = 'button';
      b.setAttribute('aria-controls', 'zettel');
      b.addEventListener('click', function () { zeige(i, b); });
      liste.appendChild(b); knoepfe.push(b);
      var da = function () { b.classList.add('da'); brumm(); };
      if (ruhig) da(); else setTimeout(da, 650 + i * 1050);
    });
    var herkunft = null;
    var fuelle = function (i) {
      var d = daten[i];
      $('.z-nr', zettel).textContent = 'Nr. ' + (i + 1) + ' von ' + daten.length;
      $('.z-titel', zettel).textContent = d.titel;
      $('.z-von', zettel).textContent = d.von;
      var bild = $('.z-bild', zettel); bild.innerHTML = '';
      var vorlage = document.getElementById(d.bild); if (vorlage) bild.appendChild(vorlage.content.cloneNode(true));
      var r = $('.raster', zettel); r.innerHTML = '';
      d.zeilen.forEach(function (z) { var w = neu('div'); w.appendChild(neu('dt', '', z[0])); w.appendChild(neu('dd', z[2] || '', z[1])); r.appendChild(w); });
      knoepfe.forEach(function (k, n) { k.classList.toggle('gewaehlt', n === i); });
    };
    var zeige = function (i, von) {
      if (von) herkunft = von;
      var warOffen = zettel.classList.contains('offen');
      aktuell = i;
      if (warOffen && !ruhig) { zettel.classList.remove('offen'); setTimeout(function () { fuelle(i); zettel.classList.add('offen'); }, 230); }
      else { fuelle(i); zettel.classList.add('offen'); }
      document.body.classList.add('zettel-offen');
      zettel.setAttribute('aria-hidden', 'false');
      setTimeout(function () { $('.z-zu', zettel).focus({ preventScroll: true }); }, 60);
    };
    var schliesseZettel = function () {
      zettel.classList.remove('offen'); zettel.setAttribute('aria-hidden', 'true'); document.body.classList.remove('zettel-offen');
      knoepfe.forEach(function (k) { k.classList.remove('gewaehlt'); });
      if (herkunft) herkunft.focus({ preventScroll: true });
      aktuell = -1;
    };
    $('.z-zu', zettel).addEventListener('click', schliesseZettel);
    $('.z-weiter', zettel).addEventListener('click', function () { zeige((aktuell + 1) % daten.length); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && zettel.classList.contains('offen')) schliesseZettel(); });
    var m = /[?&]zeige=(\d)/.exec(location.search);
    if (m && daten[+m[1]]) { fuelle(+m[1]); aktuell = +m[1]; zettel.classList.add('offen'); }
  }

  /* ---------- Station: Fenster planen ---------- */
  var frageEl = $('#st-frage');
  if (frageEl) {
    var schritte = [
      { id: 'art', kurz: 'Öffnung', frage: 'Wie soll das Fenster aufgehen?', wahl: 'zwei', opts: [
        { w: 'zwei', titel: 'Zwei Flügel, einer kippt', kurz: 'Zwei Flügel, Dreh-Kipp', grund: 'Bei 1,20 m Breite die beste Wahl: zum Lüften kippen, zum Putzen beide Flügel ganz öffnen.', vorschlag: true },
        { w: 'ein', titel: 'Ein großer Flügel', kurz: 'Ein Flügel', grund: 'Geht auch. Der Flügel wird bei dieser Breite aber schwer und ragt weit in den Raum.' },
        { w: 'fest', titel: 'Fest verglast', kurz: 'Fest verglast', grund: 'Am günstigsten und am hellsten. Lässt sich aber nicht öffnen.' }] },
      { id: 'farbe', kurz: 'Farbe', frage: 'Welche Farbe soll der Rahmen haben?', wahl: 'anthrazit', opts: [
        { w: 'anthrazit', titel: 'Außen Anthrazit, innen Weiß', kurz: 'Außen Anthrazit, innen Weiß', grund: 'Außen modern, innen bleibt der Raum hell. Passt zu fast jedem Haus.', vorschlag: true },
        { w: 'weiss', titel: 'Ganz in Weiß', kurz: 'Weiß', grund: 'Der Klassiker und die günstigste Lösung.' },
        { w: 'dunkel', titel: 'Ganz in Anthrazit', kurz: 'Anthrazit', grund: 'Wirkt edel. Innen wird der Raum dadurch aber etwas dunkler.' }] }
    ];
    var PREIS = { zwei: 1150, ein: 980, fest: 640, anthrazit: 90, weiss: 0, dunkel: 140 };
    var nr = 0, leiste = $('.st-schritte'), zahl = $('#st-zahl'), fArt = $('#f-art'), fFarbe = $('#f-farbe');
    var kreis = '<span class="spray o-kreis" aria-hidden="true"><svg viewBox="0 0 80 78"><path d="M40 8C22 7 8 20 9 40c1 19 15 31 33 30 17-1 30-13 29-32C70 20 57 6 36 9" stroke-width="5.5"/></svg></span>';
    var wahl = function (id) { return schritte.filter(function (s) { return s.id === id; })[0]; };
    var opt = function (s) { return s.opts.filter(function (o) { return o.w === s.wahl; })[0]; };
    var geld = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €'; };
    var aktualisiere = function () {
      var a = wahl('art'), f = wahl('farbe');
      zahl.textContent = geld(PREIS[a.wahl] + PREIS[f.wahl]);
      fArt.textContent = opt(a).kurz; fFarbe.textContent = opt(f).kurz;
      if (window.Fenster3D) window.Fenster3D.setze({ art: a.wahl, farbe: f.wahl });
    };
    var zeichne = function () {
      Array.prototype.forEach.call(leiste.children, function (li, i) {
        li.className = i < nr + 1 ? 'fertig' : i === nr + 1 ? 'aktiv' : '';
        if (i === nr + 1) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
      });
      frageEl.innerHTML = '';
      if (nr >= schritte.length) {
        var a = wahl('art'), f = wahl('farbe');
        frageEl.appendChild(neu('h3', '', 'Fertig. So geht die Anfrage an den Betrieb.'));
        var k = neu('div', 'st-fertig');
        k.appendChild(neu('p', '', 'Der Kunde trägt noch Name und Telefon ein. Du bekommst alles in einer Nachricht:'));
        var dl = neu('dl', 'raster');
        [['Fenster', '1,20 × 1,40 m'], ['Öffnung', opt(a).kurz], ['Rahmen', opt(f).kurz], ['Glas', 'Dreifach'], ['Richtpreis', geld(PREIS[a.wahl] + PREIS[f.wahl]) + ' (Beispiel)']].forEach(function (z) {
          var w = neu('div'); w.appendChild(neu('dt', '', z[0])); w.appendChild(neu('dd', '', z[1])); dl.appendChild(w);
        });
        k.appendChild(dl); frageEl.appendChild(k);
        var r = neu('div', 'st-weiter');
        var c = neu('a', 'knopf', 'Das will ich für meinen Betrieb'); c.href = '#anfrage'; r.appendChild(c);
        var v = neu('button', 'textknopf', 'Von vorn'); v.type = 'button'; v.addEventListener('click', function () { nr = 0; zeichne(); }); r.appendChild(v);
        frageEl.appendChild(r);
        return;
      }
      var s = schritte[nr];
      var h = neu('h3', '', s.frage); h.id = 'st-frage-titel'; frageEl.appendChild(h);
      var box = neu('div', 'optionen'); box.setAttribute('role', 'radiogroup'); box.setAttribute('aria-labelledby', 'st-frage-titel');
      s.opts.forEach(function (o) {
        var l = neu('label', 'option' + (o.vorschlag ? ' vorschlag' : '') + (o.w === s.wahl ? ' gewaehlt' : ''));
        l.innerHTML = '<input type="radio" name="' + s.id + '" value="' + o.w + '"' + (o.w === s.wahl ? ' checked' : '') + '><span class="kasten"></span><span class="o-titel">' + o.titel + '</span><span class="o-grund">' + o.grund + '</span>' +
          (o.vorschlag ? kreis + '<span class="spray-wort o-marke">Mein Vorschlag</span>' : '');
        l.querySelector('input').addEventListener('change', function () {
          s.wahl = o.w;
          Array.prototype.forEach.call(box.children, function (x) { x.classList.toggle('gewaehlt', x === l); });
          aktualisiere();
        });
        box.appendChild(l);
      });
      frageEl.appendChild(box);
      var reihe = neu('div', 'st-weiter');
      var w = neu('button', 'knopf dunkel', 'Weiter <svg class="pfeil" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h16M13 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3.2"/></svg>'); w.type = 'button';
      w.addEventListener('click', function () { nr++; zeichne(); });
      reihe.appendChild(w);
      var z = neu('button', 'textknopf', 'Zurück'); z.type = 'button';
      if (nr === 0) z.disabled = true; else z.addEventListener('click', function () { nr--; zeichne(); });
      reihe.appendChild(z);
      frageEl.appendChild(reihe);
    };
    zeichne(); aktualisiere();
    var seiten = document.querySelectorAll('.buehne-seiten button');
    Array.prototype.forEach.call(seiten, function (b) {
      b.addEventListener('click', function () {
        Array.prototype.forEach.call(seiten, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        if (window.Fenster3D) window.Fenster3D.ansicht(b.getAttribute('data-seite'));
      });
    });
    var sm = /[?&]schritt=(\d)/.exec(location.search);
    if (sm) { nr = Math.min(schritte.length, +sm[1]); zeichne(); }
  }

  /* ---------- Beispiel-Formular auf der CI-Tafel ---------- */
  var form = $('.formular');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    $('.form-antwort', form).textContent = 'Schaubild: Hier würde deine Anfrage jetzt an Leon gehen.';
  });
})();
