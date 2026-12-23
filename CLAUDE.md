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

- [`README.md`](README.md) — technical reference (English)
- [`MANUAL.md`](MANUAL.md) — teacher manual (Catalan); update it when user-visible behaviour changes
- [`CHANGELOG.md`](CHANGELOG.md) — history; add an entry for every change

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

1. **Double-click must work.** `index.html` is opened from `file://`. No ES modules, no `fetch()`, no bundler: every JS file is an IIFE that hangs one global on `window` (`MAPA`, `BANC`, `Atzar`, `GENERADORS` with its internal `GENERADORS_NUCLI`, `Composa`, `CONSIGNES`, `PROMOCIONS`, `Full`, and `RecuApp` for the controller). Load order is fixed in `index.html`: katex → `mapa.js` → `banc.js` → `atzar.js` → `generadors/nucli.js` → the other `generadors/*.js` → `composa.js` → `consignes.js` → `promocions.js` → `full.js` → `app-estat.js` → `app-composicio.js` → `app-continguts.js` → `app-llista.js` → `app-full.js` → `app.js`.
   Controller convention: each `app-*.js` is `(function (A) {…})(window.RecuApp)`. A binding used only in its file stays local; a function used by other files is exported at the end (`A.f = f;`) and called elsewhere as `A.f()`; a constant from an earlier file is aliased at the top (`var estat = A.estat;`); shared mutable state lives only as `A.x` (`A.oberta`, `A.zoom`, `A.valorsInicials`). ESLint `no-undef` catches a missing export.
8. **Every user action ends in `aplica(abast)`** (`app-estat.js`): `'llista'`, `'punts'`, `'pinta'`, `'full'` or `'desa'`. It redistributes points, repaints, writes the URL and records undo history (a stack of URL hashes; undo re-reads the previous hash). Do not call `pinta()` + `desaAlHash()` by hand from a handler.
2. **Generated files are never edited by hand.** `assets/js/banc.js`, `assets/js/mapa.js`, `assets/js/referencies.json` and the figures block of `README.md` are written by `tools/compila.py`; `assets/js/promocions.js` by `tools/promocions.py` (input: the *Seguiment* XLSX, never committed). `BANC.versio` is a hash of the items; links store it (`bv`) and warn when it differs. The full compile reads the git submodule `tools/repas` (`git submodule update --init`). Source of truth: `tools/mapa_curricular.py` (curriculum map, course titles, hours) and `assets/js/generadors/` (own material). After touching either, run `python3 tools/compila.py --nomes-propis` (needs no sibling repos); without the submodule, point the full compile at a checkout with `--repas <path>` (`--llibre` is optional).
3. **Compilation is deterministic** and `banc.js` must match the generators: `tools/prova_compilacio.py` fails otherwise. Never change the sequence of RNG calls inside an existing generator (`r.entre`, `r.tria`, …), even an unused one: it would change every compiled variant and every saved link that points to it.
4. **Difficulty level is measured in one place**: `calcula_nivell` in `tools/compila.py` (golden cases in `tools/tests.js`). Generators declare `nivell`, and the compiler checks it. New generators go at the END: in the last file of `assets/js/generadors/`, or in a new file whose `<script>` goes last in `index.html` (`tools/carrega_generadors.js` reads that order for Node). Their `ex` number is their registration order. A generator whose variants are fixed texts must declare `tipus: 'llista'` (no dice in the UI); `genera.js --comprova` enforces it both ways. Generator files share the internal namespace `A = GENERADORS_NUCLI`: a helper that a later file needs is exported on `A` by the file that defines it (`3r-funcions.js` exports `svgPla`, `tracaFuncio`, `puntMarcat`, `finestra`, `polinomiTex` for `3r-nuclears.js`); the rest stays file-local.
5. **Old URLs must keep opening.** The state lives in `location.hash` (base64 JSON, keys `q7`, `l`, `cp`, …). Readers validate every field and use prototype-less objects; add keys, never repurpose or remove them. Course ids `4eso-apl` / `4eso-aca` stay even though the UI says Matemàtiques A / B.
6. **No personal data of students** in the repo or in anything persisted (`localStorage` defaults exclude name, group, date).
7. **User-facing text is Catalan**; all text a teacher types is escaped (`esc()`) before it reaches `innerHTML`.

File map: `app-estat.js` indexes, state, `aplica`, undo, URL · `app-composicio.js` picking/adjusting/reordering questions · `app-continguts.js` curriculum rail and cohort selector · `app-llista.js` panel list · `app-full.js` sheet, page count, zoom, controls · `app.js` events and boot · `composa.js` pure composition and scoring (no DOM) · `consignes.js` singular form of plural instructions (add an entry for every new plural `cap`) · `full.js` pure HTML of the test and the answer key · `generadors/` parametric generators (`nucli.js` + content files; `reg({id, sabers, nivell, cap, fn})`) · `atzar.js` seeded RNG · `assets/css/eina.css` screen + paper, `imprimir.css` print only.
