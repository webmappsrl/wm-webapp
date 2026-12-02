> Ticket: oc:9094
> Stato: approvata il 2026-12-02

# Link «Apri PDF» della traccia: API dello shard e colore primary

## Cosa cambia

Il link «Apri PDF» nei «Link utili» di una traccia apre la scheda PDF generata dallo shard su
cui gira l'app, invece di quella di Geohub, sia nella webapp sia nell'app. Su Geohub resta
com'è. Nella webapp il link prende il colore primary e il font degli altri link della sezione.

## Perché

La stampa PDF delle schede ora vive in wm-package (oc:8982), con la rotta `print.show`. Le app
che stanno su uno shard wm-package continuano però ad aprire il PDF di Geohub: un URL che per
quelle tracce non ha senso. Inoltre, nella webapp il link è l'unico della sezione con l'icona
grigia.

## Punto di partenza

- **wm-webapp**, `src/app/pages/map/map.page.html`: un `ion-item` proiettato dentro
  `<wm-track-properties>`, mostrato con `OPTIONS.print_track_enable`, con
  `href="https://geohub.webmapp.it/track/pdf/<id>/?app_id=<geohubId>"` scritto direttamente.
  Ha la classe `webmapp-track-download-urls-item` e l'icona `wm-icn icon-link`: la regola
  `.wm-feature-useful-urls-item ion-icon { color: var(--wm-color-primary) }` di
  `wm-feature-useful-urls` (wm-core) non lo raggiunge.
- **webmapp-app**, `core/src/app/pages/map/map.page.html`: stesso URL Geohub scritto
  direttamente, ma già con le classi `wm-feature-useful-urls-item`.
- **wm-package** (`develop`), `routes/print.php`: `GET <origin>/print/ec-track/<id>?lang=<lingua>`
  fa il redirect al PDF se è già generato, altrimenti accoda la generazione e mostra una pagina
  d'attesa. Risponde 404 se l'App ha la stampa spenta; `lang` deve essere una lingua dell'App,
  altrimenti vale quella di default. Il config espone `OPTIONS.ec_pdf_enabled` e, deprecato con lo
  stesso valore, `OPTIONS.print_track_enable`; i config di Geohub hanno solo il secondo.
- **wm-core**, `EnvironmentService`: conosce lo shard (`shardName`), il suo `origin`, e tratta
  `geohub` e `geohubdev` come shard vecchi (`_oldShardName`). Gli `origin` non sono uniformi: il
  maphub locale finisce con `/`, gli altri no.

## Requisiti

- <a id="r1"></a>**R1** — Sugli shard `geohub` e `geohubdev` il link «Apri PDF» apre lo stesso URL
  di oggi: `https://geohub.webmapp.it/track/pdf/<id>/?app_id=<geohubId>`.
- <a id="r2"></a>**R2** — Su ogni altro shard il link apre `<origin dello shard>/print/ec-track/<id>?lang=<lingua>`,
  dove la lingua è quella in cui l'utente vede l'app (la corrente, altrimenti quella di
  fallback), senza doppie barre qualunque sia la forma dell'`origin`.
- <a id="r3"></a>**R3** — Il link compare quando `OPTIONS.ec_pdf_enabled` è vero; se il config non
  ha `ec_pdf_enabled` (Geohub) vale `OPTIONS.print_track_enable`.
- <a id="r4"></a>**R4** — [UX] Nella webapp l'icona del link è nel colore primary e l'etichetta usa
  il font degli altri link di «Link utili».
- <a id="r5"></a>**R5** — [R1](#r1), [R2](#r2) e [R3](#r3) valgono identici nella webapp e nell'app.
- <a id="r6"></a>**R6** — L'URL del PDF si costruisce in un punto solo, in wm-core, usato da tutti e
  due i prodotti: nessun template lo compone più a mano.

## Rischi

- **Shard senza la rotta di stampa** (wm-package senza oc:8982: oggi carg, osm2cai2, ersaf): il
  loro config emette già `print_track_enable`, quindi con [R3](#r3) un'App con quel flag acceso
  mostra un link che risponde 404. Rischio accettato dal dev: si risolve aggiornando wm-package
  sullo shard.
- **Lingua corrente vuota al primo accesso**: `LangService` imposta solo la lingua di fallback
  finché l'utente non sceglie una lingua; per questo [R2](#r2) ripiega su quella.
- **Lingua non disponibile per l'App**: se la lingua corrente dell'app non è fra quelle dell'App,
  il backend usa la lingua di default; nessun errore.
- **Shard con la stampa non configurata** (niente TeX Live o coda `print`): il link compare solo
  con `ec_pdf_enabled` acceso, che oggi si accende solo da Nova e solo il superAdmin.

## Out of scope

- La stampa dei POI (`/print/ec-poi/<id>`): oggi nessun frontend ha quel link.
- Lo ZIP e la mappa d'insieme di più tracce (`/print/zip`, `/print/overview-map`).

## Moduli toccati

- **wm-core**: `feature-useful-urls/` (il link «Apri PDF» per le tracce EC, accanto a GPX, KML e
  GEOJSON), `track-properties/` (lo accende solo per le tracce EC, non per le UGC),
  `services/environment.service.ts` (shard vecchio o nuovo), una funzione pura che costruisce l'URL.
- **wm-types**: `src/config.ts` (`ec_pdf_enabled` in `OPTIONS`).
- **wm-webapp**: `src/app/pages/map/map.page.html`, `map.page.ts` (il link proiettato si toglie);
  puntatori dei submodule.
- **webmapp-app**: `core/src/app/pages/map/map.page.html`, `map.page.ts` (idem); puntatori dei
  submodule.

Il link resta dentro il blocco che `wm-track-properties` mostra solo con
`OPTIONS.download_track_enable`, come oggi: un'App con il download spento non lo vede.
