/* ===========================================================================
   Generadors d'ítems propis — nucli.

   Aquest fitxer: Utilitats, figures SVG, el registre (reg), els sabers compartits i l'API
   (crea). Es carrega el primer.
   Els generadors viuen en diversos fitxers que comparteixen l'espai de noms
   intern `GENERADORS_NUCLI` (A); l'API pública és `window.GENERADORS`
   ({llista, perId, crea}). L'ordre de càrrega és el de les etiquetes
   <script> d'index.html, que també llegeix tools/carrega_generadors.js:
   l'ordre de registre fixa el número `ex` de cada generador, així que els
   generadors NOUS van al final (a l'últim fitxer o a un de nou, al final).

   Cada generador rep un Atzar i torna un ítem. Mateixa llavor, mateix ítem.
   Criteri del departament: nombres PETITS, enunciats CURTS, resultats NETS;
   res d'arrels no exactes donades com a dada. Un generador declara `nivell`
   i el compilador comprova que totes les seves variants el tinguin.
   =========================================================================== */
(function (glob) {
  'use strict';
  var A = glob.GENERADORS_NUCLI = glob.GENERADORS_NUCLI || {};

  /* ------------------------------------------------------------ utilitats */
  function divisors(n) {
    var d = [];
    for (var i = 1; i * i <= n; i++) {
      if (n % i === 0) { d.push(i); if (i !== n / i) d.push(n / i); }
    }
    return d.sort(function (a, b) { return a - b; });
  }

  function esPrimer(n) {
    if (n < 2) return false;
    for (var i = 2; i * i <= n; i++) if (n % i === 0) return false;
    return true;
  }

  function factoritza(n) {
    var f = [], d = 2;
    while (d * d <= n) {
      var e = 0;
      while (n % d === 0) { e++; n /= d; }
      if (e) f.push([d, e]);
      d++;
    }
    if (n > 1) f.push([n, 1]);
    return f;
  }

  function texFactors(f) {
    return f.map(function (p) {
      return p[1] > 1 ? p[0] + '^{' + p[1] + '}' : String(p[0]);
    }).join(' \\cdot ');
  }

  function mcd(a, b) { while (b) { var t = b; b = a % b; a = t; } return a; }

  /**
   * Llista amb conjunció, per posar DINS del mode matemàtic. La `i` va en
   * \text{}: si no, KaTeX la compon en cursiva i sembla una variable.
   */
  function llista(v) {
    if (v.length === 1) return String(v[0]);
    return v.slice(0, -1).join(', ') + ' \\text{ i } ' + v[v.length - 1];
  }

  /** `l'abril` però `el dilluns`: article definit segons la inicial. */
  function ambArticle(mot) {
    return /^[aeiouhàèéíòóú]/i.test(mot) ? "l'" + mot : 'el ' + mot;
  }

  /** Plural només quan toca: «1 triangle», «4 triangles». */
  function plural(n, singular, plural_) {
    return n + ' ' + (n === 1 ? singular : (plural_ || singular + 's'));
  }

  /**
   * Un sumand amb el signe ben escrit: `+ 5`, `- 3`, i mai `+ -3`. Els
   * passos dels moviments al pla en necessiten a cada coordenada.
   */
  function sumand(x) {
    return x < 0 ? '- ' + (-x) : '+ ' + x;
  }

  /** Un minuend negatiu va entre parèntesis; un de positiu, no. */
  function restand(x) {
    return x < 0 ? '(' + x + ')' : String(x);
  }

  /** 3.5 -> "3{,}5" (la coma decimal, en LaTeX) */
  function coma(x) {
    return String(Math.round(x * 1e6) / 1e6).replace('.', '{,}');
  }

  function sumaXifres(n) {
    return String(n).split('').reduce(function (a, c) { return a + (+c); }, 0);
  }

  /* -------------------------------------------------------------- figures */
  function svgAngle(graus, etiqueta) {
    var rad = graus * Math.PI / 180, r = 46, x0 = 30, y0 = 130;
    var x2 = x0 + 150 * Math.cos(rad), y2 = y0 - 150 * Math.sin(rad);
    var bx = x0 + r * Math.cos(rad), by = y0 - r * Math.sin(rad);
    var gran = graus > 180 ? 1 : 0;
    return '<svg class="figura" viewBox="0 0 220 160" role="img" ' +
      'xmlns="http://www.w3.org/2000/svg"><title>Angle de ' + etiqueta + '.</title>' +
      '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + (x0 + 150) + '" y2="' + y0 +
      '" stroke="currentColor" stroke-width="2"/>' +
      '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x2.toFixed(1) + '" y2="' +
      y2.toFixed(1) + '" stroke="currentColor" stroke-width="2"/>' +
      '<path d="M' + (x0 + r) + ',' + y0 + ' A' + r + ',' + r + ' 0 ' + gran +
      ',0 ' + bx.toFixed(1) + ',' + by.toFixed(1) +
      '" fill="none" stroke="var(--fig-marca)" stroke-width="2"/>' +
      '<text x="' + (x0 + 62) + '" y="' + (y0 - 14) +
      '" class="fig-etq petita">' + etiqueta + '</text></svg>';
  }

  var COS_RECTES = {
    'paral·leles': '<line x1="20" y1="45" x2="200" y2="75" stroke="currentColor" ' +
      'stroke-width="2"/><line x1="20" y1="95" x2="200" y2="125" ' +
      'stroke="currentColor" stroke-width="2"/>',
    'perpendiculars': '<line x1="30" y1="30" x2="190" y2="130" stroke="currentColor" ' +
      'stroke-width="2"/><line x1="180" y1="35" x2="42" y2="127" ' +
      'stroke="currentColor" stroke-width="2"/><rect x="103" y="72" width="14" ' +
      'height="14" fill="none" stroke="var(--fig-marca)" stroke-width="2" ' +
      'transform="rotate(32 110 79)"/>',
    'secants': '<line x1="25" y1="40" x2="195" y2="120" stroke="currentColor" ' +
      'stroke-width="2"/><line x1="40" y1="130" x2="185" y2="35" ' +
      'stroke="currentColor" stroke-width="2"/>'
  };

  function svgRectes(pos) {
    return '<svg class="figura" viewBox="0 0 220 160" role="img" ' +
      'xmlns="http://www.w3.org/2000/svg"><title>Dues rectes en un pla.</title>' +
      COS_RECTES[pos] + '</svg>';
  }

  function svgRectangle(a, b) {
    return '<svg class="figura" viewBox="0 0 230 150" role="img" ' +
      'xmlns="http://www.w3.org/2000/svg"><title>Rectangle de ' + a + ' per ' +
      b + ' cm.</title><rect x="35" y="30" width="160" height="85" ' +
      'fill="var(--fig-plena)" stroke="currentColor" stroke-width="2"/>' +
      '<text x="115" y="24" text-anchor="middle" class="fig-etq petita">' + a +
      ' cm</text><text x="27" y="77" text-anchor="end" class="fig-etq petita">' +
      b + ' cm</text></svg>';
  }

  var SVG_CERCLE = '<svg class="figura" viewBox="0 0 200 180" role="img" ' +
    'xmlns="http://www.w3.org/2000/svg"><title>Circumferència amb tres ' +
    'segments marcats: a, b i c.</title><circle cx="100" cy="90" r="70" ' +
    'fill="var(--fig-plena)" stroke="currentColor" stroke-width="2"/>' +
    '<line x1="100" y1="90" x2="170" y2="90" stroke="var(--fig-marca)" ' +
    'stroke-width="2.5"/><line x1="30" y1="90" x2="170" y2="90" ' +
    'stroke="currentColor" stroke-width="1" stroke-dasharray="4 3"/>' +
    '<line x1="51" y1="41" x2="149" y2="41" stroke="var(--fig-marca)" ' +
    'stroke-width="2.5"/><circle cx="100" cy="90" r="3" fill="currentColor"/>' +
    '<text x="137" y="84" class="fig-etq petita">a</text>' +
    '<text x="60" y="105" class="fig-etq petita">b</text>' +
    '<text x="96" y="34" class="fig-etq petita">c</text></svg>';

  /* ------------------------------------------------------------- registre */
  // Sense prototip: l'id pot venir de l'adreça, i «constructor» no ha de
  // trobar la funció d'Object.
  var G = [], PER_ID = Object.create(null);

  /**
   * Dues declaracions que abans es deduïen amb una regex sobre la llargada
   * de l'enunciat, i que es deduïen DUES vegades (a compila.py i a app.js)
   * amb resultats que discrepaven en el 12 % de les variants:
   *
   *   capCal     l'enunciat no s'aguanta sense l'encapçalament. Passa quan
   *              l'enunciat és una dada solta: «$3850$» sense «Fes la
   *              descomposició en factors primers» no és una pregunta.
   *   figuraCal  la pregunta ÉS el dibuix. Apagar «Inclou les figures»
   *              deixaria un enunciat que no es pot respondre.
   *
   * Ho declara el generador, que és qui ho sap. Per als ítems de
   * `repas`, que no tenen generador, ho segueix deduint `compila.py`.
   */
  /* `tipus: 'llista'`: el generador tria d'una llista d'enunciats fixos (cada
     variant és una pregunta diferent, no uns altres nombres). Allà el dau no
     surt: faria el mateix que «Una altra». `genera.js --comprova` verifica
     que la marca hi sigui on toca i només on toca. */
  function reg(o) {
    /* 4t Aplicades i 4t Acadèmiques comparteixen sabers (el Repartiment és el
       mateix, menys el que A no fa): un generador d'un saber d'A serveix al
       saber del mateix nom de B, `4eso-apl-X` -> `4eso-aca-X`. Els de B soles
       (trigonometria, logaritmes…) declaren directament `4eso-aca-…`. */
    o.sabers = o.sabers.concat(o.sabers.filter(function (s) { return /^4eso-apl-/.test(s); })
      .map(function (s) { return s.replace('4eso-apl-', '4eso-aca-'); }));
    o.figura = o.figura || null;
    o.capCal = !!o.capCal;
    o.figuraCal = !!o.figuraCal;
    G.push(o);
    PER_ID[o.id] = o;
    return o;
  }

  var DIV = ['1eso-num-divisibilitat', '2eso-num-divisibilitat'];
  var ANG = ['1eso-esp-angles', '1eso-mes-angles'];
  var POL = ['1eso-esp-poligons', '2eso-esp-poligons'];
  /* 3r també: el seu saber és «Traducció al llenguatge algebraic d'un
     enunciat» i al banc de repàs només hi tenia un ítem de nivell 1. */
  var ALG = ['1eso-alg-llenguatge', '2eso-alg-llenguatge', '3eso-alg-llenguatge'];
  var EQU = ['2eso-alg-equacions', '3eso-alg-equacions'];
  var LEC = ['1eso-lec', '2eso-lec', '3eso-lec', '4eso-apl-lec'];
  var SEM = ['3eso-esp-semblanca', '3eso-mes-semblanca'];

  /* ------------------------------------------------------------- interfície */

  /**
   * Construeix una variant. `llavor` identifica la variant: la mateixa
   * llavor dona sempre exactament el mateix ítem.
   */
  function crea(id, llavor) {
    var g = PER_ID[id];
    if (!g) return null;
    var r = new glob.Atzar('propi|' + id + '|' + llavor);
    var it = g.fn(r);
    return {
      gen: id,
      llavor: String(llavor),
      sabers: g.sabers.slice(),
      nivell: g.nivell,
      cap: it.cap !== undefined ? it.cap : (g.cap || ''),
      capCal: g.capCal,
      figuraCal: g.figuraCal,
      enunciat: it.enunciat || '',
      figura: it.figura || null,
      resposta: it.resposta,
      passos: it.passos || []
    };
  }

  glob.GENERADORS = { llista: G, perId: PER_ID, crea: crea };

  /* Perquè `tools/genera.js` el pugui carregar amb Node sense navegador. */
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = glob.GENERADORS;
  }

  /* El que fan servir els altres fitxers. */
  A.ALG = ALG;
  A.ANG = ANG;
  A.DIV = DIV;
  A.EQU = EQU;
  A.LEC = LEC;
  A.POL = POL;
  A.SEM = SEM;
  A.SVG_CERCLE = SVG_CERCLE;
  A.ambArticle = ambArticle;
  A.coma = coma;
  A.divisors = divisors;
  A.esPrimer = esPrimer;
  A.factoritza = factoritza;
  A.llista = llista;
  A.mcd = mcd;
  A.plural = plural;
  A.reg = reg;
  A.restand = restand;
  A.sumaXifres = sumaXifres;
  A.sumand = sumand;
  A.svgAngle = svgAngle;
  A.svgRectangle = svgRectangle;
  A.svgRectes = svgRectes;
  A.texFactors = texFactors;
})(typeof window !== 'undefined' ? window : global);
