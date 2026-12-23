# -*- coding: utf-8 -*-
"""
Mapa curricular de 1r a 4t d'ESO (4t: Matemàtiques A i B) -> fonts de material.

Font de veritat de l'estructura: "Repartiment de continguts ESO 2025-26"
(Departament de Matemàtiques). Els títols dels sentits i dels sabers, i les
hores, són literals d'aquell document: si el departament el canvia, cal
canviar aquest fitxer i prou.

Cada saber declara d'on surten les preguntes:

    repas:  [(full, bloc, [exercicis] | None)]   None = tot el bloc
    llibre: [(curs, unitat, [activitats] | None)]
    bogdan: [nom-de-fitxer-sense-extensio]

'repas' alimenta l'examen. 'llibre' i 'bogdan' són referències per al
professor (unitats i activitats d'on surt cada saber): no generen preguntes.

PER_REPASSAR (al final) diu, per a cada saber, quines activitats del llibre
són les millors per repassar-lo. Surten al full de correcció («Per repassar:
3r, 5.5, Equacions de 1r grau»). Si el llibre es renumera, s'ha de repassar:
`tools/tests.js` falla si alguna activitat ja no existeix.
"""

SENTITS = {
    "lectora":  "Millora de la comprensió lectora",
    "numeric":  "Sentit numèric",
    "espacial": "Sentit espacial",
    "mesura":   "Sentit de la mesura",
    "algebraic": "Sentit algebraic",
    "estocastic": "Sentit estocàstic",
}

# ---------------------------------------------------------------- 1r d'ESO
SABERS_1ESO = [
    dict(id="1eso-lec", sentit="lectora", titol="Comprensió lectora matemàtica", hores=12,
         detall="Vocabulari específic. Obtenció d'informació en textos d'àmbit "
                "matemàtic. Expressió algebraica de patrons. Resolució de problemes "
                "a partir d'un context.",
         repas=[], llibre=[], bogdan=[]),

    dict(id="1eso-num-naturals", sentit="numeric", titol="Nombres naturals", hores=9,
         detall="Ordre. Sistemes de numeració. Potències de base i exponent naturals. "
                "Jerarquia de les operacions. Operacions combinades.",
         repas=[(2, "basiques", [35]), (2, "verifica", [43])],
         llibre=[("1eso", 1, None)], bogdan=[]),

    dict(id="1eso-num-divisibilitat", sentit="numeric", titol="Divisibilitat", hores=9,
         detall="Múltiples i divisors. Criteris de divisibilitat. Nombres primers i "
                "compostos. Factorització. MCD i mcm.",
         repas=[(1, "divisibilitat", None)],
         llibre=[("1eso", 2, None)], bogdan=[]),

    dict(id="1eso-num-decimals", sentit="numeric", titol="Nombres decimals", hores=3,
         detall="Representació a la recta. Ordre. Operacions. Aproximació per "
                "truncament i per arrodoniment.",
         repas=[(1, "decimals", [26])],
         llibre=[("1eso", 5, [1, 2, 3])], bogdan=[]),

    dict(id="1eso-num-fraccions", sentit="numeric", titol="Fraccions", hores=9,
         detall="Fracció pròpia i impròpia. Equivalents. Simplificació i fracció "
                "irreductible. Comparació. Suma i resta amb mateix denominador. "
                "Fracció d'un nombre.",
         repas=[(1, "fraccions", [18, 19, 20, 22])],
         llibre=[("1eso", 3, [1, 2, 6, 7]), ("1eso", 4, [2, 3, 4])], bogdan=[]),

    dict(id="1eso-num-fracdec", sentit="numeric", titol="Fraccions i decimals", hores=3,
         detall="Expressar una fracció com a nombre decimal i, donat un decimal, "
                "expressar-lo com una fracció.",
         repas=[(1, "decimals", [27])],
         llibre=[("1eso", 5, [4])], bogdan=["nombres-reals"]),

    dict(id="1eso-num-arrel", sentit="numeric", titol="Arrel quadrada", hores=3,
         detall="Quadrats perfectes. Arrel quadrada exacta i no exacta.",
         repas=[],
         llibre=[("1eso", 5, [5])], bogdan=["nombres-reals"]),

    dict(id="1eso-esp-elements", sentit="espacial", titol="Elements geomètrics al pla", hores=3,
         detall="Punt, segment, recta, semirecta, circumferència, angle. Rectes "
                "secants, paral·leles i perpendiculars. Vocabulari de la circumferència.",
         repas=[],
         llibre=[("1eso", 6, [1, 2])], bogdan=["geometria"]),

    dict(id="1eso-esp-angles", sentit="espacial", titol="Angles", hores=3,
         detall="Angles entre dues rectes secants. Angles convexos i còncaus. Mesura "
                "amb el transportador. Complementaris i suplementaris.",
         repas=[(7, "triangles", [119])],
         llibre=[("1eso", 6, [3])], bogdan=["geometria"]),

    dict(id="1eso-esp-poligons", sentit="espacial", titol="Polígons", hores=3,
         detall="Vèrtex, costat, diagonal, angle intern. Triangle, quadrilàter, "
                "pentàgon, hexàgon. Polígon regular.",
         repas=[(7, "triangles", [127])],
         llibre=[("1eso", 6, [4])], bogdan=["geometria"]),

    dict(id="1eso-esp-triangles", sentit="espacial", titol="Triangles", hores=4,
         detall="Condició per construir un triangle. Suma dels tres angles. "
                "Classificació segons angles i costats.",
         repas=[(7, "triangles", [119, 120, 122])],
         llibre=[("1eso", 6, [5])], bogdan=["geometria"]),

    dict(id="1eso-mes-magnituds", sentit="mesura", titol="Magnituds i unitats", hores=2,
         detall="Mesures de longitud, massa i capacitat. Mesures de superfície.",
         repas=[],
         llibre=[("1eso", 7, [1, 2, 3])], bogdan=[]),

    dict(id="1eso-mes-escala", sentit="mesura", titol="Escala", hores=2,
         detall="Escales en un plànol i en un mapa. Tria adequada de l'escala.",
         repas=[(8, "escales", None), (8, "escales_calcul", [285, 286, 287, 288])],
         llibre=[("1eso", 7, [4])], bogdan=["semblanca"]),

    dict(id="1eso-mes-perimetres", sentit="mesura", titol="Càlcul de perímetres", hores=6,
         detall="Perímetre del quadrat, del rectangle i del polígon regular. "
                "Perímetre de la circumferència.",
         repas=[(7, "triangles", [126])],
         llibre=[("1eso", 7, [5, 6])], bogdan=["geometria"]),

    dict(id="1eso-mes-arees", sentit="mesura", titol="Càlcul d'àrees", hores=6,
         detall="Visualització d'un metre quadrat. Àrea del quadrat, rectangle i "
                "triangle. Àrea del cercle. Àrea de figures descomponibles.",
         repas=[(7, "arees_poli", [140, 141, 143, 144, 145])],
         llibre=[("1eso", 7, [7, 8]), ("1eso", 3, [4, 5, 8, 9])], bogdan=["geometria"]),

    dict(id="1eso-mes-angles", sentit="mesura", titol="Angles (mesura i càlcul)", hores=12,
         detall="Càlcul d'angles amb el transportador. Classificació. Angles "
                "complementaris, de triangles i de quadrilàters.",
         repas=[(7, "triangles", [119])],
         llibre=[("1eso", 6, [3, 5])], bogdan=["geometria"]),

    dict(id="1eso-alg-llenguatge", sentit="algebraic", titol="Llenguatge algebraic", hores=3,
         detall="Traduir al llenguatge algebraic un enunciat (edat d'aquí 5 anys, "
                "perímetre d'un quadrat de costat x, etc.).",
         repas=[],
         llibre=[("1eso", 8, [3])], bogdan=["algebra"]),

    dict(id="1eso-alg-grafics", sentit="algebraic", titol="Gràfics i taules", hores=3,
         detall="Interpretació de gràfics i taules. Buidat de dades i deducció de "
                "patrons a partir d'informació gràfica o de taules.",
         repas=[(11, "frequencies", [220, 226]), (11, "grafics", [227, 230, 231])],
         llibre=[("1eso", 8, [5])], bogdan=[]),
]

# ---------------------------------------------------------------- 2n d'ESO
SABERS_2ESO = [
    dict(id="2eso-lec", sentit="lectora", titol="Comprensió lectora matemàtica", hores=9,
         detall="Vocabulari específic. Obtenció d'informació en textos d'àmbit "
                "matemàtic. Expressió algebraica de patrons. Resolució de problemes "
                "a partir d'un context.",
         repas=[], llibre=[], bogdan=[]),

    dict(id="2eso-num-divisibilitat", sentit="numeric", titol="Divisibilitat", hores=4,
         detall="Múltiples i divisors. Nombres primers i compostos. Màxim comú "
                "divisor. Mínim comú múltiple.",
         repas=[(1, "divisibilitat", None)],
         llibre=[("2eso", 1, [3, 4])], bogdan=[]),

    dict(id="2eso-num-fraccions", sentit="numeric", titol="Fraccions", hores=4,
         detall="Representació. Fracció d'un nombre. Equivalents i reducció a comú "
                "denominador. Les quatre operacions.",
         repas=[(1, "fraccions", None)],
         llibre=[("2eso", 1, [8, 9])], bogdan=["nombres-reals"]),

    dict(id="2eso-num-percentatges", sentit="numeric", titol="Percentatges", hores=4,
         detall="Relació entre fracció, decimal i percentatge. Representació gràfica. "
                "Percentatges menors i majors que 100 %.",
         repas=[(6, "percentatges", None), (6, "factor_multiplicador", [275, 276, 278])],
         llibre=[("2eso", 2, [3])], bogdan=[]),

    dict(id="2eso-num-enters", sentit="numeric", titol="Nombres enters", hores=9,
         detall="Representació a la recta. Oposat i valor absolut. Ordre. Suma, "
                "resta, multiplicació i divisió d'enters.",
         repas=[(1, "enters", None)],
         llibre=[("2eso", 1, [2, 5, 6, 7])], bogdan=["nombres-reals"]),

    dict(id="2eso-num-potencies", sentit="numeric", titol="Potències", hores=3,
         detall="Potències de base natural, entera i racional amb exponent natural.",
         repas=[(2, "basiques", None), (2, "verifica", [42, 43])],
         llibre=[("2eso", 1, [10])], bogdan=["nombres-reals"]),

    dict(id="2eso-esp-vocabulari", sentit="espacial", titol="Vocabulari geomètric", hores=2,
         detall="Vocabulari al pla i a l'espai: vèrtex, aresta, cara, poliedre, cos "
                "de revolució.",
         repas=[],
         llibre=[("2eso", 5, [1, 7])], bogdan=["geometria"]),

    dict(id="2eso-esp-poligons", sentit="espacial", titol="Polígons", hores=4,
         detall="Triangles: classificació segons angles i costats. Quadrilàters: "
                "paral·lelogram, rombe, rectangle, quadrat, trapezi. Polígons "
                "convexos, còncaus i regulars.",
         repas=[(7, "triangles", [120, 122, 127])],
         llibre=[("2eso", 5, [2])], bogdan=["geometria"]),

    dict(id="2eso-esp-triangles", sentit="espacial", titol="Triangles i teorema de Pitàgores", hores=6,
         detall="Altures i peu d'altura. Triangle rectangle: catets i hipotenusa. "
                "Teorema de Pitàgores. Resolució de triangles rectangles i de "
                "problemes.",
         repas=[(7, "triangles", [121, 123, 124, 125, 128, 129]),
                (7, "arees_pit", None),
                (7, "problemes", [146, 147, 148, 149, 150, 151])],
         llibre=[("2eso", 5, [4, 6])], bogdan=["geometria", "semblanca"]),

    dict(id="2eso-esp-circumferencia", sentit="espacial", titol="Circumferència i cercle", hores=3,
         detall="Radi, diàmetre, arc. Circumferència i polígon regular inscrit.",
         repas=[(7, "triangles", [129]), (7, "arees_poli", [144])],
         llibre=[("2eso", 5, [6])], bogdan=["geometria"]),

    dict(id="2eso-esp-poliedres", sentit="espacial", titol="Poliedres", hores=3,
         detall="Desenvolupament pla. Fórmula d'Euler. Poliedres regulars: tetraedre, "
                "cub, octaedre, dodecaedre, icosaedre.",
         repas=[(9, "prismes", None), (9, "piramides", None)],
         llibre=[("2eso", 5, [7, 8])], bogdan=["geometria"]),

    dict(id="2eso-esp-revolucio", sentit="espacial", titol="Cossos de revolució", hores=3,
         detall="Cilindre, con i esfera. Base, altura i generatriu. Desenvolupament pla.",
         repas=[(9, "cossos_rodons", None)],
         llibre=[("2eso", 5, [9])], bogdan=["geometria"]),

    dict(id="2eso-mes-arees", sentit="mesura", titol="Perímetres i àrees al pla", hores=4,
         detall="Perímetre d'un polígon i d'una circumferència. Àrea del quadrat, "
                "rectangle, triangle, rombe, paral·lelogram, trapezi i cercle.",
         repas=[(7, "arees_poli", None), (7, "triangles", [126])],
         llibre=[("2eso", 5, [2])], bogdan=["geometria"]),

    dict(id="2eso-mes-volums", sentit="mesura", titol="Àrees i volums a l'espai", hores=2,
         detall="Construcció d'un metre cúbic. Àrea de les cares i volum del cub, "
                "ortoedre, piràmide, cilindre i con.",
         repas=[(9, "volums_aplicacions", None)],
         llibre=[("2eso", 5, [10, 13])], bogdan=["geometria"]),

    dict(id="2eso-alg-placartesia", sentit="algebraic", titol="El pla cartesià", hores=3,
         detall="Coordenades d'un punt, eixos, origen. Representació de punts als "
                "quatre quadrants.",
         repas=[(10, "concepte_funcio", [201, 202, 203])],
         llibre=[("2eso", 3, [1, 2])], bogdan=["funcions"]),

    dict(id="2eso-alg-proporcionalitat", sentit="algebraic", titol="Proporcionalitat", hores=3,
         detall="Magnituds directament proporcionals. Funció lineal y=mx. "
                "Representació gràfica.",
         repas=[(6, "directa_inversa", None), (10, "funcions_lineals", [207, 208])],
         llibre=[("2eso", 2, [1, 2]), ("2eso", 3, [3])], bogdan=["funcions"]),

    dict(id="2eso-alg-llenguatge", sentit="algebraic", titol="Llenguatge algebraic", hores=3,
         detall="Patrons geomètrics. Traducció d'un enunciat. Vocabulari: equació, "
                "identitat, grau, membres, termes, incògnita. Solució i comprovació.",
         repas=[(5, "problemes", [93, 94, 97, 98])],
         llibre=[("2eso", 4, [2, 3])], bogdan=["algebra"]),

    dict(id="2eso-alg-equacions", sentit="algebraic", titol="Equació de 1r grau", hores=9,
         detall="ax=b; ax+b=c. Resolució agrupant termes i aplicant la propietat "
                "distributiva. Resolució d'un enunciat plantejant una equació.",
         repas=[(5, "primer_grau", None), (5, "problemes", [91, 92, 99, 100])],
         llibre=[("2eso", 4, None)], bogdan=["equacions-1r2n-grau"]),

    dict(id="2eso-est-variables", sentit="estocastic", titol="Variables estadístiques", hores=6,
         detall="Població i mostra. Variables quantitatives i qualitatives, discretes "
                "i contínues. Taula de freqüències. Gràfic de barres i diagrama de "
                "sectors.",
         repas=[(11, "variables", None), (11, "frequencies", None), (11, "grafics", None)],
         llibre=[("2eso", 6, [1, 2, 4])], bogdan=[]),

    dict(id="2eso-est-centralitzacio", sentit="estocastic", titol="Mesures de centralització", hores=3,
         detall="La mediana i els quartils. La mitjana aritmètica. La mitjana "
                "aritmètica ponderada.",
         repas=[(11, "centralitzacio", [260, 261, 262, 263, 265, 267])],
         llibre=[("2eso", 6, [3])], bogdan=[]),
]

# ---------------------------------------------------------------- 3r d'ESO
SABERS_3ESO = [
    dict(id="3eso-lec", sentit="lectora", titol="Comprensió lectora matemàtica", hores=12,
         detall="Vocabulari específic. Obtenció d'informació en textos d'àmbit "
                "matemàtic. Expressió algebraica de patrons. Resolució de problemes "
                "a partir d'un context.",
         repas=[], llibre=[], bogdan=[]),

    dict(id="3eso-num-enters", sentit="numeric", titol="Nombres enters i potències", hores=6,
         detall="Operacions combinades amb nombres enters. Potència de base entera i "
                "exponent natural. Potència amb exponent negatiu i amb exponent zero.",
         repas=[(1, "enters", None), (2, "basiques", None),
                (2, "negatiu", None), (2, "combinades", None)],
         llibre=[("3eso", 1, [1, 2, 3])], bogdan=["nombres-reals"]),

    dict(id="3eso-num-cientifica", sentit="numeric", titol="Notació científica", hores=3,
         detall="Potències de base 10 amb exponent positiu o negatiu. Aproximar "
                "nombres i expressar-los en notació científica. Multiplicar i dividir "
                "en notació científica.",
         repas=[],
         llibre=[("3eso", 1, [4, 5])], bogdan=["nombres-reals"]),

    dict(id="3eso-esp-semblanca", sentit="espacial", titol="Semblança i teorema de Tales", hores=6,
         detall="Teorema de Tales. Triangles en posició de Tales. Triangles semblants. "
                "Resolució de problemes emprant semblança. Figures semblants i raó de "
                "semblança.",
         repas=[(8, "tales", None), (8, "semblanca", None), (8, "aplicacions", None)],
         llibre=[("3eso", 3, [1, 2, 3])], bogdan=["semblanca"]),

    dict(id="3eso-esp-moviments", sentit="espacial", titol="Moviments al pla", hores=9,
         detall="Mòdul, direcció i sentit d'un vector lliure. Coordenades d'un vector. "
                "Translació, gir, simetria axial i simetria central.",
         repas=[],
         llibre=[("3eso", 4, None)], bogdan=["vectors"]),

    dict(id="3eso-mes-semblanca", sentit="mesura", titol="Perímetres i àrees de figures semblants", hores=3,
         detall="Càlcul de perímetres i àrees de figures semblants. Raó entre "
                "perímetres i raó entre àrees de figures semblants.",
         repas=[(8, "semblanca_arees", None)],
         llibre=[("3eso", 3, [4, 5])], bogdan=["semblanca"]),

    dict(id="3eso-alg-lineal", sentit="algebraic", titol="Funció lineal i funció afí", hores=6,
         detall="Representació de y=mx i y=mx+n. Pendent i ordenada a l'origen. "
                "Rectes paral·leles. Equació de la recta per dos punts o per pendent "
                "i un punt.",
         repas=[(10, "funcions_lineals", None), (10, "rectes_produccio", None)],
         llibre=[("3eso", 6, [3, 4, 5])], bogdan=["funcions"]),

    dict(id="3eso-alg-llenguatge", sentit="algebraic", titol="Llenguatge algebraic", hores=2,
         detall="Traducció al llenguatge algebraic d'un enunciat. Vocabulari: equació, "
                "identitat, grau, membres, termes, incògnita, aïllar. Comprovar la solució.",
         repas=[(5, "problemes", None)],
         llibre=[("3eso", 5, [1, 2])], bogdan=["algebra"]),

    dict(id="3eso-alg-equacions", sentit="algebraic", titol="Equació de 1r grau", hores=8,
         detall="ax+b=c. Resolució agrupant termes, aplicant la propietat distributiva "
                "i manipulant denominadors.",
         repas=[(5, "primer_grau", None)],
         llibre=[("3eso", 5, [5, 6])], bogdan=["equacions-1r2n-grau"]),

    dict(id="3eso-alg-sistemes", sentit="algebraic", titol="Sistemes d'equacions de 1r grau", hores=8,
         detall="Resolució gràfica. Nombre de solucions i punts en comú de dues rectes. "
                "Mètode de substitució.",
         repas=[(5, "sistemes", None)],
         llibre=[("3eso", 5, [7, 8, 9])], bogdan=["sistemes-2x2"]),

    dict(id="3eso-alg-funcions", sentit="algebraic", titol="Estudi d'una funció", hores=12,
         detall="Definició de funció i exemples de no funció. Variable independent i "
                "dependent. Text, taula, gràfica i fórmula. Domini. Creixement i "
                "decreixement. Màxims i mínims. Punts de tall amb els eixos.",
         repas=[(10, "concepte_funcio", None)],
         llibre=[("3eso", 6, [1, 2, 6, 7])], bogdan=["funcions"]),

    dict(id="3eso-est-aleatoris", sentit="estocastic", titol="Experiments aleatoris", hores=15,
         detall="Espai mostral. Esdeveniment elemental, segur, impossible i contrari. "
                "Diagrames de Venn. Taules i diagrames d'arbre. Probabilitat d'un "
                "esdeveniment. Regla de Laplace.",
         repas=[(12, "espais_mostrals", None), (12, "combinatoria", None),
                (12, "laplace", None), (12, "esdeveniments", None)],
         llibre=[("3eso", 2, None)], bogdan=[]),
]

# ------------------------------------------------- 4t d'ESO · Aplicades (A)
# Sabers del «Repartiment de continguts» de 4t, MENYS el que Aplicades no fa:
# trigonometria (sentit de la mesura sencer), logaritmes i funció logarítmica,
# i la variància i la desviació típica (a la via A, dispersió = recorregut i
# desviació mitjana). Les hores són les del document. El llibre de referència
# és `4eso-apl` (UD1–UD11); les unitats són les de l'índex d'aquell llibre.
SABERS_4ESO_APL = [
    dict(id="4eso-apl-lec", sentit="lectora", titol="Comprensió lectora matemàtica", hores=16,
         detall="Vocabulari específic. Obtenció d'informació en textos d'àmbit "
                "matemàtic. Expressió algebraica de patrons. Resolució de problemes "
                "a partir d'un context.",
         repas=[], llibre=[], bogdan=[]),

    dict(id="4eso-apl-num-reals", sentit="numeric", titol="El conjunt dels nombres reals", hores=8,
         detall="Naturals, enters, racionals i irracionals. Infinitud de decimals entre "
                "dos nombres. Fracció, decimal i percentatge. Exponent negatiu, zero i "
                "racional. Nombres que no són reals: x²=k, k<0.",
         repas=[(2, "negatiu", None), (2, "verifica", None)],
         llibre=[("4eso-apl", 1, None)], bogdan=["nombres-reals"]),

    dict(id="4eso-apl-num-percentatge", sentit="numeric", titol="Percentatge", hores=12,
         detall="Diagrama de sectors. Mitjana aritmètica ponderada. Augments i "
                "disminucions percentuals. IVA. Interès en un crèdit.",
         repas=[(6, "percentatges", None), (6, "factor_multiplicador", None),
                (6, "aplicacions_percentatge", None), (6, "encadenats", None)],
         llibre=[("4eso-apl", 2, None)], bogdan=[]),

    dict(id="4eso-apl-esp-repas", sentit="espacial", titol="Repàs previ: Pitàgores i semblança", hores=4,
         detall="Circumferència, radi i angle central. Triangle rectangle i teorema de "
                "Pitàgores. Triangles semblants. Signe de les coordenades segons el quadrant.",
         repas=[(7, "triangles", None), (8, "semblanca", None)],
         llibre=[("4eso-apl", 4, None)], bogdan=["geometria", "semblanca"]),

    dict(id="4eso-apl-alg-llenguatge", sentit="algebraic", titol="Llenguatge algebraic i identitats", hores=8,
         detall="Expressar relacions o patrons de taules i gràfics. Identitats notables, "
                "de forma gràfica i manipulant algebraicament.",
         repas=[(3, "termes", None), (4, "notables", None), (4, "factor_comu", None)],
         llibre=[("4eso-apl", 11, None)], bogdan=["algebra", "polinomis"]),

    dict(id="4eso-apl-alg-equacio2", sentit="algebraic", titol="Equació de 2n grau", hores=8,
         detall="x²=k; (x-a)²=k; (ax-b)(cx-d)=0. Nombre de solucions. Equació completa "
                "i discriminant.",
         repas=[(5, "formula_general", None), (5, "factoritzacio", None)],
         llibre=[("4eso-apl", 5, None)], bogdan=["equacions-1r2n-grau"]),

    # No és al Repartiment 2025-26 de 4t; el Decret 175/2022 hi posa les
    # inequacions lineals i el departament ha decidit afegir-les a 4t. Les
    # hores no surten del Repartiment: són una estimació (4).
    dict(id="4eso-apl-alg-inequacions", sentit="algebraic", titol="Inequacions de 1r grau", hores=4,
         detall="Inequacions de 1r grau amb una incògnita. Solució en forma de desigualtat "
                "i d'interval. Problemes que porten a una inequació.",
         repas=[], llibre=[("4eso-apl", 10, None)], bogdan=[]),

    dict(id="4eso-apl-alg-quadratica", sentit="algebraic", titol="Funció quadràtica", hores=8,
         detall="y=ax²; y=ax²+c. Punts de tall amb els eixos de y=ax²+bx+c. Vocabulari "
                "de la paràbola. Coordenades del vèrtex.",
         repas=[(10, "funcions_quadratiques", None), (10, "parabola_produccio", None)],
         llibre=[("4eso-apl", 6, None)], bogdan=["funcions"]),

    dict(id="4eso-apl-alg-inversa", sentit="algebraic", titol="Magnituds inversament proporcionals", hores=6,
         detall="Definició. Exemple: donada una àrea A=24, tots els rectangles. "
                "La hipèrbola y=k/x segons k>0 o k<0.",
         repas=[(6, "directa_inversa", None)],
         llibre=[("4eso-apl", 3, None)], bogdan=["funcions"]),

    dict(id="4eso-apl-alg-exponencial", sentit="algebraic", titol="Funció exponencial", hores=6,
         detall="Contextos on apareix. Gràfica de b^x segons 0<b<1 i b>1. Asímptotes, "
                "creixement i decreixement. (La funció logarítmica no s'hi fa.)",
         repas=[],
         llibre=[("4eso-apl", 7, [3])], bogdan=["funcions"]),

    dict(id="4eso-apl-est-variable", sentit="estocastic", titol="Variable estadística quantitativa", hores=10,
         detall="Variables discretes i contínues. Marca de classe. Paràmetres de "
                "centralització i de dispersió (recorregut i desviació mitjana).",
         repas=[(11, "frequencies", None), (11, "centralitzacio", None),
                (11, "dispersio", None)],
         llibre=[("4eso-apl", 8, None)], bogdan=[]),

    dict(id="4eso-apl-est-combinatoria", sentit="estocastic", titol="Combinatòria", hores=8,
         detall="Recompte amb arbre i principi multiplicatiu. Permutacions i factorial.",
         repas=[(12, "combinatoria", None)],
         llibre=[("4eso-apl", 9, [2])], bogdan=[]),

    dict(id="4eso-apl-est-probabilitat", sentit="estocastic", titol="Probabilitat", hores=10,
         detall="Diagrames de Venn. Regla de Laplace. Probabilitat condicionada i "
                "composta. Llei dels grans nombres.",
         repas=[(12, "laplace", None), (12, "esdeveniments", None),
                (12, "probabilitat_condicionada", None),
                (12, "probabilitat_composta", None)],
         llibre=[("4eso-apl", 9, None)], bogdan=[]),
]

# ------------------------------------------------ 4t d'ESO · Acadèmiques (B)
# El «Repartiment de continguts» de 4t SENCER (hereta el de A i hi afegeix el que
# A no fa: trigonometria, logaritmes i funció logarítmica, variància i desviació
# típica, combinatòria amb fórmules i binomi). Mateixos sufixos que A
# (`4eso-aca-X` <-> `4eso-apl-X`), de manera que els generadors d'A serveixen
# també aquí (vegeu `reg` a assets/js/generadors/nucli.js). Llibre: `4eso` (4t B, UD1–UD10).
SABERS_4ESO_ACA = [
    dict(id="4eso-aca-lec", sentit="lectora", titol="Comprensió lectora matemàtica", hores=16,
         detall="Vocabulari específic. Obtenció d'informació en textos d'àmbit "
                "matemàtic. Expressió algebraica de patrons. Resolució de problemes "
                "a partir d'un context.",
         repas=[], llibre=[], bogdan=[]),

    dict(id="4eso-aca-num-reals", sentit="numeric", titol="El conjunt dels nombres reals", hores=8,
         detall="Naturals, enters, racionals i irracionals. Infinitud de decimals entre "
                "dos nombres. Fracció, decimal i percentatge. Exponent negatiu, zero i "
                "racional. Nombres que no són reals: x²=k, k<0.",
         repas=[(2, "negatiu", None), (2, "verifica", None)],
         llibre=[("4eso", 1, None)], bogdan=["nombres-reals"]),

    dict(id="4eso-aca-num-logaritmes", sentit="numeric", titol="Logaritmes", hores=4,
         detall="Definició de logaritme. Propietats. Logaritme decimal (log) i "
                "neperià (ln).",
         repas=[],
         llibre=[("4eso", 6, [4])], bogdan=[]),

    dict(id="4eso-aca-num-percentatge", sentit="numeric", titol="Percentatge", hores=12,
         detall="Diagrama de sectors. Mitjana aritmètica ponderada. Augments i "
                "disminucions percentuals. IVA. Interès en un crèdit.",
         repas=[(6, "percentatges", None), (6, "factor_multiplicador", None),
                (6, "aplicacions_percentatge", None), (6, "encadenats", None)],
         llibre=[("4eso", 2, None)], bogdan=[]),

    dict(id="4eso-aca-esp-repas", sentit="espacial", titol="Repàs previ a la trigonometria", hores=4,
         detall="Circumferència, radi i angle central. Triangle rectangle i teorema de "
                "Pitàgores. Triangles semblants. Signe de les coordenades segons el quadrant.",
         repas=[(7, "triangles", None), (8, "semblanca", None)],
         llibre=[("4eso", 7, [1])], bogdan=["geometria", "semblanca"]),

    dict(id="4eso-aca-mes-trigonometria", sentit="mesura", titol="Trigonometria", hores=12,
         detall="Raons trigonomètriques (sinus, cosinus, tangent). Angles notables "
                "(30°, 45°, 60°) i complementaris. Circumferència goniomètrica, de 0° a "
                "270°, i reducció al primer quadrant. Resolució de triangles rectangles. "
                "Teoremes del sinus i del cosinus.",
         repas=[],
         llibre=[("4eso", 7, None)], bogdan=["trigonometria"]),

    dict(id="4eso-aca-alg-llenguatge", sentit="algebraic", titol="Llenguatge algebraic i identitats", hores=8,
         detall="Expressar relacions o patrons de taules i gràfics. Identitats notables, "
                "de forma gràfica i manipulant algebraicament.",
         repas=[(3, "termes", None), (4, "notables", None), (4, "factor_comu", None)],
         llibre=[("4eso", 3, None)], bogdan=["algebra", "polinomis"]),

    dict(id="4eso-aca-alg-equacio2", sentit="algebraic", titol="Equació de 2n grau", hores=8,
         detall="x²=k; (x-a)²=k; (ax-b)(cx-d)=0. Nombre de solucions. Equació completa "
                "i discriminant. Problemes que porten a una equació de 2n grau.",
         repas=[(5, "formula_general", None), (5, "factoritzacio", None)],
         llibre=[("4eso", 4, [2, 3, 4])], bogdan=["equacions-1r2n-grau"]),

    dict(id="4eso-aca-alg-inequacions", sentit="algebraic", titol="Inequacions de 1r grau", hores=4,
         detall="Inequacions de 1r grau amb una incògnita. Solució en forma de desigualtat "
                "i d'interval. Problemes que porten a una inequació.",
         repas=[], llibre=[("4eso", 4, [5])], bogdan=[]),

    dict(id="4eso-aca-alg-quadratica", sentit="algebraic", titol="Funció quadràtica", hores=8,
         detall="y=ax²; y=ax²+c. Punts de tall amb els eixos de y=ax²+bx+c. Vocabulari "
                "de la paràbola. Coordenades del vèrtex.",
         repas=[(10, "funcions_quadratiques", None), (10, "parabola_produccio", None)],
         llibre=[("4eso", 5, None)], bogdan=["funcions"]),

    dict(id="4eso-aca-alg-inversa", sentit="algebraic", titol="Magnituds inversament proporcionals", hores=6,
         detall="Definició. Exemple: donada una àrea A=24, tots els rectangles. "
                "La hipèrbola y=k/x segons k>0 o k<0.",
         repas=[(6, "directa_inversa", None)],
         llibre=[("4eso", 6, [1, 2])], bogdan=["funcions"]),

    dict(id="4eso-aca-alg-exponencial", sentit="algebraic", titol="Funció exponencial i logarítmica", hores=6,
         detall="Contextos on apareix. Gràfica de b^x segons 0<b<1 i b>1. Asímptotes, "
                "creixement i decreixement. Funció logarítmica: domini, bases 10 i e, "
                "inversa de l'exponencial.",
         repas=[],
         llibre=[("4eso", 6, [3, 5])], bogdan=["funcions"]),

    dict(id="4eso-aca-est-variable", sentit="estocastic", titol="Variable estadística quantitativa", hores=10,
         detall="Variables discretes i contínues. Marca de classe. Paràmetres de "
                "centralització i de dispersió (recorregut, variància i desviació típica).",
         repas=[(11, "frequencies", None), (11, "centralitzacio", None),
                (11, "dispersio", None)],
         llibre=[("4eso", 9, [1, 2, 3])], bogdan=[]),

    dict(id="4eso-aca-est-combinatoria", sentit="estocastic", titol="Combinatòria", hores=8,
         detall="Recompte amb arbre. Factorial, variacions, permutacions i combinacions. "
                "Triangle de Tartaglia i binomi de Newton.",
         repas=[(12, "combinatoria", None)],
         llibre=[("4eso", 10, [1, 2, 3])], bogdan=[]),

    dict(id="4eso-aca-est-probabilitat", sentit="estocastic", titol="Probabilitat", hores=10,
         detall="Diagrames de Venn. Regla de Laplace. Probabilitat condicionada i "
                "composta. Llei dels grans nombres.",
         repas=[(12, "laplace", None), (12, "esdeveniments", None),
                (12, "probabilitat_condicionada", None),
                (12, "probabilitat_composta", None)],
         llibre=[("4eso", 10, [4, 5])], bogdan=[]),
]

CURSOS = [
    dict(id="1eso", titol="1r d'ESO", hores=90, sabers=SABERS_1ESO),
    dict(id="2eso", titol="2n d'ESO", hores=90, sabers=SABERS_2ESO),
    dict(id="3eso", titol="3r d'ESO", hores=90, sabers=SABERS_3ESO),
    dict(id="4eso-apl", titol="4t d'ESO · Matemàtiques A", hores=120, sabers=SABERS_4ESO_APL),
    dict(id="4eso-aca", titol="4t d'ESO · Matemàtiques B", hores=120, sabers=SABERS_4ESO_ACA),
]

# ---------------------------------------------------------------------------
# Vetos: ítems que el banc genera bé per al seu context original (repàs a
# l'entrada de 1r de batxillerat) però que a un curs baix estan malament.
#
# El cas que ho motiva: 16 dels 26 exercicis de divisibilitat porten nombres
# negatius ("descomposició factorial de -432", "m.c.d. de 45 i -27"). A 1r i
# 2n d'ESO la divisibilitat es treballa dins dels naturals i el signe només
# afegeix soroll. Es filtren pel curs, no pel banc: a 3r, amb els enters ja
# treballats, no caldria.
#
#   (patró sobre l'enunciat, [sabers als quals s'aplica])
#
# LÍMIT CONEGUT: aquest patró casa amb qualsevol resta, no només amb un
# nombre negatiu. Als 26 exercicis de divisibilitat s'hi va revisar a mà i
# encerta, però si s'aplica a un altre bloc pot filtrar de més. El test de
# `tests.js` fa servir el mateix patró i per tant no ho pot detectar.
VETOS = [
    (r"[−-]\s*\d", ["1eso-num-divisibilitat", "2eso-num-divisibilitat"]),
]

# Vetos per ítem: un exercici concret del banc que, en un saber concret, demana
# una cosa que aquell curs encara no ha fet. L'ítem continua al banc per als
# altres sabers. A diferència dels VETOS per patró, també s'apliquen amb
# `--nomes-propis` (treure és estrènyer i no calen les fonts).
#   {saber: {id de l'ítem: per què}}
VETOS_ITEM = {
    "1eso-num-naturals": {
        **dict.fromkeys(["f2-35d", "f2-35e", "f2-43b", "f2-43c", "f2-43d", "f2-43e", "f2-43f"],
                        "potències de base negativa o fraccionària (2n)"),
    },
    "1eso-num-fraccions": {
        **dict.fromkeys(["f1-22a", "f1-22b", "f1-22c", "f1-22d", "f1-22e", "f1-22f"],
                        "nombres negatius (2n)"),
    },
    "1eso-esp-poligons": {
        **dict.fromkeys(["f7-127a", "f7-127b", "f7-127c"],
                        "l'apotema demana el teorema de Pitàgores (2n)"),
    },
    "1eso-esp-triangles": {
        **dict.fromkeys(["f7-122"],
                        "classificar pels costats demana el teorema de Pitàgores (2n)"),
    },
    "1eso-mes-arees": {
        **dict.fromkeys(["f7-141a", "f7-141b", "f7-143c"],
                        "l'apotema o l'altura demanen el teorema de Pitàgores (2n)"),
        **dict.fromkeys(["f7-140b"],
                        "l'alçada és una arrel no exacta"),
    },
    "2eso-num-potencies": {
        **dict.fromkeys(["f2-42a", "f2-42b", "f2-42c", "f2-42d", "f2-42e", "f2-42f"],
                        "exponents negatius (3r)"),
    },
    "2eso-alg-placartesia": {
        **dict.fromkeys(["f10-201a", "f10-201b", "f10-201c", "f10-201d", "f10-202a", "f10-202b", "f10-202c", "f10-202d"],
                        "imatges d'una funció donada per la fórmula (3r)"),
        **dict.fromkeys(["f10-203a", "f10-203b", "f10-203c", "f10-203d"],
                        "domini i recorregut (3r)"),
    },
    "2eso-alg-proporcionalitat": {
        **dict.fromkeys(["f10-207a", "f10-207b", "f10-207c", "f10-207d", "f10-208a", "f10-208b", "f10-208c", "f10-208d", "f10-208e", "f10-208f"],
                        "funció afí: pendent i creixement (3r)"),
    },
}

# Vetos que miren també l'encapçalament (la consigna), no només l'enunciat.
# A Aplicades la dispersió és el recorregut i la desviació mitjana: la variància
# i la desviació típica queden fora del currículum (índex de 4eso-apl, §9).
VETOS_CONSIGNA = [
    (r"vari[àa]ncia|desviaci[óo] t[ií]pica|\\sigma", ["4eso-apl-est-variable"]),
]

# Blocs on la fracció ÉS el contingut que s'avalua. A la resta, una fracció
# a l'enunciat és maquinària que s'hi afegeix (una equació amb denominadors,
# una funció amb pendent fraccionària) i treu l'exercici del nivell mínim:
# no és de mínims demanar a qui ve de suspendre tot el curs que resolgui
# x/5 = 3 abans d'haver-se refet amb les equacions senzilles.
BLOCS_DE_FRACCIONS = {"fraccions", "decimals", "percentatges",
                      "factor_multiplicador", "directa_inversa",
                      # generadors propis de «Fraccions i decimals» de 1r
                      "fd-a-decimal", "fd-a-fraccio",
                      # 4t: la fracció ÉS el contingut (decimal i percentatge, exponent
                      # racional) o la notació de la funció (y=k/x)
                      "rea-fdp", "rea-pot-racional", "inv-hiperbola", "rea-classifica",
                      # 4t B: els valors exactes (1/2, √3/2…) són el contingut
                      "trig-notables", "trig-reduccio", "trig-raons",
                      # 1r i 2n: generadors de fraccions i de potències de fracció
                      "fra-simplifica", "fra-simplifica-gran", "fra-mateix-den", "fra-dun-nombre", "fra-compara",
                      "fra-suma-resta", "fra-producte", "fra-problema", "fra-combinades",
                      "pot-base-fraccio"}

# Blocs on l'arrel no exacta ÉS el contingut que s'avalua. A la resta, una
# arrel lletja a l'enunciat és artificial (ningú mesura un trapezi i li surt
# \sqrt{164}) i treu l'exercici del nivell mínim; aquí és l'exercici mateix.
BLOCS_D_ARRELS = {"arr-entre", "rea-classifica", "trig-notables", "trig-reduccio"}

# Ítems fora del banc a tot arreu. El banc de repàs és de resposta múltiple i
# aquests enunciats es refereixen a unes opcions que aquí no s'imprimeixen
# ("quin d'aquests valors pot tenir x?"). Sense la llista, no es poden respondre.
EXCLOSOS = {
    "f1-8": "«quin d'aquests valors» — necessita les opcions del test",
    "f1-11": "«quin d'aquests parells» — necessita les opcions del test",
    "f12-238b": "«quin d'aquests és un exemple» — necessita les opcions del test",
    "f11-369a": "«quina d'aquestes variables» — necessita les opcions del test",
    "f11-369b": "«quina d'aquestes variables» — necessita les opcions del test",
    # Estudi d'una funció «descrita per la seva gràfica»: l'enunciat descrivia la
    # corba amb paraules (206a, ni tan sols en porta) i la figura sortia a 52 mm
    # amb marques cada dues unitats. Els substitueix el generador propi
    # `fun-estudi-grafica` (generadors.js).
    "f10-206a": "gràfica descrita amb paraules — substituït per fun-estudi-grafica",
    "f10-206b": "gràfica descrita amb paraules i massa petita — substituït per fun-estudi-grafica",
    "f10-206c": "gràfica descrita amb paraules i massa petita — substituït per fun-estudi-grafica",
}

# Fitxers de "Mates amb Bogdan": material d'ampliació, no genera preguntes.
BOGDAN = {
    "nombres-reals": "Nombres reals",
    "algebra": "Àlgebra",
    "equacions-1r2n-grau": "Equacions de 1r i 2n grau",
    "geometria": "Geometria",
    "semblanca": "Semblança",
    "funcions": "Funcions",
    "polinomis": "Polinomis",
    "sistemes-2x2": "Sistemes 2x2",
    "trigonometria": "Trigonometria",
    "vectors": "Vectors",
}

# ---------------------------------------------------------------------------
# «Per repassar»: les activitats del llibre que surten al full de correcció,
# sota de cada pregunta. (curs del llibre, unitat, activitat), d'una a tres
# per saber, de la més directa a la que hi ajuda. Els cursos són els del
# LLIBRE: 4t Matemàtiques B (`4eso-aca` aquí) és el llibre `4eso`.
# La comprensió lectora no en té: és a totes les unitats.
PER_REPASSAR = {
    "1eso-num-naturals": [("1eso", 1, 6), ("1eso", 1, 5)],
    "1eso-num-divisibilitat": [("1eso", 2, 5), ("1eso", 2, 3)],
    "1eso-num-decimals": [("1eso", 5, 2), ("1eso", 5, 3)],
    "1eso-num-fraccions": [("1eso", 3, 6), ("1eso", 3, 7), ("1eso", 4, 3)],
    "1eso-num-fracdec": [("1eso", 5, 4)],
    "1eso-num-arrel": [("1eso", 5, 5)],
    "1eso-esp-elements": [("1eso", 6, 2)],
    "1eso-esp-angles": [("1eso", 6, 3)],
    "1eso-esp-poligons": [("1eso", 6, 4)],
    "1eso-esp-triangles": [("1eso", 6, 5)],
    "1eso-mes-magnituds": [("1eso", 7, 2), ("1eso", 7, 3)],
    "1eso-mes-escala": [("1eso", 7, 4)],
    "1eso-mes-perimetres": [("1eso", 7, 5), ("1eso", 7, 6)],
    "1eso-mes-arees": [("1eso", 7, 7), ("1eso", 7, 8)],
    "1eso-mes-angles": [("1eso", 6, 3), ("1eso", 6, 5)],
    "1eso-alg-llenguatge": [("1eso", 8, 3)],
    "1eso-alg-grafics": [("1eso", 8, 5)],

    "2eso-num-divisibilitat": [("2eso", 1, 3), ("2eso", 1, 4)],
    "2eso-num-fraccions": [("2eso", 1, 8), ("2eso", 1, 9)],
    "2eso-num-percentatges": [("2eso", 2, 3)],
    "2eso-num-enters": [("2eso", 1, 6), ("2eso", 1, 7)],
    "2eso-num-potencies": [("2eso", 1, 10)],
    "2eso-esp-vocabulari": [("2eso", 5, 7), ("2eso", 5, 1)],
    "2eso-esp-poligons": [("2eso", 5, 2)],
    "2eso-esp-triangles": [("2eso", 5, 4), ("2eso", 5, 6)],
    "2eso-esp-circumferencia": [("2eso", 5, 6)],
    "2eso-esp-poliedres": [("2eso", 5, 7), ("2eso", 5, 8)],
    "2eso-esp-revolucio": [("2eso", 5, 9)],
    "2eso-mes-arees": [("2eso", 5, 2)],
    "2eso-mes-volums": [("2eso", 5, 10)],
    "2eso-alg-placartesia": [("2eso", 3, 2)],
    "2eso-alg-proporcionalitat": [("2eso", 2, 2), ("2eso", 3, 3)],
    "2eso-alg-llenguatge": [("2eso", 4, 2), ("2eso", 4, 3)],
    "2eso-alg-equacions": [("2eso", 4, 4), ("2eso", 4, 5), ("2eso", 4, 7)],
    "2eso-est-variables": [("2eso", 6, 1), ("2eso", 6, 2)],
    "2eso-est-centralitzacio": [("2eso", 6, 3)],

    "3eso-num-enters": [("3eso", 1, 2), ("3eso", 1, 3)],
    "3eso-num-cientifica": [("3eso", 1, 4), ("3eso", 1, 5)],
    "3eso-esp-semblanca": [("3eso", 3, 2), ("3eso", 3, 3)],
    "3eso-esp-moviments": [("3eso", 4, 2), ("3eso", 4, 3)],
    "3eso-mes-semblanca": [("3eso", 3, 5)],
    "3eso-alg-lineal": [("3eso", 6, 3), ("3eso", 6, 4)],
    "3eso-alg-llenguatge": [("3eso", 5, 1)],
    "3eso-alg-equacions": [("3eso", 5, 5)],
    "3eso-alg-sistemes": [("3eso", 5, 8), ("3eso", 5, 9)],
    "3eso-alg-funcions": [("3eso", 6, 2), ("3eso", 6, 7)],
    "3eso-est-aleatoris": [("3eso", 2, 5), ("3eso", 2, 3)],

    "4eso-apl-num-reals": [("4eso-apl", 1, 5), ("4eso-apl", 1, 2)],
    "4eso-apl-num-percentatge": [("4eso-apl", 2, 2), ("4eso-apl", 2, 3), ("4eso-apl", 2, 5)],
    "4eso-apl-esp-repas": [("4eso-apl", 4, 3), ("4eso-apl", 4, 2)],
    "4eso-apl-alg-llenguatge": [("4eso-apl", 5, 3), ("4eso-apl", 11, 1)],
    "4eso-apl-alg-equacio2": [("4eso-apl", 5, 2), ("4eso-apl", 5, 3)],
    "4eso-apl-alg-inequacions": [("4eso-apl", 10, 5)],
    "4eso-apl-alg-quadratica": [("4eso-apl", 6, 2), ("4eso-apl", 6, 4)],
    "4eso-apl-alg-inversa": [("4eso-apl", 3, 2), ("4eso-apl", 7, 2)],
    "4eso-apl-alg-exponencial": [("4eso-apl", 7, 3)],
    "4eso-apl-est-variable": [("4eso-apl", 8, 3), ("4eso-apl", 8, 4)],
    "4eso-apl-est-combinatoria": [("4eso-apl", 9, 2)],
    "4eso-apl-est-probabilitat": [("4eso-apl", 9, 3), ("4eso-apl", 9, 4)],

    "4eso-aca-num-reals": [("4eso", 1, 2), ("4eso", 1, 4)],
    "4eso-aca-num-logaritmes": [("4eso", 6, 4)],
    "4eso-aca-num-percentatge": [("4eso", 2, 2), ("4eso", 2, 3)],
    "4eso-aca-esp-repas": [("4eso", 7, 1)],
    "4eso-aca-mes-trigonometria": [("4eso", 7, 2), ("4eso", 7, 4), ("4eso", 7, 5)],
    "4eso-aca-alg-llenguatge": [("4eso", 3, 3), ("4eso", 3, 4)],
    "4eso-aca-alg-equacio2": [("4eso", 4, 2), ("4eso", 4, 3)],
    "4eso-aca-alg-inequacions": [("4eso", 4, 5)],
    "4eso-aca-alg-quadratica": [("4eso", 5, 4), ("4eso", 5, 5)],
    "4eso-aca-alg-inversa": [("4eso", 6, 2)],
    "4eso-aca-alg-exponencial": [("4eso", 6, 3), ("4eso", 6, 5)],
    "4eso-aca-est-variable": [("4eso", 9, 2), ("4eso", 9, 3)],
    "4eso-aca-est-combinatoria": [("4eso", 10, 2), ("4eso", 10, 3)],
    "4eso-aca-est-probabilitat": [("4eso", 10, 4), ("4eso", 10, 5)],
}
WEB_LLIBRE = "https://llibre.step-quiz.net"
CURS_CURT = {"1eso": "1r", "2eso": "2n", "3eso": "3r", "4eso-apl": "4t A", "4eso": "4t B"}
