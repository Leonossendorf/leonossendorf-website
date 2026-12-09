/* handwerk-dz_dachrechner.js: Station 3 der Unterseite Dachdecker und Zimmerer, „Der Richtpreis steht, bevor du rechnest.“
   Ablauf: Schaustand (Haus aus HW.haus, mit Tonziegeln gedeckt und gedämmt, Zahl „141 m² Dachfläche“) -> „Selbst planen“ ->
   Deckung und Dämmung werden helle Risslinie -> Frage 1 Deckung (Reihen laufen beim Umschalten von der Traufe zum First neu hoch,
   Hinweis, ob die Deckung zur Neigung passt, mit Quelle; Zahl: erst Dachfläche, dann Stückzahl bzw. Menge) -> Frage 2 Dämmung ->
   Zettel mit Zeichnung, Materialliste, Richtpreis als Spanne (eigene runde Beispielpreise je m²) und Wende zur Anfrage.
   Bei „Weiß ich nicht“ zur Dämmung zwei Zeilen „ohne Dämmung“ und „mit Dämmung“ statt einer sehr weiten Spanne (08.12.).
   „Maße ändern“ ändert das gemeinsame Haus (HW.haus) für alle Dach-Stationen, immer nur ein Maß auf einmal.
   Neu 09.12. (N1): Haus aus handwerk-dz_haus.js auf Schauraum-Niveau (vorher heller Kasten mit flachen Fenstern).
   Braucht: data-hw-braucht="holz dz_weg dz_haus" (three.js, HW3D, HWHolz für die Sparren, das gemeinsame Haus); rahmen (HW.zollstock, HW.fuehrung, HW.zahl, HW.buehne, HW.haus) lädt der Kern. */
(function () {
  'use strict';

  /* Beispielpreise je m², netto, frei gewählt und rund. Deckung: alte Deckung runter, Lattung bzw. Schalung, Bahn, neue Deckung, Arbeit.
     Dämmung: Zuschlag je m² gedämmter Dachfläche (zwischen den Sparren, über dem beheizten Haus). Keine Werte eines Betriebs. */
  var PREISE = { ton: [140, 180], dachstein: [115, 150], schiefer: [210, 280], zink: [190, 250], daemmung: [70, 110] };
  var VERSCHNITT = 0.05;      // 5 % beim einfachen Satteldach (deutschland-rechner.de, Dachziegel-Rechner)
  var LATTABSTAND = 0.34;     // Faustregel ohne Quelle: Traglatten etwa alle 34 cm (hängt vom Ziegel ab)
  var BAHN_UEBERLAPPUNG = 0.1; // Faustregel ohne Quelle: 10 % mehr Bahn wegen Überlappung
  var SCHAR = 0.52;           // Faustregel ohne Quelle: eine Zinkbahn deckt etwa 52 cm Breite

  var Q = {
    baunetzZiegel: 'https://www.baunetzwissen.de/drucken/regeldachneigung-49117',
    zvdh: 'https://www.ddh.de/api/media/4451350/master/DOE-0000_Flyer_ZVDH-Fachregeln_Aufl06_RZ2_Export-Tabelle-Rueckseite_screen.pdf',
    bmi: 'https://www.heinze.de/m2/32/65732/etc/56/50014756.pdf',
    schiefer: 'https://www.baunetzwissen.de/schiefer/fachwissen/konstruktion/regeldachneigung-der-deckungsarten-164404',
    zink: 'https://rheinzink.de/fileadmin/redaktion/RHEINZINK_DE/Downloads/Technische-Unterlagen/Konstruktionsempfehlungen-fuer-Dachdeckungen.pdf',
    bedarf: 'https://www.deutschland-rechner.de/dachziegel-rechner',
    gesetz: 'https://www.gesetze-im-internet.de/geg/anlage_7.html'
  };

  /* Deckungen. rdn = Regeldachneigung (darüber ohne Zusatzmaßnahme regensicher), min = kleinste zulässige Neigung. */
  var DECKUNG = [
    { wert: 'ton', text: 'Tonziegel', stoff: 'tonziegel', muster: 'ziegel', rdn: 22, min: 10, jeM2: 12, einheit: 'Tonziegel', mehr: 'Tonziegeln',
      wer: 'Flachdachziegel aus Ton', quelle: Q.baunetzZiegel, quelleName: 'BauNetz Wissen',
      bild: '<svg viewBox="0 0 48 36"><path d="M3 11q4.5 6 9 0t9 0t9 0t9 0t9 0M3 20q4.5 6 9 0t9 0t9 0t9 0t9 0M3 29q4.5 6 9 0t9 0t9 0t9 0t9 0"/></svg>' },
    { wert: 'dachstein', text: 'Dachstein aus Beton', stoff: 'dachstein', muster: 'ziegel', rdn: 22, min: 10, jeM2: 10.5, einheit: 'Dachsteine', mehr: 'Dachsteinen',
      wer: 'Dachsteine aus Beton mit hoch liegendem Falz', quelle: Q.bmi, quelleName: 'Datenblatt BMI',
      bild: '<svg viewBox="0 0 48 36"><path d="M3 8h42v24H3zM3 16h42M3 24h42M16 8v8M30 8v8M9 16v8M23 16v8M37 16v8M16 24v8M30 24v8"/></svg>' },
    { wert: 'schiefer', text: 'Schiefer', stoff: 'schiefer', muster: 'schiefer', rdn: 25, min: 15, einheit: 'm² Schiefer', mehr: 'Schiefer',
      wer: 'Schiefer in altdeutscher Deckung', quelle: Q.schiefer, quelleName: 'BauNetz Wissen',
      bild: '<svg viewBox="0 0 48 36"><path d="M3 8h42M3 8v9a6 6 0 0 0 10.5 0V8m0 9a6 6 0 0 0 10.5 0V8m0 9a6 6 0 0 0 10.5 0V8m0 9a6 6 0 0 0 10.5 0V8M8 19v9a6 6 0 0 0 10.5 0v-9m0 9a6 6 0 0 0 10.5 0v-9m0 9a6 6 0 0 0 10.5 0v-9"/></svg>' },
    { wert: 'zink', text: 'Zink mit Stehfalz', stoff: 'zink', muster: 'blech', rdn: 3, min: 3, einheit: 'Blechbahnen', mehr: 'Stehfalz aus Zink',
      wer: 'Zink mit Stehfalz', quelle: Q.zink, quelleName: 'RHEINZINK',
      bild: '<svg viewBox="0 0 48 36"><path d="M3 6h42v26H3zM11 6v26M13 6v26M23 6v26M25 6v26M35 6v26M37 6v26"/></svg>' }
  ];
  var DAEMMUNG = [
    { wert: 'ja', text: 'Ja', bild: '<svg viewBox="0 0 48 36"><path d="M4 6v24M44 6v24M8 6v24M40 6v24M8 9l32 4L8 17l32 4L8 25l32 4"/></svg>' },
    { wert: 'nein', text: 'Nein', bild: '<svg viewBox="0 0 48 36"><path d="M4 6v24M44 6v24M8 6v24M40 6v24"/></svg>' },
    { wert: 'offen', text: 'Weiß ich nicht', bild: '<svg viewBox="0 0 48 36"><path d="M4 6v24M44 6v24M8 6v24M40 6v24M19 14a5 5 0 1 1 6 5v3M25 27v1"/></svg>' }
  ];
  function deckung(w) { for (var i = 0; i < DECKUNG.length; i++) if (DECKUNG[i].wert === w) return DECKUNG[i]; return DECKUNG[0]; }

  /* Das Haus mit gedecktem Satteldach kommt aus dem gemeinsamen Baustein handwerk-dz_haus.js (HW.dzHaus.dachrechner):
     Putzwände, Fenster mit Rahmen, Flügeln und Glas, Haustür, Traufe mit Rinne und Fallrohr, Ortgang, Schornstein, Reihen der Deckung,
     First, Dämmung und Sparren. Ids der Reihen ('reihe-l-0' …), 'first', 'ortgang-l/-r' (Name 'First'), Gruppen 'Deckung', 'Dämmung', 'Sparren'. */

  HW.station('dz_dachrechner', function (el, HW) {
    var haus = HW.haus, pult = el.querySelector('[data-hw-pult]'), zahl = HW.zahl(el.querySelector('[data-hw-zahl]'));
    var z = { deckung: 'ton', daemmung: 'ja' }, offen = {}, jetzt = 'schau', timer = [], m = null, fue = null, panel = null;

    /* ---------- Rechnen (Meter, m², Euro) ---------- */
    function werte() {
      var d = deckung(z.deckung), A = haus.dachflaeche, a = haus.neigung * Math.PI / 180;
      var Ad = haus.breite / Math.cos(a) * haus.laenge, traufe = haus.laenge + 2 * haus.ueberstand;
      var r = { d: d, A: A, Ad: Ad, traufe: traufe, s: haus.sparrenlaenge };
      if (d.jeM2) r.menge = Math.ceil(A * d.jeM2 * (1 + VERSCHNITT) / 10) * 10;
      else if (d.wert === 'schiefer') r.menge = Math.ceil(A * (1 + VERSCHNITT));
      else r.menge = 2 * Math.ceil(traufe / SCHAR);
      var p = PREISE[d.wert], q = PREISE.daemmung;
      r.deck = [A * p[0], A * p[1]]; r.daem = [Ad * q[0], Ad * q[1]];
      // Spannen auf 500 € gerundet: ohne und mit Dämmung. Bei „Weiß ich nicht“ zeigt der Zettel beide Zeilen statt einer sehr weiten Spanne;
      // die große Zahl nimmt dann die Spanne ohne Dämmung (r.zwei = true).
      r.ohne = [Math.floor(r.deck[0] / 500) * 500, Math.ceil(r.deck[1] / 500) * 500];
      r.mit = [Math.floor((r.deck[0] + r.daem[0]) / 500) * 500, Math.ceil((r.deck[1] + r.daem[1]) / 500) * 500];
      r.zwei = z.daemmung === 'offen';
      var sp = z.daemmung === 'ja' ? r.mit : r.ohne;
      r.von = sp[0]; r.bis = sp[1];
      return r;
    }
    function passt(d, n) {
      // Stufe: gut, knapp, zusatz (nur mit Zusatzmaßnahme), nein
      return n < d.min ? 'nein' : n < d.rdn ? 'zusatz' : (n < d.rdn + 3 && d.rdn > 5) ? 'knapp' : 'gut';
    }
    function quelle(d) { return ' Quelle: <a href="' + d.quelle + '" target="_blank" rel="noopener">' + HW.esc(d.quelleName) + '</a>.'; }
    function passtSatz(d) {
      var n = haus.neigung, g = HW.zahlText(n, 0) + '°', st = passt(d, n);
      // Erster Satz kurz (am Handy bei „passt“ nur dieser), der Rest in .hw-st-dz_dachrechner-lang
      function lang(t) { return '<span class="hw-st-dz_dachrechner-lang"> ' + t + '</span>'; }
      if (d.wert === 'zink') return { st: st, html: (st === 'nein' ? 'Bei ' + g + ' ist auch Zink zu flach.' : 'Passt zu deinen ' + g + '.' + lang('Zink mit Stehfalz geht schon ab 3° Neigung.')) + quelle(d) };
      var mind = HW.esc(d.wer) + ' brauchen meist mindestens ' + d.rdn + '°, das genaue Maß steht im Datenblatt des Herstellers.';
      if (d.wert === 'schiefer') mind = 'Schiefer in altdeutscher Deckung braucht meist mindestens ' + d.rdn + '°.';
      var s = st === 'gut' ? 'Passt zu deinen ' + g + '.' + lang(mind)
        : st === 'knapp' ? 'Passt knapp zu deinen ' + g + '. ' + mind + ' Dein Betrieb schaut sich das genauer an.'
        : st === 'zusatz' ? 'Bei ' + g + ' ist das flacher als üblich. ' + mind + ' Es geht dann nur mit einer zusätzlichen dichten Schicht unter der Deckung. Dein Betrieb prüft das.'
        : 'Bei ' + g + ' ist das zu flach für ' + HW.esc(d.text) + '. Nimm lieber Zink mit Stehfalz.';
      return { st: st, html: s + quelle(d) };
    }

    /* ---------- 3D ---------- */
    function modell() { return HW.dzHaus.dachrechner(haus, deckung(z.deckung).wert); }
    function anwenden(b, dauer) {
      var o = { dauer: dauer };
      b.plan('Deckung', !!offen.deckung, o);
      b.zeige('Dämmung', z.daemmung !== 'nein' || !!offen.daemmung);
      b.plan('Dämmung', !!offen.daemmung || z.daemmung === 'offen', o);
      masse(b);
    }
    function masse(b) {
      if ((jetzt !== 'deckung' && jetzt !== 'masse') || !m) { b.masse([]); return; }
      var P = m.punkte;
      b.masse([{ von: P.traufeL, bis: P.traufeR, versatz: [0, -700, -200] }, { von: P.traufeL, bis: P.firstL, versatz: [-700, 0, 0] }]);
    }
    var buehne = HW.buehne(el.querySelector('[data-hw-buehne]'), { label: 'Haus mit Satteldach als 3D-Modell' }, function (b) {
      m = modell(); HW.dzHaus.laden(b, m, { kamera: 'iso' }); anwenden(b, 0);
    });
    function neuLaden() { m = modell(); buehne.tu(function (b) { HW.dzHaus.laden(b, m); anwenden(b, 0); }); }
    function stoppReihen() { timer.forEach(clearTimeout); timer = []; }
    // Die Reihen laufen von der Traufe zum First neu hoch (Bewegung aus: sofort fertig)
    function reihenLaufen() {
      stoppReihen(); neuLaden();
      if (HW.ruhig() || !m) return;
      var n = m.reihen;
      buehne.tu(function (b) { b.plan('Deckung', true, { dauer: 0 }); });
      for (var i = 0; i <= n; i++) (function (i) {
        timer.push(setTimeout(function () {
          buehne.tu(function (b) {
            if (offen.deckung) return;
            if (i < n) { b.plan('reihe-l-' + i, false); b.plan('reihe-r-' + i, false); } else b.plan({ name: 'First' }, false);
          });
        }, 40 + i * 110));
      })(i);
    }

    /* ---------- Große Zahl ---------- */
    function mengeZeigen() { var r = werte(); zahl.zeige(r.menge, r.d.einheit); }
    function zahlZeigen() {
      var r = werte();
      if (jetzt === 'zettel') zahl.zeige(r.von, 'bis ' + HW.zahlText(r.bis, 0) + ' € ' + (r.zwei ? 'ohne Dämmung, netto' : 'Richtpreis, netto'), 0);
      else if (jetzt === 'daemmung') {
        if (z.daemmung === 'nein') mengeZeigen(); else zahl.zeige(Math.ceil(r.Ad), z.daemmung === 'ja' ? 'm² Dämmung' : 'm² Dämmung, noch offen');
      }
      else if (jetzt === 'deckung' && !offen.deckung) mengeZeigen();
      else zahl.zeige(r.A, 'm² Dachfläche', 0);
    }

    /* ---------- Hauszeile „Dein Haus aus Station 2“ mit „Maße ändern“ ---------- */
    function hausZeile() {
      return '<p class="hw-st-dz_dachrechner-haus">Dein Haus aus Schritt 2: <b data-hw-dr-haustext>' + HW.esc(haus.text()) + '</b>' +
        '<button type="button" class="hw-knopf-still" data-hw-dr-masse>Maße ändern</button></p>';
    }
    function hausZeileRein() { if (!pult.querySelector('.hw-st-dz_dachrechner-haus')) pult.insertAdjacentHTML('afterbegin', hausZeile()); }
    function hausTexte() { Array.prototype.forEach.call(el.querySelectorAll('[data-hw-dr-haustext]'), function (b) { b.textContent = haus.text(); }); }
    var k0 = pult.querySelector('[data-hw-dr-masse]'); if (k0) k0.hidden = false;
    hausTexte();
    var schauHTML = pult.innerHTML;

    /* Hinweis zur Neigung in der Frage „Womit soll gedeckt werden?“ */
    function passtZeigen() {
      var p = pult.querySelector('.hw-st-dz_dachrechner-passt'); if (!p) return;
      var x = passtSatz(deckung(z.deckung)); p.innerHTML = x.html; p.setAttribute('data-hw-dr-stufe', x.st);
    }

    /* ---------- Führung ---------- */
    fue = HW.fuehrung(el, {
      fragen: [
        { id: 'deckung', art: 'wahl', frage: 'Womit soll gedeckt werden?', optionen: DECKUNG, vorschlag: 'ton',
          begruendung: 'Passt zu deiner Dachneigung und hält viele Jahrzehnte.' },
        { id: 'daemmung', art: 'wahl', frage: 'Soll das Dach dabei gedämmt werden?', optionen: DAEMMUNG, vorschlag: 'ja',
          begruendung: 'Wird die Deckung erneuert, verlangt das Gesetz meist auch eine Dämmung. Das Gerüst steht dann sowieso.' }
      ],
      beiStart: function (a) {
        stoppReihen(); panel = null;
        z.deckung = a.deckung; z.daemmung = a.daemmung; offen = {}; jetzt = null;
        neuLaden(); offen = { deckung: true, daemmung: true };
        buehne.tu(function (b) { anwenden(b, 300); });
      },
      beiFrage: function (id) {
        jetzt = id; hausZeileRein();
        var w = pult.querySelector('.hw-wahlen'); if (w) w.classList.add('hw-st-dz_dachrechner-wahlen');
        if (id === 'deckung') {
          var feld = pult.querySelector('.hw-frage-feld');
          if (feld) feld.insertAdjacentHTML('beforeend', '<p class="hw-st-dz_dachrechner-passt" aria-live="polite"></p>');
          passtZeigen();
        }
        buehne.tu(function (b) { anwenden(b, 0); });
        zahlZeigen();
      },
      beiAntwort: function (id, wert, a, info) {
        if (id === 'deckung') {
          var neu = wert !== z.deckung || offen.deckung;
          z.deckung = wert; offen.deckung = false;
          if (neu) reihenLaufen();
          passtZeigen(); mengeZeigen();
        } else {
          z.daemmung = wert; offen.daemmung = false;
          buehne.tu(function (b) { anwenden(b, 300); });
          zahlZeigen();
        }
        if (info.fest) HW.ereignis('Dachrechner: ' + (id === 'deckung' ? 'Deckung' : 'Dämmung'), String(wert), el);
      },
      zettel: function (a) {
        z.deckung = a.deckung; z.daemmung = a.daemmung; offen = {}; jetzt = 'zettel';
        buehne.tu(function (b) { anwenden(b, 300); });
        zahlZeigen();
        HW.ereignis('Dachrechner: Richtpreis', deckung(z.deckung).text, el);
        return zettel();
      },
      beiZettel: function () { hausZeileRein(); }
    });

    /* ---------- Maße ändern: ein Maß auf einmal, gilt für alle Dach-Stationen ---------- */
    var MASSE = [
      { key: 'breite', text: 'Breite', zoll: { name: 'Hausbreite', label: 'Breite', min: 6, max: 12, schritt: 0.01, einheit: 'm', nachkomma: 2, knopf: 0.1 } },
      { key: 'laenge', text: 'Länge', zoll: { name: 'Hauslänge', label: 'Länge', min: 6, max: 14, schritt: 0.01, einheit: 'm', nachkomma: 2, knopf: 0.1 } },
      { key: 'neigung', text: 'Neigung', zoll: { name: 'Dachneigung', label: 'Dachneigung', min: 25, max: 50, schritt: 1, einheit: '°', nachkomma: 0, knopf: 1, teilung: 1 } }
    ];
    var vorher = null;
    function panelAuf() {
      vorher = { schritt: el.getAttribute('data-hw-schritt'), frage: jetzt };
      if (vorher.schritt === 'schau') schauHTML = pult.innerHTML;
      jetzt = 'masse'; buehne.tu(masse); zahlZeigen();
      el.setAttribute('data-hw-schritt', 'frage');
      var s = '<div class="hw-frage hw-st-dz_dachrechner-masse"><h3 tabindex="-1">Welches Maß willst du ändern?</h3>' +
        '<div class="hw-st-dz_dachrechner-masswahl" role="group" aria-label="Maß wählen">';
      MASSE.forEach(function (x, i) { s += '<button type="button" class="hw-st-dz_dachrechner-mw" data-hw-dr-mass="' + i + '" aria-pressed="' + (i === 0) + '">' + x.text + '</button>'; });
      s += '</div><div class="hw-frage-feld" data-hw-dr-zoll></div>' +
        '<p class="hw-hinweis">Die Maße gelten auch für Dachstuhl, Dachfenster und Dachaufbau auf dieser Seite.</p>' +
        '<div class="hw-frage-knoepfe"><button type="button" class="hw-knopf" data-hw-dr-fertig>Fertig</button></div></div>';
      pult.innerHTML = s;
      panel = pult.querySelector('.hw-st-dz_dachrechner-masse');
      zollFuer(0);
      var h = panel.querySelector('h3'); try { h.focus({ preventScroll: true }); } catch (e) { h.focus(); }
      // sichtbar machen: am Handy Werkbank an den oberen Rand (Modell oben, Maß darunter), am Computer nur, wenn etwas aus dem Bild ragt
      var art = HW.ruhig() ? 'auto' : 'smooth';
      if (window.innerWidth <= 860) { var w = el.querySelector('.hw-st-werk').getBoundingClientRect(); if (Math.abs(w.top) > 2) window.scrollTo({ top: window.scrollY + w.top, behavior: art }); }
      else { var q = panel.getBoundingClientRect(); if (q.top < 0 || q.bottom > window.innerHeight) panel.scrollIntoView({ block: 'center', behavior: art }); }
    }
    function zollFuer(i) {
      var x = MASSE[i], ort = panel.querySelector('[data-hw-dr-zoll]'); ort.innerHTML = '';
      Array.prototype.forEach.call(panel.querySelectorAll('[data-hw-dr-mass]'), function (k) { k.setAttribute('aria-pressed', String(+k.getAttribute('data-hw-dr-mass') === i)); });
      var d = document.createElement('div'); ort.appendChild(d);
      var o = {}; for (var k in x.zoll) o[k] = x.zoll[k]; o.wert = haus[x.key];
      HW.zollstock(d, o, function (w) { var u = {}; u[x.key] = w; haus.setze(u); });
    }
    function panelZu() {
      if (!panel) return false;
      panel = null; var v = vorher || { schritt: 'schau' };
      jetzt = v.frage === 'masse' ? 'schau' : v.frage;
      if (v.schritt === 'zettel') fue.zettel();
      else if (v.schritt === 'frage') fue.frage(v.frage === 'daemmung' ? 1 : 0);
      else {
        el.setAttribute('data-hw-schritt', 'schau'); pult.innerHTML = schauHTML; hausTexte(); jetzt = 'schau';
        buehne.tu(function (b) { anwenden(b, 0); }); zahlZeigen();
        var k = pult.querySelector('[data-hw-dr-masse]'); if (k) { try { k.focus({ preventScroll: true }); } catch (e) { k.focus(); } }
      }
      return true;
    }
    pult.addEventListener('click', function (e) {
      var k = e.target.closest('button'); if (!k || !pult.contains(k)) return;
      if (k.hasAttribute('data-hw-dr-masse')) panelAuf();
      else if (k.hasAttribute('data-hw-dr-mass')) zollFuer(+k.getAttribute('data-hw-dr-mass'));
      else if (k.hasAttribute('data-hw-dr-fertig')) panelZu();
    });
    pult.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel) { e.preventDefault(); panelZu(); } });

    /* Das Haus ändert sich (hier oder in einer anderen Station): Modell, Zahlen, Texte und ein offener Zettel ziehen mit */
    haus.beiAenderung(function () {
      hausTexte(); stoppReihen(); neuLaden(); zahlZeigen(); passtZeigen();
      if (el.getAttribute('data-hw-schritt') === 'zettel' && !panel) zettelErneuern();
    });
    function zettelErneuern() {
      var zt = zettel(), vorn = pult.querySelector('.hw-zettel-vorn'), hinten = pult.querySelector('.hw-zettel-hinten');
      if (vorn) {
        Array.prototype.slice.call(vorn.children).forEach(function (c) { if (!c.classList.contains('hw-zettel-knoepfe')) vorn.removeChild(c); });
        vorn.insertAdjacentHTML('afterbegin', zt.vorn);
      }
      if (hinten) {
        var kopf = hinten.querySelector('.hw-anfrage-kopf'), kinder = Array.prototype.slice.call(hinten.children), letzterHinweis = null;
        kinder.forEach(function (c) { if (c.matches('p.hw-hinweis')) letzterHinweis = c; });
        kinder.forEach(function (c) { if (c !== kopf && c !== letzterHinweis && !c.classList.contains('hw-zettel-knoepfe')) hinten.removeChild(c); });
        if (kopf) kopf.insertAdjacentHTML('afterend', zt.hinten);
      }
    }

    zahlZeigen();

    /* ---------- Zettel ---------- */
    function zeichnung(r) {
      // Giebelansicht: Hauskörper, Dach mit Überstand, Neigung, Hausbreite und Sparrenlänge als Maßlinien
      var B = haus.breite, ue = haus.ueberstand, a = haus.neigung * Math.PI / 180, Hw = 3.6, dk = 0.35;
      var W = B + 2 * ue, sc = 210 / W, ox = 40, top = 22, hoch = (Hw + B / 2 * Math.tan(a) + dk / Math.cos(a)) * sc, y0 = top + hoch;
      function X(x) { return (ox + (x + W / 2) * sc).toFixed(1); }
      function Y(zz) { return (y0 - zz * sc).toFixed(1); }
      var zE = Hw - ue * Math.tan(a), zR = Hw + B / 2 * Math.tan(a);
      var g = '<rect class="haus" x="' + X(-B / 2) + '" y="' + Y(Hw) + '" width="' + (B * sc).toFixed(1) + '" height="' + (Hw * sc).toFixed(1) + '"/>';
      g += '<path class="haus" d="M' + X(-B / 2) + ' ' + Y(Hw) + 'L' + X(0) + ' ' + Y(zR) + 'L' + X(B / 2) + ' ' + Y(Hw) + '"/>';
      g += '<path class="dach" d="M' + X(-W / 2) + ' ' + Y(zE) + 'L' + X(0) + ' ' + Y(zR) + 'L' + X(W / 2) + ' ' + Y(zE) + 'L' + X(W / 2) + ' ' + Y(zE + dk) +
        'L' + X(0) + ' ' + Y(zR + dk / Math.cos(a)) + 'L' + X(-W / 2) + ' ' + Y(zE + dk) + 'Z"/>';
      if (z.daemmung !== 'nein') g += '<path class="daemm' + (z.daemmung === 'offen' ? ' offen' : '') + '" d="M' + X(-B / 2) + ' ' + Y(Hw + 0.06) + 'L' + X(0) + ' ' + Y(zR + 0.06) + 'L' + X(B / 2) + ' ' + Y(Hw + 0.06) + '"/>';
      g += '<line class="boden" x1="' + (ox - 12) + '" x2="' + (+X(W / 2) + 12) + '" y1="' + Y(0) + '" y2="' + Y(0) + '"/>';
      function mass(x1, y1, x2, y2) {
        var dx = x2 - x1, dy = y2 - y1, l = Math.sqrt(dx * dx + dy * dy) || 1, ex = (dx - dy) / l * 3.5, ey = (dy + dx) / l * 3.5;
        return '<path class="mass" d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'L' + x2.toFixed(1) + ' ' + y2.toFixed(1) +
          'M' + (x1 - ex).toFixed(1) + ' ' + (y1 - ey).toFixed(1) + 'l' + (2 * ex).toFixed(1) + ' ' + (2 * ey).toFixed(1) +
          'M' + (x2 - ex).toFixed(1) + ' ' + (y2 - ey).toFixed(1) + 'l' + (2 * ex).toFixed(1) + ' ' + (2 * ey).toFixed(1) + '"/>';
      }
      var by = +Y(0) + 16;
      g += mass(+X(-B / 2), by, +X(B / 2), by) + '<text x="' + X(0) + '" y="' + (by + 14) + '" text-anchor="middle">' + HW.meter(B) + '</text>';
      // Sparrenlänge rechts oben, parallel zur Dachfläche
      var ex1 = +X(W / 2), ey1 = +Y(zE + dk), rx = +X(0), ry = +Y(zR + dk / Math.cos(a)), dx = rx - ex1, dy = ry - ey1, l = Math.sqrt(dx * dx + dy * dy), nx = -dy / l * 13, ny = dx / l * 13;
      if (ny > 0) { nx = -nx; ny = -ny; }
      g += mass(ex1 + nx, ey1 + ny, rx + nx, ry + ny);
      var mx = (ex1 + rx) / 2 + nx * 1.9, my = (ey1 + ry) / 2 + ny * 1.9, wink = Math.atan2(ey1 - ry, ex1 - rx) * 180 / Math.PI;
      g += '<text x="' + mx.toFixed(1) + '" y="' + my.toFixed(1) + '" text-anchor="middle" transform="rotate(' + wink.toFixed(1) + ' ' + mx.toFixed(1) + ' ' + my.toFixed(1) + ')">' + HW.meter(r.s) + '</text>';
      // Neigung an der linken Traufe
      var lx = +X(-W / 2), ly = +Y(zE);
      g += '<path class="hilfs" d="M' + lx + ' ' + ly + 'h44"/><path class="mass" d="M' + (lx + 34) + ' ' + ly + 'A34 34 0 0 0 ' + (lx + 34 * Math.cos(a)).toFixed(1) + ' ' + (ly - 34 * Math.sin(a)).toFixed(1) + '"/>' +
        '<text x="' + (lx + 14) + '" y="' + (ly + 14) + '">' + HW.zahlText(haus.neigung, 0) + '°</text>';
      return '<svg class="hw-st-dz_dachrechner-plan" viewBox="0 0 ' + Math.ceil(+X(W / 2) + 30) + ' ' + Math.ceil(by + 22) + '" role="img" aria-label="Giebelansicht: Haus ' +
        HW.meter(B) + ' breit, Dach ' + HW.zahlText(haus.neigung, 0) + ' Grad steil, Sparrenlänge ' + HW.meter(r.s) + '">' + g + '</svg>';
    }
    /* Richtpreis auf dem Zettel. Bei „Weiß ich nicht“ zwei Zeilen (ohne und mit Dämmung) statt einer sehr weiten Spanne. */
    function preisBlock(r) {
      var name = '<span class="hw-preis-name">Richtpreis für dein neues Dach, netto, automatisch gerechnet</span>';
      if (!r.zwei) return '<p class="hw-preis">' + name + '<span class="hw-preis-wert">' + HW.euroSpanne(r.von, r.bis) + '</span></p>';
      function zeile(t, sp) {
        return '<span class="hw-st-dz_dachrechner-pz"><span class="hw-st-dz_dachrechner-pz-name">' + t + ':</span> <span class="hw-preis-wert">' + HW.euroSpanne(sp[0], sp[1]) + '</span></span>';
      }
      return '<p class="hw-preis hw-st-dz_dachrechner-zwei">' + name + zeile('ohne Dämmung', r.ohne) + zeile('mit Dämmung', r.mit) + '</p>';
    }
    function zettel() {
      var r = werte(), d = r.d, ps = passtSatz(d), dm = z.daemmung, euro = ' €';
      var mengeText = d.jeM2 ? 'rund ' + HW.zahlText(r.menge, 0) + ' Stück' : d.wert === 'schiefer' ? HW.zahlText(r.menge, 0) + ' m²' : r.menge + ' Bahnen, je ' + HW.meter(r.s);
      var titel = 'Neues Dach mit ' + d.mehr;
      var dText = dm === 'ja' ? 'Ja, zwischen den Sparren' : dm === 'nein' ? 'Nein' : 'Noch offen';
      var zeilen = [[d.text, mengeText]];
      if (d.jeM2) zeilen.push(['Traglatten 30 × 50 mm', HW.zahlText(Math.ceil(r.A / LATTABSTAND / 10) * 10, 0) + ' m']);
      else zeilen.push(['Holzschalung', HW.zahlText(Math.ceil(r.A), 0) + ' m²']);
      zeilen.push([d.wert === 'zink' ? 'Trennlage unter dem Blech (schützt das Zink von unten)' : 'Unterdeckbahn', HW.zahlText(Math.ceil(r.A * (1 + BAHN_UEBERLAPPUNG)), 0) + ' m²']);
      // Konterlatten (Lüftung unter der Deckung, wie Station 5), Sparrenabstand 62,5 cm wie dort; Ortgang an beiden Giebeln. Faustregeln.
      zeilen.push(['Konterlatten 30 × 50 mm', HW.zahlText(Math.ceil(r.A / 0.625 / 10) * 10, 0) + ' m']);
      zeilen.push(['First', HW.meter(r.traufe)]);
      zeilen.push([d.wert === 'zink' ? 'Ortgangblech, beide Giebel' : d.wert === 'schiefer' ? 'Ortgang, beide Giebel' : 'Ortgangziegel, beide Giebel', HW.meter(4 * r.s)]);
      if (dm !== 'nein') zeilen.push(['Dämmung zwischen den Sparren' + (dm === 'offen' ? ', falls gewünscht' : ''), HW.zahlText(Math.ceil(r.Ad), 0) + ' m²']);
      var liste = '<table class="hw-liste"><thead><tr><th>Material</th><th class="hw-zahlspalte">Menge</th></tr></thead><tbody>' +
        zeilen.map(function (x) { return '<tr><td>' + HW.esc(x[0]) + '</td><td class="hw-zahlspalte">' + x[1] + '</td></tr>'; }).join('') + '</tbody></table>';
      var p = PREISE[d.wert], q = PREISE.daemmung;
      var posten = '<dl class="hw-zeilen"><div><dt>Deckung: ' + HW.zahlText(r.A, 0) + ' m² zu ' + p[0] + ' bis ' + p[1] + euro + ' je m²</dt><dd>' +
        HW.euroSpanne(Math.round(r.deck[0] / 10) * 10, Math.round(r.deck[1] / 10) * 10) + '</dd></div>';
      if (dm !== 'nein') posten += '<div><dt>Dämmung: ' + HW.zahlText(r.Ad, 0) + ' m² zu ' + q[0] + ' bis ' + q[1] + euro + ' je m²' + (dm === 'offen' ? ', falls gewünscht' : '') + '</dt><dd>' +
        HW.euroSpanne(Math.round(r.daem[0] / 10) * 10, Math.round(r.daem[1] / 10) * 10) + '</dd></div>';
      posten += '</dl>';
      var vorn =
        '<div><p class="hw-zettel-marke">Dein Ergebnis</p><h3>' + HW.esc(titel) + '</h3></div>' +
        '<div class="hw-zettel-zeichnung">' + zeichnung(r) + '</div>' +
        '<dl class="hw-zeilen"><div><dt>Haus</dt><dd>' + HW.esc(haus.text()) + '</dd></div>' +
        '<div><dt>Dachfläche, beide Seiten</dt><dd>' + HW.zahlText(r.A, 0) + ' m²</dd></div>' +
        '<div><dt>Deckung</dt><dd>' + HW.esc(d.text) + '</dd></div><div><dt>Dämmung</dt><dd>' + dText + '</dd></div></dl>' +
        '<p class="hw-hinweis">So rechnet die Seite: 2 Dachseiten × ' + HW.meter(r.s) + ' vom Dachrand bis zum First × ' + HW.meter(r.traufe) +
        ' Länge, mit 30 cm Überstand. Dazu 5 % Verschnitt.</p>' +
        (ps.st !== 'gut' ? '<p class="hw-st-dz_dachrechner-passt" data-hw-dr-stufe="' + ps.st + '">' + ps.html + '</p>' : '') +
        liste + posten +
        preisBlock(r) +
        '<p class="hw-hinweis">Beispielpreise. Dein Betrieb hinterlegt die eigenen. Gauben und Kehlen (die Rinnen, wo zwei Dachflächen innen zusammenstoßen) sind nicht eingerechnet.</p>' +
        (dm === 'nein' ? '<p class="hw-st-dz_dachrechner-passt" data-hw-dr-stufe="knapp"><b>Achtung:</b> Wird die Deckung samt Lattung erneuert, verlangt das Gebäudemodernisierungsgesetz (früher GEG, Anlage 7 Nr. 5b) meist auch eine Dämmung. Ausnahme zum Beispiel: Der Dachboden ist unbeheizt und die Decke darunter ist gedämmt. Dein Betrieb prüft das. Quelle: <a href="' + Q.gesetz + '" target="_blank" rel="noopener">gesetze-im-internet.de</a>.</p>' : '<p class="hw-hinweis">Wird die Deckung samt Lattung erneuert, darf das Dach nach dem Gebäudemodernisierungsgesetz (früher GEG, Anlage 7 Nr. 5b) meist höchstens 0,24 W/(m²·K) Wärme durchlassen. Dieser U-Wert sagt, wie viel Wärme durchs Dach geht: kleiner ist besser. Ausnahmen prüft dein Betrieb. Quelle: <a href="' + Q.gesetz + '" target="_blank" rel="noopener">gesetze-im-internet.de</a>.</p>') +
        '<p class="hw-hinweis">Bedarf je m²: Richtwerte von <a href="' + Q.bedarf + '" target="_blank" rel="noopener">deutschland-rechner.de</a>. Lattung, Konterlatten, Ortgang, Bahn und Zinkbahnen: Faustregeln.</p>';
      var hinten =
        '<dl class="hw-zeilen"><div><dt>Von</dt><dd>Lars Beispiel, 48431 Rheine</dd></div>' +
        '<div><dt>Wunsch</dt><dd>' + HW.esc(titel) + (dm === 'ja' ? ', mit Dämmung' : dm === 'offen' ? ', Dämmung offen' : '') + '</dd></div>' +
        '<div><dt>Haus</dt><dd>' + HW.esc(haus.text()) + '</dd></div>' +
        '<div><dt>Dachfläche</dt><dd>' + HW.zahlText(r.A, 0) + ' m²</dd></div>' +
        (r.zwei ? '<div><dt>Richtpreis ohne Dämmung</dt><dd>' + HW.euroSpanne(r.ohne[0], r.ohne[1]) + ' netto</dd></div>' +
          '<div><dt>Richtpreis mit Dämmung</dt><dd>' + HW.euroSpanne(r.mit[0], r.mit[1]) + ' netto</dd></div>'
          : '<div><dt>Richtpreis</dt><dd>' + HW.euroSpanne(r.von, r.bis) + ' netto</dd></div>') +
        '<div><dt>Rückruf</dt><dd>werktags ab 17 Uhr</dd></div></dl>' +
        '<ul class="hw-anhaenge"><li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 4.5 5 10a1.8 1.8 0 0 0 2.5 2.5l6-6a3.2 3.2 0 0 0-4.5-4.5l-6 6a4.6 4.6 0 0 0 6.5 6.5L14 10"/></svg>dachrechner-ergebnis.pdf</li>' +
        '<li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 4.5 5 10a1.8 1.8 0 0 0 2.5 2.5l6-6a3.2 3.2 0 0 0-4.5-4.5l-6 6a4.6 4.6 0 0 0 6.5 6.5L14 10"/></svg>materialliste.csv</li></ul>';
      return { vorn: vorn, hinten: hinten };
    }
  });
})();
