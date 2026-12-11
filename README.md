# Iliad: svuota segreteria

Elimina in un colpo solo tutti i messaggi della [segreteria telefonica Iliad](https://www.iliad.it/account/segreteria-telefonica).
Il sito li fa cancellare uno alla volta, con una conferma per ciascuno: se le chiamate indesiderate ti riempiono la
segreteria, è una perdita di tempo.

Chiede una sola conferma, poi fa le stesse richieste che farebbe il sito premendo ogni cestino. Gira nel tuo browser,
con il tuo accesso: non raccoglie e non invia dati ad altri.

> **I messaggi eliminati non si possono recuperare.**

## Installazione facile

**[Apri la pagina di installazione](https://andreasciamanna.github.io/iliad-svuota-segreteria/)** dal computer e trascina
il pulsante rosso sulla barra dei segnalibri.

(GitHub non permette di mettere il pulsante da trascinare direttamente in questo README.)

## Come si usa

1. Apri la [segreteria sul sito Iliad](https://www.iliad.it/account/segreteria-telefonica) ed entra nel tuo account.
2. Clicca «Svuota segreteria» nella barra dei segnalibri e conferma.
3. Aspetta senza chiudere la pagina: in alto vedi a che punto è, e alla fine la pagina si ricarica.

Se lo clicchi altrove non cancella niente: ti chiede se andare alla pagina della segreteria, dove va cliccato di nuovo.

## Installazione a mano

Crea un segnalibro qualsiasi, chiamalo «Svuota segreteria» e al posto dell'indirizzo incolla:

<!-- segnalibro:inizio -->
```text
javascript:(async%20function%20svuotaSegreteria()%20%7B%0A%20%20const%20PAGINA%20%3D%20%27%2Faccount%2Fsegreteria-telefonica%27%3B%0A%0A%20%20if%20(location.hostname%20!%3D%3D%20%27www.iliad.it%27%20%7C%7C%20location.pathname.replace(%2F%5C%2F%24%2F%2C%20%27%27)%20!%3D%3D%20PAGINA)%20%7B%0A%20%20%20%20if%20(confirm(%27Non%20sei%20sulla%20pagina%20della%20segreteria%20Iliad.%20Ci%20vado%20ora%3F%20Poi%20clicca%20di%20nuovo%20il%20segnalibro.%27))%20%7B%0A%20%20%20%20%20%20location.href%20%3D%20%27https%3A%2F%2Fwww.iliad.it%27%20%2B%20PAGINA%3B%0A%20%20%20%20%7D%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20if%20(window.svuotaInCorso)%20return%3B%0A%0A%20%20const%20messaggi%20%3D%20%5B...document.querySelectorAll(%27a%5Bdata-msg-id%5D%27)%5D%3B%0A%20%20if%20(!messaggi.length)%20return%20alert(%27Nessun%20messaggio%20da%20eliminare.%27)%3B%0A%0A%20%20const%20quanti%20%3D%20messaggi.length%20%3D%3D%3D%201%20%3F%20%27il%20messaggio%27%20%3A%20%27tutti%20i%20%27%20%2B%20messaggi.length%20%2B%20%27%20messaggi%27%3B%0A%20%20if%20(!confirm(%27Eliminare%20%27%20%2B%20quanti%20%2B%20%27%20della%20segreteria%3F%20Non%20si%20possono%20recuperare.%27))%20return%3B%0A%0A%20%20window.svuotaInCorso%20%3D%20true%3B%0A%20%20const%20avviso%20%3D%20document.createElement(%27div%27)%3B%0A%20%20avviso.style.cssText%20%3D%20%27position%3Afixed%3Btop%3A20px%3Bleft%3A20px%3Bright%3A20px%3Btext-align%3Acenter%3Bz-index%3A2147483647%3Bbackground%3Ablack%3Bcolor%3Awhite%3Bpadding%3A20px%3Bfont-size%3A22px%3Bborder-radius%3A10px%27%3B%0A%20%20document.body.appendChild(avviso)%3B%0A%0A%20%20let%20falliti%20%3D%200%3B%0A%20%20for%20(let%20i%20%3D%200%3B%20i%20%3C%20messaggi.length%3B%20i%2B%2B)%20%7B%0A%20%20%20%20avviso.textContent%20%3D%20%27Elimino%20il%20messaggio%20%27%20%2B%20(i%20%2B%201)%20%2B%20%27%20di%20%27%20%2B%20messaggi.length%20%2B%20%27%3A%20non%20chiudere%20la%20pagina%27%3B%0A%20%20%20%20try%20%7B%0A%20%20%20%20%20%20const%20url%20%3D%20new%20URL(messaggi%5Bi%5D.href)%3B%0A%20%20%20%20%20%20url.searchParams.set(%27id%27%2C%20messaggi%5Bi%5D.dataset.msgId)%3B%0A%20%20%20%20%20%20url.searchParams.set(%27action%27%2C%20%27delete%27)%3B%0A%20%20%20%20%20%20const%20risposta%20%3D%20await%20fetch(url%2C%20%7B%20headers%3A%20%7B%20%27X-Requested-With%27%3A%20%27XMLHttpRequest%27%20%7D%20%7D)%3B%0A%20%20%20%20%20%20if%20(!risposta.ok)%20falliti%2B%2B%3B%0A%20%20%20%20%7D%20catch%20(errore)%20%7B%0A%20%20%20%20%20%20falliti%2B%2B%3B%0A%20%20%20%20%7D%0A%20%20%7D%0A%0A%20%20if%20(falliti)%20alert(%27Eliminazioni%20non%20riuscite%3A%20%27%20%2B%20falliti%20%2B%20%27.%20Ricarica%20la%20pagina%20e%20riprova.%27)%3B%0A%20%20location.reload()%3B%0A%7D)()
```
<!-- segnalibro:fine -->

## Userscript (Tampermonkey, Violentmonkey, Greasemonkey)

Aggiunge il pulsante «Svuota segreteria» in basso a sinistra nella pagina della segreteria.

1. Installa [Tampermonkey](https://www.tampermonkey.net/), [Violentmonkey](https://violentmonkey.github.io/) o
   [Greasemonkey](https://addons.mozilla.org/firefox/addon/greasemonkey/) (solo Firefox).
2. Apri [iliad-svuota-segreteria.user.js](https://raw.githubusercontent.com/andreasciamanna/iliad-svuota-segreteria/main/iliad-svuota-segreteria.user.js)
   e conferma l'installazione.

Con Tampermonkey su Chrome può essere necessario attivare «Consenti script utente» nei dettagli dell'estensione.

## Perché lo spam finisce in segreteria

Quando il telefono riconosce una chiamata spam e la rifiuta senza squillare, per la rete è come se la linea fosse
occupata: la chiamata passa in segreteria. La rete non distingue i due casi, quindi non si può escludere dalla
segreteria solo le chiamate rifiutate.

Si può però togliere il trasferimento per linea occupata, e con quello anche le chiamate rifiutate:

1. Digita `*#67#`, premi il tasto di chiamata e annota il numero indicato: serve per tornare indietro.
2. Digita `##67#` e premi il tasto di chiamata.

Restano in segreteria le chiamate senza risposta e quelle a telefono spento o senza rete. Con l'avviso di chiamata
attivo (si controlla con `*#43#`), anche chi ti chiama mentre sei al telefono, se non rispondi, finisce in segreteria.
Per ripristinare: `**67*numero#`, con il numero annotato.

## Se smette di funzionare

Dipende da com'è fatta la pagina di Iliad: se il sito cambia, può non trovare più i messaggi.
[Apri una segnalazione](https://github.com/andreasciamanna/iliad-svuota-segreteria/issues), senza copiarci numeri di
telefono o altri dati personali.

## Per chi vuole modificarlo

Il codice è in `src/`. Dopo una modifica si rigenerano userscript, pagina e README e si lanciano le prove:

```bash
npm run build
```

```bash
npm test
```

Progetto indipendente, non collegato a Iliad. Licenza [MIT](LICENSE).
