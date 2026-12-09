/* CI-Vorschlag „Werkbank“ (Schaubild, 09.12.2026): Hero mit Planer im Gerät und Anfrage-Zettel, Station, Tafel.
   Braucht: handwerk-three.min.js, handwerk-orbit.js, handwerk-3d.js, handwerk-holz.js (aus /assets/js/). */
(function () {
  'use strict';
  var doc = document, T = window.THREE;
  var ruhig = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var handyMQ = window.matchMedia('(max-width:760px)');
  function $(s, el) { return (el || doc).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(s)); }
  function zufall(saat) { var a = saat >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function de(x, n) { return window.HWHolz ? HWHolz.zahl(x, n) : String(x).replace('.', ','); }

  /* ---------- Schlagschnur: blaue Kreidelinie, Korn für Korn gezeichnet ---------- */
  function schnur(cv) {
    var b = cv.clientWidth, h = cv.clientHeight; if (!b || !h) return;
    var px = Math.min(2, window.devicePixelRatio || 1), r = zufall(+cv.getAttribute('data-schnur') || 1);
    cv.width = Math.round(b * px); cv.height = Math.round(h * px);
    var c = cv.getContext('2d'); c.scale(px, px);
    var mitte = h / 2, x, i, n, y, s, a;
    function gauss() { return (r() + r() + r() + r() - 2) / 0.58; }           // ungefähr Normalverteilung, Streuung 1
    var luecke = 0, dichte = 1, phase = r() * 100, doppelt = 0, dv = 0;
    for (x = 0; x < b; x += 0.55) {
      if (luecke > 0) { luecke -= 0.55; dichte += (0.12 - dichte) * 0.2; } else { dichte += (1 - dichte) * 0.05; if (r() < 0.0034) luecke = 10 + r() * 60; }
      if (doppelt > 0) doppelt -= 0.55; else if (r() < 0.0012) { doppelt = 60 + r() * 160; dv = (r() < 0.5 ? -1 : 1) * (2.6 + r() * 2.2); }
      var welle = 0.55 + 0.45 * Math.sin(x * 0.013 + phase) * Math.sin(x * 0.0047 + phase * 2);
      var breit = 1.15 + 0.9 * (0.5 + 0.5 * Math.sin(x * 0.021 + phase * 3)) * (0.5 + 0.5 * Math.sin(x * 0.0061 + phase));
      n = Math.round(11 * dichte * welle + r());
      for (i = 0; i < n; i++) {                                               // Kern der Linie
        y = mitte + gauss() * breit; s = 0.5 + r() * 1.2; a = 0.34 + r() * 0.52;
        c.fillStyle = 'hsla(' + (215 + r() * 9) + ',' + (68 + r() * 22) + '%,' + (54 + r() * 24) + '%,' + a + ')';
        c.fillRect(x + r(), y, s, s);
      }
      if (doppelt > 0) for (i = 0; i < 3; i++) {                              // zweiter, schwacher Abdruck (die Schnur federt nach)
        y = mitte + dv + gauss() * 0.9; c.fillStyle = 'hsla(217,74%,64%,' + (0.16 + r() * 0.26) + ')'; c.fillRect(x + r(), y, 0.9, 0.9);
      }
      n = Math.round(4.5 * dichte + r() * 0.9);
      for (i = 0; i < n; i++) {                                               // Staub daneben
        y = mitte + gauss() * 7.5; s = 0.4 + r() * 1.0; a = 0.09 + r() * 0.22;
        c.fillStyle = 'hsla(218,78%,' + (62 + r() * 18) + '%,' + a + ')';
        c.fillRect(x + r(), y, s, s);
      }
      if (r() < 0.05) {                                                       // grobe Körner
        y = mitte + gauss() * 5; s = 1.3 + r() * 1.5; c.fillStyle = 'hsla(216,82%,' + (64 + r() * 16) + '%,' + (0.35 + r() * 0.4) + ')'; c.fillRect(x, y, s, s * (0.6 + r() * 0.6));
      }
      if (r() < 0.006) {                                                      // Spritzer, wo die Schnur aufgeschlagen ist
        var hoch = (r() < 0.5 ? -1 : 1), m = 18 + r() * 34;
        for (i = 0; i < m; i++) { var w = r(); c.fillStyle = 'hsla(218,80%,66%,' + (0.34 * (1 - w)) + ')'; c.fillRect(x + (r() - 0.5) * 11 * (0.4 + w), mitte + hoch * w * (8 + r() * 16), 1, 1); }
      }
    }
  }
  function alleSchnuere() { $$('canvas[data-schnur]').forEach(schnur); }

  /* ---------- Zimmermannsbleistift: einmal in 3D gerechnet, dann als Bild abgelegt ---------- */
  function stiftBild() {
    if (!T) return '';
    var Bw = 430, Bh = 70, L0 = -200, XB = 148, W = 30, D = 14, c = 4.4, r;
    try { r = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); } catch (e) { return ''; }
    r.setPixelRatio(2.5); r.setSize(Bw, Bh, false); r.outputEncoding = T.sRGBEncoding; r.setClearColor(0x000000, 0);
    var sz = new T.Scene(), cam = new T.OrthographicCamera(-Bw / 2, Bw / 2, Bh / 2, -Bh / 2, 1, 500);
    cam.position.set(0, 200, 0); cam.up.set(0, 0, -1); cam.lookAt(0, 0, 0);
    sz.add(new T.HemisphereLight(0xfff4e2, 0x3a2416, 0.62));
    var so = new T.DirectionalLight(0xfff0d6, 0.95); so.position.set(0.5, 1, -0.8); sz.add(so);
    var zu = zufall(42);
    function ring(x, hw, hd, k, versatz) {
      var p = [[hw - k, hd], [hw, hd - k], [hw, -hd + k], [hw - k, -hd], [-hw + k, -hd], [-hw, -hd + k], [-hw, hd - k], [-hw + k, hd]];
      return p.map(function (q, i) { return [x + (versatz ? versatz[i] : 0), q[1], q[0]]; });
    }
    function mantel(a, b, farbe, streu, mat) {
      var pos = [], col = [], i, j, f = new T.Color();
      for (i = 0; i < 8; i++) {
        j = (i + 1) % 8;
        var e = [a[i], a[j], b[j], a[i], b[j], b[i]], hell = 1 + (zu() - 0.5) * streu;
        f.set(farbe).convertSRGBToLinear().multiplyScalar(hell);
        e.forEach(function (p) { pos.push(p[0], p[1], p[2]); col.push(f.r, f.g, f.b); });
      }
      var g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
      g.computeVertexNormals();
      mat.vertexColors = true; mat.side = T.DoubleSide; mat.flatShading = true;
      sz.add(new T.Mesh(g, mat));
    }
    var zack = [-13, -3, 0, -6, -15, -4, 0, -9];
    var A = ring(L0, W / 2, D / 2, c), B = ring(XB, W / 2, D / 2, c, zack), C = ring(XB + 34, 5.6, 2.6, 0.9, [0, 2, 3, 1, -1, 2, 3, 0]), E = ring(XB + 49, 4.9, 0.45, 0.15);
    mantel(A, B, '#c5281c', 0, new T.MeshStandardMaterial({ roughness: 0.36, metalness: 0.02 }));
    mantel(B, C, '#e6b477', 0.34, new T.MeshStandardMaterial({ roughness: 0.92 }));
    mantel(C, E, '#2c2c31', 0.2, new T.MeshStandardMaterial({ roughness: 0.42, metalness: 0.35 }));
    // Aufdruck und Glanzstreifen auf der Oberseite
    var bild = doc.createElement('canvas'); bild.width = 1500; bild.height = 96;
    var k = bild.getContext('2d'), gl = k.createLinearGradient(0, 0, 0, 96);
    gl.addColorStop(0, 'rgba(255,255,255,.22)'); gl.addColorStop(0.2, 'rgba(255,255,255,.05)'); gl.addColorStop(0.55, 'rgba(255,255,255,0)'); gl.addColorStop(1, 'rgba(0,0,0,.14)');
    k.fillStyle = gl; k.fillRect(0, 0, 1500, 96);
    k.fillStyle = '#f0d18c'; k.textBaseline = 'middle'; k.font = '700 50px "Hanken Grotesk", Arial, sans-serif';
    var text = 'LEON OSSENDORF  ·  WEBSITES FÜRS HANDWERK', x = 96, i;
    for (i = 0; i < text.length; i++) { k.globalAlpha = 0.82 + zu() * 0.18; k.fillText(text[i], x, 51); x += k.measureText(text[i]).width + 5.5; }
    k.globalAlpha = 1; k.fillStyle = 'rgba(240,209,140,.9)'; k.fillRect(40, 20, 6, 56); k.fillRect(58, 20, 6, 56);
    for (i = 0; i < 26; i++) { k.fillStyle = 'rgba(70,14,8,' + (0.25 + zu() * 0.35) + ')'; k.fillRect(zu() * 1500, zu() * 96, 2 + zu() * 22, 1 + zu() * 2.4); }   // Kratzer im Lack
    var tex = new T.CanvasTexture(bild); tex.encoding = T.sRGBEncoding; tex.anisotropy = 8;
    var lang = XB - 16 - L0, obenB = W - 2 * c;
    var deck = new T.Mesh(new T.PlaneGeometry(lang, obenB), new T.MeshBasicMaterial({ map: tex, transparent: true }));
    deck.rotation.x = -Math.PI / 2; deck.position.set(L0 + lang / 2, D / 2 + 0.2, 0); sz.add(deck);
    r.render(sz, cam);
    var url = ''; try { url = r.domElement.toDataURL('image/png'); } catch (e2) { url = ''; }
    sz.traverse(function (o) { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); tex.dispose(); r.dispose(); if (r.forceContextLoss) r.forceContextLoss();
    return url;
  }

  /* ---------- Bühne mit besserem Licht ---------- */
  function buehne(platz, label, extra) {
    var o = {
      label: label, drehen: !ruhig, drehTempo: 6, drehDauer: 40, grundriss: false, schatten: true, schattenDeckkraft: 0.36, sichtfeld: 26, rand: 1.0,
      kanten: { an: true, farbe: '#5a3d1e', deckkraft: 0.32, winkel: 28, ab: 900 },
      holz: '#dfa962', licht: { himmel: '#ffffff', erde: '#c4b59a', umgebung: 0.5, sonne: '#fff0d6', staerke: 1.55, aufhellung: 0.14 }
    }, k;
    for (k in (extra || {})) o[k] = extra[k];
    var b = HW3D.buehne(platz, o);
    if (b.renderer && T) {
      b.renderer.toneMapping = T.ACESFilmicToneMapping; b.renderer.toneMappingExposure = 1.05;
      b.renderer.shadowMap.type = T.PCFSoftShadowMap;
      if (b.sonne && b.sonne.shadow) { b.sonne.shadow.radius = 6; b.sonne.shadow.bias = -0.0005; }
    }
    return b;
  }
  function pflaster(m, x0, y0, x1, y1) {            // helle Bodenplatte unter dem Bauwerk, damit es nicht schwebt
    m.kontext = m.kontext || [];
    m.kontext.push(HW3D.quader([x0, y0, -90], [x1, y1, 0], { name: 'Bodenplatte', gruppe: 'Umgebung', stoff: 'beton', farbe: '#c9c1b2', waehlbar: false }));
    return m;
  }

  /* ---------- Die beiden Seiten: was im Gerät läuft ---------- */
  var DACH = { trapez: 'Trapezblech', blech: 'Stehfalzblech', bahn: 'Dachbahn' };
  var SEITEN = {
    carport: {
      titel: 'Carport planen', label: 'Carport als 3D-Modell', start: { plaetze: '1', laenge: '6', dach: 'trapez' },
      gruppen: [
        { id: 'plaetze', name: 'Wie viele Autos?', opt: [['1', '1 Auto', '1 Auto'], ['2', '2 Autos', '2 Autos']] },
        { id: 'laenge', name: 'Wie lang?', opt: [['5', '5 m', '5 m'], ['6', '6 m', '6 m'], ['7', '7 m', '7 m']] },
        { id: 'dach', name: 'Was kommt aufs Dach?', hoch: true, opt: [['trapez', 'Trapezblech', 'Trapez'], ['blech', 'Stehfalzblech', 'Falz'], ['bahn', 'Dachbahn', 'Bahn']] }
      ],
      bau: function (z) {
        var m = HWHolz.carport({ breite: z.plaetze === '2' ? 5500 : 3000, tiefe: +z.laenge * 1000, hoehe: 2300, dach: z.dach });
        var ab = m.masse.aussenBreite / 2 + 350;
        return pflaster(m, -ab, -450, ab, +z.laenge * 1000 + 450);
      },
      zeilen: function (z, m, k) {
        return [['Bauwerk', 'Carport'], ['Stellplätze', z.plaetze === '2' ? '2 Autos' : '1 Auto'],
          ['Maße außen', de(m.masse.aussenBreite / 1000, 2) + ' × ' + de(m.masse.aussenTiefe / 1000, 2) + ' m'],
          ['Dach', DACH[z.dach]], ['Holzliste', k.teile + ' Teile ·\n' + de(k.m3, 2) + ' m³']];
      },
      zahl: function (m, k) { return [k.teile, 'Holzteile']; }
    },
    dach: {
      titel: 'Dachstuhl planen', label: 'Dachstuhl als 3D-Modell', start: { form: 'pfetten', neigung: '38', deckung: 'ohne' },
      gruppen: [
        { id: 'form', name: 'Welche Dachform?', hoch: true, opt: [['pfetten', 'Satteldach', 'Sattel'], ['kehl', 'Kehlbalkendach', 'Kehl'], ['pult', 'Pultdach', 'Pult']] },
        { id: 'neigung', name: 'Wie steil?', opt: [['30', '30°', '30°'], ['38', '38°', '38°'], ['45', '45°', '45°']] },
        { id: 'deckung', name: 'Was kommt drauf?', opt: [['ohne', 'Nichts', 'Nichts'], ['ziegel', 'Ziegel', 'Ziegel'], ['schiefer', 'Schiefer', 'Schiefer']] }
      ],
      bau: function (z) {
        var n = z.form === 'pult' ? Math.round(+z.neigung / 3) : +z.neigung;
        return HWHolz.dachstuhl({ typ: z.form, breite: 8000, laenge: 10000, neigung: n, eindeckung: z.deckung === 'ohne' ? false : z.deckung, umgebung: true });
      },
      zeilen: function (z, m, k) {
        return [['Bauwerk', 'Dachstuhl'], ['Dachform', { pfetten: 'Satteldach', kehl: 'Kehlbalkendach', pult: 'Pultdach' }[z.form]],
          ['Haus', '8,00 × 10,00 m'], ['Neigung', de(m.masse.neigung, 0) + '°'], ['Deckung', { ohne: 'noch offen', ziegel: 'Tonziegel', schiefer: 'Schiefer' }[z.deckung]],
          ['Holzliste', k.teile + ' Teile ·\n' + de(k.m3, 2) + ' m³']];
      },
      zahl: function (m, k) { return [de(m.masse.dachflaeche, 0) + ' m²', 'Dachfläche']; }
    }
  };

  /* ---------- Hero ---------- */
  var hero = $('.wb-hero');
  function heroStart() {
    var bank = $('.wb-bank', hero), seite = SEITEN[hero.getAttribute('data-seite')] || SEITEN.carport;
    function mass() {
      var s;
      var vb = doc.documentElement.clientWidth || window.innerWidth;
      if (handyMQ.matches) { s = vb / 390; hero.style.height = Math.round(844 * s) + 'px'; }
      else { hero.style.height = ''; s = Math.min(vb / 1440, hero.clientHeight / 900); }
      bank.style.setProperty('--mass', s.toFixed(4));
    }
    mass(); window.addEventListener('resize', function () { mass(); alleSchnuere(); });

    // Uhrzeit auf Zettel und Stempel
    var jetzt = new Date(), zz = function (n) { return (n < 10 ? '0' : '') + n; }, uhr = zz(jetzt.getHours()) + ':' + zz(jetzt.getMinutes());
    $$('[data-uhr]', hero).forEach(function (e) { e.textContent = uhr; });
    $$('[data-stempelzeit]', hero).forEach(function (e) { e.textContent = zz(jetzt.getDate()) + '.' + zz(jetzt.getMonth() + 1) + '. · ' + uhr; });

    // Bleistift
    var stift = $('[data-stift]', hero);
    if (stift) { var u = stiftBild(); if (u) stift.src = u; else stift.parentNode.style.display = 'none'; }

    // Planer
    var z = {}, k0; for (k0 in seite.start) z[k0] = seite.start[k0];
    var wahl = $('[data-pl-wahl]', hero), liste = $('[data-zeilen]', hero), stempel = $('[data-stempel]', hero), brett = $('.wb-brett', hero);
    $('[data-pl-titel]', hero).textContent = seite.titel;
    seite.gruppen.forEach(function (g) {
      var fs = doc.createElement('fieldset'); fs.className = 'pl-gruppe';
      fs.innerHTML = '<legend>' + g.name + '</legend><div class="pl-reihe' + (g.hoch ? ' hoch' : '') + '"></div>';
      g.opt.forEach(function (o) {
        var b = doc.createElement('button'); b.type = 'button'; b.className = 'opt'; b.setAttribute('data-g', g.id); b.setAttribute('data-w', o[0]);
        b.setAttribute('data-lang', o[1]); b.setAttribute('data-kurz', o[2]); b.setAttribute('aria-label', o[1]);
        b.setAttribute('aria-pressed', z[g.id] === o[0] ? 'true' : 'false');
        fs.lastChild.appendChild(b);
      });
      wahl.appendChild(fs);
    });
    var senden = doc.createElement('button'); senden.type = 'button'; senden.className = 'pl-senden'; senden.textContent = 'Anfrage senden'; wahl.appendChild(senden);
    function namen() { $$('button.opt', wahl).forEach(function (b) { b.textContent = b.getAttribute(handyMQ.matches ? 'data-kurz' : 'data-lang'); }); }
    namen(); if (handyMQ.addEventListener) handyMQ.addEventListener('change', function () { namen(); mass(); });

    var bue = buehne($('[data-pl-buehne]', hero), seite.label, {});
    var tipper = {};
    function schreibe(dd, text, sofort) {
      var id = dd.getAttribute('data-i'); clearInterval(tipper[id]);
      if (sofort || ruhig) { dd.textContent = text; return; }
      var i = 0; dd.textContent = '';
      tipper[id] = setInterval(function () { i += 1; dd.textContent = text.slice(0, i); if (i >= text.length) clearInterval(tipper[id]); }, 26);
    }
    function zeige(erst) {
      var m = seite.bau(z), kz = HWHolz.kennzahlen(m.teile), zeilen = seite.zeilen(z, m, kz), gz = seite.zahl(m, kz);
      bue.laden(m, erst ? { aufbau: !ruhig } : {});
      $('[data-pl-zahl]', hero).textContent = gz[0]; $('[data-pl-zahltext]', hero).textContent = gz[1];
      if (erst) {
        liste.innerHTML = zeilen.map(function (r, i) { return '<div class="zt-zeile"><dt>' + r[0] + '</dt><dd data-i="' + i + '" data-ziel="' + r[1] + '">' + r[1] + '</dd></div>'; }).join('');
        if (!ruhig) $$('dd', liste).forEach(function (dd, i) { var t = dd.textContent; dd.textContent = ''; setTimeout(function () { schreibe(dd, t); }, 350 + i * 260); });
      } else {
        $$('dd', liste).forEach(function (dd, i) {
          if (dd.getAttribute('data-ziel') === zeilen[i][1]) return;
          dd.setAttribute('data-ziel', zeilen[i][1]);
          var zeile = dd.parentNode; schreibe(dd, zeilen[i][1]);
          zeile.classList.remove('neu'); void zeile.offsetWidth; zeile.classList.add('neu');
        });
      }
    }
    var gesendet = false;
    function stempelWeg() { if (!gesendet) return; gesendet = false; stempel.classList.remove('drauf'); brett.classList.remove('rumms'); senden.disabled = false; senden.textContent = 'Anfrage senden'; }
    wahl.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button.opt') : null; if (!b) return;
      var g = b.getAttribute('data-g'); if (z[g] === b.getAttribute('data-w')) return;
      z[g] = b.getAttribute('data-w');
      $$('button.opt[data-g="' + g + '"]', wahl).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      stempelWeg(); zeige(false);
    });
    senden.addEventListener('click', function () {
      if (gesendet) return; gesendet = true; senden.disabled = true; senden.textContent = 'Gesendet. Liegt beim Betrieb.';
      if (handyMQ.matches) senden.textContent = 'Gesendet';
      stempel.classList.remove('drauf'); void stempel.offsetWidth; stempel.classList.add('drauf');
      brett.classList.remove('rumms'); void brett.offsetWidth; brett.classList.add('rumms');
    });
    zeige(true);
    window.WB = { bue: bue, zustand: z, zeige: zeige };

    // „Erst selbst ausprobieren“: zeigt auf das Gerät
    var probier = $('[data-probier]', hero), tablet = $('.wb-tablet', hero);
    if (probier) probier.addEventListener('click', function () {
      tablet.classList.remove('ruft'); void tablet.offsetWidth; tablet.classList.add('ruft');
      var erste = $('button.opt[aria-pressed="false"]', wahl); if (erste) erste.focus({ preventScroll: true });
      if (handyMQ.matches) tablet.scrollIntoView({ behavior: ruhig ? 'auto' : 'smooth', block: 'center' });
    });

    // Dinge auf der Bank: rücken ein Stück, wenn man sie berührt; der Bleistift lässt sich verschieben
    var zr = zufall(7);
    $$('[data-stups]', hero).forEach(function (el) {
      var basis = parseFloat(getComputedStyle(el).getPropertyValue('--dreh')) || 0, dx = 0, dy = 0;
      el.addEventListener('pointerenter', function (e) {
        if (ruhig || e.pointerType === 'touch') return;
        dx = Math.max(-5, Math.min(5, dx + (zr() - 0.5) * 5)); dy = Math.max(-4, Math.min(4, dy + (zr() - 0.5) * 4));
        el.style.setProperty('--dx', dx.toFixed(1) + 'px'); el.style.setProperty('--dy', dy.toFixed(1) + 'px');
        el.style.setProperty('--dreh', (basis + (zr() - 0.5) * 1.1).toFixed(2) + 'deg');
      });
    });
    $$('[data-greif]', hero).forEach(function (el) {
      var px = 0, py = 0, sx, sy, zieht = false, basis = parseFloat(getComputedStyle(el).getPropertyValue('--dreh')) || 0;
      el.addEventListener('pointerdown', function (e) { zieht = true; sx = e.clientX; sy = e.clientY; el.classList.add('greift'); el.setPointerCapture(e.pointerId); e.preventDefault(); });
      el.addEventListener('pointermove', function (e) {
        if (!zieht) return; var s = parseFloat(bank.style.getPropertyValue('--mass')) || 1;
        el.style.setProperty('--dx', (px + (e.clientX - sx) / s).toFixed(1) + 'px'); el.style.setProperty('--dy', (py + (e.clientY - sy) / s).toFixed(1) + 'px');
      });
      function los(e) {
        if (!zieht) return; zieht = false; var s = parseFloat(bank.style.getPropertyValue('--mass')) || 1;
        px += (e.clientX - sx) / s; py += (e.clientY - sy) / s; el.classList.remove('greift');
        el.style.setProperty('--dreh', (basis + (zr() - 0.5) * 9).toFixed(1) + 'deg');
      }
      el.addEventListener('pointerup', los); el.addEventListener('pointercancel', los);
    });

    // Schlagschnur schnappt beim Laden einmal auf die Bank
    var sn = $('.wb-schnur', hero); if (sn && !ruhig) setTimeout(function () { sn.classList.add('schnappt'); }, 60);
  }

  /* ---------- Station ---------- */
  function stationStart() {
    var platz = $('[data-st-buehne]'); if (!platz || !window.HW3D) return;
    var bue = null, dach = 'trapez', gruppe = $('[data-st-wahl]');
    function modell() {
      var m = HWHolz.carport({ breite: 3000, tiefe: 6000, hoehe: 2300, dach: dach }), ab = m.masse.aussenBreite / 2 + 350;
      return pflaster(m, -ab, -450, ab, 6450);
    }
    function zeig(erst) {
      var m = modell(), k = HWHolz.kennzahlen(m.teile), p = HWHolz.preis(m), ab = m.masse.aussenBreite / 2;
      bue.laden(m, erst ? { aufbau: !ruhig } : {});
      bue.masse([{ von: [-ab, 0, 0], bis: [ab, 0, 0], versatz: [0, -900, 0], text: de(m.masse.aussenBreite / 1000, 2) + ' m' },
        { von: [-ab, -250, 0], bis: [-ab, 6250, 0], versatz: [-900, 0, 0], text: de(m.masse.aussenTiefe / 1000, 2) + ' m' }]);
      $('[data-st-zahl]').textContent = k.teile;
      $('[data-st-preis]').textContent = p.von.toLocaleString('de-DE') + ' bis ' + p.bis.toLocaleString('de-DE') + ' €';
    }
    function los() {
      if (bue) return;
      bue = buehne(platz, 'Carport als 3D-Modell', { ansicht: 'iso', drehen: false, rand: 1.2 });
      zeig(true); window.WBST = bue;
    }
    gruppe.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.st-opt') : null; if (!b) return;
      dach = b.getAttribute('data-dach');
      $$('.st-opt', gruppe).forEach(function (x) { x.setAttribute('aria-checked', x === b ? 'true' : 'false'); });
      if (bue) zeig(false);
    });
    var auf = { bahn: 'günstigste Wahl', trapez: '+ 180 €', blech: '+ 640 €' };       // Beispielwerte für das Schaubild
    $$('[data-preis]').forEach(function (e) { e.textContent = auf[e.getAttribute('data-preis')]; });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es.some(function (x) { return x.isIntersecting; })) { los(); io.disconnect(); } }, { rootMargin: '300px' });
      io.observe(platz);
    } else los();
  }

  function start() {
    alleSchnuere();
    if (hero && window.HW3D && window.HWHolz) heroStart();
    stationStart();
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { var s = $('[data-stift]'); if (s && T && hero) { var u = stiftBild(); if (u) s.src = u; } });
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();
})();
