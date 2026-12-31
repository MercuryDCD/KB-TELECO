---
area: fisica
subarea: magnetismo-e-induccion
secondary_areas:
  - matematicas
  - circuitos-y-electronica
sources:
  - fisica-fg1
status: seed
aliases:
  - ley de Biot y Savart
  - ley de Biot-Savart
  - ley de Ampère
  - permeabilidad magnética del vacío
  - fuerza entre conductores paralelos
  - definición del amperio
  - solenoide ideal
  - bobina toroidal
  - toroide
prerequisites:
  - "[[campo-magnetico-y-fuerza-de-lorentz]]"
  - "[[ley-de-gauss-y-flujo-electrico]]"
  - "[[integral-de-riemann-y-aplicaciones]]"
  - "[[corriente-electrica-ley-de-ohm-y-fem]]"
updated: 2026-12-30
---

# Ley de Biot-Savart y Ley de Ampère

Esta nota cierra la magnetostática (campos magnéticos constantes) en Física General 1. Explica cómo las corrientes eléctricas constantes generan el campo magnético de [[campo-magnetico-y-fuerza-de-lorentz]]. Usa la suma de aportes continuos de [[integral-de-riemann-y-aplicaciones]] y la intensidad de [[corriente-electrica-ley-de-ohm-y-fem]]. Refleja el esquema de [[ley-de-gauss-y-flujo-electrico]]: la **ley de Biot-Savart** suma trozo a trozo y la **ley de Ampère** aprovecha la simetría. Con ello prepara las bobinas de la inducción electromagnética.

## Intuición e Invariante

Toda corriente eléctrica rodea el cable por el que viaja con anillos cerrados de campo magnético. La ley de Biot-Savart calcula el pequeño campo que crea cada trocito de hilo y los suma todos. Cuando el montaje es muy simétrico, la ley de Ampère salta esa integral midiendo solo cuánta corriente cruza un lazo imaginario.

Recuerda de [[campo-magnetico-y-fuerza-de-lorentz]] que las líneas magnéticas siempre se cierran y carecen de polos aislados (monopolos). Recuerda de [[corriente-electrica-ley-de-ohm-y-fem]] que la intensidad mide cuánta carga cruza una sección por segundo. Recuerda de [[integral-de-riemann-y-aplicaciones]] que integrar acumula trozos minúsculos. De [[ley-de-gauss-y-flujo-electrico]], recuerda que la simetría evita largas sumas vectoriales.

Imagina dos cables paralelos conectados a una batería. Cada cable crea un campo magnético circular alrededor de sí mismo. Ese campo empuja a la corriente del cable vecino. Por eso dos corrientes en el mismo sentido se atraen, y dos opuestas se repelen.

El invariante central es una **regla de circulación**. Al recorrer cualquier camino cerrado alrededor de corrientes constantes, la suma del campo tangente solo depende de la corriente neta encerrada. La forma del camino y los cables exteriores no alteran el resultado.

![[assets/ley-de-biot-savart-y-ley-de-ampere-geometrias.svg]]

## Formalismo Canónico

Primero formulamos la ley de Biot-Savart y resolvemos el hilo infinito, la espira y el disco girando. Luego hallamos la fuerza entre hilos paralelos. Cerramos con la ley de Ampère y sus cuatro geometrías simétricas.

### 1. Ley de Biot y Savart

Toma un tramo minúsculo $d\vec{l}$ de un hilo que conduce una corriente constante $I$. A distancia oblicua $r$, el vector unitario $\hat{u}_r$ apunta desde $d\vec{l}$ hacia el punto observado. El campo elemental $d\vec{B}$ creado allí sigue la **ley de Biot y Savart**:

> [!important] Ley de Biot y Savart
> Cada elemento de corriente $I\,d\vec{l}$ genera un campo perpendicular tanto al hilo como a $\hat{u}_r$. Su intensidad decae con el cuadrado de la distancia.

$$
d\vec{B} = \frac{\mu_0}{4\pi}\,\frac{I\,d\vec{l} \times \hat{u}_r}{r^2}, \qquad \vec{B} = \frac{\mu_0 I}{4\pi} \int \frac{d\vec{l} \times \hat{u}_r}{r^2}
$$

La constante $\mu_0$ es la **permeabilidad magnética del vacío**, que cuantifica cómo el vacío permite crear campo magnético. En el Sistema Internacional (SI) vale $\mu_0 \approx 4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}$ (o $\text{H/m}$, henrios por metro). Aquí $\text{T}$ es tesla (campo magnético) y $\text{A}$ amperio (corriente eléctrica).

Se relaciona con la permitividad eléctrica del vacío $\varepsilon_0$ (que regula el campo eléctrico $\vec{E}$) y la velocidad de la luz $c \approx 2{,}998 \times 10^8\text{ m/s}$:

$$
\varepsilon_0 \mu_0 c^2 = 1
$$

Igual que Coulomb para el campo eléctrico $\vec{E}$, Biot-Savart vale para corrientes estacionarias (constantes). El producto vectorial $d\vec{l} \times \hat{u}_r$ hace que las líneas de $\vec{B}$ abracen el cable en lugar de salir radialmente.

### 2. Aplicaciones directas de Biot y Savart

1. **Conductor rectilíneo infinito:** coloca el hilo en el eje $z$ con corriente $I$ hacia $+z$. Llama $r$ ahora a la distancia *perpendicular* desde el punto al hilo. El vector $d\vec{l} \times \hat{u}_r$ sigue el unitario tangencial circular $\hat{u}_\phi$ que rodea al cable (pulgar en $I$, dedos marcan $\vec{B}$).

   Llama $z$ a la posición de cada tramo y $s = \sqrt{r^2 + z^2}$ a su distancia oblicua al punto (en lugar de la $r$ de §1). El seno del ángulo entre $d\vec{l}$ y $\hat{u}_r$ vale $r/s$. Integrando de $-\infty$ a $+\infty$:

$$
B = \frac{\mu_0 I}{4\pi} \int_{-\infty}^{+\infty} \frac{r\,dz}{(r^2 + z^2)^{3/2}} = \frac{\mu_0 I}{4\pi}\left[\frac{z}{r\sqrt{r^2+z^2}}\right]_{-\infty}^{+\infty} = \frac{\mu_0 I}{2\pi r}
$$

   El campo cae como $1/r$ (más lento que el $1/s^2$ elemental), igual que el campo eléctrico de un hilo largo.

2. **Espira circular en su eje:** sea una espira (aro fino) de radio $R$ en el plano $yz$ con corriente $I$, observada en el eje $x$. Por simetría se cancelan las componentes transversales opuestas y solo queda $B_x$.

   Cada tramo $dl$ está a distancia $s = \sqrt{R^2 + x^2}$ y su aporte proyecta con coseno axial $R/s$. Al ser $d\vec{l} \perp \hat{u}_r$ e integrar el perímetro $2\pi R$:

$$
B_x = \frac{\mu_0 I}{4\pi} \oint \frac{dl}{R^2 + x^2}\,\frac{R}{\sqrt{R^2 + x^2}} = \frac{\mu_0 I R^2}{2\,(R^2 + x^2)^{3/2}}
$$

   En el **centro** ($x = 0$) vale $B(0) = \frac{\mu_0 I}{2R}$. Lejos ($|x| \gg R$), con el momento dipolar magnético $m = I\pi R^2$ (fuerza de la espira como imán elemental), resulta $B_x \approx \frac{\mu_0 m}{2\pi |x|^3}$.

3. **Disco cargado girando:** considera un disco aislante de radio $R$ con densidad superficial de carga $\sigma$ (carga por área, en $\text{C/m}^2$, con $\text{C}$ culombio). Gira con rapidez angular $\omega$ (en radianes por segundo, $\text{rad/s}$). Un anillo de radio $a$ y ancho $da$ tiene carga $dq = \sigma(2\pi a\,da)$ y periodo $T = 2\pi/\omega$, creando una corriente $dI = dq/T = \sigma\omega a\,da$.

   Sumando la espira desde $a = 0$ hasta $a = R$ (cambio $u = a^2 + x^2$):

$$
B_x(x) = \frac{\mu_0 \sigma \omega}{2} \int_0^R \frac{a^3\,da}{(a^2 + x^2)^{3/2}} = \frac{\mu_0 \sigma \omega}{2}\left(\frac{R^2 + 2x^2}{\sqrt{R^2 + x^2}} - 2|x|\right)
$$

   En el centro ($x = 0$) se reduce a $B(0) = \frac{1}{2}\mu_0 \sigma \omega R$.

### 3. Fuerza entre dos conductores paralelos y definición del amperio

Toma dos hilos paralelos largos de longitud considerada $L$, separados por $d$, con corrientes $I_1$ e $I_2$. El primer hilo crea $B_1 = \frac{\mu_0 I_1}{2\pi d}$ perpendicular al segundo. Por la fuerza $F = I_2 L B_1$ de [[campo-magnetico-y-fuerza-de-lorentz]], la fuerza por unidad de longitud vale:

$$
\frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d}
$$

Por acción y reacción, ambos cables sufren fuerzas iguales y opuestas. Con la regla de la mano derecha: si $I_1$ e $I_2$ van en el **mismo sentido**, **se atraen**. Si van en **sentidos opuestos**, **se repelen**.

Esta ley fijó la **definición clásica del amperio** en el SI (1948–2019). Era la corriente que, en dos hilos infinitos separados $1\text{ m}$ en el vacío, ejerce $2 \times 10^{-7}\text{ N/m}$ (newtons por metro). En 2019 el SI pasó a fijar la carga elemental $e$ (magnitud de la carga del electrón). Desde entonces $\mu_0$ se mide en laboratorio, aunque $4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}$ sigue siendo válida con precisión de $10^{-10}$.

### 4. Ley de Ampère y comparación con la ley de Gauss

Para un hilo infinito, elige una circunferencia $C$ de radio $r$ centrada en el cable. Allí $\vec{B}$ es tangente y constante, así que al multiplicar por el perímetro $2\pi r$:

$$
\oint_C \vec{B}\cdot d\vec{l} = B(r)\cdot 2\pi r = \frac{\mu_0 I}{2\pi r}\cdot 2\pi r = \mu_0 I
$$

El radio $r$ desaparece. Esta propiedad sobrevive al deformar $C$ en cualquier curva cerrada (**lazo amperiano**) que abrace la corriente. Llama $S$ a una superficie apoyada en $C$ (con parches normales $d\vec{S}$) y $\vec{J}$ a la densidad de corriente (amperios por metro cuadrado, $\text{A/m}^2$):

> [!important] Ley de Ampère en forma integral
> La circulación (integral de línea cerrada) de $\vec{B}$ en cualquier lazo $C$ iguala a $\mu_0$ por la corriente neta encerrada $I_{\text{enc}}$ que cruza $S$.

$$
\oint_C \vec{B}\cdot d\vec{l} = \mu_0 I_{\text{enc}} = \mu_0 \iint_S \vec{J}\cdot d\vec{S}
$$

El signo de cada corriente lo fija la **regla de la mano derecha**. Rodea $C$ con los dedos en el sentido de $d\vec{l}$; el pulgar indica las corrientes positivas.

En la tabla siguiente, $Q_{\text{enc}}$ es la carga encerrada, $\rho$ la densidad volumétrica de carga ($\text{C/m}^3$) y $\nabla\cdot$ la divergencia (flujo saliente por volumen).

| Rasgo | Ley de Gauss (eléctrica) | Ley de Ampère (magnetostática) |
| :--- | :--- | :--- |
| **Objeto geométrico** | Superficie cerrada $S$ | Lazo (curva cerrada) $C$ |
| **Integral** | Flujo $\oint_S \vec{E}\cdot d\vec{S}$ | Circulación $\oint_C \vec{B}\cdot d\vec{l}$ |
| **Fuente encerrada** | Carga neta $Q_{\text{enc}}/\varepsilon_0$ | Corriente neta $\mu_0 I_{\text{enc}}$ |
| **Forma diferencial** | $\nabla\cdot\vec{E} = \rho/\varepsilon_0$ | $\nabla\times\vec{B} = \mu_0 \vec{J}$ |

La forma diferencial $\nabla\times\vec{B} = \mu_0 \vec{J}$ usa el **rotacional** (giro local de las líneas de campo) y vale solo en magnetostática. Con campos variables, Maxwell añadió la **corriente de desplazamiento** (aporte debido a campos eléctricos cambiantes).

### 5. Aplicaciones simétricas canónicas de la ley de Ampère

Igual que Gauss, Ampère despeja $B$ rápido solo cuando la simetría vuelve constante a $B$ en los tramos tangentes a $C$. Los demás tramos deben ser perpendiculares al campo o estar en zona nula.

En la tabla, $R$ es el radio del cilindro macizo y $N$ el número total de espiras (vueltas). En el solenoide, $L$ es su longitud; en el toroide, $r_{\text{int}}$ y $r_{\text{ext}}$ son los radios interior y exterior del anillo.

| Geometría simétrica | Lazo amperiano $C$ | Campo magnético $B$ |
| :--- | :--- | :--- |
| **Hilo rectilíneo infinito** ($I$) | Circunferencia concéntrica ($r$) | $\frac{\mu_0 I}{2\pi r}$ |
| **Cilindro macizo** ($R$, $\vec{J}$ uniforme, $I$) | Circunferencia concéntrica ($r$) | $\frac{\mu_0 I r}{2\pi R^2}$ ($r\le R$); $\frac{\mu_0 I}{2\pi r}$ ($r\ge R$) |
| **Solenoide largo ideal** ($n = N/L$ espiras/m) | Rectángulo con un lado dentro y otro fuera | $\mu_0 n I$ (interior uniforme); $0$ (exterior) |
| **Toroide** ($N$ espiras, $r_{\text{int}} < r < r_{\text{ext}}$) | Circunferencia coaxial ($r$) | $\frac{\mu_0 N I}{2\pi r}$ (núcleo); $0$ (fuera) |

En el **cilindro macizo** de radio $R$, un lazo interior ($r < R$) encierra la fracción de área $(r/R)^2$. Por tanto $I_{\text{enc}} = I(r^2/R^2)$, dando $B(r) = \frac{\mu_0 I r}{2\pi R^2}$. El campo crece linealmente hasta $r = R$ y luego cae como $1/r$.

Un **solenoide** es un cable enrollado en hélice cilíndrica. Si es muy largo ($L \gg R$), el campo interior es uniforme y el exterior casi nulo. Un rectángulo de base $\ell$ encierra $n\ell$ espiras ($I_{\text{enc}} = n\ell I$). Los lados verticales son perpendiculares a $\vec{B}$, así que $B\ell = \mu_0 n\ell I \implies B = \mu_0 n I$.

Un **toroide** es un solenoide cerrado en forma de anillo. Un lazo circular de radio $r$ dentro del núcleo encierra $N$ veces la corriente ($I_{\text{enc}} = NI$), dando $B(r) = \frac{\mu_0 N I}{2\pi r}$. Si el anillo es fino respecto a su radio medio, el campo es casi uniforme.

**Ejemplo resuelto (cable cilíndrico e hilo vecino):** un cable recto macizo de radio $R = 2{,}0\text{ mm}$ ($2{,}0 \times 10^{-3}\text{ m}$) lleva $I_1 = 10\text{ A}$ uniformes. Usamos $\mu_0 \approx 4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}$.

1. *Campo máximo en la superficie ($r = R = 2{,}0\text{ mm}$):*

$$
B(R) = \frac{\mu_0 I_1}{2\pi R} = \frac{4\pi \times 10^{-7} \cdot 10}{2\pi \cdot 2{,}0 \times 10^{-3}} = 1{,}0 \times 10^{-3}\text{ T} = 1{,}0\text{ mT}
$$

2. *Interior ($r = 1{,}0\text{ mm} = R/2$) y exterior ($r = 4{,}0\text{ mm} = 2R$):* dentro vale $B(1{,}0\text{ mm}) = \frac{1}{2}B(R) = 0{,}50\text{ mT}$. Fuera vale $B(4{,}0\text{ mm}) = \frac{1}{2}B(R) = 0{,}50\text{ mT}$.

3. *Fuerza sobre un hilo paralelo:* un segundo cable con $I_2 = 5{,}0\text{ A}$ en el mismo sentido pasa a $d = 1{,}0\text{ cm}$ ($0{,}010\text{ m}$). Ambos se atraen con fuerza por metro:

$$
\frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d} = \frac{2 \times 10^{-7} \cdot 10 \cdot 5{,}0}{0{,}010} = 1{,}0 \times 10^{-3}\text{ N/m} = 1{,}0\text{ mN/m}
$$

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con Biot-Savart y la ley de Ampère
> - **Confundir "siempre cierta" con "útil para despejar":** Ampère vale para toda corriente estacionaria. Sin simetría alta (espira finita o hilo corto), $B$ cambia en el lazo y se vuelve a Biot-Savart.
> - **Creer que $\oint_C \vec{B}\cdot d\vec{l} = 0$ implica $\vec{B} = \vec{0}$:** solo indica corriente neta nula (como ida $+I$ y vuelta $-I$). Dentro del lazo puede haber campo intenso.
> - **Usar $I$ completa dentro de un cilindro macizo:** para $r < R$ con $\vec{J}$ uniforme, usa $I_{\text{enc}} = I(r/R)^2$. Usar $I$ total genera un valor infinito falso en $r = 0$.
> - **Olvidar el borde en un solenoide corto:** $B = \mu_0 n I$ exige un solenoide muy largo ($L \gg R$). En el extremo de uno semi-infinito, el campo cae a la mitad ($\frac{1}{2}\mu_0 n I$).
> - **Ignorar signos opuestos en $I_{\text{enc}}$:** las corrientes contrarias a la regla de la mano derecha se restan en la suma total.

En un **cable coaxial** real (núcleo $+I$ rodeado por malla $-I$), fuera de la malla se cumple $I_{\text{enc}} = I - I = 0$. Por simetría, el campo magnético exterior se anula y la energía queda confinada dentro del cable.

## Perspectivas del Grado y Archivo

- **Física General 1 (ETSIT-UPM):** demuestra Ampère desde el hilo infinito de Biot-Savart. Presenta el solenoide largo y el toroide como modelos base de las bobinas reales, antes del flujo y la autoinducción.
- **Análisis de Circuitos (IACR):** la bobina ideal de [[elementos-con-memoria-y-condiciones-iniciales]] representa un solenoide o toroide. Su **inductancia** (capacidad de almacenar energía magnética) crece como $n^2$.
- **Campos Electromagnéticos y Telecomunicación:** en materiales **ferromagnéticos** (como el hierro, que refuerzan mucho el campo), $\mu_0$ se cambia por $\mu = \mu_r\mu_0$. Allí $\mu_r$ es la permeabilidad relativa ($\mu_r \gg 1$ en hierro dulce). En alta frecuencia, Maxwell completa la ley de Ampère para explicar las ondas electromagnéticas.

## Conceptos Relacionados

- [[campo-magnetico-y-fuerza-de-lorentz]] — Define el campo $\vec{B}$ por su efecto sobre cargas y aporta $\vec{F} = I\vec{L}\times\vec{B}$ para calcular la fuerza entre dos hilos paralelos.
- [[ley-de-gauss-y-flujo-electrico]] — Es la ley análoga en electrostática; ambas aprovechan la simetría para evitar integrales vectoriales complejas.
- [[integral-de-riemann-y-aplicaciones]] — Sustenta la suma continua de aportes $d\vec{B}$ en hilos, espiras y anillos concéntricos de un disco girando.
- [[corriente-electrica-ley-de-ohm-y-fem]] — Aporta la intensidad $I$ y la densidad de corriente $\vec{J}$ que actúan como fuentes del campo magnetostático.
- [[elementos-con-memoria-y-condiciones-iniciales]] — Abstrae el solenoide y el toroide en el componente ideal llamado bobina o inductor usado en teoría de circuitos.
- [[ley-de-faraday-lenz-y-autoinduccion]] — Usa el campo del solenoide largo y del toroide para deducir su autoinducción $L$ y la densidad de energía magnética $\frac{B^2}{2\mu_0}$.
- [[bobinas-acopladas-y-transformador-ideal]] — Extiende el campo interior del solenoide largo a dos solenoides coaxiales para calcular su inductancia mutua $M$.
- [[map-fisica-fg1]] — Completa la magnetostática de Física General 1 determinando el campo $\vec{B}$ generado por corrientes estacionarias.
