> Ticket: oc:9245

# Notes — Mappa interamente visibile con la home aperta

## Modifiche ai requisiti
Nessuna.

## Decisioni

### 2026-12-28 — Si restringe la mappa, non si aggiunge padding
- **Decide:** agente
- **Perché:** OpenLayers 10 osserva il contenitore con un ResizeObserver, quindi basta il CSS.
- **Scartato:** impostare `leftPadding` nello store: centra i contenuti, ma la mappa resta coperta.

### 2026-12-28 — `--wm-home-panel-width` non è dichiarata in `map.page.scss`
- **Decide:** agente
- **Perché:** il foglio della pagina è iniettato a runtime e potrebbe vincere sul tema. I 400px sono
  il fallback di `var()`.

### 2026-12-28 — Sotto i 768px l'elenco sulla mappa parte da sinistra anche con il tema Forestas
- **Decide:** agente
- **Perché:** il tema spostava `wm-features-in-viewport` a 521px a ogni larghezza, quindi su un
  telefono finiva fuori dallo schermo. Ora segue la mappa, come nelle altre istanze.

## Verifiche
Nel browser, `localhost:4200` con shard forestas, finestra di 1920px, traccia 563:

| Caso | Home | Mappa (sinistra, larghezza) |
|---|---|---|
| tema forestas, aperta | 521px | 521, 1399 |
| tema forestas, chiusa | 0 | 0, 1920 |
| senza tema, aperta | 400px | 400, 1520 |
| finestra da 1024px (iframe) | 521px | 521, 499 |
| sotto i 768px (iframe) | 521px | da 0, tutta la larghezza |

`wm-features-in-viewport` ha sempre le stesse misure della mappa. Test unitari 20/20.
Il dettaglio di un POI aperto insieme alla home non è stato provato.

## Follow-up
- `forestas/1.css` ha una regola in più degli altri tre temi Forestas (`wm-layer-box .wm-box .color`,
  oc:9176): era già così, non è stata estesa.
