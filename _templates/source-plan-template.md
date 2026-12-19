---
subject: ""
source_root: "<RUTA_SOLO_LECTURA_A_LOS_PDFS>"
status: planned    # planned | in-progress | completed
map_note: "[[map-asignatura]]"
updated: YYYY-MM-DD
---

# Plan de Extracción — <Nombre de la Asignatura>

## Alcance y Auditoría de Fuentes
- **PDFs convertidos a `.cache/<asignatura>/`:** lista de documentos procesados con `uvx docling`.
- **Páginas marcadas en `triage.json`:** páginas escaneadas, fórmulas complejas o figuras vectoriales a revisar visualmente.
- **Propuesta de áreas/subáreas (si aún no están en `kb.config.yaml`):** lista de nuevas áreas o subáreas a aprobar.
- **Excluido a propósito:** avisos administrativos, boletines repetitivos o relleno de examen.

## Cola de Extracción (Lotes de 2–3 notas)

### Lote 1 — <Nombre del Bloque>
- [ ] `concepts/<slug>.md` — **CREATE** | Fuentes: `.cache/<asignatura>/...`
- [ ] `concepts/<slug-existente>.md` — **MERGE** (añadir perspectiva de `<asignatura>`) | Fuentes: `.cache/<asignatura>/...`

### Lote 2 — <Nombre del Bloque>
- [ ] `concepts/<slug>.md` — **CREATE** | Fuentes: `...`

## Checklist de Cierre de Archivo
- [ ] Crear/actualizar `maps/year-<C>/semester-<S>/<asignatura>/map-<asignatura>.md` organizado por bloques conceptuales (nunca `Lote N` ni `Tema/Clase N`)
- [ ] Eliminar `source_root` y cualquier ruta absoluta de este plan al cerrar la asignatura
- [ ] Cambiar `status` a `completed` y actualizar `updated`

