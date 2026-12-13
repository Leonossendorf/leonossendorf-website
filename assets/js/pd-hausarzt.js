/* Beispielpraxis „Hausarztpraxis Lindenhof“ (Lumen, 13.12.2026): Status aus den Sprechzeiten, Termin/Rezept/Überweisung/Rückruf als kurze Wege
   (eine Frage je Schritt, Auswahl geht von selbst weiter), Leistungen und Team zum Aufklappen, Hilfen für große Schrift und Kontrast.
   Es wird nichts verschickt und nichts gespeichert.
   Im Handy-Rahmen (?rahmen=1, auf /praxis/ und /praxis/entwurf/, gesteuert von assets/js/pd-tour.js): ohne Leons Leiste; die Seite scrollt erst selbst,
   nachdem jemand hineingetippt hat (vorher bewegt Wischen die Seite drumherum). Nachrichten von außen: { pdDemo:1, tu:'zeige', fluss, ort, urlaub, gross,
   kontrast, hilfen } und { pdDemo:1, ruhe:1 }. Nachrichten nach außen: bereit, frei, fluss/schritt/von, fertig (mit zeilen), zu.
   Ohne &zettel=1 zeigt das Handy am Ende nur die Sicht des Patienten; was in der Praxis ankommt, zeigt dann die Seite drumherum. */
(function () {
  'use strict';
  var H = document.documentElement, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  H.classList.add('pd-js');
  var PARAM = new URLSearchParams(location.search), RAHMEN = PARAM.get('rahmen') === '1', ZETTEL = !RAHMEN || PARAM.get('zettel') === '1';
  function melde(o) { if (RAHMEN && parent !== window) { try { o.pdDemo = 1; parent.postMessage(o, location.origin); } catch (e) {} } }
  function frei(an) { if (H.classList.contains('pd-frei') === an) return; H.classList.toggle('pd-frei', an); melde({ frei: an ? 1 : 0 }); }
  if (RAHMEN) { H.classList.add('pd-rahmen'); ['click', 'keydown', 'pointerup'].forEach(function (n) { addEventListener(n, function (e) { if (e.isTrusted) frei(true); }, true); }); }
  else { try { var her = new URL(document.referrer); if (her.origin === location.origin && /^\/(praxis|zahnarzt)\/(entwurf\/)?$/.test(her.pathname)) $$('[data-heim]').forEach(function (a) { a.href = her.pathname + (a.hash || ''); }); } catch (e) {} }
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) H.classList.add('pd-ruhig');

  /* weiches Einblenden */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (e) { e.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('da'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('[data-ein]').forEach(function (el) { io.observe(el); });
  } else $$('[data-ein]').forEach(function (el) { el.classList.add('da'); });

  /* Sprechzeiten: 1 = Montag ... 5 = Freitag, Stunden als Kommazahl */
  var ZEITEN = { 1: [[8, 12], [15, 18]], 2: [[8, 12], [15, 18]], 3: [[8, 12]], 4: [[8, 12], [15, 19]], 5: [[8, 13]] };
  var TAG = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'], KURZ = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  function uhr(h) { var s = Math.floor(h), m = Math.round((h - s) * 60); return s + ':' + (m < 10 ? '0' : '') + m; }
  function stand(d) {
    var t = d.getDay(), h = d.getHours() + d.getMinutes() / 60, heute = ZEITEN[t] || [];
    for (var i = 0; i < heute.length; i++) if (h >= heute[i][0] && h < heute[i][1]) return { auf: true, text: 'Jetzt geöffnet bis ' + uhr(heute[i][1]) + ' Uhr' };
    for (i = 0; i < heute.length; i++) if (h < heute[i][0]) return { auf: false, text: 'Gerade geschlossen, heute wieder ab ' + uhr(heute[i][0]) + ' Uhr' };
    for (var n = 1; n < 8; n++) { var w = (t + n) % 7; if (ZEITEN[w]) return { auf: false, text: 'Gerade geschlossen, ' + (n === 1 ? 'morgen' : TAG[w]) + ' wieder ab ' + uhr(ZEITEN[w][0][0]) + ' Uhr' }; }
    return { auf: false, text: 'Gerade geschlossen' };
  }
  var jetzt = new Date(), st = stand(jetzt);
  $$('[data-status]').forEach(function (el) { el.classList.toggle('zu', !st.auf); var s = $('span', el); if (s) s.textContent = st.text; });
  var zeile = $('[data-tag="' + jetzt.getDay() + '"]'); if (zeile) zeile.classList.add('heute');

  /* Urlaubshinweis (Schalter in der Leiste der Vorführung) */
  var urlaub = $('.urlaub'), uKnopf = $('[data-urlaub]');
  function setzeUrlaub(an) { if (!urlaub) return; urlaub.hidden = !an; if (uKnopf) uKnopf.setAttribute('aria-pressed', !!an); }
  if (urlaub && uKnopf) uKnopf.addEventListener('click', function () { setzeUrlaub(uKnopf.getAttribute('aria-pressed') !== 'true'); });

  /* Hilfen: große Schrift, mehr Kontrast */
  var hKnopf = $('[data-hilfen]'), hFeld = $('.hilfen-feld');
  if (hKnopf && hFeld) {
    hKnopf.addEventListener('click', function () { var zu = !hFeld.hidden; hFeld.hidden = zu; hKnopf.setAttribute('aria-expanded', !zu); });
    document.addEventListener('click', function (e) { if (!hFeld.hidden && !e.target.closest('.hilfen')) { hFeld.hidden = true; hKnopf.setAttribute('aria-expanded', 'false'); } });
    $$('button', hFeld).forEach(function (b) { b.addEventListener('click', function () { setzeKlasse(b.getAttribute('data-klasse'), b.getAttribute('aria-pressed') !== 'true'); }); });
  }
  function setzeKlasse(k, an) { H.classList.toggle(k, !!an); var b = hFeld && $('[data-klasse="' + k + '"]', hFeld); if (b) b.setAttribute('aria-pressed', !!an); }

  /* ---------- Fenster ---------- */
  var fen = $('dialog.fen'); if (!fen) return;
  var fTitel = $('.fen-kopf b', fen), fIc = $('.fen-kopf .weg-ic', fen), leib = $('.fen-leib', fen);
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function zeige(titel, icon) { fTitel.textContent = titel; fIc.innerHTML = icon || fIc.innerHTML; if (!fen.open) { if (fen.showModal) fen.showModal(); else fen.setAttribute('open', ''); } leib.scrollTop = 0; }
  function zu() { if (!fen.open) return; if (fen.close) fen.close(); else fen.removeAttribute('open'); }
  fen.addEventListener('close', function () { if (fen.open) return; lauf = null; melde({ zu: 1 }); });
  $('.fen-zu', fen).addEventListener('click', zu);
  fen.addEventListener('click', function (e) { if (e.target === fen) zu(); });
  var HAKEN = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  function iconVon(el) { var s = el && el.querySelector('.weg-ic svg'); return s ? s.outerHTML : null; }

  var WER = [['Vor- und Nachname', 'name', 'name', 'Maria Beispiel'], ['Geburtsdatum', 'geb', 'bday', '14.03.1968']];
  var FLUSS = {
    termin: { titel: 'Termin buchen', schritte: [
      { art: 'wahl', frage: 'Worum geht es?', was: 'Anlass', opt: [['Akute Beschwerden', 'Termin heute oder morgen'], ['Vorsorge und Check-up', 'zum Beispiel Gesundheits-Check'], ['Impfung', ''], ['Befund oder Medikamente besprechen', ''], ['Etwas anderes', '']] },
      { art: 'zeit', frage: 'Wann passt es Ihnen?', was: 'Wunschtermin' },
      { art: 'person', frage: 'Für wen ist der Termin?' }], danke: 'Ihr Terminwunsch ist bei uns.', dann: 'Sie bekommen eine Bestätigung per SMS oder Anruf.' },
    rezept: { titel: 'Rezept bestellen', schritte: [
      { art: 'wahl', frage: 'Was brauchen Sie?', was: 'Wunsch', opt: [['Folgerezept', 'für ein Medikament, das Sie schon nehmen'], ['Verordnung für Heilmittel', 'zum Beispiel Physiotherapie'], ['Hilfsmittel', 'zum Beispiel Kompressionsstrümpfe']] },
      { art: 'text', frage: 'Welches Medikament oder welche Verordnung?', was: 'Angabe', hinweis: 'Name und Stärke, wie auf der Packung', platz: 'z. B. Ramipril 5 mg, 100 Stück', muster: 'Ramipril 5 mg, 100 Stück' },
      { art: 'wahl', frage: 'Wie möchten Sie es bekommen?', was: 'Übergabe', opt: [['E-Rezept auf die Gesundheitskarte', 'in jeder Apotheke einlösbar'], ['Abholung in der Praxis', 'ab dem nächsten Werktag']] },
      { art: 'person', frage: 'Für wen ist das Rezept?' }], danke: 'Ihr Rezeptwunsch ist bei uns.', dann: 'Wir melden uns nur, wenn etwas unklar ist.' },
    ueberweisung: { titel: 'Überweisung anfragen', schritte: [
      { art: 'wahl', zwei: true, frage: 'Zu welcher Fachrichtung?', was: 'Fachrichtung', opt: [['Augenheilkunde', ''], ['Hautarzt', ''], ['Orthopädie', ''], ['Kardiologie', ''], ['Radiologie', ''], ['Eine andere', '']] },
      { art: 'text', frage: 'Worum geht es?', was: 'Anlass', hinweis: 'Ein Satz genügt', platz: 'z. B. jährliche Kontrolle', muster: 'Jährliche Kontrolle' },
      { art: 'person', frage: 'Für wen ist die Überweisung?' }], danke: 'Ihre Anfrage ist bei uns.', dann: 'Die Überweisung liegt ab dem nächsten Werktag an der Anmeldung bereit.' },
    rueckruf: { titel: 'Rückruf vereinbaren', schritte: [
      { art: 'wahl', frage: 'Worum geht es?', was: 'Anliegen', opt: [['Befund besprechen', ''], ['Frage zu Medikamenten', ''], ['Termin verschieben', ''], ['Etwas anderes', '']] },
      { art: 'wahl', frage: 'Wann erreichen wir Sie am besten?', was: 'Erreichbar', opt: [['Vormittags', '8 bis 12 Uhr'], ['Mittags', '12 bis 14 Uhr'], ['Nachmittags', '15 bis 18 Uhr']] },
      { art: 'person', frage: 'Wen dürfen wir anrufen?', tel: true }], danke: 'Wir rufen Sie zurück.', dann: 'In der Regel noch am selben oder am nächsten Werktag.' }
  };
  var lauf = null;   /* { f, nr, ant: [[was, wert]], icon } */

  function fort() { var n = lauf.f.schritte.length, h = '<p class="fort" aria-hidden="true">'; for (var i = 0; i < n; i++) h += '<i class="' + (i < lauf.nr ? 'war' : i === lauf.nr ? 'jetzt' : '') + '"></i>'; return h + '<span>Schritt ' + (lauf.nr + 1) + ' von ' + n + '</span></p>'; }
  function fuss(weiter) { return '<p class="fen-fuss">' + (lauf.nr > 0 ? '<button type="button" class="zurueck" data-zurueck>← Zurück</button>' : '<span></span>') + (weiter ? '<button type="button" class="knopf" data-weiter>' + weiter + '</button>' : '') + '</p>'; }
  function naechsteTage() { var aus = [], d = new Date(); while (aus.length < 5) { d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1); if (ZEITEN[d.getDay()]) aus.push(d); } return aus; }
  function zeitenAm(d) { var z = ZEITEN[d.getDay()], aus = []; z.forEach(function (b, i) { (i === 0 ? [.33, 1.67, 2.33, 3.5] : [.17, 1, 1.83, 2.67, 3.33]).forEach(function (x) { if (b[0] + x <= b[1] - .3) aus.push(uhr(b[0] + x)); }); }); return aus; }

  function male() {
    var s = lauf.f.schritte[lauf.nr], h = fort() + '<h4>' + esc(s.frage) + '</h4>';
    if (s.art === 'wahl') {
      h += '<div class="wahl' + (s.zwei ? ' zwei' : '') + '">' + s.opt.map(function (o) { return '<button type="button" data-wert="' + esc(o[0]) + '"><span>' + esc(o[0]) + (o[1] ? '<small>' + esc(o[1]) + '</small>' : '') + '</span><span aria-hidden="true">→</span></button>'; }).join('') + '</div>' + fuss('');
    } else if (s.art === 'zeit') {
      var tage = naechsteTage();
      h += '<div class="tage">' + tage.map(function (d, i) { return '<button type="button" data-tagnr="' + i + '" aria-pressed="' + (i === 0) + '">' + KURZ[d.getDay()] + '<b>' + d.getDate() + '.' + (d.getMonth() + 1) + '.</b></button>'; }).join('') + '</div><div class="uhr"></div>' + fuss('');
    } else if (s.art === 'text') {
      h += '<label class="feld"><span>' + esc(s.hinweis) + '</span><input type="text" data-eingabe placeholder="' + esc(s.platz) + '" autocomplete="off"></label>' + fuss('Weiter →');
    } else {
      h += WER.concat(s.tel ? [['Telefonnummer', 'tel', 'tel', '0151 2345678']] : []).map(function (w) { return '<label class="feld"><span>' + w[0] + '</span><input type="' + (w[1] === 'tel' ? 'tel' : 'text') + '" data-feld="' + w[0] + '" data-muster="' + w[3] + '" placeholder="' + w[3] + '" autocomplete="off"></label>'; }).join('')
        + '<p class="klein-hinweis">In dieser Beispielpraxis können Sie die Felder leer lassen. Es wird nichts verschickt.</p>' + fuss('Anfrage ansehen →');
    }
    leib.innerHTML = h; melde({ fluss: lauf.name, schritt: lauf.nr + 1, von: lauf.f.schritte.length });
    if (s.art === 'zeit') { var tg = naechsteTage(), uhrEl = $('.uhr', leib), wahlTag = function (i) { $$('.tage button', leib).forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); }); uhrEl.innerHTML = zeitenAm(tg[i]).map(function (z) { return '<button type="button" data-wert="' + TAG[tg[i].getDay()] + ', ' + tg[i].getDate() + '.' + (tg[i].getMonth() + 1) + '., ' + z + ' Uhr">' + z + '</button>'; }).join(''); };
      wahlTag(0); $$('.tage button', leib).forEach(function (b) { b.addEventListener('click', function () { wahlTag(+b.getAttribute('data-tagnr')); }); }); }
    var erstes = $('input, .wahl button, .uhr button', leib); if (erstes && s.art !== 'wahl' && s.art !== 'zeit') { try { erstes.focus({ preventScroll: true }); } catch (e) {} }
  }
  function weiter(wert) { var s = lauf.f.schritte[lauf.nr]; if (s.was) lauf.ant[lauf.nr] = [[s.was, wert]]; lauf.nr++; if (lauf.nr >= lauf.f.schritte.length) fertig(); else male(); }
  function fertig() {
    var d = new Date(), zeilen = [], zeit = 'heute, ' + uhr(d.getHours() + d.getMinutes() / 60) + ' Uhr'; lauf.ant.forEach(function (a) { (a || []).forEach(function (x) { zeilen.push(x); }); });
    melde({ fertig: lauf.name, titel: lauf.f.titel, zeilen: zeilen, zeit: zeit });
    leib.innerHTML = '<p class="fertig-ic">' + HAKEN + '</p><h4>' + esc(lauf.f.danke) + '</h4><p>' + esc(lauf.f.dann) + '</p>'
      + (ZETTEL ? '<div class="zettel"><p class="zettel-kopf"><span>So kommt es an der Anmeldung an</span><span>' + zeit + '</span></p><dl>' + zeilen.map(function (z) { return '<div><dt>' + esc(z[0]) + '</dt><dd>' + esc(z[1]) + '</dd></div>'; }).join('') + '</dl></div>'
        + '<p class="klein-hinweis"><b>Beispielpraxis:</b> Es wurde nichts verschickt. So vollständig käme die Anfrage in Ihrer Praxis an, ohne Rückfrage am Telefon.</p>'
        : '<p class="klein-hinweis"><b>Beispielpraxis:</b> Es wurde nichts verschickt. Neben dem Handy steht jetzt, was in der Praxis ankommt.</p>')
      + '<p class="fen-fuss"><span></span><button type="button" class="knopf" data-schliessen>Fertig</button></p>';
  }
  function starte(name, icon) { if (!FLUSS[name]) return; lauf = { name: name, f: FLUSS[name], nr: 0, ant: [] }; zeige(lauf.f.titel, icon); male(); }

  leib.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-schliessen')) return zu();
    if (b.hasAttribute('data-fluss')) return starte(b.getAttribute('data-fluss'), iconVon($('[data-fluss="' + b.getAttribute('data-fluss') + '"]')));
    if (!lauf) return;
    if (b.hasAttribute('data-zurueck')) { lauf.nr = Math.max(0, lauf.nr - 1); return male(); }
    if (b.hasAttribute('data-wert')) return weiter(b.getAttribute('data-wert'));
    if (b.hasAttribute('data-weiter')) {
      var s = lauf.f.schritte[lauf.nr];
      if (s.art === 'text') { var v = $('[data-eingabe]', leib).value.trim(); return weiter(v || s.muster + ' (Beispiel)'); }
      lauf.ant[lauf.nr] = $$('[data-feld]', leib).map(function (i) { return [i.getAttribute('data-feld'), i.value.trim() || i.getAttribute('data-muster') + ' (Beispiel)']; });
      lauf.nr++; fertig();
    }
  });
  leib.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.matches('input')) { e.preventDefault(); var w = $('[data-weiter]', leib); if (w) w.click(); } });

  /* Wege (Termin, Rezept ...) und Infos (Leistungen, Team, Hinweise) */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-fluss]'); if (a && !fen.contains(a)) { e.preventDefault(); return starte(a.getAttribute('data-fluss'), iconVon(a) || iconVon($('.weg[data-fluss="' + a.getAttribute('data-fluss') + '"]'))); }
    var i = e.target.closest('[data-info]'); if (i) { e.preventDefault(); var v = document.getElementById(i.getAttribute('data-info')); if (!v) return; lauf = null; melde({ info: 1 }); zeige(v.getAttribute('data-titel'), iconVon(i) || '<span class="punkte" aria-hidden="true"><i></i><i></i><i></i></span>'); leib.innerHTML = '<div class="fen-text">' + v.innerHTML + '</div>'; }
  });

  /* ---------- Im Handy-Rahmen: die Seite drumherum sagt, was zu sehen sein soll ---------- */
  if (RAHMEN) {
    addEventListener('message', function (e) {
      var d = e.data; if (e.origin !== location.origin || !d || !d.pdDemo) return;
      if (d.ruhe) return frei(false);
      if (d.tu !== 'zeige') return;
      setzeUrlaub(!!d.urlaub); setzeKlasse('pd-gross', !!d.gross); setzeKlasse('pd-kontrast', !!d.kontrast);
      if (hFeld) { hFeld.hidden = !d.hilfen; hKnopf.setAttribute('aria-expanded', !!d.hilfen); }
      if (d.fluss) return starte(d.fluss, iconVon($('.weg[data-fluss="' + d.fluss + '"]')));
      zu();
      var ziel = d.ort && document.getElementById(d.ort), y = ziel ? ziel.getBoundingClientRect().top + (window.pageYOffset || 0) - 64 : 0;
      try { window.scrollTo({ top: Math.max(0, y), behavior: H.classList.contains('pd-ruhig') ? 'auto' : 'smooth' }); } catch (f) { window.scrollTo(0, Math.max(0, y)); }
    });
    melde({ bereit: 1 });
  }
})();
