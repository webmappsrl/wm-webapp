> Ticket: oc:9085
> Stato: chiusa il 2026-12-02 · approvata il 2026-12-01

# Mappa di sfondo vettoriale (wm-tiles) selezionabile nelle app — webapp

Questa è la parte di `wm-webapp`. La mappa vettoriale vive in `map-core`, il backend in
`wm-package`, il download offline in `webmapp-app`: ognuno ha la sua overview con lo stesso slug.

## Cosa cambia

La webapp monta la versione di `map-core` che disegna la mappa vettoriale di `wm-tiles`: un'App che
nel backend ha scelto la mappa vettoriale («Vector tile») la vede nella webapp e la commuta con le altre mappe.

## Perché

Il primo rilascio delle mappe vettoriali, nella release 4, è sulla webapp.

*Fonte:* scrum del 2026-12-01 ore 08:23 — Giuseppe Bonfanti: «primo rilascio lo facciamo sulla web,
ovviamente».

## Punto di partenza

- `ol` è alla 10.11.0 e `ol-mapbox-style` non è fra le dipendenze (`package.json`, oc:9073).
- I submodule `map-core` e `wm-core` sono su `develop`.

## Requisiti

- <a id="r1"></a>**R1** — Su un'App con la mappa vettoriale («Vector tile») fra le mappe, la webapp mostra la mappa vettoriale e la commuta con le raster, come descritto nei requisiti di `map-core`.
  - Verifica: a mano — Claude con il dev, 2026-12-02: webapp locale sull'App 1 di MapHub locale, «Vector tile» disegnata all'avvio e commutata con «Webmapp» nei due sensi (dettaglio nelle Verifica dei primi due requisiti di `map-core`)
- <a id="r2"></a>**R2** — La build della webapp (`npm run build`) passa con `ol-mapbox-style` fra le dipendenze, e le App senza la mappa vettoriale non cambiano.
  - Verifica: a mano — Claude, 2026-12-02: `ng build` passa; MapLibre è un chunk caricato solo con la vettoriale, worker e glifi sono nell'output. Un'App senza la vettoriale non arriva mai a `loadMapLibreBackground` (`buildTileLayers` crea solo raster)
- <a id="r3"></a>**R3** — La webapp distribuisce i font della mappa vettoriale fra i propri asset, e aprendola non parte nessuna richiesta verso CDN di font.
  - Verifica: a mano — Claude con il dev, 2026-12-02: webapp locale con la vettoriale, nessuna richiesta a `jsdelivr` né a Fontsource; i glifi vengono dagli asset di `map-core` (`map-core/assets/glyphs/` nella build)

## Rischi

Superati: oc:9073 è in `develop`, e le versioni delle librerie della mappa sono esatte e uguali in `wm-webapp` e `webmapp-app`.

## Out of scope

- Il download offline: nella webapp non esiste.

## Moduli toccati

- `package.json`, `package-lock.json` — `ol-mapbox-style`, `@fontsource/noto-sans`, `maplibre-gl`, `@geoblocks/ol-maplibre-layer`
- `angular.json` — worker di MapLibre fra gli asset
- `src/global.scss` — Noto Sans locale
- `src/main.ts` — change detection coalescente
- puntatori dei submodule `map-core` e `wm-core`
