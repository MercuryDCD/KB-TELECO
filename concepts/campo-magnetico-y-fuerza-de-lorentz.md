---
area: fisica
subarea: magnetismo-e-induccion
secondary_areas:
  - matematicas
sources:
  - fisica-fg1
status: seed
aliases:
  - campo magnético
  - fuerza de Lorentz
  - fuerza magnética
  - movimiento ciclotrónico
  - frecuencia ciclotrónica
  - selector de velocidades
  - espectrómetro de masas
  - botella magnética
  - momento dipolar magnético
  - ley de Gauss magnética
prerequisites:
  - "[[carga-ley-de-coulomb-y-campo-electrico]]"
  - "[[leyes-de-newton-y-dinamica-de-la-particula]]"
  - "[[dinamica-del-solido-rigido-y-rotacion]]"
  - "[[corriente-electrica-ley-de-ohm-y-fem]]"
updated: 2026-12-30
---

# Campo Magnético y Fuerza de Lorentz

Esta nota abre la magnetostática (estudio de campos magnéticos constantes) en Física General 1. Parte de la fuerza como vector de [[leyes-de-newton-y-dinamica-de-la-particula]] y del campo eléctrico de [[carga-ley-de-coulomb-y-campo-electrico]]. Reutiliza el avance neto de cargas (corriente de deriva) de [[corriente-electrica-ley-de-ohm-y-fem]] y el par de giro de [[dinamica-del-solido-rigido-y-rotacion]]. Con ello prepara las fuentes del campo en [[ley-de-biot-savart-y-ley-de-ampere]] y la inducción electromagnética.

## Intuición e Invariante

Un imán o una corriente eléctrica crean en el espacio una influencia invisible llamada campo magnético. A diferencia del campo eléctrico, el magnético solo empuja a cargas que se mueven. Además, ese empuje siempre actúa de lado, perpendicular al movimiento.

Recuerda de [[carga-ley-de-coulomb-y-campo-electrico]] que el campo eléctrico empuja a cualquier carga, parada o en marcha, siguiendo su dirección. Recuerda de [[leyes-de-newton-y-dinamica-de-la-particula]] que una fuerza perpendicular a la velocidad curva la trayectoria sin cambiar la rapidez. Recuerda de [[corriente-electrica-ley-de-ohm-y-fem]] que una corriente eléctrica es un desfile ordenado de muchas cargas móviles dentro de un cable.

Imagina sostener un imán cerca de una brújula: la aguja gira hasta alinearse con el campo local. Ahora imagina lanzar un balón hacia delante y que un viento lateral constante lo empuje siempre de costado. El viento no cambia su rapidez, pero desvía el balón hasta hacerlo girar en círculo. Así curva un campo magnético uniforme a una partícula cargada.

El invariante central es doble. Por un lado, la fuerza magnética **no realiza trabajo**, así que conserva intacta la energía cinética de la partícula. Por otro lado, los polos norte y sur nunca existen separados: toda línea de campo magnético se cierra sobre sí misma sin principio ni fin.

![[assets/campo-magnetico-y-fuerza-de-lorentz-trayectoria-y-botella.svg]]

## Formalismo Canónico

Primero definimos el campo magnético por la fuerza que ejerce sobre una carga en movimiento. Después lo comparamos con el campo eléctrico, estudiamos trayectorias uniformes, aplicaciones de medida, fuerzas sobre cables y el giro de espiras.

### 1. Fuerza de Lorentz y definición del campo magnético

Una región alberga un **campo magnético** $\vec{B}$ cuando una partícula de carga $q$ y velocidad $\vec{v}$ sufre una fuerza magnética $\vec{F}_m$. Si existe además un campo eléctrico $\vec{E}$, actúa también la fuerza eléctrica $\vec{F}_e = q\vec{E}$.

> [!important] Fuerza de Lorentz
> La fuerza total combina el empuje eléctrico y la fuerza magnética. Esta última usa el **producto vectorial** $\times$, cuya dirección es perpendicular tanto a $\vec{v}$ como a $\vec{B}$.

$$
\vec{F} = \vec{F}_e + \vec{F}_m = q\left(\vec{E} + \vec{v} \times \vec{B}\right)
$$

El módulo de la parte magnética vale $F_m = |q|\,v\,B\sin\theta$, donde $\theta$ es el ángulo entre $\vec{v}$ y $\vec{B}$. Si la carga está parada ($v = 0$) o viaja paralela al campo ($\theta = 0^\circ$ o $180^\circ$), $\vec{F}_m = \vec{0}$.

Para fijar el sentido de $\vec{v} \times \vec{B}$ usamos la **regla de la mano derecha**. Estira los dedos según $\vec{v}$ y ciérralos hacia $\vec{B}$; el pulgar señala $\vec{v} \times \vec{B}$. Si $q < 0$, la fuerza apunta en sentido contrario.

La unidad de $B$ en el Sistema Internacional (SI) es el **tesla** ($\text{T}$). Como $F_m = |q|vB$, se cumple $1\text{ T} = 1\text{ N}\cdot\text{s}/(\text{C}\cdot\text{m}) = 1\text{ N}/(\text{A}\cdot\text{m})$. Aquí $\text{N}$ es newton (fuerza), $\text{C}$ culombio (carga) y $\text{A}$ amperio (corriente). En el sistema antiguo CGS (centímetro-gramo-segundo) se usa el **gauss** ($\text{G}$), con $1\text{ T} = 10^4\text{ G}$.

Como orden de magnitud, el campo terrestre ronda $5 \times 10^{-5}\text{ T}$ (escala de $10^{-4}\text{ T}$). Un imán fuerte alcanza unos $0{,}1\text{ T}$. Un electroimán de laboratorio suele trabajar entre $1\text{ T}$ y $2\text{ T}$.

Ahora calcula el trabajo infinitesimal $dW_m$ realizado por $\vec{F}_m$ en un desplazamiento $d\vec{r} = \vec{v}\,dt$ durante un instante $dt$. El **producto escalar** (proyección de un vector sobre otro) entre vectores perpendiculares vale cero. Por tanto, la variación $\Delta K$ de la energía cinética $K = \frac{1}{2}mv^2$ (donde $m$ es la masa) es nula:

$$
dW_m = \vec{F}_m \cdot d\vec{r} = \vec{F}_m \cdot \vec{v}\,dt = 0 \quad \Longrightarrow \quad \Delta K = 0
$$

En consecuencia, un campo magnético puro nunca altera la rapidez $v$ ni la energía cinética $K$ de la carga.

### 2. Comparación entre campo eléctrico y campo magnético

Las líneas de campo magnético son curvas tangentes a $\vec{B}$ en cada punto (como se orienta una brújula). Como la fuerza magnética es **perpendicular** a $\vec{B}$, estas curvas *no* son líneas de fuerza.

Una fuerza es **conservativa** cuando su trabajo no depende del camino; entonces deriva de un **potencial eléctrico** escalar $V$. El **flujo** a través de una superficie cerrada $S$ ($\oint_S$, con parches perpendiculares $d\vec{S}$) cuenta las líneas netas que salen. En electrostática depende de la carga encerrada $Q_{\text{enc}}$ y de la permitividad eléctrica del vacío $\varepsilon_0$.

| Propiedad | Campo eléctrico $\vec{E}$ | Campo magnético $\vec{B}$ |
| :--- | :--- | :--- |
| **Fuentes** | Cargas en reposo o movimiento | Imanes y cargas en movimiento (corrientes) |
| **Fuerza sobre carga $q$** | $\vec{F}_e = q\vec{E}$ (paralela a $\vec{E}$) | $\vec{F}_m = q\vec{v}\times\vec{B}$ (perpendicular a $\vec{v}$ y $\vec{B}$) |
| **Trabajo sobre la carga** | Puede realizar trabajo y variar $K$ | $W_m = 0$ siempre; conserva $K$ |
| **Conservatividad** | Conservativo en electrostática (deriva de $V$) | Fuerza no conservativa; sin potencial escalar simple |
| **Topología de líneas** | Nacen en $+$ y mueren en $-$ | Siempre cerradas; no existen polos aislados |
| **Flujo cerrado ($\oint_S$)** | $\oint_S \vec{E}\cdot d\vec{S} = Q_{\text{enc}}/\varepsilon_0$ | $\oint_S \vec{B}\cdot d\vec{S} = 0$ (ley de Gauss magnética) |

Dividir un imán por la mitad nunca separa un polo norte de un polo sur aislado (**monopolo magnético**). Siempre aparecen dos imanes completos. Por eso, en toda superficie cerrada $S$ entran exactamente tantas líneas de $\vec{B}$ como salen.

### 3. Movimiento de una carga en un campo magnético uniforme

Considera una partícula de masa $m$ y carga $q$ dentro de un campo uniforme $\vec{B}$ (sin campo eléctrico). Si $\vec{v} \perp \vec{B}$, la fuerza magnética actúa como **fuerza centrípeta** (dirigida hacia el centro de giro) de módulo $|q|vB$:

$$
|q|vB = \frac{mv^2}{R} \quad \Longrightarrow \quad R = \frac{mv}{|q|B}
$$

La partícula traza un **movimiento circular uniforme** de radio $R$ (como en [[cinematica-vectorial-y-movimientos-fundamentales]]). Definimos la **frecuencia angular ciclotrónica** $\omega_c = v/R$ (ángulo girado por segundo). También definimos la **frecuencia** $f_c$ (vueltas por segundo) y el **periodo** $T$ (tiempo de una vuelta):

$$
\omega_c = \frac{|q|B}{m}, \qquad f_c = \frac{\omega_c}{2\pi} = \frac{|q|B}{2\pi m}, \qquad T = \frac{2\pi m}{|q|B}
$$

Ni $\omega_c$ ni $T$ dependen de la rapidez $v$ ni del radio $R$. Una carga más rápida describe un círculo más grande, pero tarda igual tiempo en cerrar cada vuelta.

Si $\vec{v}$ forma un ángulo $\theta$ con $\vec{B}$, separamos la componente paralela $v_\parallel = v\cos\theta$ y la perpendicular $v_\perp = v\sin\theta$. La parte $v_\parallel$ avanza sin fuerza. La parte $v_\perp$ dibuja un círculo de radio $R = \frac{mv_\perp}{|q|B}$. Ambas juntas trazan una **hélice** (espiral 3D) de paso $p = v_\parallel T = \frac{2\pi m v\cos\theta}{|q|B}$ por vuelta.

### 4. Aplicaciones clásicas de la fuerza de Lorentz

- **Selector de velocidades:** cruza campos uniformes $\vec{E} \perp \vec{B}$, ambos perpendiculares a $\vec{v}$. Se orientan para que $\vec{F}_e$ y $\vec{F}_m$ apunten en **sentidos opuestos**. Solo siguen rectas las cargas con $qE = qv_0B$, es decir, $v_0 = E/B$, sin depender de $m$ ni del signo de $q$.
- **Experimento de Thomson ($e/m$):** tras filtrar electrones con $v_0 = E/B$, apaga $\vec{B}$ y mantiene $\vec{E}$ entre placas de longitud $\ell$. Midiendo la desviación vertical $y = \frac{1}{2}\frac{eE}{m}(\ell/v_0)^2$ (con $e$ la magnitud de la carga del electrón), Thomson obtuvo en 1897 la relación $e/m$.
- **Espectrómetro de masas:** acopla un selector ($v_0 = E/B$) a una cámara con campo uniforme $\vec{B}'$. Los iones trazan un semicírculo de radio $R = \frac{mv_0}{|q|B'}$, proporcional a su masa $m$. Así separa isótopos (átomos del mismo elemento con distinta masa).
- **Ciclotrón:** acelera partículas entre dos cavidades huecas en forma de "D" dentro de un campo $\vec{B}$ fijo. El periodo $T$ no depende de la rapidez. Por eso, un voltaje alterno (signo periódico) de frecuencia $f_c$ empuja la carga cada media vuelta. Su órbita crece en espiral mientras gana energía.
- **Botella magnética y cinturones de Van Allen:** dos bobinas (enrollamientos de cable) crean un campo $\vec{B}$ más intenso en los extremos que en el centro. Al acercarse al cuello estrecho, la fuerza magnética adquiere una componente hacia el centro que invierte el avance (**espejo magnético**). Esto confina plasmas (gases ionizados muy calientes) en reactores de fusión. También atrapa partículas solares en la Tierra y produce las auroras.

### 5. Fuerza sobre corrientes y momento dipolar magnético

Considera un tramo recto de cable de longitud $L$ y sección $A$ con corriente $I$. Recuerda de [[corriente-electrica-ley-de-ohm-y-fem]] que los portadores libres avanzan con **velocidad de deriva** media $\vec{v}_d$ a lo largo del hilo. En el volumen $AL$ hay $nAL$ cargas $q$ (siendo $n$ su concentración por volumen) y la intensidad cumple $I = n|q|v_dA$. Sumando todas las fuerzas magnéticas:

$$
\vec{F} = (n A L)\,q\left(\vec{v}_d \times \vec{B}\right) = I\,\vec{L} \times \vec{B}
$$

El vector $\vec{L}$ mide $L$ y sigue el sentido convencional de la corriente (avance de cargas positivas, paralelo a la densidad de corriente $\vec{J}$). Si los portadores son electrones ($q < 0$), su deriva $\vec{v}_d$ apunta al revés que $\vec{L}$. Sin embargo, el signo negativo de $q$ invierte el producto ($q\vec{v}_d = |q|v_d\,\hat{u}_L$) y deja intacta la fórmula.

Si el cable es curvo o $\vec{B}$ varía en el espacio, integramos tramos minúsculos $d\vec{l}$:

$$
d\vec{F} = I\,d\vec{l} \times \vec{B}, \qquad \vec{F} = \int I\,d\vec{l} \times \vec{B}
$$

En una **espira cerrada** (aro o marco conductor) dentro de un campo $\vec{B}$ **uniforme**, la integral cerrada $\oint d\vec{l} = \vec{0}$ da fuerza neta $\vec{F} = \vec{0}$. No se traslada, pero sus lados opuestos sienten fuerzas iguales y contrarias que forman un **par de fuerzas** (tendencia a girar).

Para una espira plana de $N$ vueltas, corriente $I$ y área $S$, definimos su **momento dipolar magnético** $\vec{m}$. Mide $NIS$ y apunta según el vector unitario normal $\hat{n}$ (perpendicular al plano). Sus dedos siguen la corriente $I$ y el pulgar de la mano derecha señala $\hat{n}$.

> [!important] Par de fuerzas y energía potencial de una espira
> Un campo uniforme no traslada una espira cerrada, pero la gira hasta alinear $\vec{m}$ con $\vec{B}$.

$$
\vec{m} = N I S\,\hat{n}, \qquad \vec{\tau} = \vec{m} \times \vec{B}, \qquad U = -\vec{m}\cdot\vec{B}
$$

Aquí $\vec{\tau}$ es el torque o momento de la fuerza (en $\text{N}\cdot\text{m}$), definido en [[dinamica-del-solido-rigido-y-rotacion]]. El momento magnético $\vec{m}$ se expresa en $\text{A}\cdot\text{m}^2$ o en julios por tesla ($\text{J/T}$). La energía potencial $U$ (en julios, $\text{J}$) es mínima cuando $\vec{m}$ y $\vec{B}$ apuntan igual ($\theta = 0^\circ$). Así giran una brújula y los motores eléctricos.

**Ejemplo resuelto (espectrómetro de masas para protones):** un protón tiene masa $m_p = 1{,}673 \times 10^{-27}\text{ kg}$ y carga $q = +1{,}602 \times 10^{-19}\text{ C}$. Cruza un selector con $E = 2{,}0 \times 10^4\text{ V/m}$ (voltios por metro) y $B = 0{,}10\text{ T}$. Después entra perpendicularmente en una cámara con el mismo $B = 0{,}10\text{ T}$.

1. *Velocidad seleccionada:* solo pasan sin desviarse los protones con:

$$
v_0 = \frac{E}{B} = \frac{2{,}0 \times 10^4}{0{,}10} = 2{,}0 \times 10^5\text{ m/s}
$$

2. *Radio de la trayectoria circular:*

$$
R = \frac{m_p v_0}{q B} = \frac{1{,}673 \times 10^{-27} \cdot 2{,}0 \times 10^5}{1{,}602 \times 10^{-19} \cdot 0{,}10} \approx 2{,}09 \times 10^{-2}\text{ m} = 2{,}09\text{ cm}
$$

3. *Frecuencia y periodo ciclotrónico:*

$$
f_c = \frac{q B}{2\pi m_p} = \frac{1{,}602 \times 10^{-19} \cdot 0{,}10}{2\pi \cdot 1{,}673 \times 10^{-27}} \approx 1{,}52 \times 10^6\text{ Hz} = 1{,}52\text{ MHz}
$$

El periodo vale $T = 1/f_c \approx 6{,}56 \times 10^{-7}\text{ s}$ ($0{,}656\,\mu\text{s}$). Un deuterón (doble masa e igual carga) describe un radio doble ($4{,}18\text{ cm}$) y cae aparte en el detector.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con campo magnético y fuerza de Lorentz
> - **Dibujar la fuerza sobre las líneas de $\vec{B}$:** a diferencia de $\vec{E}$, las líneas magnéticas no indican la fuerza. El vector $\vec{F}_m$ siempre es perpendicular a $\vec{v}$ y a $\vec{B}$.
> - **Olvidar el signo de $q$:** la mano derecha da el sentido de $\vec{v}\times\vec{B}$. Para un electrón ($q < 0$), invierte el sentido del pulgar o girará al revés.
> - **Afirmar que $\vec{B}$ aumenta la rapidez:** un campo magnético puro solo curva la trayectoria. Para ganar energía cinética (como en el ciclotrón) hace falta un campo **eléctrico**.
> - **Creer que $\vec{F} = \vec{0}$ implica $\vec{\tau} = \vec{0}$:** en una espira en $\vec{B}$ uniforme, la fuerza neta se anula. Aun así, el par $\vec{\tau} = \vec{m}\times\vec{B}$ la hace girar.
> - **Ignorar efectos relativistas en el ciclotrón:** cerca de la velocidad de la luz ($c \approx 3 \times 10^8\text{ m/s}$), la inercia efectiva crece y $T$ cambia. Los sincrotrones modernos ajustan $f$ y $B$ en marcha.

En una botella magnética real, el confinamiento no es total. Las partículas con ángulo $\theta$ muy pequeño escapan por los cuellos y forman el llamado **cono de pérdidas**.

## Perspectivas del Grado y Archivo

- **Física General 1 (ETSIT-UPM):** define $\vec{B}$ mediante la fuerza de Lorentz antes de estudiar sus fuentes (Biot-Savart y Ampère). Incluye Thomson, el espectrómetro de masas y el par sobre espiras.
- **Análisis de Circuitos y Máquinas Eléctricas:** el par $\vec{\tau} = \vec{m}\times\vec{B}$ sustenta motores y altavoces dinámicos. Al invertir el proceso (mover un cable en $\vec{B}$), surge una fuerza electromotriz inducida.
- **Física General 2 y Campos Electromagnéticos:** la ausencia de monopolos se escribe en forma diferencial como $\nabla\cdot\vec{B} = 0$ (divergencia nula), una ecuación de Maxwell. Por ello $\vec{B}$ siempre deriva del **rotacional** (giro local) de un potencial vector: $\vec{B} = \nabla\times\vec{A}$.

## Conceptos Relacionados

- [[carga-ley-de-coulomb-y-campo-electrico]] — Aporta el campo eléctrico $\vec{E}$ y contrasta la fuerza radial eléctrica con la fuerza transversal magnética de Lorentz.
- [[leyes-de-newton-y-dinamica-de-la-particula]] — Proporciona la segunda ley y la fuerza centrípeta que explican las órbitas circulares y helicoidales en $\vec{B}$ uniforme.
- [[cinematica-vectorial-y-movimientos-fundamentales]] — Formaliza la aceleración normal en el movimiento circular uniforme y el producto vectorial usado en $\vec{v}\times\vec{B}$.
- [[corriente-electrica-ley-de-ohm-y-fem]] — Conecta la velocidad de deriva de los portadores con la intensidad $I$ para deducir $d\vec{F} = I\,d\vec{l}\times\vec{B}$.
- [[dinamica-del-solido-rigido-y-rotacion]] — Sustenta el concepto de par de fuerzas (torque) aplicado a la rotación de una espira mediante $\vec{\tau} = \vec{m}\times\vec{B}$.
- [[ley-de-gauss-y-flujo-electrico]] — Aporta el concepto de flujo cerrado $\oint_S$ que aquí arroja cero ($\oint_S \vec{B}\cdot d\vec{S} = 0$) por ausencia de monopolos.
- [[ley-de-biot-savart-y-ley-de-ampere]] — Responde a la pregunta complementaria: cómo las corrientes eléctricas generan el campo magnético $\vec{B}$.
- [[ley-de-faraday-lenz-y-autoinduccion]] — Aprovecha la fuerza magnética de Lorentz sobre una varilla móvil para explicar la f.e.m. inducida en circuito abierto y el freno magnético.
- [[map-fisica-fg1]] — Abre el bloque de magnetostática en Física General 1 describiendo los efectos de $\vec{B}$ sobre cargas, cables y espiras.
