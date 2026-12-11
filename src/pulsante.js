// Solo userscript: aggiunge il pulsante alla pagina della segreteria.
if (document.querySelector('a[data-msg-id]')) {
  const pulsante = document.createElement('button');
  pulsante.type = 'button';
  pulsante.textContent = 'Svuota segreteria';
  pulsante.style.cssText = 'position:fixed;bottom:20px;left:20px;z-index:2147483646;background:#c00;color:#fff;border:0;border-radius:8px;padding:14px 22px;font-size:18px;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.3)';
  pulsante.addEventListener('click', svuotaSegreteria);
  document.body.appendChild(pulsante);
}
