/* Ablauf „Anfrage und Termin“ der Beispielkanzlei Varnholt Thalberg (Cicero, 08.12.2026). Läuft an zwei Stellen mit demselben Skript:
   auf leonossendorf.de/kanzlei/ (links die Website der Kanzlei, rechts die E-Mail, die im Sekretariat ankommt) und in der Beispielkanzlei /kanzlei/demo/anfrage/.
   Zwei Wege: anwaltliche Anfrage und Notartermin. Jede Antwort bestimmt die nächsten Fragen und wird als Zeile in der E-Mail notiert.
   Termine: Kalender mit freien und schon vergebenen Zeiten. Alles läuft nur im Browser, gesendet wird nichts.
   Rechtsangaben (Fristen, Fundstellen) geprüft am 08.12.2026, Quellen: .lumen-bau/auftrag/kanzlei/quellen.txt
   Bewegung: nur kurze Übergänge nach einem Klick; mit „Bewegung aus“ (html.ruhig) steht alles still. */
(function () {
  'use strict';
  var html = document.documentElement;
  function still() { return html.classList.contains('ruhig'); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- Datum ---------- */
  var WT = ['So.', 'Mo.', 'Di.', 'Mi.', 'Do.', 'Fr.', 'Sa.'];
  function heute() { var d = new Date(); d.setHours(12, 0, 0, 0); return d; }
  function plus(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function zwei(n) { return (n < 10 ? '0' : '') + n; }
  function dat(d) { return WT[d.getDay()] + ' ' + zwei(d.getDate()) + '.' + zwei(d.getMonth() + 1) + '.' + d.getFullYear(); }
  function kurz(d) { return WT[d.getDay()] + ' ' + zwei(d.getDate()) + '.' + zwei(d.getMonth() + 1) + '.'; }
  /* Bundesweite gesetzliche Feiertage (in allen 16 Ländern): Neujahr, Karfreitag, Ostermontag, 1. Mai, Christi Himmelfahrt, Pfingstmontag, 3. Oktober, 25. und 26. Dezember.
     Regionale Feiertage (zum Beispiel Fronleichnam, Allerheiligen) kennt die Demo nicht. */
  function ostern(j) {
    var a = j % 19, b = Math.floor(j / 100), c = j % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30,
        i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
    return new Date(j, Math.floor(n / 31) - 1, (n % 31) + 1, 12);
  }
  var FEIER = {};
  function feiertag(d) {
    var j = d.getFullYear();
    if (!FEIER[j]) {
      var s = { '1.1': 1, '1.5': 1, '3.10': 1, '25.12': 1, '26.12': 1 }, o = ostern(j);
      [-2, 1, 39, 50].forEach(function (n) { var x = plus(o, n); s[x.getDate() + '.' + (x.getMonth() + 1)] = 1; });
      FEIER[j] = s;
    }
    return !!FEIER[j][d.getDate() + '.' + (d.getMonth() + 1)];
  }
  function frei(d) { return d.getDay() === 0 || d.getDay() === 6 || feiertag(d); }
  function werktag(d) { var x = new Date(d); while (frei(x)) x = plus(x, 1); return x; }
  function werktagZurueck(d) { var x = new Date(d); while (frei(x)) x = plus(x, -1); return x; }
  /* Tage, an denen die Beispielkanzlei Termine und Rückrufe anbietet: Werktage, aber nicht Heiligabend und Silvester */
  function sprechtag(d) { var x = werktag(d); while ((x.getMonth() === 11 && (x.getDate() === 24 || x.getDate() === 31)) || frei(x)) x = plus(x, 1); return x; }
  /* Rechnerisches Fristende: Tag des Ereignisses plus Frist (§ 187 Abs. 1, § 188 Abs. 2 BGB; beim Bußgeldbescheid § 43 StPO i. V. m. § 46 Abs. 1 OWiG, gleiches Ergebnis);
     fällt das Ende auf einen Samstag, Sonntag oder allgemeinen Feiertag, gilt der nächste Werktag (§ 193 BGB, § 222 Abs. 2 ZPO, § 43 Abs. 2 StPO). Berücksichtigt sind nur die bundesweiten Feiertage. */
  function fristende(zugang, tage) { return werktag(plus(zugang, tage)); }
  function tageBis(d) { return Math.round((d - heute()) / 864e5); }
  function iso(d) { return d.getFullYear() + '-' + zwei(d.getMonth() + 1) + '-' + zwei(d.getDate()); }
  function ausIso(s) { var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); if (!m) return null; var d = new Date(+m[1], +m[2] - 1, +m[3], 12); return isNaN(d) ? null : d; }
  function werktage(ab, n) { var l = [], d = sprechtag(ab); while (l.length < n) { l.push(d); d = sprechtag(plus(d, 1)); } return l; }

  /* Die Daten im Beispielblatt oben auf der Seite auf heute beziehen */
  /* Zugang: ein Werktag vor n Tagen; Klagefrist: daraus berechnet; Terminwunsch und Rückruf: nur Tage, an denen die Beispielkanzlei arbeitet.
     Dieselbe Rechnung steht in tools/seiten_kanzlei.py für den Stand ohne JavaScript. */
  $$('[data-kz-zugang]').forEach(function (el) { el.textContent = dat(werktagZurueck(plus(heute(), +el.getAttribute('data-kz-zugang')))); });
  $$('[data-kz-klagefrist]').forEach(function (el) { var p = el.getAttribute('data-kz-klagefrist').split(','); el.textContent = dat(fristende(werktagZurueck(plus(heute(), +p[0])), +p[1])); });
  $$('[data-kz-termin]').forEach(function (el) { el.textContent = dat(sprechtag(plus(heute(), +el.getAttribute('data-kz-termin')))); });
  $$('[data-kz-rueckruf]').forEach(function (el) { el.textContent = kurz(sprechtag(plus(heute(), +el.getAttribute('data-kz-rueckruf')))); });

  /* Schaustück „Barrierefrei“: Der Schalter steht auf Aus. Ein Klick vergrößert nur die Probezeile daneben, nicht die ganze Seite. */
  $$('[data-kz-schalter]').forEach(function (b) {
    b.addEventListener('click', function () { var an = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', an ? 'true' : 'false'); b.parentNode.classList.toggle('an', an); });
  });

  /* ---------- Handy-Rahmen, in dem die Beispielkanzlei läuft ----------
     Der iframe entsteht erst, wenn der Rahmen ins Bild kommt, und wird auf 390 px Handy-Breite umgerechnet. Das Bild darunter bleibt Platzhalter und Ersatz ohne JavaScript. */
  (function () {
    var rahmen = $$('.handy.live');
    if (!rahmen.length || !('IntersectionObserver' in window) || !('ResizeObserver' in window)) return;
    function baue(f) {
      var u = new URL(f.getAttribute('data-live'), location.href);
      if (html.classList.contains('ruhig')) u.searchParams.set('ruhig', '1');
      if (html.classList.contains('grosstext') || html.classList.contains('gross-schrift')) u.searchParams.set('gross', '1');
      if (html.classList.contains('kontrast')) u.searchParams.set('kontrast', '1');
      var r = document.createElement('div'); r.className = 'live-rahmen';
      r.innerHTML = '<div class="live-glas"><iframe title="Beispiel-Kanzlei zum Ausprobieren: ' + esc(f.getAttribute('data-titel') || '') + '"></iframe></div>';
      f.appendChild(r);
      var glas = r.firstChild, i = glas.firstChild;
      function mass() { var k = glas.clientWidth / 390; if (!k) return; i.style.width = '390px'; i.style.height = Math.round(glas.clientHeight / k) + 'px'; i.style.transform = 'scale(' + k + ')'; }
      new ResizeObserver(mass).observe(glas); mass();
      i.addEventListener('load', function () { f.classList.add('geladen'); });
      i.src = u.pathname + u.search + u.hash;
    }
    var nah = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { nah.unobserve(e.target); baue(e.target); } }); }, { rootMargin: '300px 0px' });
    rahmen.forEach(function (f) { nah.observe(f); });
  })();

  /* ---------- Impressum, Zeile für Zeile ---------- */
  var imp = $('[data-kz-impressum]');
  if (imp) {
    var zeilen = $$('.kz-imp-zeile', imp), norm = $('[data-kz-imp-norm]', imp), text = $('[data-kz-imp-text]', imp), rand = $('.kz-imp-rand', imp);
    var zeige = function (b) {
      zeilen.forEach(function (z) {
        var an = z === b; z.setAttribute('aria-pressed', an ? 'true' : 'false');
        var n = $('#kz-imp-' + z.getAttribute('data-kz-imp')); if (n) n.hidden = !an;
      });
      var note = $('#kz-imp-' + b.getAttribute('data-kz-imp'));
      if (note && norm && text) {
        rand.classList.remove('neu'); void rand.offsetWidth;
        norm.textContent = $('b', note).textContent; text.textContent = note.textContent.slice($('b', note).textContent.length);
        var raster = $('.kz-imp-raster', imp), y = Math.max(0, Math.min(b.offsetTop, raster.offsetHeight - rand.offsetHeight));
        rand.style.setProperty('--y', y + 'px'); rand.classList.add('neu');
      }
    };
    zeilen.forEach(function (z) {
      z.addEventListener('click', function () { zeige(z); });
      z.addEventListener('mouseenter', function () { if (matchMedia('(hover:hover)').matches) zeige(z); });
      z.addEventListener('focus', function () { zeige(z); });
    });
  }

  /* ---------- Die Demo ---------- */
  var demo = $('[data-kz-demo]');
  if (!demo) return;
  var buehne = $('[data-kz-schritt]', demo), akte = $('[data-kz-akte]', demo), leer = $('[data-kz-leer]', demo), status = $('[data-kz-status]', demo),
      akteFuss = $('[data-kz-akte-fuss]', demo), zaehler = $('[data-kz-zaehler]', demo), balken = $('[data-kz-balken]', demo), echo = $('[data-kz-echo]', demo),
      unter = $('[data-kz-unter]', demo), betreff = $('[data-kz-betreff]', demo), seite = $('.kz-seite', demo) || demo, anEl = $('[data-kz-an]', demo);

  /* Wer die Anfrage bekommt. Derselbe Stand steht in tools/seiten_kanzlei.py (KD_TEAM, KD_WER). */
  var PERSON = {
    p1: { n: 'Dr. Henrik Varnholt', r: 'Rechtsanwalt und Notar', b: 'person1-k' },
    p2: { n: 'Carla Thalberg', r: 'Fachanwältin für Arbeitsrecht', b: 'person2-k' },
    p3: { n: 'Jonas Evers', r: 'Rechtsanwalt für Familien- und Verkehrsrecht', b: 'person3-k' },
    sek: { n: 'Ines Brandt', r: 'Sekretariat. Ordnet Ihre Anfrage zu und meldet sich.', b: 'sek-k' }
  };

  var GEBIETE = [
    { w: 'arbeit', p: 'p2', t: 'Arbeit', u: 'Kündigung, Abmahnung, Aufhebungsvertrag, Lohn', dez: 'Arbeitsrecht', gegen: 'Arbeitgeber', bsp: 'Muster Logistik GmbH' },
    { w: 'miete', p: 'p1', t: 'Wohnung und Miete', u: 'Kündigung, Mieterhöhung, Nebenkosten, Mängel', dez: 'Mietrecht', gegen: 'Vermieter oder Hausverwaltung', bsp: 'Hausverwaltung Beispiel GmbH' },
    { w: 'familie', p: 'p3', t: 'Familie', u: 'Trennung, Scheidung, Unterhalt, Sorgerecht', dez: 'Familienrecht', gegen: 'andere beteiligte Person', bsp: 'M. Beispiel' },
    { w: 'erbe', p: 'p1', t: 'Erbe', u: 'Erbfall, Pflichtteil, Testament', dez: 'Erbrecht', gegen: 'weitere Beteiligte, zum Beispiel Miterben', bsp: 'Erbengemeinschaft Beispiel' },
    { w: 'verkehr', p: 'p3', t: 'Verkehr', u: 'Unfall, Bußgeldbescheid, Führerschein', dez: 'Verkehrsrecht', gegen: 'Unfallgegner oder dessen Versicherung', bsp: 'Beispiel Versicherung AG' },
    { w: 'anderes', p: 'sek', t: 'Etwas anderes', u: 'Oder noch unklar, wohin es gehört', dez: 'Zuordnung durch das Sekretariat', gegen: 'Gegenseite', bsp: 'Muster GmbH' }
  ];
  var ANLASS = {
    arbeit: [
      { w: 'kuendigung', t: 'Ich habe eine Kündigung erhalten', k: 'Kündigung erhalten', frist: { tage: 21, frage: 'Wann haben Sie die Kündigung erhalten?', was: 'Zugang', name: 'Klagefrist', norm: '§ 4 Satz 1 KSchG', schub: '§ 193 BGB, § 222 Abs. 2 ZPO', satz: 'Eine Klage gegen die Kündigung muss innerhalb von drei Wochen nach Zugang der schriftlichen Kündigung beim Arbeitsgericht eingehen (§ 4 Satz 1 KSchG).' },
        docs: ['Kündigungsschreiben', 'Arbeitsvertrag', 'Die letzten drei Gehaltsabrechnungen', 'Abmahnungen, falls vorhanden'] },
      { w: 'abmahnung', t: 'Ich habe eine Abmahnung erhalten', k: 'Abmahnung erhalten', docs: ['Abmahnung', 'Arbeitsvertrag', 'Schriftwechsel mit dem Arbeitgeber'] },
      { w: 'aufhebung', t: 'Mir wurde ein Aufhebungsvertrag angeboten', k: 'Aufhebungsvertrag angeboten', docs: ['Entwurf des Aufhebungsvertrags', 'Arbeitsvertrag', 'Die letzten drei Gehaltsabrechnungen'] },
      { w: 'lohn', t: 'Es geht um Lohn oder Zeugnis', k: 'Lohn oder Zeugnis', docs: ['Arbeitsvertrag', 'Gehaltsabrechnungen', 'Schriftwechsel mit dem Arbeitgeber'] },
      { w: 'sonst', t: 'Etwas anderes', k: 'Sonstiges', docs: ['Arbeitsvertrag', 'Schriftwechsel, soweit vorhanden'] }
    ],
    miete: [
      { w: 'kuendigung', t: 'Mir wurde die Wohnung gekündigt', k: 'Kündigung der Wohnung', docs: ['Kündigungsschreiben', 'Mietvertrag', 'Schriftwechsel mit dem Vermieter'] },
      { w: 'erhoehung', t: 'Die Miete soll erhöht werden', k: 'Mieterhöhung', docs: ['Schreiben zur Mieterhöhung', 'Mietvertrag', 'Frühere Mieterhöhungen, falls vorhanden'] },
      { w: 'nebenkosten', t: 'Die Nebenkostenabrechnung stimmt nicht', k: 'Nebenkostenabrechnung', docs: ['Nebenkostenabrechnung', 'Mietvertrag', 'Abrechnungen der Vorjahre'] },
      { w: 'maengel', t: 'Es gibt Mängel in der Wohnung', k: 'Mängel in der Wohnung', docs: ['Mietvertrag', 'Fotos der Mängel', 'Schreiben an den Vermieter'] },
      { w: 'sonst', t: 'Etwas anderes', k: 'Sonstiges', docs: ['Mietvertrag', 'Schriftwechsel, soweit vorhanden'] }
    ],
    familie: [
      { w: 'scheidung', t: 'Trennung oder Scheidung', docs: ['Heiratsurkunde', 'Ehevertrag, falls vorhanden', 'Einkommensnachweise der letzten zwölf Monate'] },
      { w: 'unterhalt', t: 'Unterhalt', docs: ['Einkommensnachweise der letzten zwölf Monate', 'Bisherige Vereinbarungen oder Beschlüsse zum Unterhalt'] },
      { w: 'sorge', t: 'Sorgerecht oder Umgang', docs: ['Geburtsurkunde des Kindes', 'Bisherige Vereinbarungen oder Beschlüsse'] },
      { w: 'sonst', t: 'Etwas anderes', k: 'Sonstiges', docs: ['Schriftwechsel, soweit vorhanden'] }
    ],
    erbe: [
      { w: 'erbfall', t: 'Ein Erbfall ist eingetreten', k: 'Erbfall eingetreten', frist: { tage: 42, frage: 'Seit wann wissen Sie, dass Sie Erbin oder Erbe sind?', was: 'Kenntnis', name: 'Ausschlagungsfrist', norm: '§ 1944 Abs. 1 und 2 BGB', schub: '§ 193 BGB', satz: 'Eine Erbschaft kann nur innerhalb von sechs Wochen ausgeschlagen werden. Die Frist beginnt, sobald der Erbe von dem Anfall und dem Grund der Berufung Kenntnis erlangt (§ 1944 Abs. 1 und 2 BGB).' },
        docs: ['Sterbeurkunde', 'Testament oder Erbvertrag, falls vorhanden', 'Schreiben des Nachlassgerichts', 'Überblick über Vermögen und Schulden'] },
      { w: 'pflichtteil', t: 'Es geht um den Pflichtteil', k: 'Pflichtteil', docs: ['Sterbeurkunde', 'Testament mit Eröffnungsprotokoll', 'Schriftwechsel mit den Erben'] },
      { w: 'gestalten', t: 'Ich möchte ein Testament oder einen Erbvertrag aufsetzen', k: 'Testament oder Erbvertrag gestalten', weiche: true, docs: ['Angaben zu Familie und Vermögen', 'Frühere Testamente, falls vorhanden'] },
      { w: 'sonst', t: 'Etwas anderes', k: 'Sonstiges', docs: ['Schriftwechsel, soweit vorhanden'] }
    ],
    verkehr: [
      { w: 'unfall', t: 'Ich hatte einen Unfall', k: 'Unfall', docs: ['Unfallbericht oder Mitteilung der Polizei', 'Fotos vom Unfallort und vom Schaden', 'Angaben zur Versicherung der Gegenseite', 'Kostenvoranschlag oder Gutachten, falls vorhanden'] },
      { w: 'bussgeld', t: 'Ich habe einen Bußgeldbescheid bekommen', k: 'Bußgeldbescheid', ohneGegner: true, frist: { tage: 14, frage: 'Wann wurde der Bescheid zugestellt?', was: 'Zustellung', name: 'Einspruchsfrist', norm: '§ 67 Abs. 1 Satz 1 OWiG', schub: '§ 43 Abs. 2 StPO, § 46 Abs. 1 OWiG', satz: 'Gegen den Bußgeldbescheid kann innerhalb von zwei Wochen nach Zustellung Einspruch eingelegt werden (§ 67 Abs. 1 Satz 1 OWiG).' },
        docs: ['Bußgeldbescheid mit dem Umschlag (Zustelldatum)', 'Anhörungsbogen, falls vorhanden'] },
      { w: 'fuehrerschein', t: 'Es geht um den Führerschein', k: 'Führerschein', ohneGegner: true, docs: ['Schreiben der Behörde', 'Führerschein'] },
      { w: 'sonst', t: 'Etwas anderes', k: 'Sonstiges', docs: ['Schriftwechsel, soweit vorhanden'] }
    ]
  };
  var VORGANG = [
    { w: 'immo', t: 'Haus, Wohnung oder Grundstück', u: 'Kaufvertrag, Grundschuld', name: 'Immobilienkauf' },
    { w: 'testament', t: 'Testament oder Erbvertrag', u: 'Den Nachlass regeln', name: 'Testament oder Erbvertrag' },
    { w: 'vorsorge', t: 'Vorsorgevollmacht', u: 'Auch mit Patientenverfügung', name: 'Vorsorgevollmacht' },
    { w: 'firma', t: 'Gründung und Handelsregister', u: 'GmbH, UG, Anmeldungen', name: 'Gesellschaftsrecht' },
    { w: 'beglaubigung', t: 'Beglaubigung', u: 'Unterschrift oder Abschrift', name: 'Beglaubigung' }
  ];

  /* Startweg: data-kz-start am Rahmen oder ?weg=notar in der Adresse (Beispielkanzlei: Knopf „Notartermin vorbereiten“) */
  var startWeg = demo.getAttribute('data-kz-start') || 'anwalt', startA = {}, startI = 0;
  /* Was der Link schon mitgibt, wird nicht noch einmal gefragt: ?gebiet=…, dazu ?anlass=…, oder ?weg=notar&vorgang=… */
  try {
    var q = new URLSearchParams(location.search), qg = q.get('gebiet'), qa = q.get('anlass'), qv = q.get('vorgang');
    if (q.get('weg') === 'notar') startWeg = 'notar';
    if (startWeg === 'notar') { if (qv && finde(VORGANG, qv)) { startA.vorgang = qv; startI = 1; } }
    else if (qg && finde(GEBIETE, qg)) {
      startA.gebiet = qg; startI = 1;
      if (qa && ANLASS[qg] && finde(ANLASS[qg], qa)) { startA.anlass = qa; startI = 2; }
    }
  } catch (e) {}
  var ZIEL = demo.getAttribute('data-kz-cta') || '';
  var z = { weg: startWeg, i: startI, a: startA, richtung: 1, fertig: false };
  function finde(liste, w) { for (var n = 0; n < liste.length; n++) if (liste[n].w === w) return liste[n]; return null; }
  function gebiet() { return finde(GEBIETE, z.a.gebiet); }
  function anlass() { return z.a.gebiet && ANLASS[z.a.gebiet] ? finde(ANLASS[z.a.gebiet], z.a.anlass) : null; }
  function vorgang() { return finde(VORGANG, z.a.vorgang); }
  function person() { if (z.weg === 'notar') return PERSON.p1; var g = gebiet(); return g ? PERSON[g.p] : null; }

  /* ---------- Schritte: Die Liste hängt von den bisherigen Antworten ab ---------- */
  function schritte() {
    var a = z.a, s = [];
    if (z.weg === 'anwalt') {
      s.push({ id: 'gebiet', typ: 'wahl', frage: 'Worum geht es?', hilfe: 'Eine grobe Einordnung genügt. Die Kanzlei ordnet die Anfrage dem passenden Dezernat zu.', opt: GEBIETE });
      if (!a.gebiet) return s;
      if (a.gebiet !== 'anderes') {
        s.push({ id: 'anlass', typ: 'wahl', frage: 'Was ist der Anlass?', opt: ANLASS[a.gebiet] });
        if (!a.anlass) return s;
      }
      var an = anlass();
      if (an && an.weiche) {
        s.push({ id: 'weiche', typ: 'weiche' });
        if (a.weiche !== 'anwalt') return s;
      }
      if (an && an.frist) s.push({ id: 'zugang', typ: 'datum', frist: an.frist });
      else s.push({ id: 'frist', typ: 'wahl', frage: 'Läuft bereits eine Frist?', hilfe: 'Zum Beispiel ein Schreiben mit einem Datum oder ein Termin bei Gericht.',
        opt: [{ w: 'bald', t: 'Ja, in den nächsten sieben Tagen' }, { w: 'spaeter', t: 'Ja, aber später' }, { w: 'nein', t: 'Nein' }, { w: 'unklar', t: 'Das weiß ich nicht' }] });
      if (!(an && an.ohneGegner)) s.push({ id: 'gegner', typ: 'text' });
      s.push({ id: 'rsv', typ: 'wahl', frage: 'Besteht eine Rechtsschutzversicherung?', hilfe: 'Dann kann die Kanzlei die Deckungsanfrage vorbereiten.',
        opt: [{ w: 'ja', t: 'Ja' }, { w: 'nein', t: 'Nein' }, { w: 'unklar', t: 'Das weiß ich nicht' }] });
      s.push({ id: 'docs', typ: 'liste', frage: 'Welche Unterlagen liegen Ihnen schon vor?', hilfe: 'Bitte nur ankreuzen. Hochgeladen wird hier nichts; die Kanzlei sagt Ihnen beim Rückruf, auf welchem Weg sie die Unterlagen erhält.' });
      s.push({ id: 'termin', typ: 'termin' });
    } else {
      s.push({ id: 'vorgang', typ: 'wahl', frage: 'Was möchten Sie beurkunden oder beglaubigen lassen?', hilfe: 'Je nach Vorgang fragt das Notariat andere Angaben ab.', opt: VORGANG });
      if (!a.vorgang) return s;
      if (a.vorgang === 'immo') {
        s.push({ id: 'objekt', typ: 'wahl', frage: 'Worum geht es?', opt: [{ w: 'haus', t: 'Haus mit Grundstück' }, { w: 'wohnung', t: 'Eigentumswohnung' }, { w: 'bauplatz', t: 'Unbebautes Grundstück' }] });
        s.push({ id: 'rolle', typ: 'wahl', frage: 'Auf welcher Seite stehen Sie?', opt: [{ w: 'kauf', t: 'Ich kaufe' }, { w: 'verkauf', t: 'Ich verkaufe' }] });
        if (a.rolle === 'kauf') s.push({ id: 'finanz', typ: 'wahl', frage: 'Wird der Kaufpreis über eine Bank finanziert?', hilfe: 'Dann kann die Grundschuld im selben Termin beurkundet werden.', opt: [{ w: 'ja', t: 'Ja, mit Darlehen' }, { w: 'nein', t: 'Nein' }] });
      } else if (a.vorgang === 'testament') {
        s.push({ id: 'art', typ: 'wahl', frage: 'Was soll errichtet werden?', opt: [{ w: 'einzel', t: 'Ein Testament für mich allein' }, { w: 'gemeinsam', t: 'Ein gemeinschaftliches Testament von Ehegatten' }, { w: 'erbvertrag', t: 'Ein Erbvertrag' }] });
        s.push({ id: 'frueher', typ: 'wahl', frage: 'Gibt es frühere Testamente oder Erbverträge?', opt: [{ w: 'ja', t: 'Ja' }, { w: 'nein', t: 'Nein' }] });
      } else if (a.vorgang === 'vorsorge') {
        s.push({ id: 'wer', typ: 'wahl', frage: 'Für wen ist die Vollmacht?', opt: [{ w: 'eine', t: 'Für mich' }, { w: 'zwei', t: 'Für uns beide (zwei Vollmachten)' }] });
        s.push({ id: 'ort', typ: 'wahl', frage: 'Wo soll der Termin stattfinden?', opt: [{ w: 'kanzlei', t: 'Im Notariat' }, { w: 'auswaerts', t: 'Zu Hause, im Krankenhaus oder im Pflegeheim' }] });
      } else if (a.vorgang === 'firma') {
        s.push({ id: 'was', typ: 'wahl', frage: 'Was steht an?', opt: [{ w: 'gmbh', t: 'Eine GmbH gründen' }, { w: 'ug', t: 'Eine UG (haftungsbeschränkt) gründen' }, { w: 'aenderung', t: 'Eine Änderung zum Handelsregister anmelden', u: 'Zum Beispiel Geschäftsführung oder Sitz' }] });
        if (a.was === 'gmbh' || a.was === 'ug') s.push({ id: 'form', typ: 'wahl', frage: 'Vor Ort oder per Video?', hilfe: 'Die Gründung einer GmbH oder UG kann auch im Online-Verfahren der Bundesnotarkammer beurkundet werden (§ 2 Abs. 3 GmbHG).', opt: [{ w: 'ort', t: 'Im Notariat' }, { w: 'online', t: 'Online per Videokommunikation' }] });
      } else if (a.vorgang === 'beglaubigung') {
        s.push({ id: 'bwas', typ: 'wahl', frage: 'Was soll beglaubigt werden?', opt: [{ w: 'unterschrift', t: 'Eine Unterschrift unter einem Dokument' }, { w: 'abschrift', t: 'Die Abschrift (Kopie) einer Urkunde' }] });
        if (a.bwas === 'unterschrift') s.push({ id: 'personen', typ: 'wahl', frage: 'Wie viele Personen unterschreiben?', opt: [{ w: '1', t: 'Eine Person' }, { w: '2', t: 'Zwei Personen' }, { w: '3', t: 'Drei oder mehr' }] });
      }
      if (!(a.vorgang === 'beglaubigung' && a.bwas === 'abschrift'))
        s.push({ id: 'sprache', typ: 'wahl', frage: 'Verstehen alle Beteiligten Deutsch?', hilfe: 'Wer nicht hinreichend Deutsch versteht, bekommt die Niederschrift im Termin übersetzt (§ 16 BeurkG). Das Notariat plant dann einen Dolmetscher ein.', opt: [{ w: 'ja', t: 'Ja' }, { w: 'nein', t: 'Nein, eine Übersetzung wird gebraucht' }] });
      s.push({ id: 'docs', typ: 'liste', frage: 'Das bringen Sie mit', hilfe: 'Bitte ankreuzen, was schon bereitliegt. Die Liste richtet sich nach Ihren Antworten.' });
      s.push({ id: 'termin', typ: 'termin' });
    }
    return s;
  }

  /* Unterlagen je nach Antworten */
  function unterlagen() {
    var a = z.a, l = [];
    if (z.weg === 'anwalt') { var an = anlass(); return an ? an.docs : ['Schriftwechsel, soweit vorhanden', 'Verträge oder Bescheide, um die es geht']; }
    var ausweis = 'Gültiger Personalausweis oder Reisepass';
    if (a.vorgang === 'immo') {
      l = [ausweis, 'Steuerliche Identifikationsnummer', 'Anschrift des Objekts, Grundbuchblatt falls bekannt'];
      if (a.objekt === 'wohnung') l.push('Teilungserklärung und Name der Hausverwaltung');
      if (a.rolle === 'verkauf') l.push('Angaben zu eingetragenen Grundschulden (Bank, Darlehensnummer)', 'Bankverbindung für den Kaufpreis');
      else { l.push('Kaufpreis und gewünschter Tag der Übergabe'); if (a.finanz === 'ja') l.push('Unterlagen der Bank zur Grundschuld'); }
    } else if (a.vorgang === 'testament') {
      l = [ausweis, 'Angaben zu Familienstand und Kindern', 'Namen und Geburtsdaten der Personen, die bedacht werden sollen', 'Grober Überblick über das Vermögen'];
      if (a.art !== 'einzel') l[0] = 'Gültige Ausweise beider Beteiligter';
      if (a.frueher === 'ja') l.push('Frühere Testamente und Erbverträge');
    } else if (a.vorgang === 'vorsorge') {
      l = [a.wer === 'zwei' ? 'Gültige Ausweise beider Vollmachtgeber' : ausweis, 'Name, Geburtsdatum und Anschrift der bevollmächtigten Personen', 'Vorhandene Patientenverfügung, falls sie einbezogen werden soll'];
      if (a.ort === 'auswaerts') l.push('Anschrift für den auswärtigen Termin, gegebenenfalls Station und Zimmer');
    } else if (a.vorgang === 'firma') {
      if (a.was === 'aenderung') l = ['Ausweise der Personen, die unterschreiben', 'Firma und Registernummer der Gesellschaft', 'Der gefasste Beschluss, falls schon vorhanden'];
      else {
        l = ['Ausweise aller Gesellschafterinnen und Gesellschafter', 'Gewünschte Firma, Sitz und Gegenstand des Unternehmens', 'Höhe des Stammkapitals und Verteilung der Anteile', 'Name der Geschäftsführung'];
        if (a.form === 'online') l[0] = 'Ausweise mit Online-Ausweisfunktion (eID) samt PIN, dazu ein Smartphone mit der Notar-App';
      }
    } else if (a.vorgang === 'beglaubigung') {
      l = a.bwas === 'abschrift' ? ['Die Urkunde im Original'] : [a.personen && a.personen !== '1' ? 'Gültige Ausweise aller Unterzeichnenden' : ausweis, 'Das Dokument, noch nicht unterschrieben'];
    }
    return l;
  }

  /* Kalender je nach Antworten: drei Tage, an denen die Beispielkanzlei arbeitet, mit freien und schon vergebenen Zeiten.
     Das Muster der vergebenen Zeiten ist fest, damit die Demo bei jedem Aufruf gleich aussieht. */
  function fenster() {
    var a = z.a, f = frist(), tage, zeiten, belegt, eilig = !!(f && f.eilig), erster = true;
    if (z.weg === 'anwalt') {
      if ((a.terminart || 'rueckruf') === 'rueckruf') { tage = werktage(plus(heute(), 1), 3); zeiten = ['9 bis 11 Uhr', '11 bis 13 Uhr', '14 bis 16 Uhr', '16 bis 18 Uhr']; belegt = ['0100', '0010', '1000']; }
      else { tage = werktage(plus(heute(), eilig ? 1 : 2), 3); zeiten = ['9:00 Uhr', '10:30 Uhr', '14:00 Uhr', '15:30 Uhr', '17:00 Uhr']; belegt = ['10100', '01001', '00010']; }
    } else {
      eilig = false;
      tage = werktage(plus(heute(), a.vorgang === 'immo' ? 17 : a.vorgang === 'beglaubigung' ? 1 : 6), 3);
      if (a.vorgang === 'beglaubigung') { zeiten = ['8:30 Uhr', '12:15 Uhr', '16:45 Uhr']; belegt = ['010', '001', '100']; }
      else { zeiten = ['9:00 Uhr', '10:00 Uhr', '14:30 Uhr', '16:00 Uhr']; belegt = ['0100', '1001', '0010']; }
    }
    return tage.map(function (d, n) {
      return { tag: d, slots: zeiten.map(function (zt, m) {
        var weg = belegt[n].charAt(m) === '1', vor = eilig && !weg && erster; if (!weg) erster = false;
        return { w: iso(d) + ' ' + zt, tag: d, zeit: zt, t: kurz(d) + ', ' + zt, belegt: weg, bevorzugt: vor };
      }) };
    });
  }
  function alleSlots() { var l = []; fenster().forEach(function (t) { t.slots.forEach(function (x) { if (!x.belegt) l.push(x); }); }); return l; }

  /* Die Frist, wie sie sich aus den Antworten ergibt */
  function frist() {
    var a = z.a, an = anlass();
    if (z.weg !== 'anwalt') return null;
    if (an && an.frist && a.zugang) {
      var zu = ausIso(a.zugang); if (!zu) return null;
      var roh = plus(zu, an.frist.tage), ende = werktag(roh), rest = tageBis(ende);
      /* roh: der letzte Tag der Frist nach dem Kalender; verschoben: er fiel auf Samstag, Sonntag oder Feiertag, das Ende liegt deshalb auf dem nächsten Werktag */
      return { zugang: zu, roh: roh, ende: ende, verschoben: iso(roh) !== iso(ende), rest: rest, spec: an.frist, eilig: rest <= 10, vorbei: rest < 0 };
    }
    if (a.frist === 'bald') return { eilig: true, frei: 'laut Anfrage in den nächsten sieben Tagen' };
    if (a.frist === 'spaeter') return { eilig: false, frei: 'ja, aber nicht in den nächsten sieben Tagen' };
    if (a.frist === 'unklar') return { eilig: false, frei: 'unklar, im Rückruf klären' };
    if (a.frist === 'nein') return { eilig: false, frei: 'keine' };
    return null;
  }

  /* ---------- Eingang im Sekretariat: Zeilen aus den Antworten ---------- */
  function eingang() {
    var a = z.a, r = [], g, an, f, v;
    function zeile(k, wert, zusatz, marke) { r.push({ k: k, v: wert, z: zusatz || '', m: marke || '' }); }
    if (z.weg === 'anwalt') {
      g = gebiet(); an = anlass(); f = frist();
      if (g) zeile('Dezernat', g.dez, g.w === 'anderes' ? '' : 'automatisch zugeordnet · ' + PERSON[g.p].n);
      if (an) zeile('Anlass', an.k || an.t);
      if (a.weiche === 'anwalt') zeile('Hinweis', 'erst anwaltliche Beratung gewünscht', 'Beurkundung später im Notariat');
      if (f && f.spec) {
        zeile(f.spec.was, dat(f.zugang));
        zeile(f.spec.name, dat(f.ende), f.spec.norm + ', rechnerisch' + (f.verschoben ? ' · verschoben von ' + kurz(f.roh) + ' (' + f.spec.schub + ')' : '') + (f.vorbei ? ' · bereits abgelaufen' : ' · noch ' + f.rest + (f.rest === 1 ? ' Tag' : ' Tage')), f.vorbei ? 'abgelaufen' : f.eilig ? 'eilig' : 'Frist läuft');
      } else if (f && f.frei) zeile('Frist', f.frei, '', f.eilig ? 'eilig' : '');
      if (a.gegner !== undefined) zeile('Gegenseite', a.gegner || 'noch nicht bekannt', a.gegner ? 'Kollisionsprüfung offen' : 'im Rückruf erfragen');
      if (a.rsv) zeile('Rechtsschutz', a.rsv === 'ja' ? 'ja' : a.rsv === 'nein' ? 'nein' : 'unklar', a.rsv === 'ja' ? 'Deckungsanfrage vorbereiten' : a.rsv === 'nein' ? 'Kosten der Erstberatung vorab nennen' : '');
    } else {
      v = vorgang();
      if (v) zeile('Vorgang', v.name);
      if (a.vorgang === 'immo') {
        if (a.objekt) zeile('Objekt', { haus: 'Haus mit Grundstück', wohnung: 'Eigentumswohnung', bauplatz: 'Unbebautes Grundstück' }[a.objekt], a.objekt === 'wohnung' ? 'Teilungserklärung anfordern' : '');
        if (a.rolle) zeile('Anfrage von', a.rolle === 'kauf' ? 'Käuferseite' : 'Verkäuferseite', a.rolle === 'verkauf' ? 'Löschung eingetragener Grundschulden klären' : '');
        if (a.finanz) zeile('Finanzierung', a.finanz === 'ja' ? 'mit Darlehen' : 'ohne Darlehen', a.finanz === 'ja' ? 'Grundschuld im selben Termin' : '');
      } else if (a.vorgang === 'testament') {
        if (a.art) zeile('Art', { einzel: 'Einzeltestament', gemeinsam: 'Gemeinschaftliches Testament', erbvertrag: 'Erbvertrag' }[a.art], a.art === 'einzel' ? '' : 'beide Beteiligte im Termin');
        if (a.frueher) zeile('Frühere Verfügungen', a.frueher === 'ja' ? 'vorhanden' : 'keine', a.frueher === 'ja' ? 'zum Termin mitbringen lassen' : '');
      } else if (a.vorgang === 'vorsorge') {
        if (a.wer) zeile('Umfang', a.wer === 'zwei' ? 'zwei Vollmachten' : 'eine Vollmacht');
        if (a.ort) zeile('Ort', a.ort === 'auswaerts' ? 'auswärtiger Termin' : 'im Notariat', a.ort === 'auswaerts' ? 'Anschrift und Erreichbarkeit erfragen' : '', a.ort === 'auswaerts' ? 'auswärts' : '');
      } else if (a.vorgang === 'firma') {
        if (a.was) zeile('Gegenstand', { gmbh: 'Gründung einer GmbH', ug: 'Gründung einer UG (haftungsbeschränkt)', aenderung: 'Anmeldung einer Änderung' }[a.was]);
        if (a.form) zeile('Form', a.form === 'online' ? 'Online-Verfahren per Video' : 'Präsenztermin', a.form === 'online' ? 'Ausweise mit eID nötig' : '', a.form === 'online' ? 'online' : '');
      } else if (a.vorgang === 'beglaubigung') {
        if (a.bwas) zeile('Gegenstand', a.bwas === 'abschrift' ? 'Abschrift einer Urkunde' : 'Unterschrift', a.bwas === 'abschrift' ? '' : 'Unterschrift erst im Termin');
        if (a.personen) zeile('Personen', a.personen === '3' ? 'drei oder mehr' : a.personen === '2' ? 'zwei' : 'eine');
      }
      if (a.sprache) zeile('Sprache', a.sprache === 'ja' ? 'alle verstehen Deutsch' : 'Übersetzung nötig', a.sprache === 'nein' ? 'für den Termin einplanen' : '', a.sprache === 'nein' ? 'Dolmetscher' : '');
    }
    if (a.docs) {
      var alle = unterlagen(), da = a.docs.filter(function (n) { return n < alle.length; });
      zeile('Unterlagen', da.length + ' von ' + alle.length + ' liegen vor', da.length < alle.length ? 'fehlt: ' + alle.filter(function (_, n) { return da.indexOf(n) < 0; }).map(function (x) { return x.replace(/, (falls|soweit|gegebenenfalls|dazu|noch|um die|Grundbuchblatt)\b.*$/, '').replace(/ \(.*$/, ''); }).join('; ') : 'vollständig');
    }
    if (a.termin) {
      var art = z.weg === 'anwalt' ? { rueckruf: 'Rückruf', kanzlei: 'Termin in der Kanzlei', video: 'Videotermin' }[a.terminart || 'rueckruf'] : 'Termin';
      zeile(art, a.termin.t, (z.weg === 'anwalt' ? 'im Kalender der Kanzlei eingetragen' : 'im Kalender vorgemerkt') + (a.termin.bevorzugt ? ' · bevorzugt, weil eine Frist läuft' : ''));
      if (z.weg === 'notar' && a.vorgang === 'immo') zeile('Vertragstext', 'spätestens ' + dat(werktagZurueck(plus(a.termin.tag, -14))), 'zwei Wochen vor dem Termin an die Beteiligten');
      zeile('Kontakt', a.name, [a.telefon, a.email].filter(Boolean).join(' · '));
    }
    return r;
  }

  var alteZeilen = {}, eingangStand = null;
  function zeichneEingang() {
    var r = eingang(), neu = {}, letzte = null, f = frist();
    if (!akte) return;
    /* Unverändert (zum Beispiel beim zweiten Aufruf nach dem Schrittwechsel): stehen lassen, damit Markierung und Notiz nicht abbrechen */
    var ganz = JSON.stringify(r) + '|' + z.fertig + '|' + z.weg;
    if (ganz === eingangStand) return;
    eingangStand = ganz;
    akte.innerHTML = r.map(function (x) {
      var sig = x.v + '|' + x.z + '|' + x.m; neu[x.k] = sig;
      var frisch = alteZeilen[x.k] !== sig; if (frisch) letzte = x;
      return '<div class="kz-az' + (frisch ? ' neu' : '') + (x.m ? ' hat-marke' : '') + '"><dt>' + esc(x.k) + '</dt><dd>' + esc(x.v) + (x.m ? ' <b class="kz-marke kz-m-' + esc(x.m.replace(/[^a-zäöü]/gi, '').toLowerCase()) + '">' + esc(x.m) + '</b>' : '') + (x.z ? '<small>' + esc(x.z) + '</small>' : '') + '</dd></div>';
    }).join('');
    alteZeilen = neu;
    if (leer) leer.hidden = r.length > 0;
    if (akteFuss) akteFuss.hidden = !z.fertig;
    if (betreff) { var g0 = gebiet(), v0 = vorgang(); betreff.textContent = z.weg === 'anwalt' ? 'Neue Anfrage' + (g0 ? ' · ' + g0.dez : '') : 'Notartermin' + (v0 ? ' · ' + v0.name : ''); }
    var eilig = !!(f && (f.eilig || f.vorbei));
    if (status) {
      status.textContent = !r.length ? 'noch leer' : z.fertig ? (eilig ? 'eilig' : 'vollständig') : (eilig ? 'eilig' : 'entsteht gerade');
      status.className = 'kz-akte-status' + (eilig ? ' eilig' : '') + (z.fertig ? ' fertig' : '');
    }
    demo.classList.toggle('kz-eilt', eilig);
    if (echo) {
      echo.textContent = letzte && !z.fertig ? 'In der E-Mail an die Kanzlei: ' + letzte.k + ' · ' + letzte.v + (letzte.m ? ' (' + letzte.m + ')' : '') : '';
      echo.classList.remove('neu'); void echo.offsetWidth; if (letzte) echo.classList.add('neu');
    }
  }

  /* ---------- Ansprechperson über dem Ablauf: Foto, Name, Rolle ---------- */
  var anStand = null;
  function zeichnePerson() {
    if (!anEl) return;
    var p = person(), g = gebiet(), sig = p ? z.weg + '|' + p.n + '|' + (g ? g.w : '') : '';
    if (sig === anStand) return;
    anStand = sig;
    if (!p) { anEl.hidden = true; anEl.innerHTML = ''; return; }
    var zeile = z.weg === 'notar' ? 'Ihren Termin im Notariat führt' : p === PERSON.sek ? 'Ihre Anfrage geht zuerst an' : 'Ihre Anfrage im ' + g.dez + ' geht an';
    anEl.innerHTML = (p.b ? '<img src="/kanzlei/demo/img/' + p.b + '.webp" alt="" width="320" height="400">' : '<span class="kz-an-vt" aria-hidden="true">VT</span>')
      + '<p><small>' + esc(zeile) + '</small><b>' + esc(p.n) + '</b><span>' + esc(p.r) + '</span></p>';
    anEl.hidden = false;
    anEl.classList.remove('neu'); void anEl.offsetWidth; anEl.classList.add('neu');
  }

  /* ---------- Schritte zeichnen ---------- */
  function optionen(s) {
    var wert = z.a[s.id];
    return '<div class="kz-opts" role="group" aria-labelledby="kz-frage">' + s.opt.map(function (o) {
      return '<button type="button" class="kz-opt" data-wahl="' + esc(o.w) + '" aria-pressed="' + (wert === o.w ? 'true' : 'false') + '"><span><b>' + esc(o.t) + '</b>' + (o.u ? '<small>' + esc(o.u) + '</small>' : '') + '</span><i aria-hidden="true">→</i></button>';
    }).join('') + '</div>';
  }
  function kopf(frage, hilfe) { return '<h3 class="kz-frage" id="kz-frage" tabindex="-1">' + esc(frage) + '</h3>' + (hilfe ? '<p class="kz-hilfe">' + esc(hilfe) + '</p>' : ''); }
  function weiter(text, aus) { return '<div class="kz-weiter"><button type="button" class="knopf" data-weiter' + (aus ? ' disabled' : '') + '>' + esc(text || 'Weiter') + ' <span class="pfeil" aria-hidden="true">→</span></button></div>'; }

  function fristKasten() {
    var f = frist(); if (!f || !f.spec) return '';
    var kopfzeile = f.vorbei ? 'Die Frist ist rechnerisch am ' + dat(f.ende) + ' abgelaufen.' : 'Rechnerisches Fristende: ' + dat(f.ende) + (f.rest === 0 ? ' (heute)' : ', also in ' + f.rest + (f.rest === 1 ? ' Tag' : ' Tagen')) + '.';
    var folge = f.vorbei ? 'Bitte rufen Sie die Kanzlei noch heute an. Ob die Frist tatsächlich versäumt ist, prüft die Kanzlei.' : f.eilig ? 'Ihre Anfrage wird als eilig markiert. Die Kanzlei meldet sich bevorzugt.' : 'Die Kanzlei sieht die Frist auf einen Blick.';
    /* Fiel der letzte Tag der Frist auf Samstag, Sonntag oder Feiertag, sagt der Kasten das dazu, damit das spätere Datum nachvollziehbar ist */
    var schub = f.verschoben ? '<p>' + esc('Der letzte Tag der Frist fiele auf ' + (feiertag(f.roh) ? 'einen Feiertag' : f.roh.getDay() === 6 ? 'einen Samstag' : 'einen Sonntag') + ' (' + dat(f.roh) + '). Die Frist endet deshalb erst mit Ablauf des nächsten Werktags (' + f.spec.schub + ').') + '</p>' : '';
    return '<div class="kz-frist' + (f.eilig || f.vorbei ? ' eilig' : '') + '" role="status"><b>' + esc(kopfzeile) + '</b><p>' + esc(f.spec.satz) + '</p>' + schub + '<p>' + esc(folge) + '</p><small>Regionale Feiertage sind nicht berücksichtigt. Maßgeblich ist die Prüfung durch die Kanzlei.</small></div>';
  }

  function zeichneSchritt() {
    var s = schritte(), a = z.a, h = '', schritt;
    if (z.fertig) { buehne.innerHTML = fertig(); return; }
    if (z.i > s.length - 1) z.i = s.length - 1;
    schritt = s[z.i];
    if (schritt.typ === 'wahl') h = kopf(schritt.frage, schritt.hilfe) + optionen(schritt);
    else if (schritt.typ === 'weiche') {
      h = kopf('Dafür gibt es in dieser Kanzlei zwei Wege.', 'Ein Testament kann zur Niederschrift eines Notars errichtet werden (§ 2232 BGB). Ein Erbvertrag muss notariell beurkundet werden (§ 2276 Abs. 1 BGB).')
        + '<div class="kz-opts"><button type="button" class="kz-opt" data-weiche="notar"><span><b>Direkt den Termin im Notariat vorbereiten</b><small>Mit Checkliste und Terminwunsch</small></span><i aria-hidden="true">→</i></button>'
        + '<button type="button" class="kz-opt" data-weiche="anwalt" aria-pressed="' + (a.weiche === 'anwalt' ? 'true' : 'false') + '"><span><b>Erst anwaltlich beraten lassen</b><small>Zum Beispiel bei mehreren Erben oder einem Unternehmen</small></span><i aria-hidden="true">→</i></button></div>';
    } else if (schritt.typ === 'datum') {
      var t = heute(), schnell = [[0, 'Heute'], [-1, 'Gestern'], [-3, 'Vor drei Tagen'], [-7, 'Vor einer Woche'], [-14, 'Vor zwei Wochen']];
      h = kopf(schritt.frist.frage, 'Das Datum entscheidet, wie schnell die Kanzlei reagieren muss.') + '<div class="kz-chips" role="group" aria-label="Datum wählen">'
        + schnell.map(function (x) { var w = iso(plus(t, x[0])); return '<button type="button" class="kz-chip" data-datum="' + w + '" aria-pressed="' + (a.zugang === w ? 'true' : 'false') + '">' + x[1] + '<small>' + kurz(plus(t, x[0])) + '</small></button>'; }).join('')
        + '</div><label class="kz-feld kz-feld-datum"><span>Oder ein anderes Datum</span><input type="date" data-datum-feld max="' + iso(t) + '" value="' + esc(a.zugang || '') + '"></label>'
        + '<div data-frist-kasten>' + fristKasten() + '</div>' + weiter('Weiter', !a.zugang);
    } else if (schritt.typ === 'text') {
      var g = gebiet() || GEBIETE[5];
      h = kopf('Wer ist die Gegenseite?', 'Die Kanzlei prüft vor dem ersten Gespräch, ob ein Interessenwiderstreit besteht, etwa weil sie in derselben Sache schon die Gegenseite beraten oder vertreten hat (§ 43a Abs. 4 BRAO, § 3 BORA).')
        + '<label class="kz-feld"><span>' + esc(g.gegen.charAt(0).toUpperCase() + g.gegen.slice(1)) + '</span><input type="text" data-gegner autocomplete="off" value="' + esc(a.gegner || '') + '"></label>'
        + '<p class="kz-bsp-zeile"><button type="button" class="kz-link" data-beispiel="' + esc(g.bsp) + '">Beispiel einsetzen</button></p>'
        + '<div class="kz-weiter"><button type="button" class="knopf" data-weiter>Weiter <span class="pfeil" aria-hidden="true">→</span></button><button type="button" class="kz-link" data-ohne>Noch nicht bekannt</button></div>';
    } else if (schritt.typ === 'liste') {
      var l = unterlagen(), da = a.docs || [];
      h = kopf(schritt.frage, schritt.hilfe) + '<ul class="kz-check">' + l.map(function (x, n) {
        return '<li><label><input type="checkbox" data-doc="' + n + '"' + (da.indexOf(n) >= 0 ? ' checked' : '') + '><span>' + esc(x) + '</span></label></li>';
      }).join('') + '</ul>' + (z.weg === 'notar' && a.vorgang === 'beglaubigung' && a.bwas !== 'abschrift' ? '<p class="kz-notiz">Die Unterschrift wird vor dem Notar geleistet oder anerkannt (§ 40 Abs. 1 BeurkG). Bitte unterschreiben Sie deshalb erst im Termin.</p>' : '')
        + (z.weg === 'notar' && a.vorgang === 'immo' ? '<p class="kz-notiz">Den Grundbuchauszug fordert das Notariat selbst an.</p>' : '') + weiter('Weiter');
    } else if (schritt.typ === 'termin') {
      var kal = fenster(), anw = z.weg === 'anwalt', art = a.terminart || 'rueckruf';
      if (z.wahlSlot && !alleSlots().some(function (x) { return x.w === z.wahlSlot.w; })) z.wahlSlot = null;
      var gew = z.wahlSlot ? z.wahlSlot.w : '';
      var hinweis = anw ? '' : (a.vorgang === 'immo' ? 'Beim Grundstückskauf soll das Notariat einem Verbraucher den beabsichtigten Vertragstext im Regelfall zwei Wochen vor der Beurkundung zur Verfügung stellen (§ 17 Abs. 2a Satz 2 Nr. 2 und Satz 3 BeurkG). Die freien Termine beginnen deshalb erst danach.' : a.vorgang === 'beglaubigung' ? 'Eine Beglaubigung dauert meist nur wenige Minuten. Dafür gibt es kurze Termine.' : 'Vor dem Termin erhalten Sie den Entwurf zur Durchsicht.');
      h = kopf(anw ? 'Wählen Sie Ihren Termin.' : 'Wählen Sie Ihren Termin im Notariat.', hinweis)
        + (anw ? '<div class="kz-seg" role="group" aria-label="Art des Termins">' + [['rueckruf', 'Rückruf'], ['kanzlei', 'In der Kanzlei'], ['video', 'Per Video']].map(function (x) { return '<button type="button" data-art="' + x[0] + '" aria-pressed="' + (art === x[0] ? 'true' : 'false') + '">' + x[1] + '</button>'; }).join('') + '</div>' : '')
        + '<div class="kz-kal"><p class="kz-kal-kopf"><i aria-hidden="true"></i><b>Freie Termine</b> direkt aus dem Kalender der Kanzlei</p><div class="kz-kal-tage" role="group" aria-label="Freie Termine">'
        + kal.map(function (t) {
          return '<div class="kz-tag"><p><b>' + WT[t.tag.getDay()] + '</b> ' + zwei(t.tag.getDate()) + '.' + zwei(t.tag.getMonth() + 1) + '.</p>' + t.slots.map(function (x) {
            return x.belegt ? '<button type="button" class="kz-slot belegt" disabled aria-label="' + esc(x.t) + ', schon vergeben"><s>' + esc(x.zeit.replace(' bis ', '–')) + '</s><small>vergeben</small></button>'
              : '<button type="button" class="kz-slot" data-slot="' + esc(x.w) + '" aria-label="' + esc(x.t) + (x.bevorzugt ? ', vorgezogen, weil eine Frist läuft' : '') + '" aria-pressed="' + (gew === x.w ? 'true' : 'false') + '">' + esc(x.zeit.replace(' bis ', '–')) + (x.bevorzugt ? '<small>vorgezogen</small>' : '') + '</button>';
          }).join('') + '</div>';
        }).join('') + '</div><p class="kz-kal-fuss">Was gebucht ist, steht sofort im Kalender der Kanzlei und ist für andere vergeben.</p></div>'
        + '<div class="kz-felder"><label class="kz-feld"><span>Name</span><input type="text" data-name autocomplete="off" value="' + esc(a.name || '') + '"></label><label class="kz-feld"><span>Telefon</span><input type="tel" data-telefon autocomplete="off" value="' + esc(a.telefon || '') + '"></label>'
        + '<label class="kz-feld kz-feld-breit"><span>E-Mail <small>für die Bestätigung</small></span><input type="email" data-email autocomplete="off" value="' + esc(a.email || '') + '"></label></div>'
        + '<p class="kz-bsp-zeile"><button type="button" class="kz-link" data-person>Beispiel einsetzen</button></p><p class="kz-fehler" data-fehler role="alert"></p>'
        + weiter(anw ? 'Termin buchen' : 'Termin vormerken');
    }
    buehne.innerHTML = h + (z.i > 0 ? '<button type="button" class="kz-zurueck" data-zurueck><span aria-hidden="true">←</span> Zurück</button>' : '');
  }

  function fertig() {
    var a = z.a, anw = z.weg === 'anwalt', f = frist(), v = vorgang(), l = unterlagen(), fehlt = l.filter(function (_, n) { return (a.docs || []).indexOf(n) < 0; });
    var h = '<h3 class="kz-frage" id="kz-frage" tabindex="-1">' + (anw ? ((a.terminart || 'rueckruf') === 'rueckruf' ? 'Ihr Rückruf ist eingetragen.' : 'Ihr Termin ist gebucht.') : 'Ihr Termin ist vorgemerkt.') + '</h3>';
    if (anw) {
      var art = { rueckruf: 'Die Kanzlei ruft Sie an', kanzlei: 'Termin in der Kanzlei', video: 'Videotermin' }[a.terminart || 'rueckruf'];
      h += '<p class="kz-gebucht"><b>' + esc(a.termin.t) + '</b><span>' + esc(art) + '</span></p><p class="kz-hilfe">' + (a.email ? esc('Die Bestätigung geht an ' + a.email + '.') : 'Die Kanzlei bestätigt den Termin telefonisch.') + (f && f.eilig ? ' Wegen der laufenden Frist wird Ihre Anfrage bevorzugt bearbeitet.' : '') + '</p>';
      if (fehlt.length) h += '<p class="kz-klein">Bitte halten Sie nach Möglichkeit bereit:</p><ul class="kz-punkte">' + fehlt.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
      if (a.rsv === 'ja') h += '<p class="kz-notiz">Halten Sie bitte auch den Versicherungsschein Ihrer Rechtsschutzversicherung bereit.</p>';
    } else {
      var ablauf = {
        immo: ['Das Notariat fordert den Grundbuchauszug an und erstellt den Entwurf.', 'Der Entwurf geht an alle Beteiligten. Fragen klärt das Notariat vor dem Termin.', 'Im Termin wird der Vertrag vorgelesen, erläutert und unterschrieben.', 'Danach veranlasst das Notariat die Eintragungen im Grundbuch.'],
        testament: ['In einem Vorgespräch klärt das Notariat, was geregelt werden soll.', 'Sie erhalten den Entwurf zur Durchsicht.', 'Im Termin wird die Urkunde vorgelesen, erläutert und unterschrieben.', 'Das Notariat meldet die Verwahrangaben an das Zentrale Testamentsregister der Bundesnotarkammer (§ 34a BeurkG).'],
        vorsorge: ['Sie erhalten den Entwurf zur Durchsicht.', 'Im Termin wird die Vollmacht vorgelesen, erläutert und unterschrieben.', 'Auf Wunsch wird sie im Zentralen Vorsorgeregister der Bundesnotarkammer registriert (§ 78a BNotO).'],
        firma: ['Das Notariat entwirft Gesellschaftsvertrag und Anmeldung.', a.form === 'online' ? 'Die Beurkundung findet per Videokommunikation statt.' : 'Die Beurkundung findet im Notariat statt.', 'Das Notariat meldet die Gesellschaft elektronisch zum Handelsregister an.'],
        beglaubigung: a.bwas === 'abschrift' ? ['Sie legen die Urkunde im Original vor.', 'Das Notariat fertigt die Abschrift und beglaubigt sie.'] : ['Sie weisen sich aus.', 'Sie unterschreiben vor dem Notar.', 'Den Beglaubigungsvermerk erhalten Sie in der Regel sofort.']
      }[a.vorgang] || [];
      if (a.vorgang === 'firma' && a.was === 'aenderung') ablauf = ['Das Notariat entwirft die Anmeldung.', 'Im Termin wird die Unterschrift beglaubigt.', 'Das Notariat reicht die Anmeldung elektronisch beim Handelsregister ein.'];
      h += '<p class="kz-gebucht"><b>' + esc(a.termin.t) + '</b><span>' + esc(v ? v.name : 'Termin im Notariat') + '</span></p><p class="kz-hilfe">' + esc('Das Notariat bestätigt den Termin' + (a.email ? ' an ' + a.email : ' telefonisch') + '.') + '</p><p class="kz-klein">So geht es weiter:</p><ol class="kz-ablauf">' + ablauf.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>';
      if (fehlt.length) h += '<p class="kz-klein">Zum Termin fehlt noch:</p><ul class="kz-punkte">' + fehlt.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    }
    h += '<div class="kz-ende">' + (ZIEL ? '<a class="knopf" href="' + esc(ZIEL) + '">So etwas für meine Kanzlei anfragen <span class="pfeil" aria-hidden="true">→</span></a>' : '')
      + '<button type="button" class="kz-link" data-neu>Noch einmal von vorn</button><button type="button" class="kz-link" data-anderer>' + (anw ? 'Notartermin ausprobieren' : 'Anwaltliche Anfrage ausprobieren') + '</button></div>';
    return h;
  }

  /* ---------- Zeichnen mit ruhigem Übergang ---------- */
  var ersterLauf = true;
  function zeichne(fokus) {
    var s = schritte(), n = s.length, pos = z.fertig ? n : Math.min(z.i, n - 1);
    var offen = !z.fertig && (s[n - 1].typ !== 'termin');   /* die Zahl der Schritte steht erst fest, wenn der Weg klar ist */
    if (zaehler) zaehler.textContent = z.fertig ? 'Abgeschlossen' : 'Schritt ' + (pos + 1) + (offen ? '' : ' von ' + n);
    if (balken) balken.style.transform = 'scaleX(' + (z.fertig ? 1 : Math.max(.06, pos / (offen ? Math.max(n, 6) : n))).toFixed(3) + ')';
    if (unter) unter.textContent = z.weg === 'anwalt' ? 'varnholt-thalberg.example/anfrage' : 'varnholt-thalberg.example/notartermin';
    $$('[data-kz-weg]', demo).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-kz-weg') === z.weg ? 'true' : 'false'); });
    var fertigZeichnen = function () {
      zeichneSchritt();
      buehne.classList.remove('raus', 'rein-vor', 'rein-zurueck'); void buehne.offsetWidth;
      if (!still() && !ersterLauf) buehne.classList.add(z.richtung < 0 ? 'rein-zurueck' : 'rein-vor');
      zeichneEingang(); zeichnePerson();
      if (fokus) {
        var kopfEl = $('#kz-frage', buehne); if (kopfEl) kopfEl.focus({ preventScroll: true });
        var r = seite.getBoundingClientRect();
        if (r.top < 60 || r.top > window.innerHeight * .55) window.scrollTo({ top: window.scrollY + r.top - 84, behavior: still() ? 'auto' : 'smooth' });
      }
      ersterLauf = false;
    };
    if (still() || ersterLauf || !fokus) fertigZeichnen();
    else { buehne.classList.add('raus'); setTimeout(fertigZeichnen, 150); }
  }

  function setze(id, wert) {
    /* Eine geänderte Antwort macht alles ungültig, was danach kam */
    var s = schritte(), nach = false, alt = z.a[id];
    if (alt !== wert) s.forEach(function (x) { if (nach) { delete z.a[x.id]; if (x.id === 'termin') { delete z.a.terminart; z.wahlSlot = null; } } if (x.id === id) nach = true; });
    z.a[id] = wert;
  }
  function vor() { var s = schritte(); z.richtung = 1; if (z.i < s.length - 1) z.i++; zeichne(true); }

  demo.addEventListener('click', function (e) {
    var b = e.target.closest('button, a'); if (!b || !demo.contains(b)) return;
    var s = schritte(), schritt = s[Math.min(z.i, s.length - 1)], a = z.a;
    if (b.hasAttribute('data-kz-weg')) { var w = b.getAttribute('data-kz-weg'); if (w !== z.weg || z.fertig || z.i > 0) { z = { weg: w, i: 0, a: {}, richtung: 1, fertig: false }; alteZeilen = {}; zeichne(true); } return; }
    if (b.hasAttribute('data-wahl')) {
      setze(schritt.id, b.getAttribute('data-wahl'));
      $$('.kz-opt', buehne).forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      zeichneEingang(); zeichnePerson(); setTimeout(vor, still() ? 0 : 220); return;
    }
    if (b.hasAttribute('data-weiche')) {
      if (b.getAttribute('data-weiche') === 'notar') { z = { weg: 'notar', i: 1, a: { vorgang: 'testament' }, richtung: 1, fertig: false }; alteZeilen = {}; zeichne(true); }
      else { setze('weiche', 'anwalt'); vor(); }
      return;
    }
    if (b.hasAttribute('data-datum')) { datum(b.getAttribute('data-datum')); return; }
    if (b.hasAttribute('data-beispiel')) { var feld = $('[data-gegner]', buehne); feld.value = b.getAttribute('data-beispiel'); feld.focus(); return; }
    if (b.hasAttribute('data-ohne')) { setze('gegner', ''); vor(); return; }
    if (b.hasAttribute('data-art')) { a.terminart = b.getAttribute('data-art'); merkeKontakt(); delete a.termin; z.richtung = 1; ersterLauf = true; zeichne(false); ersterLauf = false; var neuB = $('[data-art="' + a.terminart + '"]', buehne); if (neuB) neuB.focus({ preventScroll: true }); return; }
    if (b.hasAttribute('data-slot')) {
      var w2 = b.getAttribute('data-slot'); merkeKontakt();
      alleSlots().forEach(function (x) { if (x.w === w2) z.wahlSlot = x; });
      $$('.kz-slot', buehne).forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      var fz = $('[data-fehler]', buehne); if (fz) fz.textContent = '';
      return;
    }
    if (b.hasAttribute('data-person')) { $('[data-name]', buehne).value = 'Alex Beispiel'; $('[data-telefon]', buehne).value = '01234 567890'; $('[data-email]', buehne).value = 'alex@beispiel.example'; if (!z.wahlSlot) { var erster = $('.kz-slot[data-slot]', buehne); if (erster) erster.click(); } $('[data-fehler]', buehne).textContent = ''; $('[data-weiter]', buehne).focus(); return; }
    if (b.hasAttribute('data-weiter')) {
      if (schritt.typ === 'text') { setze('gegner', $('[data-gegner]', buehne).value.trim()); vor(); }
      else if (schritt.typ === 'liste') { z.a.docs = $$('[data-doc]', buehne).filter(function (c) { return c.checked; }).map(function (c) { return +c.getAttribute('data-doc'); }); vor(); }
      else if (schritt.typ === 'termin') {
        var name = $('[data-name]', buehne).value.trim(), tel = $('[data-telefon]', buehne).value.trim(), mail = $('[data-email]', buehne).value.trim(), fehler = $('[data-fehler]', buehne);
        var rueck = z.weg === 'anwalt' && (a.terminart || 'rueckruf') === 'rueckruf';
        if (!z.wahlSlot) { fehler.textContent = 'Bitte einen freien Termin wählen.'; return; }
        if (!name) { fehler.textContent = 'Bitte den Namen eintragen. Für die Demo genügt „Beispiel einsetzen“.'; $('[data-name]', buehne).focus(); return; }
        if (mail && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) { fehler.textContent = 'Bitte die E-Mail-Adresse prüfen.'; $('[data-email]', buehne).focus(); return; }
        if (rueck && !tel) { fehler.textContent = 'Für den Rückruf braucht die Kanzlei eine Telefonnummer.'; $('[data-telefon]', buehne).focus(); return; }
        if (!tel && !mail) { fehler.textContent = 'Bitte Telefon oder E-Mail eintragen.'; $('[data-telefon]', buehne).focus(); return; }
        a.name = name; a.telefon = tel; a.email = mail; a.termin = z.wahlSlot; z.fertig = true; z.richtung = 1; zeichne(true);
      } else if (schritt.typ === 'datum') { if (a.zugang) vor(); }
      return;
    }
    if (b.hasAttribute('data-zurueck')) { z.richtung = -1; if (z.i > 0) z.i--; zeichne(true); return; }
    if (b.hasAttribute('data-neu')) { z = { weg: z.weg, i: 0, a: {}, richtung: -1, fertig: false }; alteZeilen = {}; zeichne(true); return; }
    if (b.hasAttribute('data-anderer')) { z = { weg: z.weg === 'anwalt' ? 'notar' : 'anwalt', i: 0, a: {}, richtung: 1, fertig: false }; alteZeilen = {}; zeichne(true); return; }
  });
  function merkeKontakt() { var n = $('[data-name]', buehne), t = $('[data-telefon]', buehne), m = $('[data-email]', buehne); if (n) z.a.name = n.value; if (t) z.a.telefon = t.value; if (m) z.a.email = m.value; z.wahlSlot = null; }
  function datum(w) {
    if (!ausIso(w) || ausIso(w) > heute()) return;
    setze('zugang', w);
    $$('.kz-chip', buehne).forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-datum') === w ? 'true' : 'false'); });
    var feld = $('[data-datum-feld]', buehne); if (feld && feld.value !== w) feld.value = w;
    var k = $('[data-frist-kasten]', buehne); k.innerHTML = fristKasten(); k.classList.remove('neu'); void k.offsetWidth; k.classList.add('neu');
    $('[data-weiter]', buehne).disabled = false; zeichneEingang();
  }
  demo.addEventListener('change', function (e) {
    var t = e.target;
    if (t.hasAttribute('data-datum-feld')) datum(t.value);
    if (t.hasAttribute('data-doc')) { z.a.docs = $$('[data-doc]', buehne).filter(function (c) { return c.checked; }).map(function (c) { return +c.getAttribute('data-doc'); }); zeichneEingang(); }
  });
  demo.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.matches('input[type="text"], input[type="tel"], input[type="email"]')) { e.preventDefault(); var w = $('[data-weiter]', buehne); if (w) w.click(); }
  });
  demo.addEventListener('input', function (e) { if (e.target.matches('[data-name], [data-telefon], [data-email]')) { var f = $('[data-fehler]', buehne); if (f) f.textContent = ''; } });

  zeichne(false);
})();
