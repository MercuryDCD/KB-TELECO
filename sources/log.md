# Registro de Actividad — KB-TELECO

Historial cronológico *append-only* de planes de extracción, lotes, cierres, *query-compiles* y auditorías de salud.

- Inicializado desde la plantilla `kb-platform` (`kb_language=es`, `period_hierarchy=two-level`).

## [2026-12-19] phase-a | circuitos-iacr
- Triaje PyMuPDF de 11 PDFs en `.cache/circuitos-iacr/` y extracción con `uvx docling --no-ocr` de `FORMULARIO IACR.pdf` y `IACR_Tema_I_v3.pdf`..`IACR_Tema_VI_v3.pdf` (las referencias escaneadas de `03-referencias` quedan renderizadas como PNGs en `.cache/circuitos-iacr/pages/`).
- Plan de extracción generado en `sources/circuitos-iacr.md` con 6 lotes (13 notas **CREATE**) y propuesta de macro-área `circuitos-y-electronica` en `kb.config.yaml`.

## [2026-12-20] batch | circuitos-iacr
- Registrada la macro-área `circuitos-y-electronica` (`#f59e0b`) con subáreas `fundamentos-de-circuitos`, `analisis-temporal-y-fasorial` y `acoplamiento-potencia-y-resonancia` en `kb.config.yaml` y sincronizada con `.obsidian/graph.json`.
- Lote 1 completado (3 **CREATE**): `concepts/variables-electricas-y-elementos-basicos.md`, `concepts/leyes-de-kirchhoff-y-topologia-circuital.md` y `concepts/fuentes-y-amplificador-operacional-ideal.md`, junto con sus 3 diagramas SVG Dark Mode en `assets/`.
- Creado el mapa inicial `maps/year-1/semester-1/circuitos-iacr/map-circuitos-iacr.md` (`status: in-progress`) y verificada doble auditoría paralela `flash` (Cold-Start y Rigor).


## [2026-12-20] batch | circuitos-iacr
- Lote 2 completado (2 **CREATE**): `concepts/agrupacion-y-divisores-de-tension-y-corriente.md` y `concepts/teoremas-de-thevenin-y-norton.md`, junto con 2 diagramas SVG Dark Mode en `assets/`.
- Añadidos retroenlaces recíprocos en `variables-electricas-y-elementos-basicos.md`, `leyes-de-kirchhoff-y-topologia-circuital.md` y `fuentes-y-amplificador-operacional-ideal.md`.
- Actualizado `maps/year-1/semester-1/circuitos-iacr/map-circuitos-iacr.md` con el bloque 2 (*Reducción Elemental y Equivalentes en Bornes*) y aplicada doble auditoría paralela `flash` (Cold-Start y Rigor).


## [2026-12-20] batch | circuitos-iacr
- Lote 3 completado (2 **CREATE**): `concepts/elementos-con-memoria-y-condiciones-iniciales.md` y `concepts/circuitos-de-primer-orden-rc-y-rl.md`, junto con sus 2 diagramas SVG Dark Mode en `assets/`.
- Añadidos retroenlaces recíprocos en `variables-electricas-y-elementos-basicos.md`, `leyes-de-kirchhoff-y-topologia-circuital.md`, `agrupacion-y-divisores-de-tension-y-corriente.md` y `teoremas-de-thevenin-y-norton.md`.
- Actualizado `maps/year-1/semester-1/circuitos-iacr/map-circuitos-iacr.md` con el bloque 3 (*Régimen Transitorio en el Dominio del Tiempo*) y aplicada doble auditoría paralela `flash` (Cold-Start y Rigor).


## [2026-12-20] batch | circuitos-iacr
- Lote 4 completado (2 **CREATE**): `concepts/fasores-impedancia-y-admitancia.md` y `concepts/analisis-por-mallas-y-nudos.md`, junto con sus 2 diagramas SVG Dark Mode en `assets/`.
- Añadidos retroenlaces recíprocos en `variables-electricas-y-elementos-basicos.md`, `leyes-de-kirchhoff-y-topologia-circuital.md`, `fuentes-y-amplificador-operacional-ideal.md`, `agrupacion-y-divisores-de-tension-y-corriente.md`, `teoremas-de-thevenin-y-norton.md` y `circuitos-de-primer-orden-rc-y-rl.md`.
- Actualizado `maps/year-1/semester-1/circuitos-iacr/map-circuitos-iacr.md` con el bloque 4 (*Régimen Sinusoidal y Análisis Sistemático*) y aplicada doble auditoría paralela `flash` (Cold-Start y Rigor).


## [2026-12-20] batch | circuitos-iacr
- Lote 5 completado (2 **CREATE**): `concepts/bobinas-acopladas-y-transformador-ideal.md` y `concepts/potencia-compleja-y-valor-eficaz.md`, junto con sus 2 diagramas SVG Dark Mode en `assets/`.
- Añadidos retroenlaces recíprocos en `variables-electricas-y-elementos-basicos.md`, `leyes-de-kirchhoff-y-topologia-circuital.md`, `elementos-con-memoria-y-condiciones-iniciales.md`, `fasores-impedancia-y-admitancia.md` y `analisis-por-mallas-y-nudos.md`.
- Actualizado `maps/year-1/semester-1/circuitos-iacr/map-circuitos-iacr.md` con el bloque 5 (*Acoplamiento Magnético, Potencia y Resonancia*) y aplicada doble auditoría paralela `flash` (Cold-Start y Rigor).