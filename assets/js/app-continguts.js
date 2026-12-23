/* ===========================================================================
   Controlador de l'eina, partit en fitxers que comparteixen l'espai de noms
   `window.RecuApp` (A). Una sola font de veritat: `estat.preguntes`.
   `estat.spec` només descriu com GENERAR una llista nova; un cop generada,
   manen les preguntes.

   Aquest fitxer: La columna de continguts (arbre curricular).
   Ordre de càrrega (index.html): app-estat.js → app-composicio.js → app-continguts.js → app-llista.js → app-full.js → app.js.
   =========================================================================== */
(function (A) {
  'use strict';

  /* Constants d'app-estat.js i companyia (es fixen en carregar-se). */
  var $ = A.$,
      MAPA = A.MAPA,
      buit = A.buit,
      cursDeSaber = A.cursDeSaber,
      esc = A.esc,
      estat = A.estat,
      ordreSabers = A.ordreSabers;


  /* ------------------------------------------------------- arbre curricular */
  function marca(ids, activa) {
    ids.forEach(function (id) {
      // Marcar un contingut torna a desplegar el seu curs (vegeu `cursObert`).
      if (activa && obertAMa[cursDeSaber[id]] === false) {
        delete obertAMa[cursDeSaber[id]];
        desaCursos();
      }
      var i = estat.sabers.indexOf(id);
      if (activa && i < 0) estat.sabers.push(id);
      if (!activa && i >= 0) estat.sabers.splice(i, 1);
    });
    estat.sabers.sort(function (a, b) {
      return ordreSabers.indexOf(a) - ordreSabers.indexOf(b);
    });
  }

  /* Cursos plegats a la columna de l'esquerra. Qui recupera 2n no ha de
     passar per damunt dels divuit continguts de 1r cada vegada.

     Per defecte, un curs està desplegat si té algun contingut marcat i
     plegat si no en té cap: en obrir l'eina tots surten plegats, i marcar-ne
     un (o «Tot el curs») el desplega sol. Si el professor el plega o el
     desplega a mà, mana el que ha fet ell, fins que hi torni a marcar un
     contingut. És una preferència de qui fa les proves, no part de la
     prova: va a la memòria del navegador (si la hi deixa) i no a l'adreça. */
  var CURSOS_OBERTS = 'recuperacio-eso:cursos';
  var obertAMa = buit();       // id del curs -> true (obert) / false (plegat)
  try {
    var desats = JSON.parse(localStorage.getItem(CURSOS_OBERTS) || '{}');
    Object.keys(desats).forEach(function (c) {
      if (typeof desats[c] === 'boolean') obertAMa[c] = desats[c];
    });
  } catch (e) { /* sense memòria del navegador: el comportament per defecte */ }

  function desaCursos() {
    try { localStorage.setItem(CURSOS_OBERTS, JSON.stringify(obertAMa)); }
    catch (e) { /* res */ }
  }

  function cursObert(curs) {
    if (obertAMa[curs.id] !== undefined) return obertAMa[curs.id];
    return curs.sabers.some(function (s) { return estat.sabers.indexOf(s.id) >= 0; });
  }

  function commutaPlegat(cursId) {
    var curs = MAPA.cursos.filter(function (c) { return c.id === cursId; })[0];
    if (!curs) return;
    obertAMa[cursId] = !cursObert(curs);
    desaCursos();
    pintaRail();
  }

  /* ------------------------------------------------------------- promoció
     Què ha fet cada promoció surt del Seguiment de continguts, a
     `promocions.js` (el fa `tools/promocions.py`; no hi ha cap dada
     d'alumnes). Amb una promoció triada:
       - «Tot el curs» i «tots» no marquen el que no consta com a fet;
       - els que ja eren marcats es desmarquen en triar-la (es pot desfer);
       - la casella no es bloqueja: el professor el pot marcar si vol.
     Un contingut és «no fet» si no té cap fila amb «Fet», i «sense dades»
     si té totes les files en blanc i el curs ja té files omplertes. D'un
     curs sense cap dada no es diu res. Com els cursos plegats, és una
     preferència de qui fa la prova: no va a l'adreça. */
  var CLAU_PROMOCIO = 'recuperacio-eso:promocio';
  var DADES_PROM = window.PROMOCIONS || { promocions: [] };
  var ESTAT_PROM = { no: 'no fet', part: 'fet en part', sense: 'sense dades' };
  var promocio = null;

  function buscaPromocio(id) {
    return DADES_PROM.promocions.filter(function (x) { return x.id === id; })[0] || null;
  }
  try { promocio = buscaPromocio(localStorage.getItem(CLAU_PROMOCIO)); }
  catch (e) { /* sense memòria del navegador: cap promoció */ }

  function estatPromocio(saberId) {
    return (promocio && promocio.sabers[saberId]) || '';
  }
  /** La promoció triada no té fet aquest contingut (o no en consta res). */
  function foraDePromocio(saberId) {
    var e = estatPromocio(saberId);
    return e === 'no' || e === 'sense';
  }

  /** «2024-28 (ara fa 3r)». El curs escolar comença al setembre. */
  function nomPromocio(p, avui) {
    var inici = Number(p.id.slice(0, 4));
    var curs = avui.getFullYear() - (avui.getMonth() < 8 ? 1 : 0) - inici + 1;
    var ord = ['1r', '2n', '3r', '4t'][curs - 1];
    return p.id + (ord ? ' (ara fa ' + ord + ')' : '');
  }

  function pintaPromocio() {
    var sel = $('#promocio');
    if (!DADES_PROM.promocions.length) return;
    $('#promocio-cont').hidden = false;
    if (!sel.options.length) {
      var avui = new Date();
      sel.innerHTML = '<option value="">Totes: no miris el Seguiment</option>' +
        DADES_PROM.promocions.map(function (p) {
          return '<option value="' + esc(p.id) + '">' + esc(nomPromocio(p, avui)) + '</option>';
        }).join('');
    }
    sel.value = promocio ? promocio.id : '';
    var nota = $('#promocio-nota');
    nota.hidden = !promocio;
    nota.textContent = promocio
      ? '«Tot el curs» i «tots» no marquen el que no consta com a fet. Dades del Seguiment: ' +
        window.Full.dataLlarga(DADES_PROM.data) + '.'
      : '';
  }

  /** Tria una promoció: desmarca el que no ha fet i en treu les preguntes. */
  function triaPromocio(id) {
    promocio = buscaPromocio(id);
    try {
      if (promocio) localStorage.setItem(CLAU_PROMOCIO, promocio.id);
      else localStorage.removeItem(CLAU_PROMOCIO);
    } catch (e) { /* res */ }
    var fora = estat.sabers.filter(foraDePromocio);
    if (!fora.length) { pintaRail(); return; }
    var abans = estat.preguntes.map(function (q) { return q.itemId; });
    marca(fora, false);
    fora.forEach(A.treuTotsDelSaber);
    A.aplica('llista');
    var n = A.canviades(abans);
    A.avisaCanvi((fora.length === 1 ? 'S\'ha desmarcat 1 contingut' : 'S\'han desmarcat ' + fora.length + ' continguts') +
      ' que la promoció ' + promocio.id + ' no té fets' +
      (n ? (n === 1 ? ', i se n\'ha tret 1 pregunta.' : ', i se n\'han tret ' + n + ' preguntes.') : '.'));
  }

  /* «Millora de la comprensió lectora» és el primer sentit de cada curs al
     document del departament, però a la columna surt l'últim: és el que
     menys es marca. Només canvia on es veu; l'ordre del currículum (el de
     les preguntes) és el del document. */
  function visibles(curs, filtre) {
    var tots = A.ambBanc(curs.sabers).filter(function (s) {
      if (!filtre) return true;
      return A.plana(s.titol + ' ' + s.detall + ' ' + s.sentitTitol).indexOf(filtre) >= 0;
    });
    return tots.filter(function (s) { return s.sentit !== 'lectora'; })
      .concat(tots.filter(function (s) { return s.sentit === 'lectora'; }));
  }

  /** Els que marquen «Tot el curs» i «tots». */
  function marcables(sabers) {
    return sabers.filter(function (s) { return !foraDePromocio(s.id); });
  }

  function pintaRail() {
    pintaPromocio();
    var filtre = A.plana($('#cerca').value.trim());
    // Sense això, marcar una casella amb el teclat reemplaçava tot l'HTML
    // del rail i el focus se n'anava al <body>: navegar-hi amb teclat era
    // impossible.
    var focus = document.activeElement;
    var d = focus && focus.dataset ? focus.dataset : {};
    var tornar = d.saber ? '[data-saber="' + d.saber + '"]'
               : d.mes ? '[data-mes="' + d.mes + '"]'
               : d.menys ? '[data-menys="' + d.menys + '"]'
               : d.sentit ? '[data-sentit="' + d.sentit + '"]'
               : d.curs ? '[data-curs="' + d.curs + '"]'
               : d.plega ? '[data-plega="' + d.plega + '"]' : null;

    var html = '';

    MAPA.cursos.forEach(function (curs) {
      var mostrats = visibles(curs, filtre);
      if (!mostrats.length) return;

      var totalAmbBanc = A.ambBanc(curs.sabers).length;
      var triats = A.ambBanc(curs.sabers).filter(function (s) {
        return estat.sabers.indexOf(s.id) >= 0;
      }).length;
      var delCurs = marcables(mostrats);
      var tots = delCurs.length > 0 &&
        delCurs.every(function (s) { return estat.sabers.indexOf(s.id) >= 0; });

      var cos = '', sentitActual = null;
      mostrats.forEach(function (s, k) {
        if (s.sentit !== sentitActual) {
          sentitActual = s.sentit;
          var germans = marcables(mostrats.filter(function (x) { return x.sentit === s.sentit; }));
          var totsSentit = germans.length > 0 &&
            germans.every(function (x) { return estat.sabers.indexOf(x.id) >= 0; });
          // Un enllaç discret i no un botó amb vora: n'hi ha un per sentit
          // i, com a botons, la columna semblava un tauler de comandament.
          cos += '<div class="sentit-tit">' +
                   '<span>' + esc(s.sentitTitol) + '</span>' +
                   (germans.length
                     ? '<button class="enllac" data-sentit="' + esc(curs.id + '|' + s.sentit) + '" ' +
                         'aria-pressed="' + totsSentit + '" title="' +
                         (totsSentit ? 'Desmarca' : 'Marca') + ' tot el sentit">' +
                         (totsSentit ? 'cap' : 'tots') + '</button>'
                     : '') +
                 '</div>';
        }
        var marcat = estat.sabers.indexOf(s.id) >= 0;
        var quantes = estat.preguntes.filter(function (q) { return q.saberId === s.id; }).length;
        var prom = estatPromocio(s.id);
        cos += '<div class="saber' + (foraDePromocio(s.id) ? ' no-fet' : '') + '">' +
          '<label class="saber-marca">' +
            '<input type="checkbox" data-saber="' + esc(s.id) + '"' + (marcat ? ' checked' : '') + '>' +
            '<div class="saber-cos">' +
              '<div class="saber-tit">' + esc(s.titol) +
                (prom ? ' <span class="estat-prom">' + ESTAT_PROM[prom] + '</span>' : '') +
              '</div>' +
            '</div>' +
          '</label>' +
          /* El comptador «− 2 +» només als continguts marcats. Als altres
             no diu res: marcar la casella ja hi posa una pregunta, i cent
             botons «− +» desactivats eren soroll a tota la columna. */
          (marcat
            ? '<span class="quants" title="Preguntes d\'aquest contingut a la prova">' +
                '<button class="menys" data-menys="' + esc(s.id) + '"' +
                  (quantes ? '' : ' disabled') +
                  ' title="Una pregunta menys d\'aquest contingut"' +
                  ' aria-label="Treu una pregunta de ' + esc(s.titol) + '">\u2212</button>' +
                '<span class="quantes">' + quantes + '</span>' +
                '<button class="mes" data-mes="' + esc(s.id) + '" ' +
                  'title="Una pregunta més d\'aquest contingut" ' +
                  'aria-label="Afegeix una pregunta de ' + esc(s.titol) + '">+</button>' +
              '</span>'
            : '') +
        '</div>';
      });

      var buits = curs.sabers.length - totalAmbBanc;
      // Una cerca desplega el que troba: si no, no es veuria el resultat.
      var plegat = !cursObert(curs) && !filtre;
      html += '<section class="curs">' +
        '<div class="curs-cap">' +
          '<button type="button" class="plega" data-plega="' + esc(curs.id) + '" ' +
            'aria-expanded="' + !plegat + '" title="' +
            (plegat ? 'Desplega el curs' : 'Plega el curs') + '">' +
            // Una fletxa que gira (CSS), prou gran per veure-la d'una ullada.
            '<svg class="fletxa" viewBox="0 0 12 12" aria-hidden="true">' +
              '<path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" ' +
              'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '<strong>' + esc(curs.titol) + '</strong>' +
            '<span class="compte">' + triats + ' / ' + totalAmbBanc + '</span>' +
          '</button>' +
          '<button class="mini" data-curs="' + esc(curs.id) + '" aria-pressed="' + tots + '"' +
            (delCurs.length ? '' : ' disabled') + '>' +
            (tots ? 'Treu-ho tot' : 'Tot el curs') + '</button>' +
        '</div>' +
        (plegat ? '' :
          '<div class="sentit">' + cos + '</div>' +
          (buits && !filtre
            ? '<p class="curs-peu">' + buits + ' continguts més, sense preguntes al banc ' +
              '(per a aquests, «+ Pregunta pròpia»).</p>'
            : '')) +
      '</section>';
    });

    $('#rail-cos').innerHTML = html ||
      '<p class="buida">Cap contingut coincideix amb «' + esc($('#cerca').value) + '».</p>';

    // Es refà tot l'HTML del rail, o sigui que el focus se'n va al <body>.
    // Sense restaurar-lo, marcar continguts amb el teclat és inviable.
    if (tornar) {
      var n2 = $(tornar);
      if (n2) n2.focus();
    }
  }

  /* El que fan servir els altres fitxers. */
  A.commutaPlegat = commutaPlegat;
  A.foraDePromocio = foraDePromocio;
  A.triaPromocio = triaPromocio;
  A.marca = marca;
  A.pintaRail = pintaRail;
  A.visibles = visibles;
})(window.RecuApp = window.RecuApp || {});
