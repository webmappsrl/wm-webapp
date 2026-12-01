> Ticket: oc:9085
> Overview approvata il 2026-12-01 · impronta `7ff4205d83e5b78bea41a9403d6b084bf65ec678`

# Notes — Mappa di sfondo vettoriale (wm-tiles) selezionabile nelle app — webapp

## Modifiche ai requisiti

## Divergenze dal piano, task per task

## Bug trovati

## Decisioni

### 2026-12-01 — Versioni installate

- `ol-mapbox-style` 13.10.0, versione esatta (installata nel Task 1 di `map-core`).
- `@fontsource/noto-sans` 5.3.0, versione esatta (`--save-exact`). CSS importati in `src/global.scss`: `400.css`, `400-italic.css`, `700.css`. La famiglia dichiarata è `Noto Sans`, come richiesto dallo style di wm-tiles; i `.woff2`/`.woff` finiscono in `www/` come asset locali con URL relativi (nessun URL esterno). Vengono scaricati solo i sottoinsiemi `unicode-range` usati.

## Follow-up
