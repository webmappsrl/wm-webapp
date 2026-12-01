> Ticket: oc:9073
> Stato: approvata il 2026-11-30

# Aggiornamento dipendenze app: Angular, Ionic, Capacitor, OpenLayers e plugin — webapp

## Cosa cambia

La webapp passa alle stesse versioni dell'app: Angular 22, Ionic 9, Capacitor 8, OpenLayers 10,
NgRx 22, la versione di TypeScript richiesta da Angular 22, e le ultime versioni del resto (Swiper,
Cypress, `ol-ext`, tool di build e test). Monta i commit di `map-core`, `wm-core` e `wm-types`
aggiornati nello stesso ticket. Il comportamento resta quello di prima.

L'overview completa del ticket, con il perché e i requisiti comuni, è nel repo dell'app:
`webmapp-app/docs/features/9073-aggiornamento-dipendenze-app-angular-ionic-capacitor-openlayers-e-plugin/overview.md`.

## Perché

Deciso allo scrum del 2026-11-30: l'aggiornamento prepara l'uso delle mappe vettoriali in app e
webapp. La webapp è nello stesso ticket perché `map-core` e `wm-core` sono condivisi: il codice
adattato a OpenLayers 10 e ad Angular 22 non compila contro le versioni che la webapp ha oggi.

## Punto di partenza

- `package.json`: Angular ^20.3.16, Ionic ^8.7.16, Capacitor ^7.4.5, `ol` 7.1.0, NgRx ^20.0.0,
  TypeScript ~5.8.0, Swiper ^12.0.3, Cypress ^14.0.2, `@types/ol` ^6.5.3, `ol-ext` ^4.0.2.
- Builder `@angular-devkit/build-angular:browser`.
- Submodule su `map-core` `02a86a5`, `wm-core` `44008d8`, `wm-types` `1503883`: commit diversi da
  quelli dell'app.
- La CI ha `test.yml` e una preview Surge pubblicata a ogni PR (`preview.yml`).

## Requisiti

- <a id="r1"></a>**R1** — La webapp dichiara e usa l'ultima versione disponibile di ogni
  dipendenza diretta, allineata all'app; ogni eccezione è una decisione del dev registrata in
  `notes.md` dell'app.
- <a id="r2"></a>**R2** — La webapp si comporta come prima alla prova a vista, prima in locale e poi
  sulla preview della PR, su `camminiditalia` e su uno shard generico: mappa e layer, dettaglio di
  tracce e POI, ricerca, filtri, home.
- <a id="r3"></a>**R3** — I test di `test.yml` e il lint passano, in locale e nella CI.
- <a id="r4"></a>**R4** — La webapp punta agli stessi commit di `map-core`, `wm-core` e `wm-types`
  dell'app.
- <a id="r5"></a>**R5** — Nessun `tsconfig` della webapp usa opzioni che TypeScript 6 depreca, e
  nessuno le silenzia con `ignoreDeprecations`; il lint gira con ESLint 10 e la configurazione in
  `eslint.config.js`, con le stesse regole di prima.

## Rischi

- Il deploy web è multi-tenant e sceglie lo shard dall'hostname: una build che funziona in locale
  su uno shard può comportarsi in modo diverso in produzione. Mitigazione: la preview della PR
  prova la build di produzione ([R2](#r2)).
- Gli stessi rischi di OpenLayers 10 descritti nell'overview dell'app valgono per la mappa della
  webapp.

## Out of scope

- La migrazione al builder `application`: la valutazione sta nell'overview dell'app.
- Le migrazioni facoltative di `ng update` non necessarie a compilare.

## Moduli toccati

Previsti: `package.json`, `package-lock.json`, `src/**` dove le API cambiano, `angular.json`,
`tsconfig*.json`, `.eslintrc.json` → `eslint.config.js`, `.github/workflows/*` se cambia Node, puntatori dei submodule.
