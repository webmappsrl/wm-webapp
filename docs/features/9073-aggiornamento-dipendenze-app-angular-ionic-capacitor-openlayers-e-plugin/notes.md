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

### 2026-12-01 — I test passano, il lint riparte
- **Requisito:** [R3](overview.md#r3)
- **Effetto:** modificato
- **Decide:** dev (la stessa decisione di [R5](overview.md#r5), applicata a [R3](overview.md#r3) dalla review finale)
- **Perché:** [R3](overview.md#r3) chiedeva ancora che il lint passi, mentre per
  [R5](overview.md#r5) il dev ha deciso che il lint
  riparte e che le violazioni già presenti restano un follow-up: le due cose non stavano insieme.
- **Scartato:** correggere qui tutte le violazioni già presenti nel codice.
- **Testo nuovo:**
  > I test di `test.yml` passano, in locale e nella CI; il lint riparte come dice
  > [R5](overview.md#r5).

### 2026-12-01 — Le violazioni del lint si contano in queste note
- **Requisito:** [R5](overview.md#r5)
- **Effetto:** modificato
- **Decide:** agente, dalla review finale
- **Perché:** il testo nuovo di [R5](overview.md#r5) rimandava al conteggio nelle note dell'app, che contano solo le
  violazioni dell'app; quelle della webapp stanno in queste note.
- **Testo nuovo:**
  > Nessun `tsconfig` della webapp usa opzioni che TypeScript 6 depreca, e nessuno le silenzia con
  > `ignoreDeprecations`; il lint riparte con ESLint 10 e la configurazione in `eslint.config.js`,
  > con le regole del team e le config consigliate di `angular-eslint`; le violazioni già presenti
  > nel codice si contano in `notes.md` di questo repo e restano un follow-up.

## Divergenze dal piano, task per task

Nessuna, per ora.

## Bug trovati

### 2026-12-01 — Gli E2E in CI non partono più
Su `develop` il job «E2E tests (Cypress)» di `test.yml` fallisce prima di lanciare un test, con
`Socket closed before the connection was established` (run del 2026-11-26):
`cypress-io/github-action@v6` gira su Node 20, che GitHub ora forza su Node 24. Passato a `@v7`,
che dichiara `node24`. Nella stessa run fallisce anche il job dei test unitari di wm-core, che è il
problema di compilazione risolto in wm-core da questo ticket.

### 2026-12-01 — Spec Cypress e TypeScript 6, `Cypress.env()` rimosso in Cypress 16
Come nell'app (vedi le [note dell'app](https://github.com/webmappsrl/webmapp-app/blob/develop/docs/features/9073-aggiornamento-dipendenze-app-angular-ionic-capacitor-openlayers-e-plugin/notes.md)):
aggiunto `"rootDir": "./"` nel `tsconfig.json`, che TypeScript 6 chiede quando c'è `outDir`, e
`e2eLogin` legge le credenziali con `cy.env()`. In locale: 10 spec su 10 verdi, 20 test passati e
47 in `describe.skip` da prima di questo ticket.

## Decisioni

### 2026-11-30 — tsconfig: tolte le mappe su `node_modules` di Ionic e Swiper
- **Decide:** agente
- Il `tsconfig.json` mappava `@ionic/angular/*`, `@ionic/core/*` e `swiper/*` direttamente sulle
  cartelle in `node_modules`. Ionic 9 e Swiper 14 risolvono i sottopercorsi con il campo `exports`
  (`@ionic/angular/lazy` sta in `dist/lazy`), quindi quelle mappe puntavano a percorsi
  inesistenti. Tolte, come nell'app, che non le ha mai avute; tolti anche `baseUrl` e
  `downlevelIteration`, con `paths` relativi e gli alias `src/*` e `package.json`, e
  `"strict": false` esplicito (TypeScript 6 lo accenderebbe).

### 2026-11-30 — Listener da tastiera del popup POI con `Event`
- **Decide:** agente
- Angular 22 tipizza `$event` di `@HostListener('document:keydown.…', ['$event'])` come `Event`:
  `handleArrowLeft`, `handleArrowRight`, `handleEscape` e `_isTypingOrAdjusting` ora accettano
  `Event`, che è ciò che usano (`event.target`).
- **Scartato:** cast a `KeyboardEvent`.

### 2026-11-30 — Spec del popup POI con `setInput`
- **Decide:** agente
- Il componente è `OnPush`: con Angular 22 assegnare l'input direttamente
  (`componentInstance.setPoi = …`) e poi `detectChanges()` non ridisegna il template. Gli spec
  usano ora `fixture.componentRef.setInput('poi', …)`.

## Follow-up

- **Violazioni del lint già presenti nel codice** (`ng lint` con la config flat): 2644 errori e 6
  warning in 416 file; con i submodule esclusi dal lint (review finale, 2026-12-01) restano 103
  errori e 1 warning. La regola dei selettori chiede ancora il prefisso `webmapp`, mentre la
  convenzione vuole `wm-` per i nuovi: va decisa insieme alla pulizia. Le regole più violate: `@typescript-eslint/no-explicit-any` 1142,
  `@angular-eslint/prefer-inject` 430, `@typescript-eslint/naming-convention` 317,
  `@angular-eslint/prefer-standalone` 206, `@typescript-eslint/no-unused-vars` 193.
- **E2E disattivati da prima di questo ticket**: 47 test su 67 sono in `describe.skip` con il TODO
  «migra a fixture + `cy.intercept()` per CI».
- Le mappe `@ionic/*` e `swiper` verso i `node_modules` dell'host, tolte dal `tsconfig.json`,
  servivano a evitare due copie di Angular e Ionic quando c'è un `node_modules` dentro wm-core
  (oc:7989): con un `npm install` fatto dentro il submodule la build può trovarne due. Vanno
  ripristinate con percorsi `./node_modules/...`, oppure tolto il `node_modules` dal submodule
  prima di buildare.
