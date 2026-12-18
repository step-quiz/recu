/* ===========================================================================
   Generadors d'ítems propis.

   Aquest fitxer: Inequacions de 1r grau (4t A i B).
   Els generadors viuen en diversos fitxers que comparteixen l'espai de noms
   intern `GENERADORS_NUCLI` (A); l'API pública és `window.GENERADORS`
   ({llista, perId, crea}). L'ordre de càrrega és el de les etiquetes
   <script> d'index.html, que també llegeix tools/carrega_generadors.js:
   l'ordre de registre fixa el número `ex` de cada generador, així que els
   generadors NOUS van al final (a l'últim fitxer o a un de nou, al final).
   =========================================================================== */
(function (glob) {
  'use strict';
  var A = glob.GENERADORS_NUCLI = glob.GENERADORS_NUCLI || {};

  /* Definits en fitxers anteriors. */
  var reg = A.reg,
      termeX = A.termeX;


  /* ====================================================== inequacions (4t) ==
     No són al Repartiment 2025-26 de 4t, però el Decret 175/2022 les posa a
     4t («igualtat i desigualtat»). Saber `4eso-apl-alg-inequacions` (i, pel
     mapatge de `reg`, `4eso-aca-alg-inequacions`). La solució es dona com a
     desigualtat i com a interval. */
  var INQ = '4eso-apl-alg-inequacions';
  var SIGNES = [['<', '<'], ['>', '>'], ['\\le', '\\le'], ['\\ge', '\\ge']];
  var GIRA = { '<': '>', '>': '<', '\\le': '\\ge', '\\ge': '\\le' };
  function mesC(b) { return b === 0 ? '' : b > 0 ? ' + ' + b : ' - ' + (-b); }
  function interval(op, k) {
    if (op === '<') return '(-\\infty,\\ ' + k + ')';
    if (op === '\\le') return '(-\\infty,\\ ' + k + ']';
    if (op === '>') return '(' + k + ',\\ +\\infty)';
    return '[' + k + ',\\ +\\infty)';
  }
  function solucioInq(op, k) {
    return '$x ' + op + ' ' + k + '$, és a dir, $x \\in ' + interval(op, k) + '$';
  }

  reg({
    id: 'inq-un-pas', capCal: true, sabers: [INQ], nivell: 1,
    cap: 'Resol aquestes inequacions i escriu la solució en forma d\'interval.',
    fn: function (r) {
      var op = r.tria(SIGNES)[0], a = r.entre(2, 6), k = r.entre(-6, 8),
          b = r.entre(1, 9) * (r.enter(2) ? 1 : -1), c = a * k + b;
      return {
        enunciat: '$' + termeX(a) + mesC(b) + ' ' + op + ' ' + c + '$',
        resposta: solucioInq(op, k),
        passos: [(b > 0 ? 'Es resta $' + b + '$' : 'Se suma $' + (-b) + '$') + ' als dos membres: $' +
                   termeX(a) + ' ' + op + ' ' + (c - b) + '$.',
                 'Es divideix entre $' + a + '$, que és positiu: el sentit no canvia. $x ' + op + ' ' + k + '$.']
      };
    }
  });

  reg({
    id: 'inq-negatiu', capCal: true, sabers: [INQ], nivell: 1,
    cap: 'Resol aquestes inequacions i escriu la solució en forma d\'interval. Compte amb el signe del coeficient de la x.',
    fn: function (r) {
      var op = r.tria(SIGNES)[0], a = -r.entre(2, 6), k = r.entre(-6, 8),
          b = r.entre(1, 9) * (r.enter(2) ? 1 : -1), c = a * k + b, op2 = GIRA[op];
      return {
        enunciat: '$' + termeX(a) + mesC(b) + ' ' + op + ' ' + c + '$',
        resposta: solucioInq(op2, k),
        passos: [(b > 0 ? 'Es resta $' + b + '$' : 'Se suma $' + (-b) + '$') + ' als dos membres: $' +
                   termeX(a) + ' ' + op + ' ' + (c - b) + '$.',
                 'Es divideix entre $' + a + '$, que és negatiu: el sentit de la desigualtat canvia. $x ' +
                   op2 + ' ' + k + '$.']
      };
    }
  });

  reg({
    id: 'inq-dues-bandes', capCal: true, sabers: [INQ], nivell: 1,
    cap: 'Resol aquestes inequacions i escriu la solució en forma d\'interval.',
    fn: function (r) {
      var op = r.tria(SIGNES)[0], a = r.entre(2, 9), c = r.entre(1, 8);
      if (c === a) c = a - 1;
      var m = a - c, k = r.entre(-5, 7), b = r.entre(-9, 9), d = b + m * k;
      var op2 = m > 0 ? op : GIRA[op];
      return {
        enunciat: '$' + termeX(a) + mesC(b) + ' ' + op + ' ' + termeX(c) + mesC(d) + '$',
        resposta: solucioInq(op2, k),
        passos: ['Les $x$ a l\'esquerra i els nombres a la dreta: $' + termeX(a) + ' - ' + termeX(c) +
                   ' ' + op + ' ' + d + mesC(-b) + '$, o sigui $' + termeX(m) + ' ' + op +
                   ' ' + (d - b) + '$.',
                 'Es divideix entre $' + m + '$' + (m > 0 ? ': el sentit no canvia.' : ', que és negatiu: el sentit canvia.') +
                   ' $x ' + op2 + ' ' + k + '$.']
      };
    }
  });

  reg({
    id: 'inq-tarifes', sabers: [INQ], nivell: 2,
    fn: function (r) {
      var ctx = r.tria([
        ['Un gimnàs', 'Un altre gimnàs', 'de matrícula', 'al mes', 'mesos'],
        ['Una empresa de lloguer de bicis', 'Una altra empresa', 'per la fiança', 'per dia', 'dies'],
        ['Una autoescola', 'Una altra autoescola', 'de matrícula', 'per classe', 'classes']
      ]);
      var pA = r.entre(6, 14), d = r.entre(2, 5), pB = pA - d, k = r.entre(4, 12),
          fA = r.entre(1, 6) * 5, fB = fA + d * k;
      return {
        enunciat: ctx[0] + ' (A) cobra $' + fA + '$ € ' + ctx[2] + ' i $' + pA + '$ € ' + ctx[3] + '. ' +
                  ctx[1] + ' (B) cobra $' + fB + '$ € ' + ctx[2] + ' i $' + pB + '$ € ' + ctx[3] + '. ' +
                  'Planteja una inequació i digues a partir de quants ' + ctx[4] + ' surt més a compte B.',
        resposta: 'B surt més a compte a partir de $' + (k + 1) + '$ ' + ctx[4] + ' ($x > ' + k + '$).',
        passos: ['Amb $x$ ' + ctx[4] + ': A costa $' + fA + ' + ' + pA + 'x$ i B costa $' + fB + ' + ' + pB + 'x$.',
                 'B és més barata si $' + fB + ' + ' + pB + 'x < ' + fA + ' + ' + pA + 'x$.',
                 '$' + (fB - fA) + ' < ' + d + 'x$, o sigui $x > ' + k + '$.',
                 'Com que $x$ és un nombre sencer, a partir de $' + (k + 1) + '$ ' + ctx[4] + '.']
      };
    }
  });

  reg({
    id: 'inq-mitjana', sabers: [INQ], nivell: 3,
    fn: function (r) {
      var n = r.tria(['la Laia', 'en Pau', 'la Jana', 'l\'Arnau', 'la Martina']),
          a = r.entre(3, 8), b = r.entre(3, 8), c = r.tria([5, 6, 7]), x = 3 * c - a - b;
      if (x > 10) { a += x - 10; x = 10; }
      if (x < 1) { b -= 1 - x; x = 1; }
      return {
        enunciat: 'La nota final d\'una matèria és la mitjana de tres exàmens. En els dos primers, ' + n +
                  ' ha tret un $' + a + '$ i un $' + b + '$. Planteja una inequació i digues quina nota ha de ' +
                  'treure, com a mínim, al tercer examen per tenir una nota final de $' + c + '$ o més. ' +
                  'Totes les notes són sobre $10$.',
        resposta: 'Com a mínim un $' + x + '$: $\\dfrac{' + a + ' + ' + b + ' + x}{3} \\ge ' + c +
                  '$, d\'on $x \\ge ' + x + '$.',
        passos: ['Amb $x$ la nota del tercer examen: $\\dfrac{' + a + ' + ' + b + ' + x}{3} \\ge ' + c + '$.',
                 'Es multiplica per $3$ (positiu, el sentit no canvia): $' + (a + b) + ' + x \\ge ' + 3 * c + '$.',
                 '$x \\ge ' + 3 * c + ' - ' + (a + b) + ' = ' + x + '$.',
                 'Comprovació: amb un $' + x + '$, la mitjana és $\\dfrac{' + (a + b + x) + '}{3} = ' +
                   c + '$, que és just la nota que es demana.']
      };
    }
  });
})(typeof window !== 'undefined' ? window : global);
