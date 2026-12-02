> Ticket: oc:9094
> Overview approvata il 2026-12-02 · impronta `3854bb4da477552fc4f0a9e3ff168dc32e2ffe05`

# Notes — Link «Apri PDF» della traccia: API dello shard e colore primary

## Modifiche ai requisiti

## Divergenze dal piano, task per task

## Bug trovati

## Decisioni

### 2026-12-02 — Fallback su `print_track_enable` anche sugli shard nuovi
- **Decide:** dev
- **Perché:** [R3](overview.md#r3) resta `ec_pdf_enabled ?? print_track_enable` su tutti gli shard.
  Sugli shard con wm-package senza oc:8982 (oggi carg, osm2cai2, ersaf) un'App con
  `print_track_enable` acceso mostra un link che risponde 404: rischio accettato, si risolve
  aggiornando wm-package sullo shard.
- **Scartato:** ogni flag solo sul suo tipo di shard (`print_track_enable` su Geohub,
  `ec_pdf_enabled` altrove), che avrebbe nascosto il link sugli shard non aggiornati.

### 2026-12-02 — Il link vive in `wm-feature-useful-urls` di wm-core
- **Decide:** dev, dalla challenge
- **Perché:** il link proiettato nei template dei due prodotti richiedeva di tenere allineati
  due template e non prendeva le classi della sezione; dentro il componente
  [R4](overview.md#r4), [R5](overview.md#r5) e [R6](overview.md#r6) valgono per costruzione.
- **Scartato:** link nei template e una funzione di wm-core che costruisce solo l'URL.

### 2026-12-02 — Lingua del PDF
- **Decide:** dev, dalla challenge
- **Perché:** `LangService` imposta la lingua corrente solo dopo una scelta dell'utente; al primo
  accesso c'è solo la fallback. [R2](overview.md#r2) ripiega su quella.

### 2026-12-02 — Branch da `origin/develop` con modifiche locali di oc-9085
- **Decide:** dev
- **Perché:** le prove locali di oc-9085 (`environment.ts` del prodotto e di wm-types) restano
  nel working tree e non si committano. Un passaggio su `main` fatto da un altro terminale ha
  spostato i file in `stash@{0}`; l'overview è stata recuperata con `git stash apply`.

### 2026-12-02 — `ec_pdf_enabled` in snake_case dentro `OPTIONS`
- **Decide:** agente
- **Perché:** la trappola di wm-types chiede le chiavi di `OPTIONS` in camelCase, ma wm-package
  emette letteralmente `OPTIONS.ec_pdf_enabled` (`AppConfigService.php:939`): un nome camelCase
  non verrebbe mai valorizzato.

### 2026-12-02 — Le stesse modifiche nei submodule di webmapp-app
- **Decide:** agente
- **Perché:** i submodule di `webmapp-app` sono cloni separati; per far girare il build dell'app con
  il link nuovo ho applicato lo stesso diff di wm-core e wm-types (base identica, `9db7372` e
  `74a0931`) su un branch con lo stesso nome. Il commit vero resta uno solo per repo: nell'app
  cambia solo il puntatore.

### 2026-12-02 — Icona `document-outline`
- **Decide:** agente, approvato col piano
- **Perché:** gli ionicons si risolvono per nome come `download` e `link-outline`, senza
  registrazione: il passo 3 del Task 2 non ha richiesto codice.

## Follow-up

- Verifica a mano su maphub locale (Task 3, passo 3) da fare in review: link in fondo ai «Link
  utili», icona primary, URL `…/print/ec-track/<id>?lang=…`, assente sulle tracce UGC.
