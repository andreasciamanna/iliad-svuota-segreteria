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
