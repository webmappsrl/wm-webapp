# Le varianti per cliente di questa webapp: `camminiditalia` e `forestas`

> Il meccanismo dei file gemelli e il criterio per estrarre una classe base sono dominio della
> libreria: `src/app/shared/wm-core/docs/knowledge/varianti-per-shard.md`. Qui c'è come lo usa
> questo prodotto.

## Come funziona oggi

`angular.json` ha una configuration `camminiditalia`, dichiarata **sia** sotto
`architect.build.configurations` **sia** sotto `architect.serve.configurations`. I suoi
`fileReplacements` sostituiscono componenti del submodule `wm-core` con le varianti
`.camminiditalia.ts`; quali, lo dice `angular.json`.

`npm start` passa da `scripts/serve.js`, che legge `shardName` da `environment.ts` e lancia
`ng serve --configuration=<shardName>` se esiste una configuration di serve con quel nome — match
esatto, poi per prefisso per le varianti `dev`. Dato che `environment.ts` dichiara già
`shardName: 'camminiditalia'`, `npm start` builda con i componenti custom senza flag manuali.

Il deploy è uno script per bundle: `deploy-default.js` (generico, `scp -r` di tutto `www/`),
`deploy-camminiditalia.js` (`fileReplacements`, `rsync` più creazione della cartella remota via
`ssh mkdir -p`), il suo gemello `deploy-forestas.js` e `deploy.js` che li orchestra. `deploy-camminiditalia.js` ha due modi: senza
argomenti esclude ogni cartella `assets`, ed è quello di `npm run deploy` e della CI; con `--full`
(`npm run deploy-camminiditalia-full`) pubblica tutta la build e si lancia a mano. Il perché è
sotto.

**`forestas` segue lo stesso schema** (oc:9244): una configuration in `build` e in `serve`, con un solo
`fileReplacements` (`track-properties.component.ts`), scelta da `npm start` anche per `forestasdev` e
`forestasuat`. Va in `/var/www/html/forestas.webmapp.it/`, con `npm run deploy-forestas` o
`deploy-forestas-full`, e la leggono `map.sardegnasentieri.it`, `map.forestas.maphub.it`,
`*.forestasdev.webmapp.it` e `*.forestasuat.webmapp.it`. Quei domini non leggono più la cartella
comune: `deploy-default` da solo non li aggiorna. Da telefono `map.sardegnasentieri.it` riceve invece
il bundle web dell'app, documentato in `webmapp-app`.

**Un vhost spostato su una cartella dedicata tiene `Alias /.well-known/` verso
`app.geohub.webmapp.it`** (oc:9244): lì certbot scrive i file di verifica per il rinnovo, e lì stanno
`apple-app-site-association` e `assetlinks.json`, che nessun deploy copia. Prima di spostarlo serve un
deploy completo: quello automatico crea la cartella, ma senza `assets`.

## Perché così

- **Due deploy, non un'esclusione ancorata** (oc:9042): `--exclude assets` senza `/` iniziale
  escludeva anche `map-core/assets/`, e sulle track selezionate restavano i dischi bianchi senza la
  freccia. Il deploy automatico resta veloce e gli asset passano da un comando completo lanciato a
  mano, invece di `--exclude /assets`. Costo accettato: un asset nuovo non arriva in produzione
  finché qualcuno non lancia il completo, e nessun controllo lo segnala.

- **Niente equivalente di `profile.page.camminiditalia.ts`** (oc:8512): esiste in `webmapp-app`,
  ma questa webapp non ha una pagina «profile» — verificato, non applicabile. Nessuna modifica al
  submodule `wm-core` è stata necessaria.

## Il gemello in `webmapp-app`

`scripts/lib/run.js` e `scripts/serve.js` sono **lo stesso identico file** di
`webmapp-app/core/scripts/`. Non c'è alcuna astrazione condivisa fra i due repo: è una
duplicazione consapevole, e il rischio di drift è stato segnalato e accettato. Chi tocca uno dei
due controlli l'altro, perché niente lo segnalerà.

## Debito noto

- **Nessun test e nessun controllo sulle PR costruisce `camminiditalia` e `forestas`** (oc:8512,
  oc:9244): se in `wm-core` si rinominano o spostano i file `.camminiditalia.ts` o `.forestas.ts`, lo
  si scopre solo al deploy su `main`. Rischio accettato esplicitamente.
- **Fuori scope e a carico del developer** (oc:8512): il redirect server-side di
  `1.camminiditalia.webmapp.it` verso la cartella nuova e la verifica visiva della resa dei
  componenti. Anche il tema di camminiditalia era fuori scope, perché allora `src/theme/camminiditalia/`
  era una cartella vuota: **da oc:8613 non lo è più.** Il tema esiste, sta in `wm-core` insieme agli
  altri otto — vedi [css-custom-per-istanza.md](css-custom-per-istanza.md) — e arriva a entrambi i
  prodotti, quindi le sue regole si applicano anche qui. Sono quattro: tre sulla home, e la quarta
  — `wm-map-details wm-status-filter { display: none }` — sul pannello del dettaglio, dove però
  resta inerte, perché `wm-map-details` è il contenitore dell'app e qui non esiste.
