/* ===========================================================================
   Controlador de l'eina, partit en fitxers que comparteixen l'espai de noms
   `window.RecuApp` (A). Una sola font de veritat: `estat.preguntes`.
   `estat.spec` només descriu com GENERAR una llista nova; un cop generada,
   manen les preguntes.

   Aquest fitxer: Índexs, material propi, estat de la prova, valors inicials, punt únic de
   canvi (aplica), desfés i adreça (hash).
   Ordre de càrrega (index.html): app-estat.js → app-composicio.js → app-continguts.js → app-llista.js → app-full.js → app.js.
   =========================================================================== */
(function (A) {
  'use strict';

  var MAPA = window.MAPA, BANC = window.BANC;
  var $ = function (s, on) { return (on || document).querySelector(s); };
  var esc = window.Full.esc;
  var ICONA = window.Full.ICONA;

  /* Índexs sense prototip. Les claus arriben de l'adreça, que pot ser
     qualsevol cosa: amb un `{}` normal, un id com «constructor» trobava la
     funció d'Object i entrava a la prova com una pregunta buida. */
  var buit = function () { return Object.create(null); };

  /* --------------------------------------------------------------- índexs */
  var banc = buit();
  BANC.items.forEach(function (it) { banc[it.id] = it; });

  /* --------------------------------------------------- material propi
     Els ítems que venen de `generadors.js` porten `gen` i `llavor`, i això
     vol dir que se'n pot demanar una altra variant sense sortir del tipus
     de pregunta: uns altres nombres, la mateixa cosa avaluada. Els ítems del
     banc de `repas` són text fix i només es poden intercanviar. */
  var GEN = window.GENERADORS ||
    { llista: [], perId: {}, crea: function () { return null; } };
  var exPerGen = {}, gensPerSaber = {};

  BANC.items.forEach(function (it) {
    if (it.gen && exPerGen[it.gen] === undefined) exPerGen[it.gen] = it.ex;
  });
  GEN.llista.forEach(function (g) {
    g.sabers.forEach(function (sid) {
      (gensPerSaber[sid] = gensPerSaber[sid] || []).push(g);
    });
  });

  /**
   * Construeix (i deixa al banc) una variant d'un generador. La parella
   * generador + llavor és l'identificador: `p-div-mcd-v7`. Per això n'hi ha
   * prou amb desar l'id a l'adreça perquè la prova es pugui reconstruir,
   * encara que la variant no fos al catàleg compilat.
   */
  function variant(gen, llavor) {
    var id = 'p-' + gen + '-' + llavor;
    if (banc[id]) return banc[id];
    var g = GEN.crea(gen, llavor);
    if (!g) return null;
    banc[id] = {
      id: id, full: 0, bloc: gen, blocTitol: 'Material propi del departament',
      ex: exPerGen[gen] !== undefined ? exPerGen[gen] : 900,
      ap: '', dif: 1, nivell: g.nivell, passos: g.passos.length,
      cap: g.cap, capCal: g.capCal, figuraCal: g.figuraCal,
      enunciat: g.enunciat, figura: g.figura, nota: '',
      sol: window.Full.aBase64(JSON.stringify({ r: g.resposta, p: g.passos })),
      sabers: g.sabers.slice(), gen: gen, llavor: llavor
    };
    return banc[id];
  }

  /** Una llavor nova que no xoqui amb cap variant que ja hi hagi. */
  var comptadorVariants = 0;
  function novaLlavor(gen) {
    var l;
    do { l = 'v' + (++comptadorVariants); } while (banc['p-' + gen + '-' + l]);
    return l;
  }

  /* Ítems que només tenen sentit després d'un altre apartat del seu
     exercici de `repas` («amb les mateixes dades de l'apartat anterior»,
     «I una amb el vèrtex…?»). Triats sols, l'enunciat parla de coses que
     l'alumne no ha vist, i la figura de f7-148b fins i tot en dóna la
     resposta. Surten del sorteig (es treuen de `saber.items`, que fan
     servir tant `app.js` com `composa.js`); `banc` els conserva, de manera
     que els enllaços ja desats continuen funcionant. */
  var DEPENDENTS = { 'f7-148b': 1, 'f10-302b': 1 };

  var sabersPerId = buit(), ordreSabers = [], cursDeSaber = buit();
  MAPA.cursos.forEach(function (c) {
    c.sabers.forEach(function (s) {
      s.items = s.items.filter(function (id) { return !DEPENDENTS[id]; });
      sabersPerId[s.id] = s;
      cursDeSaber[s.id] = c.id;     // l'id del curs NO és sempre el prefix de 4 lletres («4eso-apl»)
      ordreSabers.push(s.id);
    });
  });

  /** Els sabers sense cap pregunta no es mostren; només compten al peu del curs. */
  function ambBanc(sabers) {
    return sabers.filter(function (s) { return s.items.length; });
  }

  /** Plega accents: en català, «pitagores» ha de trobar «Pitàgores». */
  function plana(s) {
    return String(s || '').toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[·'']/g, '');
  }

  /* ---------------------------------------------------------------- estat */
  var CAPCALERA_DESADA = 'recuperacio-eso:inicials';
  A.valorsInicials = false;    // n'hi ha de desats en aquest navegador?

  /* La data d'avui en hora local. `toISOString()` treballa en UTC i
     escrivia el dia d'ahir per a qualsevol prova preparada de matinada. */
  function avui() {
    var d = new Date();
    return d.getFullYear() + '-' +
      String(d.getMonth() + 1).padStart(2, '0') + '-' +
      String(d.getDate()).padStart(2, '0');
  }

  var estat = {
    sabers: [],
    fixades: buit(),
    preguntes: [],
    propies: buit(),      // id -> {enunciat, solucio}, per poder desar-les
    avisos: [],
    editat: false,        // s'ha tocat la llista a mà?
    vista: 'prova',
    spec: {
      nombre: 10,
      perfil: 'minims',
      // Per defecte, el més senzill d'explicar a l'alumne: el mateix nombre
      // de preguntes per contingut, totes valen el mateix i van de fàcil a
      // difícil.
      pes: 'igual',
      ordre: 'dificultat',
      punts: 10,
      criteriPunts: 'igual',
      durada: 55,            // minuts que té l'alumne: una hora de classe
      llavor: window.Atzar.novaLlavor()
    },
    cfg: {
      centre: 'Departament de Matemàtiques',
      titol: 'Prova de recuperació de Matemàtiques',
      subtitol: '',
      alumne: '',
      grup: '',
      data: avui(),
      instruccions: 'Instruccions: ',
      espai: 38,
      paper: 'quadricula',
      figures: true,
      encapcalaments: true,
      mostraPunts: false,
      // Preguntes consecutives del mateix exercici: 6a, 6b.
      agrupa: true
    }
  };

  /* Els valors inicials: com vols trobar l'eina cada vegada que l'obris en
     aquest navegador. Es desa tota la configuració menys el que és d'una
     prova concreta —l'alumne, el grup, la data i el codi de la tria—, perquè aquests han de tornar a començar de zero cada cop.

     Els continguts marcats sí que s'hi desen: qui recupera 2n d'ESO ho fa
     moltes vegades seguides i tornar-los a marcar cada cop és feina inútil. */
  var CAMPS_INICIALS = ['centre', 'titol', 'instruccions', 'espai', 'paper',
                        'figures', 'encapcalaments', 'mostraPunts', 'agrupa'];
  var SPEC_INICIALS = ['nombre', 'perfil', 'pes', 'ordre', 'punts', 'criteriPunts', 'durada'];

  function desaInicials() {
    try {
      var cfg = {}, spec = {};
      CAMPS_INICIALS.forEach(function (k) { cfg[k] = estat.cfg[k]; });
      SPEC_INICIALS.forEach(function (k) { spec[k] = estat.spec[k]; });
      localStorage.setItem(CAPCALERA_DESADA, JSON.stringify(
        { cfg: cfg, spec: spec, sabers: estat.sabers }));
      A.valorsInicials = true;
      A.pintaResums();
      avisaInicials('Desat. En obrir l\'eina en aquest navegador, la trobaràs així.');
    } catch (e) {
      avisaInicials('No s\'han pogut desar: el navegador no ho permet ' +
                    '(finestra privada?).');
    }
  }

  function oblidaInicials() {
    try { localStorage.removeItem(CAPCALERA_DESADA); } catch (e) { /* res */ }
    A.valorsInicials = false;
    A.pintaResums();
    avisaInicials('Oblidats. La pròxima vegada l\'eina s\'obrirà de sèrie.');
  }

  function avisaInicials(text) {
    var n = $('#inicials-avis');
    if (!n) return;
    n.textContent = text;
    clearTimeout(avisaInicials.t);
    avisaInicials.t = setTimeout(function () { n.textContent = ''; }, 4000);
  }

  /* Les instruccions que l'eina posava abans per defecte. Les adreces i
     els valors inicials desats d'aleshores les porten escrites, i
     «Oblida'ls» no toca l'adreça: obrint un enllaç antic tornaven a
     sortir. Si arriben tal qual, es canvien per les d'ara. */
  var INSTRUCCIONS_ANTIGUES = 'Resol cada exercici a l\'espai que hi ha a sota de l\'enunciat.\n' +
    'Cal escriure tot el procés: un resultat sense els passos no puntua.\n' +
    'Pots fer servir calculadora, però no el mòbil.';
  function instruccions(v) {
    var pla = function (x) { return String(x).replace(/\s+/g, ' ').trim(); };
    return pla(v) === pla(INSTRUCCIONS_ANTIGUES) ? 'Instruccions: ' : v;
  }

  function recuperaInicials() {
    try {
      var d = JSON.parse(localStorage.getItem(CAPCALERA_DESADA) || 'null');
      if (!d) return false;
      // Format antic (només la capçalera): es llegeix igualment.
      var cfg = d.cfg || d, spec = d.spec || {};
      CAMPS_INICIALS.forEach(function (k) {
        if (cfg[k] !== undefined) estat.cfg[k] = cfg[k];
      });
      estat.cfg.instruccions = instruccions(estat.cfg.instruccions);
      SPEC_INICIALS.forEach(function (k) {
        if (spec[k] !== undefined) estat.spec[k] = spec[k];
      });
      if (d.sabers) {
        estat.sabers = d.sabers.filter(function (id) { return sabersPerId[id]; });
      }
      return true;
    } catch (e) { return false; }
  }

  function subtitolAutomatic() {
    var cursos = {};
    estat.sabers.forEach(function (id) { cursos[cursDeSaber[id]] = true; });
    var noms = MAPA.cursos
      .filter(function (c) { return cursos[c.id]; })
      .map(function (c) { return c.titol; });
    if (!noms.length) return '';
    if (noms.length === 1) return 'Continguts de ' + noms[0];
    return 'Continguts de ' + noms.slice(0, -1).join(', ') + ' i ' + noms[noms.length - 1];
  }

  /* ---------------------------------------- un sol punt per aplicar canvis
     Tota acció de l'usuari acaba aquí, amb l'abast del que ha tocat:
       'llista'  han canviat les preguntes: nombre, punts, cobertura,
                 controls, pintar, desar
       'punts'   han canviat els punts o el criteri: repartir, pintar, desar
       'pinta'   ha canviat una cosa que es veu a la llista o al full
       'full'    només el paper (format, capçalera)
       'desa'    res de visible: només l'adreça (text que s'està escrivint)
     Abans cada gestor feia la seqüència a mà i era fàcil oblidar-ne un pas.
     També és on es guarda l'historial per desfer. */
  function aplica(abast) {
    if (abast === 'llista') {
      estat.spec.nombre = estat.preguntes.length;
      estat.editat = true;
    }
    if (abast === 'llista' || abast === 'punts') A.reparteixPunts();
    if (abast === 'llista') { A.revisaCobertura(); A.sincronitzaControls(); }
    if (abast === 'full') A.pintaFull();
    else if (abast !== 'desa') A.pinta();
    desaAlHash();
    anotaHistoria(abast !== 'full' && abast !== 'desa');
  }

  /* ------------------------------------------------------------- desfés
     L'historial és una pila d'adreces: l'adreça ja ho guarda tot (preguntes,
     punts, nivells, fixades, pròpies, capçalera) i ja se sap llegir, també
     d'una versió anterior. Desfer és tornar a llegir l'adreça d'abans. Els
     canvis que no toquen la prova (text que s'escriu a la capçalera) no fan
     una entrada nova: actualitzen l'última. */
  var MAX_HISTORIA = 30;
  var historia = [], futur = [], restaurant = false;

  function anotaHistoria(estructural) {
    if (restaurant) return;
    var h = location.hash;
    if (!historia.length) { historia.push(h); pintaDesfes(); return; }
    if (historia[historia.length - 1] === h) return;
    if (!estructural) { historia[historia.length - 1] = h; return; }
    historia.push(h);
    if (historia.length > MAX_HISTORIA + 1) historia.shift();
    futur = [];
    pintaDesfes();
  }

  function restaura(h) {
    restaurant = true;
    try {
      estat.preguntes = [];
      estat.fixades = buit();
      history.replaceState(null, '', h || '#');
      llegeixDelHash();
      A.reparteixPunts();
      A.revisaCobertura();
      A.sincronitzaControls();
      A.pinta();
      desaAlHash();
      historia[historia.length - 1] = location.hash;
    } finally { restaurant = false; }
    pintaDesfes();
  }

  function desfes() {
    if (historia.length < 2) return;
    futur.push(historia.pop());
    restaura(historia[historia.length - 1]);
    amagaAvisCanvi();
  }

  function refes() {
    if (!futur.length) return;
    historia.push(futur.pop());
    restaura(historia[historia.length - 1]);
  }

  function pintaDesfes() {
    var d = $('#desfes'), r = $('#refes');
    if (d) d.disabled = historia.length < 2;
    if (r) r.disabled = !futur.length;
  }

  /* Després d'una acció que canvia moltes preguntes d'un cop (refer la
     tria, canviar el nivell general o el pes, desmarcar un contingut), un
     avís breu amb «Desfés» a tocar. */
  var rellotgeAvis = null;
  function avisaCanvi(text) {
    var el = $('#avis-canvi');
    if (!el) return;
    $('#avis-canvi-text').textContent = text;
    el.hidden = false;
    clearTimeout(rellotgeAvis);
    rellotgeAvis = setTimeout(amagaAvisCanvi, 8000);
  }
  function amagaAvisCanvi() {
    var el = $('#avis-canvi');
    if (el) el.hidden = true;
    clearTimeout(rellotgeAvis);
  }

  /** Quantes preguntes d'`abans` ja no hi són. */
  function canviades(abans) {
    var ara = buit();
    estat.preguntes.forEach(function (q) { ara[q.itemId] = true; });
    return abans.filter(function (id) { return !ara[id]; }).length;
  }

  /* ------------------------------------------------- estat a l'adreça (hash) */
  function desaAlHash() {
    A.pintaResums();
    try {
      var d = {
        s: estat.sabers, n: estat.spec.nombre, p: estat.spec.perfil,
        w: estat.spec.pes, o: estat.spec.ordre, t: estat.spec.punts,
        l: estat.spec.llavor, e: estat.cfg.espai, q: estat.cfg.paper,
        pt: estat.cfg.mostraPunts ? 1 : 0,
        cp: estat.spec.criteriPunts,
        /* Tot el que canvia el paper. Sense les dues caselles, apagar les
           figures no sobrevivia a l'enllaç; sense la capçalera, l'enllaç
           d'un alumne concret s'obria amb el nom en blanc i la data
           d'avui. */
        fg: estat.cfg.figures ? 1 : 0, ec: estat.cfg.encapcalaments ? 1 : 0,
        ce: estat.cfg.centre, ti: estat.cfg.titol, in: estat.cfg.instruccions,
        al: estat.cfg.alumne, gr: estat.cfg.grup, da: estat.cfg.data,
        ag: estat.cfg.agrupa ? 1 : 0, du: estat.spec.durada, su: estat.cfg.subtitol,
        // Empremta del banc amb què s'ha fet la prova (vegeu llegeixDelHash).
        bv: BANC.versio
      };
      /* La llista de preguntes es desa SEMPRE, no només quan s'ha editat.
         L'especificació sola no la reprodueix: les preguntes fixades i les
         pròpies no hi surten, i n'hi ha prou de marcar un curs perquè el
         resultat canviï. Per a una prova de recuperació l'enllaç ha de ser
         el registre exacte del full que va fer l'alumne; si al juny hi ha
         una reclamació, «gairebé el mateix examen» no serveix. */
      d.q7 = estat.preguntes.map(function (x) {
        var base = estat.propies[x.itemId]
          ? ['P', estat.propies[x.itemId].enunciat, estat.propies[x.itemId].solucio]
          : [x.itemId, x.saberId];
        // El nivell fixat també ha de viatjar a l'adreça, o l'enllaç
        // desat tornaria una prova amb un altre repartiment de dificultat.
        if (x.fix != null || x.nivell) base.push(x.fix != null ? x.fix : null);
        if (x.nivell) base.push(x.nivell);
        return base;
      });
      d.fx = Object.keys(estat.fixades);
      history.replaceState(null, '',
        '#' + window.Full.aBase64(JSON.stringify(d)));
    } catch (e) { /* si el navegador no ho permet, l'eina segueix igual */ }
  }

  /* Validadors per a l'adreça. Una adreça pot arribar retallada, editada a
     mà o d'una versió anterior de l'eina: el que no s'entén s'ignora i es
     queda el valor que ja hi havia, però mai no pot trencar la pàgina ni
     deixar a l'estat un valor que després faci petar el full. */
  var DE_LLISTA = {
    p: Object.keys(window.Composa.PERFILS),
    w: ['hores', 'items', 'igual'],
    o: ['curriculum', 'dificultat', 'barrejat'],
    q: ['quadricula', 'ratlles', 'blanc'],
    cp: ['igual', 'nivell', 'hores']
  };
  function text(v, max) { return typeof v === 'string' && v.length <= max; }
  function nombre(v, min, max) { return typeof v === 'number' && isFinite(v) && v >= min && v <= max; }

  function llegeixDelHash() {
    if (!location.hash || location.hash.length < 3) return false;
    var d;
    try {
      d = JSON.parse(window.Full.deBase64(location.hash.slice(1)));
    } catch (e) { return false; }
    if (!d || typeof d !== 'object' || Array.isArray(d)) return false;

    var bo = function (k) {
      return DE_LLISTA[k] ? DE_LLISTA[k].indexOf(d[k]) >= 0 : false;
    };
    try {
      if (Array.isArray(d.s)) {
        estat.sabers = d.s.filter(function (id) { return typeof id === 'string' && sabersPerId[id]; });
      }
      if (nombre(d.n, 0, 200)) estat.spec.nombre = Math.round(d.n);
      if (bo('p')) estat.spec.perfil = d.p;
      if (bo('w')) estat.spec.pes = d.w;
      if (bo('o')) estat.spec.ordre = d.o;
      if (nombre(d.t, 0.25, 100)) estat.spec.punts = d.t;
      if (text(d.l, 24) && d.l) estat.spec.llavor = d.l;
      if (nombre(d.e, 0, 90)) estat.cfg.espai = d.e;
      if (bo('q')) estat.cfg.paper = d.q;
      if (d.pt != null) estat.cfg.mostraPunts = !!d.pt;
      if (bo('cp')) estat.spec.criteriPunts = d.cp;
      // Les adreces d'abans no els porten: llavors manen els valors inicials.
      if (d.fg != null) estat.cfg.figures = !!d.fg;
      if (d.ec != null) estat.cfg.encapcalaments = !!d.ec;
      if (text(d.ce, 200)) estat.cfg.centre = d.ce;
      if (text(d.ti, 200)) estat.cfg.titol = d.ti;
      if (text(d.su, 200)) estat.cfg.subtitol = d.su;
      if (text(d.in, 2000)) estat.cfg.instruccions = instruccions(d.in);
      if (text(d.al, 200)) estat.cfg.alumne = d.al;
      if (text(d.gr, 60)) estat.cfg.grup = d.gr;
      if (d.da === '' || (text(d.da, 10) && /^\d{4}-\d{2}-\d{2}$/.test(d.da))) estat.cfg.data = d.da;
      if (d.ag != null) estat.cfg.agrupa = !!d.ag;
      if (nombre(d.du, 5, 600)) estat.spec.durada = Math.round(d.du);

      /* L'adreça guarda identificadors, no el text. Si el banc ha canviat
         des que es va fer la prova, o si alguna pregunta ja no existeix, es
         diu: l'enllaç no és el registre oficial (ho és el PDF desat). */
      estat.avisEnllac = null;
      if (Array.isArray(d.q7) && d.q7.length) {
        var llegides = d.q7.map(llegeixPregunta);
        estat.preguntes = llegides.filter(Boolean);
        var perdudes = llegides.length - estat.preguntes.length;
        var altraVersio = text(d.bv, 40) && BANC.versio && d.bv !== BANC.versio;
        if (perdudes || altraVersio) {
          estat.avisEnllac = (altraVersio
            ? 'Aquest enllaç es va fer amb una altra versió del banc de preguntes: alguna pregunta pot haver canviat. '
            : '') +
            (perdudes ? (perdudes === 1 ? '1 pregunta de l\'enllaç ja no existeix i no s\'ha pogut recuperar. '
                                       : perdudes + ' preguntes de l\'enllaç ja no existeixen i no s\'han pogut recuperar. ') : '') +
            'Per a la prova tal com es va fer, consulta el PDF desat.';
        }
        // Mana la llista: si l'adreça no porta el nombre (o no quadra), el
        // control deia «10» amb cinc preguntes al full.
        estat.spec.nombre = estat.preguntes.length;
        (Array.isArray(d.fx) ? d.fx : []).forEach(function (id) {
          if (typeof id === 'string' && banc[id]) estat.fixades[id] = true;
        });
        estat.editat = true;
        A.reparteixPunts();
      }
      return true;
    } catch (e) { return false; }
  }

  /** Una pregunta de l'adreça, o `null` si no s'entén. */
  function llegeixPregunta(x) {
    if (!Array.isArray(x) || typeof x[0] !== 'string') return null;
    var fix = nombre(x[x[0] === 'P' ? 3 : 2], 0, 100) ? x[x[0] === 'P' ? 3 : 2] : undefined;
    if (x[0] === 'P') {
      if (!text(x[1], 5000) || !x[1].trim()) return null;
      return { itemId: A.creaPropia(x[1], text(x[2], 5000) ? x[2] : ''),
               saberId: null, punts: 0, fix: fix };
    }
    // Una variant que no era al catàleg es torna a construir a partir del
    // seu id: `p-<generador>-<llavor>`.
    if (!banc[x[0]] && x[0].indexOf('p-') === 0) {
      var tall = x[0].lastIndexOf('-');
      variant(x[0].slice(2, tall), x[0].slice(tall + 1));
    }
    if (!banc[x[0]]) return null;
    var saberId = typeof x[1] === 'string' && sabersPerId[x[1]] ? x[1] : null;
    return { itemId: x[0], saberId: saberId, punts: 0, fix: fix,
             nivell: [1, 2, 3].indexOf(x[3]) >= 0 ? x[3] : undefined };
  }

  /* El que fan servir els altres fitxers. */
  A.$ = $;
  A.BANC = BANC;
  A.GEN = GEN;
  A.ICONA = ICONA;
  A.MAPA = MAPA;
  A.ambBanc = ambBanc;
  A.anotaHistoria = anotaHistoria;
  A.aplica = aplica;
  A.avisaCanvi = avisaCanvi;
  A.banc = banc;
  A.buit = buit;
  A.canviades = canviades;
  A.cursDeSaber = cursDeSaber;
  A.desaAlHash = desaAlHash;
  A.desaInicials = desaInicials;
  A.desfes = desfes;
  A.esc = esc;
  A.estat = estat;
  A.gensPerSaber = gensPerSaber;
  A.llegeixDelHash = llegeixDelHash;
  A.novaLlavor = novaLlavor;
  A.oblidaInicials = oblidaInicials;
  A.ordreSabers = ordreSabers;
  A.plana = plana;
  A.recuperaInicials = recuperaInicials;
  A.refes = refes;
  A.sabersPerId = sabersPerId;
  A.subtitolAutomatic = subtitolAutomatic;
  A.variant = variant;
})(window.RecuApp = window.RecuApp || {});
