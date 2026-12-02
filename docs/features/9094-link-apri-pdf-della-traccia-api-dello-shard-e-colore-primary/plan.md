> Ticket: oc:9094
> Stato: seguito senza divergenze

# Link «Apri PDF» della traccia — piano di implementazione

> **Per chi esegue:** sub-skill `superpowers:executing-plans`. Nessun commit durante
> l'esecuzione: i blocchi «Commit» sono il testo del messaggio, il primo commit lo fa il dev.

**Obiettivo:** il link «Apri PDF» vive in `wm-feature-useful-urls` di wm-core, apre il PDF dello
shard (o di Geohub sugli shard vecchi) nella lingua che l'utente vede, ed è uguale in webapp e app.

**Architettura:** una funzione pura `buildTrackPdfUrl` decide URL e visibilità; il componente
`WmFeatureUsefulUrlsComponent` la alimenta con shard, `origin`, config e lingua, ma solo quando
`wm-track-properties` gli passa `[printable]="true"` (tracce EC, mai UGC). I due prodotti tolgono
il link dai loro template.

**Stack:** Angular 22, Ionic 9, NgRx 22, Karma + Jasmine.

**Spec:** [overview.md](overview.md)

## Vincoli globali

- Shard vecchi: `geohub`, `geohubdev` (la lista `_oldShardName` di `EnvironmentService`).
- URL Geohub, identico a oggi: `https://geohub.webmapp.it/track/pdf/<id>/?app_id=<geohubId>`.
- URL shard nuovi: `<origin senza / finale>/print/ec-track/<id>?lang=<lingua>`.
- Chiave i18n dell'etichetta: `'apri pdf'` (esiste già nei sette file di `localization/i18n/`).
- Classi del link: `wm-feature-useful-urls-item` e `wm-feature-useful-urls-item-label`.
- Identificatori in inglese, commenti in italiano.

## Review Focus

- `origin` con la `/` finale (maphub locale): niente `//print` — test in Task 1.
- Id della traccia mancante (`undefined`/`null`): nessun link invece di `/print/ec-track/undefined` — test in Task 1.
- Lingua corrente vuota al primo accesso: si usa la fallback — test in Task 1, cablato in Task 2.
- Cambio lingua a link già mostrato: l'URL si aggiorna (`onLangChange`) — Task 2.
- Traccia UGC dentro `wm-feature-useful-urls`: nessun link PDF — Task 2 (default `printable = false`).

---

### Task 1: `ec_pdf_enabled` nei tipi e funzione `buildTrackPdfUrl`

Requisiti: [R1](overview.md#r1), [R2](overview.md#r2), [R3](overview.md#r3), [R6](overview.md#r6).

**File:**
- Modifica: `src/app/shared/wm-types/src/config.ts` — in `OPTIONS` aggiungi
  `ec_pdf_enabled?: boolean;` e un commento `@deprecated` su `print_track_enable` (stesso valore,
  emesso da wm-package per compatibilità; su Geohub è l'unico).
- Crea: `src/app/shared/wm-core/projects/wm-core/src/utils/track-pdf-url.ts`
- Test: `src/app/shared/wm-core/projects/wm-core/src/utils/track-pdf-url.spec.ts`

**Interfacce prodotte:**

```ts
export interface TrackPdfUrlParams {
  isOldShard: boolean;
  origin: string;
  options: OPTIONS | null | undefined;
  trackId: number | string | null | undefined;
  geohubId: number | null | undefined;
  lang: string | null | undefined;
}
/** URL del PDF, o null se il link non va mostrato. */
export function buildTrackPdfUrl(params: TrackPdfUrlParams): string | null;
```

Più, in `EnvironmentService` (`services/environment.service.ts`): getter pubblico
`get isOldShard(): boolean` che restituisce `this._isOldShardName(this._shardName)`.

- [ ] **Step 1: test che falliscono**, in `track-pdf-url.spec.ts`:
  - `shard vecchio → URL Geohub` : `{isOldShard: true, origin: 'https://geohub.webmapp.it', options: {print_track_enable: true}, trackId: 42, geohubId: 7, lang: 'it'}` → `'https://geohub.webmapp.it/track/pdf/42/?app_id=7'`
  - `shard nuovo → rotta print dello shard` : `{isOldShard: false, origin: 'https://forestas.maphub.it', options: {ec_pdf_enabled: true}, trackId: 42, geohubId: null, lang: 'en'}` → `'https://forestas.maphub.it/print/ec-track/42?lang=en'`
  - `origin con barra finale` : origin `'http://127.0.0.1:8000/'` → `'http://127.0.0.1:8000/print/ec-track/42?lang=en'`
  - `ec_pdf_enabled assente → vale print_track_enable` : shard nuovo, `options: {print_track_enable: true}` → URL della rotta print
  - `ec_pdf_enabled false vince su print_track_enable true` → `null`
  - `nessun flag` → `null`; `options` null → `null`
  - `trackId mancante` → `null`
  - `lingua vuota su shard nuovo` : `lang: null` → URL senza parametro `lang` (`…/print/ec-track/42`)
- [ ] **Step 2:** da `src/app/shared/wm-core/`: `nvm use 22 && npx ng test wm-core --include='**/track-pdf-url.spec.ts'` → FAIL (modulo mancante).
- [ ] **Step 3:** implementa `buildTrackPdfUrl` e il getter `isOldShard`. Visibilità:
  `options?.ec_pdf_enabled ?? options?.print_track_enable` deve essere `=== true`. `lang` con
  `encodeURIComponent`.
- [ ] **Step 4:** stesso comando → PASS.

Commit (testo): `feat(oc:9094): URL del PDF della traccia per shard vecchi e nuovi`

### Task 2: il link dentro `wm-feature-useful-urls`

Requisiti: [R2](overview.md#r2), [R4](overview.md#r4), [R5](overview.md#r5), [R6](overview.md#r6).

**File:**
- Modifica: `src/app/shared/wm-core/projects/wm-core/src/feature-useful-urls/feature-useful-urls.component.ts`, `.html`
- Modifica: `src/app/shared/wm-core/projects/wm-core/src/track-properties/track-properties.component.html:79` — aggiungi `[printable]="true"`

**Interfacce:** consuma `buildTrackPdfUrl` e `EnvironmentService.isOldShard` (Task 1).
Produce `@Input() printable = false` e `pdfUrl$: Observable<string | null>`.

- [ ] **Step 1:** nel componente:
  - `track` diventa un input con setter che alimenta un `BehaviorSubject<WmFeature<LineString>>` (oggi è letto solo in `ngOnInit`);
  - `pdfUrl$` = `combineLatest` di traccia, `store.select(confOPTIONS)`, `store.select(confGeohubId)` e lingua; la lingua è `langSvc.onLangChange.pipe(map(e => e.lang), startWith(null))` mappata a `langSvc.getCurrentLang() ?? langSvc.getFallbackLang()`; quando `printable` è false l'URL è `null`;
  - `EnvironmentService`, `LangService` e `Store` si iniettano nel costruttore.
- [ ] **Step 2:** nel template, dopo l'item GEOJSON e dentro `@if (track!=null)`:

```html
@if (pdfUrl$|async; as pdfUrl) {
<ion-item [href]="pdfUrl" class="wm-feature-useful-urls-item" target="_blank" rel="noopener noreferrer">
  <ion-icon name="document-outline" slot="start"></ion-icon>
  <ion-label class="wm-feature-useful-urls-item-label">{{ "apri pdf" | wmtrans }}</ion-label>
</ion-item>
}
```

- [ ] **Step 3:** verifica la registrazione dell'icona `document-outline` (cerca `addIcons` in wm-core); se le icone sono registrate a mano, aggiungila lì.

Commit (testo): `feat(oc:9094): link «Apri PDF» nei link utili delle tracce EC`

### Task 3: i prodotti tolgono il link proiettato

Requisiti: [R4](overview.md#r4), [R5](overview.md#r5), [R6](overview.md#r6).

**File:**
- Modifica: `wm-webapp/src/app/pages/map/map.page.html:13-22` — togli il blocco `@if ((confOPTIONS$|async)…)` con l'`ion-item`; in `map.page.ts` togli `confOPTIONS$` e `geohubId$` se non hanno altri usi (con i relativi import).
- Modifica: `webmapp-app/core/src/app/pages/map/map.page.html:52-63` — stesso blocco; in `map.page.ts` stessi controlli.

- [ ] **Step 1:** togli i blocchi e i membri rimasti senza uso.
- [ ] **Step 2:** `npm run build` in `wm-webapp` → build ok. In `webmapp-app`, il build del suo `core` → ok.
- [ ] **Step 3:** verifica a mano su `npm start` (maphub locale, App con `ec_pdf_enabled` acceso e `download_track_enable` acceso): il link è in fondo ai «Link utili» con l'icona primary, apre `http://127.0.0.1:8000/print/ec-track/<id>?lang=<lingua>`; cambiando lingua l'URL cambia; su una traccia UGC il link non c'è.

Commit (testo): `feat(oc:9094): il link «Apri PDF» viene da wm-core` (in ciascun repo, più un commit a parte con i puntatori dei submodule).

### Task 4: documentazione per repo

- Crea `docs/features/9094-link-apri-pdf-della-traccia-api-dello-shard-e-colore-primary/overview.md` in wm-core, wm-types e webmapp-app: un rimando a questa overview e i soli requisiti che quel repo verifica.
