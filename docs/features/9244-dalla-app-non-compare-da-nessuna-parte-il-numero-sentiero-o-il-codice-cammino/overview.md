> Ticket: oc:9244
> Stato: approvata il 2026-12-29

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
- <a id="r2"></a>**R2** — Un comando pubblica solo Forestas nella cartella dedicata; una versione completa pubblica anche gli assets, come per `camminiditalia`.
- <a id="r3"></a>**R3** — `npm run deploy` e il deploy automatico su `main` pubblicano anche Forestas; il workflow accetta `forestas` come target singolo.
- <a id="r4"></a>**R4** — Da computer i quattro domini servono il bundle dedicato e mostrano bandierina e codice catastale su una traccia che li ha, con il titolo fermo durante lo scorrimento.
- <a id="r5"></a>**R5** — Il bundle generico e quello di `camminiditalia` non mostrano bandierina, riga «Codice catastale» né titolo fermo. Il template è condiviso, quindi il codice c'è ma resta spento.
- <a id="r6"></a>**R6** — La regola di oc:9169 per i telefoni su `map.sardegnasentieri.it` continua a funzionare dopo lo spostamento del vhost. Quale bundle riceve il telefono sta nell'overview di `webmapp-app`.

## Rischi
- **Vhost spostato su una cartella vuota o senza assets: sito Forestas giù.** Prima il deploy completo nella cartella nuova, poi i vhost uno per volta: dev, uat, produzione. Il deploy automatico crea la cartella ma senza assets: prima di ogni vhost si controlla che ci siano, dopo si prova anche `/map`. Prima di toccarli si salva una copia dei quattro vhost: il ritorno indietro è rimettere quella.
- **Dopo lo spostamento un deploy con `--target default` non aggiorna più Forestas.** Va scritto in `docs/knowledge/`; il deploy senza target continua a pubblicare tutto.
- **Un asset nuovo non arriva con il deploy automatico**, che esclude le cartelle `assets`: stesso limite accettato per `camminiditalia` (oc:9042).
- **`certbot --apache` sul server può modificare il vhost wildcard di `maphub.it`.** Qui i certificati esistono già: si cambia solo il `DocumentRoot`, senza lanciare certbot. Si legge però `/etc/letsencrypt/renewal/`: se il rinnovo usa la cartella attuale come webroot, va aggiornato.
- **Un target non riconosciuto nel workflow pubblica tutti i clienti.** In `deploy_prod.yml` vanno cambiati insieme le `options`, la regex di `--target` e la catena `if/elif`.
- **Il primo deploy completo parte dal computer del dev**, che ha modifiche locali in `environment.ts` e in `wm-types`: si fa da una copia pulita.

## Out of scope
- `1.forestas.webmapp.it`, che il 29/12/2026 non risponde in HTTPS.
- Larghezza del pannello su telefono in `map.forestas.maphub.it`: il tema la fissa a 521px anche adesso.
- Copertura CI o E2E della configuration `forestas`, assente anche per `camminiditalia`.

## Moduli toccati
Previsti:
- `angular.json`, `package.json`, `.gitignore`
- `scripts/deploy-forestas.js` (nuovo), `scripts/deploy.js`
- `.github/workflows/deploy_prod.yml`
- `docs/knowledge/`, `CLAUDE.md`
- puntatore del submodule `wm-core`
- fuori dal repo: cartella sul server e quattro vhost Apache
