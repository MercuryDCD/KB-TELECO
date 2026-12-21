---
subject: "Álgebra"
source_root: "C:/Users/Dani/Desktop/Carpetas/TELECOBBDD/year-1/semester-1/algebra"
status: in-progress
map_note: "[[map-algebra]]"
updated: 2026-12-21
---

# Plan de Extracción — Álgebra (ALGE)

## Alcance y Auditoría de Fuentes
- **PDFs convertidos a `.cache/algebra/` (`uvx docling --no-ocr`):**
  - `02-slides-profe` (apuntes de Tema 1): `01--apuntes-de-logica-proposicional (1).pdf` (5 págs.), `02--apuntes-de-logica-de-predicados.pdf` (4 págs.), `03--apuntes-de-refutacion.pdf` (3 págs.), `04--apuntes-de-refutacion--ejemplos.pdf` (5 págs.), `05--apuntes-de-teoria-de-conjuntos.pdf` (5 págs.), `06--apuntes-de-funciones.pdf` (9 págs.) y `07--apuntes-de-estructuras-algebraicas.pdf` (8 págs.).
  - `02-slides-profe` (temario principal S. Jiménez, 2022–2023): `1-estructuras.pdf` (45 págs.), `2-matrices-intro.pdf` (20 págs.), `2-matrices.pdf` (64 págs.), `3-vectores.pdf` (36 págs.), `4-aplicaciones.pdf` (25 págs.), `5-euclidianos.pdf` (38 págs.) y `6-valorespropios.pdf` (21 págs.).
  - `02-slides-profe` (compendio completo): `Álgebra.pdf` (179 págs., notas de clase 2022–2023 que cubren los 6 temas con tablas de verdad y diagramas de cambio de base).
- **Páginas marcadas en `triage.json` e inspeccionadas visualmente:**
  - Los 7 PDFs `01`–`07` son digitales sin `flagged_pages`, pero `docling --no-ocr` emitió `<!-- formula-not-decoded -->` en fórmulas aisladas; se contrastan directamente con texto PyMuPDF durante la Fase B.
  - Los 7 PDFs `1-estructuras.pdf`..`6-valorespropios.pdf` activaron `garbled_math_or_ocr` (97 páginas en total) por glifos de llaves/símbolos LaTeX (`\uf8f1`, etc.) y `Álgebra.pdf` activó `low_text_possible_scan` en la pág. 129 (esquema vectorial de cambio de base para aplicaciones lineales). Las 98 páginas quedaron renderizadas a 250 DPI en `.cache/algebra/pages/` y se verificaron muestras representativas (`1-estructuras-p010`, `1-estructuras-p041`, `2-matrices-intro-p003`, `2-matrices-p004`, `2-matrices-p064`, `3-vectores-p025`, `4-aplicaciones-p007`, `5-euclidianos-p016`, `5-euclidianos-p026`, `6-valorespropios-p008`, `6-valorespropios-p017`, `Álgebra-p129`).
  - `03-referencias/free-ApuntesMonteroEspinosaALGE.pdf` (263 págs.) resultó escaneado casi al 100 % (`low_text_possible_scan` en 262 págs.), por lo que no se ejecutó `docling` sobre él ni se renderizó masivamente.
- **Cotejo con guía oficial (`95000001`, `temarios-oficiales.md`):**
  - Cobertura íntegra de los bloques 1 a 6, ampliada en las diapositivas con árboles de refutación, matrices normales/unitarias/hermíticas, inversas laterales y espacios hermíticos.
  - **Hueco detectado:** el epígrafe oficial **4.5. Ejemplos: Códigos lineales detectores/correctores de errores** no aparece en los PDFs de 2022–2023; se incorpora explícitamente en el Lote 5 apoyándose en el formalismo de $\mathbb{Z}_2^n$, aplicaciones lineales y núcleo/imagen.
- **Área y subáreas registradas en `kb.config.yaml` (aprobadas):**
  - `area`: `matematicas` (`label`: `"Matemáticas"`, `color`: `"#38bdf8"`, `order`: `2`)
  - `subareas`:
    - `logica-y-estructuras-discretas`
    - `algebra-lineal-y-matricial`
    - `geometria-euclidea-y-espectral`
- **Excluido a propósito:** enunciados de ejercicios repetitivos sin teoría nueva, referencias bibliográficas locales y avisos de calendario/evaluación.

## Cola de Extracción (Lotes de 2–3 notas)

### Lote 1 — Lógica Matemática, Conjuntos y Funciones
- [x] `concepts/logica-proposicional-predicados-y-demostracion.md` — **CREATE** | Fuentes: `.cache/algebra/01--apuntes-de-logica-proposicional (1).md`, `02--apuntes-de-logica-de-predicados.md`, `03--apuntes-de-refutacion.md`, `04--apuntes-de-refutacion--ejemplos.md`, `1-estructuras.md`, `Álgebra.md` (conectivos, tablas de verdad, tautologías, cuantificadores $\forall, \exists, \exists!$, contraposición, reducción al absurdo y árboles de refutación)
- [x] `concepts/teoria-de-conjuntos-y-funciones.md` — **CREATE** | Fuentes: `.cache/algebra/05--apuntes-de-teoria-de-conjuntos.md`, `06--apuntes-de-funciones.md`, `1-estructuras.md`, `Álgebra.md` (paradoja de Russell y axioma de especificación, operaciones, partes $\wp(A)$, producto cartesiano, función como grafo, imagen directa/recíproca, composición e invertibilidad mediante biyección)

### Lote 2 — Álgebra de Boole y Estructuras Algebraicas
- [x] `concepts/algebra-de-boole.md` — **CREATE** | Fuentes: `.cache/algebra/1-estructuras.md`, `Álgebra.md` (axiomas de Boole, principio de dualidad, modelos binario $\{0,1\}$ y de partes $\wp(A)$, leyes de De Morgan, absorción y simplificación)
- [x] `concepts/grupos-anillos-y-cuerpos.md` — **CREATE** | Fuentes: `.cache/algebra/07--apuntes-de-estructuras-algebraicas.md`, `1-estructuras.md`, `Álgebra.md` (leyes de composición interna, neutro y simétrico, grupos, subgrupos, anillos, divisores de cero, cuerpos conmutativos $\mathbb{R}$, $\mathbb{C}$ y cuerpos finitos $\mathbb{Z}_2, \mathbb{Z}_p$)

### Lote 3 — Matrices, Sistemas Lineales y Determinantes
- [x] `concepts/matrices-operaciones-y-eliminacion-gaussiana.md` — **CREATE** | Fuentes: `.cache/algebra/2-matrices-intro.md`, `2-matrices.md`, `Álgebra.md` (álgebra matricial sobre $\mathbb{K}$, trasposición y adjunta, matrices elementales, eliminación de Gauss y Gauss-Jordan, cálculo de inversa por $[M \mid I]$)
- [x] `concepts/matrices-especiales-y-determinantes.md` — **CREATE** | Fuentes: `.cache/algebra/2-matrices.md`, `Álgebra.md` (matrices triangulares, simétricas/antisimétricas, ortogonales/unitarias y normales; inversas laterales; determinantes por Laplace y operaciones elementales, matriz adjunta clásica y regla de Cramer)
- [x] `concepts/rango-y-teorema-de-rouche-frobenius.md` — **CREATE** | Fuentes: `.cache/algebra/2-matrices-intro.md`, `2-matrices.md`, `Álgebra.md` (rango fila/columna, equivalencia con pivotes escalonados, teorema de Rouché-Frobenius sobre $\mathbb{R}$ y $\mathbb{Z}_2$, sistemas homogéneos; puente con `[[analisis-por-mallas-y-nudos]]`)

### Lote 4 — Espacios Vectoriales, Bases y Cambio de Coordenadas
- [x] `concepts/espacios-y-subespacios-vectoriales.md` — **CREATE** | Fuentes: `.cache/algebra/3-vectores.md`, `Álgebra.md` (axiomas sobre cuerpo $\mathbb{K}$, ejemplos $\mathbb{R}^n, \mathbb{Z}_2^n, \mathbb{K}_n[x], M_{m\times n}$, caracterización de subespacios, intersección, solución de sistemas homogéneos, suma y suma directa)
- [x] `concepts/independencia-lineal-bases-y-dimension.md` — **CREATE** | Fuentes: `.cache/algebra/3-vectores.md`, `Álgebra.md` (combinación y envolvente lineal, independencia lineal, sistema generador, bases, invarianza de la dimensión y teorema de Grassmann)
- [x] `concepts/coordenadas-espacio-fila-y-cambio-de-base.md` — **CREATE** | Fuentes: `.cache/algebra/3-vectores.md`, `Álgebra.md` (coordenadas respecto a una base, algoritmo del espacio fila para extraer bases y rango, matriz de paso y transformación de coordenadas)

### Lote 5 — Aplicaciones Lineales y Códigos Lineales
- [ ] `concepts/aplicaciones-lineales-nucleo-e-imagen.md` — **CREATE** | Fuentes: `.cache/algebra/4-aplicaciones.md`, `Álgebra.md` (condición de linealidad, preservación de subespacios, núcleo $\ker f$ e imagen $\operatorname{Im} f$, inyectividad/sobreyectividad, teorema de las dimensiones e isomorfismos)
- [ ] `concepts/representacion-matricial-y-cambio-de-base.md` — **CREATE** | Fuentes: `.cache/algebra/4-aplicaciones.md`, `Álgebra.md` (matriz asociada por columnas en bases $B_U, B_V$, composición como producto matricial, equivalencia $F' = Q^{-1} F P$ y semejanza en endomorfismos $M' = P^{-1} M P$)
- [ ] `concepts/codigos-lineales-detectores-y-correctores.md` — **CREATE** | Fuentes: `sources/inbox/guias-aprendizaje/temarios-oficiales.md` (epígrafe 4.5 de `95000001`), `.cache/algebra/3-vectores.md`, `4-aplicaciones.md` (subespacios de $\mathbb{Z}_2^n$, matriz generadora $G$, matriz de control de paridad $H$, síndrome y núcleo $\ker H$, distancia mínima de Hamming y corrección de errores)

### Lote 6 — Espacios Euclídeos y Análisis Espectral
- [ ] `concepts/producto-interno-norma-y-cauchy-schwarz.md` — **CREATE** | Fuentes: `.cache/algebra/5-euclidianos.md`, `Álgebra.md` (producto interno real y hermítico, matriz de Gram, norma, distancia, ángulo, desigualdad de Cauchy-Schwarz y teorema de Pitágoras real frente a complejo)
- [ ] `concepts/ortogonalidad-proyecciones-y-gram-schmidt.md` — **CREATE** | Fuentes: `.cache/algebra/5-euclidianos.md`, `Álgebra.md` (complemento ortogonal $V = W \oplus W^\perp$, proyección ortogonal y mínima distancia, proceso de Gram-Schmidt y cambio entre bases ortonormales)
- [ ] `concepts/autovalores-autovectores-y-diagonalizacion.md` — **CREATE** | Fuentes: `.cache/algebra/6-valorespropios.md`, `Álgebra.md` (autovalores y autovectores, ecuación y polinomio característico, subespacios propios, multiplicidad algebraica frente a geométrica, criterio de diagonalización $A = P D P^{-1}$ y diagonalización ortogonal simétrica)

## Checklist de Cierre de Archivo
- [ ] Crear/actualizar `maps/year-1/semester-1/algebra/map-algebra.md` organizado por bloques conceptuales (nunca `Lote N` ni `Tema/Clase N`)
- [ ] Eliminar `source_root` y cualquier ruta absoluta de este plan al cerrar la asignatura
- [ ] Cambiar `status` a `completed` y actualizar `updated`
