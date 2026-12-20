---
subject: "Introducción al Análisis de Circuitos"
source_root: "C:/Users/Dani/Desktop/Carpetas/TELECOBBDD/year-1/semester-1/circuitos-iacr"
status: in-progress
map_note: "[[map-circuitos-iacr]]"
updated: 2026-12-20
---

# Plan de Extracción — Introducción al Análisis de Circuitos (IACR)

## Alcance y Auditoría de Fuentes
- **PDFs convertidos a `.cache/circuitos-iacr/` (`uvx docling --no-ocr`):**
  - `01-apuntes-propios`: `FORMULARIO IACR.pdf` (2 págs. digitales).
  - `02-slides-profe`: `IACR_Tema_I_v3.pdf` (39 págs.), `IACR_Tema_II_v3.pdf` (17 págs.), `IACR_Tema_III_v3.pdf` (15 págs.), `IACR_Tema_IV_v3.pdf` (30 págs.), `IACR_Tema_V_v3.pdf` (13 págs.) e `IACR_Tema_VI_v3.pdf` (35 págs.).
- **Páginas marcadas en `triage.json`:**
  - Los 6 PDFs de `02-slides-profe` tienen texto digital completo (`low_text=0`), pero activaron `garbled_math_or_ocr` por símbolos/viñetas de PowerPoint y `has_figures_or_diagrams` en múltiples diapositivas con circuitos y gráficas; sus renderizados a 250 DPI están en `.cache/circuitos-iacr/pages/` para verificar esquemas y ecuaciones durante la Fase B.
  - Los 3 PDFs de `03-referencias` (`1-IACR-resumenes.pdf`, `apuntesmonteroespIACR.pdf`, `IACR_Apuntes_2018jcc.pdf`) resultaron escaneados/manuscritos (`low_text` casi total), por lo que no se ejecutó `docling` sobre ellos y quedaron renderizados en `.cache/circuitos-iacr/pages/` como apoyo visual opcional.
- **Cotejo con guía oficial (`95000008`, `temarios-oficiales.md`):** cobertura completa de los bloques 1 a 6 oficiales, incluyendo además validez cuasiestacionaria, movilidad de generadores y teorema de Everitt presentes en las diapositivas.
- **Taxonomía registrada en `kb.config.yaml` (aprobada):**
  - `area`: `circuitos-y-electronica` (`label`: `"Circuitos y Electrónica"`, `color`: `"#f59e0b"`, `order`: `1`)
  - `subareas`:
    - `fundamentos-de-circuitos`
    - `analisis-temporal-y-fasorial`
    - `acoplamiento-potencia-y-resonancia`
- **Excluido a propósito:** `FORMULARIO-IACR.pdf` (variante prácticamente idéntica a `FORMULARIO IACR.pdf`), ejercicios repetitivos sin nueva teoría y relleno administrativo.

## Cola de Extracción (Lotes de 2–3 notas)

### Lote 1 — Fundamentos y Leyes Topológicas
- [x] `concepts/variables-electricas-y-elementos-basicos.md` — **CREATE** | Fuentes: `.cache/circuitos-iacr/IACR_Tema_I_v3.md`, `FORMULARIO IACR.md` (carga, corriente, tensión, potencia, energía, convenio pasivo, $R$, $L$, $C$ lineales)
- [x] `concepts/leyes-de-kirchhoff-y-topologia-circuital.md` — **CREATE** | Fuentes: `.cache/circuitos-iacr/IACR_Tema_I_v3.md`, `IACR_Tema_IV_v3.md` (nudos, lazos, mallas, LKI, LKV, límite cuasiestacionario)
- [x] `concepts/fuentes-y-amplificador-operacional-ideal.md` — **CREATE** | Fuentes: `.cache/circuitos-iacr/IACR_Tema_I_v3.md` (generadores independientes y dependientes, modelo ideal del amplificador operacional)

### Lote 2 — Reducción Elemental y Equivalentes
- [x] `concepts/agrupacion-y-divisores-de-tension-y-corriente.md` — **CREATE** | Fuentes: `.cache/circuitos-iacr/IACR_Tema_II_v3.md`, `FORMULARIO IACR.md` (asociación serie/paralelo, transformación de generadores reales, movilidad, divisores)
- [x] `concepts/teoremas-de-thevenin-y-norton.md` — **CREATE** | Fuentes: `.cache/circuitos-iacr/IACR_Tema_II_v3.md`, `FORMULARIO IACR.md` (equivalentes en bornes, cálculo con fuentes dependientes e independientes)

### Lote 3 — Régimen Transitorio en el Dominio del Tiempo
- [x] `concepts/elementos-con-memoria-y-condiciones-iniciales.md` — **CREATE** | Fuentes: `.cache/circuitos-iacr/IACR_Tema_III_v3.md` (continuidad de $i_L$ y $v_C$, energía almacenada, comportamiento en continua e interruptores con escalón)
- [x] `concepts/circuitos-de-primer-orden-rc-y-rl.md` — **CREATE** | Fuentes: `.cache/circuitos-iacr/IACR_Tema_III_v3.md`, `FORMULARIO IACR.md` (respuesta natural y forzada / estado cero y entrada cero, constante de tiempo $\tau$, transitorio frente a permanente)

### Lote 4 — Régimen Permanente Sinusoidal y Análisis Sistemático
- [x] `concepts/fasores-impedancia-y-admitancia.md` — **CREATE** | Fuentes: `.cache/circuitos-iacr/IACR_Tema_IV_v3.md`, `FORMULARIO IACR.md` (sinusoides, transformada fasorial, impedancia $Z$, admitancia $Y$, superposición en RPS)
- [x] `concepts/analisis-por-mallas-y-nudos.md` — **CREATE** | Fuentes: `.cache/circuitos-iacr/IACR_Tema_IV_v3.md` (formulación matricial sistemática $Z\mathbf{I}=\mathbf{V}$ y $Y\mathbf{V}=\mathbf{I}$, fuentes acopladas/dependientes)

### Lote 5 — Acoplamiento Magnético y Potencia en RPS
- [x] `concepts/bobinas-acopladas-y-transformador-ideal.md` — **CREATE** | Fuentes: `.cache/circuitos-iacr/IACR_Tema_V_v3.md`, `FORMULARIO IACR.md` (inductancia mutua $M$, regla del punto, coeficiente de acoplo $k$, transformador ideal y reflexión de impedancias)
- [x] `concepts/potencia-compleja-y-valor-eficaz.md` — **CREATE** | Fuentes: `.cache/circuitos-iacr/IACR_Tema_VI_v3.md`, `FORMULARIO IACR.md` (potencia instantánea, activa $P$, reactiva $Q$, compleja $S$, valor eficaz RMS)

### Lote 6 — Transferencia Máxima, Resonancia y Respuesta en Frecuencia
- [ ] `concepts/maxima-transferencia-de-potencia-y-everitt.md` — **CREATE** | Fuentes: `.cache/circuitos-iacr/IACR_Tema_VI_v3.md` (adaptación conjugada de impedancias, rendimiento, teorema de Everitt)
- [ ] `concepts/resonancia-y-respuesta-en-frecuencia-rlc.md` — **CREATE** | Fuentes: `.cache/circuitos-iacr/IACR_Tema_VI_v3.md`, `FORMULARIO IACR.md` (circuitos resonantes serie y paralelo, factor de calidad $Q$, función de transferencia $H(j\omega)$ y amortiguamiento)

## Checklist de Cierre de Archivo
- [ ] Crear/actualizar `maps/year-1/semester-1/circuitos-iacr/map-circuitos-iacr.md` organizado por bloques conceptuales (nunca `Lote N` ni `Tema/Clase N`)
- [ ] Eliminar `source_root` y cualquier ruta absoluta de este plan al cerrar la asignatura
- [ ] Cambiar `status` a `completed` y actualizar `updated`
