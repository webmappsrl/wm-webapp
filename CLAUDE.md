# wm-webapp — CLAUDE.md

## Cos'è questo repo

La **webapp**, uno dei due prodotti Webmapp. L'altro è l'**app**, `webmapp-app`, che è un repo
diverso: entrambi montano gli stessi tre submodule condivisi — `wm-core`, `map-core`, `wm-types` —
ma sotto percorsi diversi (qui `src/app/shared/`, nell'app `core/src/app/shared/`).

Qui vivono app shell, environment, routing, configurazioni di build e deploy. Il dominio
condiviso — componenti, store, mappa, tipi — vive nei submodule, che hanno ciascuno il proprio
`CLAUDE.md`, la conoscenza per argomento in `docs/knowledge/` e le trappole in `.claude/rules/`.

Stack: Angular 22, Ionic 9, NgRx 22, OpenLayers 10, TypeScript 6.0, Node 22 dalla 22.22.3 (o 24
dalla 24.15), come chiede Angular 22; Karma + Jasmine per gli unit test, Cypress 16 per gli E2E.
Ordine di dipendenza: `wm-types` → `wm-core` → `wm-webapp`.

## Regole del repo

- **Ciò che riguarda un submodule si documenta nel submodule**, non qui. Questo file dice come
  usiamo il dominio condiviso in questo prodotto; come funziona lo dicono i loro.
- **`scripts/lib/run.js` e `scripts/serve.js` sono copie identiche di `webmapp-app`.** Non esiste
  un'astrazione condivisa: chi tocca uno dei due deve controllare l'altro, perché nessuno strumento
  segnalerà il drift.

## Comandi

| Cosa | Comando |
|---|---|
| Avviare in locale | `npm start` — legge `shardName` da `environment.ts` e sceglie da sé la configuration |
| Build | `npm run build` (`ng build`) |
| Deploy, tutti i target | `npm run deploy` — orchestra `deploy-default`, `deploy-camminiditalia` e `deploy-forestas` |
| Deploy di un target solo | `npm run deploy-default`, `npm run deploy-camminiditalia` oppure `npm run deploy-forestas` |
| Deploy completo di camminiditalia o forestas, assets compresi | `npm run deploy-camminiditalia-full`, `npm run deploy-forestas-full` — a mano, quando cambia un asset o su un server nuovo |
| Preview Surge di uno shard | `npm run surge-<shard>` (`sardegna`, `camminiditalia`, `carg`, …) |
| Test E2E | `npm run e2e` (avvia l'app e lancia Cypress) o `npm run e2e-gui` per la GUI |
| Cypress su un'app già avviata | `npm run cy:run`, oppure `npm run cy:open` |
| Test unitari | `ng test` (browser visuale) |
| Test unitari headless, come in CI | `CHROME_HEADLESS=1 ng test --configuration=ci` |
| Test di `wm-core` | da `src/app/shared/wm-core/`: `nvm use 22 && CI=true npx ng test wm-core --configuration=ci` |
| Test di `map-core` in CI | da `src/app/shared/map-core/`: `nvm use 22 && CI=true npx ng test map-core --configuration=ci` |
| Test di `map-core` completi | da `src/app/shared/map-core/`: `nvm use 22 && npx ng test map-core` — richiede una GPU |

Gli spec dei submodule **non girano da qui**: ognuno ha il proprio setup nel proprio repo.

## Convenzioni

- **Gli ID dei ticket hanno la forma `oc:<numero>`** e vengono da Orchestrator. Ogni documento
  sotto `docs/features/` inizia con `> Ticket: oc:<ID>`, e lo slug della cartella è
  `<ID>-<titolo-in-kebab-case>`. Lo scope dei commit porta il ticket: `feat(oc:<ID>): …`.
- **`docs/` ha tre destinazioni**: `features/` è il cantiere di un lavoro (com'è andato,
  immutabile), `knowledge/` la conoscenza per argomento (perché funziona così), `howto/` le
  procedure. Le trappole non stanno in nessuna delle tre: stanno in `.claude/rules/`.
- **Gli import di Ionic per moduli e servizi vengono da `@ionic/angular/lazy`**: il perché sta nel
  `CLAUDE.md` di wm-core (oc:9073).
- **`"strict": false` resta dichiarato in `tsconfig.json`**: TypeScript 6 lo accende di default, e
  toglierlo fa comparire gli errori di null check (oc:9073).
- **Gli identificatori sono in inglese**, anche quando il testo che mostrano è in italiano:
  `hasContacts$`, non `hasInformazioni$`; `.wm-poi-properties-contacts`, non
  `.wm-poi-informazioni`. Vale per classi CSS, variabili CSS, membri e variabili TypeScript. La
  prosa — commenti, documentazione, descrizioni dei test — resta in italiano.
- **I nuovi selettori e le nuove classi CSS usano il prefisso `wm-`**, non `webmapp-`. Qui la
  transizione è più indietro che nei submodule — i componenti storici del repo sono
  `webmapp-poi-popup`, `webmapp-layer-box`, `webmapp-search-box` — ma i nuovi seguono `wm-`, e un
  selettore che deve combaciare con un componente di `wm-core` usa il nome che ha lì.
  Attenzione: `eslint.config.js` riporta dalla vecchia configurazione `prefix: 'webmapp'` come
  `error`, quindi un selettore `wm-` nuovo risulta un errore di lint. Va allineato insieme alla
  pulizia delle violazioni del lint (oc:9073, follow-up).
- **Documentazione, commenti e messaggi di commit sono in italiano**, i termini tecnici in inglese.

## Conoscenza

| Argomento | Cosa copre | Ticket | Pagina |
|---|---|---|---|
| CI, preview e deploy | I quattro job di `test.yml`, la preview Surge per PR, il gate sui test prima del deploy | oc:8022, oc:8382, oc:8512 | [docs/knowledge/ci-e-deploy.md](docs/knowledge/ci-e-deploy.md) |
| Test di questo repo | Cosa gira e cosa no, il confine `src/app/shared/`, il `MockStore` di `AppComponent` | oc:7989 | [docs/knowledge/test-di-questo-repo.md](docs/knowledge/test-di-questo-repo.md) |
| Mappa a tre fasce | Larghezze di home, mappa e dettaglio POI, e perché il dettaglio comincia sotto i controlli | oc:8406 | [docs/knowledge/mappa-a-tre-fasce.md](docs/knowledge/mappa-a-tre-fasce.md) |
| Tema e colori | Come il primary dell'istanza arriva ai componenti Ionic, e perché `variables.scss` è importato due volte | oc:8406 | [docs/knowledge/tema-e-colori.md](docs/knowledge/tema-e-colori.md) |
| Varianti `camminiditalia` e `forestas` | Le configuration Angular, `npm start` che le sceglie da sé, gli script di deploy, i vhost di Forestas | oc:8512, oc:9042, oc:9244 | [docs/knowledge/variante-camminiditalia.md](docs/knowledge/variante-camminiditalia.md) |
| CSS custom per istanza | Cosa comporta per questo prodotto: i quattro temi nati qui, i selettori inerti, il gate sulla build. Il meccanismo sta in `wm-core` | oc:8613 | [docs/knowledge/css-custom-per-istanza.md](docs/knowledge/css-custom-per-istanza.md) |

## Test E2E con Cypress

I test vivono in `cypress/e2e/`, le fixture in `cypress/fixtures/`. La regola è fixture e
`cy.intercept()` per i test di logica UI, API reali solo negli smoke test; la procedura completa —
cattura delle fixture, template, `visitWithPrivacy` — sta nel submodule che quei test esercitano:
[src/app/shared/wm-core/docs/howto/test-e2e-cypress.md](src/app/shared/wm-core/docs/howto/test-e2e-cypress.md).

## Trappole

Stanno in `.claude/rules/`, un file per soggetto, con il frontmatter `paths:` che le carica quando
si toccano i file corrispondenti: `test-e-spec` (la doppia registrazione di un nuovo spec),
`angular-config` (una configuration va dichiarata sia in `build` sia in `serve`, e i due script
gemelli di `webmapp-app`), `cypress-e2e` (`privacy-accepted` in `onBeforeLoad`, quale spec gira
in CI) e `css-per-istanza` (rinominare un selettore scollega il CSS di un cliente senza che nulla
lo segnali, e un figlio flex senza `order` risale in cima).
