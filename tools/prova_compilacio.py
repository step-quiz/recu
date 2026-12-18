# -*- coding: utf-8 -*-
"""
Els fitxers generats estan al dia i la compilació és determinista.

    python3 tools/prova_compilacio.py

Torna a compilar el material propi (`compila.py --nomes-propis`) en una
carpeta temporal, dues vegades i amb dues llavors de hash de Python
diferents, i comprova que totes dues sortides siguin idèntiques, byte a
byte, als `assets/js/banc.js` i `assets/js/mapa.js` del repositori.

Atrapa dues coses:
  - algú ha tocat `assets/js/generadors/` o `mapa_curricular.py` i no ha
    recompilat: el navegador faria servir un generador que el catàleg no
    coneix, o un títol que el mapa no diu;
  - la compilació ha deixat de ser determinista. Ja va passar: les
    variants d'un generador s'ordenaven com sortien d'un `set`, i un mateix
    codi de prova canviava de preguntes després de cada recompilació.

No comprova la part de `repas` (cal repas-main i llibre-main); aquesta la
dona per bona tal com és a `banc.js`.
"""
import filecmp
import os
import shutil
import subprocess
import sys
import tempfile

ARREL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GENERATS = ("banc.js", "mapa.js", "referencies.json")


def compila_a(carpeta, llavor_hash):
    for f in GENERATS:
        shutil.copy(os.path.join(ARREL, "assets", "js", f), carpeta)
    entorn = dict(os.environ, PYTHONHASHSEED=str(llavor_hash), PYTHONDONTWRITEBYTECODE="1")
    subprocess.run([sys.executable, os.path.join(ARREL, "tools", "compila.py"),
                    "--nomes-propis", "--sortida", carpeta],
                   check=True, capture_output=True, text=True, env=entorn)


def main():
    fallades = 0
    for llavor in (1, 2):
        with tempfile.TemporaryDirectory() as tmp:
            compila_a(tmp, llavor)
            for f in GENERATS:
                igual = filecmp.cmp(os.path.join(tmp, f),
                                    os.path.join(ARREL, "assets", "js", f), shallow=False)
                print(f"  {'ok   ' if igual else 'FALLA'} {f} al dia (PYTHONHASHSEED={llavor})")
                fallades += not igual
    # El bloc de xifres del README ha de ser el que surt dels fitxers generats.
    bloc = subprocess.run([sys.executable, os.path.join(ARREL, "tools", "compila.py"), "--xifres"],
                          check=True, capture_output=True, text=True,
                          env=dict(os.environ, PYTHONDONTWRITEBYTECODE="1")).stdout.strip()
    with open(os.path.join(ARREL, "README.md"), encoding="utf-8") as f:
        al_dia = bloc in f.read()
    print(f"  {'ok   ' if al_dia else 'FALLA'} el bloc de xifres del README està al dia")
    fallades += not al_dia
    # El mesurador de nivell llegeix una fracció com dos nombres: abans
    # llegia \dfrac{12}{18} com 1218, i 19 ítems pujaven de nivell per això.
    sys.path.insert(0, os.path.join(ARREL, "tools"))
    sys.dont_write_bytecode = True
    from compila import text_pla
    fraccio = text_pla(r"$\dfrac{12}{18}+\frac{3}{4}$") == "12 18+ 3 4"
    print(f"  {'ok   ' if fraccio else 'FALLA'} el mesurador llegeix una fracció com dos nombres")
    fallades += not fraccio
    if fallades:
        print("\nCal recompilar:  python3 tools/compila.py --nomes-propis\n"
              "Si després d'això segueix fallant amb una sola de les llavors, "
              "la compilació ha deixat de ser determinista.")
    print(f"\n{2 * len(GENERATS) + 2 - fallades} correctes, {fallades} fallades")
    sys.exit(1 if fallades else 0)


if __name__ == "__main__":
    main()
