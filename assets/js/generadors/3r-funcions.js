/* ===========================================================================
   Generadors d'ítems propis.

   Aquest fitxer: Estudi d'una funció de 3r: gràfica gran amb preguntes i taules de valors
   per omplir.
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
      sumand = A.sumand;


  /* ======================================= funcions: gràfica i taula (3r) ==
     Dos generadors per a «Estudi d'una funció» de 3r. Substitueixen els
     f10-206a/b/c de `repas`, que descrivien la gràfica amb paraules i la
     dibuixaven a 52 mm amb marques cada dues unitats (vegeu EXCLOSOS a
     `mapa_curricular.py`).

     `svgPla` dibuixa el pla cartesià d'una finestra entera [x0,x1]×[y0,y1]
     (sempre amb l'origen a dins): quadrícula i marca a cada unitat, totes
     numerades. Unitat de 8 mm a paper (7 mm a les taules de valors), igual per a
     totes les variants del generador. */
  var FUN = ['3eso-alg-funcions'];
  var UPX = 22, MARGE = 16;

  /** Signe menys tipogràfic per als textos de l'SVG (fora de KaTeX). */
  function menys(v) { return v < 0 ? '−' + (-v) : String(v); }
  function px(v) { return (Math.round(v * 10) / 10).toFixed(1); }

  function finestra(xs, ys, mx, my) {
    return {
      x0: Math.min(-1, Math.min.apply(null, xs) - mx), x1: Math.max(1, Math.max.apply(null, xs) + mx),
      y0: Math.min(-1, Math.min.apply(null, ys) - my), y1: Math.max(1, Math.max.apply(null, ys) + my)
    };
  }

  /** Transformació de coordenades d'una finestra a píxels de l'SVG. */
  function eixos(w) {
    return {
      X: function (x) { return MARGE + (x - w.x0) * UPX; },
      Y: function (y) { return MARGE + (w.y1 - y) * UPX; }
    };
  }

  /** `mm`: mil·límetres de paper per unitat. */
  function svgPla(w, titol, cos, mm) {
    var T = eixos(w), X = T.X, Y = T.Y;
    var W = (w.x1 - w.x0) * UPX + 2 * MARGE, H = (w.y1 - w.y0) * UPX + 2 * MARGE;
    var s = '<svg class="figura fig-func" viewBox="0 0 ' + W + ' ' + H + '" ' +
      'style="width:' + px(W * mm / UPX) + 'mm" role="img" xmlns="http://www.w3.org/2000/svg">' +
      '<title>' + titol + '</title><g stroke="currentColor" stroke-width="0.6" opacity="0.3">';
    for (var x = w.x0; x <= w.x1; x++) {
      s += '<line x1="' + px(X(x)) + '" y1="' + px(Y(w.y0)) + '" x2="' + px(X(x)) + '" y2="' + px(Y(w.y1)) + '"/>';
    }
    for (var y = w.y0; y <= w.y1; y++) {
      s += '<line x1="' + px(X(w.x0)) + '" y1="' + px(Y(y)) + '" x2="' + px(X(w.x1)) + '" y2="' + px(Y(y)) + '"/>';
    }
    s += '</g><g stroke="currentColor" stroke-width="1.3">' +
      '<line x1="' + px(X(w.x0) - 6) + '" y1="' + px(Y(0)) + '" x2="' + px(X(w.x1) + 8) + '" y2="' + px(Y(0)) + '"/>' +
      '<line x1="' + px(X(0)) + '" y1="' + px(Y(w.y0) + 6) + '" x2="' + px(X(0)) + '" y2="' + px(Y(w.y1) - 8) + '"/>';
    // Una marca a cada unitat dels dos eixos.
    for (x = w.x0; x <= w.x1; x++) {
      if (x) s += '<line x1="' + px(X(x)) + '" y1="' + px(Y(0) - 3) + '" x2="' + px(X(x)) + '" y2="' + px(Y(0) + 3) + '"/>';
    }
    for (y = w.y0; y <= w.y1; y++) {
      if (y) s += '<line x1="' + px(X(0) - 3) + '" y1="' + px(Y(y)) + '" x2="' + px(X(0) + 3) + '" y2="' + px(Y(y)) + '"/>';
    }
    s += '</g>' +
      '<path d="M ' + px(X(w.x1) + 14) + ' ' + px(Y(0)) + ' l -7 -3.5 v 7 z" fill="currentColor"/>' +
      '<path d="M ' + px(X(0)) + ' ' + px(Y(w.y1) - 14) + ' l -3.5 7 h 7 z" fill="currentColor"/>' +
      '<text x="' + px(X(w.x1) + 8) + '" y="' + px(Y(0) + 15) + '" class="fig-etq petita">x</text>' +
      '<text x="' + px(X(0) + 6) + '" y="' + px(Y(w.y1) - 6) + '" class="fig-etq petita">y</text>' +
      // Números amb un halo blanc perquè la quadrícula no s'hi barregi.
      '<g class="fig-etq petita" font-size="9.5" stroke="#fff" stroke-width="3" ' +
      'paint-order="stroke" stroke-linejoin="round">';
    for (x = w.x0; x <= w.x1; x++) {
      if (x) s += '<text x="' + px(X(x)) + '" y="' + px(Y(0) + 13) + '" text-anchor="middle">' + menys(x) + '</text>';
    }
    for (y = w.y0; y <= w.y1; y++) {
      if (y) s += '<text x="' + px(X(0) - 5) + '" y="' + px(Y(y) + 3.5) + '" text-anchor="end">' + menys(y) + '</text>';
    }
    s += '<text x="' + px(X(0) - 4) + '" y="' + px(Y(0) + 12) + '" text-anchor="end">0</text></g>';
    return s + (cos || '') + '</svg>';
  }

  /**
   * Traç d'una funció dins de la finestra. `talls`: abscisses on la funció
   * no existeix (asímptotes), on el traç es parteix. Cada tros acaba amb una
   * fletxa quan surt de la finestra: la gràfica continua.
   */
  function tracaFuncio(w, f, talls) {
    var T = eixos(w), trossos = [], actual = [], pas = 0.02;
    talls = talls || [];
    for (var i = 0; w.x0 + i * pas <= w.x1 + 1e-9; i++) {
      var x = w.x0 + i * pas;
      var prop = talls.some(function (a) { return Math.abs(x - a) < 0.03; });
      var y = prop ? NaN : f(x);
      if (isFinite(y) && y >= w.y0 - 1e-9 && y <= w.y1 + 1e-9) {
        actual.push([T.X(x), T.Y(y)]);
      } else if (actual.length) { trossos.push(actual); actual = []; }
    }
    if (actual.length) trossos.push(actual);
    var fletxa = function (a, b) {
      var dx = b[0] - a[0], dy = b[1] - a[1], n = Math.sqrt(dx * dx + dy * dy) || 1;
      dx /= n; dy /= n;
      var bx = b[0] - 8 * dx, by = b[1] - 8 * dy;
      return '<path d="M ' + px(b[0]) + ' ' + px(b[1]) + ' L ' + px(bx - 3.5 * dy) + ' ' +
        px(by + 3.5 * dx) + ' L ' + px(bx + 3.5 * dy) + ' ' + px(by - 3.5 * dx) + ' z" fill="currentColor"/>';
    };
    return trossos.filter(function (t) { return t.length > 1; }).map(function (t) {
      var d = 'M ' + t.map(function (p) { return px(p[0]) + ' ' + px(p[1]); }).join(' L ');
      /* Un tros sempre s'acaba perquè surt de la finestra (o s'acosta a
         una asímptota): els dos extrems porten fletxa. Mirar si el punt
         tocava la vora fallava als trams costeruts, on entre dues mostres
         la corba avança més de 2 px. */
      var k = Math.min(4, t.length - 1);
      return '<path d="' + d + '" fill="none" stroke="currentColor" stroke-width="2.2" ' +
        'stroke-linejoin="round"/>' +
        fletxa(t[k], t[0]) + fletxa(t[t.length - 1 - k], t[t.length - 1]);
    }).join('');
  }

  /** Un punt marcat; `dalt`: l'etiqueta va a sobre (un màxim) o a sota.
      Damunt de l'eix y, l'etiqueta va a la dreta per no tapar-ne els números. */
  function puntMarcat(w, x, y, etiqueta, dalt) {
    var T = eixos(w), cx = T.X(x), cy = T.Y(y);
    return '<circle cx="' + px(cx) + '" cy="' + px(cy) + '" r="3.4" fill="currentColor"/>' +
      (etiqueta ? '<text x="' + px(x ? cx : cx + 6) + '" y="' + px(dalt ? cy - 8 : cy + 17) + '" ' +
        'text-anchor="' + (x ? 'middle' : 'start') + '" ' +
        'class="fig-etq petita" font-size="11" font-weight="700" stroke="#fff" stroke-width="3.5" ' +
        'paint-order="stroke" stroke-linejoin="round">' + etiqueta + '</text>' : '');
  }

  function punt(nom, x, y) { return nom + '(' + menys(x) + ', ' + menys(y) + ')'; }
  function puntTex(nom, x, y) { return nom + '(' + x + ',\\ ' + y + ')'; }

  reg({
    id: 'fun-estudi-grafica', figuraCal: true, capCal: true, sabers: FUN, nivell: 2,
    cap: 'Fes l\'estudi de la funció representada: domini, recorregut, intervals de creixement ' +
         'i de decreixement, i màxims i mínims.',
    fn: function (r) {
      var tipus = r.tria(['amunt', 'avall', 'cub+', 'cub-']), w, f, cos, resposta, passos;
      if (tipus === 'amunt' || tipus === 'avall') {
        /* Paràbola y = ±(x-h)² + k: el vèrtex és l'extrem absolut. */
        var s = tipus === 'amunt' ? 1 : -1, h = r.entre(-2, 2),
            k = s > 0 ? r.entre(-4, 1) : r.entre(-1, 4);
        f = function (x) { return s * (x - h) * (x - h) + k; };
        w = finestra([h - 4, h + 4], s > 0 ? [k - 2, k + 6] : [k - 6, k + 2], 0, 0);
        cos = tracaFuncio(w, f) + puntMarcat(w, h, k, punt('A', h, k), s < 0);
        var rec = s > 0 ? '[' + k + ',\\ +\\infty)' : '(-\\infty,\\ ' + k + ']';
        var ab = s > 0 ? 'decreixent' : 'creixent', de = s > 0 ? 'creixent' : 'decreixent';
        var ext = s > 0 ? 'mínim' : 'màxim';
        resposta = 'Domini: $\\mathbb{R}$. Recorregut: $' + rec + '$. És ' + ab + ' a $(-\\infty,\\ ' + h +
          ')$ i ' + de + ' a $(' + h + ',\\ +\\infty)$. Té un ' + ext + ' (absolut) a $' + puntTex('A', h, k) +
          '$ i cap ' + (s > 0 ? 'màxim' : 'mínim') + '.';
        passos = [
          'La gràfica continua sense límit cap a l\'esquerra i cap a la dreta: domini $\\mathbb{R}$.',
          'El punt ' + (s > 0 ? 'més baix' : 'més alt') + ' és $A$, amb $y=' + k + '$, i cap ' +
            (s > 0 ? 'amunt' : 'avall') + ' no té límit: recorregut $' + rec + '$.',
          'Fins a $x=' + h + '$ ' + (s > 0 ? 'baixa' : 'puja') + ' i després ' + (s > 0 ? 'puja' : 'baixa') +
            ': ' + ab + ' a $(-\\infty,\\ ' + h + ')$ i ' + de + ' a $(' + h + ',\\ +\\infty)$.',
          'A $' + puntTex('A', h, k) + '$ passa de ' + ab + ' a ' + de + ': és un ' + ext +
            ', i absolut, perquè cap altre punt ' + (s > 0 ? 'és més avall' : 'és més amunt') + '.'
        ];
      } else {
        /* Cúbica amb els extrems als punts (p, yp) i (q, yq), p < q. Amb
           f'(x) = c(x-p)(x-q) i c = 6·D/(q-p)³ els dos valors són enters. */
        var sg = tipus === 'cub+' ? 1 : -1, p = r.entre(-2, 1), q = p + r.entre(2, 3),
            D = r.entre(2, 4), y1 = r.entre(-1, 3) * sg, y2 = y1 - sg * D;
        var c = 6 * D / Math.pow(q - p, 3);
        f = function (x) {
          return y1 + sg * c * ((x * x * x - p * p * p) / 3 - (p + q) * (x * x - p * p) / 2 + p * q * (x - p));
        };
        w = finestra([p - 2, q + 2], [Math.min(y1, y2) - 2, Math.max(y1, y2) + 2], 0, 0);
        cos = tracaFuncio(w, f) + puntMarcat(w, p, y1, punt('A', p, y1), sg > 0) +
              puntMarcat(w, q, y2, punt('B', q, y2), sg < 0);
        var c1 = sg > 0 ? 'creixent' : 'decreixent', c2 = sg > 0 ? 'decreixent' : 'creixent';
        var eA = sg > 0 ? 'màxim' : 'mínim', eB = sg > 0 ? 'mínim' : 'màxim';
        resposta = 'Domini: $\\mathbb{R}$. Recorregut: $\\mathbb{R}$. És ' + c1 + ' a $(-\\infty,\\ ' + p +
          ') \\cup (' + q + ',\\ +\\infty)$ i ' + c2 + ' a $(' + p + ',\\ ' + q + ')$. Té un ' + eA +
          ' relatiu a $' + puntTex('A', p, y1) + '$ i un ' + eB + ' relatiu a $' + puntTex('B', q, y2) + '$.';
        passos = [
          'La gràfica continua sense límit cap als dos costats: domini $\\mathbb{R}$.',
          'Cap a un costat ' + (sg > 0 ? 'baixa' : 'puja') + ' sense límit i cap a l\'altre ' +
            (sg > 0 ? 'puja' : 'baixa') + ' sense límit: recorregut $\\mathbb{R}$.',
          'És ' + c1 + ' fins a $x=' + p + '$, ' + c2 + ' entre $x=' + p + '$ i $x=' + q + '$, i ' + c1 +
            ' a partir de $x=' + q + '$.',
          '$A$ és un ' + eA + ' i $B$ un ' + eB + ', tots dos relatius: la gràfica ' +
            (sg > 0 ? 'puja per sobre de $A$ i baixa per sota de $B$' : 'baixa per sota de $A$ i puja per sobre de $B$') +
            ' més enllà.'
        ];
      }
      return { enunciat: '', figura: svgPla(w, 'Gràfica d\'una funció al pla cartesià.', cos, 8),
               resposta: resposta, passos: passos };
    }
  });

  /** Polinomi en x a partir dels coeficients [a_n, …, a_0], en LaTeX. */
  function polinomiTex(cf) {
    var n = cf.length - 1, s = '';
    cf.forEach(function (a, i) {
      var e = n - i;
      if (!a) return;
      var abs = Math.abs(a), m = (abs === 1 && e) ? '' : String(abs);
      var t = m + (e ? 'x' + (e > 1 ? '^' + e : '') : '');
      s += s ? (a < 0 ? ' - ' : ' + ') + t : (a < 0 ? '-' : '') + t;
    });
    return s || '0';
  }

  /* Taula de valors i gràfica aproximada. Dos generadors amb el mateix cos:
     polinòmiques (nivell 1) i racionals (nivell 2: la fracció de l'enunciat
     puja un nivell al mesurador, i a més s'ha de veure que hi ha dues
     branques). */
  var CAP_TAULA = 'Completa la taula de valors i fes la gràfica aproximada de la funció: ' +
                  'marca els punts i uneix-los amb una corba.';

  function taulaGrafica(r, tipus) {
      var xs, f, tex, talls = [], nota = '';
      if (tipus === 'lineal') {
        var m = r.tria([-2, -1, 1, 2]), b = r.entre(-2, 2);
        xs = [-2, -1, 0, 1, 2]; f = function (x) { return m * x + b; };
        tex = polinomiTex([m, b]);
      } else if (tipus === 'parabola') {
        var h = r.entre(-1, 1), k = r.entre(-4, -1);
        xs = [-3, -2, -1, 0, 1, 2, 3].map(function (x) { return x + h; });
        f = function (x) { return x * x - 2 * h * x + h * h + k; };
        tex = polinomiTex([1, -2 * h, h * h + k]);
      } else if (tipus === 'parabola-') {
        var c0 = r.entre(2, 5);
        xs = [-3, -2, -1, 0, 1, 2, 3]; f = function (x) { return -x * x + c0; };
        tex = polinomiTex([-1, 0, c0]);
      } else if (tipus === 'cubica') {
        var sg = r.tria([1, -1]), d = r.entre(-1, 1);
        xs = [-2, -1, 0, 1, 2]; f = function (x) { return sg * (x * x * x - 3 * x) + d; };
        tex = polinomiTex([sg, 0, -3 * sg, d]);
      } else if (tipus === 'inversa') {
        var kk = r.tria([4, 6, -4, -6]);
        xs = (Math.abs(kk) === 4 ? [-4, -2, -1, 1, 2, 4] : [-6, -3, -2, -1, 1, 2, 3, 6]);
        f = function (x) { return kk / x; };
        tex = (kk < 0 ? '-' : '') + '\\dfrac{' + Math.abs(kk) + '}{x}'; talls = [0];
        nota = 'A $x=0$ la funció no existeix: els punts de cada costat s\'uneixen per separat, ' +
               'amb dues branques que s\'acosten als eixos sense tocar-los.';
      } else {
        var a = r.tria([-2, -1, 1, 2]), k4 = r.tria([4, -4]);
        xs = [-4, -2, -1, 1, 2, 4].map(function (t) { return t + a; });
        f = function (x) { return k4 / (x - a); };
        tex = (k4 < 0 ? '-' : '') + '\\dfrac{4}{x ' + sumand(-a) + '}'; talls = [a];
        nota = 'A $x=' + a + '$ el denominador val $0$ i la funció no existeix: els punts de cada ' +
               'costat s\'uneixen per separat, en dues branques que no creuen la recta $x=' + a + '$.';
      }
      var ys = xs.map(function (x) { return Math.round(f(x)); });
      var w = finestra(xs, ys, 1, 1);
      var fila = function (cel) { return cel.map(function (c) { return '<td>' + c + '</td>'; }).join(''); };
      var taula = function (plena) {
        return '<table class="dades' + (plena ? '' : ' omplir') + '"><tr><th>$x$</th>' +
          fila(xs.map(function (x) { return '$' + x + '$'; })) + '</tr><tr><th>$f(x)$</th>' +
          fila(xs.map(function (x, i) { return plena ? '$' + ys[i] + '$' : ''; })) + '</tr></table>';
      };
      var asimp = talls.map(function (a) {
        var T = eixos(w);
        return '<line x1="' + px(T.X(a)) + '" y1="' + px(T.Y(w.y0)) + '" x2="' + px(T.X(a)) + '" y2="' +
          px(T.Y(w.y1)) + '" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3"/>';
      }).join('');
      var punts = xs.map(function (x, i) { return puntMarcat(w, x, ys[i], '', false); }).join('');
      var grafica = svgPla(w, 'Gràfica de f(x) amb els punts de la taula.',
                           asimp + tracaFuncio(w, f, talls) + punts, 7);
      var calcul = xs.slice(0, 3).map(function (x, i) {
        return 'f(' + x + ')=' + ys[i];
      }).join(',\\ ');
      return {
        enunciat: '$f(x)=' + tex + '$' + taula(false),
        figura: svgPla(w, 'Pla cartesià buit per dibuixar-hi la gràfica.', '', 7),
        /* Sense `xmlns` (dins d'HTML no cal): el «2000» de l'adreça és el
           nombre més gros de la resposta i el mesurador de nivell s'hi fixa. */
        resposta: taula(true) + '<div class="figura-cont">' +
                  grafica.replace(' xmlns="http://www.w3.org/2000/svg"', '') + '</div>',
        passos: [
          'Se substitueix cada valor de $x$ a la fórmula: $' + calcul + '$, i així amb tots.',
          'Cada columna de la taula és un punt $(x,\\ f(x))$ del pla: se\'n marquen ' + xs.length + '.',
          nota || 'S\'uneixen els punts en ordre amb una corba suau (sense angles), que continua pels dos extrems.'
        ]
      };
  }

  reg({
    id: 'fun-taula-polinomi', tipus: 'llista', figuraCal: true, capCal: true, sabers: FUN, nivell: 1,
    cap: CAP_TAULA,
    fn: function (r) { return taulaGrafica(r, r.tria(['lineal', 'parabola', 'parabola-', 'cubica'])); }
  });

  reg({
    id: 'fun-taula-racional', tipus: 'llista', figuraCal: true, capCal: true, sabers: FUN, nivell: 2,
    cap: CAP_TAULA,
    fn: function (r) { return taulaGrafica(r, r.tria(['inversa', 'inversa-despl'])); }
  });

  /* Per als generadors de 3r de fitxers posteriors (3r-nuclears.js). */
  A.svgPla = svgPla;
  A.tracaFuncio = tracaFuncio;
  A.puntMarcat = puntMarcat;
  A.finestra = finestra;
  A.polinomiTex = polinomiTex;
})(typeof window !== 'undefined' ? window : global);
