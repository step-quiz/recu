# CLAUDE.md — recu

<!-- regles-comunes:inici -->
## Regles comunes de Step Quiz

*Aquest bloc és igual a tots els repositoris de `step-quiz`. Les regles específiques d'aquest
repositori, si n'hi ha més avall, manen sobre aquestes quan diuen una altra cosa.*

- **Llengua.** Parla amb l'usuari en català. Tot el que veu l'alumnat, també en català.
- **L'usuari.** David, llicenciat en Matemàtiques i professor d'ESO i Batxillerat a Catalunya.
  Programa en C i dissenya algorismes; d'HTML, CSS, JS, Git, GitHub, Codespaces i LaTeX en sap
  el que cal per fer-los servir, no més. Quan hagi de fer alguna cosa (pull, push, commit, pujar
  un ZIP, compilar…), dona-li els passos numerats, amb les ordres o els textos per copiar i
  enganxar, i explica què fa cada pas.
- **ZIP.** Els ZIP que lliuris, l'usuari els puja a `_uploads/` (GitHub → `_uploads/` →
  *Add file* → *Upload files*), i el workflow `unzip-upload.yml` els descomprimeix a l'arrel i en
  fa commit. Per tant, les rutes de dins del ZIP comencen a l'arrel del repositori (`js/app.js`,
  no `projecte/js/app.js`): cap carpeta que ho contingui tot. El que hi hagi a `.github/` s'ignora;
  els workflows es canvien des del web de GitHub.
- **Publicació.** Els webs es publiquen amb Cloudflare Pages a cada commit de `main`. Cap missatge
  de commit pot portar `[skip ci]`, `[ci skip]` ni `[cf-pages-skip]`, tampoc els dels workflows
  que desen fitxers generats: Cloudflare no publicaria aquell commit.
- **Webs estàtiques.** HTML, CSS i JavaScript sense compilació ni servidor, si aquest repositori
  no diu el contrari. Cap dada personal de l'alumnat en un repositori públic.
- **Documentació.** Si canvies el comportament, posa al dia el README i els documents que el
  descriuen en el mateix commit. Si el codi i un document no coincideixen, el que s'ha
  d'arreglar és el document.
- **Proves.** Abans de lliurar res, passa les proves del repositori i digues-ne el resultat.
<!-- regles-comunes:fi -->

## Aquest repositori

**Prova de recuperació — Matemàtiques 1r, 2n, 3r i 4t d'ESO (4t: Matemàtiques A i B).** Llegeix primer:

- [`README.md`](README.md)

Proves (des de l'arrel del repositori):

```
npx eslint                          # defects only (eslint.config.mjs); CI uses eslint@9
node tools/tests.js
node tools/genera.js --comprova
python3 tools/prova_compilacio.py   # necessita LaTeX
node tools/prova.js                 # necessita Playwright
```

## Technical invariants (for a cold-start agent)

Static single-page tool, no build step, no server. Break none of these:

1. **Double-click must work.** `index.html` is opened from `file://`. No ES modules, no `fetch()`, no bundler: every JS file is an IIFE that hangs one global on `window` (`MAPA`, `BANC`, `Atzar`, `GENERADORS`, `Composa`, `Full`). Load order is fixed in `index.html`: katex → `mapa.js` → `banc.js` → `atzar.js` → `generadors.js` → `composa.js` → `full.js` → `app.js`.
2. **Generated files are never edited by hand.** `assets/js/banc.js` and `assets/js/mapa.js` are written by `tools/compila.py`. Source of truth: `tools/mapa_curricular.py` (curriculum map, course titles, hours) and `assets/js/generadors.js` (own material). After touching either, run `python3 tools/compila.py --nomes-propis` (needs no sibling repos); a full compile needs `--repas ../repas-main --llibre ../llibre-main`.
3. **Compilation is deterministic** and `banc.js` must match `generadors.js`: `tools/prova_compilacio.py` fails otherwise. Never change the sequence of RNG calls inside an existing generator (`r.entre`, `r.tria`, …), even an unused one: it would change every compiled variant and every saved link that points to it.
4. **Difficulty level is measured in one place**: `calcula_nivell` in `tools/compila.py` (golden cases in `tools/tests.js`). Generators declare `nivell`, and the compiler checks it.
5. **Old URLs must keep opening.** The state lives in `location.hash` (base64 JSON, keys `q7`, `l`, `cp`, …). Readers validate every field and use prototype-less objects; add keys, never repurpose or remove them. Course ids `4eso-apl` / `4eso-aca` stay even though the UI says Matemàtiques A / B.
6. **No personal data of students** in the repo or in anything persisted (`localStorage` defaults exclude name, group, date).
7. **User-facing text is Catalan**; all text a teacher types is escaped (`esc()`) before it reaches `innerHTML`.

File map: `app.js` controller and state (rail, question list, sheet events, URL) · `composa.js` pure composition and scoring (no DOM) · `full.js` pure HTML of the test and the answer key · `generadors.js` 138 parametric generators (`reg({id, sabers, nivell, cap, fn})`) · `atzar.js` seeded RNG · `assets/css/eina.css` screen + paper, `imprimir.css` print only.
