/* ===========================================================================
   Carrega els generadors amb Node, en el mateix ordre que el navegador.

   La llista de fitxers NO es repeteix aquí: es llegeix de les etiquetes
   <script src="assets/js/generadors/…"> d'index.html, que és l'única font.
   Afegir un fitxer de generadors és afegir-ne l'etiqueta a index.html.

       const GEN = require('./carrega_generadors');   // window.GENERADORS
   =========================================================================== */
'use strict';

const fs = require('fs');
const path = require('path');

const arrel = path.resolve(__dirname, '..');
if (!global.window) global.window = global;
if (!global.Atzar) require(path.join(arrel, 'assets/js/atzar.js'));

const html = fs.readFileSync(path.join(arrel, 'index.html'), 'utf8');
const fitxers = [...html.matchAll(/<script src="(assets\/js\/generadors\/[^"]+\.js)"><\/script>/g)].map(m => m[1]);
if (!fitxers.length || !/nucli\.js$/.test(fitxers[0])) {
  throw new Error('index.html no carrega assets/js/generadors/nucli.js el primer');
}
fitxers.forEach(f => require(path.join(arrel, f)));

module.exports = global.GENERADORS;
