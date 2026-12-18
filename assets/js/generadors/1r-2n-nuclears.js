/* ===========================================================================
   Generadors d'ítems propis — continguts nuclears de 1r i 2n.

   Aquest fitxer: fraccions (1r i 2n), nombres naturals i jerarquia (1r),
   nombres enters (2n, i les operacions combinades també a 3r), potències,
   percentatges i mesures de centralització (2n). Eren els continguts més
   bàsics de la recuperació i només tenien les preguntes fixes del banc de
   `repas` (entre 12 i 37 preguntes diferents cadascun).

   Va carregat l'últim (vegeu index.html): els generadors nous sempre al
   final, perquè l'ordre de registre fixa el número `ex` de cada generador.
   =========================================================================== */
(function (glob) {
  'use strict';
  var A = glob.GENERADORS_NUCLI = glob.GENERADORS_NUCLI || {};
  var reg = A.reg, mcd = A.mcd;

  var FRA1 = '1eso-num-fraccions', FRA2 = '2eso-num-fraccions',
      NAT = '1eso-num-naturals', ENT = '2eso-num-enters', ENT3 = '3eso-num-enters',
      POT = '2eso-num-potencies', PCT = '2eso-num-percentatges',
      CEN = '2eso-est-centralitzacio';

  /* ------------------------------------------------------------ utilitats */
  /** a/b irreductible, en LaTeX; amb el signe davant. */
  function fr(a, b) {
    if (b < 0) { a = -a; b = -b; }
    var g = mcd(Math.abs(a), b) || 1;
    a /= g; b /= g;
    if (b === 1) return String(a);
    return (a < 0 ? '-' : '') + '\\dfrac{' + Math.abs(a) + '}{' + b + '}';
  }
  /** Fracció tal com s'escriu a l'enunciat, sense simplificar. */
  function fx(a, b) { return '\\dfrac{' + a + '}{' + b + '}'; }
  /** Un enter entre parèntesis si és negatiu: (-3). */
  function pe(n) { return n < 0 ? '(' + n + ')' : String(n); }
  /** Enter amb el signe sempre a la vista: (+4), (-3). */
  function ps(n) { return '(' + (n > 0 ? '+' : '') + n + ')'; }
  function mcm(a, b) { return a / mcd(a, b) * b; }
  /** Nombre decimal a la catalana: 2.5 -> 2{,}5 (en LaTeX). */
  function dec(x) { return String(Math.round(x * 1000) / 1000).replace('.', '{,}'); }
  function ordenats(v) { return v.slice().sort(function (a, b) { return a - b; }); }
  /* Dos denominadors diferents amb m.c.m. menor que 20. El mesurador de nivell
     (compila.py) compta com a càrrega un denominador de 20 o més a la
     solució; per a un generador de nivell 1, tots han de quedar per sota. */
  function denominadors(r, min, max) {
    for (var i = 0; i < 50; i++) {
      var b = r.entre(min, max), d = r.entre(min, max);
      if (b !== d && mcm(b, d) < 20) return [b, d];
    }
    return [2, 3];
  }

  /* ============================================================ fraccions */
  reg({
    id: 'fra-simplifica', capCal: true, sabers: [FRA1, FRA2], nivell: 1,
    cap: 'Simplifica aquestes fraccions fins a la fracció irreductible.',
    fn: function (r) {
      // Numerador i denominador d'una xifra (fins a 9): 2/4, 6/9, 4/8…
      var q = r.entre(2, 4), p = r.entre(1, q - 1);
      while (mcd(p, q) !== 1) p = r.entre(1, q - 1);
      var k = r.entre(2, Math.floor(9 / q)), a = p * k, b = q * k;
      return {
        enunciat: '$' + fx(a, b) + '$',
        resposta: '$' + fr(a, b) + '$',
        passos: ['El màxim comú divisor de $' + a + '$ i $' + b + '$ és $' + k + '$.',
                 'Es divideixen numerador i denominador entre $' + k + '$: $' + fx(a, b) + ' = ' + fx(p, q) + '$.']
      };
    }
  });

  reg({
    id: 'fra-simplifica-gran', capCal: true, sabers: [FRA1, FRA2], nivell: 1,
    cap: 'Simplifica aquestes fraccions fins a la fracció irreductible.',
    fn: function (r) {
      // Numerador i denominador de dues xifres (10 a 49).
      var q = r.entre(3, 9), p = r.entre(2, q - 1);
      while (mcd(p, q) !== 1) p = r.entre(2, q - 1);
      var kmin = Math.ceil(10 / p), kmax = Math.floor(49 / q);
      var k = kmin <= kmax ? r.entre(kmin, kmax) : kmax, a = p * k, b = q * k;
      if (a < 10) { p = 2; q = 3; k = 6; a = 12; b = 18; }
      return {
        enunciat: '$' + fx(a, b) + '$',
        resposta: '$' + fr(a, b) + '$',
        passos: ['El màxim comú divisor de $' + a + '$ i $' + b + '$ és $' + k + '$.',
                 'Es divideixen numerador i denominador entre $' + k + '$: $' + fx(a, b) + ' = ' + fx(p, q) + '$.']
      };
    }
  });

  reg({
    id: 'fra-mateix-den', capCal: true, sabers: [FRA1], nivell: 1,
    cap: 'Calcula i simplifica el resultat si es pot.',
    fn: function (r) {
      var d = r.entre(3, 9), a = r.entre(1, d), b = r.entre(1, d), suma = r.enter(2) === 0;
      if (!suma && a < b) { var t = a; a = b; b = t; }
      if (!suma && a === b) a = b + 1;
      var n = suma ? a + b : a - b;
      return {
        enunciat: '$' + fx(a, d) + (suma ? ' + ' : ' - ') + fx(b, d) + '$',
        resposta: '$' + fr(n, d) + '$',
        passos: ['Amb el mateix denominador, es ' + (suma ? 'sumen' : 'resten') + ' els numeradors: $' +
                   fx(a + (suma ? ' + ' : ' - ') + b, d) + ' = ' + fx(n, d) + '$.',
                 fr(n, d) === fx(n, d) ? 'Ja és irreductible.' : 'Es simplifica: $' + fx(n, d) + ' = ' + fr(n, d) + '$.']
      };
    }
  });

  reg({
    id: 'fra-dun-nombre', capCal: true, sabers: [FRA1, FRA2], nivell: 1,
    cap: 'Calcula.',
    fn: function (r) {
      var b = r.entre(2, 9), a = r.entre(1, b - 1), k = r.entre(2, 12), n = b * k;
      return {
        enunciat: '$' + fx(a, b) + '$ de $' + n + '$',
        resposta: '$' + a * k + '$',
        passos: ['Es divideix entre el denominador: $' + n + ' : ' + b + ' = ' + k + '$.',
                 'Es multiplica pel numerador: $' + k + ' \\cdot ' + a + ' = ' + a * k + '$.']
      };
    }
  });

  reg({
    id: 'fra-compara', capCal: true, sabers: [FRA1, FRA2], nivell: 1,
    cap: 'Quina fracció és més gran? Redueix-les a comú denominador.',
    fn: function (r) {
      var bd = denominadors(r, 2, 9), b = bd[0], d = bd[1];
      var a = r.entre(1, b - 1), c = r.entre(1, d - 1), intents = 0;
      while (a * d === c * b && intents++ < 20) { a = r.entre(1, b - 1); c = r.entre(1, d - 1); }
      if (a * d === c * b) { b = 5; d = 3; a = 2; c = 1; }
      var m = mcm(b, d), x = a * m / b, y = c * m / d;
      var gran = x > y ? fx(a, b) : fx(c, d);
      return {
        enunciat: '$' + fx(a, b) + '$ i $' + fx(c, d) + '$',
        resposta: '$' + gran + '$ (' + (x > y ? '$' + fx(x, m) + ' > ' + fx(y, m) + '$' : '$' + fx(y, m) + ' > ' + fx(x, m) + '$') + ')',
        passos: ['Comú denominador: $\\text{m.c.m.}(' + b + ',' + d + ') = ' + m + '$.',
                 '$' + fx(a, b) + ' = ' + fx(x, m) + '$ i $' + fx(c, d) + ' = ' + fx(y, m) + '$.',
                 'És més gran la de numerador més gran: $' + gran + '$.']
      };
    }
  });

  reg({
    id: 'fra-suma-resta', capCal: true, sabers: [FRA2], nivell: 1,
    cap: 'Calcula i simplifica el resultat.',
    fn: function (r) {
      var bd = denominadors(r, 2, 9), b = bd[0], d = bd[1];
      var a = r.entre(1, 9), c = r.entre(1, 9), suma = r.enter(2) === 0;
      var m = mcm(b, d), x = a * m / b, y = c * m / d, n = suma ? x + y : x - y;
      return {
        enunciat: '$' + fx(a, b) + (suma ? ' + ' : ' - ') + fx(c, d) + '$',
        resposta: '$' + fr(n, m) + '$',
        passos: ['Comú denominador: $' + m + '$. $' + fx(a, b) + ' = ' + fx(x, m) + '$ i $' + fx(c, d) + ' = ' + fx(y, m) + '$.',
                 '$' + fx(x, m) + (suma ? ' + ' : ' - ') + fx(y, m) + ' = ' + fx(n, m) + '$' +
                   (fr(n, m) === fx(n, m) ? '.' : ' $= ' + fr(n, m) + '$.')]
      };
    }
  });

  reg({
    id: 'fra-producte', capCal: true, sabers: [FRA2], nivell: 1,
    cap: 'Calcula i simplifica el resultat.',
    fn: function (r) {
      var div = r.enter(2) === 0, a = r.entre(1, 7), b = r.entre(2, 9), c = r.entre(1, 7), d = r.entre(2, 9);
      // el denominador del resultat sense simplificar, per sota de 20
      while ((div ? b * c : b * d) >= 20) { b = r.entre(2, 5); c = r.entre(1, 3); d = r.entre(2, 3); }
      var n = div ? a * d : a * c, m = div ? b * c : b * d;
      return {
        enunciat: '$' + fx(a, b) + (div ? ' : ' : ' \\cdot ') + fx(c, d) + '$',
        resposta: '$' + fr(n, m) + '$',
        passos: [div ? 'Dividir és multiplicar per la inversa: $' + fx(a, b) + ' \\cdot ' + fx(d, c) + '$.'
                     : 'Es multipliquen numeradors i denominadors.',
                 '$' + fx(n, m) + (fr(n, m) === fx(n, m) ? '$, que ja és irreductible.' : ' = ' + fr(n, m) + '$.')]
      };
    }
  });

  reg({
    id: 'fra-problema', sabers: [FRA1, FRA2], nivell: 1,
    fn: function (r) {
      var ctx = r.tria([['Una classe', 'alumnes', 'van d\'excursió'],
                        ['Un hort', 'tomaqueres', 'ja tenen fruit'],
                        ['Una biblioteca', 'llibres', 'són de novel·la']]);
      var b = r.tria([3, 4, 5, 6, 8]), a = r.entre(1, b - 1), k = r.entre(3, 8), n = b * k, s = a * k;
      return {
        enunciat: ctx[0] + ' té $' + n + '$ ' + ctx[1] + '. Els $' + fx(a, b) + '$ ' + ctx[2] +
                  '. Quants n\'hi ha que sí i quants que no?',
        resposta: '$' + s + '$ sí i $' + (n - s) + '$ no.',
        passos: ['$' + fx(a, b) + '$ de $' + n + '$: $' + n + ' : ' + b + ' \\cdot ' + a + ' = ' + s + '$.',
                 'Els altres: $' + n + ' - ' + s + ' = ' + (n - s) + '$.']
      };
    }
  });

  reg({
    id: 'fra-combinades', capCal: true, sabers: [FRA2], nivell: 1,
    cap: 'Calcula, respectant la prioritat de les operacions, i simplifica el resultat.',
    fn: function (r) {
      // a/b + c/d · e/f   o   a/b - c/d · e/f
      var a = r.entre(1, 5), b = r.entre(2, 6), c = r.entre(1, 4), d = r.entre(2, 3), e = r.entre(1, 4), f = r.entre(2, 3);
      while (mcm(b, d * f) >= 20) b = r.entre(2, 6);
      var suma = r.enter(2) === 0;
      var pn = c * e, pd = d * f, m = mcm(b, pd), x = a * m / b, y = pn * m / pd, n = suma ? x + y : x - y;
      return {
        enunciat: '$' + fx(a, b) + (suma ? ' + ' : ' - ') + fx(c, d) + ' \\cdot ' + fx(e, f) + '$',
        resposta: '$' + fr(n, m) + '$',
        passos: ['Primer el producte: $' + fx(c, d) + ' \\cdot ' + fx(e, f) + ' = ' + fx(pn, pd) + '$.',
                 'Comú denominador $' + m + '$: $' + fx(x, m) + (suma ? ' + ' : ' - ') + fx(y, m) + ' = ' + fx(n, m) + '$.',
                 fr(n, m) === fx(n, m) ? 'Ja és irreductible.' : 'Simplificada: $' + fr(n, m) + '$.']
      };
    }
  });

  /* ==================================================== nombres naturals */
  reg({
    id: 'nat-jerarquia', capCal: true, sabers: [NAT], nivell: 1,
    cap: 'Calcula respectant la jerarquia de les operacions.',
    fn: function (r) {
      var a = r.entre(2, 20), b = r.entre(2, 9), c = r.entre(2, 9), e = r.entre(2, 6), q = r.entre(2, 9), d = e * q;
      var v = a + b * c - q;
      while (v < 0) { a += 5; v = a + b * c - q; }
      return {
        enunciat: '$' + a + ' + ' + b + ' \\cdot ' + c + ' - ' + d + ' : ' + e + '$',
        resposta: '$' + v + '$',
        passos: ['Primer multiplicacions i divisions: $' + b + ' \\cdot ' + c + ' = ' + b * c + '$ i $' + d + ' : ' + e + ' = ' + q + '$.',
                 'Després sumes i restes, d\'esquerra a dreta: $' + a + ' + ' + b * c + ' - ' + q + ' = ' + v + '$.']
      };
    }
  });

  reg({
    id: 'nat-parentesis', capCal: true, sabers: [NAT], nivell: 1,
    cap: 'Calcula. Primer els parèntesis.',
    fn: function (r) {
      var a = r.entre(2, 9), b = r.entre(2, 9), c = r.entre(2, 6), e = r.entre(2, 5);
      var p = (a + b) * c, q = r.entre(1, 6), d = e * q, v = p - q;
      return {
        enunciat: '$(' + a + ' + ' + b + ') \\cdot ' + c + ' - ' + d + ' : ' + e + '$',
        resposta: '$' + v + '$',
        passos: ['Parèntesi: $' + a + ' + ' + b + ' = ' + (a + b) + '$.',
                 'Producte i quocient: $' + (a + b) + ' \\cdot ' + c + ' = ' + p + '$ i $' + d + ' : ' + e + ' = ' + q + '$.',
                 '$' + p + ' - ' + q + ' = ' + v + '$.']
      };
    }
  });

  reg({
    id: 'nat-potencies', capCal: true, sabers: [NAT], nivell: 1,
    cap: 'Calcula.',
    fn: function (r) {
      var a = r.entre(2, 5), m = r.entre(2, 3), b = r.entre(2, 9), c = r.entre(2, 10);
      var pa = Math.pow(a, m), v = pa + b * b - c;
      return {
        enunciat: '$' + a + '^{' + m + '} + ' + b + '^{2} - ' + c + '$',
        resposta: '$' + v + '$',
        passos: ['Primer les potències: $' + a + '^{' + m + '} = ' + pa + '$ i $' + b + '^{2} = ' + b * b + '$.',
                 '$' + pa + ' + ' + b * b + ' - ' + c + ' = ' + v + '$.']
      };
    }
  });

  /* ====================================================== nombres enters */
  reg({
    id: 'ent-suma-resta', capCal: true, sabers: [ENT], nivell: 1,
    cap: 'Calcula.',
    fn: function (r) {
      var a = r.entre(-9, 9) || 4, b = r.entre(-9, 9) || -3, c = r.entre(-9, 9) || 5;
      var v = a + b - c;
      return {
        enunciat: '$' + ps(a) + ' + ' + ps(b) + ' - ' + ps(c) + '$',
        resposta: '$' + v + '$',
        passos: ['Es treuen els parèntesis: $' + a + (b < 0 ? ' - ' + (-b) : ' + ' + b) + (c < 0 ? ' + ' + (-c) : ' - ' + c) + '$.',
                 'Es calcula d\'esquerra a dreta: $' + v + '$.']
      };
    }
  });

  reg({
    id: 'ent-producte', capCal: true, sabers: [ENT], nivell: 1,
    cap: 'Calcula. Compte amb la regla dels signes.',
    fn: function (r) {
      var a = (r.entre(2, 9)) * (r.enter(2) ? 1 : -1), b = (r.entre(2, 9)) * (r.enter(2) ? 1 : -1), div = r.enter(2) === 0;
      var x = div ? a * b : a, v = div ? a : a * b;
      return {
        enunciat: div ? '$' + ps(x) + ' : ' + ps(b) + '$' : '$' + ps(a) + ' \\cdot ' + ps(b) + '$',
        resposta: '$' + v + '$',
        passos: ['Signe: ' + ((div ? x * b : a * b) > 0 ? 'signes iguals, positiu' : 'signes diferents, negatiu') + '.',
                 (div ? '$' + Math.abs(x) + ' : ' + Math.abs(b) : '$' + Math.abs(a) + ' \\cdot ' + Math.abs(b)) +
                   ' = ' + Math.abs(v) + '$, i el resultat és $' + v + '$.']
      };
    }
  });

  reg({
    id: 'ent-combinades', capCal: true, sabers: [ENT, ENT3], nivell: 1,
    cap: 'Calcula respectant la jerarquia de les operacions.',
    fn: function (r) {
      var a = r.entre(-9, 9) || 2, b = r.entre(2, 6) * (r.enter(2) ? 1 : -1), c = r.entre(-6, 6) || -2, d = r.entre(-6, 6) || 3;
      if (c === d) d = c + 1;
      var p = c - d, v = a - b * p;
      return {
        enunciat: '$' + a + ' - ' + pe(b) + ' \\cdot (' + c + (d < 0 ? ' + ' + (-d) : ' - ' + d) + ')$',
        resposta: '$' + v + '$',
        passos: ['Parèntesi: $' + c + (d < 0 ? ' + ' + (-d) : ' - ' + d) + ' = ' + p + '$.',
                 'Producte: $' + pe(b) + ' \\cdot ' + pe(p) + ' = ' + b * p + '$.',
                 '$' + a + ' - ' + pe(b * p) + ' = ' + v + '$.']
      };
    }
  });

  reg({
    id: 'ent-ordena', capCal: true, sabers: [ENT], nivell: 1,
    cap: 'Ordena de més petit a més gran.',
    fn: function (r) {
      var v = [];
      while (v.length < 6) {
        var n = r.entre(-15, 15);
        if (v.indexOf(n) < 0) v.push(n);
      }
      return {
        enunciat: '$' + v.join(',\\ ') + '$',
        resposta: '$' + ordenats(v).join(' < ') + '$',
        passos: ['Els negatius són més petits com més gran és el seu valor absolut.',
                 '$' + ordenats(v).join(' < ') + '$']
      };
    }
  });

  reg({
    id: 'ent-valor-absolut', capCal: true, sabers: [ENT], nivell: 1,
    cap: 'Calcula.',
    fn: function (r) {
      var a = -r.entre(2, 15), b = r.entre(2, 15), c = -r.entre(1, 9);
      var v = -a - b - c;
      return {
        enunciat: '$|' + a + '| - |' + b + '| + |' + c + '|$',
        resposta: '$' + v + '$',
        passos: ['El valor absolut és la distància al zero: $|' + a + '| = ' + (-a) + '$, $|' + b + '| = ' + b +
                   '$ i $|' + c + '| = ' + (-c) + '$.',
                 '$' + (-a) + ' - ' + b + ' + ' + (-c) + ' = ' + v + '$.']
      };
    }
  });

  /* =========================================================== potències */
  reg({
    id: 'pot-base-entera', capCal: true, sabers: [POT, ENT3], nivell: 1,
    cap: 'Calcula aquestes potències.',
    fn: function (r) {
      var a = r.entre(2, 5) * (r.enter(2) ? 1 : -1), n = r.entre(2, a === 2 || a === -2 ? 5 : 3);
      var v = Math.pow(a, n);
      return {
        enunciat: '$' + pe(a) + '^{' + n + '}$',
        resposta: '$' + v + '$',
        passos: ['$' + new Array(n + 1).join(pe(a) + ' \\cdot ').slice(0, -7) + ' = ' + v + '$.',
                 a < 0 ? 'Base negativa: exponent ' + (n % 2 ? 'senar, resultat negatiu.' : 'parell, resultat positiu.')
                       : 'Base positiva: el resultat és positiu.']
      };
    }
  });

  reg({
    id: 'pot-base-fraccio', capCal: true, sabers: [POT], nivell: 1,
    cap: 'Calcula aquestes potències.',
    fn: function (r) {
      // b^n per sota de 20: 2^2…2^4, 3^2 i 4^2
      var bn = r.tria([[2, 2], [2, 3], [2, 4], [3, 2], [4, 2]]), b = bn[0], n = bn[1], a = r.entre(1, 7);
      if (a % b === 0) a++;
      return {
        enunciat: '$\\left(' + fx(a, b) + '\\right)^{' + n + '}$',
        resposta: '$' + fx(Math.pow(a, n), Math.pow(b, n)) + '$',
        passos: ['S\'eleven numerador i denominador: $' + fx(a + '^{' + n + '}', b + '^{' + n + '}') + '$.',
                 '$' + fx(Math.pow(a, n), Math.pow(b, n)) + '$']
      };
    }
  });

  reg({
    id: 'pot-propietats', capCal: true, sabers: [POT, ENT3], nivell: 1,
    cap: 'Escriu com una sola potència.',
    fn: function (r) {
      var a = r.entre(2, 7), m = r.entre(2, 8), n = r.entre(2, 6), t = r.enter(3);
      var en, res, pas;
      if (t === 0) { en = a + '^{' + m + '} \\cdot ' + a + '^{' + n + '}'; res = a + '^{' + (m + n) + '}'; pas = 'Mateixa base, producte: se sumen els exponents.'; }
      else if (t === 1) { if (m < n) { var k = m; m = n; n = k; } if (m === n) m++; en = a + '^{' + m + '} : ' + a + '^{' + n + '}'; res = a + '^{' + (m - n) + '}'; pas = 'Mateixa base, quocient: es resten els exponents.'; }
      else { en = '(' + a + '^{' + m + '})^{' + n + '}'; res = a + '^{' + m * n + '}'; pas = 'Potència d\'una potència: es multipliquen els exponents.'; }
      return { enunciat: '$' + en + '$', resposta: '$' + res + '$', passos: [pas, '$' + en + ' = ' + res + '$'] };
    }
  });

  /* ======================================================== percentatges */
  var PCTS = [5, 10, 20, 25, 40, 50, 60, 75, 80, 120, 150];

  reg({
    id: 'pct-fdp', capCal: true, sabers: [PCT], nivell: 1,
    cap: 'Escriu cada percentatge com a nombre decimal i com a fracció irreductible.',
    fn: function (r) {
      var p = r.tria(PCTS.concat([15, 30, 35, 45, 70, 90, 125, 200]));
      return {
        enunciat: '$' + p + '\\,\\%$',
        resposta: '$' + dec(p / 100) + '$ i $' + fr(p, 100) + '$',
        passos: ['$' + p + '\\,\\%$ vol dir $' + p + '$ de cada $100$: $' + p + ' : 100 = ' + dec(p / 100) + '$.',
                 'Com a fracció, $' + p + '$ centèsimes, que simplificada és $' + fr(p, 100) + '$.']
      };
    }
  });

  reg({
    id: 'pct-de', capCal: true, sabers: [PCT], nivell: 1,
    cap: 'Calcula.',
    fn: function (r) {
      var p = r.tria(PCTS), q = p % 25 === 0 ? 4 : p % 20 === 0 ? 5 : 20, n = q * r.entre(2, 15) * (p > 100 ? 2 : 1);
      var v = n * p / 100;
      return {
        enunciat: 'El $' + p + '\\,\\%$ de $' + n + '$',
        resposta: '$' + dec(v) + '$',
        passos: ['$' + p + '\\,\\% = ' + dec(p / 100) + '$.',
                 '$' + n + ' \\cdot ' + dec(p / 100) + ' = ' + dec(v) + '$.']
      };
    }
  });

  reg({
    id: 'pct-quin', capCal: true, sabers: [PCT], nivell: 1,
    cap: 'Quin percentatge representa la primera quantitat respecte de la segona?',
    fn: function (r) {
      var p = r.tria(PCTS.concat([30, 70, 90])), k = r.entre(1, 8), total = 20 * k, part = total * p / 100;
      return {
        enunciat: '$' + dec(part) + '$ de $' + total + '$',
        resposta: '$' + p + '\\,\\%$',
        passos: ['$' + dec(part) + ' : ' + total + ' = ' + dec(part / total) + '$.',
                 '$' + dec(part / total) + ' \\cdot 100 = ' + p + '\\,\\%$.']
      };
    }
  });

  /* ============================================ mesures de centralització */
  reg({
    id: 'cen-mitjana-mediana', capCal: true, sabers: [CEN], nivell: 1,
    cap: 'Calcula la mitjana i la mediana d\'aquestes dades.',
    fn: function (r) {
      var n = r.tria([5, 7]), v = [];
      for (var i = 0; i < n; i++) v.push(r.entre(1, 10));
      var s = v.reduce(function (x, y) { return x + y; }, 0);
      while (s % n) { v[r.enter(n)]++; s++; }
      var o = ordenats(v);
      return {
        enunciat: '$' + v.join(',\\ ') + '$',
        resposta: 'Mitjana $' + s / n + '$; mediana $' + o[(n - 1) / 2] + '$',
        passos: ['Mitjana: $' + s + ' : ' + n + ' = ' + s / n + '$.',
                 'Ordenades: $' + o.join(',\\ ') + '$. La del mig (posició $' + (n + 1) / 2 + '$) és la mediana: $' + o[(n - 1) / 2] + '$.']
      };
    }
  });

  reg({
    id: 'cen-mediana-parell', capCal: true, sabers: [CEN], nivell: 1,
    cap: 'Calcula la mediana d\'aquestes dades.',
    fn: function (r) {
      var n = r.tria([6, 8]), v = [];
      for (var i = 0; i < n; i++) v.push(r.entre(1, 20));
      var o = ordenats(v), a = o[n / 2 - 1], b = o[n / 2];
      return {
        enunciat: '$' + v.join(',\\ ') + '$',
        resposta: 'Mediana $' + dec((a + b) / 2) + '$',
        passos: ['Ordenades: $' + o.join(',\\ ') + '$.',
                 'Hi ha un nombre parell de dades: la mediana és la mitjana de les dues del mig, $' +
                   fx(a + ' + ' + b, 2) + ' = ' + dec((a + b) / 2) + '$.']
      };
    }
  });

  reg({
    id: 'cen-ponderada', sabers: [CEN], nivell: 1,
    fn: function (r) {
      var w = r.tria([[60, 40], [70, 30], [80, 20], [50, 50]]), e = r.entre(3, 9), t = r.entre(4, 10);
      var m = (e * w[0] + t * w[1]) / 100;
      return {
        enunciat: 'La nota d\'una matèria és un $' + w[0] + '\\,\\%$ l\'examen i un $' + w[1] + '\\,\\%$ el treball. ' +
                  'Una alumna ha tret un $' + e + '$ a l\'examen i un $' + t + '$ al treball. Quina és la seva nota?',
        resposta: '$' + dec(m) + '$',
        passos: ['Mitjana ponderada: $' + e + ' \\cdot ' + dec(w[0] / 100) + ' + ' + t + ' \\cdot ' + dec(w[1] / 100) + '$.',
                 '$' + dec(e * w[0] / 100) + ' + ' + dec(t * w[1] / 100) + ' = ' + dec(m) + '$.']
      };
    }
  });

  reg({
    id: 'cen-quartils', capCal: true, sabers: [CEN], nivell: 1,
    cap: 'Calcula el primer quartil, la mediana i el tercer quartil d\'aquestes dades ordenades.',
    fn: function (r) {
      var v = [], x = r.entre(1, 5);
      for (var i = 0; i < 11; i++) { x += r.entre(0, 4); v.push(x); }
      return {
        enunciat: '$' + v.join(',\\ ') + '$',
        resposta: '$Q_1 = ' + v[2] + '$, $Me = ' + v[5] + '$, $Q_3 = ' + v[8] + '$',
        passos: ['Hi ha $11$ dades: la mediana és la 6a, $' + v[5] + '$.',
                 '$Q_1$ és la mediana de les cinc primeres (la 3a, $' + v[2] + '$) i $Q_3$, la de les cinc últimes (la 9a, $' + v[8] + '$).']
      };
    }
  });
})(typeof window !== 'undefined' ? window : global);
