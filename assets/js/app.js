/* ===========================================================================
   Controlador de l'eina, partit en fitxers que comparteixen l'espai de noms
   `window.RecuApp` (A). Una sola font de veritat: `estat.preguntes`.
   `estat.spec` només descriu com GENERAR una llista nova; un cop generada,
   manen les preguntes.

   Aquest fitxer: Lligams amb la pàgina (esdeveniments), seccions plegables i arrencada.
   Ordre de càrrega (index.html): app-estat.js → app-composicio.js → app-continguts.js → app-llista.js → app-full.js → app.js.
   =========================================================================== */
(function (A) {
  'use strict';

  /* Constants d'app-estat.js i companyia (es fixen en carregar-se). */
  var $ = A.$,
      MAPA = A.MAPA,
      estat = A.estat,
      sabersPerId = A.sabersPerId;


  function lliga() {
    /* Marcar un contingut AFEGEIX una pregunta; desmarcar-lo treu les
       seves. Res més de la prova no es toca. Abans això cridava
       `recomposa()` i el professor perdia tot el que havia triat només per
       voler-hi afegir un contingut més. */
    $('#rail-cos').addEventListener('change', function (ev) {
      var id = ev.target.dataset && ev.target.dataset.saber;
      if (!id) return;
      A.marca([id], ev.target.checked);
      if (ev.target.checked) A.afegeixDelSaber(id);
      else {
        var abans = estat.preguntes.map(function (q) { return q.itemId; });
        A.treuTotsDelSaber(id);
        A.aplica('llista');
        var n = A.canviades(abans);
        if (n) A.avisaCanvi((n === 1 ? 'S\'ha tret 1 pregunta' : 'S\'han tret ' + n + ' preguntes') +
          ' de «' + sabersPerId[id].titol + '».');
      }
    });

    $('#rail-cos').addEventListener('click', function (ev) {
      var b = ev.target.closest('button');
      if (!b) return;
      var filtre = A.plana($('#cerca').value.trim());

      if (b.dataset.plega) { A.commutaPlegat(b.dataset.plega); return; }
      if (b.dataset.mes) { A.afegeixDelSaber(b.dataset.mes); return; }
      if (b.dataset.menys) { A.treuDelSaber(b.dataset.menys); return; }

      var llista = null;
      if (b.dataset.curs) {
        var curs = MAPA.cursos.filter(function (c) { return c.id === b.dataset.curs; })[0];
        // Només el que es veu: amb un filtre actiu, «Tot el curs» marcava
        // també els continguts que el filtre amagava.
        llista = A.visibles(curs, filtre).map(function (s) { return s.id; });
      } else if (b.dataset.sentit) {
        var parts = b.dataset.sentit.split('|');
        var c2 = MAPA.cursos.filter(function (c) { return c.id === parts[0]; })[0];
        llista = A.visibles(c2, filtre)
          .filter(function (s) { return s.sentit === parts[1]; })
          .map(function (s) { return s.id; });
      }
      if (!llista) return;

      var activa = b.getAttribute('aria-pressed') !== 'true';
      // Amb una promoció triada, en bloc només es marca el que té fet.
      if (activa) llista = llista.filter(function (id) { return !A.foraDePromocio(id); });
      A.marca(llista, activa);
      if (activa) {
        // Una pregunta per contingut nou, com si es marquessin un a un.
        var atzar = new window.Atzar(estat.spec.llavor + '|bloc|' + Date.now());
        llista.forEach(function (id) {
          var s2 = sabersPerId[id];
          if (!s2 || !s2.items.length) return;
          if (estat.preguntes.some(function (q) { return q.saberId === id; })) return;
          var nou = A.triaItem(s2, atzar);
          if (nou) A.inserisc({ itemId: nou.id, saberId: id, punts: 0 });
        });
      } else {
        llista.forEach(A.treuTotsDelSaber);
      }
      A.aplica('llista');
    });

    $('#cerca').addEventListener('input', A.pintaRail);
    $('#promocio').addEventListener('change', function (ev) { A.triaPromocio(ev.target.value); });

    /* ----- la capçalera, editada damunt del full
       Mentre s'escriu no es repinta el full (el cursor saltaria a l'inici):
       només es desa l'estat i es torna a comptar pàgines. Es repinta quan
       el focus surt de la capçalera, que és quan s'arregla el format. */
    var UNA_LINIA = { centre: 200, titol: 200, subtitol: 200, alumne: 200, grup: 60 };
    $('#full').addEventListener('input', function (ev) {
      var el = ev.target.closest && ev.target.closest('[data-camp]');
      if (el) {
        var k = el.dataset.camp, v = el.innerText.replace(/\u00a0/g, ' ');
        estat.cfg[k] = UNA_LINIA[k]
          ? v.replace(/\s*\n\s*/g, ' ').trim().slice(0, UNA_LINIA[k])
          : v.replace(/\n{2,}/g, '\n').trim().slice(0, 2000);
        clearTimeout(lliga.pag);
        lliga.pag = setTimeout(A.comptaPagines, 300);
        A.aplica('desa');
        return;
      }
      if (ev.target.classList.contains('tria-data')) {
        /* Valor buit («Esborra» del calendari): la data es deixa en blanc. */
        if (ev.target.value === '' || /^\d{4}-\d{2}-\d{2}$/.test(ev.target.value)) estat.cfg.data = ev.target.value;
        A.aplica('full');
      }
    });
    $('#full').addEventListener('keydown', function (ev) {
      var el = ev.target.closest && ev.target.closest('[data-camp]');
      // Retorn acaba un camp d'una línia; a les instruccions, fa línia nova.
      if (el && ev.key === 'Enter' && UNA_LINIA[el.dataset.camp]) {
        ev.preventDefault();
        el.blur();
      }
      if (ev.target.dataset && ev.target.dataset.triaData != null &&
          (ev.key === 'Enter' || ev.key === ' ')) {
        ev.preventDefault();
        triaData(ev.target);
      }
    });
    $('#full').addEventListener('focusout', function (ev) {
      if (!ev.target.closest || !ev.target.closest('[data-camp]')) return;
      setTimeout(function () {
        var a = document.activeElement;
        if (!a || !a.closest || !a.closest('#full [data-camp]')) A.pintaFull();
      }, 0);
    });
    function triaData(span) {
      var inp = span.parentNode.querySelector('.tria-data');
      try { inp.showPicker(); } catch (e) { inp.focus(); inp.click(); }
    }

    $('#llista').addEventListener('change', function (ev) {
      var niv = ev.target.dataset && ev.target.dataset.nivell;
      if (niv != null) { A.fixaNivell(+niv, +ev.target.value || 0); return; }
      var pos = ev.target.dataset && ev.target.dataset.posicio;
      if (pos != null) { A.mouA(+pos, +ev.target.value); return; }
      var i = ev.target.dataset && ev.target.dataset.punts;
      if (i == null) return;
      var v = parseFloat(ev.target.value);
      estat.preguntes[+i].fix = isNaN(v) ? null : Math.max(0, Math.round(v * 4) / 4);
      estat.editat = true;
      A.aplica('punts');
    });

    /* El mateix gestor per als dos llocs: els botons del full i els del
       panell fan servir els mateixos `data-*`. */
    $('#full').addEventListener('click', accioPregunta);
    $('#llista').addEventListener('click', accioPregunta);
    $('#avisos').addEventListener('click', accioPregunta);

    function accioPregunta(ev) {
      if (ev.target.id === 'allibera') {
        estat.preguntes.forEach(function (q) { delete q.fix; });
        A.aplica('punts');
        return;
      }
      if (ev.target.closest('[data-tria-data]')) { triaData(ev.target.closest('[data-tria-data]')); return; }
      if (ev.target.closest('[data-camp]')) return;   // s'està editant la capçalera
      var b = ev.target.closest('button');
      if (!b) {
        // Clicar una pregunta del full l'obre al panell.
        var pr = this.id === 'full' && estat.vista === 'prova' &&
                 ev.target.closest('.apartat, .pregunta:not(.pregunta-grup)');
        var t = pr && pr.querySelector(':scope > .pregunta-eines [data-treu]');
        if (t) A.obre(+t.dataset.treu, true);
        return;
      }
      if (b.disabled) return;
      var d = b.dataset;
      if (d.obre != null) A.obre(+d.obre);
      else if (d.nombres != null) A.altresNombres(+d.nombres);
      else if (d.apartat != null) A.afegeixApartat(+d.apartat);
      else if (d.seguent != null) A.passa(+d.seguent, 1);
      else if (d.anterior != null) A.passa(+d.anterior, -1);
      else if (d.amunt != null) A.mou(+d.amunt, -1);
      else if (d.avall != null) A.mou(+d.avall, 1);
      else if (d.treu != null) A.treu(+d.treu);
      else if (d.fixa != null) {
        var q = estat.preguntes[+d.fixa];
        if (estat.fixades[q.itemId]) delete estat.fixades[q.itemId];
        else estat.fixades[q.itemId] = true;
        A.pintaLlista();
        A.aplica('full');
      }
    }

    $('#nombre').addEventListener('input', function () {
      estat.spec.nombre = +this.value;
      $('#nombre-valor').textContent = this.value;
    });
    // Ajusta i no refà: pujar de 9 a 12 ha d'afegir tres preguntes, no
    // canviar-ne dotze.
    $('#nombre').addEventListener('change', function () { A.ajusta(+this.value); });

    $('#durada').addEventListener('change', function () {
      var v = Math.round(+this.value);
      estat.spec.durada = v >= 5 && v <= 600 ? v : 55;
      this.value = estat.spec.durada;
      A.aplica('pinta');     // també l'avís de «no hi cap»
    });
    // Canvia la numeració del full i les etiquetes del panell: es pinta tot.
    $('#agrupa').addEventListener('change', function () {
      estat.cfg.agrupa = this.checked;
      A.aplica('pinta');
    });

    $('#punts').addEventListener('change', function () {
      estat.spec.punts = Math.max(0.25, +this.value || 10);
      A.aplica('punts');
    });

    document.querySelectorAll('[data-perfil]').forEach(function (b) {
      b.addEventListener('click', function () {
        estat.spec.perfil = b.dataset.perfil;
        A.sincronitzaControls();
        A.recomposa();
      });
    });
    document.querySelectorAll('[data-pes]').forEach(function (b) {
      b.addEventListener('click', function () {
        estat.spec.pes = b.dataset.pes;
        A.sincronitzaControls();
        A.recomposa();
      });
    });
    document.querySelectorAll('[data-criteri]').forEach(function (b) {
      b.addEventListener('click', function () {
        estat.spec.criteriPunts = b.dataset.criteri;
        A.sincronitzaControls();
        A.aplica('punts');
      });
    });
    $('#ordre').addEventListener('change', function () {
      estat.spec.ordre = this.value;
      A.reordena();          // canviar l'ordre no ha de canviar les preguntes
    });


    $('#espai').addEventListener('input', function () {
      estat.cfg.espai = +this.value;
      $('#espai-valor').textContent = this.value + ' mm';
      A.pintaFull();
    });
    $('#espai').addEventListener('change', A.desaAlHash);
    $('#paper').addEventListener('change', function () {
      estat.cfg.paper = this.value; A.aplica('full');
    });
    ['figures', 'encapcalaments', 'mostraPunts'].forEach(function (k) {
      $('#' + k).addEventListener('change', function () {
        estat.cfg[k] = this.checked; A.aplica('full');
      });
    });

    document.querySelectorAll('[data-doc]').forEach(function (b) {
      b.addEventListener('click', function () { A.mostraVista(b.dataset.doc); });
    });

    $('#zoom').addEventListener('change', function () {
      A.zoom = this.value === 'auto' ? 'auto' : +this.value;
      A.aplicaZoom();
    });

    $('#imprimeix').addEventListener('click', function () { window.print(); });
    $('#desa-inicials').addEventListener('click', A.desaInicials);
    $('#oblida-inicials').addEventListener('click', A.oblidaInicials);

    $('#obre-propia').addEventListener('click', function () {
      $('#propia').hidden = false;
      this.hidden = true;
      $('#propia-enunciat').focus();
    });
    $('#cancella-propia').addEventListener('click', function () {
      $('#propia').hidden = true;
      $('#obre-propia').hidden = false;
    });
    $('#afegeix-propia').addEventListener('click', function () {
      if (!A.afegeixPropia($('#propia-enunciat').value, $('#propia-solucio').value)) {
        $('#propia-enunciat').focus();
        return;
      }
      $('#propia-enunciat').value = '';
      $('#propia-solucio').value = '';
      $('#propia').hidden = true;
      $('#obre-propia').hidden = false;
    });

    document.querySelectorAll('[data-mobil]').forEach(function (b) {
      b.addEventListener('click', function () {
        $('#app').dataset.vista = b.dataset.mobil;
        document.querySelectorAll('[data-mobil]').forEach(function (x) {
          x.setAttribute('aria-selected', x === b);
        });
        /* Amagat, el full no té amplada on ajustar-se ni alçada on comptar
           pàgines: totes dues coses es fan en tornar-hi. Abans només es
           refeia el zoom i el botó deia «≈ 1 pàgina» per a una prova de 4. */
        A.aplicaZoom();
        A.comptaPagines();
      });
    });

    /* Ctrl/Cmd+G: una altra tria de preguntes. Esc: plega la pregunta. */
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && A.oberta >= 0 &&
          !(ev.target.closest && ev.target.closest('#full [data-camp]'))) {
        A.obre(A.oberta);
        return;
      }
      if ((ev.ctrlKey || ev.metaKey) && ev.key === 'g') {
        ev.preventDefault();
        A.altraTria();
        return;
      }
      /* Ctrl/Cmd+Z desfà i Ctrl/Cmd+Maj+Z (o Ctrl+Y) refà, excepte dins d'un
         camp de text: allà mana el desfés del navegador. */
      var t = ev.target, escrivint = t && (t.isContentEditable ||
        /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
      if (escrivint || !(ev.ctrlKey || ev.metaKey)) return;
      var k = ev.key.toLowerCase();
      if (k === 'z' && !ev.shiftKey) { ev.preventDefault(); A.desfes(); }
      else if ((k === 'z' && ev.shiftKey) || k === 'y') { ev.preventDefault(); A.refes(); }
    });
    $('#desfes').addEventListener('click', A.desfes);
    $('#refes').addEventListener('click', A.refes);
    $('#avis-canvi-desfes').addEventListener('click', A.desfes);

    window.addEventListener('resize', function () { A.comptaPagines(); A.aplicaZoom(); });
  }

  /* Les seccions plegades del panell. Quines tens obertes és una preferència
     teva, no de la prova: va a la memòria del navegador, com els cursos
     plegats de l'esquerra. */
  var OBERTES = 'recuperacio-eso:seccions';
  function obrePlegables() {
    var obertes = [];
    try { obertes = JSON.parse(localStorage.getItem(OBERTES) || '[]'); } catch (e) { /* res */ }
    document.querySelectorAll('details[data-sec]').forEach(function (det) {
      det.open = obertes.indexOf(det.dataset.sec) >= 0;
      det.addEventListener('toggle', function () {
        var ara = [];
        document.querySelectorAll('details[data-sec]').forEach(function (x) {
          if (x.open) ara.push(x.dataset.sec);
        });
        try { localStorage.setItem(OBERTES, JSON.stringify(ara)); } catch (e) { /* res */ }
      });
    });
  }

  function arrenca() {
    var teInicials = A.recuperaInicials();
    var delHash = A.llegeixDelHash();
    A.valorsInicials = teInicials;
    A.sincronitzaControls();
    lliga();
    obrePlegables();
    if (delHash && estat.editat) { A.pinta(); A.anotaHistoria(true); } else { A.recomposa(); }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', arrenca);
  } else {
    arrenca();
  }
})(window.RecuApp = window.RecuApp || {});
