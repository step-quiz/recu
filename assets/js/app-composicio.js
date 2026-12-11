/* ===========================================================================
   Controlador de l'eina, partit en fitxers que comparteixen l'espai de noms
   `window.RecuApp` (A). Una sola font de veritat: `estat.preguntes`.
   `estat.spec` només descriu com GENERAR una llista nova; un cop generada,
   manen les preguntes.

   Aquest fitxer: Composició de la prova: triar, ajustar, ordenar, refer, la volta de cada
   saber, apartats, moure, treure, preguntes pròpies i marcar continguts.
   Ordre de càrrega (index.html): app-estat.js → app-composicio.js → app-continguts.js → app-llista.js → app-full.js → app.js.
   =========================================================================== */
(function (A) {
  'use strict';

  /* Constants d'app-estat.js i companyia (es fixen en carregar-se). */
  var BANC = A.BANC,
      GEN = A.GEN,
      banc = A.banc,
      buit = A.buit,
      esc = A.esc,
      estat = A.estat,
      gensPerSaber = A.gensPerSaber,
      ordreSabers = A.ordreSabers,
      sabersPerId = A.sabersPerId;


  /* --------------------------------------------------------- composició */
  function reparteixPunts() {
    var suma = window.Composa.reparteixPunts(
      estat.preguntes, estat.spec.punts, estat.spec.criteriPunts, banc, sabersPerId);

    /* Dues causes ben diferents, i abans totes dues deien el mateix:
         - el terra de 0,25 per pregunta puja el total, i no hi ha res a
           arreglar; és aritmètica;
         - hi ha punts escrits a mà, i llavors sí que es poden alliberar.
       Amb la prova buida no n'hi ha cap: la suma és 0 i el total 10, i
       l'avís sortia com a benvinguda perquè `0 != null` és cert. */
    var minim = window.Composa.puntsMinims(estat.preguntes.length);
    var fixats = estat.preguntes.some(function (q) { return q.fix != null; });
    estat.desquadrat = null;
    if (estat.preguntes.length && Math.abs(suma - estat.spec.punts) > 0.001) {
      estat.desquadrat = { suma: suma, fixats: fixats, minim: minim };
    }

    /* «Igual» amb un total que no es reparteix exacte en quarts: es diu
       quantes preguntes valen cada cosa, perquè no sembli un error. */
    estat.desigual = null;
    if (estat.spec.criteriPunts === 'igual') {
      var compte = {};
      estat.preguntes.forEach(function (q) {
        if (q.fix == null) compte[q.punts] = (compte[q.punts] || 0) + 1;
      });
      if (Object.keys(compte).length > 1) estat.desigual = compte;
    }
  }

  /**
   * Tria un ítem d'un saber que no sigui a la prova, respectant el perfil i
   * evitant repetir exercici pare. Si el catàleg s'ha acabat però el saber
   * té generadors, en fabrica una variant nova.
   */
  function triaItem(saber, atzar, nivellFix) {
    var usats = {}, pares = {};
    estat.preguntes.forEach(function (x) {
      usats[x.itemId] = true;
      var it = banc[x.itemId];
      if (it) pares[it.full + '-' + it.ex] = true;
    });

    // Amb un nivell fixat el perfil general no compta: el professor ha dit
    // que aquella pregunta ha de ser d'aquell nivell i prou.
    var pes = nivellFix
      ? (function () { var p = { 1: 0, 2: 0, 3: 0 }; p[nivellFix] = 1; return p; })()
      : (window.Composa.PERFILS[estat.spec.perfil] || window.Composa.PERFILS.minims);
    var bo = function (it) { return !nivellFix || it.nivell === nivellFix; };

    var tots = saber.items.map(function (id) { return banc[id]; })
      .filter(function (it) { return it && bo(it); });
    var lliures = tots.filter(function (it) {
      return !usats[it.id] && !pares[it.full + '-' + it.ex];
    });
    if (!lliures.length) {
      lliures = tots.filter(function (it) { return !usats[it.id]; });
    }
    if (!lliures.length) {
      var gens = (gensPerSaber[saber.id] || []).filter(function (g) {
        return !nivellFix || g.nivell === nivellFix;
      });
      if (!gens.length) return null;
      var g = atzar.triaPonderada(gens, function (x) { return pes[x.nivell] || 0.02; });
      return A.variant(g.id, A.novaLlavor(g.id));
    }
    return atzar.triaPonderada(lliures, function (it) { return pes[it.nivell] || 0.02; });
  }

  /**
   * Fixa (o deixa anar) el nivell d'una pregunta concreta. Serveix per fer
   * una prova de mínims amb un parell de preguntes més exigents, sense
   * haver de tocar el nivell general.
   */
  function fixaNivell(i, nivell) {
    var q = estat.preguntes[i];
    var saber = sabersPerId[q.saberId];
    if (!saber) return;

    q.nivell = nivell || undefined;
    var it = banc[q.itemId];
    if (!nivell || (it && it.nivell === nivell)) { A.aplica('pinta'); return; }

    var nou = triaItem(saber, new window.Atzar('niv|' + q.itemId + '|' + Date.now()), nivell);
    if (!nou) {
      estat.avisos = ['«' + saber.titol + '» no té cap pregunta de nivell ' +
                      nivell + '.'];
      q.nivell = undefined;
      A.pintaLlista();
      return;
    }
    if (estat.fixades[q.itemId]) {
      delete estat.fixades[q.itemId];
      estat.fixades[nou.id] = true;
    }
    q.itemId = nou.id;
    estat.editat = true;
    A.aplica('pinta');
  }

  /**
   * Quins dels tres nivells pot donar un contingut. No tots en tenen els
   * tres: sense això, el professor triaria un nivell i no passaria res,
   * sense saber per què.
   */
  var nivellsCache = {};
  function nivellsDisponibles(saberId) {
    if (nivellsCache[saberId]) return nivellsCache[saberId];
    var s = sabersPerId[saberId];
    var gens = gensPerSaber[saberId] || [];
    var d = [1, 2, 3].map(function (n) {
      if (s && s.perNivell && s.perNivell[n - 1] > 0) return true;
      return gens.some(function (g) { return g.nivell === n; });
    });
    nivellsCache[saberId] = d;
    return d;
  }

  /** Quin pes té un saber segons el criteri de repartiment triat. */
  function pesDelSaber(s) {
    if (estat.spec.pes === 'igual') return 1;
    if (estat.spec.pes === 'items') return s.items.length;
    return s.hores;
  }

  /** Els sabers marcats que tenen preguntes, en ordre de currículum. */
  function sabersActius() {
    return estat.sabers.map(function (id) { return sabersPerId[id]; })
      .filter(function (s) { return s && s.items.length; });
  }

  /** Avisa de quins continguts marcats no tenen cap pregunta a la prova. */
  function revisaCobertura() {
    var cobert = {};
    estat.preguntes.forEach(function (q) { cobert[q.saberId] = true; });
    var sense = sabersActius().filter(function (s) { return !cobert[s.id]; })
                              .map(function (s) { return s.titol; });
    estat.avisos = sense.length
      ? ['Sense cap pregunta a la prova: ' + sense.join(', ') +
         '. Puja el nombre de preguntes o fes servir el «+» del contingut.']
      : [];
  }

  /**
   * Porta la prova a `n` preguntes SENSE refer-la: conserva tot el que ja hi
   * ha i només afegeix o treu el que calgui per equilibrar-la.
   *
   * Aquesta és la diferència amb `recomposa()`, i és la que faltava. Marcar
   * un contingut nou feia una composició de zero i el professor perdia les
   * nou preguntes que ja havia triat i li agradaven. Ara la llista de
   * continguts és el que hi ha DINS de la prova, no una especificació per
   * tornar-la a muntar.
   */
  function ajusta(n) {
    var propies = estat.preguntes.filter(function (q) { return estat.propies[q.itemId]; });
    var sabers = sabersActius();

    if (!sabers.length) {
      estat.preguntes = propies;
      A.aplica('llista');
      return;
    }

    var objectiu = Math.max(0, n - propies.length);
    var quotes = window.Composa.reparteix(sabers.map(pesDelSaber), objectiu);

    // Cap saber marcat s'ha de quedar a zero mentre n'hi hagi un altre amb
    // més d'una: si el professor l'ha marcat, l'ha de veure a la prova.
    if (objectiu >= sabers.length) {
      for (var i = 0; i < quotes.length; i++) {
        if (quotes[i]) continue;
        var max = quotes.indexOf(Math.max.apply(null, quotes));
        if (quotes[max] > 1) { quotes[max]--; quotes[i] = 1; }
      }
    }

    var atzar = new window.Atzar(estat.spec.llavor + '|ajusta|' + Date.now());
    var fora = {};

    sabers.forEach(function (s, k) {
      var seves = estat.preguntes.filter(function (q) { return q.saberId === s.id; });
      var sobren = seves.length - quotes[k];
      if (sobren > 0) {
        // Es treuen les últimes i mai una de fixada amb ☆.
        var candidates = seves.filter(function (q) { return !estat.fixades[q.itemId]; });
        candidates.slice(-sobren).forEach(function (q) { fora[q.itemId] = true; });
      }
    });
    estat.preguntes = estat.preguntes.filter(function (q) { return !fora[q.itemId]; });

    sabers.forEach(function (s, k) {
      var te = estat.preguntes.filter(function (q) { return q.saberId === s.id; }).length;
      for (var j = te; j < quotes[k]; j++) {
        var nou = triaItem(s, atzar);
        if (!nou) break;
        inserisc({ itemId: nou.id, saberId: s.id, punts: 0 });
      }
    });

    A.aplica('llista');
  }

  /**
   * «De fàcil a difícil»: per nivell i, a igual nivell, per l'ordre del
   * currículum (les pròpies, al final del seu nivell). Mai a l'atzar: abans
   * l'empat el decidia l'ordre que la llista tingués en aquell moment, i
   * dues proves amb les mateixes preguntes podien sortir diferents.
   */
  function posCurriculum(q) {
    var i = ordreSabers.indexOf(q.saberId);
    return i < 0 ? 1e6 : i;
  }
  function perDificultat(a, b) {
    return ((banc[a.itemId] && banc[a.itemId].nivell) || 2) -
           ((banc[b.itemId] && banc[b.itemId].nivell) || 2) ||
           posCurriculum(a) - posCurriculum(b);
  }

  /** Reordena sense canviar cap pregunta. */
  function reordena() {
    if (estat.spec.ordre === 'dificultat') {
      estat.preguntes.sort(perDificultat);
    } else if (estat.spec.ordre === 'barrejat') {
      estat.preguntes = new window.Atzar(estat.spec.llavor + '|ordre|' + Date.now())
        .barreja(estat.preguntes);
    } else {
      estat.preguntes.sort(function (a, b) {
        var ia = ordreSabers.indexOf(a.saberId), ib = ordreSabers.indexOf(b.saberId);
        return (ia < 0 ? 1e6 : ia) - (ib < 0 ? 1e6 : ib);   // les pròpies, al final
      });
    }
    A.aplica('llista');
  }

  /**
   * Refà la prova de zero. És l'ÚNICA operació destructiva, i només la
   * disparen coses que el professor demana explícitament: «Altres
   * preguntes», canviar el nivell i canviar el criteri de repartiment.
   * Marcar continguts, moure el nombre de preguntes o canviar l'ordre no
   * passen per aquí: conserven el que ja hi ha.
   *
   * Les preguntes pròpies i les fixades amb ☆ se salven fins i tot aquí:
   * són l'única cosa de la prova que el professor ha escrit o triat a mà, i
   * regenerar-les seria destruir feina.
   */
  function recomposa() {
    // L'ordre de les voltes es fixa amb el codi de la tria: si el codi
    // canvia, l'ordre també, o Ctrl+G oferiria sempre la mateixa
    // seqüència en clicar les fletxes.
    voltes = buit();
    var abans = estat.preguntes.map(function (q) { return q.itemId; });
    var conserva = estat.preguntes.filter(function (q) {
      return estat.fixades[q.itemId] || estat.propies[q.itemId];
    });

    var r = window.Composa.composa({
      sabers: estat.sabers,
      nombre: Math.max(0, estat.spec.nombre - conserva.length),
      perfil: estat.spec.perfil,
      pes: estat.spec.pes,
      ordre: estat.spec.ordre,
      punts: estat.spec.punts,
      llavor: estat.spec.llavor
    }, banc, sabersPerId);

    var ja = {};
    conserva.forEach(function (q) { ja[q.itemId] = true; });
    estat.preguntes = conserva.concat(
      r.preguntes.filter(function (q) { return !ja[q.itemId]; }));
    // Les conservades (★ i pròpies) també van al seu lloc.
    if (estat.spec.ordre === 'dificultat') estat.preguntes.sort(perDificultat);
    estat.avisos = r.avisos;
    estat.editat = false;
    A.aplica('punts');
    var n = A.canviades(abans);
    if (n) A.avisaCanvi(n === 1 ? 'S\'ha canviat 1 pregunta.' : 'S\'han canviat ' + n + ' preguntes.');
  }

  /* ------------------------------------------------------ la volta d'un saber
     El botó «Una altra» triava un ítem a l'atzar cada vegada. Amb quinze ítems disponibles
     això donava seqüències com A, B, B, A, C, B, C: repeticions immediates i
     només tres preguntes vistes de quinze. Ara l'atzar decideix UNA vegada en
     quin ordre sortiran, i els botons recorren aquesta llista endavant i
     endarrere. Abans de repetir-ne cap, les hauràs vistes totes. */
  var voltes = buit();

  function volta(saberId) {
    if (!voltes[saberId]) {
      var s = sabersPerId[saberId];
      voltes[saberId] = new window.Atzar('volta|' + estat.spec.llavor + '|' + saberId)
        .barreja(s ? s.items : []);
    }
    return voltes[saberId];
  }

  /**
   * Allarga la volta d'un saber amb una variant nova d'algun dels seus
   * generadors. Serveix per no haver de tornar a començar quan s'ha donat
   * tota la volta: el material propi no s'acaba mai.
   */
  function allargaVolta(saberId) {
    var gens = gensPerSaber[saberId] || [];
    if (!gens.length) return false;
    var v = volta(saberId);
    var vistes = {};
    v.forEach(function (id) { if (banc[id]) vistes[firma(banc[id])] = true; });

    var atzar = new window.Atzar('allarga|' + saberId + '|' + v.length);
    for (var t = 0; t < 40; t++) {
      var g = atzar.tria(gens);
      var nou = A.variant(g.id, A.novaLlavor(g.id));
      if (nou && !vistes[firma(nou)]) { v.push(nou.id); return true; }
    }
    return false;
  }

  /**
   * Avança o retrocedeix una pregunta dins de la volta del seu contingut.
   * `dir` val +1 (sentit horari) o -1 (antihorari).
   */
  function passa(i, dir) {
    var q = estat.preguntes[i];
    if (!q.saberId) return;                     // pregunta pròpia: no té volta
    var v = volta(q.saberId);
    if (!v.length) return;

    // On som ara. Si l'ítem no és a la volta (ve d'una variant demanada amb
    // el dau), s'hi afegeix perquè la volta no perdi el fil.
    var pos = v.indexOf(q.itemId);
    if (pos < 0) { v.push(q.itemId); pos = v.length - 1; }

    // Ocupats per ALTRES preguntes: se salten, però sense sortir de l'ordre.
    var ocupats = {};
    estat.preguntes.forEach(function (x, k) { if (k !== i) ocupats[x.itemId] = true; });

    for (var t = 0; t < v.length + 40; t++) {
      pos += dir;
      if (pos >= v.length) {
        // S'ha acabat la volta: si el contingut té generadors, se n'hi
        // afegeix una de nova; si no, es torna a començar.
        if (!allargaVolta(q.saberId)) pos = 0;
      } else if (pos < 0) {
        pos = v.length - 1;
      }
      var cand = v[pos];
      // Amb un nivell fixat, la volta només ofereix preguntes d'aquell
      // nivell: si no, el primer clic desfaria el que s'acaba de demanar.
      if (cand && banc[cand] && q.nivell && banc[cand].nivell !== q.nivell) continue;
      if (cand && cand !== q.itemId && !ocupats[cand] && banc[cand]) {
        if (estat.fixades[q.itemId]) {
          delete estat.fixades[q.itemId];
          estat.fixades[cand] = true;
        }
        q.itemId = cand;
        estat.editat = true;
        A.aplica('pinta');
        return;
      }
    }

    /* No hi havia res per oferir. Passa sobretot amb un nivell fixat que el
       contingut només té en un ítem: sense dir res, el botó semblava mort. */
    var s = sabersPerId[q.saberId];
    estat.avisos = [q.nivell
      ? '«' + s.titol + '» no té cap altra pregunta de nivell ' + q.nivell +
        '. Posa el nivell a «general» per veure la resta.'
      : 'Ja hi són totes les preguntes de «' + s.titol + '».'];
    A.pintaLlista();
  }

  /** El que fa que dues preguntes siguin «la mateixa» per a l'ull. */
  function firma(it) {
    return (it.cap || '') + '|' + (it.enunciat || '') + '|' + (it.figura || '');
  }

  /**
   * Uns altres nombres per a la mateixa pregunta. Només per als ítems que
   * venen d'un generador; el pou és infinit.
   */
  /** El dau (uns altres nombres) només té sentit si el generador canvia
      nombres; en un de `tipus: 'llista'` faria el mateix que «Una altra». */
  function teDau(it) {
    if (!it || !it.gen) return false;
    var g = GEN.perId[it.gen];
    return !(g && g.tipus === 'llista');
  }

  function altresNombres(i) {
    var q = estat.preguntes[i], it = banc[q.itemId];
    if (!it || !it.gen) return;

    /* Igual que la volta d'un saber, però dins d'un sol generador: uns
       altres nombres per a la mateixa mena d'exercici. Es descarten les
       variants que ja són a la prova i les que ja s'han vist en aquesta
       pregunta, de manera que cada clic mostra una cosa nova de debò. */
    var fora = {};
    estat.preguntes.forEach(function (x) {
      if (banc[x.itemId]) fora[firma(banc[x.itemId])] = true;
    });
    (q.vistes || []).forEach(function (f) { fora[f] = true; });

    var nou = null;
    for (var t = 0; t < 60 && !nou; t++) {
      var cand = A.variant(it.gen, A.novaLlavor(it.gen));
      if (!cand) return;
      if (!fora[firma(cand)]) nou = cand;
    }
    if (!nou) {
      // Exhaurit el que és nou de debò: es torna a començar el cicle.
      q.vistes = [];
      nou = A.variant(it.gen, A.novaLlavor(it.gen));
      if (!nou) return;
    }
    q.vistes = (q.vistes || []).concat(firma(it)).slice(-40);

    if (estat.fixades[q.itemId]) {
      delete estat.fixades[q.itemId];
      estat.fixades[nou.id] = true;
    }
    q.itemId = nou.id;
    estat.editat = true;
    A.aplica('pinta');
  }

  /* Els apartats del banc de `repas`: ítems del mateix exercici amb la
     mateixa consigna (f1-24a, f1-24b…). Són els que el «+» pot afegir a
     una pregunta de `repas`, que és text fix i no pot canviar de nombres. */
  var germans = buit();
  var clauGerma = function (it) { return it.full + '-' + it.ex + '|' + it.cap; };
  BANC.items.forEach(function (it) {
    if (it.gen || !it.cap) return;
    (germans[clauGerma(it)] = germans[clauGerma(it)] || []).push(it.id);
  });

  /** Un apartat del mateix exercici de `repas` que encara no sigui a la
      prova, del mateix nivell si n'hi ha; o `null`. */
  function germaLliure(it) {
    var usats = {};
    estat.preguntes.forEach(function (x) { usats[x.itemId] = true; });
    var lliures = (germans[clauGerma(it)] || []).filter(function (id) { return !usats[id]; });
    var igual = lliures.filter(function (id) { return banc[id].nivell === it.nivell; });
    return igual[0] || lliures[0] || null;
  }

  /** Hi ha manera d'afegir un apartat a la pregunta `i`? */
  function potApartat(i) {
    var q = estat.preguntes[i], it = q && banc[q.itemId];
    if (!it || !it.cap) return false;
    return it.gen ? true : !!germaLliure(it);
  }

  /**
   * Un apartat més, que va a sota de la pregunta (o del seu últim apartat)
   * i no la substitueix. El full els agrupa sols (vegeu `Composa.agrupa`):
   * mateix exercici i mateixa consigna, seguides. Per això cal consigna.
   *   - Material propi: la mateixa pregunta amb uns altres nombres.
   *   - Banc de `repas`: el següent apartat del mateix exercici que no
   *     sigui a la prova (f1-24a → f1-24b), si n'hi ha.
   */
  function afegeixApartat(i) {
    var q = estat.preguntes[i], it = banc[q.itemId];
    if (!it || !it.cap) return;
    if (!it.gen) {
      var g = germaLliure(it);
      if (g) posaApartat(i, banc[g]);
      return;
    }

    var fora = {};
    estat.preguntes.forEach(function (x) {
      if (banc[x.itemId]) fora[firma(banc[x.itemId])] = true;
    });
    var nou = null;
    for (var t = 0; t < 80 && !nou; t++) {
      var cand = A.variant(it.gen, A.novaLlavor(it.gen));
      if (!cand) return;
      if (cand.cap === it.cap && !fora[firma(cand)]) nou = cand;
    }
    if (!nou) {
      estat.avisos = ['No surten més variants diferents d\'aquesta pregunta.'];
      A.pintaLlista();
      return;
    }
    posaApartat(i, nou);
  }

  function posaApartat(i, nou) {
    var q = estat.preguntes[i];
    // Després de l'últim apartat del grup on és la pregunta.
    // El nivell fixat de la pregunta passa a l'apartat només si l'ítem el té.
    var grups = window.Composa.agrupa(estat.preguntes, banc, estat.cfg.agrupa).grups;
    var grup = grups.filter(function (g) { return g.indexOf(i) >= 0; })[0] || [i];
    var on = grup[grup.length - 1] + 1;
    estat.preguntes.splice(on, 0,
      { itemId: nou.id, saberId: q.saberId, punts: 0,
        nivell: q.nivell === nou.nivell ? q.nivell : undefined });
    if (A.oberta >= on) A.oberta++;
    A.aplica('llista');
  }

  /** Porta la pregunta `i` a la posició `desti` (1..n) d'una sola passa. */
  function mouA(i, desti) {
    desti = Math.max(1, Math.min(estat.preguntes.length, desti)) - 1;
    if (desti === i) return;
    var q = estat.preguntes.splice(i, 1)[0];
    estat.preguntes.splice(desti, 0, q);
    if (A.oberta === i) A.oberta = desti;
    A.aplica('llista');
  }

  function mou(i, delta) {
    var j = i + delta;
    if (j < 0 || j >= estat.preguntes.length) return;
    var t = estat.preguntes[i];
    estat.preguntes[i] = estat.preguntes[j];
    estat.preguntes[j] = t;
    if (A.oberta === i) A.oberta = j;
    estat.editat = true;
    A.aplica('punts');
  }

  function treu(i) {
    var q = estat.preguntes[i];
    delete estat.fixades[q.itemId];
    delete estat.propies[q.itemId];
    estat.preguntes.splice(i, 1);
    A.oberta = -1;
    A.aplica('llista');
  }

  /**
   * On ha d'anar una pregunta nova. Amb l'ordre del currículum s'insereix al
   * seu lloc en comptes d'anar a parar a la posició catorze quan li tocava
   * la tercera: moure-la amunt onze vegades era una feina absurda.
   */
  function inserisc(q) {
    if (estat.spec.ordre === 'dificultat') {
      // Davant de la primera que li hauria d'anar darrere.
      var k = 0;
      while (k < estat.preguntes.length && perDificultat(estat.preguntes[k], q) <= 0) k++;
      estat.preguntes.splice(k, 0, q);
      return;
    }
    if (estat.spec.ordre !== 'curriculum' || !q.saberId) {
      estat.preguntes.push(q);
      return;
    }
    var idx = ordreSabers.indexOf(q.saberId);
    var on = estat.preguntes.length;
    for (var i = estat.preguntes.length - 1; i >= 0; i--) {
      var j = ordreSabers.indexOf(estat.preguntes[i].saberId);
      if (j >= 0 && j <= idx) { on = i + 1; break; }
      on = i;
    }
    estat.preguntes.splice(on, 0, q);
  }

  /**
   * Una pregunta més d'un contingut concret, sense refer la prova. És el
   * control que faltava per construir la recuperació sobre els criteris que
   * l'alumne no va assolir, en comptes de sobre un total global.
   */
  function afegeixDelSaber(saberId) {
    var saber = sabersPerId[saberId];
    if (!saber || !saber.items.length) return;

    var atzar = new window.Atzar(estat.spec.llavor + '|mes|' + saberId + '|' + Date.now());
    var nou = triaItem(saber, atzar);
    if (!nou) {
      estat.avisos = ['Ja hi són totes les preguntes de «' + saber.titol +
                      '»: aquest contingut només té material del banc de repàs, ' +
                      'que és text fix.'];
      A.pintaLlista();
      return;
    }

    // Si el contingut no estava marcat, es marca: la columna de l'esquerra
    // ha de dir el que s'avalua.
    if (estat.sabers.indexOf(saberId) < 0) A.marca([saberId], true);

    inserisc({ itemId: nou.id, saberId: saberId, punts: 0 });
    A.aplica('llista');
  }

  /** Totes les preguntes d'un contingut: s'executa en desmarcar-lo. */
  function treuTotsDelSaber(saberId) {
    estat.preguntes = estat.preguntes.filter(function (q) { return q.saberId !== saberId; });
  }

  /** Una pregunta menys d'un contingut concret: treu l'última que en ve. */
  function treuDelSaber(saberId) {
    for (var i = estat.preguntes.length - 1; i >= 0; i--) {
      if (estat.preguntes[i].saberId === saberId) { treu(i); return; }
    }
  }

  /* --------------------------------------------------- preguntes pròpies */
  var comptadorPropies = 0;

  function creaPropia(enunciat, solucio, id) {
    id = id || ('propia-' + (++comptadorPropies));
    banc[id] = {
      id: id, full: 0, bloc: 'propia', blocTitol: 'Pregunta pròpia',
      ex: 1000 + comptadorPropies, ap: '', dif: 2, nivell: 2, passos: 0,
      cap: '', capCal: false,
      // esc() i salts de línia: "Ordena: 3<x<7" es perdia sencer perquè el
      // navegador es menjava "<x<7" com si fos una etiqueta.
      enunciat: esc(enunciat).replace(/\n/g, '<br>'),
      figura: null, nota: '',
      sol: window.Full.aBase64(JSON.stringify({
        r: esc(solucio || '').replace(/\n/g, '<br>') || '(sense solució introduïda)',
        p: []
      })),
      sabers: []
    };
    estat.propies[id] = { enunciat: enunciat, solucio: solucio || '' };
    return id;
  }

  function afegeixPropia(enunciat, solucio) {
    enunciat = (enunciat || '').trim();
    if (!enunciat) return false;
    var id = creaPropia(enunciat, (solucio || '').trim());
    estat.preguntes.push({ itemId: id, saberId: null, punts: 0 });
    A.aplica('llista');
    return true;
  }

  /* El que fan servir els altres fitxers. */
  A.afegeixApartat = afegeixApartat;
  A.afegeixDelSaber = afegeixDelSaber;
  A.afegeixPropia = afegeixPropia;
  A.ajusta = ajusta;
  A.altresNombres = altresNombres;
  A.creaPropia = creaPropia;
  A.fixaNivell = fixaNivell;
  A.inserisc = inserisc;
  A.mou = mou;
  A.mouA = mouA;
  A.nivellsDisponibles = nivellsDisponibles;
  A.passa = passa;
  A.potApartat = potApartat;
  A.recomposa = recomposa;
  A.reordena = reordena;
  A.reparteixPunts = reparteixPunts;
  A.revisaCobertura = revisaCobertura;
  A.teDau = teDau;
  A.treu = treu;
  A.treuDelSaber = treuDelSaber;
  A.treuTotsDelSaber = treuTotsDelSaber;
  A.triaItem = triaItem;
})(window.RecuApp = window.RecuApp || {});
