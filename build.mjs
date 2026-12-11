// Genera da src/ lo userscript, la pagina d'installazione e il segnalibro nel README.
import { readFileSync, writeFileSync } from 'node:fs';

const leggi = (file) => readFileSync(new URL(file, import.meta.url), 'utf8');
const scrivi = (file, testo) => writeFileSync(new URL(file, import.meta.url), testo);

const REPO = 'andreasciamanna/iliad-svuota-segreteria';
const VERSIONE = JSON.parse(leggi('package.json')).version;
const NOME_SCRIPT = 'iliad-svuota-segreteria.user.js';
const URL_SCRIPT = `https://raw.githubusercontent.com/${REPO}/main/${NOME_SCRIPT}`;

const funzione = leggi('src/svuota.js');
const segnalibro = 'javascript:' + encodeURIComponent(`(${funzione.slice(funzione.indexOf('async function')).trim()})()`).replace(/'/g, '%27');

scrivi(NOME_SCRIPT, `// ==UserScript==
// @name         Iliad: svuota segreteria
// @namespace    https://github.com/${REPO}
// @version      ${VERSIONE}
// @description  Aggiunge un pulsante per eliminare tutti i messaggi della segreteria telefonica Iliad
// @author       andreasciamanna
// @license      MIT
// @match        https://www.iliad.it/account/segreteria-telefonica*
// @grant        none
// @homepageURL  https://github.com/${REPO}
// @downloadURL  ${URL_SCRIPT}
// @updateURL    ${URL_SCRIPT}
// ==/UserScript==

${funzione}
${leggi('src/pulsante.js')}`);

scrivi('docs/index.html', leggi('src/pagina.html')
  .replaceAll('{{SEGNALIBRO}}', () => segnalibro)
  .replaceAll('{{URL_SCRIPT}}', () => URL_SCRIPT));

scrivi('README.md', leggi('README.md').replace(
  /(<!-- segnalibro:inizio -->)[\s\S]*(<!-- segnalibro:fine -->)/,
  (_, inizio, fine) => `${inizio}\n\`\`\`text\n${segnalibro}\n\`\`\`\n${fine}`));
