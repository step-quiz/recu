# Manual del professorat — Prova de recuperació de Matemàtiques d'ESO

Eina per muntar l'examen global de recuperació d'un alumne que arrossega les
matemàtiques d'un curs anterior (3r que recupera 2n, 4t que recupera 3r…).
Cursos: 1r, 2n, 3r i 4t d'ESO (Matemàtiques A i Matemàtiques B). Funciona obrint
`index.html` amb doble clic o des del web, sense instal·lar res.

Genera dos documents des d'una sola selecció de continguts:

| Document | Per a qui | Què porta |
|---|---|---|
| **Prova** | l'alumne | enunciats numerats, punts, i espai quadriculat per respondre |
| **Full de correcció** | el professor | una taula per pregunta: «Enunciat», l'enunciat copiat i numerat com a la prova, «Solució \| Passos» i, a sota, la solució i els passos numerats 1., 2., 3.…, i «Per repassar», amb l'enllaç a les activitats del llibre d'aquell contingut; en una pàgina a part, la graella de puntuació (en blocs de 15 preguntes) |

La documentació tècnica (per modificar l'eina) és al [`README.md`](README.md), en
anglès; l'historial de canvis, al [`CHANGELOG.md`](CHANGELOG.md).

## Com es fa servir

> **La prova és un document, no una consulta.** Marcar un contingut hi
> **afegeix** una pregunta; desmarcar-lo en treu les seves; moure el nombre de
> preguntes n'afegeix o en treu; canviar l'ordre només reordena. Res d'això
> toca les preguntes que ja has triat. L'única cosa que refà la prova de zero
> és el que ho demana explícitament: la drecera `Ctrl+G`, canviar el **nivell**
> i canviar el **criteri de repartiment**. I fins i tot allà se salven les
> preguntes pròpies i les marcades amb ☆.

1. **Marca els continguts** a la columna de l'esquerra. És el *Repartiment de
   continguts ESO 2025-26* del departament, tal com està escrit: curs → sentit →
   saber, amb una excepció: *Millora de la comprensió lectora*, que al document
   és el primer sentit de cada curs, a la columna surt l'últim. Amb *Tot el
   curs* es marquen o desmarquen tots de cop. Si tries la **promoció** de
   l'alumne, no s'hi marca el que aquella promoció no ha fet (vegeu
   [La promoció](#la-promoció)).
2. **Ajusta la prova** a la dreta. A dalt hi ha el que es toca a cada prova:
   quantes preguntes i quin nivell. A sota, plegat: la llista de *Preguntes*,
   *Format del full*, *Preferències* i, al final de tot, *Punts, temps i
   ordre*. Cada secció plegada diu al títol què hi tens triat (per exemple
   «38 mm · quadrícula» o «10 preguntes»), o sigui que no cal obrir-la per
   saber-ho. El navegador recorda quines seccions tens obertes, menys la de
   *Preguntes*, que surt sempre plegada: el full ja ensenya les preguntes, i
   clicant-ne una al full la llista es desplega sola. Els avisos («la prova
   suma 11 punts i no 10»…) surten a sobre de la llista, fora del plegable.
3. **Revisa el full** al centre. El que hi veus és exactament el que sortirà per
   la impressora; no hi ha una segona maquetació. **La capçalera s'escriu
   damunt del mateix full**: clica el centre, el títol, el subtítol, el nom,
   el grup o les instruccions i escriu-hi (Retorn acaba el camp; a les
   instruccions fa línia nova). Clicant la data s'obre el calendari. Els camps
   buits mostren una pista en gris que no s'imprimeix. El subtítol, si el
   deixes en blanc, torna a ser l'automàtic («Continguts de 2n d'ESO»).
4. **Imprimeix.** El botó de dalt diu *Imprimeix la prova* o *Imprimeix la
   correcció*, segons la pestanya que tinguis oberta. Al diàleg del navegador,
   desmarca *Capçaleres i peus de pàgina* i deixa els marges *Per defecte*: els marges reals els posa `@page`.
   «Desa com a PDF» dona el PDF.

**Per guardar una prova**, desa l'adreça de la pàgina (a les adreces d'interès
del navegador, o copiant-la): porta la prova sencera, amb les preguntes, els
punts, el format del full i la capçalera, **nom de l'alumne inclòs** (tingues-ho
present abans de passar l'enllaç a ningú).

**Desa com a valors inicials** (a *Preferències*) desa al navegador com vols trobar l'eina cada
vegada: continguts marcats, nivell, criteri de punts, format del full i
capçalera. No s'hi desen el nom de l'alumne, el grup, la data ni el
codi de la tria, perquè aquests han de començar de zero cada cop.

L'adreça de la pàgina guarda la **llista exacta de preguntes** de la prova, de
manera que pots desar l'enllaç i recuperar l'examen més endavant. Atenció: la
llista guarda identificadors, no el text; si després es toca un generador o es
recompila el banc amb un repàs nou, l'enllaç pot mostrar una altra cosa. El
registre oficial d'una prova feta és el **PDF desat**. A més, cada prova té un
**codi de cinc caràcters** (invisible: només és a l'adreça) que fixa la tria
que fa `Ctrl+G`. Per fer un altre model del mateix examen:
prem `Ctrl+G` (ja no hi ha botó «Altres preguntes» al panell) i torna a imprimir.

Les instruccions per a l'alumne comencen amb només «Instruccions: »: clica-hi
damunt del full i escriu-hi les teves. Si no hi escrius res més, la caixa es veu
a la pantalla però no s'imprimeix.

**Ctrl + G** refà la prova amb unes altres preguntes (conserva les ☆ i les
pròpies). No té botó; ho recorda una línia a *Preferències*.

**Desfés i Refés.** Els botons ↶ i ↷ de la barra de dalt (o `Ctrl+Z` i
`Ctrl+Maj+Z`) desfan i refan els canvis de la prova, fins a 30 passos. Quan un
canvi en refà moltes preguntes d'un cop (el nivell, el criteri de repartiment,
`Ctrl+G` o desmarcar un contingut), surt un avís a sota amb el botó *Desfés*.
Dins d'un camp de text, `Ctrl+Z` és el desfés del navegador.

**Enllaços antics.** Si obres un enllaç fet amb una altra versió del banc de
preguntes, o si alguna pregunta ja no existeix, l'eina ho diu en un avís. El
registre oficial d'una prova feta és el PDF desat.

### La promoció

El desplegable *Promoció*, a dalt de la columna de l'esquerra, fa servir el
**Seguiment de continguts** del departament. En triar-ne una:

- es desmarquen els continguts que la promoció no té fets, i se'n treuen les
  preguntes (l'avís porta *Desfés*);
- *Tot el curs* i *tots* ja no els marquen;
- cada contingut diu com està: **no fet** (cap fila amb «Fet»; si només hi ha
  «Parcial», també), **fet en part** (algunes files sí i altres no) o **sense
  dades** (tot en blanc, en un curs que ja té files omplertes). Els que no
  porten res estan fets, o el Seguiment no en parla.

La casella no es bloqueja mai: si vols preguntar un contingut «no fet», marca'l.
El navegador recorda la promoció triada; l'enllaç de la prova no la porta.

**Posar les dades al dia.** Quan el Seguiment canviï: baixa'l de Google Sheets
(*Fitxer → Baixa → Microsoft Excel*) i, al Codespace del repositori, arrossega
el fitxer a l'arrel i executa:

```sh
python3 tools/promocions.py "Seguiment continguts ESO.xlsx"
node tools/tests.js
rm "Seguiment continguts ESO.xlsx"
git add assets/js/promocions.js
git commit -m "Seguiment al dia"
git push
```

La primera ordre llegeix l'Excel i escriu `assets/js/promocions.js`; la segona
comprova que tot quadri; la tercera esborra l'Excel, perquè els comentaris del
Seguiment no vagin a un repositori públic. El fitxer generat només porta noms
de continguts: cap comentari i cap dada d'alumnes.

### Els controls que no són obvis

**Valors per defecte de *Punts, temps i ordre*.** Gairebé sempre es fan
servir tal com venen, i per això la secció és l'última del panell:

| Paràmetre | Per defecte | Què vol dir | Altres opcions |
|---|---|---|---|
| *Els punts es reparteixen* | **Igual** | totes les preguntes valen el mateix | *Per nivell* (les de nivell 2 i 3 valen més), *Per hores* (valen més les dels continguts amb més hores) |
| *Ordre de les preguntes* | **De fàcil a difícil** | per nivell; a igual nivell, en l'ordre del currículum (mai a l'atzar) | *Del currículum*, *Barrejat* |
| *Reparteix les preguntes segons* | **Igual** | el mateix nombre de preguntes per a cada contingut marcat | *Hores* (més preguntes als continguts amb més hores), *Banc* (més als que tenen més preguntes al banc) |

Si escrius a mà els punts d'una pregunta, es queden fixos i la resta es
reparteix el que sobra. Canviar l'ordre només reordena; canviar el criteri de
repartiment refà la prova (conservant les ★ i les pròpies).

**El zoom del full.** El full fa sempre 210 mm d'ample, també en un portàtil on
no hi cap: és l'única manera que la pantalla parteixi les línies igual que el
paper i que el comptador de pàgines encerti. Per defecte s'escala perquè hi
càpiga sencer d'ample (a 1366 px, un 93 %): és l'opció **Ajustat** del
selector *Zoom*. Si hi tries un
altre valor (50, 75, 100 o 125 %), mana el teu fins que hi tornis a posar
*Ajustat*.

Fins ara no era així: a les pantalles de 1280–1440 px el full s'encongia
(fins a 592 px en lloc de 794), el text es partia en més línies que en paper i
el que es veia deixava de ser el que s'imprimia.

**Els cursos es pleguen.** En obrir l'eina tots surten plegats, i un curs es
desplega sol quan hi marques un contingut (o «Tot el curs»): qui recupera 2n no
ha de passar per damunt dels divuit continguts de 1r. Clicant el nom del curs
(«▸ 1r d'ESO») el plegues o el desplegues a mà, i el navegador ho recorda fins
que hi tornis a marcar un contingut. El comptador «3 / 18» diu quants n'hi ha de
marcats encara que estigui plegat. Una cerca desplega el que troba.

**Una sola barra a dalt**: el títol, les pestanyes *Prova | Correcció*, el
*Zoom* i el botó d'imprimir. En un portàtil de 14" el que falta és alçada, i les
dues franges d'abans se'n menjaven 100 px.

**Aparença.** La interfície segueix el mode clar o fosc del sistema operatiu;
no hi ha cap botó per canviar-lo. El full no canvia mai de color: és paper.

**Apartats (6a, 6b).** Si dues o més preguntes SEGUIDES són del mateix
exercici i tenen la mateixa consigna, surten com una sola pregunta amb apartats:
«6. Resol aquestes equacions.» i a sota a), b), c), cadascun amb el seu espai de
resposta, els seus punts i les seves icones al marge. La consigna s'imprimeix
un sol cop. Si la pregunta surt sola, la consigna va en singular («Fes aquesta
resta.»); amb apartats, en plural («Fes aquestes restes.»). La clau i la graella de correcció les numeren 6a, 6b, 6c, i al
panell de la dreta cada pregunta porta l'etiqueta que té al full quan no
coincideix amb la posició. Passa amb els apartats del banc de repàs (f5-75a,
f5-75b…) i amb les variants d'un mateix generador; dos problemes de
*Comprensió lectora*, que no tenen consigna comuna, no s'agrupen. Per tenir-les
separades, desmarca *Agrupa apartats* a la secció *Format del full*.

**Temps estimat.** A dalt del panell, al costat de «La prova», surt quant
tardarà l'alumne a fer la prova contra la *Durada (minuts)* que té (per defecte
55, una hora de classe; es canvia a *Punts, temps i ordre*): en verd si hi cap, en ambre
si probablement no. Compta els minuts segons la *complexitat* de cada pregunta, no segons el perfil
de la prova: 3 minuts si és molt directa, 4 si és de complexitat mitjana i 5 si
demana més estratègia. És la `dif` (1-3) que cada pregunta del banc de `repas`
ja porta; el perfil (mínims, normal, exigent) només decideix quines preguntes
entren. El material propi no té una `dif` útil (és sempre 1) i compta pel seu
nivell (1-3). Una pregunta desconeguda compta 4. És una estimació: si amb els
teus grups les proves surten sistemàticament curtes o llargues, els tres valors
són a `MINUTS_COMPLEXITAT`, a `assets/js/composa.js`. Una prova de mínims de 10 preguntes surt a uns 42
minuts. La durada es desa amb *Desa com a valors inicials* i a l'adreça.

**El nivell d'una pregunta concreta.** Al panell de la dreta, clicant una
pregunta, s'obre amb un selector de nivell. Per defecte diu «General (1)»:
segueix la barreja del control de dalt. Si hi tries 1, 2 o 3, la
clava a aquell nivell i s'hi queda —«‹» i «⇄ Una altra» només oferiran preguntes
d'aquell nivell— fins que la tornis a posar a «general».

Serveix per al cas que ho va motivar: una prova de mínims amb un parell de
preguntes més exigents, sense haver de tocar el nivell general.

Els nivells que un contingut no té surten **desactivats**: no tots
en tenen els tres (vegeu les xifres del banc, a dalt). Angles de 1r d'ESO, per exemple, té 25 preguntes i totes de
nivell 1.

**Nivell de les preguntes.** No és el `dif` del banc de `repas`, que està
calibrat per a repàs a l'entrada de batxillerat. Aquí es recalcula a
`tools/compila.py` mesurant les dues coses que bloquegen un alumne amb
mancances grosses:

- **quant ha de llegir** — caràcters de l'encapçalament *i* de l'enunciat, i
  quantes dades ha de processar (una llista de 50 valors és lectura pura);
- **com són els nombres** — el més gran de l'enunciat, el més gran de la
  solució, el denominador més gran del resultat, si hi ha una arrel no exacta
  *donada a l'enunciat*, i si hi ha fraccions a l'enunciat quan el tema no són
  les fraccions.

L'última també ve del departament: `x/5 = 3` es resol en un pas, però una
equació amb denominadors no és de mínims per a qui ve de suspendre tot el curs.
Les fraccions només compten com a càrrega fora dels blocs on la fracció és el
contingut que s'avalua (la llista és `BLOCS_DE_FRACCIONS`, a
`tools/mapa_curricular.py`).

L'última distinció importa: `\sqrt{89}` com a **resultat** de la diagonal d'un
rectangle de 5×8 és normal i no penalitza; `\sqrt{164}` com a **alçada donada**
d'un trapezi és artificial i el treu de nivell 1. Els casos concrets que van
fixar aquesta calibració estan a `tools/tests.js`, a la llista `VEREDICTES`,
amb el motiu escrit al costat: si algú retoca la fórmula i torna a colar la
descomposició factorial de 3850 al nivell mínim, salta una prova.

| Perfil | Per a què serveix | Nivell mitjà mesurat (2n d'ESO) |
|---|---|---|
| `Mínims` | comprovar si ha assolit els mínims | 1,01 |
| `Equilibrat` | una recuperació normal | 1,25 |
| `Exigent` | pujar nota | 1,84 |

(Mitjana de 300 proves de 20 preguntes amb tot 2n d'ESO marcat.)

`Mínims` i `Equilibrat` viuen tots dos al nivell 1 a propòsit: aquests alumnes
no van aprovar les matemàtiques en cap moment del curs anterior.

**Reparteix les preguntes segons.** `Hores` fa servir les hores de classe del
document del departament: si Equacions són 9 h i Percentatges 4 h, la prova
respecta aquesta proporció. `Banc` reparteix segons quantes preguntes hi ha
disponibles. `Igual` dona el mateix nombre a cada contingut.

**Dos passamans que no es poden apagar.** Un ítem pot declarar que necessita
l'encapçalament (`capCal`: l'enunciat és una dada solta, com «$3850$») o que
necessita la figura (`figuraCal`: la pregunta *és* el dibuix). Aquests dos
elements es continuen imprimint encara que el professor apagui les opcions
corresponents, perquè si no el full sortiria amb preguntes que no es poden
respondre. Els declara el generador; per als ítems de `repas` els dedueix
el compilador. Una comprovació de `tests.js` recorre les quatre combinacions
dels dos interruptors i verifica que cap ítem no es quedi buit amb cap.

**Les accions de cada pregunta.** Al panell de la dreta, cada pregunta és
una fila plegada que només diu què és, de quin contingut i quant val.
Clicant-la (al panell o al mateix full) s'obre, es ressalta al full i
mostra tot el que s'hi pot fer: nivell, punts i aquests botons. Per plegar-la,
el botó `▴` de la fila, tornar-la a clicar o la tecla `Esc`.

| | Què fa | Al marge del full? |
|---|---|---|
| `‹` `⇄` | la pregunta anterior i la següent d'aquest contingut (dues fletxes que es creuen: canvia-la) | `⇄` sí |
| dau | uns altres nombres, **la mateixa pregunta** (material propi) | sí |
| `+` | **un apartat més**, a sota (a, b, c…): amb material propi, la mateixa pregunta amb uns altres nombres; amb el banc de `repas`, el següent apartat del mateix exercici | sí |
| `☆` | la fixa perquè sobrevisqui a `Ctrl+G` i als canvis de nivell o de repartiment | no |
| `↑ ↓` | la mou una posició | no |
| `✕` | la treu de la prova | sí |

Al marge esquerre del full només hi ha les que es fan mirant la pregunta
(`⇄`, dau, `+`, `✕`); abans n'hi havia set a cada pregunta i eren més soroll
que ajuda. Són icones dibuixades en SVG (`ICONA`, a `assets/js/full.js`) i
no caràcters: les fletxes circulars d'abans (⟳ ↻) no deien què feien.

**El `+` fa apartats.** No substitueix la pregunta: n'afegeix una altra variant
just a sota (o a sota de l'últim apartat del grup), i com que és el mateix
exercici amb la mateixa consigna, el full les agrupa soles: «2. Fes la
descomposició en factors primers. a) 24 b) 18 c) 100». Cada apartat té el seu
espai, els seus punts i les seves icones, i compta com una pregunta més.

Amb les preguntes del banc de `repas`, que són text fix i no poden canviar de
nombres, el `+` afegeix el següent apartat **del mateix exercici del banc** que
no sigui a la prova (f1-24a → f1-24b → f1-24c…), del mateix nivell si n'hi ha.
La gran majoria de preguntes de `repas` tenen germans així. Quan s'han acabat, el
`+` desapareix. Tampoc no surt on no hi ha consigna, que és el que uneix els
apartats (*Comprensió lectora*, per exemple). Amb *Agrupa apartats*
desmarcat, les variants surten com a preguntes separades.

**`‹` i `⇄` no tiren un dau cada cop.** L'atzar decideix una sola vegada en
quin ordre sortiran totes les preguntes del contingut, i els dos botons
recorren aquesta llista endavant i endarrere. Abans de repetir-ne cap, les
hauràs vistes totes: en un contingut de 31 preguntes calen 31 clics per
tornar a veure la primera. Amb una tria a l'atzar cada clic, el que sortia
era A, B, B, A, C, B, C — tres preguntes vistes de trenta-una.

Quan el contingut té material propi, la volta no s'acaba mai: en arribar al
final s'hi afegeixen variants noves en comptes de tornar a començar.

**La posició de cada pregunta és un camp** al panell de la dreta: escriure-hi
un número la porta allà d'una passa. Les fletxes `↑ ↓` són per a l'ajust fi;
per anar de la catorzena a la tercera no cal fer onze clics.

**Les preguntes noves s'insereixen al seu lloc**, no al final: si afegeixes un
contingut de 1r d'ESO a una prova de 2n, la pregunta va on li toca segons el
currículum. Amb l'ordre «Barrejat» o «De fàcil a difícil» s'afegeix al final,
perquè allà la posició curricular no vol dir res.

El dau només pot existir on la pregunta ve d'un generador. Les preguntes que
venen del banc de `repas` són text ja escrit i no es poden reparametritzar; les
pròpies sí, però el pou de cada generador té un límit: `genera.js --comprova`
llista els que donen menys de 20 preguntes diferents. Els generadors que trien d'una
llista d'enunciats fixos porten `tipus: 'llista'` i no tenen dau. Per decidir si una pregunta et va bé, l'has d'estar mirant.

El carril dels botons queda dins de la caixa de la pregunta (un `padding-left`
amb un `margin-left` negatiu igual), de manera que el contingut no es mou i
l'alçada tampoc —que és el que mesura el comptador de pàgines— però passar-hi
el ratolí ja compta com a estar sobre la pregunta. I la barra inactiva porta
`pointer-events:none`: amb l'espai de resposta a 0 la barra és més alta que la
pregunta, o sigui que sobresurt, i un element amb `opacity:0` segueix rebent
clics. `tools/prova.js` comprova tots els botons amb l'espai més atapeït.

Les icones fan 22 px, són gris fosc i van separades 15 px. Amb el ratolí a
sobre creixen un 20 %, amb vora blau fosc i fons blau clar: a 17 px, en gris
clar i enganxades gairebé no es veien.

Les instruccions per defecte són només «Instruccions: ». Una adreça o uns
valors inicials desats amb les instruccions llargues d'abans («Resol cada
exercici a l'espai…») es llegeixen amb les noves; si les havies retocat, es
conserven tal com les vas deixar.

En pantalla estreta el full es dibuixa a escala reduïda i uns botons de 22 px en
quedarien 12, o sigui que allà les icones del marge s'amaguen i les accions es
fan des del panell d'ajustos, obrint la pregunta.

**El «− 2 +» de cada contingut marcat** diu quantes preguntes en té la prova
i n'afegeix o en treu d'una en una. És el que cal quan la recuperació s'ha de
construir sobre els criteris concrets que l'alumne no va assolir, i no sobre un
total global. Als continguts no marcats no surt: marcar la casella ja hi posa
una pregunta.

**El nombre de pàgines** surt al costat del botó d'imprimir (només a la prova, i
només si té preguntes), amb un «≈»
que no és decoratiu: es calcula simulant la paginació —cada pregunta és un
bloc que no es parteix— i, contrastat contra 126 PDF reals, encerta el
96-98 % de les vegades. Quan falla és sempre una pàgina de menys. Afinar-ho
més voldria paginar de debò, i per a un número que serveix per decidir si val
la pena imprimir no compensa.

**Els punts es reparteixen.** `Igual` dona el mateix a totes (si el total no es reparteix exacte en quarts de punt, els quarts que sobren van a les preguntes de més nivell, i un avís diu quantes valen cada cosa); `Per nivell` fa
que una de nivell 3 valgui el doble que una d'1; `Per hores` segueix les hores
del contingut al currículum. I es pot **escriure el valor de qualsevol pregunta
a mà**: queda fixat (es marca en blau) i la resta es reparteixen el que sobra.

**+ Pregunta pròpia.** Escriu-hi l'enunciat i la solució; el LaTeX va entre
dòlars (`$x^2+1$`). Serveix per a allò que el banc no té. Les preguntes pròpies queden fixades i no es perden en regenerar.

---

## El que aquesta eina no fa

- **No corregeix.** El full de correcció porta la solució i els passos, però la
  correcció d'una resposta oberta és feina humana i ha de continuar sent-ho.
- **No sap qui és l'alumne.** No hi ha comptes, ni base de dades, ni res que
  surti del navegador. Si vols saber què ha practicat un alumne abans de decidir
  què li preguntes, això ho fa l'analitzador de `repas` amb el codi de
  verificació; són dues eines separades a propòsit.

---

## Avís

El **full de correcció** i el fitxer `assets/js/banc.js` porten totes les
solucions. Les solucions van codificades en base64 dins de `banc.js` — que és
higiene, no seguretat: qualsevol que sàpiga què és el base64 les llegeix. Si
publiques aquest lloc en un servidor, publica'l en un lloc que l'alumnat no
pugui obrir, igual que ja fas amb els `REVISIO-fullN.html` de `repas`.

El mateix val per al repositori de GitHub: si és **públic**, `banc.js` hi és a
la vista de tothom.

<!-- atribucio-centre:inici -->

---

Material desenvolupat per **David Arso Civil** per al Departament de Matemàtiques de l'INS Miquel Tarradell.
Contingut sota CC BY-NC-SA 4.0, codi sota llicència MIT. Vegeu [`LLICENCIA.md`](LLICENCIA.md).

<!-- atribucio-centre:final -->
