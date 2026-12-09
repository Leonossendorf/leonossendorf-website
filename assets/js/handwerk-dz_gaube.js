/* handwerk-dz_gaube.js: Station „Gauben-Planer“ (Unterseite Dachdecker und Zimmerer). Helfer C 09.12., D3 10.12., D5 10.12.2026 spät.
   Seit D5 wieder eine eigene Station mit eigenem Haus (HW.dzHaus.hausNeu, 9,00 × 11,00 m), keine gemeinsame Haus-Leiste, keine Reiter.
   Leon 10.12. spät: „hier kann der Kunde einfach schieben“ (R15) · „Text muss zur gewählten Option passen“ (R8) · „Kamera ruhig, keine Sprünge“.
   Fragen untereinander (HW.fuehrung): Form (Schlepp-, Satteldach-, Flachdachgaube), Breite (Schieber), Lage, Fenster, Verkleidung, Dachneigung (Schieber).
   Jede Option trägt ihren eigenen Satz. Beim Schieben wird die Gaube neu gebaut (höchstens alle 90 ms), die Kamera bleibt stehen.
   3D (N1, 09.12.): Haus aus handwerk-dz_haus.js, Gaube mit Wangen, Front, Fenstern mit Flügeln, eigener Deckung, Stirnbrett, Rinne und Anschlussblechen.
   Zettel: Ansicht der Gaube mit Maßen, die Angaben in der Reihenfolge der Fragen, Beispielpreise aufgeschlüsselt, Hinweis zu Baugenehmigung und Statik.
   Faustwerte ohne Quelle (eigene Annahmen): Gaubenfront 0,90 m hinter der Außenwand, Brüstung 45 cm über dem Dach, Dach der Schleppgaube 15°,
   Flachdach 3°, Satteldachgaube mit der Neigung des Hausdachs. Preise: frei gewählte Beispielwerte, netto (PREIS unten). */
(function () {
  'use strict';
  if (!window.HW) return;
  var NB = ' ';

  var ZB = HW.riss.bild;
  var FORMEN = [
    { wert: 'schlepp', text: 'Schleppgaube', info: 'Ein Dach mit wenig Neigung, viel Stehhöhe.', grund: 'Bringt mit wenig Aufwand die meiste Stehhöhe und viel Licht unters Dach.', bild: ZB.gaube('schlepp') },
    { wert: 'sattel', text: 'Satteldachgaube', info: 'Kleines Spitzdach, wirkt wie ein Haus im Dach.', grund: 'Passt sich dem Hausdach an und wirkt klassisch.', bild: ZB.gaube('sattel') },
    { wert: 'flach', text: 'Flachdachgaube', info: 'Gerade Linie, modern und geräumig.', grund: 'Viel Raum innen und eine klare, moderne Linie.', bild: ZB.gaube('flach') }
  ];
  var LAGEN = [
    { wert: 'links', text: 'Links', info: 'Näher am linken Giebel.', grund: 'Licht genau dort, wo der Raum es braucht.', bild: ZB.gaubeLage('links') },
    { wert: 'mitte', text: 'Mitte', info: 'Genau in der Mitte der Dachfläche.', grund: 'Mittig wirkt das Haus von der Straße aus ruhig und ausgewogen.', bild: ZB.gaubeLage('mitte') },
    { wert: 'rechts', text: 'Rechts', info: 'Näher am rechten Giebel.', grund: 'Licht genau dort, wo der Raum es braucht.', bild: ZB.gaubeLage('rechts') }
  ];
  var FENSTER = [
    { wert: 'eins', text: 'Ein großes Fenster', info: 'Kippflügel, viel Glas am Stück.', grund: 'Freier Blick ohne Pfosten in der Mitte.', bild: ZB.gaubeFenster('eins') },
    { wert: 'zwei', text: 'Zwei Flügel', info: 'Beide drehen nach innen auf.', grund: 'Viel Licht, und jeder Flügel lässt sich leicht öffnen und putzen.', bild: ZB.gaubeFenster('zwei') },
    { wert: 'band', text: 'Fensterband über die ganze Breite', info: 'Licht von Wange zu Wange.', grund: 'Das meiste Licht, der Raum wirkt größer.', bild: ZB.gaubeFenster('band') }
  ];
  var VERKLEIDUNG = [
    { wert: 'schiefer', text: 'Schiefer', info: 'Dunkle Schuppen aus Naturstein.', grund: 'Hält Jahrzehnte ohne Anstrich und passt zu fast jedem Ziegel.', stoff: 'schiefer', farbe: '#3d4247', bild: ZB.verkleidung('schiefer') },
    { wert: 'zink', text: 'Zink', info: 'Blech mit stehenden Falzen.', grund: 'Schlank, dicht und fast ohne Pflege.', stoff: 'zink', farbe: '#8f979b', bild: ZB.verkleidung('zink') },
    { wert: 'holz', text: 'Lärchenholz', info: 'Waagerechte Bretter aus Lärche.', grund: 'Warm und natürlich, wird mit der Zeit silbergrau.', stoff: 'holz', farbe: '#a98159', bild: ZB.verkleidung('holz') },
    { wert: 'putz', text: 'Putz wie das Haus', info: 'Gleicher Putz wie die Hauswand.', grund: 'Die Gaube fügt sich unauffällig ins Haus ein.', stoff: 'putz', farbe: null, bild: ZB.verkleidung('putz') }
  ];
  /* Beispielpreise, netto, frei gewählt und rund. Aus keinem Angebot und keiner Preisliste. Dein Betrieb hinterlegt die eigenen. */
  var PREIS = {
    zimmerGrund: 2400, zimmerJeM: 1300,                    // Gaube abbinden und aufstellen, Sparren auswechseln
    dachGrund: 900, dachJeM: 650,                          // Dach der Gaube, Anschluss ans Hausdach, Blech
    form: { schlepp: [1, 1], flach: [1.05, 0.9], sattel: [1.3, 1.35] },   // Faktor Zimmerer, Faktor Dach
    verkleidungJeM2: { schiefer: 190, zink: 210, holz: 120, putz: 95 },
    fluegel: 850, gross: 1500,                             // je Fensterflügel bzw. ein großes Fenster
    geruest: 1200,                                         // Gerüst und Baustelle
    von: 0.9, bis: 1.2
  };
  function finde(l, w) { for (var i = 0; i < l.length; i++) if (l[i].wert === w) return l[i]; return l[0]; }

  /* ---------- Das Modell (mm, Z oben) ----------
     Haus, Deckung, Schornstein und zwei Dachfenster mit Eindeckrahmen (hinten) kommen aus handwerk-dz_haus.js (HW.dzHaus).
     Hier entsteht nur die Gaube: Wangen und Front in der gewählten Verkleidung, Fenster mit Blendrahmen, Flügeln, Glas und Fensterbank,
     Dach der Gaube mit eigener Deckung, Stirnbrett, Untersicht und Rinne, Anschlussbleche aus Zink an Wangen und Brust. */
  var VSTOFF = { schiefer: 'dzSchieferWand', zink: 'dzZinkWand', holz: 'dzLaerche', putz: 'dzPutz' };
  function modell(h, g) {
    var DH = HW.dzHaus, G = DH.masse(h, { deckung: 'ton' }), R = DH.R, P = DH.P, WELT = DH.WELT;
    var B = G.B, L = G.L, ta = G.ta, Z0 = G.Z0, kontext = DH.huelle(G).concat(DH.deckung(G, { gruppe: 'Dach' }).teile);
    // zwei Dachfenster hinten, rechts vom Schornstein
    var yDf = (G.B / 2 + G.ue) / G.c * 0.42;
    kontext = kontext.concat(DH.dachfenster(G, 1, L * 0.06, yDf), DH.dachfenster(G, 1, L * 0.27, yDf));
    var z0 = G.oben;
    var S = new DH.Sammlung({ waehlbar: false });
    var ver = finde(VERKLEIDUNG, g.verkleidung), vst = VSTOFF[ver.wert] || 'dzPutz';
    var VK = { gruppe: 'Verkleidung', name: 'Verkleidung ' + ver.text }, FE = { gruppe: 'Fenster', name: 'Fenster' }, GD = { gruppe: 'Gaubendach', name: 'Dach der Gaube' };
    var vk = S.netz(vst, VK);

    // Lage und Höhe der Gaube auf der vorderen Dachfläche
    var w = g.breite * 1000, xc = g.lage === 'links' ? -L / 4 : g.lage === 'rechts' ? L / 4 : 0;
    var rand = 1100; xc = Math.max(-L / 2 + rand + w / 2, Math.min(L / 2 - rand - w / 2, xc));
    var xL = xc - w / 2, xR = xc + w / 2, yF = -B / 2 + 900, zB = z0(yF), dW = 120;
    var tg = g.form === 'schlepp' ? Math.tan(15 * Math.PI / 180) : g.form === 'flach' ? Math.tan(3 * Math.PI / 180) : 0;
    var hF;
    if (g.form === 'sattel') hF = Math.min(1750, Z0 + (B / 2 - 500) * ta - (w / 2) * ta - zB);
    else hF = Math.min(1750, -600 * (ta - tg) + Z0 + (B / 2) * ta + yF * tg - zB);
    hF = Math.max(1150, hF);
    var zT = zB + hF, yS, zS, yR = 0, zR = 0, yE;
    if (g.form === 'sattel') { zR = zT + (w / 2) * ta; yR = (zR - Z0) / ta - B / 2; yE = (zT - Z0) / ta - B / 2; }
    else {   // Anschluss: Sparrenebene der Gaube trifft die Hausdeckung so, dass beide Deckungen bündig liegen
      var Zj = Z0 - (DH.DECK.ton.D + DH.DECK.ton.stufe / 2) / Math.cos(Math.atan(tg));
      yS = (zT - yF * tg - Zj - (B / 2) * ta) / (ta - tg); zS = zT + (yS - yF) * tg;
    }

    // Wangen (Seitenwände): Dreiecke in der Y/Z-Ebene, dW dick
    var FW = function (x0) { return R([x0, 0, 0], [0, 1, 0], [0, 0, 1], [1, 0, 0]); };
    [xL, xR].forEach(function (x) {
      var pts = g.form === 'sattel' ? [[yF, zB - 80], [yF, zT], [yE, zT]] : [[yF, zB - 80], [yF, zT], [yS, zS]];
      vk.prisma(FW(x - dW / 2), pts, 0, dW);
    });
    // Front (Rahmen um die Fensteröffnung) und Giebel der Satteldachgaube
    var bru = 450, sturz = 200, oW = g.fenster === 'band' ? w - 2 * dW - 60 : g.fenster === 'eins' ? Math.min(w - 2 * dW - 260, 1600) : Math.min(w - 2 * dW - 260, 2000);
    oW = Math.max(700, oW);
    var oL = xc - oW / 2, oR = xc + oW / 2, oU = zB + bru, oO = zT - sturz, yv = yF - 30, Tf = dW + 30;
    var WF = R([0, yv, 0], [1, 0, 0], [0, 0, 1], [0, -1, 0]);   // Außenfläche der Front, X entlang, Y hoch, Z nach vorn
    var fx0 = xL - dW / 2, fx1 = xR + dW / 2;
    vk.kiste(WF, fx0, fx1, zB - 80, oU - 30, -Tf, 0).kiste(WF, fx0, fx1, oO, zT, -Tf, 0);
    if (oL > fx0 + 5) vk.kiste(WF, fx0, oL, oU - 30, oO, -Tf, 0).kiste(WF, oR, fx1, oU - 30, oO, -Tf, 0);
    if (g.form === 'sattel') vk.prisma(WF, [[fx0, zT], [fx1, zT], [xc, zR - 30]], -Tf, 0);
    // Fenster
    var n = g.fenster === 'eins' ? 1 : g.fenster === 'zwei' ? 2 : Math.max(3, Math.round(oW / 800));
    DH.fenster(S, WF, { u0: oL, u1: oR, z0: oU, z1: oO, fluegel: n, tief: 40, rahmenTiefe: 70, bankVor: 60, bankStoff: 'dzZink', extra: FE });

    // Anschlussbleche aus Zink auf der Deckung: entlang der Wangen und unter der Front (Brustblech)
    var zi = S.netz('dzZink', { gruppe: 'Gaubendach', name: 'Anschlussblech' }), FV = G.seite(-1), AV = DH.ankerVon(FV), oben = G.D + G.stufe + 3;
    var lok = function (y) { return (y + B / 2 + G.ue) / G.c; }, xl = function (x) { return x + G.Lr / 2; };
    var yEnde = g.form === 'sattel' ? yE : yS;
    zi.kiste(FV, xl(fx0) - 110, xl(fx1) + 110, lok(yv) - 170, lok(yv) + 10, oben, oben + 6, AV);
    zi.kiste(FV, xl(fx0) - 110, xl(fx0), lok(yv), lok(yEnde) + 80, oben, oben + 6, AV).kiste(FV, xl(fx1), xl(fx1) + 110, lok(yv), lok(yEnde) + 80, oben, oben + 6, AV);
    // Kappleisten: schmale Bleche an Wangen und Brust, 12 cm über der Deckung
    [[fx0 - 8, fx0], [fx1, fx1 + 8]].forEach(function (q) {
      var pts = [[yv, z0(yv) - 20], [yEnde, z0(yEnde) - 20], [yEnde, z0(yEnde) + 120], [yv, z0(yv) + 120]];
      zi.prisma(R([q[0], 0, 0], [0, 1, 0], [0, 0, 1], [1, 0, 0]), pts, 0, q[1] - q[0]);
    });
    zi.kiste(WF, fx0 - 8, fx1 + 8, zB - 60, zB + 110, 0, 8);

    // Dach der Gaube
    var gue = 250, dach = S.netz(g.form === 'flach' ? 'dzZink' : 'dzTon', GD), rah = S.netz('dzRahmen', GD), unt = S.netz('dzUntersicht', GD), ri = S.netz('dzZink', { gruppe: 'Gaubendach', name: 'Rinne' });
    var DK = DH.DECK.ton;
    function rinne(F, x0, x1, y, z) {
      var Rr = 52, a = [], i_ = [], k, th;
      var Fr = R(P(F, 0, y, z), F.X, norm2(F.Y, -1), [0, 0, 1]);
      for (k = 0; k <= 10; k++) { th = Math.PI * k / 10; a.push([Rr * Math.cos(th), -Rr * Math.sin(th), Math.cos(th), -Math.sin(th)]); }
      for (k = 10; k >= 0; k--) { th = Math.PI * k / 10; i_.push([(Rr - 3) * Math.cos(th), -(Rr - 3) * Math.sin(th), -Math.cos(th), Math.sin(th)]); }
      ri.zug(Fr, a, x0, x1).zug(Fr, i_, x0, x1);
      ri.zylinder(P(Fr, x0, Rr + 5, 3), P(Fr, x1, Rr + 5, 3), 8, { seg: 8 });
    }
    function norm2(v, f) { var x = [v[0], v[1], 0], l = Math.sqrt(x[0] * x[0] + x[1] * x[1]) || 1; return [x[0] / l * f, x[1] / l * f, 0]; }
    if (g.form === 'sattel') {
      var ze = zT - gue * 0.7 * ta, cR = Math.cos(G.a), sR = Math.sin(G.a), tief = yR - (yF - gue);
      [-1, 1].forEach(function (s) {
        var xe = s < 0 ? xL - gue * 0.7 : xR + gue * 0.7;
        var F = s > 0 ? R([xe, yF - gue, ze], [0, 1, 0], [-cR, 0, sR], [sR, 0, cR]) : R([xe, yR, ze], [0, -1, 0], [cR, 0, sR], [-sR, 0, cR]);
        var Sl = Math.abs(xe - xc) / cR, A = DH.ankerVon(F, 0, -30, 0);
        for (var y = -30; y < Sl; y += DK.R) dach.keil(F, 0, tief, y, Math.min(Sl + 4, y + DK.R), 0, DK.D + DK.stufe, DK.D, A);
        unt.kiste(F, 0, tief, -30, Sl, -200, 0, A);
        rah.kiste(F, 0, tief, -56, -30, -215, DK.D - 6, A);                     // Traufbrett
        var xv = s > 0 ? -25 : tief, xv1 = s > 0 ? 0 : tief + 25;
        rah.kiste(F, xv, xv1, -56, Sl + 20, -215, DK.D - 6, A);                 // Ortgangbrett vorn
        var xo = s > 0 ? -46 : tief - 145, xo1 = s > 0 ? 145 : tief + 46;
        dach.kiste(F, xo, xo1, -30, Sl, DK.D + DK.stufe, DK.D + DK.stufe + 22, A);   // Ortgangziegel
        rinne(F, 0, tief, -56 - 58, -20);
      });
      // Firstziegel der Gaube
      var zF = zR + (DK.D) / cR + 18;
      dach.zylinder([xc, yF - gue - 20, zF], [xc, yR, zF], 105, { seg: 14, kappen: true });
    } else {
      var yA2 = yF - gue, zA = zT - gue * tg, lang = Math.sqrt(Math.pow(yS - yA2, 2) + Math.pow(zS - zA, 2)) + 25, bx = w + 2 * gue * 0.6, cg = Math.cos(Math.atan(tg)), sg2 = Math.sin(Math.atan(tg));
      var F2 = R([xc - bx / 2, yA2, zA], [1, 0, 0], [0, cg, sg2], [0, -sg2, cg]), A2 = DH.ankerVon(F2, 0, -30, 0);
      if (g.form === 'flach') {
        dach.kiste(F2, 0, bx, -30, lang, 0, 40, A2);
        for (var x = 260; x < bx - 20; x += 520) dach.kiste(F2, x - 7, x + 7, -30, lang, 40, 66, A2);
        rah.kiste(F2, -30, bx + 30, -60, -30, -230, 120, A2);                  // Attika vorn (Stirnblech)
        rah.kiste(F2, -30, 0, -30, lang, -230, 120, A2).kiste(F2, bx, bx + 30, -30, lang, -230, 120, A2);
      } else {
        for (var y2 = -30; y2 < lang; y2 += DK.R) dach.keil(F2, 0, bx, y2, Math.min(lang, y2 + DK.R), 0, DK.D + DK.stufe, DK.D, A2);
        rah.kiste(F2, -25, bx + 25, -56, -30, -215, DK.D - 6, A2);            // Traufbrett
        rah.kiste(F2, -25, 0, -56, lang, -215, DK.D - 6, A2).kiste(F2, bx, bx + 25, -56, lang, -215, DK.D - 6, A2);
        dach.kiste(F2, -46, 145, -30, lang, DK.D + DK.stufe, DK.D + DK.stufe + 22, A2).kiste(F2, bx - 145, bx + 46, -30, lang, DK.D + DK.stufe, DK.D + DK.stufe + 22, A2);
        rinne(R(F2.O, F2.X, [0, 1, 0], [0, 0, 1]), -40, bx + 40, -56 - 58, -40);
      }
      unt.kiste(F2, 0, bx, -30, lang, -200, 0, A2);
    }
    var teile = S.liste();
    // Fenster gruppenweise sichtbar machen (b.plan) braucht die Gruppen Verkleidung, Fenster, Gaubendach
    return {
      name: 'Haus mit Dachgaube', teile: teile, kontext: kontext,
      masse: { breite: w, front: hF, glas: (oW - 140 * n) * (oO - oU - 140) / 1e6, verkleidung: verkleidungsFlaeche() },
      gruppen: [{ id: 'Verkleidung', hub: 0.4 }, { id: 'Fenster', richtung: [0, -1, 0], weite: 0.2 }, { id: 'Gaubendach', hub: 0.8 }]
    };
    function verkleidungsFlaeche() {
      var tief2 = g.form === 'sattel' ? yE - yF : yS - yF, wangen = 2 * 0.5 * tief2 * hF / 1e6;
      var front = (w * hF - oW * (oO - oU)) / 1e6 + (g.form === 'sattel' ? 0.5 * w * (zR - zT) / 1e6 : 0);
      return Math.max(0, wangen + front);
    }
    void WELT;
  }

  function preis(g, m) {
    var wm = g.breite, f = PREIS.form[g.form] || [1, 1], zl = [];
    zl.push(['Zimmerarbeiten', 'Gaube abbinden und aufstellen, Sparren auswechseln', (PREIS.zimmerGrund + PREIS.zimmerJeM * wm) * f[0]]);
    zl.push(['Dach der Gaube', 'Eindeckung, Anschluss ans Hausdach, Blech', (PREIS.dachGrund + PREIS.dachJeM * wm) * f[1]]);
    zl.push(['Verkleidung', HW.zahlText(m.masse.verkleidung, 1) + NB + 'm² ' + finde(VERKLEIDUNG, g.verkleidung).text, m.masse.verkleidung * PREIS.verkleidungJeM2[g.verkleidung]]);
    var n = g.fenster === 'eins' ? 1 : g.fenster === 'zwei' ? 2 : Math.max(3, Math.round((wm - 0.3) / 0.8));
    zl.push(['Fenster', g.fenster === 'eins' ? 'ein großes Fenster' : n + ' Flügel', g.fenster === 'eins' ? PREIS.gross : PREIS.fluegel * n]);
    zl.push(['Gerüst und Baustelle', 'aufbauen, sichern, abbauen', PREIS.geruest]);
    var s = 0; zl.forEach(function (z) { s += z[2]; });
    return { zeilen: zl, summe: s, von: Math.floor(s * PREIS.von / 100) * 100, bis: Math.ceil(s * PREIS.bis / 100) * 100 };
  }

  HW.dzGaube = function (wurzel, o) {
    o = o || {};
    var haus = HW.dzHaus.hausNeu({ breite: 9, laenge: 11, neigung: 38, ueberstand: 0.3 });   // eigenes Haus dieser Station
    var zahl = HW.zahl(wurzel.querySelector('[data-hw-zahl]'));
    var SCHAU = { form: 'schlepp', breite: 2.5, lage: 'mitte', fenster: 'zwei', verkleidung: 'schiefer' };
    var jetzt = null, jetztUhr = 0, ladeUhr = 0, ladeZuletzt = 0;
    var g = {}, offen = {}, k; for (k in SCHAU) g[k] = SCHAU[k];
    var TEILE = { form: ['Gaubendach'], fenster: ['Fenster'], verkleidung: ['Verkleidung'] };
    var m = modell(haus, g);
    function farben(b) {
      Object.keys(TEILE).forEach(function (id) { TEILE[id].forEach(function (gr) { b.plan(gr, !!offen[id], { dauer: 0 }); }); });
    }
    var buehne = HW.buehne(wurzel.querySelector('[data-hw-buehne]'), { label: 'Haus mit Dachgaube als 3D-Modell', grundriss: false, ansicht: 'iso' }, function (b) {
      HW.dzHaus.laden(b, m, { kamera: { richtung: [-0.55, -1, 0.5] } }); farben(b);
    });
    /* Neu bauen, ohne dass sich die Kamera bewegt (Leon R15). Beim Schieben höchstens alle 90 ms, beim Loslassen sofort. */
    function neu(sofort) {
      clearTimeout(ladeUhr);
      var warte = 90 - (Date.now() - ladeZuletzt);
      function los() { ladeUhr = 0; ladeZuletzt = Date.now(); m = modell(haus, g); buehne.tu(function (b) { var bl = b.blick(); HW.dzHaus.laden(b, m, { fahrt: false }); if (bl) b.blick(bl); farben(b); }); zahlFrage(); }
      if (sofort !== false || warte <= 0) los(); else ladeUhr = setTimeout(los, warte);
    }
    /* Große Zahl: der Richtpreis; beim Schieben kurz das geschobene Maß */
    function zahlFrage() {
      if (jetzt === 'breite') return zahl.zeige(g.breite, 'm Breite', 2);
      if (jetzt === 'neigung') return zahl.zeige(haus.neigung, '° Dachneigung', 0);
      var p = preis(g, m); zahl.zeige(p.von, 'bis ' + HW.zahlText(p.bis, 0) + ' € Richtpreis, netto', 0);
    }
    function maxBreite() { return Math.max(2, Math.min(4.5, Math.floor((haus.laenge - 2.4) * 10) / 10)); }

    var ctl = HW.fuehrung(wurzel, {
      satz: false,
      fragen: [
        { id: 'form', art: 'wahl', kurz: 'Form', frage: 'Welche Gaube soll es werden?', optionen: FORMEN, vorschlag: 'schlepp',
          begruendung: 'Bringt mit wenig Aufwand die meiste Stehhöhe und viel Licht unters Dach.' },
        { id: 'breite', art: 'mass', kurz: 'Breite', frage: 'Wie breit soll die Gaube werden?',
          zoll: { name: 'Breite', min: 1.5, max: maxBreite(), schritt: 0.05, wert: 2.5, einheit: 'm', nachkomma: 2 },
          vorschlag: 'Platz für ein breites Doppelfenster, und das Dach behält seine ruhige Fläche.' },
        { id: 'lage', art: 'wahl', kurz: 'Lage', frage: 'Wo soll sie auf dem Dach sitzen?', optionen: LAGEN, vorschlag: 'mitte',
          begruendung: 'Mittig wirkt das Haus von der Straße aus ruhig und ausgewogen.' },
        { id: 'fenster', art: 'wahl', kurz: 'Fenster', frage: 'Welche Fenster soll die Gaube bekommen?', optionen: FENSTER, vorschlag: 'zwei',
          begruendung: 'Viel Licht, und jeder Flügel lässt sich leicht öffnen und putzen.' },
        { id: 'verkleidung', art: 'wahl', kurz: 'Verkleidung', frage: 'Womit soll die Gaube verkleidet werden?', optionen: VERKLEIDUNG, vorschlag: 'schiefer',
          begruendung: 'Hält Jahrzehnte ohne Anstrich und passt zu fast jedem Ziegel.' },
        { id: 'neigung', art: 'mass', kurz: 'Dachneigung', frage: 'Wie steil ist dein Dach?',
          zoll: { name: 'Dachneigung', min: 30, max: 50, schritt: 1, wert: 38, einheit: '°', nachkomma: 0, teilung: 1 } }
      ],
      beiStart: function (a) { for (var x in a) if (x !== 'neigung') g[x] = a[x]; haus.setze({ neigung: a.neigung }); jetzt = null; neu(); },
      beiAntwort: function (id, wert, a, info) {
        var anders;
        if (id === 'neigung') { anders = haus.neigung !== wert; haus.setze({ neigung: wert }); }
        else { anders = g[id] !== wert; g[id] = wert; }
        if (id === 'breite' || id === 'neigung') {
          jetzt = id; clearTimeout(jetztUhr);
          if (info.fest) jetztUhr = setTimeout(function () { jetzt = null; zahlFrage(); }, 1600);
        }
        if (anders || info.fest) neu(info.fest);
        zahlFrage();
        if (info.fest) HW.ereignis('Gaube: ' + id, String(wert), o.station || wurzel);
      },
      zettel: function () {
        var p = preis(g, m);
        return { vorn: vorn(p), hinten: hinten(p), eingang: 'Montag, 6:58 Uhr' };
      }
    });
    zahlFrage();

    function titel() { return finde(FORMEN, g.form).text + ', ' + HW.meter(g.breite) + ' breit'; }
    function zeichnung() {
      // Ansicht von vorn: Dachlinie, Gaube mit Fenstern, Maß Breite
      var s = 60, W = 300, ox = W / 2, gy = 120, wpx = g.breite * s, fpx = m.masse.front / 1000 * s, x0 = ox - wpx / 2, x1 = ox + wpx / 2, yT = gy - fpx;
      var sv = '<path class="dach" d="M4 ' + (gy + 22) + 'H' + (W - 4) + '"/>';
      var dachPfad = g.form === 'sattel' ? 'M' + (x0 - 10) + ' ' + (yT + 6) + 'L' + ox + ' ' + (yT - wpx / 2 * 0.78) + 'L' + (x1 + 10) + ' ' + (yT + 6)
        : 'M' + (x0 - 12) + ' ' + (yT - (g.form === 'schlepp' ? 4 : 0)) + 'H' + (x1 + 12);
      sv += '<path class="gaube" d="M' + x0 + ' ' + (gy + 22) + 'V' + yT + 'H' + x1 + 'V' + (gy + 22) + '"/><path class="gaube" d="' + dachPfad + '"/>';
      var n = g.fenster === 'eins' ? 1 : g.fenster === 'zwei' ? 2 : Math.max(3, Math.round((g.breite - 0.3) / 0.8));
      var fw = (g.fenster === 'band' ? wpx - 14 : Math.min(wpx - 34, g.fenster === 'eins' ? 1.6 * s : 2 * s)), fx = ox - fw / 2, fyO = yT + 12, fyU = gy + 22 - 27;
      for (var i = 0; i < n; i++) sv += '<rect class="fenster" x="' + (fx + i * fw / n).toFixed(1) + '" y="' + fyO + '" width="' + (fw / n).toFixed(1) + '" height="' + (fyU - fyO).toFixed(1) + '"/>';
      var my = gy + 42;
      sv += '<path class="mass" d="M' + x0 + ' ' + my + 'H' + x1 + 'M' + (x0 - 3.5) + ' ' + (my + 3.5) + 'l7 -7M' + (x1 - 3.5) + ' ' + (my + 3.5) + 'l7 -7"/>' +
        '<text x="' + ox + '" y="' + (my + 15) + '" text-anchor="middle">' + HW.meter(g.breite) + '</text>';
      return '<svg class="hw-st-dz_gaube-plan" viewBox="0 ' + Math.floor(yT - wpx / 2 * 0.78 - 8) + ' ' + W + ' ' + Math.ceil(my + 22 - (yT - wpx / 2 * 0.78 - 8)) + '" role="img" aria-label="Ansicht der Gaube von vorn, ' +
        HW.esc(titel()) + '">' + sv + '</svg>';
    }
    function vorn(p) {
      return '<div><p class="hw-zettel-marke">Deine Gaube</p><h3>' + HW.esc(titel()) + '</h3></div>' +
        '<div class="hw-zettel-zeichnung">' + zeichnung() + '</div>' +
        '<dl class="hw-zeilen"><div><dt>Form</dt><dd>' + HW.esc(finde(FORMEN, g.form).text) + '</dd></div>' +
        '<div><dt>Breite</dt><dd>' + HW.meter(g.breite) + '</dd></div>' +
        '<div><dt>Lage</dt><dd>' + HW.esc(finde(LAGEN, g.lage).text) + '</dd></div>' +
        '<div><dt>Fenster</dt><dd>' + HW.esc(finde(FENSTER, g.fenster).text) + ', ' + HW.zahlText(m.masse.glas, 1) + NB + 'm² Glas</dd></div>' +
        '<div><dt>Verkleidung</dt><dd>' + HW.esc(finde(VERKLEIDUNG, g.verkleidung).text) + '</dd></div>' +
        '<div><dt>Dachneigung</dt><dd>' + HW.zahlText(haus.neigung, 0) + '°</dd></div></dl>' +
        '<dl class="hw-zeilen hw-st-dz_gaube-posten">' + p.zeilen.map(function (z) {
          return '<div><dt><b>' + HW.esc(z[0]) + '</b><span>' + HW.esc(z[1]) + '</span></dt><dd>' + HW.euro(Math.round(z[2] / 10) * 10) + '</dd></div>';
        }).join('') + '</dl>' +
        '<p class="hw-preis"><span class="hw-preis-name">Richtpreis, netto</span><span class="hw-preis-wert">' + HW.euroSpanne(p.von, p.bis) + '</span></p>' +
        '<p class="hw-hinweis">Beispielpreise, frei gewählt. Dein Betrieb hinterlegt die eigenen. Eine Gaube braucht meist eine Baugenehmigung und eine Statik. Beides klärt der Betrieb.</p>';
    }
    function hinten(p) {
      return '<dl class="hw-zeilen"><div><dt>Von</dt><dd>Lea Beispiel, 48429 Rheine</dd></div>' +
        '<div><dt>Form</dt><dd>' + HW.esc(finde(FORMEN, g.form).text) + '</dd></div>' +
        '<div><dt>Breite</dt><dd>' + HW.meter(g.breite) + '</dd></div>' +
        '<div><dt>Lage</dt><dd>' + HW.esc(finde(LAGEN, g.lage).text) + '</dd></div>' +
        '<div><dt>Fenster</dt><dd>' + HW.esc(finde(FENSTER, g.fenster).text) + '</dd></div>' +
        '<div><dt>Verkleidung</dt><dd>' + HW.esc(finde(VERKLEIDUNG, g.verkleidung).text) + '</dd></div>' +
        '<div><dt>Dachneigung</dt><dd>' + HW.zahlText(haus.neigung, 0) + '°</dd></div>' +
        '<div><dt>Richtpreis</dt><dd>' + HW.euroSpanne(p.von, p.bis) + '</dd></div>' +
        '</dl>' +
        '<ul class="hw-anhaenge"><li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 4.5 5 10a1.8 1.8 0 0 0 2.5 2.5l6-6a3.2 3.2 0 0 0-4.5-4.5l-6 6a4.6 4.6 0 0 0 6.5 6.5L14 10"/></svg>gaube-ansicht.pdf</li>' +
        '<li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 4.5 5 10a1.8 1.8 0 0 0 2.5 2.5l6-6a3.2 3.2 0 0 0-4.5-4.5l-6 6a4.6 4.6 0 0 0 6.5 6.5L14 10"/></svg>foto-dach.jpg</li></ul>';
    }
    return {
      start: function () { ctl.antworten(); },   // der Planer ist sofort startklar (P2, 10.12.)
      ctl: ctl, buehne: buehne
    };
  };
  HW.dzGaube.modell = modell;

  /* Station „Gauben-Planer“ */
  if (typeof HW.station === 'function') HW.station('dz_gaube', function (el) {
    var g = HW.dzGaube(el, { station: el });
    g.start();
  });
})();
