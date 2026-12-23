/* ===========================================================================
   La consigna en singular, per quan la pregunta surt sola.

   Les consignes del banc estan escrites per a un exercici amb apartats («Fes
   aquestes restes.»). Quan a la prova només n'hi ha una, `full.js` posa la
   versió d'aquesta taula: «Fes aquesta resta.». La clau és la consigna exacta;
   si no hi és, es queda tal com està. La consigna de la pregunta (`it.cap`) no
   canvia mai: és la que decideix quines preguntes s'agrupen en apartats.

   `tools/tests.js` falla si surt una consigna en plural que no és ni aquí ni a
   la seva llista d'excepcions, i si aquí hi ha una clau que ningú fa servir.
   =========================================================================== */
(function (glob) {
  'use strict';

  glob.CONSIGNES = {
    /* ----------------------------------------------- nombres i operacions */
    "Fes aquestes restes.": "Fes aquesta resta.",
    "Fes aquestes operacions.": "Fes aquesta operació.",
    "Calcula aquestes arrels quadrades.": "Calcula aquesta arrel quadrada.",
    "Calcula aquestes potències d'exponent fraccionari.": "Calcula aquesta potència d'exponent fraccionari.",
    "Calcula aquestes potències.": "Calcula aquesta potència.",
    "Calcula aquests factorials.": "Calcula aquest factorial.",
    "Calcula el valor de cada expressió.": "Calcula el valor d'aquesta expressió.",
    "Troba el valor d'aquestes potències.": "Troba el valor d'aquesta potència.",
    "Aplica les propietats de les potències per resoldre les expressions.": "Aplica les propietats de les potències per resoldre l'expressió.",
    "Aquestes arrels no són exactes. Entre quins dos nombres enters consecutius es troben?": "Aquesta arrel no és exacta. Entre quins dos nombres enters consecutius es troba?",
    "Cada igualtat amaga un error. Troba'l i digues quin hauria de ser el resultat correcte.": "Aquesta igualtat amaga un error. Troba'l i digues quin hauria de ser el resultat correcte.",
    "Troba l'error. En cada cadena d'igualtats hi ha un pas equivocat: tria quin és.": "Troba l'error. En aquesta cadena d'igualtats hi ha un pas equivocat: tria quin és.",
    "Digues si cada igualtat és certa o falsa, i per què.": "Digues si aquesta igualtat és certa o falsa, i per què.",
    "Esbrina el valor de $a$ perquè cada igualtat sigui certa.": "Esbrina el valor de $a$ perquè la igualtat sigui certa.",
    "Completa les igualtats.": "Completa la igualtat.",
    "Resol aquests problemes.": "Resol aquest problema.",
    "Digues si aquests nombres són primers o compostos.": "Digues si aquest nombre és primer o compost.",
    "Digues si aquests nombres són quadrats perfectes.": "Digues si aquest nombre és un quadrat perfecte.",
    "Digues per quins dels nombres $2$, $3$ i $5$ són divisibles, sense fer la divisió.": "Digues per quins dels nombres $2$, $3$ i $5$ és divisible aquest nombre, sense fer la divisió.",
    "Escriu els cinc primers múltiples d'aquests nombres.": "Escriu els cinc primers múltiples d'aquest nombre.",
    "Escriu tots els divisors d'aquests nombres.": "Escriu tots els divisors d'aquest nombre.",
    "Digues si són equivalents els parells de fraccions següents.": "Digues si aquestes dues fraccions són equivalents.",
    "Simplifica aquestes fraccions fins a la fracció irreductible.": "Simplifica aquesta fracció fins a la fracció irreductible.",
    "Expressa aquestes fraccions com a nombre decimal.": "Expressa aquesta fracció com a nombre decimal.",
    "Expressa aquests nombres decimals com a fracció irreductible.": "Expressa aquest nombre decimal com a fracció irreductible.",
    "Escriu cada percentatge com a nombre decimal i com a fracció irreductible.": "Escriu aquest percentatge com a nombre decimal i com a fracció irreductible.",

    /* ------------------------------------------------------------ mesura */
    "Expressa aquestes mesures en L.": "Expressa aquesta mesura en L.",
    "Expressa aquestes mesures en mL.": "Expressa aquesta mesura en mL.",
    "Expressa aquestes mesures en g.": "Expressa aquesta mesura en g.",
    "Expressa aquestes mesures en kg.": "Expressa aquesta mesura en kg.",
    "Expressa aquestes mesures en mm.": "Expressa aquesta mesura en mm.",
    "Expressa aquestes mesures en cm.": "Expressa aquesta mesura en cm.",
    "Expressa aquestes mesures en m.": "Expressa aquesta mesura en m.",
    "Expressa aquestes mesures en km.": "Expressa aquesta mesura en km.",
    "Expressa aquestes superfícies en $mm^2$.": "Expressa aquesta superfície en $mm^2$.",
    "Expressa aquestes superfícies en $cm^2$.": "Expressa aquesta superfície en $cm^2$.",
    "Expressa aquestes superfícies en $m^2$.": "Expressa aquesta superfície en $m^2$.",
    "Un plànol està fet a escala $1:25\\,000$. Quina distància real correspon a cada mesura del plànol?": "Un plànol està fet a escala $1:25\\,000$. Quina distància real correspon a aquesta mesura del plànol?",

    /* ---------------------------------------------------------- geometria */
    "Classifica aquests angles.": "Classifica aquest angle.",
    "Calcula l'angle complementari d'aquests angles.": "Calcula l'angle complementari d'aquest angle.",
    "Calcula l'angle suplementari d'aquests angles.": "Calcula l'angle suplementari d'aquest angle.",
    "Calcula la suma dels angles interiors d'aquests polígons.": "Calcula la suma dels angles interiors d'aquest polígon.",
    "Quantes diagonals té cadascun d'aquests polígons?": "Quantes diagonals té aquest polígon?",
    "Calcula el radi d'aquestes circumferències.": "Calcula el radi d'aquesta circumferència.",
    "Calcula el diàmetre d'aquestes circumferències.": "Calcula el diàmetre d'aquesta circumferència.",
    "Calcula la longitud d'aquestes circumferències. Deixa el resultat en funció de $\\pi$.": "Calcula la longitud d'aquesta circumferència. Deixa el resultat en funció de $\\pi$.",
    "Calcula l'àrea d'aquests cercles. Deixa el resultat en funció de $\\pi$.": "Calcula l'àrea d'aquest cercle. Deixa el resultat en funció de $\\pi$.",
    "Calcula el perímetre d'aquests quadrats.": "Calcula el perímetre d'aquest quadrat.",
    "Calcula el perímetre d'aquests rectangles.": "Calcula el perímetre d'aquest rectangle.",
    "Calcula el perímetre d'aquests polígons regulars.": "Calcula el perímetre d'aquest polígon regular.",
    "Calcula el perímetre de les figures següents.": "Calcula el perímetre de la figura següent.",
    "Calcula l'àrea d'aquestes figures.": "Calcula l'àrea d'aquesta figura.",
    "Calcula l'àrea d'aquestes figures, segons les dades següents.": "Calcula l'àrea d'aquesta figura, segons les dades següents.",
    "Calcula l'àrea de les figures següents.": "Calcula l'àrea de la figura següent.",
    "Determina l'àrea dels triangles descrits a continuació.": "Determina l'àrea del triangle descrit a continuació.",
    "Troba l'àrea d'aquests trapezis isòsceles.": "Troba l'àrea d'aquest trapezi isòsceles.",
    "Calcula la longitud de $x$ en aquestes figures.": "Calcula la longitud de $x$ en aquesta figura.",
    "Determina la longitud de $x$ en aquests triangles.": "Determina la longitud de $x$ en aquest triangle.",
    "Analitza, en cada cas, les mesures i esbrina amb quines es pot formar un triangle.": "Analitza aquestes mesures i esbrina si s'hi pot formar un triangle.",
    "Determina si els triangles són rectangles. En cas afirmatiu, indica la mesura de la seva hipotenusa i dels seus catets.": "Determina si aquest triangle és rectangle. En cas afirmatiu, indica la mesura de la hipotenusa i dels catets.",
    "Dues piràmides regulars.": "Una piràmide regular.",
    "Calcula el volum d'aquests cossos.": "Calcula el volum d'aquest cos.",
    "Calcula el valor de $x$ en aquestes figures de rectes paral·leles tallades per dues rectes secants.": "Calcula el valor de $x$ en aquesta figura de rectes paral·leles tallades per dues rectes secants.",
    "Calcula la longitud dels costats desconeguts en aquests parells de triangles semblants.": "Calcula la longitud dels costats desconeguts en aquests dos triangles semblants.",
    "Determina si aquests parells de triangles són semblants, i quin criteri s'aplica en cada cas.": "Determina si aquests dos triangles són semblants, i quin criteri s'hi aplica.",

    /* ------------------------------------------- àlgebra i successions */
    "Resol aquestes equacions.": "Resol aquesta equació.",
    "Resol les equacions següents.": "Resol l'equació següent.",
    "Busca la solució d'aquestes equacions.": "Busca la solució d'aquesta equació.",
    "Resol aquestes equacions. Comença traient el parèntesi.": "Resol aquesta equació. Comença traient el parèntesi.",
    "Resol aquestes equacions traient factor comú.": "Resol aquesta equació traient factor comú.",
    "Resol les equacions de segon grau aplicant-hi la fórmula general.": "Resol aquesta equació de segon grau aplicant-hi la fórmula general.",
    "Sense resoldre-les, esbrina el nombre de solucions d'aquestes equacions.": "Sense resoldre-la, esbrina el nombre de solucions d'aquesta equació.",
    "Resol aquestes inequacions i escriu la solució en forma d'interval.": "Resol aquesta inequació i escriu la solució en forma d'interval.",
    "Resol aquestes inequacions i escriu la solució en forma d'interval. Compte amb el signe del coeficient de la x.": "Resol aquesta inequació i escriu la solució en forma d'interval. Compte amb el signe del coeficient de la x.",
    "Resol aquests sistemes.": "Resol aquest sistema.",
    "Completa les igualtats notables següents, trobant els valors que falten (marcats amb $\\square$).": "Completa la igualtat notable següent, trobant els valors que falten (marcats amb $\\square$).",
    "Busca els cinc primers termes de les successions recurrents següents.": "Busca els cinc primers termes de la successió recurrent següent.",
    "Troba la diferència i el terme general d'aquestes progressions aritmètiques.": "Troba la diferència i el terme general d'aquesta progressió aritmètica.",

    /* ----------------------------------------------------------- funcions */
    "Raona quines de les relacions següents corresponen a funcions.": "Raona si aquesta relació correspon a una funció.",
    "Calcula la imatge dels valors $x=2,\\ -2,\\ 3,\\ -3,\\ 1,\\ -1$ per a cada funció.": "Calcula la imatge dels valors $x=2,\\ -2,\\ 3,\\ -3,\\ 1,\\ -1$ per a aquesta funció.",
    "Calcula la imatge dels valors $x=-2,\\ -1,\\ 0,\\ 1,\\ 2$ per a cada funció. Quan el resultat no sigui exacte, arrodoneix a les centèsimes.": "Calcula la imatge dels valors $x=-2,\\ -1,\\ 0,\\ 1,\\ 2$ per a aquesta funció. Quan el resultat no sigui exacte, arrodoneix a les centèsimes.",
    "Indica el domini i el recorregut de cada funció, descrita per la seva gràfica.": "Indica el domini i el recorregut d'aquesta funció, descrita per la seva gràfica.",
    "Indica el pendent i l'ordenada a l'origen de cada funció afí, donada per la seva expressió. Recorda que les que no tenen terme independent ($y=mx$) s'anomenen funcions lineals, i són el cas particular amb ordenada a l'origen $0$.": "Indica el pendent i l'ordenada a l'origen d'aquesta funció afí, donada per la seva expressió. Recorda que les que no tenen terme independent ($y=mx$) s'anomenen funcions lineals, i són el cas particular amb ordenada a l'origen $0$.",
    "Calcula quin és el valor de la constant $c$ en l'expressió $y=x^2+c$ d'aquestes paràboles.": "Calcula quin és el valor de la constant $c$ en l'expressió $y=x^2+c$ d'aquesta paràbola.",
    "Troba el vèrtex de cada paràbola.": "Troba el vèrtex d'aquesta paràbola.",
    "Troba els talls amb els eixos de cada paràbola.": "Troba els talls amb els eixos d'aquesta paràbola.",
    "Troba els talls amb els eixos, el vèrtex i l'equació de l'eix de simetria d'aquestes paràboles.": "Troba els talls amb els eixos, el vèrtex i l'equació de l'eix de simetria d'aquesta paràbola.",
    "Analitza com serà la gràfica d'aquestes funcions polinòmiques sense representar-les.": "Analitza com serà la gràfica d'aquesta funció polinòmica sense representar-la.",

    /* --------------------------------------------- estadística i atzar */
    "De les variables següents, quines són discretes?": "Aquesta variable és discreta?",
    "Indica el tipus de variable estadística que estudiem i raona, en cada cas, si seria millor analitzar-ne una mostra o la població.": "Indica el tipus de variable estadística que estudiem i raona si seria millor analitzar-ne una mostra o la població.",
    "Calcula la mitjana aritmètica de cada llista de dades. Si no dona exacta, deixa-la en forma de fracció.": "Calcula la mitjana aritmètica d'aquesta llista de dades. Si no dona exacta, deixa-la en forma de fracció.",
    "Calcula la mediana de cada llista. Fixa't que les dades no venen ordenades.": "Calcula la mediana d'aquesta llista. Fixa't que les dades no venen ordenades.",
    "Quina és la moda de cada llista?": "Quina és la moda d'aquesta llista?",
    "Calcula el recorregut (o rang) de cada llista: la diferència entre la dada més gran i la més petita.": "Calcula el recorregut (o rang) d'aquesta llista: la diferència entre la dada més gran i la més petita.",
    "Calcula la variància i la desviació típica de cada llista. Arrodoneix la desviació típica a les centèsimes.": "Calcula la variància i la desviació típica d'aquesta llista. Arrodoneix la desviació típica a les centèsimes.",
    "Un conjunt de dades té mitjana $\\bar{x}=20$ i desviació típica $\\sigma=4$. Digues què passa en cada cas.": "Un conjunt de dades té mitjana $\\bar{x}=20$ i desviació típica $\\sigma=4$. Digues què passa en aquest cas.",
    "Observa aquest polígon de freqüències (amb els punts $(1,3)$, $(2,5)$, $(3,6)$, $(4,4)$ i $(5,2)$). Indica, raonadament, quines de les afirmacions següents són certes.": "Observa aquest polígon de freqüències (amb els punts $(1,3)$, $(2,5)$, $(3,6)$, $(4,4)$ i $(5,2)$). Indica, raonadament, si l'afirmació següent és certa.",
    "Escriu l'espai mostral dels experiments aleatoris següents.": "Escriu l'espai mostral de l'experiment aleatori següent.",
    "D'una baralla de 40 cartes traiem una carta. Calcula les probabilitats d'aquests esdeveniments.": "D'una baralla de 40 cartes traiem una carta. Calcula la probabilitat d'aquest esdeveniment.",
    "Traiem dues cartes d'una baralla espanyola. Un esdeveniment impossible és:": "Traiem dues cartes d'una baralla espanyola. Digues si aquest esdeveniment és possible o impossible.",
    "En llançar un dau, ordena, de grau més petit a més gran de probabilitat, els esdeveniments següents.": "Llancem un dau. Calcula la probabilitat d'aquest esdeveniment."
  };
})(window);
