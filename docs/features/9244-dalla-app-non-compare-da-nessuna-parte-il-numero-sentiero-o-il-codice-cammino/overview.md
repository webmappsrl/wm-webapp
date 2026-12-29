> Ticket: oc:9244
> Stato: chiusa il 2026-12-29 · approvata il 2026-12-29

# Webapp: build e deploy dedicati per Forestas

> Il comportamento del dettaglio sta nell'overview di `wm-core`, stessa cartella. Qui c'è come questo prodotto lo attiva e lo pubblica.

## Cosa cambia
La webapp di Forestas ha un bundle proprio, costruito con la variante `.forestas` e pubblicato in
una cartella dedicata del server, `/var/www/html/forestas.webmapp.it/`, come `camminiditalia`. I quattro domini Forestas leggono da lì.

## Perché
I `fileReplacements` agiscono al momento del build: il bundle generico serve molti clienti e non può
contenere la variante. Il dev ha deciso di coprire app e webapp, così lo stesso sentiero appare
uguale nei due prodotti.

## Punto di partenza
- `angular.json` ha una sola configuration per cliente, `camminiditalia`, in `build` e in `serve`.
- `scripts/deploy.js` lancia `deploy-default.js` e `deploy-camminiditalia.js`; `.github/workflows/deploy_prod.yml` accetta i target `all`, `default`, `camminiditalia`.
- `map.sardegnasentieri.it`, `map.forestas.maphub.it`, `1.forestasuat.webmapp.it` e `1.forestasdev.webmapp.it` servono oggi il bundle generico (verificato il 29/12/2026: stesso `main`), ma solo da computer.
- Da telefono `map.sardegnasentieri.it` riceve il bundle web dell'app, per la regola Apache di oc:9169 (`/etc/apache2/oc9169/map-mobile.conf`); `1.forestasuat` e `1.forestasdev` rimandano a `1.mobile.webmapp.it`. `map.forestas.maphub.it` serve la webapp anche ai telefoni.

## Requisiti
- <a id="r1"></a>**R1** — `npm start` con `shardName` `forestas`, `forestasdev` o `forestasuat` avvia l'app con la variante `.forestas`.
  - Verifica: [angular.json](../../../angular.json) › `app:build:forestas`
- <a id="r2"></a>**R2** — Un comando pubblica solo Forestas nella cartella dedicata; una versione completa pubblica anche gli assets, come per `camminiditalia`.
  - Verifica: [deploy-forestas.js](../../../scripts/deploy-forestas.js) › `--full`
  - Verifica: a mano — agente, 2026-12-29: deploy completo da una copia pulita, 1605 file uguali al build
- <a id="r3"></a>**R3** — `npm run deploy` e il deploy automatico su `main` pubblicano anche Forestas; il workflow accetta `forestas` come target singolo.
  - Verifica: [deploy.js](../../../scripts/deploy.js) › `scripts/deploy-forestas.js`
  - Verifica: [deploy_prod.yml](../../../.github/workflows/deploy_prod.yml) › `npm run deploy-forestas`
- <a id="r4"></a>**R4** — Da computer i quattro domini servono il bundle dedicato e mostrano bandierina e codice catastale su una traccia che li ha, con il titolo fermo durante lo scorrimento.
  - Verifica: a mano — agente, 2026-12-29: traccia 90 sui quattro domini, bandierina, codice e titolo fermo a 600px di scorrimento
- <a id="r5"></a>**R5** — Il bundle generico e quello di `camminiditalia` non mostrano bandierina, riga «Codice catastale» né titolo fermo. Il template è condiviso, quindi il codice c'è ma resta spento.
  - Verifica: wm-core track-properties-base.component.spec.ts › `il default non mostra la bandierina anche se la traccia ha ref`
  - Verifica: a mano — agente, 2026-12-29: build generico, traccia con codice, nessuna differenza
- <a id="r6"></a>**R6** — La regola di oc:9169 per i telefoni su `map.sardegnasentieri.it` continua a funzionare dopo lo spostamento del vhost. Quale bundle riceve il telefono sta nell'overview di `webmapp-app`.
  - Verifica: a mano — agente, 2026-12-29: `/` e `/map` con user agent iPhone e Android ricevono il bundle dell'app; dev, su un telefono vero

## Rischi
Superati quelli del passaggio sul server. Restano aperti, scritti in `docs/knowledge/variante-camminiditalia.md`:
- **Un deploy con `--target default` non aggiorna più Forestas**; quello senza target pubblica tutto.
- **Un asset nuovo non arriva con il deploy automatico**, che esclude le cartelle `assets`: serve `npm run deploy-forestas-full`.
- **Un target non riconosciuto nel workflow pubblica tutti i clienti**: è fra i follow-up di [notes.md](notes.md#follow-up).

## Out of scope
- `1.forestas.webmapp.it`, che il 29/12/2026 non risponde in HTTPS.
- Larghezza del pannello su telefono in `map.forestas.maphub.it`: il tema la fissa a 521px anche adesso.
- Copertura CI o E2E della configuration `forestas`, assente anche per `camminiditalia`.

## Moduli toccati
- `angular.json`, `package.json`, `.gitignore`
- `scripts/deploy-forestas.js` (nuovo), `scripts/deploy.js`
- `.github/workflows/deploy_prod.yml`
- `docs/knowledge/variante-camminiditalia.md`, `docs/knowledge/ci-e-deploy.md`, `CLAUDE.md`
- puntatore del submodule `wm-core`
- fuori dal repo: `/var/www/html/forestas.webmapp.it/` e i vhost dei quattro domini
