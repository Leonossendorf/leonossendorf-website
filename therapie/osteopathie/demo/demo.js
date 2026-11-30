/* Gemeinsame Abläufe der fünf kleinen Demo-Praxen auf /therapie/<beruf>/demo/ (erfundene Daten). Quelle: tools/therapie_demo/demo.js. Gehört Chiron.
   Die Inhalte (Praxis, Team, Öffnungszeiten, Schritte der Abläufe) stehen je Demo als JSON im Seitenkopf: <script id="praxis-daten">.
   In der Demo wird nichts verschickt und nichts gebucht. Abläufe öffnen über #termin, #absage und (wo vorhanden) #platz. */
(function () {
  'use strict';
  var h = document.documentElement;
  var q = new URLSearchParams(location.search);
  var P = JSON.parse(document.getElementById('praxis-daten').textContent);
  var DEMO = P.pfad;
  /* Einbett-Ansicht: Die Demo läuft in einem Handy-Rahmen auf Leons Seite. Dann ohne gespeicherte Einstellungen
     (nur die aus der Adresse) und ohne den Fokus oder die Scrollposition der äußeren Seite an sich zu ziehen. */
  var EIN = h.classList.contains('einbett'), beruehrt = !EIN;
  if (EIN) ['pointerdown', 'keydown'].forEach(function (n) {
    document.addEventListener(n, function () {
      if (beruehrt) return;
      beruehrt = true;
      var d = document.getElementById('ablauf');   // ab der ersten Berührung ein richtiges Fenster (Fokus bleibt darin)
      if (d && d.open && !d.matches(':modal')) { d.removeAttribute('open'); d.showModal(); }
    }, true);
  });
  var SPEICHER = 'demo-' + P.kuerzel + '-';
  function lies(k) { if (EIN) return false; try { return localStorage.getItem(SPEICHER + k) === '1'; } catch (e) { return false; } }
  function merke(k, v) { if (EIN) return; try { localStorage.setItem(SPEICHER + k, v ? '1' : '0'); } catch (e) {} }
  function $(s, w) { return (w || document).querySelector(s); }
  function $$(s, w) { return Array.prototype.slice.call((w || document).querySelectorAll(s)); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  if (EIN && location.search) $$('a[href^="' + DEMO + '"]').forEach(function (a) {
    var u = a.getAttribute('href').split('#'); if (u[0].indexOf('?') < 0) a.setAttribute('href', u[0] + location.search + (u[1] ? '#' + u[1] : ''));
  });

  /* ---------- Barrierefreiheit: ein Symbol, dahinter Schalter ---------- */
  $$('.schalt').forEach(function (b) {
    var k = b.dataset.klasse, an = lies(k) || (EIN && q.get(k) === '1');
    h.classList.toggle(k, an); b.setAttribute('aria-checked', an ? 'true' : 'false');
    b.addEventListener('click', function () {
      var n = b.getAttribute('aria-checked') !== 'true';
      b.setAttribute('aria-checked', n ? 'true' : 'false'); h.classList.toggle(k, n); merke(k, n);
    });
  });
  var bk = $('.bf-knopf'), bf = $('#bf'), bg = $('.burger'), me = $('#menue');
  function zuKlappen() { bf.hidden = true; bk.setAttribute('aria-expanded', 'false'); me.classList.remove('offen'); bg.setAttribute('aria-expanded', 'false'); }
  bk.addEventListener('click', function (e) { e.stopPropagation(); var auf = bf.hidden; zuKlappen(); bf.hidden = !auf; bk.setAttribute('aria-expanded', auf ? 'true' : 'false'); });
  bg.addEventListener('click', function (e) { e.stopPropagation(); var auf = !me.classList.contains('offen'); zuKlappen(); me.classList.toggle('offen', auf); bg.setAttribute('aria-expanded', auf ? 'true' : 'false'); });
  document.addEventListener('click', function (e) { if (!bf.contains(e.target) && !me.contains(e.target)) zuKlappen(); });
  var kopf = $('.kopf');
  function rollen() { kopf.classList.toggle('unten', window.scrollY > 8); }
  window.addEventListener('scroll', rollen, { passive: true }); rollen();

  /* Handy: Die Leiste unten erscheint erst, wenn die Knöpfe im Einstieg aus dem Bild sind */
  (function () {
    var l = $('.aktion-leiste'), k = $('.auftakt .knopfzeile, .seite-kopf .knopfzeile');
    if (!l || !k || !('IntersectionObserver' in window)) return;
    l.classList.add('oben');
    new IntersectionObserver(function (es) { l.classList.toggle('oben', es[0].isIntersecting); }).observe(k);
  })();

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('da'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('.zeige').forEach(function (el) { io.observe(el); });
  } else { $$('.zeige').forEach(function (el) { el.classList.add('da'); }); }

  /* ---------- Öffnungszeiten und freie Termine (immer ab heute gerechnet) ---------- */
  var TAGE = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  function minuten(t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }
  var jetzt = new Date();
  $$('tr[data-tag="' + jetzt.getDay() + '"]').forEach(function (r) { r.classList.add('heute'); });
  (function offenStatus() {
    var t = P.offen[jetzt.getDay()], m = jetzt.getHours() * 60 + jetzt.getMinutes(), text, kurzT, an = false;
    if (t && m >= minuten(t[0]) && m < minuten(t[1])) { text = 'Jetzt geöffnet, heute bis ' + t[1] + ' Uhr'; kurzT = 'Heute bis ' + t[1] + ' Uhr'; an = true; }
    else {
      for (var i = 0; i < 8; i++) {
        var d = (jetzt.getDay() + i) % 7, z = P.offen[d];
        if (z && (i > 0 || m < minuten(z[0]))) { kurzT = (i === 0 ? 'Heute' : i === 1 ? 'Morgen' : TAGE[d]) + ' ab ' + z[0] + ' Uhr'; text = 'Geschlossen. Wieder geöffnet: ' + kurzT.charAt(0).toLowerCase() + kurzT.slice(1); break; }
      }
    }
    $$('[data-offen]').forEach(function (e) { e.textContent = text; e.classList.toggle('aus', !an); });
    $$('[data-offen-kurz]').forEach(function (e) { e.textContent = kurzT; });
  })();

  function tage(schluessel) {
    var out = [], d = new Date(); d.setHours(0, 0, 0, 0);
    var versatz = schluessel ? schluessel.length : 0;
    while (out.length < 10) { d = new Date(d.getTime() + 864e5); if (P.offen[d.getDay()]) out.push(d); }
    return out.map(function (tag, i) {
      var s = tag.getDate() * 7 + tag.getMonth() * 3 + versatz, o = P.offen[tag.getDay()];
      var z = P.zeiten.filter(function (zeit, j) { return (s + j * 5) % 7 < (schluessel ? 2 : 3) && minuten(zeit) >= minuten(o[0]) && minuten(zeit) <= minuten(o[1]) - 45; });
      if (i === 0) z = z.slice(-2);
      return { datum: tag, zeiten: z };
    });
  }
  function kurz(d) { return d.toLocaleDateString('de-DE', { weekday: 'short' }).replace('.', ''); }
  function lang(d) { return d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' }); }
  (function naechsterTermin() {
    var t = tage().filter(function (x) { return x.zeiten.length; })[0];
    $$('[data-naechster]').forEach(function (e) { e.textContent = t ? lang(t.datum) + ', ' + t.zeiten[0] + ' Uhr' : 'Bitte anrufen'; });
  })();

  /* ---------- Ablauf-Fenster ---------- */
  var dlg = $('#ablauf'), buehne = $('#ablauf-buehne'), details = $('#ablauf-details'), titel = $('#ablauf-titel'), unter = $('#ablauf-unter');
  var balken = $('#ablauf-balken'), zurueck = $('#ablauf-zurueck'), leiste = $('.aktion-leiste'), toast = $('#toast');
  var lauf = null, stand = 0, wahl = {}, verlauf = [];
  var ruhig = function () { return h.classList.contains('ruhig') || window.matchMedia('(prefers-reduced-motion: reduce)').matches; };
  var IC = {
    kal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    schloss: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    haken: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.2"/></svg>'
  };

  /* Ein Wert aus einem Feld, das entweder fest ist oder von einer früheren Wahl abhängt: {nach: "name", werte: {wert: …}, sonst: …} */
  function je(x) {
    if (x && typeof x === 'object' && !Array.isArray(x) && x.nach) { var w = wahl[x.nach]; return (x.werte && w in x.werte) ? x.werte[w] : x.sonst; }
    return x;
  }
  function ersetze(t) {
    return String(t == null ? '' : t).replace(/\{(\w+)\}/g, function (_, k) {
      if (k === 'wann') return wahl.tag && wahl.zeit ? lang(wahl.tag) + ', ' + wahl.zeit + ' Uhr' : '';
      if (k === 'kontakt') return wahl.email || wahl.telefon || '';
      if (k === 'wer') return wahl.wer && wahl.wer !== P.egal ? wahl.wer : '';
      return wahl[k] || '';
    });
  }

  function wahlListe(name, optionen) {
    return '<div class="wahl" role="list">' + optionen.map(function (o) {
      var text = '<span>' + esc(o[0]) + (o[1] ? '<small>' + esc(o[1]) + '</small>' : '') + '</span>';
      if (o[3]) text = '<span class="foto"><img src="' + DEMO + 'img/' + o[3] + '.webp" alt="" width="56" height="56">' + text + '</span>';
      return '<button type="button" role="listitem" data-wert="' + esc(o[0]) + '" data-name="' + name + '"' + (wahl[name] === o[0] ? ' aria-pressed="true"' : '') + '>' + text + (o[2] ? '<em>' + esc(o[2]) + '</em>' : '') + '</button>';
    }).join('') + '</div>';
  }
  function feld(id, label, typ, opt, extra) {
    var f = typ === 'textarea' ? '<textarea id="' + id + '" name="' + id + '"' + (extra || '') + '>' + esc(wahl[id] || '') + '</textarea>'
      : '<input id="' + id + '" name="' + id + '" type="' + typ + '" value="' + esc(wahl[id] || '') + '"' + (extra || '') + '>';
    return '<div class="feld"><label for="' + id + '">' + label + (opt ? ' <span class="opt">(' + opt + ')</span>' : '') + '</label>' + f + '<p class="fehler" id="' + id + '-fehler"></p></div>';
  }
  function info(t) { return t ? '<p class="infozeile">' + IC.info + '<span>' + esc(t) + '</span></p>' : ''; }
  function kurzDetails() {
    var t = details_().filter(function (d) { return !d[1] && !d[2]; }).map(function (d) { return esc(d[0]); });
    return t.length ? '<p class="details-kurz">' + t.join(' · ') + '</p>' : '';
  }
  function pruefeKontakt() {
    var ok = true, n = $('#name'), t = $('#telefon'), m = $('#email');
    $$('input,textarea', buehne).forEach(function (i) { if (i.type !== 'file' && i.id) wahl[i.id] = i.value.trim(); });
    [n, t, m].forEach(function (i) { i.closest('.feld').classList.remove('falsch'); i.removeAttribute('aria-invalid'); $('#' + i.id + '-fehler').textContent = ''; });
    function fehler(i, text) { ok = false; i.closest('.feld').classList.add('falsch'); i.setAttribute('aria-invalid', 'true'); i.setAttribute('aria-describedby', i.id + '-fehler'); $('#' + i.id + '-fehler').textContent = text; }
    if (!wahl.name) fehler(n, 'Bitte den Namen angeben.');
    if (!wahl.telefon && !wahl.email) fehler(t, 'Bitte Telefon oder E-Mail angeben.');
    if (wahl.email && !/^\S+@\S+\.\S+$/.test(wahl.email)) fehler(m, 'Diese E-Mail-Adresse sieht nicht vollständig aus.');
    if (!ok) { var erstes = $('.feld.falsch input'); if (erstes) erstes.focus(); }
    return ok;
  }
  function slotSchluessel() { return wahl.wer && wahl.wer !== P.egal ? wahl.wer : ''; }
  function dauerMin() { var m = /(\d+)\s*Min/.exec(wahl.dauer || ''); return m ? +m[1] : 45; }

  /* Schritt-Arten: wahl, wer, zeit, chips, kontakt, fertig. Jeder Schritt darf "wenn" haben: {name, ist:[…]} oder {name, nicht:[…]}. */
  var ART = {
    wahl: function (s) {
      var opt = je(s.optionen) || [];
      return '<h2>' + esc(ersetze(je(s.frage))) + '</h2>' + (s.leise ? '<p class="leise">' + esc(ersetze(je(s.leise))) + '</p>' : '') + (s.kurz ? kurzDetails() : '')
        + info(je(s.info)) + wahlListe(s.name, opt) + (s.danach ? '<p class="klein" style="margin-top:1rem">' + esc(je(s.danach)) + '</p>' : '');
    },
    wer: function (s) {
      var team = P.team.filter(function (t) { return !wahl.art || !t.nicht || t.nicht.indexOf(wahl.art) < 0; });
      return '<h2>' + esc(s.frage || 'Bei wem möchten Sie den Termin?') + '</h2><p class="leise">' + esc(s.leise || '') + '</p>' + kurzDetails()
        + wahlListe('wer', [[P.egal, 'Der früheste freie Termin']].concat(team.map(function (t) { return [t.name, t.kurz, '', t.bild]; })));
    },
    zeit: function (s) {
      var liste = tage(slotSchluessel());
      if (wahl.tagIndex == null || !liste[wahl.tagIndex].zeiten.length) { var erster = liste.filter(function (x) { return x.zeiten.length; })[0]; wahl.tagIndex = liste.indexOf(erster); }
      var akt = liste[wahl.tagIndex];
      var tageHtml = liste.map(function (x, i) {
        return '<button type="button" class="tag' + (x.zeiten.length ? '' : ' leer') + '" data-tag="' + i + '" aria-pressed="' + (i === wahl.tagIndex) + '"' + (x.zeiten.length ? '' : ' disabled') + '><small>' + kurz(x.datum) + '</small><b>' + x.datum.getDate() + '.' + (x.datum.getMonth() + 1) + '.</b><em>' + (x.zeiten.length ? x.zeiten.length + ' frei' : 'belegt') + '</em></button>';
      }).join('');
      var zeitenHtml = akt.zeiten.map(function (z, i) { return '<button type="button" class="zeit" style="animation-delay:' + (i * 40) + 'ms" data-zeit="' + z + '" aria-pressed="' + (wahl.zeit === z && !!wahl.tag && wahl.tag.toDateString() === akt.datum.toDateString()) + '">' + z + '</button>'; }).join('');
      return '<h2>' + esc(s.frage || 'Wählen Sie einen Termin') + '</h2><p class="leise">' + esc(wahl.art || '') + (wahl.dauer ? ', ' + esc(wahl.dauer) : '') + '</p>' + kurzDetails() + info(je(s.info))
        + '<div class="tage" role="group" aria-label="Tag wählen">' + tageHtml + '</div>'
        + '<p class="gruppe-titel" style="margin-top:.6rem">' + lang(akt.datum) + '</p><div class="zeiten" role="group" aria-label="Uhrzeit wählen">' + zeitenHtml + '</div>';
    },
    chips: function (s) {
      return '<h2>' + esc(s.frage) + '</h2><p class="leise">' + esc(s.leise || '') + '</p>' + kurzDetails() + s.gruppen.map(function (g) {
        wahl[g.name] = wahl[g.name] || [];
        return '<p class="gruppe-titel">' + esc(g.titel) + '</p><div class="chips">' + g.werte.map(function (x) { return '<button type="button" class="chip" data-chip="' + g.name + '" aria-pressed="' + (wahl[g.name].indexOf(x) > -1) + '">' + esc(x) + '</button>'; }).join('') + '</div>';
      }).join('') + '<div class="schritt-fuss"><button class="knopf" type="button" data-weiter>Weiter</button></div>';
    },
    kontakt: function (s) {
      var extra = (s.extra || []).map(function (f) { return feld(f.id, f.label, f.typ || 'text', f.opt || '', f.attr || ''); }).join('');
      return '<h2>' + esc(s.frage || 'Ihre Angaben') + '</h2><p class="leise">' + esc(je(s.leise) || '') + '</p>' + kurzDetails() + info(je(s.info))
        + '<div class="felder">' + feld('name', s.name_label || 'Vor- und Nachname', 'text', '', ' autocomplete="name"')
        + '<div class="zwei">' + feld('telefon', 'Telefon', 'tel', '', ' autocomplete="tel" inputmode="tel"') + feld('email', 'E-Mail', 'email', '', ' autocomplete="email"') + '</div>'
        + '<p class="klein" style="margin:-.3rem 0 0">Telefon oder E-Mail genügt.</p>' + extra + '</div>'
        + '<p class="sicher">' + IC.schloss + '<span>' + esc(s.sicher || 'Verschlüsselt übertragen. Die Daten sieht nur die Praxis.') + '</span></p>'
        + '<div class="schritt-fuss"><button class="knopf riesig" type="button" data-senden>' + esc(je(s.knopf) || 'Absenden') + '</button></div>';
    },
    fertig: function (s) {
      var zeilen = (je(s.zusammen) || []).map(function (z) { var w = ersetze(z[1]); return w ? '<p><span>' + esc(z[0]) + '</span><b>' + esc(w) + '</b></p>' : ''; }).join('');
      return '<div class="erfolg"><div class="haken">' + IC.haken + '</div><h2>' + esc(je(s.titel)) + '</h2><p class="leise" style="max-width:27rem;margin:0 auto">' + esc(ersetze(je(s.text))) + '</p>'
        + (zeilen ? '<div class="zusammen">' + zeilen + '</div>' : '')
        + '<div class="knopfzeile" style="margin-top:1.2rem">' + (je(s.kalender) && wahl.zeit ? '<button class="knopf hell" type="button" data-kalender>' + IC.kal + ' In den Kalender</button>' : '')
        + '<button class="knopf" type="button" data-schliessen>Fertig</button></div><p class="demo-hinweis">Demo: Es wurde nichts ' + (s.verschickt ? 'verschickt' : 'gebucht') + '.</p></div>';
    }
  };

  function gilt(s) {
    if (!s.wenn) return true;
    var w = wahl[s.wenn.name];
    if (s.wenn.ist) return s.wenn.ist.indexOf(w) > -1;
    if (s.wenn.nicht) return s.wenn.nicht.indexOf(w) < 0;
    return true;
  }
  function aktive() { return lauf.schritte.filter(gilt); }
  function details_() {
    var d = [];
    lauf.schritte.forEach(function (s) {
      if (!gilt(s) || !s.kasten) return;
      if (s.typ === 'zeit') d.push([wahl.zeit ? lang(wahl.tag) + ', ' + wahl.zeit + ' Uhr' : s.kasten, !wahl.zeit]);
      else if (s.typ === 'wer') d.push([wahl.wer ? (wahl.wer === P.egal ? 'Bei wem: egal' : 'Bei ' + wahl.wer) : s.kasten, !wahl.wer]);
      else if (s.typ === 'chips') { var a = []; s.gruppen.forEach(function (g) { a = a.concat(wahl[g.name] || []); }); d.push([a.length ? a.join(', ') : s.kasten, !a.length]); }
      else d.push([wahl[s.name] || s.kasten, !wahl[s.name]]);
    });
    (lauf.fest || []).forEach(function (f) { d.push([f, false, true]); });
    return d;
  }
  function detailsZeichnen() {
    details.innerHTML = '<h4>' + esc(lauf.kasten) + '</h4><div class="details-praxis"><svg viewBox="0 0 64 64" aria-hidden="true"><use href="#zeichen"/></svg><span><b>' + esc(P.name) + '</b><small>' + esc(P.ort) + '</small></span></div>'
      + '<ul class="details-liste">' + details_().map(function (x) { return '<li' + (x[1] ? ' class="offen"' : '') + '>' + esc(x[0]) + '</li>'; }).join('') + '</ul>';
  }
  function weiter() { verlauf.push(stand); zeige(stand + 1, 1); }
  function zeige(n, richtung) {
    var liste = aktive();
    stand = Math.min(n, liste.length - 1);
    var fertig = stand === liste.length - 1, s = liste[stand];
    var html = '<div class="schritt">' + ART[s.typ](s) + '</div>';
    var alt = buehne.firstElementChild;
    var setzen = function () {
      buehne.innerHTML = html;
      var neu = buehne.firstElementChild;
      buehne.scrollTop = 0;
      if (richtung && !ruhig()) {
        neu.classList.add(richtung > 0 ? 'von-rechts' : 'von-links');
        requestAnimationFrame(function () { requestAnimationFrame(function () { neu.classList.remove('von-rechts', 'von-links'); }); });
      }
      var fokus = neu.querySelector('h2');
      if (fokus && beruehrt) { fokus.setAttribute('tabindex', '-1'); fokus.focus({ preventScroll: true }); }
    };
    if (alt && richtung && !ruhig()) { alt.classList.add(richtung > 0 ? 'von-links' : 'von-rechts'); setTimeout(setzen, 200); } else setzen();
    balken.style.width = (fertig ? 100 : Math.round((stand / (liste.length - 1)) * 100)) + '%';
    zurueck.hidden = stand === 0 || fertig;
    detailsZeichnen();
  }
  function oeffne(name) {
    if (!P.ablaeufe[name]) return;
    lauf = P.ablaeufe[name]; wahl = {}; verlauf = [];
    titel.textContent = lauf.titel; unter.textContent = lauf.unter || P.name;
    zuKlappen();
    if (!dlg.open) {
      if (EIN && !beruehrt) dlg.setAttribute('open', ''); else dlg.showModal();
      if (leiste) leiste.classList.add('weg');
      h.classList.add('ablauf-offen');
      requestAnimationFrame(function () { requestAnimationFrame(function () { dlg.classList.add('auf'); }); });
    }
    zeige(0, 0);
    if (location.hash !== '#' + name) history.replaceState(null, '', '#' + name);
  }
  function schliesse() {
    dlg.classList.remove('auf');
    h.classList.remove('ablauf-offen');
    if (leiste) leiste.classList.remove('weg');
    setTimeout(function () { if (dlg.open) dlg.close(); }, ruhig() ? 0 : 320);
    if (P.ablaeufe[location.hash.replace('#', '')]) history.replaceState(null, '', location.pathname + location.search);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-flow]');
    if (a) { e.preventDefault(); oeffne(a.dataset.flow); return; }
    if (!dlg.open || !dlg.contains(e.target)) return;
    var b;
    if ((b = e.target.closest('[data-schliessen]'))) { schliesse(); return; }
    if ((b = e.target.closest('.wahl button'))) {
      var name = b.dataset.name, s = aktive()[stand];
      wahl[name] = b.dataset.wert;
      $$('.wahl button', buehne).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      // Spätere Angaben gelten nicht mehr, wenn sich eine frühere Wahl ändert
      lauf.schritte.slice(lauf.schritte.indexOf(s) + 1).forEach(function (t) {
        if (t.name) delete wahl[t.name];
        if (t.typ === 'wer') delete wahl.wer;
        if (t.typ === 'zeit') { delete wahl.zeit; delete wahl.tag; delete wahl.tagIndex; }
      });
      if (s && s.dauer) { var opt = (je(s.optionen) || []).filter(function (o) { return o[0] === wahl[name]; })[0]; wahl.dauer = opt ? opt[1] : ''; }
      detailsZeichnen();
      setTimeout(weiter, ruhig() ? 0 : 160);
      return;
    }
    if ((b = e.target.closest('.tag'))) { wahl.tagIndex = +b.dataset.tag; zeige(stand, 0); return; }
    if ((b = e.target.closest('.zeit'))) {
      wahl.zeit = b.dataset.zeit; wahl.tag = tage(slotSchluessel())[wahl.tagIndex].datum;
      $$('.zeit', buehne).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      detailsZeichnen(); setTimeout(weiter, ruhig() ? 0 : 220); return;
    }
    if ((b = e.target.closest('.chip'))) {
      var g = b.dataset.chip, w = b.textContent, i = wahl[g].indexOf(w);
      if (i > -1) wahl[g].splice(i, 1); else wahl[g].push(w);
      b.setAttribute('aria-pressed', i > -1 ? 'false' : 'true'); detailsZeichnen(); return;
    }
    if (e.target.closest('[data-weiter]')) { weiter(); return; }
    if (e.target.closest('[data-senden]')) { if (pruefeKontakt()) weiter(); return; }
    if (e.target.closest('[data-kalender]')) { kalender(); return; }
  });
  zurueck.addEventListener('click', function () { if (verlauf.length) zeige(verlauf.pop(), -1); });
  $('#ablauf-zu').addEventListener('click', schliesse);
  dlg.addEventListener('cancel', function (e) { e.preventDefault(); schliesse(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) schliesse(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') zuKlappen(); });

  function meldung(t) { toast.textContent = t; toast.classList.add('da'); clearTimeout(meldung.z); meldung.z = setTimeout(function () { toast.classList.remove('da'); }, 2600); }
  function kalender() {
    var d = new Date(wahl.tag), p = wahl.zeit.split(':'); d.setHours(+p[0], +p[1], 0, 0);
    var e = new Date(d.getTime() + dauerMin() * 6e4), f = function (x) { return x.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''); };
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Demo//' + P.name + '//DE', 'BEGIN:VEVENT', 'UID:' + Date.now() + '@demo', 'DTSTAMP:' + f(new Date()), 'DTSTART:' + f(d), 'DTEND:' + f(e),
      'SUMMARY:' + (wahl.art || 'Termin') + ' (Demo)', 'LOCATION:' + P.ort.replace(/,/g, '\\,'), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'termin-demo.ics';
    document.body.appendChild(a); a.click(); a.remove(); meldung('Kalendereintrag erstellt (Demo)');
  }

  var anker = location.hash.replace('#', '');
  if (P.ablaeufe[anker]) oeffne(anker);
  window.addEventListener('hashchange', function () { var s = location.hash.replace('#', ''); if (P.ablaeufe[s]) oeffne(s); });
})();
