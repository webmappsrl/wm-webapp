> Ticket: oc:9245
> Stato: scritta il 2026-12-28 a modifica fatta; il dev ha chiesto di saltare domande e challenge

# Webapp: mappa interamente visibile con la home aperta

## Cosa cambia
Con la home aperta la mappa occupa solo lo spazio alla sua destra, invece di passarle sotto.

## Perché
La home copriva una parte della mappa, visibile solo chiudendo il pannello (richiesta del dev).

## Punto di partenza
In `src/app/pages/map/map.page.scss` `.details-container` è `position: absolute` sopra
`wm-geobox-map`, largo il 100%. I temi di Sardegna Sentieri e Forestas portano la home a 521px con
valori scritti a mano in più regole.

## Requisiti
- <a id="r1"></a>**R1** — Dai 768px in su, con la home aperta, il bordo sinistro della mappa coincide con il bordo destro della home; con la home chiusa la mappa è larga quanto la finestra.
- <a id="r2"></a>**R2** — La larghezza della home si imposta in un punto solo, `--wm-home-panel-width`: 400px di default, 521px nei temi di Sardegna Sentieri e Forestas.
- <a id="r3"></a>**R3** — `wm-features-in-viewport` resta dentro la mappa, senza spostarsi una seconda volta.
- <a id="r4"></a>**R4** — Sotto i 768px la home resta sopra la mappa.

## Rischi
- wm-webapp e wm-core vanno rilasciati insieme: con uno solo dei due la home di Sardegna torna a
  400px, o `wm-features-in-viewport` si sposta due volte. Li lega il puntatore del submodule.

## Out of scope
Una disposizione diversa per i telefoni.

## Moduli toccati
- wm-webapp: `src/app/pages/map/map.page.scss`, `docs/knowledge/mappa-a-tre-fasce.md`
- wm-core: `features-in-viewport.component.scss`, i temi `geohub/32.css`, `forestas/1.css`,
  `forestasdev/1.css`, `forestasuat/1.css`, il README dei temi
