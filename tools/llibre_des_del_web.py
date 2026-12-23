# -*- coding: utf-8 -*-
"""
Instantània dels títols del llibre, per a les línies «Per repassar».

  python3 tools/llibre_des_del_web.py <carpeta del repositori llibre>

Copia de `contingut/<curs>/course.json` els números i els títols de les
unitats i de les activitats publicades, i els desa a `tools/llibre/<curs>.json`.
Després cal `python3 tools/compila.py --nomes-propis`: si alguna activitat de
PER_REPASSAR ja no existeix, la compilació s'atura i diu quina.
"""
import json
import os
import sys

if len(sys.argv) != 2:
    sys.exit(__doc__)
AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
from mapa_curricular import CURS_CURT  # noqa: E402

for curs in CURS_CURT:
    ruta = os.path.join(sys.argv[1], "contingut", curs, "course.json")
    with open(ruta, encoding="utf-8") as f:
        d = json.load(f)
    out = {"label": d["label"], "prefix": d["pdfPrefix"],
           "units": [{"num": u["num"], "title": u["title"],
                      "activities": [{"num": a["num"], "title": a["title"]} for a in u["activities"]]}
                     for u in d["units"]]}
    with open(os.path.join(AQUI, "llibre", curs + ".json"), "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
        f.write("\n")
    print(f"tools/llibre/{curs}.json: {len(out['units'])} unitats, "
          f"{sum(len(u['activities']) for u in out['units'])} activitats")
