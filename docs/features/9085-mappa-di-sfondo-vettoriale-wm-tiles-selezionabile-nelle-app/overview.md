> Ticket: oc:9085
> Stato: approvata il 2026-12-01

# Mappa di sfondo vettoriale (wm-tiles) selezionabile nelle app — webapp

Questa è la parte di `wm-webapp`. La mappa vettoriale vive in `map-core`, il backend in
`wm-package`, il download offline in `webmapp-app`: ognuno ha la sua overview con lo stesso slug.

## Cosa cambia

La webapp monta la versione di `map-core` che disegna la mappa vettoriale di `wm-tiles`: un'App che
nel backend ha scelto «Webmapp vettoriale» la vede nella webapp e la commuta con le altre mappe.

## Perché

Il primo rilascio delle mappe vettoriali, nella release 4, è sulla webapp.

*Fonte:* scrum del 2026-12-01 ore 08:23 — Giuseppe Bonfanti: «primo rilascio lo facciamo sulla web,
ovviamente».

## Punto di partenza

- `ol` è alla 10.11.0 e `ol-mapbox-style` non è fra le dipendenze (`package.json`, oc:9073).
- I submodule `map-core` e `wm-core` sono su `develop`.

## Requisiti

- <a id="r1"></a>**R1** — Su un'App con «Webmapp vettoriale» fra le mappe, la webapp mostra la mappa vettoriale e la commuta con le raster, come descritto nei requisiti di `map-core`.
- <a id="r2"></a>**R2** — La build della webapp (`npm run build`) passa con `ol-mapbox-style` fra le dipendenze, e le App senza la mappa vettoriale non cambiano.
- <a id="r3"></a>**R3** — La webapp distribuisce i font della mappa vettoriale fra i propri asset, e aprendola non parte nessuna richiesta verso CDN di font.

## Rischi

- **Dipende da oc:9073.** Il lavoro parte dallo stack di oc:9073 (Angular 22, `ol` 10.11.0); finché
  quel ticket non è in `develop`, il branch di questo ticket ne dipende.
- **Versione di `ol-mapbox-style` in due prodotti.** La versione vale quella del `package.json` del
  prodotto, non di `map-core`. Mitigazione: versione esatta, senza `^`, uguale in `wm-webapp` e
  `webmapp-app`.

## Out of scope

- Il download offline: nella webapp non esiste.

## Moduli toccati

Previsti:

- `package.json`, `package-lock.json` — `ol-mapbox-style`
- i font della mappa fra gli asset (`angular.json` se serve)
- puntatori dei submodule `map-core` e `wm-core`
