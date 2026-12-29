> Ticket: oc:9244
> Overview approvata il 2026-12-29 · impronta `6a4f75e7432cfff330f69dd9898b7e7bf729b9cd`

# Notes — Numero del sentiero e codice catastale per Forestas

## Modifiche ai requisiti

## Divergenze dal piano, task per task

### Task 4: `.well-known` resta nella cartella comune
Il piano cambiava solo la cartella, e l'overview prevedeva di aggiornare la webroot dei certificati. I quattro vhost hanno invece anche `Alias /.well-known/` verso `app.geohub.webmapp.it`: lì il rinnovo scrive i file di verifica, e lì stanno `apple-app-site-association` e `assetlinks.json`, che il deploy non copia. La configurazione di certbot non è stata toccata.

## Bug trovati

## Decisioni

### 2026-12-29 — Vhost spostati prima del merge
- **Decide:** dev
- **Conseguenza:** fino al merge su `main` il deploy automatico non aggiorna la cartella Forestas.
- La configurazione di prima è sul server in `/root/backup-oc9244-20261229`.

## Follow-up

- Certificati di `1.camminiditalia.mobile.webmapp.it` e `1.camminiditaliadev.webmapp.it` scaduti il 29/11/2026: i rinnovi falliscono da prima di questo lavoro. Il primo riceve i telefoni di `camminiditalia.webmapp.it`. Da aprire un ticket.
- `deploy_prod.yml`: un `--target` scritto male, per esempio `foresta`, pubblica tutti i target. Succedeva già prima.
