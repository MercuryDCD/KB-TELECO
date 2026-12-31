---
area: fisica
subarea: mecanica-y-metrologia
secondary_areas:
  - matematicas
sources:
  - fisica-fg1
status: seed
aliases:
  - leyes de Newton
  - dinámica de la partícula
  - primera ley de Newton
  - segunda ley de Newton
  - tercera ley de Newton
  - principio de inercia
  - cantidad de movimiento
  - momento lineal
  - impulso mecánico
  - fuerza de rozamiento
  - ley de Hooke
  - diagrama de cuerpo libre
  - DCL
  - sistemas no inerciales
  - fuerzas ficticias
prerequisites:
  - "[[cinematica-vectorial-y-movimientos-fundamentales]]"
  - "[[derivabilidad-recta-tangente-y-reglas]]"
  - "[[integral-de-riemann-y-aplicaciones]]"
  - "[[producto-interno-norma-y-cauchy-schwarz]]"
updated: 2026-12-25
---

# Leyes de Newton y Dinámica de la Partícula

Esta nota conecta la descripción geométrica del movimiento con sus causas físicas dentro de la Mecánica de Física General 1. Tras aprender a descomponer velocidad y aceleración en [[cinematica-vectorial-y-movimientos-fundamentales]], aquí respondemos por qué cambia ese movimiento. Las leyes de Newton traducen cualquier interacción (empuje, peso, cuerda o fricción) en una aceleración o en un cambio de momento lineal. Este lenguaje sostiene después el estudio energético ([[trabajo-energia-y-fuerzas-conservativas]]), los choques, el sólido rígido (cuerpo extenso que gira) y el movimiento de cargas en campos electromagnéticos.

## Intuición e Invariante

La dinámica explica por qué un objeto acelera, frena o gira relacionando las interacciones que recibe (**fuerzas**) con su resistencia natural al cambio (**masa**). Las tres leyes de Newton fijan cuándo un cuerpo mantiene su velocidad y cuánto cambia ante una fuerza neta (suma total de fuerzas). También establecen que toda interacción ocurre por parejas iguales y opuestas entre dos cuerpos distintos.

Recuerda de [[cinematica-vectorial-y-movimientos-fundamentales]] que la aceleración mide cambios de rapidez y giros de dirección. Además, dos observadores que se mueven entre sí a velocidad constante miden la misma aceleración. Recuerda de [[derivabilidad-recta-tangente-y-reglas]] que la derivada expresa la rapidez instantánea de cambio. De [[integral-de-riemann-y-aplicaciones]], recuerda que integrar acumula una magnitud en un intervalo de tiempo. De [[producto-interno-norma-y-cauchy-schwarz]], recuerda que proyectar una flecha sobre un eje extrae cuánto apunta en esa dirección.

Imagina empujar un carro de supermercado vacío y luego otro lleno con la misma fuerza. El carro lleno cuesta mucho más acelerarlo y también cuesta más frenarlo cuando ya rueda: tiene mayor **inercia**. Si sueltas el carro sobre una pista de hielo casi sin fricción, sigue avanzando en línea recta a velocidad constante sin que nadie siga empujándolo. No hace falta fuerza para *mantener* el movimiento, sino únicamente para *cambiarlo*.

El invariante central es la **proporcionalidad entre fuerza neta y ritmo de cambio del movimiento**. Solo la suma vectorial de todas las fuerzas externas produce aceleración o altera la cantidad de movimiento acumulada por el cuerpo. Además, esas fuerzas siempre aparecen en parejas entre dos cuerpos distintos, nunca sobre uno solo.

![[assets/leyes-de-newton-y-dinamica-de-la-particula-dcl-y-rozamiento.svg]]

## Formalismo Canónico

Primero definimos las tres leyes de Newton junto con el momento lineal y el impulso. Luego reunimos las fuerzas habituales en mecánica clásica y resolvemos sistemas paso a paso mediante un diagrama de cuerpo libre. Cerramos extendiendo la segunda ley a trayectorias curvas y a observadores acelerados.

### 1. Las tres leyes de Newton y el momento lineal

Una **fuerza** $\vec{F}$ es una interacción vectorial entre dos cuerpos que intenta alterar su estado de movimiento o deformarlos. Su unidad en el Sistema Internacional es el **newton** ($\text{N} = \text{kg}\cdot\text{m/s}^2$). La **masa inercial** $m > 0$ (en kilogramos, $\text{kg}$) es una propiedad escalar del cuerpo que cuantifica su resistencia a acelerar.

El producto de la masa por la velocidad forma la **cantidad de movimiento** o **momento lineal** $\vec{p} = m\vec{v}$ (en $\text{kg}\cdot\text{m/s}$). Un **sistema de referencia inercial** es un observador que no acelera ni gira respecto al fondo lejano del universo. En él valen las tres leyes de Newton:

> [!important] Leyes del movimiento de Newton
> - **Primera ley (inercia):** si la fuerza neta $\vec{F}_{\text{neta}} = \sum_i \vec{F}_i$ sobre una partícula vale cero, su velocidad $\vec{v}$ permanece constante (reposo o movimiento rectilíneo uniforme). Define qué observadores son inerciales.
> - **Segunda ley (ecuación fundamental):** la fuerza neta iguala la rapidez instantánea con la que cambia el momento lineal. Cuando la masa $m$ es constante, se reduce a la forma clásica proporcional a la aceleración $\vec{a}$:

$$
\vec{F}_{\text{neta}} = \sum_i \vec{F}_i = \frac{d\vec{p}}{dt} \xrightarrow{\;m\text{ cte.}\;} \vec{F}_{\text{neta}} = m\vec{a}
$$

> [!important] Tercera ley (acción y reacción)
> - **Acción y reacción:** si un cuerpo $A$ aplica $\vec{F}_{B/A}$ sobre $B$ ($B/A$: sobre $B$ por $A$), entonces $B$ aplica $\vec{F}_{A/B}$ sobre $A$. Ambas tienen igual módulo, misma dirección y sentido opuesto: $\vec{F}_{A/B} = -\vec{F}_{B/A}$. Actúan siempre sobre **cuerpos distintos**, por lo que jamás se cancelan en el balance de una sola partícula.

### 2. Impulso mecánico

Multiplicamos la segunda ley por un diferencial de tiempo $dt$ e integramos entre $t_1$ y $t_2$. Obtenemos el **impulso mecánico** $\vec{J}$ (en $\text{N}\cdot\text{s}$), igual a la variación ($\Delta$, final menos inicial) del momento lineal:

$$
\vec{J} = \int_{t_1}^{t_2} \vec{F}_{\text{neta}}(t)\,dt = \Delta\vec{p} = \vec{p}(t_2) - \vec{p}(t_1)
$$

En golpes breves pero intensos (como una raqueta), basta el área bajo la curva fuerza-tiempo o la fuerza media $\vec{F}_m = \vec{J}/\Delta t$. Alargar la duración $\Delta t$ (con un *airbag* o parachoques deformable) reduce la fuerza pico para frenar el mismo $\Delta\vec{p}$.

### 3. Catálogo de fuerzas en mecánica clásica

Distinguimos entre **fuerzas a distancia** (campos) y **fuerzas de contacto** (origen electromagnético microscópico entre superficies). En la tabla, $\vec{g}$ es la aceleración de la gravedad. Los símbolos con acento circunflejo ($\hat{u}_r, \hat{u}$) son vectores unitarios (longitud $1$) que solo indican dirección:

| Fuerza | Expresión | Dirección y notas clave |
| :--- | :--- | :--- |
| Peso (cerca del suelo) | $\vec{P} = m\vec{g}$ | Vertical hacia abajo; $g \approx 9{,}8\text{ m/s}^2$ cerca de la superficie terrestre |
| Gravitación universal | $\vec{F}_G = -G\frac{Mm}{r^2}\hat{u}_r$ | Atractiva entre masas $M$ y $m$ a distancia $r$; $\hat{u}_r$ apunta de $M$ hacia $m$ ($G \approx 6{,}674\times 10^{-11}\text{ N}\cdot\text{m}^2/\text{kg}^2$) |
| Normal de apoyo | $\vec{N}$ | Perpendicular a la superficie hacia el cuerpo; se ajusta para impedir atravesarla |
| Tensión de cuerda ideal | $\vec{T}$ | Tira siempre a lo largo del hilo (nunca empuja); módulo uniforme si el hilo no tiene masa ni rozamiento en poleas |
| Rozamiento estático | $0 \le f_s \le \mu_s N$ | Opuesto al deslizamiento *inminente*; $\mu_s$ es el coeficiente estático adimensional (sin unidades) |
| Rozamiento cinético | $f_k = \mu_k N$ | Opuesto a la velocidad relativa de deslizamiento; habitualmente $\mu_k < \mu_s$ |
| Elástica ideal (Hooke) | $\vec{F}_e = -k\,\Delta x\,\hat{u}$ | Restauradora hacia el equilibrio; $k$ es la constante elástica ($\text{N/m}$) y $\Delta x$ el desplazamiento con signo desde el equilibrio a lo largo de $\hat{u}$ |
| Arrastre viscoso lineal | $\vec{F}_d = -b\vec{v}$ | Opuesta a la velocidad en fluidos lentos; $b$ depende de forma y viscosidad ($\text{kg/s}$) |

### 4. Diagrama de cuerpo libre y dinámica curvilínea

Un **diagrama de cuerpo libre (DCL)** aísla una sola partícula y dibuja todas las fuerzas externas que actúan sobre ella. Nunca incluye las fuerzas que ejerce sobre otros cuerpos ni el resultado $m\vec{a}$. Después elegimos ejes cómodos (por ejemplo, paralelos y perpendiculares al plano inclinado). Finalmente descomponemos cada fuerza sobre los ejes: $\sum F_x = m a_x$, $\sum F_y = m a_y$ y $\sum F_z = m a_z$.

En trayectorias curvas usamos ejes pegados al propio camino (la base intrínseca de [[cinematica-vectorial-y-movimientos-fundamentales]]). Aquí $v$ es la rapidez, $R$ el radio de curvatura, $\hat{u}_t$ el vector tangente y $\hat{u}_n$ el vector normal hacia el centro:

$$
\sum F_t = m a_t = m\frac{dv}{dt}, \qquad \sum F_n = m a_n = m\frac{v^2}{R}
$$

> [!tip] La "fuerza centrípeta" no es una fuerza nueva
> El término $m v^2 / R$ representa el **efecto neto** requerido en la dirección normal para doblar la trayectoria. La aportan fuerzas reales ya existentes: la tensión en un péndulo, el rozamiento estático en una curva llana o la gravedad en una órbita.

En el **péndulo simple**, una masa $m$ cuelga de un hilo de longitud $L$ y tensión $T$ que forma ángulo $\theta$ con la vertical. Al recorrer un arco $s = L\theta$, la aceleración tangencial vale $a_t = L\frac{d^2\theta}{dt^2}$. Proyectando en ambas direcciones obtenemos $m L \frac{d^2\theta}{dt^2} = -mg\sin\theta$ y $T - mg\cos\theta = m v^2/L$. Para ángulos pequeños ($\sin\theta \approx \theta$), el periodo vale $T_p \approx 2\pi\sqrt{L/g}$, independiente de la masa.

### 5. Sistemas de referencia no inerciales

Considera un observador $O'$ que acelera con vector $\vec{a}_{O'/O}$ respecto a un marco inercial $O$ (sin girar). Para una partícula $P$, la cinemática relativa da $\vec{a}_{P/O} = \vec{a}_{O'/O} + \vec{a}_{P/O'}$ (donde $P/O$ significa "$P$ medida desde $O$"). Multiplicamos por $m$ y reordenamos para escribir la segunda ley desde $O'$:

$$
\vec{F}_{\text{reales}} + \vec{F}_{\text{inercial}} = m\vec{a}_{P/O'}, \qquad \vec{F}_{\text{inercial}} = -m\vec{a}_{O'/O}
$$

El término $-m\vec{a}_{O'/O}$ se llama **fuerza ficticia o de inercia** (el empujón hacia atrás al arrancar un autobús). Sirve para aplicar la segunda ley dentro del marco acelerado, pero no nace de ninguna interacción ni tiene pareja de acción y reacción. Si $O'$ además gira con velocidad angular $\vec{\omega}$ (vector que marca el eje y rapidez de rotación), surgen dos fuerzas adicionales. Son la **fuerza centrífuga** (empuja hacia fuera del eje) y la **fuerza de Coriolis** (desvía cuerpos en movimiento lateral).

**Ejemplo resuelto (bloque en plano inclinado con rozamiento):** un bloque de masa $m = 5{,}0\text{ kg}$ reposa sobre un plano inclinado $\theta = 30^\circ$ ($g = 9{,}8\text{ m/s}^2$). Los coeficientes de rozamiento valen $\mu_s = 0{,}50$ y $\mu_k = 0{,}35$.

1. *Ejes y normal:* fijamos $+X$ paralelo al plano hacia abajo y $+Y$ perpendicular hacia fuera. El peso es vertical y forma $30^\circ$ con $-Y$; por tanto aporta $mg\cos 30^\circ$ contra el suelo y $mg\sin 30^\circ$ cuesta abajo. Como el bloque no despega ($a_y = 0$), $\sum F_y = N - mg\cos 30^\circ = 0$:

$$
N = 5{,}0 \cdot 9{,}8 \cdot \frac{\sqrt{3}}{2} \approx 42{,}44\text{ N}
$$

2. *Prueba de deslizamiento:* la componente del peso a favor del plano vale $mg\sin 30^\circ = 5{,}0 \cdot 9{,}8 \cdot 0{,}5 = 24{,}50\text{ N}$. El tope de rozamiento estático es $f_{s,\max} = \mu_s N = 0{,}50 \cdot 42{,}44 \approx 21{,}22\text{ N}$. Como $24{,}50\text{ N} > 21{,}22\text{ N}$, el bloque **rompe el reposo y desliza hacia abajo**.

3. *Aceleración en movimiento:* ahora actúa el rozamiento cinético $f_k = \mu_k N = 0{,}35 \cdot 42{,}44 \approx 14{,}85\text{ N}$ cuesta arriba. Por la segunda ley en $+X$:

$$
a_x = \frac{mg\sin 30^\circ - f_k}{m} = \frac{24{,}50 - 14{,}85}{5{,}0} \approx 1{,}93\text{ m/s}^2
$$

Observa que $m$ se cancela en $a_x = g(\sin\theta - \mu_k\cos\theta)$: cualquier bloque con idéntico $\mu_k$ bajaría con la misma aceleración.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes al aplicar las leyes de Newton
> - **Suponer $N = mg$ por costumbre:** la normal vale solo lo que exige el contacto. En un plano inclinado vale $mg\cos\theta$, en un ascensor acelerado cambia a $m(g + a_y)$ y en una cuerda tensa vertical disminuye.
> - **Fijar $f_s = \mu_s N$ siempre:** esa igualdad únicamente ocurre justo antes de deslizar. Mientras el cuerpo siga quieto, el rozamiento estático toma el valor exacto necesario para equilibrar las demás fuerzas ($f_s \le \mu_s N$).
> - **Anular acción y reacción en la misma ecuación:** el peso del libro y la normal de la mesa *no* son un par de acción y reacción (ambas actúan sobre el libro). La reacción del peso terrestre es la fuerza gravitatoria que el libro ejerce sobre la Tierra.
> - **Dibujar $m\vec{a}$ o la fuerza centrífuga dentro de un DCL inercial:** $m\vec{a}$ es la consecuencia de sumar las fuerzas reales, no una fuerza extra. Mezclar un DCL inercial con fuerzas ficticias duplica términos y rompe el balance.

Las leyes de Newton funcionan muy bien en ingeniería cotidiana. Valen cuando las velocidades $v$ quedan muy por debajo de la luz ($c \approx 3\times 10^8\text{ m/s}$) y las escalas superan el tamaño atómico. Cerca de $c$ rige la relatividad especial; en la escala atómica, la mecánica cuántica. Además, el modelo de masa puntual ignora rotaciones propias, estudiadas después en el sólido rígido.

## Perspectivas del Grado y Archivo

- **Física General 1 (ETSIT-UPM):** utiliza la segunda ley para conectar la práctica de caída libre y el estudio de péndulos (oscilaciones pequeñas) con la mecánica posterior. En la segunda mitad del curso aplica directamente $\vec{F}_{\text{neta}} = m\vec{a}$ a la fuerza eléctrica y a la fuerza de Lorentz sobre cargas en movimiento.
- **Análisis Numérico y Simulación:** reescribe la segunda ley como $\frac{d\vec{r}}{dt} = \vec{v}$ y $\frac{d\vec{v}}{dt} = \vec{F}(\vec{r}, \vec{v}, t)/m$. Esto transforma cualquier problema en ecuaciones diferenciales ordinarias (ecuaciones que ligan una magnitud con su ritmo de cambio) resolubles por ordenador.
- **Teoría de Circuitos y Sistemas:** el oscilador amortiguado (masa, muelle y arrastre viscoso $-b\vec{v}$) es el análogo mecánico directo del circuito RLC (resistencia $R$, bobina $L$ y condensador $C$).

## Conceptos Relacionados

- [[cinematica-vectorial-y-movimientos-fundamentales]] — Aporta la aceleración vectorial, la descomposición intrínseca $(a_t, a_n)$ y la transformación de Galileo que sustentan la segunda ley y los marcos no inerciales.
- [[trabajo-energia-y-fuerzas-conservativas]] — Integra la segunda ley respecto al desplazamiento para reemplazar ecuaciones de fuerza por balances escalares de energía y potencia.
- [[sistemas-de-particulas-y-colisiones]] — Suma la segunda y tercera ley sobre varios cuerpos para cancelar fuerzas internas. Así deduce el movimiento del centro de masas y la conservación del momento lineal.
- [[dinamica-del-solido-rigido-y-rotacion]] — Traslada fuerza neta y masa a torque neto y momento de inercia. Además, generaliza el péndulo simple al péndulo físico.
- [[derivabilidad-recta-tangente-y-reglas]] — Fundamenta la definición de fuerza neta como derivada temporal instantánea del momento lineal $\vec{p}(t)$.
- [[integral-de-riemann-y-aplicaciones]] — Formaliza el impulso mecánico como el área neta bajo la curva fuerza-tiempo durante un intervalo de interacción.
- [[producto-interno-norma-y-cauchy-schwarz]] — Permite proyectar vectores de fuerza sobre ejes cartesianos, planos inclinados y la base intrínseca $(\hat{u}_t, \hat{u}_n)$.
- [[ecuaciones-diferenciales-y-en-diferencias-sli]] — Comparte la estructura matemática de segundo orden $m\ddot{x} + b\dot{x} + kx = F(t)$ con los filtros y circuitos RLC lineales.
- [[carga-ley-de-coulomb-y-campo-electrico]] — Introduce la fuerza electrostática de Coulomb que se acopla a la segunda ley de Newton para acelerar partículas cargadas.
- [[campo-magnetico-y-fuerza-de-lorentz]] — Combina la fuerza magnética perpendicular a la velocidad con la segunda ley de Newton para obtener la fuerza centrípeta en órbitas ciclotrónicas.
- [[ley-de-faraday-lenz-y-autoinduccion]] — Aporta la analogía mecánica de la inercia frente a la autoinducción $L$ y analiza el frenado magnético de una varilla conductora.
- [[temperatura-gas-ideal-y-teoria-cinetica]] — Extiende las leyes de Newton a billones de choques elásticos para deducir la presión microscópica del gas ideal y modelar sólidos como muelles ideales.
- [[movimiento-armonico-simple-y-pendulos]] — Aplica la segunda ley de Newton y la aceleración centrípeta a muelles y péndulos para obtener su ecuación oscilatoria y la tensión del hilo.
- [[map-fisica-fg1]] — Abre el bloque central de dinámica dentro del mapa de Física General 1, puente entre la cinemática y los teoremas energéticos.
