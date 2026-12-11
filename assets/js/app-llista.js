/* ===========================================================================
   Controlador de l'eina, partit en fitxers que comparteixen l'espai de noms
   `window.RecuApp` (A). Una sola font de veritat: `estat.preguntes`.
   `estat.spec` només descriu com GENERAR una llista nova; un cop generada,
   manen les preguntes.

   Aquest fitxer: La llista de preguntes del panell i el temps estimat.
   Ordre de càrrega (index.html): app-estat.js → app-composicio.js → app-continguts.js → app-llista.js → app-full.js → app.js.
   =========================================================================== */
(function (A) {
  'use strict';

  /* Constants d'app-estat.js i companyia (es fixen en carregar-se). */
  var $ = A.$,
      ICONA = A.ICONA,
      banc = A.banc,
      esc = A.esc,
      estat = A.estat,
      sabersPerId = A.sabersPerId;


  /* ------------------------------------------------- llista de preguntes */
  function resumeix(s) {
    if (!s) return '';
    return String(s)
      .replace(/<[^>]+>/g, ' ')
      .replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2')
      .replace(/\\cdot/g, '·').replace(/\\times/g, '×').replace(/\\div/g, ':')
      .replace(/\\left|\\right|\\quad|\\,|\\;/g, '')
      .replace(/\\operatorname\{([^{}]*)\}/g, '$1')
      .replace(/\\dots/g, '…').replace(/\\%/g, '%').replace(/\\circ/g, '°')
      .replace(/\^\{?(\w+)\}?/g, '^$1')
      .replace(/[${}\\]/g, '')
      .replace(/\s+/g, ' ').trim().slice(0, 90);
  }

  /**
   * Selector de nivell d'una pregunta. «General» vol dir que segueix la
   * barreja del control de dalt; 1, 2 i 3 la claven a aquell nivell, que és
   * el que permet fer una prova de mínims amb un parell de preguntes més
   * exigents. Els nivells que aquell contingut no té surten desactivats:
   * no tots els continguts en tenen els tres, i sense això triaries un
   * nivell i no passaria res.
   */
  function selectorNivell(i, q, it, saber) {
    var disp = A.nivellsDisponibles(saber.id);
    var opcions = '<option value="">General (' + it.nivell + ')</option>';
    for (var n = 1; n <= 3; n++) {
      opcions += '<option value="' + n + '"' +
        (q.nivell === n ? ' selected' : '') +
        (disp[n - 1] ? '' : ' disabled') +
        '>' + n + (disp[n - 1] ? '' : ' — no en té') + '</option>';
    }
    return '<select class="q-nivell' + (q.nivell ? ' fixat' : '') +
      '" data-nivell="' + i + '" aria-label="Nivell de la pregunta ' + (i + 1) +
      '">' + opcions + '</select>';
  }

  /* Quina pregunta del panell està oberta. Tancades, les files només diuen
     què és cada pregunta i quant val; obrir-ne una mostra tot el que s'hi
     pot fer. Abans cada fila portava sempre el selector de nivell, el camp
     de punts i set botons, i amb vint preguntes el panell feia cinc
     pantalles. */
  A.oberta = -1;

  function obre(i, desdeFull) {
    A.oberta = A.oberta === i ? -1 : i;
    // La llista va plegada: obrir-hi una pregunta la desplega.
    if (A.oberta >= 0) $('#sec-preguntes').open = true;
    pintaLlista();
    var fila = $('#llista [data-fila="' + A.oberta + '"]');
    if (fila) fila.scrollIntoView({ block: 'nearest' });
    // I al full, la mateixa pregunta, perquè es vegi què s'està tocant.
    if (!desdeFull && A.oberta >= 0 && estat.vista === 'prova') {
      var b = $('#full .pregunta-eines [data-treu="' + A.oberta + '"]');
      var pr = b && b.closest('.apartat, .pregunta');
      if (pr) pr.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
    marcaAlFull();
  }

  /** Ressalta al full la pregunta oberta al panell. */
  function marcaAlFull() {
    document.querySelectorAll('#full .activa').forEach(function (x) {
      x.classList.remove('activa');
    });
    if (A.oberta < 0) return;
    var b = $('#full .pregunta-eines [data-treu="' + A.oberta + '"]');
    var pr = b && b.closest('.apartat, .pregunta');
    if (pr) pr.classList.add('activa');
  }

  function pintaLlista() {
    var h = '';
    var etiq = window.Composa.agrupa(estat.preguntes, banc, estat.cfg.agrupa).etiquetes;
    var n = window.Full.num;
    if (A.oberta >= estat.preguntes.length) A.oberta = -1;
    pintaTemps();

    /* Els avisos, a DALT i fora de la llista: a sota d'una llista de vint
       preguntes no els veia ningú, i amb la llista plegada tampoc. */
    var av = '';
    if (estat.avisEnllac) av += '<p class="avis">' + esc(estat.avisEnllac) + '</p>';
    if (estat.desquadrat) {
      var d = estat.desquadrat;
      av += '<p class="avis">La prova suma ' + n(d.suma) + ' punts i no ' +
        n(estat.spec.punts) + ': ' +
        (d.fixats
          ? 'hi ha punts escrits a mà. ' +
            '<button class="mini" id="allibera">Torna a repartir-los</button>'
          : 'cada pregunta val 0,25 com a mínim, i ' + estat.preguntes.length +
            ' preguntes no poden sumar menys de ' + n(d.minim) + '.') +
        '</p>';
    }
    /* Massa llarga per a la durada: es diu quantes preguntes hi caben, en
       comptes de deixar-ho només al color del rellotge. */
    var minuts = window.Composa.minuts(estat.preguntes, banc), durada = estat.spec.durada;
    if (estat.preguntes.length && minuts > durada) {
      var caben = Math.max(1, Math.floor(estat.preguntes.length * durada / minuts));
      av += '<p class="avis">La prova fa \u2248 ' + minuts + ' min i en tens ' + durada +
        ': hi caben unes ' + caben + ' preguntes. Treu-ne o puja la durada.</p>';
    }
    if (estat.desigual) {
      var valors = Object.keys(estat.desigual).map(Number).sort(function (a, b) { return b - a; });
      av += '<p class="avis">' + n(estat.spec.punts) + ' punts no es reparteixen igual en quarts: ' +
        valors.map(function (v) {
          var k = estat.desigual[v];
          return k + (k === 1 ? ' val ' : ' valen ') + n(v) + ' p';
        }).join(' i ') + ' (les de més nivell, les més altes).</p>';
    }
    estat.avisos.forEach(function (a) { av += '<p class="avis">' + esc(a) + '</p>'; });
    $('#avisos').innerHTML = av;
    $('#resum-preguntes').textContent = estat.preguntes.length
      ? estat.preguntes.length + (estat.preguntes.length === 1 ? ' pregunta' : ' preguntes')
      : '';

    if (!estat.preguntes.length) {
      h += '<p class="buida">' + (estat.sabers.length
        ? 'Cap pregunta. Puja el nombre de preguntes o revisa els avisos.'
        : 'Marca continguts a l\'esquerra i la prova es muntarà sola.') + '</p>';
    }
    estat.preguntes.forEach(function (q, i) {
      var it = banc[q.itemId];
      var saber = sabersPerId[q.saberId];
      if (!it) return;
      var obert = i === A.oberta, fixada = !!estat.fixades[q.itemId];
      h += '<div class="q' + (fixada ? ' marcada' : '') + (obert ? ' oberta' : '') +
          '" data-fila="' + i + '">' +
        /* La posició és un camp: escriure-hi 3 la porta a la tercera
           d'una passa. Amb només les fletxes, passar de la catorzena a
           la tercera eren onze clics. */
        '<input class="q-num" type="number" min="1" max="' + estat.preguntes.length +
          '" value="' + (i + 1) + '" data-posicio="' + i +
          '" aria-label="Posició de la pregunta ' + (i + 1) + '">' +
        '<button type="button" class="q-cos" data-obre="' + i + '" aria-expanded="' + obert + '">' +
          '<span class="q-tit">' + (fixada ? '<span class="estrella" title="Fixada">★</span> ' : '') +
            esc(resumeix(it.cap) || resumeix(it.enunciat) || it.id) + '</span>' +
          '<span class="q-saber">' +
            // Si és un apartat, com surt al full: «6b».
            (etiq[i] !== String(i + 1)
              ? '<span class="q-etiqueta" title="Al full surt com a ' + etiq[i] + '">' +
                etiq[i] + '</span> ' : '') +
            esc(saber ? saber.titol : it.blocTitol) +
            (q.nivell ? ' <span class="q-fix" title="Nivell fixat">niv. ' + q.nivell + '</span>' : '') +
          '</span>' +
        '</button>' +
        (obert
          ? '<button type="button" class="q-tanca" data-obre="' + i + '" ' +
              'title="Plega-la (Esc)" aria-label="Plega la pregunta ' + (i + 1) + '">\u25b4</button>'
          : '<span class="q-p' + (q.fix != null ? ' fixat' : '') + '">' + n(q.punts) + ' p</span>');

      if (obert) {
        h += '<div class="q-detall">' +
          '<div class="fila">' +
            (saber
              ? '<label class="camp"><span>Nivell</span>' + selectorNivell(i, q, it, saber) + '</label>'
              : '') +
            '<label class="camp q-punts"><span>Punts</span>' +
              '<input type="number" min="0" max="20" step="0.25" ' +
                'value="' + q.punts + '" data-punts="' + i + '" ' +
                'class="' + (q.fix != null ? 'fixat' : '') + '" ' +
                'aria-label="Punts de la pregunta ' + (i + 1) + '">' +
            '</label>' +
          '</div>' +
          '<div class="q-eines">' +
            '<button data-anterior="' + i + '" title="L\'anterior d\'aquest contingut"' +
              (saber ? '' : ' disabled') + '>‹</button>' +
            '<button data-seguent="' + i + '" title="Una altra d\'aquest contingut"' +
              (saber ? '' : ' disabled') + '>' + ICONA.seguent + ' Una altra</button>' +
            (A.teDau(it)
              ? '<button data-nombres="' + i + '" title="Uns altres nombres, ' +
                'la mateixa pregunta">' + ICONA.nombres + ' Nombres</button>' : '') +
            (A.potApartat(i)
              ? '<button data-apartat="' + i + '" title="Un apartat més: ' +
                (it.gen ? 'la mateixa pregunta amb uns altres nombres'
                        : 'un altre apartat del mateix exercici') + '">' +
                ICONA.apartat + ' Apartat</button>' : '') +
            '<button data-amunt="' + i + '" title="Amunt"' + (i ? '' : ' disabled') + '>↑</button>' +
            '<button data-avall="' + i + '" title="Avall"' +
              (i === estat.preguntes.length - 1 ? ' disabled' : '') + '>↓</button>' +
          '</div>' +
          '<div class="q-eines">' +
            '<button data-fixa="' + i + '" aria-pressed="' + fixada + '" ' +
              'title="Que Ctrl+G, el nivell o el criteri de repartiment no la canviïn">' +
              (fixada ? '★ Fixada' : '☆ Fixa-la') + '</button>' +
            '<button data-treu="' + i + '" class="perill" title="Treu-la de la prova">✕ Treu-la</button>' +
          '</div>' +
        '</div>';
      }
      h += '</div>';
    });

    // Es refà tot l'HTML: sense tornar el focus on era, la llista no es
    // podria fer servir amb el teclat.
    var focus = document.activeElement, tornar = null;
    if (focus && $('#llista').contains(focus)) {
      ['obre', 'posicio', 'punts', 'nivell', 'anterior', 'seguent', 'nombres',
       'apartat', 'amunt', 'avall', 'fixa'].some(function (k) {
        if (focus.dataset[k] == null) return false;
        tornar = '#llista [data-' + k + '="' + focus.dataset[k] + '"]';
        return true;
      });
    }
    $('#llista').innerHTML = h;
    if (tornar && $(tornar)) $(tornar).focus();
  }

  /**
   * Temps estimat de la prova contra els minuts que té l'alumne. Surt al
   * panell, al costat del control de durada: és on es decideix quantes
   * preguntes hi caben.
   */
  function pintaTemps() {
    var t = window.Composa.minuts(estat.preguntes, banc), d = estat.spec.durada;
    var el = $('#temps');
    el.textContent = estat.preguntes.length ? '\u2248 ' + t + ' min' : '\u2014';
    el.className = 'temps' + (!estat.preguntes.length ? '' : t > d ? ' fora' : ' dins');
    $('#temps-de').textContent = estat.preguntes.length ? 'de ' + d : '';
    el.title = estat.preguntes.length
      ? (t > d ? 'Probablement massa llarga per a ' + d + ' minuts. ' : '') +
        'Estimació: ' + window.Composa.MINUTS_COMPLEXITAT[1] + ' min per pregunta directa, ' +
        window.Composa.MINUTS_COMPLEXITAT[2] + ' de complexitat mitjana i ' +
        window.Composa.MINUTS_COMPLEXITAT[3] + ' si demana més estratègia.'
      : '';
  }

  /* El que fan servir els altres fitxers. */
  A.marcaAlFull = marcaAlFull;
  A.obre = obre;
  A.pintaLlista = pintaLlista;
})(window.RecuApp = window.RecuApp || {});
