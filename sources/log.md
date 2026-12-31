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


## [2026-12-21] batch | algebra
- Lote 2 completado (2 **CREATE**): `concepts/algebra-de-boole.md` y `concepts/grupos-anillos-y-cuerpos.md`, con diagramas Mermaid de modelos isomorfos y jerarquía de estructuras algebraicas.
- Añadidos retroenlaces recíprocos en `logica-proposicional-predicados-y-demostracion.md` y `teoria-de-conjuntos-y-funciones.md` (y corregido el conteo de estrategias de demostración a ocho).
- Actualizado `maps/year-1/semester-1/algebra/map-algebra.md` con el bloque 2 (*Álgebra de Boole y Estructuras Algebraicas*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*).


## [2026-12-21] batch | ssit
- Lote 4 completado (2 **CREATE**): `concepts/transformada-de-laplace-bilateral-y-roc.md` y `concepts/funcion-de-transferencia-polos-ceros-y-laplace-unilateral.md`, junto con sus 2 diagramas SVG Dark Mode en `assets/`.
- Añadidos retroenlaces recíprocos en `senales-basicas-impulso-escalon-y-exponenciales.md`, `sistemas-sli-respuesta-al-impulso-y-convolucion.md`, `transformada-de-fourier-continua-y-propiedades.md`, `enventanado-temporal-y-filtros-continuos.md`, `ecuaciones-diferenciales-y-en-diferencias-sli.md`, `circuitos-de-primer-orden-rc-y-rl.md` y `resonancia-y-respuesta-en-frecuencia-rlc.md`.
- Actualizado `maps/year-2/semester-1/ssit/map-ssit.md` con el bloque 4 (*Transformada de Laplace y Sistemas en el Plano s*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), corrigiendo la excepción de ROC continua frente a Z, ajustando a bipropio el ejemplo del filtro inverso y ampliando glosas en frío y longitud de oración.


## [2026-12-21] batch | ssit
- Lote 5 completado (2 **CREATE**): `concepts/teorema-de-muestreo-nyquist-y-aliasing.md` y `concepts/muestreo-no-ideal-y-procesado-discreto-de-continuos.md`, junto con sus 2 diagramas SVG Dark Mode en `assets/`.
- Añadidos retroenlaces recíprocos en `transformada-de-fourier-continua-y-propiedades.md`, `enventanado-temporal-y-filtros-continuos.md`, `senales-basicas-impulso-escalon-y-exponenciales.md` y `senales-continuas-discretas-y-transformaciones.md`.
- Actualizado `maps/year-2/semester-1/ssit/map-ssit.md` con el bloque 5 (*Muestreo, Aliasing y Procesado Discreto*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), corrigiendo el factor adimensional del compensador ZOH ($H_{\text{comp}}$ sin $1/T_s$), las colisiones de símbolos ($\omega_{\text{Nyq}}$ y $H_{\text{comp}}$), las glosas en frío y la longitud de oración.



## [2026-12-21] batch | ssit
- Lote 6 completado (2 **CREATE**): `concepts/transformada-de-fourier-en-tiempo-discreto-dtft.md` y `concepts/enventanado-y-filtros-en-tiempo-discreto.md`, junto con sus 2 diagramas SVG Dark Mode en `assets/`.
- Añadidos retroenlaces recíprocos en `senales-basicas-impulso-escalon-y-exponenciales.md`, `autofunciones-sli-y-series-de-fourier.md`, `transformada-de-fourier-continua-y-propiedades.md`, `enventanado-temporal-y-filtros-continuos.md`, `teorema-de-muestreo-nyquist-y-aliasing.md`, `muestreo-no-ideal-y-procesado-discreto-de-continuos.md`, `sistemas-sli-respuesta-al-impulso-y-convolucion.md` y `ecuaciones-diferenciales-y-en-diferencias-sli.md` (y corregido `\dfrac` en `muestreo-no-ideal-y-procesado-discreto-de-continuos.md`).
- Actualizado `maps/year-2/semester-1/ssit/map-ssit.md` con el bloque 6 (*Fourier en Tiempo Discreto y Filtros Discretos*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), precisando la condición de invertibilidad discreta ($b_0 \neq 0$ sin exigir $M \le N$), eliminando referencias adelantadas en intuición, evitando colisión de variable ($\xi = z^{-1}$) y añadiendo glosas en frío y división de oraciones.



## [2026-12-21] batch | ssit
- Lote 7 completado (2 **CREATE**): `concepts/transformada-z-bilateral-y-roc.md` y `concepts/analisis-en-plano-z-estabilidad-y-z-unilateral.md`, junto con sus 2 diagramas SVG Dark Mode en `assets/`.
- Añadidos retroenlaces recíprocos en `transformada-de-fourier-en-tiempo-discreto-dtft.md`, `enventanado-y-filtros-en-tiempo-discreto.md`, `ecuaciones-diferenciales-y-en-diferencias-sli.md`, `transformada-de-laplace-bilateral-y-roc.md`, `funcion-de-transferencia-polos-ceros-y-laplace-unilateral.md`, `sistemas-sli-respuesta-al-impulso-y-convolucion.md` y `senales-basicas-impulso-escalon-y-exponenciales.md`.
- Actualizado `maps/year-2/semester-1/ssit/map-ssit.md` con el bloque 7 (*Transformada Z y Sistemas en el Plano z*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), corrigiendo la condición BIBO frente a polos en $z = \infty$, el caso $b_0 = 0$ en la factorización de $H(z)$, la inclusión de $z = \infty$ en la ROC unilateral, las glosas en frío y la longitud de oración.

## [2026-12-21] phase-c | ssit
- Cerrado el bloque 7 de `maps/year-2/semester-1/ssit/map-ssit.md` (`status: completed`, 17/17 conceptos completos).
- Eliminado `source_root` de `sources/ssit.md`, marcado `status: completed` y actualizado `sources/inbox/roadmap.md` tras validar la KB sin errores.


## [2026-12-21] batch | algebra
- Lote 3 completado (3 **CREATE**): `concepts/matrices-operaciones-y-eliminacion-gaussiana.md`, `concepts/matrices-especiales-y-determinantes.md` y `concepts/rango-y-teorema-de-rouche-frobenius.md`, con diagramas Mermaid de Gauss/Gauss-Jordan y clasificación de Rouché-Frobenius.
- Añadidos retroenlaces recíprocos en `grupos-anillos-y-cuerpos.md`, `teoria-de-conjuntos-y-funciones.md` y `analisis-por-mallas-y-nudos.md` (puente inter-área entre circuitos y matrices/rango).
- Actualizado `maps/year-1/semester-1/algebra/map-algebra.md` con el bloque 3 (*Matrices, Rango y Sistemas Lineales*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), corrigiendo bloques `$$` fuera de callouts, glosas en frío, la etiqueta `$F_3 - F_2 \to F_3$`, la convención columna `$H\vec{x} = \vec{0}$` y el módulo al cuadrado en matrices unitarias.

## [2026-12-21] batch | algebra
- Lote 4 completado (3 **CREATE**): `concepts/espacios-y-subespacios-vectoriales.md`, `concepts/independencia-lineal-bases-y-dimension.md` y `concepts/coordenadas-espacio-fila-y-cambio-de-base.md`, con diagramas Mermaid de subespacios/suma directa, construcción de bases e isomorfismo de cambio de base.
- Añadidos retroenlaces recíprocos en `grupos-anillos-y-cuerpos.md`, `matrices-operaciones-y-eliminacion-gaussiana.md`, `matrices-especiales-y-determinantes.md` y `rango-y-teorema-de-rouche-frobenius.md`.
- Actualizado `maps/year-1/semester-1/algebra/map-algebra.md` con el bloque 4 (*Espacios Vectoriales, Bases y Coordenadas*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), corrigiendo bloques `$$` fuera de callouts, la ruta `RED --> C` en el diagrama Mermaid, la tabla de bases de $\mathbb{K}[x]$ frente a $C([a,b],\mathbb{R})$, el descenso descendente en el algoritmo del espacio fila, glosas en frío y longitud de oración.


## [2026-12-21] batch | algebra
- Lote 5 completado (3 **CREATE**): `concepts/aplicaciones-lineales-nucleo-e-imagen.md`, `concepts/representacion-matricial-y-cambio-de-base.md` y `concepts/codigos-lineales-detectores-y-correctores.md` (cubriendo el epígrafe oficial 4.5 de `95000001`), con diagramas Mermaid del teorema de las dimensiones, diagrama conmutativo de cambio de base y flujo codificador/síndrome en $\mathbb{Z}_2^n$.
- Añadidos retroenlaces recíprocos en `teoria-de-conjuntos-y-funciones.md`, `grupos-anillos-y-cuerpos.md`, `matrices-operaciones-y-eliminacion-gaussiana.md`, `matrices-especiales-y-determinantes.md`, `rango-y-teorema-de-rouche-frobenius.md`, `espacios-y-subespacios-vectoriales.md`, `independencia-lineal-bases-y-dimension.md`, `coordenadas-espacio-fila-y-cambio-de-base.md`, `sistemas-interconexion-y-propiedades.md` y `autofunciones-sli-y-series-de-fourier.md`.
- Actualizado `maps/year-1/semester-1/algebra/map-algebra.md` con el bloque 5 (*Aplicaciones Lineales, Matrices Asociadas y Códigos*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), afinando glosas en frío, división de oraciones, diagrama del complemento/imagen, notación del espacio fila de $G$ y orden de definición antes del flujo de síndrome.


## [2026-12-21] batch | algebra
- Lote 6 completado (3 **CREATE**): `concepts/producto-interno-norma-y-cauchy-schwarz.md`, `concepts/ortogonalidad-proyecciones-y-gram-schmidt.md` y `concepts/autovalores-autovectores-y-diagonalizacion.md`, junto con 3 diagramas SVG Dark Mode en `assets/` y el diagrama Mermaid de decisión espectral.
- Añadidos retroenlaces recíprocos en `espacios-y-subespacios-vectoriales.md`, `coordenadas-espacio-fila-y-cambio-de-base.md`, `independencia-lineal-bases-y-dimension.md`, `matrices-especiales-y-determinantes.md`, `aplicaciones-lineales-nucleo-e-imagen.md`, `representacion-matricial-y-cambio-de-base.md`, `autofunciones-sli-y-series-de-fourier.md`, `energia-potencia-y-parametros-de-senal.md`, `potencia-compleja-y-valor-eficaz.md`, `circuitos-de-primer-orden-rc-y-rl.md` y `resonancia-y-respuesta-en-frecuencia-rlc.md`.
- Actualizado `maps/year-1/semester-1/algebra/map-algebra.md` con el bloque 6 (*Espacios Euclídeos, Ortogonalidad y Análisis Espectral*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), afinando glosas en frío, división de oraciones, precisión del caso complejo en el teorema espectral y la aclaración sobre $L^2$.

## [2026-12-21] phase-c | algebra
- Cerrado el bloque 6 de `maps/year-1/semester-1/algebra/map-algebra.md` (`status: completed`, 16/16 conceptos completos).
- Eliminado `source_root` de `sources/algebra.md`, marcado `status: completed` y actualizado `sources/inbox/roadmap.md` tras validar la KB sin errores.

## [2026-12-21] batch | calculo
- Lote 1 completado (3 **CREATE**): `concepts/numeros-reales-supremo-y-cardinalidad.md`, `concepts/numeros-complejos-euler-y-raices.md` y `concepts/funciones-reales-y-propiedades-globales.md`, junto con sus 3 diagramas SVG Dark Mode en `assets/`.
- Añadidos retroenlaces recíprocos en `logica-proposicional-predicados-y-demostracion.md`, `teoria-de-conjuntos-y-funciones.md`, `grupos-anillos-y-cuerpos.md`, `matrices-operaciones-y-eliminacion-gaussiana.md`, `fasores-impedancia-y-admitancia.md`, `resonancia-y-respuesta-en-frecuencia-rlc.md`, `senales-basicas-impulso-escalon-y-exponenciales.md`, `autofunciones-sli-y-series-de-fourier.md` y `senales-continuas-discretas-y-transformaciones.md`.
- Creado el mapa inicial `maps/year-1/semester-1/calculo/map-calculo.md` (`status: in-progress`) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), sustituyendo `A:\;` para evitar falso positivo de ruta absoluta, aclarando la determinación principal de $\operatorname{Arg}(z)$, precisando el dominio de $x^{1/n}$ par, añadiendo glosas en frío y dividiendo oraciones largas.


## [2026-12-22] batch | calculo
- Lote 2 completado (2 **CREATE**): `concepts/limites-de-funciones-y-entornos.md` y `concepts/continuidad-y-teoremas-sobre-intervalos.md`, junto con sus 2 diagramas SVG Dark Mode en `assets/`.
- Añadidos retroenlaces recíprocos en `numeros-reales-supremo-y-cardinalidad.md`, `funciones-reales-y-propiedades-globales.md`, `senales-basicas-impulso-escalon-y-exponenciales.md`, `enventanado-temporal-y-filtros-continuos.md`, `elementos-con-memoria-y-condiciones-iniciales.md` y `circuitos-de-primer-orden-rc-y-rl.md`.
- Actualizado `maps/year-1/semester-1/calculo/map-calculo.md` con el bloque 2 (*Límites y Continuidad en Una Variable*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), corrigiendo la colisión de `$l$` en entornos (`$r > 0$`), el orden de definición de punto de acumulación, las condiciones locales en extremo del dominio y strictness del TVI, el enlace a `circuitos-de-primer-orden-rc-y-rl`, las glosas en frío y la longitud de oración.



## [2026-12-24] batch | calculo
- Lote 3 completado (3 **CREATE**): `concepts/derivabilidad-recta-tangente-y-reglas.md`, `concepts/extremos-teoremas-del-valor-medio-y-lhopital.md` y `concepts/polinomio-de-taylor-e-infinitesimos.md`, junto con sus 3 diagramas SVG Dark Mode en `assets/`.
- Añadidos retroenlaces recíprocos en `limites-de-funciones-y-entornos.md`, `continuidad-y-teoremas-sobre-intervalos.md`, `funciones-reales-y-propiedades-globales.md`, `elementos-con-memoria-y-condiciones-iniciales.md`, `variables-electricas-y-elementos-basicos.md`, `maxima-transferencia-de-potencia-y-everitt.md`, `resonancia-y-respuesta-en-frecuencia-rlc.md`, `senales-basicas-impulso-escalon-y-exponenciales.md`, `senales-continuas-discretas-y-transformaciones.md` y `teorema-de-muestreo-nyquist-y-aliasing.md`.
- Actualizado `maps/year-1/semester-1/calculo/map-calculo.md` con el bloque 3 (*Derivación, Extremos y Aproximación de Taylor*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), precisando las hipótesis de la regla de la cadena, L'Hôpital lateral, resto de Lagrange con $x \neq a$, truncamiento en $(x - a)$ y glosas en frío.


## [2026-12-25] batch | calculo
- Lote 4 completado (2 **CREATE**): `concepts/sucesiones-numericas-cauchy-y-bolzano-weierstrass.md` y `concepts/series-numericas-y-criterios-de-convergencia.md`, junto con sus 2 diagramas SVG Dark Mode en `assets/`.
- Añadidos retroenlaces recíprocos en `numeros-reales-supremo-y-cardinalidad.md`, `limites-de-funciones-y-entornos.md`, `extremos-teoremas-del-valor-medio-y-lhopital.md`, `polinomio-de-taylor-e-infinitesimos.md`, `sistemas-sli-respuesta-al-impulso-y-convolucion.md`, `transformada-z-bilateral-y-roc.md` y `ecuaciones-diferenciales-y-en-diferencias-sli.md`.
- Actualizado `maps/year-1/semester-1/calculo/map-calculo.md` con el bloque 4 (*Sucesiones y Series Numéricas*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), corrigiendo la condición $a_n \neq a$ en la caracterización secuencial de límites, las hipótesis del criterio integral y serie-$p$ para $\alpha \le 0$, la notación `b_7` en la figura de Leibniz, las glosas en frío y la longitud de oración.


## [2026-12-25] batch | calculo
- Lote 5 completado (2 **CREATE**): `concepts/convergencia-puntual-y-uniforme-de-funciones.md` y `concepts/series-de-potencias-y-analiticidad.md`, junto con sus 2 diagramas SVG Dark Mode en `assets/`.
- Añadidos retroenlaces recíprocos en `sucesiones-numericas-cauchy-y-bolzano-weierstrass.md`, `series-numericas-y-criterios-de-convergencia.md`, `continuidad-y-teoremas-sobre-intervalos.md`, `derivabilidad-recta-tangente-y-reglas.md`, `polinomio-de-taylor-e-infinitesimos.md`, `autofunciones-sli-y-series-de-fourier.md` y `transformada-z-bilateral-y-roc.md`.
- Actualizado `maps/year-1/semester-1/calculo/map-calculo.md` con el bloque 5 (*Sucesiones Funcionales y Series de Potencias*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), corrigiendo la cota del resto de Lagrange en compactos (evitando $R = +\infty$ y colisión visual con el radio), la excepción polinómica de la serie binomial, las hipótesis de cociente/unicidad, glosas en frío y longitud de oración.


## [2026-12-25] batch | calculo
- Lote 6 completado (3 **CREATE**): `concepts/integral-de-riemann-y-aplicaciones.md`, `concepts/teorema-fundamental-y-tecnicas-de-integracion.md` y `concepts/integrales-impropias-y-convergencia.md`, junto con sus 3 diagramas SVG Dark Mode en `assets/`.
- Añadidos retroenlaces recíprocos en `numeros-reales-supremo-y-cardinalidad.md`, `limites-de-funciones-y-entornos.md`, `continuidad-y-teoremas-sobre-intervalos.md`, `derivabilidad-recta-tangente-y-reglas.md`, `extremos-teoremas-del-valor-medio-y-lhopital.md`, `series-numericas-y-criterios-de-convergencia.md`, `convergencia-puntual-y-uniforme-de-funciones.md`, `series-de-potencias-y-analiticidad.md`, `circuitos-de-primer-orden-rc-y-rl.md`, `elementos-con-memoria-y-condiciones-iniciales.md`, `energia-potencia-y-parametros-de-senal.md`, `sistemas-sli-respuesta-al-impulso-y-convolucion.md`, `transformada-de-fourier-continua-y-propiedades.md` y `transformada-de-laplace-bilateral-y-roc.md`.
- Aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), afinando la hipótesis del menor intervalo en aditividad, la continuidad de $U - L$, parametrizaciones simples en longitud de arco, ínfimo/supremo en el Primer TFC, intervalo abierto en extremos variables, hipótesis de $x = \phi(t)$, monotonicidad no creciente en el criterio integral, convergencia absoluta en $\int (\cos x)/x^2\,dx$, glosas en frío y división de oraciones.

## [2026-12-25] phase-c | calculo
- Cerrado el bloque 6 de `maps/year-1/semester-1/calculo/map-calculo.md` (`status: completed`, 15/15 conceptos completos).
- Eliminado `source_root` de `sources/calculo.md`, marcado `status: completed` y actualizado `sources/inbox/roadmap.md` tras validar la KB sin errores.


## [2026-12-25] batch | fisica-fg1
- Registrada la macro-área `fisica` (`#a78bfa`, `order: 4`) con las subáreas `mecanica-y-metrologia`, `electrostatica-y-corriente` y `magnetismo-e-induccion` en `kb.config.yaml` y sincronizada con `.obsidian/graph.json`.
- Lote 1 completado (2 **CREATE**): `concepts/teoria-de-errores-y-propagacion-de-incertidumbres.md` y `concepts/cinematica-vectorial-y-movimientos-fundamentales.md`, junto con sus 2 diagramas SVG Dark Mode en `assets/`.
- Añadidos retroenlaces recíprocos y área secundaria `fisica` en `derivabilidad-recta-tangente-y-reglas.md`, `polinomio-de-taylor-e-infinitesimos.md`, `teorema-fundamental-y-tecnicas-de-integracion.md`, `integral-de-riemann-y-aplicaciones.md`, `producto-interno-norma-y-cauchy-schwarz.md` y `ortogonalidad-proyecciones-y-gram-schmidt.md`.
- Creado el mapa inicial `maps/year-1/semester-1/fisica-fg1/map-fisica-fg1.md` (`status: in-progress`) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), corrigiendo $s_y = 0{,}0202\text{ m}$, la consistencia de $u_B$, $v = |\omega|R$, los casos límite en mínimos cuadrados/curvatura/tiro parabólico y la longitud de oraciones.


## [2026-12-25] batch | fisica-fg1
- Lote 2 completado (2 **CREATE**): `concepts/leyes-de-newton-y-dinamica-de-la-particula.md` y `concepts/trabajo-energia-y-fuerzas-conservativas.md`, junto con sus 2 diagramas SVG Dark Mode en `assets/`.
- Añadidos retroenlaces recíprocos en `cinematica-vectorial-y-movimientos-fundamentales.md`, `derivabilidad-recta-tangente-y-reglas.md`, `integral-de-riemann-y-aplicaciones.md`, `teorema-fundamental-y-tecnicas-de-integracion.md`, `producto-interno-norma-y-cauchy-schwarz.md`, `variables-electricas-y-elementos-basicos.md`, `ecuaciones-diferenciales-y-en-diferencias-sli.md` y `energia-potencia-y-parametros-de-senal.md`.
- Actualizado `maps/year-1/semester-1/fisica-fg1/map-fisica-fg1.md` con el bloque 2 (*Dinámica de Newton y Teoremas Energéticos*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), corrigiendo redondeo intermedio de $f_k$ en el ejemplo de rampa+muelle, el enlace bidireccional a `energia-potencia-y-parametros-de-senal`, la dirección de $\hat{u}_r$ y signo de $\Delta x$ en Hooke, glosas en frío, referencias adelantadas y división de oraciones.


## [2026-12-25] batch | fisica-fg1
- Lote 3 completado (2 **CREATE**): `concepts/sistemas-de-particulas-y-colisiones.md` y `concepts/dinamica-del-solido-rigido-y-rotacion.md`, junto con sus 2 diagramas SVG Dark Mode en `assets/`.
- Añadidos retroenlaces recíprocos en `leyes-de-newton-y-dinamica-de-la-particula.md`, `trabajo-energia-y-fuerzas-conservativas.md`, `cinematica-vectorial-y-movimientos-fundamentales.md`, `autovalores-autovectores-y-diagonalizacion.md`, `elementos-con-memoria-y-condiciones-iniciales.md`, `integral-de-riemann-y-aplicaciones.md` y `producto-interno-norma-y-cauchy-schwarz.md`.
- Actualizado `maps/year-1/semester-1/fisica-fg1/map-fisica-fg1.md` con el bloque 3 (*Sistemas de Partículas y Sólido Rígido*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), corrigiendo $f_s = I_{\text{CM}}\alpha/R$, redondeo superior $\mu_s \ge 0{,}193$, definición explícita de $\vec{L}_{\text{CM}}$, superíndice $\tau_i^{\text{ext}}$, notación $dx/dt$, coma decimal en SVG, glosas en frío y longitud de oraciones.

## [2026-12-30] batch | fisica-fg1
- Lote 4 completado (3 **CREATE**): `concepts/carga-ley-de-coulomb-y-campo-electrico.md`, `concepts/potencial-electrico-y-campo-conservativo.md` y `concepts/ley-de-gauss-y-flujo-electrico.md`, junto con 3 diagramas SVG Dark Mode en `assets/` y el diagrama Mermaid de procedimiento de Gauss.
- Añadidos retroenlaces recíprocos en `variables-electricas-y-elementos-basicos.md`, `trabajo-energia-y-fuerzas-conservativas.md`, `leyes-de-newton-y-dinamica-de-la-particula.md`, `integral-de-riemann-y-aplicaciones.md`, `leyes-de-kirchhoff-y-topologia-circuital.md`, `producto-interno-norma-y-cauchy-schwarz.md` y `teorema-fundamental-y-tecnicas-de-integracion.md`.
- Actualizado `maps/year-1/semester-1/fisica-fg1/map-fisica-fg1.md` con el bloque 4 (*Electrostática en el Vacío*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), moviendo bloques `$$` fuera de callouts, unificando unitarios a $\hat{u}_r$ y $\hat{n}$, moviendo el diagrama Mermaid fuera de *Intuición e Invariante*, corrigiendo el signo lejano de la espira ($z \ll -R$), $E = |\Delta V|/d$, glosas en frío, redondeo de $k \approx 8{,}988 \times 10^9$ y división de oraciones.

## [2026-12-30] batch | fisica-fg1
- Lote 5 completado (2 **CREATE**): `concepts/conductores-en-equilibrio-y-capacidad.md` y `concepts/corriente-electrica-ley-de-ohm-y-fem.md`, junto con 2 diagramas SVG Dark Mode en `assets/` (`apantallamiento-y-punta`, `deriva-y-fuente`) y el diagrama Mermaid de cálculo de capacidad.
- Añadidos retroenlaces recíprocos en `carga-ley-de-coulomb-y-campo-electrico.md`, `potencial-electrico-y-campo-conservativo.md`, `ley-de-gauss-y-flujo-electrico.md`, `variables-electricas-y-elementos-basicos.md`, `fuentes-y-amplificador-operacional-ideal.md`, `agrupacion-y-divisores-de-tension-y-corriente.md`, `maxima-transferencia-de-potencia-y-everitt.md` y `circuitos-de-primer-orden-rc-y-rl.md`.
- Actualizado `maps/year-1/semester-1/fisica-fg1/map-fisica-fg1.md` con el bloque 5 (*Conductores, Capacidad y Corriente Eléctrica*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), corrigiendo el signo/límites de $\Delta V = \int_1^2 \vec{E}\cdot d\vec{l}$, $|\Delta Q|$ en la velocidad de deriva, la notación $\vec{E}_{\text{sup}}$ y $d\mathcal{V}$, glosas en frío, colisión léxica de "carga", ubicación del campo extra fuera de $R_2$ y división de oraciones > 25 palabras.

## [2026-12-30] batch | fisica-fg1
- Lote 6 completado (2 **CREATE**): `concepts/campo-magnetico-y-fuerza-de-lorentz.md` y `concepts/ley-de-biot-savart-y-ley-de-ampere.md`, junto con 2 diagramas SVG Dark Mode en `assets/` (`trayectoria-y-botella`, `geometrias`).
- Añadidos retroenlaces recíprocos en `carga-ley-de-coulomb-y-campo-electrico.md`, `ley-de-gauss-y-flujo-electrico.md`, `corriente-electrica-ley-de-ohm-y-fem.md`, `dinamica-del-solido-rigido-y-rotacion.md`, `cinematica-vectorial-y-movimientos-fundamentales.md`, `leyes-de-newton-y-dinamica-de-la-particula.md`, `integral-de-riemann-y-aplicaciones.md` y `elementos-con-memoria-y-condiciones-iniciales.md`.
- Actualizado `maps/year-1/semester-1/fisica-fg1/map-fisica-fg1.md` con el bloque 6 (*Magnetostática: Fuerzas y Fuentes de Campo Magnético*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), añadiendo `circuitos-y-electronica` a `secondary_areas` en Biot-Savart/Ampère, precisando el sentido opuesto en el selector de velocidades y la compensación de signo en $\vec{F} = I\vec{L}\times\vec{B}$, diferenciando $r$ y $s$ en el hilo infinito, expandiendo siglas/unidades y símbolos antes de su primera ecuación y dividiendo oraciones > 25 palabras.


## [2026-12-30] batch | fisica-fg1
- Lote 7 completado (1 **CREATE** + 2 **MERGE**): `concepts/ley-de-faraday-lenz-y-autoinduccion.md` (CREATE), `concepts/circuitos-de-primer-orden-rc-y-rl.md` (MERGE) y `concepts/bobinas-acopladas-y-transformador-ideal.md` (MERGE), junto con 2 diagramas SVG Dark Mode en `assets/` (`varilla-y-lenz`, `solenoides-coaxiales`).
- Añadidos retroenlaces recíprocos en `campo-magnetico-y-fuerza-de-lorentz.md`, `ley-de-biot-savart-y-ley-de-ampere.md`, `conductores-en-equilibrio-y-capacidad.md`, `potencial-electrico-y-campo-conservativo.md`, `corriente-electrica-ley-de-ohm-y-fem.md`, `ley-de-gauss-y-flujo-electrico.md`, `variables-electricas-y-elementos-basicos.md`, `elementos-con-memoria-y-condiciones-iniciales.md` y `leyes-de-newton-y-dinamica-de-la-particula.md`.
- Actualizado `maps/year-1/semester-1/fisica-fg1/map-fisica-fg1.md` con el bloque 7 (*Inducción Electromagnética, Energía de Campos y Circuitos Transitorios*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), resolviendo la colisión $\varepsilon_0$ (`\varepsilon_{\text{fuente}}`), precisando que la fuerza (no el módulo) se opone a $\vec{v}$, aclarando el flujo enlazado y la sobrecarga de $I_0$, unificando $\vec{B}/d\vec{S}/\Phi_B$ en *Perspectivas*, añadiendo glosas en frío y dividiendo oraciones > 25 palabras.

## [2026-12-30] phase-c | fisica-fg1
- Cerrado el bloque 7 de `maps/year-1/semester-1/fisica-fg1/map-fisica-fg1.md` (`status: completed`, 16/16 conceptos completos: 14 propios + 2 fusionados con `circuitos-iacr`).
- Eliminado `source_root` de `sources/fisica-fg1.md`, marcado `status: completed` y actualizado `sources/inbox/roadmap.md` tras validar la KB sin errores.


## [2026-12-30] phase-a | ftel
- Triaje PyMuPDF y conversión con `uvx docling --no-ocr` de los 13 PDFs digitales de `ftel` (438 páginas totales en `.cache/ftel/`, 13/13 `docling=ok`), con renderizado a 250 DPI de las páginas marcadas en `.cache/ftel/pages/` e inspección visual por muestreo (`t2-2.2a`, `t1_1b`, `t2-2.2b`, `t3_2`, `t4`, `t5`).
- Cotejo con guía oficial (`95000005`, `temarios-oficiales.json`): cobertura íntegra de los 5 temas, completando únicamente **XML** (epígrafe 3.1, poco desarrollado en diapositivas) e integrando el bloque real de `t3_2` sobre máquina de von Neumann, ARM de 32 bits, ensamblador y compiladores/intérpretes.
- Plan de extracción generado en `sources/ftel.md` con 8 lotes (20 notas **CREATE**) y propuesta de dos nuevas macro-áreas en `kb.config.yaml`: `computacion-y-software` (`#ec4899`, 4 subáreas) y `redes-y-telematica` (`#84cc16`, 2 subáreas).

## [2026-12-30] batch | ftel
- Registradas las macro-áreas `computacion-y-software` (`#ec4899`, `order: 5`) y `redes-y-telematica` (`#84cc16`, `order: 6`) con sus subáreas en `kb.config.yaml` y sincronizadas con `.obsidian/graph.json`.
- Lote 1 completado (3 **CREATE**): `concepts/sistemas-informaticos-so-y-entornos.md`, `concepts/sistema-operativo-unix-ficheros-y-permisos.md` y `concepts/shell-unix-redireccion-y-pipelines.md`, con diagramas Mermaid (hipervisor tipo 1 vs. tipo 2, directorio → nodo-i → bloques y *pipeline* UNIX).
- Creado el mapa inicial `maps/year-1/semester-1/ftel/map-ftel.md` (`status: in-progress`) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), corrigiendo sintaxis *globbing* POSIX (`[c1c2...]`/`[c1-c2]` sin comas), carácter `|` en etiqueta Mermaid, distinción *cifrado* vs. *hash*, matiz de núcleo físico/hilo, glosas en frío y división de oraciones > 25 palabras.


## [2026-12-30] batch | ftel
- Lote 2 completado (2 **CREATE**): `concepts/arquitectura-von-neumann-arm-y-traductores.md` y `concepts/javascript-tipos-variables-y-control.md`, junto con el diagrama SVG Dark Mode `assets/arquitectura-von-neumann-arm-y-traductores-formato-arm.svg` (verificado visualmente) y los diagramas Mermaid del ciclo de instrucción ARM y del bucle `while`.
- Añadidos retroenlaces recíprocos en `sistemas-informaticos-so-y-entornos.md`, `shell-unix-redireccion-y-pipelines.md` y `algebra-de-boole.md`.
- Actualizado `maps/year-1/semester-1/ftel/map-ftel.md` con el bloque 2 (*Arquitectura de Procesadores y Programación Básica*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), corrigiendo `3.2e-2 = 0.032`, comentarios GAS (`@` en lugar de `;`), etiqueta `asm` para AT&T x86, conteo de seis elementos en la UCP, cotas IEEE 754 (`Number.MAX_VALUE` y *underflow* $< 2.5 \times 10^{-324}$), octavo valor *falsy* (`0n`), errata «delimitadas», glosas en frío y división de oraciones.


## [2026-12-30] batch | ftel
- Lote 3 completado (3 **CREATE**): `concepts/bases-de-numeracion-y-endianness.md`, `concepts/representacion-de-enteros-y-coma-flotante.md` y `concepts/codificacion-de-caracteres-ascii-y-unicode.md`, junto con sus 3 diagramas SVG Dark Mode en `assets/`.
- Añadidos retroenlaces recíprocos en `sistemas-informaticos-so-y-entornos.md`, `sistema-operativo-unix-ficheros-y-permisos.md`, `shell-unix-redireccion-y-pipelines.md`, `arquitectura-von-neumann-arm-y-traductores.md`, `javascript-tipos-variables-y-control.md` y `algebra-de-boole.md`.
- Actualizado `maps/year-1/semester-1/ftel/map-ftel.md` con el bloque 3 (*Representación Binaria y Multimedia*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), corrigiendo el cruce de flecha y ancho del pie en el SVG de *endianness*, la fórmula `$1,01_2$`, las erratas originales de las transparencias (`8A...3D`, `1,25`, `3,78125`), glosas en frío y división de oraciones > 25 palabras.

## [2026-12-30] batch | ftel
- Lote 4 completado (2 **CREATE**): `concepts/digitalizacion-de-audio-e-imagenes.md` y `concepts/compresion-codecs-y-contenedores-multimedia.md`, junto con 3 diagramas SVG Dark Mode en `assets/` (`muestreo-cuantizacion`, `matricial-vs-vectorial` y `calidad-tamano`, verificados visualmente) y 2 diagramas Mermaid (cadena A/D-D/A y desmultiplexor de contenedor multimedia).
- Añadidos retroenlaces recíprocos en `bases-de-numeracion-y-endianness.md`, `teorema-de-muestreo-nyquist-y-aliasing.md`, `sistema-operativo-unix-ficheros-y-permisos.md` y `codificacion-de-caracteres-ascii-y-unicode.md`.
- Actualizado el bloque 3 (*Representación Binaria y Multimedia*) de `maps/year-1/semester-1/ftel/map-ftel.md` y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), corrigiendo redondeo `1,49 Gbps`, margen exacto de CD (`2,05 kHz` hasta $f_m/2$ y `4,1 kHz` hasta primera réplica), unificación de banda telefónica (`300–3 400 Hz`), matices de paleta GIF y JPEG `Q=100`, `1,37 MiB` en `Q=50→Q=1`, glosas en frío (PCM, A/D, D/A, bpp, XML, Bézier, demuxer, entropía de Shannon, ISO/IEC, dpi/ppi) y división de oraciones > 25 palabras.

## [2026-12-30] batch | ftel
- Lote 5 completado (2 **CREATE**): `concepts/html-css-xml-y-dom.md` (cubriendo también **XML** del epígrafe oficial 3.1 de `95000005`) y `concepts/patron-mvc-y-primitivas-crud.md`, junto con el diagrama SVG Dark Mode `assets/html-css-xml-y-dom-modelo-caja.svg` y 2 diagramas Mermaid (árbol DOM y ciclo MVC).
- Añadidos retroenlaces recíprocos en `javascript-tipos-variables-y-control.md`, `codificacion-de-caracteres-ascii-y-unicode.md` y `arquitectura-von-neumann-arm-y-traductores.md`.
- Creado el bloque 4 (*Plataforma Web y Bases de Datos Relacionales*) en `maps/year-1/semester-1/ftel/map-ftel.md` y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), corrigiendo el falso positivo de `ABS_PATH_RE` con la URL fuera de blockquote, la orientación de flechas del diagrama Mermaid MVC, la discrepancia `Number(...)` vs `+`, `em` en `font-size`, `alt` en `<img>`, casos borde de caja vacía (`Number("") === 0`), división por cero e índices inválidos en «Mis películas», accesibilidad de `<button>`, erratas originales de las transparencias (`margin`/`padding`, `#i1`/`#i2`, `detElementById`, `peliculas[r]`), glosas en frío y división de oraciones > 25 palabras.


## [2026-12-30] batch | ftel
- Lote 6 completado (3 **CREATE**): `concepts/modelo-relacional-y-claves.md`, `concepts/modelo-entidad-relacion-y-transformacion.md` y `concepts/lenguaje-sql-definicion-y-consultas.md`, con 2 diagramas Mermaid (vinculación por claves ajenas `alumno`/`clase` y diagrama ER de Chen `pelicula`/`director`/`actor`).
- Añadidos retroenlaces recíprocos en `patron-mvc-y-primitivas-crud.md`, `logica-proposicional-predicados-y-demostracion.md`, `teoria-de-conjuntos-y-funciones.md` y `codificacion-de-caracteres-ascii-y-unicode.md`.
- Ampliado el bloque 4 (*Plataforma Web y Bases de Datos Relacionales*) de `maps/year-1/semester-1/ftel/map-ftel.md` y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), corrigiendo `- NULL` entrecomillado en YAML, alineación `N:M` del rombo `actua`, las cinco filas de `pelicula` para no dejar `id_p = 4` huérfano, formato uniforme `G11`/`G13` y DNIs de 8 dígitos, `FOREIGN KEY` con `NULL` opcional, bloqueo `RESTRICT` en `DELETE`/`TRUNCATE` bajo InnoDB, eliminación de referencias adelantadas en *Intuición e Invariante*, glosas en frío (PK/FK, ANSI, Chen, UML, 1FN–3FN, `Latin-1`, `NOT NULL`/`DEFAULT`) y división de oraciones > 25 palabras.

## [2026-12-30] batch | ftel
- Lote 7 completado (2 **CREATE**): `concepts/arquitectura-de-internet-y-conmutacion-de-paquetes.md` y `concepts/retardos-perdida-y-caudal-en-redes.md`, junto con 3 diagramas SVG Dark Mode en `assets/` (`almacenamiento-reenvio`, `cronograma-total` y `cola-y-perdida`, verificados visualmente) y 1 diagrama Mermaid (periferia/acceso/núcleo de Internet).
- Añadidos retroenlaces recíprocos en `sistemas-informaticos-so-y-entornos.md` y `bases-de-numeracion-y-endianness.md`.
- Abierto el bloque 5 (*Internet, Capas y Protocolos de Aplicación*) en `maps/year-1/semester-1/ftel/map-ftel.md` y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*): reordenadas las definiciones antes del diagrama Mermaid, unificado `$M$` frente a `$N$` en cuello de botella, precisada la idealización `$d_{\text{proc}} \approx 0$`, formateados con coma decimal los ejes de `cola-y-perdida.svg`, corregido el plural invariable *los ISP* y la referencia histórica a Sprint, añadidas glosas en frío (RFC, IETF, ADSL, FTTH, ONT, LAN, Ethernet, *switch*, NAT, ms, superíndice $i$, adimensional, latencia, sigmoide, UPM, registros, nodos índice, máscara de red, tamaño de palabra y números mágicos) y divididas las oraciones > 25 palabras.


## [2026-12-30] batch | ftel
- Lote 8 completado (3 **CREATE**): `concepts/arquitectura-de-protocolos-y-capas.md`, `concepts/aplicaciones-de-red-sockets-tcp-y-udp.md` y `concepts/protocolo-http-y-sistema-dns.md`, junto con 4 diagramas SVG Dark Mode en `assets/` (`tcpip-osi-encapsulacion`, `sockets`, `http-persistencia` y `dns-resolucion`, verificados visualmente) y 1 diagrama Mermaid (arquitecturas cliente/servidor, P2P e híbrida).
- Añadidos retroenlaces recíprocos en `arquitectura-de-internet-y-conmutacion-de-paquetes.md`, `retardos-perdida-y-caudal-en-redes.md`, `sistemas-informaticos-so-y-entornos.md`, `compresion-codecs-y-contenedores-multimedia.md` y `html-css-xml-y-dom.md`.
- Aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*): eliminado bloque `$$` dentro de callout y referencia adelantada `304 Not Modified` en *Intuición e Invariante*, sustituido alias genérico `A` por `registro A`, definida consulta DNS recursiva frente a iterativa, separado el flujo de `dns.dit.upm.es` de `dig +trace`, precisado «en serie» en `6 RTT` y *streaming* adaptativo, añadidas glosas en frío (TCP, UDP, IP, IPv4/IPv6, OSI, HTTP, SMTP, FTP, DNS, PPP, RTP, TLS, HTTPS, ASCII, IN, ISP, DNSSEC, APIs REST, HTTP/3, QUIC, *sockets*, puertos, caudal útil, latencia, códec) y divididas las oraciones > 25 palabras.

## [2026-12-30] phase-c | ftel
- Cerrado el bloque 5 y marcado `status: completed` en `maps/year-1/semester-1/ftel/map-ftel.md` (20/20 conceptos completos con retroenlaces verificados).
- Eliminado `source_root` de `sources/ftel.md`, completada la checklist de cierre y marcado `status: completed` tras validar la KB sin errores (`95` conceptos totales en `maps/kb-index.md`).

## [2026-12-30] phase-a | init
- Triaje PyMuPDF y conversión con `uvx docling --no-ocr` de los 2 PDFs digitales de `init` (`Apuntes INIT TEMAS 1-4.pdf`, 16 págs., y `Apuntes INIT TEMAS 5-7.pdf`, 10 págs.; 2/2 `docling=ok`, `flagged_pages=[]`).
- Inspección visual directa de páginas clave con diagramas/tablas incrustadas (págs. 5–6 y 11–16 de `TEMAS 1-4`; págs. 2–5 y 7–10 de `TEMAS 5-7`), documentando 6 erratas en los apuntes originales para corregir en Fase B (CD-A, kHz en audio, BPSK, fibra de vidrio/reflexión interna total/ISI, OFDMA en 4G/5G y separación GPON/5G).
- Cotejo con guía oficial (`95000004`, `temarios-oficiales.json`): cubiertos los huecos `1.3`/`1.5` (emprendimiento, ODS/Green TIC), `6.4` (difusión radio/TV, IPTV y *streaming*), `7.4` (HFC/DOCSIS) y `8` (*Big Data*/IA, drones y *blockchain*).
- Plan de extracción generado en `sources/init.md` con 6 lotes (17 entradas: 13 **CREATE** + 4 **MERGE**) y propuesta taxonómica: nueva macro-área `comunicaciones-y-transmision` (`#06b6d4`, `order: 7`, 2 subáreas) y 2 nuevas subáreas bajo `redes-y-telematica` (`redes-de-acceso-y-telecomunicacion` y `ecosistema-y-tendencias-tic`).


## [2026-12-30] batch | init
- Registrada la macro-área `comunicaciones-y-transmision` (`#06b6d4`, `order: 7`) con subáreas `modulacion-multiplexacion-y-canales` y `medios-de-transmision-y-radio`, más las subáreas `redes-de-acceso-y-telecomunicacion` y `ecosistema-y-tendencias-tic` en `redes-y-telematica`, dentro de `kb.config.yaml` y sincronizadas con `.obsidian/graph.json`.
- Lote 1 completado (2 **CREATE** + 1 **MERGE**): `concepts/ecosistema-tic-innovacion-y-etica.md`, `concepts/leyes-empiricas-adopcion-y-tecnologias-disruptivas-tic.md` (con SVG Dark Mode `curvas-adopcion.svg` verificado visualmente) y fusión de símbolos, velocidades y topologías PtP/PtM/MtM en `concepts/bases-de-numeracion-y-endianness.md`.
- Añadidos retroenlaces recíprocos en `sistemas-informaticos-so-y-entornos.md`, `arquitectura-de-internet-y-conmutacion-de-paquetes.md` y `arquitectura-de-protocolos-y-capas.md`.
- Creado el mapa inicial `maps/year-1/semester-1/init/map-init.md` (`status: in-progress`) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), moviendo bloques `$$` fuera de callouts, explicando `\log_2(M)`, `\propto`, `0x`, `e`, `Green TIC`/RAEE, `ADSL`, `telemetría`, `prueba de trabajo`, `x86`/`ARM`/`IPv4`, corrigiendo el retroenlace invertido en `arquitectura-de-protocolos-y-capas.md`, unificando `{,}` decimal en LaTeX, autoconteniendo la nota de errata en `bases-de-numeracion-y-endianness.md` y dividiendo oraciones > 25 palabras.

## [2026-12-30] batch | init
- Lote 2 completado (1 **CREATE** + 2 **MERGE**): `concepts/canal-de-comunicaciones-espectro-y-ancho-de-banda.md` (CREATE), `concepts/digitalizacion-de-audio-e-imagenes.md` (MERGE) y `concepts/compresion-codecs-y-contenedores-multimedia.md` (MERGE), junto con 2 diagramas SVG Dark Mode en `assets/` (`filtrado` y `regeneracion-ttl`, verificados visualmente) y 1 diagrama Mermaid (modelo clásico de canal de 5 bloques).
- Añadidos retroenlaces recíprocos en `bases-de-numeracion-y-endianness.md`, `transformada-de-fourier-continua-y-propiedades.md` y `energia-potencia-y-parametros-de-senal.md`.
- Actualizado `maps/year-1/semester-1/init/map-init.md` con el bloque 2 (*Señales, Digitalización y Canales*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), precisando el modelo idealizado TTL de 5 V, los supuestos `4:2:2` de MPEG-2 SD (`166 Mbps`), la hipótesis de medio homogéneo y alineación de banda en $\alpha_{\text{km}}$ y $BW_{\text{canal}} \ge BW_{\text{señal}}$, glosas en frío (CVT, AM/FM, SD/HD/UHD, `p`, `Mbps`, `Gbps`, `Mpx`, `ppp`, `CD-A`, `deflate`/`LZW`, subbandas, UTF-8, `GHz`, barrido de luminancia, firma digital) y división de oraciones > 25 palabras.

## [2026-12-30] batch | init
- Lote 3 completado (2 **CREATE** + 1 **MERGE**): `concepts/modulacion-analogica-y-digital-basica.md` (CREATE), `concepts/multiplexacion-fdm-tdm-y-cdm.md` (CREATE) y `concepts/arquitectura-de-internet-y-conmutacion-de-paquetes.md` (MERGE), junto con 2 diagramas SVG Dark Mode en `assets/` (`formas-y-espectro` y `planos-y-trama`, verificados visualmente) y 1 diagrama Mermaid (cadena modulador-canal-demodulador).
- Añadidos retroenlaces recíprocos en `canal-de-comunicaciones-espectro-y-ancho-de-banda.md`, `bases-de-numeracion-y-endianness.md`, `transformada-de-fourier-continua-y-propiedades.md` y `ortogonalidad-proyecciones-y-gram-schmidt.md`.
- Actualizado `maps/year-1/semester-1/init/map-init.md` con el bloque 3 (*Modulación, Multiplexación y Conmutación*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*): bloques `$$` movidos fuera de callouts en TDM, retroenlace recíproco `modulacion`–`arquitectura-de-internet`, unificación $f_0/f_1$ en FSK, correcciones de erratas del material de origen (kHz en audio, BPSK antipodal `0°`/`180°`, correlación acumulada en CDM y matiz actual sobre streaming/IP), eliminación de anglicismos repetidos (*sobrecarga de control*, *mejor esfuerzo*), glosas en frío y división de oraciones > 25 palabras.


## [2026-12-30] batch | init
- Lote 4 completado (3 **CREATE**): `concepts/medios-de-transmision-guiados-y-fibra-optica.md`, `concepts/espectro-radioelectrico-y-propagacion.md` y `concepts/antenas-radioenlaces-y-comunicaciones-satelitales.md`, junto con sus 3 diagramas SVG Dark Mode en `assets/` (`reflexion-y-modos`, `bandas` y `geometria-y-bandas`, verificados visualmente).
- Añadidos retroenlaces recíprocos en `canal-de-comunicaciones-espectro-y-ancho-de-banda.md`, `modulacion-analogica-y-digital-basica.md`, `retardos-perdida-y-caudal-en-redes.md` y `bases-de-numeracion-y-endianness.md`.
- Actualizado `maps/year-1/semester-1/init/map-init.md` con el bloque 4 (*Medios Guiados, Radio y Satélites*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*): corregidas erratas de origen («fibra de video», «tubo de refracción infinita», «IES» → ISI, `G_D = 8 dBi` → `2,15 dBi` en dipolo $\lambda/2$, `ULF` frente a `ELF` según UIT y GPS L1/L2), eliminada la referencia adelantada en *Invariante central*, añadidas glosas en frío (UTP/STP/FTP, xDSL/DOCSIS/FTTH/LAN, LED, RLC, nm/THz, bandas ELF–EHF, dB/dBi/dBd, EIRP, LEO/MEO/GEO, RTT, LOS) y divididas oraciones > 25 palabras.


## [2026-12-30] batch | init
- Lote 5 completado (3 **CREATE**): `concepts/arquitectura-de-redes-de-telecomunicacion-y-rtc.md`, `concepts/redes-celulares-y-evolucion-movil.md` y `concepts/difusion-de-radio-television-iptv-y-streaming.md`, junto con el diagrama SVG Dark Mode `assets/redes-celulares-y-evolucion-movil-celdas-y-handover.svg`.
- Añadidos retroenlaces recíprocos en `arquitectura-de-internet-y-conmutacion-de-paquetes.md`, `medios-de-transmision-guiados-y-fibra-optica.md`, `multiplexacion-fdm-tdm-y-cdm.md`, `espectro-radioelectrico-y-propagacion.md`, `antenas-radioenlaces-y-comunicaciones-satelitales.md`, `compresion-codecs-y-contenedores-multimedia.md`, `aplicaciones-de-red-sockets-tcp-y-udp.md`, `leyes-empiricas-adopcion-y-tecnologias-disruptivas-tic.md`, `protocolo-http-y-sistema-dns.md`, `modulacion-analogica-y-digital-basica.md` y `retardos-perdida-y-caudal-en-redes.md`.
- Actualizado `maps/year-1/semester-1/init/map-init.md` con el bloque 5 (*Redes de Telecomunicación, Telefonía y Radiodifusión*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), corrigiendo erratas de origen (`EDGE+` $\approx 1{,}3\text{ Mbps}$, UMTS inicial vs. HSDPA, OFDMA en 4G/5G, `HLR`, fronteras $\le$ de velocidad) y reforzando glosas en frío y longitud de oración.


## [2026-12-30] batch | init
- Lote 6 completado (2 **CREATE**): `concepts/redes-de-acceso-banda-ancha-xdsl-hfc-y-fttx.md` (cubriendo también **HFC/DOCSIS** del epígrafe oficial 7.4 de `95000004`) y `concepts/redes-inalambricas-wifi-ieee-802-11.md`, junto con 2 diagramas SVG Dark Mode en `assets/` (`espectro-y-fttx` y `bandas-y-canales`, verificados visualmente) y 1 diagrama Mermaid (cadena ADSL con *splitter* y DSLAM).
- Añadidos retroenlaces recíprocos en `arquitectura-de-redes-de-telecomunicacion-y-rtc.md`, `medios-de-transmision-guiados-y-fibra-optica.md`, `espectro-radioelectrico-y-propagacion.md`, `redes-celulares-y-evolucion-movil.md`, `difusion-de-radio-television-iptv-y-streaming.md`, `arquitectura-de-internet-y-conmutacion-de-paquetes.md`, `multiplexacion-fdm-tdm-y-cdm.md`, `modulacion-analogica-y-digital-basica.md` y `retardos-perdida-y-caudal-en-redes.md`.
- Aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*): movido bloque `$$` de canales $2{,}4\text{ GHz}$ fuera de callout, precisada capacidad bruta exacta en GPON (`2 488 / 32 = 77,75 Mbps`), corregido el redondeo `$(5{,}0/2{,}4)^2 \approx 4{,}34$`, añadidos `CCK` en `802.11b` y rango `2019–2021` en `802.11ax`, corregidas erratas de origen (`splitter` paso bajo+paso alto, separación GPON vs. 5G, fórmula de canales $2{,}4\text{ GHz}$ cada $5\text{ MHz}$ y evolución `DSSS/CCK → OFDM → OFDMA` + `CSMA/CA`), corregida concordancia en `arquitectura-de-redes-de-telecomunicacion-y-rtc.md`, reforzadas glosas en frío y divididas oraciones > 25 palabras.

## [2026-12-30] phase-c | init
- Cerrado el bloque 6 (*Redes Multiservicio de Acceso de Banda Ancha (NGA)*) y marcado `status: completed` en `maps/year-1/semester-1/init/map-init.md` (17/17 conceptos completos: 13 propios + 4 fusionados con `ftel`, todos con retroenlace verificado a `[[map-init]]`).
- Eliminado `source_root` de `sources/init.md`, completada la checklist de cierre, marcado `status: completed` y actualizado `sources/inbox/roadmap.md` (`year-1/semester-1` 6/6 completo) tras validar la KB sin errores.


## [2026-12-30] phase-a | fisica-fg2
- Triaje PyMuPDF de los 11 PDFs de `fisica-fg2` en `.cache/fisica-fg2/` y conversión con `uvx docling --no-ocr` de los 5 juegos de diapositivas digitales de `02-slides-profe` (`Tema 1.1`, `Tema 1.2`, `MAS Armónicas`, `MAS superposición` y `Oscilador Amortiguado y Forzado`; 230 págs. totales, 5/5 `docling=ok`, 54 páginas marcadas renderizadas a 250 DPI en `.cache/fisica-fg2/pages/` e inspeccionadas por muestreo).
- Inspección visual directa de las referencias escaneadas clave de `03-referencias/` (`CRISSER-TEMAONDAS.pdf`, `CRISSER-esquemageneral.pdf`, `CRISSER-TEMAÓPTICA.pdf`, `2-FIS2-Tabla_termo_Montero_rotated (1).pdf` y las secciones mecanografiadas de Ondas págs. 62–72 y Óptica págs. 90–99 de `2-FIS2-montero.pdf`), cotejadas íntegramente con la guía oficial (`95000006`, bloques 1–4 + prácticas 5–8).
- Plan de extracción generado en `sources/fisica-fg2.md` con 5 lotes (13 notas **CREATE**) y propuesta de 3 nuevas subáreas bajo `fisica` en `kb.config.yaml` (`termodinamica`, `oscilaciones-y-ondas`, `optica`).


## [2026-12-30] batch | fisica-fg2
- Registradas las 3 nuevas subáreas propuestas bajo `fisica` en `kb.config.yaml` (`termodinamica`, `oscilaciones-y-ondas`, `optica`) y sincronizadas con `.obsidian/graph.json`.
- Lote 1 completado (2 **CREATE**): `concepts/temperatura-gas-ideal-y-teoria-cinetica.md` y `concepts/calor-primer-principio-y-procesos-termodinamicos.md`, junto con sus 2 diagramas SVG Dark Mode en `assets/` (`escalas-y-cv` y `diagrama-pv`, verificados visualmente).
- Creado el mapa inicial `maps/year-1/semester-2/fisica-fg2/map-fisica-fg2.md` (`status: in-progress`) con el bloque 1 (*Termodinámica: Temperatura, Gas Ideal y Primer Principio*).
- Añadidos retroenlaces recíprocos en `leyes-de-newton-y-dinamica-de-la-particula.md`, `trabajo-energia-y-fuerzas-conservativas.md`, `sistemas-de-particulas-y-colisiones.md`, `teoria-de-errores-y-propagacion-de-incertidumbres.md` e `integral-de-riemann-y-aplicaciones.md`.
- Aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*): bloques `$$` movidos fuera de callouts, redondeos intermedios corregidos ($p_{\text{VdW}} = 99{,}75\text{ kPa}$, $T_2 = 227{,}36\text{ K}$, $W_{\text{adiab}} = 1510\text{ J}$), equivalencia $1\text{ cal} = 4{,}186\text{ J}$ / $R = 1{,}986\text{ cal/(mol}\cdot\text{K)}$ alineada, eliminada colisión de símbolo $p$ vs. $p_x$ y $N$ vs. $P_N$, añadida hipótesis de $C_V,\gamma$ constantes en Poisson y trabajo exclusivo $p\,dV$ en entalpía, corregido $\delta W$ en trampas, glosas en frío completas y oraciones $\le 25$ palabras.

## [2026-12-30] batch | fisica-fg2
- Lote 2 completado (2 **CREATE**): `concepts/segundo-principio-maquinas-termicas-y-carnot.md` y `concepts/entropia-desigualdad-de-clausius-y-orden-microscopico.md`, junto con 2 diagramas SVG Dark Mode en `assets/` (`ciclo-pv`, `diagrama-ts`, verificados visualmente) y 1 diagrama Mermaid (flujos de motor térmico y máquina frigorífica/bomba de calor).
- Añadidos retroenlaces recíprocos en `calor-primer-principio-y-procesos-termodinamicos.md`, `temperatura-gas-ideal-y-teoria-cinetica.md` y `integral-de-riemann-y-aplicaciones.md`.
- Actualizado `maps/year-1/semester-2/fisica-fg2/map-fisica-fg2.md` con el bloque 2 (*Termodinámica: Segundo Principio, Máquinas Térmicas y Entropía*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), precisando $\eta \le \eta_C$, $C_V/C_p$ constantes en Carnot, $|Q_{2,C}| > |Q_2|$ en la prueba del primer teorema, $|\Delta S|$ en el caso isóbaro, definiciones explícitas de símbolos y unidades ($U$, $\varepsilon_f/\varepsilon_b$, $W_{12}$, $V_3/V_4$, $m, L$, $N_A$, $\oint$, $\delta$, $\text{J}$, $\text{K}$, $\text{L}$), glosas en frío y división de oraciones > 25 palabras.

## [2026-12-30] batch | fisica-fg2
- Lote 3 completado (3 **CREATE**): `concepts/movimiento-armonico-simple-y-pendulos.md`, `concepts/superposicion-de-oscilaciones-y-figuras-de-lissajous.md` y `concepts/oscilaciones-amortiguadas-forzadas-y-resonancia.md`, junto con 3 diagramas SVG Dark Mode en `assets/` (`cinematica-energia`, `batidos-lissajous` y `regimenes-resonancia`, verificados visualmente).
- Añadidos retroenlaces recíprocos en `fasores-impedancia-y-admitancia.md`, `trabajo-energia-y-fuerzas-conservativas.md`, `dinamica-del-solido-rigido-y-rotacion.md`, `leyes-de-newton-y-dinamica-de-la-particula.md`, `derivabilidad-recta-tangente-y-reglas.md`, `polinomio-de-taylor-e-infinitesimos.md`, `modulacion-analogica-y-digital-basica.md` y `resonancia-y-respuesta-en-frecuencia-rlc.md`.
- Actualizado `maps/year-1/semester-2/fisica-fg2/map-fisica-fg2.md` con el bloque 3 (*Oscilaciones Armónicas, Superposición y Resonancia*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), corrigiendo el intercambio `Ec`/`Ep` de la diapositiva de energía, el signo de $\tan\alpha$ en el oscilador forzado con seno, la notación de tangencias de Lissajous ($n_{\text{vert}}/n_{\text{horiz}}$), el factor 2 en $\tau$ respecto a RLC ($\tau_{\text{env}} = 2\tau$), la convención seno/coseno, las glosas en frío ($\phi_0$, $E_c/E_p/u$, $T_0$, $E_0$, $c_1/c_2$, Euler, $\langle\cdot\rangle$) y la división de oraciones > 25 palabras.


## [2026-12-30] batch | fisica-fg2
- Lote 4 completado (3 **CREATE**): `concepts/ecuacion-de-ondas-y-propagacion-en-medios.md`, `concepts/energia-intensidad-sonido-y-efecto-doppler.md` y `concepts/interferencia-batidos-y-ondas-estacionarias.md`, junto con sus 3 diagramas SVG Dark Mode en `assets/` (`frentes-propagacion`, `acustica-doppler` y `modos-interferencia`, verificados visualmente).
- Corregido en fase editorial el desliz de apuntes que atribuía el módulo de Young $Y$ a fluidos (aclarando el uso correcto del módulo de compresibilidad $B$ en líquidos y gases).
- Añadidos retroenlaces recíprocos en `movimiento-armonico-simple-y-pendulos.md`, `superposicion-de-oscilaciones-y-figuras-de-lissajous.md`, `oscilaciones-amortiguadas-forzadas-y-resonancia.md`, `calor-primer-principio-y-procesos-termodinamicos.md`, `espectro-radioelectrico-y-propagacion.md`, `derivabilidad-recta-tangente-y-reglas.md`, `trabajo-energia-y-fuerzas-conservativas.md` y `autofunciones-sli-y-series-de-fourier.md`.
- Actualizado `maps/year-1/semester-2/fisica-fg2/map-fisica-fg2.md` con el bloque 4 (*Ondas Mecánicas, Acústica, Efecto Doppler e Interferencias*) y aplicada doble auditoría paralela `flash` (*Cold-Start* y *Rigor*), resolviendo colisiones de notación ($I_{\text{ini}}$ frente a $I_0$, $P_{\text{atm}}$ frente a $p_0$, aviso sobre $T$), precisando el régimen de campo lejano ($kr \gg 1$) en $1/\sqrt{r}$, el instante de emisión a $\theta = 90^\circ$ en Doppler y el dominio de validez de $\delta_0 + k|r_2 - r_1|$, añadiendo glosas en frío y acortando oraciones largas.
