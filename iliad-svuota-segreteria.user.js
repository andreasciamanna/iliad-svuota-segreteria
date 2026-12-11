// ==UserScript==
// @name         Iliad: svuota segreteria
// @namespace    https://github.com/andreasciamanna/iliad-svuota-segreteria
// @version      1.0.0
// @description  Aggiunge un pulsante per eliminare tutti i messaggi della segreteria telefonica Iliad
// @author       andreasciamanna
// @license      MIT
// @match        https://www.iliad.it/account/segreteria-telefonica*
// @grant        none
// @homepageURL  https://github.com/andreasciamanna/iliad-svuota-segreteria
// @downloadURL  https://raw.githubusercontent.com/andreasciamanna/iliad-svuota-segreteria/main/iliad-svuota-segreteria.user.js
// @updateURL    https://raw.githubusercontent.com/andreasciamanna/iliad-svuota-segreteria/main/iliad-svuota-segreteria.user.js
// ==/UserScript==

// Elimina tutti i messaggi della segreteria Iliad facendo, uno dopo l'altro,
// le stesse richieste che fa il sito quando si preme il cestino.
async function svuotaSegreteria() {
  const PAGINA = '/account/segreteria-telefonica';

  if (location.hostname !== 'www.iliad.it' || location.pathname.replace(/\/$/, '') !== PAGINA) {
    if (confirm('Non sei sulla pagina della segreteria Iliad. Ci vado ora? Poi clicca di nuovo il segnalibro.')) {
      location.href = 'https://www.iliad.it' + PAGINA;
    }
    return;
  }

  if (window.svuotaInCorso) return;

  const messaggi = [...document.querySelectorAll('a[data-msg-id]')];
  if (!messaggi.length) return alert('Nessun messaggio da eliminare.');

  const quanti = messaggi.length === 1 ? 'il messaggio' : 'tutti i ' + messaggi.length + ' messaggi';
  if (!confirm('Eliminare ' + quanti + ' della segreteria? Non si possono recuperare.')) return;

  window.svuotaInCorso = true;
  const avviso = document.createElement('div');
  avviso.style.cssText = 'position:fixed;top:20px;left:20px;right:20px;text-align:center;z-index:2147483647;background:black;color:white;padding:20px;font-size:22px;border-radius:10px';
  document.body.appendChild(avviso);

  let falliti = 0;
  for (let i = 0; i < messaggi.length; i++) {
    avviso.textContent = 'Elimino il messaggio ' + (i + 1) + ' di ' + messaggi.length + ': non chiudere la pagina';
    try {
      const url = new URL(messaggi[i].href);
      url.searchParams.set('id', messaggi[i].dataset.msgId);
      url.searchParams.set('action', 'delete');
      const risposta = await fetch(url, { headers: { 'X-Requested-With': 'XMLHttpRequest' } });
      if (!risposta.ok) falliti++;
    } catch (errore) {
      falliti++;
    }
  }

  if (falliti) alert('Eliminazioni non riuscite: ' + falliti + '. Ricarica la pagina e riprova.');
  location.reload();
}

// Solo userscript: aggiunge il pulsante alla pagina della segreteria.
if (document.querySelector('a[data-msg-id]')) {
  const pulsante = document.createElement('button');
  pulsante.type = 'button';
  pulsante.textContent = 'Svuota segreteria';
  pulsante.style.cssText = 'position:fixed;bottom:20px;left:20px;z-index:2147483646;background:#c00;color:#fff;border:0;border-radius:8px;padding:14px 22px;font-size:18px;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.3)';
  pulsante.addEventListener('click', svuotaSegreteria);
  document.body.appendChild(pulsante);
}
