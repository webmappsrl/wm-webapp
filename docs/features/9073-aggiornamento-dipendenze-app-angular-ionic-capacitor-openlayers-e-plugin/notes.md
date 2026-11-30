> Ticket: oc:9073
> Overview approvata il 2026-11-30 · impronta `6a39b54d2035dd04ddaa951db17d0eb69056b9f7`

# Notes — Aggiornamento dipendenze app: Angular, Ionic, Capacitor, OpenLayers e plugin — webapp

Il piano e le decisioni comuni stanno nel repo dell'app,
`webmapp-app/docs/features/9073-aggiornamento-dipendenze-app-angular-ionic-capacitor-openlayers-e-plugin/`. Qui solo ciò che riguarda questo repo.

## Modifiche ai requisiti

### 2026-11-30 — Il lint riparte
- **Requisito:** [R5](overview.md#r5)
- **Effetto:** modificato
- **Decide:** dev
- **Perché:** nella baseline il lint della webapp non parte (config `ng-cli-compat` non più
  esistenti in `@angular-eslint` 20): «le stesse regole di prima» non ha un termine di confronto.
- **Scartato:** correggere qui tutte le violazioni già presenti nel codice.
- **Testo nuovo:**
  > Nessun `tsconfig` della webapp usa opzioni che TypeScript 6 depreca, e nessuno le silenzia con
  > `ignoreDeprecations`; il lint riparte con ESLint 10 e la configurazione in `eslint.config.js`,
  > con le regole del team e le config consigliate di `angular-eslint`; le violazioni già presenti
  > nel codice si contano in `notes.md` dell'app e restano un follow-up.

## Divergenze dal piano, task per task

Nessuna, per ora.

## Bug trovati

Nessuno, per ora.

## Decisioni

Nessuna, per ora.

## Follow-up

Nessuno, per ora.
