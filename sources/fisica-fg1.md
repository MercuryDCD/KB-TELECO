---
subject: "Física General 1"
source_root: "C:/Users/Dani/Desktop/Carpetas/TELECOBBDD/year-1/semester-1/fisica-fg1"
status: planned
map_note: "[[map-fisica-fg1]]"
updated: 2026-12-20
---

# Plan de Extracción — Física General 1 (FIS1)

## Alcance y Auditoría de Fuentes
- **PDFs convertidos a `.cache/fisica-fg1/` (`uvx docling --no-ocr`):**
  - `02-slides-profe` (Bloque 2, Electromagnetismo): `FG I  Tema 2.1- Electrostática 2020-21.pdf` (67 págs.), `FG I  Tema 2.2- Conductores. Capacidad 2019-20.pdf` (35 págs.), `FG I  Tema 2.3- Corriente eléctrica 2020-21.pdf` (31 págs.), `FG I  Tema 2.4. Magnetostática 2020-21.pdf` (50 págs.) y `FG I  Tema 2.5. Inducción 2020-21.pdf` (41 págs.).
- **Páginas marcadas en `triage.json` e inspeccionadas visualmente:**
  - Los 5 PDFs son digitales (`docling=ok`, 224 páginas totales) con 29 páginas marcadas en total por fórmulas vectoriales/LaTeX o esquemas embebidos (`garbled_math_or_ocr` / `low_text_possible_scan`): `Tema 2.1` (págs. 2, 8, 17, 32, 44), `Tema 2.2` (5, 6, 7, 8, 11, 12, 32), `Tema 2.3` (6, 15, 16), `Tema 2.4` (4, 19, 21, 22, 44) y `Tema 2.5` (10, 18, 20, 21, 24, 25, 28, 29, 40).
  - Todas las páginas marcadas están renderizadas a 250 DPI en `.cache/fisica-fg1/pages/` y se verificaron muestras visuales representativas de los 5 temas (`Tema 2.1` p008, p017, p044; `Tema 2.2` p005, p011, p032; `Tema 2.3` p006, p016; `Tema 2.4` p004, p019, p021, p022; `Tema 2.5` p010, p018, p020, p024, p025, p028, p029, p040).
  - Figuras candidatas a recreación SVG Dark Mode o Mermaid en Fase B: líneas de campo eléctrico/magnético, apantallamiento en cavidad conductora, velocidad de deriva en conductor, ley de Ampère (solenoide/toroide/cable), varilla móvil en $\vec{B}$ y solenoides coaxiales acoplados.
- **Cotejo con guía oficial (`95000003`, `temarios-oficiales.md` y `temarios-oficiales.json`):**
  - Cobertura íntegra del **Bloque 2 (Electricidad y Magnetismo: 2.1–2.5)** mediante las diapositivas convertidas.
  - **Huecos detectados frente a `TELECOBBDD`:** faltan apuntes en PDF del **Bloque 1 (Mecánica: 1.1 Cinemática, 1.2 Dinámica, 1.3 Trabajo y energía, 1.4 Sistemas de partículas, 1.5 Sólido rígido)** y del **Bloque 3 (Introducción a la Física Experimental: 3.1 Teoría de errores)**. Se incorporan en los Lotes 1–3 apoyándose en el temario oficial y la bibliografía canónica indicada en la guía (`95000003`: Tipler & Mosca, Sears & Zemansky, Sánchez del Río).
  - Los bloques prácticos 4 (*Caída libre*, *Péndulos*) y 5 (*Polímetro*, *Carga y descarga de un condensador*) se integran como contexto experimental dentro de los conceptos teóricos correspondientes.
- **Propuesta de áreas/subáreas para `kb.config.yaml` (pendiente de aprobación antes de Fase B):**
  - `area`: `fisica` (`label`: `"Física"`, `color`: `"#10b981"`, `order`: `3`)
  - `subareas`:
    - `mecanica-y-metrologia`
    - `electrostatica-y-corriente`
    - `magnetismo-e-induccion`
- **Excluido a propósito:** boletines de problemas recomendados sin teoría nueva, referencias a números de cuadernillo/exámenes (`E3`, `M6`, etc.) y logística administrativa de prácticas.

## Cola de Extracción (Lotes de 2–3 notas)

### Lote 1 — Metrología Experimental y Cinemática de la Partícula
- [ ] `concepts/teoria-de-errores-y-propagacion-de-incertidumbres.md` — **CREATE** | Fuentes: `sources/inbox/guias-aprendizaje/temarios-oficiales.md` (epígrafe 3.1 de `95000003`) (precisión frente a exactitud, errores sistemáticos y aleatorios, media y desviación típica experimental, cifras significativas, propagación de incertidumbres y ajuste lineal por mínimos cuadrados)
- [ ] `concepts/cinematica-vectorial-y-movimientos-fundamentales.md` — **CREATE** | Fuentes: `sources/inbox/guias-aprendizaje/temarios-oficiales.md` (epígrafe 1.1 de `95000003`) (posición, velocidad y aceleración en 3D, componentes intrínsecas tangencial y normal, tiro parabólico y movimiento circular)

### Lote 2 — Dinámica de Newton y Teoremas Energéticos
- [ ] `concepts/leyes-de-newton-y-dinamica-de-la-particula.md` — **CREATE** | Fuentes: `sources/inbox/guias-aprendizaje/temarios-oficiales.md` (epígrafe 1.2 de `95000003`) (leyes de Newton, inercia, cantidad de movimiento e impulso, fuerzas de rozamiento/elástica/gravitatoria, diagramas de cuerpo libre y marcos no inerciales)
- [ ] `concepts/trabajo-energia-y-fuerzas-conservativas.md` — **CREATE** | Fuentes: `sources/inbox/guias-aprendizaje/temarios-oficiales.md` (epígrafe 1.3 de `95000003`) (trabajo como integral de línea, potencia, teorema de la energía cinética, fuerzas conservativas y energía potencial, conservación de la energía mecánica)

### Lote 3 — Sistemas de Partículas y Sólido Rígido
- [ ] `concepts/sistemas-de-particulas-y-colisiones.md` — **CREATE** | Fuentes: `sources/inbox/guias-aprendizaje/temarios-oficiales.md` (epígrafe 1.4 de `95000003`) (centro de masas, fuerzas internas frente a externas, conservación del momento lineal, choques elásticos e inelásticos y momento angular del sistema)
- [ ] `concepts/dinamica-del-solido-rigido-y-rotacion.md` — **CREATE** | Fuentes: `sources/inbox/guias-aprendizaje/temarios-oficiales.md` (epígrafe 1.5 de `95000003`) (rotación en eje fijo, momento de inercia y teorema de Steiner, momento de una fuerza $\vec{\tau} = \vec{r}\times\vec{F}$, conservación del momento angular, energía cinética rotacional y rodadura sin deslizamiento)

### Lote 4 — Electrostática: Fuerza, Campo, Potencial y Gauss
- [ ] `concepts/carga-ley-de-coulomb-y-campo-electrico.md` — **CREATE** | Fuentes: `.cache/fisica-fg1/FG I  Tema 2.1- Electrostática 2020-21.md` (propiedades de la carga, ley de Coulomb y permitividad $\varepsilon_0$, superposición, campo $\vec{E}$, distribuciones continuas $\lambda, \sigma, \rho$, cálculo directo en hilo/espira/disco y líneas de campo)
- [ ] `concepts/potencial-electrico-y-campo-conservativo.md` — **CREATE** | Fuentes: `.cache/fisica-fg1/FG I  Tema 2.1- Electrostática 2020-21.md` (campo electrostático conservativo, energía potencial y potencial eléctrico $V$, voltio y eV, $\vec{E} = -\nabla V$, superficies equipotenciales y potenciales de distribuciones continuas)
- [ ] `concepts/ley-de-gauss-y-flujo-electrico.md` — **CREATE** | Fuentes: `.cache/fisica-fg1/FG I  Tema 2.1- Electrostática 2020-21.md` (flujo de un campo vectorial, ángulo sólido $\Omega$, ley de Gauss integral y diferencial $\nabla\cdot\vec{E}=\rho/\varepsilon_0$, aplicaciones con simetría esférica, cilíndrica y plana)

### Lote 5 — Conductores, Capacidad y Corriente Eléctrica
- [ ] `concepts/conductores-en-equilibrio-y-capacidad.md` — **CREATE** | Fuentes: `.cache/fisica-fg1/FG I  Tema 2.2- Conductores. Capacidad 2019-20.md` (equilibrio electrostático en conductores, apantallamiento y jaula de Faraday, efecto punta, capacidad de condensadores plano/cilíndrico/esférico, asociación serie/paralelo y densidad de energía electrostática $w_E = \frac{1}{2}\varepsilon_0 E^2$)
- [ ] `concepts/corriente-electrica-ley-de-ohm-y-fem.md` — **CREATE** | Fuentes: `.cache/fisica-fg1/FG I  Tema 2.3- Corriente eléctrica 2020-21.md` (intensidad, velocidad de deriva, densidad de corriente $\vec{J}=\sigma\vec{E}$, resistencia geométrica $R=\rho\ell/A$, ley de Joule, necesidad de fuerza electromotriz no electrostática y resistencia interna $r$; puente con `[[variables-electricas-y-elementos-basicos]]`, `[[fuentes-y-amplificador-operacional-ideal]]` y `[[agrupacion-y-divisores-de-tension-y-corriente]]`)

### Lote 6 — Magnetostática: Fuerzas y Fuentes de Campo Magnético
- [ ] `concepts/campo-magnetico-y-fuerza-de-lorentz.md` — **CREATE** | Fuentes: `.cache/fisica-fg1/FG I  Tema 2.4. Magnetostática 2020-21.md` (fuerza de Lorentz $\vec{F}=q(\vec{E}+\vec{v}\times\vec{B})$, movimiento ciclotrónico, selector de velocidades y botella magnética, fuerza sobre corrientes $d\vec{F}=I\,d\vec{l}\times\vec{B}$, momento dipolar magnético en espiras y líneas cerradas $\oint \vec{B}\cdot d\vec{S}=0$)
- [ ] `concepts/ley-de-biot-savart-y-ley-de-ampere.md` — **CREATE** | Fuentes: `.cache/fisica-fg1/FG I  Tema 2.4. Magnetostática 2020-21.md` (ley de Biot y Savart en hilo y espira, fuerza entre corrientes paralelas y definición del amperio, ley de Ampère $\oint \vec{B}\cdot d\vec{l}=\mu_0 I_{\text{enc}}$ aplicada a hilo, cilindro macizo, solenoide largo y toroide)

### Lote 7 — Inducción Electromagnética, Energía de Campos y Circuitos RL/RC
- [ ] `concepts/ley-de-faraday-lenz-y-autoinduccion.md` — **CREATE** | Fuentes: `.cache/fisica-fg1/FG I  Tema 2.5. Inducción 2020-21.md` (flujo magnético, ley de Faraday-Lenz, f.e.m. de movimiento en circuito abierto/cerrado, campo $\vec{E}$ inducido no conservativo, autoinducción $L$ de solenoide y toroide, y densidad de energía electromagnética $w = \frac{1}{2}\varepsilon_0 E^2 + \frac{1}{2\mu_0}B^2$)
- [ ] `concepts/circuitos-de-primer-orden-rc-y-rl.md` — **MERGE** (añadir perspectiva física de `fisica-fg1`) | Fuentes: `.cache/fisica-fg1/FG I  Tema 2.3- Corriente eléctrica 2020-21.md`, `FG I  Tema 2.5. Inducción 2020-21.md` (carga/descarga en función de $q(t)$ en condensadores, establecimiento/extinción de corriente en bobinas con f.e.m. $\varepsilon$ y balance energético entre generador, efecto Joule y campo)
- [ ] `concepts/bobinas-acopladas-y-transformador-ideal.md` — **MERGE** (añadir perspectiva física de `fisica-fg1`) | Fuentes: `.cache/fisica-fg1/FG I  Tema 2.5. Inducción 2020-21.md` (cálculo geométrico de la inductancia mutua $M = \mu_0 n_1 n_2 \ell \pi r_1^2$ en solenoides coaxiales y reciprocidad desde el flujo magnético)

## Checklist de Cierre de Archivo
- [ ] Crear/actualizar `maps/year-1/semester-1/fisica-fg1/map-fisica-fg1.md` organizado por bloques conceptuales (nunca `Lote N` ni `Tema/Clase N`)
- [ ] Eliminar `source_root` y cualquier ruta absoluta de este plan al cerrar la asignatura
- [ ] Cambiar `status` a `completed` y actualizar `updated`
