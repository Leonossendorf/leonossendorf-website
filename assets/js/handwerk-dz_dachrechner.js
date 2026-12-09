/* handwerk-dz_dachrechner.js: Station „Neues Dach: Deckung und Richtpreis“ (Unterseite Dachdecker und Zimmerer).
   Stationsbau 08.12., P2/D3 10.12., D5 10.12.2026 spät: wieder eine eigene Station mit eigenem Haus (HW.dzHaus.hausNeu), keine gemeinsame Haus-Leiste.
   Leon 10.12. spät: „Es fehlt der Wow-Effekt: hier kann der Kunde einfach schieben.“ (R15) · „Text muss zur gewählten Option passen.“ (R8)
   Fragen: Hausmaße (drei Schieber; das Haus wächst beim Schieben mit, die große Zahl zeigt dabei die Dachfläche), Deckung (Reihen laufen beim
   Umschalten von der Traufe zum First neu hoch, Hinweis, ob die Deckung zur Neigung passt), Dämmung, Rinnen. Jede Option trägt ihren eigenen Satz.
   Blatt: Zeichnung, Materialliste, Richtpreis als Spanne (eigene runde Beispielpreise je m²), Quellen und Gesetz nur hinter „Mehr dazu“.
   Bei „Weiß ich nicht“ zur Dämmung zwei Zeilen „ohne Dämmung“ und „mit Dämmung“ statt einer sehr weiten Spanne (08.12.).
   Haus aus handwerk-dz_haus.js (N1, 09.12.). Braucht: data-hw-braucht="holz dz_haus"; rahmen (HW.fuehrung, HW.zahl, HW.buehne) lädt der Kern. */
(function () {
  'use strict';

  /* Beispielpreise je m², netto, frei gewählt und rund. Deckung: alte Deckung runter, Lattung bzw. Schalung, Bahn, neue Deckung, Arbeit.
     Dämmung: Zuschlag je m² gedämmter Dachfläche (zwischen den Sparren, über dem beheizten Haus). Keine Werte eines Betriebs. */
  var PREISE = { ton: [140, 180], dachstein: [115, 150], schiefer: [210, 280], zink: [190, 250], daemmung: [70, 110],
    rinneJeM: [55, 80], fallrohr: [150, 220] };   // Rinne je Meter Traufe (beide Seiten), je Fallrohr (zwei Stück)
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
  var ZB = HW.riss.bild;
  var DECKUNG = [
    { wert: 'ton', text: 'Tonziegel', info: 'Gebrannter Ton, die klassische rote Deckung.', grund: 'Hält 60 Jahre und länger und bleibt farbecht.', stoff: 'tonziegel', muster: 'ziegel', rdn: 22, min: 10, jeM2: 12, einheit: 'Tonziegel', mehr: 'Tonziegeln',
      wer: 'Flachdachziegel aus Ton', quelle: Q.baunetzZiegel, quelleName: 'BauNetz Wissen',
      bild: ZB.deckung('ton') },
    { wert: 'dachstein', text: 'Dachstein aus Beton', info: 'Schwerer und günstiger als Ton.', grund: 'Robust, sturmsicher und günstiger als Tonziegel.', stoff: 'dachstein', muster: 'ziegel', rdn: 22, min: 10, jeM2: 10.5, einheit: 'Dachsteine', mehr: 'Dachsteinen',
      wer: 'Dachsteine aus Beton mit hoch liegendem Falz', quelle: Q.bmi, quelleName: 'Datenblatt BMI',
      bild: ZB.deckung('dachstein') },
    { wert: 'schiefer', text: 'Schiefer', info: 'Naturstein, jede Platte von Hand gesetzt.', grund: 'Edel und sehr langlebig, wenn das Dach steil genug ist.', stoff: 'schiefer', muster: 'schiefer', rdn: 25, min: 15, einheit: 'm² Schiefer', mehr: 'Schiefer',
      wer: 'Schiefer in altdeutscher Deckung', quelle: Q.schiefer, quelleName: 'BauNetz Wissen',
      bild: ZB.deckung('schiefer') },
    { wert: 'zink', text: 'Zink mit Stehfalz', info: 'Bahnen aus Metall, auch für flache Dächer.', grund: 'Leicht und dicht, auch bei wenig Neigung.', stoff: 'zink', muster: 'blech', rdn: 3, min: 3, einheit: 'Blechbahnen', mehr: 'Stehfalz aus Zink',
      wer: 'Zink mit Stehfalz', quelle: Q.zink, quelleName: 'RHEINZINK',
      bild: ZB.deckung('zink') }
  ];
  var DAEMMUNG = [
    { wert: 'ja', text: 'Ja', info: 'Zwischen den Sparren, mit Dampfbremse.', grund: 'Das Gerüst steht dann sowieso, und das Haus bleibt warm.', bild: ZB.daemmung('ja') },
    { wert: 'nein', text: 'Nein', info: 'Nur die Deckung wird erneuert.', grund: 'Passt, wenn das Dach schon gut gedämmt ist.', bild: ZB.daemmung('nein') },
    { wert: 'offen', text: 'Weiß ich nicht', info: 'Der Betrieb rechnet beides.', grund: 'Du siehst beide Preise und entscheidest später.', bild: ZB.daemmung('offen') }
  ];
  function deckung(w) { for (var i = 0; i < DECKUNG.length; i++) if (DECKUNG[i].wert === w) return DECKUNG[i]; return DECKUNG[0]; }

  /* Das Haus mit gedecktem Satteldach kommt aus dem gemeinsamen Baustein handwerk-dz_haus.js (HW.dzHaus.dachrechner):
     Putzwände, Fenster mit Rahmen, Flügeln und Glas, Haustür, Traufe mit Rinne und Fallrohr, Ortgang, Schornstein, Reihen der Deckung,
     First, Dämmung und Sparren. Ids der Reihen ('reihe-l-0' …), 'first', 'ortgang-l/-r' (Name 'First'), Gruppen 'Deckung', 'Dämmung', 'Sparren'. */

  HW.station('dz_dachrechner', function (el, HW) {
    var haus = HW.dzHaus.hausNeu({ breite: 9, laenge: 11, neigung: 38, ueberstand: 0.3 });   // eigenes Haus dieser Station
    var pult = el.querySelector('[data-hw-pult]'), zahl = HW.zahl(el.querySelector('[data-hw-zahl]'));
    var z = { deckung: 'ton', daemmung: 'ja', rinne: true }, offen = {}, jetzt = null, timer = [], m = null, fue = null;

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
      r.rinneM = 2 * traufe;
      r.rin = z.rinne ? [r.rinneM * PREISE.rinneJeM[0] + 2 * PREISE.fallrohr[0], r.rinneM * PREISE.rinneJeM[1] + 2 * PREISE.fallrohr[1]] : [0, 0];
      r.deck = [r.deck[0] + r.rin[0], r.deck[1] + r.rin[1]];   // Rinnen gehören zum Dach: in beiden Spannen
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
    function quelle(d) { return ''; }   // Quellen stehen auf dem Blatt hinter „Mehr dazu“
    function quelleLink(d) { return '<a href="' + d.quelle + '" target="_blank" rel="noopener">' + HW.esc(d.quelleName) + '</a>'; }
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
      if ((jetzt !== 'deckung' && jetzt !== 'haus') || !m) { b.masse([]); return; }
      var P = m.punkte;
      b.masse([{ von: P.traufeL, bis: P.traufeR, versatz: [0, -700, -200] }, { von: P.traufeL, bis: P.firstL, versatz: [-700, 0, 0] }]);
    }
    var buehne = HW.buehne(el.querySelector('[data-hw-buehne]'), { label: 'Haus mit Satteldach als 3D-Modell', ansicht: 'schraeg' }, function (b) {
      // Kamera einmal auf ein großes Haus (11 × 13 m, 45°) ausrichten, dann das echte Modell: beim Schieben bleibt sie stehen
      HW.dzHaus.laden(b, HW.dzHaus.dachrechner(HW.dzHaus.hausNeu({ breite: 11, laenge: 13, neigung: 45, ueberstand: 0.3 }), 'ton'), { kamera: 'schraeg' });
      m = modell(); var bl = b.blick(); HW.dzHaus.laden(b, m, { fahrt: false }); if (bl) b.blick(bl); anwenden(b, 0);
    });
    /* Modell tauschen, ohne dass sich die Kamera bewegt (Leon R15: „Kamera ruhig, keine Sprünge“): das Haus wächst sichtbar mit */
    function neuLaden() { m = modell(); buehne.tu(function (b) { var bl = b.blick(); HW.dzHaus.laden(b, m, { fahrt: false }); if (bl) b.blick(bl); anwenden(b, 0); }); }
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
      // Die große Zahl ist der Richtpreis; nur beim Ändern der Hausmaße zeigt sie die Dachfläche
      if (jetzt === 'haus') zahl.zeige(r.A, 'm² Dachfläche', 0);
      else zahl.zeige(r.von, 'bis ' + HW.zahlText(r.bis, 0) + ' € ' + (r.zwei ? 'ohne Dämmung, netto' : 'Richtpreis, netto'), 0);
    }

    /* ---------- Hinweis zur Neigung unter den Deckungen (wird bei jeder Änderung neu geschrieben) ---------- */
    function passtZeigen() {
      var sec = pult.querySelector('.hw-frage[data-hw-frage-id="deckung"]'); if (!sec) return;
      var p = sec.querySelector('.hw-st-dz_dachrechner-passt');
      if (!p) { p = document.createElement('p'); p.className = 'hw-st-dz_dachrechner-passt'; p.setAttribute('aria-live', 'polite'); sec.appendChild(p); }
      var x = passtSatz(deckung(z.deckung)); p.innerHTML = x.st === 'gut' ? '' : x.html; p.hidden = x.st === 'gut'; p.setAttribute('data-hw-dr-stufe', x.st);
    }
    function hausWert() { return { breite: haus.breite, laenge: haus.laenge, neigung: haus.neigung }; }

    /* ---------- Führung: Hausmaße (Schieber), Deckung, Dämmung, Rinnen ---------- */
    var hausUhr = 0, ladeUhr = 0, ladeZuletzt = 0;
    function hausGeschoben(fest) {   // das Haus wächst beim Schieben mit: höchstens alle 90 ms neu gebaut, beim Loslassen sofort
      stoppReihen(); jetzt = 'haus'; clearTimeout(hausUhr); clearTimeout(ladeUhr);
      var warte = 90 - (Date.now() - ladeZuletzt);
      function los() { ladeUhr = 0; ladeZuletzt = Date.now(); neuLaden(); }
      if (fest || warte <= 0) los(); else ladeUhr = setTimeout(los, warte);
      zahlZeigen(); passtZeigen();
      if (fest) hausUhr = setTimeout(function () { if (jetzt !== 'haus') return; jetzt = null; buehne.tu(function (b) { masse(b); }); zahlZeigen(); }, 1600);
    }
    fue = HW.fuehrung(el, {
      satz: false,
      einstieg: 'haus',
      fragen: [
        { id: 'haus', art: 'mass', kurz: 'Haus', frage: 'Wie groß ist das Haus?',
          anzeige: function (w) { return w ? HW.zahlText(w.breite, 2) + ' × ' + HW.zahlText(w.laenge, 2) + ' m, ' + HW.zahlText(w.neigung, 0) + '°' : haus.text(); },
          zoll: [{ key: 'breite', name: 'Breite', min: 6, max: 12, schritt: 0.1, wert: 9, einheit: 'm', nachkomma: 2 },
                 { key: 'laenge', name: 'Länge', min: 6, max: 14, schritt: 0.1, wert: 11, einheit: 'm', nachkomma: 2 },
                 { key: 'neigung', name: 'Neigung', min: 15, max: 50, schritt: 1, wert: 38, einheit: '°', nachkomma: 0, teilung: 1 }] },
        { id: 'deckung', art: 'wahl', kurz: 'Deckung', frage: 'Womit soll gedeckt werden?', optionen: DECKUNG, vorschlag: 'ton',
          begruendung: 'Passt zu deiner Dachneigung und hält viele Jahrzehnte.' },
        { id: 'daemmung', art: 'wahl', kurz: 'Dämmung', frage: 'Soll das Dach dabei gedämmt werden?', optionen: DAEMMUNG, vorschlag: 'ja',
          begruendung: 'Das Gerüst steht dann sowieso, und das Haus bleibt warm.' },
        { id: 'rinne', art: 'janein', kurz: 'Rinnen', frage: 'Sollen Rinnen und Fallrohre gleich mit erneuert werden?', vorschlag: true,
          begruendung: 'Das Gerüst steht ohnehin, und neue Rinnen halten so lange wie das neue Dach.' }
      ],
      beiStart: function (a) {
        stoppReihen();
        z.deckung = a.deckung; z.daemmung = a.daemmung; z.rinne = a.rinne !== false; offen = {}; jetzt = null;
        if (a.haus) haus.setze(a.haus);
        neuLaden(); passtZeigen(); zahlZeigen();
      },
      beiFrage: function (id) {
        if (id === 'haus') return;   // die Zahl wechselt erst beim Schieben
        jetzt = id;
        buehne.tu(function (b) { anwenden(b, 0); });
        zahlZeigen();
      },
      beiAntwort: function (id, wert, a, info) {
        if (id === 'haus') {
          haus.setze(wert); hausGeschoben(info.fest);
          if (info.fest) HW.ereignis('Dachrechner: Haus', haus.text(), el);
          return;
        }
        if (id === 'rinne') { z.rinne = !!wert; zahlZeigen(); return; }
        if (id === 'deckung') {
          var neu = wert !== z.deckung;
          z.deckung = wert;
          if (neu) reihenLaufen();
          passtZeigen(); zahlZeigen();
        } else {
          z.daemmung = wert;
          buehne.tu(function (b) { anwenden(b, 300); });
          zahlZeigen();
        }
        if (info.fest) HW.ereignis('Dachrechner: ' + (id === 'deckung' ? 'Deckung' : 'Dämmung'), String(wert), el);
      },
      zettel: function () { return zettel(); }
    });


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
    /* Die Fragen des Planers in seiner Reihenfolge und mit seinen Wörtern (Leon R1, Regel 5) */
    function felder(dText) {
      return [['Haus', haus.text()], ['Deckung', deckung(z.deckung).text], ['Dämmung', dText], ['Rinnen', z.rinne ? 'Ja' : 'Nein']]
        .map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + HW.esc(f[1]) + '</dd></div>'; }).join('');
    }
    function zettel() {
      var r = werte(), d = r.d, ps = passtSatz(d), dm = z.daemmung, euro = ' €';
      var mengeText = d.jeM2 ? 'rund ' + HW.zahlText(r.menge, 0) + ' Stück' : d.wert === 'schiefer' ? HW.zahlText(r.menge, 0) + ' m²' : r.menge + ' Bahnen, je ' + HW.meter(r.s);
      var titel = 'Neues Dach mit ' + d.mehr;
      var dText = dm === 'ja' ? 'Ja' : dm === 'nein' ? 'Nein' : 'Weiß ich nicht';
      var zeilen = [[d.text, mengeText]];
      if (d.jeM2) zeilen.push(['Traglatten 30 × 50 mm', HW.zahlText(Math.ceil(r.A / LATTABSTAND / 10) * 10, 0) + ' m']);
      else zeilen.push(['Holzschalung', HW.zahlText(Math.ceil(r.A), 0) + ' m²']);
      zeilen.push([d.wert === 'zink' ? 'Trennlage unter dem Blech (schützt das Zink von unten)' : 'Unterdeckbahn', HW.zahlText(Math.ceil(r.A * (1 + BAHN_UEBERLAPPUNG)), 0) + ' m²']);
      // Konterlatten (Lüftung unter der Deckung, wie Station 5), Sparrenabstand 62,5 cm wie dort; Ortgang an beiden Giebeln. Faustregeln.
      zeilen.push(['Konterlatten 30 × 50 mm', HW.zahlText(Math.ceil(r.A / 0.625 / 10) * 10, 0) + ' m']);
      zeilen.push(['First', HW.meter(r.traufe)]);
      zeilen.push([d.wert === 'zink' ? 'Ortgangblech, beide Giebel' : d.wert === 'schiefer' ? 'Ortgang, beide Giebel' : 'Ortgangziegel, beide Giebel', HW.meter(4 * r.s)]);
      if (dm !== 'nein') zeilen.push(['Dämmung zwischen den Sparren' + (dm === 'offen' ? ', falls gewünscht' : ''), HW.zahlText(Math.ceil(r.Ad), 0) + ' m²']);
      if (z.rinne) { zeilen.push(['Dachrinne, beide Traufen', HW.meter(r.rinneM)]); zeilen.push(['Fallrohre', '2 Stück']); }
      var liste = '<table class="hw-liste"><thead><tr><th>Material</th><th class="hw-zahlspalte">Menge</th></tr></thead><tbody>' +
        zeilen.map(function (x) { return '<tr><td>' + HW.esc(x[0]) + '</td><td class="hw-zahlspalte">' + x[1] + '</td></tr>'; }).join('') + '</tbody></table>';
      var p = PREISE[d.wert], q = PREISE.daemmung;
      var posten = '<dl class="hw-zeilen"><div><dt>Deckung: ' + HW.zahlText(r.A, 0) + ' m² zu ' + p[0] + ' bis ' + p[1] + euro + ' je m²</dt><dd>' +
        HW.euroSpanne(Math.round(r.A * p[0] / 10) * 10, Math.round(r.A * p[1] / 10) * 10) + '</dd></div>';
      if (z.rinne) posten += '<div><dt>Rinnen ' + HW.meter(r.rinneM) + ' und 2 Fallrohre</dt><dd>' + HW.euroSpanne(Math.round(r.rin[0] / 10) * 10, Math.round(r.rin[1] / 10) * 10) + '</dd></div>';
      if (dm !== 'nein') posten += '<div><dt>Dämmung: ' + HW.zahlText(r.Ad, 0) + ' m² zu ' + q[0] + ' bis ' + q[1] + euro + ' je m²' + (dm === 'offen' ? ', falls gewünscht' : '') + '</dt><dd>' +
        HW.euroSpanne(Math.round(r.daem[0] / 10) * 10, Math.round(r.daem[1] / 10) * 10) + '</dd></div>';
      posten += '</dl>';
      var vorn =
        '<div><p class="hw-zettel-marke">Dein Ergebnis</p><h3>' + HW.esc(titel) + '</h3></div>' +
        '<div class="hw-zettel-zeichnung">' + zeichnung(r) + '</div>' +
        '<dl class="hw-zeilen">' + felder(dText) + '<div><dt>Dachfläche, beide Seiten</dt><dd>' + HW.zahlText(r.A, 0) + ' m²</dd></div></dl>' +
        (ps.st !== 'gut' ? '<p class="hw-st-dz_dachrechner-passt" data-hw-dr-stufe="' + ps.st + '">' + ps.html + '</p>' : '') +
        liste + posten +
        preisBlock(r) +
        '<p class="hw-hinweis">Beispielpreise. Dein Betrieb hinterlegt die eigenen.</p>' +
        '<details class="hw-alle hw-dz-mehr"><summary>Mehr dazu</summary>' +
        '<p>So rechnet die Seite: 2 Dachseiten × ' + HW.meter(r.s) + ' vom Dachrand bis zum First × ' + HW.meter(r.traufe) +
        ' Länge, mit 30 cm Überstand. Dazu 5 % Verschnitt. Gauben und Kehlen sind nicht eingerechnet.</p>' +
        '<p>Wird die Deckung samt Lattung erneuert, verlangt das Gebäudemodernisierungsgesetz (früher GEG, Anlage 7) meist auch eine Dämmung. ' +
        'Ausnahmen prüft dein Betrieb (<a href="' + Q.gesetz + '" target="_blank" rel="noopener">gesetze-im-internet.de</a>).</p>' +
        '<p>Mindestneigung der Deckung: ' + quelleLink(d) + '. Bedarf je m²: <a href="' + Q.bedarf + '" target="_blank" rel="noopener">deutschland-rechner.de</a>. ' +
        'Lattung, Konterlatten, Ortgang, Bahn und Zinkbahnen: Faustregeln.</p>' +
        '</details>';
      var hinten =
        '<dl class="hw-zeilen"><div><dt>Von</dt><dd>Lars Beispiel, 48431 Rheine</dd></div>' +
        felder(dText) +
        '<div><dt>Dachfläche</dt><dd>' + HW.zahlText(r.A, 0) + ' m²</dd></div>' +
        (r.zwei ? '<div><dt>Richtpreis ohne Dämmung</dt><dd>' + HW.euroSpanne(r.ohne[0], r.ohne[1]) + ' netto</dd></div>' +
          '<div><dt>Richtpreis mit Dämmung</dt><dd>' + HW.euroSpanne(r.mit[0], r.mit[1]) + ' netto</dd></div>'
          : '<div><dt>Richtpreis</dt><dd>' + HW.euroSpanne(r.von, r.bis) + ' netto</dd></div>') +
        '</dl>' +
        '<ul class="hw-anhaenge"><li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 4.5 5 10a1.8 1.8 0 0 0 2.5 2.5l6-6a3.2 3.2 0 0 0-4.5-4.5l-6 6a4.6 4.6 0 0 0 6.5 6.5L14 10"/></svg>dachrechner-ergebnis.pdf</li>' +
        '<li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 4.5 5 10a1.8 1.8 0 0 0 2.5 2.5l6-6a3.2 3.2 0 0 0-4.5-4.5l-6 6a4.6 4.6 0 0 0 6.5 6.5L14 10"/></svg>materialliste.csv</li></ul>';
      return { vorn: vorn, hinten: hinten };
    }
  });
})();
