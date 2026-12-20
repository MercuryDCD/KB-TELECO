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



## [2026-12-20] batch | circuitos-iacr
- Lote 6 completado (2 **CREATE**): `concepts/maxima-transferencia-de-potencia-y-everitt.md` y `concepts/resonancia-y-respuesta-en-frecuencia-rlc.md`, junto con sus 2 diagramas SVG Dark Mode en `assets/`.
- Añadidos retroenlaces recíprocos en `variables-electricas-y-elementos-basicos.md`, `leyes-de-kirchhoff-y-topologia-circuital.md`, `teoremas-de-thevenin-y-norton.md`, `elementos-con-memoria-y-condiciones-iniciales.md`, `circuitos-de-primer-orden-rc-y-rl.md`, `fasores-impedancia-y-admitancia.md`, `bobinas-acopladas-y-transformador-ideal.md` y `potencia-compleja-y-valor-eficaz.md`.
- Aplicada doble auditoría paralela `flash` (Cold-Start y Rigor), corrigiendo la condición exacta del caso con $|Z_L|$ variable y ángulo $\theta_L$ fijo y refinando definiciones inline y longitud de oración.

## [2026-12-20] phase-c | circuitos-iacr
- Cerrado el bloque 5 de `maps/year-1/semester-1/circuitos-iacr/map-circuitos-iacr.md` (`status: completed`, 13/13 conceptos completos).
- Eliminado `source_root` de `sources/circuitos-iacr.md` y marcado `status: completed` tras validar la KB sin errores.

## [2026-12-20] phase-a | algebra
- Triaje PyMuPDF de 16 PDFs en `.cache/algebra/` y conversión con `uvx docling --no-ocr` de los 15 PDFs digitales (`01`–`07`, `1-estructuras`..`6-valorespropios` y `Álgebra.pdf`); las 98 páginas marcadas de `1`–`6` y `Álgebra.pdf` (p. 129) quedan renderizadas a 250 DPI en `.cache/algebra/pages/`.
- Cotejo con guía oficial (`95000001`), detectando el epígrafe 4.5 (*Códigos lineales detectores/correctores de errores*) ausente en las diapositivas 2022–23.
- Plan de extracción generado en `sources/algebra.md` con 6 lotes (16 notas **CREATE**) y propuesta de macro-área `matematicas` en `kb.config.yaml`.


## [2026-12-20] phase-a | calculo
- Triaje PyMuPDF y conversión con `uvx docling --no-ocr` de los 7 PDFs digitales (`tema1C.pdf`..`tema6C.pdf` y `CALC_Apuntes_2018cgm.pdf`) en `.cache/calculo/`; las 28 páginas marcadas por glifos matemáticos/figuras quedaron renderizadas a 250 DPI en `.cache/calculo/pages/` y verificadas por muestreo visual.
- Cotejo íntegro con la guía oficial (`95000002`, `temarios-oficiales.md`) sin huecos temáticos, incorporando además cardinalidad/diagonal de Cantor, representación matricial $2\times 2$ de $\mathbb{C}$, criterio de Stolz, fórmula de Stirling y contraejemplo $C^\infty$ no analítico.
- Plan de extracción generado en `sources/calculo.md` con 6 lotes (15 notas **CREATE**) y propuesta de subáreas de Cálculo (`fundamentos-del-analisis-real`, `calculo-diferencial-e-integral`, `sucesiones-y-series`) bajo la macro-área `matematicas`.


## [2026-12-20] phase-a | ssit
- Triaje PyMuPDF de 5 PDFs en `.cache/ssit/` y conversión completa con `uvx docling --no-ocr` (`SSIT_PARCIAL_CONEXPLICACION.pdf`, `Cap_1`, `Cap_2`, `Capítulo 3_4` y `CHULETA_HCOV_MATLAB.pdf`); las 87 páginas marcadas por glifos/ecuaciones especiales quedan renderizadas a 250 DPI en `.cache/ssit/pages/`.
- Cotejo con guía oficial (`95000015`): cobertura íntegra de los bloques teóricos 1 a 4 (dominio temporal, Fourier/Laplace continuo, DTFT/Transformada Z discreto y muestreo); se excluye `CHULETA_HCOV_MATLAB.pdf` por ser sintaxis genérica de la optativa HCOV.
- Plan de extracción generado en `sources/ssit.md` con 7 lotes (17 notas **CREATE**) y propuesta de macro-área `senales-y-sistemas` en `kb.config.yaml`.


## [2026-12-20] phase-a | fisica-fg1
- Triaje PyMuPDF y conversión con `uvx docling --no-ocr` de los 5 PDFs digitales de Electromagnetismo (`FG I Tema 2.1`..`2.5`, 224 págs. en total) en `.cache/fisica-fg1/`; las 29 páginas marcadas por glifos vectoriales/fórmulas quedaron renderizadas a 250 DPI en `.cache/fisica-fg1/pages/` y verificadas por muestreo visual.
- Cotejo con guía oficial (`95000003`, `temarios-oficiales.md`), detectando la ausencia de PDFs en `TELECOBBDD` para el Bloque 1 (*Mecánica*) y el Bloque 3 (*Teoría de errores*), que se integran en el plan desde la guía oficial.
- Plan de extracción generado en `sources/fisica-fg1.md` con 7 lotes (14 notas **CREATE** + 2 **MERGE** en `circuitos-de-primer-orden-rc-y-rl` y `bobinas-acopladas-y-transformador-ideal`) y propuesta de macro-área `fisica` en `kb.config.yaml`.


## [2026-12-20] batch | algebra
- Registrada la macro-área `matematicas` (`#38bdf8`, `order: 2`) con las 6 subáreas de Álgebra y Cálculo en `kb.config.yaml` y sincronizada con `.obsidian/graph.json`.
- Lote 1 completado (2 **CREATE**): `concepts/logica-proposicional-predicados-y-demostracion.md` y `concepts/teoria-de-conjuntos-y-funciones.md`, junto con el diagrama SVG Dark Mode `assets/teoria-de-conjuntos-y-funciones-clasificacion.svg` y un árbol de refutación Mermaid.
- Creado el mapa inicial `maps/year-1/semester-1/algebra/map-algebra.md` (`status: in-progress`) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*).


## [2026-12-20] batch | ssit
- Lote 1 completado (3 **CREATE**): `concepts/senales-continuas-discretas-y-transformaciones.md`, `concepts/senales-basicas-impulso-escalon-y-exponenciales.md` y `concepts/energia-potencia-y-parametros-de-senal.md`, junto con sus 3 diagramas SVG Dark Mode en `assets/`.
- Añadidos retroenlaces recíprocos en `variables-electricas-y-elementos-basicos.md`, `elementos-con-memoria-y-condiciones-iniciales.md`, `circuitos-de-primer-orden-rc-y-rl.md`, `fasores-impedancia-y-admitancia.md` y `potencia-compleja-y-valor-eficaz.md`.
- Creado el mapa inicial `maps/year-2/semester-1/ssit/map-ssit.md` (`status: in-progress`) y aplicada doble auditoría paralela `flash` (Cold-Start y Rigor).

## [2026-12-20] batch | ssit
- Lote 2 completado (3 **CREATE**): `concepts/sistemas-interconexion-y-propiedades.md`, `concepts/sistemas-sli-respuesta-al-impulso-y-convolucion.md` y `concepts/ecuaciones-diferenciales-y-en-diferencias-sli.md`, junto con sus 3 diagramas SVG Dark Mode en `assets/`.
- Añadidos retroenlaces recíprocos en `senales-continuas-discretas-y-transformaciones.md`, `senales-basicas-impulso-escalon-y-exponenciales.md`, `teoremas-de-thevenin-y-norton.md`, `elementos-con-memoria-y-condiciones-iniciales.md` y `circuitos-de-primer-orden-rc-y-rl.md`.
- Actualizado `maps/year-2/semester-1/ssit/map-ssit.md` con el bloque 2 (*Sistemas SLI, Convolución y Ecuaciones*) y aplicada doble auditoría paralela `flash` (Cold-Start y Rigor).


## [2026-12-20] batch | ssit
- Lote 3 completado (3 **CREATE**): `concepts/autofunciones-sli-y-series-de-fourier.md`, `concepts/transformada-de-fourier-continua-y-propiedades.md` y `concepts/enventanado-temporal-y-filtros-continuos.md`, junto con sus 3 diagramas SVG Dark Mode en `assets/`.
- Añadidos retroenlaces recíprocos en `fasores-impedancia-y-admitancia.md`, `resonancia-y-respuesta-en-frecuencia-rlc.md`, `circuitos-de-primer-orden-rc-y-rl.md`, `ecuaciones-diferenciales-y-en-diferencias-sli.md`, `sistemas-sli-respuesta-al-impulso-y-convolucion.md`, `energia-potencia-y-parametros-de-senal.md` y `senales-basicas-impulso-escalon-y-exponenciales.md`.
- Actualizado `maps/year-2/semester-1/ssit/map-ssit.md` con el bloque 3 (*Análisis de Fourier en Tiempo Continuo*) y aplicada doble auditoría paralela `flash` (Cold-Start y Rigor), alineando ejemplo de simetría, condición bipropio de filtro inverso, eliminación de referencias adelantadas y glosas en frío.