/* leonossendorf.de/steuerberater/ (15.12.2026): Probe „So kommt eine Mandantenanfrage an“, Beispiel-Impressum zum Antippen, Beispiel-Schalter.
   Gehört zu tools/seo_stb.py und assets/css/seo-stb.css. Es wird nichts gesendet und nichts gespeichert. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------- Probe: die geführte Mandantenanfrage ---------- */
  var ART = [['firma', 'Unternehmen', 'Betrieb, Praxis, Gesellschaft'], ['privat', 'Privatperson', 'Steuererklärung und Vermögen'], ['gruendung', 'Gründung', 'Sie fangen gerade an']];
  var WEG = {
    firma: {
      zwei: ['Rechtsform', 'Welche Rechtsform hat Ihr Unternehmen?', ['Einzelunternehmen', 'Freiberuflich', 'GbR', 'GmbH oder UG', 'GmbH & Co. KG', 'Andere']],
      drei: ['Finanzbuchhaltung', 'Lohnabrechnung', 'Jahresabschluss', 'Steuererklärungen', 'Beratung'],
      vier: [['Mitarbeitende', ['keine', '1 bis 9', '10 bis 49', '50 oder mehr']], ['Belege heute', ['auf Papier', 'schon digital', 'noch unklar']]]
    },
    privat: {
      zwei: ['Situation', 'Was trifft auf Sie zu?', ['Angestellt', 'In Rente', 'Vermietung', 'Nebenher selbstständig']],
      drei: ['Einkommensteuererklärung', 'Vermietung', 'Erbschaft oder Schenkung', 'Beratung'],
      vier: [['Für das Jahr', ['2025', '2024', 'mehrere Jahre']], ['Belege heute', ['auf Papier', 'schon digital', 'noch unklar']]]
    },
    gruendung: {
      zwei: ['Vorhaben', 'Was gründen Sie?', ['Einzelunternehmen', 'Freiberufliche Praxis', 'GmbH oder UG', 'Noch offen']],
      drei: ['Gründungsberatung', 'Buchhaltung einrichten', 'Lohnabrechnung', 'Zahlen für die Bank'],
      vier: [['Start', ['in den nächsten 3 Monaten', 'später', 'schon gestartet']], ['Mitarbeitende geplant', ['nein', 'ja']]]
    }
  };
  var TEAM = { 'Finanzbuchhaltung': 'Team Finanzbuchhaltung', 'Lohnabrechnung': 'Team Lohn', 'Jahresabschluss': 'Team Abschluss', 'Steuererklärungen': 'Team Abschluss',
    'Beratung': 'Partnerin für Beratung', 'Einkommensteuererklärung': 'Team Private Steuern', 'Vermietung': 'Team Private Steuern', 'Erbschaft oder Schenkung': 'Partnerin für Beratung',
    'Gründungsberatung': 'Partnerin für Beratung', 'Buchhaltung einrichten': 'Team Finanzbuchhaltung', 'Zahlen für die Bank': 'Partnerin für Beratung' };

  function probe(wurzel) {
    var buehne = $('[data-stb-schritt]', wurzel), zaehler = $('[data-stb-zaehler]', wurzel), balken = $('[data-stb-balken]', wurzel),
        konto = $('[data-stb-konto]', wurzel), offen = $('[data-stb-offen]', wurzel), betreff = $('[data-stb-betreff]', wurzel),
        summe = $('[data-stb-summe]', wurzel), an = $('[data-stb-an]', wurzel);
    var s = {};

    function leer() { s = { schritt: 1, art: null, zwei: null, drei: [], vier: [null, null] }; }

    function wahl(name, liste, gewaehlt, mehr) {
      return '<div class="stb-wahl' + (mehr ? ' mehr' : '') + '" role="group" aria-label="' + esc(name) + '">' + liste.map(function (o, i) {
        var t = Array.isArray(o) ? o : [o, o, ''], an_ = mehr ? gewaehlt.indexOf(t[0]) >= 0 : gewaehlt === t[0];
        return '<button type="button" data-w="' + esc(t[0]) + '" aria-pressed="' + an_ + '"><span>' + esc(t[1]) + (t[2] ? '<small>' + esc(t[2]) + '</small>' : '') + '</span><i aria-hidden="true"></i></button>';
      }).join('') + '</div>';
    }

    function zeilen() {
      var w = s.art ? WEG[s.art] : null;
      var z = [
        ['Mandant', s.art ? ART.filter(function (a) { return a[0] === s.art; })[0][1] : ''],
        [w ? w.zwei[0] : 'Rechtsform', s.zwei || ''],
        ['Anliegen', s.drei.join(', ')],
        ['Eckdaten', (s.vier[0] && s.vier[1] && w) ? w.vier[0][0] + ': ' + s.vier[0] + ' · ' + w.vier[1][0] + ': ' + s.vier[1] : '']
      ];
      konto.innerHTML = z.map(function (x) {
        return '<div class="' + (x[1] ? 'voll' : 'leer') + '"><dt>' + esc(x[0]) + '</dt><dd>' + (x[1] ? esc(x[1]) : 'fehlt noch') + '</dd>'
          + '<i aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M4 10.5l4 4 8-9"/></svg></i></div>';
      }).join('');
      var fehlt = z.filter(function (x) { return !x[1]; }).length;
      offen.textContent = fehlt ? (fehlt === 1 ? '1 Angabe fehlt' : fehlt + ' Angaben fehlen') : 'vollständig';
      offen.classList.toggle('ok', !fehlt);
      betreff.textContent = 'Neue Mandatsanfrage' + (s.zwei ? ' · ' + s.zwei : '') + (s.drei.length ? ' · ' + s.drei[0] : '');
    }

    function zeige() {
      var w = s.art ? WEG[s.art] : null, h = '';
      zaehler.textContent = s.schritt > 4 ? 'Gesendet' : 'Schritt ' + s.schritt + ' von 4';
      balken.style.width = (Math.min(s.schritt, 5) - 1) * 25 + '%';
      if (s.schritt === 1) {
        h = '<h3>Für wen ist die Anfrage?</h3><p class="stb-hilfe">So weiß die Kanzlei sofort, wer anfragt.</p>' + wahl('Für wen', ART, s.art);
      } else if (s.schritt === 2) {
        h = '<h3>' + esc(w.zwei[1]) + '</h3><p class="stb-hilfe">Eine Antwort genügt.</p>' + wahl(w.zwei[0], w.zwei[2], s.zwei);
      } else if (s.schritt === 3) {
        h = '<h3>Wobei sollen wir helfen?</h3><p class="stb-hilfe">Mehrere Antworten sind möglich.</p>' + wahl('Anliegen', w.drei, s.drei, true)
          + '<div class="stb-weiter"><button type="button" class="knopf" data-weiter' + (s.drei.length ? '' : ' disabled') + '>Weiter <span class="pfeil" aria-hidden="true">→</span></button></div>';
      } else if (s.schritt === 4) {
        h = '<h3>Noch zwei Eckdaten.</h3><p class="stb-hilfe">Damit der Rückruf gleich passt.</p>'
          + '<p class="stb-frage">' + esc(w.vier[0][0]) + '</p>' + wahl(w.vier[0][0], w.vier[0][1], s.vier[0]).replace('class="stb-wahl"', 'class="stb-wahl klein" data-teil="0"')
          + '<p class="stb-frage">' + esc(w.vier[1][0]) + '</p>' + wahl(w.vier[1][0], w.vier[1][1], s.vier[1]).replace('class="stb-wahl"', 'class="stb-wahl klein" data-teil="1"')
          + '<div class="stb-weiter"><button type="button" class="knopf" data-senden' + (s.vier[0] && s.vier[1] ? '' : ' disabled') + '>Anfrage senden <span class="pfeil" aria-hidden="true">→</span></button></div>';
      } else {
        h = '<div class="stb-fertig"><span class="stb-fertig-haken" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M4 10.5l4 4 8-9"/></svg></span>'
          + '<h3>Danke. Ihre Anfrage ist angekommen.</h3><p class="stb-hilfe">Wir melden uns in der Regel am nächsten Werktag.</p>'
          + '<p class="stb-hilfe stb-nur-probe">In der Probe wird nichts gesendet. Im Posteingang sehen Sie, was die Kanzlei bekommt.</p>'
          + '<button type="button" class="knopf leer" data-neu>Noch einmal ausprobieren</button></div>';
      }
      if (s.schritt > 1 && s.schritt < 5) h += '<button type="button" class="stb-zurueck" data-zurueck>← Zurück</button>';
      buehne.innerHTML = h;
      zeilen();
      if (s.schritt > 4) {
        var teams = [];
        s.drei.forEach(function (a) { var t = TEAM[a]; if (t && teams.indexOf(t) < 0) teams.push(t); });
        an.innerHTML = 'Geht an: <b>' + esc(teams.slice(0, 2).join(' und ')) + '</b>. Rückruf vorbereitet, keine Rückfrage nötig.';
        summe.hidden = false;
      } else { summe.hidden = true; }
    }

    buehne.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b || b.disabled) return;
      var fokus = null;
      if (b.hasAttribute('data-zurueck')) { s.schritt--; fokus = 'h3'; }
      else if (b.hasAttribute('data-neu')) { leer(); fokus = 'h3'; }
      else if (b.hasAttribute('data-weiter')) { s.schritt = 4; fokus = 'h3'; }
      else if (b.hasAttribute('data-senden')) { s.schritt = 5; fokus = 'h3'; }
      else if (b.hasAttribute('data-w')) {
        var v = b.getAttribute('data-w');
        if (s.schritt === 1) { if (s.art !== v) { s.art = v; s.zwei = null; s.drei = []; s.vier = [null, null]; } s.schritt = 2; fokus = 'h3'; }
        else if (s.schritt === 2) { s.zwei = v; s.schritt = 3; fokus = 'h3'; }
        else if (s.schritt === 3) { var i = s.drei.indexOf(v); if (i >= 0) s.drei.splice(i, 1); else s.drei.push(v); fokus = '[data-w="' + v + '"]'; }
        else if (s.schritt === 4) { var teil = +b.closest('[data-teil]').getAttribute('data-teil'); s.vier[teil] = v; fokus = '[data-teil="' + teil + '"] [data-w="' + v + '"]'; }
      }
      zeige();
      if (fokus) {
        var f = $(fokus, buehne);
        if (f) { if (f.tagName === 'H3') f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); }
      }
    });
    leer(); zeige();
  }
  $$('[data-stb-probe]').forEach(probe);

  /* ---------- Beispiel-Impressum: Zeile antippen, die Vorschrift erscheint daneben ---------- */
  $$('[data-stb-impressum]').forEach(function (w) {
    var rand = $('.stb-imp-rand', w), norm = $('[data-stb-imp-norm]', w), text = $('[data-stb-imp-text]', w);
    var zeilen = $$('.stb-imp-zeile', w);
    function setze(b) {
      zeilen.forEach(function (z) {
        var an_ = z === b; z.setAttribute('aria-pressed', an_);
        var n = z.parentNode.querySelector('.stb-imp-note'); if (n) n.hidden = !an_;
      });
      var notiz = b.parentNode.querySelector('.stb-imp-note');
      norm.textContent = b.querySelector('b').textContent;
      text.textContent = notiz ? notiz.textContent.replace(norm.textContent, '').trim() : '';
      var y = b.getBoundingClientRect().top - w.getBoundingClientRect().top;
      rand.style.setProperty('--y', Math.max(0, y - 6) + 'px');
      rand.classList.remove('neu'); void rand.offsetWidth; rand.classList.add('neu');
    }
    zeilen.forEach(function (z) { z.addEventListener('click', function () { setze(z); }); });
    var erst = zeilen[0];
    if (erst) window.addEventListener('load', function () { var y = erst.getBoundingClientRect().top - w.getBoundingClientRect().top; rand.style.setProperty('--y', Math.max(0, y - 6) + 'px'); });
  });

  /* ---------- Beispiel-Schalter „Große Schrift“ (vergrößert nur die Zeile daneben) ---------- */
  $$('[data-stb-schalter]').forEach(function (b) {
    b.addEventListener('click', function () {
      var an_ = b.getAttribute('aria-checked') !== 'true';
      b.setAttribute('aria-checked', an_); b.parentNode.classList.toggle('an', an_);
    });
  });
})();
