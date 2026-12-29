> Ticket: oc:9244 (comprende la parte sullo scorrimento di oc:9254)
> Stato: seguito, con 1 divergenza annotata in notes.md

# Webapp Forestas: build e deploy dedicati — piano

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:subagent-driven-development o superpowers:executing-plans, task per task. Il Task 4 si fa solo con il dev presente.

**Goal:** bundle webapp con la variante `.forestas`, pubblicato in `/var/www/html/forestas.webmapp.it/` e servito dai quattro domini.

**Architecture:** configuration `forestas` in `angular.json`, script gemello di `deploy-camminiditalia.js`, terzo target nell'orchestratore e nel workflow.

**Spec:** [overview.md](overview.md). Si esegue dopo il piano di `wm-core`.

## Global Constraints
- Stesso branch e stesse regole del piano di `wm-core`: nessun commit durante l'esecuzione, `overview.md` non si tocca.
- `environment.ts` e `wm-types/src/environment.ts` hanno modifiche locali del dev: non committarle e non annullarle.
- Sul server nulla senza un sì esplicito del dev per quel singolo passo.

## Review Focus
- Target scritto male nel workflow: oggi pubblica tutti → controllo nel Task 2.
- Deploy veloce su una cartella mai riempita: sito senza assets → controllo nel Task 4.
- Titolo lungo e finestra bassa → Task 3.
- Regola telefoni persa spostando il vhost → Task 4.
- Bundle generico e `camminiditalia` cambiati per errore → Task 3.

### Task 1: configuration `forestas`
Requisiti: [R1](overview.md#r1), [R5](overview.md#r5)

**Files:** Modify `angular.json`, `.gitignore` (`/www-forestas`)

- [ ] In `build.configurations`: `forestas` con un solo `fileReplacements`, da `…/track-properties/track-properties.component.ts` a `….component.forestas.ts`. In `serve.configurations`: `forestas` con `buildTarget: app:build:forestas`.
- [ ] `npx ng build --configuration=production,forestas --output-path=www-forestas` finisce senza errori.
- [ ] `scripts/serve.js` non si tocca: con `forestas`, `forestasdev` e `forestasuat` stampa `--configuration=forestas`. Per la prova si cambia `shardName` in locale e poi si rimette il valore del dev.
- [ ] Commit: `feat(oc:9244): configuration forestas`

### Task 2: script di deploy e workflow
Requisiti: [R2](overview.md#r2), [R3](overview.md#r3)

**Files:** Create `scripts/deploy-forestas.js`; Modify `scripts/deploy.js`, `package.json`, `.github/workflows/deploy_prod.yml`

- [ ] `deploy-forestas.js`: come `deploy-camminiditalia.js`, `check-themes` e `mkdir -p` compresi, con `production,forestas`, `www-forestas` e `/var/www/html/forestas.webmapp.it/`. Senza argomenti esclude `assets`, con `--full` no.
- [ ] `package.json`: `deploy-forestas` e `deploy-forestas-full`. `deploy.js`: terzo target, dopo `camminiditalia`.
- [ ] Workflow, tre punti insieme: `options`, regex `(all|default|camminiditalia|forestas)`, ramo `elif` che lancia `npm run deploy-forestas`.
- [ ] Prova della regex su un messaggio con `--target forestas`: estrae `forestas`. `node --check` sui due script.
- [ ] Commit: `feat(oc:9244): deploy dedicato di Forestas`

### Task 3: prova nel browser, in locale
Requisiti: [R4](overview.md#r4), [R5](overview.md#r5), più quelli visibili dell'overview di `wm-core`

- [ ] `npm start` con shard `forestas`, app 1. Traccia 90: bandierina `C-450`, prima riga `Z-SU-C-450`.
- [ ] Scorrendo il pannello: titolo, bandierina e pulsante di chiusura fermi, contenuto non visibile attraverso.
- [ ] Tracce 319, 318 e 306 (nomi lunghi), anche con finestra alta 600px. Traccia 241 (senza codice): né bandierina né riga.
- [ ] Un POI e uno shard diverso da Forestas: nessuna differenza rispetto a `develop`.
- [ ] Screenshot del dettaglio al dev, accanto a quello del sito.

### Task 4: server, con il dev
> ⚠️ L'implementazione ha deviato da questo task: [notes.md](notes.md#task-4-well-known-resta-nella-cartella-comune)
Requisiti: [R4](overview.md#r4), [R6](overview.md#r6)

Dopo l'approvazione del codice e il primo commit. Il dev apre la connessione SSH.

- [ ] In sola lettura: vhost dei quattro domini, altri nomi che contengono, include di oc:9169, metodo di rinnovo in `/etc/letsencrypt/renewal/`. Si riportano al dev prima di proporre modifiche.
- [ ] Copia dei vhost in una cartella datata sul server.
- [ ] Da un clone pulito del branch: `npm run deploy-forestas-full`. Controllo: esistono `assets/`, `map-core/assets/`, `theme/forestas/1.css`.
- [ ] Un dominio per volta: `1.forestasdev`, `1.forestasuat`, `map.forestas.maphub.it`, `map.sardegnasentieri.it`. Per ognuno: sì del dev, cambio della cartella, `apachectl configtest`, reload, poi `/` e `/map` a 200 con il nuovo `main`, traccia aperta nel browser. Se qualcosa non torna si rimette la copia.
- [ ] `map.sardegnasentieri.it` con user agent da telefono: risponde ancora il bundle dell'app.

### Task 5: documentazione
- [ ] `CLAUDE.md` (tabella dei comandi) e pagina in `docs/knowledge/`: cartella, domini, deploy completo a mano, `--target default` che non aggiorna Forestas. Commit: `docs(oc:9244): variante forestas`
