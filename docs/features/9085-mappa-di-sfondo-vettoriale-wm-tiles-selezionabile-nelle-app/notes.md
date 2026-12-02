> Ticket: oc:9085
> Overview approvata il 2026-12-01 · impronta `7ff4205d83e5b78bea41a9403d6b084bf65ec678`

# Notes — Mappa di sfondo vettoriale (wm-tiles) selezionabile nelle app — webapp

## Modifiche ai requisiti

### 2026-12-02 — La mappa si chiama «Vector tile»

- **Requisito:** [R1](overview.md#r1)
- **Effetto:** modificato
- **Decide:** dev, su indicazione di Giuseppe Bonfanti nello scrum del 2026-12-02 (nome provvisorio al posto di «Webmapp vettoriale»; quello definitivo lo sceglie Alessio)
- **Testo nuovo:**
  > Su un'App con la mappa vettoriale («Vector tile») fra le mappe, la webapp mostra la mappa vettoriale e la commuta con le raster, come descritto nei requisiti di `map-core`.

## Divergenze dal piano, task per task

## Bug trovati

## Decisioni

### 2026-12-01 — Versioni installate

- `ol-mapbox-style` 13.10.0, versione esatta (installata nel Task 1 di `map-core`).
- `@fontsource/noto-sans` 5.3.0, versione esatta (`--save-exact`). CSS importati in `src/global.scss`: `400.css`, `400-italic.css`, `700.css`. La famiglia dichiarata è `Noto Sans`, come richiesto dallo style di wm-tiles; i `.woff2`/`.woff` finiscono in `www/` come asset locali con URL relativi (nessun URL esterno). Vengono scaricati solo i sottoinsiemi `unicode-range` usati.

### 2026-12-02 — MapLibre GL fra le dipendenze

`map-core` disegna ora lo sfondo vettoriale con MapLibre GL dentro OpenLayers (decisione nelle note di `map-core`). La webapp ha `maplibre-gl` 6.20.0 e `@geoblocks/ol-maplibre-layer` 2.0.0, versioni esatte e uguali a `webmapp-app`, e copia `maplibre-gl-worker.mjs` in `maplibre/` fra gli asset (`angular.json`, opzioni di `build`: nessuna configuration le sovrascrive). MapLibre si carica solo quando un'App ha la vettoriale (import dinamico): nella build è un chunk a parte di 1,5 MB. `ol-mapbox-style` e `@fontsource/noto-sans` restano, perché il percorso precedente resta nel codice di `map-core` finché non lo si toglie (follow-up di `map-core`).

### 2026-12-02 — Change detection coalescente

`main.ts` passa a `provideZoneChangeDetection({eventCoalescing: true, runCoalescing: true})`: un solo giro di change detection per frame invece di uno per evento, perché la mappa vettoriale fa centinaia di fetch, Promise e `requestAnimationFrame` per vista. Vale per tutta la webapp; l'app fa lo stesso.

Scartato: far girare la mappa fuori dalla zona di Angular, provato e messo da parte (note di `map-core`).

## Follow-up
