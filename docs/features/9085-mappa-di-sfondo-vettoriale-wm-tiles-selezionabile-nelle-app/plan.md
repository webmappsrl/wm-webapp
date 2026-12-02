> Ticket: oc:9085
> Stato: seguito senza divergenze, con lavoro aggiunto in notes.md («Decisioni») · approvato il 2026-12-01

# Mappa di sfondo vettoriale — piano della webapp

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** la webapp monta il `map-core` con la mappa vettoriale, con `ol-mapbox-style` e i font locali.

**Architecture:** il lavoro vive in `map-core` ([piano](../../../src/app/shared/map-core/docs/features/9085-mappa-di-sfondo-vettoriale-wm-tiles-selezionabile-nelle-app/plan.md)); qui la dipendenza, i font e i puntatori.

**Spec:** [overview.md](overview.md)

**Branch:** `feature/oc-9085-mappa-di-sfondo-vettoriale-wm-tiles-selezionabile-nelle-app`, creato dal branch di oc:9073 (stack Angular 22, `ol` 10.11.0), come chiesto dal dev.

## Global Constraints

- Nessun commit durante l'esecuzione.
- `ol-mapbox-style` a versione esatta, la stessa di `webmapp-app` e di `map-core/package.json`.
- Verifica a vista, nessun test automatico nuovo.

## Review Focus

- Un'istanza con CSS custom (`css-per-istanza`): il bottone delle mappe e la mappa si vedono come prima su un'App senza vettoriale.
- La configuration `camminiditalia`: `npm start` e `npm run build` funzionano anche lì.

---

### Task 1: dipendenza

Realizza [R2](overview.md#r2).

- [ ] **Step 1:** `npm install --save-exact ol-mapbox-style@<versione del Task 1 di map-core>`; `npm ls ol` → una sola copia.
- [ ] **Step 2:** `npm run build` passa; annotare in `notes.md` la differenza di dimensione del bundle principale rispetto a prima (soglia di warning in `angular.json`).
- [ ] **Step 3: commit (testo).** `chore(oc:9085): ol-mapbox-style`

### Task 2: font locali

Realizza [R3](overview.md#r3).

- [ ] **Step 1:** `npm install --save-exact @fontsource/noto-sans`; importare nello stile globale `@fontsource/noto-sans/400.css`, `400-italic.css`, `700.css`.
- [ ] **Step 2: verifica.** Build passa; aprendo la webapp, nel tab Network i `.woff2` di Noto Sans arrivano dal dominio della webapp e non c'è nessuna richiesta a jsdelivr.
- [ ] **Step 3: commit (testo).** `feat(oc:9085): font Noto Sans locali per la mappa vettoriale`

### Task 3: puntatori e prova d'insieme

Realizza [R1](overview.md#r1).

- [ ] **Step 1:** puntatori di `map-core` e `wm-core` sui branch del ticket.
- [ ] **Step 2: verifica a vista** con `npm start` sull'app di test di Maphub (vettoriale associata in Nova): tutte le verifiche dei Task 3-6 del piano di `map-core`; un'App senza vettoriale si comporta come prima.
- [ ] **Step 3: commit (testo).** `chore(oc:9085): puntatori di map-core e wm-core` — in un commit suo, separato dal lavoro.
