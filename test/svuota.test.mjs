// Prove sui file generati, con una pagina finta: nessuna richiesta esce dal computer.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

const leggi = (file) => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const href = leggi('docs/index.html').match(/id="segnalibro" href="([^"]+)"/)[1];
const segnalibro = decodeURIComponent(href.replace(/^javascript:/, ''));

function pagina({ host = 'www.iliad.it', messaggi = 0, conferma = true, esito = () => ({ ok: true }) } = {}) {
  const stato = { richieste: [], domande: [], avvisi: [], aggiunti: [], ricaricata: false };
  const link = Array.from({ length: messaggi }, (_, i) => ({
    href: 'https://www.iliad.it/account/segreteria-telefonica/messaggio_vocale',
    dataset: { msgId: String(i + 1) },
  }));
  const contesto = {
    URL,
    window: {},
    location: {
      hostname: host,
      pathname: '/account/segreteria-telefonica',
      href: '',
      reload: () => { stato.ricaricata = true; },
    },
    document: {
      querySelectorAll: () => link,
      querySelector: () => link[0] ?? null,
      createElement: () => ({ style: {}, addEventListener(_, f) { this.clic = f; } }),
      body: { appendChild: (e) => stato.aggiunti.push(e) },
    },
    confirm: (testo) => { stato.domande.push(testo); return conferma; },
    alert: (testo) => stato.avvisi.push(testo),
    fetch: async (url) => { stato.richieste.push(String(url)); return esito(stato.richieste.length); },
  };
  vm.createContext(contesto);
  return { stato, contesto, esegui: (codice) => vm.runInContext(codice, contesto) };
}

test('elimina ogni messaggio dopo una sola conferma', async () => {
  const p = pagina({ messaggi: 3 });
  await p.esegui(segnalibro);
  assert.equal(p.stato.domande.length, 1);
  assert.deepEqual(p.stato.richieste.map((u) => new URL(u).search),
    ['?id=1&action=delete', '?id=2&action=delete', '?id=3&action=delete']);
  assert.ok(p.stato.ricaricata);
});

test('senza conferma non elimina niente', async () => {
  const p = pagina({ messaggi: 3, conferma: false });
  await p.esegui(segnalibro);
  assert.equal(p.stato.richieste.length, 0);
});

test('su un altro sito non elimina niente e propone di andare alla segreteria', async () => {
  const p = pagina({ host: 'example.com', messaggi: 3 });
  await p.esegui(segnalibro);
  assert.equal(p.stato.richieste.length, 0);
  assert.equal(p.contesto.location.href, 'https://www.iliad.it/account/segreteria-telefonica');
});

test('conta le eliminazioni non riuscite e prosegue', async () => {
  const p = pagina({
    messaggi: 3,
    esito: (n) => { if (n === 1) throw new Error('rete'); return { ok: n !== 2 }; },
  });
  await p.esegui(segnalibro);
  assert.equal(p.stato.richieste.length, 3);
  assert.match(p.stato.avvisi[0], /non riuscite: 2/);
});

test('lo userscript aggiunge il pulsante solo se ci sono messaggi', async () => {
  const codice = leggi('iliad-svuota-segreteria.user.js');
  const vuota = pagina();
  vuota.esegui(codice);
  assert.equal(vuota.stato.aggiunti.length, 0);

  const piena = pagina({ messaggi: 2 });
  piena.esegui(codice);
  assert.equal(piena.stato.richieste.length, 0);
  await piena.stato.aggiunti[0].clic();
  assert.equal(piena.stato.richieste.length, 2);
});
