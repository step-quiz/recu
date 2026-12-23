# -*- coding: utf-8 -*-
"""
Què ha fet cada promoció, per al desplegable «Promoció» de l'eina.

  python3 tools/promocions.py "Seguiment continguts ESO.xlsx" [AAAA-MM-DD]

Llegeix el Seguiment de continguts, baixat de Google Sheets com a Excel
(Fitxer → Baixa → Microsoft Excel), i escriu `assets/js/promocions.js`. Hi
posa les promocions que encara no han acabat 4t en la data que es dona (avui,
si no se'n dona cap). Només llegeix les columnes Nivell, Sentit, Unitat i
l'estat dels grups: cap comentari i cap dada d'alumnes.

Estat d'un contingut de l'eina (una «Unitat» del Seguiment):
  fet    totes les files tenen «Fet» a tots els grups que consten  (no s'escriu)
  part   n'hi ha alguna de feta, però no totes
  no     cap fila no té «Fet» en cap grup
  sense  totes les files en blanc, en un curs que ja té files omplertes
D'un curs sense cap dada no s'escriu res. Si una unitat del Seguiment no
correspon a cap contingut, el programa s'atura i diu quina és: s'ha d'afegir a
UNITATS (o a FORA, si l'eina no en té cap).

Només fa servir la biblioteca estàndard de Python.
"""
import datetime
import json
import os
import re
import sys
import zipfile
from xml.etree import ElementTree

ARREL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# (nivell, sentit, unitat del Seguiment, sense accents ni majúscules) -> sabers.
# Els de 4t porten la terminació; la columna del grup diu si és A o B.
UNITATS = {
    ("1r", "numeric", "nombres naturals"): "1eso-num-naturals",
    ("1r", "numeric", "divisibilitat"): "1eso-num-divisibilitat",
    ("1r", "numeric", "nombres decimals"): "1eso-num-decimals",
    ("1r", "numeric", "fraccions"): "1eso-num-fraccions",
    ("1r", "numeric", "fraccions i decimals"): "1eso-num-fracdec",
    ("1r", "numeric", "arrel quadrada"): "1eso-num-arrel",
    ("1r", "espacial", "elements geometrics al pla"): "1eso-esp-elements",
    ("1r", "espacial", "angles"): "1eso-esp-angles",
    ("1r", "espacial", "poligons"): "1eso-esp-poligons",
    ("1r", "espacial", "triangles"): "1eso-esp-triangles",
    ("1r", "mesura", "magnituds i unitats"): "1eso-mes-magnituds",
    ("1r", "mesura", "escala"): "1eso-mes-escala",
    ("1r", "mesura", "calcul de perimetres"): "1eso-mes-perimetres",
    ("1r", "mesura", "calcul d'arees"): "1eso-mes-arees",
    ("1r", "mesura", "angles"): "1eso-mes-angles",
    ("1r", "algebraic", "llenguatge algebraic"): "1eso-alg-llenguatge",
    ("1r", "algebraic", "grafics i taules"): "1eso-alg-grafics",
    ("2n", "numeric", "divisibilitat"): "2eso-num-divisibilitat",
    ("2n", "numeric", "fraccions"): "2eso-num-fraccions",
    ("2n", "numeric", "percentatges"): "2eso-num-percentatges",
    ("2n", "numeric", "nombres enters"): "2eso-num-enters",
    ("2n", "numeric", "potencies"): "2eso-num-potencies",
    ("2n", "espacial", "vocabulari"): "2eso-esp-vocabulari",
    ("2n", "espacial", "poligons"): "2eso-esp-poligons",
    ("2n", "espacial", "triangles"): "2eso-esp-triangles",
    ("2n", "espacial", "circumferencia i cercle"): "2eso-esp-circumferencia",
    ("2n", "espacial", "poliedres"): "2eso-esp-poliedres",
    ("2n", "espacial", "cossos de revolucio"): "2eso-esp-revolucio",
    ("2n", "mesura", "perimetres i arees al pla"): "2eso-mes-arees",
    ("2n", "mesura", "arees i volums a l'espai"): "2eso-mes-volums",
    ("2n", "algebraic", "el pla cartesia"): "2eso-alg-placartesia",
    ("2n", "algebraic", "proporcionalitat"): "2eso-alg-proporcionalitat",
    ("2n", "algebraic", "llenguatge algebraic"): "2eso-alg-llenguatge",
    ("2n", "algebraic", "equacio de 1r grau"): "2eso-alg-equacions",
    ("2n", "estocastic", "variables estadistiques"): "2eso-est-variables",
    ("2n", "estocastic", "mesures de centralitzacio"): "2eso-est-centralitzacio",
    ("3r", "numeric", "nombres enters"): "3eso-num-enters",
    ("3r", "numeric", "notacio cientifica"): "3eso-num-cientifica",
    ("3r", "espacial", "semblanca"): "3eso-esp-semblanca",
    ("3r", "espacial", "moviments al pla"): "3eso-esp-moviments",
    ("3r", "mesura", "semblanca"): "3eso-mes-semblanca",
    ("3r", "algebraic", "funcio lineal i funcio afi"): "3eso-alg-lineal",
    ("3r", "algebraic", "llenguatge algebraic"): "3eso-alg-llenguatge",
    ("3r", "algebraic", "equacio de 1r grau"): "3eso-alg-equacions",
    ("3r", "algebraic", "sistema d'equacions de 1r grau"): "3eso-alg-sistemes",
    ("3r", "algebraic", "estudi d'una funcio"): "3eso-alg-funcions",
    ("3r", "estocastic", "experiments aleatoris"): "3eso-est-aleatoris",
    ("4t", "numeric", "el conjunt de nombres reals"): "num-reals",
    ("4t", "numeric", "logaritmes"): "num-logaritmes",
    ("4t", "numeric", "percentatge"): "num-percentatge",
    ("4t", "espacial", "repas previ a la trigonometria"): "esp-repas",
    ("4t", "mesura", "trigonometria"): "mes-trigonometria",
    ("4t", "algebraic", "llenguatge algebraic"): "alg-llenguatge",
    ("4t", "algebraic", "equacio de 2n grau"): "alg-equacio2",
    ("4t", "algebraic", "funcio quadratica"): "alg-quadratica",
    ("4t", "algebraic", "magnituds inversament proporcionals. hiperbola"): "alg-inversa",
    ("4t", "algebraic", "funcio exponencial i funcio logaritmica"): "alg-exponencial",
    ("4t", "estocastic", "variable estadistica quantitativa"): "est-variable",
    ("4t", "estocastic", "combinatoria"): "est-combinatoria",
    ("4t", "estocastic", "probabilitat"): "est-probabilitat",
}
# Unitats del Seguiment que l'eina no pregunta.
FORA = {"geogebra", "fotomatiques"}
# Columna (F, G…) -> prefix del curs a 4t.
COLUMNES_4T = {"H": "4eso-aca-", "I": "4eso-apl-", "J": "4eso-apl-"}

NS = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"
REL = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"


def plana(t):
    """Minúscules, sense accents ni espais de més, i amb l'apòstrof recte."""
    t = (t or "").replace("’", "'").lower()
    for a, b in zip("àáèéíïòóúüç", "aaeeiioouuc"):
        t = t.replace(a, b)
    return re.sub(r"\s+", " ", t).strip()


def llegeix_fulls(ruta):
    """{nom del full: [{columna: text}, …]} d'un .xlsx, amb els valors desats."""
    with zipfile.ZipFile(ruta) as z:
        textos = []
        if "xl/sharedStrings.xml" in z.namelist():
            arrel = ElementTree.fromstring(z.read("xl/sharedStrings.xml"))
            textos = ["".join(t.text or "" for t in si.iter(NS + "t")) for si in arrel]
        rel = {r.get("Id"): r.get("Target")
               for r in ElementTree.fromstring(z.read("xl/_rels/workbook.xml.rels"))}
        fulls = {}
        for f in ElementTree.fromstring(z.read("xl/workbook.xml")).iter(NS + "sheet"):
            desti = rel[f.get(REL + "id")].lstrip("/")
            if not desti.startswith("xl/"):
                desti = "xl/" + desti
            files = []
            for fila in ElementTree.fromstring(z.read(desti)).iter(NS + "row"):
                d = {}
                for c in fila.iter(NS + "c"):
                    v = c.find(NS + "v")
                    if c.get("t") == "s" and v is not None:
                        text = textos[int(v.text)]
                    elif c.get("t") == "inlineStr":
                        text = "".join(t.text or "" for t in c.iter(NS + "t"))
                    else:
                        text = v.text if v is not None else ""
                    if text:
                        d[re.match(r"[A-Z]+", c.get("r")).group()] = text
                files.append(d)
            fulls[f.get("name")] = files
    return fulls


def estat(files):
    """files: una llista d'estats per fila («Fet», «No fet», «Parcial»), sense els buits."""
    amb_dades = [f for f in files if f]
    if not amb_dades:
        return "sense"
    if not any("Fet" in f for f in amb_dades):
        return "no"
    if len(amb_dades) == len(files) and all(set(f) == {"Fet"} for f in files):
        return "fet"
    return "part"


def promocio(nom, files):
    per_saber = {}          # saber -> [estats de cada fila]
    for d in files:
        nivell = (d.get("A") or "")[:2]
        if nivell not in ("1r", "2n", "3r", "4t") or not d.get("E"):
            continue
        unitat = plana(d.get("D"))
        if unitat in FORA:
            continue
        clau = (nivell, plana(d.get("C")), unitat)
        if clau not in UNITATS:
            raise SystemExit(f"Full {nom}: no sé a quin contingut correspon {clau}. "
                             "Afegeix-ho a UNITATS (o a FORA) a tools/promocions.py.")
        if nivell == "4t":
            for pre in ("4eso-aca-", "4eso-apl-"):
                per_saber.setdefault(pre + UNITATS[clau], []).append(
                    [d[c].strip() for c, p in COLUMNES_4T.items() if p == pre and d.get(c)])
        else:
            per_saber.setdefault(UNITATS[clau], []).append(
                [d[c].strip() for c in ("F", "G") if d.get(c)])
    return per_saber


def main():
    if len(sys.argv) not in (2, 3):
        sys.exit(__doc__)
    data = sys.argv[2] if len(sys.argv) == 3 else datetime.date.today().isoformat()
    any_, mes = int(data[:4]), int(data[5:7])
    curs_actual = any_ if mes >= 9 else any_ - 1        # el curs 2026-27 és 2026

    ruta_mapa = os.path.join(ARREL, "assets", "js", "mapa.js")
    with open(ruta_mapa, encoding="utf-8") as f:
        ids_eina = set(re.findall(r'"id":"([\w-]+)"', f.read()))

    promocions = []
    for nom, files in llegeix_fulls(sys.argv[1]).items():
        if not re.fullmatch(r"\d{4}-\d{2}", nom) or int(nom[:4]) + 3 < curs_actual:
            continue
        per_saber = promocio(nom, files)
        curs_de = lambda s: s.rsplit("-", 2)[0]         # noqa: E731
        amb_dades = {curs_de(s) for s, fs in per_saber.items() if any(fs)}
        sabers = {}
        for s, fs in per_saber.items():
            if curs_de(s) not in amb_dades or s not in ids_eina:
                continue
            e = estat(fs)
            if e != "fet":
                sabers[s] = e
        promocions.append({"id": nom, "sabers": sabers})
        compte = {k: sum(1 for v in sabers.values() if v == k) for k in ("no", "part", "sense")}
        print(f"  {nom}: cursos amb dades {', '.join(sorted(amb_dades)) or 'cap'} · "
              f"{compte['no']} no fets, {compte['part']} en part, {compte['sense']} sense dades")

    promocions.sort(key=lambda p: p["id"])
    linies = [json.dumps(p, ensure_ascii=False, sort_keys=True) for p in promocions]
    with open(os.path.join(ARREL, "assets", "js", "promocions.js"), "w", encoding="utf-8") as f:
        f.write("/* Generat per tools/promocions.py a partir del Seguiment de continguts.\n"
                "   no: cap fila feta · part: feta en part · sense: sense dades. Els altres, fets. */\n"
                f'window.PROMOCIONS = {{"data": "{data}", "promocions": [\n  '
                + ",\n  ".join(linies) + "\n]};\n")
    print(f"assets/js/promocions.js: {len(promocions)} promocions")


if __name__ == "__main__":
    main()
