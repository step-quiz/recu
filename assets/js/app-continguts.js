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

  function pintaRail() {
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
      var tots = mostrats.every(function (s) { return estat.sabers.indexOf(s.id) >= 0; });

      var cos = '', sentitActual = null;
      mostrats.forEach(function (s, k) {
        if (s.sentit !== sentitActual) {
          sentitActual = s.sentit;
          var germans = mostrats.filter(function (x) { return x.sentit === s.sentit; });
          var totsSentit = germans.every(function (x) { return estat.sabers.indexOf(x.id) >= 0; });
          // Un enllaç discret i no un botó amb vora: n'hi ha un per sentit
          // i, com a botons, la columna semblava un tauler de comandament.
          cos += '<div class="sentit-tit">' +
                   '<span>' + esc(s.sentitTitol) + '</span>' +
                   '<button class="enllac" data-sentit="' + esc(curs.id + '|' + s.sentit) + '" ' +
                     'aria-pressed="' + totsSentit + '" title="' +
                     (totsSentit ? 'Desmarca' : 'Marca') + ' tot el sentit">' +
                     (totsSentit ? 'cap' : 'tots') + '</button>' +
                 '</div>';
        }
        var marcat = estat.sabers.indexOf(s.id) >= 0;
        var quantes = estat.preguntes.filter(function (q) { return q.saberId === s.id; }).length;
        cos += '<div class="saber">' +
          '<label class="saber-marca">' +
            '<input type="checkbox" data-saber="' + esc(s.id) + '"' + (marcat ? ' checked' : '') + '>' +
            '<div class="saber-cos">' +
              '<div class="saber-tit">' + esc(s.titol) + '</div>' +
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
          '<button class="mini" data-curs="' + esc(curs.id) + '" aria-pressed="' + tots + '">' +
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
  A.marca = marca;
  A.pintaRail = pintaRail;
  A.visibles = visibles;
})(window.RecuApp = window.RecuApp || {});
