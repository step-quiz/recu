/* ===========================================================================
   Generadors d'ítems propis — continguts nuclears d'àlgebra de 3r.

   Aquest fitxer: sistemes d'equacions lineals (3eso-alg-sistemes), funció
   lineal i afí (3eso-alg-lineal) i estudi d'una funció donada per la seva
   expressió (3eso-alg-funcions; les gràfiques i les taules són a
   3r-funcions.js). Els dos primers sabers només tenien les preguntes fixes
   de `repas` (27 i 37).

   Va carregat l'últim (vegeu index.html): els generadors nous sempre al
   final, perquè l'ordre de registre fixa el número `ex` de cada generador.
   Fa servir el pla cartesià de 3r-funcions.js (A.svgPla i companyia).
   =========================================================================== */
(function (glob) {
  'use strict';
  var A = glob.GENERADORS_NUCLI = glob.GENERADORS_NUCLI || {};
  var reg = A.reg, mcd = A.mcd, sumand = A.sumand, restand = A.restand,
      svgPla = A.svgPla, tracaFuncio = A.tracaFuncio, puntMarcat = A.puntMarcat,
      polinomiTex = A.polinomiTex;

  var SIS = ['3eso-alg-sistemes'], LIN = ['3eso-alg-lineal'], FUN = ['3eso-alg-funcions'];

  /* ------------------------------------------------------------ utilitats */
  /** Monomi k·v amb el signe ben escrit: `3x`, `-x`, `+2y`, `-y`; buit si k = 0. */
  function mon(k, v, primer) {
    if (!k) return '';
    var cos = (Math.abs(k) === 1 ? '' : String(Math.abs(k))) + v;
    if (primer) return (k < 0 ? '-' : '') + cos;
    return (k < 0 ? '-' : '+') + cos;
  }
  /** Equació ax + by = c. */
  function eqx(a, b, c) { return mon(a, 'x', true) + mon(b, 'y', !a) + '=' + c; }
  /** Sistema de dues equacions, amb la clau a la dreta (com a `repas`). */
  function sistema(e1, e2) {
    return '\\left.\\begin{array}{r}' + e1 + '\\\\ ' + e2 + '\\end{array}\\right\\}';
  }
  /** Producte k·v com a sumand: `+3\cdot(-2)`, `-2\cdot 5`. */
  function prod(k, v, primer) {
    var s = Math.abs(k) + '\\cdot ' + restand(v);
    if (primer) return (k < 0 ? '-' : '') + s;
    return (k < 0 ? '-' : '+') + s;
  }
  /** Com `prod`, però amb coeficient ±1 no s'escriu el 1: `+(-2)`, `-5`. */
  function terme(k, v, primer) {
    if (Math.abs(k) !== 1) return prod(k, v, primer);
    return (k < 0 ? '-' : (primer ? '' : '+')) + restand(v);
  }
  /** Últim pas d'una equació k·v = d: `$3x=12$, i $x=4$`, o només `$x=4$` si k = 1. */
  function aillat(k, v, d) {
    return (k === 1 ? '' : '$' + mon(k, v, true) + '=' + d + '$, i ') + '$' + v + '=' + d / k + '$';
  }
  /** Una solució (x, y) del sistema. */
  function solucio(x, y) { return '$x=' + x + ',\\ y=' + y + '$'; }
  /** Un enter de [a, b] diferent de 0. */
  function noZero(r, a, b) {
    var v = r.entre(a, b - 1);
    return v >= 0 ? v + 1 : v;
  }

  /**
   * Passos de la reducció eliminant la x (a1, a2 > 0): es multiplica cada
   * equació pel que cal perquè la x hi tingui el mateix coeficient, es resten
   * i se substitueix la y a la primera.
   */
  function reduccio(a1, b1, c1, a2, b2, c2) {
    var g = mcd(a1, a2), k1 = a2 / g, k2 = a1 / g;
    var cy = b1 * k1 - b2 * k2, cc = c1 * k1 - c2 * k2, y = cc / cy;
    var passos = [];
    if (k1 > 1 || k2 > 1) {
      var qui = [];
      if (k1 > 1) qui.push('la primera per $' + k1 + '$');
      if (k2 > 1) qui.push('la segona per $' + k2 + '$');
      passos.push('Perquè la $x$ tingui el mateix coeficient, es multiplica ' + qui.join(' i ') + ': $' +
                  sistema(eqx(a1 * k1, b1 * k1, c1 * k1), eqx(a2 * k2, b2 * k2, c2 * k2)) + '$');
    }
    passos.push('Restant les dues equacions, la $x$ s\'elimina: $' + mon(cy, 'y', true) + '=' + cc +
                '$, i $y=' + y + '$.');
    passos.push('Substituint a la primera: $' + mon(a1, 'x', true) + terme(b1, y) + '=' + c1 + '$, ' +
                aillat(a1, 'x', c1 - b1 * y) + '.');
    return passos;
  }

  /* ============================================================ sistemes */
  var CAP_SIS = 'Resol el sistema pel mètode que consideris més adequat.';

  reg({
    id: 'sis-reduccio', capCal: true, sabers: SIS, nivell: 1, cap: CAP_SIS,
    fn: function (r) {
      // Una de les incògnites hi té coeficients oposats: sumant, s'elimina.
      var x = r.entre(-5, 5), y = r.entre(-5, 5), elimY = r.entre(0, 1) === 1;
      var p = r.entre(1, 4), q = r.entre(1, 4), s = r.entre(1, 4);
      var a1, b1, a2, b2, passos;
      if (elimY) { a1 = p; a2 = q; b1 = s; b2 = -s; } else { b1 = p; b2 = q; a1 = s; a2 = -s; }
      var c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y;
      if (elimY) {
        passos = [
          'Sumant les dues equacions, la $y$ s\'elimina: $' + mon(a1 + a2, 'x', true) + '=' + (c1 + c2) +
            '$, i $x=' + x + '$.',
          'Substituint a la primera: $' + terme(a1, x, true) + mon(b1, 'y') + '=' + c1 + '$, ' +
            aillat(b1, 'y', c1 - a1 * x) + '.'
        ];
      } else {
        passos = [
          'Sumant les dues equacions, la $x$ s\'elimina: $' + mon(b1 + b2, 'y', true) + '=' + (c1 + c2) +
            '$, i $y=' + y + '$.',
          'Substituint a la primera: $' + mon(a1, 'x', true) + terme(b1, y) + '=' + c1 + '$, ' +
            aillat(a1, 'x', c1 - b1 * y) + '.'
        ];
      }
      return { enunciat: '$' + sistema(eqx(a1, b1, c1), eqx(a2, b2, c2)) + '$',
               resposta: solucio(x, y), passos: passos };
    }
  });

  reg({
    id: 'sis-substitucio', capCal: true, sabers: SIS, nivell: 1, cap: CAP_SIS,
    fn: function (r) {
      // La primera equació té la x sola: x + b1·y = c1.
      var x = r.entre(-5, 5), y = r.entre(-5, 5), b1 = noZero(r, -4, 4), a2 = r.entre(2, 5),
          b2 = noZero(r, -5, 5);
      if (b2 - a2 * b1 === 0) b2 = -b2;
      var c1 = x + b1 * y, c2 = a2 * x + b2 * y, D = b2 - a2 * b1;
      return {
        enunciat: '$' + sistema(eqx(1, b1, c1), eqx(a2, b2, c2)) + '$',
        resposta: solucio(x, y),
        passos: [
          'S\'aïlla la $x$ de la primera: $x=' + c1 + mon(-b1, 'y') + '$.',
          'Se substitueix a la segona: $' + a2 + '(' + c1 + mon(-b1, 'y') + ')' + mon(b2, 'y') + '=' + c2 +
            '$, que queda $' + mon(D, 'y', true) + '=' + (c2 - a2 * c1) + '$: $y=' + y + '$.',
          'I $x=' + c1 + terme(-b1, y) + '=' + x + '$.'
        ]
      };
    }
  });

  reg({
    id: 'sis-general', capCal: true, sabers: SIS, nivell: 1, cap: CAP_SIS,
    fn: function (r) {
      /* Cap coeficient és ±1 ni múltiple de l'altre: s'han de multiplicar
         totes dues equacions (reducció) o aïllar amb fraccions. */
      var x = noZero(r, -4, 4), y = noZero(r, -4, 4), a1 = 2, a2 = 3, b1 = 3, b2 = -2;
      for (var i = 0; i < 60; i++) {
        a1 = r.entre(2, 6); a2 = r.entre(2, 6); b1 = noZero(r, -6, 6); b2 = noZero(r, -6, 6);
        if (a1 % a2 && a2 % a1 && Math.abs(b1) > 1 && Math.abs(b2) > 1 && a1 * b2 - a2 * b1 &&
            mcd(a1, Math.abs(b1)) === 1 && mcd(a2, Math.abs(b2)) === 1) break;
        a1 = 2; a2 = 3; b1 = 3; b2 = -2;
      }
      var c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y;
      return { enunciat: '$' + sistema(eqx(a1, b1, c1), eqx(a2, b2, c2)) + '$',
               resposta: solucio(x, y), passos: reduccio(a1, b1, c1, a2, b2, c2) };
    }
  });

  reg({
    id: 'sis-parentesi', capCal: true, sabers: SIS, nivell: 1,
    cap: 'Simplifica les equacions i resol el sistema.',
    fn: function (r) {
      var x = r.entre(-4, 4), y = r.entre(-4, 4), a1 = r.entre(2, 4), b1 = noZero(r, -3, 3),
          a2 = r.entre(1, 3), b2 = r.entre(2, 4), q = noZero(r, -4, 4), t = noZero(r, -4, 4);
      // Sense factor comú a cap equació (es podria simplificar abans de res).
      if (mcd(a1, Math.abs(b1)) > 1) b1 = b1 > 0 ? 1 : -1;
      if (mcd(a2, b2) > 1) a2 = 1;
      if (a1 * b2 - a2 * b1 === 0) b1 = -b1;
      var c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y;
      // a1(x + q) + b1·y = c1 + a1·q   i   a2·x + b2(y + t) = c2 + b2·t
      var e1 = a1 + '(x' + sumand(q).replace(' ', '') + ')' + mon(b1, 'y') + '=' + (c1 + a1 * q);
      var e2 = mon(a2, 'x', true) + '+' + b2 + '(y' + sumand(t).replace(' ', '') + ')=' + (c2 + b2 * t);
      return {
        enunciat: '$' + sistema(e1, e2) + '$',
        resposta: solucio(x, y),
        passos: ['Es treuen els parèntesis i els nombres passen a la dreta: $' +
                 sistema(eqx(a1, b1, c1), eqx(a2, b2, c2)) + '$']
          .concat(reduccio(a1, b1, c1, a2, b2, c2))
      };
    }
  });

  /** Valor de a·x + b·y amb els nombres substituïts: `2\cdot 3-(-1)`. */
  function avalua(a, b, x, y) {
    var t = function (k, v, primer) {
      if (Math.abs(k) === 1) return (k < 0 ? '-' : (primer ? '' : '+')) + restand(v);
      return prod(k, v, primer);
    };
    return t(a, x, true) + t(b, y, false);
  }

  reg({
    id: 'sis-comprova', capCal: true, sabers: SIS, nivell: 1,
    cap: 'Comprova si el parell de valors donat és solució del sistema substituint-lo a les dues equacions.',
    fn: function (r) {
      var x = r.entre(-4, 5), y = r.entre(-4, 5), a1 = noZero(r, -3, 3), b1 = noZero(r, -3, 3),
          a2 = noZero(r, -3, 3), b2 = noZero(r, -3, 3);
      if (a1 * b2 - a2 * b1 === 0) b2 = -b2;
      var c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y, cas = r.tria(['si', 'primera', 'cap']);
      // «primera»: un punt de la primera recta que no és el de tall.
      var px = cas === 'si' ? x : cas === 'primera' ? x + b1 : x + 1,
          py = cas === 'primera' ? y - a1 : y;
      var v1 = a1 * px + b1 * py, v2 = a2 * px + b2 * py;
      var linia = function (nom, a, b, c, v) {
        return nom + ': $' + avalua(a, b, px, py) + '=' + v + (v === c ? '$ ✓' : ' \\neq ' + c + '$ ✗');
      };
      return {
        enunciat: '$' + sistema(eqx(a1, b1, c1), eqx(a2, b2, c2)) + '\\qquad x=' + px + ',\\ y=' + py + '$',
        resposta: cas === 'si' ? 'Sí: compleix les dues equacions.'
          : cas === 'primera' ? 'No: compleix la primera equació però no la segona.'
            : 'No: no compleix cap de les dues equacions.',
        passos: [linia('Primera', a1, b1, c1, v1), linia('Segona', a2, b2, c2, v2),
                 'És solució només si compleix les dues.']
      };
    }
  });

  var CAP_PROBLEMA = 'Planteja un sistema d\'equacions i resol el problema.';

  /* Dos generadors de problemes: el de dos nombres té un enunciat curt
     (nivell 1); els altres, més lectura (nivell 2). */
  reg({
    id: 'sis-problema-nombres', sabers: SIS, nivell: 1, cap: CAP_PROBLEMA,
    fn: function (r) {
      var y = r.entre(3, 30), x = y + r.entre(2, 20);
      return {
        enunciat: 'La suma de dos nombres és $' + (x + y) + '$ i la seva diferència és $' + (x - y) +
                  '$. Quins són aquests nombres?',
        resposta: 'Els nombres són $' + x + '$ i $' + y + '$.',
        passos: ['Incògnites: $x$ el nombre gran i $y$ el petit.',
                 'Sistema: $' + sistema('x+y=' + (x + y), 'x-y=' + (x - y)) + '$',
                 'Sumant: $2x=' + 2 * x + '$, $x=' + x + '$; i $y=' + (x + y) + '-' + x + '=' + y + '$.']
      };
    }
  });

  reg({
    id: 'sis-problema', sabers: SIS, nivell: 2, cap: CAP_PROBLEMA,
    fn: function (r) {
      var tipus = r.tria(['granja', 'entrades', 'monedes']), x, y, enunciat, sis, passos, resposta;
      if (tipus === 'granja') {
        x = r.entre(4, 20); y = r.entre(3, 15);
        enunciat = 'En una granja hi ha gallines i conills. En total es compten $' + (x + y) + '$ caps i $' +
                   (2 * x + 4 * y) + '$ potes. Quantes gallines i quants conills hi ha?';
        sis = sistema('x+y=' + (x + y), '2x+4y=' + (2 * x + 4 * y));
        passos = ['Multiplicant la primera per $2$ i restant-la de la segona: $2y=' + 2 * y + '$, $y=' + y +
                  '$; i $x=' + (x + y) + '-' + y + '=' + x + '$.'];
        resposta = 'Hi ha $' + x + '$ gallines i $' + y + '$ conills.';
      } else if (tipus === 'entrades') {
        var pa = r.tria([8, 9, 10, 12]), pn = r.tria([4, 5, 6]);
        x = r.entre(2, 9); y = r.entre(3, 12);
        var E = pa * x + pn * y;
        enunciat = 'Un grup ha comprat $' + (x + y) + '$ entrades per a un museu i ha pagat $' + E +
                   '$ €. L\'entrada d\'adult costa $' + pa + '$ € i la infantil, $' + pn +
                   '$ €. Quantes entrades de cada tipus han comprat?';
        sis = sistema('x+y=' + (x + y), pa + 'x+' + pn + 'y=' + E);
        passos = ['Multiplicant la primera per $' + pn + '$ i restant-la de la segona: $' + (pa - pn) + 'x=' +
                  (pa - pn) * x + '$, $x=' + x + '$; i $y=' + (x + y) + '-' + x + '=' + y + '$.'];
        resposta = '$' + x + '$ entrades d\'adult i $' + y + '$ d\'infantils.';
      } else {
        x = r.entre(3, 15); y = r.entre(3, 15);
        enunciat = 'En una guardiola hi ha $' + (x + y) + '$ monedes: unes són d\'$1$ € i les altres, de $2$ €. ' +
                   'Entre totes sumen $' + (x + 2 * y) + '$ €. Quantes monedes de cada tipus hi ha a la guardiola?';
        sis = sistema('x+y=' + (x + y), 'x+2y=' + (x + 2 * y));
        passos = ['Restant la primera de la segona: $y=' + y + '$; i $x=' + (x + y) + '-' + y + '=' + x + '$.'];
        resposta = '$' + x + '$ monedes d\'$1$ € i $' + y + '$ de $2$ €.';
      }
      var inc = {
        granja: '$x$ les gallines i $y$ els conills (cada gallina té $2$ potes i cada conill, $4$)',
        entrades: '$x$ les entrades d\'adult i $y$ les infantils',
        monedes: '$x$ les monedes d\'$1$ € i $y$ les de $2$ €'
      }[tipus];
      return {
        enunciat: enunciat, resposta: resposta,
        passos: ['Incògnites: ' + inc + '.', 'Sistema: $' + sis + '$'].concat(passos)
      };
    }
  });

  /* ======================================================= funció lineal */
  /** Pendent p/q (q = 1 o 2) i ordenada n: `y=-\dfrac{1}{2}x+3`. */
  function recta(p, q, n) {
    var mx;
    if (!p) mx = '';
    else if (q === 1) mx = mon(p, 'x', true);
    else mx = (p < 0 ? '-' : '') + '\\dfrac{' + Math.abs(p) + '}{' + q + '}x';
    if (!mx) return 'y=' + n;
    return 'y=' + mx + (n ? (n < 0 ? '-' : '+') + Math.abs(n) : '');
  }
  /** El pendent com a nombre: `3`, `-\dfrac{1}{2}`. */
  function pendent(p, q) {
    return q === 1 ? String(p) : (p < 0 ? '-' : '') + '\\dfrac{' + Math.abs(p) + '}{' + q + '}';
  }
  function puntTex(x, y) { return '(' + x + ',\\ ' + y + ')'; }

  reg({
    id: 'lin-elements', capCal: true, sabers: LIN, nivell: 1,
    cap: 'Indica el pendent i l\'ordenada a l\'origen de la recta, i digues si és creixent o decreixent.',
    fn: function (r) {
      var m = noZero(r, -6, 6), n = r.entre(-8, 8), girada = r.entre(1, 3) === 1 && n !== 0;
      // De tant en tant, amb el terme independent al davant: y = 5 - 2x.
      var expr = girada ? 'y=' + n + mon(m, 'x') : recta(m, 1, n);
      var creix = m > 0 ? 'creixent' : 'decreixent';
      return {
        enunciat: '$' + expr + '$',
        resposta: '$m=' + m + ',\\ n=' + n + '$; és ' + creix + '.',
        passos: [(girada ? 'Ordenada com $y=mx+n$: $' + recta(m, 1, n) + '$. ' : '') +
                 'El pendent és el nombre que multiplica la $x$: $m=' + m + '$; l\'ordenada a l\'origen és el terme ' +
                 'independent: $n=' + n + '$.',
                 'Com que $m' + (m > 0 ? '>' : '<') + '0$, la recta és ' + creix + '.']
      };
    }
  });

  reg({
    id: 'lin-punt-pendent', capCal: true, sabers: LIN, nivell: 1,
    cap: 'Escriu l\'equació de la recta que té aquest pendent i passa per aquest punt.',
    fn: function (r) {
      var m = noZero(r, -5, 5), x = r.entre(-5, 5), y = r.entre(-6, 6), n = y - m * x;
      return {
        enunciat: 'Pendent $m=' + m + '$, punt $' + puntTex(x, y) + '$.',
        resposta: '$' + recta(m, 1, n) + '$',
        passos: ['A $y=mx+n$ se substitueixen $m$ i el punt: $' + y + '=' + prod(m, x, true) + '+n$.',
                 '$n=' + y + '-' + restand(m * x) + '=' + n + '$.',
                 'L\'equació és $' + recta(m, 1, n) + '$.']
      };
    }
  });

  reg({
    id: 'lin-dos-punts', capCal: true, sabers: LIN, nivell: 1,
    cap: 'Escriu l\'equació de la recta que passa pels dos punts.',
    fn: function (r) {
      var m = noZero(r, -4, 4), x1 = r.entre(-4, 3), x2 = x1 + r.entre(1, 4), y1 = r.entre(-6, 6),
          y2 = y1 + m * (x2 - x1), n = y1 - m * x1;
      return {
        enunciat: '$' + puntTex(x1, y1) + '$ i $' + puntTex(x2, y2) + '$.',
        resposta: '$' + recta(m, 1, n) + '$',
        passos: ['Pendent: $m=\\dfrac{' + y2 + '-' + restand(y1) + '}{' + x2 + '-' + restand(x1) + '}=\\dfrac{' +
                 (y2 - y1) + '}{' + (x2 - x1) + '}=' + m + '$.',
                 'Amb el primer punt: $' + y1 + '=' + prod(m, x1, true) + '+n$, i $n=' + n + '$.',
                 'L\'equació és $' + recta(m, 1, n) + '$.']
      };
    }
  });

  reg({
    id: 'lin-tall', capCal: true, sabers: LIN, nivell: 1,
    cap: 'Troba el punt de tall de les dues rectes.',
    fn: function (r) {
      var x = r.entre(-4, 4), y = r.entre(-5, 5), m1 = noZero(r, -4, 4), m2 = noZero(r, -4, 4);
      if (m1 === m2) m2 = -m2;
      var n1 = y - m1 * x, n2 = y - m2 * x;
      return {
        enunciat: '$' + recta(m1, 1, n1) + '$ i $' + recta(m2, 1, n2) + '$.',
        resposta: '$' + puntTex(x, y) + '$',
        passos: ['Al punt de tall les dues $y$ són iguals: $' + recta(m1, 1, n1).slice(2) + '=' +
                 recta(m2, 1, n2).slice(2) + '$.',
                 '$' + mon(m1 - m2, 'x', true) + '=' + (n2 - n1) + '$, i $x=' + x + '$.',
                 '$y=' + prod(m1, x, true) + (n1 ? (n1 < 0 ? '-' : '+') + Math.abs(n1) : '') + '=' + y +
                 '$: el punt de tall és $' + puntTex(x, y) + '$.']
      };
    }
  });

  /* Pla de [-5, 5]×[-5, 5] a 7 mm per unitat. */
  var W5 = { x0: -5, x1: 5, y0: -5, y1: 5 };
  function senseXmlns(svg) { return svg.replace(' xmlns="http://www.w3.org/2000/svg"', ''); }

  reg({
    id: 'lin-grafica', figuraCal: true, capCal: true, sabers: LIN, nivell: 1,
    cap: 'Escriu l\'equació de la recta representada.',
    fn: function (r) {
      var mq = r.tria([[1, 1], [2, 1], [3, 1], [-1, 1], [-2, 1], [-3, 1], [1, 2], [-1, 2]]),
          p = mq[0], q = mq[1], n = r.entre(-3, 3);
      if (Math.abs(n + p) > 4) n = -n;
      var f = function (x) { return p / q * x + n; };
      var cos = tracaFuncio(W5, f) + puntMarcat(W5, 0, n, 'A', true) + puntMarcat(W5, q, n + p, 'B', true);
      return {
        enunciat: '',
        figura: svgPla(W5, 'Una recta al pla cartesià amb dos punts marcats, A i B.', cos, 7),
        resposta: '$' + recta(p, q, n) + '$',
        passos: ['La recta talla l\'eix d\'ordenades a $A' + puntTex(0, n) + '$: $n=' + n + '$.',
                 'De $A$ a $B' + puntTex(q, n + p) + '$ avança $' + q + '$ i ' + (p > 0 ? 'puja' : 'baixa') + ' $' +
                 Math.abs(p) + '$: $m=' + pendent(p, q) + '$.',
                 'L\'equació és $' + recta(p, q, n) + '$.']
      };
    }
  });

  reg({
    id: 'lin-paral-perp', capCal: true, sabers: LIN, nivell: 1,
    cap: 'Escriu l\'equació de la recta demanada.',
    fn: function (r) {
      var m = noZero(r, -3, 3), n0 = r.entre(-5, 5), perp = r.entre(0, 1) === 1, y = r.entre(-4, 4), x, n;
      if (perp) {
        /* Pendent -1/m; amb x múltiple de m, l'ordenada surt entera. */
        var t = noZero(r, -2, 2);
        x = m * t; n = y + t;
        var pm = Math.abs(m) === 1 ? [-m, 1] : [m > 0 ? -1 : 1, Math.abs(m)];
        var eq = recta(pm[0], pm[1], n);
        return {
          enunciat: 'La perpendicular a $r:\\;' + recta(m, 1, n0) + '$ que passa per $' + puntTex(x, y) + '$.',
          resposta: '$' + eq + '$',
          passos: ['$r$ té pendent $' + m + '$; la perpendicular, l\'invers canviat de signe: $m=' +
                   pendent(pm[0], pm[1]) + '$.',
                   'Amb el punt: $' + y + '=' + pendent(pm[0], pm[1]) + '\\cdot ' + restand(x) + '+n$, i $n=' + n + '$.',
                   'L\'equació és $' + eq + '$.']
        };
      }
      x = r.entre(-4, 4); n = y - m * x;
      if (n === n0) n0 += 2;
      return {
        enunciat: 'La paral·lela a $r:\\;' + recta(m, 1, n0) + '$ que passa per $' + puntTex(x, y) + '$.',
        resposta: '$' + recta(m, 1, n) + '$',
        passos: ['Les rectes paral·leles tenen el mateix pendent: $m=' + m + '$.',
                 'Amb el punt: $' + y + '=' + prod(m, x, true) + '+n$, i $n=' + n + '$.',
                 'L\'equació és $' + recta(m, 1, n) + '$.']
      };
    }
  });

  reg({
    id: 'lin-representa', figuraCal: true, capCal: true, sabers: LIN, nivell: 1,
    cap: 'Representa la recta: calcula dos o tres punts amb una taula de valors i uneix-los.',
    fn: function (r) {
      // Pendent enter: una fracció a l'enunciat el pujaria de nivell.
      var p = r.tria([1, 2, -1, -2]), n = Math.abs(p) === 2 ? r.entre(-1, 1) : r.entre(-3, 3);
      var xs = [-2, 0, 2], ys = xs.map(function (x) { return p * x + n; });
      var fila = function (v) { return v.map(function (c) { return '<td>$' + c + '$</td>'; }).join(''); };
      var taula = '<table class="dades"><tr><th>$x$</th>' + fila(xs) + '</tr><tr><th>$y$</th>' + fila(ys) +
                  '</tr></table>';
      var punts = xs.map(function (x, i) { return puntMarcat(W5, x, ys[i], '', false); }).join('');
      var grafica = svgPla(W5, 'Gràfica de la recta amb els punts de la taula.',
                           tracaFuncio(W5, function (x) { return p * x + n; }) + punts, 7);
      return {
        enunciat: '$' + recta(p, 1, n) + '$',
        figura: svgPla(W5, 'Pla cartesià buit per dibuixar-hi la recta.', '', 7),
        resposta: taula + '<div class="figura-cont">' + senseXmlns(grafica) + '</div>',
        passos: ['Es donen valors a la $x$ (millor si fan sortir $y$ enteres): $x=-2,\\ 0,\\ 2$.',
                 'Es marquen els punts $' + xs.map(function (x, i) { return puntTex(x, ys[i]); }).join(',\\ ') +
                 '$ i s\'uneixen amb una recta.']
      };
    }
  });

  /* ================================================ funció per expressió */
  /** a·v² + b·v + c amb el valor substituït: `2\cdot 3^2-(-1)+4`. */
  function substitueix(cf, v) {
    var s = '', n = cf.length - 1;
    cf.forEach(function (k, i) {
      var e = n - i;
      if (!k) return;
      var base = e === 0 ? '' : (v < 0 ? '(' + v + ')' : String(v)) + (e > 1 ? '^' + e : '');
      var abs = Math.abs(k), coef = e === 0 ? String(abs) : (abs === 1 ? '' : abs + '\\cdot ');
      s += (s ? (k < 0 ? '-' : '+') : (k < 0 ? '-' : '')) + coef + base;
    });
    return s;
  }
  function valor(cf, v) { return cf.reduce(function (acc, k) { return acc * v + k; }, 0); }

  reg({
    id: 'fun-imatges', capCal: true, sabers: FUN, nivell: 1,
    cap: 'Calcula les imatges que es demanen substituint cada valor de $x$ a l\'expressió de la funció.',
    fn: function (r) {
      var cf = [r.tria([1, -1, 2, -2]), r.entre(-3, 3), r.entre(-5, 5)], vs = r.barreja([-3, -2, -1, 1, 2, 3]).slice(0, 3);
      var tex = function (v) { return 'f(' + v + ')'; };
      return {
        enunciat: '$f(x)=' + polinomiTex(cf) + '$. Calcula $' + tex(vs[0]) + '$, $' + tex(vs[1]) + '$ i $' + tex(vs[2]) + '$.',
        resposta: '$' + vs.map(function (v) { return tex(v) + '=' + valor(cf, v); }).join(',\\ ') + '$',
        passos: vs.map(function (v) {
          return '$' + tex(v) + '=' + substitueix(cf, v) + '=' + valor(cf, v) + '$';
        })
      };
    }
  });

  reg({
    id: 'fun-antiimatge', capCal: true, sabers: FUN, nivell: 1,
    cap: 'Troba el valor de $x$ que té la imatge indicada.',
    fn: function (r) {
      var m = noZero(r, -5, 5), n = r.entre(-9, 9), x = r.entre(-6, 6), k = m * x + n;
      return {
        enunciat: '$f(x)=' + polinomiTex([m, n]) + '$. Quin valor de $x$ té imatge $' + k + '$?',
        resposta: '$x=' + x + '$',
        passos: ['S\'iguala la funció a la imatge: $' + polinomiTex([m, n]) + '=' + k + '$.',
                 '$' + mon(m, 'x', true) + '=' + (k - n) + '$, i $x=' + x + '$.',
                 'Comprovació: $f(' + x + ')=' + substitueix([m, n], x) + '=' + k + '$.']
      };
    }
  });

  reg({
    id: 'fun-pertany', capCal: true, sabers: FUN, nivell: 1,
    cap: 'Digues si el punt pertany a la gràfica de la funció.',
    fn: function (r) {
      var cf = r.entre(0, 1) ? [r.tria([1, -1, 2]), r.entre(-3, 3), r.entre(-4, 4)] : [noZero(r, -4, 4), r.entre(-6, 6)];
      var a = r.entre(-3, 3), fa = valor(cf, a), si = r.entre(0, 1) === 1, b = si ? fa : fa + noZero(r, -3, 3);
      return {
        enunciat: '$f(x)=' + polinomiTex(cf) + '$ i el punt $P' + puntTex(a, b) + '$.',
        resposta: si ? 'Sí: $f(' + a + ')=' + b + '$.' : 'No: $f(' + a + ')=' + fa + '\\neq ' + b + '$.',
        passos: ['Es calcula la imatge de la $x$ del punt: $f(' + a + ')=' + substitueix(cf, a) + '=' + fa + '$.',
                 si ? 'Coincideix amb la $y$ del punt: hi pertany.' : 'No coincideix amb la $y$ del punt ($' + b +
                   '$): no hi pertany.']
      };
    }
  });

  reg({
    id: 'fun-domini', capCal: true, sabers: FUN, nivell: 1,
    cap: 'Calcula el domini de la funció.',
    fn: function (r) {
      var tipus = r.tria(['poli', 'arrel', 'arrel-']), a = noZero(r, -5, 5), tex, dom, passos;
      if (tipus === 'poli') {
        var cf = [r.tria([1, -1, 2, -3]), r.entre(-4, 4), noZero(r, -5, 5)];
        tex = polinomiTex(cf); dom = '\\mathbb{R}';
        passos = ['És un polinomi: es pot calcular per a qualsevol valor de $x$.'];
      } else if (tipus === 'arrel') {
        tex = '\\sqrt{x' + sumand(-a).replace(' ', '') + '}'; dom = '[' + a + ',\\ +\\infty)';
        passos = ['L\'arrel quadrada només existeix si el radicand no és negatiu: $x' + sumand(-a).replace(' ', '') +
                  '\\geq 0$.', '$x\\geq ' + a + '$.'];
      } else if (tipus === 'arrel-') {
        tex = '\\sqrt{' + a + '-x}'; dom = '(-\\infty,\\ ' + a + ']';
        passos = ['L\'arrel quadrada només existeix si el radicand no és negatiu: $' + a + '-x\\geq 0$.',
                  '$x\\leq ' + a + '$.'];
      }
      return { enunciat: '$f(x)=' + tex + '$', resposta: 'Domini: $' + dom + '$', passos: passos };
    }
  });

  reg({
    id: 'fun-domini-frac', capCal: true, sabers: FUN, nivell: 2,
    cap: 'Calcula el domini de la funció.',
    fn: function (r) {
      var a = noZero(r, -5, 5), k = r.entre(1, 6), tex, dom, passos;
      if (r.entre(0, 1)) {
        tex = '\\dfrac{' + k + '}{x' + sumand(-a).replace(' ', '') + '}'; dom = '\\mathbb{R}-\\{' + a + '\\}';
        passos = ['No es pot dividir entre $0$: s\'exclou el valor que anul·la el denominador.',
                  '$x' + sumand(-a).replace(' ', '') + '=0$ quan $x=' + a + '$.'];
      } else {
        var b = Math.abs(a) + 1;
        tex = '\\dfrac{' + k + '}{x^2-' + b * b + '}'; dom = '\\mathbb{R}-\\{-' + b + ',\\ ' + b + '\\}';
        passos = ['No es pot dividir entre $0$: s\'exclouen els valors que anul·len el denominador.',
                  '$x^2-' + b * b + '=0$ quan $x^2=' + b * b + '$, és a dir, $x=' + b + '$ o $x=-' + b + '$.'];
      }
      return { enunciat: '$f(x)=' + tex + '$', resposta: 'Domini: $' + dom + '$', passos: passos };
    }
  });
})(typeof window !== 'undefined' ? window : global);
