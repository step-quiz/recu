/* ===========================================================================
   Controlador de l'eina, partit en fitxers que comparteixen l'espai de noms
   `window.RecuApp` (A). Una sola font de veritat: `estat.preguntes`.
   `estat.spec` només descriu com GENERAR una llista nova; un cop generada,
   manen les preguntes.

   Aquest fitxer: El full: pintar, comptar pàgines, zoom, vista prova/correcció, controls
   i resums del panell.
   Ordre de càrrega (index.html): app-estat.js → app-composicio.js → app-continguts.js → app-llista.js → app-full.js → app.js.
   =========================================================================== */
(function (A) {
  'use strict';

  /* Constants d'app-estat.js i companyia (es fixen en carregar-se). */
  var $ = A.$,
      banc = A.banc,
      estat = A.estat,
      sabersPerId = A.sabersPerId;


  /* --------------------------------------------------------------- el full */
  function pintaFull() {
    var cfg = Object.create(estat.cfg);
    cfg.subtitol = estat.cfg.subtitol || A.subtitolAutomatic();
    cfg.editable = estat.vista === 'prova';
    cfg.fixades = estat.fixades;
    cfg.potApartat = A.potApartat;
    cfg.teDau = A.teDau;

    var dades = { cfg: cfg, preguntes: estat.preguntes, sabers: estat.sabers,
                  agrupacio: window.Composa.agrupa(estat.preguntes, banc, estat.cfg.agrupa) };
    var html = estat.vista === 'clau' ? window.Full.clau(dades, banc, sabersPerId)
             : window.Full.prova(dades, banc, sabersPerId);

    var full = $('#full');
    full.innerHTML = html;

    if (window.renderMathInElement) {
      try {
        window.renderMathInElement(full, {
          delimiters: [{ left: '$', right: '$', display: false }],
          // Els textos que s'editen damunt del full: si KaTeX hi entrés,
          // el que s'escriu deixaria de ser el que es desa.
          ignoredClasses: ['ed'],
          throwOnError: false
        });
      } catch (e) { /* si KaTeX falla es veu el LaTeX en cru: ja és prou avís */ }
    }
    comptaPagines();
    aplicaZoom();
    A.marcaAlFull();
  }

  /* Quantes pàgines A4 sortiran. És la decisió real del professor i abans
     només es descobria al diàleg d'impressió. */
  function comptaPagines() {
    var full = $('#full'), aMm = 25.4 / 96;

    /* A4 menys els marges de la regla @page (els fulls no porten peu). */
    var util = 297 - 18 - 16;

    /* No es divideix l'alçada total per l'alçada de pàgina: `break-inside:
       avoid` empeny una pregunta sencera a la pàgina següent i hi deixa
       blanc, i l'estimació lineal es podia equivocar en tres pàgines. Aquí
       es reprodueix el que farà el navegador: s'omplen pàgines amb blocs
       que no es poden partir. 125 encerts de 126. */
    var blocs = [];

    /* `offsetHeight` i no `getBoundingClientRect()`: el segon torna la mida
       JA TRANSFORMADA, i `.full` porta un `transform: scale()` per al zoom
       de pantalla. Amb el zoom al 70 % el comptador deia 3 pàgines on n'hi
       ha 4, cosa que no té cap sentit: el paper no canvia perquè el
       professor s'acosti a mirar-lo. */
    function afegeix(el) {
      blocs.push([el.offsetHeight * aMm,
                  (parseFloat(getComputedStyle(el).marginBottom) || 0) * aMm]);
    }
    /* Les llistes i el que porta `.partible` (un grup d'apartats) es poden
       partir entre pàgines: es baixa als fills. */
    function recorre(el) {
      if (el.classList.contains('no-imprimeix')) return;
      if (el.tagName === 'OL' || el.tagName === 'UL' || el.classList.contains('partible')) {
        Array.prototype.forEach.call(el.children, recorre);
      } else {
        afegeix(el);
      }
    }
    Array.prototype.forEach.call(full.children, recorre);
    if (!blocs.length) { $('#pagines').textContent = '1 pàgina'; return; }

    var pagines = 1, ocupat = 0;
    blocs.forEach(function (b) {
      var alt = b[0], marge = b[1];
      if (alt > util) {                          // no hi cap enlloc: es partirà
        pagines += Math.floor((ocupat + alt) / util);
        ocupat = (ocupat + alt) % util;
      } else if (ocupat + alt > util + 0.01) {   // el mig mil·límetre de folga
        pagines++;                               // evita saltar per un
        ocupat = alt + marge;                    // arrodoniment
      } else {
        ocupat += alt + marge;
      }
    });

    /* Amb «≈» a posta: contrastat contra 126 PDF reals encerta el 96-98 %
       de les vegades, i quan falla és sempre una pàgina de menys. La
       impressió no mesura exactament igual que la pantalla i afinar-ho més
       voldria paginar de debò, cosa que no paga la pena per a un número
       que serveix per decidir si val la pena imprimir. */
    $('#pagines').textContent = '\u2248 ' + pagines +
      (pagines === 1 ? ' pàgina' : ' pàgines');
  }

  /* ------------------------------------------------------------------ zoom
     El full fa sempre 210 mm d'ample (vegeu `.full` a eina.css): és l'única
     manera que la pantalla i el paper parteixin les línies igual. Perquè hi
     càpiga en un portàtil, per defecte s'escala a l'ample que queda entre
     les dues columnes ('auto'). Si el professor mou el control, mana ell
     fins que torni a triar «Ajustat». */
  A.zoom = 'auto';

  function aplicaZoom() {
    var full = $('#full'), escena = $('.escena');
    var cs = getComputedStyle(escena);
    var lloc = escena.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    if (lloc <= 0) return;                 // pestanya amagada en pantalla estreta
    var s = A.zoom === 'auto'
      ? Math.max(0.3, Math.min(1, Math.floor(lloc / full.offsetWidth * 100) / 100))
      : A.zoom;
    document.documentElement.style.setProperty('--zoom', s);
    // L'escala no redueix la caixa del full: sense això, sota un full al
    // 70 % hi quedaria un 30 % de la seva alçada en blanc.
    full.style.setProperty('--baix', ((s - 1) * full.offsetHeight) + 'px');
    $('#zoom').value = A.zoom === 'auto' ? 'auto' : String(A.zoom);
  }

  function pinta() {
    A.pintaRail();
    A.pintaLlista();
    pintaFull();
    $('#imprimeix').disabled = !estat.preguntes.length;
    // El nombre de pàgines només es diu per a la prova (és la que es
    // reparteix) i quan hi ha preguntes: buida, «≈ 1 pàgina» no diu res.
    $('#pagines').hidden = estat.vista === 'clau' || !estat.preguntes.length;
  }

  /** Canvia el document que es veu al centre: la prova o la correcció. */
  function mostraVista(vista) {
    estat.vista = vista;
    document.querySelectorAll('[data-doc]').forEach(function (x) {
      x.setAttribute('aria-selected', x.dataset.doc === vista);
    });
    $('#imprimeix').firstChild.textContent =
      vista === 'clau' ? 'Imprimeix la correcció' : 'Imprimeix la prova';
    pinta();          // i no només el full: el comptador de pàgines depèn de la vista
  }

  /** Ctrl+G: un codi nou i una tria nova (ja no hi ha botó al panell). */
  function altraTria() {
    estat.spec.llavor = window.Atzar.novaLlavor();
    sincronitzaControls();
    A.recomposa();
  }

  /* ---------------------------------------------------------------- lligams */
  function sincronitzaControls() {
    /* El control té un rang [3, 30] i `estat.spec.nombre` se'n pot sortir
       traient o afegint preguntes una a una. Mana l'estat: el marcador diu
       el que hi ha de debò encara que la barra estigui al topall. */
    var n = $('#nombre');
    n.value = Math.max(+n.min, Math.min(+n.max, estat.spec.nombre));
    // Sense cap contingut marcat no hi ha prova: el marcador diu 0, no 10.
    $('#nombre-valor').textContent = estat.sabers.length ? estat.spec.nombre : 0;
    $('#punts').value = estat.spec.punts;
    $('#espai').value = estat.cfg.espai;
    $('#espai-valor').textContent = estat.cfg.espai + ' mm';
    $('#paper').value = estat.cfg.paper;
    $('#ordre').value = estat.spec.ordre;
    $('#figures').checked = estat.cfg.figures;
    $('#encapcalaments').checked = estat.cfg.encapcalaments;
    $('#mostraPunts').checked = estat.cfg.mostraPunts;
    document.querySelectorAll('[data-perfil]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.perfil === estat.spec.perfil);
    });
    document.querySelectorAll('[data-pes]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.pes === estat.spec.pes);
    });
    document.querySelectorAll('[data-criteri]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.criteri === estat.spec.criteriPunts);
    });
    $('#agrupa').checked = estat.cfg.agrupa;
    $('#durada').value = estat.spec.durada;
    pintaResums();
  }

  /* El títol de cada secció plegada del panell diu què hi ha triat: així no
     cal obrir-les per saber com sortirà la prova. */
  var NOM_PAPER = { quadricula: 'quadrícula', ratlles: 'ratlles', blanc: 'en blanc' };
  var NOM_ORDRE = { curriculum: 'currículum', dificultat: 'fàcil → difícil', barrejat: 'barrejat' };
  function pintaResums() {
    var c = estat.cfg, sp = estat.spec, n = window.Full.num;
    $('#resum-punts').textContent =
      n(sp.punts) + ' p · ' + sp.durada + ' min · ' + NOM_ORDRE[sp.ordre];
    $('#resum-full').textContent = c.espai + ' mm · ' + NOM_PAPER[c.paper];
    $('#resum-prefs').textContent = A.valorsInicials ? 'valors inicials desats' : '';
  }

  /* El que fan servir els altres fitxers. */
  A.altraTria = altraTria;
  A.aplicaZoom = aplicaZoom;
  A.comptaPagines = comptaPagines;
  A.mostraVista = mostraVista;
  A.pinta = pinta;
  A.pintaFull = pintaFull;
  A.pintaResums = pintaResums;
  A.sincronitzaControls = sincronitzaControls;
})(window.RecuApp = window.RecuApp || {});
