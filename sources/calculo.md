---
subject: "Cálculo"
source_root: "C:/Users/Dani/Desktop/Carpetas/TELECOBBDD/year-1/semester-1/calculo"
status: planned
map_note: "[[map-calculo]]"
updated: 2026-12-20
---

# Plan de Extracción — Cálculo (CALC)

## Alcance y Auditoría de Fuentes
- **PDFs convertidos a `.cache/calculo/` (`uvx docling --no-ocr`):**
  - `02-slides-profe` (temario principal S.J., curso 2022–2023): `tema1C.pdf` (40 págs., reales y complejos), `tema2.pdf` (24 págs., funciones, límites y continuidad), `tema3.pdf` (18 págs., derivación, extremos y Taylor), `tema4.pdf` (30 págs., sucesiones y series numéricas), `tema5.pdf` (16 págs., sucesiones y series de funciones) y `tema6C.pdf` (21 págs., integración y teorema fundamental).
  - `03-referencias`: `CALC_Apuntes_2018cgm.pdf` (38 págs. digitales, apuntes ETSIT-UPM de Carlos García-Mauriño que aportan el axioma del supremo, fórmula de Stirling, ejemplos resueltos de convergencia y series de MacLaurin elementales).
- **Páginas marcadas en `triage.json` e inspeccionadas visualmente:**
  - Los 7 PDFs son digitales y se convirtieron con `docling=ok`, pero `docling --no-ocr` emitió `<!-- formula-not-decoded -->` en ecuaciones con llaves grandes o símbolos especiales de LaTeX (`garbled_math_or_ocr` en PyMuPDF).
  - Las 28 páginas marcadas quedaron renderizadas a 250 DPI en `.cache/calculo/pages/`: `tema1C` (págs. 6, 15, 16, 21, 27, 28, 30, 37, 38), `tema2` (5, 8, 10, 11, 18, 19), `tema3` (2, 12), `tema4` (9, 12), `tema5` (2, 15), `tema6C` (8, 14) y `CALC_Apuntes_2018cgm` (13, 21, 22, 24, 26). Se verificaron muestras representativas de todos los PDFs (`tema1C-p015`, `tema1C-p016`, `tema1C-p027`, `tema1C-p030`, `tema1C-p037`, `tema2-p005`, `tema2-p008`, `tema2-p011`, `tema2-p018`, `tema3-p002`, `tema3-p012`, `tema4-p009`, `tema4-p012`, `tema5-p002`, `tema5-p015`, `tema6C-p008`, `tema6C-p014`, `CALC_Apuntes_2018cgm-p013`, `p021`, `p022`, `p024`, `p026`).
  - Páginas con figuras vectoriales/diagramas candidatas a recreación SVG Dark Mode o Mermaid en Fase B: `tema1C` (págs. 27, 30: plano complejo y raíces $n$-ésimas), `tema2` (págs. 7, 9: correspondencia de entornos $\varepsilon\text{-}\delta$ y discontinuidad), `tema6C` (pág. 19: interpretación geométrica del valor medio integral) y `CALC_Apuntes_2018cgm` (págs. 9, 12, 25, 28, 31, 34, 36: suma de Riemann y convergencia funcional).
- **Cotejo con guía oficial (`95000002`, `temarios-oficiales.md`):**
  - Cobertura íntegra de los bloques 1 a 6 oficiales (reales y complejos, funciones/límites/continuidad, derivación/Taylor/extremos, sucesiones y series numéricas, sucesiones y series funcionales/potencias, integral de Riemann, TFC e integrales impropias), ampliada con cardinalidad/diagonal de Cantor, representación matricial de $\mathbb{C}$, criterio de Stolz, fórmula de Stirling y función $C^\infty$ no analítica ($e^{-1/x^2}$). No se detectan huecos temáticos respecto a la guía oficial.
- **Propuesta de áreas/subáreas para `kb.config.yaml` (pendiente de aprobación antes de Fase B):**
  - Reutilizar la macro-área `matematicas` propuesta en `sources/algebra.md` (`label`: `"Matemáticas"`, `color`: `"#38bdf8"`, `order`: `2`) añadiendo las subáreas de Cálculo:
    - `fundamentos-del-analisis-real`
    - `calculo-diferencial-e-integral`
    - `sucesiones-y-series`
- **Excluido a propósito:** listas de ejercicios propuestos de Spivak/Salas sin teoría asociada, metadatos docentes/calendario y notas de licencia de los apuntes.

## Cola de Extracción (Lotes de 2–3 notas)

### Lote 1 — Números Reales, Complejos y Funciones Elementales
- [ ] `concepts/numeros-reales-supremo-y-cardinalidad.md` — **CREATE** | Fuentes: `.cache/calculo/tema1C.md`, `CALC_Apuntes_2018cgm.md` (axiomas de cuerpo ordenado, desigualdades y valor absoluto, principio de inducción, numerabilidad de $\mathbb{Q}$ y no numerabilidad de $\mathbb{R}$ por diagonal de Cantor, axioma del supremo/ínfimo, densidad de $\mathbb{Q}$ y puntos de acumulación)
- [ ] `concepts/numeros-complejos-euler-y-raices.md` — **CREATE** | Fuentes: `.cache/calculo/tema1C.md`, `CALC_Apuntes_2018cgm.md` (cuerpo $\mathbb{C}$, forma binómica y conjugado, módulo y argumento, fórmula de Euler $e^{i\theta} = \cos\theta + i\sin\theta$, De Moivre, raíces $n$-ésimas e interpretación matricial $2\times 2$; puente con `[[fasores-impedancia-y-admitancia]]` y `[[resonancia-y-respuesta-en-frecuencia-rlc]]`)
- [ ] `concepts/funciones-reales-y-propiedades-globales.md` — **CREATE** | Fuentes: `.cache/calculo/tema2.md`, `CALC_Apuntes_2018cgm.md` (función real como grafo, dominio/recorrido, composición e inversa, simetrías, monotonía, acotación, concavidad/convexidad y catálogo elemental incluyendo trigonométricas e hiperbólicas)

### Lote 2 — Límites y Continuidad en Una Variable
- [ ] `concepts/limites-de-funciones-y-entornos.md` — **CREATE** | Fuentes: `.cache/calculo/tema2.md`, `CALC_Apuntes_2018cgm.md` (entornos y entornos reducidos, abiertos/cerrados, definición $\varepsilon\text{-}\delta$, unicidad y aritmética de límites, límites laterales, límites infinitos y en el infinito, indeterminaciones y encajonamiento)
- [ ] `concepts/continuidad-y-teoremas-sobre-intervalos.md` — **CREATE** | Fuentes: `.cache/calculo/tema2.md`, `CALC_Apuntes_2018cgm.md` (continuidad puntual y en intervalos, tipos de discontinuidad y extensión por continuidad, signo/acotación local, teorema de los valores intermedios/Bolzano, teorema de Weierstrass y función inversa continua)

### Lote 3 — Derivación, Extremos y Aproximación de Taylor
- [ ] `concepts/derivabilidad-recta-tangente-y-reglas.md` — **CREATE** | Fuentes: `.cache/calculo/tema3.md`, `CALC_Apuntes_2018cgm.md` (cociente incremental, aproximación lineal por recta tangente, diferenciabilidad en 1D, derivadas sucesivas y notación de Leibniz, reglas de cálculo e inversa; puente con `[[elementos-con-memoria-y-condiciones-iniciales]]`)
- [ ] `concepts/extremos-teoremas-del-valor-medio-y-lhopital.md` — **CREATE** | Fuentes: `.cache/calculo/tema3.md`, `CALC_Apuntes_2018cgm.md` (crecimiento, puntos críticos, extremos locales y globales en compactos, concavidad e inflexión, teoremas de Rolle y del Valor Medio, regla de L'Hôpital y estudio completo de funciones)
- [ ] `concepts/polinomio-de-taylor-e-infinitesimos.md` — **CREATE** | Fuentes: `.cache/calculo/tema3.md`, `CALC_Apuntes_2018cgm.md` (polinomio de Taylor de orden $n$, resto de Lagrange, simetría par/impar, infinitésimos equivalentes y principio de sustitución)

### Lote 4 — Sucesiones y Series Numéricas
- [ ] `concepts/sucesiones-numericas-cauchy-y-bolzano-weierstrass.md` — **CREATE** | Fuentes: `.cache/calculo/tema4.md`, `CALC_Apuntes_2018cgm.md` (convergencia secuencial, sucesiones monótonas acotadas, subsucesiones y Bolzano-Weierstrass, sucesiones de Cauchy, $\limsup$ y $\liminf$, encajonamiento, criterio de Stolz y fórmula de Stirling)
- [ ] `concepts/series-numericas-y-criterios-de-convergencia.md` — **CREATE** | Fuentes: `.cache/calculo/tema4.md`, `CALC_Apuntes_2018cgm.md` (sumas parciales, geométrica y telescópicas, condición necesaria y Cauchy, divergencia armónica, convergencia absoluta frente a condicional, comparación, cociente, raíz, criterio integral, criterio de Leibniz y teorema de reordenación)

### Lote 5 — Sucesiones Funcionales, Series de Potencias y Analiticidad
- [ ] `concepts/convergencia-puntual-y-uniforme-de-funciones.md` — **CREATE** | Fuentes: `.cache/calculo/tema5.md`, `CALC_Apuntes_2018cgm.md` (convergencia puntual frente a uniforme en sucesiones y series funcionales, norma del supremo, criterio de Cauchy uniforme, criterio $M$ de Weierstrass, continuidad, derivación e integración término a término)
- [ ] `concepts/series-de-potencias-y-analiticidad.md` — **CREATE** | Fuentes: `.cache/calculo/tema5.md`, `CALC_Apuntes_2018cgm.md` (series de potencias centradas en $x_0$, teorema de Cauchy-Hadamard y radio $R$, convergencia uniforme en compactos, derivación/integración y unicidad, series de Taylor y funciones $C^\infty$ frente a analíticas $C^\omega$ con contraejemplo $e^{-1/x^2}$)

### Lote 6 — Integración de Riemann, Teorema Fundamental e Integrales Impropias
- [ ] `concepts/integral-de-riemann-y-aplicaciones.md` — **CREATE** | Fuentes: `.cache/calculo/tema6C.md`, `CALC_Apuntes_2018cgm.md` (particiones, sumas inferiores y superiores de Darboux, criterio $\varepsilon$ de integrabilidad, integrabilidad de continuas, linealidad/aditividad y longitud de arco)
- [ ] `concepts/teorema-fundamental-y-tecnicas-de-integracion.md` — **CREATE** | Fuentes: `.cache/calculo/tema6C.md`, `CALC_Apuntes_2018cgm.md` (integral indefinida, Primer y Segundo Teorema Fundamental del Cálculo / Barrow, definición integral de $\ln x$, cambio de variable, fracciones simples, partes, valor medio integral y extremos variables; puente con `[[circuitos-de-primer-orden-rc-y-rl]]`)
- [ ] `concepts/integrales-impropias-y-convergencia.md` — **CREATE** | Fuentes: `.cache/calculo/tema6C.md`, `CALC_Apuntes_2018cgm.md` (integrales impropias de 1ª y 2ª especie, criterios de convergencia y relación con series mediante el criterio integral)

## Checklist de Cierre de Archivo
- [ ] Crear/actualizar `maps/year-1/semester-1/calculo/map-calculo.md` organizado por bloques conceptuales (nunca `Lote N` ni `Tema/Clase N`)
- [ ] Eliminar `source_root` y cualquier ruta absoluta de este plan al cerrar la asignatura
- [ ] Cambiar `status` a `completed` y actualizar `updated`
