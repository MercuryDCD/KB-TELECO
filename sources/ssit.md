---
subject: "Señales y Sistemas"
source_root: "C:/Users/Dani/Desktop/Carpetas/TELECOBBDD/year-2/semester-1/ssit"
status: in-progress
map_note: "[[map-ssit]]"
updated: 2026-12-20
---

# Plan de Extracción — Señales y Sistemas (SSIT)

## Alcance y Auditoría de Fuentes
- **PDFs convertidos a `.cache/ssit/` (`uvx docling --no-ocr`):**
  - `01-apuntes-propios`: `SSIT_PARCIAL_CONEXPLICACION.pdf` (9 págs. digitales, resumen explicado de los capítulos 1 y 2).
  - `02-slides-profe`: `Cap_1-Analisis_en_el_dominio_temporal_GITST.pdf` (94 págs.), `Cap_2-Analisis_de_Fourier_Continuo_GITST.pdf` (104 págs.) y `Capítulo 3_4_Muestreo_TFdeSecuencias_Completo_GITST.pdf` (113 págs.).
  - `03-referencias`: `CHULETA_HCOV_MATLAB.pdf` (1 pág. digital; excluida de la cola teórica por corresponder a sintaxis básica de MATLAB de la optativa HCOV).
- **Páginas marcadas en `triage.json` e inspeccionadas visualmente:**
  - Los 4 documentos nucleares son PDFs digitales con texto completo y `low_text=0`, pero presentan `garbled_math_or_ocr` puntual en `Cap_1` (9 págs.), `Cap_2` (29 págs.) y `Capítulo 3_4` (49 págs.) —87 páginas en total— junto con marcadores `<!-- formula-not-decoded -->` en `docling --no-ocr` donde las ecuaciones están incrustadas como objetos gráficos o símbolos matemáticos especiales.
  - Todas las páginas marcadas están renderizadas a 250 DPI en `.cache/ssit/pages/` y se contrastaron muestras representativas (`Cap_1-p046`, `Cap_2-p011`, `Cap_2-p094`, `Capítulo 3_4-p006`, `Capítulo 3_4-p097`), confirmando tipografía matemática nítida y diagramas vectoriales reutilizables para recrear figuras Dark Mode o Mermaid en Fase B.
- **Cotejo con guía oficial (`95000015`, `temarios-oficiales.md`):**
  - Cobertura íntegra de los bloques teóricos 1 (dominio del tiempo), 2 (Transformada de Fourier continua y Transformada de Laplace bilateral/unilateral), 3 (DTFT y Transformada Z bilateral/unilateral) y 4 (muestreo ideal, natural, instantáneo y simulación discreta de sistemas continuos).
  - **Bloque práctico:** el bloque 5 oficial (*Introducción al laboratorio de Señales — MATLAB*) corresponde a sesiones de prácticas en laboratorio y no se extrae como notas teóricas autónomas (los conceptos algorítmicos equivalentes se integran en los lotes 2–7).
- **Taxonomía registrada en `kb.config.yaml` (aprobada):**
  - `area`: `senales-y-sistemas` (`label`: `"Señales y Sistemas"`, `color`: `"#10b981"`, `order`: `3`)
  - `subareas`:
    - `analisis-temporal-y-sistemas-sli`
    - `fourier-y-analisis-espectral`
    - `laplace-z-y-muestreo`
- **Excluido a propósito:** `03-referencias/CHULETA_HCOV_MATLAB.pdf` (chuleta sintáctica ajena al cuerpo teórico de SSIT), enunciados repetitivos de problemas sin teoría nueva y avisos administrativos.

## Cola de Extracción (Lotes de 2–3 notas)

### Lote 1 — Señales Elementales, Operaciones y Métricas
- [x] `concepts/senales-continuas-discretas-y-transformaciones.md` — **CREATE** | Fuentes: `.cache/ssit/Cap_1-Analisis_en_el_dominio_temporal_GITST.md`, `SSIT_PARCIAL_CONEXPLICACION.md` (señales continuas y discretas, amplitud, deterministas/aleatorias, operaciones aritméticas, desplazamiento, reflexión y escalado temporal, simetría par/impar y operadores integrador/derivador)
- [x] `concepts/senales-basicas-impulso-escalon-y-exponenciales.md` — **CREATE** | Fuentes: `.cache/ssit/Cap_1-Analisis_en_el_dominio_temporal_GITST.md`, `SSIT_PARCIAL_CONEXPLICACION.md` (sinusoides y exponenciales complejas en continuo y discreto, periodicidad discreta módulo $2\pi$, impulso unitario $\delta(t)$ y $\delta[n]$, tamizado, escalón $u(t), u[n]$, rampa y derivada de discontinuidades)
- [x] `concepts/energia-potencia-y-parametros-de-senal.md` — **CREATE** | Fuentes: `.cache/ssit/Cap_1-Analisis_en_el_dominio_temporal_GITST.md`, `SSIT_PARCIAL_CONEXPLICACION.md` (valor medio, pico y eficaz; energía total $E$ y potencia media $P$ en continuo y discreto; clasificación en señales de energía y de potencia; puente con `[[potencia-compleja-y-valor-eficaz]]`)

### Lote 2 — Sistemas, Propiedades y Convolución SLI
- [x] `concepts/sistemas-interconexion-y-propiedades.md` — **CREATE** | Fuentes: `.cache/ssit/Cap_1-Analisis_en_el_dominio_temporal_GITST.md`, `SSIT_PARCIAL_CONEXPLICACION.md` (conexión serie, paralelo y realimentación; memoria, invertibilidad, causalidad, estabilidad BIBO, invariancia temporal y linealidad)
- [x] `concepts/sistemas-sli-respuesta-al-impulso-y-convolucion.md` — **CREATE** | Fuentes: `.cache/ssit/Cap_1-Analisis_en_el_dominio_temporal_GITST.md`, `SSIT_PARCIAL_CONEXPLICACION.md` (respuesta al impulso, suma e integral de convolución, propiedades algebraicas, soporte temporal de la salida y criterios de causalidad, memoria y estabilidad BIBO desde $h$)
- [x] `concepts/ecuaciones-diferenciales-y-en-diferencias-sli.md` — **CREATE** | Fuentes: `.cache/ssit/Cap_1-Analisis_en_el_dominio_temporal_GITST.md` (sistemas definidos por ecuaciones diferenciales y en diferencias lineales de coeficientes constantes, reposo inicial, respuesta homogénea y particular; puente con `[[circuitos-de-primer-orden-rc-y-rl]]`)

### Lote 3 — Análisis de Fourier en Tiempo Continuo
- [x] `concepts/autofunciones-sli-y-series-de-fourier.md` — **CREATE** | Fuentes: `.cache/ssit/Cap_2-Analisis_de_Fourier_Continuo_GITST.md`, `SSIT_PARCIAL_CONEXPLICACION.md` (exponenciales complejas como autofunciones SLI, respuesta en frecuencia $H(j\omega)$, series trigonométrica y exponencial de Fourier, espectro de módulo y fase, convergencia de Dirichlet y fenómeno de Gibbs; puente con `[[fasores-impedancia-y-admitancia]]`)
- [x] `concepts/transformada-de-fourier-continua-y-propiedades.md` — **CREATE** | Fuentes: `.cache/ssit/Cap_2-Analisis_de_Fourier_Continuo_GITST.md`, `SSIT_PARCIAL_CONEXPLICACION.md` (ecuaciones de análisis y síntesis en tiempo continuo, condiciones de existencia, TF de señales periódicas, propiedades de dualidad, modulación, desplazamiento, derivación, convolución y teorema de Parseval)
- [x] `concepts/enventanado-temporal-y-filtros-continuos.md` — **CREATE** | Fuentes: `.cache/ssit/Cap_2-Analisis_de_Fourier_Continuo_GITST.md`, `SSIT_PARCIAL_CONEXPLICACION.md` (enventanado temporal, filtros ideales y causalidad, análisis frecuencial de filtros EDLCC, sistemas de segundo orden y filtro inverso; puente con `[[resonancia-y-respuesta-en-frecuencia-rlc]]`)

### Lote 4 — Transformada de Laplace (Bilateral y Unilateral)
- [ ] `concepts/transformada-de-laplace-bilateral-y-roc.md` — **CREATE** | Fuentes: `.cache/ssit/Cap_2-Analisis_de_Fourier_Continuo_GITST.md` (definición bilateral en $s=\sigma+j\omega$, vínculo con la TF en el eje $j\omega$, región de convergencia ROC y sus reglas geométricas, pares básicos y propiedades)
- [ ] `concepts/funcion-de-transferencia-polos-ceros-y-laplace-unilateral.md` — **CREATE** | Fuentes: `.cache/ssit/Cap_2-Analisis_de_Fourier_Continuo_GITST.md` (diagrama polo-cero de $H(s)$, fracciones simples, relación entre ROC, causalidad, estabilidad BIBO e invertibilidad; transformada de Laplace unilateral con condiciones iniciales)

### Lote 5 — Muestreo, Aliasing y Reconstrucción
- [ ] `concepts/teorema-de-muestreo-nyquist-y-aliasing.md` — **CREATE** | Fuentes: `.cache/ssit/Capítulo 3_4_Muestreo_TFdeSecuencias_Completo_GITST.md` (muestreo ideal por tren de deltas, periodicidad espectral cada $\omega_s$, teorema de Nyquist-Shannon, solapamiento espectral o *aliasing* e interpolación ideal mediante `sinc`)
- [ ] `concepts/muestreo-no-ideal-y-procesado-discreto-de-continuos.md` — **CREATE** | Fuentes: `.cache/ssit/Capítulo 3_4_Muestreo_TFdeSecuencias_Completo_GITST.md` (muestreo natural e instantáneo, retenedor de orden cero ZOH, secuencia asociada $x[n]=x_c(nT_s)$ e implementación discreta de filtros continuos)

### Lote 6 — Fourier en Tiempo Discreto (DTFT) y Filtros Discretos
- [ ] `concepts/transformada-de-fourier-en-tiempo-discreto-dtft.md` — **CREATE** | Fuentes: `.cache/ssit/Capítulo 3_4_Muestreo_TFdeSecuencias_Completo_GITST.md` (autofunciones discretas, definición de DTFT $X(e^{j\Omega})$, periodicidad $2\pi$, secuencias periódicas, propiedades y teorema de Parseval discreto)
- [ ] `concepts/enventanado-y-filtros-en-tiempo-discreto.md` — **CREATE** | Fuentes: `.cache/ssit/Capítulo 3_4_Muestreo_TFdeSecuencias_Completo_GITST.md` (enventanado temporal y fuga espectral en secuencias, filtros discretos ideales en $[-\pi,\pi]$ y respuesta en frecuencia de ecuaciones en diferencias lineales de coeficientes constantes)

### Lote 7 — Transformada Z (Bilateral y Unilateral)
- [ ] `concepts/transformada-z-bilateral-y-roc.md` — **CREATE** | Fuentes: `.cache/ssit/Capítulo 3_4_Muestreo_TFdeSecuencias_Completo_GITST.md` (definición bilateral en $z=re^{j\Omega}$, relación con la DTFT sobre $|z|=1$, región de convergencia ROC anular/radial, pares básicos y propiedades)
- [ ] `concepts/analisis-en-plano-z-estabilidad-y-z-unilateral.md` — **CREATE** | Fuentes: `.cache/ssit/Capítulo 3_4_Muestreo_TFdeSecuencias_Completo_GITST.md` (función de transferencia $H(z)$, diagrama polo-cero, inversión por fracciones simples/división larga, criterios de causalidad, estabilidad BIBO e invertibilidad respecto a $|z|=1$ y transformada Z unilateral)

## Checklist de Cierre de Archivo
- [ ] Crear/actualizar `maps/year-2/semester-1/ssit/map-ssit.md` organizado por bloques conceptuales (nunca `Lote N` ni `Tema/Clase N`)
- [ ] Eliminar `source_root` y cualquier ruta absoluta de este plan al cerrar la asignatura
- [ ] Cambiar `status` a `completed` y actualizar `updated`
